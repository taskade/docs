---
description: >-
  Add or update the note of a task with the Taskade REST API v1 (PUT /projects/{projectId}/tasks/{taskId}/note).
---

# Update Task Note

Use this endpoint to add a note to a task or to update its note, in plain text or Markdown.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-note-put](https://www.taskade.com/docs/rest/task-note-put). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/note" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/note` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |
| `type` | body | string | Yes | One of `text/plain`, `text/markdown`. |
| `value` | body | string | Yes | At least 1 character. Pattern `^[^\r\n]*$`. |

```bash
curl -X PUT "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/note" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"type":"text/plain","value":"Call the client on Monday."}'
```

**Response `200`** (Task note set) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"type":"example","value":"example"}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
