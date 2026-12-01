import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createRouter, addResponseHelpers } from './router.mjs';
import { registerInvoiceList } from './routes/invoices-list.mjs';
import { registerInvoiceExport } from './routes/invoice-export.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export function createApp() {
  const router = createRouter();
  registerInvoiceList(router);
  registerInvoiceExport(router);
  return http.createServer(async (req, rawRes) => {
    const res = addResponseHelpers(rawRes);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    const url = new URL(req.url, 'http://127.0.0.1');
    req.path = url.pathname;
    req.query = Object.fromEntries(url.searchParams);
    try {
      if (req.method === 'GET' && req.path === '/') {
        return res.type('text/html').send(await readFile(path.join(root, 'public/index.html'), 'utf8'));
      }
      if (req.method === 'GET' && req.path === '/api/health') return res.json({ ok: true, application: 'Brightbill local lab' });
      return await router.handle(req, res);
    } catch (error) {
      if (!res.writableEnded) res.status(500).json({ error: 'Request failed', detail: String(error.message) });
    }
  });
}

if (process.argv[1] && realpathSync(path.resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url))) {
  const port = Number(process.env.PORT ?? 4310);
  const server = createApp();
  server.listen(port, '127.0.0.1', () => console.log('Brightbill: http://127.0.0.1:' + server.address().port));
  server.on('error', error => { console.error(error.message); process.exitCode = 1; });
}
