---
description: >-
  This Taskade Genesis FAQ answers common questions on building, publishing, sign-in, custom domains, data security, integrations, AI credits and plans.
---

# Living Systems FAQ

This Taskade Genesis FAQ answers common questions on how to build, publish, share and secure an app, and which plan you need.

## Overview

### What is Taskade Genesis?

Taskade is an AI-native workspace. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Taskade Genesis builds apps for you from a description. You describe a business problem in plain English, for example "I need customers to book appointments online". Taskade Genesis then builds a full working app. You write no code, you configure no servers, and you need no technical knowledge.

### How is this different from other app builders?

Many app builders make only the screens. Taskade Genesis also makes the backend: databases, automation workflows, AI agents, and integrations.

**Taskade Genesis gives you:**

* **A database** that stores your data
* **An AI assistant** that learns your business and helps your customers
* **Automatic actions** that connect to your email, Slack, payment systems, and more
* **Real functions**, not mockups or prototypes
* **A full backend**: Taskade manages hosting, security, and scaling for you

**With many other app builders, you must:**

* Set up and configure the database yourself
* Find hosting and deploy the app yourself
* Configure the integrations from other companies yourself
* Know how a backend works

Taskade Genesis does the technical work, so you can work on your business.

### What kinds of apps can I build?

**Popular app types:**

* **Customer portals** for service requests and messages
* **Team dashboards** to monitor KPIs and workflows
* **Booking systems** for appointments and events
* **Inventory trackers** with alerts and reports
* **Feedback forms** with automatic response workflows
* **Project trackers** for tasks and deadlines
* **Workflow automation** for business tasks that occur again and again
* **Custom tools** for the needs of your industry

### Do I need to know how to code?

No. You describe your business needs in plain English. Taskade Genesis writes the code for you.

## Building Your App

### How long does it take to build an app?

**Typical times:**

* **Simple apps:** 2-5 minutes (basic forms, simple workflows)
* **Complex business applications:** 10-15 minutes, with customization and tests
* **Enterprise-level apps:** 20-30 minutes, with advanced features and integrations

### Can I change my app after Taskade Genesis builds it?

Yes. Describe the change in the chat, and Taskade Genesis makes it. Your first clean build goes live one time, at an unlisted link. After that, each change stays a draft until you click **Update**.

### What if the first version is not correct?

You have these options:

* **Ask for a specific change**, for example "make the button bigger"
* **Give more context** about what does not work
* **If you need large changes, start again** with a more detailed description

Clear requirements give better results. Tell Taskade Genesis exactly what you need.

### Can I undo a change to my app?

Yes. Open **Version history** in the toolbar above the app preview, and pick an earlier version. Click its restore button, for example **Restore Version 3**. A restore brings back the design and code of the app, and your projects, agents and automations stay as they are. The steps are in [Version History](../genesis/version-history.md).

### Can I see examples of what other people have built?

Yes. Look at these sources:

* [**Examples and templates**](../genesis/examples-and-templates.md) in this documentation
* **Taskade App Factory** at [taskade.com/apps](https://www.taskade.com/apps)
* **Video tutorials** on [YouTube](https://youtube.com/taskade)
* **Help center** case studies at [taskade.com/learn](https://www.taskade.com/learn)

## Sharing and Access

### How do I test my app before sharing it?

Use the **Preview** to use your app as your users will:

1. Open your app. It shows in the preview pane next to the chat.
2. Test each feature as a real user.
3. Submit test data, and make sure that the workflows run.
4. Make sure that the notifications and integrations start correctly.
5. If your users will use a phone, test the app on a phone.

Before real users open the app, do the [Go-live checklist](../run-your-business/go-live-checklist.md).

### How do I publish my app?

Each app gets its own URL. Your first clean build goes live one time at its link, unlisted. Later changes stay a draft until you click **Update**. To choose who can open the app and share it:

1. Click **Publish** in the top-right corner of your app.
2. Under **Who can open it**, pick **Anyone with the link**, **Anyone with the password** (Pro and up), or **Each person signs in**.
3. To keep the app out of search, leave **Show in public listings** off under **More options**.
4. Click **Publish**, then click **Copy link**.
5. Share the link anywhere: email, social media, or your website.

Your users do not download or install the app. They do not need a Taskade account to open it.

### Can I use my own domain name?

**Yes. Custom domains work on Starter and up** (up to 3 per workspace on Starter, up to 10 on Pro, unlimited on Business and up). Connect your own URL, for example `app.yourcompany.com`, to a published Taskade Genesis app. The app then shows your brand and not the default link.

### How do users access my app?

**Access is simple:**

* Send them the link. They do not download or install anything.
* The app works in each web browser, on a desktop computer, a tablet, or a phone.
* Users can save the link as a bookmark and come back later.

### Can I control who uses my app?

Yes. Tell Taskade Genesis what access you want, and it adds that access:

* **"Make this app private with password protection"**
* **"Only allow users with company email addresses"**
* **"Require login for staff but allow public access for customers"**

If you set a password (Pro and up), share it together with the app link. Sign-in works on every plan. Sign-in confirms who a visitor is, but it does not hide the records of other people. To show each person only their own rows:

1. Open **Publish** → **Private entries**.
2. Pick the owner field of each private project, then click **Enable row scoping**.
3. Pick **Each person signs in** too. Without it, anyone with the link sees all entries.
4. Test the app with a second account.

### Does app sign-in need a paid plan?

No. App User sign-in and **Private entries** work on every plan, Free included. A shared password for the app link needs Pro or above, and the full sign-in guide is [GenesisAuth](genesis-auth.md).

### Can other people clone my app?

Only if you let them. A public app is not cloneable until you turn on cloning. Open **Publish** → **Let others clone**, and pick **Off**, **Free**, or **Paid**. A clone copies the code, agents, automations, and projects. It never copies connected accounts or secrets.

## Data and Security

### Where does my app data live?

Your app and all its data are in the **secure cloud infrastructure of Taskade**. This data includes:

* The projects and databases of your app
* Automation workflows and settings
* AI agent configurations
* Data and files that users submit

### Who owns the apps I create?

**You do.** Your apps, data, and intellectual property belong to you. We supply the platform and infrastructure. All that you build and all the content in your apps stay your property. You can change or delete data at any time.

### Is my data secure?

Yes. Taskade uses enterprise-grade security:

* **Encryption in transit and at rest**
* **Security monitoring** and automatic vulnerability scans
* **SOC 2 Type II readiness program** (the independent audit is not yet completed)
* **Role-based access controls**
* **Automatic backups** to prevent data loss

### Can I export my data?

Yes. You can export your app data in standard formats (CSV, JSON) at any time. You are never locked in to the platform, and you can move your data. On Pro and up, you can also download the full app as a `.tsk` file or export it to GitHub.

### What about GDPR and privacy compliance?

Taskade designs its practices to align with GDPR (full compliance is in progress). Taskade also gives you tools for privacy requirements:

* **User consent management** in apps
* **Data deletion tools** for user requests
* **Privacy policy templates** for your apps

## Technical Questions

### What integrations are available?

**100+ integrations**, for example:

* **Communication:** Slack, Microsoft Teams, Discord
* **Email:** Gmail, Outlook, Mailchimp
* **File storage:** Google Drive
* **Payments:** Stripe
* **CRM:** HubSpot, Salesforce, Pipedrive
* **Project management:** Trello, Asana, Monday.com
* **And more**

If you cannot find the integration that you need, contact support. We add new integrations regularly.

### Can I connect to my existing systems?

Yes. Taskade Genesis can connect to:

* **Your current CRM or database**
* **Your email marketing tools**
* **Accounting software**, through webhooks or HTTP requests
* **Calendar systems** for scheduling
* **Custom APIs** with webhook support

### Can people send files through my app?

Yes. Add a file upload field to a form. People then attach a document or a photo when they submit. The file goes to your Media Files. A **Turn a file into text** step in an automation can read the words, also from a scan or a phone photo. Each file can be up to 10 MB, on every plan.

### What happens if Taskade goes down?

**Reliability measures:**

* **High-availability infrastructure** with redundancy
* **Automatic failover** systems
* **Real-time status monitoring** at taskade.statuspage.io
* **Data backups** in more than one location

### Can I get help with complex integrations?

Yes. You have these support options:

* **Email support** for technical questions
* **Live chat** for fast help
* **Community forums** for help from other users
* **Professional services** for enterprise projects

## Billing and Plans

### How much does Genesis cost?

Taskade Genesis is part of each Taskade plan:

* **Free plan:** up to 3 Taskade Genesis apps, 1 AI agent, and 2 workspace members
* **Starter and up:** unlimited apps and custom domains (up to 3 on Starter, up to 10 on Pro)
* **Pro and up:** webhooks and app bundle export
* **Business and up:** SSO/SAML, app analytics, and unlimited members

See [taskade.com/pricing](https://taskade.com/pricing) for current prices.

### Do visitors to my app use my AI credits?

Page visits and form submissions on a published Taskade Genesis app use no AI credits. An AI agent chat or an AI automation step that a visitor starts uses the AI credits of the workspace that owns the app.

### What is included in the Free plan?

**The Free plan includes:**

* **App creation** with Taskade Genesis (up to 3 apps)
* **Free cloning** of app kits from Taskade App Factory
* **Automations** with standard connectors (10 runs per billing period). Premium integrations need a paid plan.
* **AI credits** that you earn when you clone your first app, invite a teammate or refer a friend (earned, not granted at signup)
* **Standard support** in the help center
* **Community access** for questions and ideas

On Free, Taskade EVE asks you to pick a plan before your first build.

### When do I upgrade to a paid plan?

**Upgrade when you need:**

* **More than 3 apps** for different parts of your business
* **Advanced integrations** with business tools
* **Team collaboration** features
* **Priority support** for apps that your business depends on
* **Custom branding** and domain options

### Can I try advanced features before upgrading?

The Free plan has no time limit. Start on Free and clone an app kit at no cost. When you need to build your own apps, more apps, premium integrations, or custom domains, upgrade.

## Getting Support

### Where can I get help?

**Self-service resources:**

* **Help documentation:** [taskade.com/learn/genesis](https://www.taskade.com/learn/genesis)
* **Help center FAQ:** [Taskade Genesis FAQ](https://help.taskade.com/en/articles/11963051-taskade-genesis-faq)
* **Video tutorials:** [youtube.com/taskade](https://youtube.com/taskade)
* **Community forums:** Talk with other users
* **This documentation:** Guides and examples

**Direct support:**

* **Email support:** [support@taskade.com](mailto:support@taskade.com)
* **Live chat:** In your Taskade dashboard
* **Community help:** Forums and user groups

### How do I report a bug or request a feature?

**For bugs, send an email to support with:**

* **A detailed description** of the bug
* **Screenshots**, if they help
* **Your app URL**, so that we can find the problem faster

**For feature requests, use these channels:**

* **Community forums**, to see if other users want the same feature
* **Email support**, with the business reason for the feature
* **User feedback** surveys, when we send them

### What do I put in a support request?

**Give this information:**

* **What you want to build** (copy your prompt)
* **What you expected** to occur
* **What occurred** (add screenshots if they help)
* **Your app URL**, if the problem is in one app
* **Error messages**, if they showed

### Can Genesis itself help me?

Yes. **Ask the AI agent in the chat:**

```
"What features should I add to make this app better for my customers?"

"How can I improve the user experience for mobile users?"

"What integrations would be most useful for a restaurant feedback app?"
```

The AI agent in Taskade Genesis gives suggestions, finds the cause of problems, and helps you improve your apps.

## Best Practices

### How do I write better prompts?

**Use the formula:** Industry + Users + Problem + Solution + Outcome

**Give these details:**

* **Your industry** and type of business
* **Who will use** the app and how
* **The problem** that the app solves
* **What must occur** when users finish a task

**Tip:** Ask the AI agent for suggestions. Try prompts such as "What features should I add to make this app better?" or "How can I improve the user experience?"

See our [Best Practices guide](best-practices.md) for detailed examples.

### Do I build one big app or several smaller ones?

**Usually, small apps with one purpose work better:**

* **They are easier to build** and to test fully
* **They are simpler for users** to understand and use
* **They load faster**
* **They are easier to maintain** and update

**Build one large app in these cases:**

* Users need many functions in one session.
* Different functions must share the same data.
* You want one dashboard for everything.

### How often do I update my app?

**A regular maintenance schedule:**

* **Each week:** Make sure that the integrations work.
* **Each month:** Read user feedback and usage data.
* **Each quarter:** Plan new features or improvements.
* **When a problem occurs:** Fix bugs and user complaints at once.

### How do I get inspiration for app ideas?

**Sources of ideas:**

* **Community showcase:** Real apps that other users built
* **Examples and templates:** Our collection of app ideas
* **Industry guides:** How people in your field use Taskade Genesis
* **AI aid:** Ask Taskade Genesis "What apps are popular in \[your industry]?"
* **Video tutorials:** Real builds on YouTube

***

## Quick Answers

**Q: Can I duplicate an app that I built?** A: Yes. Open the menu of the app and choose **Duplicate app**. On Free, each copy counts toward your 3 apps.

**Q: What is the maximum number of users for each app?** A: There is no hard limit. Performance can change with your plan and your usage.

**Q: Can I white-label my apps?** A: Every paid plan can hide the "Powered by Taskade" badge. Custom app colors and SEO fields need Business and up.

**Q: Do my apps work offline?** A: Some basic functions can work offline. Most features need an internet connection.

**Q: Can I get my app code?** A: Yes, on Pro and up. Read and edit the source in the Code tab, download the app bundle, or export it to GitHub. Apps stay hosted on the Taskade platform.

***

## Getting Support

**You can get help in three ways:**

1. **Start with our guides and video tutorials.** They show the full steps.
2. **Send the details to support@taskade.com.** Our technical team answers you.
3. **Look at our community showcase.** It shows real apps that other users built.

**⚡️ Tip:** Ask Taskade Genesis for suggestions. Try prompts such as "What features should I add to make this app better?" or "How can I improve the user experience?" Taskade Genesis suggests improvements for your app.

**Do you have more questions?**

* **Read our help center:** [taskade.com/learn/genesis](https://www.taskade.com/learn/genesis)
* **Email us:** [support@taskade.com](mailto:support@taskade.com)
* **Browse Taskade App Factory:** [taskade.com/apps](https://www.taskade.com/apps)

**Ready to build?** [Open Taskade Genesis in your workspace →](https://taskade.com)

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Business app:** [Build an app for my business. Ask me what I need, then add the projects, AI agents and automations.](https://www.taskade.com/create?prompt=Build+an+app+for+my+business.+Ask+me+what+I+need%2C+then+add+the+projects%2C+AI+agents+and+automations.)
* **Store manager:** [Build a store manager with products, orders, inventory levels and low-stock alerts.](https://www.taskade.com/create?prompt=Build+a+store+manager+with+products%2C+orders%2C+inventory+levels+and+low-stock+alerts.)
* **Salon booking app:** [Build a salon booking app. Save each booking, have an agent write a prep note for each one, and every evening at 6pm email me tomorrow's appointments.](https://www.taskade.com/create?prompt=Build+a+salon+booking+app.+Save+each+booking%2C+have+an+agent+write+a+prep+note+for+each+one%2C+and+every+evening+at+6pm+email+me+tomorrow%27s+appointments.)

## Clone a ready app

Clone an App Kit from the [Taskade App Factory](https://www.taskade.com/apps), then ask Taskade EVE to change it. A clone copies the app code, projects, AI agents and automations, but never connected accounts or secrets. A PRO App Kit needs a paid plan.

* [Simple Store Manager](https://www.taskade.com/apps/all/simple-store-manager-ujtqojrsimcct6io)
* [Appointment Booking System](https://www.taskade.com/apps/all/appointment-booking-system-te01cx15e4tv558x)
* [Invoice Generator](https://www.taskade.com/apps/all/invoice-generator-v71ywf2zs5bu9a5m)

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-04-14-app-kits-share-publish.gif" alt="App Kit page for a recipe planner that previews the app and lists its projects, agent and automations, with a Clone App Kit button"><figcaption><p>An App Kit page shows the app and everything that comes with it before you clone it. The screen can look different in the current app.</p></figcaption></figure>

***

## Living Software FAQ

**How living systems differ from static apps.**

### What is Living Software?

Living software learns from use. It changes with the needs of your users and your business. A static app keeps the same features until a person updates it. Living software adds to its capabilities over time.

### How is living software different from regular apps?

A traditional app is a static tool with fixed features. A person must maintain it by hand. A living system:

* Learns from each user action
* Changes when your business needs change
* Connects data across all its parts
* Adds capabilities over time

### What is Workspace DNA?

Workspace DNA is the architecture of living software. It has three connected layers: Memory, Intelligence, and Execution. Together, these layers let a system think, learn, and act.

### How do AI agents become "living"?

AI agents learn from each conversation and task. They use the context of your workspace and change to fit the needs of your users.

### How do automations become "living"?

Living automations use the results of earlier runs. You can change their timing and conditions as you learn what works best.

### What are Living Systems?

A living system is a full business solution. It combines the three DNA layers into one system that changes with your business. A living system becomes more valuable as people use it.

### How do I build a living system?

Describe your needs in plain language to Taskade Genesis. It builds a full system with memory, intelligence, and execution layers that work together.

### Can living systems work together?

Yes. Living systems can share data. For example, a customer feedback system can send data to an inventory system, and that data can start a marketing automation.

### Do I need to rebuild my existing workflows?

No. Living systems can improve the processes that you have today. You can start with simple automations, then add intelligence and memory layers step by step.

### Is living software more expensive?

Living software gives a better return because it improves over time. A system that learns and changes needs less manual work.

### How do I get started with living software?

Build your first living system with Taskade Genesis, or start from an App Kit. The Workspace DNA foundation works with the tools that you use today.

### What business benefits do living systems provide?

Living systems improve over time, help you plan, grow with your business, and keep your operations stable when needs change.

### Can living systems handle compliance and security?

Yes. You can design living systems with enterprise-grade security, compliance features, and governance controls.

### How will living software evolve?

Taskade ships new features often. To see what is new, read the [changelog](../../changelog/README.md).

**Living software is the next step for business systems: from tools that people use to AI partners that work with them.**

---

_Step-by-step guide on taskade.com/learn: [Taskade Genesis FAQ](https://www.taskade.com/learn/genesis/faq)._
