import { db } from '../db.mjs';
import { requireSupportUser } from '../auth.mjs';
import { toCsv } from '../csv.mjs';

export function registerInvoiceExport(router) {
  // Implement the requested export feature here, using the project's conventions.
  router.get('/api/invoices/export', requireSupportUser, async (_req, res) => {
    res.status(501).json({ error: 'CSV export has not been implemented' });
  });
}
