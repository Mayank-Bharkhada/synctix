# Matching — Data Models

## Layers

There are three distinct layers of data:

1. **Source data** — raw and normalized records as received from each marketplace. The original payload is always preserved.
2. **Canonical data** — Synctix's authoritative, source-independent entities. These are the single source of truth for event, venue and performer identity.
3. **Match data** — the relationships between source records and canonical entities, plus the history of every matching decision.

---

## Canonical Entities

### CanonicalEvent
The authoritative record for a real-world event. Not tied to any single source.

Key fields: internal ID, name, normalized name, date, local date/time, timezone, venue reference, performer references, lifecycle status.

### CanonicalVenue
The authoritative record for a real-world venue.

Key fields: internal ID, name, normalized name, address, city, state, country, postal code, coordinates.

### CanonicalPerformer
The authoritative record for a real-world performer or attraction.

Key fields: internal ID, name, normalized name, known aliases, category, genre.

---

## Source Records

One record per entity per source. Each source record holds:
- The source name and source-assigned ID
- A reference to its canonical entity (null until matched)
- The raw payload exactly as received
- A normalized version of the data
- Sync tracking fields: `lastSeenAt`, `lastSyncedAt`, `missingSyncCount`, `isActive`, `isDeleted`

Source records for events, venues and performers follow the same pattern.

---

## Match Records

### EntityMatch
Records the relationship between a source record and its canonical entity.

Key fields: source, source entity ID, canonical entity ID, entity type, confidence score, match method, engine version, match status, optional manual review info.

### Match Request
An external request submitted to the matching service.

Key fields: request ID, input fields (event name, venue, performer, date), requested sources, status.

### Match Result
One result per source per request.

Key fields: request ID, source, source event ID, matched event name/venue/performer/date, confidence, method, status.

---

## Operational Records

### SyncJob
Tracks the execution of a synchronization run per source and entity type.

Key fields: source, entity type, status, fetched/processed/failed counts, errors, retry count, timestamps.

### EventHistory
Immutable audit trail. Every change to a canonical entity — whether from a source sync or a manual decision — is appended here.

Key fields: entity ID, entity type, field changed, old value, new value, source, changed by, timestamp.

---

## Key Statuses

### Event Lifecycle
`ACTIVE` · `POSTPONED` · `RESCHEDULED` · `CANCELLED` · `RELOCATED` · `COMPLETED` · `DELETED` · `UNKNOWN`

### Match Result Status
`MATCHED` — meets confidence threshold
`CANDIDATE` — potential match, needs review or more evidence
`NO_MATCH` — no sufficiently reliable match found
`SOURCE_UNAVAILABLE` — source could not be queried

### Match Method
`exact` · `normalized` · `fuzzy` · `manual`

---

## Soft Delete Strategy

Source records are never hard-deleted because they were absent from one sync run. The process is:

1. Each sync updates `lastSeenAt` for every record that appears
2. Records absent from a run have `missingSyncCount` incremented
3. After a configured threshold, the record is marked inactive
4. A record is only marked deleted after validation confirms it is gone from the source
5. Every status change is written to `EventHistory`
