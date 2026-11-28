// Short-lived, scoped credentials for job logs.  No external dependencies.
var crypto = require('crypto');
var Tools = require('pixl-tools');

// Only watch and fetch/delete consume tokens.  Downloads may make multiple
// browser requests, so their credentials remain reusable until expiration.
var used = new Map();
var last_prune = 0;

module.exports = {
	
	create: function(secret, action, resource, hostname) {
		var now = Math.floor(Tools.timeNow());
		var payload = Buffer.from(JSON.stringify({
			v: 1, action: action, resource: resource, hostname: hostname,
			iat: now, exp: now + 60, nonce: crypto.randomBytes(16).toString('hex')
		})).toString('base64url');
		
		var signature = crypto.createHmac('sha256', secret).update('cronicle-log-v1.' + payload).digest('hex');
		return payload + '.' + signature;
	},
	
	verify: function(secret, token, action, resource, hostname) {
		// Bound parsing work and verify the signature before trusting any claims.
		// The old digest-only tokens deliberately have no compatibility fallback.
		if ((typeof(token) != 'string') || (token.length > 2048)) return false;
		var parts = token.match(/^([A-Za-z0-9_-]+)\.([a-f0-9]{64})$/);
		if (!parts) return false;
		var signature = crypto.createHmac('sha256', secret).update('cronicle-log-v1.' + parts[1]).digest();
		if (!crypto.timingSafeEqual(signature, Buffer.from(parts[2], 'hex'))) return false;
		
		var claims;
		try { claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString()); }
		catch (err) { return false; }
		if (!claims || (claims.v !== 1) || (claims.action !== action) ||
			(claims.resource !== resource) || (claims.hostname !== hostname)) return false;
		
		// Permit at most ten seconds of future clock skew, without extending exp.
		// Enforce the lifetime too, even for an otherwise correctly signed token.
		var now = Tools.timeNow();
		if (!Number.isSafeInteger(claims.iat) || !Number.isSafeInteger(claims.exp) ||
			(claims.exp !== claims.iat + 60) || (claims.iat > now + 10) ||
			(now >= claims.exp) || (typeof(claims.nonce) != 'string') || !/^[a-f0-9]{32}$/.test(claims.nonce)) return false;
		
		// Lazy cleanup avoids another timer.  Never evict a still-valid nonce.
		if ((now - last_prune >= 60) || (used.size >= 10000)) {
			used.forEach(function(exp, nonce) {
				if (now >= exp) used.delete(nonce);
			});
			last_prune = now;
		}
		
		if ((action == 'watch_job_log') || (action == 'fetch_delete_job_log')) {
			// Check and consume synchronously, before the caller performs any I/O.
			// Fail closed if full, and retain consumption even if that I/O fails.
			if (used.has(claims.nonce) || (used.size >= 10000)) return false;
			used.set(claims.nonce, claims.exp);
		}
		return true;
	}
	
};
