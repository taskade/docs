---
description: >-
  Media — Taskade REST API v1 reference: get, delete, and download media files.
---

# Media

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can read media through the [hosted Taskade MCP server](../../genesis-app-mcp.md). To upload or delete media, use these endpoints or the Action API.
{% endhint %}

## Summary of Endpoints

### Get Media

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

### Delete Media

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

### Download Media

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

### Upload Media to Space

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

### Download Media from Space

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
