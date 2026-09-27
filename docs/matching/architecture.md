# Matching — Architecture

## Principles

- The matching engine is the core product; marketplaces are data sources
- Source IDs must never become the canonical Synctix identity
- Source adapters are isolated from core matching logic
- Canonical data, source data and match relationships are separate concerns
- Matching uses multiple signals, not a single exact-field comparison
- Ambiguous results are flagged or returned as candidates rather than silently dropped
- Missing data is handled conservatively — no accidental hard deletes
- New sources must be addable without major core changes

---

## Data Flow

```
Data Sources
    ↓
Source Adapters         (isolated per marketplace)
    ↓
Raw Source Data         (persisted as-received)
    ↓
Normalization           (names, dates, locations)
    ↓
Canonical Entities      (events, venues, performers)
    ↓
Cross-Market Match Graph
    ↓
Matching & Ranking Engine
    ↓
Best Possible Match Per Supported Source
```

---

## System Components

| Component | Responsibility |
|-----------|---------------|
| Source Adapters | Communicate with each marketplace — isolated from core logic |
| Ingestion Service | Fetch and persist raw source records |
| Normalization Service | Convert source data into a consistent structure |
| Canonical Entity Service | Maintain authoritative Synctix events, venues and performers |
| Matching Engine | Find and rank equivalent records across sources |
| Match Graph | Store and query source-to-canonical relationships |
| Validation Service | Detect lifecycle changes and data inconsistencies |
| Admin / Review UI | Review ambiguous matches and monitor source health |

---

## Ingestion Order

Venues and performers must exist before events can be fully resolved. The recommended order is:

1. Venues
2. Performers
3. Events
4. Normalization
5. Canonical entity creation / update
6. Cross-market matching

---

## Error Handling Principles

- Authentication failures halt the sync job and alert immediately
- Rate limits are respected — backoff and retry rather than hammering
- Malformed responses are logged and skipped; the sync continues
- Partial synchronization does not trigger record deletion
- Jobs that exhaust retries go to a dead-letter queue for manual review
