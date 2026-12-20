---
description: >-
  Delete a media file with the Taskade REST API v1 (DELETE /medias/{mediaId}).
---

# Delete Media

Use this endpoint to delete a media file by its ID.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/media-delete](https://www.taskade.com/docs/rest/media-delete). Taskade generates that page from the live OpenAPI spec. The [hosted Taskade MCP server](../../genesis-app-mcp.md) does not delete media. Use this endpoint or the Action API.
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/medias/{mediaId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `DELETE https://www.taskade.com/api/v1/medias/{mediaId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `mediaId` | path | string | Yes | — |

```bash
curl -X DELETE "https://www.taskade.com/api/v1/medias/$MEDIA_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Media deleted) has the field `ok`. Example from the OpenAPI file:

```json
{"ok":true}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
