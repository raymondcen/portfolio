# 0010. Hide alt text while images load

- Status: Accepted
- Date: 2026-12-25

## Context
Browsers can paint an image's alt text before the image, which flashes text.

## Decision
Set `color: transparent` on every `img` in `global.css`.

## Alternatives considered
- Leaving the browser default: alt text flashes before a photo paints.
- Removing the alt text: screen readers need it.

## Consequences
No flash, and screen readers still read the alt text. Sighted visitors see no text if an image fails.

## Enforcement
The global rule applies to every image.
