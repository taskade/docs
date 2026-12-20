---
description: >-
  List the project templates in a folder with the Taskade REST API v1 (GET /folders/{folderId}/project-templates).
---

# Get Folder Project Templates

Use this endpoint to list the project templates in a folder (a subspace), one page at a time.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/folder-project-templates-get](https://www.taskade.com/docs/rest/folder-project-templates-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/project-templates" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/folders/{folderId}/project-templates` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `limit` | query | number | No | Default `20`. |
| `page` | query | number | No | Default `1`. |

```bash
curl "https://www.taskade.com/api/v1/folders/$FOLDER_ID/project-templates?limit=20&page=1" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Project Templates) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
