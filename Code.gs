// Google Apps Script Backend Bridge (Opsional untuk sinkronisasi Google Sheets & Drive)
// Tempel kode lengkap Code.gs Anda di sini jika masih menggunakan endpoint GAS.
const APP_STATE_SHEET = 'AppState';

function getAppStateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(APP_STATE_SHEET);
  if (!sh) {
    sh = ss.insertSheet(APP_STATE_SHEET);
    sh.appendRow(['key', 'value', 'updatedAt']);
  }
  return sh;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  const key = (e && e.parameter && e.parameter.key) || 'maktabah_sync_v1';
  if (action === 'ping') return jsonResponse_({ ok: true, time: new Date().toISOString() });
  if (action === 'getState') {
    const sh = getAppStateSheet_();
    const rows = sh.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === key) {
        return jsonResponse_({ ok: true, key, data: rows[i][1] ? JSON.parse(rows[i][1]) : null, updatedAt: rows[i][2] });
      }
    }
    return jsonResponse_({ ok: true, key, data: null, updatedAt: null });
  }
  return jsonResponse_({ ok: true, message: 'Maktabah GAS Bridge Ready' });
}
