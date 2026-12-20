---
description: >-
  Get a public agent by its public agent ID with the Taskade REST API v1 (GET /public-agents/{publicAgentId}).
---

# Look Up Public Agent

If you have a public agent ID instead of an agent ID, use this endpoint to get the public agent.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/public-agent-get](https://www.taskade.com/docs/rest/public-agent-get). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/public-agents/{publicAgentId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/public-agents/{publicAgentId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `publicAgentId` | path | string | Yes | — |

```bash
curl "https://www.taskade.com/api/v1/public-agents/$PUBLIC_AGENT_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Public Agent) has the fields `ok`, `item`, `publicUrl`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","data":{"avatar":{"type":"custom","data":{"file":{"ownerID":"abc123DEF456","ownerType":"example","id":"abc123DEF456","namespace":"example","extension":"example","s3KeyOriginal":"example","userID":1,"spaceID":"abc123DEF456","documentID":"abc123DEF456","nodeID":"abc123DEF456","size":1,"mimetype":"image/png","metadata":{},"type":"example","name":"Sales Pipeline","description":"Tracks deals from lead to close."}}},"conversationStarters":[{"id":"abc123DEF456","text":"Follow up with client","prompt":"Summarize the latest updates in this project."}]},"preferences":{"mode":"template","canCopyKnowledge":true,"hideBranding":true,"theme":"light","autoEndChats":true,"meta":{"title":"Sales Pipeline","description":"Tracks deals from lead to close.","image":{"ownerID":"abc123DEF456","ownerType":"example","id":"abc123DEF456","namespace":"example","extension":"example","s3KeyOriginal":"example","userID":1,"spaceID":"abc123DEF456","documentID":"abc123DEF456","nodeID":"abc123DEF456","size":1,"mimetype":"image/png","metadata":{},"type":"example","name":"Sales Pipeline","description":"Tracks deals from lead to close."}},"color":"#4F46E5","launcherIcon":{"type":"emoji","value":"example"}}},"publicUrl":"https://example.com"}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
