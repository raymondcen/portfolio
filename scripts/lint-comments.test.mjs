import assert from 'node:assert/strict';
import test from 'node:test';
import { comments } from './lint-comments.mjs';

const banned = (path, text) => comments(path, text).filter((c) => !c.exempt).map((c) => c.line);

test('scripts: merges line comments and ignores strings, regexes and exempt forms', () => {
  const text = [
    '// one',
    '// still one',
    "const url = 'https://x.dev'; // two",
    'const re = /\\/\\/ no/; const t = `// no ${url /* three */}`;',
    '/** API doc */',
    'export const a = 1;',
    '// EXTERNAL: upstream bug',
    '// continued',
    'export const b = 2;',
  ].join('\n');
  assert.deepEqual(banned('a.ts', text), [1, 3, 4]);
});

test('css: ignores strings and exempts only the EXTERNAL prefix', () => {
  assert.deepEqual(banned('a.css', 'a { content: "/* no */"; } /* yes */\n/* EXTERNAL: spec */'), [1]);
});

test('astro: finds comments in every region', () => {
  const text = [
    '---',
    '// frontmatter',
    'const a = 1;',
    '---',
    '<p>Text // not a comment, see https://x.dev</p>',
    '{/* markup */}',
    '<!-- html -->',
    '<ul class:list={["a", a && "b"]}>{[1].map((i) => (<li>{i}</li>))}</ul>',
    '<script is:inline>',
    '  // script',
    '</script>',
    '<style>',
    '  /* style */',
    '</style>',
  ].join('\r\n');
  assert.deepEqual(banned('a.astro', text), [2, 6, 7, 10, 13]);
});
