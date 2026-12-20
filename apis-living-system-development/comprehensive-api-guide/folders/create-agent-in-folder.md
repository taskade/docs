---
description: >-
  Create an agent in a folder with the Taskade REST API v1 (POST /folders/{folderId}/agents).
---

# Create Agent in Folder

Use this endpoint to create an agent in a folder (a subspace) from your own data or from a template.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/folder-create-agent](https://www.taskade.com/docs/rest/folder-create-agent). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/agents" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/folders/{folderId}/agents` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `name` | body | string | Yes | — |
| `data` | body | object | Yes | Matches one of 2 shapes. |
| `data.type` | body | string | Yes | Shape 1: `data`. Shape 2: `template`. |
| `data.data` | body | object | Depends | Only in shape 1, where it is required. The object requires `commands`. Optional: `description`, `tone`, `avatar`, `knowledgeEnabled`, `language`, `inputPlaceholder`. |
| `data.template` | body | object | Depends | Only in shape 2, where it is required. The object requires `type`. Optional: `avatar`. |

```bash
curl -X POST "https://www.taskade.com/api/v1/folders/$FOLDER_ID/agents" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Sales Assistant","data":{"type":"template","template":{"type":"Tasker"}}}'
```

**Response `200`** (Default response) has the fields `ok`, `item`. Example from the OpenAPI file, shortened:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks…
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
