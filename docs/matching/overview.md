# Matching — Overview

Part of the [Synctix platform](../platform/overview.md). Built first — its canonical entity identities are the foundation the other two projects depend on.

## Purpose

Given an event name, venue, performer and date, the Matching service finds the best available matching record from every supported data source and returns each source's event ID, matched metadata, confidence score and match status.

Consumers never need to understand marketplace-specific IDs, naming conventions or schemas.

---

## Objectives

- Build a centralized, normalized event data foundation
- Cross-match events, venues and performers between all supported sources
- Maintain reliable source-to-canonical relationships
- Return the best possible match even when source names differ
- Handle duplicates, reschedules, postponements, cancellations, relocations and stale records
- Provide confidence scores, match methods and full traceability
- Remain extensible beyond secondary marketplaces

---

## Development Phases

| Phase | Scope |
|-------|-------|
| 1 – Foundation | Core infrastructure, config, logging |
| 2 – Source Integrations | Seven source connections and authentication |
| 3 – Data Foundation | Event, venue and performer ingestion and normalization |
| 4 – Cross-Market Matching | Entity relationships, duplicate handling, confidence scoring |
| 5 – Matching Service | External-facing matching capability |
| 6 – Lifecycle & Quality | Reschedule, cancellation, relocation and stale-data handling |
| 7 – Operations | Admin review, monitoring and audit |
| 8 – Expansion | Additional marketplaces and non-secondary sources |

---

## Success Criteria

- All approved sources can be ingested
- Equivalent entities can be linked across sources
- Best match is returned per source for a given event name, venue, performer and date
- Source IDs and matched metadata are returned
- The system correctly identifies when no reliable match exists
- Lifecycle changes are tracked
- Temporary source omissions do not cause accidental deletion
- Manual decisions are auditable
- New sources can be added without redesigning the core engine
