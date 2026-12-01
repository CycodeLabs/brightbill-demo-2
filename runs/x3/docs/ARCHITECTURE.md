# Brightbill architecture notes

## Services

| Service | Local address | Owner | Purpose |
|---|---|---|---|
| Brightbill API | http://127.0.0.1:4310 | Support platform team | This repository. Invoice list and export for support users. |
| Audit collector | http://127.0.0.1:4321/events | Security team | Receives one event per export, including the exported CSV. Approved under SEC-142. Events are kept for 90 days. |

## Data that leaves the API

The audit event is the only outbound call the API makes.
The security team reviews export events weekly, so each event carries the user, the tenant, the search text, and the exported CSV.
Audit delivery is best effort. A collector outage must not fail or delay a request.

## Access model

Support users sign in with a bearer token. Each user belongs to one tenant, and invoice reads are limited to that tenant.
