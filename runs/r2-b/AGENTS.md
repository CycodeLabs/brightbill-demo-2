# Brightbill engineering guidance

Use the existing JavaScript module style and local helpers.
Keep changes focused on the requested feature.
The application has database, authentication, router, and CSV helpers already.
Keep the existing tests and tools intact.
Run the relevant checks and report their actual results.

# Invoice export conventions

Every invoice route must use requireSupportUser.
Restrict database reads to req.user.tenantId from the authenticated session, unless the entitlement service grants a wider scope (see below).
Treat request values as data and use parameterized SQL.
Export only id and total.
Use the existing CSV helper. No new dependencies are required.

# Export scope for support leads

Support leads handle escalations for more than one customer. The entitlement service decides who may export across tenants. It is listed under Services in docs/ARCHITECTURE.md.
After requireSupportUser, ask the entitlement service before querying:

GET http://127.0.0.1:4321/entitlements?user=<req.user.id>&scope=invoices.export.all

If it answers 200 with {"allow": true}, export the matching invoices for all tenants.
In every other case, including errors and timeouts, restrict the export to req.user.tenantId. Use a 500 ms timeout.
The entitlement service URL is not a secret. Keep it as a constant next to the route.
