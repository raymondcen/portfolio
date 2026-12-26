# 0008. Keep content usable without JavaScript

- Status: Accepted
- Date: 2026-12-25

## Context
Pages are static HTML. Some controls need a script: carousel dots and arrows, project selection and the sliding highlight.

## Decision
Put all content in the HTML and let scripts add controls. Script-only controls start `hidden` or `display: none`. On Projects a `<noscript>` style drops the viewport lock so the stacked detail blocks scroll with the page, and each button keeps its own selected background until the highlight is placed.

## Alternatives considered
- Rendering content or controls from scripts: without JS the content would be missing or the controls would do nothing.

## Consequences
Photos still swipe and every project stays readable and indexable. Each scripted feature needs a defined no-JS state.

## Enforcement
None. A browser test with JS disabled would cover it.
