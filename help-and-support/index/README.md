---
description: >-
  Beginner tutorial to Taskade: workspaces, projects, AI agents, automation, Taskade Genesis app building, integrations, the API, and cross-platform apps.
---

# Tutorial: Taskade - The Living DNA Productivity Platform

This Taskade tutorial teaches the basics in eight chapters: workspaces, projects, AI agents, automations, Taskade Genesis, integrations, the API, and mobile and desktop apps.

Taskade is an AI-native workspace. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

**Taskade** is an AI workspace. Your projects, AI agents, and automations work together in one place. Taskade Genesis builds a live app from one plain-English prompt.

**Start here:**

* **New to Taskade?** Read [Chapter 1: Workspaces](01_workspaces.md), then follow the chapters in order.
* **Do you want to build an app now?** Go to [Chapter 5: Genesis](05_genesis.md).
* **Do you want the short version?** Read the [Quick Start Guide](../../getting-started/README.md).

## What You Can Do With Taskade

* **🏠 Keep your work in one workspace**: notes, tasks, databases, AI chat, automations, and apps use the same data.
* **🧬 Build apps with Taskade Genesis**: describe an app in plain English and get a working app with a link.
* **🤖 Use AI agents**: an agent reads your projects and answers from them.
* **⚡ Automate repeat work**: connect 100+ integrations, and let automations create tasks and send messages for you.
* **📱 Work on every device**: use Taskade on the web, on the desktop, and on mobile.

## How the Parts Fit Together

Your workspace holds three parts. Projects are the memory. AI agents are the intelligence. Automations are the execution. Taskade calls these three parts Workspace DNA.

```mermaid
flowchart TD
    WS[Workspaces<br/>Foundation] --> P[Projects<br/>Memory]
    WS --> AA[AI Agents<br/>Intelligence]
    WS --> AU[Automations<br/>Execution]

    P --> GE[Taskade Genesis<br/>App Builder]
    AA --> GE
    AU --> GE

    GE --> AP[Apps]
    AP --> INT[Integrations]
    INT --> AU
```

Taskade Genesis uses all three parts to build an app. The API gives developers access to workspaces, projects, AI agents, and automations. The mobile and desktop apps show your workspaces, projects, and apps on every device.

<figure><img src="https://www.taskade.com/newsletters/uploads/1/nl-1202-loop-film-v4.gif" alt="Workspace DNA as a loop: memory feeds AI agents, agents start automations, and each run adds new memory."><figcaption><p>Projects feed your AI agents, agents start automations, and each automation run adds new data to your projects.</p></figcaption></figure>

## How This Tutorial Works

This tutorial is for beginners. Each chapter uses what you learned in the chapter before it:

- **Chapter 1: Workspaces**: the home for all your work
- **Chapter 2: Projects**: the place where you keep tasks, notes, and data
- **Chapter 3: AI Agents**: assistants that learn from your work
- **Chapter 4: Automation**: workflows that do repeat tasks for you
- **Chapter 5: Genesis**: complete apps from a plain-English description
- **Chapter 6: Integrations**: connections to the tools that you use
- **Chapter 7: API**: access to Taskade from your own code
- **Chapter 8: Mobile & Desktop**: Taskade on every device

## Chapter Overview

### Chapter 1: [Workspaces - The Living Foundation](01_workspaces.md)
*Learn how your workspace holds everything that you build*

### Chapter 2: [Projects - Your Data Containers](02_projects.md)
*Keep tasks, notes, and data in a structure that fits your work*

### Chapter 3: [AI Agents - Your Digital Team](03_ai_agents.md)
*Make assistants that learn from your work and help your team*

### Chapter 4: [Automation - Workflows on Autopilot](04_automation.md)
*Connect your tools and let automations do repeat tasks*

### Chapter 5: [Genesis - Building Apps with AI](05_genesis.md)
*Turn a plain-English description into a working app*

### Chapter 6: [Integrations - Connecting Your Tools](06_integrations.md)
*Connect Taskade to 100+ services*

### Chapter 7: [API - Developer Interfaces](07_api.md)
*Use the API to build your own solutions and integrations*

### Chapter 8: [Mobile & Desktop - Cross-Platform Productivity](08_mobile_desktop.md)
*Use Taskade with the native apps and the web app*

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Business app:** [Build an app for my business. Ask me what I need, then add the projects, AI agents and automations.](https://www.taskade.com/create?prompt=Build+an+app+for+my+business.+Ask+me+what+I+need%2C+then+add+the+projects%2C+AI+agents+and+automations.)
* **KPI dashboard with an AI agent:** [Build a KPI dashboard for my business with sales, costs, and active customers, add an AI agent that explains what changed this week, and email me a summary every Monday.](https://www.taskade.com/create?prompt=Build+a+KPI+dashboard+for+my+business+with+sales%2C+costs%2C+and+active+customers%2C+add+an+AI+agent+that+explains+what+changed+this+week%2C+and+email+me+a+summary+every+Monday.)
* **Team wiki:** [Build a smart wiki for my team with search, versioning, and an AI answer agent](https://www.taskade.com/create?prompt=Build+a+smart+wiki+for+my+team+with+search%2C+versioning%2C+and+an+AI+answer+agent)

## Clone a ready app

Clone a ready App Kit from the [Taskade App Factory](https://www.taskade.com/apps), then make it yours:

* [Project Portal](https://www.taskade.com/apps/all/project-portal-jxoj7dbpp8d2rqdo): a client portal where an agency shares project status, files and messages
* [Finance Tracker Dashboard](https://www.taskade.com/apps/all/finance-tracker-dashboard-tmnju1vsp3ggajo7): business income, expenses and monthly budgets by category

## Frequently asked questions

### What is the difference between this tutorial and the Quick Start Guide?

The [Quick Start Guide](../../getting-started/README.md) takes you to a first app in about 5 minutes. This tutorial explains each part of Taskade in eight chapters, from workspaces to mobile and desktop apps.

### Can I follow this tutorial on the Free plan?

Yes, with the limits of the Free plan: 3 Taskade Genesis apps, 1 AI agent and 10 automation runs per billing period. Premium integrations, such as Slack, need a paid plan. Compare the plans on [taskade.com/pricing](https://www.taskade.com/pricing).

### Does Taskade have an API?

Yes. The Taskade REST API v1 works on every plan, and you call it with a personal access token. Read [Chapter 7: API](07_api.md) or the [Developer Platform](../../apis-living-system-development/developer-home.md).

## Related guides

* [Workspace DNA](../../genesis-living-system-builder/genesis/workspace-dna.md): how projects, AI agents and automations work as one loop
* [Taskade Genesis Overview](../../genesis-living-system-builder/genesis/README.md): what you can build from one prompt
* [Help Center](../../help-center/README.md): find a guide by topic
* Help center articles: [Start Here](https://help.taskade.com/en/articles/8958369-start-here) and [What is Taskade?](https://help.taskade.com/en/articles/8958642-what-is-taskade)
* Build your first app now: [taskade.com/create](https://www.taskade.com/create)

---

*Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)*

---

_Step-by-step guides on taskade.com/learn: [Start Here: How to Use Taskade](https://www.taskade.com/learn/projects/start-here), [What Is Taskade? The AI Workspace Explained](https://www.taskade.com/learn/account/what-is-taskade), [Getting Started with Taskade](https://www.taskade.com/learn/genesis/quickstart)._
