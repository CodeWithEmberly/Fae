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
  ],
  // Days: "Every day", "As needed", or a list such as "Mon, Wed, Fri". Link is optional.
  Tasks: [
    ['Section', 'Task', 'Days', 'Link'],
    ['Baby care', 'Offer the potty regularly and follow the routine in the Elimination Communication Guide', 'Every day', ''],
    ['Baby care', 'Follow her usual bottle, nap, and solids routines', 'Every day', ''],
    ['Baby care', 'Track bottles, naps, diapers, potty attempts/successes, and solids in the app', 'Every day', ''],
    ['Baby care', 'Clean up baby items after meals, bottles, play, and diaper changes', 'Every day', ''],
    ['Baby care', 'Share some German with {baby} (today\'s idea is above)', 'Every day', ''],
    ['Every day', 'Empty the bottle washer', 'Every day', ''],
    ['Every day', 'Load and start the bottle washer. Make sure pump parts are cleaned and ready for use', 'Every day', ''],
    ['Every day', 'Check the changing table and refill diapers when they are getting low', 'Every day', ''],
    ['Every day', 'Clean the potty after use so it is ready for the next time', 'Every day', ''],
    ['End of the day', 'Clean up the nursery: put away toys, clothes, bottles, and other baby items', 'Every day', ''],
    ['End of the day', 'Check the diaper trash. If it is full or nearly full, empty it and replace the bag', 'Mon, Wed, Thu, Fri, Sat, Sun', ''],
    ['End of the day', 'Take out {baby}\'s trash, even if it is not full, and replace the bag', 'Tue', ''],
    ['Laundry', 'Wash {baby}\'s clothes', 'Mon, Wed, Fri', ''],
    ['Laundry', 'Fold and put away all clean baby clothes', 'Mon, Wed, Fri', ''],
    ['Laundry', 'Put a new laundry bag in place after taking the full one', 'Mon, Wed, Fri', ''],
    ['As needed', 'Restock diapers and other changing supplies before they run out', 'As needed', ''],
    ['As needed', 'Put away baby items that pile up in shared areas', 'As needed', ''],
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
  Log: [['Date', 'Item', 'Value', 'Time']],
};
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NOTE_KEYS = ['note:solids', 'note:today'];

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
  });
}

/* ---------- Called by the page ---------- */

function getDay() {
  const now = now_();
  const tables = {};
  ['Settings', 'Tasks', 'Brief', 'German', 'Log'].forEach(function (name) {
    tables[name] = sheet_(name).getDataRange().getDisplayValues();
  });
  return buildDay(tables, now.date);
}

/** Saves a tick or a note. A page left open overnight cannot write to the new day. */
function save(date, item, value) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = now_();
    if (date !== now.date) return Object.assign(getDay(), { stale: true });
    const isNote = NOTE_KEYS.indexOf(item) >= 0;
    const known = isNote || sheet_('Tasks').getDataRange().getDisplayValues().slice(1)
      .some(function (r) { return r[1].trim() === item; });
    if (!known) throw new Error('This item is no longer on the list.');
    const text = isNote ? String(value).slice(0, 500) : (value ? 'done' : '');
    // The leading apostrophe makes Sheets store text, never a formula.
    const row = [now.date, item, text, now.time].map(function (v) { return "'" + v; });
    const log = sheet_('Log');
    const rows = log.getDataRange().getDisplayValues();
    let at = -1;
    for (let i = rows.length - 1; i > 0; i--) {
      if (rows[i][0] === date && rows[i][1] === item) { at = i + 1; break; }
    }
    log.getRange(at > 0 ? at : rows.length + 1, 1, 1, 4).setValues([row]);
    SpreadsheetApp.flush();
    return getDay();
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Helpers ---------- */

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
  const weekday = WEEKDAYS[utc.getUTCDay()];
  const settings = {};
  tables.Settings.slice(1).forEach(function (r) { settings[r[0].trim()] = r[1].trim(); });
  const baby = settings['Baby name'] || 'Baby';
  const fill = function (s) { return s.split('{baby}').join(baby); };
  const saved = {};
  tables.Log.slice(1).forEach(function (r) {
    if (r[0] === date) saved[r[1]] = { value: r[2], time: r[3] };
  });

  const sections = [];
  tables.Tasks.slice(1).forEach(function (r) {
    const item = r[1].trim();
    if (!item || !applies(r[2], date, weekday)) return;
    const name = r[0].trim() || 'Tasks';
    let section = sections.find(function (s) { return s.name === name; });
    if (!section) sections.push(section = { name: name, tasks: [] });
    const s = saved[item];
    const done = !!s && s.value === 'done';
    section.tasks.push({
      item: item, text: fill(item), link: r[3].trim(),
      optional: r[2].trim().toLowerCase() === 'as needed',
      done: done, time: done ? s.time : '',
    });
  });

  const ideas = tables.German.slice(1).filter(function (r) { return r[1].trim(); });
  const rotation = ideas.filter(function (r) { return !r[0].trim(); });
  const dated = ideas.find(function (r) { return r[0].trim() && applies(r[0], date, weekday); });
  const idea = dated || rotation[Math.floor(utc.getTime() / 864e5) % rotation.length];
  const note = function (k) { return saved[k] ? saved[k].value : ''; };

  return {
    date: date, baby: baby, caregiver: settings['Caregiver name'] || '',
    brief: tables.Brief.slice(1)
      .filter(function (r) { return r[1].trim() && applies(r[0], date, weekday); })
      .map(function (r) { return fill(r[1]); }),
    german: idea ? fill(idea[1]) : '',
    links: { huckleberry: settings['Huckleberry link'] || '', solidStarts: settings['Solid Starts link'] || '' },
    notes: { 'note:solids': note('note:solids'), 'note:today': note('note:today') },
    sections: sections,
  };
}
