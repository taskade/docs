---
description: >-
  Mark a completed task as incomplete with the Taskade REST API v1 (POST /projects/{projectId}/tasks/{taskId}/uncomplete).
---

# Uncomplete Task

Use this endpoint to mark a completed task as incomplete again.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-uncomplete](https://www.taskade.com/docs/rest/task-uncomplete). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/uncomplete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/uncomplete` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |

```bash
curl -X POST "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/uncomplete" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Task marked as incomplete) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
