---
description: >-
  Agents — Taskade REST API v1 reference: get, update, and delete AI agents, manage public access and knowledge, and read agent conversations.
---

# Agents

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

The **Intelligence Layer** is the brain of your application. It's where reasoning, logic, and autonomous action take place. This layer is powered by **Taskade's AI Agents**.

An Agent is more than just a chatbot. It is an autonomous worker that can be configured with a specific personality, skillset, and access to knowledge. You can use Agents to:

* **Power a Chatbot:** Provide intelligent, context-aware answers to user queries based on the app's Knowledge Layer.
* **Execute Complex Tasks:** Trigger agents via automations to perform multi-step operations like analyzing data, qualifying leads, or summarizing documents.
* **Collaborate with Humans:** Assign tasks to agents and have them work alongside your team members within a project.

These endpoints get, update, and delete the AI Agents that bring your applications to life. They also manage the public access and the knowledge of an agent, and read its conversations. To create an agent, use the [Folders](../folders/README.md) endpoints. To prompt an agent, use `promptAgent` in the [Action API v2](../../api-v2-reference.md).

### Learn More

* [**Custom AI Agents ›**](https://www.taskade.com/learn/agents/custom-agents)
* [**Tools for AI Agents ›**](https://www.taskade.com/learn/agents/agent-tools)

## Summary of Endpoints

<!-- endpoint-index:start -->

Every path starts with `https://www.taskade.com/api/v1`. The page of each operation has a plain-text request and response section below its interactive block.

| Operation | Method | Path | Page |
| --- | --- | --- | --- |
| Look Up Public Agent by Public Agent ID | `GET` | `/public-agents/{publicAgentId}` | [lookup-public-agent.md](lookup-public-agent.md) |
| Update Agent Public Access | `PUT` | `/agents/{agentId}/publicAccess` | [update-agent-public-access.md](update-agent-public-access.md) |
| Get Agent | `GET` | `/agents/{agentId}` | [get-agent.md](get-agent.md) |
| Delete Agent | `DELETE` | `/agents/{agentId}` | [delete-agent.md](delete-agent.md) |
| Update Agent | `PATCH` | `/agents/{agentId}` | [update-agent.md](update-agent.md) |
| Get Public Agent | `GET` | `/agents/{agentId}/public-agent` | [get-public-agent.md](get-public-agent.md) |
| Update Public Agent | `PATCH` | `/agents/{agentId}/public-agent` | [update-public-agent.md](update-public-agent.md) |
| Add Project to Agent Knowledge | `POST` | `/agents/{agentId}/knowledge/project` | [add-project-to-agent-knowledge.md](add-project-to-agent-knowledge.md) |
| Add Media to Agent Knowledge | `POST` | `/agents/{agentId}/knowledge/media` | [add-media-to-agent-knowledge.md](add-media-to-agent-knowledge.md) |
| Remove Project from Agent Knowledge | `DELETE` | `/agents/{agentId}/knowledge/project/{projectId}` | [remove-project-from-agent-knowledge.md](remove-project-from-agent-knowledge.md) |
| Remove Media from Agent Knowledge | `DELETE` | `/agents/{agentId}/knowledge/media/{mediaId}` | [remove-media-from-agent-knowledge.md](remove-media-from-agent-knowledge.md) |
| Get Agent Conversations | `GET` | `/agents/{agentId}/convos/` | [get-agent-convos.md](get-agent-convos.md) |
| Get Specific Agent Conversation | `GET` | `/agents/{agentId}/convos/{convoId}` | [get-agent-convo.md](get-agent-convo.md) |

<!-- endpoint-index:end -->

### Look Up Public Agent by Public Agent ID

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/public-agents/{publicAgentId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Agent Public Access

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/publicAccess" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Agent

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Delete Agent

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Agent

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}" method="patch" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Public Agent

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/public-agent" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Public Agent

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/public-agent" method="patch" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Add Project to Agent Knowledge

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/project" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Add Media to Agent Knowledge

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/media" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Remove Project from Agent Knowledge

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/project/{projectId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Remove Media from Agent Knowledge

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/knowledge/media/{mediaId}" method="delete" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Agent Conversations

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/convos/" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Specific Agent Conversation

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/agents/{agentId}/convos/{convoId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}
