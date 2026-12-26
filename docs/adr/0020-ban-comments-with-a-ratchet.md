# 0020. Ban comments with a ratcheted script

- Status: Accepted
- Date: 2026-12-25

## Context
The audit on 2026-12-25 removed or reclassified every inline comment in `src/`, `worker/`, `scripts/` and the root config files. Without a check they would return. The repo has no linter, and comments sit in TypeScript, CSS and all three parts of `.astro` files.

## Decision
`scripts/lint-comments.mjs` counts non-exempt comments with the TypeScript parser already installed and fails when the count passes `scripts/comment-baseline.json`. Exempt: `/** */` docs in scripts, notes that start with `EXTERNAL:` and `// @ts-check`. When the count drops, the script lowers the baseline.

## Alternatives considered
- ESLint and Stylelint with an Astro plugin: several new dependencies for one rule.
- A regex search: it can't tell comments from URLs, strings and regexes.

## Consequences
New explanations go to names, ADRs or API docs. The script can't judge whether an `EXTERNAL:` note is really external, so review has to.

## Enforcement
`npm run lint:comments`, which CI runs on pull requests and pushes to `main`.
