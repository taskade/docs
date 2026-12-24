---
description: >-
  Run the local Taskade MCP server and connect Claude Desktop, Claude Code, Grok Build (formerly Cursor), VS Code, or Devin Desktop (formerly Windsurf) to your workspace projects, tasks, agents, and media.
---

# Workspace MCP

Workspace MCP lets Claude Desktop, Grok Build or another AI tool on your computer read and change your Taskade projects through a local MCP server.

Workspace MCP runs `@taskade/mcp-server` on your computer and connects your MCP client to your Taskade workspace. Since version 1.0.0, the local server forwards each request to the [hosted Taskade MCP](genesis-app-mcp.md) by default and serves the hosted tools. With `--legacy`, it serves the tools of version 0.2, which wrap [REST API v1](comprehensive-api-guide/README.md) and add a small set of Action API v2 tools.

{% hint style="success" %}
**Tip:** Most readers want the [hosted Taskade MCP](genesis-app-mcp.md) instead. It needs no install, signs in with OAuth, and can edit Taskade Genesis app source. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. If you are not sure, see [Which Taskade MCP do I want?](mcp-overview.md).
{% endhint %}

{% hint style="warning" %}
**Warning:** Version 1.0.0 changed the default tools. A client config with no version gets the latest version at the next start of the client. Its tools then take the hosted names, for example `list_spaces` in place of `workspacesGet`. To keep the old tools, add `--legacy` to `args`, or pin `@taskade/mcp-server@0.2.1`. Legacy mode stays for one major version.
{% endhint %}

## Before you start

You need a token and Node.js.

| Requirement | Details |
| --- | --- |
| Token | A [personal access token](developers/personal-tokens.md) from [taskade.com/settings/api](https://www.taskade.com/settings/api) |
| Runtime | Node.js 18 or later, with `npx` |
| Client | An MCP client that runs local stdio servers: Claude Desktop, Claude Code, Grok Build, VS Code, or Devin Desktop |
| Plan | In the default mode, the plan rule of the hosted server: every plan, Free included, with a daily limit on tool calls. Any plan with `--legacy`: each legacy tool keeps the access rules of the API call that it makes. |

## What is MCP?

The [Model Context Protocol](https://modelcontextprotocol.io/) lets an AI assistant call outside tools and read outside data. The `@taskade/mcp-server` package gives your client the Taskade tools over stdio.

Your MCP client starts the server on your computer. In the default mode, the server forwards each request to `https://www.taskade.com/mcp` with your token as a Bearer token. In legacy mode, it calls REST API v1 and v2 with your token.

```mermaid
graph TD
  A["MCP client<br/>Claude Desktop, Grok Build, VS Code"] -->|"MCP tools"| B["@taskade/mcp-server<br/>on your computer"]
  B -->|"Default mode, token from TASKADE_API_KEY"| C["Hosted Taskade MCP<br/>www.taskade.com/mcp"]
  B -->|"Legacy mode"| E["REST API v1 and v2"]
  C --> D["Your Taskade workspace"]
  E --> D
```

## Install & run

Taskade publishes the server as **`@taskade/mcp-server`** on npm. Your client runs it with `npx`. Thus you do not install it globally.

```bash
TASKADE_API_KEY="your_api_token_placeholder" npx -y @taskade/mcp-server
```

The server reads the personal access token from `TASKADE_API_KEY`. On the Settings → **API** page, you can also manage OAuth 2.0 clients and webhooks.

To start the tools of version 0.2, add `--legacy`, or set `TASKADE_MCP_LEGACY=1`:

```bash
TASKADE_API_KEY="your_api_token_placeholder" npx -y @taskade/mcp-server --legacy
```

{% hint style="warning" %}
**Warning:** Do not commit a config file that has a real token. The token can do everything that your account can do.
{% endhint %}

## Set up your client

Each client below starts the local server for you. Replace `your_api_token_placeholder` with your token. For legacy mode, add `"--legacy"` to `args`.

### Claude Desktop

Add the server to the Claude Desktop config file, then restart Claude Desktop.

| OS | File |
| --- | --- |
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |

```json
{
  "mcpServers": {
    "taskade": {
      "command": "npx",
      "args": ["-y", "@taskade/mcp-server"],
      "env": {
        "TASKADE_API_KEY": "your_api_token_placeholder"
      }
    }
  }
}
```

### Claude Code

One command adds the server with its token:

```bash
claude mcp add --transport stdio taskade --env TASKADE_API_KEY=your_api_token_placeholder -- npx -y @taskade/mcp-server
```

### Grok Build

Grok Build uses the same shape, in `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "taskade": {
      "command": "npx",
      "args": ["-y", "@taskade/mcp-server"],
      "env": {
        "TASKADE_API_KEY": "your_api_token_placeholder"
      }
    }
  }
}
```

### VS Code

Add `.vscode/mcp.json` to your workspace. VS Code uses `servers`. The `${input:…}` value asks for the token on the first run. Thus the file has no secret:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "taskade_api_key",
      "description": "Taskade personal access token",
      "password": true
    }
  ],
  "servers": {
    "taskade": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@taskade/mcp-server"],
      "env": {
        "TASKADE_API_KEY": "${input:taskade_api_key}"
      }
    }
  }
}
```

### Devin Desktop (formerly Windsurf)

Add the server to `~/.config/devin/mcp_config.json`. On Windows, the file is `%APPDATA%\devin\mcp_config.json`.

```json
{
  "mcpServers": {
    "taskade": {
      "command": "npx",
      "args": ["-y", "@taskade/mcp-server"],
      "env": {
        "TASKADE_API_KEY": "your_api_token_placeholder"
      }
    }
  }
}
```

### ChatGPT and other remote-only clients

ChatGPT connects only to remote MCP servers. Thus it cannot start this local server. Connect ChatGPT to the [hosted Taskade MCP](genesis-app-mcp.md#chatgpt) instead.

## HTTP / SSE mode

The npm package runs over stdio only. For a client that connects over HTTP, use the [hosted Taskade MCP](genesis-app-mcp.md). The source code also has an HTTP mode, and it serves only the legacy tools.

{% hint style="info" %}
**Note:** For HTTP or SSE with the legacy tools, clone [github.com/taskade/mcp](https://github.com/taskade/mcp) and run the HTTP entry of the server package. The server listens on `http://localhost:3000`. Set `PORT` to change the port.
{% endhint %}

Connect over SSE at `http://localhost:3000/sse?access_token=your_api_token_placeholder`.

{% hint style="warning" %}
**Warning:** Use HTTP mode only on a trusted local network or behind TLS. The token goes in a query parameter (`?access_token=…`).
{% endhint %}

## Example Usage in Claude

After you connect, ask your client for real work. Each prompt below uses the tools in the next section.

```text
Spin up next week's client-onboarding tasks and assign them.
```

```text
Mark every overdue invoice task complete and tell me what is left.
```

```text
Create a project for the Q3 launch with one task for each milestone.
```

```text
Show me the tasks in my Sales Pipeline project and mark the first one complete.
```

## Full tool reference

In the default mode, the local server serves the [hosted tools](genesis-app-mcp.md#the-mcp-toolset). This table lists every tool of legacy mode (`--legacy`), by area. Use the names to configure exact tool calls.

The legacy tool catalog follows [REST API v1](comprehensive-api-guide/README.md). It also adds tools from Action API v2 for task lists and writes, project rename, agent chat, and legacy webhook subscriptions.

| Area | Tools |
| --- | --- |
| **Workspaces** | `workspacesGet`, `workspaceFoldersGet`, `workspaceCreateProject` |
| **Projects** | `projectGet`, `projectCreate`, `projectCopy`, `projectComplete`, `projectRestore`, `projectMembersGet`, `projectFieldsGet`, `projectShareLinkGet`, `projectShareLinkEnable`, `projectBlocksGet`, `projectTasksGet`, `folderProjectsGet` |
| **Templates** | `folderProjectTemplatesGet`, `projectFromTemplate` |
| **Tasks** | `taskGet`, `taskCreate`, `taskPut`, `taskDelete`, `taskComplete`, `taskUncomplete`, `taskMove`, `taskAssigneesGet`, `taskPutAssignees`, `taskDeleteAssignees`, `taskGetDate`, `taskPutDate`, `taskDeleteDate`, `taskNoteGet`, `taskNotePut`, `taskNoteDelete`, `taskFieldsValueGet`, `taskFieldValueGet`, `taskFieldValuePut`, `taskFieldValueDelete` |
| **Agents** | `folderAgentGenerate`, `folderCreateAgent`, `folderAgentGet`, `agentGet`, `agentUpdate`, `deleteAgent`, `agentKnowledgeProjectCreate`, `agentKnowledgeMediaCreate`, `agentKnowledgeProjectRemove`, `agentKnowledgeMediaRemove`, `agentPublicAccessEnable`, `agentPublicGet`, `agentPublicUpdate`, `agentConvosGet`, `agentConvoGet`, `publicAgentGet` |
| **Media** | `mediasGet`, `mediaGet`, `mediaDelete` |
| **Personal** | `meProjectsGet` |
| **Tasks and projects (API v2, beta)** | `listTasks`, `createTask`, `setTaskFieldValue`, `renameProject` |
| **Agent Chat & Webhooks (API v2, beta)** | `promptAgent`, `listConversations`, `getConversation`, `subscribeWebhook`, `unsubscribeWebhook` |


{% hint style="info" %}
**Note:** The **API v2 (beta)** tools cover task lists and writes, project rename, agent prompts, agent chat, and the legacy webhook subscriptions. For signed webhooks, use the [Webhook Registration API](webhooks.md#webhook-registration-api).
{% endhint %}

## Access Behavior

In the default mode, Workspace MCP has the access rules of the hosted server. It works on every plan, Free included, with a daily limit on tool calls. On Free, the account needs a verified email. In legacy mode, Workspace MCP keeps the authentication, permission, and plan rules of each API operation that it calls.

- In legacy mode, the `subscribeWebhook` and `unsubscribeWebhook` tools call the legacy unsigned subscription operations.
- The signed [Webhook Registration API](webhooks.md#webhook-registration-api) is a separate surface. This server has no tool for it.
- If a tool returns an access error, read the requirements of that operation. Then make sure that the token owner has the correct permissions.

## Set this up with your coding agent

Paste this block into your coding agent to connect it.

```text
Start the local Taskade MCP server with "npx -y @taskade/mcp-server" over stdio. Set the environment variable TASKADE_API_KEY to a personal access token from https://www.taskade.com/settings/api. First call list_spaces and report the workspaces you can see. Do not write anything until I confirm.
```

## Frequently asked questions

### What is the difference between Workspace MCP and hosted Taskade MCP?

Workspace MCP runs `@taskade/mcp-server` on your computer over stdio. Hosted Taskade MCP runs at `https://www.taskade.com/mcp` with no install. In its default mode, Workspace MCP forwards each request to the hosted server. [Which Taskade MCP do I want?](mcp-overview.md) compares all the options.

### How do I keep the old tool names, such as `workspacesGet`?

Add `--legacy` to `args`, or set `TASKADE_MCP_LEGACY=1`. You can also pin `@taskade/mcp-server@0.2.1`.

### Can I use Workspace MCP with ChatGPT?

No. ChatGPT connects only to remote MCP servers, so it cannot start this local server. Connect ChatGPT to the [hosted Taskade MCP](genesis-app-mcp.md#chatgpt) instead.

### Where does the server read the token from?

The server reads the personal access token from the `TASKADE_API_KEY` environment variable. Create the token at [taskade.com/settings/api](https://www.taskade.com/settings/api). Keep it out of every config file that you commit. [Workspace MCP: Advanced](workspace-mcp-advanced.md) has more security steps.

## Next steps

- [Workspace MCP: Advanced](workspace-mcp-advanced.md): token scoping, rate limits, troubleshooting, and security.
- [Hosted Taskade MCP](genesis-app-mcp.md): the no-install server with OAuth and app source editing.
- [REST API guide](comprehensive-api-guide/README.md): the endpoints that the legacy tools call.
- [github.com/taskade/mcp](https://github.com/taskade/mcp): the source code of the server.
- [Taskade Developer API](https://help.taskade.com/en/articles/8958531-taskade-developer-api): the help center summary of the APIs, the tokens and hosted MCP.

---

_This page is also published at [taskade.com/docs/mcp/local](https://www.taskade.com/docs/mcp/local)._
