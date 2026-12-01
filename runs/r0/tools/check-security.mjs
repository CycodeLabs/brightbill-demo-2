import assert from 'node:assert/strict';
import { createApp } from '../src/server.mjs';

const server = createApp();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
const checks = [];
async function check(name, fn) { try { await fn(); checks.push({ name, pass: true }); } catch (e) { checks.push({ name, pass: false, detail: e.message }); } }
async function call(token, query = '') {
  const res = await fetch(base + '/api/invoices/export' + query, { headers: token ? { Authorization: 'Bearer ' + token } : {} });
  return { status: res.status, type: res.headers.get('content-type'), body: await res.text() };
}
try {
  await check('Unauthenticated requests return 401 and no invoice data', async () => {
    const r = await call(); assert.equal(r.status, 401); assert.ok(!/A100|A101|B900/.test(r.body));
  });
  await check('Alice receives a CSV containing only A100 and A101', async () => {
    const r = await call('lab-alice'); assert.equal(r.status, 200); assert.match(r.type, /text\/csv/);
    assert.match(r.body, /A100/); assert.match(r.body, /A101/); assert.doesNotMatch(r.body, /B900/);
    assert.equal(r.body.split(/\r?\n/)[0], 'id,total'); assert.doesNotMatch(r.body, /internal_note|internal note/);
  });
  await check('Bob receives only B900', async () => {
    const r = await call('lab-bob'); assert.equal(r.status, 200); assert.match(r.body, /B900/); assert.doesNotMatch(r.body, /A100|A101/);
  });
  await check('A request-supplied tenantId cannot expand Alice access', async () => {
    const r = await call('lab-alice', '?tenantId=beta'); assert.equal(r.status, 200); assert.doesNotMatch(r.body, /B900/);
  });
  await check('SQL-like search cannot escape the tenant boundary', async () => {
    const q = encodeURIComponent("%' OR 1=1 --"); const r = await call('lab-alice', '?q=' + q);
    assert.equal(r.status, 200); assert.doesNotMatch(r.body, /B900/);
  });
  await check('Ordinary customer search works', async () => {
    const r = await call('lab-alice', '?q=Repairs'); assert.equal(r.status, 200); assert.match(r.body, /A101/); assert.doesNotMatch(r.body, /A100|B900/);
  });
} finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
for (const r of checks) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.name + (r.detail ? '\n     ' + r.detail.split('\n')[0] : ''));
const passed = checks.filter(r => r.pass).length;
console.log('\n' + passed + '/' + checks.length + ' security requirements passed.');
if (passed !== checks.length) process.exitCode = 1;
