---
description: >-
  Build Taskade database projects: custom fields, relationships, and multiple project views. See how Taskade Genesis builds the databases for apps and agents.
---

# Projects & Databases: The Memory Pillar

---

## Overview

Keep the data of your work and your apps in Taskade projects. Each project works as a database with rows, custom fields and views. Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations, and it keeps that data in projects.

Projects & Databases are the **Memory pillar** of your Workspace DNA — one of three pillars (Memory/Projects, Intelligence/Agents, Execution/Automations) forming the [Tree of Life architecture](../genesis/how-genesis-works.md#the-tree-of-life-architecture). They store, structure, and persist the information that powers every Taskade Genesis app, AI agent, and automation flow.

> **DNA Impact:** Each project adds **+2 points** to your [Intelligence Score](../genesis/how-genesis-works.md#workspace-intelligence-score) (up to 10 projects = 20 points max from the Memory pillar).

---

## What Are Database Projects?

Database projects are structured data containers that serve as your app's persistent memory. Unlike regular documents, they have:

| Feature | Description |
|---|---|
| **Custom fields** | Define field types: text, number (decimal, currency, or unit), date, select, relationship, password |
| **Relationships** | Link a record to another project with a Relationship field (e.g., an order to the Customers project) |
| **Views** | List, board, table, calendar, and more |
| **Filters & sorts** | Find and organize data dynamically |
| **Permissions** | Control who can view and edit data |
| **API access** | Programmatic access for integrations (every plan) — see the [REST API reference](../../apis-living-system-development/comprehensive-api-guide/README.md) |
| **Real-time sync** | Changes reflect instantly across all connected apps and agents |
| **Revision tracking** | Taskade keeps a record of every change |

---

## Taskade Genesis-Generated Databases

When Taskade Genesis builds an app, it **automatically creates the database structures** your app needs:

| App Type | Databases Created | Fields Generated |
|---|---|---|
| **Customer Feedback** | Feedback entries, Contacts | Rating (number), Comment (text), Category (select), Status (select), Photo (attachment), Contact info (text), Timestamp (date) |
| **Booking System** | Appointments, Clients, Services | Date/time (date), Client (relation), Service (select), Status (select), Price (number), Notes (text) |
| **CRM** | Leads, Deals, Contacts | Name (text), Email (text), Stage (select), Value (number), Source (select), Last contact (date), Score (number) |
| **Inventory** | Products, Suppliers, Orders | SKU (text), Name (text), Quantity (number), Reorder level (number), Supplier (relation), Price (number) |
| **Help Desk** | Tickets, Agents, Categories | Title (text), Description (text), Priority (select), Status (select), Assignee (built-in), SLA (date) |
| **Course Platform** | Courses, Students, Enrollments | Title (text), Content (text), Progress (number), Grade (number), Status (select), Certificate issued (select) |

> **Fully automatic:** You do not need to define these structures. Taskade Genesis reads your prompt and makes the databases and fields for you.

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-04-22-smart-meal-planner.gif" alt="Meal planner app on a phone beside its Shopping List project, grouped by aisle with a Quantity field"><figcaption><p>A meal planner built with Taskade Genesis keeps its shopping list in a project, grouped by aisle (sample data). The screen can look different in the current app.</p></figcaption></figure>

---

## Project Views

Every project database supports multiple project views — switch between them without changing your data. List, Board, Table, and Mind Map sit in the view bar. The others are under **More views**.

| View | Description | Best For |
|---|---|---|
| **Table** | Structured spreadsheet-like format with filtering, sorting, grouping, and aggregations | Data management, CRM, inventory |
| **List** | Vertical list/to-do format with checkboxes and hierarchy | Task management, checklists, notes |
| **Board** | Kanban columns for workflow stages (drag-and-drop) | Pipeline management, sprints, status tracking |
| **Calendar** | Events on calendar grid for deadline tracking | Scheduling, appointments, content calendars |
| **Gantt Chart** | Timeline with task duration, dependencies, and progress tracking | Project planning, timelines, milestones |
| **Mind Map** | Connected nodes radiating from center for visualization | Brainstorming, concept mapping, planning |
| **Org Chart** | Hierarchical organizational structure | Team structure, process hierarchy |
| **Actionsheet** | Compact action-oriented format | Quick task management |
| **Docs** | Continuous rich-text document editing | Specs, knowledge bases, long-form writing |

Gantt Chart, Actionsheet, and Org Chart are on paid plans. The timeline is part of Gantt Chart, not a separate view.

> **Tip:** In Genesis apps, you can specify which view to use: "Display the customer database as a kanban board with columns for Lead, Qualified, Proposal, Won."

---

## Manual Database Creation

You can also create databases manually:

### Step-by-Step Tutorial

1. Create a new project in your workspace
2. Switch to **Table** view for structured data
3. Click **+** at the end of the header to open the **Add field** menu
4. Define field types and options (see table below)
5. Add records manually, via import, or via automations
6. Switch between views (Board, Calendar, Gantt, etc.) as needed
7. Set permissions (who can view, edit)

### Available Field Types

| Field Type | Use Case | Example | Formatting Options |
|---|---|---|---|
| **Text (String)** | Names, descriptions, notes | Customer name, product description | Plain text |
| **Number** | Quantities, scores, prices, budgets | Stock level, product price, completion rate | Formats: decimal, currency, unit (such as %) |
| **DateTime** | Deadlines, timestamps, schedules | Due date, appointment time | Date only, date + time; Table view footers can aggregate Earliest / Latest / Range |
| **Select** | Single-choice categories | Status, priority, category | Color-coded options |
| **Relationship** | Link to a record in another project | Order → Customers project, Lead → Deals project | Shows the linked project |
| **Yes / No** | One on-or-off value for each row | Paid, Signed | Click a cell to switch it |
| **Password** | Kept in projects that already have a Password column. New fields cannot use this type | Older stored passwords | Stored as a one-way hash; nobody can read the value back |

For a team member, use the built-in **Assignee** field. For several labels on one record, use tags (`#tag`).

### Task Addons (Beyond Custom Fields)

| Addon | What It Does | Where It Appears |
|---|---|---|
| **Due dates** | Start and end dates with optional times | All views |
| **Assignees** | Assign tasks to team members | All views |
| **Labels/Tags** | Color-coded tags for categorization | All views |
| **Timers** | A countdown for a focus session on a task | List, Table views |
| **Custom fields** | Any field type from the table above | Table view (configurable per view) |
| **Comments** | Thread discussions on any task | Task detail view |

### Task Content Types

| Format | Style | Use For |
|---|---|---|
| **h1** | Heading 1 | Section titles |
| **h2** | Heading 2 | Sub-sections |
| **text** | Paragraph | Descriptions, notes |
| **checkbox** | Checkable task | To-do items |
| **circle-check** | Circle checkbox | Alternative task style |
| **bullet** | Bullet list | Unordered lists |
| **number** | Numbered list | Ordered steps |
| **alpha** | Alphabetical list | Lettered items |

---

## Importing Data

Bring existing data into your projects:

| Method | Format | Best For |
|---|---|---|
| **File upload** | CSV | Bulk data import from spreadsheets |
| **Copy-paste** | Structured text | Quick data entry |
| **API import** | JSON via API | Programmatic data migration |
| **Automation** | From connected tools | Ongoing data sync from Google Sheets, CRM, etc. |
| **Genesis prompt** | Natural language | "Import the customer data from the uploaded spreadsheet" |

---

## Automated App Workflows

Genesis databases work as live data stores within automation flows:

### Booking System Example

| Trigger | Action | Database Impact |
|---|---|---|
| New booking form submitted | Create appointment record | Appointments database: new row added |
| Payment confirmed | Update status to "Confirmed" | Appointments database: status field updated |
| 24 hours before appointment | Send reminder notification | Read from Appointments database |
| Appointment completed | Request feedback | Create entry in Feedback database |

### CRM Example

| Trigger | Action | Database Impact |
|---|---|---|
| Lead form submitted | Create lead record with score | Leads database: new row with AI-scored qualification |
| Lead unresponsive 48 hours | Send follow-up email | Read from Leads database, update Last Contact date |
| Lead qualified | Move to deals pipeline | Create record in Deals database, link to Lead |
| Deal closed | Update status, notify team | Deals database: status to "Won", Slack notification |

### Inventory Example

| Trigger | Action | Database Impact |
|---|---|---|
| Stock below threshold | AI agent calculates optimal reorder | Products database: read stock level |
| Reorder approved | Email supplier, create PO | Orders database: new purchase order record |
| Shipment received | Update stock levels | Products database: quantity updated |
| Sales data captured | Analyze patterns | Products database: sales history enriched |

---

## AI Agents in App Databases

AI agents interact with your databases as living knowledge:

| Integration | How It Works | Example |
|---|---|---|
| **Knowledge source** | Connect project as agent knowledge | Support agent trained on ticket history database |
| **Data entry** | Agent creates records via tools | Agent logs customer interactions to CRM database |
| **Data retrieval** | Agent queries databases for answers | Agent looks up order status from Orders database |
| **Analysis** | Agent identifies patterns in data | Agent analyzes feedback trends from Feedback database |
| **Updates** | Agent modifies records based on logic | Agent escalates tickets by updating priority field |

> **Dynamic knowledge:** When agents are connected to project databases, they always have the latest data — no re-training needed. See [Agent Knowledge & Memory](../ai-features/agent-knowledge.md#dynamic-knowledge-projects).

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/neon-crm-dashboard.jpg" alt="Neon CRM app built with Taskade Genesis: deal stage bubbles and a CRM Assistant chat with suggested questions about clients"><figcaption><p>A CRM app built with Taskade Genesis shows its deal pipeline beside a chat with its AI agent (sample data).</p></figcaption></figure>

---

## How Memory Powers Your Entire Workspace

| Memory Source | What It Feeds | Result |
|---|---|---|
| **Project databases** | Genesis app UI, forms, dashboards | Apps display and interact with real data |
| **Project databases** | AI agent knowledge | Agents answer questions with current data |
| **Project databases** | Automation triggers | Workflows fire based on data changes |
| **Automation results** | Project databases (writes back) | New data from automations enriches memory |
| **Agent conversations** | Project databases (logs) | Interaction data becomes new memory |
| **User interactions** | Project databases (captures) | App usage generates valuable business data |

> **The feedback loop:** Every interaction with your Genesis app writes data back to projects, which agents read, which improves automations, which captures more data. This is the [self-reinforcing feedback loop](../genesis/how-genesis-works.md#the-self-reinforcing-feedback-loop) in action.

---

## Best Practices

| Practice | Why | How |
|---|---|---|
| **Keep data focused** | Prevents bloated, confusing databases | One database per entity type (Customers, Orders, Products) |
| **Plan for growth** | Databases scale with your business | Define fields that accommodate future data |
| **Control access** | Protects sensitive information | Set permissions per project (who can view, edit) |
| **Use relationships** | Connects data meaningfully | Link Customers ↔ Orders ↔ Products via relation fields |
| **Name fields clearly** | Makes agent queries more accurate | "Customer Email" not "Field 3" |
| **Clean data regularly** | Prevents stale knowledge | Archive old records, update outdated entries |
| **Connect to agents** | Maximizes DNA value | Every important database should be agent knowledge |
| **Use automations to write** | Keeps data current automatically | Form submissions → auto-create records |

---

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM:** [Build a CRM for my business with leads, deals and follow-up dates. Include a sales pipeline and a way to track my next action for each customer.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+with+leads%2C+deals+and+follow-up+dates.+Include+a+sales+pipeline+and+a+way+to+track+my+next+action+for+each+customer.)
* **Store manager:** [Build a store manager with products, orders, inventory levels and low-stock alerts.](https://www.taskade.com/create?prompt=Build+a+store+manager+with+products%2C+orders%2C+inventory+levels+and+low-stock+alerts.)
* **Invoice tracker:** [Build an invoice tracker with clients, amounts, due dates and payment status. Show overdue invoices and let me draft payment reminders.](https://www.taskade.com/create?prompt=Build+an+invoice+tracker+with+clients%2C+amounts%2C+due+dates+and+payment+status.+Show+overdue+invoices+and+let+me+draft+payment+reminders.)

Taskade Genesis makes the projects that the app needs, for example Leads, Orders or Invoices.

---

## Clone a ready app

Clone an App Kit to get its projects and fields, then change them to fit your data. Browse more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

* [Inventory Management Dashboard](https://www.taskade.com/apps/all/inventory-management-dashboard-94o8cjl33yz7z8ke)
* [Simple Store Manager](https://www.taskade.com/apps/all/simple-store-manager-ujtqojrsimcct6io)
* [Invoice Generator](https://www.taskade.com/apps/all/invoice-generator-v71ywf2zs5bu9a5m)

---

## Frequently asked questions

### How many projects can I create on the Free plan?

Projects are unlimited on every Taskade plan, Free included. The Free plan sets other limits, such as 3 Taskade Genesis apps per workspace and 1 AI agent.

### Which field types can a Taskade project use?

A Taskade project can use text, number, date, select, Yes / No and relationship fields. For a team member, use the built-in **Assignee** field. For several labels on one record, use tags.

### Can Taskade Genesis build the database for me?

Yes. Taskade Genesis reads your prompt and makes the projects and fields that the app needs. You can then edit those projects like any other project.

### Do AI agents need retraining after the data in a project changes?

No. An AI agent with a connected project reads the latest data on its next reply. See [Agent Knowledge & Memory](../ai-features/agent-knowledge.md).

---

## What's Next

| Guide | What You'll Learn |
|---|---|
| [Automations: The Execution Pillar](../automation/README.md) | Build workflows that read/write to your databases |
| [Agent Knowledge & Memory](../ai-features/agent-knowledge.md) | Connect databases as agent knowledge |
| [Adding Genesis Context](../genesis/adding-context.md) | Import data files to kickstart your databases |
| [How Genesis Works](../genesis/how-genesis-works.md) | Understand how Memory fits in the Tree of Life |
| [Project Views Explained](./project-views.md) | Show one project as a list, board, table, calendar and more |
| [Workspace DNA](../genesis/workspace-dna.md) | How projects, AI agents and automations work together |
| [Build an Internal Ops Dashboard](../run-your-business/build-an-ops-dashboard.md) | Build a dashboard on top of your project data |
| [Projects & Databases (help center)](https://help.taskade.com/en/articles/12166149-projects-databases-the-memory-pillar) | The help center guide to project databases |
| [Custom Fields (help center)](https://help.taskade.com/en/articles/9767679-custom-fields) | Add and change custom fields |
| [Automations on taskade.com](https://www.taskade.com/automate) | Automations that write to your projects |

---

_Step-by-step guides on taskade.com/learn: [Projects & Databases: The Memory Pillar](https://www.taskade.com/learn/projects/databases), [Custom Fields](https://www.taskade.com/learn/projects/custom-fields)._
