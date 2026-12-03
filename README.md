# Cronicle v1: End of Life on December 31, 2026

**TL;DR; Cronicle v1 will reach end of life on December 31, 2026. Please join us over at [Cronicle v2 (xyOps)](https://github.com/pixlcore/xyops), the next generation of Cronicle.**

Hello, friends! After 12 years of building and maintaining Cronicle v1, it is time to focus all my efforts on v2. Thank you for using it and trusting it with your jobs. Seeing what you have built with Cronicle v1 has been a wonderful part of this journey.

xyOps (a.k.a Cronicle v2) has been live for almost a year and is mature and stable. It carries forward the scheduling, plugins, server groups, categories, and job management that Cronicle users know, with a built-in importer to bring your existing setup along. Maintaining both applications takes time away from improving their shared future, so I will be focusing development and maintenance on xyOps after the end of this year.

**Your existing Cronicle installation will keep working.** There is no shutdown switch or expiration date in the software. After December 31, 2026, I will no longer provide updates for v1, including bug fixes and security patches.

I would love to welcome you into the xyOps community. Please start planning your migration now, and come say hello on [Discord](https://discord.gg/FTzqmbGbdd) or [GitHub Discussions](https://github.com/pixlcore/xyops/discussions). We are happy to help you get settled in!

[Explore xyOps](https://xyops.io/) | [Install](https://docs.xyops.io/hosting) | [Migration Guide](https://docs.xyops.io/cronicle/data-import) | [GitHub](https://github.com/pixlcore/xyops)

**On this page:** [Side-by-side screenshots](#the-cronicle-you-know-with-room-to-grow) | [Cronicle branding](#bring-back-the-cronicle-name-and-logo) | [Simplify the sidebar](#keep-the-interface-simple) | [Migration steps](#bring-your-cronicle-setup-with-you) | [New features](#more-to-explore-when-you-are-ready) | [Licensing](#still-free-and-open-source) | [Archive plans](#what-happens-on-january-1-2027) | [Community](#come-join-us)

## The Cronicle you know, with room to grow

If you love Cronicle's simplicity, you can keep that approach in xyOps. You can use it as a plain job scheduler, restore the Cronicle name and logo, and hide sidebar sections you do not need. The additional tools are there whenever you want to explore them.

I put together these comparisons to show just how familiar the everyday experience can be. **Cronicle v1 is on the left, and xyOps with Cronicle branding is on the right** in every image. Click any screenshot to open the full-size version.

### Dashboard

See your active jobs and upcoming schedule at a glance, with additional status and health information in xyOps.

[![Dashboard comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/dashboard.png)](https://pixlcore.com/software/cronicle/combo/dashboard.png)

### Scheduled events

Your event list, categories, plugin choices, and server targets all have a familiar home.

[![Scheduled events comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/events.png)](https://pixlcore.com/software/cronicle/combo/events.png)

### Editing an event

Configure a job's script or plugin parameters, timing, targets, limits, and notifications in one place.

[![Event editor comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/edit-event.png)](https://pixlcore.com/software/cronicle/combo/edit-event.png)

### Completed jobs

Browse your completed runs and see which jobs succeeded or need attention.

[![Completed jobs comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/completed-jobs.png)](https://pixlcore.com/software/cronicle/combo/completed-jobs.png)

### Job details

Open a completed job to inspect its results, performance information, custom output, and log.

[![Completed job details comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/completed-job.png)](https://pixlcore.com/software/cronicle/combo/completed-job.png)

### Categories

Organize related events into categories, with shared defaults and color coding.

[![Categories comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/categories.png)](https://pixlcore.com/software/cronicle/combo/categories.png)

### Plugins

Keep the plugin-based approach you already use, including your own scripts and compatible Cronicle plugins.

[![Plugins comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/plugins.png)](https://pixlcore.com/software/cronicle/combo/plugins.png)

### Servers

Manage your worker servers and see their status, with live monitoring available in xyOps.

[![Servers comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/servers.png)](https://pixlcore.com/software/cronicle/combo/servers.png)

### Server groups

Group workers together and target jobs at the servers that should run them.

[![Server groups comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/groups.png)](https://pixlcore.com/software/cronicle/combo/groups.png)

### Users

Manage user accounts and privileges, with reusable roles available when you need them.

[![Users comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/users.png)](https://pixlcore.com/software/cronicle/combo/users.png)

### My account

Update your profile and preferences, including the sidebar sections you want to see in xyOps.

[![My account comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/my-account.png)](https://pixlcore.com/software/cronicle/combo/my-account.png)

### Activity log

Follow changes and activity across your installation.

[![Activity log comparison: Cronicle v1 on the left, xyOps on the right](https://pixlcore.com/software/cronicle/combo/activity.png)](https://pixlcore.com/software/cronicle/combo/activity.png)

## Bring back the Cronicle name and logo

The official Cronicle logo ships with xyOps, so there is nothing extra to download. To use it, set `client.name` and `client.logo_url` in your xyOps configuration. Merge these values into the existing `client` object in `conf/config.json`, preserving your other settings:

```json
{
	"client": {
		"name": "Cronicle",
		"logo_url": "/images/cronicle-logo.png"
	}
}
```

For a Docker deployment, you can set the equivalent environment variables:

```sh
XYOPS_client__name="Cronicle"
XYOPS_client__logo_url="/images/cronicle-logo.png"
```

The name is used throughout the interface and in user-facing messages, and the logo appears in the sidebar and login header. The bundled image path also works with the default inline email logo setting.

See the [Cronicle white-label UI guide](https://docs.xyops.io/cronicle/white-label-ui) for details.

## Keep the interface simple

You do not have to learn every xyOps feature to run your existing jobs. Start with the scheduling tools you need and keep the sidebar focused:

- **For your own account:** Open **My Settings** and choose which sidebar sections you want to see.  You can reduce it down to showing only what Cronicle v1 provides!
- **For everyone:** Set `client.hide_sidebar_sections` to hide selected sections globally. They also disappear from the personal settings selector, so users cannot turn them back on individually.

For example, merge this setting into your existing `client` object to hide monitoring navigation, saved ticket searches, and shortcuts:

```json
{
	"client": {
		"hide_sidebar_sections": ["monitoring", "ticket_searches", "shortcuts"]
	}
}
```

These settings control sidebar visibility. They do not change user permissions or stop background services. You can bring the sections back whenever you are ready to use them.

See the [sidebar customization guide](https://docs.xyops.io/ui/globally-hidden-sidebar-sections) for all section IDs and options, including default preferences for new users.

## Bring your Cronicle setup with you

**Migration is built in. You do not need to recreate your schedule by hand.** The importer brings over events, categories, plugins, server groups, users, and API keys. Multiplexed events are automatically converted into workflows that run the job across the matching servers.

Here is the basic process:

1. **Install xyOps alongside Cronicle.** Follow the [self-hosting guide](https://docs.xyops.io/hosting) and use a fresh xyOps installation for your migration.
2. **Add your worker servers to xyOps first.** This lets the importer match Cronicle's hostname-based event targets to the new servers. The **Servers** page provides installation commands for Linux, macOS, Windows, and Docker workers.
3. **Export your Cronicle data** on the v1 primary server. Adjust the installation and output paths as needed:

	```sh
	/opt/cronicle/bin/control.sh export /path/to/cronicle-data-backup.txt --verbose
	```

4. **Import the file in xyOps.** Sign in as an administrator, open **System**, click **Import Data...**, choose **Cronicle Data Format**, and select your export file.
5. **Review the import report and test your jobs.** Open **Activity**, find the import job, and click **Details...**. Check the report for warnings or errors, then review event settings, server targets, plugins, and user/API key privileges. Install any scripts or runtimes your jobs need on the new workers.
6. **Switch scheduling over.** Keep the xyOps scheduler paused during your migration review, and run test jobs manually. When you are ready for production, pause Cronicle's scheduler and let its active jobs finish before enabling scheduling in xyOps, so both installations do not launch the same scheduled work.

The export does **not** include completed job history or job logs. Keep your v1 data and logs if you need those records. Importing into xyOps replaces conflicting destination data, aborts its running jobs, clears its queues, and automatically pauses its scheduler, which is why a fresh destination is the best starting point.

Read the [full migration guide](https://docs.xyops.io/cronicle/data-import) before your production cutover, including the [user privilege differences](https://docs.xyops.io/cronicle/user-privileges). The guide also explains how multiplexing and detached jobs are handled in xyOps.

### Keep your existing Cronicle plugins

xyOps includes **Cronicle plugin compatibility mode**, so existing plugins can use Cronicle's JSON messaging format without adding the xyOps message marker. It also translates Cronicle-specific messages such as job chaining and notification overrides.

To enable it, merge `cronicle: true` into your existing `satellite.config` object:

```json
{
	"satellite": {
		"config": {
			"cronicle": true
		}
	}
}
```

Or set the equivalent environment variable:

```sh
XYOPS_satellite__config__cronicle="true"
```

Restart after changing the satellite configuration so the setting takes effect across your servers, then test your plugins. See the [plugin compatibility guide](https://docs.xyops.io/cronicle/plugin-compatibility-mode) for the supported messages and details.

If you run into a question along the way, please ask on [Discord](https://discord.gg/FTzqmbGbdd) or [GitHub Discussions](https://github.com/pixlcore/xyops/discussions). We would love to help you migrate.

## More to explore when you are ready

xyOps gives your automation room to grow, and you can adopt these tools at your own pace:

- **Visual workflows:** Build flows with decision nodes, parallel branches, joins, multiplexing, loops, human approval, and reusable sub-workflows. Pass data between steps and replay previous runs.
- **Self-contained satellite agents:** Install xySat with a single command, with its runtime bundled and no separate Node.js installation required on workers. Your scripts and plugins can still have their own runtime requirements.
- **Windows workers:** Run jobs on Windows as well as Linux and macOS, with xySat installed as a native service.
- **Process-level job monitoring:** Watch resource usage and inspect the processes behind a running job.
- **Server monitoring and alerting:** Track CPU, memory, disk, network, and custom metrics, with historical charts and configurable alert responses.
- **Interactive terminals:** Open live PTY terminal sessions on your servers from the browser.
- **Encrypted secret vaults:** Store credentials centrally and deliver them to authorized jobs at runtime.
- **Built-in ticketing:** Track incidents, attach evidence, and connect tickets to jobs and alerts.
- **Storage buckets:** Keep files and structured data available for jobs and workflows.
- **Server snapshots:** Capture metrics, running processes, network connections, and active jobs to investigate what happened when an alert fired.
- **Plugin Marketplace:** Explore [over 50 free products](https://marketplace.xyops.io/), including event, monitor, action, and trigger plugins, plus extensions.
- **Custom web hooks:** Use built-in templates or configure your own integrations and payloads.
- **Automated responses:** Have job results and alerts capture snapshots, open tickets, send notifications, or launch remediation workflows.
- **Coordinated self-upgrades:** Upgrade conductors and satellite agents from the UI, with worker upgrades waiting for running jobs to finish.
- **Reusable user roles:** Assign inherited privileges and resource access through roles.
- **Built-in SSO:** Connect your identity provider without a paid feature gate.
- **Docker deployments:** Use official container images for conductors and workers.
- **Command-line tools and MCP:** Use [xyCLI](https://github.com/pixlcore/xycli) to manage jobs and servers from your terminal, or connect an AI assistant through its [MCP server](https://github.com/pixlcore/xycli/blob/main/docs/mcp.md).
- **Richer job search:** Find runs using filters and tags, and save searches for quick access.
- **Dark mode:** Choose the appearance that feels comfortable for you.

The complete application is free, open source, and self-hosted, with no telemetry or feature gates. Optional [paid support](https://xyops.io/#pricing) helps fund development and provides direct assistance for teams that want it.

## Still free and open source

Cronicle v1 remains under its [MIT license](LICENSE.md). xyOps uses the [BSD-3-Clause license](https://github.com/pixlcore/xyops/blob/main/LICENSE.md), another permissive open-source license with very similar freedoms.

| Topic | Cronicle v1: MIT | xyOps: BSD-3-Clause |
|-------|-----------------|--------------------|
| Personal and commercial use | Allowed | Allowed |
| Modification, redistribution, and commercial forks | Allowed | Allowed |
| Publishing your modifications | Not required | Not required |
| Notices to retain | Copyright and permission notice | Copyright, license conditions, and disclaimer; binary distributions must reproduce them in accompanying materials |
| Express non-endorsement clause | No | Yes: the copyright holder's and contributors' names cannot endorse or promote a derived product without prior written permission |
| Warranty and liability | Warranty disclaimer and liability limitation | Warranty disclaimer and liability limitation |

The non-endorsement clause is why I chose BSD-3-Clause: it helps prevent someone from using our names to suggest we endorse their fork. It does not prohibit commercial forks or redistribution. See the [MIT](https://opensource.org/license/mit) and [BSD-3-Clause](https://opensource.org/license/bsd-3-clause) texts for the full terms.

## What happens on January 1, 2027?

On January 1, 2027, I will mark this Cronicle v1 repository as a **public, read-only archive** and leave it available indefinitely. The source code, releases, and documentation will remain available for reference and download.

Your installed v1 software will continue to run, but it will receive **no further updates, bug fixes, or security patches from me**. Please plan your move to xyOps before then if you can.

There are also independent forks of Cronicle v1, such as [Cronicle Edge](https://github.com/cronicle-edge/cronicle-edge). You are welcome to explore those if they suit your needs. I cannot speak for their maintenance plans or long-term availability; each project is run by its own maintainers.

## Come join us

Whether you have one nightly script or a whole fleet of workers, you are welcome in the xyOps community. Bring your questions, tell us what you use Cronicle for, and let us help you make the move:

### Community and support

- [GitHub Discussions](https://github.com/pixlcore/xyops/discussions) for questions, migration help, and community conversations
- [GitHub Issues](https://github.com/pixlcore/xyops/issues) for reproducible bugs and feature requests
- [Discord](https://discord.gg/FTzqmbGbdd) to chat with us and other users
- [LinkedIn](https://linkedin.com/company/pixlcore) for project and company updates

### Follow along

- [Mastodon](https://mastodon.social/@pixlcore)
- [Bluesky](https://bsky.app/profile/pixlcore.bsky.social)
- [X / Twitter](https://x.com/PixlCoreCom)
- [YouTube](https://www.youtube.com/@PixlCore-Media)
- [TikTok](https://www.tiktok.com/@pixlcoremedia)
- [Instagram](https://www.instagram.com/pixlcoremedia/)
- [Reddit](https://sh.reddit.com/r/xyOps)

## Looking for the original README?

The previous README is preserved in [README-v1.md](README-v1.md), including the Cronicle v1 overview, documentation links, and project credits.

## Thank you

To everyone who has used Cronicle v1 and helped me along the way: **thank you**. Every bug report, thoughtful suggestion, patch, documentation improvement, and patient round of testing helped make Cronicle better. To those who answered questions, helped another user get started, donated, or simply told a friend about the project, thank you for giving your time and support so generously.

And to everyone who quietly ran Cronicle day after day, trusting something I built to take care of your work: thank you, too. You were part of this story even if we never exchanged a message.

I am deeply grateful for these 12 years, and I hope to see you in the next chapter.

With gratitude,

**Joe**
