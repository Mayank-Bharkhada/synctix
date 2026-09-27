# Synctix — Platform Architecture

## Technology Stack

| Area | Technology | Purpose |
|------|-----------|---------|
| Backend | Node.js + TypeScript + Express | APIs, integrations, business logic |
| Frontend / Admin | React + TypeScript | Monitoring, review, administration |
| Database | MongoDB | Canonical and source data |
| Queue | Redis + BullMQ | Background sync and processing |
| Infrastructure | AWS | Application and data hosting |
| Secrets | AWS Secrets Manager | Secure credential storage |
| API Docs | OpenAPI / Swagger | External and internal API documentation |
| Monitoring | Logs, metrics, error tracking | Operational visibility |

---

## Shared Infrastructure

Each project is a standalone service, but all three share the same underlying infrastructure:

- **MongoDB** — canonical entity collections are owned by Matching and treated as read-only reference data by Availability and POS Syncing.
- **Redis / BullMQ** — all background processing runs through queues. Each project's queues are namespaced separately.
- **AWS Secrets Manager** — all source credentials are stored here, namespaced by project and environment. Never in environment files or source control.

---

## Environments

| Environment | Purpose |
|-------------|---------|
| Development | Local development, test data |
| Staging | Integration testing with real source credentials (limited scope) |
| Production | Live traffic |

---

## Security Principles

- No credentials in source control
- Data encrypted in transit and at rest where applicable
- Least-privilege access on all infrastructure
- All external-facing services protected by authentication and authorization
- Admin and manual-review operations are audited
- Credential rotation enforced

---

## Monitoring

Each project surfaces the same core signals:

- Source integration health and last successful sync
- Running, failed and pending background job counts
- Records processed vs failed
- Unmatched or unresolved record counts
- Manual intervention queue depth
