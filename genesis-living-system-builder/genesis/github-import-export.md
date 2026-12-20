---
description: >-
  Taskade Genesis imports an app from a GitHub repo on every plan. Export to GitHub, as a new repo or as a pull request, needs Pro and above.
---

# GitHub Import & Export

This guide shows how to import a Taskade Genesis app from GitHub and export it as a new repo or a pull request. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

You can import Taskade Genesis apps from GitHub repositories. You can also send your apps back to GitHub on a new branch with a pull request. With this two-way sync, each Genesis app becomes a kit that you can move and keep in version control.

***

## Overview

With GitHub Import & Export, you can use a Genesis app like code. You can make a backup, work on it with pull requests and share it as a repository that other people can clone.

* **Import** an app from a public or private GitHub repo. Import works on every plan, with the item limits of your plan. For example, a Free workspace can hold 1 agent and 3 apps, and cannot import automations.
* **Export** an app to a new repo, or send updates to a repo that exists as a pull request. Export to GitHub needs **Pro or above**. Taskade checks the plan on the server.
* **Round trip**: Export to a repo, then import it back into a workspace.

***

## Importing a Genesis App

### From a Public Repository

1. Open the workspace for the app. In the workspace header, open the **More** menu and click **Import from GitHub**.
2. If Taskade asks, click **Connect GitHub account** and sign in. You must do this step for public repos too.
3. Paste the repository URL and click **Import**.

Taskade gets the app bundle and imports it into your workspace.

Import works with a repo that holds an exported Taskade app. Import does not change a normal code repo into an app.

If your plan includes automations, the full app kit comes in: projects, agents and automations. Taskade **turns on the automations automatically** after the import. Thus the app is ready to run, and you do not have to configure it. On a plan without automations (Free), Taskade stops the import of an app that holds automations and asks you to upgrade.

### From a Private Repository

To import from a private repository, you must sign in to GitHub.

1. Click **Connect GitHub account** and give Taskade access.
2. Paste the URL of the private repo.

The import works if your connected GitHub account can read the repo. Taskade reads the content of the repo and imports it as it does a public repo.

{% hint style="info" %}
The GitHub token needs `repo` scope to read private repositories. You can remove this access at any time in the settings of your GitHub account.
{% endhint %}

***

## Exporting a Genesis App

### Create a New Repository

1. Open your Genesis app, click **Publish**, then click the **Advanced Settings** icon. You can also open **App settings → Developer → Code**.
2. Click **Export to GitHub**. If your GitHub account is not connected, connect it.
3. Choose **Create new repo**. Pick an **Owner** and type a **Repository name**.
4. To keep the repo private, select **Private repository**.
5. Click **Export**.

Taskade makes the repo and sends your full app kit to it.

### Push to an Existing Repository

1. In the Export modal, choose **Update existing**.
2. Enter the **Repository owner** and **Repository name**, then click **Create PR**.
3. Taskade opens a pull request with your app bundle.
4. Review the changes in GitHub. Merge the pull request when you are ready.

{% hint style="success" %}
Taskade keeps the files that are already in the repo. Taskade only adds or updates the Genesis app bundle.
{% endhint %}

If you removed a file from the app, Taskade also removes it from the export folders. Thus old files do not collect in your repo. Other files in the repo do not change.

***

## What's in an Export Bundle

An export holds all that is necessary to build the app again in another workspace.

| Included                                              | Not Included                                   |
| ----------------------------------------------------- | ---------------------------------------------- |
| Projects (structure, tasks, notes)                    | Live state (users who are online, sessions)    |
| AI agents (definitions, tools, knowledge attachments) | API tokens or the credentials of connected accounts |
| Automations (triggers, actions, flow logic)           | Workspace settings                             |
| Media assets                                          | Accounts of app users (GenesisAuth keeps them) |
| App configuration (branding, theming)                 | Billing and plan state                         |

***

## Working with the Pull Request Flow

When you send an app to a repo that exists, Taskade does not commit directly to the base branch. Taskade does these steps:

1. Taskade makes a new branch in the target repo.
2. Taskade commits the Genesis app bundle to that branch.
3. Taskade opens a pull request with the changes.
4. You review and merge it in GitHub, as you do with other pull requests.

Each new export makes a new branch and a new pull request against the default branch of the repo.

***

## Permissions & Errors

| Problem and message | How to Fix |
| --- | --- |
| **The workspace plan is below Pro**: an upgrade prompt shows instead of the export | Upgrade the workspace to Pro or above. |
| **A collaborator does not have export permission**: an error message shows in the Export modal | The workspace owner must give export rights. |
| **The GitHub token expired**: "Unable to access repository" | Connect GitHub again from the workspace settings. |
| **A private repo import fails**: "Repository not found" after you connect | Make sure that your connected GitHub account can read the repo. Then connect again. |
| **A merge conflict occurs after a new export**: GitHub shows conflict markers | Correct the conflict in GitHub, as for other pull requests. |

***

## Troubleshooting

{% hint style="warning" %}
**"Repository not found" on import**: Examine the URL again. Make sure that the repo is public, or that your connected GitHub account has access to it.
{% endhint %}

{% hint style="warning" %}
**The exported bundle shows old data**: Export uses the current state of your app. Make sure that Taskade saved your last changes before you export.
{% endhint %}

{% hint style="warning" %}
**The pull request did not open automatically**: Look at the pending authorizations of your GitHub account. Make sure that the Taskade app has write access to the target repository.
{% endhint %}

***

## Frequently asked questions

### Which plan do I need to export an app to GitHub?

Export to GitHub needs Pro or above, the same as the [`.tsk` download](https://www.taskade.com/learn/genesis/tsk-export). Import from GitHub works on every plan, within the app, agent and automation limits of your plan.

### Can I import an app on the Free plan?

Yes, within the Free limits of 1 agent and 3 apps in each workspace. On Free, Taskade stops the import of an app that holds automations, because automations in an import need a paid plan.

### Does the export include my API keys or connected accounts?

No. An export leaves out API tokens, app secrets and the credentials of connected accounts. After an import, connect your own accounts and turn on each automation that needs one.

### Does an export change the default branch of my repo?

No. Each export to an existing repo makes a new branch and opens a pull request against the default branch. You review and merge it in GitHub.

To go back to an earlier design of the app inside Taskade, use [Version History](version-history.md). To publish the app after an import, read [Publish and Clone Your Apps](../community-and-sharing/publish-and-clone.md).

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Sales pipeline dashboard:** [Build a sales pipeline dashboard with deals, stages, amounts and close dates. Show what is likely to close this quarter and which deals need a follow-up.](https://www.taskade.com/create?prompt=Build+a+sales+pipeline+dashboard+with+deals%2C+stages%2C+amounts+and+close+dates.+Show+what+is+likely+to+close+this+quarter+and+which+deals+need+a+follow-up.)
* **CRM:** [Build a CRM for my business with leads, deals and follow-up dates. Include a sales pipeline and a way to track my next action for each customer.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+with+leads%2C+deals+and+follow-up+dates.+Include+a+sales+pipeline+and+a+way+to+track+my+next+action+for+each+customer.)
* **Overdue invoice automation:** [Build an automation that runs every morning at 8am. For each invoice more than 7 days past due, draft a reminder, a firmer one if it is over 30 days late, and ask me to approve it before it goes out.](https://www.taskade.com/create?prompt=Build+an+automation+that+runs+every+morning+at+8am.+For+each+invoice+more+than+7+days+past+due%2C+draft+a+reminder%2C+a+firmer+one+if+it+is+over+30+days+late%2C+and+ask+me+to+approve+it+before+it+goes+out.)

## Clone a ready app

An App Kit is a ready Taskade Genesis app that you copy into your workspace and change by chat with Taskade EVE.

* [Sales Pipeline Dashboard](https://www.taskade.com/apps/all/sales-pipeline-dashboard-j1n0746e1z0olf6r)
* [Neon CRM Dashboard](https://www.taskade.com/apps/all/neon-crm-dashboard-nsrm12wns3e1cgni)

Find more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

***

## Related

{% content-ref url="../community-and-sharing/publish-and-clone.md" %}
[publish-and-clone.md](../community-and-sharing/publish-and-clone.md)
{% endcontent-ref %}

{% content-ref url="../../apis-living-system-development/bundles.md" %}
[bundles.md](../../apis-living-system-development/bundles.md)
{% endcontent-ref %}

{% content-ref url="../../apis-living-system-development/developer-home.md" %}
[developer-home.md](../../apis-living-system-development/developer-home.md)
{% endcontent-ref %}

{% content-ref url="../community-and-sharing/genesis-auth.md" %}
[genesis-auth.md](../community-and-sharing/genesis-auth.md)
{% endcontent-ref %}

---

_Step-by-step guide on taskade.com/learn: [GitHub App Export & Import](https://www.taskade.com/learn/genesis/github-export-import)._
