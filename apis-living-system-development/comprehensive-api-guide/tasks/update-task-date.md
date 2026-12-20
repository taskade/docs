---
description: >-
  Create or update the date of a task with the Taskade REST API v1 (PUT /projects/{projectId}/tasks/{taskId}/date).
---

# Update Task Date

Use this endpoint to set the date of a task. The `start` date is required, and the `end` date is optional.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-put-date](https://www.taskade.com/docs/rest/task-put-date). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/date" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/date` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |
| `start` | body | object | Yes | — |
| `start.date` | body | string | Yes | ISO date format (YYYY-MM-DD), e.g. "2021-12-31". Pattern `^\d{4}-\d{2}-\d{2}$`. |
| `start.time` | body | string or null | No | Optional time component in 24-hour format (HH:MM:SS), e.g. "15:30:45". Can be null or omitted for date-only representations. Must match pattern 1 below the table. |
| `start.timezone` | body | string or null | No | Optional timezone identifier (IANA timezone name), e.g. "America/New_York", "Asia/Singapore". Can be null or omitted for timezone-naive representations. |
| `end` | body | object | No | — |
| `end.date` | body | string | If `end` is sent | ISO date format (YYYY-MM-DD), e.g. "2021-12-31". Pattern `^\d{4}-\d{2}-\d{2}$`. |
| `end.time` | body | string or null | No | Optional time component in 24-hour format (HH:MM:SS), e.g. "15:30:45". Can be null or omitted for date-only representations. Must match pattern 1 below the table. |
| `end.timezone` | body | string or null | No | Optional timezone identifier (IANA timezone name), e.g. "America/New_York", "Asia/Singapore". Can be null or omitted for timezone-naive representations. |

- Pattern 1: `^(?:[0-1][0-9]|[2][0-3]):[0-5][0-9](?::[0-5][0-9])?$`

```bash
curl -X PUT "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/date" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"start":{"date":"2026-12-31"}}'
```

**Response `200`** (Task date set) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","text":"Follow up with client","parentId":"abc123DEF456","completed":false}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
