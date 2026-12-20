---
description: >-
  Taskade imports Markdown, PDF, Word, Excel, CSV and more into projects, and can use your files as AI agent knowledge or Taskade Genesis app context.
---

# Import

Bring your notes, documents and task lists into Taskade. Import a Markdown file, a Todoist export, a PDF or a spreadsheet, and Taskade turns it into a project that your team and your AI agents can work on.

---

## Import Markdown

### Overview

You can quickly create new Taskade projects from Markdown (.md) files. The importer preserves your formatting — headings, lists, bold/italic text, links, and images — while AI cleans up spacing and line breaks without changing meaning.

---

### Import Markdown Files

#### Step-by-Step Tutorial

1. Navigate to your workspace or app
2. Open the **Projects** tab and click **Import**. On a narrow screen, click **+ New** → **Import**
3. Or click **+** next to **Projects** in the sidebar and choose **Import**
4. **Option A:** Drag and drop `.md` files into the import box
5. **Option B:** Click **Paste Text & Markdown** to paste content directly
6. Click **Import** to finish

{% hint style="info" %}
**Import with no AI:** To import Markdown with no AI step and no AI credits, click **Or import from** at the bottom of the Import dialog, then click **Markdown**. To move a Todoist project, export it from Todoist as a CSV file, then click **Or import from** > **Todoist** and pick the file. See [Import Markdown](https://www.taskade.com/learn/import/markdown) and [Import from Todoist](https://www.taskade.com/learn/import/todoist).
{% endhint %}

#### Supported Import Formats

| Format | Extension | Notes |
|---|---|---|
| Markdown | `.md` | Full Markdown syntax preserved |
| Plain text | `.txt` | Converted to task structure |
| PDF | `.pdf` | See [Import PDF](#import-pdf) |
| Word | `.docx` | Structure preserved |
| PowerPoint | `.pptx`, `.ppt` | Slides converted to sections |
| Excel | `.xlsx`, `.xls` | Tables preserved |
| CSV | `.csv` | Data converted to table view |
| EPUB | `.epub` | Chapters converted to sections |

{% hint style="info" %}
**File uploads:** Uploading a PDF, DOCX, or other non-image document is available on paid plans.
{% endhint %}

{% hint style="info" %}
**Scanned and image-only files are supported.** When a PDF or document contains no machine-readable text (a scan, or a photo of a page), Taskade automatically transcribes it with vision OCR during extraction. OCR runs use AI credits.
{% endhint %}

---

### Paste Text & Markdown

When you paste `.txt` or `.md` content directly, Taskade AI automatically cleans it up:

#### What AI Does

| Action | Example |
|---|---|
| Adds spacing and line breaks | Proper paragraph separation |
| Preserves bullet points | `- item` stays as a bullet |
| Preserves numbered lists | `1. item` stays numbered |
| Preserves headings | `## Title` becomes H2 |
| Preserves bold/italic | `**bold**` stays bold |
| Preserves links and images | URLs and image references kept |

#### What AI Does NOT Do

| Action | Guarantee |
|---|---|
| Summarize content | Original content unchanged |
| Translate text | Language preserved |
| Add/remove meaning | No content modification |
| Add intro/outro | No extra text added |
| Comment on text | No AI commentary |

---

### Create Markdown Sources

Create `.md` files directly in Taskade and use them as project sources:

1. Go to your workspace or app
2. Click **+** next to **Projects** in the sidebar → **AI Project**
3. Click **+ Add source** → **Paste text**
4. Paste Markdown-formatted text
5. The `.md` file is created and added to the **Media Tab**

> Created Markdown documents can be used as agent knowledge, project context, or Taskade Genesis app context.

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/media-tab-refresh-horizontal-16-9-2026-04-10.gif" alt="Media tab of an app with a Markdown document and uploaded images, then the Browse view where you sort the files"><figcaption><p>The Media tab keeps the files of your app, Markdown documents included, in one place. The screen can look different in the current app.</p></figcaption></figure>

---

### How AI Processing Works

| Input | Output |
|---|---|
| `## Task List` | **[H2]** Task List |
| `- Buy milk` | Bullet: Buy milk |
| `1. Launch by Friday` | Numbered: Launch by Friday |
| `**Important**` | **Bold**: Important |
| `_Note_` | _Italic_: Note |
| `[Link](url)` | Clickable link |

---

### Where Markdown Is Used in Taskade

| Location | How Markdown Is Used |
|---|---|
| **Project editor** | Format tasks, checklists, and paragraphs inline |
| **Import/Export** | Convert `.md` files to projects and vice versa |
| **AI Project** | Add `.md` files as context for AI-generated projects |
| **AI Agents** | Fine-tune agents using Markdown knowledge sources |
| **Chat & Comments** | Format messages with Markdown syntax |
| **Quick Add widget** | Add formatted notes and tasks |
| **Genesis Context** | Upload `.md` files as app-building context |

---

## Import PDF

### Overview

You can use a PDF in Taskade in three ways. Convert it to a structured project, use it as AI agent knowledge, or add it as context for an AI project. Automation flows can also read PDFs with the `pdf.convertToText` action.

> **Taskade Genesis connection:** Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Upload PDFs as context for Taskade Genesis to create apps that match your existing documents, forms, and processes.

---

### Convert PDF Into Projects

Turn any PDF into a structured Taskade project:

1. Open the **Projects** tab of your workspace
2. Click **Import**
3. Select an import mode:
   - **Import with AI**: Converts the PDF into a structured project with headings, tasks, and sections
   - **Summarize with AI**: Creates a concise summary of the PDF in a new project
4. Drag files into the box or click to upload
5. Wait for the importer to process
6. Click **Create Project** to create the new project

---

### Add PDF as Agent Knowledge

Train your AI agents on PDF content:

1. Go to your workspace → **AI Agents** tab
2. Click the arrow next to the name of your agent → **Edit agent**
3. Open the **Knowledge** tab
4. Turn on the **Enable knowledge** switch. It is off by default, and you cannot add sources until it is on
5. **Option A:** Drag PDF files into the box, or click to upload
6. **Option B:** Click **Add Media** to select files from your workspace
7. Click **Update** to save

Uploading a PDF to agent knowledge is available on paid plans.

> **Result:** Your agent can now answer questions using information from the uploaded PDFs. References are cited in agent responses.

---

### Use PDF as Project Context

Use PDFs as seed data for AI-generated projects:

1. Click **+** next to **Projects** in the sidebar → **AI Project**
2. Describe the project you want to generate
3. Click **Upload Files** and upload your `.pdf` files
4. Press Enter to generate the project

> **What happens:** AI reads the PDF content and uses it as context to generate a more relevant, customized project.

---

### PDF in Automations

PDFs can be processed automatically within automation flows:

| Action | What It Does | Use Case |
|---|---|---|
| **Turn a file into text** (`pdf.convertToText`) | Converts PDF content to plain text | Extract text for AI analysis, data processing |
| **Upload File to Media** | Saves a file from a URL to workspace Media | Archive incoming attachments |
| **Add Knowledge to Agent** | Adds PDF content to agent knowledge | Auto-train agents on new documents |

#### Example Automation Flow

1. **Trigger:** New Email with PDF attachment (Gmail)
2. **Action:** Loop through attachments
3. **Action:** Turn a file into text (`pdf.convertToText`)
4. **Action:** AI summarizes the text (`ai.generate`)
5. **Action:** Create task with summary in project
6. **Action:** Notify team on Slack

Gmail and Slack are premium integrations, so this example flow needs a paid plan.

---

## Use Imported Files in a Taskade Genesis App

The **Media** tab of an app holds the files that you upload. Ask Taskade EVE to use them when it builds or changes the app. To learn which files help most, read [Adding Context](../genesis/adding-context.md). To give the same files to an AI agent, read [Agent Knowledge](../ai-features/agent-knowledge.md).

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-01-28-manage-files-with-ai.gif" alt="An app builder chat that reads the image files in the Media tab of a portfolio app and lists which ones can go on the page"><figcaption><p>Ask the app builder to use the files in your Media tab, and it finds them for you. The screen can look different in the current app.</p></figcaption></figure>

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Invoice tracker:** [Build an invoice tracker with clients, amounts, due dates and payment status. Show overdue invoices and let me draft payment reminders.](https://www.taskade.com/create?prompt=Build+an+invoice+tracker+with+clients%2C+amounts%2C+due+dates+and+payment+status.+Show+overdue+invoices+and+let+me+draft+payment+reminders.)
* **Store manager:** [Build a store manager with products, orders, inventory levels and low-stock alerts.](https://www.taskade.com/create?prompt=Build+a+store+manager+with+products%2C+orders%2C+inventory+levels+and+low-stock+alerts.)
* **CRM with daily follow-ups:** [Build a CRM with leads, deals, a Last contacted date and a sales pipeline. Every morning at 8am, list leads with no contact in 7 days and have an agent draft a follow-up for each one.](https://www.taskade.com/create?prompt=Build+a+CRM+with+leads%2C+deals%2C+a+Last+contacted+date+and+a+sales+pipeline.+Every+morning+at+8am%2C+list+leads+with+no+contact+in+7+days+and+have+an+agent+draft+a+follow-up+for+each+one.)

After the app is live, import your existing rows into its projects. A data project works like any other project. See [Projects & Databases](./projects-databases.md).

## Clone a ready app

Clone an App Kit, then import your own data into its projects:

* [Invoice Generator](https://www.taskade.com/apps/all/invoice-generator-v71ywf2zs5bu9a5m)
* [Inventory Management Dashboard](https://www.taskade.com/apps/all/inventory-management-dashboard-94o8cjl33yz7z8ke)
* [Simple Store Manager](https://www.taskade.com/apps/all/simple-store-manager-ujtqojrsimcct6io)

Find more apps in the [Taskade App Factory](https://www.taskade.com/apps).

## Frequently asked questions

### Does an import use AI credits?

Only **Import with AI** uses AI credits, because it tidies the text with AI first. The **Markdown** import, the **Todoist** import and a paste of Markdown into an open project use no AI and no AI credits, on every plan.

### Can I upload a PDF or Word file on the Free plan?

No. An upload of a PDF, a Word file, or another non-image document needs a paid plan. Image uploads work on every plan.

### What is the largest file that I can upload?

The largest file is 10 MB on Free, 100 MB on Starter, 250 MB on Pro, and 500 MB on Business, Max, and Enterprise.

### Can I import my work from Notion or another app?

Yes. Export the pages from the other app as Markdown and the databases as CSV, then drop the files into the **Import** box. Todoist has its own import: click **Or import from** > **Todoist** in the **Import** box. Read [How do I import from other platforms?](https://help.taskade.com/en/articles/8958647-how-do-i-import-from-other-platforms)

---

## What's Next

| Guide | What You'll Learn |
|---|---|
| [Markdown Support](./markdown.md) | Full syntax reference and usage guide |
| [Editing & Formatting](./editing-formatting.md) | Format tasks and projects |
| [REST API Guide](../../apis-living-system-development/comprehensive-api-guide/README.md) | Import and create projects programmatically via the API |

Help center: [Import Markdown](https://help.taskade.com/en/articles/8958588-import-markdown), [Import CSV Spreadsheets](https://help.taskade.com/en/articles/8958590-import-csv-spreadsheets).

---

_Step-by-step guides on taskade.com/learn: [Import Markdown](https://www.taskade.com/learn/import/markdown), [Import PDF](https://www.taskade.com/learn/import/pdf)._
