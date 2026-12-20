---
description: >-
  List the assignees of a task with the Taskade REST API v1 (GET /projects/{projectId}/tasks/{taskId}/assignees).
---

# Task Assignees

Use this endpoint to list the assignees of a task.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-assignees-get](https://www.taskade.com/docs/rest/task-assignees-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/assignees" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/assignees` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/assignees" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Task assignees) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"handle":"example","displayName":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
