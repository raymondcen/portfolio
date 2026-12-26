# 0005. Animate color changes with a constant-speed diagonal wash

- Status: Accepted
- Date: 2026-12-25

## Context
Hover color changes use a diagonal green edge over ink (docs/design.md, "Diagonal wash animation"). Elements range from 16px icons to long titles.

## Decision
Paint a hard-stop 45° gradient at 200% size and slide `background-position` from `100% 0` (ink) to `0 100%` (green). At rest the edge is on the bottom-left corner and it ends on the top-right.

- Duration is `--wash-size` (width plus height in px) times `--wash-ms-per-px`. A ResizeObserver in BaseLayout sets `--wash-size`, so it stays right through resizes, wrapping, the late web font and hidden blocks being shown. 240 is the fallback without JS.
- A selected project title holds the green end, so deselecting runs the same transition back.
- An open accordion title drops the gradient to show solid green, since `.wash` paints text only through it.
- Button fills use the same gradient without `background-clip: text` so the label keeps its color.

## Alternatives considered
- A plain color fade: design.md replaced it with the wash.
- One fixed duration: the edge would cross long titles faster than short ones.

## Consequences
The edge moves at the same pixel speed everywhere with one speed setting. Text washes need a measuring script.

## Enforcement
None. A stylelint-style rule against `transition: color` in `src/` would cover it.
