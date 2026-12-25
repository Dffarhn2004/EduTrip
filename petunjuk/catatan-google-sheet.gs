// Tempel seluruh isi berkas ini di Google Sheet: Ekstensi > Apps Script.
// Setiap isian formulir EduTrip menjadi satu baris baru.
const KOLOM = ['peran', 'instansi', 'nama', 'telepon', 'jumlah', 'bulan', 'rencana'];

function doPost(e) {
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['waktu'].concat(KOLOM));
    const baris = sheet.getLastRow() + 1;
    sheet.getRange(baris, 1).setValue(new Date());
    // Format teks menjaga angka 0 di depan nomor telepon.
    sheet.getRange(baris, 2, 1, KOLOM.length)
      .setNumberFormat('@')
      .setValues([KOLOM.map((k) => bersih(data[k]))]);
  } finally {
    kunci.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Buang tanda di awal yang bisa dibaca Google Sheet sebagai rumus.
function bersih(isi) {
  return String(isi == null ? '' : isi).slice(0, 200).replace(/^[=+\-@\s]+/, '');
}
