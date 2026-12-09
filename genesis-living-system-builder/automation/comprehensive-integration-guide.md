---
description: >-
  Connect Taskade to Slack, Gmail, HubSpot, Google Sheets, and more with automations. Use HTTP requests, webhooks, or the API for other tools.
---

# Integration Overview

Taskade integrations connect your workspace to other apps, such as Slack, Gmail and Google Sheets, through the triggers and actions of automations.

**Connect Taskade to the tools that you use, and let your automations do the work between them.**

{% hint style="success" %}
**Integrations** connect your workspace to other apps. An event in one app can start an automation. The automation can then write the result to another app or to a project.
{% endhint %}

## Integrations in Taskade

Integrations connect Taskade to the tools that you use now. They run inside Automations. A **trigger** is the event that starts the automation. An **action** is the work that follows.

For the full model, start with [Workspace DNA](../../genesis-living-system-builder/genesis/workspace-dna.md).

### What you can do

* **Send and route work**: Send Slack or Microsoft Teams alerts, assign tasks, and escalate issues.
* **Sync data**: Send form submissions to a CRM, write rows to Google Sheets, and create tickets.
* **Save time**: Create tasks, summaries, follow-ups, and reports automatically.
* **Close the loop**: Start a workflow from an app event, and write the result back into a project.

### Typical workflows

* Lead capture → qualify → create CRM record → notify team
* Support email or webhook → categorize → create ticket → assign owner
* Schedule trigger → write report → send to stakeholders

### Quick start

1. Create an automation with a trigger and an action.
2. Add the step for the tool. Click **Connect** to link your account.
3. Test the automation with real data.

Start here:

* [Automation Getting Started](./)
* [Actions & Triggers](actions.md)
* [Integration Options](integrations.md)

## Popular Integrations

Most teams start with these tools:

* Communication: Slack, Microsoft Teams, email
* Productivity: Google Workspace, Microsoft Outlook, Microsoft To Do
* Data: Google Sheets, Airtable
* CRM: HubSpot, Salesforce
* Development: GitHub, Jira

Premium integrations (for example Slack, Gmail, Google Sheets, HubSpot, and Salesforce) need a paid plan. The Free plan runs the built-in steps and the standard connectors (HTTP Request, RSS, Pushover, and MCP Client).

For the full list and the setup details, read [Integration Options](integrations.md).

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2025-04-05-other-improvements-4.gif" alt="Search the trigger picker for RSS, pick New Item In RSS Feeds and add two feed URLs in the trigger settings"><figcaption><p>The New Item In RSS Feeds trigger starts a flow when one of your feeds posts something new. The screen can look different in the current app.</p></figcaption></figure>

## Files and Agent Knowledge

You can also bring outside content into Taskade without an automation. Drop a file into a project, into the knowledge of an agent, or into **Media Files**. Taskade reads the text, and it can read the text in scans and images. Agent knowledge accepts every supported file format except images.

## Advanced Integration Patterns

Start with one trigger and one result. Then add steps and branches.

Common patterns:

* Form submission → qualify → create CRM record → notify Slack
* Support email or webhook → categorize → create ticket → assign owner
* Schedule trigger → write report → send digest

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-05-20-workflows-connected.gif" alt="The Taskade automation editor: pick a trigger, then route each new project down a different branch."><figcaption><p>Route by Project Name sends each new project from the Project Created trigger down one of three branches.</p></figcaption></figure>

For all the building blocks, read:

* [Automation Getting Started](./)
* [Actions & Triggers](actions.md)

## Integration Best Practices

Follow these four rules:

* **Scope**: Give each connection only the permissions that it needs.
* **Test**: Test with real data, not sample text.
* **Failures**: Decide what the automation does when a step fails. You can check **Retry if this step fails** or **Continue if this step fails** on a step.
* **Monitoring**: Examine the errors and retries of important workflows in the **Runs** tab.

## Custom Integration Development

If your tool is not in the list, use an HTTP request, a webhook, or the Taskade API.

Start here:

* [Developer Overview](../../apis-living-system-development/developers/)
* [Actions & Triggers](actions.md)

## Getting Started with Integrations

### Plan Your Integration

Keep it simple:

1. Select one workflow that you want to automate from start to end.
2. Select one trigger and one destination tool.
3. Add more steps only after the main path works.

### Implementation Checklist

* ✅ Connect the integration
* ✅ Build one automation
* ✅ Test with real data
* ✅ Add notifications for failed runs

## Start with one prompt

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM:** [Build a CRM for my business with leads, deals and follow-up dates. Include a sales pipeline and a way to track my next action for each customer.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+with+leads%2C+deals+and+follow-up+dates.+Include+a+sales+pipeline+and+a+way+to+track+my+next+action+for+each+customer.)
* **Meeting scheduler:** [Build a meeting scheduler where people pick a time from my open slots. Include an admin view of my upcoming meetings.](https://www.taskade.com/create?prompt=Build+a+meeting+scheduler+where+people+pick+a+time+from+my+open+slots.+Include+an+admin+view+of+my+upcoming+meetings.)
* **Invoice tracker:** [Build an invoice tracker with clients, amounts, due dates and payment status. Show overdue invoices and let me draft payment reminders.](https://www.taskade.com/create?prompt=Build+an+invoice+tracker+with+clients%2C+amounts%2C+due+dates+and+payment+status.+Show+overdue+invoices+and+let+me+draft+payment+reminders.)

## Clone a ready app

Clone a full app with its agents and automations from the Taskade App Factory. Then connect your own accounts.

* [Appointment Booking System](https://www.taskade.com/apps/all/appointment-booking-system-te01cx15e4tv558x)
* [Invoice Generator](https://www.taskade.com/apps/all/invoice-generator-v71ywf2zs5bu9a5m)
* [Taskade App Factory](https://www.taskade.com/apps): browse more App Kits.

## Frequently asked questions

### Which integrations work on the Free plan?

The Free plan runs the built-in steps and the standard connectors, such as HTTP Request, RSS, Pushover and MCP Client. Premium integrations, such as Slack, Gmail, Google Sheets, HubSpot and Salesforce, need a paid plan.

### Do some integrations need the Pro plan?

Yes. Some newer integrations, such as Figma, Attio and Pipedrive, need Pro or a higher plan. The trigger and action pickers show a plan badge on a gated integration.

### How many automation runs does the Free plan include?

The Free plan includes 10 automation runs in each billing period. Paid plans include more runs. See [taskade.com/pricing](https://www.taskade.com/pricing) for the runs of each plan.

### What can I use if my tool is not in the list?

Use an HTTP request to call the API of the tool, or start an automation from a webhook. Incoming webhooks need Pro or a higher plan.

## Support and Resources

Use these pages when you need help:

* Full integration list: [Integration Options](integrations.md)
* Workflow basics: [Automation Getting Started](./)
* Troubleshooting: [Living System Troubleshooting](../community-and-sharing/troubleshooting.md)
* Build a flow from one sentence: [Workflow Generator](workflow-generator.md)
* Branches, loops and agent steps: [Advanced Automation Actions](advanced-actions.md)
* Help center: [Automations: The Execution Pillar](https://help.taskade.com/en/articles/8958467-automations-the-execution-pillar)
* On taskade.com: [Taskade integrations](https://www.taskade.com/integrations) and [Taskade automations](https://www.taskade.com/automate)

{% hint style="info" %}
**Enterprise Integration Support**: For integration support on the Enterprise plan, contact sales.
{% endhint %}

---

_Step-by-step guide on taskade.com/learn: [Integrations Everywhere: Workspace DNA and the App on Top](https://www.taskade.com/learn/connect/everywhere)._
