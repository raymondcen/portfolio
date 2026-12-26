# 0001. Inline all CSS

- Status: Accepted
- Date: 2026-12-25

## Context
Going back from Resume to Home flashed an unstyled frame (commit 2d1d143) while the separate stylesheet revalidated.

## Decision
Set `build.inlineStylesheets: 'always'` so every page carries its own CSS.

## Alternatives considered
- External stylesheets: a page can paint before the stylesheet has revalidated.

## Consequences
Back navigation never paints an unstyled frame. Each page repeats the shared CSS instead of caching one file.

## Enforcement
The setting in `astro.config.mjs`. No test. A check that `dist/**/*.html` has no `rel="stylesheet"` would cover it.
