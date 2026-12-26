# 0016. Poll now-playing and keep the last good track

- Status: Accepted
- Date: 2026-12-25

## Context
The About Listening cell shows live data from `/api/now-playing`, which can fail, stall or return nothing new.

## Decision
Keep the server-rendered fallback until a fetch returns `playing` or `recent`. Poll every 30s while the tab is visible.

- A failed fetch keeps the last good data and recomputes its time. If that data was `playing` it becomes "Last played" now, so "Listening now" never sticks.
- A 10s timeout sends a stalled request down the failure path.
- The playlist link is one reused element and the label is rebuilt only when the playlist changes, so a poll never drops its focus or hover. Its focus ring is inset because the label clips anything outside its box.
- There is no `aria-live`.

## Alternatives considered
- Clearing the cell on failure: one failed request would remove good data.
- Rebuilding the label on every poll: the playlist link would lose focus and hover.
- `aria-live`: repeated announcements would be noise.

## Consequences
The cell never shows an error. It can lag a change by one poll, and screen reader users aren't told when the track changes.

## Enforcement
None. docs/design.md section 5 has manual test cases.
