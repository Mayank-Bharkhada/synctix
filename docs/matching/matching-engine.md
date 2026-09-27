# Matching — Matching Engine

## Purpose

The matching engine determines whether records from different sources represent the same real-world event, venue or performer. It produces a confidence score, a match method and a status for every relationship it evaluates.

---

## Matching Signals

No single field determines a match. The engine combines all available evidence:

| Signal | Purpose |
|--------|---------|
| Event name | Primary identity signal |
| Performer | Confirms the underlying attraction |
| Venue | Confirms physical location |
| Event date / time | Strong temporal constraint |
| City / state / country | Geographic validation |
| Coordinates | Location validation |
| Aliases and history | Handles naming variations across sources |
| Source metadata | Additional supporting evidence |

---

## Matching Pipeline

Each entity type — event, venue, performer — runs through the same sequence:

1. **Candidate generation** — filter by strong constraints to reduce the comparison space to plausible candidates only
2. **Exact matching** — compare exact normalized values; highest confidence, lowest ambiguity
3. **Normalized matching** — compare after case folding, punctuation removal and whitespace trimming; catches minor formatting differences
4. **Fuzzy matching** — similarity comparison for legitimate naming differences; only applied when exact and normalized matching fail, and only accepted above a threshold
5. **Confidence calculation** — weight each matched signal and combine into a 0–1 score
6. **Validation** — cross-check date, venue and performer; a name match alone is not sufficient for an event
7. **Candidate ranking** — sort by descending confidence and apply thresholds
8. **Ambiguity handling** — when multiple candidates have similar scores, flag as candidates for manual review

---

## Confidence Thresholds

| Result | Condition |
|--------|-----------|
| MATCHED | Score meets the configured match threshold |
| CANDIDATE | Score is above the floor but below the match threshold |
| NO_MATCH | Score is below the floor |

Thresholds are configurable per entity type and per source. They should be set conservatively initially and tuned based on real-world data.

---

## Normalization Rules

Applied before any comparison step:

- Lowercase and trim whitespace
- Remove punctuation and special characters
- Unicode normalization to handle accented characters
- Expand common abbreviations (e.g. `St.` → `Saint`, `Ft.` → `Fort`)
- Venue-specific rules: strip leading `The`, normalize arena/stadium/center suffixes
- Performer aliases: each performer has a canonical alias list used for comparison
- City and state normalization: short forms expanded to full names
- Date and time: all dates converted to UTC; local date and time preserved separately

---

## Cross-Market Match Graph

When a source entity is matched to a canonical entity, an EntityMatch record is created. This graph of relationships is the primary lookup when an external request comes in — the engine finds the top canonical candidate and then returns the corresponding source record for each marketplace.

---

## Duplicate Detection

| Scenario | Handling |
|----------|---------|
| Duplicate records within the same source | Detected via source ID and normalized fingerprint; newest kept, flagged for review |
| Equivalent records across sources | Linked to the same canonical entity via cross-market matching |
| Duplicate canonical entities | Detected via normalized name, date and venue; merged or rejected via admin review |
| All merge and reject decisions | Recorded in EventHistory |

---

## Event Lifecycle Handling

The validation service monitors source records for lifecycle signals and updates canonical entities accordingly:

| Status | Trigger |
|--------|---------|
| ACTIVE | Record present, no lifecycle flag |
| POSTPONED | Source signals postponement, new date not yet known |
| RESCHEDULED | New date confirmed by source |
| CANCELLED | Source signals cancellation |
| RELOCATED | Source signals new venue |
| COMPLETED | Event date is past and record confirmed complete |
| DELETED | Record absent from source beyond the configured threshold |
| UNKNOWN | Conflicting signals or insufficient data to determine state |

All lifecycle changes are appended to EventHistory.

---

## Match Quality Measurement

Track these continuously and use them to improve the engine:

- Percentage of source events successfully matched to a canonical entity
- Distribution of match methods (exact / normalized / fuzzy / manual)
- Distribution of confidence scores
- CANDIDATE rate — a high rate suggests the threshold is too conservative
- Manual override rate — a consistently high rate points to a systematic engine weakness
- False positive rate — discovered through manual review and user feedback
