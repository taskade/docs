---
description: >-
  The Taskade Action API v2 runs each operation as a JSON POST to a named endpoint. See authentication, the main calls, pagination, rate limits and errors.
---

# Action API Guide

With the Action API v2, your own code or an AI agent can create tasks, prompt AI agents and export apps in Taskade, with one named operation for each job.

The Taskade Action API **v2** is an **action-based** API. Each operation sends a JSON body with `POST` to a named endpoint.

It is not a REST API. It has no `GET /workspaces` or `PUT /tasks/{id}` endpoints.

Three parts use REST-style endpoints: media downloads, bundle downloads, and [webhook registration](webhooks.md#webhook-registration-api).

To make your first call now, save a token as shown in [Before you start](#before-you-start). Then run the `listMyProjects` call in [Calling convention](#calling-convention).

{% hint style="info" %}
**v2 is in beta (`2.0.0-beta`) and runs alongside v1.** It adds **`promptAgent`** and signed webhook registration.

**In v2, you can create, change and delete tasks.**

Content: `createTask`, `updateTask`, `deleteTask`, `moveTask`, `completeTask`, `uncompleteTask`.

Metadata: `assignTask`, `unassignTask`, `setTaskDate`, `deleteTaskDate`, `setTaskNote`, `deleteTaskNote`, `setTaskFieldValue`, `deleteTaskFieldValue`.

v1 is the older and more stable API. Only v1 reads a single task, at `GET /projects/{projectId}/tasks/{taskId}`.

v2 renames, archives, and exports a project with `renameProject`, `archiveProject`, and `exportProject`. Neither version deletes a project. See [Choose an API](#choose-an-api).
{% endhint %}

Taskade publishes the live OpenAPI spec at [taskade.com/api/documentation/v2](https://www.taskade.com/api/documentation/v2).

## Before you start

- A Taskade account with a verified email address.
- A personal access token from [taskade.com/settings/api](https://www.taskade.com/settings/api), or an OAuth 2.0 access token. See [Authentication](developers/authentication.md).
- `curl` in a terminal. The tabbed examples also show Python 3 with `requests` and TypeScript on Node.js 18 or later.

Save the token in your terminal. Every example on this page reads it from `TASKADE_TOKEN`:

```bash
export TASKADE_TOKEN="tskdp_your_token_here"
```

---

## Choose an API

Taskade has **two** public HTTP APIs. Both use the same authentication.

| | **REST API v1** | **Action API v2** |
| --- | --- | --- |
| Base URL | `https://www.taskade.com/api/v1` | `https://www.taskade.com/api/v2` |
| Style | RESTful: GET, POST, PUT, DELETE | Action / RPC: POST /{operation} |
| Status | Stable (GA) | Beta (`2.0.0-beta`) |
| Live spec | [/api/documentation/v1](https://www.taskade.com/api/documentation/v1) | [/api/documentation/v2](https://www.taskade.com/api/documentation/v2) |
| Task create / update / delete | ✅ Full CRUD | ✅ Create, update, delete, move |
| Task assignees / dates / notes / fields | ✅ | ✅ |
| Read a **single** task, date, note or field | ✅ `GET …/tasks/{taskId}`, `…/date`, `…/note`, `…/fields/{fieldId}` | Partly. `listTasks` with `taskIds` returns only the tasks that you name, and `fields: true` adds their field values |
| Add or rename a custom field | ❌ (`GET /projects/{projectId}/fields` is read-only) | ✅ `setField` |
| Project rename, archive, or export | ❌ (`GET /projects/{projectId}` is read-only) | ✅ `renameProject`, `archiveProject`, `exportProject` |
| Project delete | ❌ | ❌ |
| Prompt an agent | ❌ | ✅ `promptAgent` |
| Agent lifecycle (create/update/delete) | ✅ | ✅ |
| Bundles (export/import Taskade Genesis apps) | ✅ | ✅ |
| Signed webhook registration | ❌ | ✅ `POST /webhooks` |
| Reference | [API reference](https://www.taskade.com/docs/rest) | This page |

The v2 task operations are `createTask`, `updateTask`, `deleteTask` and `moveTask`, plus `assignTask`, `setTaskDate`, `setTaskNote`, `setTaskFieldValue` and more.

Use **v2** for LLM tools, agent prompts, or webhook registration. Each endpoint does one action, so each endpoint maps to one tool definition.

Use **v1** when you need the more stable API. Also use v1 to read one task, date, note, or field directly, with `GET /projects/{projectId}/tasks/{taskId}` and its `/date`, `/note` and `/fields/{fieldId}` sub-paths.

Each row in this table comes from the two live OpenAPI documents. Taskade builds the [Action API reference](https://www.taskade.com/docs/actions) and the [REST API reference](https://www.taskade.com/docs/rest) from the same specs.

---

## Base URL and authentication

All v2 operations use this base URL:

```text
https://www.taskade.com/api/v2
```

Send your token in the `Authorization` header. Use a personal access token, or an OAuth 2.0 access token for an app that acts for other users:

```http
Authorization: Bearer <your token>
```

See the [Authentication guide](developers/authentication.md) for personal tokens and OAuth 2.0 with PKCE.

---

## Calling convention

Every v2 call sends a JSON body with `POST` to an operation name. The API returns JSON.

A successful response has `"ok": true`. A list operation adds an `items` array, and a single-item operation adds an `item` object.

This diagram shows one Action API v2 call, from authentication to the JSON response.

```mermaid
sequenceDiagram
  participant C as Client
  participant T as Taskade Action API v2
  Note over C: Authenticate with PAT or OAuth 2.0 token
  C->>T: POST /operation with Bearer token and JSON body
  T->>T: Process operation
  alt Success
    T-->>C: JSON response, ok true
  else Error
    T-->>C: JSON error, ok false, message and code
  end
```

The call below lists the projects that your account can open. It needs no IDs:

```bash
curl -s -X POST https://www.taskade.com/api/v2/listMyProjects \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{ "ok": true, "items": [{ "id": "Pj8sK2nV4wQx6ZbE", "name": "API quickstart" }] }
```

`listMyProjects` takes three optional keys: `limit` (default `100`), `page` (default `1`) and `sort`. Set `sort` to `viewed-desc` (the default) or `viewed-asc` to order the projects by the time that you viewed them.

{% hint style="info" %}
**Receiving events:** Register a **signed** outbound webhook with `POST /api/v2/webhooks`.

Taskade signs every delivery with an HMAC secret. Make sure that each signature is valid.

See the [Webhook Registration API](webhooks.md#webhook-registration-api). The older `subscribeWebhook` and `unsubscribeWebhook` operations are deprecated.
{% endhint %}

---

## Endpoints

The examples below read IDs from shell variables. Save each ID when a response gives it to you:

```bash
export SPACE_ID="your_workspace_id"
export PROJECT_ID="your_project_id"
export AGENT_ID="your_agent_id"
```

### List spaces (workspaces)

**`POST /listSpaces`** is the first call of most integrations. Send a JSON body. All fields in the body are optional, so send `{}` when you do not filter.

{% tabs %}

{% tab title="cURL" %}

```bash
curl -s -X POST https://www.taskade.com/api/v2/listSpaces \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

{% endtab %}

{% tab title="Python" %}

```python
import os
import requests

res = requests.post(
    "https://www.taskade.com/api/v2/listSpaces",
    headers={"Authorization": f"Bearer {os.environ['TASKADE_TOKEN']}"},
    json={},
)
print(res.json()["items"])
```

{% endtab %}

{% tab title="TypeScript" %}

```typescript
const res = await fetch("https://www.taskade.com/api/v2/listSpaces", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.TASKADE_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({}),
});
const { items } = await res.json();
```

{% endtab %}

{% endtabs %}

**Response:**

```json
{
  "ok": true,
  "items": [
    { "id": "Wk3rT9pLmQ2vXa7c", "name": "My Workspace" }
  ]
}
```

To filter by name, send `{ "filterBy": { "name": { "operator": "contains", "value": "Marketing" } } }`.

---

### List folders in a space

**`POST /listFolders`** returns `{ ok, items: [{ id, name, archived? }] }`.

```bash
curl -s -X POST https://www.taskade.com/api/v2/listFolders \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"spaceId\": \"$SPACE_ID\"}"
```

---

### List projects in a space

**`POST /listProjects`** takes `{ spaceId, completed? }` and returns `{ ok, items: [{ id, name?, icon?, completed?, archived?, color?, tags? }] }`. Set `completed` to `false` to list only open projects, or to `true` to list only completed projects. Leave it out to list both. Archived projects are not in the list.

```bash
curl -s -X POST https://www.taskade.com/api/v2/listProjects \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"spaceId\": \"$SPACE_ID\"}"
```

---

### Get a project

**`POST /getProject`** returns `{ ok, item: { id, name?, icon?, completed?, archived?, color?, tags? } }`.

```bash
curl -s -X POST https://www.taskade.com/api/v2/getProject \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"projectId\": \"$PROJECT_ID\"}"
```

---

### Create a project

**`POST /createProject`** creates a project from Markdown content.

| Key | Required | Value |
| --- | --- | --- |
| `spaceId` | Yes | The workspace that gets the project |
| `contentType` | Yes | `text/markdown` |
| `content` | Yes | The Markdown content of the project |
| `view` | No | The view that the project opens in: `list`, `table`, `board`, `calendar` or `mindmap`. Without `view`, the project opens in `list` |

{% tabs %}

{% tab title="cURL" %}

```bash
curl -s -X POST https://www.taskade.com/api/v2/createProject \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  --data @- <<EOF
{
  "spaceId": "$SPACE_ID",
  "contentType": "text/markdown",
  "content": "# Q2 Planning\n\n- Review roadmap\n- Draft OKRs"
}
EOF
```

{% endtab %}

{% tab title="Python" %}

```python
import os
import requests

res = requests.post(
    "https://www.taskade.com/api/v2/createProject",
    headers={"Authorization": f"Bearer {os.environ['TASKADE_TOKEN']}"},
    json={
        "spaceId": os.environ["SPACE_ID"],
        "contentType": "text/markdown",
        "content": "# Q2 Planning\n\n- Review roadmap\n- Draft OKRs",
    },
)
print(res.json()["item"]["id"])
```

{% endtab %}

{% endtabs %}

**Response:**

```json
{ "ok": true, "item": { "id": "Pj8sK2nV4wQx6ZbE", "name": "Q2 Planning" } }
```

The response can also have a `warnings` array. Each entry names one `kind` of content that the import did not keep, for example `html` or `table`, with a `count`. An entry can also have `firstLine`, the Markdown line of the first case. An empty array means that the import kept everything.

---

### List tasks

**`POST /listTasks`** returns tasks in pages. Use the `after` and `before` cursors to move between pages. Each task is `{ id, text, parentId?, completed, fields? }`.

| Key | Required | Value |
| --- | --- | --- |
| `projectId` | Yes | The project to list tasks for |
| `limit` | No | The maximum number of tasks to return, from `1` to `1000`. The default is `100` |
| `after` / `before` | No | A task ID. Return the tasks after it or before it. Do not send both |
| `completed` | No | `false` lists only open tasks, and `true` lists only completed tasks. Leave it out to list both |
| `fields` | No | `true` adds the custom field values of each task in `fields`, keyed by field name. A Select gives its label. Password, Assign and Media fields are left out |
| `filter` | No | The rows to keep, keyed by field name or `text`, for example `{ "Value": { "$gte": 5000 } }` |
| `taskIds` | No | Return only these tasks. Send from 1 to 100 task IDs |

The cursors and `limit` apply to the filtered list.

`filter` takes these operators:

* Comparison: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, and `$lte`.
* Presence: `$exists`.
* Text match: `$regex`. It finds a plain substring and ignores case. It is not a regular expression.
* Logic: `$and` and `$or`.

Each field type takes its own operators:

* A text field takes `$eq`, `$ne` and `$regex`.
* A number field takes all six comparisons.
* A date field takes `$gt`, `$gte`, `$lt` and `$lte`, with a day such as `"2026-11-13"` and no time.
* Every field takes `$exists`.

A filter can hold at most 20 conditions and 3 levels of `$and` and `$or`. A filter on a Password, Assign or Media field is refused. An empty filter `{}` lists every task, the same as no filter.

The response can have these keys:

| Key | When | Value |
| --- | --- | --- |
| `items` | Always | The tasks of this page |
| `fieldIds` | The call sets `fields: true` | An object that maps each field name to its field ID |
| `hasNextPage` | The call sets `fields`, `filter` or `taskIds` | `true` when more tasks follow this page |
| `nextCursor` | The call sets `fields`, `filter` or `taskIds` | Send it as `after` for the next page, or as `before` to page back. It can be `null` |

This call lists the tasks that have a `Value` of 5000 or more and the word "renewal" in their text, with their field values:

```bash
curl -s -X POST https://www.taskade.com/api/v2/listTasks \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "'"$PROJECT_ID"'",
    "fields": true,
    "filter": {
      "$and": [
        { "Value": { "$gte": 5000 } },
        { "text": { "$regex": "renewal" } }
      ]
    },
    "limit": 50
  }'
```

**Response:**

```json
{
  "ok": true,
  "items": [
    {
      "id": "Tk5yH1cR7mD3aF9u",
      "text": "Acme renewal",
      "completed": false,
      "fields": { "Value": 9500, "Status": "Won" }
    }
  ],
  "fieldIds": { "Value": "your_value_field_id", "Status": "your_status_field_id" },
  "hasNextPage": false,
  "nextCursor": null
}
```

See [`listTasks`](https://www.taskade.com/docs/actions/list-tasks) in the Action API reference for the full schema.

{% hint style="info" %}
v2 reads and writes tasks.

To change a task, see [`createTask`](https://www.taskade.com/docs/actions/create-task), [`updateTask`](https://www.taskade.com/docs/actions/update-task), and [`moveTask`](https://www.taskade.com/docs/actions/move-task).

To set metadata, see [`assignTask`](https://www.taskade.com/docs/actions/assign-task), [`setTaskDate`](https://www.taskade.com/docs/actions/set-task-date), [`setTaskNote`](https://www.taskade.com/docs/actions/set-task-note), and [`setTaskFieldValue`](https://www.taskade.com/docs/actions/set-task-field-value).

To read the tasks that you name, send `taskIds` to `listTasks`. To read the assignees, the date, or the note of **one** task, use the [REST API v1 Tasks endpoints](https://www.taskade.com/docs/rest).
{% endhint %}

If an eligible workspace connects Google Calendar, dates from `setTaskDate` can sync like dates that you set in Taskade.

---

### Add or rename a custom field

**`POST /setField`** adds a custom field to a project, or renames one.

* Without `fieldId`, it adds a `string`, `number`, `datetime` or `select` field as a column in every view.
* With `fieldId`, it renames that field. It can also add options to a Select field.

`setField` refuses a name that another field of the project has. It also refuses a type change. It never deletes a field.

| Key | Required | Value |
| --- | --- | --- |
| `projectId` | Yes | The project that gets the field, or that holds the field to rename |
| `name` | Yes | The field name, from 1 to 200 characters, on one line. No other field of the project can have it |
| `fieldId` | No | Leave it out to add a field. Send a field ID from `listFields` to rename that field |
| `type` | To add a field | `string`, `number`, `datetime` or `select`. A rename cannot change it |
| `numberFormat` | No | For a new number field: `decimal` (the default), `currency` or `percent` |
| `currency` | No | For `numberFormat: "currency"`: an ISO 4217 code such as `USD` |
| `options` | No | Up to 100 option titles, each from 1 to 200 characters. On a new Select field, these are its options. On a rename, Taskade adds them after the options that the field has. The server makes the option IDs |

```bash
curl -s -X POST https://www.taskade.com/api/v2/setField \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "'"$PROJECT_ID"'",
    "name": "Value",
    "type": "number",
    "numberFormat": "currency",
    "currency": "USD"
  }'
```

**Response:**

```json
{ "ok": true, "item": { "id": "your_value_field_id", "name": "Value", "type": "number" } }
```

See [`setField`](https://www.taskade.com/docs/actions/set-field) in the Action API reference for the full schema.

---

### Prompt an agent

**`POST /promptAgent`** sends one prompt to a workspace agent. The endpoint returns a synchronous text response. Only **v2** has this operation.

Each call uses AI credits from the workspace, the same as an agent chat in the app. If the workspace has no AI credits left, the call fails before the agent runs.

{% tabs %}

{% tab title="cURL" %}

```bash
curl -s -X POST https://www.taskade.com/api/v2/promptAgent \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  --data @- <<EOF
{
  "spaceId": "$SPACE_ID",
  "agentId": "$AGENT_ID",
  "prompt": "Summarize yesterday's standup notes"
}
EOF
```

{% endtab %}

{% tab title="Python" %}

```python
import os
import requests

res = requests.post(
    "https://www.taskade.com/api/v2/promptAgent",
    headers={"Authorization": f"Bearer {os.environ['TASKADE_TOKEN']}"},
    json={
        "spaceId": os.environ["SPACE_ID"],
        "agentId": os.environ["AGENT_ID"],
        "prompt": "Summarize yesterday's standup notes",
    },
)
print(res.json()["summary"])
```

{% endtab %}

{% tab title="TypeScript" %}

```typescript
const res = await fetch("https://www.taskade.com/api/v2/promptAgent", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.TASKADE_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    spaceId: process.env.SPACE_ID,
    agentId: process.env.AGENT_ID,
    prompt: "Summarize standup notes",
  }),
});
const { summary } = await res.json();
```

{% endtab %}

{% endtabs %}

**Response:**

```json
{ "ok": true, "summary": "Here is a summary of the standup..." }
```

If the agent is not in that space, the call returns `404`:

```json
{ "ok": false, "message": "Agent not found", "code": "NOT_FOUND", "statusMessage": "Not Found" }
```

To list past conversations, use **`POST /listConversations`** with `{ agentId, limit?, page? }`.

To read one, use **`POST /getConversation`** with `{ agentId, convoId, includeTranscript? }`.

Pass `"includeTranscript": true` to add a Markdown `transcript` field to the response.

---

### Manage agents

| Operation | Body |
| --- | --- |
| `POST /listAgents` | `{ spaceId, filterBy? }` |
| `POST /getAgent` | `{ agentId }` |
| `POST /createAgent` | `{ folderId, name, data }` |
| `POST /updateAgent` | `{ agentId, name?, data? }` |
| `POST /deleteAgent` | `{ agentId }` |
| `POST /generateAgent` | `{ folderId, text }` - generate an agent from a description |
| `POST /enablePublicAgentAccess` | `{ agentId }` → `{ ok, publicUrl }` |

---

### Attach knowledge to an agent

**`POST /addKnowledgeProject`** adds a project to the knowledge of an agent. `removeKnowledgeProject`, `addKnowledgeMedia` and `removeKnowledgeMedia` work the same way.

```bash
curl -s -X POST https://www.taskade.com/api/v2/addKnowledgeProject \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"agentId\": \"$AGENT_ID\", \"projectId\": \"$PROJECT_ID\"}"
```

The response returns the updated agent as `{ ok, item: { id, name, space_id, data } }`.

---

### Export / import a bundle

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

**`POST /exportBundle`** returns a portable Taskade Genesis app bundle. **`POST /importBundle`** installs one. Export needs the Pro plan or higher.

See [Bundles & App Kits](bundles.md) for the full schema, the binary `.tsk` variants, and the plan errors.

```bash
curl -s -X POST https://www.taskade.com/api/v2/exportBundle \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"spaceId\": \"$SPACE_ID\"}"
```

The response is `{ "ok": true, "item": { "version": "1", "items": { ... } } }`.

---

### Upload media

**`POST /uploadMedia`** uploads one file to a space. A space can be a root workspace or an app. The call does not take a JSON body:

* Send the raw bytes of the file as the request body.
* Set `Content-Type` to the type of the file, for example `image/png` or `application/pdf`. For a file with no specific type, send `application/octet-stream`.
* Send `spaceId` and `filename` as query parameters.

The maximum file size is 25 MB. The spec gives no list of accepted file types.

```bash
curl -s -X POST "https://www.taskade.com/api/v2/uploadMedia?spaceId=$SPACE_ID&filename=report.pdf" \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/pdf" \
  --data-binary @report.pdf
```

The response is `{ ok, item: { mediaId, fileId, kind, downloadUrl } }`. `kind` is the media kind that Taskade detected, for example `image`, `video`, `audio` or `document`. See [`uploadMedia`](https://www.taskade.com/docs/actions/upload-media) in the Action API reference.

---

### Full operation list

* **Workspaces & structure:** `listSpaces`, `listFolders`, `listMyProjects`, `listTemplates`, `listMedia`.
* **Projects:** `listProjects`, `getProject`, `createProject`, `createProjectFromTemplate`, `copyProject`, `completeProject`, `restoreProject`, `archiveProject`, `renameProject`, `exportProject`, `listBlocks`, `listFields`, `setField`, `listProjectMembers`, `getShareLink`, `enableShareLink`.
* **Tasks, content:** `listTasks`, `createTask`, `updateTask`, `deleteTask`, `moveTask`, `completeTask`, `uncompleteTask`.
* **Tasks, metadata:** `assignTask`, `unassignTask`, `setTaskDate`, `deleteTaskDate`, `setTaskNote`, `deleteTaskNote`, `setTaskFieldValue`, `deleteTaskFieldValue`.
* **Agents, lifecycle:** `listAgents`, `getAgent`, `createAgent`, `updateAgent`, `deleteAgent`, `promptAgent`, `generateAgent`.
* **Agents, conversations:** `listConversations`, `getConversation`.
* **Agents, knowledge:** `addKnowledgeProject`, `removeKnowledgeProject`, `addKnowledgeMedia`, `removeKnowledgeMedia`.
* **Agents, public access:** `enablePublicAgentAccess`, `getPublicAgent`, `updatePublicAgent`.
* **Media:** `uploadMedia`, `getMedia`, `deleteMedia`, plus `GET /media/{mediaId}/content` and `GET /media/spaces/{spaceId}/content` for downloads.
* **Bundles:** `exportBundle`, `importBundle`, `importBundleZip`, plus `GET /bundles/{spaceId}/export/zip`.
* **Webhooks:** `POST /webhooks`, `GET /webhooks`, `GET /webhooks/{id}`, `DELETE /webhooks/{id}`. See [Webhooks](webhooks.md#webhook-registration-api). `subscribeWebhook` and `unsubscribeWebhook` are deprecated.

The [live v2 spec](https://www.taskade.com/api/documentation/v2) always has the complete, current list.

---

## Pagination

`listTasks` and `listBlocks` use **cursor pagination** with `after` and `before`. `listProjectMembers`, `listConversations`, `listMyProjects`, `listMedia`, and `listTemplates` use **page pagination** with `page` and `limit`.

When a `listTasks` call sets `fields`, `filter` or `taskIds`, the response has `hasNextPage` and `nextCursor`. Send `nextCursor` as `after` to get the next page. Without those keys, send the ID of the last task that you received:

```bash
# Next page of tasks: pass the id of the last task that you received
export LAST_TASK_ID="Tk5yH1cR7mD3aF9u"

curl -s -X POST https://www.taskade.com/api/v2/listTasks \
  -H "Authorization: Bearer $TASKADE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"projectId\": \"$PROJECT_ID\", \"limit\": 100, \"after\": \"$LAST_TASK_ID\"}"
```

---

## Rate limits

Each response with a rate limit shows the current budget in two sets of headers. Header names are not case-sensitive:

| Header | Meaning |
| --- | --- |
| `RateLimit-Limit` and `X-Rate-Limit-Limit` | Your total budget for the current window |
| `RateLimit-Remaining` and `X-Rate-Limit-Remaining` | Requests left in the window (`0` when you are blocked) |
| `RateLimit-Reset` | Whole **seconds** until the window reopens |
| `X-Rate-Limit-Reset` | Seconds until the window reopens. This value can be fractional |
| `Retry-After` | Sent on a `429` response only. Whole seconds to wait before you retry |

The published budget is 40 requests per 60 seconds. REST API v1 also has a limit for each account. Read the `RateLimit-*` headers for the live values. The [live v2 spec](https://www.taskade.com/api/documentation/v2) also states the budget. Taskade can change it without a docs release.

A `429` response carries `Retry-After`, in whole seconds. Wait that number of seconds before you retry. The API also rejects a retry that comes earlier.

```typescript
async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      if (err.status === 429 && i < retries - 1) {
        const resetSec = Number(err.headers?.["retry-after"] ?? err.headers?.["x-rate-limit-reset"]);
        const waitMs = resetSec > 0 ? resetSec * 1000 : 2 ** i * 1000;
        await new Promise(r => setTimeout(r, waitMs));
        continue;
      }
      throw err;
    }
  }
  throw new Error("Retry exhausted");
}
```

To send many requests over a long time, do these steps:

- Send items in batches. For example, `/createTask` takes a `tasks` array.
- Poll less frequently.
- Start scheduled jobs at different times.

---

## Errors

Every error response has `ok: false`, `message`, `code`, and `statusMessage`. A missing or wrong token returns `401`:

```json
{
  "ok": false,
  "message": "Unauthorized",
  "code": "UNAUTHORIZED",
  "statusMessage": "Unauthorized"
}
```

A schema validation failure returns `400` with `code: "FST_ERR_VALIDATION"` and the same four fields. Its `message` names each field that failed, then the reason.

Branch on `ok` and `code`. Do not parse the human-readable `message`.

### Fix common errors

| What you see | Status | Retry? | Fix |
| --- | --- | --- | --- |
| `"code": "FST_ERR_VALIDATION"` | 400 | No | Read `message`, fix each field that it names, then send the request again |
| `"code": "BAD_REQUEST"` | 400 | No | Read `message` and correct the request body |
| `"code": "UNAUTHORIZED"` | 401 | No | Send `Authorization: Bearer $TASKADE_TOKEN`, or refresh the OAuth access token |
| `"code": "PAYMENT_REQUIRED"` | 402 | No | Upgrade the plan. If the body has `featureId`, it names the missing entitlement |
| `"code": "FORBIDDEN"` | 403 | No | Use an account with the correct role in that workspace |
| `"message": "Agent not found"` with `"code": "NOT_FOUND"` | 404 | No | Make sure that the ID and the `spaceId` are correct |
| `"code": "TOO_MANY_REQUESTS"` | 429 | Yes | Wait for the number of seconds in the `Retry-After` header, then retry |
| `5xx` status | 5xx | Yes | Retry up to 3 times with backoff |

{% hint style="warning" %}
Never retry on `400`, `401`, `403`, or `404`. Fix the request first.
{% endhint %}

---

## Security best practices

- **Never commit tokens.** Use environment variables or a secret manager.
- **Use OAuth, not personal tokens**, for multi-user applications.
- **Replace personal tokens** at regular intervals. You can have up to 5 at a time.
- **Encrypt stored refresh tokens.** They stay valid for a long time.

## Frequently asked questions

### Does Taskade have an API?

Yes. Taskade has two public HTTP APIs: [REST API v1](comprehensive-api-guide/README.md) at `https://www.taskade.com/api/v1` and the Action API v2 at `https://www.taskade.com/api/v2`. Both APIs use the same authentication.

### Is the Taskade Action API v2 a REST API?

No. Each Action API v2 operation is a `POST` with a JSON body to a named endpoint, for example `/listSpaces`. Only media downloads, bundle downloads and webhook registration use REST-style paths.

### Can the Taskade API create and complete action items?

Yes. The Action API v2 adds tasks with `createTask` and completes a task with `completeTask`. `assignTask` and `setTaskDate` set the assignee and the date of a task.

### Where do I create a Taskade API token?

Create a [personal access token](developers/personal-tokens.md) at [taskade.com/settings/api](https://www.taskade.com/settings/api). You can have up to 5 personal tokens at a time. For an app that acts for other users, use an OAuth 2.0 access token, as [Authentication](developers/authentication.md) explains.

## Next steps

- [Action API reference](https://www.taskade.com/docs/actions): every v2 operation, with its body and response.
- [REST API guide](comprehensive-api-guide/README.md): the v1 API, which reads a single task.
- [Authentication](developers/authentication.md): OAuth 2.0 for apps that act for other users.
- [Webhooks](webhooks.md): register a signed webhook with `POST /api/v2/webhooks`.
- [Bundles and App Kits](bundles.md): export and import a Taskade Genesis app.
- [Taskade Developer API](https://help.taskade.com/en/articles/8958531-taskade-developer-api): the help center article on the Taskade API.

---

_This page is also published at [taskade.com/docs/getting-started/action-api-guide](https://www.taskade.com/docs/getting-started/action-api-guide)._
