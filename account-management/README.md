---
description: >-
  You manage your Taskade account in Settings: profile, members and roles, plans and AI credits, 2FA, SSO/SAML, data export and account deletion.
---

# Account Management

Manage your Taskade account, team, billing, and security settings.

## Your Account

### Profile & Settings

- **Update your profile**: Click your avatar (top-right) > Settings > Profile. Change your name, avatar, and display preferences.
- **Change your email**: Open Settings, enter the new address in the **Email** field, and click **Save**. The change is active after you click the confirmation link sent to the new address.
- **Change your password**: Settings > Password. Enter your current password, then set a new one.
- **Language & region**: Settings > Preferences. Choose your display language, date format, and time zone.
- **Dark mode**: Settings > Preferences > Theme. Choose Light, Dark, or System.

### Workspaces

- **Create a workspace**: Click the "+" button in the sidebar > New Workspace.
- **Switch workspaces**: Use the workspace switcher in the top-left corner.
- **Rename a workspace**: Workspace Settings > General > Workspace Name.
- **Delete a workspace**: Workspace Settings > General > Delete Workspace. This is permanent.

## Team Management

### Invite Members

1. Open Settings > Members.
2. Enter email addresses (comma-separated for multiple).
3. Choose a role (Editor, Checker, or Viewer).
4. Click Invite.

You can also click **Copy Invite Link** to share a link that people can use to join.

### Roles & Permissions

Taskade uses role-based access from Owner to Viewer.

| Role | What they can do |
|------|------------------|
| **Owner** | Full control: billing, settings, delete or transfer the workspace |
| **Admin** | Invite or remove members, change roles, manage billing, full editing access |
| **Editor** | Create and edit projects, run agents and automations |
| **Checker** | Complete assigned tasks, tick checklists, comment (paid plans) |
| **Viewer** | Read projects and leave comments |

### Remove Members

Settings > Members > click the **✕** icon next to the member.

## Billing & Plans

### Current Plans

| Plan | Price | AI Credits/mo |
|------|-------|--------------|
| **Free** | $0 | Earned: clone your first app, invite a teammate, refer a friend |
| **Starter** | $6/mo billed annually | 10,000 |
| **Pro** | $10/mo billed annually, or $20 monthly | 50,000 |
| **Business** | $25/mo billed annually, or $50 monthly | 150,000 |
| **Max** | $100/mo billed annually, or $200 monthly | 600,000 |
| **Enterprise** | Custom (contact sales) | 1,500,000 |

Key features of each plan:

- **Free**: 2 members, 3 Taskade Genesis apps, 1 AI agent, 10 automation runs a billing period.
- **Starter**: 3 members, unlimited apps, custom domains (up to 3), premium integrations, 1,000 hosted MCP calls a day (100 on Free).
- **Pro**: 10 members, custom domains (up to 10), webhooks, your own AI key (BYOK), app bundle export.
- **Business**: Unlimited members, unlimited custom domains, SSO/SAML, app analytics, custom branding.
- **Max**: Everything in Business, with higher AI limits. Business allows 80,000 AI requests a day, and Max allows 320,000.
- **Enterprise**: Everything in Max, plus SCIM provisioning and the highest AI limits.

Automation runs a billing period are 10 on Free, 350 on Starter, 1,000 on Pro, and 10,000 on Business and up. The whole workspace shares the Monthly Credits and the automation runs. The table shows the base level of each plan. A higher **credits / month** level on the upgrade page raises both.

Full details: [taskade.com/pricing](https://www.taskade.com/pricing)

### Manage Your Subscription

- **Upgrade**: Settings > Billing > Change Plan.
- **Downgrade**: Settings > Billing > Change Plan. Changes take effect at the end of your current billing cycle.
- **Cancel**: Settings > Billing > Cancel Subscription. You keep access until the end of your paid period.
- **View invoices**: Settings > Billing > **Manage billing and invoices**.

### AI Credits

AI credits are consumed when you use AI features (agents, chat, automations with AI steps, Taskade Genesis app generation). The Monthly Credits of a paid plan reset each month on your billing date. Extra Credits that you buy or earn do not expire. Check your usage on the [Credits page](https://www.taskade.com/settings/usage).

## Security

### Two-Factor Authentication (2FA)

1. Settings > Password > Two-Factor Authentication.
2. Click Configure, then Set up.
3. Scan the QR code with an authenticator app (Google Authenticator, Authy, etc.).
4. Enter the verification code to confirm.

### SSO / SAML (Business and up)

Business, Max, and Enterprise plans support Single Sign-On via:
- Azure Active Directory
- Google Workspace
- Okta
- Custom SAML 2.0 providers

To set it up, open Settings > Organization > SAML SSO. For help, contact [support@taskade.com](mailto:support@taskade.com).

### SCIM Provisioning (Enterprise)

Automate user provisioning and deprovisioning through your identity provider. SCIM is available on the Enterprise plan only.

## Data & Privacy

- **Export your data**: Click (...) on any project > Export > choose a format (Markdown or CSV).
- **Delete your account**: Cancel any paid plan first. Then open Settings, type your email in **Confirm Email**, and click **Delete Account**. This permanently removes all your data.

{% hint style="warning" %}
Account deletion is irreversible. Export any data you need before deleting your account.
{% endhint %}

## Build an App for Your Team

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Taskade Genesis works on every plan, Free included. A build uses AI credits, and Free has no monthly AI credits. On Free, you earn free AI credits when you clone your first app, invite a teammate or refer a friend.

### Clone a ready app

Clone an App Kit from the [Taskade App Factory](https://www.taskade.com/apps), then change it to fit your team:

* [Team Capacity Planner](https://www.taskade.com/apps/all/team-capacity-planner-qttq6maivthotsm4)
* [Project Portal](https://www.taskade.com/apps/all/project-portal-jxoj7dbpp8d2rqdo)
* [Client Portal](https://www.taskade.com/apps/all/client-portal-hvtxle0ywh5dqtt2)

## Frequently asked questions

### How do I delete my Taskade account?

Cancel any paid plan first. Then open Settings, type your email in **Confirm Email**, and click **Delete Account**. The deletion is permanent, so export the data that you need before you delete the account.

### What does the Taskade Pro plan include?

The Pro plan includes up to 10 workspace members, unlimited Taskade Genesis apps and AI agents, and 50,000 Monthly Credits. It also includes up to 10 custom domains, automation webhooks and your own AI key (BYOK).

### Who can manage members and billing?

The Owner and the Admins of a workspace invite and remove members, change roles and manage billing. Editors, Checkers and Viewers do not manage members.

### What happens when I cancel my subscription?

You keep your paid features until the end of the paid period. To cancel, open Settings > Billing > Cancel Subscription.

## Related Pages

* [Credits & Billing](credits-and-billing.md): how AI credits, credit packs and Auto Top-Up work.
* [Import & Export](../help-center/import-and-export.md): the export formats of each plan.
* [Put Your App on Your Own Domain](../genesis-living-system-builder/space-apps-guide/custom-domains.md): custom domains on Starter and up.
* [User Roles & Permissions](https://help.taskade.com/en/articles/8958434-user-roles-permissions) in the Taskade help center.
* [Account Deletion & Data Export](https://help.taskade.com/en/articles/13919913-account-deletion-data-export) in the Taskade help center.

## Need Help?

- [Contact Support](https://www.taskade.com/contact)
- [Community Forum](https://www.taskade.com/feedback)
- [Troubleshooting Guide](../help-and-support/comprehensive-troubleshooting-guide.md)

---

_Step-by-step guides on taskade.com/learn: [Compare Taskade Plans: Free to Enterprise (2026 Pricing)](https://www.taskade.com/learn/account/plan-matrix), [Roles and Permissions in Taskade](https://www.taskade.com/learn/account/roles-permissions), [Invite People to Your Workspace](https://www.taskade.com/learn/account/invite-members)._
