---
description: >-
  Use this go-live checklist before real users open your Taskade Genesis app:
  secrets, sign-in, private rows, your custom domain, publishing and AI credits.
---

# Is your app production-ready? A go-live checklist

This go-live checklist lists what to check before real customers or your team use a Taskade Genesis app: secrets, sign-in, domain, publishing and credits.

Taskade is an AI-native workspace. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

Your app works. Before real customers or your team use it, do this checklist. Each item links to the page with the full steps. Start at the top and work down.

***

### Security

* [ ] **Keep secrets in the vault.** Put each API key, token, or password that your app uses in the secret vault. Do not paste a secret into a prompt or a page. → [App Secrets](../space-apps-guide/app-secrets.md)
* [ ] **Pass the publish guard.** Taskade Genesis stops a publish when it finds a credential in the code. Correct each warning before launch. → [App Secrets](../space-apps-guide/app-secrets.md)

### Access & data

* [ ] **Configure login and roles.** Make sure that the right people can sign in, and that each role sees the right screens. → [Add login and roles](add-login-and-roles.md)
* [ ] **Test the data for each user.** Sign-in alone does not hide other people's records. Turn on **Private entries**. Then sign in as a test client and make sure that the client sees only their own records. → [Add login and roles](add-login-and-roles.md)

### Domain & publishing

* [ ] **Make sure that your custom domain is live with HTTPS (Pro and up).** Open your app at your own address and look for the padlock. → [Put your app on your own domain](../space-apps-guide/custom-domains.md)
* [ ] **Set who can open the app.** Under **Who can open it**, pick the link, a password, or each person signs in. Then turn **Show in public listings** on or off for your audience. → [Publishing & cloning](../community-and-sharing/publish-and-clone.md)
* [ ] **Test the shared password (Pro and up).** If you picked **Anyone with the password**, click **Save password**. The line "Password protection is on" shows. Wait about a minute, then test the password in a private browser window. → [Publishing & cloning](../community-and-sharing/publish-and-clone.md)
* [ ] **Publish your latest changes.** On a new app, Taskade saves each change as a draft. If the publish status says **Changes not live yet**, click **Update**. → [Publishing & cloning](../community-and-sharing/publish-and-clone.md)

### Cost & reliability

* [ ] **Turn on Auto Top-Up.** Set a top-up so that your credits fill again automatically. Then a customer-facing agent does not stop with an out-of-credits screen. → [Credits & billing](../../account-management/credits-and-billing.md)

### Final checks

* [ ] **Delete the test data.** Remove the sample records that you made during the build.
* [ ] **Note a good version.** Find a version that works in Version history. If a later change causes a problem, you can roll back to it. → [Version history](../genesis/version-history.md)

***

{% hint style="success" %}
**You are ready to launch.** When you check each box, your app is secure, has access control, runs on your domain, and has credits for your customers.
{% endhint %}

## Frequently asked questions

### Which go-live items need a paid plan?

A custom domain and a shared password need Pro or above. Hiding the "Powered by Taskade" badge needs any paid plan. App sign-in, **Private entries** and publishing work on every plan, Free included.

### Do visitors to my live app use my AI credits?

Page visits and form submissions on a published Taskade Genesis app use no AI credits. An AI agent chat or an AI automation step that a visitor starts uses the AI credits of the workspace that owns the app.

### How do I roll back a bad update after launch?

Open **Version history**, preview the version that works, and click its restore button, for example **Restore Version 3**. A restore brings back the design and code, and your data stays as it is. If the publish status then says **Changes not live yet**, click **Update**.

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM:** [Build a CRM for my business with leads, deals and follow-up dates. Include a sales pipeline and a way to track my next action for each customer.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+with+leads%2C+deals+and+follow-up+dates.+Include+a+sales+pipeline+and+a+way+to+track+my+next+action+for+each+customer.)
* **Sales pipeline dashboard:** [Build a sales pipeline dashboard with deals, stages, amounts and close dates. Show what is likely to close this quarter and which deals need a follow-up.](https://www.taskade.com/create?prompt=Build+a+sales+pipeline+dashboard+with+deals%2C+stages%2C+amounts+and+close+dates.+Show+what+is+likely+to+close+this+quarter+and+which+deals+need+a+follow-up.)
* **Business dashboard:** [Build a business dashboard showing monthly income, expenses and unpaid invoices. Include charts and a monthly summary.](https://www.taskade.com/create?prompt=Build+a+business+dashboard+showing+monthly+income%2C+expenses+and+unpaid+invoices.+Include+charts+and+a+monthly+summary.)

## Clone a ready app

Clone an App Kit from the [Taskade App Factory](https://www.taskade.com/apps), make it yours, then do this checklist before you share it.

* [Finance Tracker Dashboard](https://www.taskade.com/apps/all/finance-tracker-dashboard-tmnju1vsp3ggajo7)
* [Inventory Management Dashboard](https://www.taskade.com/apps/all/inventory-management-dashboard-94o8cjl33yz7z8ke)
* [Neon Task Management Dashboard](https://www.taskade.com/apps/all/neon-task-management-dashboard-711t4lvklewvz1dd)

## Next steps

* [From idea to live business — the 5 steps](from-idea-to-live-business.md)
* [Add login and roles to your app](add-login-and-roles.md)
* [Put your app on your own domain](../space-apps-guide/custom-domains.md)
* [Build a client or member portal](build-a-client-portal.md)
* [Troubleshooting your Taskade Genesis app](../community-and-sharing/troubleshooting.md)
* [Publish and Clone Your Apps](https://help.taskade.com/en/articles/12165353-publish-and-clone-your-apps) on the help center

---

_Step-by-step guide on taskade.com/learn: [Publish and Clone Your Apps](https://www.taskade.com/learn/genesis/publishing)._
