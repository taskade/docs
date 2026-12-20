---
description: >-
  Update the name or data of an agent with the Taskade REST API v1 (PATCH /agents/{agentId}).
---

# Update Agent

Use this endpoint to update the `name` or the `data` of an agent.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-update](https://www.taskade.com/docs/rest/agent-update). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="patch" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PATCH https://www.taskade.com/api/v1/agents/{agentId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `name` | body | string | No | — |
| `data` | body | object | No | — |
| `data.commands` | body | array of object | If `data` is sent | Each item requires `name`, `prompt`, `id`. Optional: `description`, `mode`. |
| `data.description` | body | string | No | Role and purpose of agent, positioned as a direct instruction to the agent. Example: "You are a doctor that helps save lives.". At least 100 words. |
| `data.tone` | body | string | No | One of `authoritative`, `clinical`, `cold`, `confident`, `cynical`, `emotional`, `empathetic`, `formal`, `friendly`, `humourous`, `informal`, `ironic`, `optimistic`, `pessimistic`, `playful`, `sarcastic`, `serious`, `sympathetic`, `tentative`, `warm`, `creative`, `inspiring`, `casual`. |
| `data.avatar` | body | object | No | The object requires `type`, `data`. |
| `data.knowledgeEnabled` | body | boolean | No | — |
| `data.language` | body | string | No | The language of the agent, e.g. en-US, zh-Hans. |
| `data.inputPlaceholder` | body | string or null | No | — |

```bash
curl -X PATCH "https://www.taskade.com/api/v1/agents/$AGENT_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Sales Assistant"}'
```

**Response `200`** (Agent) has the fields `ok`, `item`. Example from the OpenAPI file, shortened:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks…
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
