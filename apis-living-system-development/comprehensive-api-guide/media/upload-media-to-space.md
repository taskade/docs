---
description: >-
  Upload a media file to a space with the Taskade REST API v1 (POST /medias/spaces/{spaceId}/upload).
---

# Upload Media to Space

Use this endpoint to upload a media file to a space: your root workspace, a subspace or an app.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/media-upload](https://www.taskade.com/docs/rest/media-upload). Taskade generates that page from the live OpenAPI spec. The [hosted Taskade MCP server](../../genesis-app-mcp.md) does not upload media. Use this endpoint or the Action API.
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/medias/spaces/{spaceId}/upload" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/medias/spaces/{spaceId}/upload` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | path | string | Yes | The space ID to upload media into (can be a root workspace or a subspace / app). |
| `filename` | query | string | Yes | Original filename of the uploaded file (e.g. "photo.png"). |
| raw body | body | string (binary) | Yes | The raw file bytes. Set Content-Type to the type of the file. |

```bash
curl -X POST "https://www.taskade.com/api/v1/medias/spaces/$SPACE_ID/upload?filename=file.bin" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/octet-stream" \
  --data-binary @file.bin
```

**Response `200`** (Uploaded media file details) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"mediaId":"abc123DEF456","fileId":"abc123DEF456","kind":"example","downloadUrl":"https://example.com"}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
