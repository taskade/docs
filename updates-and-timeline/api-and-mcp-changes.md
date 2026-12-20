---
description: >-
  Changes to the Taskade API, MCP tools, webhooks, auth and limits, newest first. Product release notes are at taskade.com/changelog.
---

# API and MCP Changes

This page lists each change to the public Taskade developer contract: endpoints, parameters, MCP tools, webhook events, authentication, limits and deprecations. Product release notes are at [taskade.com/changelog](https://www.taskade.com/changelog).

Each dated entry gives the date, the exact name, one sentence, and the release note that covers the change. The newest month comes first. For changes before August 2026, read the [Changelog (2026)](changelog-2026/README.md) archive.

{% hint style="info" %}
The live specs always show the current contract: [Action API v2](https://www.taskade.com/api/documentation/v2), [REST API v1](https://www.taskade.com/api/documentation/v1), and the hosted MCP tool list at [tools.json](https://www.taskade.com/.well-known/mcp/tools.json).
{% endhint %}

## December 2026

* 2026-12-17 · `createProject` and `create_project` · A large Markdown file now imports in a separate step, and a file that is too large or too complex gets a clear error. [v6.340.0](https://www.taskade.com/changelog/v6.340.0)
* 2026-12-17 · `/oauth2/authorize` · The consent screen now shows where the access goes, for example "Access goes to connect.vercel.com". [v6.339.0](https://www.taskade.com/changelog/v6.339.0)
* 2026-12-15 · `createProject` and `create_project` · A Markdown import now keeps heading levels, quotes, due dates and assignees, and `create_project` lists the parts that it did not keep. [v6.337.0](https://www.taskade.com/changelog/v6.337.0)
* 2026-12-14 · `.md` project link · The Markdown copy of a project now starts with a header that holds the title, the ID, the link and the time of the last change. [v6.336.0](https://www.taskade.com/changelog/v6.336.0)
* 2026-12-14 · `create_automation` and `add_automation_step` · Taskade no longer reads web addresses, references to earlier steps and field paths in a step as secret keys. [v6.336.0](https://www.taskade.com/changelog/v6.336.0)
* 2026-12-10 · `.md` and `.csv` project links · A signed-in user can add `.md` or `.csv` to the `taskade.com/d/` link of a project to get it as Markdown or CSV. [v6.331.0](https://www.taskade.com/changelog/v6.331.0)
* 2026-12-10 · `create_automation` · Each step that needs an account now comes with a link that opens the automation at that step. [v6.332.0](https://www.taskade.com/changelog/v6.332.0)
* 2026-12-08 · `list_my_apps` · This new tool lists your apps with the live link, the publish state and a health line for each, or gives the details of one app. [v6.329.0](https://www.taskade.com/changelog/v6.329.0)
* 2026-12-08 · `app_versions` · This new tool lists the versions of an app and restores an earlier version after a preview and a yes from the user. [v6.329.0](https://www.taskade.com/changelog/v6.329.0)
* 2026-12-08 · `export_app` · This new tool returns a short-lived download link to the App Kit file of an app, the same file that **Publish** gives. [v6.329.0](https://www.taskade.com/changelog/v6.329.0)
* 2026-12-08 · `add_automation_step` · This tool now adds a filter, a branch, a loop, a wait or a **Wait for approval** step to an automation that is off, also inside a loop or one path of a branch. [v6.329.0](https://www.taskade.com/changelog/v6.329.0)
* 2026-12-08 · `create_automation` · A new automation can now start from a form or a webhook, and for a webhook start the tool gets the webhook address but never its secret token. [v6.329.0](https://www.taskade.com/changelog/v6.329.0)
* 2026-12-04 · `search` and `fetch` · ChatGPT deep research can now search your Taskade workspace and read your projects as a source. [v6.326.0](https://www.taskade.com/changelog/v6.326.0)
* 2026-12-04 · `set_app_list_private` · The workspace owner can ask an AI tool to make one list of an app **Signed-in users only**, and the tool never opens a list. [v6.326.0](https://www.taskade.com/changelog/v6.326.0)
* 2026-12-04 · MCP prompts · The server now offers **Get started**, **Build an app** and **Clone an App Kit**, and a client can show them as ready commands. [v6.326.0](https://www.taskade.com/changelog/v6.326.0)
* 2026-12-04 · `clone_kit`, `publish_kit_version` and `delete_agent` · These tools now show what will change and wait for a yes before they act. [v6.326.0](https://www.taskade.com/changelog/v6.326.0)
* 2026-12-03 · `build_app` and `get_build` · These new tools ask Taskade EVE to build or change an app, and the user starts each request from a card in Taskade. [v6.325.0](https://www.taskade.com/changelog/v6.325.0)
* 2026-12-03 · `create_automation` and `add_automation_step` · These new tools create an automation that starts off, and add a step to the end of an automation that is off. [v6.325.0](https://www.taskade.com/changelog/v6.325.0)
* 2026-12-03 · `learn_taskade` · This new tool gives built-in guides on how projects, agents, automations and apps fit together. [v6.325.0](https://www.taskade.com/changelog/v6.325.0)
* 2026-12-01 · `search_kits` and `clone_kit` · These new tools find an App Kit by the job that it does and copy it into your workspace as a new app. [v6.324.0](https://www.taskade.com/changelog/v6.324.0)
* 2026-12-01 · `enable_public_agent_access` · An AI tool can now make an agent public and get its link and the code to put it on a website. [v6.324.0](https://www.taskade.com/changelog/v6.324.0)

## November 2026

* 2026-11-19 · `switch_automation` · This new tool turns an automation on or off after it shows the start, the steps and what the automation sends, and gets a yes. [v6.315.0](https://www.taskade.com/changelog/v6.315.0)
* 2026-11-19 · `edit_automation` · This new tool changes the fields of the steps of an automation, with an undo for each change. [v6.315.0](https://www.taskade.com/changelog/v6.315.0)
* 2026-11-19 · `app_access` · This new tool shows who can read and change each project of an app, as the **Who can use this app's data** setting shows it. [v6.315.0](https://www.taskade.com/changelog/v6.315.0)
* 2026-11-19 · `app_users` · This new tool shows the workspace owner who has an account in an app, and sets open or invite-only sign-up. [v6.315.0](https://www.taskade.com/changelog/v6.315.0)
* 2026-11-16 · `listTasks` `fields` and `filter` · `listTasks` and `list_tasks` can now give the field values of each task by name, and keep only the rows that match a filter. [v6.314.0](https://www.taskade.com/changelog/v6.314.0)
* 2026-11-16 · `set_field` · A connected AI tool can now add or rename a custom field, and the Action API has the same operation as `setField`. [v6.314.0](https://www.taskade.com/changelog/v6.314.0)
* 2026-11-16 · `create_task` `fields` · A connected AI tool can now add a task with its field values, and each task of a `createTask` call takes the same `fields` key. [v6.314.0](https://www.taskade.com/changelog/v6.314.0)
* 2026-11-16 · `create_project` `view` and `rename_project` · A connected AI tool can now choose the view of a new project and rename a project, and `createProject` takes the same `view` key. [v6.314.0](https://www.taskade.com/changelog/v6.314.0)
* 2026-11-16 · Password fields · Taskade no longer sends a saved Password value to the API. [v6.314.0](https://www.taskade.com/changelog/v6.314.0)
* 2026-11-12 · Text fields · The MCP server and the Public API now save a number-only value in a Text field, and quoted text keeps every digit of a long number. [v6.311.0](https://www.taskade.com/changelog/v6.311.0)
* 2026-11-10 · `setTaskFieldValue` and `set_task_field_value` · These calls now write date fields: send `YYYY-MM-DD` for a day, or a date and time with a time zone offset. [v6.309.0](https://www.taskade.com/changelog/v6.309.0)
* 2026-11-06 · `listTasks` and `list_tasks` · These calls now list the tasks of a very large project without a stall, and they do not block your other API requests. [v6.306.1](https://www.taskade.com/changelog/v6.306.1)

## October 2026

* 2026-10-24 · `list_my_kits` and `publish_kit_version` · These new tools list your App Kits and publish a new version of a kit. [v6.294.0](https://www.taskade.com/changelog/v6.294.0)
* 2026-10-21 · Password reset · A reset now revokes the personal access tokens and the connected apps of the account, and stops its webhook subscriptions. [v6.291.0](https://www.taskade.com/changelog/v6.291.0)
* 2026-10-20 · `getConversation` and `get_conversation` · The API and connected AI apps now get the full messages of an agent chat that started in the web app. [v6.290.1](https://www.taskade.com/changelog/v6.290.1)
* 2026-10-20 · `run_flow` and `get_flow_runs` · These new tools start an automation that runs on demand, and read its recent runs and the step that failed. [v6.290.0](https://www.taskade.com/changelog/v6.290.0)
* 2026-10-20 · `list_projects`, `list_agents` and `list_automations` · These tools now return pages, so an AI app gets every item in a large workspace. [v6.290.0](https://www.taskade.com/changelog/v6.290.0)
* 2026-10-20 · `list_project_members` · Workspace members can now see who is in a project from a connected AI app. [v6.290.0](https://www.taskade.com/changelog/v6.290.0)

## September 2026

* 2026-09-17 · `list_folders`, `list_media`, `list_templates`, `list_fields`, `list_blocks`, `list_project_members` and `get_share_link` · The hosted server now reads folders, media, templates, fields, blocks, members and share links. [v6.252.0](https://www.taskade.com/changelog/v6.252.0)
* 2026-09-17 · `copy_project`, `complete_project`, `restore_project` and `create_project_from_template` · The hosted server now copies, completes and restores projects, and creates projects from templates. [v6.252.0](https://www.taskade.com/changelog/v6.252.0)
* 2026-09-17 · `add_knowledge_media` and `remove_knowledge_media` · The hosted server now adds a file to the knowledge of an agent, or removes it. [v6.252.0](https://www.taskade.com/changelog/v6.252.0)
* 2026-09-11 · `/.well-known/mcp/server-card.json` · Taskade now publishes a standard server card, so an MCP client that supports discovery can find the hosted server. [v6.248.0](https://www.taskade.com/changelog/v6.248.0)

## August 2026

* 2026-08-25 · `write_file` · An AI assistant can now delete an app file, Taskade protects a file that the app still uses, and version history keeps each deleted file. [v6.233.0](https://www.taskade.com/changelog/v6.233.0)
* 2026-08-11 · `createTask`, `updateTask`, `completeTask`, `moveTask` and `deleteTask` · The Action API and MCP clients can now change tasks in an existing project, not only create new work. [v6.224.0](https://www.taskade.com/changelog/v6.224.0)
* 2026-08-11 · `setTaskDate`, `setTaskNote`, `assignTask` and `setTaskFieldValue` · The Action API and MCP clients can now set due dates, notes, assignees and custom field values. [v6.224.0](https://www.taskade.com/changelog/v6.224.0)
* 2026-08-11 · `completeTask` · A repeating task that a connected client completes now moves to its next date, as it does in Taskade. [v6.224.0](https://www.taskade.com/changelog/v6.224.0)

## Not dated in a release note

The live contract has these items today, but no release note gives their date.

* `client_secret_basic` · The OAuth token endpoint accepts HTTP Basic client authentication, as the [server metadata](https://www.taskade.com/.well-known/oauth-authorization-server) lists. See [Authentication](../apis-living-system-development/developers/authentication.md#client-authentication-at-the-token-endpoint).
* `X-Taskade-Signature-V2` · Taskade signs the `X-Taskade-Timestamp` value and the raw body of each signed webhook delivery, so a receiver can refuse an old copy. See [Webhooks](../apis-living-system-development/webhooks.md#validate-delivery-signatures).
* Free plan daily limit · On a Free workspace, the API calls of a personal access token share the daily limit of the hosted MCP server: 100 write calls and 200 calls in all for each person. The description of the [Action API v2 spec](https://www.taskade.com/api/documentation/v2) states this limit.
