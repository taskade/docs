# AGENTS.md

Instructions for AI coding agents that read or change this repository.

## What this repository is

This repository is the source of [docs.taskade.com](https://docs.taskade.com). GitBook syncs it from the `main` branch.

* `SUMMARY.md` is the navigation. A page that is not in `SUMMARY.md` does not appear on the site.
* `README.md` is the home page of the site. It uses GitBook syntax.
* `.github/README.md` is the front page of this repository on GitHub. It is not in `SUMMARY.md`, so it is not a page on the site. Use plain GitHub Markdown in it.
* `.gitbook.yaml` holds the redirects for renamed pages.
* Images live in `.gitbook/assets/`.

## Use Taskade from an agent

To use Taskade and not edit these docs, start here. The full guide is [getting-started/ai-agents.md](getting-started/ai-agents.md).

* Skill: read [`https://www.taskade.com/SKILL.md`](https://www.taskade.com/SKILL.md). Install the skills with `npx skills add taskade/skills` ([github.com/taskade/skills](https://github.com/taskade/skills)).
* Hosted MCP server: connect to [`https://www.taskade.com/mcp`](https://www.taskade.com/mcp). The server package is at [github.com/taskade/mcp](https://github.com/taskade/mcp).
* Taskade CLI: `npx -y @taskade/cli plug <client> --json` shows the change for one MCP client and changes nothing. `npx -y @taskade/cli doctor --json` checks a connection. The guide is [apis-living-system-development/cli.md](apis-living-system-development/cli.md), and the source is at [github.com/taskade/cli](https://github.com/taskade/cli).
* API references: [REST API v1](https://www.taskade.com/api/documentation/v1) and [Action API v2](https://www.taskade.com/api/documentation/v2). Add `/json` to each URL for the OpenAPI JSON.
* These docs: search them over MCP at `https://docs.taskade.com/~gitbook/mcp` (public, no sign-in). Add `.md` to a page URL for Markdown. The index is [docs.taskade.com/llms.txt](https://docs.taskade.com/llms.txt).
* More: [taskade.com/llms.txt](https://www.taskade.com/llms.txt), [taskade.com/models](https://www.taskade.com/models) for AI models, and [taskade.com/changelog](https://www.taskade.com/changelog) for releases.

## Rules for a change

* Keep each page URL. Do not rename or move a file unless you add a redirect to `.gitbook.yaml`.
* Use relative links between pages, for example `../automation/README.md`.
* Use GitBook blocks for callouts: `{% hint style="info" %}` … `{% endhint %}`.
* Many pages have a twin on [taskade.com/docs](https://www.taskade.com/docs) or [taskade.com/learn](https://www.taskade.com/learn). The last line of the page names it (`_This page is also published at …_` or `_Step-by-step guide on taskade.com/learn: …_`). A hint on each REST API v1 page links its generated reference. When you change a fact, change both, or open an issue.
* After you add, remove, or bring up to date a twin, run the twin check. See [Twin check](#twin-check).
* Never commit a token, a password, an internal URL, or a customer name. Use placeholders such as `<paste-your-token-here>`.

## Twin check

`.github/twins.lock.json` keeps two values for each twin: a hash of the article body of the taskade.com Markdown copy, and the fact tokens of that body. A fact token is a number or a range with a unit, a plan gate, a **bold UI label**, a UI path, or a `backticked name`. A URL in inline code is a fact token. Other URLs are not. An ISO date in inline code reads as `<date>`, so an example date does not count as a fact. The header block of the copy and its `- Updated:` line are not part of the body.

| Command | When to run it |
| --- | --- |
| `node .github/scripts/check-twins.mjs --offline` | Before a pull request. It checks that the footers and the lock agree. It uses no network. |
| `node .github/scripts/check-twins.mjs` | To see which twins changed a fact on taskade.com. It prints the added and removed fact tokens. |
| `node .github/scripts/check-twins.mjs --update` | After you add or remove a twin footer. It adds new twins to the lock and drops removed ones. |
| `node .github/scripts/check-twins.mjs --update <twin-url>` | After you bring a page up to date with its twin. It records the current hash and fact tokens of that twin. |
| `node .github/scripts/check-twins.mjs --update --all` | After a change to the script. It records the current hash and fact tokens of every twin. |

Commit `.github/twins.lock.json` after each `--update`. A weekly job runs the check. If the fact tokens of a twin change, the job opens or updates the "Twin page drift" issue with the added and removed tokens. A change of wording only does not open the issue. When the check passes, the job closes the issue.

## Product facts

Run `node .github/scripts/check-facts.mjs` and `node .github/scripts/check-twins.mjs --offline` before you open a pull request. The first fails on known-wrong facts, the second on a twin footer that does not match the lock. Pull requests run both in CI.

* A plan gate is exact. Check it against [taskade.com/pricing](https://www.taskade.com/pricing). For example, SSO/SAML is on Business and up, SCIM is on Enterprise only, and custom domains are on Starter and up.
* A capability count is never published. Write "multiple project views" and "built-in tools", not a number.
* Do not name a specific AI model as the default. Write "frontier models from top AI labs". **Auto** is the default model.
* Write "Taskade Genesis" and "Taskade EVE" on first mention.
* Hosted MCP is inbound: an AI client works in Taskade. The hosted server works on every plan, Free included, with a daily limit on tool calls. Outbound MCP runs in an automation with the MCP Client step, in Taskade EVE chat, or in a custom agent with its MCP Client tool.
