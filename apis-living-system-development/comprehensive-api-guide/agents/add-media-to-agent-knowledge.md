---
description: >-
  Add an uploaded media file to the knowledge of an agent with the Taskade REST API v1 (POST /agents/{agentId}/knowledge/media).
---

# Add Media to Agent Knowledge

Use this endpoint to add an uploaded media file to the knowledge of an agent.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-knowledge-media-create](https://www.taskade.com/docs/rest/agent-knowledge-media-create). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/media" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/agents/{agentId}/knowledge/media` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `mediaId` | body | string | Yes | — |

```bash
curl -X POST "https://www.taskade.com/api/v1/agents/$AGENT_ID/knowledge/media" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"mediaId\":\"$MEDIA_ID\"}"
```

**Response `200`** (Media knowledge created) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks deals from lead to close.","tone":"authoritative","avatar":{"type":"emoji","data":{"value":"example"}},"knowledgeEnabled":true,"language":"en","inputPlaceholder":"example"}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
