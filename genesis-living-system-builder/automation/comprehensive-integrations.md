---
description: >-
  Reference of Taskade automation triggers and actions for popular integrations: Slack, Gmail, Google Sheets, HubSpot, GitHub, AI agents, schedules.
---

# Comprehensive Integrations

Comprehensive Integrations lists the Taskade automation triggers and actions of popular apps, with the step ID and the properties of each step.

This page lists popular integrations with their triggers and actions. Each row gives the step ID, the step name, and its properties. The list does not show every connector or every action.

To see the full, current list, open the step picker in the automation editor. For step-by-step guides, read the [Taskade Automation learn center](https://www.taskade.com/learn/automation). Each integration below also has a setup page in the [Taskade Integrations directory](https://www.taskade.com/integrations).

{% hint style="info" %}
Premium integrations (for example Slack, Gmail, Google Sheets, HubSpot, GitHub, and Stripe) need a paid plan. The Free plan runs the built-in Taskade steps and the standard connectors (HTTP Request, RSS, Pushover, and MCP Client). The Every X Minutes schedule also needs a paid plan.
{% endhint %}

## Core Taskade Tools

### Taskade

#### Actions

| Action | Properties |
| --- | --- |
| `project.create` — Create Project | `title`, `content`, `defaultView` |
| `task.create` — Add Task | `projectId`, `blockId`, `content`, `position`, `fields`, `dueDate` |
| `task.move` — Move Task Within Project | `projectId`, `nodeId`, `targetBlockId` |
| `task.assign` — Assign Task | `projectId`, `nodeId`, `userId` |
| `markTaskAsCompleted` — Mark Task As Completed | `projectId`, `nodeId` |
| `updateCustomFields` — Update Custom Fields | `projectId`, `nodeId`, `fields` |
| `project.createFromTemplate` — Create Project From Template | `templateId`, `title` |
| `tasks.find` — Find Task(s) | `projectId`, `rowsToReturn`, `noTasksFoundBehavior`, `ruleset` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `task.completed` — Task Completed (Instant) | `projectId`, `blockId` |
| `task.due` — Task Due (Instant) | `projectId`, `blockId` |
| `task.assigned` — Task Assigned (Instant) | `projectId`, `blockId` |
| `task.added` — Task Added (about 5 minutes after the last edit) | `projectId` |
| `task.custom_attribute_updated` — Task Custom Field Updated (Instant) | `projectId`, `fieldId` |
| `task.flow_triggered` — Task Manual Trigger (Instant) | `projectId` |
| `comment.created` — New Comment (Instant) | `projectId`, `blockId` |
| `duedate.created` — New Due Date (Instant) | `projectId`, `blockId` |
| `project.completed` — Project Completed (Instant) | - |
| `spaceAgent.convo.public.ended` — Agent Public Chat Ended (after 5 minutes of inactivity) | `spaceAgentId`, `conversationExportTimezone` |
| `mailhook` — Mailhook (Instant) | - |

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2025-03-06-other-improvements-4.gif" alt="The trigger picker with the Tasks triggers, then a Task Added trigger set to a project before Google Sheets and Slack steps"><figcaption><p>Pick the Task Added trigger and a project, and the flow runs after someone adds a task to that project. The screen can look different in the current app.</p></figcaption></figure>

### Taskade AI

#### Actions

| Action | Properties |
| --- | --- |
| `ai.ask` — Ask AI | `prompt`, `input` |
| `ai.generate` — Write with AI | `prompt`, `input` |
| `ai.respond` — Reply with AI | `prompt`, `input` |
| `ai.categorize` — Categorize with AI | `input`, `output` |
| `ai.prompt` — Prompt AI | `prompt`, `modelName` |
| `agent.ask` — Ask an agent | `agentId`, `input`, `outputType`, `output` |
| `agent.run_command` — Run an agent command | `agentId`, `commandId`, `input` |
| `agent.add_knowledge` — Add knowledge to an agent | `agentId`, `knowledgeType`, `title`, `knowledge` |
| `agent.add_knowledge.v2` — Add knowledge to an agent (v2) | `agentId`, `knowledgeType`, `title`, `knowledge` |
| `agent.add_project_as_knowledge` — Add a project to an agent | `agentId`, `projectId` |
| `agentTeam.ask` — Ask an agent team | `agentTeamId`, `executionMode`, `input`, `output` |

### Schedule

#### Triggers

| Trigger | Properties |
| --- | --- |
| `schedule.minutes` — Every X Minutes (Scheduled). Runs more than one time each hour. Needs a paid plan | `intervalMinutes` (5 / 10 / 15 / 30) |
| `schedule.hourly` — Every Hour (Scheduled) | - |
| `schedule.daily` — Every Day (Scheduled) | `timeOfDay`, `timezone` |
| `schedule.weekly` — Every Week (Scheduled) | `dayOfWeek`, `timeOfDay`, `timezone` |
| `schedule.monthly` — Every Month (Scheduled) | `dayOfMonth`, `timeOfDay`, `timezone` |

### Media

#### Actions

| Action | Properties |
| --- | --- |
| `web.search` — Search the web | `query` |
| `website.extract` — Read a web page | `websiteUrl`, `errorBehavior` |
| `pdf.convertToText` — Turn a file into text | `pdfUrl` |
| `youtube.transcribeVideo` — Transcribe a YouTube video | `youtubeUrl` |
| `url.addToMedia` — Save a file to Media | `url`, `emptyUrlBehavior` |
| `text.addToMedia` — Save text to Media | `text`, `title` |

### Utilities

#### Actions

| Action | Properties |
| --- | --- |
| `transform.arrayIntoString` — Transform Array to String | `transformEachItemIntoString`, `joinMechanism` |

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2025-02-08-transform-array-to-string.gif" alt="Schedule trigger, Find Task(s) step and a step that joins the ID, content and link of each found task with a new line"><figcaption><p>This step, now named Join a list into text, turns a list of found tasks into one block of text for the next step. The screen can look different in the current app.</p></figcaption></figure>

## Communication & Collaboration

### Slack

[View the Slack integration →](https://www.taskade.com/integrations/slack)

#### Actions

| Action | Properties |
| --- | --- |
| `chat.postMessage` — Send Channel Message | `channel`, `text` |
| `chat.postMessageDirect` — Send Direct Message | `userId`, `text` |
| `create.channel` — Create Channel | `channelName` |
| `find.userByEmail` — Find User by Email | `email` |
| `find.userByHandle` — Find User by Handle | `handle` |
| `add.reactionToMessage` — Add Reaction to Message | `channel`, `timestamp`, `reaction` |
| `pin.message` — Pin Message to Channel | `channel`, `timestamp` |
| `get.channelHistory` — Fetch Channel Messages | `channel`, `oldest`, `latest` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_message` — New Message (Instant) | `channel` |
| `new_channel` — New Channel (Instant) | - |
| `new_mention` — New Mention (Instant) | `channel` |
| `new_reaction_added` — New Reaction (Instant) | `channel` |

### Microsoft Teams

[View the Microsoft Teams integration →](https://www.taskade.com/integrations/microsoft-teams)

#### Actions

| Action | Properties |
| --- | --- |
| `createChannel` — Create Channel | `teamId`, `channelName`, `channelDescription` |
| `sendChannelMessage` — Send Channel Message | `teamId`, `channelId`, `contentType`, `content` |
| `sendChatMessage` — Send Chat Message | `chatId`, `contentType`, `content` |

### Discord

[View the Discord integration →](https://www.taskade.com/integrations/discord)

#### Actions

| Action | Properties |
| --- | --- |
| `send_message` — Send Message | `channelId`, `message` |
| `create_channel` — Create Channel | `name` |
| `delete_channel` — Delete Channel | `channelId` |
| `find_channel` — Find Channel | `name` |
| `rename_channel` — Rename Channel | `channelId`, `name` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_message` — New Message (Scheduled) | `channel` |

### WhatsApp Business

[View the WhatsApp Business integration →](https://www.taskade.com/integrations/whatsapp)

#### Actions

| Action | Properties |
| --- | --- |
| `sendMessage` — Send Message | `phoneNumberId`, `to`, `text` |
| `sendTemplateMessage` — Send Template Message | `phoneNumberId`, `to`, `messageTemplateId`, `messageTemplateFields` |
| `sendMedia` — Send Media | `phoneNumberId`, `to`, `type`, `media`, `caption`, `filename` |

## Email & Communication

### Gmail

[View the Gmail integration →](https://www.taskade.com/integrations/gmail)

#### Actions

| Action | Properties |
| --- | --- |
| `sendEmail` — Send Email | `to`, `cc`, `bcc`, `subject`, `bodyText`, `bodyHtml`, `replyTo`, `from`, `replyToMessageId`, `attachments` |
| `createDraftEmail` — Create Draft Email | `to`, `cc`, `bcc`, `subject`, `bodyText`, `bodyHtml`, `replyTo`, `from`, `replyToMessageId` |
| `findEmail` — Find Email(s) | `emailsToReturn`, `noEmailsFoundBehavior`, `ruleset` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_email_received` — New Email (Scheduled) | - |

## Productivity & Data

### Google Sheets

[View the Google Sheets integration →](https://www.taskade.com/integrations/google-sheets)

#### Actions

| Action | Properties |
| --- | --- |
| `googlesheets.addNewRow` — Insert Row | `spreadsheetId`, `sheetId`, `text` |
| `googlesheets.addNewRowV2` — Insert Row (v2) | `spreadsheetId`, `sheetId`, `fields` |
| `googlesheets.findRows` — Find Row(s) | `spreadsheetId`, `sheetId`, `rowsToReturn`, `ruleset` |
| `googlesheets.deleteRow` — Delete Row | `spreadsheetId`, `sheetId`, `rowId` |
| `googlesheets.updateRow` — Update Row | `spreadsheetId`, `sheetId`, `rowId`, `fields` |
| `googlesheets.findRowByNum` — Get Row by Row Number | `spreadsheetId`, `sheetId`, `rowNumber` |
| `clearRange` — Clear Range | `spreadsheetId`, `sheetId`, `range` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_row_found` — New Row (Scheduled) | `spreadsheetId`, `sheetId` |

### Google Docs

[View the Google Docs integration →](https://www.taskade.com/integrations/google-docs)

#### Actions

| Action | Properties |
| --- | --- |
| `googledocs.appendText` — Append Text | `documentId`, `text` |
| `googledocs.createDocument` — Create Document | `title`, `body` |
| `googledocs.findDocument` — Find Document | `name` |
| `googledocs.findDocuments` — Find Documents | `docsToReturn`, `noDocumentsFoundBehavior`, `ruleset` |

### Google Drive

[View the Google Drive integration →](https://www.taskade.com/integrations/google-drive)

#### Actions

| Action | Properties |
| --- | --- |
| `googledrive.searchFolderOrFile` — Search For Folder/File | `queryTerm`, `operator`, `query`, `type`, `folderId` |
| `googledrive.searchFolderOrFile.v2` — Search For Folder/File (v2) | `drive`, `folderId`, `queryTerm`, `operator`, `query`, `type` |
| `googledrive.moveFile` — Move File | `fileId`, `folderId` |
| `googledrive.addPermission` — Add Permissions | `fileId`, `userEmail`, `permissionName`, `sendNotificationEmail` |
| `googledrive.duplicateFile` — Duplicate File | `fileId`, `name`, `folderId` |
| `googledrive.duplicateFile.v2` — Copy File | `drive`, `folderId`, `fileId`, `name` |
| `googledrive.createNewTextFile` — Create New File | `fileName`, `text`, `fileType`, `folderId` |
| `googledrive.createNewTextFile.v2` — Create New File (v2) | `drive`, `folderId`, `fileName`, `text`, `fileType` |
| `googledrive.uploadFile` — Upload File | `drive`, `folderId`, `file`, `fileName` |
| `googledrive.createNewFolder` — Create New Folder | `folderName`, `folderId` |
| `googledrive.createNewFolder.v2` — Create New Folder (v2) | `drive`, `folderId`, `folderName` |
| `googledrive.sendToTrash` — Trash File | `fileId` |
| `googledrive.deleteFile` — Delete File | `fileId` |
| `googledrive.deletePermission` — Delete Permissions | `fileId`, `userEmail` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_folder` — New Folder (Scheduled) | `parentFolderId` |
| `new_folderV2` — New Folder (v2, Scheduled) | `drive`, `parentFolderId` |
| `new_file` — New File (Scheduled) | `parentFolderId` |
| `new_fileV2` — New File (v2, Scheduled) | `drive`, `parentFolderId` |

### Google Calendar

[View the Google Calendar integration →](https://www.taskade.com/integrations/google-calendar)

#### Actions

| Action | Properties |
| --- | --- |
| `googlecalendar.deleteEvent` — Delete Event | `calendarId`, `eventId` |
| `googlecalendar.createQuickEvent` — Create Quick Event | `calendarId`, `text`, `sendUpdates` |
| `googlecalendar.createEvent` — Create Event | `calendarId`, `title`, `startDateTime`, `endDateTime`, `location`, `description`, `sendUpdates` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_or_updated_event` — New or Updated Event (Scheduled) | `calendarId` |

## CRM & Sales

### HubSpot

[View the HubSpot integration →](https://www.taskade.com/integrations/hubspot)

#### Actions

| Action | Properties |
| --- | --- |
| `hubspot.createNewContact` — Create New Contact | `firstName`, `lastName`, `email`, `contactOwner`, `jobTitle`, `phoneNumber`, `lifecycleStage`, `leadStatus` |
| `hubspot.createNewDeal` — Create New Deal | `dealname`, `pipelineId`, `dealStageId`, `ownerId`, `dealType`, `amount`, `priority`, `closeDate` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_deal_created` — New Deal (Instant) | - |
| `new_contact_created` — New Contact (Instant) | - |
| `deal_stage_reached` — Deal Stage Reached (Instant) | `pipelineId`, `dealStageId` |

## Development & Project Management

### GitHub

[View the GitHub integration →](https://www.taskade.com/integrations/github)

#### Actions

| Action | Properties |
| --- | --- |
| `create_comment_on_issue` — Create Comment | `repository`, `issueNumber`, `comment` |
| `create_issue` — Create Issue | `repository`, `title`, `description` |
| `get_issue_information` — Get Issue Information | `repository`, `issueNumber` |
| `lock_issue` — Lock Issue | `repository`, `issueNumber`, `lockReason` |
| `unlock_issue` — Unlock Issue | `repository`, `issueNumber` |

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_pull_request` — New Pull Request (Instant) | `repository` |
| `new_star` — New Star (Instant) | `repository` |
| `new_issue` — New Issue (Instant) | `repository` |
| `new_push` — New Push (Instant) | `repository` |
| `new_release` — New Release (Instant) | `repository` |
| `new_issue_comment` — New Issue Comment (Instant) | `monitorType`, `organizationOrRepository` |

## Forms & Lead Generation

### Typeform

[View the Typeform integration →](https://www.taskade.com/integrations/typeform)

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_submission` — New Submission (Instant) | `form` |

### Google Forms

[View the Google Forms integration →](https://www.taskade.com/integrations/google-forms)

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_response` — New Response (Scheduled) | `form_id` |

### Webflow

[View the Webflow integration →](https://www.taskade.com/integrations/webflow)

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_form_submission` — New Form Submission (Instant) | `siteId`, `formId` |

### Calendly

[View the Calendly integration →](https://www.taskade.com/integrations/calendly)

#### Triggers

| Trigger | Properties |
| --- | --- |
| `invitee_created` — Any Event Scheduled (Instant) | `scope` |
| `invitee_cancelled` — Event Canceled (Instant) | `scope` |
| `invitee_created_for_event_type` — Event Scheduled for an Event Type (Instant) | `eventTypeUri` |

## Marketing & Email

### MailChimp

[View the MailChimp integration →](https://www.taskade.com/integrations/mailchimp)

#### Actions

| Action | Properties |
| --- | --- |
| `addMemberToList` — Add Contact | `firstName`, `lastName`, `email`, `listId`, `status` |

## Social Media & Publishing

### Facebook Pages

[View the Facebook Pages integration →](https://www.taskade.com/integrations/facebook)

#### Actions

| Action | Properties |
| --- | --- |
| `create_post` — Create Post | `page`, `message`, `link` |
| `create_photo_post` — Create Post with Image | `page`, `photo`, `caption` |

### X (Twitter)

[View the X (Twitter) integration →](https://www.taskade.com/integrations/twitter)

#### Actions

| Action | Properties |
| --- | --- |
| `create_reply` — Create Reply | `postId`, `text` |
| `create_post` — Create Post | `text` |

### LinkedIn

[View the LinkedIn integration →](https://www.taskade.com/integrations/linkedin)

#### Actions

| Action | Properties |
| --- | --- |
| `create_share_update` — Create Share Update | `text`, `visibility`, `link`, `linkTitle`, `linkDescription` |
| `create_company_update` — Create Company Update | `company`, `text`, `link`, `linkTitle`, `linkDescription` |

### WordPress

[View the WordPress integration →](https://www.taskade.com/integrations/wordpress)

#### Actions

| Action | Properties |
| --- | --- |
| `create_post` — Create Post | `type`, `title`, `content`, `slug`, `status` |

### YouTube

[View the YouTube integration →](https://www.taskade.com/integrations/youtube)

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_video` — New Video (Scheduled) | `channel_identifier` |
| `multiple_channels_trigger` — New Video (Scheduled) | `channelIdentifiers` |

### Reddit

[View the Reddit integration →](https://www.taskade.com/integrations/reddit)

#### Actions

| Action | Properties |
| --- | --- |
| `post-create` — Create Post | `subreddit`, `title`, `kind`, `link`, `text`, `nsfw`, `spoiler`, `sendReplies` |
| `post-get` — Get Post | `postId`, `subreddit` |

### RSS

#### Triggers

| Trigger | Properties |
| --- | --- |
| `new_item` — New Item In Feed (Scheduled) | `rssFeedUrl` |
| `multiple_feeds_trigger` — New Item In RSS Feeds (Scheduled) | `feedUrls` |

## SMS & Messaging

### Twilio

[View the Twilio integration →](https://www.taskade.com/integrations/twilio)

#### Actions

| Action | Properties |
| --- | --- |
| `send_sms` — Send SMS | `from`, `body`, `to` |

## Data Enrichment

### Apollo

[View the Apollo integration →](https://www.taskade.com/integrations/apollo)

#### Actions

| Action | Properties |
| --- | --- |
| `enrichUserInformation` — Enrich User Information | `email`, `linkedinUrl` |

## Technical Integrations

### HTTP

#### Actions

| Action | Properties |
| --- | --- |
| `http.sendRequest` — Send HTTP Request | `method`, `url`, `headers`, `queryParams`, `bodyType`, `body`, `responseType`, `responseSchema` |

## Control Actions & App Triggers

### App Triggers

* **Forms**: [AI Forms Documentation](https://www.taskade.com/learn/automation/forms-trigger)
* **Webhooks**: [Webhooks Documentation](https://www.taskade.com/learn/automation/webhook-trigger)
* **Agent Triggers**: built-in triggers that start from an agent conversation

### Control Actions

* **Delay**: stops the automation for a time, then continues
* **Branch**: sends the run down different paths ([Branch guide](https://www.taskade.com/learn/automation/branch-action))
* **Loop**: runs steps one time for each item in a list ([Loop guide](https://www.taskade.com/learn/automation/loop-action))
* **Filter Data**: lets the run continue only when the data meets a condition ([Filter Data guide](https://www.taskade.com/learn/automation/filter-data))

## Getting Started

For more about how to connect and use these integrations, read these pages:

1. [**Getting Started with Automation**](https://www.taskade.com/learn/automation): a guide for new users
2. [**AI Automation Collection**](https://www.taskade.com/learn/automation): all automation guides
3. [**Developer API**](../../apis-living-system-development/developers/api.md): build your own integrations

***

## Start with one prompt

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM with an AI agent:** [Build a CRM for my business that tracks every lead and deal, add an AI agent that tells me which deals need a follow-up, and email me that list every Monday morning.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+that+tracks+every+lead+and+deal%2C+add+an+AI+agent+that+tells+me+which+deals+need+a+follow-up%2C+and+email+me+that+list+every+Monday+morning.)
* **Invoice tracker:** [Build an invoice tracker with clients, amounts, due dates and payment status. Show overdue invoices and let me draft payment reminders.](https://www.taskade.com/create?prompt=Build+an+invoice+tracker+with+clients%2C+amounts%2C+due+dates+and+payment+status.+Show+overdue+invoices+and+let+me+draft+payment+reminders.)
* **Team task manager:** [Build a task manager for my team with tasks, owners, due dates and status. Show what is due this week and what is late.](https://www.taskade.com/create?prompt=Build+a+task+manager+for+my+team+with+tasks%2C+owners%2C+due+dates+and+status.+Show+what+is+due+this+week+and+what+is+late.)

## Clone a ready app

Clone a ready app from the Taskade App Factory, then connect your own integrations to it.

* [Client Portal](https://www.taskade.com/apps/all/client-portal-hvtxle0ywh5dqtt2): a shared page that keeps your clients up to date on invoices, project milestones and weekly status.
* [Invoice Generator](https://www.taskade.com/apps/all/invoice-generator-v71ywf2zs5bu9a5m): add line items, tax and a discount, see the total at once, and print the invoice or save it as a PDF.
* Browse more apps in the [Taskade App Factory](https://www.taskade.com/apps).

## Frequently asked questions

### Which integrations work on the Free plan?

The Free plan runs the built-in Taskade steps and the standard connectors, such as HTTP Request, RSS, Pushover and MCP Client. Premium integrations, such as Slack, Gmail and Google Sheets, need a paid plan.

### Which integrations need the Pro plan?

Some integrations, such as Figma, Attio and Pipedrive, need Pro and up. The step picker shows the plan badge on each action and trigger.

### How do I connect a service that is not on this page?

Add a **Send HTTP Request** step to call the API of the service. To start a flow from another service, use a **Webhook** trigger (Pro and up). To call the tools of an outside MCP server, add the [MCP Client](../genesis/mcp-connectors.md) step, which works on every plan.

### Where is the full list of integrations?

Open the step picker in the automation editor, or browse the [Taskade Integrations directory](https://www.taskade.com/integrations). This page lists popular integrations only.

## Related pages

* [Action & Trigger Reference](./actions.md): the actions and triggers of Taskade, with their properties
* [Supported Integrations](./integrations.md): the integrations that automations and AI agents can use
* [Advanced Automation Actions](./advanced-actions.md): loops, WhatsApp Business messages, HTTP response schemas and error handling
* [AI Forms](./ai-forms.md): forms that start an automation on each submission
* Help center: [Automation Actions](https://help.taskade.com/en/articles/8958470-automation-actions) and [Automation Triggers](https://help.taskade.com/en/articles/8958469-automation-triggers)
* Automation templates: [taskade.com/automate](https://www.taskade.com/automate)

***

_We add new integrations and features to this reference. For the newest changes, read the_ [_Changelog_](../../changelog/)_._

---

_Step-by-step guides on taskade.com/learn: [Automation Actions](https://www.taskade.com/learn/automation/actions), [Automation Triggers](https://www.taskade.com/learn/automation/triggers)._
