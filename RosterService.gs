// ============================================================
// Roster read/write operations
// ============================================================

function readAll() {
  const sheet = getSheet();
  const data  = sheet.getDataRange().getValues();
  if (data.length < 2) return { roster: [] };
  const headers = data[0];
  const roster  = data.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i] || '');
    return obj;
  });
  return { roster };
}

function writeRow(name, data) {
  const sheet   = getSheet();
  const values  = sheet.getDataRange().getValues();
  const headers = values[0];
  const rowIdx  = values.findIndex((r, i) => i > 0 && r[0] === name);

  const newRow  = headers.map(h => h === 'lastUpdated' ? new Date().toISOString() : (data[h] !== undefined ? data[h] : ''));

  if (rowIdx > 0) {
    sheet.getRange(rowIdx + 1, 1, 1, newRow.length).setValues([newRow]);
  } else {
    sheet.appendRow(newRow);
  }
  return { success: true, name };
}

function writeAll(roster) {
  const sheet = getSheet();
  const headers = ['name','title','dept','clients','dbSkill','track','wave','status','examDate','notes','lastUpdated'];
  const now = new Date().toISOString();

  // Clear existing data rows
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) sheet.getRange(2, 1, lastRow - 1, headers.length).clearContent();

  // Write all rows
  const rows = roster.map(p => headers.map(h => h === 'lastUpdated' ? now : (p[h] || '')));
  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }
  return { success: true, count: roster.length };
}

