---
description: >-
  List the workspaces of the user who owns the token with the Taskade REST API v1 (GET /workspaces).
---

# Get Workspaces

Use this endpoint to list the workspaces of the user who owns the token.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/workspaces-get](https://www.taskade.com/docs/rest/workspaces-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/workspaces" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/workspaces` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

This operation takes no parameters and no request body.

```bash
curl "https://www.taskade.com/api/v1/workspaces" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Workspaces) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
