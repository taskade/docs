---
description: >-
  Run the daily work of a live Taskade Genesis app from Claude. Read records, update fields, and find what needs your attention.
---

# Run Your Live App by Talking to Claude

Talk to Claude in plain words, and it reads and changes the records of your live Taskade Genesis app. It lists overdue jobs, updates fields, completes work and flags what needs your attention. Any AI client with a Taskade MCP connection works the same way.

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. The app keeps its data in projects, so an MCP client can read and change that data.

## Before you start

You need one MCP connection and the link to your app.

| Requirement | Details |
| --- | --- |
| MCP connection | The [hosted Taskade MCP](genesis-app-mcp.md) at `https://www.taskade.com/mcp` (every plan, OAuth or a token), or the local [Workspace MCP](workspace-mcp.md) with `TASKADE_API_KEY` |
| Token | Only for a token-based setup. Create it at [taskade.com/settings/api](https://www.taskade.com/settings/api). |
| App link | The link to your Taskade Genesis app, or the name of the workspace that has the app. The app reads its data from projects in that workspace |
| Fields | Every custom field that you want to update. The hosted server, and Workspace MCP in its default mode, can add a custom field with `set_field`. Workspace MCP with `--legacy` cannot, so add the field in Taskade first. |

## 1. Point your assistant at your app

Paste your app link, or give the workspace and project names. Your assistant calls `list_spaces` and `list_projects` to find the project. You do not copy an ID from the URL.

{% code overflow="wrap" %}
```text
Here is my app: <paste link>. Find this project and show me what is inside.
```
{% endcode %}

The assistant lists the contents of the project.

## 2. Read your business

Ask questions in plain words. The assistant reads the tasks and fields for you.

{% code overflow="wrap" %}
```text
Show me every overdue job.
```
{% endcode %}

{% code overflow="wrap" %}
```text
What is the status of the Johnson project?
```
{% endcode %}

{% code overflow="wrap" %}
```text
List this week's new client intakes.
```
{% endcode %}

## 3. Update records and fields

Ask for the change. The assistant updates tasks, dates, and field values.

<figure><img src="https://www.taskade.com/newsletters/uploads/1/nl-1202-mcp-hero-v3.gif" alt="An AI tool connects through the Taskade MCP server and adds follow-up tasks to a Taskade project"><figcaption><p>The AI client adds a follow-up task for each deal that went quiet, and the tasks appear in the project.</p></figcaption></figure>

{% code overflow="wrap" %}
```text
Mark the Johnson job complete and set the next service date to next Friday.
```
{% endcode %}

{% code overflow="wrap" %}
```text
Log this invoice against the Acme account.
```
{% endcode %}

{% code overflow="wrap" %}
```text
Set the priority field on every overdue task to High.
```
{% endcode %}

## 4. Let it keep watch

Ask for one summary of what needs your attention today.

{% code overflow="wrap" %}
```text
Flag anything overdue and tell me what needs my attention today.
```
{% endcode %}

You are done when the assistant reports the overdue items, and the changes from step 3 show in your Taskade Genesis app.

## What this changes

Both MCP options change the data of your app. The hosted server, and Workspace MCP in its default mode, can also change its design and source code.

| Item | Hosted Taskade MCP | Workspace MCP with `--legacy` |
| --- | --- | --- |
| Projects, tasks, and field values | Read and write | Read and write |
| New custom fields | Yes, with `set_field`. It adds or renames a field and never deletes one. | No. Add the field in Taskade first. |
| App design, layout, and source code | Yes, with `write_file` in the `app/` folder | No |

In its default mode, Workspace MCP forwards each request to the hosted server, so it has the hosted column.

To change the design of the app, use Taskade Genesis or the [hosted Taskade MCP](genesis-app-mcp.md).

## Set this up with your coding agent

Paste this block into your coding agent to connect it.

{% code overflow="wrap" %}
```text
Connect to the hosted Taskade MCP server at https://www.taskade.com/mcp over Streamable HTTP. Use OAuth 2.0 with PKCE if you support interactive sign-in, or send "Authorization: Bearer <token>" with a personal access token from https://www.taskade.com/settings/api. Any Taskade plan works, Free included, with a daily limit on tool calls. Call list_spaces to find the workspace of my app, then list_projects to find its projects. Report the projects and their fields. Do not write anything until I confirm.
```
{% endcode %}

## Frequently asked questions

### Can the AI client change the design of my app?

Yes, with hosted Taskade MCP or with Workspace MCP in its default mode. The `write_file` tool writes the source of the app in the `app/` folder. Workspace MCP with `--legacy` changes the data of the app, not its design.

### Do I need to copy IDs from the app URL?

No. The assistant calls `list_spaces` and `list_projects` to find the project from your app link or the workspace name.

### Can the AI client add a new field to my app?

Yes, with hosted Taskade MCP or with Workspace MCP in its default mode: `set_field` adds or renames a custom field and never deletes one. Workspace MCP with `--legacy` cannot add a field, so add it in Taskade first.

### What if I do not have a Taskade Genesis app yet?

Build one from a prompt at [taskade.com/create](https://www.taskade.com/create), or clone a ready app from the [Taskade App Factory](https://www.taskade.com/apps). Then start at step 1 of this page.

## Next steps

- [Hosted Taskade MCP](genesis-app-mcp.md): set up a remote connection with OAuth. The server has its own setup page at [taskade.com/mcp](https://www.taskade.com/mcp).
- [MCP developer docs](https://www.taskade.com/docs/mcp): the MCP pages on taskade.com.
- [Workspace MCP](workspace-mcp.md): run the local npm server.
- [MCP Client connector](https://www.taskade.com/learn/connect/mcp-client-integration): call another MCP server from an automation. An agent can trigger that automation.
- [Integrations](https://www.taskade.com/integrations): connect Slack, Notion, or Gmail to an automation.
- [Which Taskade MCP do I want?](mcp-overview.md): compare the MCP paths before you connect.
- [Workspace MCP: Advanced](workspace-mcp-advanced.md): token scope, rate limits, and troubleshooting.
- [MCP Connectors (Model Context Protocol)](https://help.taskade.com/en/articles/13929698-mcp-connectors-model-context-protocol): the help center article on both MCP directions.

---

_This page is also published at [taskade.com/docs/mcp/run-your-app-with-ai](https://www.taskade.com/docs/mcp/run-your-app-with-ai)._
