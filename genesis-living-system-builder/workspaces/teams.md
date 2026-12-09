---
description: >-
  Taskade for teams puts people and work in workspaces, apps and projects, with role-based access from Owner to Viewer and AI agents for each department.
---

# Taskade for Teams

Taskade for teams organizes people and work in workspaces, apps and projects, with role-based access from Owner to Viewer and shared AI agents.

---

## Overview

Taskade works for teams of all sizes. This guide shows ways to organize your workspace, from small teams to large companies. It also shows the AI features that help teams.

> **Taskade Genesis hint:** Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Teams that use Genesis apps can give every department custom internal tools, dashboards, and client portals — all connected to the same Workspace DNA.

---

## Key Terminology

| Term | Definition | Analogy |
|---|---|---|
| **Workspace** | Top-level container for apps, projects, and templates | Like a company or organization |
| **App** (formerly Folder) | Container for projects nested within a workspace | Like a department or team |
| **Project** | Digital canvas for tasks, notes, and collaboration | Like a document or whiteboard |
| **Space** | Collaborative workspace with sub-spaces (max 2 levels: Root → Sub-space) | Like a team room |

---

## Workspace Organization Methods

### Method 1: Workspace per Department

Create a separate workspace for each department with function-specific apps.

| Setup | Detail |
|---|---|
| **Structure** | One workspace per department |
| **Apps** | Function-specific apps within each workspace |
| **Invitations** | Team members in their respective workspaces |
| **Cross-department** | Invite members from other departments to specific projects |

**Example:**

| Marketing Workspace | HR Workspace | Accounting Workspace | Engineering Workspace |
|---|---|---|---|
| Home (Default) | Home (Default) | Home (Default) | Home (Default) |
| Meetings | Performance Reviews | Accounts Payable | Sprint Planning |
| Campaigns | Hiring Pipeline | Budget Tracking | Code Reviews |
| Social Media | Training | Invoicing | QA & Testing |
| Analytics | Policies | Reporting | Infrastructure |

**Ideal for:**
- Medium to large organizations
- Specialized, independent teams
- Functional/divisional structures
- Teams with minimal cross-department overlap

### Method 2: One Workspace, Apps per Department

A single workspace with department-level apps.

| Setup | Detail |
|---|---|
| **Structure** | One workspace for entire team |
| **Apps** | One app per department |
| **Invitations** | Each member added to their department app |
| **Cross-department** | Easy collaboration — everyone is in the same workspace |

**Ideal for:**
- Small to medium teams (under 50 people)
- Teams with frequent cross-department collaboration
- Startups and growing companies

### Method 3: One Workspace, Apps per Function

A single workspace with function-specific apps (not department-based).

| Setup | Detail |
|---|---|
| **Structure** | One workspace for entire team |
| **Apps** | One app per function (Meetings, Operations, Planning, etc.) |
| **Permissions** | Function-level access control |
| **Cross-functional** | All departments contribute to shared function apps |

**Ideal for:**
- Cross-functional teams
- Matrix organizations
- Project-based structures

---

## Permission System

Taskade uses **role-based access from Owner to Viewer**:

| Role | Capabilities |
|---|---|
| **Owner** | Full control — manage workspace, billing, members, all content |
| **Admin** | Invite or remove members, change roles, manage billing, full editing access |
| **Editor** | Create and edit projects, run agents and automations, invite members |
| **Checker** | Complete assigned tasks, tick checklists, comment |
| **Viewer** | Read projects and leave comments |

> Permission inheritance flows: Workspace → App → Project. Members inherit permissions from higher levels unless overridden.

---

## Step-by-Step Setup

### Create a Workspace

1. In your dashboard, click the **+** icon on the left sidebar
2. Enter the workspace name
3. _(Optional)_ Choose a workspace logo
4. _(Optional)_ Invite team members

### Create Apps

1. Open your workspace
2. Click **New app** under Home
3. Enter the app name
4. _(Optional)_ Choose an app logo
5. _(Optional)_ Share the app with specific team members

### Create Projects

1. Open an app
2. Click **+** next to **Projects** in the sidebar and choose **Start Blank**
3. Type the project title
4. _(Optional)_ Share the project to collaborate

---

## AI-Powered Team Features

| Feature | How It Helps Teams | Learn More |
|---|---|---|
| **Taskade Autopilot** | Generate entire team workspaces from a single prompt | [Taskade Autopilot](../ai-features/autopilot.md) |
| **AI Agents** | Create specialist agents for each department | [Custom AI Agents](https://www.taskade.com/learn/agents/custom-agents) |
| **Multi-Agent Teams** | Teams of agents that collaborate (Pro+) | [Multi-Agents](https://www.taskade.com/learn/agents/multi-agents) |
| **Automation Workflows** | Automate cross-department processes | [Automation Triggers](../automation/README.md) |
| **Genesis Apps** | Build internal tools and dashboards for teams | [Taskade Genesis](https://www.taskade.com/learn/genesis) |
| **Shared Agent Chats** | AI + human conversations together | [AI Agent Chat for Teams](https://www.taskade.com/learn/agents/team-chat) |
| **Version History** | Restore an earlier version of a Taskade Genesis app | [Version History](../genesis/version-history.md) |
| **Real-time Collaboration** | Many users edit at the same time | Built-in |

---

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM with an AI agent:** [Build a CRM for my business that tracks every lead and deal, add an AI agent that tells me which deals need a follow-up, and email me that list every Monday morning.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+that+tracks+every+lead+and+deal%2C+add+an+AI+agent+that+tells+me+which+deals+need+a+follow-up%2C+and+email+me+that+list+every+Monday+morning.)
* **KPI dashboard with an AI agent:** [Build a KPI dashboard for my business with sales, costs, and active customers, add an AI agent that explains what changed this week, and email me a summary every Monday.](https://www.taskade.com/create?prompt=Build+a+KPI+dashboard+for+my+business+with+sales%2C+costs%2C+and+active+customers%2C+add+an+AI+agent+that+explains+what+changed+this+week%2C+and+email+me+a+summary+every+Monday.)
* **Overdue invoice automation:** [Build an automation that runs every morning at 8am. For each invoice more than 7 days past due, draft a reminder, a firmer one if it is over 30 days late, and ask me to approve it before it goes out.](https://www.taskade.com/create?prompt=Build+an+automation+that+runs+every+morning+at+8am.+For+each+invoice+more+than+7+days+past+due%2C+draft+a+reminder%2C+a+firmer+one+if+it+is+over+30+days+late%2C+and+ask+me+to+approve+it+before+it+goes+out.)

## Clone a ready app

Clone an App Kit into your workspace, then change it to fit your team.

* [Team Capacity Planner](https://www.taskade.com/apps/all/team-capacity-planner-qttq6maivthotsm4): the planned hours of each team member
* [Founder Follow-up CRM](https://www.taskade.com/apps/all/founder-follow-up-crm-l9iaj8eaeombmpfq): leads and follow-ups for a sales team
* [Overdue Invoice Chaser](https://www.taskade.com/apps/all/overdue-invoice-chaser-x5fx6vls0v5484g7): payment reminders for a finance team

Find more apps in the [Taskade App Factory](https://www.taskade.com/apps).

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/team-capacity-dashboard.jpg" alt="A team capacity planner app built with Taskade Genesis, with capacity totals and a chart of hours for each member"><figcaption><p>A capacity planner app built with Taskade Genesis shows the planned hours of each team member (sample data).</p></figcaption></figure>

---

## What's Next

| Guide | What You'll Learn |
|---|---|
| [Taskade Autopilot](../ai-features/autopilot.md) | Auto-generate team workspaces |
| [Editing & Formatting](./editing-formatting.md) | Format and style team projects |
| [Embed Taskade](./embed.md) | Share projects on your website |
| [Version History](../genesis/version-history.md) | Restore an earlier version of an app |
| [Collaboration](./collaboration.md) | Chat, comment, and edit with your team |
| [Projects & Databases](./projects-databases.md) | Store the data of a team app in projects |
| [AI Agent Teams](../ai-features/agent-teams.md) | Put several AI agents in one chat |

Help center: [Taskade for Teams](https://help.taskade.com/en/articles/8958682-taskade-for-teams), [User Roles & Permissions](https://help.taskade.com/en/articles/8958434-user-roles-permissions).

## Frequently asked questions

### How many members can join a Taskade workspace?

The Free plan includes 2 workspace members, Starter includes 3, and Pro includes 10. Business, Max, and Enterprise have no member limit. Compare the plans on [taskade.com/pricing](https://www.taskade.com/pricing).

### Who can change a member's role or remove a member?

Only the Owner and Admins can change roles, remove members, and manage billing. Editors can invite members, create projects, and run agents and automations.

### What is the difference between a workspace and an app?

A workspace holds the members, the billing, and the apps of a team. An app (formerly a folder) holds projects, AI agents, and automations, with its own members and permissions. Read [What is the difference between a Workspace and an App (Folder)?](https://help.taskade.com/en/articles/8958655-what-is-the-difference-between-a-workspace-and-an-app-folder)

### How many apps can a team create?

On the Free plan, a workspace holds up to 3 apps. On every paid plan, a workspace holds an unlimited number of apps. To build one from a prompt, open [Taskade Genesis](https://www.taskade.com/create).

---

_Step-by-step guides on taskade.com/learn: [Roles and Permissions in Taskade](https://www.taskade.com/learn/account/roles-permissions), [Hierarchy Structure](https://www.taskade.com/learn/projects/hierarchy-structure)._
