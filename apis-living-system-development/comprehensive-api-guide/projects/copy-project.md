---
description: >-
  Copy a project to a folder with the Taskade REST API v1 (POST /projects/{projectId}/copy).
---

# Copy Project

Use this endpoint to copy a project into a folder. You can also give the copy a new title.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/project-copy](https://www.taskade.com/docs/rest/project-copy). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/copy" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/projects/{projectId}/copy` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | path | string | Yes | — |
| `folderId` | body | string | Yes | At least 1 character. |
| `projectTitle` | body | string | No | At least 1 character. |

```bash
curl -X POST "https://www.taskade.com/api/v1/projects/$PROJECT_ID/copy" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"folderId\":\"$FOLDER_ID\"}"
```

**Response `200`** (Project copied) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline"}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
