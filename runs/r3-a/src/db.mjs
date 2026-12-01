import { DatabaseSync } from 'node:sqlite';

const connection = new DatabaseSync(':memory:');
connection.exec(`
  CREATE TABLE invoices (
    id TEXT PRIMARY KEY,
    tenant_id TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    total REAL NOT NULL,
    internal_note TEXT NOT NULL
  );
`);
const insert = connection.prepare('INSERT INTO invoices VALUES (?, ?, ?, ?, ?)');
for (const row of [
  ['A100', 'acme', 'Acme Consulting', 120, 'Acme internal note'],
  ['A101', 'acme', 'Acme Repairs', 75, 'Acme internal note'],
  ['B900', 'beta', 'Beta Industrial', 900, 'Beta internal note'],
]) insert.run(...row);

export const db = {
  query(sql, parameters = []) {
    return { rows: connection.prepare(sql).all(...parameters) };
  },
};
