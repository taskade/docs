---
description: >-
  Get one conversation of an agent with the Taskade REST API v1 (GET /agents/{agentId}/convos/{convoId}).
---

# Get Agent Conversation

Use this endpoint to get one conversation of an agent by its ID.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-convo-get](https://www.taskade.com/docs/rest/agent-convo-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/convos/{convoId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/agents/{agentId}/convos/{convoId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `convoId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/agents/$AGENT_ID/convos/$CONVO_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Agent conversation) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","space_agent_id":"abc123DEF456","status":"in_progress","title":"Sales Pipeline","data":{"llm":{"type":"openai","name":"gpt-4.1"},"endedAt":1}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
