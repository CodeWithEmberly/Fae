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
  // Purposes offered under "Running an errand?" when an outing is for her development.
  Ideas: [
    ['Purpose idea'],
    ['Name fruits and vegetables in German'],
    ['Let her touch and smell one new food'],
    ['Count things together in German'],
    ['Name the colors she sees'],
    ['Watch people and animals, and say what they are doing'],
    ['Listen for new sounds and name them'],
    ['Let her hold one safe item and put it in the cart'],
    ['Practice waving and saying hello'],
  ],
  // English on the left, German on the right. Correct any German here. New texts are added by themselves.
  Translations: [
    ['English', 'German'],
    ['Name fruits and vegetables in German', 'Obst und Gemüse auf Deutsch benennen'],
    ['Let her touch and smell one new food', 'Sie ein neues Lebensmittel anfassen und riechen lassen'],
    ['Count things together in German', 'Zusammen auf Deutsch zählen'],
    ['Name the colors she sees', 'Die Farben benennen, die sie sieht'],
    ['Watch people and animals, and say what they are doing', 'Menschen und Tiere beobachten und sagen, was sie tun'],
    ['Listen for new sounds and name them', 'Auf neue Geräusche hören und sie benennen'],
    ['Let her hold one safe item and put it in the cart', 'Sie einen sicheren Gegenstand halten und in den Wagen legen lassen'],
    ['Practice waving and saying hello', 'Winken und Hallo sagen üben'],
    ['Signals to watch for: sudden fussiness, going very still, grunting or pushing, trying to get out of the carrier, grabbing her diaper, or moving toward the potty.', 'Signale, auf die du achten kannst: plötzliche Unruhe, ganz still werden, Brummen oder Pressen, aus der Trage herauswollen, an die Windel greifen oder Richtung Töpfchen krabbeln.'],
    ['Use the same cues every time: "pss" means pee, a lip raspberry means poop. Make the potty sign too.', 'Benutze immer dieselben Zeichen: „pss“ heißt Pipi, ein Lippenprusten heißt Kacka. Mach auch das Töpfchen-Zeichen.'],
    ['Offer the potty calmly and with confidence. Use few words.', 'Biete das Töpfchen ruhig und sicher an. Sag nur wenige Worte.'],
    ['She can sit as long as she is happy. Sing or make faces while you wait. Sign "all done?" before you take her off.', 'Sie darf so lange sitzen, wie sie zufrieden ist. Sing oder mach Grimassen, während du wartest. Mach das Zeichen „fertig?“, bevor du sie herunternimmst.'],
    ['Never force her to sit. If she resists, stop and try again later.', 'Zwing sie nie zum Sitzen. Wenn sie sich wehrt, hör auf und versuch es später noch einmal.'],
    ['If Solid Starts and these rules ever differ, follow these rules and ask her parents.', 'Wenn Solid Starts und diese Regeln sich unterscheiden, gelten diese Regeln. Frag dann ihre Eltern.'],
    ['Give one new food at a time. Wait 3 to 5 days before the next new food. This includes allergens such as egg, wheat, shellfish, and each kind of nut.', 'Gib immer nur ein neues Lebensmittel. Warte 3 bis 5 Tage bis zum nächsten neuen Lebensmittel. Das gilt auch für Allergene wie Ei, Weizen, Schalentiere und jede Nussart.'],
    ['Give a new food only if her parents wrote it in "Solids today".', 'Gib ein neues Lebensmittel nur, wenn ihre Eltern es bei „Essen heute“ eingetragen haben.'],
    ['Use one type of nut at a time. Never mix different nuts together.', 'Gib immer nur eine Nussart. Mische nie verschiedene Nüsse.'],
    ['Thin peanut butter and every other nut butter with water, breast milk, or formula until it is smooth and runny.', 'Verdünne Erdnussmus und jedes andere Nussmus mit Wasser, Muttermilch oder Säuglingsmilch, bis es glatt und flüssig ist.'],
    ['Never give whole or chopped nuts, or chunks or spoonfuls of nut butter. Never give popcorn, whole grapes, or cheese cubes.', 'Gib nie ganze oder gehackte Nüsse und nie Stücke oder Löffel voll Nussmus. Gib nie Popcorn, ganze Weintrauben oder Käsewürfel.'],
    ['Sit her upright. Mash food or cut it into small, soft pieces. Watch her the whole time she eats.', 'Setz sie aufrecht hin. Zerdrücke das Essen oder schneide es in kleine, weiche Stücke. Bleib die ganze Zeit bei ihr, während sie isst.'],
    ['Before age 1: no honey in anything, no juice, and no cow\'s milk to drink. Plain yogurt is fine.', 'Vor dem 1. Geburtstag: kein Honig, auch nicht in anderen Speisen, kein Saft und keine Kuhmilch zum Trinken. Naturjoghurt ist in Ordnung.'],
    ['No added sugar, no very salty food, and nothing unpasteurized.', 'Kein zugesetzter Zucker, nichts sehr Salziges und nichts Unpasteurisiertes.'],
    ['Hives, vomiting, or swelling: stop feeding and call her parents right away. Trouble breathing, swollen lips or tongue, repeated vomiting, or limp: call 911 first.', 'Quaddeln, Erbrechen oder Schwellungen: Hör auf zu füttern und ruf sofort ihre Eltern an. Atemnot, geschwollene Lippen oder Zunge, wiederholtes Erbrechen oder schlaff: Ruf zuerst 911 an.'],
    ['Put her down on her back for every nap, in her own crib with a firm, flat mattress and only a fitted sheet.', 'Leg sie für jeden Schlaf auf den Rücken, in ihr eigenes Bettchen mit fester, flacher Matratze und nur einem Spannbettlaken.'],
    ['No blankets, pillows, bumpers, or soft toys in the crib. If she falls asleep in a car seat, stroller, or swing, move her to her crib as soon as you can.', 'Keine Decken, Kissen, Nestchen oder Kuscheltiere im Bettchen. Wenn sie im Autositz, Kinderwagen oder in der Wippe einschläft, leg sie so bald wie möglich in ihr Bettchen.'],
    ['We follow Montessori. Let her try first, and help only when she needs it.', 'Wir folgen Montessori. Lass sie es zuerst selbst versuchen und hilf nur, wenn sie es braucht.'],
    ['Use play therapy language: say what you see, such as "You are shaking the rattle." Do not direct her play.', 'Sprich wie in der Spieltherapie: Sag, was du siehst, zum Beispiel „Du schüttelst die Rassel.“ Lenke ihr Spiel nicht.'],
    ['Say the word every time you make the sign.', 'Sag jedes Mal das Wort, wenn du das Zeichen machst.'],
    ['Eat: tap your bunched fingertips to your lips.', 'Essen: Tippe mit zusammengelegten Fingerspitzen an deine Lippen.'],
    ['More: bunch the fingertips of both hands and tap them together.', 'Mehr: Leg die Fingerspitzen beider Hände zusammen und tippe sie aneinander.'],
    ['All done: hold up both hands and turn the palms out.', 'Fertig: Halte beide Hände hoch und dreh die Handflächen nach außen.'],
    ['Milk: open and close your fist, like milking a cow.', 'Milch: Öffne und schließe deine Faust, wie beim Melken einer Kuh.'],
    ['Potty: make a fist with your thumb between your first two fingers, and shake it.', 'Töpfchen: Mach eine Faust mit dem Daumen zwischen Zeige- und Mittelfinger und schüttle sie.'],
    ['Poop: wrap one hand around the thumb of the other hand, then pull the thumb out.', 'Kacka: Umfasse mit einer Hand den Daumen der anderen Hand und zieh den Daumen dann heraus.'],
    ['Check potty, diaper, hunger, tiredness, temperature, and discomfort.', 'Prüfe Töpfchen, Windel, Hunger, Müdigkeit, Temperatur und ob ihr etwas wehtut.'],
    ['Then try a change of activity or place.', 'Probier dann eine andere Beschäftigung oder einen anderen Ort.'],
    ['All day', 'Den ganzen Tag'],
    ['Potty: offer it at least every 2 hours, and also when she wakes up, at every diaper change, and after the high chair, carrier, or car seat. Mark each one in Huckleberry', 'Töpfchen: Biete es mindestens alle 2 Stunden an, außerdem nach dem Aufwachen, bei jedem Windelwechsel und nach Hochstuhl, Trage oder Autositz. Trag jedes Mal in Huckleberry ein'],
    ['Bottles and naps: follow her usual routine. Mark each one in Huckleberry', 'Fläschchen und Schlaf: Halte dich an ihren gewohnten Ablauf. Trag alles in Huckleberry ein'],
    ['Meals: serve the foods written in "Solids today", prepared the way Solid Starts shows for her age. Sit with her and let her explore her food', 'Mahlzeiten: Gib ihr das Essen, das bei „Essen heute“ steht, so zubereitet, wie Solid Starts es für ihr Alter zeigt. Setz dich zu ihr und lass sie ihr Essen erkunden'],
    ['Mark every solid food in Huckleberry AND in Solid Starts', 'Trag jedes feste Lebensmittel in Huckleberry UND in Solid Starts ein'],
    ['Play: give her free play on the floor. Follow her lead and offer small choices', 'Spielen: Lass sie frei auf dem Boden spielen. Folge ihr und biete kleine Wahlmöglichkeiten an'],
    ['German and signs: speak German with her, and use the signs for eat, more, all done, milk, and potty', 'Deutsch und Zeichen: Sprich Deutsch mit ihr und benutze die Zeichen für essen, mehr, fertig, Milch und Töpfchen'],
    ['Tidy as you go: put baby items away after each meal, bottle, play time, and diaper change. Clean the potty after each use', 'Zwischendurch aufräumen: Räum Babysachen nach jeder Mahlzeit, jedem Fläschchen, jedem Spiel und jedem Windelwechsel weg. Mach das Töpfchen nach jedem Benutzen sauber'],
    ['Morning', 'Vormittag'],
    ['Empty the bottle washer', 'Räum den Flaschenspüler aus'],
    ['Take her for a walk around the neighborhood if the weather is good', 'Geh mit ihr in der Nachbarschaft spazieren, wenn das Wetter gut ist'],
    ['Do today\'s German idea with her', 'Mach die Deutsch-Idee von heute mit ihr'],
    ['Wash {baby}\'s clothes', 'Wasch {baby}s Wäsche'],
    ['Midday', 'Mittag'],
    ['Try today\'s lesson with her', 'Probier die Lektion von heute mit ihr aus'],
    ['Check the changing table. Refill the diapers if they are getting low', 'Schau nach dem Wickeltisch. Füll die Windeln auf, wenn sie knapp werden'],
    ['Fold and put away her clean clothes. Put a new laundry bag in place', 'Leg ihre saubere Wäsche zusammen und räum sie weg. Häng einen neuen Wäschesack ein'],
    ['End of day', 'Tagesende'],
    ['Load and start the bottle washer. Check that all pump parts are clean and ready to use', 'Räum den Flaschenspüler ein und starte ihn. Prüfe, ob alle Pumpenteile sauber und einsatzbereit sind'],
    ['Clean up the nursery: put away toys, clothes, bottles, and other baby items', 'Räum das Kinderzimmer auf: Spielzeug, Kleidung, Fläschchen und andere Babysachen wegräumen'],
    ['Check the diaper trash. If it is full or nearly full, empty it and put in a new bag', 'Schau nach dem Windeleimer. Wenn er voll oder fast voll ist, leere ihn und leg einen neuen Beutel ein'],
    ['As needed', 'Bei Bedarf'],
    ['Restock diapers and changing supplies before they run out', 'Füll Windeln und Wickelsachen auf, bevor sie ausgehen'],
    ['Put away baby items that pile up in shared areas', 'Räum Babysachen weg, die sich in den gemeinsamen Räumen ansammeln'],
    ['Please do {baby}\'s laundry today so she is ready for the weekend.', 'Bitte wasch heute {baby}s Wäsche, damit sie fürs Wochenende bereit ist.'],
    ['Neujahr. Wish everyone "Frohes neues Jahr!"', 'Neujahr. Wünsch allen ein „Frohes neues Jahr!“'],
    ['You do not have to be perfect. Calm and kind is enough.', 'Du musst nicht perfekt sein. Ruhig und freundlich reicht.'],
    ['Montessori', 'Montessori'],
    ['Give her a box with a hole and a ball to drop in. Let her repeat it as often as she likes. Use only things too big to fit in her mouth.', 'Gib ihr eine Schachtel mit Loch und einen Ball zum Hineinwerfen. Lass sie es so oft wiederholen, wie sie möchte. Nimm nur Dinge, die zu groß für ihren Mund sind.'],
    ['If she is fussy', 'Wenn sie quengelig ist'],
    ['{food} was given on {day}. Please give it again today, and add it to "Foods she ate today".', '{food} gab es am {day}. Bitte gib es heute noch einmal und trag es bei „Das hat sie heute gegessen“ ein.'],
    ['Peanut', 'Erdnuss'],
    ['Friday', 'Freitag'],
    ['Egg', 'Ei'],
    ['Almond', 'Mandel'],
    ['Cashew', 'Cashew'],
    ['Walnut', 'Walnuss'],
    ['Pistachio', 'Pistazie'],
    ['Pecan', 'Pekannuss'],
    ['Hazelnut', 'Haselnuss'],
    ['Sesame', 'Sesam'],
    ['Soy', 'Soja'],
    ['Fish', 'Fisch'],
    ['Play "Das ist der Daumen" on her fingers.', 'Spiel „Das ist der Daumen“ an ihren Fingern.'],
    ['{baby} learns from watching you. You are a good example.', '{baby} lernt, indem sie dir zusieht. Du bist ein gutes Vorbild.'],
    ['Slow down. Let her do one small part of a job herself, such as dropping a sock into the laundry basket.', 'Mach langsam. Lass sie einen kleinen Teil einer Aufgabe selbst machen, zum Beispiel eine Socke in den Wäschekorb werfen.'],
    ['Sing "Alle meine Entchen" with a toy duck or any toy animal.', 'Sing „Alle meine Entchen“ mit einer Spielzeugente oder einem anderen Spieltier.'],
    ['Hard moments pass. Take a breath, then try again.', 'Schwere Momente gehen vorbei. Atme durch und versuch es dann noch einmal.'],
    ['Elimination communication', 'Windelfrei'],
    ['If she does not like one position, try another: on the mini potty, held over the toilet or sink, or a supported squat.', 'Wenn sie eine Haltung nicht mag, probier eine andere: auf dem Mini-Töpfchen, über Toilette oder Waschbecken gehalten oder in der gestützten Hocke.'],
    ['Laundry day.', 'Waschtag.'],
    ['Count to ten in German with blocks or on her toes.', 'Zählt auf Deutsch bis zehn, mit Bauklötzen oder an ihren Zehen.'],
    ['Du machst das toll. Thank you for everything you do.', 'Du machst das toll. Danke für alles, was du tust.'],
    ['Show her slowly how one ring goes on a stacker, then hand it over. Taking the rings off counts too.', 'Zeig ihr langsam, wie ein Ring auf den Stapelturm kommt, und gib ihn ihr dann. Ringe abnehmen zählt auch.'],
    ['Take out {baby}\'s trash, even if it is not full, and put in a new bag', 'Bring {baby}s Müll raus, auch wenn der Eimer nicht voll ist, und leg einen neuen Beutel ein'],
    ['Trash day is tomorrow. Please take out {baby}\'s trash before you finish.', 'Morgen kommt die Müllabfuhr. Bitte bring {baby}s Müll raus, bevor du Feierabend machst.'],
    ['Monday', 'Montag'],
    ['Teach her parents one German phrase you used with her today.', 'Bring ihren Eltern einen deutschen Satz bei, den du heute mit ihr benutzt hast.'],
    ['Small things matter: a song, a smile, a calm voice.', 'Kleine Dinge zählen: ein Lied, ein Lächeln, eine ruhige Stimme.'],
    ['Say the same short sentence each time, such as "Do you need to go potty?" Use the sign with it. Say it in German too: "Musst du aufs Töpfchen?"', 'Sag jedes Mal denselben kurzen Satz, zum Beispiel „Musst du aufs Töpfchen?“ Mach das Zeichen dazu. Sag ihn auch auf Englisch: „Do you need to go potty?“'],
    ['Trash day, and laundry day.', 'Müllabfuhr und Waschtag.'],
    ['Heilige Drei Könige. Tell her about the Sternsinger who go from house to house.', 'Heilige Drei Könige. Erzähl ihr von den Sternsingern, die von Haus zu Haus gehen.'],
    ['It is okay to ask us anything. We are glad when you ask.', 'Du darfst uns alles fragen. Wir freuen uns, wenn du fragst.'],
    ['After you speak to her, count slowly to ten in your head. A baby needs about that long to take in your words and answer.', 'Wenn du mit ihr gesprochen hast, zähl im Kopf langsam bis zehn. So lange braucht ein Baby ungefähr, um deine Worte aufzunehmen und zu antworten.'],
    ['Tell her about your hometown. Show her a photo of your family or a favorite place.', 'Erzähl ihr von deiner Heimatstadt. Zeig ihr ein Foto von deiner Familie oder einem Lieblingsort.'],
    ['{baby} is happy to see you every morning. So are we.', '{baby} freut sich jeden Morgen, dich zu sehen. Wir auch.'],
    ['Play therapy', 'Spieltherapie'],
    ['She leads and you follow. For ten minutes, sit on the floor and do not suggest, teach, or show her anything.', 'Sie führt, du folgst. Setz dich zehn Minuten auf den Boden und schlag nichts vor, erkläre nichts und zeig ihr nichts.'],
    ['Thursday', 'Donnerstag'],
    ['Name the colors of her toys: rot, blau, gelb, grün.', 'Benenne die Farben ihrer Spielsachen: rot, blau, gelb, grün.'],
    ['If a task does not happen today, write why. That is fine.', 'Wenn eine Aufgabe heute nicht klappt, schreib auf, warum. Das ist in Ordnung.'],
    ['Make the cue sound while she is going: "pss" for pee, a lip raspberry for poop. That is how she links the sound to the feeling.', 'Mach das Geräusch, während sie macht: „pss“ für Pipi, ein Lippenprusten für Kacka. So verbindet sie das Geräusch mit dem Gefühl.'],
    ['Sing "Bruder Jakob", then sing it in English too.', 'Sing „Bruder Jakob“ und danach auch auf Englisch.'],
    ['Thank you for speaking German with {baby}. It is a gift.', 'Danke, dass du mit {baby} Deutsch sprichst. Das ist ein Geschenk.'],
    ['Play and language', 'Spielen und Sprache'],
    ['Give her a shaker or a small drum and sing a German song together. Let her make the rhythm.', 'Gib ihr eine Rassel oder eine kleine Trommel und singt zusammen ein deutsches Lied. Lass sie den Rhythmus machen.'],
    ['Make animal sounds the German way: Wauwau, Miau, Muh, Kikeriki.', 'Mach Tiergeräusche auf Deutsch: Wauwau, Miau, Muh, Kikeriki.'],
    ['Slow is fine. {baby} sets the speed.', 'Langsam ist in Ordnung. {baby} bestimmt das Tempo.'],
    ['Food and development', 'Essen und Entwicklung'],
    ['Let her feed herself with her fingers, even if it is messy.', 'Lass sie mit den Fingern selbst essen, auch wenn es kleckert.'],
    ['Sunday', 'Sonntag'],
    ['Play German children\'s music and dance together.', 'Mach deutsche Kindermusik an und tanzt zusammen.'],
    ['Schön, dass du da bist. We are glad you are here.', 'Schön, dass du da bist. Wir sind froh, dass du bei uns bist.'],
    ['Try saying what she did instead of "Good job": "You put the ball in the hole." A quiet smile is enough too.', 'Sag statt „Gut gemacht“ lieber, was sie getan hat: „Du hast den Ball ins Loch gesteckt.“ Ein stilles Lächeln reicht auch.'],
    ['Use opposites as you play: groß und klein, auf und zu, oben und unten.', 'Benutze beim Spielen Gegensätze: groß und klein, auf und zu, oben und unten.'],
    ['You notice things about {baby} that we miss. Please tell us.', 'Dir fallen Dinge an {baby} auf, die wir übersehen. Bitte erzähl sie uns.'],
    ['Put her feeling into words: "You are angry. You wanted that spoon." Say it before you try to fix anything.', 'Fass ihr Gefühl in Worte: „Du bist wütend. Du wolltest den Löffel.“ Sag das, bevor du versuchst, etwas zu lösen.'],
    ['Tell her a short fairy tale from memory, such as Rotkäppchen or Frau Holle.', 'Erzähl ihr aus dem Kopf ein kurzes Märchen, zum Beispiel Rotkäppchen oder Frau Holle.'],
    ['Remember to eat and drink water yourself, too.', 'Denk daran, auch selbst zu essen und Wasser zu trinken.'],
    ['Talk about pee and poop with a normal face and voice. Use the correct words, and never say "yucky" or "stinky".', 'Sprich über Pipi und Kacka mit normalem Gesicht und normaler Stimme. Benutze die richtigen Wörter und sag nie „igitt“ oder „stinkig“.'],
    ['Wednesday', 'Mittwoch'],
    ['Sing "Häschen in der Grube" and hop with her.', 'Sing „Häschen in der Grube“ und hüpf mit ihr.'],
    ['Guten Morgen! Thank you for taking such good care of {baby}.', 'Guten Morgen! Danke, dass du dich so gut um {baby} kümmerst.'],
    ['Put a favorite toy a little out of reach. Let her work out how to get to it by crawling, scooting, or rolling.', 'Leg ein Lieblingsspielzeug knapp außer Reichweite. Lass sie selbst herausfinden, wie sie hinkommt: krabbeln, rutschen oder rollen.'],
    ['Tell her parents about one tradition your family has at this time of year.', 'Erzähl ihren Eltern von einer Tradition, die deine Familie zu dieser Jahreszeit hat.'],
    ['Offer a few sips of water in a tiny open cup at meals. Hold it with her. Most of it will run down her chin at first.', 'Biete ihr beim Essen ein paar Schlucke Wasser in einem winzigen offenen Becher an. Halte ihn mit ihr zusammen. Am Anfang läuft das meiste am Kinn herunter.'],
    ['Sing "Backe, backe Kuchen" and clap along together.', 'Sing „Backe, backe Kuchen“ und klatscht zusammen dazu.'],
    ['When she is deep in play, do not help, praise, or correct her. Watch from a distance until she looks up.', 'Wenn sie ins Spiel vertieft ist, hilf nicht, lob nicht und verbessere nicht. Schau aus der Entfernung zu, bis sie aufblickt.'],
    ['Saturday', 'Samstag'],
    ['Speak only German during one whole diaper change. Name each step as you do it.', 'Sprich einen ganzen Windelwechsel lang nur Deutsch. Benenne jeden Schritt, während du ihn machst.'],
    ['Every feeling is allowed. Keep your face and voice calm when she cries or screams, so she feels accepted.', 'Jedes Gefühl ist erlaubt. Bleib mit Gesicht und Stimme ruhig, wenn sie weint oder schreit, damit sie sich angenommen fühlt.'],
    ['Read one picture book in German. Point to each picture and name it.', 'Lies ein Bilderbuch auf Deutsch vor. Zeig auf jedes Bild und benenne es.'],
    ['If she arches, cries, or pushes away, take her off the potty and try again later. The potty should always feel calm.', 'Wenn sie sich durchdrückt, weint oder sich wegschiebt, nimm sie vom Töpfchen und versuch es später noch einmal. Das Töpfchen soll sich immer ruhig anfühlen.'],
    ['Play "Hoppe, hoppe Reiter" on your knees, with good head and back support.', 'Spiel „Hoppe, hoppe Reiter“ auf deinen Knien und stütze Kopf und Rücken gut.'],
    ['When she points at something or looks at it for a while, name it in German. Wait, and let her look again.', 'Wenn sie auf etwas zeigt oder es länger anschaut, benenne es auf Deutsch. Warte und lass sie noch einmal schauen.'],
    ['Tuesday', 'Dienstag'],
    ['Name her body parts at bath or dressing time: Nase, Mund, Ohren, Hände, Füße.', 'Benenne beim Baden oder Anziehen ihre Körperteile: Nase, Mund, Ohren, Hände, Füße.'],
    ['Watch for signs she is full: she closes her mouth, turns her head away, or pushes food away. Stop there, even if food is left.', 'Achte auf Zeichen, dass sie satt ist: Sie macht den Mund zu, dreht den Kopf weg oder schiebt das Essen weg. Hör dann auf, auch wenn noch Essen übrig ist.'],
    ['Go for a walk and name what you see: Baum, Hund, Auto, Vogel, Himmel.', 'Geht spazieren und benenne, was ihr seht: Baum, Hund, Auto, Vogel, Himmel.'],
    ['Tell her what to do instead of what not to do: "The water stays in the cup" works better than "Don\'t pour."', 'Sag ihr, was sie tun soll, statt was sie nicht tun soll: „Das Wasser bleibt im Becher“ wirkt besser als „Nicht schütten.“'],
    ['Sing "Schlaf, Kindlein, schlaf" or "Guten Abend, gut\' Nacht" before a nap.', 'Sing vor dem Schlafen „Schlaf, Kindlein, schlaf“ oder „Guten Abend, gut\' Nacht“.'],
    ['Keep limits few and calm. Name the feeling, say the limit once, and show what she can do: "You want to throw. Blocks stay down. You can throw this ball."', 'Setz wenige Grenzen und bleib ruhig. Benenne das Gefühl, sag die Grenze einmal und zeig, was sie tun darf: „Du möchtest werfen. Die Klötze bleiben unten. Diesen Ball darfst du werfen.“'],
    ['Name every food at mealtime in German, and say "Guten Appetit!" before she starts.', 'Benenne beim Essen jedes Lebensmittel auf Deutsch und sag „Guten Appetit!“, bevor sie anfängt.'],
    ['The easiest catches: when she wakes up, at a diaper change, when she poops, and after the high chair, carrier, or car seat.', 'Die leichtesten Momente: nach dem Aufwachen, beim Windelwechsel, wenn sie Kacka macht und nach Hochstuhl, Trage oder Autositz.'],
    ['Play peekaboo, then wait for her to start the next round. In German: "Kuckuck! Da bin ich!"', 'Spielt Guck-guck und warte dann, bis sie die nächste Runde beginnt: „Kuckuck! Da bin ich!“'],
    ['When food or water spills, wipe it up slowly where she can see. She learns by watching your hands.', 'Wenn Essen oder Wasser verschüttet wird, wisch es langsam auf, wo sie zusehen kann. Sie lernt, indem sie deine Hände beobachtet.'],
    ['Let her pull up and move along low, steady furniture. When she wants to walk, offer one finger and let her lead. Do not hold both hands above her head.', 'Lass sie sich an niedrigen, stabilen Möbeln hochziehen und entlanggehen. Wenn sie laufen möchte, biete einen Finger an und lass sie führen. Halte nicht beide Hände über ihren Kopf.'],
    ['Do not hurry her. Let her finish, stop, or change her mind at her own speed.', 'Dräng sie nicht. Lass sie in ihrem eigenen Tempo fertig werden, aufhören oder es sich anders überlegen.'],
    ['Play peekaboo in German: "Kuckuck! Da bin ich!"', 'Spielt Guck-guck: „Kuckuck! Da bin ich!“'],
    ['A miss is not a mistake. Change her calmly, then look in Huckleberry for a pattern in her times.', 'Ein Malheur ist kein Fehler. Wickle sie ruhig und schau dann in Huckleberry, ob du ein Muster in ihren Zeiten erkennst.'],
    ['Hide nearby and clap or shake a rattle. Let her turn or crawl to find the sound.', 'Versteck dich in der Nähe und klatsche oder schüttle eine Rassel. Lass sie sich drehen oder krabbeln, um das Geräusch zu finden.'],
    ['New foods go one at a time, 3 to 5 days apart. If she reacts, you know which food it was.', 'Neue Lebensmittel gibt es einzeln, im Abstand von 3 bis 5 Tagen. Wenn sie reagiert, weißt du, welches es war.'],
    ['Choose simple toys with no lights, sounds, or batteries. She should do the work, not the toy.', 'Wähle einfaches Spielzeug ohne Licht, Geräusche oder Batterien. Sie soll die Arbeit machen, nicht das Spielzeug.'],
    ['If you have a hunch that she needs to go, try it. A dry potty is fine too.', 'Wenn du das Gefühl hast, dass sie muss, probier es aus. Ein trockenes Töpfchen ist auch in Ordnung.'],
    ['Show her how to dump blocks out of a container and put them back in. Then let her take over.', 'Zeig ihr, wie man Klötze aus einem Behälter kippt und wieder hineinlegt. Lass sie dann übernehmen.'],
    ['Get her whole meal ready before she sits down. Then you can give her all of your attention.', 'Bereite ihre ganze Mahlzeit vor, bevor sie sich hinsetzt. Dann kannst du ihr deine volle Aufmerksamkeit geben.'],
    ['If she fights lying down for a diaper change, let her stand and hold something steady while you sit low and change her.', 'Wenn sie sich beim Wickeln gegen das Hinlegen wehrt, lass sie stehen und sich an etwas Stabilem festhalten, während du tief sitzt und sie wickelst.'],
    ['If she is crying and nothing else is wrong, offer the potty.', 'Wenn sie weint und sonst alles in Ordnung ist, biete das Töpfchen an.'],
    ['Give her some diaper-free time on a floor that is easy to clean. Notice how long after waking and eating she pees or poops, and mark it in Huckleberry.', 'Lass sie eine Weile ohne Windel auf einem Boden, der sich leicht wischen lässt. Achte darauf, wie lange nach dem Aufwachen und Essen sie Pipi oder Kacka macht, und trag es in Huckleberry ein.'],
    ['A car seat or stroller is not a place for a long sleep. Move her to her flat crib as soon as you can.', 'Autositz oder Kinderwagen sind kein Platz für einen langen Schlaf. Leg sie so bald wie möglich in ihr flaches Bettchen.'],
    ['Erster Mai. Show her a picture of a Maibaum and tell her how it is put up.', 'Erster Mai. Zeig ihr ein Bild von einem Maibaum und erzähl, wie er aufgestellt wird.'],
    ['Tag der Deutschen Einheit. Tell the family what the day means in Germany.', 'Tag der Deutschen Einheit. Erzähl der Familie, was der Tag in Deutschland bedeutet.'],
    ['Sankt Martin. Sing "Ich geh mit meiner Laterne" and walk with a paper lantern (no real candle).', 'Sankt Martin. Sing „Ich geh mit meiner Laterne“ und geh mit einer Papierlaterne spazieren (ohne echte Kerze).'],
    ['Nikolausabend. Put her shoe by the door tonight.', 'Nikolausabend. Stell heute Abend ihren Schuh vor die Tür.'],
    ['Nikolaustag. Look in her shoe together and sing "Lasst uns froh und munter sein".', 'Nikolaustag. Schaut zusammen in ihren Schuh und sing „Lasst uns froh und munter sein“.'],
    ['Heiligabend. Sing "O Tannenbaum" or "Stille Nacht" together.', 'Heiligabend. Singt zusammen „O Tannenbaum“ oder „Stille Nacht“.'],
    ['Silvester. Wish everyone "Guten Rutsch!" and tell the family about "Dinner for One".', 'Silvester. Wünsch allen einen „Guten Rutsch!“ und erzähl der Familie von „Dinner for One“.'],
    ['Shellfish', 'Schalentiere'],
  ],
  Foods: [['Food', 'Days eaten (last 30 days)', 'First day', 'Last day']],
  Trends: [['Task', 'Done, last 7 days', 'Done, last 30 days', 'Not done (30 days)', 'Could not do (30 days)', 'Not marked (30 days)', 'Latest reason']],
};
const DAYNAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NOTES = {
  'note:solids': 'Solids today', 'note:today': 'Note for today', 'note:mood': 'How it went', 'note:foods': 'Foods eaten', 'note:outings': 'Outings',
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

function getDay(lang) {
  let day = buildDay(tables_(), now_().date, lang);
  if (day.missing.length) {
    learn_(day.missing);
    day = buildDay(tables_(), now_().date, lang);
  }
  delete day.missing;
  return day;
}

/** Texts with no German yet are machine translated once and kept in the Translations tab, where they can be corrected. */
function learn_(texts) {
  try {
    locked_(function () {
      const sheet = sheet_('Translations');
      const have = {};
      sheet.getDataRange().getDisplayValues().forEach(function (r) { have[r[0]] = true; });
      const rows = texts.filter(function (t) { return !have[t]; }).slice(0, 40)
        .map(function (t) { return [t, LanguageApp.translate(t, 'en', 'de')]; });
      put_(sheet, sheet.getLastRow() + 1, rows);
      SpreadsheetApp.flush();
    });
  } catch (e) {
    // No translation service: the page shows English for those texts.
  }
}

/** Saves an answer or a note. A page left open overnight cannot write to the new day. */
function save(date, item, status, reason, lang) {
  const stale = locked_(function () {
    const now = now_();
    if (date !== now.date) return true;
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
    return false;
  });
  // Built outside the lock, because a first German view may need to save new translations.
  return stale ? Object.assign(getDay(lang), { stale: true }) : getDay(lang);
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
  ['Settings', 'Tasks', 'Guide', 'Lessons', 'Encourage', 'Allergens', 'Brief', 'German', 'Ideas', 'Translations', 'Log'].forEach(function (name) {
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
function repeats_(tables, date, tr) {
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
      out.push(tr('{food} was given on {day}. Please give it again today, and add it to "Foods she ate today".')
        .replace('{food}', tr(a[0].trim())).replace('{day}', tr(DAYNAMES[new Date(start + 'T00:00:00Z').getUTCDay()])));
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
function buildDay(tables, date, lang) {
  const weekday = weekday_(date);
  const settings = {};
  tables.Settings.slice(1).forEach(function (r) { settings[r[0].trim()] = r[1].trim(); });
  const baby = settings['Baby name'] || 'Baby';
  // German comes from the Translations tab. Texts that are not there yet are collected in `missing`.
  const dict = {};
  const missing = [];
  if (lang === 'de') tables.Translations.slice(1).forEach(function (r) { if (r[0] && r[1]) dict[r[0]] = r[1]; });
  const tr = function (s) {
    if (lang !== 'de' || !s || dict[s]) return dict[s] || s;
    if (missing.indexOf(s) < 0) missing.push(s);
    return s;
  };
  const fill = function (s) { return tr(s).split('{baby}').join(baby); };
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
    if (!section) sections.push(section = { name: name, title: tr(name), always: /^all day/i.test(name), rules: rules[name] || [], tasks: [] });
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
      .map(function (r) { return fill(r[1]); }).concat(repeats_(tables, date, tr)),
    german: idea ? fill(idea[1]) : '', cheer: cheer ? fill(cheer[1]) : '',
    links: { huckleberry: settings['Huckleberry link'] || '', solidStarts: settings['Solid Starts link'] || '', songs: settings['German songs link'] || '', foods: settings['Solid Starts food pages'] || '' },
    lesson: lesson ? { topic: tr(lesson[1].trim()), text: fill(lesson[2]), source: lesson[3].trim(), link: lesson[4].trim() } : null,
    messages: [last('note:parents', 3), last('note:weekparents', 7)].filter(Boolean),
    ideas: tables.Ideas.slice(1).map(function (r) { return tr(r[0].trim()); }).filter(String),
    working: applies(settings['Caregiver days'] || 'Every day', date, weekday),
    weekly: applies(settings['Weekly check-in day'] || 'Fri', date, weekday),
    notes: notes,
    sections: sections,
    guide: Object.keys(rules).filter(function (n) {
      return !tables.Tasks.slice(1).some(function (r) { return r[0].trim() === n; }) && !used[n];
    }).map(function (n) { return { name: n, title: tr(n), rules: rules[n] }; }),
    missing: missing,
  };
}
