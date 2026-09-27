# POS Syncing — Overview

Part of the [Synctix platform](../platform/overview.md). Depends on canonical event identities and source event ID mappings from the [Matching](../matching/overview.md) project.

## Purpose

POS Syncing is the two-way sales layer. Users post their ticket inventory to secondary marketplaces through Synctix, and Synctix handles the sales that come back — order notifications, fulfillment, cancellations and reconciliation.

```
User Inventory
    ↓  post listings
Secondary Marketplaces
    ↓  sales come back
Order Handling → Fulfillment / Cancellation / Reconciliation
```

---

## Dependency on Matching

Before a listing can be posted to a marketplace, Synctix needs to know that marketplace's own event ID for the event in question. That mapping comes from the Match Graph built by the Matching project. Without it, there is no way to post a listing to the correct event on a given marketplace.

---

## Core Responsibilities

### Outbound — Listing to Marketplaces

- Accept ticket inventory from the user
- Resolve the event to its canonical Synctix identity
- Use the Match Graph to get the correct source event ID for each target marketplace
- Post the listing to each marketplace via its adapter
- Track listing status per marketplace — active, sold, removed, price updated

### Inbound — Receiving Sales

- Receive sale and order notifications from each marketplace
- Normalize incoming order data against canonical event and venue identities
- Match the order to the original listing
- Mark the ticket as sold to prevent double-sells
- Notify the user of the sale
- Handle fulfillment — ticket delivery or transfer to the buyer
- Confirm fulfillment back to the marketplace
- Handle cancellations, disputes and refunds

---

## Double-Sell Prevention

When the same ticket is listed on multiple marketplaces simultaneously, it could theoretically sell in more than one place. POS Syncing prevents this by:

- Immediately marking the ticket as sold the moment a sale is received on any marketplace
- Triggering removal of the listing from all other marketplaces
- Flagging any conflicting subsequent sale for manual resolution

---

## Data Concepts

**Listing** — a ticket posted to a specific marketplace. Tracks the marketplace-assigned listing ID, the canonical event it belongs to, price, status and sync state.

**Inbound Order** — a sale received from a marketplace. Tracks the order and listing IDs, the canonical event, sale price, fulfillment status and the full audit trail.

---

## Status

Planned. Specification begins after Availability ingestion is established.
