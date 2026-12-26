# 0017. Store the last track in KV

- Status: Accepted
- Date: 2026-12-25

## Context
After a pause Spotify can drop the session, and recently-played may then return an older song than the paused one.

## Decision
Save the last track the Worker saw in KV with `at`, the time playing started or the pause timestamp. A cron runs every minute so changes are recorded while nobody is on the site. When there is no current track, return the newer of the KV entry and recently-played. Write only when the track or the playing flag changes. The cron never touches the edge cache.

## Alternatives considered
- Recently-played alone: an older song can replace the paused one.
- Saving only on page requests: plays and pauses with no visitors would be missed.
- Writing on every run: it would write every minute with nothing new.

## Consequences
A paused song survives a dropped session. The Worker now needs a KV namespace and a cron trigger.

## Enforcement
The write check is in `remember()` in `worker/index.ts`. No test.
