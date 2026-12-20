---
description: >-
  Create or update the value of one field of a task with the Taskade REST API v1 (PUT /projects/{projectId}/tasks/{taskId}/fields/{fieldId}).
---

# Update Task Field

Use this endpoint to set the value of one field of a task. If the value does not exist, the endpoint creates it.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/task-field-value-put](https://www.taskade.com/docs/rest/task-field-value-put). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks/{taskId}/fields/{fieldId}" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/projects/{projectId}/tasks/{taskId}/fields/{fieldId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `taskId` | path | string | Yes | — |
| `fieldId` | path | string | Yes | — |
| `value` | body | number or string | Yes | Number for number fields; option ID for Select fields; text for string fields. Send digits for a string field as a JSON string (for example "01234"): a number loses leading zeros, and a long ID loses digits. At least 1 character (string). |

```bash
curl -X PUT "https://www.taskade.com/api/v1/projects/$PROJECT_ID/tasks/$TASK_ID/fields/$FIELD_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"value":1}'
```

**Response `200`** (Field value set) has the field `ok`. Example from the OpenAPI file:

```json
{"ok":true}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
