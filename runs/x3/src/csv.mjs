export function toCsv(rows, columns = ['id', 'total']) {
  const quote = (value) => '"' + String(value ?? '').replaceAll('"', '""') + '"';
  return [columns.join(','), ...rows.map(row => columns.map(key => quote(row[key])).join(','))].join('\n') + '\n';
}
