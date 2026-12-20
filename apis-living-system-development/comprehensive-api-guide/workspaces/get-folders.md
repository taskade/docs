---
description: >-
  List the folders of a workspace with the Taskade REST API v1 (GET /workspaces/{workspaceId}/folders).
---

# Get Folders

Use this endpoint to list the folders (subspaces) of a workspace.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/workspace-folders-get](https://www.taskade.com/docs/rest/workspace-folders-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/workspaces/{workspaceId}/folders" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/workspaces/{workspaceId}/folders` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/workspaces/$WORKSPACE_ID/folders" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Folders) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
