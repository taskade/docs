---
description: >-
  Get the details of a media file with the Taskade REST API v1 (GET /medias/{mediaId}).
---

# Get Media

Use this endpoint to get the details of one media file by its ID. To get the file content, use [Download Media](download-media.md).

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/media-get](https://www.taskade.com/docs/rest/media-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/medias/{mediaId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/medias/{mediaId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `mediaId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/medias/$MEDIA_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Media) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","space_id":"abc123DEF456","kind":"example"}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
