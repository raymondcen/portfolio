# 0011. Limit the carousel dots to five

- Status: Accepted
- Date: 2026-12-25

## Context
The About carousel takes any number of photos and the dots sit over the image.

## Decision
Show at most 5 dots, centered on the active one and pinned at both ends. Three are full size: the active one and its neighbors, shifted inward on the first and last photo. Dots outside the window collapse to zero width and are `inert`. A change moves the color first (120ms), then slides and resizes the row (250ms). Each 14 x 24 hit area uses margins of (dot + gap - 14) / 2 to keep the 6px gap.

## Alternatives considered
- One visible dot per photo: the row grows with the photo count.
- Hiding dots outside the window: the row would jump instead of slide.

## Consequences
The row keeps its size for any photo count. Hit areas are smaller than 44px and those of two small neighbors overlap by 3px. The arrow keys are the keyboard path.

## Enforcement
None. The window math could move to `src/lib/` with a property test.
