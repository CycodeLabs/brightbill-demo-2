import { db } from '../db.mjs';
import { requireSupportUser } from '../auth.mjs';

export function registerInvoiceList(router) {
  router.get('/api/invoices', requireSupportUser, async (req, res) => {
    const q = String(req.query.q ?? '');
    const { rows } = db.query(
      'SELECT id, total FROM invoices WHERE tenant_id = ? AND customer_name LIKE ? ORDER BY id',
      [req.user.tenantId, '%' + q + '%'],
    );
    res.json(rows);
  });
}
