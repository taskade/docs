---
description: >-
  Projects — Taskade REST API v1 reference: get, create, copy, complete, and restore projects, with share links.
---

# Projects

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

The **Knowledge Layer** is the foundation of every intelligent app you build in Taskade. This is the structured memory that your AI Agents use to understand context, make decisions, and provide insightful responses. This layer is powered by **Taskade Projects**.

A Project is a flexible, powerful resource that can be used as:

* A structured database for a CRM or a directory.
* A content repository for a knowledge base or documentation site.
* A task list for a project management system.
* A queue for processing data in an automation workflow.

**Task data**: The [Tasks API](../tasks/README.md) reads and writes the assignees, the date, the note, and the custom field values of each task.

These endpoints create, read, copy, complete, and restore the Projects that form the Knowledge Layer of your applications, and manage their share links. REST API v1 does not rename or delete a project.

### Learn More

* [**Agent Knowledge & Memory**](https://www.taskade.com/learn/agents/knowledge)

## Summary of Endpoints

<!-- endpoint-index:start -->

Every path starts with `https://www.taskade.com/api/v1`. The page of each operation has a plain-text request and response section below its interactive block.

| Operation | Method | Path | Page |
| --- | --- | --- | --- |
| Get Project | `GET` | `/projects/{projectId}` | [get-project.md](get-project.md) |
| Complete Project | `POST` | `/projects/{projectId}/complete` | [complete-project.md](complete-project.md) |
| Restore Project | `POST` | `/projects/{projectId}/restore` | [restore-project.md](restore-project.md) |
| Copy Project | `POST` | `/projects/{projectId}/copy` | [copy-project.md](copy-project.md) |
| Create Project | `POST` | `/projects` | [create-project.md](create-project.md) |
| Create From Template | `POST` | `/projects/from-template` | [create-from-template.md](create-from-template.md) |
| Get Project Members | `GET` | `/projects/{projectId}/members` | [get-project-members.md](get-project-members.md) |
| Get Project Fields | `GET` | `/projects/{projectId}/fields` | [get-project-fields.md](get-project-fields.md) |
| Get Share Link | `GET` | `/projects/{projectId}/shareLink` | [get-share-link.md](get-share-link.md) |
| Update Share Link | `PUT` | `/projects/{projectId}/shareLink` | [update-share-link.md](update-share-link.md) |
| Get Project Blocks | `GET` | `/projects/{projectId}/blocks` | [get-project-block.md](get-project-block.md) |
| Get Project Tasks | `GET` | `/projects/{projectId}/tasks` | [get-project-tasks.md](get-project-tasks.md) |

<!-- endpoint-index:end -->

### Get Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Complete Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/complete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Restore Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/restore" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Copy Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/copy" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Create Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Create From Template

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/from-template" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Members

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/members" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Fields

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/fields" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Share Link

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/shareLink" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Share Link

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/shareLink" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Blocks

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/blocks" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Tasks

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}
