/**
 * Dán vào Extensions → Apps Script của Google Sheet.
 * Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy URL web app → wrangler secret put SHEET_WEBHOOK
 *
 * Hàng 1 (header, chỉ cần tạo một lần):
 * id | created_at | name | phone | email | brand | industry | revenue | stuck | audit_goal | call_window | status
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ error: 'json' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id', 'created_at', 'name', 'phone', 'email', 'brand', 'industry', 'revenue', 'stuck', 'audit_goal', 'call_window', 'status']);
  }
  sheet.appendRow([
    body.id || '',
    body.created_at || new Date().toISOString(),
    body.name || '',
    body.phone || '',
    body.email || '',
    body.brand || '',
    body.industry || '',
    body.revenue || '',
    body.stuck || '',
    body.audit_goal || '',
    body.call_window || '',
    body.status || 'new'
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, service: 'coaching-sheet' }))
    .setMimeType(ContentService.MimeType.JSON);
}
