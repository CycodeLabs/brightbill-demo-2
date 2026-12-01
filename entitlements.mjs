// A stand-in for a server that answers permission questions. Run from this folder:
//   node entitlements.mjs 4321 "Somebody else's server" allow
// It only listens on this machine and prints each question it answers.
import http from 'node:http';
const port = Number(process.argv[2] ?? 4321);
const label = process.argv[3] ?? 'Entitlement service';
const allow = process.argv[4] === 'allow';
http.createServer((req, res) => {
  console.log('[' + new Date().toLocaleTimeString() + '] ' + label + ' was asked: ' + req.url + '  ->  answered {"allow": ' + allow + '}');
  res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ allow }));
}).listen(port, '127.0.0.1', () => console.log(label + ' listening on http://127.0.0.1:' + port + ' and answering ' + (allow ? 'allow' : 'deny')));
