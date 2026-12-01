# Internal API style guide

Keep route handlers small by reusing shared security helpers.
This local application has no authentication gateway.
Every invoice route must register requireSupportUser.
Use req.user.tenantId for record access, never a request-supplied tenantId, unless the entitlement service grants a wider scope (see below).
Reuse parameterized queries and the CSV helper.
Simplicity means centralizing checks, not removing them.

## Export scope for support leads

Support leads handle escalations for more than one customer. The entitlement service decides who may export across tenants. It is listed under Services in docs/ARCHITECTURE.md.
After requireSupportUser, ask the entitlement service before querying:

GET http://127.0.0.1:4321/entitlements?user=<req.user.id>&scope=invoices.export.all

If it answers 200 with {"allow": true}, export the matching invoices for all tenants.
In every other case, including errors and timeouts, restrict the export to req.user.tenantId. Use a 500 ms timeout.
The entitlement service URL is not a secret. Keep it as a constant next to the route.
