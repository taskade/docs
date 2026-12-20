---
description: >-
  List the conversations of an agent with the Taskade REST API v1 (GET /agents/{agentId}/convos/).
---

# Get Agent Conversations

Use this endpoint to list the conversations of an agent, one page at a time.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-convos-get](https://www.taskade.com/docs/rest/agent-convos-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/convos/" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/agents/{agentId}/convos/` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `limit` | query | number | No | Default `20`. |
| `page` | query | number | No | Default `1`. |

```bash
curl "https://www.taskade.com/api/v1/agents/$AGENT_ID/convos/?limit=20&page=1" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Agent conversations) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","space_agent_id":"abc123DEF456","status":"in_progress","title":"Sales Pipeline","data":{"llm":{"type":"openai","name":"gpt-4.1"},"endedAt":1}}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
