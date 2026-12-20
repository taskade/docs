---
description: >-
  List the projects of the user who owns the token with the Taskade REST API v1 (GET /me/projects).
---

# Projects

Use this endpoint to list the projects of the user who owns the token. You can set the page size and the sort order.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/me-projects-get](https://www.taskade.com/docs/rest/me-projects-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/me/projects" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/me/projects` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `limit` | query | number | No | Default `100`. |
| `page` | query | number | No | Default `1`. |
| `sort` | query | string | No | One of `viewed-asc`, `viewed-desc`. Default `viewed-desc`. |

```bash
curl "https://www.taskade.com/api/v1/me/projects?limit=100&page=1&sort=viewed-desc" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Projects) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
