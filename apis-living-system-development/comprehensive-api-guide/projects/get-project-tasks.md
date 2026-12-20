---
description: >-
  List the tasks of a project with the Taskade REST API v1 (GET /projects/{projectId}/tasks).
---

# Get Project Tasks

Use this endpoint to list the tasks of a project, one page at a time.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/project-tasks-get](https://www.taskade.com/docs/rest/project-tasks-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/projects/{projectId}/tasks` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `limit` | query | number | No | Maximum 1000. Default `100`. |
| `after` | query | string | No | Parameter for cursor-based pagination. Specify task ID to get tasks after it. Do not specify both before and after. |
| `before` | query | string | No | Parameter for cursor-based pagination. Specify task ID to get tasks before it. Do not specify both before and after. |

```bash
curl "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks?limit=100" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Tasks) has the fields `ok`, `items`, `hasMore`, `nextCursor`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
