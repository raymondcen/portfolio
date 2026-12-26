# 0013. Size the bio panel from the photo

- Status: Accepted
- Date: 2026-12-25

## Context
On desktop the bio panel should match the photo's top and height for any text length.

## Decision
Give the bio `contain: size` so its text doesn't count toward the row height. The photo sets the height, the bio stretches to it and scrolls if the text outgrows it.

## Alternatives considered
- Plain flex stretch: long text would make the row taller than the photo.

## Consequences
The two panels always line up. Long text scrolls inside the panel.

## Enforcement
None.
