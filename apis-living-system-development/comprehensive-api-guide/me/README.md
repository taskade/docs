---
description: >-
  Me — Taskade REST API v1 reference: GET /me/projects. Parameters, authentication, and response schema.
---

# Me

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

## Summary of Endpoints

### Projects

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
