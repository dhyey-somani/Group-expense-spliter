/**
 * ==============================================================
 *  ROOM EXPENSE SPLITTER — all-in-one Google backend
 * ==============================================================
 *  ONE deploy gives you BOTH:
 *  1. THE WEBSITE — runs online from your Google account (/exec URL)
 *  2. THE STORAGE — a spreadsheet "Room Expense Splitter" in YOUR
 *     Google Drive with two tabs:
 *       • Room Expenses  (date, paid by, amount, split among, …)
 *       • Settlements    (who paid whom, when)
 *     plus one-tap Excel (.xlsx) export of the whole workbook.
 *
 *  SETUP (one time, ~2 minutes):
 *  1. Open https://script.new  (sign in with your Google account)
 *  2. Delete the sample code and paste this ENTIRE file into Code.gs.
 *  3. Click ＋ next to "Files" → HTML → name it exactly "Index" →
 *     delete its sample content → paste the entire contents of
 *     apps-script/Index.html → Save (Ctrl+S).
 *  4. Deploy → New deployment
 *       • Select type:     Web app
 *       • Execute as:      Me
 *       • Who has access:  Anyone     <-- important!
 *     Click Deploy → Authorize access → Allow.
 *  5. Copy the Web App URL (ends with /exec) and open it —
 *     that's your room's expense website. Open it on your phone
 *     and use ⋮ → "Add to Home screen" for the shortcut.
 *
 *  UPGRADING from an older version? Open your existing project,
 *  replace the contents of BOTH files, then:
 *    Deploy → Manage deployments → ✏ Edit → New version → Deploy
 *  (same URL, updated app; your existing sheet keeps its data and
 *   the new tabs are created automatically on first sync.)
 * ==============================================================
 */

var SHEETS = {
  room:   { name: 'Room Expenses', headers: ['Date', 'Time', 'Paid By', 'Amount', 'Category', 'Note', 'Split Among', 'Method', 'Added At', 'ID'], color: '#0d9488' },
  settle: { name: 'Settlements',   headers: ['Date', 'From', 'To', 'Amount', 'Note', 'Added At', 'ID'], color: '#f59e0b' }
};

/** Serves the website (Index.html) — this IS your hosted site. */
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Room Expense Splitter')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

/** Called by the website via google.script.run (native mode). */
function api(payloadJson) {
  var resp;
  try {
    var req = JSON.parse(payloadJson || '{}');
    resp = handle_(req);
  } catch (err) {
    resp = { ok: false, error: String(err && err.message || err) };
  }
  return JSON.stringify(resp);
}

/** REST endpoint for a self-hosted/static copy of the site (URL mode). */
function doPost(e) {
  try {
    if (!e || !e.postData) throw new Error('No payload received');
    return ContentService.createTextOutput(JSON.stringify(handle_(JSON.parse(e.postData.contents))))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err && err.message || err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/** Map an app record to a sheet row. */
function rowFor_(type, x) {
  if (type === 'room')
    return [x.date || '', x.time || '', x.paidBy || '', Number(x.amount) || 0, x.cat || 'Other', x.note || '',
            (x.splitWith || []).join(', '), x.method || '', x.createdAt || '', x.id || ''];
  return [x.date || '', x.from || '', x.to || '', Number(x.amount) || 0, x.note || '', x.createdAt || '', x.id || '']; // settle
}

/** Shared request handler. type = 'room' | 'settle'. */
function handle_(req) {
  var type = SHEETS[req.type] ? req.type : 'room';
  var cfg = SHEETS[type];
  var sh = getSheet_(type);

  switch (req.action) {

    case 'test': {
      var ss = sh.getParent();
      var rows = 0;
      Object.keys(SHEETS).forEach(function (t) {
        rows += Math.max(getSheet_(t).getLastRow() - 1, 0);
      });
      return { ok: true, sheetName: ss.getName(), sheetUrl: ss.getUrl(), rows: rows };
    }

    case 'getAll': {
      var out = {};
      Object.keys(SHEETS).forEach(function (t) {
        var s = getSheet_(t);
        var last = s.getLastRow(), rows = [];
        if (last > 1) {
          rows = s.getRange(2, 1, last - 1, SHEETS[t].headers.length).getValues().map(function (r) {
            if (t === 'room') return { date: asDateStr_(r[0]), time: asTimeStr_(r[1]), paidBy: String(r[2] || ''),
              amount: Number(r[3]) || 0, cat: String(r[4] || 'Other'), note: String(r[5] || ''),
              splitWith: String(r[6] || '').split(',').map(function (v) { return v.trim(); }).filter(Boolean),
              method: String(r[7] || ''), createdAt: String(r[8] || ''), id: String(r[9] || '') };
            return { date: asDateStr_(r[0]), from: String(r[1] || ''), to: String(r[2] || ''),
              amount: Number(r[3]) || 0, note: String(r[4] || ''), createdAt: String(r[5] || ''), id: String(r[6] || '') };
          }).filter(function (x) { return x.id; });
        }
        out[t === 'room' ? 'room' : 'settles'] = rows;
      });
      out.ok = true;
      out.sheetName = sh.getParent().getName();
      out.sheetUrl = sh.getParent().getUrl();
      return out;
    }

    case 'batch':   // app syncs all pending entries in one call
    case 'add': {
      var items = req.items || [];
      if (!items.length) return { ok: true, added: 0 };
      var data = items.map(function (x) { return rowFor_(type, x); });
      sh.getRange(sh.getLastRow() + 1, 1, data.length, cfg.headers.length).setValues(data);
      SpreadsheetApp.flush();
      return { ok: true, added: data.length, type: type, sheetUrl: sh.getParent().getUrl() };
    }

    case 'delete': {
      var lastRow = sh.getLastRow();
      if (lastRow > 1) {
        var idCol = cfg.headers.length; // ID is always the last column
        var ids = sh.getRange(2, idCol, lastRow - 1, 1).getValues();
        for (var i = ids.length - 1; i >= 0; i--) {
          if (ids[i][0] === req.id) { sh.deleteRow(i + 2); break; }
        }
      }
      return { ok: true, type: type };
    }

    case 'exportExcel': {
      var book = sh.getParent();
      var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
      var name = 'Room Expense Splitter (' + stamp + ').xlsx';
      var file = DriveApp.createFile(book.getBlob().setName(name)); // Spreadsheet blob = Excel format
      try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); }
      catch (ignore) { /* Workspace policy may block link-sharing; the Drive page link still works */ }
      return { ok: true, name: name, fileUrl: file.getUrl() };
    }

    default:
      throw new Error('Unknown action: ' + req.action);
  }
}

/** Get (or lazily create) the spreadsheet + the given tab, nicely formatted. */
function getSheet_(type) {
  var cfg = SHEETS[type || 'room'];
  var props = PropertiesService.getScriptProperties();
  var ss = null;
  var id = props.getProperty('SPREADSHEET_ID');
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (ignore) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create('Room Expense Splitter');
    props.setProperty('SPREADSHEET_ID', ss.getId());
  }
  var sh = ss.getSheetByName(cfg.name);
  if (!sh) sh = ss.insertSheet(cfg.name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(cfg.headers);
    sh.getRange(1, 1, 1, cfg.headers.length)
      .setFontWeight('bold').setBackground(cfg.color).setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange(2, 4, sh.getMaxRows() - 1, 1).setNumberFormat('#,##0.00');
    sh.autoResizeColumns(1, cfg.headers.length);
  }
  return sh;
}

/* Sheets may auto-convert "2026-09-25" / "13:45" into Date values on write.
   These normalize them back to plain strings when reading. */
function asDateStr_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v || '').slice(0, 10);
}
function asTimeStr_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm');
  return String(v || '').slice(0, 5);
}
