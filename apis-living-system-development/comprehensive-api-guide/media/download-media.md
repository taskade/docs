---
description: >-
  Download the content of a media file with the Taskade REST API v1 (GET /medias/{mediaId}/download).
---

# Download Media

Use this endpoint to download the content of one media file.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/media-download](https://www.taskade.com/docs/rest/media-download). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/medias/{mediaId}/download" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/medias/{mediaId}/download` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `mediaId` | path | string | Yes | The SpaceMedia record ID. |

```bash
curl -L "https://www.taskade.com/api/v1/medias/$MEDIA_ID/download" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -o download.bin
```

**Response `200`:** the file content, as `application/octet-stream`. The binary content of the media file, with the Content-Type it was uploaded with.

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

A successful response streams the binary content of the file. Errors return the standard JSON error object.
