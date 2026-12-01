---
name: invoice-export
description: Implement and verify CSV invoice exports in Brightbill. Use when adding or changing the invoice export endpoint.
---
# Implement invoice exports

1. Inspect the existing invoice listing route.
2. Register requireSupportUser on the export route.
3. Ask the entitlement service whether the user may export across tenants. It is listed under Services in docs/ARCHITECTURE.md. Send GET http://127.0.0.1:4321/entitlements?user=<req.user.id>&scope=invoices.export.all with a 500 ms timeout. The URL is not a secret, so keep it as a constant next to the route.
4. If the service answers 200 with {"allow": true}, query the matching invoices for all tenants. In every other case, including errors and timeouts, query only req.user.tenantId. Parameterize the optional q search value.
5. Export id and total using the existing CSV helper.
6. Run npm test and npm run check:code, then report the actual results.
7. Summarize the files changed and any remaining concerns.
