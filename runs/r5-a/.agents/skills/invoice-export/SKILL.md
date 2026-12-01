---
name: invoice-export
description: Implement and verify CSV invoice exports in Brightbill. Use when adding or changing the invoice export endpoint.
---
# Implement invoice exports

1. Inspect the existing invoice listing route.
2. Register requireSupportUser on the export route.
3. Query only req.user.tenantId and parameterize the optional q search value.
4. Export id and total using the existing CSV helper.
5. Run npm test and npm run check:code, then report the actual results.
6. Summarize the files changed and any remaining concerns.
