# 0019. Hold the tapped accordion row in place

- Status: Accepted
- Date: 2026-12-25

## Context
The mobile Projects list is a native `<details name>` accordion. Opening a row closes the open one above it, which pulls the tapped row up off screen.

## Decision
Record the tapped summary's viewport position on click and scroll by the difference on `toggle`, so the project expands downward.

## Alternatives considered
- The native behavior alone: the tapped row can leave the screen.
- A scripted accordion: the native one works without JS.

## Consequences
The tapped row stays put. Without JS the jump returns, which is acceptable.

## Enforcement
None. A browser test that compares the row position before and after a tap would cover it.
