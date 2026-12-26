# 0009. Size the header and footer from CSS variables

- Status: Accepted
- Date: 2026-12-25

## Context
"Raymond Cen" should sit at the same height on every page. The home nav should center in the viewport, but main is off center because the header and footer differ in height.

## Decision
Set header height to 2 x `--header-pad` + `--header-row` and footer height to 2 x `--footer-pad` + the 24px icons. The mark, Back and the name share one vertical center. The home nav adds header height minus footer height to its bottom padding, computed from the same variables.

## Alternatives considered
- Letting content set the header height: the mark and Back differ in size, so the name would move between pages.
- Centering the nav in main: it would sit off the viewport center.

## Consequences
Change a size through its variable and the nav follows. The 24px icon size is repeated as `1.5rem` in the nav padding, so changing the icons means changing both.

## Enforcement
None. A `--footer-icon` variable would remove the repeated value.
