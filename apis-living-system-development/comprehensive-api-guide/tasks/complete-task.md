---
description: >-
  Complete a task with the Taskade REST API v1 (POST /projects/{projectId}/tasks/{taskId}/complete).
---

# Complete Task

Use this endpoint to complete a task in a project. To undo it, use [Uncomplete Task](uncomplete-task.md).

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-complete](https://www.taskade.com/docs/rest/task-complete). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/complete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/complete` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |

```bash
curl -X POST "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/complete" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Task completed) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"9f1c2d3e-4b5a-4c6d-8e7f-0a1b2c3d4e5f","text":"Send the invoice","completed":true}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
