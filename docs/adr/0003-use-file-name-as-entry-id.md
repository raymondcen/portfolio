# 0003. Use the file name as the entry id

- Status: Accepted
- Date: 2026-12-25

## Context
Projects need a stable id for `data-slug` and popover ids.

## Decision
Use the id the glob loader derives from the file name. Frontmatter has no slug field.

## Alternatives considered
- A slug field in frontmatter: the slug and the file name could drift apart.

## Consequences
One source for the id. Renaming a file changes its id.

## Enforcement
The schemas define no slug field, so nothing can read one.
