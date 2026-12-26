# 0004. Prepare project images before they are shown

- Status: Accepted
- Date: 2026-12-25

## Context
Project images sit in hidden blocks and popovers. Lazy images in hidden blocks don't start loading until shown, so the first click on a project flashed blank. Images without a known size shift the layout or collapse the popover to its close button.

## Decision
Load thumbnails eagerly and set `width` and `height` to the display size, at most 220px tall. Give the enlarged image its final size up front and show the thumbnail as its background until the full image loads.

## Alternatives considered
- Lazy thumbnails: the first click flashed blank.
- Sizing the popover from the loaded image: it collapses to the close button until the load finishes.

## Consequences
No blank frame or layout shift on select or enlarge. Every project thumbnail downloads on page load, including the ones never opened.

## Enforcement
None. A browser test that asserts the popover size before the image loads would cover it.
