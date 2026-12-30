/**
 * Daily baby care checklist: a Google Sheet that serves its own web page.
 * Run setup() once, then deploy as a web app. After that, edit the Sheet, not this file.
 */
const DEFAULTS = {
  Settings: [
    ['Setting', 'Value'],
    ['Baby name', 'Baby'],
    ['Caregiver name', 'Caregiver'],
    ['Huckleberry link', 'https://apps.apple.com/us/app/huckleberry-baby-child/id1169136078'],
    ['Solid Starts link', 'https://apps.apple.com/us/app/solid-starts/id1564189151'],
    ['German songs link', 'https://www.goethe.de/prj/dlp/de/unterrichtsmaterial/traditionelle_deutsche_kinderlieder'],
  ],
  // Days: "Every day", "As needed", or a list such as "Mon, Wed, Fri". Link is optional.
  Tasks: [
    ['Section', 'Task', 'Days', 'Link'],
    ['Potty and diapers', 'Give {baby} a potty opportunity at least every 2 hours', 'Every day', ''],
    ['Potty and diapers', 'Mark every potty opportunity, potty success, and diaper in Huckleberry as it happens', 'Every day', ''],
    ['Potty and diapers', 'Clean the potty after each use', 'Every day', ''],
    ['Potty and diapers', 'Check the changing table. Refill the diapers if they are getting low', 'Every day', ''],
    ['Meals', 'Serve the foods written in "Solids today"', 'Every day', ''],
    ['Meals', 'Look up each food in Solid Starts. Prepare it the way Solid Starts shows for her age', 'Every day', ''],
    ['Meals', 'Sit with her and watch her for the whole meal', 'Every day', ''],
    ['Meals', 'Let her touch, squash, and explore her food. Do not rush her', 'Every day', ''],
    ['Meals', 'Mark every solid food in Huckleberry AND in Solid Starts', 'Every day', ''],
    ['Bottles and naps', 'Follow her usual bottle and nap routine', 'Every day', ''],
    ['Bottles and naps', 'Mark every bottle and nap in Huckleberry as it happens', 'Every day', ''],
    ['Bottles and naps', 'Empty the bottle washer', 'Every day', ''],
    ['Bottles and naps', 'Load and start the bottle washer. Check that all pump parts are clean and ready to use', 'Every day', ''],
    ['Play and learning', 'Give her free play time on the floor. Let her choose the toy and follow her lead', 'Every day', ''],
    ['Play and learning', 'Offer small choices: hold up two toys, foods, or shirts and let her pick one', 'Every day', ''],
    ['Play and learning', 'Do today\'s German idea with her', 'Every day', ''],
    ['Clean up', 'Put baby items away after each meal, bottle, play time, and diaper change', 'Every day', ''],
    ['Clean up', 'Clean up the nursery at the end of the day: put away toys, clothes, bottles, and other baby items', 'Every day', ''],
    ['Clean up', 'Check the diaper trash at the end of the day. If it is full or nearly full, empty it and put in a new bag', 'Mon, Wed, Thu, Fri, Sat, Sun', ''],
    ['Clean up', 'Take out {baby}\'s trash tonight, even if it is not full, and put in a new bag', 'Tue', ''],
    ['Laundry', 'Wash {baby}\'s clothes', 'Mon, Wed, Fri', ''],
    ['Laundry', 'Fold and put away all clean baby clothes', 'Mon, Wed, Fri', ''],
    ['Laundry', 'Put a new laundry bag in place after you take the full one', 'Mon, Wed, Fri', ''],
    ['As needed', 'Restock diapers and changing supplies before they run out', 'As needed', ''],
    ['As needed', 'Put away baby items that pile up in shared areas', 'As needed', ''],
  ],
  // Rules show under the task section with the same name, or at the bottom of the page.
  Guide: [
    ['Section', 'Rule'],
    ['Meals', 'One type of nut at a time. Never mix different nuts together.'],
    ['Meals', 'Thin peanut butter and every other nut butter with water, breast milk, or formula until it is smooth and runny. Never serve it thick or by the spoonful.'],
    ['Meals', 'No whole or chopped nuts.'],
    ['Meals', 'No honey, and no food made with honey, before age 1.'],
    ['Meals', 'Give a new allergen only if her parents wrote it in "Solids today".'],
    ['Meals', 'Hives, vomiting, or swelling: stop feeding and call her parents right away. Trouble breathing, swollen lips or tongue, repeated vomiting, or limp: call 911 first.'],
    ['Potty and diapers', 'Follow the Elimination Communication Guide. Watch for her signals and never force her to sit.'],
    ['Play and learning', 'We follow Montessori. Let her try first, and help only when she needs it.'],
    ['Play and learning', 'Use play therapy language: say what you see, such as "You are shaking the rattle." Do not direct her play.'],
    ['If she is fussy', 'Check potty, diaper, hunger, tiredness, temperature, and discomfort.'],
    ['If she is fussy', 'Then try a change of activity or place.'],
  ],
  // When: a weekday (Tue), a yearly date (12-06), one exact date (2027-01-15), or "Every day".
  Brief: [
    ['When', 'Message'],
    ['Mon', 'Laundry day.'],
    ['Tue', 'Trash day is tomorrow. Please take out {baby}\'s trash tonight.'],
    ['Wed', 'Trash day, and laundry day.'],
    ['Fri', 'Please do {baby}\'s laundry today so she is ready for the weekend.'],
  ],
  // Leave When empty to put an idea in the rotation. A date wins over the rotation.
  German: [
    ['When', 'Idea'],
    ['', 'Sing "Backe, backe Kuchen" and clap along together.'],
    ['', 'Speak only German during one whole diaper change. Name each step as you do it.'],
    ['', 'Read one picture book in German. Point to each picture and name it.'],
    ['', 'Play "Hoppe, hoppe Reiter" on your knees, with good head and back support.'],
    ['', 'Name her body parts at bath or dressing time: Nase, Mund, Ohren, Hände, Füße.'],
    ['', 'Go for a walk and name what you see: Baum, Hund, Auto, Vogel, Himmel.'],
    ['', 'Sing "Schlaf, Kindlein, schlaf" or "Guten Abend, gut\' Nacht" before a nap.'],
    ['', 'Name every food at mealtime in German, and say "Guten Appetit!" before she starts.'],
    ['', 'Play "Das ist der Daumen" on her fingers.'],
    ['', 'Sing "Alle meine Entchen" with a toy duck or any toy animal.'],
    ['', 'Count to ten in German with blocks or on her toes.'],
    ['', 'Teach her parents one German phrase you used with her today.'],
    ['', 'Play peekaboo in German: "Kuckuck! Da bin ich!"'],
    ['', 'Tell her about your hometown. Show her a photo of your family or a favorite place.'],
    ['', 'Name the colors of her toys: rot, blau, gelb, grün.'],
    ['', 'Sing "Bruder Jakob", then sing it in English too.'],
    ['', 'Make animal sounds the German way: Wauwau, Miau, Muh, Kikeriki.'],
    ['', 'Play German children\'s music and dance together.'],
    ['', 'Use opposites as you play: groß und klein, auf und zu, oben und unten.'],
    ['', 'Tell her a short fairy tale from memory, such as Rotkäppchen or Frau Holle.'],
    ['', 'Sing "Häschen in der Grube" and hop with her.'],
    ['', 'Tell her parents about one tradition your family has at this time of year.'],
    ['01-01', 'Neujahr. Wish everyone "Frohes neues Jahr!"'],
    ['01-06', 'Heilige Drei Könige. Tell her about the Sternsinger who go from house to house.'],
    ['05-01', 'Erster Mai. Show her a picture of a Maibaum and tell her how it is put up.'],
    ['10-03', 'Tag der Deutschen Einheit. Tell the family what the day means in Germany.'],
    ['11-11', 'Sankt Martin. Sing "Ich geh mit meiner Laterne" and walk with a paper lantern (no real candle).'],
    ['12-05', 'Nikolausabend. Put her shoe by the door tonight.'],
    ['12-06', 'Nikolaustag. Look in her shoe together and sing "Lasst uns froh und munter sein".'],
    ['12-24', 'Heiligabend. Sing "O Tannenbaum" or "Stille Nacht" together.'],
    ['12-31', 'Silvester. Wish everyone "Guten Rutsch!" and tell the family about "Dinner for One".'],
  ],
  // Log holds today. Each night it moves to Archive, and Daily and Trends are worked out again.
  Log: [['Date', 'Item', 'Status', 'Reason', 'Time']],
  Archive: [['Date', 'Day', 'Type', 'Section', 'Task', 'Status', 'Reason or note', 'Time']],
  Daily: [['Date', 'Done %', 'Day', 'Done', 'Not done', 'Could not do', 'Not marked']],
  Trends: [['Task', 'Done, last 7 days', 'Done, last 30 days', 'Not done (30 days)', 'Could not do (30 days)', 'Not marked (30 days)', 'Latest reason']],
};
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NOTES = { 'note:solids': 'Solids today', 'note:today': 'Note for today' };
const STATUSES = ['Done', 'Not done', 'Could not do', ''];

/* ---------- Page and one-time setup ---------- */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Daily checklist')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Creates any missing tabs. Safe to run again: it never touches a tab that exists. */
function setup() {
  const book = SpreadsheetApp.getActive();
  Object.keys(DEFAULTS).forEach(function (name) {
    if (book.getSheetByName(name)) return;
    const rows = DEFAULTS[name];
    const sheet = book.insertSheet(name);
    // Plain text, so Sheets does not turn 12-06 into a date.
    sheet.getRange(1, 1, sheet.getMaxRows(), rows[0].length).setNumberFormat('@');
    sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
    sheet.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    if (name === 'Trends') sheet.getRange(1, 2, sheet.getMaxRows(), 2).setNumberFormat('0%');
    if (name === 'Daily') {
      sheet.getRange(1, 2, sheet.getMaxRows(), 1).setNumberFormat('0%');
      sheet.insertChart(sheet.newChart().setChartType(Charts.ChartType.LINE)
        .addRange(sheet.getRange('A1:B1000')).setPosition(2, 9, 0, 0)
        .setNumHeaders(1).setOption('title', 'Tasks done each day').build());
    }
  });
  const has = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'archiveDays'; });
  if (!has) ScriptApp.newTrigger('archiveDays').timeBased().everyDays(1).atHour(1).create();
}

/* ---------- Called by the page ---------- */

function getDay() {
  return buildDay(tables_(), now_().date);
}

/** Saves an answer or a note. A page left open overnight cannot write to the new day. */
function save(date, item, status, reason) {
  return locked_(function () {
    const now = now_();
    if (date !== now.date) return Object.assign(getDay(), { stale: true });
    const isNote = item in NOTES;
    if (!isNote && STATUSES.indexOf(status) < 0) throw new Error('Unknown answer.');
    const known = isNote || sheet_('Tasks').getDataRange().getDisplayValues().slice(1)
      .some(function (r) { return r[1].trim() === item; });
    if (!known) throw new Error('This item is no longer on the list.');
    const row = [now.date, item, isNote ? 'Note' : status, String(reason || '').slice(0, 500), now.time];
    const log = sheet_('Log');
    const rows = log.getDataRange().getDisplayValues();
    const at = rows.findIndex(function (r, i) { return i > 0 && r[0] === date && r[1] === item; });
    put_(log, at > 0 ? at + 1 : rows.length + 1, [row]);
    SpreadsheetApp.flush();
    return getDay();
  });
}

/* ---------- Archive and trends: runs every night ---------- */

function archiveDays() {
  locked_(function () {
    const today = now_().date;
    const tables = tables_();
    const archive = sheet_('Archive');
    const old = archive.getDataRange().getDisplayValues();
    const kept = {};
    old.slice(1).forEach(function (r) { kept[r[0]] = true; });
    const dates = tables.Log.slice(1).map(function (r) { return r[0]; })
      .filter(function (d, i, all) { return d && d < today && !kept[d] && all.indexOf(d) === i; }).sort();
    const added = [].concat.apply([], dates.map(function (d) { return archiveRows(tables, d); }));
    put_(archive, old.length + 1, added);
    SpreadsheetApp.flush();
    // Only now is it safe to drop the archived days from the log.
    const left = tables.Log.slice(1).filter(function (r) { return r[0] >= today; });
    replace_(sheet_('Log'), left);
    const result = buildTrends(old.slice(1).concat(added), today);
    replace_(sheet_('Daily'), result.daily);
    replace_(sheet_('Trends'), result.tasks);
  });
}

/** One row per task for a finished day, including tasks nobody marked. */
function archiveRows(tables, date) {
  const day = buildDay(tables, date);
  const weekday = weekday_(date);
  const listed = {};
  const rows = [];
  day.sections.forEach(function (s) {
    s.tasks.forEach(function (t) {
      listed[t.item] = true;
      if (t.optional && !t.status) return;
      rows.push([date, weekday, t.optional ? 'As needed' : 'Task', s.name, t.text, t.status || 'Not marked', t.reason, t.time]);
    });
  });
  tables.Log.slice(1).forEach(function (r) {
    if (r[0] !== date || listed[r[1]]) return;
    if (r[1] in NOTES) {
      if (r[3]) rows.push([date, weekday, 'Note', 'Notes', NOTES[r[1]], '', r[3], r[4]]);
    } else if (r[2]) {
      // Answered, then edited or removed from the Tasks tab before the archive ran.
      rows.push([date, weekday, 'Removed', '', r[1].split('{baby}').join(day.baby), r[2], r[3], r[4]]);
    }
  });
  return rows;
}

/** Percentages count only days when someone used the list. */
function buildTrends(archive, today) {
  const tasks = archive.filter(function (r) { return r[2] === 'Task'; });
  const since = function (days) {
    return new Date(new Date(today + 'T00:00:00Z').getTime() - days * 864e5).toISOString().slice(0, 10);
  };
  const count = function (rows, status) { return rows.filter(function (r) { return r[5] === status; }).length; };
  const rate = function (rows) { return rows.length ? count(rows, 'Done') / rows.length : ''; };
  const group = function (rows, col) {
    const g = {};
    rows.forEach(function (r) { (g[r[col]] = g[r[col]] || []).push(r); });
    return g;
  };
  const byDay = group(tasks, 0);
  const month = tasks.filter(function (r) { return r[0] >= since(30); });
  const byTask = group(month, 4);
  return {
    daily: Object.keys(byDay).sort().map(function (d) {
      const r = byDay[d];
      return [d, rate(r), r[0][1], count(r, 'Done'), count(r, 'Not done'), count(r, 'Could not do'), count(r, 'Not marked')];
    }),
    tasks: Object.keys(byTask).map(function (t) {
      const r = byTask[t];
      const why = r.filter(function (x) { return x[6]; }).pop();
      return [t, rate(r.filter(function (x) { return x[0] >= since(7); })), rate(r),
        count(r, 'Not done'), count(r, 'Could not do'), count(r, 'Not marked'), why ? why[0] + ': ' + why[6] : ''];
    }).sort(function (a, b) { return a[2] - b[2]; }), // most often missed first
  };
}

/* ---------- Helpers ---------- */

function tables_() {
  const tables = {};
  ['Settings', 'Tasks', 'Guide', 'Brief', 'German', 'Log'].forEach(function (name) {
    tables[name] = sheet_(name).getDataRange().getDisplayValues();
  });
  return tables;
}

function locked_(work) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { return work(); } finally { lock.releaseLock(); }
}

/** Writes rows, adding space if the tab is full. */
function put_(sheet, at, rows) {
  if (!rows.length) return;
  const short = at + rows.length - 1 - sheet.getMaxRows();
  if (short > 0) sheet.insertRowsAfter(sheet.getMaxRows(), short + 500);
  // The leading apostrophe makes Sheets store text, never a formula or a date.
  sheet.getRange(at, 1, rows.length, rows[0].length).setValues(rows.map(function (r) {
    return r.map(function (v) { return typeof v === 'number' || v === '' ? v : "'" + v; });
  }));
}

function replace_(sheet, rows) {
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, sheet.getLastColumn()).clearContent();
  put_(sheet, 2, rows);
}

function weekday_(date) {
  return WEEKDAYS[new Date(date + 'T00:00:00Z').getUTCDay()];
}

function sheet_(name) {
  const sheet = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sheet) throw new Error('The "' + name + '" tab is missing. Run setup again.');
  return sheet;
}

function now_() {
  const zone = SpreadsheetApp.getActive().getSpreadsheetTimeZone();
  const d = new Date();
  return {
    date: Utilities.formatDate(d, zone, 'yyyy-MM-dd'),
    time: Utilities.formatDate(d, zone, 'h:mm a'),
  };
}

/** Does a Days/When cell apply to this date? */
function applies(when, date, weekday) {
  const w = when.trim().toLowerCase();
  if (w === '' || w === 'every day' || w === 'as needed') return true;
  if (/^\d{4}-/.test(w)) return w === date;
  if (/^\d\d-\d\d$/.test(w)) return w === date.slice(5);
  return w.split(/[\s,]+/).some(function (d) {
    return d.slice(0, 3) === weekday.toLowerCase();
  });
}

/** Turns the tabs into what the page shows. No Google calls, so it can be tested anywhere. */
function buildDay(tables, date) {
  const utc = new Date(date + 'T00:00:00Z');
  const weekday = weekday_(date);
  const settings = {};
  tables.Settings.slice(1).forEach(function (r) { settings[r[0].trim()] = r[1].trim(); });
  const baby = settings['Baby name'] || 'Baby';
  const fill = function (s) { return s.split('{baby}').join(baby); };
  const saved = {};
  tables.Log.slice(1).forEach(function (r) {
    if (r[0] === date) saved[r[1]] = { status: r[2], reason: r[3], time: r[4] };
  });

  const rules = {};
  tables.Guide.slice(1).forEach(function (r) {
    const name = r[0].trim();
    if (r[1].trim()) (rules[name] = rules[name] || []).push(fill(r[1].trim()));
  });

  const sections = [];
  tables.Tasks.slice(1).forEach(function (r) {
    const item = r[1].trim();
    if (!item || !applies(r[2], date, weekday)) return;
    const name = r[0].trim() || 'Tasks';
    let section = sections.find(function (s) { return s.name === name; });
    if (!section) sections.push(section = { name: name, rules: rules[name] || [], tasks: [] });
    const s = saved[item] || { status: '', reason: '', time: '' };
    section.tasks.push({
      item: item, text: fill(item), link: r[3].trim(),
      optional: r[2].trim().toLowerCase() === 'as needed',
      status: s.status, reason: s.reason, time: s.status ? s.time : '',
    });
  });

  const ideas = tables.German.slice(1).filter(function (r) { return r[1].trim(); });
  const rotation = ideas.filter(function (r) { return !r[0].trim(); });
  const dated = ideas.find(function (r) { return r[0].trim() && applies(r[0], date, weekday); });
  const idea = dated || rotation[Math.floor(utc.getTime() / 864e5) % rotation.length];
  const note = function (k) { return saved[k] ? saved[k].reason : ''; };

  return {
    date: date, baby: baby, caregiver: settings['Caregiver name'] || '',
    brief: tables.Brief.slice(1)
      .filter(function (r) { return r[1].trim() && applies(r[0], date, weekday); })
      .map(function (r) { return fill(r[1]); }),
    german: idea ? fill(idea[1]) : '',
    links: { huckleberry: settings['Huckleberry link'] || '', solidStarts: settings['Solid Starts link'] || '', songs: settings['German songs link'] || '' },
    notes: { 'note:solids': note('note:solids'), 'note:today': note('note:today') },
    sections: sections,
    guide: Object.keys(rules).filter(function (n) {
      return !tables.Tasks.slice(1).some(function (r) { return r[0].trim() === n; });
    }).map(function (n) { return { name: n, rules: rules[n] }; }),
  };
}
