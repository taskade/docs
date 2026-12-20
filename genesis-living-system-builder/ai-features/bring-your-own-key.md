---
description: >-
  Run your AI agents, Taskade EVE app builds and automation AI steps on your own OpenAI, Anthropic or Google account, on the Pro plan and up.
---

# Bring Your Own Key (BYOK)

Bring your own key (BYOK) means that Taskade runs your AI work on your own AI provider account, such as OpenAI, Anthropic or Google. You connect the account with an API key: a secret code that the provider gives you for your account.

With a key, your AI agents, your Taskade EVE app builds and your automation AI steps run on your account, and your provider bills you for that AI use. Taskade adds a step fee of 10 credits for some steps. Keys from OpenAI, Anthropic and Google work on Pro and up. Keys from more providers need Business and up.

BYOK fits when your company must own the AI bill or the data path. For everything else, Taskade credits are simpler.

{% hint style="success" %}
**The short version.** Add your key under **Connections > AI Model Keys**. Then pick a model under **Your keys** in the model menu. If a key fails, Taskade credits can take over.
{% endhint %}

***

## Who can use BYOK

BYOK needs a paid plan. The plan of the workspace decides which providers you can add.

| Plan | Providers |
|------|-----------|
| **Pro and up** | OpenAI, Anthropic, Google Vertex AI, Google Gemini API |
| **Business and up** | All of the above, plus OpenRouter, Fireworks, xAI, Groq, Mistral, Together AI, DeepSeek, Z.ai, Moonshot AI, Alibaba Qwen, Cerebras, Azure OpenAI, Cloudflare Workers AI |

To compare the plans, read [Credits & Billing](../../account-management/credits-and-billing.md) or open the [pricing page](https://www.taskade.com/pricing).

***

## Set up your key

Before you start, get an API key from your AI provider. To add a key, you need the Owner or Admin role in the workspace.

1. Open the space that you want the key to cover.
2. Go to **Connections** and find **AI Model Keys**.
3. Click **Add an AI key**.
4. Under **Provider**, pick your AI provider.
5. Type a **Key name**, for example "Engineering key".
6. Paste your **API key**. For Google Vertex AI, paste the **Service account key (JSON)** instead: the key file of your Google Cloud service account. For Azure OpenAI, also type the **Resource name**. For Cloudflare Workers AI, also type the **Account ID**.
7. Click **Save key**. Taskade checks the key with the provider before it saves it.

Then use the key:

1. Open the model menu of a custom AI agent, a Taskade EVE chat or an automation AI step.
2. Pick a model under **Your keys**.

You are done when the key shows as **Active** under **AI Model Keys**, and the model that you picked shows under **Your keys**.

{% hint style="info" %}
**OpenRouter and Fireworks keys.** For these two providers, the model menu shows a curated set of models, not the full catalog of the provider.
{% endhint %}

***

## What a key runs

A key serves AI work on a model from the provider of that key.

| Surface | What runs on your key |
|---------|-----------------------|
| **Custom AI agents** | Agent chats on a model from the provider of your key |
| **Taskade EVE** | Builds and edits of your [Taskade Genesis](../genesis/README.md) apps in a Taskade EVE chat, on a model under **Your keys** |
| **Automations** | AI steps on a model under **Your keys** |

Public agent chats and **Ask an agent** automation steps use Taskade credits, unless the agent itself has a model under **Your keys**.

An agent on **Auto** can use a key of the space too, when **TSK-Auto** picks a model from the provider of that key. An automation AI step on **TSK-Auto** always uses Taskade credits. Read [TSK-1 Model Tiers](tsk-1-model-tiers.md).

***

## What it costs in Taskade

Your AI provider bills you for the model use. Taskade adds a step fee in credits for some steps.

| Step on your key | Credits in Taskade |
|------------------|--------------------|
| A Taskade EVE step | A step fee of 10 credits |
| An automation AI step | A step fee of 10 credits |
| An agent step | Included up to a monthly number of steps for your plan. After that, each step uses 10 credits. A daily cap also applies. |

**Settings > Usage** shows the agent steps on your key this month, out of the steps that your plan includes. Read [Credits & Billing](../../account-management/credits-and-billing.md) for how credits work.

***

## When a key fails

A key can fail, for example when the provider refuses it or the provider account runs out of funds. By default, Taskade credits then take over, and your work continues.

An Owner or Admin of the workspace can turn this off. In **AI Model Keys**, turn off **Use Taskade credits when a key fails**. Then a reply stops when the key fails, and Taskade shows that your key needs attention.

***

## Keep your key safe

Taskade stores each key encrypted. After you save a key, Taskade never shows it again. The list shows each key by its name. Its tooltip shows only the last four characters of the key, or the service account email for Google Vertex AI.

To replace a key, add a new key for the same provider. To remove a key, open the options menu on the row of the key and pick **Delete key**.

***

## FAQ

<details>

<summary>Which Taskade plans let me use my own AI key?</summary>

Pro and up, for OpenAI, Anthropic, Google Vertex AI and Google Gemini API keys. The other providers need Business and up. On Free and Starter, the **Add an AI key** button opens the upgrade page.

</details>

<details>

<summary>Do I still pay Taskade credits when I use my own key?</summary>

Yes, for some steps. Your AI provider bills you for the model use on your key. Taskade charges a step fee of 10 credits for a Taskade EVE step or an automation AI step on your key. Agent steps on your key are included up to a monthly number of steps for your plan, and then each step uses 10 credits.

</details>

<details>

<summary>Why does my agent or automation still use Taskade credits?</summary>

The model comes from a provider with no key, or an automation AI step is on **TSK-Auto**. Or the key failed, and Taskade credits took over. Pick a model under **Your keys**, and make sure that the key shows as **Active**.

</details>

<details>

<summary>Why can I not pick every OpenRouter or Fireworks model?</summary>

For an OpenRouter or Fireworks key, the model menu shows a curated set of models, not the full catalog of the provider.

</details>

<details>

<summary>Can someone read my key after I save it?</summary>

No. Taskade stores keys encrypted and never shows a key again after you save it.

</details>

***

## What's next

| Guide | What you learn |
|-------|----------------|
| [TSK-1 Model Tiers](tsk-1-model-tiers.md) | How TSK-Auto and the tiers pick a model when you do not use a key |
| [AI Agents Getting Started](ai-agents-getting-started.md) | Make your first agent and pick its model |
| [Credits & Billing](../../account-management/credits-and-billing.md) | How credits and step fees work |
| [Taskade pricing](https://www.taskade.com/pricing) | Which plan includes the providers that you need |

---

_Step-by-step guide on taskade.com/learn: [Bring Your Own AI Keys (BYOK)](https://www.taskade.com/learn/account/byok)._
