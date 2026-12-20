#!/usr/bin/env node
// Writes a plain-text request and response section below each REST API v1 block.
//
// GitBook renders a `{% openapi %}` block as an interactive panel for people. The Markdown
// copy of the page (the page URL plus ".md") holds only the raw tag, so an AI agent that
// reads it gets no method, no parameters and no example. This script reads each operation
// from .gitbook/assets/api-0.1.0.json and writes a collapsed <details> section directly
// after its block, between two marker comments, so that a rerun replaces it.
//
//   node .github/scripts/gen-endpoint-md.mjs              # write the sections
//   node .github/scripts/gen-endpoint-md.mjs --check      # exit 1 and list the files that are out of date
//   node .github/scripts/gen-endpoint-md.mjs --self-test  # test the marker rules on sample pages
//
// Pages: every .md file under apis-living-system-development/comprehensive-api-guide/
// and apis-living-system-development/bundles.md.
//
// Index mode: a section README.md that embeds many blocks would grow past MAX_README_LINES
// with one section per block. Such a README gets one compact table instead
// (Operation | Method | Path | Page), below its last "## " heading before the first block.
//
// The table has one row for each request field, at every level of the request body, down to
// MAX_DEPTH levels. A field that repeats a schema of one of its parents is not opened again.
//
// A $ref that does not resolve is skipped with a warning, and its row has the type "unknown".
// A page that has a generated section and no {% openapi %} block loses the section.
//
// Markers: each generated part starts with a start marker and ends with an end marker. A page
// that has a start marker with no end marker, or an end marker with no start marker, stops the
// script with exit 1 before it writes a file. A section that lost both markers (for example
// after a GitBook edit) is found by its <summary> line, and a rerun replaces it.
// Rerun the script after a change to the OpenAPI file or to a {% openapi %} block, and commit
// the result.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SPEC_FILE = '.gitbook/assets/api-0.1.0.json';
const PAGE_DIR = 'apis-living-system-development/comprehensive-api-guide';
const EXTRA_PAGES = ['apis-living-system-development/bundles.md'];
const MAX_README_LINES = 400;
const MAX_DEPTH = 6;
const MAX_ENUM_LISTED = 25;
const SUMMARY = 'Plain-text request and response';
const START = '<!-- endpoint-reference:start -->';
const END = '<!-- endpoint-reference:end -->';
const INDEX_START = '<!-- endpoint-index:start -->';
const INDEX_END = '<!-- endpoint-index:end -->';
const INDEX_HEADER = '| Operation | Method | Path | Page |';
const BLOCK = /\{%\s*openapi\b([^%]*)%\}[\s\S]*?\{%\s*endopenapi\s*%\}/g;

const spec = JSON.parse(readFileSync(join(ROOT, SPEC_FILE), 'utf8'));
const BASE_URL = (spec.servers?.[0]?.url ?? 'https://www.taskade.com/api/v1').replace(/\/$/, '');
const warnings = new Set();
const errors = [];
// The patterns of the current section that hold "|". A table cell cannot hold that character
// in code, so the cell names the pattern by number and a list below the table gives it.
let listedPatterns = [];

function warn(message) {
  if (warnings.has(message)) return;
  warnings.add(message);
  console.warn(`warning: ${message}`);
}

// ---------------------------------------------------------------- schema helpers

function pointer(ref) {
  if (typeof ref !== 'string' || !ref.startsWith('#/')) return undefined;
  let cur = spec;
  for (const raw of ref.slice(2).split('/')) {
    const key = raw.replace(/~1/g, '/').replace(/~0/g, '~');
    if (cur === null || typeof cur !== 'object' || !(key in cur)) return undefined;
    cur = cur[key];
  }
  return cur;
}

// Resolves $ref and merges allOf. Returns null for a sub-schema that cannot be resolved.
function norm(schema, ctx, seen = new Set()) {
  if (!schema || typeof schema !== 'object') return null;
  if (schema.$ref) {
    const target = pointer(schema.$ref);
    if (target === undefined || seen.has(schema.$ref)) {
      warn(`${ctx}: $ref ${schema.$ref} does not resolve. The sub-schema is skipped.`);
      return null;
    }
    const { $ref, ...siblings } = schema;
    const resolved = norm(target, ctx, new Set([...seen, $ref]));
    return resolved ? { ...resolved, ...siblings } : null;
  }
  if (Array.isArray(schema.allOf)) {
    const { allOf, ...rest } = schema;
    const merged = { ...rest };
    for (const part of allOf) {
      const p = norm(part, ctx, seen);
      if (!p) continue;
      const { properties, required, ...other } = p;
      Object.assign(merged, other, rest);
      if (properties) merged.properties = { ...(merged.properties ?? {}), ...properties };
      if (required) merged.required = [...new Set([...(merged.required ?? []), ...required])];
    }
    return merged;
  }
  return schema;
}

function variantsOf(s, ctx) {
  const list = s.anyOf ?? s.oneOf;
  return Array.isArray(list) ? list.map((v) => norm(v, ctx)).filter(Boolean) : null;
}

function isNullOnly(s) {
  return s.type === 'null' || (Array.isArray(s.enum) && s.enum.every((v) => v === null || v === 'null'));
}

function isObject(s) {
  return s && (s.type === 'object' || (!s.type && s.properties && !s.anyOf && !s.oneOf));
}

function typeOf(schema, ctx) {
  const s = norm(schema, ctx);
  if (!s) return 'unknown';
  const variants = variantsOf(s, ctx);
  let label;
  if (variants) {
    label = [...new Set(variants.map((v) => typeOf(v, ctx)))].join(' or ');
  } else if (isNullOnly(s)) {
    return 'null';
  } else if (s.type === 'array') {
    const itemType = s.items ? typeOf(s.items, ctx) : '';
    label = !itemType ? 'array' : `array of ${itemType.includes(' or ') ? `(${itemType})` : itemType}`;
  } else {
    const base = s.type ?? (s.properties ? 'object' : Array.isArray(s.enum) ? typeof s.enum[0] : 'any');
    label = s.format ? `${base} (${s.format})` : base;
  }
  if (s.nullable && !label.split(' or ').includes('null')) label += ' or null';
  return label;
}

// Walks every $ref reachable from a schema, so that a broken one is reported once.
function checkRefs(node, ctx, seen = new Set()) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.$ref === 'string') {
    if (seen.has(node.$ref)) return;
    seen.add(node.$ref);
    const target = pointer(node.$ref);
    if (target === undefined) warn(`${ctx}: $ref ${node.$ref} does not resolve. The sub-schema is skipped.`);
    else checkRefs(target, ctx, seen);
  }
  for (const value of Object.values(node)) checkRefs(value, ctx, seen);
}

// ---------------------------------------------------------------- table

const code = (v) => `\`${typeof v === 'string' ? v : JSON.stringify(v)}\``;

function cell(text) {
  return String(text).replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim() || '—';
}

function enumText(values) {
  const list = values.filter((v) => v !== null && v !== 'null');
  if (list.length === 0) return '';
  if (list.length === 1) return `Value: ${code(list[0])}.`;
  if (list.length <= MAX_ENUM_LISTED) return `One of ${list.map(code).join(', ')}.`;
  return `One of ${list.length} values, for example ${list.slice(0, 8).map(code).join(', ')}. The OpenAPI file lists all values.`;
}

function range(min, max, unit) {
  const u = (n) => (n === 1 ? unit.replace(/s$/, '') : unit);
  if (min !== undefined && max !== undefined) return `${min} to ${max} ${u(max)}.`;
  if (min !== undefined) return `At least ${min} ${u(min)}.`;
  if (max !== undefined) return `At most ${max} ${u(max)}.`;
  return '';
}

function limits(s) {
  const out = [];
  out.push(range(s.minLength, s.maxLength, 'characters'));
  out.push(range(s.minItems, s.maxItems, 'items'));
  if (s.minimum !== undefined) out.push(`Minimum ${s.minimum}.`);
  if (s.maximum !== undefined) out.push(`Maximum ${s.maximum}.`);
  if (s.default !== undefined) out.push(`Default ${code(s.default)}.`);
  if (s.pattern && !s.pattern.includes('|')) out.push(`Pattern ${code(s.pattern)}.`);
  else if (s.pattern) {
    if (!listedPatterns.includes(s.pattern)) listedPatterns.push(s.pattern);
    out.push(`Must match pattern ${listedPatterns.indexOf(s.pattern) + 1} below the table.`);
  }
  return out.filter(Boolean);
}

function keySummary(s, ctx) {
  let obj = s.type === 'array' ? norm(s.items, ctx) : s;
  const variants = obj ? variantsOf(obj, ctx)?.filter((v) => !isNullOnly(v)) : null;
  if (variants?.length > 1) return `Matches one of ${variants.length} shapes.`;
  if (variants?.length === 1) obj = variants[0];
  if (!isObject(obj) || !obj.properties) return '';
  const keys = Object.keys(obj.properties);
  const req = keys.filter((k) => obj.required?.includes(k));
  const opt = keys.filter((k) => !obj.required?.includes(k));
  const who = s.type === 'array' ? 'Each item' : 'The object';
  const parts = [];
  if (req.length) parts.push(`${who} requires ${req.map(code).join(', ')}.`);
  if (opt.length) parts.push(`${req.length ? 'Optional' : `${who} takes`}: ${opt.map(code).join(', ')}.`);
  return parts.join(' ');
}

function notes(schema, ctx, description, nested) {
  const s = norm(schema, ctx);
  const parts = [];
  const desc = description ?? s?.description;
  if (desc) parts.push(desc.trim().replace(/([^.!?])$/, '$1.'));
  if (!s) return [...parts, 'The OpenAPI file gives no schema for this field.'].join(' ');
  const variants = variantsOf(s, ctx);
  if (variants) {
    const enums = variants.flatMap((v) => v.enum ?? []);
    if (enums.length) parts.push(enumText([...new Set(enums)]));
    for (const v of variants) parts.push(...limits(v).map((l) => (variants.length > 1 ? `${l.slice(0, -1)} (${typeOf(v, ctx)}).` : l)));
  } else if (Array.isArray(s.enum)) {
    parts.push(enumText(s.enum));
  }
  parts.push(...limits(s));
  if (s.type === 'array') {
    const items = norm(s.items, ctx);
    if (s.items && !items) parts.push('The OpenAPI file gives no schema for the items.');
    if (items && !isObject(items) && !variantsOf(items, ctx)) {
      if (items.enum) parts.push(`Each item: ${enumText(items.enum).replace(/^One of/, 'one of')}`);
      parts.push(...limits(items).map((l) => `Each item: ${l.charAt(0).toLowerCase()}${l.slice(1)}`));
    }
  }
  if (nested) {
    const summary = keySummary(s, ctx);
    if (summary) parts.push(summary);
  }
  return parts.filter(Boolean).join(' ');
}

// A required child of a field that is not always sent is required only with that field.
function childRequired(parentField, parentReq, isReq) {
  if (!isReq) return 'No';
  return parentReq === 'Yes' ? 'Yes' : `If ${code(parentField)} is sent`;
}

// The $ref names that a field opens: its own, and the one of its array items.
function refsOf(schema, ctx) {
  const out = [];
  if (schema?.$ref) out.push(schema.$ref);
  const s = norm(schema, ctx);
  if (s?.type === 'array' && s.items?.$ref) out.push(s.items.$ref);
  return out;
}

// One row per field. An object, an array of objects and an anyOf/oneOf of objects open into
// one row per child field, down to MAX_DEPTH levels. trail holds the $ref names of the parents:
// a field that names one of them is not opened again, and its row lists the keys instead.
function bodyRows(field, schema, req, ctx, level, rows, trail = []) {
  const refs = refsOf(schema, ctx);
  const open = level < MAX_DEPTH && !refs.some((r) => trail.includes(r));
  const row = { field: code(field), in: 'body', type: typeOf(schema, ctx), req, notes: notes(schema, ctx, undefined, !open) };
  rows.push(row);
  if (open) childRows(row, field, schema, req, ctx, level, rows, [...trail, ...refs]);
}

function childRows(row, field, schema, req, ctx, level, rows, trail) {
  const s = norm(schema, ctx);
  if (!s) return;
  const isArray = s.type === 'array';
  let target = isArray ? norm(s.items, ctx) : s;
  if (!target) return;
  const prefix = isArray ? `${field}[]` : field;
  const shapes = variantsOf(target, ctx)?.filter((v) => !isNullOnly(v));
  if (shapes?.length === 1) target = shapes[0];
  if (isObject(target) && target.properties) {
    for (const [name, child] of Object.entries(target.properties)) {
      bodyRows(`${prefix}.${name}`, child, childRequired(field, req, target.required?.includes(name)), ctx, level + 1, rows, trail);
    }
  } else if (shapes?.length > 1 && shapes.every(isObject)) {
    shapeRows(row, prefix, shapes, req, ctx, level, rows, trail);
  }
}

// Fields of an anyOf/oneOf of objects: one row per field, with the shape that needs it.
function shapeRows(parentRow, prefix, variants, parentReq, ctx, level, rows, trail) {
  const who = prefix.endsWith('[]') ? 'Each item matches' : 'Matches';
  parentRow.notes = [parentRow.notes, `${who} one of ${variants.length} shapes.`].filter(Boolean).join(' ');
  const names = [...new Set(variants.flatMap((v) => Object.keys(v.properties ?? {})))];
  for (const name of names) {
    const inShapes = variants.map((v, i) => (v.properties?.[name] ? i : -1)).filter((i) => i >= 0);
    const reqShapes = inShapes.filter((i) => variants[i].required?.includes(name));
    const label = (list) => list.map((i) => i + 1).join(' and ');
    let req = 'No';
    const extra = [];
    const partial = inShapes.length < variants.length;
    if (reqShapes.length === variants.length) req = childRequired(prefix.replace(/\[\]$/, ''), parentReq, true);
    else if (reqShapes.length > 0) req = 'Depends';
    if (partial && reqShapes.length === inShapes.length) extra.push(`Only in shape ${label(inShapes)}, where it is required.`);
    else {
      if (partial) extra.push(`Only in shape ${label(inShapes)}.`);
      if (req === 'Depends') extra.push(`Required in shape ${label(reqShapes)}.`);
    }
    const first = variants[inShapes[0]].properties[name];
    const schemas = inShapes.map((i) => norm(variants[i].properties[name], ctx) ?? {});
    const type = [...new Set(inShapes.map((i) => typeOf(variants[i].properties[name], ctx)))].join(' or ');
    const enums = schemas.map((sch) => (Array.isArray(sch.enum) ? sch.enum.filter((v) => v !== null && v !== 'null') : null));
    const differs = enums.some((e) => e) && new Set(enums.map((e) => JSON.stringify(e))).size > 1;
    // The child fields get their own rows when the field has the same schema in each shape.
    const same = new Set(inShapes.map((i) => JSON.stringify(variants[i].properties[name]))).size === 1;
    const refs = refsOf(first, ctx);
    const open = same && level + 1 < MAX_DEPTH && !refs.some((r) => trail.includes(r));
    let text;
    if (differs) {
      const desc = schemas.find((sch) => sch.description)?.description;
      const perShape = inShapes
        .map((i, k) => (enums[k]?.length ? `Shape ${i + 1}: ${enums[k].map(code).join(', ')}.` : `Shape ${i + 1}: ${isNullOnly(schemas[k]) ? 'null or leave it out' : typeOf(schemas[k], ctx)}.`))
        .join(' ');
      const lims = schemas.flatMap((sch) => limits(sch));
      text = [desc, perShape, ...new Set(lims)].filter(Boolean).join(' ');
    } else {
      text = notes(first, ctx, undefined, !open);
    }
    const row = { field: code(`${prefix}.${name}`), in: 'body', type, req, notes: [...extra, text].filter(Boolean).join(' ') };
    rows.push(row);
    if (open) childRows(row, `${prefix}.${name}`, first, req, ctx, level + 1, rows, [...trail, ...refs]);
  }
}

// ---------------------------------------------------------------- samples for curl

const envName = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/[^A-Za-z0-9]+/g, '_').toUpperCase();

const SAMPLE_TEXT = {
  content: 'Follow up with client',
  text: 'An agent that answers questions about our product',
  name: 'Sales Assistant',
  projectTitle: 'Sales Pipeline copy',
  title: 'Sales Pipeline',
  description: 'Tracks deals from lead to close.',
  prompt: 'Summarize the latest updates in this project.',
  value: 'Call the client on Monday.',
  filename: 'report.pdf',
};

function complexity(schema, ctx, depth = 0) {
  const s = norm(schema, ctx);
  if (!s || depth > 4) return 0;
  const variants = variantsOf(s, ctx);
  if (variants) return Math.min(...variants.map((v) => complexity(v, ctx, depth + 1)));
  if (s.type === 'array') return 1 + complexity(s.items, ctx, depth + 1);
  if (!s.properties) return 1;
  return (s.required ?? []).reduce((n, k) => n + 1 + complexity(s.properties[k], ctx, depth + 1), 0);
}

function sample(schema, name, ctx, state, depth = 0, parent = '') {
  const s = norm(schema, ctx);
  if (!s || depth > 6) return undefined;
  if (s.example !== undefined) return s.example;
  const variants = variantsOf(s, ctx);
  if (variants) {
    const usable = variants.filter((v) => !isNullOnly(v));
    if (!usable.length) return null;
    const best = usable.reduce((a, b) => (complexity(b, ctx) < complexity(a, ctx) ? b : a));
    return sample(best, name, ctx, state, depth + 1, parent);
  }
  if (isNullOnly(s)) return null;
  if (s.default !== undefined) return s.default;
  if (Array.isArray(s.enum)) return s.enum.find((v) => v !== null && v !== 'null') ?? null;
  if (s.type === 'array') {
    const item = sample(s.items, name.replace(/s$/, ''), ctx, state, depth + 1, parent);
    return Array.from({ length: Math.max(1, s.minItems ?? 1) }, () => item);
  }
  if (isObject(s)) {
    const props = s.properties ?? {};
    let keys = (s.required ?? []).filter((k) => props[k]);
    if (!keys.length) {
      const first = Object.keys(props).find((k) => norm(props[k], ctx)?.type === 'string') ?? Object.keys(props)[0];
      keys = first ? [first] : [];
    }
    const out = {};
    for (const k of keys) {
      const v = sample(props[k], k, ctx, state, depth + 1, name);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (s.type === 'number' || s.type === 'integer') return s.minimum ?? 1;
  if (s.type === 'boolean') return true;
  if (s.type === 'string') {
    if (/Id$/.test(name) || name === 'id' || /^handle$/i.test(name)) {
      let env = envName(/^handle$/i.test(name) ? 'assigneeHandle' : name);
      if (state.pathVars.has(env)) env = `${parent ? envName(parent) : 'OTHER'}_${env}`;
      state.usesEnv = true;
      return `$${env}`;
    }
    if (s.format === 'date') return '2026-12-31';
    if (s.format === 'date-time') return '2026-12-31T15:30:00Z';
    if (s.format === 'uri' || s.format === 'url') return 'https://example.com';
    // The file name in the URL of an upload example is the name of the file that curl sends.
    if (name === 'filename' && state.filename) return state.filename;
    return SAMPLE_TEXT[name] ?? 'example';
  }
  return undefined;
}

function shellBody(value, usesEnv) {
  const json = JSON.stringify(value);
  if (!usesEnv) return `'${json.replace(/'/g, "'\\''")}'`;
  return `"${json.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/`/g, '\\`')}"`;
}

// ---------------------------------------------------------------- one section

function fileExtension(contentType) {
  if (contentType.includes('zip')) return 'zip';
  if (contentType.includes('pdf')) return 'pdf';
  return 'bin';
}

// The file of an upload example. Its name agrees with the media type of the request body in
// the OpenAPI file. application/octet-stream means a file of any type, so its example has a
// neutral name.
function uploadFile(contentType) {
  const extension = fileExtension(contentType);
  return extension === 'bin' ? 'file.bin' : SAMPLE_TEXT.filename.replace(/\.[^.]+$/, `.${extension}`);
}

function section(path, method, op) {
  const ctx = `${method.toUpperCase()} ${path}`;
  listedPatterns = [];
  checkRefs({ parameters: op.parameters, requestBody: op.requestBody, responses: op.responses }, ctx);
  const lines = [];
  const params = (op.parameters ?? []).map((p) => norm(p, ctx)).filter(Boolean);
  const order = { path: 0, query: 1, header: 2, cookie: 3 };
  params.sort((a, b) => (order[a.in] ?? 9) - (order[b.in] ?? 9));

  const rows = params.map((p) => ({
    field: code(p.name),
    in: p.in,
    type: typeOf(p.schema, ctx),
    req: p.required ? 'Yes' : 'No',
    notes: notes(p.schema, ctx, p.description),
  }));

  const body = op.requestBody ? norm(op.requestBody, ctx) : null;
  const bodyType = body ? Object.keys(body.content ?? {})[0] : null;
  const bodySchema = bodyType ? norm(body.content[bodyType].schema, ctx) : null;
  const jsonBody = bodyType?.includes('json');
  if (bodySchema && jsonBody && isObject(bodySchema) && bodySchema.properties) {
    for (const [name, child] of Object.entries(bodySchema.properties)) {
      bodyRows(name, child, bodySchema.required?.includes(name) ? 'Yes' : 'No', ctx, 0, rows);
    }
  } else if (bodySchema) {
    rows.push({
      field: 'raw body',
      in: 'body',
      type: typeOf(bodySchema, ctx),
      req: body.required ? 'Yes' : 'No',
      notes: bodySchema.description ?? body.description ?? '',
    });
  }

  const responses = op.responses ?? {};
  const okCode = Object.keys(responses).find((c) => /^2/.test(c));
  const ok = okCode ? norm(responses[okCode], ctx) : null;
  const okType = ok?.content ? Object.keys(ok.content)[0] : null;
  const download = okType && !okType.includes('json');

  // Request line and table.
  const auth = spec.components?.securitySchemes ?? {};
  const kinds = [];
  if (Object.values(auth).some((a) => a.type === 'http' && a.scheme === 'bearer')) kinds.push('a personal access token');
  if (Object.values(auth).some((a) => a.type === 'oauth2')) kinds.push('an OAuth 2.0 access token');
  lines.push(
    `**Request:** \`${method.toUpperCase()} ${BASE_URL}${path}\` with the header \`Authorization: Bearer $TASKADE_TOKEN\`.` +
      (kinds.length ? ` The token is ${kinds.join(' or ')}.` : ''),
  );
  lines.push('');
  if (rows.length) {
    lines.push('| Field | In | Type | Required | Notes |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const r of rows) lines.push(`| ${r.field} | ${r.in} | ${cell(r.type)} | ${cell(r.req)} | ${cell(r.notes)} |`);
    if (listedPatterns.length) lines.push('', ...listedPatterns.map((p, i) => `- Pattern ${i + 1}: ${code(p)}`));
  } else {
    lines.push('This operation takes no parameters and no request body.');
  }
  lines.push('');

  // curl.
  const upload = bodySchema && !jsonBody ? uploadFile(bodyType) : null;
  const state = { usesEnv: false, pathVars: new Set(), filename: upload };
  let url = BASE_URL + path.replace(/\{([^}]+)\}/g, (_, n) => {
    state.pathVars.add(envName(n));
    return `$${envName(n)}`;
  });
  // Required query parameters, and the ones with a default (to show the paging parameters).
  const query = params.filter((p) => p.in === 'query' && (p.required || norm(p.schema, ctx)?.default !== undefined));
  if (query.length) {
    url += `?${query.map((p) => `${p.name}=${encodeURIComponent(sample(p.schema, p.name, ctx, state) ?? 'example')}`).join('&')}`;
  }
  const verb = method.toUpperCase() === 'GET' ? (download ? 'curl -L' : 'curl') : `curl -X ${method.toUpperCase()}`;
  const curl = [`${verb} "${url}"`, '  -H "Authorization: Bearer $TASKADE_TOKEN"'];
  if (bodySchema && jsonBody) {
    const value = sample(bodySchema, '', ctx, state);
    curl.push(`  -H "Content-Type: ${bodyType}"`);
    curl.push(`  -d ${shellBody(value ?? {}, state.usesEnv)}`);
  } else if (bodySchema) {
    // The media type of the request body in the OpenAPI file, not a fixed type.
    curl.push(`  -H "Content-Type: ${bodyType}"`);
    curl.push(`  --data-binary @${upload}`);
  }
  if (download) curl.push(`  -o download.${fileExtension(okType)}`);
  lines.push('```bash');
  lines.push(curl.join(' \\\n'));
  lines.push('```');
  lines.push('');

  // Response.
  if (!ok) {
    lines.push('**Response:** the OpenAPI file lists no `2XX` response for this operation.');
  } else if (download) {
    lines.push(`**Response \`${okCode}\`:** the file content, as \`${okType}\`. ${ok.description ?? ''}`.trim());
  } else if (okType) {
    const media = ok.content[okType];
    const schema = norm(media.schema, ctx);
    let example = media.example ?? Object.values(media.examples ?? {})[0]?.value;
    let source = 'Example from the OpenAPI file';
    if (example === undefined) {
      example = sample(schema, '', ctx, { usesEnv: false, pathVars: new Set() });
      source = 'Sample built from the schema';
    }
    // The complete example, so that the block is valid JSON.
    const json = JSON.stringify(example);
    const fields = schema?.properties ? Object.keys(schema.properties) : [];
    const what = ok.description ? ` (${ok.description.replace(/\.$/, '')})` : '';
    const has = fields.length ? ` has the field${fields.length > 1 ? 's' : ''} ${fields.map(code).join(', ')}.` : '.';
    lines.push(`**Response \`${okCode}\`**${what}${has} ${source}:`);
    lines.push('');
    lines.push('```json');
    lines.push(json);
    lines.push('```');
  } else {
    lines.push(`**Response \`${okCode}\`:** ${ok.description ?? 'no body'}.`);
  }
  lines.push('');

  // Errors.
  const errorCodes = Object.keys(responses).filter((c) => !/^2/.test(c));
  if (errorCodes.length) {
    const err = norm(responses[errorCodes[0]], ctx);
    const errSchema = err?.content ? norm(Object.values(err.content)[0].schema, ctx) : null;
    if (errSchema?.properties) {
      const req = errSchema.required ?? Object.keys(errSchema.properties);
      const shape = {};
      for (const k of req) {
        const p = norm(errSchema.properties[k], ctx);
        shape[k] = p?.enum?.length === 1 ? p.enum[0] : '…';
      }
      const optional = Object.keys(errSchema.properties).filter((k) => !req.includes(k));
      lines.push(
        `**Errors:** ${errorCodes.map(code).join(' and ')} ${errorCodes.length > 1 ? 'return' : 'returns'} ${code(JSON.stringify(shape))}.` +
          (optional.length ? ` Optional: ${optional.map(code).join(', ')}.` : ''),
      );
    } else {
      lines.push(`**Errors:** ${errorCodes.map(code).join(' and ')}.`);
    }
  }

  return [START, '', '<details>', '', `<summary>${SUMMARY}</summary>`, '', ...lines, '', '</details>', '', END].join('\n');
}

// ---------------------------------------------------------------- pages

function listPages() {
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(join(ROOT, dir)).sort()) {
      const rel = posix.join(dir, name);
      if (statSync(join(ROOT, rel)).isDirectory()) walk(rel);
      else if (name.endsWith('.md')) out.push(rel);
    }
  };
  walk(PAGE_DIR);
  return [...out, ...EXTRA_PAGES];
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const MARKER_PAIRS = [
  [START, END],
  [INDEX_START, INDEX_END],
];

// An {% openapi %} tag is hand-written text. A generated part never holds one.
const OPENAPI_TAG = /\{%\s*openapi\b/;

// One generated part: a start marker, then text that holds no other start marker and no
// {% openapi %} tag, then the end marker. Without that limit, a page that lost one end marker
// matched from its start marker to the end marker of the next section, and the hand-written
// text between them was deleted.
const generatedPart = (start, end) =>
  new RegExp(`\\n*${escapeRe(start)}(?:(?!${escapeRe(start)}|${OPENAPI_TAG.source})[\\s\\S])*?${escapeRe(end)}`, 'g');

// The marker problems of a page. Each start marker must have an end marker after it, before
// the next start marker and before the next {% openapi %} tag. A pair with a tag between its
// markers is the start of one section and the end of the next one: each section lost a marker.
// An empty list means that strip() can remove each generated part.
function markerProblems(text) {
  const problems = [];
  const lineOf = (index) => text.slice(0, index).split('\n').length;
  for (const [start, end] of MARKER_PAIRS) {
    const marks = [...text.matchAll(new RegExp(`${escapeRe(start)}|${escapeRe(end)}`, 'g'))];
    const starts = marks.filter((m) => m[0] === start).length;
    const ends = marks.length - starts;
    const lost = [];
    let open = null;
    for (const m of marks) {
      if (m[0] === start) {
        if (open) lost.push(`the start marker on line ${lineOf(open.index)} has no end marker`);
        open = m;
      } else {
        if (!open) lost.push(`the end marker on line ${lineOf(m.index)} has no start marker`);
        else if (OPENAPI_TAG.test(text.slice(open.index, m.index))) {
          lost.push(`the start marker on line ${lineOf(open.index)} and the end marker on line ${lineOf(m.index)} have an {% openapi %} block between them, so each of the two sections lost a marker`);
        }
        open = null;
      }
    }
    if (open) lost.push(`the start marker on line ${lineOf(open.index)} has no end marker`);
    if (lost.length) problems.push(`${starts} start markers (${start}) and ${ends} end markers (${end}): ${lost.join(', ')}`);
  }
  return problems;
}

const SUMMARY_LINE = `<summary>${SUMMARY}</summary>`;

// Removes every generated part, so that the text is the hand-written page again.
// A <details> with our summary and no markers (for example after a GitBook edit) is removed too.
// That block ends at its own </details>: the match does not cross an {% openapi %} tag or the
// start of another <details>, because the text after them is not part of the block.
function strip(text) {
  return text
    .replace(generatedPart(START, END), '')
    .replace(generatedPart(INDEX_START, INDEX_END), '')
    .replace(
      new RegExp(`\\n*<details>\\s*${escapeRe(SUMMARY_LINE)}(?:(?!${OPENAPI_TAG.source}|<details>)[\\s\\S])*?</details>\\n*`, 'g'),
      (m, offset, all) => (offset + m.length === all.length ? '\n' : '\n\n'),
    );
}

// Generated text that strip() cannot remove: a block that lost its </details>, or an index
// table that lost both markers. A write would leave that text on the page and add a second
// copy next to it.
function leftoverProblems(text) {
  const rest = strip(text);
  const problems = [];
  if (rest.includes(SUMMARY_LINE)) problems.push(`a "${SUMMARY}" block has no </details> before the next {% openapi %} block or <details>`);
  if (rest.includes(INDEX_HEADER)) problems.push(`an operation index table has no ${INDEX_START} and ${INDEX_END} markers around it`);
  return problems;
}

function blocksOf(text) {
  const out = [];
  for (const m of text.matchAll(BLOCK)) {
    const attrs = Object.fromEntries([...m[1].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
    out.push({ start: m.index, end: m.index + m[0].length, path: attrs.path, method: (attrs.method ?? '').toLowerCase() });
  }
  return out;
}

function operation(file, block) {
  const op = spec.paths?.[block.path]?.[block.method];
  if (!op) errors.push(`${file}: no operation ${block.method.toUpperCase()} ${block.path} in ${SPEC_FILE}`);
  return op;
}

function withSections(file, text) {
  let out = '';
  let last = 0;
  for (const block of blocksOf(text)) {
    out += text.slice(last, block.end);
    last = block.end;
    const op = operation(file, block);
    if (op) out += `\n\n${section(block.path, block.method, op)}`;
  }
  return out + text.slice(last);
}

function headingBefore(text, index) {
  const lines = text.slice(0, index).split('\n').reverse();
  const h = lines.find((l) => /^#{1,6} /.test(l));
  return h ? h.replace(/^#+\s*/, '').trim() : '';
}

function withIndex(file, text, pages) {
  const blocks = blocksOf(text);
  const rows = [];
  for (const block of blocks) {
    const op = operation(file, block);
    if (!op) continue;
    const key = `${block.method} ${block.path}`;
    const candidates = pages.get(key) ?? [];
    const target = candidates.find((p) => posix.dirname(p) === posix.dirname(file)) ?? candidates[0];
    // posix.relative, so that the link is the same on every operating system.
    const href = target ? posix.relative(posix.dirname(file), target) : '';
    const link = target ? `[${href}](${href})` : '—';
    const name = headingBefore(text, block.start) || op.description || op.operationId;
    rows.push(`| ${cell(name)} | \`${block.method.toUpperCase()}\` | \`${block.path}\` | ${link} |`);
  }
  const table = [
    INDEX_START,
    '',
    `Every path starts with \`${BASE_URL}\`. The page of each operation has a plain-text request and response section below its interactive block.`,
    '',
    INDEX_HEADER,
    '| --- | --- | --- | --- |',
    ...rows,
    '',
    INDEX_END,
  ].join('\n');
  // Below the last "## " heading before the first block, or directly before the first block.
  const head = text.slice(0, blocks[0].start);
  const h2 = [...head.matchAll(/^## .*$/gm)].pop();
  const at = h2 ? h2.index + h2[0].length : blocks[0].start;
  const sep = h2 ? '\n\n' : '';
  return `${text.slice(0, at)}${sep}${table}${h2 ? '' : '\n\n'}${text.slice(at)}`;
}

// ---------------------------------------------------------------- self-test

// Sample pages that prove the marker rules. No file is read or written.
function selfTest() {
  const block = (path) => `{% openapi src="${SPEC_FILE}" path="${path}" method="get" %}\n[${SPEC_FILE}](${SPEC_FILE})\n{% endopenapi %}`;
  const details = `<details>\n\n<summary>${SUMMARY}</summary>\n\n**Request:** \`GET /a\`\n\n</details>`;
  const part = `${START}\n\n${details}\n\n${END}`;
  const index = `${INDEX_START}\n\n${INDEX_HEADER}\n| --- | --- | --- | --- |\n\n${INDEX_END}`;
  const second = `### Generate Agent in Folder\n\n${block('/b')}`;
  const written = `# Folders\n\n### Get Folder Agents\n\n${block('/a')}\n\n### Generate Agent in Folder\n\n${block('/b')}\n`;
  const generated = `# Folders\n\n### Get Folder Agents\n\n${block('/a')}\n\n${part}\n\n### Generate Agent in Folder\n\n${block('/b')}\n\n${part}\n`;
  const withoutEnd = generated.replace(END, '');
  const withoutStart = generated.replace(START, '');
  const withoutMarkers = generated.replace(START, '').replace(END, '');
  // The first section lost its end marker and the second section lost its start marker.
  const crossed = withoutEnd.replace(new RegExp(`${escapeRe(START)}(?![\\s\\S]*${escapeRe(START)})`), '');
  // No section has a marker, and the first section also lost its </details>.
  const allLost = generated.replaceAll(START, '').replaceAll(END, '').replace('</details>', '');
  const withIndexPart = `# Folders\n\n## Summary\n\n${index}\n\n${block('/a')}\n`;
  const cases = [
    ['a complete page has no marker problem', markerProblems(generated).length === 0],
    ['a complete page strips to the hand-written page', strip(generated) === written],
    ['a lost end marker is a problem', markerProblems(withoutEnd).length === 1],
    ['a lost end marker names its counts', /^2 start markers .* and 1 end markers /.test(markerProblems(withoutEnd)[0] ?? '')],
    ['a lost end marker does not delete the next heading and block', strip(withoutEnd).includes(second)],
    ['a lost start marker is a problem', markerProblems(withoutStart).length === 1],
    ['a lost start marker does not delete the next heading and block', strip(withoutStart).includes(second)],
    ['an end marker before its start marker is a problem', markerProblems(`${END}\n\n${START}\n`).length === 1],
    ['a marker pair with an OpenAPI block between its markers is a problem', markerProblems(crossed).length === 1],
    ['a marker pair with an OpenAPI block between its markers does not delete the heading and block', strip(crossed).includes(second)],
    ['a block with no markers and no </details> is a problem', leftoverProblems(allLost).length === 1],
    ['a block with no markers and no </details> does not delete the next heading and block', strip(allLost).includes(second)],
    ['a complete page has no block that is left', leftoverProblems(generated).length === 0 && leftoverProblems(withoutMarkers).length === 0],
    ['a section with no markers has no marker problem', markerProblems(withoutMarkers).length === 0],
    ['a section with no markers is removed, so that a rerun replaces it', strip(withoutMarkers) === written],
    ['a complete index strips to the hand-written page', strip(withIndexPart) === `# Folders\n\n## Summary\n\n${block('/a')}\n`],
    ['a lost index end marker is a problem', markerProblems(withIndexPart.replace(INDEX_END, '')).length === 1],
    ['an index table with no markers is a problem', leftoverProblems(withIndexPart.replace(INDEX_START, '').replace(INDEX_END, '')).length === 1],
    ['a complete index has no table that is left', leftoverProblems(withIndexPart).length === 0],
  ];
  const failed = cases.filter(([, ok]) => !ok);
  for (const [name] of failed) console.error(`self-test failed: ${name}`);
  if (failed.length) process.exit(1);
  console.log(`self-test passed (${cases.length} cases)`);
  process.exit(0);
}

if (process.argv.includes('--self-test')) selfTest();

const check = process.argv.includes('--check');
const files = listPages();
const originals = new Map(files.map((f) => [f, readFileSync(join(ROOT, f), 'utf8')]));

// A page with a lost marker stops the run here, before a file is written.
let markerErrors = 0;
for (const [file, text] of originals) {
  const markers = markerProblems(text);
  for (const problem of markers.length ? markers : leftoverProblems(text)) {
    markerErrors += 1;
    console.error(`error: ${file}: ${problem}.`);
    if (process.env.GITHUB_ACTIONS) console.log(`::error file=${file}::A generated section is damaged: ${problem}.`);
  }
}
if (markerErrors) {
  console.error('No file was written. In each page above, add the lost marker or the lost </details> again, or delete what is left of the generated block or table. Then run node .github/scripts/gen-endpoint-md.mjs.');
  process.exit(1);
}

const sources = new Map(files.map((f) => [f, strip(originals.get(f))]));

// Single-operation pages, for the Page column of an index.
const pages = new Map();
for (const [file, text] of sources) {
  const blocks = blocksOf(text);
  if (blocks.length !== 1 || file.endsWith('README.md')) continue;
  const key = `${blocks[0].method} ${blocks[0].path}`;
  pages.set(key, [...(pages.get(key) ?? []), file]);
}

const stale = [];
let blockCount = 0;
let sectionPages = 0;
const indexPages = [];
for (const [file, text] of sources) {
  const blocks = blocksOf(text);
  blockCount += blocks.length;
  // A page with no block keeps no generated part: next is the hand-written text.
  let next = text;
  if (blocks.length) {
    next = withSections(file, text);
    if (file.endsWith('README.md') && blocks.length > 1 && next.split('\n').length > MAX_README_LINES) {
      next = withIndex(file, text, pages);
      indexPages.push(file);
    } else {
      sectionPages += 1;
    }
  }
  const current = originals.get(file);
  if (next === current) continue;
  stale.push(file);
  if (!check) writeFileSync(join(ROOT, file), next);
}

for (const e of errors) console.error(`error: ${e}`);
console.log(
  `${blockCount} {% openapi %} blocks: ${sectionPages} pages with sections, ${indexPages.length} README pages with an index table` +
    (indexPages.length ? ` (${indexPages.join(', ')})` : '') +
    `, ${warnings.size} warnings.`,
);
if (check) {
  if (stale.length) {
    console.log(`${stale.length} files are out of date:`);
    for (const f of stale) {
      console.log(`  ${f}`);
      if (process.env.GITHUB_ACTIONS) console.log(`::error file=${f}::The plain-text endpoint section is out of date. Run node .github/scripts/gen-endpoint-md.mjs and commit the result.`);
    }
    console.log('Run node .github/scripts/gen-endpoint-md.mjs and commit the result.');
  } else {
    console.log('Every plain-text endpoint section is up to date.');
  }
  process.exit(stale.length || errors.length ? 1 : 0);
}
console.log(stale.length ? `${stale.length} files written.` : 'No file changed.');
process.exit(errors.length ? 1 : 0);
