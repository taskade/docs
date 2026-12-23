# Taskade documentation

[![Docs: docs.taskade.com](https://img.shields.io/badge/docs-docs.taskade.com-0A66C2)](https://docs.taskade.com)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-lightgrey)](https://github.com/taskade/docs/blob/main/LICENSE)
[![MCP Registry: io.github.taskade/mcp-server](https://img.shields.io/badge/MCP%20Registry-io.github.taskade%2Fmcp--server-6E56CF)](https://registry.modelcontextprotocol.io/?q=io.github.taskade%2Fmcp-server)

Describe an app in one prompt, and Taskade Genesis builds it as a live app with its data in projects, its AI agents and its automations. You can share the app with a link, put it on your own domain (Starter and up), let visitors sign in, or start from a ready App Kit.

## Try it in one line

```bash
# Claude Code: connect the hosted Taskade MCP server. Then type /mcp and sign in.
claude mcp add --transport http taskade https://www.taskade.com/mcp

# Any supported client: list the AI clients on your computer and the command to connect each one
npx @taskade/cli plug

# Any coding agent: install the Taskade skills
npx skills add taskade/skills
```

To let an AI agent set itself up, paste this line into the agent:

```text
Set up Taskade for me. Read and follow https://www.taskade.com/SKILL.md
```

The skills command installs skill files, not the server. Add `https://www.taskade.com/mcp` to that agent too. If a connection fails, `npx @taskade/cli doctor` shows why. The hosted MCP server works on every plan, Free included, with a daily limit on tool calls. For other MCP clients, see [Hosted Taskade MCP](https://docs.taskade.com/developers/workspace-mcp/genesis-app-mcp).

## What you can build

| Capability | What it does | Docs |
| --- | --- | --- |
| Apps from one prompt | Taskade Genesis turns a plain-English prompt into a live, hosted app with screens, data, AI agents and automations. The app runs in your own workspace. | [Taskade Genesis overview](https://docs.taskade.com/taskade-genesis/genesis) |
| Sign-in, roles and your own domain | GenesisAuth adds sign-in to an app on every plan. Sign-in does not hide the rows of other users. Turn on **Private entries** (off by default) to show each user only their own rows. Each app user is an Admin or a Member. Custom domains are on Starter and up, and Taskade turns on HTTPS for you. | [Add login and roles](https://docs.taskade.com/run-your-business-on-genesis/run-your-business/add-login-and-roles) and [Put your app on your own domain](https://docs.taskade.com/taskade-genesis/space-apps-guide/custom-domains) |
| AI agents with knowledge and tools | AI agents answer from your projects, use tools and work in teams. They also run inside apps and automations. | [AI features overview](https://docs.taskade.com/ai-features/ai-features) |
| Automations with triggers and integrations | A trigger starts each automation. Its steps use AI agents and 100+ integrations to do the work. Taskade keeps a log of every run. | [Automations overview](https://docs.taskade.com/automations/automation) |
| App Kits you can clone | An App Kit is a ready Taskade Genesis app with its projects, agents and automations. Clone a free kit, then change it by chat with Taskade EVE. Creators can also sell paid App Kits. | [Publish and clone your apps](https://docs.taskade.com/community-and-sharing/community-and-sharing/publish-and-clone) |
| Developer platform | REST API v1 and Action API v2 accept the same personal access token or OAuth 2.0 access token. Signed webhooks send Taskade events to your app (Pro and up). | [Developer platform](https://docs.taskade.com/developers/developer-home) |
| Hosted MCP server | Add `https://www.taskade.com/mcp` to an MCP client and sign in. The client can then work with projects, tasks, agents, automations, App Kits and app source. It can also ask Taskade EVE to build an app. | [Hosted Taskade MCP](https://docs.taskade.com/developers/workspace-mcp/genesis-app-mcp) |
| Bring your own key | Add an API key from your AI provider, then pick a model under **Your keys**. Your AI agents, Taskade EVE app builds and automation AI steps on that model run on your provider account. Your provider bills you for that AI use, and Taskade adds a step fee for some steps. Keys from OpenAI, Anthropic and Google work on Pro and up. Keys from more providers need Business and up. | [Bring your own key](https://docs.taskade.com/ai-features/ai-features/bring-your-own-key) |

## For AI agents

* Read [`https://www.taskade.com/SKILL.md`](https://www.taskade.com/SKILL.md) first. It tells an agent how to connect to Taskade and which tools fit each job. The skills are open source at [github.com/taskade/skills](https://github.com/taskade/skills).
* Connect to the hosted MCP server at [`https://www.taskade.com/mcp`](https://www.taskade.com/mcp). The server package and agent plugin are at [github.com/taskade/mcp](https://github.com/taskade/mcp).
* Search these docs over MCP at `https://docs.taskade.com/~gitbook/mcp` (public, no sign-in).
* Add `.md` to the URL of a docs.taskade.com page to get the page as Markdown.
* Read the indexes for agents: [taskade.com/llms.txt](https://www.taskade.com/llms.txt) and [docs.taskade.com/llms.txt](https://docs.taskade.com/llms.txt).
* Read the live API references: [REST API v1](https://www.taskade.com/api/documentation/v1) ([OpenAPI JSON](https://www.taskade.com/api/documentation/v1/json)) and [Action API v2](https://www.taskade.com/api/documentation/v2) ([OpenAPI JSON](https://www.taskade.com/api/documentation/v2/json)).
* Find the AI models of Taskade at [taskade.com/models](https://www.taskade.com/models) and each new release at [taskade.com/changelog](https://www.taskade.com/changelog).

## Where to start

* Build an app from a prompt: [taskade.com/create](https://www.taskade.com/create)
* Start from a ready App Kit: [taskade.com/apps](https://www.taskade.com/apps)
* Read how Taskade Genesis works: [Taskade Genesis overview](https://docs.taskade.com/taskade-genesis/genesis)
* Connect your AI agent to Taskade: [Connect an AI Agent](https://docs.taskade.com/quick-start/ai-agents)

## About this repository

This repository is the source of [docs.taskade.com](https://docs.taskade.com), the documentation for Taskade, Taskade Genesis and Taskade EVE. GitBook syncs the `main` branch to the site, and GitHub shows this file only on the repository page.

## Developer links

| Resource | Link |
| --- | --- |
| Documentation site | [docs.taskade.com](https://docs.taskade.com) |
| REST API reference | [taskade.com/docs/rest](https://www.taskade.com/docs/rest) |
| Live API reference, REST API v1 | [taskade.com/api/documentation/v1](https://www.taskade.com/api/documentation/v1) |
| Live API reference, Action API v2 | [taskade.com/api/documentation/v2](https://www.taskade.com/api/documentation/v2) |
| OpenAPI spec, REST API v1 | [taskade.com/api/documentation/v1/json](https://www.taskade.com/api/documentation/v1/json) |
| OpenAPI spec, Action API v2 (beta) | [taskade.com/api/documentation/v2/json](https://www.taskade.com/api/documentation/v2/json) |
| Hosted MCP server (add it to your MCP client) | `https://www.taskade.com/mcp` |
| MCP guide | [taskade.com/docs/mcp](https://www.taskade.com/docs/mcp) |
| MCP server package and agent plugin (open source) | [github.com/taskade/mcp](https://github.com/taskade/mcp) |
| CLI that connects an AI client to the MCP server (open source) | [github.com/taskade/cli](https://github.com/taskade/cli) |
| Agent skill | [taskade.com/SKILL.md](https://www.taskade.com/SKILL.md) |
| Agent skills (open source) | [github.com/taskade/skills](https://github.com/taskade/skills) |
| All public Taskade repositories | [github.com/taskade](https://github.com/taskade) |
| `llms.txt` | [taskade.com/llms.txt](https://www.taskade.com/llms.txt) |
| AI models | [taskade.com/models](https://www.taskade.com/models) |
| Changelog | [taskade.com/changelog](https://www.taskade.com/changelog) |
| Personal access tokens | [taskade.com/settings/api](https://www.taskade.com/settings/api) |

## Contribute

`SUMMARY.md` is the navigation of the site. Each entry links a page title to its Markdown file. A file that is not in `SUMMARY.md` does not appear on the site. The root `README.md` is the home page of the site.

To change a page:

1. Read [contributing.md](https://github.com/taskade/docs/blob/main/contributing.md), [AGENTS.md](https://github.com/taskade/docs/blob/main/AGENTS.md) and [SECURITY.md](https://github.com/taskade/docs/blob/main/SECURITY.md).
2. Find the file of the page in [SUMMARY.md](https://github.com/taskade/docs/blob/main/SUMMARY.md).
3. Edit the file. Keep the GitBook blocks of the page as they are.
4. If you move or rename a file, add a redirect to [.gitbook.yaml](https://github.com/taskade/docs/blob/main/.gitbook.yaml).
5. Run `node .github/scripts/check-facts.mjs` and `node .github/scripts/check-twins.mjs --offline`.
6. Open a pull request against `main`.

## License

The content of this repository is under the [Creative Commons Attribution 4.0 International](https://github.com/taskade/docs/blob/main/LICENSE) license.
