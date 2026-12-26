# 0002. Store dates as YYYY-MM strings

- Status: Accepted
- Date: 2026-12-25

## Context
Entries have month precision. A date parsed with `z.coerce.date()` is UTC midnight and renders as the previous day in Pacific time, which can show the wrong month.

## Decision
Keep dates as quoted `"YYYY-MM"` strings from frontmatter to display. `src/lib/dates.ts` splits them by hand and never builds a `Date`.

## Alternatives considered
- `z.coerce.date()`: it shifts with the timezone.

## Consequences
YYYY-MM strings sort correctly as plain strings and `end >= start` is a string comparison. Date arithmetic would need its own helper.

## Enforcement
The `month` regex in `src/content.config.ts` fails the build on any other format.
