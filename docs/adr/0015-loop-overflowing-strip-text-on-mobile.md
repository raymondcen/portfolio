# 0015. Loop overflowing strip text on mobile

- Status: Accepted
- Date: 2026-12-25

## Context
Phones have no hover, so the hover scroll (0014) can't show the end of a long line.

## Decision
Below 900px, `src/scripts/marquee.ts` adds an `aria-hidden` copy of an overflowing line. Both slide left by one copy plus `--marquee-gap` and repeat, so the copy lands where the text began. Duration is that distance over `SPEED`, so every line moves at the same pace.

- The text is measured with the copy removed, since with the copy the box always overflows.
- A re-render with the same text leaves the loop running, so the 30s poll doesn't restart it.

## Alternatives considered
- An ellipsis only: the end of the line would be unreachable on touch.
- One text that scrolls and resets: the reset would be visible.

## Consequences
The loop has no visible reset. Reduced motion and desktop get no copy. Speed lives in the script and the gap in `global.css`.

## Enforcement
None.
