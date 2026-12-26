# 0018. Limit the effect of Spotify and KV failures

- Status: Accepted
- Date: 2026-12-25

## Context
One request can call Spotify's token, player and playlist endpoints plus KV. Each can fail or stall, and not all are needed for an answer.

## Decision
Time out every Spotify call after 5s so a stall returns 503 instead of hanging. Log KV failures and continue. A playlist name that can't be read becomes null and the label shows no playlist. Fetch the name only while playing, since the page shows it only then. Cache names for the life of the isolate, successes only, so a failure retries.

## Alternatives considered
- Failing the request on any error: a KV or playlist error would hide a track that is known.
- Caching failed playlist lookups: one failure would last for the life of the isolate.

## Consequences
Only token and player failures return 503. A KV or playlist problem shows up in the logs, not on the page.

## Enforcement
None. Tests with a stubbed `fetch` and KV would cover it.
