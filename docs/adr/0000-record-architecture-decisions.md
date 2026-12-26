# 0000. Record architecture decisions

- Status: Accepted
- Date: 2026-12-25

## Context
Reasons for non-obvious choices lived in inline comments and in docs/design.md. Inline comments sit next to code that agents copy, so explanations of shortcuts spread with the shortcuts.

## Decision
Record one decision per file in `docs/adr/`, numbered from 0000. Accepted records are immutable except for Status. A changed decision gets a new record that supersedes the old one. docs/design.md stays the source of truth for current behavior, tokens and implementation. ADRs hold the reasons.

## Alternatives considered
- Inline comments: they get copied along with the code they explain and drift from it.
- docs/design.md alone: it describes the site as built and is edited in place, so past reasoning and rejected options are lost.

## Consequences
Reasoning survives code changes. A behavior change may need both design.md and a new ADR.

## Enforcement
`npm run lint:comments` rejects new inline explanations (0020). Nothing checks that an ADR gets written.
