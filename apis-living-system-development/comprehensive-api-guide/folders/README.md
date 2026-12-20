---
description: >-
  Folders — Taskade REST API v1 reference: list the projects, agents, media, and templates in a folder, and create or generate agents in a folder.
---

# Folders

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

A **Subspace** is the top-level container for every AI-powered application you build on Taskade. It's more than just a folder; it's the complete, self-contained ecosystem for your app, holding its own Memory (projects), Intelligence (agents), and Execution (automations).

When you generate an app or create one manually, you are creating a Subspace. Everything related to that app—its data (Projects), its logic (Agents), and its workflows (Automations)—is organized within it.

The API calls a Subspace a folder, so each endpoint below takes a `folderId`. These endpoints list the projects, agents, media, and project templates of a Subspace, and create or generate agents in it.

## Summary of Endpoints

### Get Folder Projects

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/projects" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/folders/{folderId}/projects` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | Folder/Workspace/Space ID. |

```bash
curl "https://www.taskade.com/api/v1/folders/$FOLDER_ID/projects" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Projects) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

### Generate Agent in Folder

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/agent-generate" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/folders/{folderId}/agent-generate` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `text` | body | string | Yes | — |

```bash
curl -X POST "https://www.taskade.com/api/v1/folders/$FOLDER_ID/agent-generate" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"text":"An agent that answers questions about our product"}'
```

**Response `200`** (Default response) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks deals from lead to close.","tone":"authoritative","avatar":{"type":"emoji","data":{"value":"example"}},"knowledgeEnabled":true,"language":"en","inputPlaceholder":"example"}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

### Create Agent in Folder

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/agents" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `POST https://www.taskade.com/api/v1/folders/{folderId}/agents` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `name` | body | string | Yes | — |
| `data` | body | object | Yes | Matches one of 2 shapes. |
| `data.type` | body | string | Yes | Shape 1: `data`. Shape 2: `template`. |
| `data.data` | body | object | Depends | Only in shape 1, where it is required. |
| `data.data.commands` | body | array of object | If `data.data` is sent | — |
| `data.data.commands[].name` | body | string | If `data.data.commands` is sent | Human-readable name of the command in title case. This should probably be a verb. At least 1 character. |
| `data.data.commands[].description` | body | string or null | No | Short summary for discovery (e.g. progressive disclosure / skill listing). The full instruction stays in `prompt`. |
| `data.data.commands[].prompt` | body | string | If `data.data.commands` is sent | Tell the agent what this command will do. It should be positioned as a direct instruction to the agent. At least 30 words. At least 1 character. |
| `data.data.commands[].id` | body | string | If `data.data.commands` is sent | ID based on the name in snake case. At least 1 character. |
| `data.data.commands[].mode` | body | string | No | One of `default`, `plan-and-execute-v1`, `plan-and-execute-v2`. Default `default`. |
| `data.data.description` | body | string | No | Role and purpose of agent, positioned as a direct instruction to the agent. Example: "You are a doctor that helps save lives.". At least 100 words. |
| `data.data.tone` | body | string | No | One of `authoritative`, `clinical`, `cold`, `confident`, `cynical`, `emotional`, `empathetic`, `formal`, `friendly`, `humourous`, `informal`, `ironic`, `optimistic`, `pessimistic`, `playful`, `sarcastic`, `serious`, `sympathetic`, `tentative`, `warm`, `creative`, `inspiring`, `casual`. |
| `data.data.avatar` | body | object | No | — |
| `data.data.avatar.type` | body | string | If `data.data.avatar` is sent | Value: `emoji`. |
| `data.data.avatar.data` | body | object | If `data.data.avatar` is sent | — |
| `data.data.avatar.data.value` | body | string | If `data.data.avatar.data` is sent | Pick the most suitable emoji for this agent. |
| `data.data.knowledgeEnabled` | body | boolean | No | — |
| `data.data.language` | body | string | No | The language of the agent, e.g. en-US, zh-Hans. |
| `data.data.inputPlaceholder` | body | string or null | No | — |
| `data.template` | body | object | Depends | Only in shape 2, where it is required. |
| `data.template.type` | body | string | If `data.template` is sent | One of 104 values, for example `Tasker`, `Researcher`, `Marketer`, `EmailWriter`, `Sales`, `CustomerSupport`, `ProjectManager`, `ContentCreator`. The OpenAPI file lists all values. |
| `data.template.avatar` | body | object | No | — |
| `data.template.avatar.type` | body | string | If `data.template.avatar` is sent | Value: `emoji`. |
| `data.template.avatar.data` | body | object | If `data.template.avatar` is sent | — |
| `data.template.avatar.data.value` | body | string | If `data.template.avatar.data` is sent | Pick the most suitable emoji for this agent. |

```bash
curl -X POST "https://www.taskade.com/api/v1/folders/$FOLDER_ID/agents" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Sales Assistant","data":{"type":"template","template":{"type":"Tasker"}}}'
```

**Response `200`** (Default response) has the fields `ok`, `item`. Example from the OpenAPI file:

```json
{"ok":true,"item":{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks deals from lead to close.","tone":"authoritative","avatar":{"type":"emoji","data":{"value":"example"}},"knowledgeEnabled":true,"language":"en","inputPlaceholder":"example"}}}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

### Get Folder Agents

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/agents" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/folders/{folderId}/agents` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `limit` | query | number | No | Default `20`. |
| `page` | query | number | No | Default `1`. |

```bash
curl "https://www.taskade.com/api/v1/folders/$FOLDER_ID/agents?limit=20&page=1" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Agents) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline","space_id":"abc123DEF456","data":{"commands":[{"name":"Sales Pipeline","description":"Tracks deals from lead to close.","prompt":"Summarize the latest updates in this project.","id":"abc123DEF456","mode":"default"}],"description":"Tracks deals from lead to close.","tone":"authoritative","avatar":{"type":"emoji","data":{"value":"example"}},"knowledgeEnabled":true,"language":"en","inputPlaceholder":"example"}}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

### Get Folder Media

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/medias" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/folders/{folderId}/medias` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `limit` | query | number | No | Default `100`. |
| `page` | query | number | No | Default `1`. |

```bash
curl "https://www.taskade.com/api/v1/folders/$FOLDER_ID/medias?limit=100&page=1" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Medias) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","space_id":"abc123DEF456","kind":"example"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->

### Get Folder Project Templates

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/folders/{folderId}/project-templates" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

<!-- endpoint-reference:start -->

<details>

<summary>Plain-text request and response</summary>

**Request:** `GET https://www.taskade.com/api/v1/folders/{folderId}/project-templates` with the header `Authorization: Bearer $TASKADE_TOKEN`. The token is a personal access token or an OAuth 2.0 access token.

| Field | In | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | path | string | Yes | — |
| `limit` | query | number | No | Default `20`. |
| `page` | query | number | No | Default `1`. |

```bash
curl "https://www.taskade.com/api/v1/folders/$FOLDER_ID/project-templates?limit=20&page=1" \
  -H "Authorization: Bearer $TASKADE_TOKEN"
```

**Response `200`** (Project Templates) has the fields `ok`, `items`. Example from the OpenAPI file:

```json
{"ok":true,"items":[{"id":"abc123DEF456","name":"Sales Pipeline"}]}
```

**Errors:** `4XX` returns `{"ok":false,"message":"…","code":"…","statusMessage":"…"}`. Optional: `featureId`.

</details>

<!-- endpoint-reference:end -->
