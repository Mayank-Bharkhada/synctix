# Availability — Overview

Part of the [Synctix platform](../platform/overview.md). Depends on canonical event identities from the [Matching](../matching/overview.md) project.

## Purpose

Syncs real-time ticket inventory and availability data across all supported sources. Consumers query availability by canonical event — no marketplace-specific inventory schemas or listing IDs needed.

---

## Dependency on Matching

Availability does not resolve event identity. It relies on Matching to have already established a canonical event ID and the source-to-canonical event mappings for each marketplace. These mappings are what Availability uses to associate marketplace inventory with the correct canonical event.

---

## Core Responsibilities

- Pull ticket listings and availability from each source on a defined schedule
- Normalize availability data against canonical event, venue and performer IDs
- Detect and track inventory changes — new listings, price changes, sold out, removed
- Make unified availability data queryable by canonical event ID
- Track availability history for analytics and pricing intelligence
- Handle source outages conservatively — a missed sync does not mean inventory is gone

---

## Data Concepts

For each canonical event and each source, Availability tracks:

- Whether tickets are available
- Listing count
- Price range (min / max)
- Currency
- Section-level breakdown where the source provides it
- When the data was last synced and last seen

---

## Sync Strategy

- Full sync on initial ingestion per source
- Incremental syncs at short intervals (frequency depends on source and event proximity)
- Webhook-triggered re-sync where sources support it
- Same conservative soft-delete pattern as Matching — a record absent from one sync is not immediately deactivated

---

## Status

Planned. Specification begins after Matching reaches the external-facing service phase.
