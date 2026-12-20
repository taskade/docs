---
description: >-
  Remove a project from the knowledge of an agent with the Taskade REST API v1 (DELETE /agents/{agentId}/knowledge/project/{projectId}).
---

# Remove Project from Agent Knowledge

Use this endpoint to remove a project from the knowledge of an agent.

{% hint style="info" %}
**Generated reference:** This endpoint is also at [taskade.com/docs/rest/agent-knowledge-project-remove](https://www.taskade.com/docs/rest/agent-knowledge-project-remove). Taskade generates that page from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/project/{projectId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `DELETE https://www.taskade.com/api/v1/agents/{agentId}/knowledge/project/{projectId}` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | path | string | Yes | — |
| `projectId` | path | string | Yes | — |

```bash
curl -X DELETE "https://www.taskade.com/api/v1/agents/$AGENT_ID/knowledge/project/$PROJECT_ID" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Project knowledge removed) has the field `ok`. Example from the OpenAPI file:

```json
{"ok":true}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
