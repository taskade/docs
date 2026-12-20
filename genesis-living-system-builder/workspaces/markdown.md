---
description: >-
  Use Markdown in Taskade in the project editor, chat, comments, AI agent chat, import and export, and widgets. See the syntax for headings, lists, and styles.
---

# Markdown Support

Type `#`, `-` or `[]` and a space at the start of a line, and Taskade turns the line into a heading, a bullet or a checkbox. You can also import a `.md` file as a project and export a project as a `.md` file.

---

## Overview

Markdown is a simple way to format text with characters such as `*`, `#`, and `-`. You can use Markdown in many places in Taskade: the project editor, AI agent chats, import and export, and browser widgets.

---

## Where Markdown Works in Taskade

| Place | What Markdown does |
|---|---|
| **Project editor** | Formats tasks, checklists, headings, and paragraphs as you type |
| **Import/Export** | Changes `.md` documents into projects, and projects into `.md` files |
| **AI Project Studio** | Gives `.md` files to the AI as context for a new project |
| **AI Agents** | Teaches agents with Markdown knowledge, and gives structure to your prompts in agent chat |
| **Chat & Comments** | Formats team messages and task comments |
| **Quick Add widget** | Adds formatted notes and tasks from the desktop or browser widget |
| **Taskade Genesis Context** | Gives `.md` files to Taskade Genesis as context when it builds an app |

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. A `.md` file that you upload with the prompt gives it more context for the build.

---

## Supported Syntax Reference

### Inline Formatting

| Feature | Syntax | Result |
|---|---|---|
| **Bold** | `**bold text**` | **bold text** |
| **Italic** | `_italic text_` | _italic text_ |
| **Underline** | `__underlined__` | Underlined text |
| **Strikethrough** | `~~strikethrough~~` | ~~strikethrough~~ |
| **Inline code** | `` `code` `` | `code` |
| **Block quote** | `> quoted text` | A quoted line with an indent |
| **Code block** | ` ```code block``` ` | A formatted code block |

### Block Formatting (Project Editor)

Type these characters at the start of a line, and then type a space:

| Syntax | Result | Description |
|---|---|---|
| `#` | Heading 1 | A large section title |
| `##` | Heading 2 | A sub-section title |
| `-` | Bullet list | An item in a list with no order |
| `1.` `2.` `3.` | Numbered list | Items in a numbered list |
| `[]` | Checklist | A task with a checkbox |

### Links

| Feature | Syntax | Description |
|---|---|---|
| **Web link** | `[text](url)` | A standard link to a web page |

---

## Markdown in the Project Editor

Type Markdown syntax while you edit tasks:

| Action | How |
|---|---|
| Make a heading | Type `# ` or `## ` at the start of a line |
| Make a bullet list | Type `- ` at the start of a line |
| Make a numbered list | Type `1. ` at the start of a line |
| Make a checklist | Type `[] ` at the start of a line |
| Make text bold | Put `**double asterisks**` on the two sides of the text |
| Make text italic | Put `_underscores_` on the two sides of the text |
| Make a code block | Put `` ``` `` on the two sides of the text |

---

## Markdown in Chat & Comments

### Chat

1. Open the project chat box.
2. Write your message with Markdown syntax.
3. Send the message. Taskade shows the formatted text.

### Comments

1. Select a task → Click **+** → Select **Comments** (or press C).
2. Type your comment with Markdown syntax.
3. Click send. Taskade shows the formatted comment.

---

## Markdown in Agent Chat

Use Markdown to give structure to your prompts. A clear structure helps the AI give better answers.

| Technique | Example | Use |
|---|---|---|
| **Emphasis** | `Fields marked with **bold** are mandatory.` | Show the most important instructions |
| **Code blocks** | `` ```python\ndef calculate(): ... ``` `` | Ask the AI to analyze or debug code |
| **Lists** | `1. Download installer\n2. Accept license\n3. Choose directory` | Give instructions step by step |
| **Block quotes** | `> "Success is not final..."` | Show a key quote or reminder |

---

## Markdown in AI Project Studio

Give `.md` files to the AI as context for a new project:

1. Click **+** next to **Projects** in the sidebar → **AI Project**.
2. Describe the project that you want.
3. Click the upload dropdown → **Upload Files**.
4. Upload your `.md` files.
5. Generate the project. The AI uses your Markdown as input.

---

## Markdown in Browser Widgets & Quick Add

| Method | Steps |
|---|---|
| **Browser extension** | Right-click the Taskade extension → Add content with Markdown → Select a project |
| **Quick Add widget** | Open Quick Add → Write Markdown → Select the project |

---

## Import & Export Markdown

### Import

| Method | Steps |
|---|---|
| **File upload** | **Projects** tab → **Import** → Drag `.md` files into the dropzone, or click to upload |
| **Paste** | **Projects** tab → **Import** → **Paste Text & Markdown** → Paste the content |
| **Sidebar** | **+** next to **Projects** → **Import** |

### Export

1. Click the three dots (⋯) at the top right of your project.
2. Select **Export** → **Markdown**.
3. Download the `.md` file.

---

## Add Markdown to Agent Knowledge

You can write Markdown knowledge for an agent in the agent itself:

1. Go to your workspace → **AI Agents** tab → Click the arrow next to the name of your agent → **Edit agent**.
2. Open the **Knowledge** tab.
3. Turn on the **Enable knowledge** switch. It is off by default.
4. Open **Sources**. Under **Custom Text**, select **Write Markdown** or **Paste Text**.
5. Paste Markdown or plain text into the pop-up.
6. Click **Add to Knowledge**.

---

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Business dashboard:** [Build a business dashboard showing monthly income, expenses and unpaid invoices. Include charts and a monthly summary.](https://www.taskade.com/create?prompt=Build+a+business+dashboard+showing+monthly+income%2C+expenses+and+unpaid+invoices.+Include+charts+and+a+monthly+summary.)
* **CRM with daily follow-ups:** [Build a CRM with leads, deals, a Last contacted date and a sales pipeline. Every morning at 8am, list leads with no contact in 7 days and have an agent draft a follow-up for each one.](https://www.taskade.com/create?prompt=Build+a+CRM+with+leads%2C+deals%2C+a+Last+contacted+date+and+a+sales+pipeline.+Every+morning+at+8am%2C+list+leads+with+no+contact+in+7+days+and+have+an+agent+draft+a+follow-up+for+each+one.)
* **Overdue invoice automation:** [Build an automation that runs every morning at 8am. For each invoice more than 7 days past due, draft a reminder, a firmer one if it is over 30 days late, and ask me to approve it before it goes out.](https://www.taskade.com/create?prompt=Build+an+automation+that+runs+every+morning+at+8am.+For+each+invoice+more+than+7+days+past+due%2C+draft+a+reminder%2C+a+firmer+one+if+it+is+over+30+days+late%2C+and+ask+me+to+approve+it+before+it+goes+out.)

To give Taskade Genesis more context, upload a `.md` file with your notes or requirements before you send the prompt.

---

## Clone a ready app

Clone an App Kit, then export any of its projects as a `.md` file. Browse more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

* [Finance Tracker Dashboard](https://www.taskade.com/apps/all/finance-tracker-dashboard-tmnju1vsp3ggajo7)
* [Overdue Invoice Chaser](https://www.taskade.com/apps/all/overdue-invoice-chaser-x5fx6vls0v5484g7)

---

## Frequently asked questions

### Can I import a Markdown file as a Taskade project?

Yes. Open the **Projects** tab, click **Import**, click **Or import from**, then click **Markdown**. Paste your text or pick your `.md` files, then click **Import**. This import uses no AI and no AI credits, on every plan. The **Import with AI** tab also takes `.md` files, tidies the text with AI first and uses AI credits.

### How do I export a Taskade project as Markdown?

Click the three dots (⋯) at the top right of the project. Select **Export** > **Markdown**, then download the `.md` file.

### Can I give Markdown files to Taskade Genesis?

Yes. Upload `.md` files as context when you build an app, and Taskade Genesis uses them for the build. [Adding Context](../genesis/adding-context.md) lists the other file types.

### Can I add Markdown to the knowledge of an AI agent?

Yes. On the **Knowledge** tab of the agent, turn on **Enable knowledge**. Open **Sources**, then select **Write Markdown** under **Custom Text**.

---

## What's Next

| Guide | What you learn |
|---|---|
| [Import](./import.md) | All the steps to import content |
| [Editing & Formatting](./editing-formatting.md) | All the format options |
| [Adding Context](../genesis/adding-context.md) | Upload `.md` and other files as context for an app build |
| [Knowledge Organization](./knowledge-management.md) | Add and sort the knowledge of AI agents |
| [Markdown Support (help center)](https://help.taskade.com/en/articles/8958515-markdown-support) | The help center guide to Markdown in Taskade |
| [Import Markdown (help center)](https://help.taskade.com/en/articles/8958588-import-markdown) | Import `.md` files as projects |
| [Create an app on taskade.com](https://www.taskade.com/create) | Describe an app and Taskade Genesis builds it |

---

_Step-by-step guide on taskade.com/learn: [Markdown Support](https://www.taskade.com/learn/projects/markdown-support)._
