---
description: >-
  Delete the date of a task with the Taskade REST API v1 (DELETE /projects/{projectId}/tasks/{taskId}/date).
---

# Delete Task Date

Use this endpoint to delete the date of a task.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-delete-date](https://www.taskade.com/docs/rest/task-delete-date). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/date" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `DELETE https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/date` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |

```bash
curl -X DELETE "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/date" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Task date deleted) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
