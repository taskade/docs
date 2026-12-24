---
description: >-
  Pick the right Taskade MCP path by what you want to do: the hosted server, the local Workspace MCP server, or the MCP Client connector in an automation.
---

# Which Taskade MCP Do I Want?

MCP lets an AI assistant such as Claude work in your Taskade projects, and it lets Taskade call the tools of another service.

Taskade uses MCP in two directions. Choose a path by what starts the connection: an AI client that connects to Taskade, or a Taskade automation, Taskade EVE, or a custom agent that calls out.

{% hint style="info" %}
**In short:** To use Taskade from Claude, Codex, Grok Build (formerly Cursor), VS Code, or ChatGPT, use the [hosted Taskade MCP](genesis-app-mcp.md) at `https://www.taskade.com/mcp` (every plan, Free included). To call another MCP server from Taskade, use the [MCP Client connector](https://www.taskade.com/learn/connect/mcp-client-integration) in an automation (every plan).
{% endhint %}

## Pick a path in two questions

Answer the questions from the top. Stop at the first match:

```text
  Does Taskade call another MCP server?
  ├── Yes ──▶ MCP Client connector
  │           in an automation (every plan)
  └── No: an AI client works in Taskade
      │
      Need a REST API v1 operation that
      hosted MCP does not expose? (For
      example: generate agent, media
      delete)
      ├── Yes ──▶ Workspace MCP (local stdio)
      │           with --legacy
      └── No ───▶ Hosted Taskade MCP
                  (every plan)
```

## Inbound: an AI client connects to Taskade

If you need a REST API v1 operation that the hosted server does not expose, use Workspace MCP with `--legacy`. Otherwise, use the hosted server.

<figure><img src="https://www.taskade.com/newsletters/uploads/1/nl-1202-mcp-hero-v3.gif" alt="An AI tool connects through the Taskade MCP server and adds follow-up tasks to a Taskade project"><figcaption><p>In inbound MCP, an AI client works in your workspace, for example to add follow-up tasks to a project.</p></figcaption></figure>

| I want to | Use | Where and auth |
|---|---|---|
| Have Claude **read and write my tasks** | **[Hosted Taskade MCP](genesis-app-mcp.md)** or **[Workspace MCP](workspace-mcp.md)** | Hosted HTTPS with OAuth 2.0 or a personal access token, or local stdio with a personal access token |
| **Work on my workspace from my IDE** and edit Taskade Genesis app source | **[Hosted Taskade MCP](genesis-app-mcp.md)** | `https://www.taskade.com/mcp` |
| Find an App Kit and copy it, create an automation that starts Off, ask Taskade EVE to build an app, or turn on public agent access | **[Hosted Taskade MCP](genesis-app-mcp.md)** | `https://www.taskade.com/mcp` |
| Generate agents, or delete media | **[Workspace MCP](workspace-mcp.md)** with `--legacy` | Local stdio with a personal access token |

| | Hosted Taskade MCP | Workspace MCP |
| --- | --- | --- |
| Install | None | `npx -y @taskade/mcp-server` |
| Sign-in | OAuth 2.0 with PKCE, or a personal access token | A personal access token in `TASKADE_API_KEY` |
| Plan | Every plan, Free included, with a daily limit on tool calls | Default: the plan rule of the hosted server. With `--legacy`: the access rules of each API call |
| Edits Taskade Genesis app source | Yes | Default: yes. With `--legacy`: no |
| Surface | Most of the Action API v2 | Default: the hosted tools, forwarded to the hosted server. With `--legacy`: REST API v1, plus some Action API v2 tools |

Since version 1.0.0, `@taskade/mcp-server` forwards each request to the hosted server by default. `--legacy` starts the REST API v1 tools of version 0.2.

There are three ways to connect a client to the hosted server. [Hosted Taskade MCP](genesis-app-mcp.md#connecting-your-client) has the steps for each one:

- For an agent that sets itself up, paste `Set up Taskade for me. Read and follow https://www.taskade.com/SKILL.md` into the agent.
- For the Taskade skills in your agent, run `npx skills add taskade/skills`. It installs the skill files only, so you add the server too.
- For one client connected from a terminal, run `npx @taskade/cli plug`. It lists the AI clients on your computer and the command to connect each one. See [Taskade CLI](cli.md).

{% hint style="info" %}
**Note:** Neither MCP server uploads media. Upload a file with the REST API ([`media-upload`](https://www.taskade.com/docs/rest/media-upload)) or the Action API ([`upload-media`](https://www.taskade.com/docs/actions/upload-media)).
{% endhint %}

Hosted MCP can create an automation that starts Off, add a step to it, and turn it on or off. It can ask Taskade EVE to build a new app or to change an app. The user clicks **Run** in the open Taskade tab, and the build spends AI credits. It can also find an App Kit and copy it as a new app, and edit the source of an existing app. An edit to a live app can go live on its own. The local server does these jobs in the default mode, and none of them with `--legacy`.

Neither server publishes an app that is not live yet. The workspace owner can make one list of an app readable by signed-in users only with the hosted tool `set_app_list_private`. Do every other change to who can use the data of an app in the **Publish** menu of the app in Taskade.

## Outbound: Taskade calls another MCP server

Three parts of Taskade can call another MCP server: an automation, Taskade EVE, and a custom agent.

| I want to | Use | Where and auth |
|---|---|---|
| **Call the tools of another MCP server from Taskade** | **[MCP Client connector](https://www.taskade.com/learn/connect/mcp-client-integration)** | An automation step with the HTTPS URL of the remote server and an optional bearer token |

- The MCP Client connector runs on every plan, including Free.
- In chat, Taskade EVE can call the tools of the MCP servers that your workspace connects on the [MCP servers](https://www.taskade.com/learn/connect/mcp-servers) tab.
- A custom agent can call a server from the **MCP servers** tab with its **MCP Client** tool. Each call waits for approval by default. Only an Owner, Admin, or Editor gets the tool in chat, and a public chat never gets it.
- A custom agent can also trigger an automation that has an **MCP Client** step. The automation returns the result.
- For services without MCP, Taskade has [100+ native integrations](https://www.taskade.com/integrations). Premium integrations, for example Slack, Gmail, and Notion, need a paid plan.

## Set this up with your coding agent

Paste this block into your coding agent to connect it.

{% code overflow="wrap" %}
```text
Connect to the hosted Taskade MCP server at https://www.taskade.com/mcp over Streamable HTTP. If you support interactive sign-in, use OAuth 2.0 with PKCE and dynamic client registration. If you can only send headers, send "Authorization: Bearer <token>" with a personal access token from https://www.taskade.com/settings/api. Any Taskade plan works, Free included, with a daily limit on tool calls. First call list_spaces and page until hasNextPage is false. Then call inspect_space on one workspace and report what you can see. Do not write anything until I confirm.
```
{% endcode %}

## Frequently asked questions

### What is the difference between hosted Taskade MCP and Workspace MCP?

Hosted Taskade MCP runs at `https://www.taskade.com/mcp`, needs no install, and signs in with OAuth 2.0 or a personal access token. Workspace MCP is the npm package `@taskade/mcp-server`, which runs on your computer over stdio with a token in `TASKADE_API_KEY`. Since version 1.0.0, it forwards each request to the hosted server by default.

### Can an AI client build a Taskade Genesis app over MCP?

Yes. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Hosted Taskade MCP can ask Taskade EVE to build one. You click **Run** in the open Taskade tab, and the build uses AI credits.

### Can an MCP server publish my app?

No. Neither MCP server publishes an app that is not live yet. An edit to an app that is already live can go live on its own.

## Next steps

- [Hosted Taskade MCP](genesis-app-mcp.md): set up Claude, Claude Code, Codex, Grok Build, VS Code, ChatGPT, or Devin Desktop (formerly Windsurf). The server has its own setup page at [taskade.com/mcp](https://www.taskade.com/mcp).
- [MCP developer docs](https://www.taskade.com/docs/mcp): the MCP pages on taskade.com.
- [Taskade App Factory](https://www.taskade.com/apps): App Kits that hosted MCP can find and copy.
- [Workspace MCP](workspace-mcp.md): install the local server.
- [MCP Client connector](https://www.taskade.com/learn/connect/mcp-client-integration): call another MCP server from an automation.
- [Taskade API overview](developers/api.md): every Taskade API surface on one page.
- [Run your live app with an AI client](run-your-app-with-ai.md): read and update the data of a Taskade Genesis app from chat.
- [Workspace MCP: Advanced](workspace-mcp-advanced.md): token scope, rate limits, and troubleshooting.
- [MCP Connectors (Model Context Protocol)](https://help.taskade.com/en/articles/13929698-mcp-connectors-model-context-protocol): the help center article on both MCP directions.

---

_This page is also published at [taskade.com/docs/mcp/choose](https://www.taskade.com/docs/mcp/choose)._
