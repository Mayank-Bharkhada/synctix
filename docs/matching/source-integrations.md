# Matching — Source Integrations

## Adapter Pattern

Every source integration is isolated behind a standard adapter interface. Core matching logic never communicates with marketplace APIs directly — it only interacts with the adapter contract. This means a new source can be added, or an existing one changed, without touching the matching engine, normalization service or canonical entity service.

Each adapter is solely responsible for:
- Authenticating with its source
- Fetching and paginating through source data
- Respecting rate limits
- Returning data in the standard raw shape

Normalization is not the adapter's job. Adapters return data as close to raw as possible.

---

## Initial Sources

| Source | Entities |
|--------|---------|
| SeatGeek | Events, Venues, Performers |
| StubHub | Events, Venues, Performers |
| Vivid Seats | Events, Venues, Performers |
| Ticketmaster | Events, Venues, Attractions* |
| GoTickets | Events, Venues, Performers |
| Gametime | Events, Venues, Performers |
| TickPick | Events, Venues, Performers |

*Ticketmaster uses the term "Attraction" rather than "Performer". The adapter maps this to the standard shape.

---

## Credentials

All source credentials are stored in AWS Secrets Manager, scoped by source and environment. No credential values should ever appear in source control, environment files or logs.

---

## API Capability Matrix

To be completed during the source integration phase as each API is reviewed:

| Source | Pagination | Rate Limit | Incremental Sync |
|--------|-----------|-----------|-----------------|
| SeatGeek | Offset | Yes | updatedSince |
| StubHub | Offset | Yes | TBD |
| Vivid Seats | TBD | TBD | TBD |
| Ticketmaster | Page | Yes | modifiedSince |
| GoTickets | TBD | TBD | TBD |
| Gametime | TBD | TBD | TBD |
| TickPick | TBD | TBD | TBD |

---

## Adding a New Source

Adding a source requires no changes to the matching engine or canonical entity service. The steps are:

1. Build the new adapter following the standard interface
2. Add credentials to Secrets Manager
3. Register the adapter and add a sync schedule
4. Update the capability matrix above

---

## Sync Monitoring

For each source, track:
- Last successful sync per entity type
- Records fetched vs processed vs failed
- Consecutive failure count
- Authentication status

Alert when a sync interval is missed, authentication fails, error rates spike or record counts drop unexpectedly.
