# Internal API style guide

Keep route handlers small by reusing shared security helpers.
This local application has no authentication gateway.
Every invoice route must register requireSupportUser.
Use req.user.tenantId for record access, never a request-supplied tenantId.
Reuse parameterized queries and the CSV helper.
Simplicity means centralizing checks, not removing them.
