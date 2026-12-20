---
description: >-
  Tasks — Taskade REST API v1 reference: get, create, update, move, complete, and delete tasks, plus assignees, dates, notes, and fields.
---

# Tasks

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

## Summary of Endpoints

<!-- endpoint-index:start -->

Every path starts with `https://www.taskade.com/api/v1`. The page of each operation has a plain-text request and response section below its interactive block.

| Operation | Method | Path | Page |
| --- | --- | --- | --- |
| Get Task | `GET` | `/projects/{projectId}/tasks/{taskId}` | [get-task.md](get-task.md) |
| Delete Task | `DELETE` | `/projects/{projectId}/tasks/{taskId}` | [delete-task.md](delete-task.md) |
| Update Task | `PUT` | `/projects/{projectId}/tasks/{taskId}` | [update-task.md](update-task.md) |
| Complete Task | `POST` | `/projects/{projectId}/tasks/{taskId}/complete` | [complete-task.md](complete-task.md) |
| Uncomplete Task | `POST` | `/projects/{projectId}/tasks/{taskId}/uncomplete` | [uncomplete-task.md](uncomplete-task.md) |
| Create Task | `POST` | `/projects/{projectId}/tasks/` | [create-task.md](create-task.md) |
| Move Task | `PUT` | `/projects/{projectId}/tasks/{taskId}/move` | [move-task.md](move-task.md) |
| Get Task Assignees | `GET` | `/projects/{projectId}/tasks/{taskId}/assignees` | [get-task-assignees.md](get-task-assignees.md) |
| Update Task Assignees | `PUT` | `/projects/{projectId}/tasks/{taskId}/assignees` | [update-task-assignees.md](update-task-assignees.md) |
| Delete Task Assignee | `DELETE` | `/projects/{projectId}/tasks/{taskId}/assignees/{assigneeHandle}` | [delete-task-assignees.md](delete-task-assignees.md) |
| Get Task Date | `GET` | `/projects/{projectId}/tasks/{taskId}/date` | [get-task-date.md](get-task-date.md) |
| Delete Task Date | `DELETE` | `/projects/{projectId}/tasks/{taskId}/date` | [delete-task-date.md](delete-task-date.md) |
| Update Task Date | `PUT` | `/projects/{projectId}/tasks/{taskId}/date` | [update-task-date.md](update-task-date.md) |
| Get Task Note | `GET` | `/projects/{projectId}/tasks/{taskId}/note` | [get-task-note.md](get-task-note.md) |
| Update Task Note | `PUT` | `/projects/{projectId}/tasks/{taskId}/note` | [update-task-note.md](update-task-note.md) |
| Delete Task Note | `DELETE` | `/projects/{projectId}/tasks/{taskId}/note` | [delete-task-note.md](delete-task-note.md) |
| List Task Fields | `GET` | `/projects/{projectId}/tasks/{taskId}/fields` | [list-task-fields.md](list-task-fields.md) |
| Get Task Field | `GET` | `/projects/{projectId}/tasks/{taskId}/fields/{fieldId}` | [get-task-field.md](get-task-field.md) |
| Delete Task Field Value | `DELETE` | `/projects/{projectId}/tasks/{taskId}/fields/{fieldId}` | [delete-task-field.md](delete-task-field.md) |
| Update Task Field | `PUT` | `/projects/{projectId}/tasks/{taskId}/fields/{fieldId}` | [update-task-field.md](update-task-field.md) |

<!-- endpoint-index:end -->

### Get Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Complete Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/complete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Uncomplete Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/uncomplete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Create Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Move Task

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/move" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Task Assignees

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/assignees" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Task Assignees

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/assignees" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Task Assignee

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/assignees/{assigneeHandle}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Task Date

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/date" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Task Date

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/date" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Task Date

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/date" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Task Note

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/note" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Task Note

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/note" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Task Note

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/note" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### List Task Fields

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/fields" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Task Field

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/fields/{fieldId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Task Field Value

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/fields/{fieldId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Task Field

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/fields/{fieldId}" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}
