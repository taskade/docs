---
description: >-
  Update the content of a task with the Taskade REST API v1 (PUT /projects/{projectId}/tasks/{taskId}).
---

# Update Task

Use this endpoint to update the content of a task, in plain text or Markdown.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-put](https://www.taskade.com/docs/rest/task-put). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |
| `contentType` | body | string | Yes | One of `text/markdown`, `text/plain`. |
| `content` | body | string | Yes | At most 2000 characters. Pattern `^[^\r\n]*$`. |

```bash
curl -X PUT "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"contentType":"text/markdown","content":"Follow up with client"}'
```

**Response `200`** (Updated task) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
