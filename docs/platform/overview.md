# Synctix — Platform Overview

## What Is Synctix?

Synctix is a unified ticketing intelligence platform. It provides the infrastructure layer that connects, normalizes and synchronizes event data across secondary ticket marketplaces and future data sources.

The platform is composed of three standalone projects that share a common data foundation:

| Project | Purpose |
|---------|---------|
| **Matching** | Resolves event, venue and performer identity across all sources |
| **Availability** | Syncs real-time ticket inventory and availability across sources |
| **POS Syncing** | Posts ticket inventory to marketplaces and handles inbound sales |

---

## How the Projects Relate

```
┌──────────────────────────────────────────────────────────────────────┐
│                              SYNCTIX                                 │
│                                                                      │
│  ┌──────────────────┐   ┌──────────────────┐   ┌─────────────────┐  │
│  │    Matching      │   │   Availability   │   │   POS Syncing   │  │
│  │                  │   │                  │   │                 │  │
│  │ Who is this      │──▶│ What tickets are │   │ Post listings → │  │
│  │ event / venue /  │   │ available for    │   │ marketplaces    │  │
│  │ performer?       │   │ this event?      │   │ ← receive sales │  │
│  └──────────────────┘   └──────────────────┘   └─────────────────┘  │
│           ▲                      ▲                      ▲            │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                    Shared Data Sources                         │  │
│  │    SeatGeek · StubHub · Vivid Seats · Ticketmaster             │  │
│  │    GoTickets · Gametime · TickPick                             │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

Matching is built first. It produces the canonical entity identities and source event ID mappings that Availability and POS Syncing both depend on.

---

## What Each Project Gives Users

### Matching
Submit an event name, venue, performer and date — get back the best matching record from every connected marketplace, including each marketplace's own event ID, matched metadata and a confidence score.

### Availability
Query real-time ticket availability for any canonical event across all sources from one place, without needing to understand each marketplace's inventory schema.

### POS Syncing
Post ticket inventory once. POS Syncing lists those tickets across every connected marketplace, receives incoming sales, handles fulfillment confirmation and prevents double-sells when the same ticket is listed in multiple places simultaneously.

---

## Initial Data Sources

| Source | Matching | Availability | POS |
|--------|---------|-------------|-----|
| SeatGeek | ✓ | ✓ | TBD |
| StubHub | ✓ | ✓ | TBD |
| Vivid Seats | ✓ | ✓ | TBD |
| Ticketmaster | ✓ | ✓ | TBD |
| GoTickets | ✓ | ✓ | TBD |
| Gametime | ✓ | ✓ | TBD |
| TickPick | ✓ | ✓ | TBD |

New sources can be added to any project without changes to core logic.

---

## Shared Principles

- Source IDs never become canonical Synctix identities
- Source adapters are isolated from core business logic
- Canonical data, source data and relationships are separate concerns
- Missing data is handled conservatively — no accidental hard deletes
- New sources are addable without redesigning core services
- All sensitive operations are auditable
- No credentials in source control

---

## Build Order

1. **Matching** — establishes canonical event/venue/performer identities and the source event ID mappings per marketplace. Required by both other projects.
2. **Availability** — uses canonical IDs to sync and expose inventory data per event per source.
3. **POS Syncing** — uses canonical IDs and source event ID mappings to post listings to the right event on each marketplace, then handles inbound sales and fulfillment.
