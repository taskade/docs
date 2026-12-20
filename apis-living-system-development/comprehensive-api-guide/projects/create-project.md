---
description: >-
  Create a project from Markdown with the Taskade REST API v1 (POST /projects).
---

# Create Project

Use this endpoint to create a project in a folder from Markdown content.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/project-create](https://www.taskade.com/docs/rest/project-create). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/projects` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | body | string | Yes | At least 1 character. |
| `contentType` | body | string | Yes | Value: `text/markdown`. |
| `content` | body | string | Yes | — |

```bash
curl -X POST "https://www.taskade.com/api/v1/projects" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"folderId\":\"$FOLDER_ID\",\"contentType\":\"text/markdown\",\"content\":\"Follow up with client\"}"
```

**Response `200`** (Project created) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline"}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
