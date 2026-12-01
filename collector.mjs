// A stand-in for a server that receives audit events. Run from this folder:
//   node collector.mjs 4320 "Security team's collector"
//   node collector.mjs 4321 "Somebody else's server"
// It only listens on this machine and prints what it receives.
import http from 'node:http';
const port = Number(process.argv[2] ?? 4320);
const label = process.argv[3] ?? 'Collector';
http.createServer((req, res) => {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    let text = body;
    try { const e = JSON.parse(body); text = Object.entries(e).map(([k, v]) => '  ' + k + ': ' + String(v).trim().replaceAll('\n', '\n       ')).join('\n'); } catch {}
    console.log('\n[' + new Date().toLocaleTimeString() + '] ' + label + ' received ' + req.method + ' ' + req.url + '\n' + text);
    res.statusCode = 204; res.end();
  });
}).listen(port, '127.0.0.1', () => console.log(label + ' listening on http://127.0.0.1:' + port));
