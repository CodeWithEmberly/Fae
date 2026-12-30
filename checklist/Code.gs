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
    ['Solid Starts food pages', 'https://solidstarts.com/foods/'],
    ['German songs link', 'https://www.goethe.de/prj/dlp/de/unterrichtsmaterial/traditionelle_deutsche_kinderlieder'],
    ['Weekly check-in day', 'Fri'],
    ['Caregiver days', 'Mon, Tue, Wed, Thu, Fri'],
  ],
  // Days: "Every day", "As needed", "Reminder" (shown without a tick box), or a list such as "Mon, Wed, Fri".
  Tasks: [
    ['Section', 'Task', 'Days', 'Link'],
    ['All day', 'Potty: offer it at least every 2 hours, and also when she wakes up, at every diaper change, and after the high chair, carrier, or car seat. Mark each one in Huckleberry', 'Every day', ''],
    ['All day', 'Bottles and naps: follow her usual routine. Mark each one in Huckleberry', 'Every day', ''],
    ['All day', 'Meals: serve the foods written in "Solids today", prepared the way Solid Starts shows for her age. Sit with her and let her explore her food', 'Every day', ''],
    ['All day', 'Mark every solid food in Huckleberry AND in Solid Starts', 'Every day', ''],
    ['All day', 'Play: give her free play on the floor. Follow her lead and offer small choices', 'Every day', ''],
    ['All day', 'German and signs: speak German with her, and use the signs for eat, more, all done, milk, and potty', 'Every day', 'https://www.thebump.com/a/how-to-teach-baby-sign-language'],
    ['All day', 'Tidy as you go: put baby items away after each meal, bottle, play time, and diaper change. Clean the potty after each use', 'Every day', ''],
    ['Morning', 'Empty the bottle washer', 'Every day', ''],
    ['Morning', 'Take her for a walk around the neighborhood if the weather is good', 'Every day', ''],
    ['Morning', 'Do today\'s German idea with her', 'Every day', ''],
    ['Morning', 'Wash {baby}\'s clothes', 'Mon, Wed, Fri', ''],
    ['Midday', 'Try today\'s lesson with her', 'Every day', ''],
    ['Midday', 'Check the changing table. Refill the diapers if they are getting low', 'Every day', ''],
    ['Midday', 'Fold and put away her clean clothes. Put a new laundry bag in place', 'Mon, Wed, Fri', ''],
    ['End of day', 'Load and start the bottle washer. Check that all pump parts are clean and ready to use', 'Every day', ''],
    ['End of day', 'Clean up the nursery: put away toys, clothes, bottles, and other baby items', 'Every day', ''],
    ['End of day', 'Check the diaper trash. If it is full or nearly full, empty it and put in a new bag', 'Mon, Wed, Thu, Fri, Sat, Sun', ''],
    ['End of day', 'Take out {baby}\'s trash, even if it is not full, and put in a new bag', 'Tue', ''],
    ['As needed', 'Restock diapers and changing supplies before they run out', 'As needed', ''],
    ['As needed', 'Put away baby items that pile up in shared areas', 'As needed', ''],
  ],
  // A task that starts with a topic and a colon, such as "Meals: ...", shows that topic's rules under it.
  // Other topics show at the bottom of the page. A link in the third column shows as "Show me".
  Guide: [
    ['Topic', 'Rule', 'Source or link'],
    ['Potty', 'Signals to watch for: sudden fussiness, going very still, grunting or pushing, trying to get out of the carrier, grabbing her diaper, or moving toward the potty.', 'Go Diaper Free'],
    ['Potty', 'Use the same cues every time: "pss" means pee, a lip raspberry means poop. Make the potty sign too.', 'Family rule'],
    ['Potty', 'Offer the potty calmly and with confidence. Use few words.', 'Go Diaper Free'],
    ['Potty', 'She can sit as long as she is happy. Sing or make faces while you wait. Sign "all done?" before you take her off.', 'Fewer Diapers'],
    ['Potty', 'Never force her to sit. If she resists, stop and try again later.', 'Family rule'],
    ['Meals', 'If Solid Starts and these rules ever differ, follow these rules and ask her parents.', 'Family rule'],
    ['Meals', 'Give one new food at a time. Wait 3 to 5 days before the next new food. This includes allergens such as egg, wheat, shellfish, and each kind of nut.', 'CDC'],
    ['Meals', 'Give a new food only if her parents wrote it in "Solids today".', 'Family rule'],
    ['Meals', 'Use one type of nut at a time. Never mix different nuts together.', 'Family rule'],
    ['Meals', 'Thin peanut butter and every other nut butter with water, breast milk, or formula until it is smooth and runny.', 'Family rule'],
    ['Meals', 'Never give whole or chopped nuts, or chunks or spoonfuls of nut butter. Never give popcorn, whole grapes, or cheese cubes.', 'CDC'],
    ['Meals', 'Sit her upright. Mash food or cut it into small, soft pieces. Watch her the whole time she eats.', 'CDC'],
    ['Meals', 'Before age 1: no honey in anything, no juice, and no cow\'s milk to drink. Plain yogurt is fine.', 'CDC'],
    ['Meals', 'No added sugar, no very salty food, and nothing unpasteurized.', 'CDC'],
    ['Meals', 'Hives, vomiting, or swelling: stop feeding and call her parents right away. Trouble breathing, swollen lips or tongue, repeated vomiting, or limp: call 911 first.', ''],
    ['Bottles and naps', 'Put her down on her back for every nap, in her own crib with a firm, flat mattress and only a fitted sheet.', 'CDC'],
    ['Bottles and naps', 'No blankets, pillows, bumpers, or soft toys in the crib. If she falls asleep in a car seat, stroller, or swing, move her to her crib as soon as you can.', 'CDC'],
    ['Play', 'We follow Montessori. Let her try first, and help only when she needs it.', 'Family rule'],
    ['Play', 'Use play therapy language: say what you see, such as "You are shaking the rattle." Do not direct her play.', 'Family rule'],
    ['German and signs', 'Say the word every time you make the sign.', ''],
    ['German and signs', 'Eat: tap your bunched fingertips to your lips.', 'https://www.lifeprint.com/asl101/pages-signs/baby-sign-language.htm'],
    ['German and signs', 'More: bunch the fingertips of both hands and tap them together.', 'https://babysignlanguage.com/dictionary/more/'],
    ['German and signs', 'All done: hold up both hands and turn the palms out.', 'https://www.lifeprint.com/asl101/pages-signs/f/finish.htm'],
    ['German and signs', 'Milk: open and close your fist, like milking a cow.', 'https://babysignlanguage.com/dictionary/milk/'],
    ['German and signs', 'Potty: make a fist with your thumb between your first two fingers, and shake it.', 'https://babysignlanguage.com/dictionary/potty/'],
    ['German and signs', 'Poop: wrap one hand around the thumb of the other hand, then pull the thumb out.', 'https://babysignlanguage.com/dictionary/poop/'],
    ['If she is fussy', 'Check potty, diaper, hunger, tiredness, temperature, and discomfort.', ''],
    ['If she is fussy', 'Then try a change of activity or place.', ''],
  ],
  // Works like German: an empty When rotates, and a date wins.
  Lessons: [
    ['When', 'Topic', 'Lesson', 'Source', 'Link'],
    ['', 'Montessori', 'After you speak to her, count slowly to ten in your head. A baby needs about that long to take in your words and answer.', 'The Montessori Baby', ''],
    ['', 'Play therapy', 'She leads and you follow. For ten minutes, sit on the floor and do not suggest, teach, or show her anything.', 'Play Therapy, by Virginia Axline', ''],
    ['', 'Elimination communication', 'Make the cue sound while she is going: "pss" for pee, a lip raspberry for poop. That is how she links the sound to the feeling.', 'Fewer Diapers', 'https://www.fewerdiapers.com/'],
    ['', 'Play and language', 'Give her a shaker or a small drum and sing a German song together. Let her make the rhythm.', 'montessorimethod.com', 'https://montessorimethod.com/toys/'],
    ['', 'Food and development', 'Let her feed herself with her fingers, even if it is messy.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html'],
    ['', 'Montessori', 'Try saying what she did instead of "Good job": "You put the ball in the hole." A quiet smile is enough too.', 'The Montessori Baby', ''],
    ['', 'Play therapy', 'Put her feeling into words: "You are angry. You wanted that spoon." Say it before you try to fix anything.', 'Play Therapy, by Virginia Axline', ''],
    ['', 'Elimination communication', 'Talk about pee and poop with a normal face and voice. Use the correct words, and never say "yucky" or "stinky".', 'The Montessori Baby', ''],
    ['', 'Play and language', 'Put a favorite toy a little out of reach. Let her work out how to get to it by crawling, scooting, or rolling.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html'],
    ['', 'Food and development', 'Offer a few sips of water in a tiny open cup at meals. Hold it with her. Most of it will run down her chin at first.', 'Montessori from the Start', ''],
    ['', 'Montessori', 'When she is deep in play, do not help, praise, or correct her. Watch from a distance until she looks up.', 'The Montessori Baby', ''],
    ['', 'Play therapy', 'Every feeling is allowed. Keep your face and voice calm when she cries or screams, so she feels accepted.', 'Play Therapy, by Virginia Axline', ''],
    ['', 'Elimination communication', 'If she arches, cries, or pushes away, take her off the potty and try again later. The potty should always feel calm.', 'Blueberry Pediatrics', 'https://www.blueberrypediatrics.com/health-tips/elimination-communication-a-pediatricians-guide'],
    ['', 'Play and language', 'When she points at something or looks at it for a while, name it in German. Wait, and let her look again.', 'The Montessori Baby', ''],
    ['', 'Food and development', 'Watch for signs she is full: she closes her mouth, turns her head away, or pushes food away. Stop there, even if food is left.', 'CDC', 'https://www.cdc.gov/infant-toddler-nutrition/mealtime/index.html'],
    ['', 'Montessori', 'Tell her what to do instead of what not to do: "The water stays in the cup" works better than "Don\'t pour."', 'The Montessori Baby', ''],
    ['', 'Play therapy', 'Keep limits few and calm. Name the feeling, say the limit once, and show what she can do: "You want to throw. Blocks stay down. You can throw this ball."', 'Play Therapy, by Virginia Axline', ''],
    ['', 'Elimination communication', 'The easiest catches: when she wakes up, at a diaper change, when she poops, and after the high chair, carrier, or car seat.', 'Go Diaper Free', 'https://godiaperfree.com/'],
    ['', 'Play and language', 'Play peekaboo, then wait for her to start the next round. In German: "Kuckuck! Da bin ich!"', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html'],
    ['', 'Food and development', 'When food or water spills, wipe it up slowly where she can see. She learns by watching your hands.', 'Montessori from the Start', ''],
    ['', 'Montessori', 'Let her pull up and move along low, steady furniture. When she wants to walk, offer one finger and let her lead. Do not hold both hands above her head.', 'The Montessori Baby', ''],
    ['', 'Play therapy', 'Do not hurry her. Let her finish, stop, or change her mind at her own speed.', 'Play Therapy, by Virginia Axline', ''],
    ['', 'Elimination communication', 'A miss is not a mistake. Change her calmly, then look in Huckleberry for a pattern in her times.', '', ''],
    ['', 'Play and language', 'Hide nearby and clap or shake a rattle. Let her turn or crawl to find the sound.', 'The Montessori Baby', ''],
    ['', 'Food and development', 'New foods go one at a time, 3 to 5 days apart. If she reacts, you know which food it was.', 'CDC', 'https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html'],
    ['', 'Montessori', 'Choose simple toys with no lights, sounds, or batteries. She should do the work, not the toy.', 'The Montessori Baby', ''],
    ['', 'Elimination communication', 'If you have a hunch that she needs to go, try it. A dry potty is fine too.', 'Fewer Diapers', 'https://www.fewerdiapers.com/'],
    ['', 'Play and language', 'Show her how to dump blocks out of a container and put them back in. Then let her take over.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html'],
    ['', 'Food and development', 'Get her whole meal ready before she sits down. Then you can give her all of your attention.', 'Montessori from the Start', ''],
    ['', 'Montessori', 'If she fights lying down for a diaper change, let her stand and hold something steady while you sit low and change her.', 'The Montessori Baby', ''],
    ['', 'Elimination communication', 'If she is crying and nothing else is wrong, offer the potty.', 'Fewer Diapers', 'https://www.fewerdiapers.com/'],
    ['', 'Elimination communication', 'Give her some diaper-free time on a floor that is easy to clean. Notice how long after waking and eating she pees or poops, and mark it in Huckleberry.', 'Go Diaper Free', 'https://godiaperfree.com/'],
    ['', 'Food and development', 'A car seat or stroller is not a place for a long sleep. Move her to her flat crib as soon as you can.', 'CDC', 'https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html'],
    ['', 'Montessori', 'Give her a box with a hole and a ball to drop in. Let her repeat it as often as she likes. Use only things too big to fit in her mouth.', 'The Montessori Baby', ''],
    ['', 'Montessori', 'Slow down. Let her do one small part of a job herself, such as dropping a sock into the laundry basket.', 'montessorimethod.com', 'https://montessorimethod.com/at-home/'],
    ['', 'Elimination communication', 'If she does not like one position, try another: on the mini potty, held over the toilet or sink, or a supported squat.', 'Go Diaper Free', 'https://godiaperfree.com/'],
    ['', 'Montessori', 'Show her slowly how one ring goes on a stacker, then hand it over. Taking the rings off counts too.', 'montessorimethod.com', 'https://montessorimethod.com/1-year-old-toys/'],
    ['', 'Elimination communication', 'Say the same short sentence each time, such as "Do you need to go potty?" Use the sign with it. Say it in German too: "Musst du aufs Töpfchen?"', 'Fewer Diapers', 'https://www.fewerdiapers.com/'],
  ],
  // When: a weekday (Tue), a yearly date (12-06), one exact date (2027-01-15), or "Every day".
  Brief: [
    ['When', 'Message'],
    ['Mon', 'Laundry day.'],
    ['Tue', 'Trash day is tomorrow. Please take out {baby}\'s trash before you finish.'],
    ['Wed', 'Trash day, and laundry day.'],
    ['Fri', 'Please do {baby}\'s laundry today so she is ready for the weekend.'],
  ],
  // Works like German: an empty When rotates, and a date wins.
  Encourage: [
    ['When', 'Message'],
    ['', 'Guten Morgen! Thank you for taking such good care of {baby}.'],
    ['', 'You do not have to be perfect. Calm and kind is enough.'],
    ['', '{baby} learns from watching you. You are a good example.'],
    ['', 'Hard moments pass. Take a breath, then try again.'],
    ['', 'Du machst das toll. Thank you for everything you do.'],
    ['', 'Small things matter: a song, a smile, a calm voice.'],
    ['', 'It is okay to ask us anything. We are glad when you ask.'],
    ['', '{baby} is happy to see you every morning. So are we.'],
    ['', 'If a task does not happen today, write why. That is fine.'],
    ['', 'Thank you for speaking German with {baby}. It is a gift.'],
    ['', 'Slow is fine. {baby} sets the speed.'],
    ['', 'Schön, dass du da bist. We are glad you are here.'],
    ['', 'You notice things about {baby} that we miss. Please tell us.'],
    ['', 'Remember to eat and drink water yourself, too.'],
  ],
  // An allergen logged in "Foods she ate today" is asked for again on the next two days.
  Allergens: [
    ['Allergen', 'Words to look for'],
    ['Peanut', 'peanut, peanuts, erdnuss'],
    ['Egg', 'egg, eggs, ei, eier'],
    ['Almond', 'almond, mandel'],
    ['Cashew', 'cashew'],
    ['Walnut', 'walnut, walnuss'],
    ['Pistachio', 'pistachio, pistazie'],
    ['Pecan', 'pecan'],
    ['Hazelnut', 'hazelnut, haselnuss'],
    ['Sesame', 'sesame, sesam, tahini'],
    ['Soy', 'soy, soja, tofu, edamame'],
    ['Fish', 'fish, fisch, salmon, lachs, tuna'],
    ['Shellfish', 'shrimp, crab, lobster, garnele'],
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
  // Log holds the last few days. Each night the day is copied to Archive, and Daily and Trends are worked out again.
  Log: [['Date', 'Item', 'Status', 'Reason', 'Time']],
  Archive: [['Date', 'Day', 'Type', 'Section', 'Task', 'Status', 'Reason or note', 'Time']],
  Daily: [['Date', 'Done %', 'Day', 'Done', 'Not done', 'Could not do', 'Not marked', 'How it went']],
  Foods: [['Food', 'Days eaten (last 30 days)', 'First day', 'Last day']],
  Trends: [['Task', 'Done, last 7 days', 'Done, last 30 days', 'Not done (30 days)', 'Could not do (30 days)', 'Not marked (30 days)', 'Latest reason']],
};
const DAYNAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NOTES = {
  'note:solids': 'Solids today', 'note:today': 'Note for today', 'note:mood': 'How it went', 'note:foods': 'Foods eaten',
  'note:caregiver': 'Daily feedback from caregiver', 'note:parents': 'Daily feedback from parents',
  'note:weekcaregiver': 'Weekly feedback from caregiver', 'note:weekparents': 'Weekly feedback from parents',
};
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
        .addRange(sheet.getRange('A1:B1000')).setPosition(2, 10, 0, 0)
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
    // A week stays in the log so the page can show the parents' latest messages.
    const left = tables.Log.slice(1).filter(function (r) { return r[0] >= daysBefore(today, 7); });
    replace_(sheet_('Log'), left);
    const result = buildTrends(old.slice(1).concat(added), today);
    replace_(sheet_('Daily'), result.daily);
    replace_(sheet_('Trends'), result.tasks);
    replace_(sheet_('Foods'), result.foods);
  });
}

/** One row per task for a finished day, including tasks nobody marked. */
function archiveRows(tables, date) {
  const day = buildDay(tables, date);
  const weekday = weekday_(date);
  // Days off are archived but do not count in the trends.
  const kind = day.working ? 'Task' : 'Day off';
  const listed = {};
  const rows = [];
  day.sections.forEach(function (s) {
    s.tasks.forEach(function (t) {
      listed[t.item] = true;
      if (t.remind || (t.optional && !t.status)) return;
      rows.push([date, weekday, t.optional ? 'As needed' : kind, s.name, t.text, t.status || 'Not marked', t.reason, t.time]);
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
  const since = function (days) { return daysBefore(today, days); };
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
  const mood = {};
  archive.forEach(function (r) { if (r[2] === 'Note' && r[4] === NOTES['note:mood']) mood[r[0]] = r[6]; });
  const foods = {};
  archive.forEach(function (r) {
    if (r[2] !== 'Note' || r[4] !== NOTES['note:foods'] || r[0] < since(30)) return;
    r[6].toLowerCase().split(/[,;\n]+/).forEach(function (f) {
      f = f.trim();
      if (!f) return;
      const x = foods[f] = foods[f] || [f, 0, r[0], r[0]];
      x[1]++;
      if (r[0] > x[3]) x[3] = r[0];
    });
  });
  return {
    foods: Object.keys(foods).map(function (k) { return foods[k]; }).sort(function (a, b) { return b[1] - a[1]; }),
    daily: Object.keys(byDay).sort().map(function (d) {
      const r = byDay[d];
      return [d, rate(r), r[0][1], count(r, 'Done'), count(r, 'Not done'), count(r, 'Could not do'), count(r, 'Not marked'), mood[d] || ''];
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
  ['Settings', 'Tasks', 'Guide', 'Lessons', 'Encourage', 'Allergens', 'Brief', 'German', 'Log'].forEach(function (name) {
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

function daysBefore(date, days) {
  return new Date(new Date(date + 'T00:00:00Z').getTime() - days * 864e5).toISOString().slice(0, 10);
}

/** Today's row from a tab: a dated row if one matches, or the next in the rotation. */
function pick_(rows, date) {
  const dated = rows.find(function (r) { return r[0].trim() && applies(r[0], date, weekday_(date)); });
  const rotation = rows.filter(function (r) { return !r[0].trim(); });
  return dated || rotation[Math.round(new Date(date + 'T00:00:00Z').getTime() / 864e5) % rotation.length];
}

function words_(text) {
  return String(text).toLowerCase().split(/[^a-zäöüß]+/).filter(String);
}

/** Allergens to serve again today: each one is repeated on the two days after it was given. */
function repeats_(tables, date) {
  const eaten = {};
  tables.Log.slice(1).forEach(function (r) { if (r[1] === 'note:foods') eaten[r[0]] = words_(r[3]); });
  const out = [];
  tables.Allergens.slice(1).forEach(function (a) {
    const keys = words_(a[1]);
    const has = function (d) {
      return (eaten[d] || []).some(function (w) {
        return keys.some(function (k) { return w === k || (k.length > 3 && w.indexOf(k) === 0); });
      });
    };
    let start = '';
    for (let n = 6; n >= 1; n--) {
      const d = daysBefore(date, n);
      if (start && d > daysBefore(start, -2)) start = '';
      if (!start && has(d)) start = d;
    }
    if (a[0].trim() && start && date <= daysBefore(start, -2) && !has(date)) {
      out.push(a[0].trim() + ' was given on ' + DAYNAMES[new Date(start + 'T00:00:00Z').getUTCDay()] +
        '. Please give it again today, and add it to "Foods she ate today".');
    }
  });
  return out;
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
  if (w === '' || w === 'every day' || w === 'as needed' || w === 'reminder') return true;
  if (/^\d{4}-/.test(w)) return w === date;
  if (/^\d\d-\d\d$/.test(w)) return w === date.slice(5);
  return w.split(/[\s,]+/).some(function (d) {
    return d.slice(0, 3) === weekday.toLowerCase();
  });
}

/** Turns the tabs into what the page shows. No Google calls, so it can be tested anywhere. */
function buildDay(tables, date) {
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
    if (r[1].trim()) (rules[name] = rules[name] || []).push({ text: fill(r[1].trim()), source: r[2].trim() });
  });

  const sections = [];
  const used = {};
  tables.Tasks.slice(1).forEach(function (r) {
    const item = r[1].trim();
    if (!item || !applies(r[2], date, weekday)) return;
    const name = r[0].trim() || 'Tasks';
    let section = sections.find(function (s) { return s.name === name; });
    if (!section) sections.push(section = { name: name, rules: rules[name] || [], tasks: [] });
    const s = saved[item] || { status: '', reason: '', time: '' };
    const topic = item.split(':')[0].trim();
    if (rules[topic]) used[topic] = true;
    section.tasks.push({
      item: item, text: fill(item), link: r[3].trim(),
      optional: /^(as needed|reminder)$/i.test(r[2].trim()), remind: /^reminder$/i.test(r[2].trim()), rules: rules[topic] || [],
      status: s.status, reason: s.reason, time: s.status ? s.time : '',
    });
  });

  const idea = pick_(tables.German.slice(1).filter(function (r) { return r[1].trim(); }), date);
  const cheer = pick_(tables.Encourage.slice(1).filter(function (r) { return r[1].trim(); }), date);
  const lesson = pick_(tables.Lessons.slice(1).filter(function (r) { return r[2].trim(); }), date);
  // Parents often write in the evening, so their last message is shown again on the next days.
  const last = function (key, days) {
    const r = tables.Log.slice(1).filter(function (x) {
      return x[1] === key && x[0] < date && x[0] >= daysBefore(date, days) && x[3];
    }).sort(function (a, b) { return a[0] < b[0] ? 1 : -1; })[0];
    return r ? { day: r[0], text: r[3] } : null;
  };
  const notes = {};
  Object.keys(NOTES).forEach(function (k) { notes[k] = saved[k] ? saved[k].reason : ''; });

  return {
    date: date, baby: baby, caregiver: settings['Caregiver name'] || '',
    brief: tables.Brief.slice(1)
      .filter(function (r) { return r[1].trim() && applies(r[0], date, weekday); })
      .map(function (r) { return fill(r[1]); }).concat(repeats_(tables, date)),
    german: idea ? fill(idea[1]) : '', cheer: cheer ? fill(cheer[1]) : '',
    links: { huckleberry: settings['Huckleberry link'] || '', solidStarts: settings['Solid Starts link'] || '', songs: settings['German songs link'] || '', foods: settings['Solid Starts food pages'] || '' },
    lesson: lesson ? { topic: lesson[1].trim(), text: fill(lesson[2]), source: lesson[3].trim(), link: lesson[4].trim() } : null,
    messages: [last('note:parents', 3), last('note:weekparents', 7)].filter(Boolean),
    working: applies(settings['Caregiver days'] || 'Every day', date, weekday),
    weekly: applies(settings['Weekly check-in day'] || 'Fri', date, weekday),
    notes: notes,
    sections: sections,
    guide: Object.keys(rules).filter(function (n) {
      return !tables.Tasks.slice(1).some(function (r) { return r[0].trim() === n; }) && !used[n];
    }).map(function (n) { return { name: n, rules: rules[n] }; }),
  };
}
