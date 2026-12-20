---
description: >-
  Create one or more tasks in a project with the Taskade REST API v1 (POST /projects/{projectId}/tasks/).
---

# Create Task

Use this endpoint to create one or more tasks in a project with one request.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-create](https://www.taskade.com/docs/rest/task-create). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/projects/{projectId}/tasks/` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | Unique identifier for the project. |
| `tasks` | body | array of object | Yes | At most 20 items. Each item matches one of 2 shapes. |
| `tasks[].contentType` | body | string | Yes | One of `text/markdown`, `text/plain`. |
| `tasks[].content` | body | string | Yes | At most 2000 characters. |
| `tasks[].taskId` | body | null or string | Depends | Required in shape 2. Shape 1: null or leave it out. Shape 2: string. |
| `tasks[].placement` | body | string | Yes | Shape 1: `afterbegin`, `beforeend`. Shape 2: `beforebegin`, `afterbegin`, `beforeend`, `afterend`. |

```bash
curl -X POST "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tasks":[{"contentType":"text/markdown","content":"Follow up with client","placement":"afterbegin"}]}'
```

**Response `200`** (Tasks created) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":[{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
