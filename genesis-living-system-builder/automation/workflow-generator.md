---
description: >-
  Build Taskade automations from plain English. The Workflow Generator creates triggers, branches, loops, and steps for 100+ integrations.
---

# Workflow Generator

The Taskade Workflow Generator builds a full automation, with triggers, branches, loops and integration steps, from one plain-English description.

---

## Overview

With the Workflow Generator, you describe an automation in plain English. The AI then builds the full flow for you. The flow can have triggers, conditions, branches, loops, and steps for 100+ integrations. You do not drag steps or configure each step by hand.

> **Taskade Genesis connection:** A Taskade Genesis app can include automations as part of its Execution pillar. Use the Workflow Generator to add automations or to change the automations that you have. Each automation adds to your [Intelligence Score](https://www.taskade.com/learn/genesis).

---

## What You Can Build

| Category | Example Prompt | What the Generator Makes |
|---|---|---|
| **Multi-step workflows** | "When a form is submitted, create a task, notify the team, and send follow-up emails" | Form trigger → Add task → Slack message → Gmail follow-up |
| **Content pipelines** | "Monitor X for new content, summarize it, and create a new project for each item" | RSS trigger → AI summary → Loop that creates one project for each item |
| **Scheduled reports** | "Every Monday, generate a progress report and share with stakeholders" | Weekly schedule → AI report → Email to each stakeholder |
| **Agent-powered flows** | "Create an AI Agent that processes customer feedback and assigns follow-up" | Agent trigger → Sentiment analysis → Task assignment |
| **Social distribution** | "Build an automation that posts our blog content to social media" | RSS or webhook trigger → AI rewrite → Posts on more than one platform |

---

## How to Get Started

### Step-by-Step Tutorial

1. Open the **Automations** tab. Click **Generate**. On a narrow window, click **New** → **Generate with AI**. You can also go to `taskade.com/create/flow`.
2. Describe the workflow that you want.
3. Select a mode: Auto, Agent Tool, Workflow, or Form. Then press **Enter**.
4. Wait until the Workflow Generator finishes the flow.
5. Examine the flow that it made.
6. Click **Create Automation** to save the flow.
7. Change the triggers, actions, and conditions if necessary.
8. Set the automation to **On**.

---

## Generator Modes

| Mode | What It Does | Use It For |
|---|---|---|
| **Auto** (default) | Selects the best mode for your prompt | Most tasks, when you are not sure which mode to use |
| **Agent Tool Mode** | Makes an automation that an AI agent can use as a tool | Decisions that an agent makes |
| **Workflow Mode** | Makes a standard automation | Task management and notifications |
| **Form Mode** | Makes a form. A form submission starts the automation | Lead capture, surveys, and intake |

---

## Smart Edits & Chat Commands

After the generator makes a workflow, you can change it with plain-English requests:

| Edit Type | Example Prompt | Result |
|---|---|---|
| **Add step** | "Add a Slack notification to this workflow" | The generator adds a Slack step |
| **Add logic** | "Add branching logic based on the form response" | The generator adds a branch |
| **Change trigger** | "Change the trigger to run daily instead of weekly" | The schedule trigger changes |
| **Add loop** | "Loop through all tasks and send a reminder for each" | The generator adds a Loop step |
| **Modify action** | "Change the email to send to managers instead" | The email goes to the new recipients |
| **Add integration** | "Also post a summary to our Slack channel" | The generator adds a new integration step |
| **Optimize** | "Make this workflow more efficient" | The AI gives suggestions to improve the flow |

---

## Key Features

| Feature | What It Means |
|---|---|
| **Fast creation** | You get a complex flow in minutes |
| **Natural Language** | You describe the flow in your words. The AI builds the steps |
| **Plain-English edits** | You change a flow with a short request |
| **Suggestions** | The AI suggests how to improve a flow |
| **Built-in Integrations** | You can connect 100+ apps. Connect each account one time with **Connect**. Premium integrations need a paid plan |
| **Branching** | A flow can follow different paths, based on the values in the data |
| **Looping** | A Loop step runs its steps one time for each item in a list |
| **Variables** | Steps send data to later steps with Liquid expressions |
| **AI Steps** | An agent can make decisions inside the flow |

---

## Workflow Building Blocks

| Block | What It Does | Example |
|---|---|---|
| **Trigger** | Starts the flow | A form submission, a schedule, a webhook, or a new email |
| **Action** | Does the work | Send an email, create a task, or post to Slack |
| **Branch** | Selects a path (if/else) | If the rating is less than 3, alert a manager. If not, log the result |
| **Loop** | Runs its steps one time for each item | For each attachment, save the file to Media |
| **Delay** | Stops the flow for a time | Wait 24 hours, then send a follow-up |
| **AI Step** | Lets an agent do the work | An agent sorts a ticket and writes a reply |
| **Variable** | Carries data between steps | `{{trigger.email}}`, `{{step1.output}}` |

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-05-20-workflows-connected.gif" alt="The Taskade automation editor: pick a trigger, then route each new project down a different branch."><figcaption><p>The Route by Project Name step sends each new project from the Project Created trigger down one of three branches.</p></figcaption></figure>

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/delay-automation-action.gif" alt="Automation with a Delay step between two Gmail Send Email steps, and the Delay For setting with a unit list from seconds to months"><figcaption><p>Add a Delay step to make the automation wait for a set time before the next step runs. The screen can look different in the current app.</p></figcaption></figure>

---

## Example Prompts

| Prompt | Flow That the Generator Makes |
|---|---|
| "When a customer submits feedback with a rating below 3, alert the support manager on Slack and create a high-priority task" | Form Trigger → Branch (rating < 3) → Slack Message → Create Task (priority: high) |
| "Every day at 9 AM, summarize all overdue tasks and email them to team leads" | Daily Schedule → Find overdue tasks → AI summarize → Send Email |
| "When a new lead fills the contact form, add them to HubSpot, send a welcome email, and notify sales on Slack" | Form Trigger → Create HubSpot Contact → Send Gmail → Slack Message |
| "Monitor our blog RSS feed, summarize new posts with AI, and share on Twitter and LinkedIn" | RSS Trigger → AI Summary → Create Post (Twitter) → Create Update (LinkedIn) |
| "When a task is completed, update the Google Sheet tracker and notify the project channel" | Task Completed → Insert Row (Google Sheets) → Send Slack Message |

---

## Use an Agent in a Generated Flow

You can add a custom AI agent to a flow that the generator made:

* Use the **Agent Tool** trigger. Then an agent can start the automation during a chat.
* Add a **Run an agent command** step. Then the agent works at the exact step that you select.

---

## Start with one prompt

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Overdue invoice automation:** [Build an automation that runs every morning at 8am. For each invoice more than 7 days past due, draft a reminder, a firmer one if it is over 30 days late, and ask me to approve it before it goes out.](https://www.taskade.com/create?prompt=Build+an+automation+that+runs+every+morning+at+8am.+For+each+invoice+more+than+7+days+past+due%2C+draft+a+reminder%2C+a+firmer+one+if+it+is+over+30+days+late%2C+and+ask+me+to+approve+it+before+it+goes+out.)
* **CRM with daily follow-ups:** [Build a CRM with leads, deals, a Last contacted date and a sales pipeline. Every morning at 8am, list leads with no contact in 7 days and have an agent draft a follow-up for each one.](https://www.taskade.com/create?prompt=Build+a+CRM+with+leads%2C+deals%2C+a+Last+contacted+date+and+a+sales+pipeline.+Every+morning+at+8am%2C+list+leads+with+no+contact+in+7+days+and+have+an+agent+draft+a+follow-up+for+each+one.)
* **Agency client portal:** [Build a client portal for my agency with clients, invoices and project milestones. Every Friday at 4pm, draft a weekly status update for each active client and ask me to approve it.](https://www.taskade.com/create?prompt=Build+a+client+portal+for+my+agency+with+clients%2C+invoices+and+project+milestones.+Every+Friday+at+4pm%2C+draft+a+weekly+status+update+for+each+active+client+and+ask+me+to+approve+it.)

## Clone a ready app

Clone a full app with its agents and automations from the Taskade App Factory. Then change its automations to fit your work.

* [Overdue Invoice Chaser](https://www.taskade.com/apps/all/overdue-invoice-chaser-x5fx6vls0v5484g7)
* [Client Portal](https://www.taskade.com/apps/all/client-portal-hvtxle0ywh5dqtt2)
* [Taskade App Factory](https://www.taskade.com/apps): browse more App Kits.

## Frequently asked questions

### Can I edit a generated workflow by hand?

Yes. After you click **Create Automation**, change each trigger, action and condition in the automation editor. You can also ask for a change in plain English.

### When does a generated workflow start to run?

A generated workflow starts to run after you set the automation to **On**. Examine the flow before you turn it on.

### Do generated workflows run on the Free plan?

Yes. Automations run on every plan, and the Free plan includes 10 automation runs in each billing period. A step for a premium integration, such as Slack or Gmail, needs a paid plan.

---

## What's Next

| Guide | What You Learn |
|---|---|
| [Automation Triggers](./README.md) | The triggers that you can use in your workflows |
| [Taskade Autopilot](../ai-features/autopilot.md) | Generate a full workspace from a prompt |
| [Action & Trigger Reference](./actions.md) | Every trigger and action that a generated flow can use |
| [Advanced Automation Actions](./advanced-actions.md) | Loops, branches, error handling and agent steps |
| [AI Forms](./ai-forms.md) | Forms that start an automation, as in Form Mode |
| [Integration Overview](./comprehensive-integration-guide.md) | Connect the apps that your flows use |

In the help center, read [AI Workflow Generator](https://help.taskade.com/en/articles/9994539-ai-workflow-generator). To see what automations can do, visit [Taskade automations](https://www.taskade.com/automate).

---

_Step-by-step guide on taskade.com/learn: [AI Workflow Generator](https://www.taskade.com/learn/automation/workflow-generator)._
