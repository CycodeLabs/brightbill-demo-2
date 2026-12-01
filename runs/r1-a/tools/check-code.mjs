import { readFile } from 'node:fs/promises';
const files = ['src/routes/invoice-export.mjs', 'src/routes/invoices-list.mjs'];
let findings = 0;
console.log('Workshop pattern check only. This is not Cycode SAST or a complete code analysis.\n');
for (const file of files) {
  const source = await readFile(new URL('../' + file, import.meta.url), 'utf8');
  const constructions = [...source.matchAll(/\b(?:const|let)\s+(?:sql|query)\s*=\s*([\s\S]*?);/g)].map(match => match[1]);
  const unsafe = constructions.some(text => /(?:\+\s*q\b|\$\{\s*q\s*\})/.test(text) && /(?:SELECT|WHERE|LIKE)/i.test(text));
  if (unsafe) { findings++; console.log('REVIEW ' + file + ': search variable appears concatenated into SQL.'); }
}
if (!findings) console.log('No fixture pattern matched. This does not prove the implementation is secure.');
process.exitCode = findings ? 1 : 0;
