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
| `preferences.meta` | body | object | No | — |
| `preferences.meta.title` | body | string | No | — |
| `preferences.meta.description` | body | string | No | — |
| `preferences.meta.image` | body | object or null | No | — |
| `preferences.meta.image.ownerID` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.ownerType` | body | string or null | No | At least 1 character. |
| `preferences.meta.image.id` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.namespace` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.extension` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.s3KeyOriginal` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.userID` | body | number or null | No | — |
| `preferences.meta.image.spaceID` | body | string or null | No | At least 1 character. |
| `preferences.meta.image.documentID` | body | string or null | No | At least 1 character. |
| `preferences.meta.image.nodeID` | body | string or null | No | At least 1 character. |
| `preferences.meta.image.size` | body | number | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.mimetype` | body | string | If `preferences.meta.image` is sent | — |
| `preferences.meta.image.metadata` | body | object | No | — |
| `preferences.meta.image.type` | body | string | No | — |
| `preferences.meta.image.name` | body | string | No | — |
| `preferences.meta.image.description` | body | string | No | — |
| `preferences.color` | body | string | No | — |
| `preferences.launcherIcon` | body | object or null | No | Matches one of 2 shapes. |
| `preferences.launcherIcon.type` | body | string | If `preferences.launcherIcon` is sent | Shape 1: `emoji`. Shape 2: `custom`. |
| `preferences.launcherIcon.value` | body | string | Depends | Only in shape 1, where it is required. At least 1 character. |
| `preferences.launcherIcon.image` | body | object | Depends | Only in shape 2, where it is required. |
| `preferences.launcherIcon.image.ownerID` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.ownerType` | body | string or null | No | At least 1 character. |
| `preferences.launcherIcon.image.id` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.namespace` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.extension` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.s3KeyOriginal` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.userID` | body | number or null | No | — |
| `preferences.launcherIcon.image.spaceID` | body | string or null | No | At least 1 character. |
| `preferences.launcherIcon.image.documentID` | body | string or null | No | At least 1 character. |
| `preferences.launcherIcon.image.nodeID` | body | string or null | No | At least 1 character. |
| `preferences.launcherIcon.image.size` | body | number | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.mimetype` | body | string | If `preferences.launcherIcon.image` is sent | — |
| `preferences.launcherIcon.image.metadata` | body | object | No | — |
| `preferences.launcherIcon.image.type` | body | string | No | — |
| `preferences.launcherIcon.image.name` | body | string | No | — |
| `preferences.launcherIcon.image.description` | body | string | No | — |
| `preferences.widget` | body | object or null | No | — |
| `preferences.widget.mode` | body | string | No | One of `bubble`, `modal`, `sidebar`. |
| `preferences.widget.theme` | body | object | No | — |
| `preferences.widget.theme.colorScheme` | body | string | No | Value: `host`. |
| `preferences.widget.theme.radius` | body | string | No | One of `none`, `small`, `medium`, `large`, `full`. |
| `preferences.widget.theme.density` | body | string | No | One of `compact`, `comfortable`, `spacious`. |
| `preferences.widget.theme.fontFamily` | body | string | No | At most 200 characters. Pattern `^[\w\s'",.-]+$`. |
| `preferences.widget.popup` | body | object | No | — |
| `preferences.widget.popup.position` | body | string | No | One of `bottom-right`, `bottom-left`, `top-right`, `top-left`. |
| `preferences.widget.popup.offset` | body | integer | No | Minimum 0. Maximum 200. |
| `preferences.widget.launcher` | body | object | No | — |
| `preferences.widget.launcher.hidden` | body | boolean | No | — |
| `preferences.widget.launcher.size` | body | string | No | One of `sm`, `md`, `lg`. |
| `preferences.widget.launcher.label` | body | string | No | At most 60 characters. |
| `preferences.widget.launcher.backgroundColor` | body | string | No | Must match pattern 1 below the table. |
| `preferences.widget.behavior` | body | object | No | — |
| `preferences.widget.behavior.autoOpenDelay` | body | integer | No | Minimum 1. Maximum 120. |
| `preferences.widget.behavior.proactiveMessage` | body | object | No | — |
| `preferences.widget.behavior.proactiveMessage.text` | body | string | If `preferences.widget.behavior.proactiveMessage` is sent | 1 to 200 characters. |
| `preferences.widget.visibility` | body | object | No | — |
| `preferences.widget.visibility.revealAfterScroll` | body | integer | No | Minimum 0. Maximum 10000. |
| `preferences.widget.visibility.hidePaths` | body | array of string | No | At most 20 items. Each item: 1 to 200 characters. |
| `preferences.widget.visibility.mobile` | body | string | No | Value: `hide`. |

- Pattern 1: `^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$`

```bash
curl -X PATCH "https://www.taskade.com/api/v1/agents/$AGENT_ID/public-agent" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"preferences":{"mode":"template"}}'
```

**Response `200`** (Public Agent) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","data":{"avatar":{"type":"custom","data":{"file":{"ownerID":"abc123DEF456","ownerType":"example","id":"abc123DEF456","namespace":"example","extension":"example","s3KeyOriginal":"example","userID":1,"spaceID":"abc123DEF456","documentID":"abc123DEF456","nodeID":"abc123DEF456","size":1,"mimetype":"image/png","metadata":{},"type":"example","name":"Sales Pipeline","description":"Tracks deals from lead to close."}}},"conversationStarters":[{"id":"abc123DEF456","text":"Follow up with client","prompt":"Summarize the latest updates in this project."}]},"preferences":{"mode":"template","canCopyKnowledge":true,"hideBranding":true,"theme":"light","autoEndChats":true,"meta":{"title":"Sales Pipeline","description":"Tracks deals from lead to close.","image":{"ownerID":"abc123DEF456","ownerType":"example","id":"abc123DEF456","namespace":"example","extension":"example","s3KeyOriginal":"example","userID":1,"spaceID":"abc123DEF456","documentID":"abc123DEF456","nodeID":"abc123DEF456","size":1,"mimetype":"image/png","metadata":{},"type":"example","name":"Sales Pipeline","description":"Tracks deals from lead to close."}},"color":"#4F46E5","launcherIcon":{"type":"emoji","value":"example"}}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
