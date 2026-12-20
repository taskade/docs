---
description: >-
  Embed Taskade projects and Taskade Genesis apps on any site via iframe, set theme and size, and embed Google Docs, Figma, Loom, YouTube inside projects.
---

# Embed Taskade

Show your work where your readers already are. Copy one embed code from Taskade, paste it into your website, blog or help center, and the page shows your live project or app.

---

## Overview

You can embed a full Taskade project on your website or blog. When you change the project, your visitors **see the change at once**. You can also embed external content inside Taskade projects.

> **Taskade Genesis connection:** Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations. Taskade Genesis apps can be embedded on any website using iframe (a frame that shows one web page inside another). Published apps also support custom domains on Starter and up. See [Publish and Clone Your Apps](../community-and-sharing/publish-and-clone.md).

---

## Embed a Project

### Step-by-Step Tutorial

1. Open a project and switch to your desired project view
2. Click the **Share** button in the top-right corner
3. Select **Invite to project**, then the **< > Embed** tab
4. Click **Copy embed code**
5. Paste the embed code into your website or blog HTML
6. _(Optional)_ Customize the view, theme, dimensions, and footer visibility before you copy

### Embed Code Example

```html
<iframe
  width="100%"
  height="400px"
  scrolling="yes"
  frameborder="no"
  src="https://www.taskade.com/embed/YOUR_PROJECT_ID?as=list&share=view&view=YOUR_SHARE_TOKEN&theme=light"
></iframe>
```

The `src` URL ends with the query string `?as=list&share=view&view=YOUR_SHARE_TOKEN&theme=light`: `as` sets the view, `view` carries the share token, and `theme` sets light or dark.

Copy the real code from the **Embed** tab. It carries the share token of the project. If you regenerate or disable the invite link, copy the embed code again.

---

## Embed Settings

| Setting | Options | Description |
|---|---|---|
| **Embed view** | Any project view | The view that visitors see first |
| **Cover Image** | Banner, Background, None | Controls how the project cover displays |
| **Dimensions** | Width (%), Height (px) | Set iframe size (default: 100% width, 400 px height) |
| **Theme** | Light, Dark | Match your website's color scheme |
| **Allow edit** | On, Off | Off gives a View Only embed. On gives a View & Edit embed |
| **Hide footer** | On, Off | Toggle the Taskade footer bar |
| **Hide views** | On, Off | Hide the view switcher in the embed |
| **Hide copy** | On, Off | Hide the copy option in the embed |

Cover Image, Allow edit, Hide footer, Hide views, and Hide copy need a workspace on a paid plan.

---

## Supported Embed Sources (In Taskade)

You can embed external content inside Taskade projects using the Embed add-on:

| Platform | URL Pattern | Description |
|---|---|---|
| **Google Docs** | `docs.google.com/document/...` | Embed Google Documents |
| **Google Sheets** | `docs.google.com/spreadsheets/...` | Embed Google Spreadsheets |
| **Canva** | `design.canva.com/...` | Embed Canva designs |
| **Figma** | `figma.com/...` | Embed Figma designs and prototypes |
| **Loom** | `loom.com/share/...` | Embed Loom videos |
| **Vimeo** | `vimeo.com/...` | Embed Vimeo videos |
| **Wistia** | `wistia.com/...` | Embed Wistia videos |
| **YouTube** | `youtube.com/...` or `youtu.be/...` | Embed YouTube videos |
| **SoundCloud** | `soundcloud.com/...` | Embed SoundCloud audio tracks |
| **Spotify** | `open.spotify.com/embed/track/...` | Embed Spotify tracks |
| **Instagram** | `instagram.com/p/...` | Embed Instagram posts |
| **Typeform** | `typeform.com/...` | Embed Typeform forms |
| **Whimsical** | `whimsical.com/...` | Embed Whimsical boards |
| **InVision** | InVision embed URLs | Embed InVision prototypes |
| **PDF files** | Any `.pdf` URL | Embed PDF documents with viewer |
| **Markdown files** | Any `.md` URL | Embed Markdown with preview |
| **Any URL** | Any web URL | Embed as iframe with Open Graph metadata |

### How to Embed Content in a Project

| Method | Steps |
|---|---|
| **Add-on menu** | Click **+** next to a task → Select **Embed** → Paste URL |
| **Keyboard** | Press **Cmd + /** then **E** → Paste URL |
| **Slash command** | Type `/embed` → Paste URL |
| **Drag & drop** | Drag a file or link into the project editor |

---

## Embed Taskade Genesis Apps

Taskade Genesis apps can be embedded on any website:

| Method | How | Plan |
|---|---|---|
| **iframe embed** | Copy the embed code from the Publish settings | All plans |
| **Direct link** | Share the published app URL | All plans |
| **Custom domain** | Point your domain to the app (CNAME) | Starter and up |

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2026-05-03-embed-apps-anywhere.gif" alt="Outline of an app built with Taskade Genesis that changes its layout from phone width to tablet width to desktop width"><figcaption><p>The illustration shows one app layout at phone, tablet and desktop widths.</p></figcaption></figure>

---

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Meeting scheduler:** [Build a meeting scheduler where people pick a time from my open slots. Include an admin view of my upcoming meetings.](https://www.taskade.com/create?prompt=Build+a+meeting+scheduler+where+people+pick+a+time+from+my+open+slots.+Include+an+admin+view+of+my+upcoming+meetings.)
* **Salon booking app:** [Build a salon booking app. Save each booking, have an agent write a prep note for each one, and every evening at 6pm email me tomorrow's appointments.](https://www.taskade.com/create?prompt=Build+a+salon+booking+app.+Save+each+booking%2C+have+an+agent+write+a+prep+note+for+each+one%2C+and+every+evening+at+6pm+email+me+tomorrow%27s+appointments.)
* **Agency client portal:** [Build a client portal for my agency with clients, invoices and project milestones. Every Friday at 4pm, draft a weekly status update for each active client and ask me to approve it.](https://www.taskade.com/create?prompt=Build+a+client+portal+for+my+agency+with+clients%2C+invoices+and+project+milestones.+Every+Friday+at+4pm%2C+draft+a+weekly+status+update+for+each+active+client+and+ask+me+to+approve+it.)

After Taskade Genesis builds the app, publish it, then embed it or share its link.

---

## Clone a ready app

Clone an App Kit, publish your copy, then embed it on your website. Browse more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

* [Appointment Booking System](https://www.taskade.com/apps/all/appointment-booking-system-te01cx15e4tv558x)
* [Hair Salon Booking](https://www.taskade.com/apps/all/hair-salon-booking-en1vw7td42brzs79)

---

## Frequently asked questions

### Which embed settings need a paid plan?

Cover Image, Allow edit, Hide footer, Hide views and Hide copy need a workspace on a paid plan. The embed view, the size and the theme work on every plan.

### Can visitors edit an embedded Taskade project?

Yes, if you turn on **Allow edit** before you copy the embed code. With **Allow edit** off, the embed is View Only. **Allow edit** needs a workspace on a paid plan.

### Do I need new embed code after I change the invite link?

Yes. The embed code carries the share token of the project. If you regenerate or disable the invite link, copy the embed code again from the **Embed** tab.

### Can I put a Taskade Genesis app on my own domain?

Yes, on Starter and up. Starter includes up to 3 custom domains, Pro includes up to 10, and Business and up have no limit. See [Put Your App on Your Own Domain](../space-apps-guide/custom-domains.md).

---

## What's Next

| Guide | What You'll Learn |
|---|---|
| [Editing & Formatting](./editing-formatting.md) | Format and style your project content |
| [Markdown Support](./markdown.md) | Use Markdown in embedded projects |
| [Taskade for Teams](./teams.md) | Share embedded projects with teams |
| [Put Your App on Your Own Domain](../space-apps-guide/custom-domains.md) | Connect a custom domain to a Taskade Genesis app |
| [Getting Started with Taskade Genesis](../genesis/getting-started.md) | Build your first app from one prompt |
| [Embed Taskade (help center)](https://help.taskade.com/en/articles/8958448-embed-taskade) | The help center guide to embed codes |
| [Create an app on taskade.com](https://www.taskade.com/create) | Describe an app and Taskade Genesis builds it |

---

_Step-by-step guide on taskade.com/learn: [Embed Taskade](https://www.taskade.com/learn/projects/embed-taskade)._
