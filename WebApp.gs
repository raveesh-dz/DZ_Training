// ============================================================
// Web app entrypoints + routing
// ============================================================

function doGet(e) {
  var params = e.parameter || {};
  if (!params.action) {
    return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('Datazymes Cert Tracker')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  try {
    const params = e.parameter || {};
    const action = params.action || (e.postData ? JSON.parse(e.postData.contents).action : null);

    let result;
    if (action === 'read') {
      result = readAll();
    } else if (action === 'write') {
      const payload = JSON.parse(e.postData.contents);
      result = writeRow(payload.name, payload.data);
    } else if (action === 'writeAll') {
      const payload = JSON.parse(e.postData.contents);
      result = writeAll(payload.roster);
    } else {
      result = { error: 'Unknown action' };
    }

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

