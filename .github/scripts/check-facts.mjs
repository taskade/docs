#!/usr/bin/env node
// Checks the docs for product facts that are known to be wrong or retired.
//
//   node .github/scripts/check-facts.mjs                 # every page
//   node .github/scripts/check-facts.mjs --base origin/main  # only pages changed since base
//   node .github/scripts/check-facts.mjs --self-test     # prove every rule can fail
//
// Dated changelog pages are history and are not checked. Their index pages are checked.
// Add `facts-ok` to a line to allow a legitimate mention.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const RULES = [
  {
    id: 'project-view-count',
    fix: 'Write "multiple project views", or list the views. Do not count them.',
    patterns: [
      /\b(\d+|five|six|seven|eight|nine|ten)\+?\s+(different |unique |project |powerful |flexible )?views\b/i,
      /\b\d+\s+completely different ways\b/i,
      /\bviewable\s+(\d+|five|six|seven|eight|nine|ten)\s+ways\b/i,
    ],
  },
  {
    id: 'tool-count',
    fix: 'Do not count built-in or MCP tools. Describe what the tools do. MCP clients list the current tools.',
    patterns: [/\b\d+\+?\s+(built-in|native|MCP|agent)\s+tools\b/i, /\*\*\d+\+?\s+tools\*\*/i],
  },
  {
    id: 'model-count',
    fix: 'Write "frontier models from top AI labs". Do not count models.',
    patterns: [/\b\d+\+\s+(frontier |AI |LLM )?models\b/i],
  },
  {
    id: 'sso-gate',
    fix: 'SSO/SAML is on Business, Max, and Enterprise. Only SCIM is Enterprise-only.',
    patterns: [
      /SSO\s*\/\s*SAML\s*\(Enterprise\)/i,
      /\bEnterprise SSO\b/,
      /\b(SSO|SAML)\b(?![^.\n|]*\bSCIM\b)[^.\n|]{0,40}\bEnterprise[- ]only\b/i,
      /Single Sign-On[^.\n]{0,20}\(available on Enterprise plans\)/i,
    ],
  },
  {
    id: 'free-credit-grant',
    fix: 'On Free, you earn free AI credits when you clone your first app, invite a teammate or refer a friend. Taskade grants no credits at signup.',
    patterns: [/welcome credits/i, /credits when you verify/i, /baseline allocation of AI credits/i],
  },
  {
    id: 'custom-domain-gate',
    fix: 'Custom domains are on Starter and up: up to 3 per workspace on Starter, up to 10 on Pro, and unlimited on Business and up.',
    patterns: [
      /custom domains? (are )?available on the \*\*Business/i,
      /\*\*Custom domain\*\*[^\n]*\|\s*Business\+\s*\|/i,
    ],
  },
  {
    id: 'multi-agent-gate',
    fix: 'Multi-agent teams are on Pro and up.',
    patterns: [/Multi-Agent Teams[^.\n]{0,40}Business\+/i],
  },
  {
    id: 'legal-name',
    fix: 'The company is TASKCADE INC. The brand is Taskade.',
    patterns: [/\bTaskade, Inc\b/, /\bTaskade Inc\./],
  },
  {
    id: 'review-credits',
    fix: 'Do not mention credits or rewards for reviews.',
    patterns: [/\breviews?\b[^.\n]{0,30}\b(earn|credits|rewards?)\b/i],
  },
  {
    id: 'agent-mcp-connectors',
    fix: 'Do not count MCP integrations. An automation calls any MCP server with the MCP Client step.',
    patterns: [
      /\b\d+\+?\s+(hosted )?MCP integrations\b/i,
      /Outbound to \d+\+? services/i,
      /\b\d+\+?\s+external services using (the )?(MCP|Model Context Protocol)\b/i,
    ],
  },
  {
    id: 'private-repo-link',
    fix: 'github.com/taskade/sdk is not public. Link the hosted MCP server or the API reference.',
    patterns: [/github\.com\/taskade\/sdk\b/],
  },
  {
    id: 'hosted-mcp-plan',
    fix: 'The hosted MCP server works on every plan, Free included, with a daily limit on tool calls (100 a day on Free).',
    patterns: [
      /\b(hosted|Taskade)\s+MCP\b[^\n]{0,120}\b(every paid plan|paid plans?\b)/i,
      /\bMCP access is part of every paid plan\b/i,
      /\bFree (plan|workspace) does not (appear|show) in `?list_spaces\b/i,
      /\b(MCP|list_spaces)\b[^\n]*\bworkspace must be on a paid (Taskade )?plan\b/i,
      /\byour paid workspaces\b/i,
      /\|\s*Hosted MCP server\s*\|\s*No\s*\|/i,
    ],
  },
  {
    id: 'agent-mcp-client',
    fix: 'A custom agent can call a connected MCP server with its MCP Client tool. Taskade EVE and automations can call one too.',
    patterns: [
      /\bagents? (do not|does not|cannot|can not) (call|connect to|reach) (an |any )?(outside |remote |external )?MCP servers?\b/i,
      /\bcustom agent cannot (call|connect|reach)\b[^.\n]{0,40}\bMCP\b/i,
      /\bno per-agent MCP connector\b/i,
      /\bCustom agent calls out alone\b/i,
      /\bagent that connects to an outside MCP server\b[^\n]*\bNot available\b/i,
    ],
  },
  {
    id: 'automation-create-labels',
    fix: 'In the Automations tab, the buttons are Generate, Templates, and Create. On a narrow window: New > Generate with AI. The AI writing step is Write with AI.',
    patterns: [
      /\b(Add|Start) from scratch\*{0,2}\s+(tile|button|option)\b/i,
      /\*\*(Add|Start) from scratch\*\*/i,
      /\bStart from scratch, or click\b/i,
      /\bAdd automation\W{0,8}(then click\W{0,4})?Generate With AI\b/i,
      /\bGenerate with AI\*{0,2}\s+(action|step)\b/i,
      /\bai\.generate`?\s*[—–-]+\s*Generate with AI\b/i,
      />\s*\*{0,2}Generate with AI\*{0,2}\s*>/i,
    ],
  },
  {
    id: 'file-to-text-label',
    fix: 'The automation action is "Turn a file into text" (`pdf.convertToText`).',
    patterns: [/\bConvert File to Text\b/i, /\bConvert PDF to text\*{0,2}\s*\(`pdf\.convertToText`\)/i],
  },
  {
    id: 'avatar-position',
    fix: 'The profile avatar is at the top-right of the page header.',
    patterns: [/\b(avatar|profile picture)\b[^.\n]{0,30}\bbottom[- ]left\b/i],
  },
  {
    id: 'search-semantic',
    fix: 'Workspace search matches your words. A project whose title holds your words ranks first. It does not search by meaning. All is the default tab.',
    patterns: [
      /\bTaskade search uses semantic\b/i,
      /\bSemantic Search\*{0,2}:\s*Find results by meaning\b/i,
      /\*\*Apps\*\* is the default tab\b/i,
    ],
  },
  {
    id: 'retired-ui-label',
    fix: 'This label is gone from the app. Write the label that the app shows now, for example "Create feed link" for the calendar feed.',
    patterns: [/\bGenerate API Token\b/i, /\bRun Agent Command\b/, /\bInstall Kit\b/],
  },
  {
    id: 'free-credit-earn',
    fix: 'Write: "On Free, you earn free AI credits when you clone your first app, invite a teammate or refer a friend. You can upgrade any time."',
    patterns: [/\breferrals and invites\b/i],
  },
  {
    id: 'plan-credit-amount',
    fix: 'Monthly AI credits: Starter 10,000, Pro 50,000, Business 150,000, Max 600,000, Enterprise 1,500,000.',
    patterns: [/\bMax\b[^\n]{0,80}\b400,000\b/, /\bEnterprise\b[^\n]{0,80}\b1,100,000\b/, /\b400,000 credits\b/i],
  },
  {
    id: 'credit-reset-cycle',
    fix: 'Monthly Credits reset each month on your billing date, on monthly and yearly plans.',
    patterns: [/\breset (on )?(each|every) billing cycle\b/i],
  },
  {
    id: 'model-menu-credit-cost',
    fix: 'The model menu shows no credit number. It marks the tiers that use more credits with "Uses more credits".',
    patterns: [
      /\bmodel (picker|menu|selector)\b[^.\n]{0,20}\bshows the (current )?(credit cost|price|cost)\b/i,
      /\blook at the model picker\b/i,
      /\b(row|model) shows its (credit cost|price|cost)\b/i,
    ],
  },
  {
    id: 'public-graphql-api',
    fix: 'Taskade has no public GraphQL API. The public APIs are REST API v1 and the Action API v2.',
    patterns: [
      /\bREST (APIs? )?(and|or|&|\/) GraphQL\b/i,
      /(?<!\b(no|not a|without a|without any|not (have|offer|expose|provide) (a|any)) (public )?)\bGraphQL (API|endpoint|schema|server)s?\b/i,
    ],
  },
  {
    id: 'approval-reject-default',
    fix: 'A rejection stops the run only by default. With **If they reject** set to **Go on to the next step**, the run continues, and a Branch step can act on the answer.',
    patterns: [/\bA rejection stops the run\b(?!\s+(only )?by default)/],
  },
];

const SKIP_DIRS = new Set(['.git', '.gitbook', 'node_modules']);
// Dated release notes: changelog/<year>/... and updates-and-timeline/changelog-<year>/<month>/<day>.md.
// Index pages (README.md) and undated pages such as upcoming-changes.md are checked.
const DATED_PAGE = /^(changelog|updates-and-timeline)\/.+\/(?!README\.md$)[^/]+\.md$/;

function isChecked(path) {
  if (!(path.endsWith('.md') || path === 'llms.txt')) return false;
  if (path.startsWith('.github/') || DATED_PAGE.test(path)) return false;
  return !path.split('/').some((part) => SKIP_DIRS.has(part));
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name) || name === '.github') continue;
    const full = dir === '.' ? name : join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (isChecked(full)) out.push(full);
  }
  return out;
}

function changedFiles(base) {
  const out = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', `${base}...HEAD`], {
    encoding: 'utf8',
  });
  return out.split('\n').filter((p) => p && isChecked(p) && existsSync(p));
}

function scan(text) {
  const hits = [];
  text.split('\n').forEach((line, i) => {
    if (line.includes('facts-ok')) return;
    for (const rule of RULES) {
      for (const re of rule.patterns) {
        const m = line.match(re);
        if (m) {
          hits.push({ line: i + 1, rule, match: m[0] });
          break;
        }
      }
    }
  });
  return hits;
}

function selfTest() {
  const bad = [
    'Every project supports 9 different views.',
    'Projects are viewable 8 ways.',
    'The server exposes **18 tools** today.',
    'Agents run on 15+ frontier models.',
    '### SSO / SAML (Enterprise)',
    'SAML is an Enterprise-only feature.',
    'Your welcome credits cover one build.',
    'Custom domains are available on the **Business plan and above**.',
    '| **Custom domain** | Point your domain | Business+ |',
    'Multi-Agent Teams are available on Business+ plans.',
    'Taskade, Inc. owns the brand.',
    'Leave reviews to earn free credits!',
    'Taskade includes **31 hosted MCP integrations**.',
    'See https://github.com/taskade/sdk for the client.',
    'MCP access is part of every paid plan. A workspace on the Free plan does not appear in `list_spaces`.',
    'Use the [hosted Taskade MCP](genesis-app-mcp.md) at `https://www.taskade.com/mcp` (paid plans).',
    '| Hosted MCP (`https://www.taskade.com/mcp`), every paid plan | `Authorization: Bearer` header |',
    'Add `https://www.taskade.com/mcp` to your MCP client. The workspace must be on a paid plan (Starter and above).',
    'You are done when the client calls `list_spaces` and shows your paid workspaces.',
    '| Hosted MCP server | No | Yes |',
    'AI agents do not call outside MCP servers on their own.',
    '- In production, a custom agent cannot call an outside MCP server directly.',
    '**An agent cannot reach an MCP server on its own.** Taskade has no per-agent MCP connector settings on any plan.',
    '| Custom agent calls out alone | A custom agent calls a remote MCP server with no automation | Not available in production |',
    'Select the **Add from scratch** tile.',
    'Select the Start from scratch tile.',
    'Start from scratch, or click **Create with AI** and describe the flow.',
    '2. Click **Add automation** → **Generate With AI**.',
    'Click **Add automation**, then click **Generate With AI**.',
    'Task Completed > Generate with AI > Append Text',
    'Add a **Generate with AI** action after the trigger.',
    '| **Convert File to Text** (`pdf.convertToText`) | Converts PDF content to plain text |',
    '3. **Action:** Convert PDF to text (`pdf.convertToText`)',
    'Click your avatar (bottom-left) > Settings > Profile.',
    'Click your profile picture in the bottom-left corner.',
    '* **🧠 Semantic Search**: Find results by meaning, not only by exact keywords',
    'Taskade search uses semantic matching.',
    'Select Calendar Feed ➡ Generate API Token.',
    'Pick the **Run Agent Command** action.',
    'Click Install Kit and choose a workspace.',
    'Each tab above the results shows one type of content. **Apps** is the default tab.',
    'A Free workspace starts with 0 AI credits. On Free, you earn free AI credits with referrals and invites.',
    '| **Free** | $0 | 0 (earn credits with referrals and invites) |',
    '| **Max** | $100/mo billed annually, or $200 monthly | 400,000 |',
    '| Enterprise | 1,100,000 | Organization-wide deployments |',
    '| **Max** | Heavy AI use | Unlimited | 400,000 credits/mo |',
    'Paid plans include Monthly Credits. Monthly Credits reset on each billing cycle.',
    'The Monthly Credits of a paid plan reset each billing cycle.',
    '* The model picker shows the current credit cost of each model before you select it.',
    'For the current cost of each request, look at the model picker in the app.',
    '| You prefer one model | One model from **All Models**. Each row shows its credit cost and its plan badge. |',
    'The REST and GraphQL APIs give you **only the data**.',
    'Query your workspace with the Taskade GraphQL API.',
    'Taskade does have a public GraphQL API.',
    'The run waits until a teammate approves or rejects it. A rejection stops the run.',
  ];
  const good = [
    'Taskade offers multiple project views.',
    'Connect 100+ integrations.',
    'SSO/SAML is on Business and up. SCIM is Enterprise-only.',
    'SSO/SAML is on Business and up, SCIM is on Enterprise only.',
    'SAML setup is Enterprise-only.'.replace('Enterprise-only', 'on Business and up'),
    'Custom domains are on Starter and up.',
    'Multi-Agent Teams are available on Pro plans and up.',
    'TASKCADE INC.',
    'Every project supports 9 different views. facts-ok',
    'The hosted MCP server works on every plan, Free included, with a daily limit on tool calls (100 a day on Free).',
    'Use the [hosted Taskade MCP](genesis-app-mcp.md) at `https://www.taskade.com/mcp` (every plan, Free included).',
    '| Hosted MCP (`https://www.taskade.com/mcp`), every plan | `Authorization: Bearer` header |',
    'Add `https://www.taskade.com/mcp` to your MCP client. It works on every plan, Free included, with a daily limit on tool calls.',
    'You are done when the client calls `list_spaces` and shows your workspaces.',
    '| Hosted MCP server | Yes, 100 tool calls a day | Yes |',
    'Premium integrations, for example Slack, Gmail, and Notion, need a paid plan.',
    'For premium integrations, the workspace must be on a paid plan.',
    'Outbound MCP runs in an automation, in Taskade EVE chat, or in a custom agent with its MCP Client tool.',
    '- A custom agent can call a server from the **MCP servers** tab with its **MCP Client** tool.',
    '| Custom agent calls out | A custom agent uses its **MCP Client** tool | Every plan |',
    'You can also [start from scratch](https://www.taskade.com/create).',
    'Click **Create** to start from a blank automation, or click **Generate** and describe the flow.',
    '2. Click **Generate**. On a narrow window, click **New** → **Generate with AI**.',
    'Choose **New app → Generate with AI** in your workspace.',
    'If the list is empty, click **Create automation**, then the **Generate With AI** tile.',
    'Task Completed > Write with AI > Append Text',
    '| **Turn a file into text** (`pdf.convertToText`) | Converts PDF content to plain text |',
    '| `popup.position` | `bottom-right`, `bottom-left`, `top-right`, `top-left` | Places launcher modes |',
    'Click your avatar (top-right) > Settings > Profile.',
    '* **🧠 Ranked Results**: A project whose title holds your words ranks first',
    'Semantic HTML: use a correct heading structure and landmarks.',
    'Select Calendar Feed ➡ **Create feed link**.',
    '| **Run an agent command** | Run a custom command of another agent |',
    'Each tab above the results shows one type of content. **All** is the default tab.',
    'On Free, you earn free AI credits when you clone your first app, invite a teammate or refer a friend. You can upgrade any time.',
    '| **Free** | $0 | Earned: clone your first app, invite a teammate, refer a friend |',
    '| **Max** | $100/mo billed annually, or $200 monthly | 600,000 |',
    '| Enterprise | 1,500,000 | Organization-wide deployments |',
    'Max allows 320,000 AI requests a day.',
    'Monthly Credits reset each month on your billing date, on monthly and yearly plans.',
    'Downgrades take effect at the end of your current billing cycle.',
    '* The model menu shows no credit number. It marks the tiers that use more credits with **Uses more credits**.',
    'REST API v1 and the Action API v2 give you **only the data**. Taskade has no public GraphQL API.',
    'Taskade does not have a public GraphQL API.',
    'Taskade does not offer a GraphQL endpoint.',
    'They have no documented live-subscription client, GraphQL subscription, or WebSocket live-query layer.',
    'By default, the run stops at a rejection.',
    'A rejection stops the run by default. Set **If they reject** to **Go on to the next step** to continue.',
    'A rejection stops the run only by default. With **If they reject** set to **Go on to the next step**, the run continues, and a Branch step can act on the answer.',
    '| You prefer one model | One model from **All Models**. Each row shows its plan badge, if it has one. |',
  ];
  let ok = true;
  const fired = new Set();
  for (const s of bad) {
    const h = scan(s);
    if (h.length === 0) {
      console.error(`self-test: no rule fired for: ${s}`);
      ok = false;
    }
    h.forEach((x) => fired.add(x.rule.id));
  }
  for (const s of good) {
    const h = scan(s);
    if (h.length > 0) {
      console.error(`self-test: rule ${h[0].rule.id} fired on a correct line: ${s}`);
      ok = false;
    }
  }
  for (const rule of RULES) {
    if (!fired.has(rule.id)) {
      console.error(`self-test: rule ${rule.id} has no failing sample`);
      ok = false;
    }
  }
  console.log(ok ? `self-test passed (${RULES.length} rules)` : 'self-test failed');
  process.exit(ok ? 0 : 1);
}

const args = process.argv.slice(2);
if (args.includes('--self-test')) selfTest();
const baseIdx = args.indexOf('--base');
const files = baseIdx >= 0 ? changedFiles(args[baseIdx + 1]) : walk('.');

let total = 0;
for (const file of files) {
  for (const hit of scan(readFileSync(file, 'utf8'))) {
    total += 1;
    console.log(`${file}:${hit.line}  [${hit.rule.id}] "${hit.match}"  ${hit.rule.fix}`);
    if (process.env.GITHUB_ACTIONS) {
      console.log(`::error file=${file},line=${hit.line}::[${hit.rule.id}] ${hit.rule.fix}`);
    }
  }
}
console.log(`${files.length} files checked, ${total} problems`);
process.exit(total > 0 ? 1 : 0);
