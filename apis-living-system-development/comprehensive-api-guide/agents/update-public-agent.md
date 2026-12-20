---
description: >-
  Update the preferences of the public version of an agent with the Taskade REST API v1 (PATCH /agents/{agentId}/public-agent).
---

# Update Public Agent

Use this endpoint to update the preferences of the public version of an agent, for example its theme or branding.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-public-update](https://www.taskade.com/docs/rest/agent-public-update). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/public-agent" method="patch" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PATCH https://www.taskade.com/api/v1/agents/{agentId}/public-agent` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `preferences` | body | object | Yes | — |
| `preferences.mode` | body | string | No | One of `template`, `chatbot`. |
| `preferences.canCopyKnowledge` | body | boolean | No | — |
| `preferences.hideBranding` | body | boolean | No | — |
| `preferences.theme` | body | string | No | One of `light`, `dark`, `auto`. |
| `preferences.autoEndChats` | body | boolean | No | — |
| `preferences.meta` | body | object | No | The object takes: `title`, `description`, `image`. |
| `preferences.color` | body | string | No | — |
| `preferences.launcherIcon` | body | object or null | No | Matches one of 2 shapes. |
| `preferences.widget` | body | object or null | No | The object takes: `mode`, `theme`, `popup`, `launcher`, `behavior`, `visibility`. |

```bash
curl -X PATCH "https://www.taskade.com/api/v1/agents/$AGENT_ID/public-agent" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"preferences":{"mode":"template"}}'
```

**Response `200`** (Public Agent) has the fields `ok`, `item`. Example from the OpenAPI file, shortened:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","data":{"avatar":{"type":"custom","data":{"file":{"ownerID":"abc123DEF456","ownerType":"example","id":"abc123DEF456","namespace":"example","extension":"example","s3KeyOriginal":"example","userID":1,"spaceID":"abc123DEF456","documentID":"…
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
