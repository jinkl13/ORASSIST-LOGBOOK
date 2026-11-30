const { google } = require('googleapis');
const COLS = ['id','date','name','phone','call','msg','voice','note','info','u','d','cres','tags','cb'];

module.exports = async (req, res) => {
  if (req.headers['x-app-key'] !== process.env.APP_PASSWORD) return res.status(401).json({ error: 'unauthorized' });
  const spreadsheetId = process.env.SHEET_ID, tab = process.env.SHEET_TAB || 'log';
  try {
    const c = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    const auth = new google.auth.JWT(c.client_email, null, c.private_key, ['https://www.googleapis.com/auth/spreadsheets']);
    const s = google.sheets({ version: 'v4', auth });

    if (req.method === 'GET') {
      const r = await s.spreadsheets.values.get({ spreadsheetId, range: `${tab}!A2:N` });
      const rows = (r.data.values || []).map(v => Object.fromEntries(COLS.map((k, i) => [k, v[i] || ''])));
      return res.json({ rows });
    }
    if (req.method === 'POST') {
      const upsert = (req.body && req.body.upsert) || [];
      const ex = await s.spreadsheets.values.get({ spreadsheetId, range: `${tab}!A2:A` });
      const pos = {};
      (ex.data.values || []).forEach((v, i) => { pos[v[0]] = i + 2; });
      const upd = [], add = [];
      upsert.forEach(o => {
        const row = COLS.map(k => (o[k] === undefined || o[k] === null ? '' : o[k]));
        if (pos[o.id]) upd.push({ range: `${tab}!A${pos[o.id]}:N${pos[o.id]}`, values: [row] });
        else add.push(row);
      });
      if (upd.length) await s.spreadsheets.values.batchUpdate({ spreadsheetId, requestBody: { valueInputOption: 'RAW', data: upd } });
      if (add.length) await s.spreadsheets.values.append({ spreadsheetId, range: `${tab}!A1`, valueInputOption: 'RAW', requestBody: { values: add } });
      return res.json({ ok: true });
    }
    res.status(405).end();
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
};
