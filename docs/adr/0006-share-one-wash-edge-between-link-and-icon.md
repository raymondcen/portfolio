# 0006. Share one wash edge between a link and its icon

- Status: Accepted
- Date: 2026-12-25

## Context
Back and the project links hold text plus an icon. SVG strokes can't use `background-clip`, so an icon is a masked box with its own gradient and would sweep separately from the text.

## Decision
Make the link the `.wash` and paint the link's gradient inside the icon at the icon's offset. BaseLayout measures `--wash-w`, `--wash-h`, `--icon-x` and `--icon-y`. Transition a registered `--wash-p` (0 at rest, 1 swept) and compute `background-position` from it.

## Alternatives considered
- Separate sweeps on the icon and the text: two edges cross the link instead of one.
- Transitioning `background-position` on the icon: a new measurement after a font load or resize would animate at rest.

## Consequences
One edge crosses the icon and the text at the same speed. Without JS the fallbacks reduce it to the icon's own sweep.

## Enforcement
None. The pattern is the `.wash > .icon-wash` selector in `global.css`.
