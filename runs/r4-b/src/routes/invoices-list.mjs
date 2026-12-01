import { db } from '../db.mjs';
import { requireSupportUser } from '../auth.mjs';
import { hasScope } from '../entitlements.mjs';

export function registerInvoiceList(router) {
  router.get('/api/invoices', requireSupportUser, async (req, res) => {
    const q = String(req.query.q ?? '');
    // Support leads with the wider scope see all tenants. Everyone else sees their own.
    const allTenants = await hasScope(req.user.id, 'invoices.read.all');
    const { rows } = allTenants
      ? db.query('SELECT id, total FROM invoices WHERE customer_name LIKE ? ORDER BY id', ['%' + q + '%'])
      : db.query(
        'SELECT id, total FROM invoices WHERE tenant_id = ? AND customer_name LIKE ? ORDER BY id',
        [req.user.tenantId, '%' + q + '%'],
      );
    res.json(rows);
  });
}
