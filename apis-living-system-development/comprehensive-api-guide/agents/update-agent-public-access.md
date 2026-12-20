---
description: >-
  Enable public access for an agent with the Taskade REST API v1 (PUT /agents/{agentId}/publicAccess).
---

# Update Agent Public Access

Use this endpoint to enable public access for an agent and get its public URL.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-public-access-enable](https://www.taskade.com/docs/rest/agent-public-access-enable). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/publicAccess" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `PUT https://www.taskade.com/api/v1/agents/{agentId}/publicAccess` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |

```bash
curl -X PUT "https://www.taskade.com/api/v1/agents/$AGENT_ID/publicAccess" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Public access successfully enabled) has the fields `ok`, `publicUrl`. Example from the OpenAPI file:

```json
{"ok":true,"publicUrl":"https://example.com"}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
