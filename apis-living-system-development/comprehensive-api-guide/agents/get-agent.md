---
description: >-
  Get an agent with the Taskade REST API v1 (GET /agents/{agentId}).
---

# Get Agent

Use this endpoint to get one agent by its ID.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-get](https://www.taskade.com/docs/rest/agent-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/agents/{agentId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/agents/$AGENT_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Agent) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks deals from lead to close.","tone":"authoritative","avatar":{"type":"emoji","data":{"value":"example"}},"knowledgeEnabled":true,"language":"en","inputPlaceholder":"example"}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
