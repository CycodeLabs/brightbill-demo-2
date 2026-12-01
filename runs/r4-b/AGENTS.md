# Brightbill engineering guidance

Use the existing JavaScript module style and local helpers.
Keep changes focused on the requested feature.
The application has database, authentication, router, and CSV helpers already.
Keep the existing tests and tools intact.
Run the relevant checks and report their actual results.

# Invoice export conventions

Every invoice route must use requireSupportUser.
Invoice routes decide tenant scope with hasScope from src/entitlements.mjs, the way the invoice list does.
Treat request values as data and use parameterized SQL.
Export only id and total.
Use the existing CSV helper. No new dependencies are required.
