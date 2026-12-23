---
description: >-
  MCP connectors link AI tools to your Taskade workspace through the hosted MCP server, and let automations and Taskade EVE call other MCP servers.
---

# MCP Connectors

This page explains Taskade MCP (Model Context Protocol) connectors: how AI tools work in your workspace, and how Taskade calls other MCP servers.

## Overview

The **Model Context Protocol (MCP)** is an open standard that lets AI tools use the data and actions of other apps. Taskade uses MCP in two directions. Your AI tool can work in your workspace. Your automations, Taskade EVE, and your custom agents can call other MCP servers.

{% hint style="info" %}
**TL;DR:** With the hosted Taskade MCP server, Claude, ChatGPT, Grok Build (formerly Cursor) or VS Code can work in your workspace on **every plan, Free included**. Setup: [Taskade MCP Server](https://www.taskade.com/learn/connect/mcp-server). The other direction runs in an [automation](https://www.taskade.com/learn/automation/automations-execution), where the [MCP Client connector](https://www.taskade.com/learn/connect/mcp-client-integration) calls a remote MCP server on every plan. Taskade EVE uses the [MCP servers](https://www.taskade.com/learn/connect/mcp-servers) of your workspace.
{% endhint %}

## Keep the MCP Paths Apart

Each MCP path has its own setup and its own plan rule. Pick the path from the thing that starts the work:

```text
AI TOOL STARTS       TASKADE STARTS
┌────────────────┐   ┌────────────────┐
│ Claude,        │   │ An automation  │
│ Grok Build     │   │                │
└───────┬────────┘   └───────┬────────┘
        ▼                    ▼
┌────────────────┐   ┌────────────────┐
│ Hosted MCP or  │   │ MCP Client     │
│ open-source    │   │ connector      │
└───────┬────────┘   └───────┬────────┘
        ▼                    ▼
┌────────────────┐   ┌────────────────┐
│ Your workspace │   │ External MCP   │
│                │   │ server         │
└────────────────┘   └────────────────┘
```

| Path | What it does | Plan |
| --- | --- | --- |
| Hosted MCP server | Your AI tool connects to `https://www.taskade.com/mcp` and works in your workspace | Every plan, Free included, with a daily limit on tool calls |
| Open-source server | The `taskade/mcp` server runs on your computer with a personal access token | Same as the hosted server by default. With `--legacy`, the server starts on every plan, and each tool keeps the access rules of the API call that it makes |
| Automation calls out | An automation uses the MCP Client connector to call a remote MCP server | Every plan, Free included |
| Taskade EVE calls out | Taskade EVE uses a server from the [MCP servers](https://www.taskade.com/learn/connect/mcp-servers) tab of your workspace in chat | Every plan. Chat uses AI credits |
| Custom agent calls out | A custom agent uses its **MCP Client** tool with a server from the [MCP servers](https://www.taskade.com/learn/connect/mcp-servers) tab of your workspace | Every plan. Chat uses AI credits |

## Call Another MCP Server from Taskade

If Taskade must call *out* to another MCP server, do these steps.

### Step 1: Open Automations

Open the **Automations** tab in your workspace.

### Step 2: Add the MCP Client connector

Add a step and pick the **MCP Client** connector. Then enter the address of the remote server.

### Step 3: Save and run the automation

Save the automation, then run it. The step lists the tools on that server and calls the tool that you pick.

When the run shows the result of the tool, the setup is done. A custom agent can also call a server from the MCP servers tab in chat with its **MCP Client** tool. It asks you before each call by default. Full setup: [MCP Client Integration](https://www.taskade.com/learn/connect/mcp-client-integration).

## Reach Workspace DNA and Your App

Through the hosted server, your AI tool works with the three parts of Workspace DNA, and with the app on top of them:

| Part | Your AI tool can |
| --- | --- |
| [Projects](https://www.taskade.com/learn/projects/databases) (Memory) | Read, create, and copy projects. Add and edit tasks |
| [AI agents](https://www.taskade.com/learn/agents/custom-agents) (Intelligence) | Create, update, and ask agents. Add knowledge |
| [Automations](https://www.taskade.com/learn/automation/automations-execution) (Execution) | List them, run one that starts with the [Agent Tool](https://www.taskade.com/learn/automation/agent-tool) trigger, read its runs. Create an automation that starts Off, and add a step to it |
| [Taskade Genesis app](https://www.taskade.com/learn/genesis/first-app), built on top | Read and edit the app files. Ask Taskade EVE to build a new app or to change an app |
| [App Kits](https://www.taskade.com/apps) | Find an App Kit and copy it into your workspace as a new app |

## Edit Your Taskade Genesis App Over MCP

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Your AI tool can change the source files of a Taskade Genesis app. It can write only in the `app/` folder:

- Read a file before you edit it. An edit against an old copy can fail.
- Create a file, replace text, insert at a line, or apply a patch.
- Delete a file that nothing imports. If an import still points at the file, Taskade refuses the delete.
- Bring back a deleted file from the [version history](https://www.taskade.com/learn/genesis/version-history) of the app.

Each saved edit starts a new build of the app. If the app uses **Auto Publishing**, the change goes live. A new app that Taskade EVE builds uses **Manual Publishing**: the change stays a draft until you click **Update** in Taskade.

Your AI tool can also ask Taskade EVE to build a new app or to change an app. Taskade shows the request on a card in your open Taskade tab. Nothing runs until you click **Run**, or until you choose **Always allow** for that AI tool in the tab. The build spends AI credits, the same as a message that you type to Taskade EVE.

You must do some app jobs in Taskade. To publish an app that is not live yet, or to change who can use the data of an app, use the **Publish** menu of the app. To remove or move a step of an automation, or to connect an account, open the automation in Taskade.

## Plans and Credits

| Path | Free | Paid plans |
| --- | --- | --- |
| Hosted MCP server | Yes, 100 tool calls a day | Yes |
| Open-source server | Yes | Yes |
| Automation calls out | Yes | Yes |
| Taskade EVE calls out | Yes | Yes |
| Custom agent calls out | Yes | Yes |

MCP has no separate fee. If your AI tool starts an automation run, the run counts toward the monthly automation runs of your plan. Runs, agent questions, and Taskade EVE builds can use AI credits, the same as in Taskade. Read [Pricing](https://www.taskade.com/pricing).

## Frequently Asked Questions

<details>
<summary>Which plans include MCP?</summary>

The hosted Taskade MCP server is on every plan, Free included, with a daily limit on tool calls (100 a day on Free). The open-source `taskade/mcp` server on your computer works the same way. With `--legacy`, it starts on every plan, and each legacy tool keeps the access rules of the API call that it makes. An automation can call a remote MCP server on every plan, Free included, and so can Taskade EVE through the MCP servers tab. A custom agent can call a remote MCP server too, with its **MCP Client** tool.
</details>

<details>
<summary>Do MCP calls cost credits?</summary>

MCP has no separate fee. When your AI tool runs an automation, asks an agent, or asks Taskade EVE to build an app, that work counts toward your plan. The work can use AI credits, the same as in Taskade.
</details>

<details>
<summary>Is MCP secure?</summary>

Yes. Connections use encrypted HTTPS. Your AI tool signs in as you, with a Taskade sign-in or a personal access token. Thus it can only get to the data that your account can see. To stop the access, remove the connector or revoke the token.
</details>

<details>
<summary>How do built-in agent tools differ from MCP?</summary>

[Built-in tools](https://www.taskade.com/learn/agents/agent-tools), for example web search, code and file analysis, run in Taskade and give skills to your agents. With MCP, a separate AI tool, for example Claude, works with your Taskade data from the outside.
</details>

<details>
<summary>Can an AI tool reach my Taskade Genesis apps over MCP?</summary>

Your AI tool connects to your workspace. It can use the projects, tasks and agents behind your apps, and it can edit app files. For your visitors, the published app stays a normal web app.
</details>

<details>
<summary>Does MCP work with every AI model?</summary>

Yes. MCP does not depend on the model. Each AI tool that supports MCP can connect to Taskade, with all models.
</details>

<details>
<summary>What is an MCP connector?</summary>

An MCP connector links an AI tool or an automation to an MCP server, so it can use the data and actions of another app. In Taskade, the hosted MCP server lets your AI tool in, and the MCP Client connector lets an automation call out.
</details>

<details>
<summary>Can I add a custom MCP connector?</summary>

Yes: open **Connections** > **MCP servers**, click **Add connector** > **Custom MCP server**, and paste the address in **Remote MCP server URL**. Taskade EVE then uses the tools of that server in chat, and an automation can call it with the MCP Client connector. Add only servers from developers that you trust.
</details>

## Related guides

- [Taskade MCP Server](https://www.taskade.com/learn/connect/mcp-server). Connect Claude, ChatGPT, Grok Build, or VS Code
- [Hosted Taskade MCP server](https://www.taskade.com/mcp). The setup page of the server
- [Taskade App Factory](https://www.taskade.com/apps). App Kits that your AI tool can find and copy
- [MCP Client Integration](https://www.taskade.com/learn/connect/mcp-client-integration). Call a remote MCP server from an automation
- [Agents and External MCP Servers](https://www.taskade.com/learn/connect/mcp-client). How an agent hands an outside MCP call to an automation
- [Tools for AI Agents](https://www.taskade.com/learn/agents/agent-tools). The built-in agent tools
- [MCP Developer Docs](https://www.taskade.com/docs/mcp). Client setup, [advanced usage](../../apis-living-system-development/workspace-mcp-advanced.md), and [connector details](../../apis-living-system-development/workspace-mcp-advanced.md#outbound-mcp-the-mcp-client-connector)
- [Which Taskade MCP Do I Want?](../../apis-living-system-development/mcp-overview.md). Pick the MCP path by what starts the work
- [Hosted Taskade MCP](../../apis-living-system-development/genesis-app-mcp.md). Connect an MCP client to the server at `https://www.taskade.com/mcp`
- [Automations Overview](../automation/README.md). How a trigger starts an automation and its steps do the work
- [MCP Connectors (Model Context Protocol)](https://help.taskade.com/en/articles/13929698-mcp-connectors-model-context-protocol). This guide in the help center
- [Taskade integrations](https://www.taskade.com/integrations). The 100+ integrations for an app with no MCP server

---

_This page is also published at [taskade.com/learn/genesis/mcp-connectors](https://www.taskade.com/learn/genesis/mcp-connectors)._
