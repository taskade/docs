---
description: >-
  Move a task in a project with the Taskade REST API v1 (PUT /projects/{projectId}/tasks/{taskId}/move).
---

# Move Task

Use this endpoint to move a task to a new position in the same project, relative to a target task.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-move](https://www.taskade.com/docs/rest/task-move). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/move" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/move` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |
| `target` | body | object | Yes | — |
| `target.taskId` | body | string | Yes | At least 1 character. |
| `target.position` | body | string | Yes | One of `beforebegin`, `afterbegin`, `beforeend`, `afterend`. |

```bash
curl -X PUT "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/move" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"target\":{\"taskId\":\"$TARGET_TASK_ID\",\"position\":\"beforebegin\"}}"
```

**Response `200`** (Task moved) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
