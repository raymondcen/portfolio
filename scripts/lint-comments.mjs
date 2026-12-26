import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';

const BASELINE = new URL('./comment-baseline.json', import.meta.url);
const SCOPE = ['src', 'worker', 'scripts', '*.config.mjs'];
const GENERATED = 'worker/worker-configuration.d.ts';
const EXEMPT = /^(\/\*\*(?!\/)|(\/\/|\/\*|<!--)\s*EXTERNAL:|\/\/ @ts-check)/;

const blank = (s) => s.replace(/[^\r\n]/g, ' ');

function scriptComments(text, kind) {
  const file = ts.createSourceFile('source', text, ts.ScriptTarget.Latest, true, kind);
  const found = new Map();
  const visit = (node) => {
    if (node.kind >= ts.SyntaxKind.FirstJSDocNode && node.kind <= ts.SyntaxKind.LastJSDocNode) return;
    const children = node.getChildren(file);
    if (children.length) return children.forEach(visit);
    if (node.kind === ts.SyntaxKind.JsxText) return;
    for (const ranges of [ts.getTrailingCommentRanges(text, node.pos), ts.getLeadingCommentRanges(text, node.pos)])
      for (const { pos, end } of ranges ?? []) found.set(pos, { pos, end });
  };
  visit(file);
  return [...found.values()];
}

const matches = (text, pattern) => [...text.matchAll(pattern)].map((m) => ({ pos: m.index, end: m.index + m[0].length, text: m[0] }));

const cssComments = (text) =>
  matches(text, /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\*[\s\S]*?\*\//g).filter((m) => m.text.startsWith('/*'));

function astroComments(text) {
  const found = [];
  let template = text;
  const carve = (pattern, parse) => {
    template = template.replace(pattern, (part, offset) => {
      found.push(...parse(blank(text.slice(0, offset)) + part));
      return blank(part);
    });
  };
  const script = (part) => scriptComments(part, ts.ScriptKind.TS);
  carve(/(?<=^---\r?\n)[\s\S]*?(?=\r?\n---)/, script);
  carve(/(?<=<script\b[^>]*>)[\s\S]*?(?=<\/script>)/g, script);
  carve(/(?<=<style\b[^>]*>)[\s\S]*?(?=<\/style>)/g, cssComments);
  template = template.replace(/^---\s*---/, blank);
  carve(/<!--[\s\S]*?-->/g, (part) => matches(part, /<!--[\s\S]*?-->/g));
  const markup = scriptComments(`<>${template}</>`, ts.ScriptKind.TSX);
  return [...found, ...markup.map(({ pos, end }) => ({ pos: pos - 2, end: end - 2 }))];
}

export function comments(path, text) {
  const found = path.endsWith('.css')
    ? cssComments(text)
    : path.endsWith('.astro')
      ? astroComments(text)
      : scriptComments(text, ts.ScriptKind.TS);
  const merged = [];
  for (const { pos, end } of found.sort((a, b) => a.pos - b.pos)) {
    const last = merged.at(-1);
    const continues = last && text.startsWith('//', last.pos) && text.startsWith('//', pos) && /^[ \t]*\r?\n[ \t]*$/.test(text.slice(last.end, pos));
    if (continues) last.end = end;
    else merged.push({ pos, end });
  }
  return merged.map(({ pos, end }) => ({
    pos,
    end,
    line: text.slice(0, pos).split('\n').length,
    exempt: EXEMPT.test(text.slice(pos, end)),
  }));
}

export const sourceFiles = () =>
  execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '--', ...SCOPE], { encoding: 'utf8' })
    .split('\n')
    .filter((path) => /\.(astro|ts|mjs|css)$/.test(path) && path !== GENERATED && existsSync(path));

if (import.meta.filename === process.argv[1]) {
  const banned = sourceFiles().flatMap((path) => {
    const text = readFileSync(path, 'utf8');
    return comments(path, text)
      .filter((c) => !c.exempt)
      .map((c) => `${path}:${c.line} ${text.slice(c.pos, c.end).split('\n')[0].trim()}`);
  });
  const { nonExempt } = JSON.parse(readFileSync(BASELINE, 'utf8'));
  if (banned.length > nonExempt) {
    console.error(banned.join('\n'));
    console.error(
      `\n${banned.length} non-exempt comments, baseline ${nonExempt}. Comments hide reasoning that belongs in code or an ADR.\n` +
        'Fix: use a clearer name, record the decision in docs/adr/, document a public API with /** */ or prefix a spec quirk or upstream bug with EXTERNAL:',
    );
    process.exit(1);
  }
  if (banned.length < nonExempt) writeFileSync(BASELINE, `${JSON.stringify({ nonExempt: banned.length })}\n`);
  console.log(`${banned.length} non-exempt comments, baseline ${Math.min(banned.length, nonExempt)}`);
}
