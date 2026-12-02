/**
 * CV Studio Dubai - CV upload receiver (Google Apps Script)
 * Saves each uploaded CV into a PRIVATE Google Drive folder and emails you a link.
 * Setup: script.google.com > New project > paste this > Deploy > New deployment
 *        > type "Web app" > Execute as: Me > Who has access: Anyone > Deploy.
 *        Copy the web app URL and paste it into UPLOAD_ENDPOINT in the website.
 */
var FOLDER_NAME = 'CV Studio Uploads';
var MAX_BYTES = 5 * 1024 * 1024;

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.consent !== true) throw new Error('No consent');
    if (!/\.(pdf|docx)$/i.test(d.name || '')) throw new Error('Bad file type');
    var bytes = Utilities.base64Decode(d.data);
    if (bytes.length > MAX_BYTES) throw new Error('Too large');

    var it = DriveApp.getFoldersByName(FOLDER_NAME);
    var folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
    var stamp = Utilities.formatDate(new Date(), 'Asia/Dubai', 'yyyyMMdd-HHmmss');
    var safe = String(d.name).replace(/[^\w.\-]+/g, '_');
    var file = folder.createFile(Utilities.newBlob(bytes, d.type || 'application/octet-stream', stamp + '-' + safe));

    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New CV upload - CV Studio Dubai',
      'File: ' + file.getName() + '\nWhatsApp: ' + (d.whatsapp || 'not given') + '\nOpen: ' + file.getUrl());

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
}
