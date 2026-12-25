---
description: >-
  Connect Claude, Claude Code, Codex, Grok Build, VS Code, ChatGPT, Devin Desktop (formerly Windsurf), or any MCP client to the hosted Taskade MCP server at taskade.com/mcp.
---

# Hosted Taskade MCP

The hosted Taskade MCP server lets Claude, ChatGPT or another AI assistant add tasks, prompt your AI agents and edit your Taskade Genesis apps for you. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Connect Claude, Codex, Grok Build (formerly Cursor), VS Code, ChatGPT, or any MCP client to your Taskade workspace through the hosted server at `https://www.taskade.com/mcp`. You install nothing: add the URL, sign in, and your client can work with projects, tasks, agents, automations, App Kits, and Taskade Genesis app source. It can also ask Taskade EVE to build an app.

{% hint style="info" %}
**TL;DR:** Add `https://www.taskade.com/mcp` to your MCP client and sign in with Taskade. You sign in with your browser, so you need no API key. It works on every plan, Free included, with a daily limit on tool calls. [Taskade MCP Server Questions](mcp-questions.md) has a short answer for each client. For a local server that wraps REST API v1 in legacy mode, see [Workspace MCP](workspace-mcp.md).
{% endhint %}

```text
┌──────────────────────────────┐
│  Your MCP client             │
│  Claude · Codex · Grok Build │
└──────────────┬───────────────┘
               │  1. Add the URL
               ▼
┌──────────────────────────────┐
│  Taskade sign-in (OAuth)     │
│  or a personal access token  │
└──────────────┬───────────────┘
               │  2. Call list_spaces
               ▼
┌──────────────────────────────┐
│  Your workspaces             │
│  projects · tasks · agents   │
│  automations · app/ source   │
└──────────────────────────────┘
```

This is the **inbound** direction: an AI client reaches into Taskade. If you want Taskade to call another MCP server, see [Which Taskade MCP do I want?](mcp-overview.md).

## Before you start

Check the plan, your role, and your client before you connect.

| Requirement | Details |
| --- | --- |
| Plan | Every plan, Free included. The plan of each workspace sets a daily limit on tool calls for each person: Free 100, Starter 1,000, Pro 2,000, Business 5,000, Max and Enterprise 10,000. The limit resets at your local midnight. At the limit, write tools stop, and read tools go on to twice the limit. On Free, you need a verified email. `list_spaces` leaves out a workspace whose plan has no MCP access. When it leaves out every workspace on the last page, the response adds `hiddenForPlan` and a `hint` to show the user. |
| Client | Any client that supports remote MCP servers over HTTP. The setup for common clients is below. |
| Credential | Nothing to prepare for OAuth clients. For a client that only takes headers, a [personal access token](developers/personal-tokens.md). |

Your workspace role sets what each tool can do:

| Action | Role you need |
| --- | --- |
| Browse the workspace | Any member |
| Write app source with `write_file` | Editor or above |
| Project and task tools | The same permission checks as the Taskade app |
| Start an automation with `run_flow` | Permission to run automations in the workspace |
| Read run results with `get_flow_runs` | Permission to edit automations |
| Turn an automation on or off with `switch_automation`, or change its fields with `edit_automation` | Editor or above |
| Create an automation with `create_automation`, or add a step with `add_automation_step` | Editor or above |
| Ask Taskade EVE to build a new app with `build_app` | A role that can add an app to the workspace |
| Ask Taskade EVE to change an app with `build_app` | A role that can start a Taskade EVE chat in the app |
| Copy an App Kit with `clone_kit` | A role that can add an app to the workspace that gets the copy |
| Put an agent on a public link with `enable_public_agent_access` | The same permission as **Share > Public** of the agent in Taskade |
| Read who can use the lists of an app with `app_access` | Permission to edit the app |
| List the accounts of an app and set its sign-up mode with `app_users` | Owner of the workspace |
| List your apps and their health with `list_my_apps` | Any member. Editor or above also sees the page files of an app |
| List or restore the versions of an app with `app_versions` | Editor or above |
| Export an app as a .tsk file with `export_app` | Owner or Admin of the workspace, on Pro and above |
| Read the role instructions of an agent with `get_agent` or `inspect_space` | Permission to edit agents. Other members see the agent name and metadata |

{% hint style="info" %}
**Note:** Taskade adds tools as the [Action API v2](api-v2-reference.md) grows, so the tool list can change. Your client shows the current list after it connects.
{% endhint %}

## Server details

Every client uses the same endpoint and the same two sign-in options.

| Setting | Value |
| --- | --- |
| Server URL | `https://www.taskade.com/mcp` |
| Transport | Streamable HTTP (remote). No local install. |
| Sign-in for interactive clients | OAuth 2.0 with PKCE. The server supports dynamic client registration, so you do not register an app. |
| Sign-in for header-based clients | `Authorization: Bearer <personal access token>` |
| OAuth discovery | `https://www.taskade.com/.well-known/oauth-protected-resource/mcp` |
| API catalog (RFC 9727) | `https://www.taskade.com/.well-known/api-catalog`. It links this server, the REST API v1 spec, and the Action API v2 spec |
| Public tool list | `https://www.taskade.com/.well-known/mcp/tools.json`. It needs no sign-in. It gives the `count` of tools, and the name, the title, and the read-only, destructive, and open-world hints of each tool |
| Server card | `https://www.taskade.com/.well-known/mcp/server-card.json`. It gives the server name and version, the transport, the capabilities (tools, resources, and prompts), and the sign-in schemes `oauth2` and `bearer` |
| MCP Registry name | `io.github.taskade/mcp-server` in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=taskade). The entry lists this server as a `streamable-http` remote, and the local `@taskade/mcp-server` package |
| Setup page | [taskade.com/mcp](https://www.taskade.com/mcp) in a browser |

## What you can do

A connected client can read your workspace and make changes in it.

| Area | What the client can do | Tools |
| --- | --- | --- |
| Browse | Read the workspace as a file tree | [Browse & app editing](#browse-and-app-editing) |
| Read data | List and read projects, tasks, fields, agents, automations, templates, and media | [Read workspace data](#read-workspace-data) |
| Edit tasks | Create, update, complete, move, and delete tasks, with dates, notes, assignees, and fields | [Task writes](#task-writes) |
| Projects and agents | Create, copy, rename, complete, and share projects, and add or rename custom fields. Create, update, and prompt agents, attach knowledge, and put an agent on a public link | [Create & orchestrate](#create-and-orchestrate) |
| App source | Edit the source files of your Taskade Genesis app | [Browse & app editing](#browse-and-app-editing) |
| Automations | Run an automation that is On and starts with the **Agent Tool** trigger ("When asked"), and read its run history | [Run automations](#run-automations) |
| Automation settings | Turn an automation on or off, and change the values of the fields of its steps | [Change automations](#change-automations) |
| New automations | Create an automation that starts Off, with a start and a line of steps. Add one step to an automation that is Off: an integration step, a filter, a branch, a loop, a wait, or an approval. The step goes at the end of the automation, or at the end of a loop or a branch path | [Create automations](#create-automations) |
| Taskade EVE | Ask Taskade EVE to build a new app or to change an app, and follow the build. Nothing runs until the user approves the request in Taskade | [Build with Taskade EVE](#build-with-taskade-eve) |
| App kits | Find an App Kit and copy it into a workspace as a new app. List the App Kits that you published, and publish a new version | [App kits](#app-kits) |
| Apps | List your apps with a health line for each, list or restore the versions of an app, and export an app as a .tsk file | [Apps](#apps) |
| App access | Read who can use each list of an app, list the accounts of an app, and set whether anyone can sign up | [App access and sign-in](#app-access-and-sign-in) |
| Guides | Read short Taskade guides: how a workspace fits together, and step-by-step recipes | [Browse & app editing](#browse-and-app-editing) |

### What the hosted server cannot do

Some work stays in the Taskade app or in another API.

| The hosted server cannot | Use instead |
| --- | --- |
| Remove or move a step, connect an account, or pick a different start | Taskade EVE, or the automation in Taskade. `create_automation` builds one line of integration steps. `add_automation_step` adds one step, and that step can be a filter, a branch, a loop, a wait, or an approval (see [Create automations](#create-automations)). `switch_automation` and `edit_automation` turn an automation on or off and change the fields that a read shows (see [Change automations](#change-automations)) |
| Publish an app that is not live yet | The **Publish** menu of the app in Taskade. To build a new app or change an app, `build_app` asks Taskade EVE (see [Build with Taskade EVE](#build-with-taskade-eve)). `clone_kit` copies an App Kit as a new app, and the copy starts as a draft (see [App kits](#app-kits)). MCP edits the source of an existing app, and an edit to a live app can go live on its own (see [Tips and gotchas](#tips-and-gotchas)). `publish_kit_version` releases a new version of a kit you already published |
| Open a list of an app to more people, or set any access other than signed-in users only | The **Publish** menu of the app in Taskade, under **Who can use this app's data**. `app_access` reads the setting of each list, and `set_app_list_private` can make one list readable by signed-in users only (see [App access and sign-in](#app-access-and-sign-in)) |
| Change the role of an app account, turn an account off or on, or add a person | **App users** in Taskade. `app_users` lists the accounts and sets the sign-up mode (see [App access and sign-in](#app-access-and-sign-in)) |
| Buy a paid App Kit | The kit page. `clone_kit` copies a paid kit only after you buy it |
| Upload or delete media | The REST API ([`media-upload`](https://www.taskade.com/docs/rest/media-upload)) or the Action API ([`upload-media`](https://www.taskade.com/docs/actions/upload-media), [`delete-media`](https://www.taskade.com/docs/actions/delete-media)) |
| Export or soft-delete a project | The Action API v2: `exportProject` and `archiveProject`. To archive a project as completed, use `complete_project` |
| Register webhooks | The [Webhook Registration API](webhooks.md#webhook-registration-api) |

For a Taskade EVE job, the client sends the request with `build_app`, and the user approves it in Taskade. If the server does not list `build_app`, the client can write the request for the user to paste into Taskade EVE.

## Connecting your client

Pick your client below. Each section gives the exact config or command, then the sign-in step.

{% hint style="success" %}
**Tip:** Settings → **API** → **MCP connection** in Taskade has **Copy MCP URL**, **Add to Claude**, **Add to Grok Build**, and **Add to VS Code**. Under **Advanced: use a personal access token**, **Connect Grok Build** and **Connect Claude** copy a JSON config with a personal access token placeholder.
{% endhint %}

There are three ways to start. Each one ends with the same server and the same sign-in.

| You want | Use | What it does |
| --- | --- | --- |
| An agent that sets itself up | Paste `Set up Taskade for me. Read and follow https://www.taskade.com/SKILL.md` into the agent | The agent reads the Taskade skill and adds the server. You install nothing |
| The Taskade skills in your agent | `npx skills add taskade/skills`, or the plugin for [Claude Code, Codex, or Gemini CLI](#claude-code) | The command installs the skill files only, so you add the server too. The plugin adds the skills and the server |
| One client connected from a terminal | `npx @taskade/cli plug` | The [Taskade CLI](cli.md) lists the AI clients on your computer and the command to connect each one. See [Connect with one command](#connect-with-one-command) |

### Connect with one command

The [Taskade CLI](cli.md) ([`@taskade/cli`](https://github.com/taskade/cli)) is an open-source command-line tool that adds the hosted server to Claude Code, Codex, Grok Build, or VS Code. You need Node.js 18 or later. The hosted server works on every Taskade plan, Free included.

First, see which supported clients are on your computer:

```bash
npx @taskade/cli plug
```

This command lists the clients that it finds, then the other supported clients, each with the command to connect it. It changes nothing. Then run `plug` with the name of your client: `claude-code`, `codex`, `cursor` for Grok Build (formerly Cursor), `vscode`, or `claude-desktop`. For example:

```bash
npx @taskade/cli plug claude-code
```

Except for Claude Desktop, each command shows the change first. In a terminal, it asks before it changes anything. With no terminal, or for an AI agent that it knows, it only prints the change. For Claude Desktop, the CLI prints a link that opens the connector form of Claude, then the steps, because Claude keeps connectors in your Claude account.

After the change, the command starts the sign-in or tells you how to start it. You sign in to Taskade in your browser, so you need no token.

If the Taskade plugin is installed in Claude Code or Codex, that client has the server already, so you do not need `plug`. The CLI then says "Already connected" and changes nothing.

If a connection fails, run `doctor`. It changes nothing. When it knows the next step for a failed check, it prints that step below the check:

```bash
npx @taskade/cli doctor
```

[Taskade CLI](cli.md) has the command for each client, what each command changes and how to undo it, the lines of `doctor`, all options, the `--json` output for agents, and the token path for a machine with no browser.

### Claude (desktop and web)

Claude adds remote MCP servers as custom connectors. OAuth runs in your browser.

1. In Claude, open **Settings** → **Connectors**.
2. Click **Add custom connector**.
3. Type `Taskade` as the name. Paste `https://www.taskade.com/mcp` as the URL. Click **Add**.
4. Click **Connect**, then sign in to Taskade and allow access.

The Claude labels can change between releases. If you do not see **Connectors**, search the Claude help for "custom connectors".

### Claude Code

Install the Taskade plugin. It adds the server and the Taskade skills, which tell Claude which tool fits each job.

```bash
claude plugin marketplace add taskade/skills
claude plugin install taskade@taskade-skills
```

Then run `/mcp`, select **taskade**, and sign in. A Taskade plugin installs in other agent hosts too:

| Host | Install |
| --- | --- |
| Codex | `codex plugin marketplace add taskade/skills`, then install Taskade from the plugin list in Codex |
| GitHub Copilot CLI | `copilot plugin marketplace add taskade/mcp`, then `copilot plugin install taskade@taskade` |
| Gemini CLI | `gemini extensions install https://github.com/taskade/mcp --ref main` |

The plugin in [`taskade/skills`](https://github.com/taskade/skills) and the plugin in [`taskade/mcp`](https://github.com/taskade/mcp) both have the name `taskade`. Install one of the two. `taskade/skills` gets each new skill first.

Any other agent can read the Taskade skill at `https://www.taskade.com/SKILL.md`. In an agent that reads skills, this command installs all the Taskade skills from `taskade/skills`, but not the server:

```bash
npx skills add taskade/skills
```

After it, add `https://www.taskade.com/mcp` to the agent and sign in. The front-door skill also tells the agent how to read any Taskade page as Markdown. The agent sends `Accept: text/markdown` to the normal page URL.

Install the skills from one source only, because the plugin and the skills use the same names. Two other commands install Taskade skills:

- `npx skills add taskade/mcp` installs the generated copy of the same skills from the plugin repository.
- `npx skills add https://www.taskade.com` installs the same skills from taskade.com. It reads the agent skills index at `https://www.taskade.com/.well-known/agent-skills/index.json`, which lists every official skill of `taskade/skills`.

To add only the server, run one command:

```bash
claude mcp add --transport http taskade https://www.taskade.com/mcp
```

In Claude Code, type `/mcp`, select the Taskade server, and sign in. To share the server with your team, commit this `.mcp.json` file at the root of the repository:

```json
{
  "mcpServers": {
    "taskade": {
      "type": "http",
      "url": "https://www.taskade.com/mcp"
    }
  }
}
```

### Codex

Codex connects to the hosted server over Streamable HTTP and signs in with OAuth. Add the server, then sign in:

```bash
codex mcp add taskade --url https://www.taskade.com/mcp
codex mcp login taskade
```

The login command opens Taskade in your browser. Sign in and allow access. To install the Taskade skills too, use the Codex plugin command in the [Claude Code](#claude-code) section.

### Grok Build

Grok Build reads MCP servers from `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project).

```json
{
  "mcpServers": {
    "taskade": {
      "type": "http",
      "url": "https://www.taskade.com/mcp"
    }
  }
}
```

Save the file. Open the MCP settings of Grok Build, find **taskade**, and sign in when Grok Build asks.

### VS Code

VS Code reads MCP servers from `.vscode/mcp.json` in your workspace. The key is `servers`, not `mcpServers`.

```json
{
  "servers": {
    "taskade": {
      "type": "http",
      "url": "https://www.taskade.com/mcp"
    }
  }
}
```

You can also add the server from a terminal:

```bash
code --add-mcp '{"name":"taskade","type":"http","url":"https://www.taskade.com/mcp"}'
```

Start the server from `mcp.json`, and sign in when VS Code asks. Use the Taskade tools in Copilot Chat agent mode.

### ChatGPT

Open the [Taskade plugin in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6adaa1c62afc8191b378f12c8a6ea023), select **Connect**, and sign in to Taskade. You do not need an API key.

If you cannot use the plugin, add the server by hand. Use ChatGPT on the web and add a custom MCP server. It uses OAuth only. You do not need developer mode.

1. In ChatGPT, open **Plugins**.
2. Select the plus button, then select **Add custom MCP server**.
3. Type `Taskade` as the name and `https://www.taskade.com/mcp` as the server URL.
4. Select OAuth as the authentication.
5. Read the risk warning, select **I understand and want to continue**, then select **Create as a plugin**.
6. Sign in to Taskade when ChatGPT asks, and allow access.

Custom MCP servers are available on ChatGPT Business and Enterprise/Edu, on the web, and a workspace admin controls who can add one. The labels change often. The reference is the OpenAI help page [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt).

### Devin Desktop (formerly Windsurf)

Devin Desktop reads your MCP servers from `~/.config/devin/mcp_config.json`. On Windows, the file is `%APPDATA%\devin\mcp_config.json`. A remote server uses `url`.

```json
{
  "mcpServers": {
    "taskade": {
      "url": "https://www.taskade.com/mcp"
    }
  }
}
```

If Devin Desktop does not open a sign-in page, add the `headers` block from "Other clients" below.

### Other clients

Any client that can send a request header connects with a personal access token. This is the config that Taskade copies from Settings → **API** → **MCP connection** → **Advanced: use a personal access token**:

```json
{
  "mcpServers": {
    "taskade": {
      "type": "http",
      "url": "https://www.taskade.com/mcp",
      "headers": {
        "Authorization": "Bearer <paste-your-token-here>"
      }
    }
  }
}
```

{% hint style="warning" %}
**Warning:** Treat a config file that holds a token as a secret. Do not commit it. The token can do everything that your account can do.
{% endhint %}

A client that runs only local stdio servers can reach the hosted server through the `mcp-remote` bridge. It runs OAuth in your browser:

```json
{
  "mcpServers": {
    "taskade": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://www.taskade.com/mcp"]
    }
  }
}
```

Scripts, CI jobs, and agent frameworks cannot open a browser. Send `Authorization: Bearer $TASKADE_TOKEN` with a personal access token. See [Use a personal token with hosted MCP](developers/authentication.md#use-a-personal-token-with-hosted-mcp).

## First-time OAuth authentication

An interactive client signs in once, then keeps the token. The client does the OAuth work, and you only sign in and allow access:

```text
  Your MCP client            taskade.com                 You
  ───────────────            ───────────                 ───
  Connect to /mcp,  ──────▶  401 + OAuth metadata URL
  no token
  Register, start   ──────▶  Sign-in and consent  ─────▶ Sign in,
  sign-in                    page                        allow access
                    ◀──────  Access token with
                             the mcp scope
  Call list_spaces  ──────▶  Your workspaces
  with the token
```

1. Add the server URL to your client.
2. Follow the browser redirect to Taskade.
3. Sign in with the Taskade account that can open the target workspace.
4. Allow MCP access to your account.
5. Go back to your client. It stores the token.

Do this once for each client.

## Confirm it worked

Ask your client for a first read. A good first prompt:

```text
Use the Taskade tools to list my workspaces. For each one, show the name and my role. Do not change anything.
```

You are done when the client calls `list_spaces` and shows your workspaces. The list comes in pages, and a page can be empty while more pages remain. If no page lists a workspace, no workspace of this account has MCP access.

{% hint style="info" %}
**Note:** A `HEAD` request or `curl -I` to `https://www.taskade.com/mcp` returns `401` with `content-type: application/json` and a `WWW-Authenticate: Bearer` header. This response is normal, because the probe sends no token. Do not change the server URL.
{% endhint %}

| You send | You get |
| --- | --- |
| A browser `GET` (`Accept: text/html`) | A setup page for people |
| `HEAD`, `curl -I`, or MCP with no token | `401` and `WWW-Authenticate: Bearer` |
| MCP with an OAuth token or a personal access token | The MCP session |

## The MCP toolset

The tables below list every tool that the hosted server exposes: workspace, project, task, agent, automation, app-editing, app, app access, App Kit, Taskade EVE, search, and guide tools. The public tool list at `https://www.taskade.com/.well-known/mcp/tools.json` gives the same names and the current `count` of tools. The server also exposes a `taskade://getting-started` resource that an MCP client can read as a quickstart.

Most tools mirror an [Action API v2](api-v2-reference.md) operation. The MCP-native tools are `inspect_space`, `read_project`, `list_automations`, `write_file`, `run_flow`, `get_flow_runs`, `switch_automation`, `edit_automation`, `app_access`, `app_users`, `list_my_kits`, `publish_kit_version`, `search_kits`, and `clone_kit`. These tools are MCP-native too: `list_automation_pieces`, `create_automation`, `add_automation_step`, `learn_taskade`, `build_app`, `get_build`, `set_app_list_private`, `search`, `fetch`, `list_my_apps`, `app_versions`, and `export_app`.

Every tool states the MCP hints `readOnlyHint`, `destructiveHint`, and `openWorldHint`. A client can use the hints to approve read tools without a prompt and to ask before a write. The public tool list gives the same hints. These tools state `openWorldHint: true`, because their effects can reach outside the workspace: `prompt_agent`, `get_share_link`, `enable_share_link`, `enable_public_agent_access`, `write_file`, `run_flow`, `switch_automation`, `edit_automation`, `publish_kit_version`, `app_users`, `clone_kit`, `build_app`, `export_app`, and `app_versions`.

The server also adds two Taskade keys to the `_meta` of a tool. A client that does not know them ignores them.

| `_meta` key | Tools | Use it to |
| --- | --- | --- |
| `taskade/write: true` | Every tool that is not read-only | Ask the user before a write |
| `taskade/billed: true` | `prompt_agent`, `run_flow`, and `build_app` | Ask the user before a call that uses AI credits or counts toward the monthly automation runs |

Most tools take a `spaceId`. Call `list_spaces` first to find it. That list is **plan-filtered and paginated**, so a page can be empty when more pages remain. Request the next page until `hasNextPage` is false.

### Browse & app editing

| Tool | What it does |
| --- | --- |
| `list_spaces` | List the workspaces with MCP access that you belong to, with your role in each |
| `inspect_space` | Read files and directories in a workspace's virtual filesystem - `app/`, `projects/`, `agents/`, `automations/`, `media/`. Use `viewRange: [start, end]` to return a specific line range from a file |
| `write_file` | Create, edit, or delete files in your Taskade Genesis app's `app/` directory. It can create a file, replace a substring, insert at a line, apply a unified diff, or delete a file |
| `learn_taskade` | Return a Taskade guide: how a workspace fits together, and step-by-step recipes for apps, projects, agents, and automations. Leave out `topic` for the list of topics. It reads no workspace data |

`write_file` refuses to delete a file while any app source still imports it. Remove or change those imports first. You can bring a deleted file back from the app's **Version History**.

### Read workspace data

| Tool | What it does |
| --- | --- |
| `list_folders` | The folders in a workspace (id, name). The first entry is the workspace itself |
| `list_projects` | Projects in a workspace as structured JSON (id, name) with cursor pagination |
| `list_my_projects` | The projects you viewed recently, across workspaces. It needs no `spaceId` |
| `get_project` | One project by id (id, name) |
| `read_project` | A project's full contents - task tree with assignees, dates, tags |
| `list_tasks` | Tasks in a project (id, text, completed, parent) with cursor pagination |
| `list_blocks` | The top-level blocks of a project (id, text, completed) with cursor pagination |
| `list_fields` | The custom fields on a project. Use a field id with `set_task_field_value` or `set_field` |
| `list_project_members` | The members of a project (handle, display name) |
| `get_share_link` | A project's edit and view share URLs, or `null` when sharing is off. It returns the check URL only for some workspace types |
| `list_templates` | The project templates in a workspace (id, name) |
| `list_media` | The media files in a workspace (id, kind) |
| `list_agents` | The AI agents in a workspace (id, name) with cursor pagination |
| `list_automations` | The automations in a workspace (id, name) with cursor pagination |
| `search` | Search your projects. ChatGPT deep research uses it to find projects in your workspace |
| `fetch` | Read one project. ChatGPT deep research uses it to read a project as a source |

### Task writes

These tools mirror the [Action API v2](api-v2-reference.md) task operations:

| Tool | What it does |
| --- | --- |
| `create_task` | Add a task to a project, optionally under a parent task |
| `update_task` | Edit a task's content |
| `complete_task` / `uncomplete_task` | Check a task off, or reopen it |
| `move_task` | Reorder a task or move it under a different parent |
| `set_task_note` / `delete_task_note` | Set or clear a task's note |
| `set_task_date` / `delete_task_date` | Set or clear a task's date |
| `assign_task` / `unassign_task` | Assign a project member to a task, or remove them |
| `set_task_field_value` / `delete_task_field_value` | Set or clear a custom field value on a task |
| `delete_task` | Delete a task |

If an eligible workspace has a Google Calendar connection, a date from `set_task_date` can sync the same way as a date that you set in Taskade.

### Create & orchestrate

| Tool | What it does |
| --- | --- |
| `create_project` | Create a project in a workspace from Markdown |
| `create_agent` | Create an AI agent (name + role instructions) |
| `get_agent` / `update_agent` / `delete_agent` | Read, update, or delete an agent |
| `prompt_agent` | Send a one-shot prompt to an agent and get its text reply |
| `list_conversations` / `get_conversation` | Browse an agent's conversation history - `get_conversation` includes a Markdown transcript |
| `add_knowledge_project` / `remove_knowledge_project` | Attach or detach a project as agent knowledge |
| `add_knowledge_media` / `remove_knowledge_media` | Attach or detach a media file as agent knowledge. The file and the agent must be in the same workspace |
| `enable_public_agent_access` | Put an agent on a public link, the same as **Share > Public** in Taskade. Pass the `agentId` from `list_agents`. It returns the public link and the code to add the agent to a website (a chat widget or an iframe) |

If the new agent must read or change project data, pass `"enableProjectTool": true` to `create_agent`.

You can change this setting later with `update_agent`. This setting also enables the required knowledge support.

{% hint style="warning" %}
Ask the user before you call `enable_public_agent_access`. Anyone with the link can chat with the agent, and each chat uses AI credits of the workspace. The tool cannot turn public access off or change the look of the widget. Do both in the **Share** menu of the agent in Taskade.
{% endhint %}

### Run automations

| Tool | What it does |
| --- | --- |
| `run_flow` | Start one run of an automation now. The automation must be On and start **When asked** (a manual trigger, labeled **Agent Tool** in the automation editor). Pass `input` when the trigger asks for inputs. It returns `flowRunId` and `status` at once |
| `get_flow_runs` | Read the recent runs of one automation, newest first: status, start and end time, and the failed step and a short error for a failed run |

{% hint style="warning" %}
`run_flow` starts a real run. The run counts toward the monthly automation runs of the plan, and AI steps use credits. A step can also send email or act in a connected app. Call it once for each run that you want.
{% endhint %}

`run_flow` returns before the run ends. Call `get_flow_runs` to read the result. A run status is `running`, `waiting`, `completed`, `failed`, or `filtered`. A `waiting` run is paused on an approval step until a person decides, or until the step times out. Its `endedAt` is `null`, the same as a `running` run. A `filtered` run stopped early on purpose and did not fail. If `run_flow` returns the status `unknown`, `running`, or `waiting`, do not start the run again. Read it with `get_flow_runs`.

### Change automations

These tools change an automation that exists. They do the same as the On/Off switch and the step settings of the automation in Taskade.

| Tool | What it does |
| --- | --- |
| `switch_automation` | Turn one automation on or off. A call without `confirm: true` changes nothing: it returns how the automation starts, its steps, and what it spends or sends. To make the change, call again with `confirm: true`. To turn it on, also pass the `automation.updatedAt` of the preview |
| `edit_automation` | Read the steps and fields of one automation, preview a change, and apply it. `mode` is `read` (the default), `preview`, or `apply`. An apply needs `confirm: true` and the `updatedAt` of your read |

{% hint style="warning" %}
Show the preview to the user, and call with `confirm: true` only after the user says yes. An automation that is On runs on its own start (a schedule, an app event, a webhook, or a form). Each run counts toward the monthly automation runs of the plan, and AI steps use credits.
{% endhint %}

### Create automations

These tools create an automation, or add a step to one, with the integrations that the automation editor in Taskade lists. A new automation is Off, so it runs nothing and spends no credits.

| Tool | What it does |
| --- | --- |
| `list_automation_pieces` | List the integrations that an automation can use, and whether each one needs a connected account. Pass `piece` to read the starts (triggers) and steps (actions) of one integration, each with its fields |
| `create_automation` | Create a new automation that is Off. Pass `spaceId`, `name`, an optional `start`, and `steps` in run order, up to 20 in one call. With no `start`, the automation starts **When asked**, so `run_flow` can run it when it is On |
| `add_automation_step` | Add one step to an automation that is Off, at its end or at the end of a loop or a branch path. Pass `spaceId`, the `flowId` from `list_automations`, and `step`. A step is an integration step or a `type`: `filter`, `branch`, `loop`, `wait`, or `approval`. For a loop or a branch path, also pass `parentStepId`, and `path` for a branch |

The result names each part that the user must finish in Taskade before the automation can turn on (`toTurnOn`), and each step whose account the user must connect (`needsAccount`). Then turn the automation on with `switch_automation`, after the user says yes.

* A connected account and a secret field are set in Taskade, and so is a field that you leave out.
* `create_automation` builds one line of integration steps. `add_automation_step` can also add a filter, a branch, a loop, a wait, or an approval step.
* To add a step at the end of a loop or a branch path, pass `parentStepId`. It is the name of the loop or the branch. For a branch, also pass `path`.
* To remove or move a step, open the automation in Taskade.
* `add_automation_step` refuses an automation that is On. Turn it off with `switch_automation`, add the step, then turn it on again.

### Build with Taskade EVE

`build_app` asks Taskade EVE, the app builder, to build a new app or to change an app, the same as a message typed in the Taskade EVE chat. Taskade EVE runs in the open Taskade tab of the user, so the user can watch the work. Each request shows the user a card with the name of the client and the text of the request. Nothing runs until the user clicks **Run**. The card can also offer **Always allow** for that client in the tab. After that click, later requests from the same client run in that tab with no card, until the tab closes.

| Tool | What it does |
| --- | --- |
| `build_app` | Send one message to Taskade EVE. Pass `message` (up to 10,000 characters) and exactly one of `workspaceId` (a root workspace from `list_spaces`, for a new app), `appId` (an app from `list_spaces`, to change it), or `chatId` (from `get_build`, to continue a chat) |
| `get_build` | Follow one request. Pass the `requestId` from `build_app`, or a `chatId`. The `status` is `waiting_for_page`, `waiting_for_consent`, `starting`, `running`, `waiting_for_answer`, `done`, `failed`, `cancelled`, or `expired`. At `done`, it returns a summary and the app link |

The server lists these tools as `build_app` and `get_build`. The old names `eve_build` and `eve_build_status` still answer a call.

{% hint style="warning" %}
Ask the user before you call `build_app`. Each run spends AI credits of the workspace, the same as a message typed in Taskade. Taskade EVE can change the app and its projects, agents, and automations.
{% endhint %}

* If the result is `waiting_for_page`, no Taskade tab picked up the request. Give the user `openUrl`. It opens Taskade and shows the card.
* Call `get_build` about once a minute while the build runs. At `waiting_for_answer`, the user answers the questions of Taskade EVE in Taskade.
* When the first build of a new app ends cleanly, the app goes live at an unlisted link. Later edits stay a draft until the user clicks **Update**. To make the app public, the user clicks **Publish**.

### App kits

An App Kit is a Taskade Genesis app that someone published so other people can add a copy. These tools find a kit and copy it into your workspace, and they release a new version of a kit that you published:

| Tool | What it does |
| --- | --- |
| `search_kits` | Find App Kits in [Taskade App Factory](https://www.taskade.com/apps). Pass `query` (the job of the app in plain words, or part of a kit name) and the `workspaceId` that will get the copy. It returns up to 10 kits, each with its link, a short description, and whether the kit is PRO or paid |
| `clone_kit` | Copy one kit into a workspace as a new app, the same as **Use this app** on the kit page. Pass `kit` (the kit link or the listing id from `search_kits`) and a root `workspaceId` from `list_spaces`. The copy starts as a draft |
| `list_my_kits` | The app kits that you published from the workspaces you own: name, kit page URL, newest version, installs, price, and whether people can add a copy. It returns the `publicSpaceAppId` of each kit, with cursor pagination |
| `publish_kit_version` | Publish a new version of one kit, the same as **Publish version** in the kit's **Version history**. Pass `publicSpaceAppId` and optional `notes` (up to 500 characters) that buyers see in the kit changelog |

Only the workspace owner can call `publish_kit_version`. `list_my_kits` lists kits from workspaces that you own, and it hides a kit whose workspace has no MCP access. Archived and removed kits are not listed.

{% hint style="warning" %}
`publish_kit_version` releases the app as it is now. People who add the kit from then on get this version, and people who already added it keep their copy. From version 2 on, buyers get one email a day at most. Only the newest 20 versions keep a saved copy. Each call removes the saved copy of an older version past that limit.
{% endhint %}

A paid kit keeps its price. You can publish 5 versions of one kit in an hour.

`clone_kit` follows these rules:

* The copy goes into a root workspace. The workspace plan must have room for one more app.
* The tool does not buy a kit. A paid kit that you did not buy is refused with the code `purchase_required` and the link of the kit page. Buy it there, then call `clone_kit` again. In ChatGPT and Codex, `clone_kit` refuses a paid kit with no link.
* If the result has `status: "copying"`, the copy still runs. Call `list_spaces` later, and the new app shows in that workspace. Do not call `clone_kit` again for the same copy.
* You can copy 10 kits in an hour.

{% hint style="warning" %}
The copy turns on each finished automation of the kit that starts on a schedule or on a Taskade event. Their AI steps use credits, and a step can send email or act in a connected app. Tell the user. Call `list_automations` to see them, and `switch_automation` to turn one off.
{% endhint %}

### Apps

These tools check your Taskade Genesis apps, restore an earlier version, and make a backup:

| Tool | What it does |
| --- | --- |
| `list_my_apps` | Read only. List your apps in one request. Each app comes back with its live link, its publish state, and one line on its health. Ask about one app to get its pages, lists, agents, and automations, with a fix in one sentence for each problem |
| `app_versions` | List the versions of an app, with the same numbers as **Version history** in Taskade, or restore an earlier version. A restore shows a preview first and waits for the user to say yes. The restore adds a new version, so the user can undo it |
| `export_app` | Export one app as a .tsk file, the same App Kit file that **Publish** gives you in Taskade. It returns a short-lived download link, so save the file at once |

### App access and sign-in

These tools show who can use the data of a Taskade Genesis app, and who can create an account on it.

| Tool | What it does |
| --- | --- |
| `app_access` | Read only. For one app, list each project list with its access setting as the **Publish** menu shows it. For each list, it says what a visitor with no account, a signed-in app user, the app account of a workspace editor, and an app admin can do. It reads the settings only: it never returns the records that a list holds |
| `set_app_list_private` | For the workspace owner. Set one list of an app to signed-in users only, the same as that choice in the **Publish** menu. The first call changes nothing and returns a preview. After the user says yes, send the `confirmWith` call from the preview. It never opens a list |
| `app_users` | For the workspace owner. `mode: "list"` returns the sign-up mode of an app and the people with an account, 50 at a time. `mode: "set_signup_mode"` with `signupMode` `open` or `invite` sets who can create an account. It first returns a preview and changes nothing. Call again with `confirm: true` to make the change |

### Project lifecycle

| Tool | What it does |
| --- | --- |
| `create_project_from_template` | Create a project from a template. The template must be in the destination workspace |
| `copy_project` | Copy a project that you can read into a workspace. It returns the new project id |
| `rename_project` | Replace the title of a project. The same name again changes nothing |
| `set_field` | Add a custom field (a column) to a project, or rename one. It refuses a name that another field has and a type change, and it never deletes a field |
| `complete_project` / `restore_project` | Archive a project as completed, or restore it. Both are idempotent |
| `enable_share_link` | Turn on a project's share link and return its edit, view, and check URLs |

`enable_share_link` returns an error if the share link is already on, or if your email is not verified.

### The virtual filesystem

`inspect_space` presents each workspace as a directory tree:

```text
workspace/
├── app/            # Taskade Genesis app source (write_file can write here)
├── projects/       # Tasks and documents (read_project and list_tasks give structure)
├── agents/         # AI agent definitions
├── automations/    # Automations (read-only)
└── media/          # Uploaded files (read-only)
```

You can write files in the `app/` directory only. Taskade rejects `write_file` against `projects/`, `agents/`, `automations/`, or `media/`. Use the structured tools in the earlier tables to create projects, edit tasks, manage agents, and create or change automations.

### Prompts

The server also offers three MCP prompts. A client that lists ready commands can show them to the user:

* **Get started**
* **Build an app**
* **Clone an App Kit**

The server card sets `listChanged: true` for tools, resources, and prompts. The server can change each list, and a client can get the new list when the server tells it of a change.

## Example workflows

Each prompt below names the tools that the client calls.

### Refactor a component with Claude

```text
Open my "Landing Page" workspace, look at app/src/App.tsx, and split the hero section into its own component. Keep the existing styling.
```

The client calls `list_spaces`, `inspect_space`, then `write_file` two times: one new component file and one `App.tsx` update.

### Stand up a project and brief an agent

```text
Create a project called "Q3 Launch" with one task for each milestone in this outline. Attach it to my Research agent, then ask the agent to summarize the risks.
```

The client calls `create_project`, `add_knowledge_project`, and `prompt_agent`.

### Audit your app for accessibility

```text
Check every file in app/src/ for missing alt text, ARIA labels, and keyboard handlers. Suggest fixes, but do not apply them yet.
```

The client reads your files with `inspect_space` and shows a report before you approve any edit.

### Create an automation that starts Off

```text
In my "Operations" workspace, create an automation that starts when I ask and adds a task to my "Inbox" project. Show me what it still needs in Taskade. Do not turn it on.
```

The client calls `list_spaces`, `list_projects`, `list_automation_pieces`, and `create_automation`.

### Ask Taskade EVE to build an app

```text
Ask Taskade EVE to build a client intake app in my "Agency" workspace, with a form for new clients and a board of open requests. Tell me when to click Run in Taskade, then follow the build until it is done.
```

The client calls `list_spaces` and `build_app`, then `get_build` about once a minute.

### Start from an App Kit

```text
Find an App Kit for gym class booking, show me the three best matches, and copy the one that I pick into my "Studio" workspace.
```

The client calls `list_spaces`, `search_kits`, and then `clone_kit` after you pick a kit.

## Tips and gotchas

These rules prevent most surprises.

* **Read before you edit.** Ask your client to inspect a file first. An edit against an old view can fail or give an unexpected result.
* **One workspace at a time.** Tools take a `spaceId`. Before you give a command, point your client at the right workspace.
* **A write can go live.** Each successful `write_file` commits the change and starts a new build. If the app uses **Auto Publishing**, the build goes live by itself. A new app that Taskade EVE builds uses **Manual Publishing**: the change stays a draft until the owner clicks **Update** in Taskade.
* **`prompt_agent` runs the agent.** It uses the agent's model and consumes AI credits. Treat it as a real prompt, not a preview. One account can send 60 prompts in 10 minutes, across all agents.

## When to use MCP vs. Taskade EVE

Use Taskade EVE inside Taskade. Use MCP when you work in your own IDE or AI client.

| Use **Taskade EVE** when | Use **MCP** when |
|---|---|
| You are already inside Taskade | You work in your IDE |
| You want to build tasks, automations, and an app in one conversation | You script work across projects, agents, and app code |
| You build from a prompt from start to finish | You want to use a specific model or tool |
| You prefer a conversation | You want exact, file-level control |

## Troubleshooting

Match the message that your client shows to a fix.

| What you see | Cause | Fix |
| --- | --- | --- |
| `MCP access is not available on this workspace's current plan.` | The plan of the workspace has no MCP access | Pick another workspace, or check the plan of the workspace in Taskade. |
| `MCP on a Free workspace needs a verified email address. …` | The workspace is on the Free plan, and your email is not verified | Open the link in the email from Taskade, or send a new link from **Settings** in Taskade. Then try again. |
| `You reached the daily limit of … MCP calls on the plan of this workspace, …` | You used the daily limit of tool calls of the plan | Wait until your local midnight, or upgrade the plan. An upgrade raises the limit at once. |
| `Access denied: you are not a member of this space.` | Your account is not a member of the workspace | Make sure that the workspace ID is correct, or ask for an invitation. |
| `Access denied: your role "…" does not have write access. Requires collaborator or above.` | `write_file` needs the Editor role or above | Ask the workspace owner for the Editor role. A read-only role can still browse. |
| `list_spaces` returns an empty page | The list comes in pages, and it hides workspaces without MCP access | Request the next page until `hasNextPage` is `false`. |
| `You do not have permission to run automations in this workspace.` | Your role cannot run automations in this workspace | Ask the workspace owner for a role that can run automations. |
| `"…" is Off. Turn it On in Taskade, then run it again.` | `run_flow` starts only an automation that is On | Turn the automation On in Taskade, then call `run_flow` again. |
| `run_flow starts only an automation that starts "When asked" (a manual trigger).` | The automation starts on another trigger | Change the trigger to **Agent Tool** (the "When asked" trigger), or let the trigger start the automation. |
| `Too many agent prompts in a short time, so the agent did not run. Try again in about … min.` | The account sent 60 `prompt_agent` calls in 10 minutes | Wait the number of minutes in the message, then call `prompt_agent` again. Do not call it in a loop. |
| `Failed to prompt agent`, with the error code `credits_exhausted` | The workspace has no AI credits left | Upgrade the plan in Taskade, or add credits on a paid plan. A retry does not help. |
| `Too many runs of "…" in a short time, so nothing ran. Try again in about … min.` | The account started this automation 30 times in 10 minutes | Wait the number of minutes in the message, then call `run_flow` once. Do not call it in a loop. |
| `Nothing ran. This workspace used all of its … for this month on the … plan.` | `run_flow` reached the monthly limit of automation runs or steps for the plan | Wait for the limit to reset, or upgrade the plan. |
| `…, so "…" did not run.`, with the error code `connector_plan_required` | A step of the automation uses a connector that the plan does not include | Upgrade the workspace plan, or remove that step. |
| `"…" is On, so nothing changed. Turn it off with switch_automation, add the step, then turn it on again.` | `add_automation_step` adds a step only to an automation that is Off | Turn the automation off with `switch_automation`, add the step, then turn it on again. |
| `clone_kit` refuses with the error code `purchase_required` | The kit is paid, and you did not buy it | Open the kit page from the link in the message, buy the kit, then call `clone_kit` again. |
| `build_app` returns the status `waiting_for_page` | No open Taskade tab picked up the request | Give the user `openUrl`. It opens Taskade and shows the request card. |
| `Only the workspace owner can publish a kit version.` | `publish_kit_version` needs the Owner role in the workspace of the kit | Ask the workspace owner to publish, or to run the tool from their account. |
| `No live kit listing with this id. An archived or removed listing takes no new version.` | The `publicSpaceAppId` is wrong, or the kit is archived or removed | Call `list_my_kits` and use a `publicSpaceAppId` from its result. |
| `Too many versions of this kit in a short time, so nothing was published. Try again in about … min.` | You published 5 versions of this kit in the last hour | Wait the number of minutes in the message, then publish once. |
| The OAuth sign-in starts again and again | The browser is signed in to another Taskade account, or the stored credential is old | Sign in to the right Taskade account in your browser. Remove the Taskade server from the client, then add it again. |
| `401` from a header-based client | The personal access token is wrong or revoked | Create a new token, and update the `Authorization` header. |

### Read a tool error in code

A tool error is a result with `isError: true`. The text block holds the message from the table above. Many refusals also carry `structuredContent.error`, so a script or an agent can branch without a text match:

```json
{
  "isError": true,
  "structuredContent": {
    "error": {
      "class": "rate",
      "code": "rate_limited",
      "message": "Too many agent prompts in a short time, so the agent did not run. Try again in about 3 min.",
      "retry": "after_wait",
      "retryAfterSec": 142
    }
  }
}
```

| Field | Value |
| --- | --- |
| `class` | `auth` (membership or role), `plan` (the plan has no access), `input` (fix the call), `refused` (the target is not in a state to run), `rate` (too many calls), `limit` (a usage or size limit), or `error` |
| `code` | A short code, for example `plan_wall`, `not_member`, `forbidden`, `flow_off`, `not_manual`, `connector_plan_required`, `over_limit`, `rate_limited`, `credits_exhausted`, or `too_large` |
| `message` | The same text as the text block |
| `next` | Optional. Text to show the user, for example the upgrade step |
| `retry` | `no` (the same call fails again), `safe` (you can call again now), or `after_wait` (call again after `retryAfterSec` seconds) |
| `retryAfterSec` | Optional. The number of seconds to wait before you call again. An `after_wait` error carries it |

An error with no `structuredContent.error` is a general failure. Read its text.

## Frequently asked questions

### Which plans can use the hosted Taskade MCP server?

Every plan, Free included. The plan of each workspace sets the daily MCP calls of each person: Free 100, Starter 1,000, Pro 2,000, Business 5,000, Max and Enterprise 10,000. On Free, the account needs a verified email. On a Free workspace, the REST API v1 and Action API v2 calls of a personal access token count in the same daily count. The [Before you start](#before-you-start) table has the full rules.

### Do I need to install anything to use the hosted Taskade MCP server?

No, if your MCP client supports remote servers over HTTP. Add `https://www.taskade.com/mcp` to the client, then sign in with OAuth 2.0 or send a personal access token. A client that runs only local stdio servers can use the `mcp-remote` bridge.

### What is the difference between hosted MCP and Workspace MCP?

The hosted Taskade MCP server runs at `https://www.taskade.com/mcp`, and you install nothing. [Workspace MCP](workspace-mcp.md) (`@taskade/mcp-server`) is a local server that wraps REST API v1 in legacy mode and reads your token from `TASKADE_API_KEY`. To compare the MCP options, see [Which Taskade MCP do I want?](mcp-overview.md).

### Which hosted MCP tools use AI credits?

The tools `prompt_agent`, `run_flow` and `build_app` carry `taskade/billed: true` in their `_meta`. Each of these calls can use AI credits or count toward the monthly automation runs. A client can read the key and ask the user before the call.

### Can an MCP client publish a Taskade Genesis app?

No, the hosted server cannot publish an app that is not live yet, so use the **Publish** menu of the app in Taskade. If a live app uses **Auto Publishing**, each `write_file` edit starts a build that goes live by itself. A new app from Taskade EVE uses **Manual Publishing**, so a change stays a draft until the owner clicks **Update**.

## Set this up with your coding agent

Paste this block into your coding agent to connect it.

```text
Connect to the hosted Taskade MCP server at https://www.taskade.com/mcp over Streamable HTTP. If you support interactive sign-in, use OAuth 2.0 with PKCE and dynamic client registration. If you can only send headers, send "Authorization: Bearer <token>" with a personal access token from https://www.taskade.com/settings/api. Any Taskade plan works, Free included, with a daily limit on tool calls. First call list_spaces and page until hasNextPage is false. Then call inspect_space on one workspace and report what you can see. Do not write anything until I confirm.
```

## Next steps

- [Which Taskade MCP do I want?](mcp-overview.md): compare hosted MCP, local Workspace MCP, and the MCP Client connector.
- [Taskade CLI](cli.md): connect a client from a terminal, and find out why a connection fails.
- [Hosted MCP setup page](https://www.taskade.com/mcp): the page that the server URL shows in a browser.
- [MCP developer docs](https://www.taskade.com/docs/mcp): the MCP pages on taskade.com.
- [Taskade App Factory](https://www.taskade.com/apps): App Kits that `search_kits` finds and `clone_kit` copies.
- [Workspace MCP](workspace-mcp.md): run a local server that wraps REST API v1 in legacy mode.
- [Run your live app with AI](run-your-app-with-ai.md): run a Taskade Genesis app from a chat with Claude.
- [Action API guide](api-v2-reference.md): the API that most hosted MCP tools mirror.
- [Authentication](developers/authentication.md): personal tokens and OAuth 2.0 in detail.
- [MCP Connectors (Model Context Protocol)](https://help.taskade.com/en/articles/13929698-mcp-connectors-model-context-protocol): the help center guide to both MCP directions.

---

_This page is also published at [taskade.com/docs/mcp/hosted-mcp](https://www.taskade.com/docs/mcp/hosted-mcp)._
