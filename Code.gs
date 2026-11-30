const COLS = ['id','date','name','phone','call','msg','voice','note','info','u','d','cres','tags','cb'];

function doPost(e) {
  const p = JSON.parse(e.postData.contents);
  const key = PropertiesService.getScriptProperties().getProperty('APP_PASSWORD');
  if (!key || p.key !== key) return out({ error: 'unauthorized' });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('log');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const last = sh.getLastRow();
    if (p.action === 'get') {
      const v = last > 1 ? sh.getRange(2, 1, last - 1, COLS.length).getValues() : [];
      return out({ rows: v.map(r => Object.fromEntries(COLS.map((c, i) => [c, r[i] === '' ? '' : String(r[i])]))) });
    }
    sh.getRange(1, 1, sh.getMaxRows(), COLS.length).setNumberFormat('@');
    const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [];
    (p.upsert || []).forEach(o => {
      const row = COLS.map(c => (o[c] == null ? '' : String(o[c])));
      const i = ids.indexOf(String(o.id));
      if (i > -1) sh.getRange(i + 2, 1, 1, COLS.length).setValues([row]);
      else { sh.appendRow(row); ids.push(String(o.id)); }
    });
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
