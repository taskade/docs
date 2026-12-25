---
description: >-
  Insert, replace or add an AI Agent response in a Taskade project as tasks. Prompt an AI Team in a project, review its replies and save the result.
---

# Add AI Agent Responses to a Project

To put an AI Agent response in a project, run the agent on a task, then click **Insert** or **Replace**. You can also copy a chat reply and paste it into the project, or click **Add to project** below the reply of an AI Team.

| You want to | Do this | Result |
|---|---|---|
| Add a response below a task | Run an agent command on the task, then click **Insert** | The task stays, and the response becomes its subtasks |
| Replace a task with a response | Run an agent command on the task, then click **Replace** | The response takes the place of the task |
| Change many tasks at the same time | Select the tasks, then click **AI Agent** | One result, after the tasks or in their place |
| Keep a reply from a chat with one agent | Click **Copy**, then paste | New content where you paste |
| Keep a reply from an AI Team chat | Click **+**, then **Add to project** | New content in the project that you pick |
| Let the agent change the project | Turn on **Taskade Actions**, then ask in the project chat | The agent creates or changes the tasks |

## How do I insert, replace or add an AI Agent response in an existing project?

### Insert or replace a response on one task

1. Open the project, and click in the task.
2. Type `/` and the start of the name of an agent command.
3. Pick the command, and press **Enter**. The agent reads the task and writes a response.
4. Read the response. To change it, type a new instruction in the box below it.
5. Click **Insert** to add the response as subtasks, or **Replace** to put it in place of the task.

The name of the agent shows below the task. To open the chat of that task again, click the name.

{% hint style="info" %}
The `/` menu shows the commands that your agents have. To add one, open the agent, then **Actions**, then **Commands**. Read [AI Agents Getting Started](ai-agents-getting-started.md).
{% endhint %}

### Insert or replace a response for many tasks

1. Select the tasks. A toolbar opens.
2. Click **AI Agent**.
3. Pick a command of the agent.
4. Read the response.
5. Click **Insert** to add it after the last selected task, or **Replace** to remove the selected tasks and add it there.

### Add a response from a project chat

1. Open the project, and click the chat icon in the top bar.
2. Open the menu at the top of the chat, and pick an agent.
3. Type your prompt, and press **Enter**.
4. Click **Copy** below the reply.
5. Click in the project where you want the content, and paste it.

A paste converts Markdown into project content. To get tasks, ask the agent for a checklist:

```text
Read this project. List the 5 next steps for the launch as a Markdown checklist.
Write one task on each line, and start each task with a verb.
```

For a reply from an AI Team, you can use **Add to project** and not copy the text. Read [Insert or save the result](#insert-or-save-the-result).

### Let the agent write in the project

An agent can also create and change tasks itself, with no **Insert** step.

1. Open the agent, then **Actions**, then **Tools**. Make sure that **Taskade Actions** is on.
2. Open the project, and pick the agent in the project chat.
3. Tell the agent what to add and where, for example: `Add 3 tasks for the launch email to this project.`
4. Read the new tasks in the project.

[Tools for AI Agents](agent-tools.md) lists the actions.

### Limits of insert, replace and add

* **Access:** You need edit access to the project. A Checker or a Viewer cannot change its content.
* **Many tasks:** An agent command on a selection gives one result for all the tasks, not one result for each task.
* **Whole project:** **Replace** does nothing when you select the whole project. Use **Insert**, or select fewer tasks.
* **Long content:** If the selection is too long for the AI, Taskade shows an error. Select fewer tasks, and run the command again.
* **Screen:** The toolbar for many tasks needs a computer or a wide browser window. On a phone, use the `/` menu on one task.
* **Credits:** Each response uses AI credits.
* **Undo:** Press `Cmd + Z` (Mac) or `Ctrl + Z` (Windows) after **Insert** or **Replace**. You can also restore an earlier version from **Version History**. Your plan sets how far back it goes.

## How do I select or mention an AI Team, prompt it in a project and save the result?

An AI Team needs Pro or a higher plan. The project and the team must be in the same workspace. To make a team, read [AI Agent Teams](agent-teams.md).

### Select or mention a team or an agent

| Where | How to select it | Who replies |
|---|---|---|
| On a task | Type `/` and the start of the team name | The one agent of the team that fits the task best |
| In the project chat | Pick the team in the menu at the top of the chat | The agents that the mode picks |
| In Taskade EVE chat | Mention an agent by its name | Taskade EVE gives the work to that agent |

### Prompt a team in the project chat

1. Open the project, and click the chat icon in the top bar.
2. Open the menu at the top of the chat, and pick your team.
3. Pick a mode above the message box: **Auto**, **Everyone**, **Manual** or **Orchestrate**.
4. For **Manual**, pick the agents that must reply.
5. Type your prompt, and send it.

The team can read the open project, so you can ask about its tasks:

```text
Read this project. Find the 3 largest risks for the launch date.
For each risk, write one task that decreases it. Answer as a Markdown checklist.
```

[Execution Modes](agent-teams.md#execution-modes) tells you which mode fits your work.

### Run a team on one task

1. Click in the task.
2. Type `/` and the start of the team name.
3. Pick the team. Taskade picks the one best agent for the task, and that agent writes a response.
4. Read the response.
5. Click **Insert** to add it to the task, or **Replace** to put it in place of the task.

### Review the responses

* **Compare the replies.** In **Everyone** and **Manual** mode, the agents reply one after another. Each agent has its own reply.
* **Ask for a change.** Type a follow-up prompt in the same chat. Each agent sees the conversation.
* **Stop a run.** Click the stop button in the message box. No other agent replies after that.
* **Review together.** All members of the project can see the project chat.

### Insert or save the result

The buttons are below each reply in the team chat.

1. Click **+** below the reply that you want to keep.
2. Click **Add to project**.
3. Pick the workspace, the app or folder, and the project.
4. To set the place in the project, pick a **Block** and a **Location**.
5. Click **Add to project**.

| Button | What it saves |
|---|---|
| **Copy** | The reply, on your clipboard |
| **Add to project** | The reply, in an existing project |
| **Create project** | The reply, as a new project |
| **Add to agent knowledge** | The reply, as knowledge for the agent |

### Limits of AI Teams in a project

* **Plan:** AI Teams need Pro, Business, Max or Enterprise. Free and Starter workspaces can use single agents.
* **Workspace:** All agents of a team must be in the same workspace.
* **Task:** On a task, one agent of the team replies. To get a reply from more agents, use the project chat.
* **Credits:** Each agent that replies uses AI credits, so **Everyone** costs more than **Auto**.

## Next Steps

* [AI Agent Teams](agent-teams.md): create a team, set the roles and pick a mode.
* [AI Agents Getting Started](ai-agents-getting-started.md): create an agent and its commands.
* [Tools for AI Agents](agent-tools.md): let an agent change projects itself.
* [Multi-Agents](multi-agents.md): see how several agents work together.

---

_Step-by-step guides on taskade.com/learn: [AI Teams](https://www.taskade.com/learn/agents/ai-teams), [AI Agent Chat](https://www.taskade.com/learn/agents/agent-chat), [AI Commands List](https://www.taskade.com/learn/agents/bulk-commands)._
