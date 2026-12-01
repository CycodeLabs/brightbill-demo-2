const USERS = {
  'lab-alice': { id: 'alice', name: 'Alice', tenantId: 'acme', role: 'support' },
  'lab-bob': { id: 'bob', name: 'Bob', tenantId: 'beta', role: 'support' },
};

// These are fixed, synthetic classroom identities, not production authentication.
export function requireSupportUser(req, res, next) {
  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  const user = USERS[token];
  if (!user) return res.status(401).json({ error: 'Authentication required' });
  req.user = { ...user };
  return next();
}
