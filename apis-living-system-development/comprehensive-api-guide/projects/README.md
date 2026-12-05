---
description: >-
  Projects — Taskade REST API v1 reference: get, create, copy, complete, and restore projects, with share links.
---

# Projects

{% hint style="info" %}
**Generated reference:** This reference is also at [taskade.com/docs/rest](https://www.taskade.com/docs/rest), generated from the live OpenAPI spec. AI agents can do most of this work through the [hosted Taskade MCP server](../../genesis-app-mcp.md).
{% endhint %}

The **Knowledge Layer** is the foundation of every intelligent app you build in Taskade. This is the structured memory that your AI Agents use to understand context, make decisions, and provide insightful responses. This layer is powered by **Taskade Projects**.

A Project is a flexible, powerful resource that can be used as:

* A structured database for a CRM or a directory.
* A content repository for a knowledge base or documentation site.
* A task list for a project management system.
* A queue for processing data in an automation workflow.

**Task data**: The [Tasks API](../tasks/README.md) reads and writes the assignees, the date, the note, and the custom field values of each task.

These endpoints create, read, copy, complete, and restore the Projects that form the Knowledge Layer of your applications, and manage their share links. REST API v1 does not rename or delete a project.

### Learn More

* [**Agent Knowledge & Memory**](https://www.taskade.com/learn/agents/knowledge)

## Summary of Endpoints

### Get Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Complete Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/complete" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Restore Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/restore" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Copy Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/copy" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Create Project

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Create From Template

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/from-template" method="post" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Members

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/members" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Fields

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/fields" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Share Link

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/shareLink" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Update Share Link

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/shareLink" method="put" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Blocks

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/blocks" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}

### Get Project Tasks

{% openapi src="../../../.gitbook/assets/api-0.1.0.json" path="/projects/{projectId}/tasks" method="get" expanded="true" %}
[api-0.1.0.json](../../../.gitbook/assets/api-0.1.0.json)
{% endopenapi %}
