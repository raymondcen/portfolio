# 0007. Keep the email address out of the HTML

- Status: Accepted
- Date: 2026-12-25

## Context
Scrapers harvest addresses from `mailto:` links and plain text in HTML.

## Decision
Store the user and domain in separate data attributes and join them in the footer script on page load. The item stays `hidden` without JS.

## Alternatives considered
- A plain `mailto:` link: scrapers can read it from the HTML.

## Consequences
The full address never appears in the built HTML. Visitors without JS don't see the email link and use LinkedIn. A scraper that runs JS can still read it.

## Enforcement
None. A check that no file in `dist/` contains the joined address would cover it.
