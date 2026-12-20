---
description: >-
  Download all media files of a space as a ZIP archive with the Taskade REST API v1 (GET /medias/spaces/{spaceId}/download).
---

# Download Media from Space

Use this endpoint to download all media files of a space as one ZIP archive, for example for a backup.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/media-download-all](https://www.taskade.com/docs/rest/media-download-all). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/medias/spaces/{spaceId}/download" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/medias/spaces/{spaceId}/download` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | path | string | Yes | The space (subspace / app) ID to download all media from. |

```bash
curl -L "https://www.taskade.com/api/v1/medias/spaces/$SPACE_ID/download" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -o download.zip
```

**Response `200`:** the file content, as `application/zip`. A ZIP archive of every media file in the space.

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

A successful response streams a ZIP archive of every media file in the space. Errors return the standard JSON error object.

```bash
curl -L "https://www.taskade.com/api/v1/medias/spaces/$SPACE_ID/download" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -o media.zip
```
