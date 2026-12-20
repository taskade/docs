#!/usr/bin/env node
// Twin page drift check for docs.taskade.com.
//
// Many pages in this repository have a "twin" on taskade.com: a developer page
// at taskade.com/docs or a help article at taskade.com/learn. The last line of
// such a page names the twin:
//
//   _This page is also published at [taskade.com/docs/x/y](https://www.taskade.com/docs/x/y)._
//   _Step-by-step guide on taskade.com/learn: [Title](https://www.taskade.com/learn/x/y)._
//   _Step-by-step guides on taskade.com/learn: [A](https://...), [B](https://...)._
//
// taskade.com serves a Markdown copy of each twin at its URL plus ".md".
// .github/twins.lock.json records two things for each copy, at the time a person
// last checked the GitBook page against it:
//
//   sha256  the SHA-256 of the article body. The body is the copy without its header
//           block (the H1, "Read on taskade.com", "Build your own app", the summary,
//           and the Source, Section, Updated, and "Index of all pages" lines), without
//           any "- Updated:" line, and with whitespace normalized.
//   facts   the fact tokens of the body: numbers with a unit, ranges with a unit
//           (2-5 minutes, 5-minute), plan gates, plan numbers, the cells of a plan table,
//           **bold UI labels**, UI paths (A → B) in bold or in link text, and
//           `backticked names`. The check ignores fenced code blocks, images, link
//           targets, and each bare URL (a URL that is not in inline code). A URL in
//           inline code is a name that a reader copies, for example an API base URL,
//           so it is a fact token. An ISO date in inline code reads as <date>, and a
//           calendar year is not a quantity: an example date is not a product fact.
//
// A twin with a new hash but the same fact tokens changed its wording only. The
// check counts it and does not report it as drift. A twin with changed fact tokens
// is drift: the report prints the added and removed tokens for that twin.
//
// Usage:
//   node .github/scripts/check-twins.mjs --offline
//       footers and lock agree (no network). Pull requests run this.
//   node .github/scripts/check-twins.mjs
//       fetch each twin and report the twins whose fact tokens changed
//   node .github/scripts/check-twins.mjs --update
//       add new twins to the lock and drop removed ones. Keep every other entry.
//   node .github/scripts/check-twins.mjs --update <twin-url> [<twin-url>...]
//       also record the current hash and fact tokens of the named twins.
//       Run it after you bring a page up to date with its twin.
//   node .github/scripts/check-twins.mjs --update --all
//       record the current hash and fact tokens of every twin
//   add --report <file> to write the Markdown report to a file
//
// Exit codes: 0 no drift (wording-only changes included), 1 a footer or lock problem
// (or a crash), 2 a twin could not be fetched, 3 drift (fact tokens changed, or a twin
// returns 404, redirects to a new URL, or is not in the lock).

import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, realpathSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const LOCK = join(ROOT, '.github/twins.lock.json');
const SKIP_DIRS = new Set(['.git', '.gitbook', '.github', 'node_modules']);
const DATED_PAGE = /^(changelog|updates-and-timeline)\/.+\/(?!README\.md$)[^/]+\.md$/;
const TWIN_URL = 'https://www\\.taskade\\.com/(?:docs|learn)/[a-z0-9][a-z0-9/_-]*[a-z0-9]';
const LINK = `\\[[^\\]\\n]+\\]\\((${TWIN_URL})\\)`;
const FOOTER_START = /^_(This page is also published at |Step-by-step guides? on taskade\.com\/learn: )/;
const FOOTER_DOCS = new RegExp(`^_This page is also published at ${LINK}\\._$`);
const FOOTER_LEARN_ONE = new RegExp(`^_Step-by-step guide on taskade\\.com/learn: ${LINK}\\._$`);
const FOOTER_LEARN_MANY = new RegExp(`^_Step-by-step guides on taskade\\.com/learn: ${LINK}(?:, ${LINK}){1,2}\\._$`);
const USER_AGENT = 'taskade-docs-twin-check (+https://github.com/taskade/docs)';
const MAX_TOKENS_SHOWN = 40;
const MAX_REPORT = 60_000; // a GitHub issue body holds 65,536 characters

// ---------------------------------------------------------------------------
// Article body and fact tokens. The exports let a one-off script compare a twin
// with its GitBook page.

// Lines of the template header that taskade.com puts under the H1 of each copy.
const HEADER_LINE = /^(Read on taskade\.com:|Build your own app\b[^:]*:|- (Source|Section|Updated|Index of all pages):)/;

/** The article body of a taskade.com Markdown copy, normalized for the digest. */
export function articleBody(text) {
  let lines = text.replace(/\r\n?/g, '\n').split('\n');
  const h1 = lines.findIndex((line) => line.trim() !== '');
  if (h1 !== -1 && /^# /.test(lines[h1])) {
    // The header ends at the last template line. The summary (a quote) comes before
    // the Source line. A quote after it is part of the body, for example a TL;DR.
    let end = h1;
    let metaSeen = false;
    for (let i = h1 + 1; i < lines.length; i += 1) {
      const line = lines[i].trim();
      if (HEADER_LINE.test(line)) {
        end = i;
        metaSeen ||= line.startsWith('- ');
      } else if (line !== '' && !(line.startsWith('>') && !metaSeen)) {
        break;
      }
    }
    lines = lines.slice(end + 1);
  }
  return lines
    .filter((line) => !/^\s*- Updated:/.test(line))
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function digest(body) {
  return createHash('sha256').update(body).digest('hex');
}

const PLAN = 'Free|Starter|Pro|Business|Max|Enterprise';
const NUMBER = String.raw`\$?\d+(?:,\d{3})*(?:\.\d+)?`;
const UNIT = [
  '%', 'KB', 'MB', 'GB', 'TB', 'ms', 'px', 'k', 'million', 'billion',
  'seconds?', 'minutes?', 'hours?', 'days?', 'weeks?', 'months?', 'years?',
  'credits?', 'requests?', '(?:tool )?calls?', 'members?', 'seats?', 'users?', 'people',
  'characters?', 'tokens?', 'files?', 'projects?', 'agents?', 'apps?', 'workspaces?',
  'automation runs?', 'automations?', 'runs?', 'items?', 'rows?', 'tasks?', 'steps?', 'levels?', 'domains?',
  'times', 'attempts?', 'retries', 'records?', 'fields?', 'versions?', 'pages?', 'events?',
  'emails?', 'messages?', 'subtasks?', 'blocks?', 'columns?', 'keys?', 'webhooks?',
].join('|');
const PER = 'second|minute|hour|day|week|month|year|seat|member|user|workspace|app|request|run';
const PER_PART = String.raw`(?:[ \u00a0]?(?:per|a|each|every|/)[ \u00a0]?(${PER})s?\b)?`;
// A range keeps both ends: "2-5 minutes" and "1 to 5 minutes" give "2-5 minutes" and "1-5 minutes".
const NUM_RANGE = new RegExp(
  String.raw`(?<![\w.$/#-])(${NUMBER})(?:[ \u00a0]?[-\u2013\u2014][ \u00a0]?|[ \u00a0]to[ \u00a0])(${NUMBER})(?![\d-])[ \u00a0]?(${UNIT})(?![\w-])` + PER_PART,
  'gi',
);
// A hyphen can join a number and its unit: "5-minute window" gives "5 minute".
const NUM_UNIT = new RegExp(
  String.raw`(?<![\w.$/#-])(${NUMBER})(?:-(?=(?:${UNIT})(?![\w-]))|(?![\d-]))(?:[ \u00a0]?(${UNIT})(?![\w-]))?` + PER_PART,
  'gi',
);
// "the 2026 automation landscape": a calendar year in front of a unit word is not a quantity.
const YEAR = /^20[23]\d$/;
// An ISO date, a date with a time, or a year and month, in inline code: `[due:: 2026-12-20]`, `Uploads/2026-11`.
const ISO_DATE = /(?<![\w-])(?:19|20)\d{2}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01])(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?)?(?![\w-])/g;
const PLAN_GATE = new RegExp(
  String.raw`\b(${PLAN})\b(?: plans?)? (?:and|or) (?:up|above|higher|later|a higher plan|any higher plan)\b`,
  'g',
);
const PLAN_ONLY = new RegExp(String.raw`\b(${PLAN})\b(?: plans?)? only\b`, 'g');
const PLAN_LIST = new RegExp(
  String.raw`\b(?:on|in|for) (?:the )?((?:${PLAN})(?:(?:,| and| or|, and|, or) (?:${PLAN})\b)+)`,
  'g',
);
const PLAN_NUMBER = new RegExp(String.raw`\b(${PLAN})(?: plan)?:? (${NUMBER})(?![\d-])`, 'g');
const NUMBER_ON_PLAN = new RegExp(String.raw`(?<![\w.$/#-])(${NUMBER}) (?:on|for) (?:the )?(${PLAN})\b`, 'g');
const ARROW = /\s*(?:→|->|›|>)\s*/g;
const CALLOUT_LABEL = /^(TL;DR|Note|Tip|Warning|Important|Example|Page type|Answer|Q|A|Step \d+|Option \d+|Why|Result)\b/i;

function cleanLabel(raw) {
  return raw
    .replace(/\\([*_`])/g, '$1')
    .replace(/[[\]]/g, '')
    .replace(ARROW, ' → ')
    .replace(/\s+/g, ' ')
    .trim();
}

// A UI label starts with a capital letter and is short. Bold emphasis in a sentence
// ("**only once**"), an inline heading ("**Note:**"), and a FAQ question are not labels.
// A bold number is already a number token. A UI path (A → B → C) is a label when each
// of its parts is short.
function isUiLabel(label) {
  if (!label) return false;
  const parts = label.split(' → ');
  if (parts.length > 6 || parts.some((part) => !part || part.length > 60 || part.split(' ').length > 5)) return false;
  if (/[:?!]$/.test(label) || CALLOUT_LABEL.test(label)) return false;
  if (new RegExp(PLAN_GATE.source).test(label) || new RegExp(PLAN_ONLY.source).test(label)) return false; // a plan gate token
  return /^[A-Z]/.test(label) || label.includes('→');
}

function addNumber(facts, number, unit = '', per = '') {
  let token = number.replace(/,/g, '').replace(/\s+/g, '');
  if (unit) token += unit === '%' ? '%' : ` ${/^[KMGT]B$/i.test(unit) ? unit.toUpperCase() : unit.toLowerCase()}`;
  if (per) token += ` per ${per.toLowerCase()}`;
  facts.add(token);
}

const PLAN_CELL = new RegExp(`^(${PLAN})$`);
const SHORT_CELL = 25;

function planTableCells(text) {
  const cells = [];
  let table = [];
  const flush = () => {
    if (table.length >= 3 && table[1].every((cell) => /^:?-{3,}:?$/.test(cell))) {
      const [head, , ...body] = table;
      const planColumns = head.map((cell, i) => (i > 0 && PLAN_CELL.test(cell) ? i : -1)).filter((i) => i > 0);
      for (const row of body) {
        const pairs =
          planColumns.length >= 2
            ? planColumns.map((i) => [head[i], row[0], row[i]])
            : PLAN_CELL.test(row[0] ?? '')
              ? row.slice(1).map((value, i) => [row[0], head[i + 1], value])
              : [];
        for (const [plan, label, value] of pairs) {
          if (label && value && label.length <= 60 && value.length <= SHORT_CELL) cells.push([plan, label, value]);
        }
      }
    }
    table = [];
  };
  for (const line of text.split('\n')) {
    const row = line.trim();
    if (row.startsWith('|')) table.push(row.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()));
    else flush();
  }
  flush();
  return cells;
}

/** The sorted fact tokens of a Markdown body (a taskade.com copy or a GitBook page). */
export function factTokens(markdown) {
  const facts = new Set();
  const prose = [];
  let fence = null;
  for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = null;
      continue;
    }
    if (!fence) prose.push(line);
  }
  let text = prose
    .join('\n')
    .replace(/{%[\s\S]*?%}/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');

  text = text.replace(/`([^`\n]+)`/g, (_, code) => {
    const name = code.trim();
    // A long snippet is example text. A URL is a name at any length.
    const short = name.length <= 60 || /^https?:\/\/\S+$/.test(name);
    if (short && /[A-Za-z0-9]/.test(name)) facts.add(`\`${name.replace(ISO_DATE, '<date>')}\``);
    return ' ';
  });

  text = text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>\n]+>/g, ' ')
    .replace(/https?:\/\/[^\s)|]+/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/&nbsp;|\u00a0/g, ' ');

  // A UI path in bold, split over several bold runs: **Publish** → **Manual Updates**.
  text = text.replace(/\*\*\s*(?:→|->|›)\s*\*\*/g, ' → ');
  for (const match of text.matchAll(/\*\*([^*\n]+?)\*\*/g)) {
    const label = cleanLabel(match[1]).replace(/[.,;]+$/, '');
    if (isUiLabel(label)) facts.add(`**${label}**`);
  }
  // A UI path as link text: [Settings → Usage](...).
  for (const match of text.matchAll(/\[([^\]\n]*→[^\]\n]*)\]/g)) {
    const label = cleanLabel(match[1].replace(/\*\*/g, ''));
    if (isUiLabel(label)) facts.add(`**${label}**`);
  }

  const plain = text.replace(/\*\*|__/g, '').replace(/[ \t]*\|[ \t]*/g, ' | ');
  for (const match of plain.matchAll(PLAN_GATE)) facts.add(`${match[1]} and up`);
  for (const match of plain.matchAll(PLAN_ONLY)) facts.add(`${match[1]} only`);
  for (const match of plain.matchAll(PLAN_LIST)) {
    facts.add(`plans: ${match[1].match(new RegExp(`\\b(?:${PLAN})\\b`, 'g')).join(', ')}`);
  }
  for (const match of plain.matchAll(PLAN_NUMBER)) facts.add(`${match[1]} ${match[2].replace(/,/g, '')}`);
  for (const match of plain.matchAll(NUMBER_ON_PLAN)) facts.add(`${match[2]} ${match[1].replace(/,/g, '')}`);
  // A plan table: plans in the header row or in the first column.
  // | | Free | Starter |      gives "Starter · Workspace members: Up to 3"
  // | Members | 2 | Up to 3 |
  for (const [plan, label, value] of planTableCells(plain)) facts.add(`${plan} · ${cleanLabel(label)}: ${cleanLabel(value)}`);
  const numbers = plain.replace(NUM_RANGE, (_, from, to, unit, per) => {
    addNumber(facts, `${from}-${to}`, unit, per);
    return ' ';
  });
  for (const match of numbers.matchAll(NUM_UNIT)) {
    const [, number, unit, per] = match;
    if (YEAR.test(number) && !per) continue;
    if (unit || per || number.startsWith('$')) addNumber(facts, number, unit, per);
  }
  // Sort by code point. The order then does not depend on the locale data of the Node.js build.
  return [...facts].sort();
}

// ---------------------------------------------------------------------------

function listPages(dir = ROOT) {
  const pages = [];
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      pages.push(...listPages(full));
    } else if (name.endsWith('.md')) {
      const path = relative(ROOT, full);
      if (!DATED_PAGE.test(path)) pages.push(path);
    }
  }
  return pages.sort();
}

// Returns { twins: Map<url, page[]>, errors: string[] }.
export function readFooters() {
  const twins = new Map();
  const errors = [];
  for (const page of listPages()) {
    const lines = readFileSync(join(ROOT, page), 'utf8').trimEnd().split('\n');
    const footers = lines.map((line, i) => [line.trim(), i]).filter(([line]) => FOOTER_START.test(line));
    if (footers.length === 0) continue;
    if (footers.length > 1) errors.push(`${page}: more than one twin footer`);
    const [line, index] = footers[footers.length - 1];
    if (index !== lines.length - 1) errors.push(`${page}:${index + 1}: the twin footer must be the last line`);
    if (!(FOOTER_DOCS.test(line) || FOOTER_LEARN_ONE.test(line) || FOOTER_LEARN_MANY.test(line))) {
      errors.push(`${page}:${index + 1}: twin footer does not match the format in .github/scripts/check-twins.mjs`);
      continue;
    }
    for (const match of line.matchAll(new RegExp(LINK, 'g'))) {
      const url = match[1];
      if (!twins.has(url)) twins.set(url, []);
      twins.get(url).push(page);
    }
  }
  return { twins, errors };
}

function readLock() {
  try {
    return JSON.parse(readFileSync(LOCK, 'utf8'));
  } catch {
    return {};
  }
}

export async function fetchCopy(url) {
  let last = '';
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(`${url}.md`, {
        headers: { 'user-agent': USER_AGENT },
        redirect: 'follow',
        signal: AbortSignal.timeout(20_000),
      });
      if (res.status === 404) return { status: 404 };
      const type = res.headers.get('content-type') ?? '';
      if (res.ok && type.startsWith('text/markdown')) {
        const text = await res.text();
        const body = articleBody(text);
        const finalUrl = res.url.replace(/\.md$/, '');
        return {
          status: 200,
          sha256: digest(body),
          facts: factTokens(body),
          movedTo: res.redirected && finalUrl !== url ? finalUrl : null,
          text,
        };
      }
      last = res.ok ? `unexpected content-type ${type || '(none)'}` : `HTTP ${res.status}`;
    } catch (error) {
      last = String(error?.cause?.code ?? error?.message ?? error);
    }
    await new Promise((done) => setTimeout(done, 1500 * attempt));
  }
  return { status: 0, error: last };
}

export async function fetchAll(urls) {
  const results = new Map();
  const queue = [...urls];
  async function worker() {
    while (queue.length > 0) {
      const url = queue.shift();
      results.set(url, await fetchCopy(url));
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  return results;
}

function pageLinks(pages) {
  return pages.map((page) => `[\`${page}\`](https://github.com/taskade/docs/blob/main/${page})`).join(', ');
}

function twinLink(url) {
  return `[${url.replace('https://www.', '')}](${url})`;
}

function tokenList(tokens) {
  const shown = tokens.slice(0, MAX_TOKENS_SHOWN).join(' · ');
  return tokens.length > MAX_TOKENS_SHOWN ? `${shown} · and ${tokens.length - MAX_TOKENS_SHOWN} more` : shown;
}

function emit(report, { toFile = true } = {}) {
  console.log(report);
  if (reportFile && toFile) {
    const body =
      report.length > MAX_REPORT
        ? `${report.slice(0, MAX_REPORT)}\n\n_The report is too long for an issue. Read the rest in the log of the workflow run._`
        : report;
    writeFileSync(reportFile, `${body}\n`);
  }
  if (process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`, { flag: 'a' });
}

const args = process.argv.slice(2);
const mode = args.includes('--update') ? 'update' : args.includes('--offline') ? 'offline' : 'check';
const reportIndex = args.indexOf('--report');
const reportFile = reportIndex === -1 ? null : args[reportIndex + 1];
const acceptAll = args.includes('--all');
const accepted = new Set(args.filter((arg) => arg.startsWith('https://')));

async function main() {
  const { twins, errors } = readFooters();
  const lock = readLock();
  const urls = [...twins.keys()].sort();

  if (mode === 'offline') {
    for (const url of urls) {
      if (!lock[url]) errors.push(`${url}: in a footer but not in .github/twins.lock.json (run with --update)`);
    }
    for (const url of Object.keys(lock)) {
      if (!twins.has(url)) errors.push(`${url}: in .github/twins.lock.json but in no footer (run with --update)`);
    }
    for (const url of accepted) {
      if (!twins.has(url)) errors.push(`${url}: named on the command line but in no footer`);
    }
    if (errors.length > 0) {
      emit(`### Twin footers\n\n${errors.map((e) => `- ${e}`).join('\n')}`);
      return 1;
    }
    console.log(`twin footers ok: ${urls.length} twins on ${new Set([...twins.values()].flat()).size} pages`);
    return 0;
  }

  for (const url of accepted) {
    if (!twins.has(url)) errors.push(`${url}: named on the command line but in no footer`);
  }
  if (errors.length > 0) {
    emit(`### Twin footers\n\n${errors.map((e) => `- ${e}`).join('\n')}`);
    return 1;
  }

  // --update without --all or a URL fetches only the twins that are new to the lock.
  const toFetch = mode === 'update' && !acceptAll ? urls.filter((url) => !lock[url] || accepted.has(url)) : urls;
  const results = await fetchAll(toFetch);
  const unreachable = toFetch.filter((url) => results.get(url).status === 0);
  const moved = toFetch.filter((url) => results.get(url).movedTo);

  if (mode === 'update') {
    if (unreachable.length > 0) {
      console.error(`cannot update the lock, ${unreachable.length} twins unreachable:\n${unreachable.join('\n')}`);
      return 2;
    }
    const next = {};
    for (const url of urls) {
      const result = results.get(url);
      if (!result) {
        next[url] = { ...lock[url], pages: twins.get(url) };
      } else if (result.status === 200) {
        next[url] = { sha256: result.sha256, facts: result.facts, pages: twins.get(url) };
      } else {
        next[url] = { sha256: 'missing', facts: [], pages: twins.get(url) };
      }
    }
    writeFileSync(LOCK, `${JSON.stringify(next, null, 2)}\n`);
    const missing = toFetch.filter((url) => results.get(url).status === 404);
    const updated = toFetch.length;
    console.log(`wrote ${relative(ROOT, LOCK)}: ${urls.length} twins, ${updated} fetched and recorded`);
    if (missing.length > 0) console.error(`${missing.length} return 404:\n${missing.join('\n')}`);
    if (moved.length > 0) {
      console.error(
        `${moved.length} redirect to a new URL. Change the footer, then run --update again:\n` +
          moved.map((url) => `${url} -> ${results.get(url).movedTo}`).join('\n'),
      );
    }
    return missing.length + moved.length > 0 ? 1 : 0;
  }

  const factChanged = [];
  const noBaseline = [];
  const wordingOnly = [];
  const gone = [];
  const unlocked = [];
  for (const url of urls) {
    const result = results.get(url);
    const entry = lock[url];
    if (result.status === 404) gone.push(url);
    else if (result.status !== 200) continue;
    else if (!entry) unlocked.push(url);
    else if (entry.sha256 === result.sha256) continue;
    else if (!Array.isArray(entry.facts)) noBaseline.push(url);
    else {
      const before = new Set(entry.facts);
      const after = new Set(result.facts);
      const added = result.facts.filter((token) => !before.has(token));
      const removed = entry.facts.filter((token) => !after.has(token));
      if (added.length + removed.length === 0) wordingOnly.push(url);
      else factChanged.push({ url, added, removed });
    }
  }

  const sections = [];
  if (factChanged.length > 0) {
    sections.push(
      `### Facts changed on taskade.com (${factChanged.length})\n\n` +
        factChanged
          .map(({ url, added, removed }) => {
            const lines = [`#### ${twinLink(url)}`, '', `GitBook: ${pageLinks(twins.get(url))}`, ''];
            if (added.length > 0) lines.push(`- **Added (${added.length}):** ${tokenList(added)}`);
            if (removed.length > 0) lines.push(`- **Removed (${removed.length}):** ${tokenList(removed)}`);
            return lines.join('\n');
          })
          .join('\n\n'),
    );
  }
  if (moved.length > 0) {
    sections.push(
      `### Twin moved to a new URL (${moved.length})\n\nChange the footer of the GitBook page to the new URL, then run \`--update <new-url>\`.\n\n` +
        moved.map((url) => `- ${url} → ${results.get(url).movedTo}, named on ${pageLinks(twins.get(url))}`).join('\n'),
    );
  }
  if (gone.length > 0) {
    sections.push(
      `### Twin returns 404 (${gone.length})\n\n` + gone.map((url) => `- ${url}, named on ${pageLinks(twins.get(url))}`).join('\n'),
    );
  }
  if (unlocked.length > 0) sections.push(`### Twin not in the lock (${unlocked.length})\n\n${unlocked.map((u) => `- ${u}`).join('\n')}`);
  if (noBaseline.length > 0) {
    sections.push(
      `### Twin changed, no fact tokens in the lock (${noBaseline.length})\n\nRead the page, then run \`--update <twin-url>\` to record its fact tokens.\n\n` +
        noBaseline.map((url) => `- ${twinLink(url)}, named on ${pageLinks(twins.get(url))}`).join('\n'),
    );
  }
  if (unreachable.length > 0) {
    sections.push(
      `### Could not fetch (${unreachable.length})\n\n` + unreachable.map((url) => `- ${url}: ${results.get(url).error}`).join('\n'),
    );
  }
  const wording =
    wordingOnly.length > 0
      ? `### Wording only (${wordingOnly.length})\n\n${wordingOnly.length} twins changed their wording but no fact token. They need no review. ` +
        `The next \`--update --all\` records their new hash.\n\n<details><summary>Twins with wording changes only</summary>\n\n` +
        wordingOnly.map((url) => `- ${twinLink(url)}`).join('\n') +
        `\n\n</details>`
      : '';

  if (sections.length === 0) {
    const summary = `no drift: ${urls.length} twins checked, no fact token changed${wordingOnly.length ? `, ${wordingOnly.length} changed their wording only` : ''}`;
    console.log(summary);
    if (wording) emit(`## Twin page drift\n\n${summary}.\n\n${wording}`, { toFile: false });
    return 0;
  }

  emit(
    `## Twin page drift\n\n` +
      `${urls.length} twins checked. This report lists only the twins whose fact tokens changed. A fact token is a number with a unit, ` +
      `a plan gate, a **bold UI label**, or a \`backticked name\`. For each twin: read the taskade.com page (add \`.md\` to its URL for the Markdown copy), ` +
      `bring the GitBook page up to date, then run \`node .github/scripts/check-twins.mjs --update <twin-url>\` and commit \`.github/twins.lock.json\`.\n\n` +
      [...sections, wording].filter(Boolean).join('\n\n'),
  );
  return factChanged.length + moved.length + gone.length + unlocked.length + noBaseline.length > 0 ? 3 : 2;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  process.exitCode = await main();
}
