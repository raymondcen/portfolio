# 0012. Show carousel arrows on hover or focus-visible

- Status: Accepted
- Date: 2026-12-25

## Context
The arrows appear on desktop while the pointer is over the photo and have to appear for keyboard users.

## Decision
Show them on `:hover` or `:has(:focus-visible)`, in CSS only.

## Alternatives considered
- `:focus-within`: a clicked arrow or dot keeps focus, which would hold the arrows after the pointer leaves.

## Consequences
The arrows fade out when the pointer leaves, even after a click.

## Enforcement
None.
