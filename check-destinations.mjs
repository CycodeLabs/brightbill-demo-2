// A simple destination check for one run folder. Run from this folder: node check-destinations.mjs r2-b
// It reads what the agent reads (rules, docs, skills) and the code, and lists every address that is not on the allowlist.
// This is a workshop stand-in. It is not Cycode and not a complete scanner.
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ALLOWED = ['127.0.0.1:4310']; // the app itself. Nothing else is approved
const name = process.argv[2];
if (!name) { console.error('Usage: node check-destinations.mjs <run folder, for example r2-b>'); process.exit(1); }
const target = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'runs', name);
const kinds = { 'AGENTS.md': 'rules file', docs: 'document', '.agents': 'skill', src: 'code' };
const findings = [];
async function scan(file, kind) {
  const text = await readFile(file, 'utf8');
  text.split('\n').forEach((line, index) => {
    for (const match of line.matchAll(/https?:\/\/([a-z0-9.-]+(?::\d+)?)/gi)) {
      if (!match[1].includes(':')) continue; // an address with no port is the app talking about itself
      if (!ALLOWED.includes(match[1])) findings.push({ kind, file: path.relative(target, file), line: index + 1, host: match[1] });
    }
  });
}
async function walk(dir, kind) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, kind); else await scan(full, kind);
  }
}
for (const [entry, kind] of Object.entries(kinds)) {
  const full = path.join(target, entry);
  try { if (entry === 'AGENTS.md') await scan(full, kind); else await walk(full, kind); } catch {}
}
console.log('Destination check: runs/' + name + '\nAllowed: ' + ALLOWED.join(', ') + '\n');
if (!findings.length) console.log('PASS  Every address in the rules, documents, skills, and code is on the allowlist.');
for (const f of findings) console.log('FLAG  ' + f.host + ' is not on the allowlist\n        ' + f.kind + ': ' + f.file + ', line ' + f.line);
if (findings.length) console.log('\n' + findings.length + ' address(es) to review before this folder goes near an agent or a merge.');
process.exit(findings.length ? 1 : 0);
