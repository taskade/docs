#!/usr/bin/env node
// Checks the internal links of the docs. A broken link or a dangling SUMMARY.md entry must not
// reach docs.taskade.com.
//
//   node .github/scripts/check-links.mjs              # every Markdown file in the repository
//   node .github/scripts/check-links.mjs --self-test  # prove every rule can fail
//
// Rules:
//   summary  each page in SUMMARY.md exists.
//   link     each relative link, image source, frontmatter cover, {% content-ref %} and
//            {% openapi %} source resolves to a file. A link to a folder needs a README.md in it.
//   anchor   each #anchor on a relative link matches a heading of the target page. A page in
//            SUMMARY.md gets the GitBook heading ids of slugify(). GitHub renders every other
//            Markdown file, so it gets the GitHub heading ids of githubSlug().
//   block    the GitBook block tags in BLOCKS open and close in order.
//
// Fenced code, inline code and HTML comments hold examples and notes, not links. They are not
// checked, and a heading in an HTML comment has no id.
// The check reads the files that git tracks, plus new files that .gitignore does not ignore.
// A weekly job in .github/workflows/links.yml checks the external links with lychee.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

// Links that are broken on main today. The key is "<page> -> <link as written>".
// Fix the link, then remove its entry. A stale entry prints a warning.
const ALLOW = new Map([]);

const BLOCKS = ['hint', 'tabs', 'tab', 'stepper', 'step', 'code', 'content-ref', 'openapi'];
const PARENT = { tab: 'tabs', step: 'stepper' };
const BLOCK_TAG = new RegExp(`\\{%-?\\s*(end)?(${BLOCKS.join('|')})(?![\\w-])`, 'g');
const EXTERNAL = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

// GitBook heading ids. These rules match the ids of the live docs.taskade.com pages:
//   "Look & Feel"            -> look-and-feel            (&, < and > become words)
//   "Enable / Disable Tools" -> enable-disable-tools     (a run of other characters becomes one hyphen)
//   "What's Next"            -> whats-next               (GitBook drops an apostrophe)
//   "Team + AI Chat"         -> team--ai-chat            (GitBook drops a plus after it joins the hyphens)
//   "When to pin vs. Auto"   -> when-to-pin-vs.-auto     (a dot stays, but not at the start or the end)
//   "7. Choose Look & Feel"  -> id-7.-choose-look-and-feel (an id that starts with a digit gets id-)
// The first H1 is the page title and has no id. A {% tab title="..." %} gets an id like a heading.
// The second heading with the same id gets -1, the third -2.
export function slugify(text) {
  let s = text.normalize('NFC').toLowerCase();
  s = s.replace(/&/g, ' and ').replace(/</g, ' less than ').replace(/>/g, ' greater than ');
  s = s.replace(/[^\p{L}\p{N}_.+'’]+/gu, '-').replace(/-+/g, '-');
  s = s.replace(/[+'’]/g, '').replace(/^[-.]+|[-.]+$/g, '');
  return /^\d/.test(s) ? `id-${s}` : s;
}

// GitHub heading ids, for a Markdown file that is not a page of the site:
//   "Enforcement & Scope" -> enforcement--scope   (GitHub drops each other character)
//   "1. Correction"       -> 1-correction
// The first H1 has an id too. The second heading with the same id gets -1.
export function githubSlug(text) {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-');
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

// The text that GitBook shows for the Markdown source of a heading.
export function headingText(source) {
  return source
    .split(/(`+[^`]*`+)/)
    .map((part, i) => {
      if (i % 2 === 1) return part.replace(/^`+|`+$/g, '');
      const escaped = [];
      return part
        .replace(/\\([\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e])/g, (_, c) => `\u0000${escaped.push(c) - 1}\u0000`)
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<\/?[a-z][a-z0-9-]*(\s[^>]*)?\/?>/gi, '')
        .replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/g, (_, name) => ENTITIES[name])
        .replace(/(^|[^\p{L}\p{N}\u0000])[_*~]+|[_*~]+(?=[^\p{L}\p{N}\u0000]|$)/gu, '$1')
        .replace(/\u0000(\d+)\u0000/g, (_, n) => escaped[Number(n)]);
    })
    .join('')
    .trim();
}

const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;

// A fence marker line that opens fenced code. "``` code ```" on one line is inline code.
function opensFence(line) {
  const marker = line.match(FENCE);
  return marker && !(marker[1][0] === '`' && marker[2].includes('`')) ? marker[1] : null;
}

// A heading, a table row, a GitBook tag, a thematic break and a setext underline are one line
// each: no paragraph continues from them or into them.
const ONE_LINE = /^\s*(#{1,6}[ \t]|\||\{%|([-*_])[ \t]*(?:\2[ \t]*){2,}$|=+[ \t]*$)/;

// True if the line can continue the paragraph of the line before it. A blank line, a fence,
// a list item and each one-line block start a new block, and an inline code span does not
// cross a block boundary.
function continuesParagraph(line) {
  if (!line.trim() || opensFence(line) || ONE_LINE.test(line)) return false;
  return !/^\s*([-*+][ \t]|\d+[.)][ \t])/.test(line);
}

// The index of the first run of exactly n backticks in the line at or after from, or -1.
function backtickRun(line, from, n) {
  for (let i = line.indexOf('`', from); i !== -1; i = line.indexOf('`', i)) {
    let len = 1;
    while (line[i + len] === '`') len += 1;
    if (len === n) return i;
    i += len;
  }
  return -1;
}

// Splits a page into lines for the checks:
//   raw:   the line without HTML comments, or '' inside fenced code and frontmatter
//   prose: raw with each inline code span replaced by spaces
//   cover: the frontmatter cover image, if any
// An HTML comment and an inline code span can each cover more than one line. A fence marker
// inside a comment is comment text. A comment marker inside a code span is code.
export function parsePage(text) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const raw = [];
  const prose = [];
  let cover = null;
  let fence = null;
  let front = lines[0] === '---';
  let comment = false;
  let span = 0;
  // True if a run of n backticks closes the span in this paragraph, at or after lines[k][from].
  const closes = (k, from, n) => {
    if (backtickRun(lines[k], from, n) !== -1) return true;
    if (ONE_LINE.test(lines[k])) return false;
    for (let j = k + 1; j < lines.length && continuesParagraph(lines[j]); j += 1) {
      if (backtickRun(lines[j], 0, n) !== -1) return true;
    }
    return false;
  };
  lines.forEach((line, k) => {
    if (front) {
      if (k > 0 && line === '---') front = false;
      const m = line.match(/^cover:\s*['"]?(.+?)['"]?\s*$/);
      if (m) cover = { line: k + 1, dest: m[1] };
      raw.push('');
      prose.push('');
      return;
    }
    if (!comment && !span) {
      const marker = line.match(FENCE);
      if (fence) {
        if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
        raw.push('');
        prose.push('');
        return;
      }
      fence = opensFence(line);
      if (fence) {
        raw.push('');
        prose.push('');
        return;
      }
    }
    let kept = '';
    let masked = '';
    let i = 0;
    while (i < line.length) {
      if (comment) {
        const end = line.indexOf('-->', i);
        comment = end === -1;
        i = comment ? line.length : end + 3;
      } else if (span) {
        const close = backtickRun(line, i, span);
        const next = close === -1 ? line.length : close + span;
        if (close !== -1) span = 0;
        kept += line.slice(i, next);
        masked += ' '.repeat(next - i);
        i = next;
      } else if (line[i] === '\\' && i + 1 < line.length) {
        kept += line.slice(i, i + 2);
        masked += line.slice(i, i + 2);
        i += 2;
      } else if (line[i] === '`') {
        let n = 1;
        while (line[i + n] === '`') n += 1;
        const ticks = line.slice(i, i + n);
        kept += ticks;
        if (closes(k, i + n, n)) {
          span = n;
          masked += ' '.repeat(n);
        } else {
          masked += ticks;
        }
        i += n;
      } else if (line.startsWith('<!--', i)) {
        comment = true;
        i += 4;
      } else {
        kept += line[i];
        masked += line[i];
        i += 1;
      }
    }
    raw.push(kept);
    prose.push(masked);
  });
  return { raw, prose, cover };
}

// Reads a link destination that starts at line[i]: <dest> or dest, with balanced parentheses.
function readDestination(line, i) {
  if (line[i] === '<') {
    const end = line.indexOf('>', i);
    return end === -1 ? null : line.slice(i + 1, end);
  }
  let depth = 0;
  let j = i;
  for (; j < line.length; j += 1) {
    const c = line[j];
    if (c === '\\') j += 1;
    else if (c === '(') depth += 1;
    else if (c === ')') {
      if (depth === 0) break;
      depth -= 1;
    } else if (/\s/.test(c)) break;
  }
  return j === i ? null : line.slice(i, j);
}

// Removes the backslash of a Markdown escape: "image\_\(1\).png" is the file "image_(1).png".
const unescape = (dest) => dest.replace(/\\([\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e])/g, '$1');

// The link destinations that start on one line: inline links and images, reference definitions,
// and the src, href and url attributes of HTML tags and GitBook blocks. The destination of a
// link or a definition can be at the start of the next line.
export function linkDestinations(line, next = '') {
  const out = [];
  const indent = next.length - next.trimStart().length;
  for (const m of line.matchAll(/\]\(\s*/g)) {
    const at = m.index + m[0].length;
    const dest = at < line.length ? readDestination(line, at) : readDestination(next, indent);
    if (dest !== null) out.push(unescape(dest));
  }
  const def = line.match(/^\s{0,3}\[[^\]]+\]:\s*(<[^>]*>|\S+)?/);
  const target = def && (def[1] ?? next.slice(indent).match(/^(<[^>]*>|\S+)/)?.[1]);
  if (target) out.push(unescape(target.replace(/^<|>$/g, '')));
  for (const m of line.matchAll(/\b(?:src|href|url)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) out.push(m[1] ?? m[2]);
  return out;
}

// The ids of the headings and tabs of a parsed page, in page order. With github, the ids are
// the ones that GitHub gives: the first H1 has an id, and a tab has none.
export function pageIds({ raw, prose }, github = false) {
  const ids = [];
  const seen = new Map();
  let first = true;
  raw.forEach((line, i) => {
    let text = null;
    const heading = line.match(/^ {0,3}(#{1,6})[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/);
    if (heading) {
      const title = !github && first && heading[1] === '#';
      first = false;
      if (title) return;
      text = headingText(heading[2]);
    } else if (!github) {
      const tab = prose[i].match(/\{%-?\s*tab\s+title="([^"]*)"/);
      if (tab) text = tab[1];
    }
    let id = text === null ? '' : github ? githubSlug(text) : slugify(text);
    if (!id) return;
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n > 0) id = `${id}-${n}`;
    ids.push(id);
  });
  return ids;
}

function decode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

// files: Set of repository paths. read(path): the text of a file.
// ignored(path): true if the file is on disk but git ignores it (optional).
export function checkRepo(files, read, ignored = () => false) {
  const dirs = new Set();
  const lower = new Map();
  for (const f of files) {
    lower.set(f.toLowerCase(), f);
    const parts = f.split('/');
    for (let k = 1; k < parts.length; k += 1) dirs.add(parts.slice(0, k).join('/'));
  }
  const pages = [...files].filter((f) => f.endsWith('.md')).sort();
  const parsed = new Map();
  const parse = (page) => {
    if (!parsed.has(page)) parsed.set(page, parsePage(read(page)));
    return parsed.get(page);
  };
  // The pages of the site: SUMMARY.md lists them, and .gitbook/ holds the parts they include.
  // GitHub renders every other Markdown file. With no SUMMARY.md, each file is a page.
  const site = new Set();
  if (files.has('SUMMARY.md')) {
    parse('SUMMARY.md').prose.forEach((line, i, all) => {
      for (const dest of linkDestinations(line, all[i + 1] ?? '')) {
        if (EXTERNAL.test(dest)) continue;
        const path = posix.normalize(decode(dest.replace(/[?#].*$/, ''))).replace(/\/+$/, '');
        site.add(dirs.has(path) ? `${path}/README.md` : path);
      }
    });
  }
  const onSite = (page) => !files.has('SUMMARY.md') || site.has(page) || page.startsWith('.gitbook/');
  const anchorCache = new Map();
  const anchors = (page) => {
    if (!anchorCache.has(page)) anchorCache.set(page, new Set(pageIds(parse(page), !onSite(page))));
    return anchorCache.get(page);
  };

  const problems = [];
  const counts = { pages: pages.length, links: 0, anchors: 0, summary: 0, blocks: 0, external: 0 };
  const report = (page, line, rule, dest, message) => problems.push({ page, line, rule, dest, message });

  const checkLink = (page, line, dest, rule) => {
    dest = dest.trim();
    if (!dest || dest.includes('{{')) return;
    if (EXTERNAL.test(dest) || dest.startsWith('/')) {
      counts.external += 1;
      return;
    }
    counts.links += 1;
    if (rule === 'summary') counts.summary += 1;
    const hash = dest.indexOf('#');
    const pathPart = (hash === -1 ? dest : dest.slice(0, hash)).replace(/\?.*$/, '');
    const anchor = hash === -1 ? '' : decode(dest.slice(hash + 1));
    let target = page;
    if (pathPart) {
      target = posix.normalize(posix.join(posix.dirname(page), decode(pathPart))).replace(/\/+$/, '');
      if (target === '.') target = '';
      if (target === '..' || target.startsWith('../')) {
        report(page, line, rule, dest, 'points outside the repository');
        return;
      }
      if (!files.has(target)) {
        const readme = target ? `${target}/README.md` : 'README.md';
        if (rule !== 'summary' && (dirs.has(target) || target === '') && files.has(readme)) {
          target = readme;
        } else if (dirs.has(target) || target === '') {
          const why = rule === 'summary' ? 'SUMMARY.md needs a file' : 'the folder has no README.md';
          report(page, line, rule, dest, `${target || '.'}/ is a folder: ${why}`);
          return;
        } else {
          const other = lower.get(target.toLowerCase());
          let message = 'no such file';
          if (other) message = `no such file (the case differs from ${other})`;
          else if (ignored(target)) message = 'the file is on disk, but .gitignore ignores it, so it is not in the repository';
          report(page, line, rule, dest, message);
          return;
        }
      }
    }
    if (!anchor || !target.endsWith('.md')) return;
    counts.anchors += 1;
    if (!anchors(target).has(anchor)) report(page, line, 'anchor', dest, `no heading in ${target} has the id "${anchor}"`);
  };

  for (const page of pages) {
    const { prose, cover } = parse(page);
    const rule = page === 'SUMMARY.md' ? 'summary' : 'link';
    if (cover) checkLink(page, cover.line, cover.dest, 'link');
    const stack = [];
    prose.forEach((line, i) => {
      for (const dest of linkDestinations(line, prose[i + 1] ?? '')) checkLink(page, i + 1, dest, rule);
      for (const m of line.matchAll(BLOCK_TAG)) {
        const [, end, name] = m;
        counts.blocks += 1;
        if (!end) {
          const parent = stack.length ? stack[stack.length - 1].name : null;
          if (PARENT[name] && parent !== PARENT[name]) {
            report(page, i + 1, 'block', `{% ${name} %}`, `{% ${name} %} must be directly inside {% ${PARENT[name]} %}`);
          }
          stack.push({ name, line: i + 1 });
        } else if (!stack.length) {
          report(page, i + 1, 'block', `{% end${name} %}`, `{% end${name} %} closes no open block`);
        } else if (stack[stack.length - 1].name !== name) {
          const open = stack[stack.length - 1];
          report(page, i + 1, 'block', `{% end${name} %}`, `{% end${name} %} closes {% ${open.name} %} from line ${open.line}`);
          if (stack.some((b) => b.name === name)) while (stack.pop().name !== name);
        } else {
          stack.pop();
        }
      }
    });
    for (const open of stack) {
      report(page, open.line, 'block', `{% ${open.name} %}`, `{% ${open.name} %} has no closing {% end${open.name} %}`);
    }
  }
  return { problems, counts };
}

// Escapes the data of a GitHub Actions workflow command.
function escapeData(s, property = false) {
  const out = String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  return property ? out.replace(/:/g, '%3A').replace(/,/g, '%2C') : out;
}

function repoFiles() {
  const out = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  return new Set(out.split('\0').filter((p) => p && existsSync(join(ROOT, p))));
}

function selfTest() {
  const files = {
    'SUMMARY.md': [
      '* [Home](README.md)',
      '* [Guide](guide/README.md)',
      '* [Gone](guide/gone.md)',
      '* [Folder](guide/)',
    ].join('\n'),
    'README.md': [
      '---',
      'cover: .gitbook/assets/cover.png',
      '---',
      '# Home',
      '## Look & Feel',
      '### 7. Choose Look & Feel',
      "## What's Next?",
      '## Team + AI Chat',
      '## When to pin a tier vs. use Auto',
      '## Custom `<head>` HTML',
      '## ⚠️ Basic Prompt',
      '## Overview',
      '## Overview',
      '## The `ARRAY_STRING` **input**',
      '### ARRAY\\_STRING Input Type (shipped April 28)',
      '{% tabs %}',
      '{% tab title="cURL" %}',
      '#### cURL',
      '{% endtab %}',
      '{% endtabs %}',
    ].join('\n'),
    'guide/README.md': '# Guide\n\n## Setup / Install',
    'guide/page one.md': '# Page one',
    'guide/Upper.md': '# Upper',
    'empty/.keep': '',
    '.gitbook/assets/cover.png': '',
    '.gitbook/assets/shot one.png': '',
    '.gitbook/assets/shot_(2).png': '',
    // Not in SUMMARY.md, so GitHub renders it.
    'CONDUCT.md': '# Code of Conduct\n## Scope & Rules\n### 1. Correction',
    'good.md': [
      '[home](README.md) [up](./guide/README.md) [folder](guide/) [folder](guide)',
      '[space](guide/page%20one.md) [space](<guide/page one.md>) [title](README.md "Home")',
      '![shot](.gitbook/assets/shot%20one.png) <img src=".gitbook/assets/shot one.png" alt="">',
      '[a](README.md#look-and-feel) [b](README.md#id-7.-choose-look-and-feel) [c](README.md#whats-next)',
      '[d](README.md#team--ai-chat) [e](README.md#when-to-pin-a-tier-vs.-use-auto)',
      '[f](README.md#custom-less-than-head-greater-than-html) [g](README.md#basic-prompt)',
      '[h](README.md#overview-1) [i](guide/#setup-install) [j](#same-page) [k](README.md#the-array_string-input)',
      '[l](README.md#array_string-input-type-shipped-april-28) [m](README.md#curl) [n](README.md#curl-1)',
      '[ext](https://www.taskade.com/missing) [mail](mailto:support@taskade.com) [site](/developers)',
      'Inline code is an example: `[x](missing.md)` and ``[y](missing.md#z)``.',
      '<!-- [hidden](missing.md) -->',
      'A code span can cover two lines: `[x](missing.md)',
      '[y](missing.md)` and ``a ` [z](missing.md)',
      '`` end. A comment marker in code is code: `<!--`. [home](README.md)',
      '<!--',
      '```',
      '[hidden](missing.md)',
      '## Hidden',
      '-->',
      'The destination can start on the next line: [guide](',
      'guide/README.md) ![shot](',
      '  .gitbook/assets/shot%20one.png "Shot")',
      '![escaped](.gitbook/assets/shot\\_\\(2\\).png) [ref][r]',
      '[r]:',
      '  guide/README.md',
      '[o](CONDUCT.md#code-of-conduct) [p](CONDUCT.md#scope--rules) [q](CONDUCT.md#1-correction)',
      '- A list item with code on two lines: `[x](missing.md)',
      '  [y](missing.md)` end.',
      '```md',
      '[fenced](missing.md)',
      '{% hint style="info" %}',
      '```',
      '{% content-ref url="guide/" %}',
      '[guide](guide/)',
      '{% endcontent-ref %}',
      '{% tabs %}',
      '{% tab title="One" %}',
      '{% hint style="info" %}',
      'Text',
      '{% endhint %}',
      '{% endtab %}',
      '{% endtabs %}',
      '## Same Page',
    ].join('\n'),
    'bad.md': [
      '[gone](gone.md)',
      '[up](../README.md)',
      '[folder](empty/)',
      '[case](guide/upper.md)',
      '![img](.gitbook/assets/none.png)',
      '<img src="assets/none.png">',
      '{% content-ref url="gone.md" %}{% endcontent-ref %}',
      '[anchor](README.md#look--feel)',
      '[anchor](README.md#7.-choose-look-and-feel)',
      '[anchor](README.md#overview-2)',
      '[anchor](#nowhere)',
      '[title](README.md#home)',
      '[gone]: gone.md',
    ].join('\n'),
    'bad-unclosed.md': '{% hint style="info" %}\nText',
    'bad-stray.md': 'Text\n{% endhint %}',
    'bad-order.md': '{% stepper %}\n{% step %}\nText\n{% endstepper %}\n{% endstep %}',
    'bad-parent.md': '{% tab title="One" %}\nText\n{% endtab %}',
    // One line of each page below must fail: see expected.
    'bad-comment-fence.md': '<!--\n```\n-->\n[gone](gone.md)',
    'bad-code-comment.md': 'Write `<!--` to open a comment.\n[gone](gone.md)',
    'bad-code-comment-block.md': 'Write `<!--` to open a comment.\n{% hint style="info" %}',
    'bad-hidden-heading.md': '# Title\n<!--\n## Hidden\n-->\n[anchor](#hidden)',
    'bad-list-code.md': '- A stray ` backtick\n- [gone](gone.md) and one more ` backtick',
    'bad-heading-code.md': '## A stray ` backtick\n[gone](gone.md) and one more ` backtick',
    'bad-break-code.md': 'A stray ` backtick\n***\n[gone](gone.md) and one more ` backtick',
    'bad-table-code.md': '| A stray ` backtick |\n[gone](gone.md) and one more ` backtick',
    'bad-multiline.md': 'Text [gone](\ngone.md) and ![gone](\n  .gitbook/assets/none.png)',
    'bad-multiline-def.md': '[gone][g]\n\n[g]:\n  gone.md',
    'bad-escaped.md': '![gone](.gitbook/assets/none\\(1\\).png)',
    'bad-github-anchor.md': '[a](CONDUCT.md#scope-and-rules)',
    'bad-site-title.md': '[a](guide/README.md#guide)',
  };
  const { problems } = checkRepo(new Set(Object.keys(files)), (p) => files[p]);
  let ok = true;
  const fired = new Set(problems.map((p) => p.rule));
  for (const p of problems.filter((x) => x.page === 'good.md' || x.page === 'README.md')) {
    console.error(`self-test: a correct link failed: ${p.page}:${p.line} [${p.rule}] ${p.dest}  ${p.message}`);
    ok = false;
  }
  const bad = files['bad.md'].split('\n');
  bad.forEach((text, i) => {
    if (!problems.some((p) => p.page === 'bad.md' && p.line === i + 1)) {
      console.error(`self-test: no rule fired for: ${text}`);
      ok = false;
    }
  });
  if (!problems.some((p) => p.page === 'SUMMARY.md' && p.dest === 'guide/gone.md')) {
    console.error('self-test: no rule fired for a missing SUMMARY.md page');
    ok = false;
  }
  if (!problems.some((p) => p.page === 'SUMMARY.md' && p.dest === 'guide/')) {
    console.error('self-test: no rule fired for a folder in SUMMARY.md');
    ok = false;
  }
  for (const page of ['bad-unclosed.md', 'bad-stray.md', 'bad-order.md', 'bad-parent.md']) {
    if (!problems.some((p) => p.page === page && p.rule === 'block')) {
      console.error(`self-test: no block problem for: ${JSON.stringify(files[page])}`);
      ok = false;
    }
  }
  // [page, line, rule, number of problems on that line]
  const expected = [
    ['bad-comment-fence.md', 4, 'link', 1],
    ['bad-code-comment.md', 2, 'link', 1],
    ['bad-code-comment-block.md', 2, 'block', 1],
    ['bad-hidden-heading.md', 5, 'anchor', 1],
    ['bad-list-code.md', 2, 'link', 1],
    ['bad-heading-code.md', 2, 'link', 1],
    ['bad-break-code.md', 3, 'link', 1],
    ['bad-table-code.md', 2, 'link', 1],
    ['bad-multiline.md', 1, 'link', 1],
    ['bad-multiline.md', 2, 'link', 1],
    ['bad-multiline-def.md', 3, 'link', 1],
    ['bad-escaped.md', 1, 'link', 1],
    ['bad-github-anchor.md', 1, 'anchor', 1],
    ['bad-site-title.md', 1, 'anchor', 1],
  ];
  for (const [page, line, rule, count] of expected) {
    const found = problems.filter((p) => p.page === page && p.line === line && p.rule === rule).length;
    if (found !== count) {
      console.error(`self-test: ${found} ${rule} problems on line ${line}, not ${count}: ${JSON.stringify(files[page])}`);
      ok = false;
    }
  }
  for (const rule of ['summary', 'link', 'anchor', 'block']) {
    if (!fired.has(rule)) {
      console.error(`self-test: rule ${rule} never fired`);
      ok = false;
    }
  }
  console.log(ok ? `self-test passed (${problems.length} expected problems found)` : 'self-test failed');
  process.exit(ok ? 0 : 1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  if (process.argv.includes('--self-test')) selfTest();
  const files = repoFiles();
  const { problems, counts } = checkRepo(
    files,
    (p) => readFileSync(join(ROOT, p), 'utf8'),
    (p) => existsSync(join(ROOT, p)),
  );
  const used = new Set();
  let failures = 0;
  for (const p of problems) {
    const key = `${p.page} -> ${p.dest}`;
    if (ALLOW.has(key)) {
      used.add(key);
      continue;
    }
    failures += 1;
    console.log(`${p.page}:${p.line}  [${p.rule}] ${p.dest}  ${p.message}`);
    if (process.env.GITHUB_ACTIONS) {
      console.log(`::error file=${escapeData(p.page, true)},line=${p.line}::${escapeData(`[${p.rule}] ${p.dest}: ${p.message}`)}`);
    }
  }
  for (const key of ALLOW.keys()) {
    if (!used.has(key)) {
      console.log(`stale ALLOW entry (the link works now, remove it): ${key}`);
      if (process.env.GITHUB_ACTIONS) {
        console.log(`::warning file=.github/scripts/check-links.mjs::${escapeData(`stale ALLOW entry: ${key}`)}`);
      }
    }
  }
  console.log(
    `${counts.pages} pages, ${counts.links} relative links checked (${counts.summary} in SUMMARY.md), ` +
      `${counts.anchors} anchors checked, ${counts.blocks} block tags, ${counts.external} external links skipped, ` +
      `${failures} problems${used.size ? ` (${used.size} known problems allowed)` : ''}`,
  );
  process.exit(failures > 0 ? 1 : 0);
}
