---
description: >-
  Delete an agent with the Taskade REST API v1 (DELETE /agents/{agentId}).
---

# Delete Agent

Use this endpoint to delete an agent that you no longer need.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/delete-agent](https://www.taskade.com/docs/rest/delete-agent). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `DELETE https://www.taskade.com/api/v1/agents/{agentId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |

```bash
curl -X DELETE "https://www.taskade.com/api/v1/agents/$AGENT_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Agent successfully deleted) has the field `ok`. Example from the OpenAPI file:

```json
{"ok":true}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
