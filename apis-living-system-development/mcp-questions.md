---
description: >-
  The hosted Taskade MCP server works on every Taskade plan, Free included, and needs no API key. Short answers about plans, sign-in, each AI client, the CLI and the tools.
---

# Taskade MCP Server Questions

These are short answers about the hosted Taskade MCP server at `https://www.taskade.com/mcp`. It connects Claude Code, Codex, Grok Build (formerly Cursor), VS Code, Claude Desktop, ChatGPT and other AI clients to your Taskade workspace. For the full setup, see [Hosted Taskade MCP](genesis-app-mcp.md).

## Do I need a paid plan to use the Taskade MCP server?

No. The hosted server works on every Taskade plan, Free included. On a Free workspace, your account needs a verified email address, and [Before you start](genesis-app-mcp.md#before-you-start) lists the daily limit on tool calls for each plan.

## Does the Taskade MCP server need an API key?

No. The hosted server uses OAuth, so you sign in with your Taskade account in the browser. Only a machine with no browser, or a client that only takes headers, needs a [personal access token](developers/personal-tokens.md).

## How do I connect my AI client to Taskade?

Run the command for your client, then sign in. The commands need Node.js 18 or later, and they show the change before they change a config. To connect without a command, add `https://www.taskade.com/mcp` to your client and sign in.

### How do I connect Claude Code to Taskade?

Run `npx @taskade/cli plug claude-code`. Then start Claude Code, type `/mcp`, select `taskade`, and sign in. The [Claude Code steps](genesis-app-mcp.md#claude-code) also cover the Taskade plugin, which adds the server and the Taskade skills.

### How do I connect Codex to Taskade?

Run `npx @taskade/cli plug codex`. Your browser opens for the sign-in. The [Codex steps](genesis-app-mcp.md#codex) have the two Codex commands that do the same.

### How do I connect Grok Build (formerly Cursor) to Taskade?

Run `npx @taskade/cli plug cursor`. Then open the MCP settings of the editor, find `taskade`, and sign in. The [Grok Build steps](genesis-app-mcp.md#grok-build) have the config file.

### How do I connect VS Code to Taskade?

Run `npx @taskade/cli plug vscode`. Then run `MCP: List Servers` in VS Code, start `taskade`, and sign in. The [VS Code steps](genesis-app-mcp.md#vs-code) have the config file.

### How do I connect Claude Desktop to Taskade?

Run `npx @taskade/cli plug claude-desktop`. It prints a link that opens the connector form of Claude with the Taskade URL filled in, and you add the connector and sign in. The [Claude steps](genesis-app-mcp.md#claude-desktop-and-web) show how to add it by hand, on desktop and on the web.

### How do I connect ChatGPT to Taskade?

Add `https://www.taskade.com/mcp` to ChatGPT with OAuth sign-in. You can add a server by hand only on some ChatGPT plans. The [ChatGPT steps](genesis-app-mcp.md#chatgpt) show where to start.

## Is there a CLI that installs the Taskade MCP server?

Yes. Run `npx @taskade/cli plug <client>`, and the [Taskade CLI](cli.md) adds the hosted server to Claude Code, Codex, Grok Build or VS Code. If a connection fails, `npx @taskade/cli doctor` shows why.

## What can an AI client do in Taskade through the MCP server?

It can read your workspace and work with projects, tasks, AI agents, automations, App Kits and the source of a Taskade Genesis app. It can also ask Taskade EVE to build an app, after you approve the request in Taskade. Your workspace role sets what each tool can do, and [What you can do](genesis-app-mcp.md#what-you-can-do) lists each area.

## Is there an MCP server for project management or task management with OAuth?

Yes. The hosted Taskade MCP server is a remote MCP server for project management and task management, and you sign in with OAuth. An AI client can create, update, complete and move tasks in your Taskade projects, with dates, notes, assignees and custom fields. See [Task writes](genesis-app-mcp.md#task-writes) for the tools.

## Next steps

- [Hosted Taskade MCP](genesis-app-mcp.md): the setup for each client, the tools and the troubleshooting table.
- [Taskade CLI](cli.md): each command and option, and why a connection fails.
- [Connect an AI Agent](../getting-started/ai-agents.md): the three install paths, and the Taskade skill.
- [Which Taskade MCP do I want?](mcp-overview.md): compare the hosted server, the local server, and the MCP Client connector.
