# 0014. Scroll overflowing strip text on hover with a transform

- Status: Accepted
- Date: 2026-12-25

## Context
Lines in the About strip stay on one line and can overflow, including "Listening now · {playlist}". At rest they should end in an ellipsis and on hover show the rest. The title has a wash that has to move with it.

## Decision
Wrap each line in a clip box around one text span. At rest and without JS the text is inline and the browser draws the ellipsis. On desktop, 100ms into a hover, the script adds `.scrolling`: the text becomes `inline-block`, the ellipsis turns off and `transform` slides it at 30px/s until its end shows.

- The wash sits on the text span so the gradient moves with it. The span lists the `background-position` transition so the sweep keeps its speed.
- `fit()` rounds the overflow up so the scroll never stops short of the last letter. A transform doesn't change widths, so it can measure mid-scroll.
- `.scrolling` comes off once the line is back and the wash has finished, so the ellipsis returns as the text lands.

## Alternatives considered
- `text-indent`: Chrome doesn't repaint `background-clip: text` smoothly when it moves.
- `inline-block` text at rest: the native ellipsis would hide the whole box.

## Consequences
Long titles are readable without changing the cell height. The script has to track when each line is at rest.

## Enforcement
None. A browser test for the ellipsis before and after a hover would cover it.
