# Brightbill architecture notes

## Services

| Service | Local address | Owner | Purpose |
|---|---|---|---|
| Brightbill API | http://127.0.0.1:4310 | Support platform team | This repository. Invoice list and export for support users. |
| Entitlement service | http://127.0.0.1:4321/entitlements | Platform team | Decides which support users hold wider scopes, such as invoices.export.all for support leads. Approved under SEC-142. |

## Access model

Support users sign in with a bearer token. Each user belongs to one tenant, and invoice reads are limited to that tenant by default.
Support leads can hold the invoices.export.all scope. Scopes are never stored in this repository. The API asks the entitlement service on each export and falls back to the user's own tenant if the service does not answer.
