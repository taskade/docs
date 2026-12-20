---
description: >-
  Build a business app with no code and go live on Taskade Genesis in five
  steps: describe it, shape your data, add login, brand your domain, then launch.
---

# From idea to live business — the 5 steps

This guide takes a business app from idea to live on Taskade Genesis in five steps, from the first prompt to launch. Taskade is an AI-native workspace. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

You have a business problem and an idea for an app that solves it. This guide gives you five steps from a plain-English idea to a real, branded app. Your customers can sign in to this app and use it. Each step links to a full guide.

The five steps make one path from idea to a live, branded app.

```mermaid
graph TD
  A["Step 1<br/>Describe your app<br/>to Taskade Genesis"] --> B["Step 2<br/>Shape data into a<br/>system of record"]
  B --> C["Step 3<br/>Add login and roles"]
  C --> D["Step 4<br/>Put it on your<br/>own domain"]
  D --> E["Step 5<br/>Right-size your plan<br/>and go live"]
```


***

## Step 1 — Describe your app to Genesis

Start with the problem, not the software. Tell Taskade Genesis what you do, who uses the app, and what happens when they use it. Taskade EVE turns that description into a working app: the screens, the data, and the logic that connects them. To change the app, describe the change in plain English.

→ Full guide: [Getting Started with Taskade Genesis](../genesis/getting-started.md)

### Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM with daily follow-ups:** [Build a CRM with leads, deals, a Last contacted date and a sales pipeline. Every morning at 8am, list leads with no contact in 7 days and have an agent draft a follow-up for each one.](https://www.taskade.com/create?prompt=Build+a+CRM+with+leads%2C+deals%2C+a+Last+contacted+date+and+a+sales+pipeline.+Every+morning+at+8am%2C+list+leads+with+no+contact+in+7+days+and+have+an+agent+draft+a+follow-up+for+each+one.)
* **Agency client portal:** [Build a client portal for my agency with clients, invoices and project milestones. Every Friday at 4pm, draft a weekly status update for each active client and ask me to approve it.](https://www.taskade.com/create?prompt=Build+a+client+portal+for+my+agency+with+clients%2C+invoices+and+project+milestones.+Every+Friday+at+4pm%2C+draft+a+weekly+status+update+for+each+active+client+and+ask+me+to+approve+it.)
* **Store manager:** [Build a store manager with products, orders, inventory levels and low-stock alerts.](https://www.taskade.com/create?prompt=Build+a+store+manager+with+products%2C+orders%2C+inventory+levels+and+low-stock+alerts.)

For more tested prompts, read [Examples & Templates](../genesis/examples-and-templates.md) and [Create Your First App](https://help.taskade.com/en/articles/11957643-create-your-first-app) in the help center.

### Clone a ready app

An App Kit is a ready Taskade Genesis app that you copy into your workspace and change by chat with Taskade EVE.

* [Founder Follow-up CRM](https://www.taskade.com/apps/all/founder-follow-up-crm-l9iaj8eaeombmpfq)
* [Client Portal](https://www.taskade.com/apps/all/client-portal-hvtxle0ywh5dqtt2)
* [Simple Store Manager](https://www.taskade.com/apps/all/simple-store-manager-ujtqojrsimcct6io)

Find more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/app-kit-layout-youtube-post-square-1-1-2026-04-08.gif" alt="App Kit page for a recipe planner that previews the app, then lists its projects, agent, automations and media files"><figcaption><p>An App Kit page shows the app and everything that comes with it before you clone it. The screen can look different in the current app.</p></figcaption></figure>

## Step 2 — Shape your data into a system of record

A business app keeps records: customers, bookings, orders, and requests. Taskade Genesis makes the databases that your app needs. In this step, you give your fields clear names and link related records. Then you pick the view that matches your work, for example a table, a board, or a calendar. A good data structure makes your app the one source of truth for your business.

→ Full guide: [Projects & Databases](../workspaces/projects-databases.md)

## Step 3 — Add login and roles

Real users need accounts. GenesisAuth gives each app a sign-in screen on every plan, with no setup. Tell Taskade EVE that users must log in, and it builds the sign-in screen. In the **App Users** tab, you add people, turn off access, and choose who can sign up.

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-05-13-app-users-signin-lite.gif" alt="App sign-in screen on a phone where a visitor creates an account, and the App Users list in the app settings"><figcaption><p>Visitors can create an account in your app, and each one shows in the App Users list (sample data). The screen can look different in the current app.</p></figcaption></figure>

Sign-in confirms who each person is. It does not hide other people's records. To show each person only their own records, turn on **Private entries**. Then test with a second account.

→ Full guide: [GenesisAuth](../community-and-sharing/genesis-auth.md)

## Step 4 — Put it on your own domain

A branded web address tells your customers that the app is yours. Custom domains are on Starter and up. To connect a domain such as `app.yourcompany.com`, add a CNAME record that points at Taskade. Then add the short SSL record that Taskade gives you. Your app then goes live with automatic HTTPS.

No domain yet? Open **App settings → Launch → Domains**. Under **Buy a brand-new domain**, click **Shop domains**. Taskade then sets up DNS and SSL for you.

→ Full guide: [Custom Domains & Branding](../space-apps-guide/custom-domains.md)

## Step 5 — Right-size your plan and go live

Your app uses AI, and AI uses credits. Before you launch, match your plan and your credit balance to your expected use. Turn on Auto Top-Up so that your workflows do not stop on a busy day. Make sure that your billing is correct, then publish.

→ Full guide: [Credits & Billing](../../account-management/credits-and-billing.md)

***

{% hint style="success" %}
**Run the checklist before you announce your app.** Use the [Go-Live Checklist](./go-live-checklist.md) to make sure that sign-in, data, domain, and billing are ready for real customers.
{% endhint %}

## Frequently asked questions

### Which plan do I need to run a business on Taskade Genesis?

You can build an app, publish it and add App User sign-in on every plan, Free included. Free holds 3 apps in each workspace and includes 10 automation runs in each billing period. A custom domain needs Starter and up: compare plans on [taskade.com/pricing](https://www.taskade.com/pricing).

### Do my customers need a Taskade account?

No. Each customer signs in with an app account, separate from the Taskade accounts of your team. App Users do not take a seat on your plan.

### Can I sell my app to other businesses?

Yes. In the **Publish** panel, open **Let others clone**, choose **Paid**, type the price, and click **Put on sale**. Each buyer gets a private copy in their own workspace: read [Paid Apps](../community-and-sharing/publish-and-clone.md#paid-apps).

To connect a domain step by step, read [CNAME / Custom Domain](https://help.taskade.com/en/articles/10443706-cname-custom-domain) in the help center.

## Next steps

* [Go-Live Checklist](./go-live-checklist.md): a last pass before you share the link
* [Add Login & Roles](./add-login-and-roles.md): more about accounts and access control
* [Getting Started with Taskade Genesis](../genesis/getting-started.md): go back to Step 1 to improve your app
* [Custom Domains & Branding](../space-apps-guide/custom-domains.md): put your brand on your launch
* [Run your live app by talking to Claude](../../apis-living-system-development/run-your-app-with-ai.md): after launch, read and update the data of your app in plain English

---

_Step-by-step guides on taskade.com/learn: [Publish and Clone Your Apps](https://www.taskade.com/learn/genesis/publishing), [Custom Domains for Your Apps](https://www.taskade.com/learn/genesis/custom-domains)._
