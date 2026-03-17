// ============================================================
// Spreadsheet access
// ============================================================

function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['name','title','dept','clients','dbSkill','track','wave','status','examDate','notes','lastUpdated']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

