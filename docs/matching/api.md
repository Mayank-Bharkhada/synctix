# Matching — External Matching Service

## Purpose

The external-facing matching service accepts an event name, venue, performer and date from a consumer and returns the best available matching record from every supported source.

Consumers never need to know which source has the event or what ID that source uses. Synctix handles all of that internally.

---

## Input

A consumer submits:

| Field | Required | Notes |
|-------|----------|-------|
| Event name | Yes | As known by the caller |
| Venue | Yes | |
| Performer | Yes | |
| Event date | Yes | |
| Requested sources | No | Defaults to all supported sources |
| City / state / country | No | Helps disambiguate when venue names are not unique |

---

## Output

One result per source, containing:

- The source marketplace name
- The source's own event ID
- The matched event name, venue, performer and date as they appear in that source
- A confidence score (0–1)
- The match method used (exact, normalized, fuzzy or manual)
- A match status

---

## Match Result Statuses

| Status | Meaning |
|--------|---------|
| MATCHED | Result meets the configured confidence threshold |
| CANDIDATE | Potential match — below threshold, flagged for review |
| NO_MATCH | No sufficiently reliable match found for this source |
| SOURCE_UNAVAILABLE | Source could not be reached at the time of the request |

The service never returns an unrelated record. If no candidate meets the acceptance threshold, the result for that source is NO_MATCH.

---

## Planned Capabilities

- Retrieve a previously submitted matching request by ID
- Standalone venue matching
- Standalone performer matching
