/**
 * Daily baby care checklist: a Google Sheet that serves its own web page.
 * Run setup() once, then deploy as a web app. After that, edit the Sheet, not this file.
 */
const DEFAULTS = {
  Settings: [
    ['Setting', 'Value'],
    ['Baby name', 'Baby'],
    ['Caregiver name', 'Caregiver'],
    ['Huckleberry link', 'https://play.google.com/store/apps/details?id=com.huckleberry_labs.app'],
    ['Solid Starts link', 'https://play.google.com/store/apps/details?id=com.digitas.solidstarts'],
    ['Solid Starts food pages', 'https://solidstarts.com/foods/'],
    ['German songs link', 'https://www.liederprojekt.org/'],
    ['Weekly check-in day', 'Fri'],
    ['Solids when empty', 'Nothing is planned yet. Serve foods she has eaten many times before. No new foods and no new allergens today.'],
    ['Note when empty', 'No special notes today. Follow her usual routine.'],
    ['Caregiver days', 'Mon, Tue, Wed, Thu, Fri'],
    ['Evening email time', '7 PM'],
    ['Evening email to', ''],
  ],
  // Days: "Every day", "As needed", "Reminder" (shown without a tick box), or a list such as "Mon, Wed, Fri".
  Tasks: [
    ['Section', 'Task', 'Days', 'Link'],
    ['All day', 'Potty: {baby} shows you when she needs to go. Watch for her signals and offer it right away. Also offer it when she wakes up, at every diaper change, and after the high chair, carrier, or car seat. As a backup, never go more than 2 hours without offering. Mark each one in Huckleberry', 'Reminder', ''],
    ['All day', 'Bottles and naps: {baby} has her own rhythm. Follow her usual routine and mark each one in Huckleberry', 'Reminder', ''],
    ['All day', 'Play: {baby} chooses and leads. Give her free play on the floor and offer small choices', 'Reminder', ''],
    ['All day', 'German and signs: {german} Use these words again during the day, with the signs below', 'Reminder', 'https://www.thebump.com/a/how-to-teach-baby-sign-language'],
    ['All day', 'Tidy as you go: {baby} needs an orderly space to choose and focus. Put each toy back once she has moved on. Put baby items away after each meal, bottle, and diaper change, in the shared rooms too. Clean the potty after each use', 'Reminder', ''],
    ['Morning', 'Still asleep? Tick this if {baby} is sleeping when you start work. Do the jobs here that do not need her, then choose something from "Waiting for something to do?"', 'As needed', ''],
    ['Morning', 'Today\'s lesson. Read it, then try it once today: {lesson}', 'Every day', ''],
    ['Morning', 'Empty the bottle washer', 'Every day', ''],
    ['Morning', 'Refill the water distiller so it is ready for the next wash. It takes 4 hours', 'Every day', ''],
    ['Morning', 'Meals: breakfast. {baby} explores her food at her own speed. Serve the foods written in "Solids today" the way Solid Starts shows for her age, and sit with her', 'Every day', ''],
    ['Morning', 'Take her for a walk around the neighborhood if the weather is good', 'Every day', ''],
    ['Morning', 'German today: {german}', 'Every day', ''],
    ['Morning', 'Wash {baby}\'s clothes', 'Mon, Wed, Fri', ''],
    ['Midday', 'Meals: lunch. Serve the foods written in "Solids today" the way Solid Starts shows for her age, and sit with her', 'Every day', ''],
    ['Midday', 'Follow her lead for 10 minutes: sit on the floor, let her choose, and only say what you see', 'Every day', ''],
    ['Midday', 'Check the changing table and refill diapers and wipes. Tell Mama or Papa if either is running low', 'Every day', ''],
    ['Midday', 'Fold and put away her clean clothes. Put a new laundry bag in place', 'Mon, Wed, Fri', ''],
    ['End of day', 'Check that every solid food she ate today is marked in Huckleberry AND in Solid Starts', 'Every day', ''],
    ['End of day', 'Load and start the bottle washer. Check that all pump parts are clean and ready to use', 'Every day', ''],
    ['End of day', 'When the bottle washer is running, refill the water distiller for the next wash. It takes 4 hours', 'Every day', ''],
    ['End of day', 'Last tidy of the nursery: toys, clothes, and bottles back in their places. You tidy as you go all day, so this should be quick', 'Every day', ''],
    ['End of day', 'Take out {baby}\'s trash, even if it is not full, and put in a new bag', 'Tue, Fri', ''],
    ['Waiting for something to do?', 'Get her food ready for the next meal, the way Solid Starts shows for her age', 'As needed', ''],
    ['Waiting for something to do?', 'Refill the diaper bag: diapers, wipes, and a change of clothes', 'As needed', ''],
    ['Waiting for something to do?', 'Wash the toys she puts in her mouth', 'As needed', ''],
    ['Waiting for something to do?', 'Change her toys: leave a few out on her shelf and put the rest away. Notice which ones she uses most', 'As needed', ''],
    ['Waiting for something to do?', 'Look through her clothes. Set aside what is too small and tell her parents', 'As needed', ''],
    ['Waiting for something to do?', 'Practice two signs, or learn a new German song to sing with her', 'As needed', ''],
    ['Waiting for something to do?', 'Read "Learn more" under today\'s lesson, or open one question in Help', 'As needed', ''],
    ['Waiting for something to do?', 'Find an idea for her next outing, such as a park or story time at the library', 'As needed', ''],
    ['Waiting for something to do?', 'Nothing left to do? Ask her parents what would help today', 'As needed', ''],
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
    ['German and signs', 'Eat: tap your bunched fingertips to your lips.', 'https://babysignlanguage.com/dictionary/eat/'],
    ['German and signs', 'More: bunch the fingertips of both hands and tap them together.', 'https://babysignlanguage.com/dictionary/more/'],
    ['German and signs', 'All done: hold up both hands and turn the palms out.', 'https://babysignlanguage.com/dictionary/all-done/'],
    ['German and signs', 'Milk: open and close your fist, like milking a cow.', 'https://babysignlanguage.com/dictionary/milk/'],
    ['German and signs', 'Potty: make a fist with your thumb between your first two fingers, and shake it.', 'https://babysignlanguage.com/dictionary/potty/'],
    ['German and signs', 'Poop: wrap one hand around the thumb of the other hand, then pull the thumb out.', 'https://babysignlanguage.com/dictionary/poop/'],
    ['Waiting for something to do?', 'Keep the baby monitor on and with you. When she wakes up, stop and go to her.', 'Family rule'],
    ['Waiting for something to do?', 'First finish the jobs on today\'s list that do not need her. Then choose something here. You do not have to do them all.', 'Family rule'],
    ['Waiting for something to do?', 'Is she awake and the day feels slow? Sit on the floor near her and watch what she does. Write what you saw under "What did {baby} show you today?"', 'Family rule'],
    ['How we care for {baby}', '{baby} leads. You follow.', ''],
    ['How we care for {baby}', 'Watch first. Help only when she needs it.', ''],
    ['How we care for {baby}', 'Do not interrupt her when she is focused.', ''],
    ['How we care for {baby}', 'Say what you see, not what she should do.', ''],
    ['How we care for {baby}', 'Every feeling is allowed. Stay calm and name it.', ''],
  ],
  // Works like German: an empty When rotates, and a date wins. "Why and how" opens under the lesson: one line each for why, how, and what to watch for.
  Lessons: [
    ['When', 'Topic', 'Lesson', 'Source', 'Link', 'Why and how'],
    ['', 'Montessori', 'After you speak to her, count slowly to ten in your head. A baby needs about that long to take in your words and answer.', 'The Montessori Baby', '', 'Why: A baby takes in words much more slowly than an adult. If you repeat yourself or act right away, she never gets the chance to respond.\nHow: Say one short thing, such as "Time for a new diaper." Then stay quiet and count to ten in your head.\nWatch for: A look, a sound, a reach, or her body relaxing. That is her answer.'],
    ['', 'Play therapy', 'She leads and you follow. For ten minutes, sit on the floor and do not suggest, teach, or show her anything.', 'Play Therapy, by Virginia Axline', '', ''],
    ['', 'Montessori', 'Try saying what she did instead of "Good job": "You put the ball in the hole." A quiet smile is enough too.', 'The Montessori Baby', '', 'Why: Constant praise teaches a child to look at the adult to know how to feel. Describing what she did keeps the joy with her.\nHow: Say what you saw, or name her effort: "You worked on that for a long time." You can also just smile.\nWatch for: Whether she looks at you for a reaction, or stays with what she is doing.'],
    ['', 'Elimination communication', 'Make the cue sound while she is going: "pss" for pee, a lip raspberry for poop. That is how she links the sound to the feeling.', 'Fewer Diapers', 'https://www.fewerdiapers.com/', ''],
    ['', 'Elimination communication', 'Talk about pee and poop with a normal face and voice. Use the correct words, and never say "yucky" or "stinky".', 'The Montessori Baby', '', 'Why: She learns how to feel about her body from your face and words. Calm, correct words mean no shame later.\nHow: Say plainly what happened: "You peed. Let\'s get a dry diaper." Keep your face relaxed.\nWatch for: How she reacts to a wet or dirty diaper. Noticing it is the first step toward the potty.'],
    ['', 'Play and language', 'Give her a shaker or a small drum and sing a German song together. Let her make the rhythm.', 'montessorimethod.com', 'https://montessorimethod.com/toys/', ''],
    ['', 'Montessori', 'When she is deep in play, do not help, praise, or correct her. Watch from a distance until she looks up.', 'The Montessori Baby', '', 'Why: Concentration is fragile at this age. Each time it is broken, even by kind words, she is less likely to try for it again.\nHow: When she is busy, stop talking and move back a little. Wait until she looks up before you speak or change her diaper.\nWatch for: What holds her attention, and for how long. Tell her parents.'],
    ['', 'Food and development', 'Let her feed herself with her fingers, even if it is messy.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html', ''],
    ['', 'Play and language', 'When she points at something or looks at it for a while, name it in German. Wait, and let her look again.', 'The Montessori Baby', '', 'Why: At this age she understands many words long before she can say them. Pointing is her way of asking, "What is that?"\nHow: Follow her finger or her eyes, say the one word clearly, and stop. Do not add a long explanation.\nWatch for: Whether she looks at the thing again, points again, or tries to make a sound.'],
    ['', 'Play therapy', 'Put her feeling into words: "You are angry. You wanted that spoon." Say it before you try to fix anything.', 'Play Therapy, by Virginia Axline', '', ''],
    ['', 'Montessori', 'Tell her what to do instead of what not to do: "The water stays in the cup" works better than "Don\'t pour."', 'The Montessori Baby', '', 'Why: Children stop hearing "no" and "don\'t" when they hear them all day. A clear instruction is also easier for her to follow.\nHow: Say what should happen: "Feet stay on the floor." Save "no" for the moments that are truly important.\nWatch for: The times you say "no" without thinking. Try the other way next time.'],
    ['', 'Play and language', 'Put a favorite toy a little out of reach. Let her work out how to get to it by crawling, scooting, or rolling.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html', ''],
    ['', 'Montessori', 'Let her pull up and move along low, steady furniture. When she wants to walk, offer one finger and let her lead. Do not hold both hands above her head.', 'The Montessori Baby', '', 'Why: Her body will stand and walk when it is ready. Holding both hands up puts her weight where she cannot carry it yet.\nHow: Keep low, steady furniture where she plays. Stay close, offer one finger, and go where she goes.\nWatch for: Where she puts her weight, and whether she lowers herself or drops down.'],
    ['', 'Food and development', 'Offer a few sips of water in a tiny open cup at meals. Hold it with her. Most of it will run down her chin at first.', 'Montessori from the Start', '', ''],
    ['', 'Play and language', 'Hide nearby and clap or shake a rattle. Let her turn or crawl to find the sound.', 'The Montessori Baby', '', 'Why: Around this age she is learning that people and things still exist when she cannot see them. Finding you by sound makes that a game.\nHow: Step just out of sight, make a sound, and wait. Greet her warmly when she finds you.\nWatch for: Whether she turns toward the sound and how she moves to reach you.'],
    ['', 'Play therapy', 'Every feeling is allowed. Keep your face and voice calm when she cries or screams, so she feels accepted.', 'Play Therapy, by Virginia Axline', '', ''],
    ['', 'Montessori', 'Choose simple toys with no lights, sounds, or batteries. She should do the work, not the toy.', 'The Montessori Baby', '', 'Why: A toy that flashes and sings does the work, and the baby only watches. A simple object makes her the active one.\nHow: Offer things she can drop, stack, open, roll, or bang. Put flashing toys away during your time with her.\nWatch for: How many different things she tries with one simple object.'],
    ['', 'Elimination communication', 'If she arches, cries, or pushes away, take her off the potty and try again later. The potty should always feel calm.', 'Blueberry Pediatrics', 'https://www.blueberrypediatrics.com/health-tips/elimination-communication-a-pediatricians-guide', ''],
    ['', 'Montessori', 'If she fights lying down for a diaper change, let her stand and hold something steady while you sit low and change her.', 'The Montessori Baby', '', 'Why: Once a baby can pull up, lying on her back can feel helpless. Standing lets her take part.\nHow: Sit on a low stool, let her hold the edge of something steady, and tell her each step as you do it.\nWatch for: Whether she fights less, and whether she starts to help, such as lifting a foot.'],
    ['', 'Food and development', 'Watch for signs she is full: she closes her mouth, turns her head away, or pushes food away. Stop there, even if food is left.', 'CDC', 'https://www.cdc.gov/infant-toddler-nutrition/mealtime/index.html', ''],
    ['', 'Montessori', 'Give her a box with a hole and a ball to drop in. Let her repeat it as often as she likes. Use only things too big to fit in her mouth.', 'The Montessori Baby', '', 'Why: Dropping a ball into a hole and getting it back teaches her that hidden things return. Repeating it is how she masters it.\nHow: Show her once, slowly, without talking. Then give it to her and let her repeat it as long as she wants.\nWatch for: How many times she repeats it, and the moment she stops and moves on.'],
    ['', 'Play therapy', 'Keep limits few and calm. Name the feeling, say the limit once, and show what she can do: "You want to throw. Blocks stay down. You can throw this ball."', 'Play Therapy, by Virginia Axline', '', ''],
    ['', 'Montessori', 'Before you pick her up, tell her: "I am going to pick you up now." Hold out your hands and wait a moment for her answer.', 'The Montessori Baby', '', 'Why: Being lifted without warning is startling. Telling her first shows that her body belongs to her.\nHow: Come down to her level, say what you will do, hold out your hands, and wait a few seconds.\nWatch for: Whether she lifts her arms, leans toward you, or turns away. If she is busy, wait if you can.'],
    ['', 'Elimination communication', 'The easiest catches: when she wakes up, at a diaper change, when she poops, and after the high chair, carrier, or car seat.', 'Go Diaper Free', 'https://godiaperfree.com/', ''],
    ['', 'Montessori', 'Offer two shirts or two books and watch which one she looks at or reaches for. Then use that one.', 'The Montessori Baby', '', 'Why: A small real choice tells her that her wishes count. It also makes dressing and reading something she takes part in.\nHow: Hold up two things only. Wait for her eyes or her hand, then use the one she chose.\nWatch for: How she shows her choice: looking, reaching, smiling, or making a sound.'],
    ['', 'Play and language', 'Play peekaboo, then wait for her to start the next round. In German: "Kuckuck! Da bin ich!"', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html', ''],
    ['', 'Montessori', 'When she throws food, say what to do: "Food stays on the plate." If she seems done, calmly take the plate away.', 'The Montessori Baby', '', 'Why: At this age throwing is usually an experiment, or a sign that she is finished. It is not bad behavior.\nHow: Stay calm and say what food is for. If it goes on, say "You seem to be done" and end the meal kindly.\nWatch for: Whether she throws at the start of a meal or the end. The end usually means she is full.'],
    ['', 'Food and development', 'When food or water spills, wipe it up slowly where she can see. She learns by watching your hands.', 'Montessori from the Start', '', ''],
    ['', 'Montessori', 'When she hits or bites, she is telling you something. Guess out loud: "Are you telling me you are tired?"', 'The Montessori Baby', '', 'Why: She has very few ways to tell you things. Hitting and biting often mean hunger, tiredness, teething, or "I do not like this."\nHow: Stop her hand gently and say "I will not let you hit me." Then guess what she needs and help with that.\nWatch for: When it happens: before meals, when she is tired, or when something was taken away.'],
    ['', 'Play therapy', 'Do not hurry her. Let her finish, stop, or change her mind at her own speed.', 'Play Therapy, by Virginia Axline', '', ''],
    ['', 'Montessori', 'When you leave the room, tell her where you are going. Call out from there, and tell her when you are back.', 'The Montessori Baby', '', 'Why: From about 6 to 16 months, babies can be upset when a trusted adult leaves. Hearing your voice teaches her that you come back.\nHow: Say "I am going to the kitchen." Call out "I am in the kitchen!" and then "I am back." Stay cheerful.\nWatch for: How long she stays calm, and whether it gets easier over the week.'],
    ['', 'Elimination communication', 'A miss is not a mistake. Change her calmly, then look in Huckleberry for a pattern in her times.', '', '', ''],
    ['', 'Montessori', 'Observe her today: does she prefer crawling or moving along furniture? How does she get down from standing?', 'The Montessori Baby', '', 'Why: Watching closely is the main Montessori tool. You can only give her what she needs next if you know what she is working on now.\nHow: Sit back for five minutes and only watch. Do not help or talk.\nWatch for: How she moves, how she changes position, and what she does when she wants to go faster.'],
    ['', 'Food and development', 'New foods go one at a time, 3 to 5 days apart. If she reacts, you know which food it was.', 'CDC', 'https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html', ''],
    ['', 'Montessori', 'Observe her hands today: how does she pick up small things? What is her thumb doing?', 'The Montessori Baby', '', 'Why: Around 9 to 10 months her fingers become precise, and she starts to use thumb and finger together. This is the base for feeding herself.\nHow: Offer a few small, safe pieces of food at a meal and watch her hands.\nWatch for: Whether she rakes with the whole hand or pinches with thumb and finger.'],
    ['', 'Elimination communication', 'If you have a hunch that she needs to go, try it. A dry potty is fine too.', 'Fewer Diapers', 'https://www.fewerdiapers.com/', ''],
    ['', 'Montessori', 'When she falls while pulling up, stay calm and check that she is okay. If you are not shocked, she often goes straight back to playing.', 'The Montessori Baby', '', 'Why: Falling is part of learning to stand. If the adult gasps, she learns that falling is frightening.\nHow: Keep her practice area clear and soft. When she falls, pause, look at her face, and comfort her if she needs it.\nWatch for: Whether she holds her head up as she falls, and how fast she tries again.'],
    ['', 'Play and language', 'Show her how to dump blocks out of a container and put them back in. Then let her take over.', 'CDC', 'https://www.cdc.gov/act-early/milestones/9-months.html', ''],
    ['', 'Montessori', 'Give her some quiet time today: no music, no phone, no talking. Let her explore while you watch.', 'The Montessori Baby', '', 'Why: Babies concentrate best when it is quiet. Background noise that never stops becomes something she has to block out.\nHow: Turn off music and put your phone away for a while. Sit near her and say nothing.\nWatch for: The small sounds she makes while she explores, and how long she stays with one thing.'],
    ['', 'Food and development', 'Get her whole meal ready before she sits down. Then you can give her all of your attention.', 'Montessori from the Start', '', ''],
    ['', 'Montessori', 'Keep her play space tidy, with each toy in its place. Order around her helps her choose and focus.', 'The Montessori Baby', '', 'Why: When things are always in the same place, she can find them, choose, and feel secure. Clutter makes choosing hard.\nHow: Put each thing back in its own spot after she moves on. Keep the floor clear for moving.\nWatch for: Whether she goes straight to something she wants.'],
    ['', 'Elimination communication', 'If she is crying and nothing else is wrong, offer the potty.', 'Fewer Diapers', 'https://www.fewerdiapers.com/', ''],
    ['', 'Montessori', 'Put only three to five things on her shelf or in her basket. Fewer things make choosing easier.', 'The Montessori Baby', '', 'Why: Too many toys at once overwhelm her, and she moves quickly from one to the next. A few let her go deeper.\nHow: Leave out three to five things and put the rest away. Swap one when she loses interest in it.\nWatch for: Which ones she returns to, and which she ignores. Those are ready to be swapped.'],
    ['', 'Elimination communication', 'Give her some diaper-free time on a floor that is easy to clean. Notice how long after waking and eating she pees or poops, and mark it in Huckleberry.', 'Go Diaper Free', 'https://godiaperfree.com/', ''],
    ['', 'Montessori', 'Let her take part in dressing: hold out the sleeve and wait for her to push her arm in.', 'The Montessori Baby', '', 'Why: Dressing happens many times a day, so it is a good chance for her to take part and feel capable.\nHow: Slow down, tell her each step, and pause so she can help. It takes longer at first.\nWatch for: The first time she pushes an arm or a foot through by herself.'],
    ['', 'Food and development', 'A car seat or stroller is not a place for a long sleep. Move her to her flat crib as soon as you can.', 'CDC', 'https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html', ''],
    ['', 'Montessori', 'Take her outside and let her touch grass and leaves. Name each thing she touches, and watch what goes in her mouth.', 'The Montessori Baby', '', 'Why: The outdoors gives her new textures, uneven ground, and many new words. Grass is also a soft place to practice standing.\nHow: Sit with her on the grass and let her lead. Say the names of what she touches and sees.\nWatch for: What she reaches for, and how she moves on a different surface. Keep small things out of her mouth.'],
    ['', 'Montessori', 'Slow down. Let her do one small part of a job herself, such as dropping a sock into the laundry basket.', 'montessorimethod.com', 'https://montessorimethod.com/at-home/', ''],
    ['', 'Montessori', 'Read a sturdy board book with pictures of real things. If she turns the pages backward, follow her.', 'The Montessori Baby', '', 'Why: Babies learn about the real world from what they see. Clear pictures of real things give her words she can use.\nHow: Let her hold the book and turn the pages. Point, name one thing on each page, and wait.\nWatch for: Which pictures she looks at longest or goes back to.'],
    ['', 'Elimination communication', 'If she does not like one position, try another: on the mini potty, held over the toilet or sink, or a supported squat.', 'Go Diaper Free', 'https://godiaperfree.com/', ''],
    ['', 'Montessori', 'Do not put a toy into her hand. Place it close enough that she can reach it with a little effort.', 'The Montessori Baby', '', 'Why: Reaching and working to get something builds strength, coordination, and confidence. A toy placed in her hand skips that.\nHow: Put the toy just beyond easy reach, not so far that she gives up.\nWatch for: How she solves it: stretching, turning, or crawling.'],
    ['', 'Montessori', 'Show her slowly how one ring goes on a stacker, then hand it over. Taking the rings off counts too.', 'montessorimethod.com', 'https://montessorimethod.com/1-year-old-toys/', ''],
    ['', 'Montessori', 'Dress her so she can move: nothing tight, and bare feet and knees when it is warm enough.', 'The Montessori Baby', '', 'Why: Tight or bulky clothes make crawling and pulling up harder. Bare feet and knees grip the floor.\nHow: Choose soft, simple clothes with few fastenings. Take her socks off indoors when it is warm enough.\nWatch for: Whether she moves differently with bare feet than with socks.'],
    ['', 'Elimination communication', 'Say the same short sentence each time, such as "Do you need to go potty?" Use the sign with it. Say it in German too: "Musst du aufs Töpfchen?"', 'Fewer Diapers', 'https://www.fewerdiapers.com/', ''],
    ['', 'Montessori', 'Let her struggle a little. Wait and watch before you help. She may solve it herself.', 'The Montessori Baby', '', 'Why: Help she does not need gets in the way of her learning. Effort is how she builds skill and trust in herself.\nHow: When she makes effort sounds, wait and watch her face. Help only a little, and only if she is truly upset.\nWatch for: The difference between effort and real frustration, and her face when she does it alone.'],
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
  // Its caution shows as soon as the food is typed. Write Yes under "Eaten before" once she has had it safely.
  Allergens: [
    ['Allergen', 'Words to look for', 'Caution', 'Eaten before'],
    ['Peanut', 'peanut, peanuts, erdnuss', 'Thin peanut butter until it is runny. Never whole peanuts or a spoonful.', ''],
    ['Egg', 'egg, eggs, ei, eier', 'Cook it all the way through.', ''],
    ['Almond', 'almond, mandel', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Cashew', 'cashew', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Walnut', 'walnut, walnuss', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Pistachio', 'pistachio, pistazie', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Pecan', 'pecan', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Hazelnut', 'hazelnut, haselnuss', 'Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', ''],
    ['Sesame', 'sesame, sesam, tahini', 'Thin tahini until it is runny.', ''],
    ['Soy', 'soy, soja, tofu, edamame', 'Serve it soft, in small pieces.', ''],
    ['Fish', 'fish, fisch, salmon, lachs, tuna', 'Cook it fully and check for bones.', ''],
    ['Shellfish', 'shrimp, crab, lobster, garnele', 'Cook it fully and chop it finely.', ''],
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
  // One question a day about what the baby did. Works like German: an empty When rotates, and a date wins.
  Observe: [
    ['When', 'Question'],
    ['', 'How did she move around today: crawling, moving along furniture, or standing?'],
    ['', 'What did she choose to play with by herself, and for how long?'],
    ['', 'How does she pick up small things? What is her thumb doing?'],
    ['', 'What did she do when something was hard for her?'],
    ['', 'Which sounds or "words" did she make today, and when?'],
    ['', 'What did she point at, or look at for a long time?'],
    ['', 'How did she show you that she needed the potty, was hungry, or was tired?'],
    ['', 'How did she react when she fell or bumped herself?'],
    ['', 'What did she do with her food today? Which food did she go back to?'],
    ['', 'When was she most focused today? What was she doing?'],
    ['', 'How did she get down from standing: dropping, or lowering herself slowly?'],
    ['', 'Did she carry or hold things while she moved? With one hand or two?'],
    ['', 'What made her laugh or light up today?'],
    ['', 'What did she do when you left the room and came back?'],
  ],
  // Purposes offered under "Running an errand during your shift?" when an outing is for her development.
  // One new baby sign a week, shown with the usual signs. An empty When rotates each Monday, and a date wins.
  Signs: [
    ['When', 'Sign', 'Link'],
    ['', 'Book: put your palms together, then open them like a book, with your little fingers touching.', 'https://babysignlanguage.com/dictionary/book/'],
    ['', 'Dog: pat the side of your hip with a flat hand, as if you are calling a dog.', 'https://babysignlanguage.com/dictionary/dog/'],
    ['', 'Ball: hold your hands like a ball and tap the fingertips of both hands together.', 'https://babysignlanguage.com/dictionary/ball/'],
    ['', 'Water: hold up your three middle fingers, like a W, and tap your index finger on your chin.', 'https://babysignlanguage.com/dictionary/water/'],
    ['', 'Help: put your fist on your other open palm and lift both hands.', 'https://babysignlanguage.com/dictionary/help/'],
    ['', 'Mama: spread your fingers and tap your thumb on your chin.', 'https://babysignlanguage.com/dictionary/mommy/'],
    ['', 'Papa: spread your fingers and tap your thumb on your forehead.', 'https://babysignlanguage.com/dictionary/daddy/'],
    ['', 'Sleep: move your open hand down over your face and close your fingers below your chin.', 'https://babysignlanguage.com/dictionary/sleep/'],
    ['', 'Bath: make two fists with your thumbs out and move them up and down on your chest.', 'https://babysignlanguage.com/dictionary/bath/'],
    ['', 'Bird: hold your thumb and index finger at your mouth, and open and close them like a beak.', 'https://babysignlanguage.com/dictionary/bird/'],
    ['', 'Cat: pinch your thumbs and index fingers at your cheeks and pull them outward, like whiskers.', 'https://babysignlanguage.com/dictionary/cat/'],
    ['', 'Thank you: touch your fingers to your chin, then move your hand forward.', 'https://babysignlanguage.com/dictionary/thank-you/'],
  ],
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
  // Questions and short answers for the Help box, drawn from the family's parenting books.
  Answers: [
    ['Question', 'Answer', 'Source'],
    ['She is deep in play. Should I join in or praise her?', 'No. Do not help, praise, or correct her. Watch from a distance until she looks up. Her concentration breaks easily at this age.', 'The Montessori Baby'],
    ['What can I say instead of "Good job"?', 'Say what you saw: "You put the ball in the hole." You can also name her effort, give a quiet smile, or say nothing and let her enjoy it.', 'The Montessori Baby'],
    ['She is struggling with something. When do I help?', 'Wait and watch first. Struggling does not always mean she needs help. Give as little help as possible, and as much as necessary.', 'The Montessori Baby'],
    ['How long should I wait after I say something to her?', 'Count slowly to ten. A baby can need 8 to 10 seconds to take in what you said and respond.', 'The Montessori Baby'],
    ['She throws her food. What do I say?', 'Tell her what to do: "Food stays on the plate or goes in your mouth." If she seems done, say "You seem to be done. I will take the plate away."', 'The Montessori Baby'],
    ['She hits, bites, or pushes. What do I do?', 'She is telling you something. Guess out loud: "Are you telling me...?" Check hunger, tiredness, and teething. Say kindly and clearly that you will not let her hurt anyone, and show her another way.', 'The Montessori Baby'],
    ['She is crying hard and cannot calm down. What helps?', 'She cannot take in many words right now. Offer a cuddle, or stay close if she does not want to be touched. Let the feeling come out first, then help her calm down.', 'The Montessori Baby'],
    ['She fights the diaper change. What can I do?', 'Tell her before each step and wait for her response. Let her finish what she is doing first. If she hates lying down, change her standing while she holds something steady.', 'The Montessori Baby'],
    ['How do I talk to her during a diaper change?', 'Slow down, look at her, and say each step: "I am going to take off your diaper." Never say "stinky". Use the correct words for body parts.', 'The Montessori Baby'],
    ['How do I give her a choice?', 'Hold up two things, such as two shirts or two books, and watch which one she looks at or reaches for. Then go with her choice.', 'The Montessori Baby'],
    ['She wants to be held all the time. What can I do?', 'Move slowly from entertaining her to simply being beside her. Lie next to her on the floor, then sit a little farther away each time. Tell her when you leave the room and when you come back.', 'The Montessori Baby'],
    ['She cries when I leave the room. Is that normal?', 'Yes, from about 6 to 16 months. Say where you are going, call out from the other room, and tell her when you are back. Stay cheerful, because she feels your worry.', 'The Montessori Baby'],
    ['She cries when her parents leave. What do I do?', 'This is normal from about 6 to 16 months. Stay calm and close. Name the feeling: "You are sad. Mama and Papa are leaving. They come back." Hold her if she wants that. Then sit on the floor near her toys and let her come to play when she is ready. Do not rush to distract her.', 'The Montessori Baby'],
    ['She wants to walk. Should I hold her hands?', 'Offer one finger and let her lead. Do not hold both hands above her head. That puts her in a position her body is not ready for.', 'The Montessori Baby'],
    ['She falls when she pulls up. What do I do?', 'Stay calm and check that she is okay. If you do not react with shock, she often goes straight back to playing. Falling is also how she learns to protect her head.', 'The Montessori Baby'],
    ['Which toys are best for her now?', 'Simple ones that she works herself: a ball and a box with a hole, stacking rings, nesting cups, a basket of balls. No lights, sounds, or batteries.', 'The Montessori Baby'],
    ['Can she watch a screen?', 'No. Babies learn with their bodies, hands, and mouths. Put your own phone away around her as much as you can. If she is bored, walk around and show her what is happening.', 'The Montessori Baby'],
    ['How do I know she is teething, and what helps?', 'Signs are a lot of drool, waking at night, and a red bottom. Offer a cold teether and keep a cloth ready for her chin.', 'The Montessori Baby'],
    ['What books should I read to her?', 'Sturdy board books with real things from daily life: animals, vehicles, food. If she turns pages backward or skips some, follow her. You do not need to finish the book.', 'The Montessori Baby'],
    ['What can she learn outside?', 'Let her touch grass, leaves, and twigs, and feel different ground under her. Name what you see: trees, birds, dogs, cars. Watch what goes in her mouth.', 'The Montessori Baby'],
    ['She gags on food. Is she choking?', 'Gagging is noisy, and it is her body pushing food forward. Choking is silent, and her face loses color. If she is silent and cannot breathe, start infant choking first aid and call 911.', 'The Montessori Baby'],
    ['How should a meal with her look?', 'Have everything ready before she sits down. Sit with her, let her feed herself, and offer a little water in a tiny open cup. Wipe up spills slowly so she can watch.', 'Montessori from the Start'],
    ['How do I know she needs the potty?', 'Watch for sudden fussiness or stillness, grunting, grabbing her diaper, or moving toward the potty. If she gives no signal, use the usual times: after waking and at each diaper change.', 'Go Diaper Free'],
    ['She refuses the potty. What do I do?', 'Stop and try again later. Never hold her on it. The potty should always feel calm.', ''],
    ['She had a miss. What now?', 'A miss is not a mistake. Change her calmly and say what happened in normal words. Then look in Huckleberry for a pattern in her times.', ''],
    ['How do I follow her lead in play?', 'Sit near her and let her choose. Do not suggest, teach, or direct. Say what you see: "You are shaking the rattle."', 'Play Therapy, by Virginia Axline'],
    ['How do I set a limit?', 'Keep limits few and say them calmly. Name the feeling, say the limit once, and show what she can do: "You want to throw. Blocks stay down. You can throw this ball."', 'Play Therapy, by Virginia Axline'],
    ['She is angry or sad. What do I say?', 'Put the feeling into words: "You are angry. You wanted that spoon." Every feeling is allowed. Keep your face and voice calm.', 'Play Therapy, by Virginia Axline'],
    ['She is fussy and I do not know why. What do I check?', 'Check potty, diaper, hunger, tiredness, temperature, and whether something hurts. Then change the activity or the place.', ''],
    ['She will not stop crying. When do I call her parents?', 'Call or text right away if she seems sick or hurt, if her cry sounds different from usual, or if you feel overwhelmed. Otherwise check potty, diaper, hunger, tiredness, temperature, and pain. If she is still crying hard after 15 minutes, call or text her parents. It is always okay to ask for help. If you feel your patience going, lay her safely in her bed and step out for a few minutes.', ''],
    ['Should I give her a pacifier?', 'The Montessori view is to use one only when she is very unsettled or falling asleep, and not during the day to keep her quiet. Ask her parents what they want.', 'The Montessori Baby'],
    ['How can I help her learn to talk?', 'Talk to her with real words, name what she points at, and pause so she can answer. Play peekaboo. At this age she understands many words before she can say them.', 'The Montessori Baby'],
  ],
  // A longer text that opens under a rule with the same wording: one line each for why, how, and what to watch for.
  More: [
    ['Rule', 'Learn more'],
    ['{baby} leads. You follow.', 'Why: A baby learns most from what she chooses herself. When the adult picks the activity, she follows instead of exploring.\nHow: Sit near her, wait, and join only what she starts. Offer two things and let her pick.\nWatch for: What she chooses when nobody suggests anything.'],
    ['Say what you see, not what she should do.', 'Why: Describing what she does shows her that you are paying attention, without taking over. Directions and questions turn her play into your play.\nHow: Say short, plain sentences: "You are shaking the rattle." "You found the ball." Then be quiet again.\nWatch for: Whether she keeps going with her own idea after you speak.'],
    ['Every feeling is allowed. Stay calm and name it.', 'Why: She cannot yet tell you how she feels. When you name the feeling calmly, she learns that feelings are safe and have words.\nHow: Say what you see: "You are angry. You wanted that spoon." Keep your face and voice calm. A limit can still stand.\nWatch for: Whether she calms faster when you name the feeling before you fix anything.'],
    ['Watch first. Help only when she needs it.', 'Why: Help she does not need gets in the way of her learning. Effort is how she builds skill and trust in herself.\nHow: When she makes effort sounds, wait and watch her face. Help only a little, and only if she is truly upset.\nWatch for: The difference between effort and real frustration, and her face when she does it alone.'],
    ['Do not interrupt her when she is focused.', 'Why: Concentration is fragile at this age. Each time it is broken, even by kind words, she is less likely to try for it again.\nHow: When she is busy, stop talking and move back a little. Wait until she looks up before you speak or change her diaper.\nWatch for: What holds her attention, and for how long. Tell her parents.'],
  ],
  // A greeting and an emoji on special days. When: a yearly date (12-31) or one exact date (2027-03-28). Add birthdays here.
  Holidays: [
    ['When', 'Emoji', 'Greeting'],
    ['12-31', '🎆', 'New Year\'s Eve! Guten Rutsch!'],
    ['01-01', '🎉', 'Happy New Year! Frohes neues Jahr!'],
    ['02-14', '💛', 'Happy Valentine\'s Day!'],
    ['2027-03-28', '🐣', 'Happy Easter! Frohe Ostern!'],
    ['07-04', '🎇', 'Happy Fourth of July!'],
    ['10-31', '🎃', 'Happy Halloween!'],
    ['11-11', '🏮', 'Sankt Martin: lantern day!'],
    ['2027-11-25', '🦃', 'Happy Thanksgiving!'],
    ['12-06', '🎅', 'Nikolaustag! Look in the shoe.'],
    ['12-24', '🎄', 'Christmas Eve! Frohe Weihnachten!'],
    ['12-25', '🎁', 'Merry Christmas!'],
  ],
  // English on the left, German on the right. Correct any German here. New texts are added by themselves.
  Translations: [
    ['English', 'German'],
    ['New Year\'s Eve! Guten Rutsch!', 'Silvester! Guten Rutsch!'],
    ['Happy New Year! Frohes neues Jahr!', 'Frohes neues Jahr!'],
    ['Happy Valentine\'s Day!', 'Alles Liebe zum Valentinstag!'],
    ['Happy Easter! Frohe Ostern!', 'Frohe Ostern!'],
    ['Happy Fourth of July!', 'Einen schönen 4. Juli!'],
    ['Happy Halloween!', 'Fröhliches Halloween!'],
    ['Sankt Martin: lantern day!', 'Sankt Martin: Laternentag!'],
    ['Happy Thanksgiving!', 'Frohes Thanksgiving!'],
    ['Nikolaustag! Look in the shoe.', 'Nikolaustag! Schau in den Schuh.'],
    ['Christmas Eve! Frohe Weihnachten!', 'Heiligabend! Frohe Weihnachten!'],
    ['Merry Christmas!', 'Frohe Weihnachten!'],
    ['Why: A baby learns most from what she chooses herself. When the adult picks the activity, she follows instead of exploring.\nHow: Sit near her, wait, and join only what she starts. Offer two things and let her pick.\nWatch for: What she chooses when nobody suggests anything.', 'Warum: Ein Baby lernt am meisten von dem, was es selbst wählt. Wenn der Erwachsene die Beschäftigung aussucht, folgt sie nur, statt zu entdecken.\nWie: Setz dich in ihre Nähe, warte und mach nur bei dem mit, was sie beginnt. Biete zwei Dinge an und lass sie wählen.\nAchte auf: Was sie wählt, wenn niemand etwas vorschlägt.'],
    ['Why: Describing what she does shows her that you are paying attention, without taking over. Directions and questions turn her play into your play.\nHow: Say short, plain sentences: "You are shaking the rattle." "You found the ball." Then be quiet again.\nWatch for: Whether she keeps going with her own idea after you speak.', 'Warum: Wenn du beschreibst, was sie tut, zeigst du ihr, dass du aufmerksam bist, ohne zu übernehmen. Anweisungen und Fragen machen aus ihrem Spiel dein Spiel.\nWie: Sag kurze, einfache Sätze: „Du schüttelst die Rassel.“ „Du hast den Ball gefunden.“ Sei dann wieder still.\nAchte auf: Ob sie nach deinen Worten mit ihrer eigenen Idee weitermacht.'],
    ['Why: She cannot yet tell you how she feels. When you name the feeling calmly, she learns that feelings are safe and have words.\nHow: Say what you see: "You are angry. You wanted that spoon." Keep your face and voice calm. A limit can still stand.\nWatch for: Whether she calms faster when you name the feeling before you fix anything.', 'Warum: Sie kann dir noch nicht sagen, wie sie sich fühlt. Wenn du das Gefühl ruhig benennst, lernt sie, dass Gefühle sicher sind und Namen haben.\nWie: Sag, was du siehst: „Du bist wütend. Du wolltest den Löffel.“ Bleib mit Gesicht und Stimme ruhig. Eine Grenze darf trotzdem bleiben.\nAchte auf: Ob sie schneller ruhig wird, wenn du das Gefühl benennst, bevor du etwas löst.'],
    ['She will not stop crying. When do I call her parents?', 'Sie hört nicht auf zu weinen. Wann rufe ich ihre Eltern an?'],
    ['Call or text right away if she seems sick or hurt, if her cry sounds different from usual, or if you feel overwhelmed. Otherwise check potty, diaper, hunger, tiredness, temperature, and pain. If she is still crying hard after 15 minutes, call or text her parents. It is always okay to ask for help. If you feel your patience going, lay her safely in her bed and step out for a few minutes.', 'Ruf sofort an oder schreib, wenn sie krank oder verletzt wirkt, wenn ihr Weinen anders klingt als sonst oder wenn es dir zu viel wird. Prüfe sonst Töpfchen, Windel, Hunger, Müdigkeit, Temperatur und Schmerzen. Wenn sie nach 15 Minuten immer noch heftig weint, ruf ihre Eltern an oder schreib ihnen. Du darfst immer um Hilfe bitten. Wenn du merkst, dass deine Geduld nachlässt, leg sie sicher in ihr Bett und geh für ein paar Minuten aus dem Zimmer.'],
    ['She cries when her parents leave. What do I do?', 'Sie weint, wenn ihre Eltern gehen. Was mache ich?'],
    ['This is normal from about 6 to 16 months. Stay calm and close. Name the feeling: "You are sad. Mama and Papa are leaving. They come back." Hold her if she wants that. Then sit on the floor near her toys and let her come to play when she is ready. Do not rush to distract her.', 'Das ist von etwa 6 bis 16 Monaten normal. Bleib ruhig und in ihrer Nähe. Benenne das Gefühl: „Du bist traurig. Mama und Papa gehen jetzt. Sie kommen wieder.“ Halte sie, wenn sie das möchte. Setz dich dann zu ihren Spielsachen auf den Boden und lass sie zum Spielen kommen, wenn sie so weit ist. Lenk sie nicht hastig ab.'],
    ['{baby} leads. You follow.', '{baby} führt. Du folgst.'],
    ['Watch first. Help only when she needs it.', 'Schau zuerst zu. Hilf nur, wenn sie es braucht.'],
    ['Do not interrupt her when she is focused.', 'Unterbrich sie nicht, wenn sie konzentriert ist.'],
    ['Say what you see, not what she should do.', 'Sag, was du siehst, nicht, was sie tun soll.'],
    ['Every feeling is allowed. Stay calm and name it.', 'Jedes Gefühl ist erlaubt. Bleib ruhig und benenne es.'],
    ['Follow her lead for 10 minutes: sit on the floor, let her choose, and only say what you see', 'Folge ihr 10 Minuten lang: Setz dich auf den Boden, lass sie wählen und sag nur, was du siehst'],
    ['Nothing is planned yet. Serve foods she has eaten many times before. No new foods and no new allergens today.', 'Es ist noch nichts geplant. Gib ihr Essen, das sie schon oft gegessen hat. Heute keine neuen Lebensmittel und keine neuen Allergene.'],
    ['No special notes today. Follow her usual routine.', 'Heute keine besonderen Hinweise. Halte dich an ihren gewohnten Ablauf.'],
    ['How we care for {baby}', 'So begleiten wir {baby}'],
    ['Why: A baby takes in words much more slowly than an adult. If you repeat yourself or act right away, she never gets the chance to respond.\nHow: Say one short thing, such as "Time for a new diaper." Then stay quiet and count to ten in your head.\nWatch for: A look, a sound, a reach, or her body relaxing. That is her answer.', 'Warum: Ein Baby nimmt Worte viel langsamer auf als ein Erwachsener. Wenn du dich wiederholst oder sofort handelst, kann sie gar nicht reagieren.\nWie: Sag einen kurzen Satz, zum Beispiel „Zeit für eine neue Windel.“ Sei dann still und zähl im Kopf bis zehn.\nAchte auf: Einen Blick, einen Laut, ein Greifen oder dass ihr Körper sich entspannt. Das ist ihre Antwort.'],
    ['Why: Constant praise teaches a child to look at the adult to know how to feel. Describing what she did keeps the joy with her.\nHow: Say what you saw, or name her effort: "You worked on that for a long time." You can also just smile.\nWatch for: Whether she looks at you for a reaction, or stays with what she is doing.', 'Warum: Ständiges Lob bringt ein Kind dazu, beim Erwachsenen nachzuschauen, wie es sich fühlen soll. Wenn du beschreibst, was sie getan hat, bleibt die Freude bei ihr.\nWie: Sag, was du gesehen hast, oder benenne ihre Mühe: „Daran hast du lange gearbeitet.“ Du kannst auch einfach lächeln.\nAchte auf: Ob sie zu dir schaut und eine Reaktion erwartet oder bei ihrer Sache bleibt.'],
    ['Why: She learns how to feel about her body from your face and words. Calm, correct words mean no shame later.\nHow: Say plainly what happened: "You peed. Let\'s get a dry diaper." Keep your face relaxed.\nWatch for: How she reacts to a wet or dirty diaper. Noticing it is the first step toward the potty.', 'Warum: An deinem Gesicht und deinen Worten lernt sie, wie sie ihren Körper sehen soll. Ruhige, richtige Wörter bedeuten später keine Scham.\nWie: Sag einfach, was passiert ist: „Du hast Pipi gemacht. Wir holen eine trockene Windel.“ Bleib im Gesicht entspannt.\nAchte auf: Wie sie auf eine nasse oder volle Windel reagiert. Es zu bemerken ist der erste Schritt zum Töpfchen.'],
    ['Why: Concentration is fragile at this age. Each time it is broken, even by kind words, she is less likely to try for it again.\nHow: When she is busy, stop talking and move back a little. Wait until she looks up before you speak or change her diaper.\nWatch for: What holds her attention, and for how long. Tell her parents.', 'Warum: Konzentration ist in diesem Alter zerbrechlich. Jedes Mal, wenn sie unterbrochen wird, auch durch freundliche Worte, versucht sie es seltener wieder.\nWie: Wenn sie beschäftigt ist, hör auf zu reden und geh ein Stück zurück. Warte, bis sie aufblickt, bevor du sprichst oder sie wickelst.\nAchte auf: Was ihre Aufmerksamkeit hält und wie lange. Erzähl es ihren Eltern.'],
    ['Why: At this age she understands many words long before she can say them. Pointing is her way of asking, "What is that?"\nHow: Follow her finger or her eyes, say the one word clearly, and stop. Do not add a long explanation.\nWatch for: Whether she looks at the thing again, points again, or tries to make a sound.', 'Warum: In diesem Alter versteht sie viele Wörter, lange bevor sie sie sagen kann. Mit dem Zeigen fragt sie: „Was ist das?“\nWie: Folge ihrem Finger oder ihren Augen, sag das eine Wort deutlich und hör dann auf. Keine lange Erklärung.\nAchte auf: Ob sie noch einmal hinschaut, wieder zeigt oder versucht, einen Laut zu machen.'],
    ['Why: Children stop hearing "no" and "don\'t" when they hear them all day. A clear instruction is also easier for her to follow.\nHow: Say what should happen: "Feet stay on the floor." Save "no" for the moments that are truly important.\nWatch for: The times you say "no" without thinking. Try the other way next time.', 'Warum: Kinder hören „nein“ und „nicht“ nicht mehr, wenn sie es den ganzen Tag hören. Eine klare Ansage kann sie außerdem leichter befolgen.\nWie: Sag, was passieren soll: „Die Füße bleiben auf dem Boden.“ Heb dir das „Nein“ für die wirklich wichtigen Momente auf.\nAchte auf: Die Momente, in denen du ohne Nachdenken „nein“ sagst. Probier es beim nächsten Mal anders.'],
    ['Why: Her body will stand and walk when it is ready. Holding both hands up puts her weight where she cannot carry it yet.\nHow: Keep low, steady furniture where she plays. Stay close, offer one finger, and go where she goes.\nWatch for: Where she puts her weight, and whether she lowers herself or drops down.', 'Warum: Ihr Körper steht und läuft, wenn er so weit ist. Wenn du beide Hände hochhältst, liegt ihr Gewicht dort, wo sie es noch nicht tragen kann.\nWie: Stell niedrige, stabile Möbel dorthin, wo sie spielt. Bleib in der Nähe, biete einen Finger an und geh dorthin, wohin sie geht.\nAchte auf: Wo sie ihr Gewicht hinlegt und ob sie sich langsam absenkt oder fallen lässt.'],
    ['Why: Around this age she is learning that people and things still exist when she cannot see them. Finding you by sound makes that a game.\nHow: Step just out of sight, make a sound, and wait. Greet her warmly when she finds you.\nWatch for: Whether she turns toward the sound and how she moves to reach you.', 'Warum: In diesem Alter lernt sie, dass Menschen und Dinge noch da sind, auch wenn sie sie nicht sieht. Dich am Geräusch zu finden macht daraus ein Spiel.\nWie: Geh gerade außer Sichtweite, mach ein Geräusch und warte. Begrüß sie herzlich, wenn sie dich findet.\nAchte auf: Ob sie sich zum Geräusch dreht und wie sie sich bewegt, um zu dir zu kommen.'],
    ['Why: A toy that flashes and sings does the work, and the baby only watches. A simple object makes her the active one.\nHow: Offer things she can drop, stack, open, roll, or bang. Put flashing toys away during your time with her.\nWatch for: How many different things she tries with one simple object.', 'Warum: Ein Spielzeug, das blinkt und singt, macht die Arbeit, und das Baby schaut nur zu. Ein einfacher Gegenstand macht sie selbst aktiv.\nWie: Biete Dinge an, die sie fallen lassen, stapeln, öffnen, rollen oder aneinanderschlagen kann. Räum blinkendes Spielzeug in deiner Zeit mit ihr weg.\nAchte auf: Wie viele verschiedene Dinge sie mit einem einfachen Gegenstand ausprobiert.'],
    ['Why: Once a baby can pull up, lying on her back can feel helpless. Standing lets her take part.\nHow: Sit on a low stool, let her hold the edge of something steady, and tell her each step as you do it.\nWatch for: Whether she fights less, and whether she starts to help, such as lifting a foot.', 'Warum: Wenn ein Baby sich hochziehen kann, fühlt es sich auf dem Rücken leicht ausgeliefert. Im Stehen kann sie mitmachen.\nWie: Setz dich auf einen niedrigen Hocker, lass sie sich an etwas Stabilem festhalten und sag ihr jeden Schritt an.\nAchte auf: Ob sie sich weniger wehrt und ob sie anfängt zu helfen, zum Beispiel einen Fuß hebt.'],
    ['Why: Dropping a ball into a hole and getting it back teaches her that hidden things return. Repeating it is how she masters it.\nHow: Show her once, slowly, without talking. Then give it to her and let her repeat it as long as she wants.\nWatch for: How many times she repeats it, and the moment she stops and moves on.', 'Warum: Einen Ball in ein Loch zu werfen und ihn wiederzubekommen zeigt ihr, dass Verstecktes zurückkommt. Durch Wiederholen lernt sie es richtig.\nWie: Zeig es ihr einmal langsam, ohne zu reden. Gib es ihr dann und lass sie so lange wiederholen, wie sie möchte.\nAchte auf: Wie oft sie es wiederholt und den Moment, in dem sie aufhört und weitergeht.'],
    ['Why: Being lifted without warning is startling. Telling her first shows that her body belongs to her.\nHow: Come down to her level, say what you will do, hold out your hands, and wait a few seconds.\nWatch for: Whether she lifts her arms, leans toward you, or turns away. If she is busy, wait if you can.', 'Warum: Ohne Vorwarnung hochgehoben zu werden erschreckt. Wenn du es ihr vorher sagst, zeigst du ihr, dass ihr Körper ihr gehört.\nWie: Geh auf ihre Höhe, sag, was du tun wirst, streck die Hände aus und warte ein paar Sekunden.\nAchte auf: Ob sie die Arme hebt, sich zu dir lehnt oder sich wegdreht. Wenn sie beschäftigt ist, warte, wenn es geht.'],
    ['Why: A small real choice tells her that her wishes count. It also makes dressing and reading something she takes part in.\nHow: Hold up two things only. Wait for her eyes or her hand, then use the one she chose.\nWatch for: How she shows her choice: looking, reaching, smiling, or making a sound.', 'Warum: Eine kleine echte Wahl zeigt ihr, dass ihre Wünsche zählen. Außerdem macht sie beim Anziehen und Vorlesen dann selbst mit.\nWie: Halte nur zwei Dinge hoch. Warte auf ihre Augen oder ihre Hand und nimm dann das, was sie gewählt hat.\nAchte auf: Wie sie ihre Wahl zeigt: schauen, greifen, lächeln oder einen Laut machen.'],
    ['Why: At this age throwing is usually an experiment, or a sign that she is finished. It is not bad behavior.\nHow: Stay calm and say what food is for. If it goes on, say "You seem to be done" and end the meal kindly.\nWatch for: Whether she throws at the start of a meal or the end. The end usually means she is full.', 'Warum: In diesem Alter ist Werfen meist ein Experiment oder ein Zeichen, dass sie fertig ist. Es ist kein schlechtes Benehmen.\nWie: Bleib ruhig und sag, wofür das Essen da ist. Wenn es weitergeht, sag „Du bist wohl fertig“ und beende die Mahlzeit freundlich.\nAchte auf: Ob sie am Anfang oder am Ende der Mahlzeit wirft. Am Ende heißt es meist, dass sie satt ist.'],
    ['Why: She has very few ways to tell you things. Hitting and biting often mean hunger, tiredness, teething, or "I do not like this."\nHow: Stop her hand gently and say "I will not let you hit me." Then guess what she needs and help with that.\nWatch for: When it happens: before meals, when she is tired, or when something was taken away.', 'Warum: Sie hat nur sehr wenige Möglichkeiten, dir etwas mitzuteilen. Hauen und Beißen bedeuten oft Hunger, Müdigkeit, Zahnen oder „Das mag ich nicht.“\nWie: Halte ihre Hand sanft auf und sag „Ich lasse nicht zu, dass du mich haust.“ Rate dann, was sie braucht, und hilf ihr damit.\nAchte auf: Wann es passiert: vor dem Essen, wenn sie müde ist oder wenn ihr etwas weggenommen wurde.'],
    ['Why: From about 6 to 16 months, babies can be upset when a trusted adult leaves. Hearing your voice teaches her that you come back.\nHow: Say "I am going to the kitchen." Call out "I am in the kitchen!" and then "I am back." Stay cheerful.\nWatch for: How long she stays calm, and whether it gets easier over the week.', 'Warum: Von etwa 6 bis 16 Monaten können Babys unruhig werden, wenn eine vertraute Person geht. Deine Stimme zeigt ihr, dass du wiederkommst.\nWie: Sag „Ich gehe in die Küche.“ Ruf „Ich bin in der Küche!“ und dann „Ich bin wieder da.“ Bleib fröhlich.\nAchte auf: Wie lange sie ruhig bleibt und ob es im Lauf der Woche leichter wird.'],
    ['Why: Watching closely is the main Montessori tool. You can only give her what she needs next if you know what she is working on now.\nHow: Sit back for five minutes and only watch. Do not help or talk.\nWatch for: How she moves, how she changes position, and what she does when she wants to go faster.', 'Warum: Genaues Beobachten ist das wichtigste Montessori-Werkzeug. Du kannst ihr nur geben, was sie als Nächstes braucht, wenn du weißt, woran sie gerade arbeitet.\nWie: Setz dich fünf Minuten zurück und schau nur zu. Hilf nicht und sprich nicht.\nAchte auf: Wie sie sich bewegt, wie sie die Position wechselt und was sie tut, wenn sie schneller sein möchte.'],
    ['Why: Around 9 to 10 months her fingers become precise, and she starts to use thumb and finger together. This is the base for feeding herself.\nHow: Offer a few small, safe pieces of food at a meal and watch her hands.\nWatch for: Whether she rakes with the whole hand or pinches with thumb and finger.', 'Warum: Mit etwa 9 bis 10 Monaten werden ihre Finger genau, und sie beginnt, Daumen und Finger zusammen zu benutzen. Das ist die Grundlage fürs selbstständige Essen.\nWie: Biete bei einer Mahlzeit ein paar kleine, sichere Essensstücke an und beobachte ihre Hände.\nAchte auf: Ob sie mit der ganzen Hand harkt oder mit Daumen und Finger greift.'],
    ['Why: Falling is part of learning to stand. If the adult gasps, she learns that falling is frightening.\nHow: Keep her practice area clear and soft. When she falls, pause, look at her face, and comfort her if she needs it.\nWatch for: Whether she holds her head up as she falls, and how fast she tries again.', 'Warum: Hinfallen gehört zum Stehenlernen. Wenn der Erwachsene erschrickt, lernt sie, dass Fallen etwas Schlimmes ist.\nWie: Halte ihren Übungsbereich frei und weich. Wenn sie fällt, warte kurz, schau ihr ins Gesicht und tröste sie, wenn sie es braucht.\nAchte auf: Ob sie beim Fallen den Kopf oben hält und wie schnell sie es wieder versucht.'],
    ['Why: Babies concentrate best when it is quiet. Background noise that never stops becomes something she has to block out.\nHow: Turn off music and put your phone away for a while. Sit near her and say nothing.\nWatch for: The small sounds she makes while she explores, and how long she stays with one thing.', 'Warum: Babys konzentrieren sich am besten, wenn es still ist. Dauernde Hintergrundgeräusche muss sie ausblenden.\nWie: Mach die Musik aus und leg dein Handy eine Weile weg. Setz dich in ihre Nähe und sag nichts.\nAchte auf: Die kleinen Laute, die sie beim Entdecken macht, und wie lange sie bei einer Sache bleibt.'],
    ['Why: When things are always in the same place, she can find them, choose, and feel secure. Clutter makes choosing hard.\nHow: Put each thing back in its own spot after she moves on. Keep the floor clear for moving.\nWatch for: Whether she goes straight to something she wants.', 'Warum: Wenn Dinge immer am selben Platz sind, kann sie sie finden, wählen und sich sicher fühlen. Unordnung macht das Wählen schwer.\nWie: Leg jedes Ding an seinen Platz zurück, wenn sie weitergezogen ist. Halte den Boden zum Bewegen frei.\nAchte auf: Ob sie direkt zu etwas geht, das sie haben möchte.'],
    ['Why: Too many toys at once overwhelm her, and she moves quickly from one to the next. A few let her go deeper.\nHow: Leave out three to five things and put the rest away. Swap one when she loses interest in it.\nWatch for: Which ones she returns to, and which she ignores. Those are ready to be swapped.', 'Warum: Zu viel Spielzeug auf einmal überfordert sie, und sie wechselt schnell von einem zum nächsten. Mit wenigen Dingen vertieft sie sich mehr.\nWie: Lass drei bis fünf Dinge draußen und räum den Rest weg. Tausch eines aus, wenn sie das Interesse daran verliert.\nAchte auf: Zu welchen sie zurückkehrt und welche sie liegen lässt. Die können getauscht werden.'],
    ['Why: Dressing happens many times a day, so it is a good chance for her to take part and feel capable.\nHow: Slow down, tell her each step, and pause so she can help. It takes longer at first.\nWatch for: The first time she pushes an arm or a foot through by herself.', 'Warum: Anziehen passiert viele Male am Tag. Deshalb ist es eine gute Gelegenheit für sie, mitzumachen und sich fähig zu fühlen.\nWie: Mach langsam, sag ihr jeden Schritt an und mach Pausen, damit sie helfen kann. Am Anfang dauert es länger.\nAchte auf: Das erste Mal, wenn sie einen Arm oder Fuß selbst durchschiebt.'],
    ['Why: The outdoors gives her new textures, uneven ground, and many new words. Grass is also a soft place to practice standing.\nHow: Sit with her on the grass and let her lead. Say the names of what she touches and sees.\nWatch for: What she reaches for, and how she moves on a different surface. Keep small things out of her mouth.', 'Warum: Draußen gibt es neue Oberflächen, unebenen Boden und viele neue Wörter. Gras ist außerdem ein weicher Ort zum Stehenüben.\nWie: Setz dich mit ihr ins Gras und lass sie führen. Sag die Namen von dem, was sie anfasst und sieht.\nAchte auf: Wonach sie greift und wie sie sich auf einem anderen Untergrund bewegt. Halte kleine Dinge von ihrem Mund fern.'],
    ['Why: Babies learn about the real world from what they see. Clear pictures of real things give her words she can use.\nHow: Let her hold the book and turn the pages. Point, name one thing on each page, and wait.\nWatch for: Which pictures she looks at longest or goes back to.', 'Warum: Babys lernen die echte Welt durch das kennen, was sie sehen. Klare Bilder von echten Dingen geben ihr Wörter, die sie brauchen kann.\nWie: Lass sie das Buch halten und umblättern. Zeig auf eine Sache pro Seite, benenne sie und warte.\nAchte auf: Welche Bilder sie am längsten anschaut oder zu welchen sie zurückblättert.'],
    ['Why: Reaching and working to get something builds strength, coordination, and confidence. A toy placed in her hand skips that.\nHow: Put the toy just beyond easy reach, not so far that she gives up.\nWatch for: How she solves it: stretching, turning, or crawling.', 'Warum: Sich strecken und sich etwas erarbeiten baut Kraft, Koordination und Selbstvertrauen auf. Ein Spielzeug in der Hand überspringt das.\nWie: Leg das Spielzeug knapp außer Reichweite, aber nicht so weit, dass sie aufgibt.\nAchte auf: Wie sie es löst: strecken, drehen oder krabbeln.'],
    ['Why: Tight or bulky clothes make crawling and pulling up harder. Bare feet and knees grip the floor.\nHow: Choose soft, simple clothes with few fastenings. Take her socks off indoors when it is warm enough.\nWatch for: Whether she moves differently with bare feet than with socks.', 'Warum: Enge oder dicke Kleidung macht Krabbeln und Hochziehen schwerer. Nackte Füße und Knie haben Halt auf dem Boden.\nWie: Wähle weiche, einfache Kleidung mit wenigen Verschlüssen. Zieh ihr drinnen die Socken aus, wenn es warm genug ist.\nAchte auf: Ob sie sich barfuß anders bewegt als mit Socken.'],
    ['Why: Help she does not need gets in the way of her learning. Effort is how she builds skill and trust in herself.\nHow: When she makes effort sounds, wait and watch her face. Help only a little, and only if she is truly upset.\nWatch for: The difference between effort and real frustration, and her face when she does it alone.', 'Warum: Hilfe, die sie nicht braucht, steht ihrem Lernen im Weg. Durch Anstrengung baut sie Können und Vertrauen in sich selbst auf.\nWie: Wenn sie Anstrengungslaute macht, warte und schau ihr ins Gesicht. Hilf nur ein wenig und nur, wenn sie wirklich verzweifelt ist.\nAchte auf: Den Unterschied zwischen Anstrengung und echtem Frust und ihr Gesicht, wenn sie es allein schafft.'],
    ['How did she move around today: crawling, moving along furniture, or standing?', 'Wie hat sie sich heute fortbewegt: krabbeln, an Möbeln entlanggehen oder stehen?'],
    ['What did she choose to play with by herself, and for how long?', 'Womit hat sie von sich aus gespielt, und wie lange?'],
    ['How does she pick up small things? What is her thumb doing?', 'Wie hebt sie kleine Dinge auf? Was macht ihr Daumen dabei?'],
    ['What did she do when something was hard for her?', 'Was hat sie gemacht, als etwas schwer für sie war?'],
    ['Which sounds or "words" did she make today, and when?', 'Welche Laute oder „Wörter“ hat sie heute gemacht, und wann?'],
    ['What did she point at, or look at for a long time?', 'Worauf hat sie gezeigt, oder was hat sie lange angeschaut?'],
    ['How did she show you that she needed the potty, was hungry, or was tired?', 'Wie hat sie dir gezeigt, dass sie aufs Töpfchen musste, Hunger hatte oder müde war?'],
    ['How did she react when she fell or bumped herself?', 'Wie hat sie reagiert, als sie hingefallen ist oder sich gestoßen hat?'],
    ['What did she do with her food today? Which food did she go back to?', 'Was hat sie heute mit ihrem Essen gemacht? Zu welchem Essen ist sie zurückgekehrt?'],
    ['When was she most focused today? What was she doing?', 'Wann war sie heute am konzentriertesten? Was hat sie dabei gemacht?'],
    ['How did she get down from standing: dropping, or lowering herself slowly?', 'Wie ist sie aus dem Stehen heruntergekommen: fallen lassen oder langsam absenken?'],
    ['Did she carry or hold things while she moved? With one hand or two?', 'Hat sie beim Bewegen Dinge getragen oder gehalten? Mit einer Hand oder mit zwei?'],
    ['What made her laugh or light up today?', 'Was hat sie heute zum Lachen oder Strahlen gebracht?'],
    ['What did she do when you left the room and came back?', 'Was hat sie gemacht, als du aus dem Zimmer gegangen und zurückgekommen bist?'],
    ['Today\'s lesson. Read it, then try it once today: {lesson}', 'Die Lektion von heute. Lies sie und probier sie heute einmal aus: {lesson}'],
    ['Before you pick her up, tell her: "I am going to pick you up now." Hold out your hands and wait a moment for her answer.', 'Sag ihr, bevor du sie hochnimmst: „Ich nehme dich jetzt hoch.“ Streck die Hände aus und warte einen Moment auf ihre Antwort.'],
    ['Offer two shirts or two books and watch which one she looks at or reaches for. Then use that one.', 'Biete zwei Shirts oder zwei Bücher an und schau, welches sie ansieht oder wonach sie greift. Nimm dann dieses.'],
    ['When she throws food, say what to do: "Food stays on the plate." If she seems done, calmly take the plate away.', 'Wenn sie Essen wirft, sag, was sie tun soll: „Das Essen bleibt auf dem Teller.“ Wenn sie fertig wirkt, nimm den Teller ruhig weg.'],
    ['When she hits or bites, she is telling you something. Guess out loud: "Are you telling me you are tired?"', 'Wenn sie haut oder beißt, will sie dir etwas sagen. Rate laut: „Willst du mir sagen, dass du müde bist?“'],
    ['When you leave the room, tell her where you are going. Call out from there, and tell her when you are back.', 'Wenn du aus dem Zimmer gehst, sag ihr, wohin du gehst. Ruf ihr von dort etwas zu und sag ihr, wenn du wieder da bist.'],
    ['Observe her today: does she prefer crawling or moving along furniture? How does she get down from standing?', 'Beobachte sie heute: Krabbelt sie lieber oder geht sie an Möbeln entlang? Wie kommt sie aus dem Stehen wieder herunter?'],
    ['Observe her hands today: how does she pick up small things? What is her thumb doing?', 'Beobachte heute ihre Hände: Wie hebt sie kleine Dinge auf? Was macht ihr Daumen?'],
    ['When she falls while pulling up, stay calm and check that she is okay. If you are not shocked, she often goes straight back to playing.', 'Wenn sie beim Hochziehen hinfällt, bleib ruhig und schau, ob es ihr gut geht. Wenn du nicht erschrickst, spielt sie oft gleich weiter.'],
    ['Give her some quiet time today: no music, no phone, no talking. Let her explore while you watch.', 'Gib ihr heute eine stille Zeit: keine Musik, kein Handy, kein Reden. Lass sie entdecken, während du zuschaust.'],
    ['Keep her play space tidy, with each toy in its place. Order around her helps her choose and focus.', 'Halte ihren Spielbereich ordentlich, jedes Spielzeug an seinem Platz. Ordnung hilft ihr, zu wählen und sich zu konzentrieren.'],
    ['Put only three to five things on her shelf or in her basket. Fewer things make choosing easier.', 'Leg nur drei bis fünf Dinge in ihr Regal oder ihren Korb. Weniger Dinge machen das Wählen leichter.'],
    ['Let her take part in dressing: hold out the sleeve and wait for her to push her arm in.', 'Lass sie beim Anziehen mitmachen: Halte ihr den Ärmel hin und warte, bis sie den Arm hineinschiebt.'],
    ['Take her outside and let her touch grass and leaves. Name each thing she touches, and watch what goes in her mouth.', 'Geh mit ihr nach draußen und lass sie Gras und Blätter anfassen. Benenne alles, was sie berührt, und pass auf, was in ihren Mund kommt.'],
    ['Read a sturdy board book with pictures of real things. If she turns the pages backward, follow her.', 'Lies ein stabiles Pappbilderbuch mit Bildern von echten Dingen vor. Wenn sie rückwärts blättert, mach mit.'],
    ['Do not put a toy into her hand. Place it close enough that she can reach it with a little effort.', 'Gib ihr ein Spielzeug nicht in die Hand. Leg es so nah hin, dass sie es mit etwas Mühe erreicht.'],
    ['Dress her so she can move: nothing tight, and bare feet and knees when it is warm enough.', 'Zieh sie so an, dass sie sich bewegen kann: nichts Enges, und nackte Füße und Knie, wenn es warm genug ist.'],
    ['Let her struggle a little. Wait and watch before you help. She may solve it herself.', 'Lass sie sich ein wenig anstrengen. Warte und schau zu, bevor du hilfst. Vielleicht schafft sie es selbst.'],
    ['She is deep in play. Should I join in or praise her?', 'Sie ist ins Spiel vertieft. Soll ich mitmachen oder sie loben?'],
    ['What can I say instead of "Good job"?', 'Was kann ich statt „Gut gemacht“ sagen?'],
    ['She is struggling with something. When do I help?', 'Sie müht sich mit etwas ab. Wann helfe ich?'],
    ['How long should I wait after I say something to her?', 'Wie lange soll ich warten, nachdem ich etwas zu ihr gesagt habe?'],
    ['She throws her food. What do I say?', 'Sie wirft ihr Essen. Was sage ich?'],
    ['She hits, bites, or pushes. What do I do?', 'Sie haut, beißt oder schubst. Was mache ich?'],
    ['She is crying hard and cannot calm down. What helps?', 'Sie weint heftig und beruhigt sich nicht. Was hilft?'],
    ['She fights the diaper change. What can I do?', 'Sie wehrt sich beim Wickeln. Was kann ich tun?'],
    ['How do I talk to her during a diaper change?', 'Wie spreche ich beim Wickeln mit ihr?'],
    ['How do I give her a choice?', 'Wie lasse ich sie wählen?'],
    ['She wants to be held all the time. What can I do?', 'Sie will die ganze Zeit getragen werden. Was kann ich tun?'],
    ['She cries when I leave the room. Is that normal?', 'Sie weint, wenn ich aus dem Zimmer gehe. Ist das normal?'],
    ['She wants to walk. Should I hold her hands?', 'Sie will laufen. Soll ich ihre Hände halten?'],
    ['She falls when she pulls up. What do I do?', 'Sie fällt hin, wenn sie sich hochzieht. Was mache ich?'],
    ['Which toys are best for her now?', 'Welches Spielzeug ist jetzt am besten für sie?'],
    ['Can she watch a screen?', 'Darf sie auf einen Bildschirm schauen?'],
    ['How do I know she is teething, and what helps?', 'Woran erkenne ich, dass sie zahnt, und was hilft?'],
    ['What books should I read to her?', 'Welche Bücher soll ich ihr vorlesen?'],
    ['What can she learn outside?', 'Was kann sie draußen lernen?'],
    ['She gags on food. Is she choking?', 'Sie würgt beim Essen. Erstickt sie?'],
    ['How should a meal with her look?', 'Wie soll eine Mahlzeit mit ihr aussehen?'],
    ['How do I know she needs the potty?', 'Woran merke ich, dass sie aufs Töpfchen muss?'],
    ['She refuses the potty. What do I do?', 'Sie will nicht aufs Töpfchen. Was mache ich?'],
    ['She had a miss. What now?', 'Es ging daneben. Was jetzt?'],
    ['How do I follow her lead in play?', 'Wie folge ich ihr beim Spielen?'],
    ['How do I set a limit?', 'Wie setze ich eine Grenze?'],
    ['She is angry or sad. What do I say?', 'Sie ist wütend oder traurig. Was sage ich?'],
    ['She is fussy and I do not know why. What do I check?', 'Sie ist quengelig und ich weiß nicht, warum. Was prüfe ich?'],
    ['Should I give her a pacifier?', 'Soll ich ihr einen Schnuller geben?'],
    ['How can I help her learn to talk?', 'Wie helfe ich ihr, sprechen zu lernen?'],
    ['No. Do not help, praise, or correct her. Watch from a distance until she looks up. Her concentration breaks easily at this age.', 'Nein. Hilf nicht, lob nicht und verbessere nicht. Schau aus der Entfernung zu, bis sie aufblickt. In diesem Alter reißt ihre Konzentration leicht ab.'],
    ['Say what you saw: "You put the ball in the hole." You can also name her effort, give a quiet smile, or say nothing and let her enjoy it.', 'Sag, was du gesehen hast: „Du hast den Ball ins Loch gesteckt.“ Du kannst auch ihre Mühe benennen, still lächeln oder nichts sagen und sie den Moment genießen lassen.'],
    ['Wait and watch first. Struggling does not always mean she needs help. Give as little help as possible, and as much as necessary.', 'Warte zuerst und schau zu. Sich anstrengen heißt nicht immer, dass sie Hilfe braucht. Hilf so wenig wie möglich und so viel wie nötig.'],
    ['Count slowly to ten. A baby can need 8 to 10 seconds to take in what you said and respond.', 'Zähl langsam bis zehn. Ein Baby braucht manchmal 8 bis 10 Sekunden, um deine Worte aufzunehmen und zu reagieren.'],
    ['Tell her what to do: "Food stays on the plate or goes in your mouth." If she seems done, say "You seem to be done. I will take the plate away."', 'Sag ihr, was sie tun soll: „Das Essen bleibt auf dem Teller oder kommt in den Mund.“ Wenn sie fertig wirkt, sag: „Du bist wohl fertig. Ich nehme den Teller weg.“'],
    ['She is telling you something. Guess out loud: "Are you telling me...?" Check hunger, tiredness, and teething. Say kindly and clearly that you will not let her hurt anyone, and show her another way.', 'Sie will dir etwas sagen. Rate laut: „Willst du mir sagen …?“ Prüfe Hunger, Müdigkeit und Zahnen. Sag freundlich und klar, dass du nicht zulässt, dass sie jemandem wehtut, und zeig ihr einen anderen Weg.'],
    ['She cannot take in many words right now. Offer a cuddle, or stay close if she does not want to be touched. Let the feeling come out first, then help her calm down.', 'Sie kann gerade nicht viele Worte aufnehmen. Biete ihr eine Umarmung an oder bleib in der Nähe, wenn sie nicht angefasst werden möchte. Lass das Gefühl erst heraus und hilf ihr dann, ruhig zu werden.'],
    ['Tell her before each step and wait for her response. Let her finish what she is doing first. If she hates lying down, change her standing while she holds something steady.', 'Sag ihr jeden Schritt vorher an und warte auf ihre Reaktion. Lass sie erst beenden, was sie gerade tut. Wenn sie das Hinlegen nicht mag, wickle sie im Stehen, während sie sich an etwas Stabilem festhält.'],
    ['Slow down, look at her, and say each step: "I am going to take off your diaper." Never say "stinky". Use the correct words for body parts.', 'Mach langsam, schau sie an und sag jeden Schritt: „Ich mache jetzt deine Windel auf.“ Sag nie „stinkig“. Benutze die richtigen Wörter für Körperteile.'],
    ['Hold up two things, such as two shirts or two books, and watch which one she looks at or reaches for. Then go with her choice.', 'Halte zwei Dinge hoch, zum Beispiel zwei Shirts oder zwei Bücher, und schau, welches sie ansieht oder wonach sie greift. Nimm dann ihre Wahl.'],
    ['Move slowly from entertaining her to simply being beside her. Lie next to her on the floor, then sit a little farther away each time. Tell her when you leave the room and when you come back.', 'Geh langsam vom Unterhalten zum einfachen Dabeisein über. Leg dich neben sie auf den Boden und setz dich dann jedes Mal ein Stück weiter weg. Sag ihr, wenn du aus dem Zimmer gehst und wenn du zurückkommst.'],
    ['Yes, from about 6 to 16 months. Say where you are going, call out from the other room, and tell her when you are back. Stay cheerful, because she feels your worry.', 'Ja, etwa von 6 bis 16 Monaten. Sag, wohin du gehst, ruf ihr aus dem anderen Zimmer etwas zu und sag ihr, wenn du wieder da bist. Bleib fröhlich, denn sie spürt deine Sorge.'],
    ['Offer one finger and let her lead. Do not hold both hands above her head. That puts her in a position her body is not ready for.', 'Biete einen Finger an und lass sie führen. Halte nicht beide Hände über ihren Kopf. Das bringt sie in eine Haltung, für die ihr Körper noch nicht bereit ist.'],
    ['Stay calm and check that she is okay. If you do not react with shock, she often goes straight back to playing. Falling is also how she learns to protect her head.', 'Bleib ruhig und schau, ob es ihr gut geht. Wenn du nicht erschrickst, spielt sie oft gleich weiter. Beim Hinfallen lernt sie auch, ihren Kopf zu schützen.'],
    ['Simple ones that she works herself: a ball and a box with a hole, stacking rings, nesting cups, a basket of balls. No lights, sounds, or batteries.', 'Einfaches, das sie selbst bedient: ein Ball und eine Schachtel mit Loch, Stapelringe, Stapelbecher, ein Korb mit Bällen. Kein Licht, keine Geräusche, keine Batterien.'],
    ['No. Babies learn with their bodies, hands, and mouths. Put your own phone away around her as much as you can. If she is bored, walk around and show her what is happening.', 'Nein. Babys lernen mit Körper, Händen und Mund. Leg auch dein eigenes Handy in ihrer Nähe so oft wie möglich weg. Wenn ihr langweilig ist, geh mit ihr herum und zeig ihr, was passiert.'],
    ['Signs are a lot of drool, waking at night, and a red bottom. Offer a cold teether and keep a cloth ready for her chin.', 'Anzeichen sind viel Sabber, nächtliches Aufwachen und ein roter Po. Biete einen kalten Beißring an und halte ein Tuch für ihr Kinn bereit.'],
    ['Sturdy board books with real things from daily life: animals, vehicles, food. If she turns pages backward or skips some, follow her. You do not need to finish the book.', 'Stabile Pappbilderbücher mit echten Dingen aus dem Alltag: Tiere, Fahrzeuge, Essen. Wenn sie rückwärts blättert oder Seiten überspringt, mach mit. Du musst das Buch nicht zu Ende lesen.'],
    ['Let her touch grass, leaves, and twigs, and feel different ground under her. Name what you see: trees, birds, dogs, cars. Watch what goes in her mouth.', 'Lass sie Gras, Blätter und Zweige anfassen und verschiedene Böden unter sich spüren. Benenne, was ihr seht: Bäume, Vögel, Hunde, Autos. Pass auf, was in ihren Mund kommt.'],
    ['Gagging is noisy, and it is her body pushing food forward. Choking is silent, and her face loses color. If she is silent and cannot breathe, start infant choking first aid and call 911.', 'Würgen ist laut. Ihr Körper schiebt das Essen dabei nach vorne. Ersticken ist still, und ihr Gesicht verliert die Farbe. Wenn sie still ist und nicht atmen kann, beginne mit Erster Hilfe für Säuglinge und ruf 911 an.'],
    ['Have everything ready before she sits down. Sit with her, let her feed herself, and offer a little water in a tiny open cup. Wipe up spills slowly so she can watch.', 'Hab alles bereit, bevor sie sich hinsetzt. Setz dich zu ihr, lass sie selbst essen und biete ein wenig Wasser in einem winzigen offenen Becher an. Wisch Verschüttetes langsam auf, damit sie zusehen kann.'],
    ['Watch for sudden fussiness or stillness, grunting, grabbing her diaper, or moving toward the potty. If she gives no signal, use the usual times: after waking and at each diaper change.', 'Achte auf plötzliche Unruhe oder Stille, Brummen, Griff an die Windel oder Krabbeln Richtung Töpfchen. Wenn sie kein Signal gibt, nimm die üblichen Zeiten: nach dem Aufwachen und bei jedem Windelwechsel.'],
    ['Stop and try again later. Never hold her on it. The potty should always feel calm.', 'Hör auf und versuch es später noch einmal. Halte sie nie darauf fest. Das Töpfchen soll sich immer ruhig anfühlen.'],
    ['A miss is not a mistake. Change her calmly and say what happened in normal words. Then look in Huckleberry for a pattern in her times.', 'Ein Malheur ist kein Fehler. Wickle sie ruhig und sag in normalen Worten, was passiert ist. Schau dann in Huckleberry, ob du ein Muster in ihren Zeiten erkennst.'],
    ['Sit near her and let her choose. Do not suggest, teach, or direct. Say what you see: "You are shaking the rattle."', 'Setz dich in ihre Nähe und lass sie wählen. Schlag nichts vor, erkläre nichts und lenke nicht. Sag, was du siehst: „Du schüttelst die Rassel.“'],
    ['Keep limits few and say them calmly. Name the feeling, say the limit once, and show what she can do: "You want to throw. Blocks stay down. You can throw this ball."', 'Setz wenige Grenzen und sag sie ruhig. Benenne das Gefühl, sag die Grenze einmal und zeig, was sie tun darf: „Du möchtest werfen. Die Klötze bleiben unten. Diesen Ball darfst du werfen.“'],
    ['Put the feeling into words: "You are angry. You wanted that spoon." Every feeling is allowed. Keep your face and voice calm.', 'Fass das Gefühl in Worte: „Du bist wütend. Du wolltest den Löffel.“ Jedes Gefühl ist erlaubt. Bleib mit Gesicht und Stimme ruhig.'],
    ['Check potty, diaper, hunger, tiredness, temperature, and whether something hurts. Then change the activity or the place.', 'Prüfe Töpfchen, Windel, Hunger, Müdigkeit, Temperatur und ob ihr etwas wehtut. Wechsle dann die Beschäftigung oder den Ort.'],
    ['The Montessori view is to use one only when she is very unsettled or falling asleep, and not during the day to keep her quiet. Ask her parents what they want.', 'Aus Montessori-Sicht nur, wenn sie sehr unruhig ist oder einschläft, und nicht tagsüber, damit sie still ist. Frag ihre Eltern, was sie möchten.'],
    ['Talk to her with real words, name what she points at, and pause so she can answer. Play peekaboo. At this age she understands many words before she can say them.', 'Sprich mit ihr in richtigen Wörtern, benenne, worauf sie zeigt, und mach Pausen, damit sie antworten kann. Spielt Guck-guck. In diesem Alter versteht sie viele Wörter, bevor sie sie sagen kann.'],
    ['Thin peanut butter until it is runny. Never whole peanuts or a spoonful.', 'Verdünne Erdnussmus, bis es flüssig ist. Nie ganze Erdnüsse oder einen Löffel voll.'],
    ['Cook it all the way through.', 'Gar es vollständig durch.'],
    ['Serve it as thinned nut butter or finely ground. Never whole or chopped. One type of nut at a time.', 'Gib es als verdünntes Nussmus oder fein gemahlen. Nie ganz oder gehackt. Immer nur eine Nussart.'],
    ['Thin tahini until it is runny.', 'Verdünne Tahin, bis es flüssig ist.'],
    ['Serve it soft, in small pieces.', 'Gib es weich und in kleinen Stücken.'],
    ['Cook it fully and check for bones.', 'Gar ihn vollständig durch und prüfe auf Gräten.'],
    ['Cook it fully and chop it finely.', 'Gar sie vollständig durch und hack sie fein.'],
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
    ['Waiting for something to do?', 'Suchst du etwas zu tun?'],
    ['Still asleep? Tick this if {baby} is sleeping when you start work. Do the jobs here that do not need her, then choose something from "Waiting for something to do?"', 'Schläft sie noch? Hake das ab, wenn {baby} bei deinem Arbeitsbeginn schläft. Mach die Aufgaben hier, für die du sie nicht brauchst, und such dir dann etwas bei „Suchst du etwas zu tun?“ aus'],
    ['Get her food ready for the next meal, the way Solid Starts shows for her age', 'Bereite ihr Essen für die nächste Mahlzeit vor, so wie Solid Starts es für ihr Alter zeigt'],
    ['Refill the diaper bag: diapers, wipes, and a change of clothes', 'Füll die Wickeltasche auf: Windeln, Feuchttücher und Wechselkleidung'],
    ['Wash the toys she puts in her mouth', 'Wasch die Spielsachen, die sie in den Mund nimmt'],
    ['Change her toys: leave a few out on her shelf and put the rest away. Notice which ones she uses most', 'Tausch ihre Spielsachen aus: Lass ein paar im Regal und räum den Rest weg. Achte darauf, welche sie am meisten benutzt'],
    ['Look through her clothes. Set aside what is too small and tell her parents', 'Schau ihre Kleidung durch. Leg zur Seite, was zu klein ist, und sag ihren Eltern Bescheid'],
    ['Practice two signs, or learn a new German song to sing with her', 'Übe zwei Zeichen oder lern ein neues deutsches Lied, das du mit ihr singen kannst'],
    ['Read "Learn more" under today\'s lesson, or open one question in Help', 'Lies „Mehr erfahren“ unter der Lektion von heute oder öffne eine Frage in der Hilfe'],
    ['Find an idea for her next outing, such as a park or story time at the library', 'Such eine Idee für ihren nächsten Ausflug, zum Beispiel einen Park oder eine Vorlesestunde in der Bücherei'],
    ['Nothing left to do? Ask her parents what would help today', 'Nichts mehr zu tun? Frag ihre Eltern, was heute helfen würde'],
    ['Keep the baby monitor on and with you. When she wakes up, stop and go to her.', 'Lass das Babyfon an und nimm es mit. Wenn sie aufwacht, hör auf und geh zu ihr.'],
    ['First finish the jobs on today\'s list that do not need her. Then choose something here. You do not have to do them all.', 'Mach zuerst die Aufgaben von heute, für die du sie nicht brauchst. Dann such dir hier etwas aus. Du musst nicht alles machen.'],
    ['Is she awake and the day feels slow? Sit on the floor near her and watch what she does. Write what you saw under "What did {baby} show you today?"', 'Ist sie wach und der Tag fühlt sich lang an? Setz dich zu ihr auf den Boden und schau, was sie macht. Schreib unter „Was hat {baby} dir heute gezeigt?“ auf, was du gesehen hast.'],
    ['All day', 'Den ganzen Tag'],
    ['Book: put your palms together, then open them like a book, with your little fingers touching.', 'Buch: Leg die Handflächen zusammen und öffne sie wie ein Buch. Die kleinen Finger bleiben zusammen.'],
    ['Dog: pat the side of your hip with a flat hand, as if you are calling a dog.', 'Hund: Klopf mit der flachen Hand seitlich an deine Hüfte, als ob du einen Hund rufst.'],
    ['Ball: hold your hands like a ball and tap the fingertips of both hands together.', 'Ball: Halte die Hände wie um einen Ball und tippe die Fingerspitzen beider Hände aneinander.'],
    ['Water: hold up your three middle fingers, like a W, and tap your index finger on your chin.', 'Wasser: Streck die drei mittleren Finger hoch, wie ein W, und tippe mit dem Zeigefinger an dein Kinn.'],
    ['Help: put your fist on your other open palm and lift both hands.', 'Hilfe: Stell deine Faust auf die andere, offene Handfläche und heb beide Hände hoch.'],
    ['Mama: spread your fingers and tap your thumb on your chin.', 'Mama: Spreiz die Finger und tippe mit dem Daumen an dein Kinn.'],
    ['Papa: spread your fingers and tap your thumb on your forehead.', 'Papa: Spreiz die Finger und tippe mit dem Daumen an deine Stirn.'],
    ['Sleep: move your open hand down over your face and close your fingers below your chin.', 'Schlafen: Zieh deine offene Hand vor dem Gesicht nach unten und schließ die Finger unter dem Kinn.'],
    ['Bath: make two fists with your thumbs out and move them up and down on your chest.', 'Baden: Mach zwei Fäuste mit abgespreizten Daumen und beweg sie auf deiner Brust auf und ab.'],
    ['Bird: hold your thumb and index finger at your mouth, and open and close them like a beak.', 'Vogel: Halte Daumen und Zeigefinger an deinen Mund und öffne und schließ sie wie einen Schnabel.'],
    ['Cat: pinch your thumbs and index fingers at your cheeks and pull them outward, like whiskers.', 'Katze: Leg an beiden Wangen Daumen und Zeigefinger zusammen und zieh sie nach außen, wie Schnurrhaare.'],
    ['Thank you: touch your fingers to your chin, then move your hand forward.', 'Danke: Berühr mit den Fingern dein Kinn und beweg die Hand dann nach vorn.'],
    ['Potty: {baby} shows you when she needs to go. Watch for her signals and offer it right away. Also offer it when she wakes up, at every diaper change, and after the high chair, carrier, or car seat. As a backup, never go more than 2 hours without offering. Mark each one in Huckleberry', 'Töpfchen: {baby} zeigt dir, wann sie muss. Achte auf ihre Signale und biete es sofort an. Biete es außerdem nach dem Aufwachen, bei jedem Windelwechsel und nach Hochstuhl, Trage oder Autositz an. Zur Sicherheit: Lass nie mehr als 2 Stunden ohne Angebot vergehen. Trag jedes Mal in Huckleberry ein'],
    ['Bottles and naps: {baby} has her own rhythm. Follow her usual routine and mark each one in Huckleberry', 'Fläschchen und Schlaf: {baby} hat ihren eigenen Rhythmus. Halte dich an ihren gewohnten Ablauf und trag alles in Huckleberry ein'],
    ['Meals: breakfast. {baby} explores her food at her own speed. Serve the foods written in "Solids today" the way Solid Starts shows for her age, and sit with her', 'Mahlzeiten: Frühstück. {baby} erkundet ihr Essen in ihrem eigenen Tempo. Gib ihr das Essen, das bei „Essen heute“ steht, so wie Solid Starts es für ihr Alter zeigt, und setz dich zu ihr'],
    ['Meals: lunch. Serve the foods written in "Solids today" the way Solid Starts shows for her age, and sit with her', 'Mahlzeiten: Mittagessen. Gib ihr das Essen, das bei „Essen heute“ steht, so wie Solid Starts es für ihr Alter zeigt, und setz dich zu ihr'],
    ['Check that every solid food she ate today is marked in Huckleberry AND in Solid Starts', 'Schau nach, ob alles, was sie heute gegessen hat, in Huckleberry UND in Solid Starts eingetragen ist'],
    ['Play: {baby} chooses and leads. Give her free play on the floor and offer small choices', 'Spielen: {baby} wählt und führt. Lass sie frei auf dem Boden spielen und biete kleine Wahlmöglichkeiten an'],
    ['German and signs: {german} Use these words again during the day, with the signs below', 'Deutsch und Zeichen: {german} Benutz diese Wörter tagsüber immer wieder, zusammen mit den Zeichen unten'],
    ['Tidy as you go: {baby} needs an orderly space to choose and focus. Put each toy back once she has moved on. Put baby items away after each meal, bottle, and diaper change, in the shared rooms too. Clean the potty after each use', 'Zwischendurch aufräumen: {baby} braucht Ordnung, um wählen und sich konzentrieren zu können. Leg jedes Spielzeug zurück, sobald sie weitergezogen ist. Räum Babysachen nach jeder Mahlzeit, jedem Fläschchen und jedem Windelwechsel weg, auch in den gemeinsamen Räumen. Mach das Töpfchen nach jedem Benutzen sauber'],
    ['Morning', 'Vormittag'],
    ['Empty the bottle washer', 'Räum den Flaschenspüler aus'],
    ['Take her for a walk around the neighborhood if the weather is good', 'Geh mit ihr in der Nachbarschaft spazieren, wenn das Wetter gut ist'],
    ['German today: {german}', 'Deutsch heute: {german}'],
    ['Refill the water distiller so it is ready for the next wash. It takes 4 hours', 'Füll das Wasserdestilliergerät auf, damit es für den nächsten Spülgang bereit ist. Es braucht 4 Stunden'],
    ['When the bottle washer is running, refill the water distiller for the next wash. It takes 4 hours', 'Wenn der Fläschchenspüler läuft, füll den Wasserdestillierer für die nächste Wäsche nach. Er braucht 4 Stunden'],
    ['Wash {baby}\'s clothes', 'Wasch {baby}s Wäsche'],
    ['Midday', 'Mittag'],
    ['Check the changing table and refill diapers and wipes. Tell Mama or Papa if either is running low', 'Schau am Wickeltisch nach und füll Windeln und Feuchttücher auf. Sag Mama oder Papa Bescheid, wenn etwas davon knapp wird'],
    ['Fold and put away her clean clothes. Put a new laundry bag in place', 'Leg ihre saubere Wäsche zusammen und räum sie weg. Häng einen neuen Wäschesack ein'],
    ['End of day', 'Tagesende'],
    ['Load and start the bottle washer. Check that all pump parts are clean and ready to use', 'Räum den Flaschenspüler ein und starte ihn. Prüfe, ob alle Pumpenteile sauber und einsatzbereit sind'],
    ['Last tidy of the nursery: toys, clothes, and bottles back in their places. You tidy as you go all day, so this should be quick', 'Letztes Aufräumen im Kinderzimmer: Spielzeug, Kleidung und Fläschchen zurück an ihren Platz. Du räumst den ganzen Tag zwischendurch auf, deshalb sollte das schnell gehen'],
    ['Check the diaper trash. If it is full or nearly full, empty it and put in a new bag', 'Schau nach dem Windeleimer. Wenn er voll oder fast voll ist, leere ihn und leg einen neuen Beutel ein'],
    ['As needed', 'Bei Bedarf'],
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
  'note:solids': 'Solids today', 'note:today': 'Note for today', 'note:mood': 'How it went', 'note:foods': 'Foods eaten', 'note:outings': 'Outings', 'note:observed': 'Observed today',
  'note:caregiver': 'Daily feedback from caregiver', 'note:parents': 'Daily feedback from parents',
  'note:weekcaregiver': 'Weekly feedback from caregiver', 'note:weekparents': 'Weekly feedback from parents',
};
// Notes the parents can also write the evening before, for the next day.
const PLAN = ['note:solids', 'note:today'];
const STATUSES = ['Done', 'Not done', 'Could not do', ''];

/* ---------- Page and one-time setup ---------- */

function doGet() {
  // Remember this page's address, so the evening email can link to it.
  try {
    const url = ScriptApp.getService().getUrl();
    if (/\/exec$/.test(url || '')) PropertiesService.getScriptProperties().setProperty('page', url);
  } catch (e) {
    // The page matters more than the link in the email.
  }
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
  const on = ScriptApp.getProjectTriggers().map(function (t) { return t.getHandlerFunction(); });
  if (on.indexOf('archiveDays') < 0) ScriptApp.newTrigger('archiveDays').timeBased().everyDays(1).atHour(1).create();
  if (on.indexOf('eveningEmail') < 0) ScriptApp.newTrigger('eveningEmail').timeBased().everyHours(1).create();
}

/* ---------- Evening email to the parents ---------- */

/** Runs every hour and sends once a day, from the hour set in Settings. */
function eveningEmail() {
  const tables = tables_();
  const now = now_();
  const hour = emailHour(setting_(tables, 'Evening email time', '7 PM'));
  const store = PropertiesService.getScriptProperties();
  if (hour < 0 || store.getProperty('mailed') === now.date) return;
  if (Number(Utilities.formatDate(new Date(), SpreadsheetApp.getActive().getSpreadsheetTimeZone(), 'H')) < hour) return;
  if (!emailDue(tables, now.date)) return;
  sendEmail_(tables, now.date);
  store.setProperty('mailed', now.date);
}

/** Run this by hand to see what the email looks like. */
function testEmail() {
  sendEmail_(tables_(), now_().date);
}

function sendEmail_(tables, date) {
  const mail = emailText(tables, date, PropertiesService.getScriptProperties().getProperty('page') || '');
  MailApp.sendEmail(setting_(tables, 'Evening email to', '') || Session.getEffectiveUser().getEmail(), mail.subject, mail.body);
}

function setting_(tables, name, other) {
  const row = tables.Settings.slice(1).find(function (r) { return r[0].trim() === name; });
  return row && row[1].trim() || other;
}

/** "7 PM", "7:30 pm" or "19" as an hour of the day. Anything else, such as "off", means no email. */
function emailHour(text) {
  const m = /^(\d{1,2})(?::\d\d)?\s*([ap])?\.?\s*(?:m\.?)?$/i.exec(text.trim());
  if (!m || Number(m[1]) > 23) return -1;
  return m[2] ? Number(m[1]) % 12 + (/p/i.test(m[2]) ? 12 : 0) : Number(m[1]);
}

/** Work days always get an email. A day off gets one only when something was written. */
function emailDue(tables, date) {
  return buildDay(tables, date).working || tables.Log.slice(1).some(function (r) {
    return r[0] === date && r[3] && r[1] in NOTES && PLAN.indexOf(r[1]) < 0;
  });
}

function emailText(tables, date, url) {
  const day = buildDay(tables, date);
  const who = day.caregiver || 'The caregiver';
  const tasks = [].concat.apply([], day.sections.map(function (s) { return s.tasks; }))
    .filter(function (t) { return !t.remind && !t.optional; });
  const done = tasks.filter(function (t) { return t.status === 'Done'; }).length;
  const lines = [];
  const part = function (title, text) { if (text) lines.push(title, text, ''); };
  const said = ['note:caregiver', 'note:weekcaregiver', 'note:mood', 'note:observed', 'note:foods', 'note:outings'];
  part('From ' + who, day.notes['note:caregiver']);
  part('Weekly check-in from ' + who, day.notes['note:weekcaregiver']);
  part('How the day went', day.notes['note:mood']);
  part('What ' + day.baby + ' showed today', day.notes['note:observed']);
  part('Foods eaten', day.notes['note:foods']);
  part('Outings', day.notes['note:outings']);
  if (!said.some(function (k) { return day.notes[k]; })) lines.push(who + ' has not written anything yet today.', '');
  const list = function (status) {
    return tasks.filter(function (t) { return t.status === status; })
      .map(function (t) { return '- ' + t.label.split('. ')[0] + (t.reason ? ' (' + t.reason + ')' : ''); }).join('\n');
  };
  part('Not done', list('Not done'));
  part('Could not do', list('Could not do'));
  const marked = tasks.some(function (t) { return t.status; });
  part('Not marked', marked ? list('') : tasks.length ? 'No tasks were marked today.' : '');
  if (day.working && !day.notes['note:parents']) lines.push('You have not left ' + who + ' a note today.', '');
  if (url) lines.push('Open the page: ' + url);
  return {
    subject: day.baby + '\'s day' + (tasks.length ? ': ' + done + ' of ' + tasks.length + ' tasks done' : ''),
    body: lines.join('\n'),
  };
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
    const ahead = PLAN.indexOf(item) >= 0 && date === daysBefore(now.date, -1);
    if (date !== now.date && !ahead) return true;
    const isNote = item in NOTES;
    if (!isNote && STATUSES.indexOf(status) < 0) throw new Error('Unknown answer.');
    const known = isNote || sheet_('Tasks').getDataRange().getDisplayValues().slice(1)
      .some(function (r) { return r[1].trim() === item; });
    if (!known) throw new Error('This item is no longer on the list.');
    const row = [date, item, isNote ? 'Note' : status, String(reason || '').slice(0, 500), now.time];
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
      rows.push([date, weekday, t.optional ? 'As needed' : kind, s.name, t.label, t.status || 'Not marked', t.reason, t.time]);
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
  ['Settings', 'Tasks', 'Guide', 'Lessons', 'Encourage', 'Allergens', 'Brief', 'German', 'Ideas', 'Signs', 'Answers', 'Observe', 'More', 'Holidays', 'Translations', 'Log'].forEach(function (name) {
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

  const longer = {};
  tables.More.slice(1).forEach(function (r) { if (r[0].trim() && r[1].trim()) longer[r[0].trim()] = r[1].trim(); });
  const rules = {};
  tables.Guide.slice(1).forEach(function (r) {
    const name = r[0].trim();
    if (r[1].trim()) (rules[name] = rules[name] || []).push({ text: fill(r[1].trim()), source: r[2].trim(), more: longer[r[1].trim()] ? fill(longer[r[1].trim()]) : '' });
  });

  // The sign of the week joins the usual signs. It is the same from Monday to Sunday.
  const signs = tables.Signs.slice(1).filter(function (r) { return r[1].trim(); });
  const week = Math.floor((new Date(date + 'T00:00:00Z').getTime() / 864e5 + 3) / 7);
  const turn = signs.filter(function (r) { return !r[0].trim(); });
  const sign = signs.find(function (r) { return r[0].trim() && applies(r[0], date, weekday); }) || turn[week % turn.length];
  if (sign) (rules['German and signs'] = rules['German and signs'] || []).unshift({ text: fill(sign[1].trim()), source: sign[2].trim(), more: '', fresh: true });

  const lesson = pick_(tables.Lessons.slice(1).filter(function (r) { return r[2].trim(); }), date);
  const idea = pick_(tables.German.slice(1).filter(function (r) { return r[1].trim(); }), date);
  const germanText = idea ? fill(idea[1]) : '';
  const lessonText = lesson ? fill(lesson[2]) : '';
  const lessonMore = lesson && lesson[5] ? fill(lesson[5].trim()) : '';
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
      item: item, text: fill(item).split('{lesson}').join(lessonText).split('{german}').join(germanText), link: r[3].trim(),
      label: fill(item).replace(/:? ?\{(lesson|german)\}/, ''), more: item.indexOf('{lesson}') >= 0 ? lessonMore : '',
      optional: /^(as needed|reminder)$/i.test(r[2].trim()), remind: /^reminder$/i.test(r[2].trim()), rules: rules[topic] || [],
      status: s.status, reason: s.reason, time: s.status ? s.time : '',
    });
  });

  const observe = pick_(tables.Observe.slice(1).filter(function (r) { return r[1].trim(); }), date);
  const cheer = pick_(tables.Encourage.slice(1).filter(function (r) { return r[1].trim(); }), date);
  // Parents often write in the evening, so their last message is shown again on the next days.
  const last = function (key, days) {
    const r = tables.Log.slice(1).filter(function (x) {
      return x[1] === key && x[0] < date && x[0] >= daysBefore(date, days) && x[3];
    }).sort(function (a, b) { return a[0] < b[0] ? 1 : -1; })[0];
    return r ? { day: r[0], text: r[3] } : null;
  };
  const onDuty = function (d) { return applies(settings['Caregiver days'] || 'Every day', d, weekday_(d)); };
  const working = onDuty(date);
  let back = ''; // the next day with a list, shown on a day off
  for (let n = 1; n <= 7 && !working && !back; n++) if (onDuty(daysBefore(date, -n))) back = daysBefore(date, -n);
  const notes = {};
  Object.keys(NOTES).forEach(function (k) { notes[k] = saved[k] ? saved[k].reason : ''; });

  return {
    date: date, baby: baby, caregiver: settings['Caregiver name'] || '',
    brief: tables.Brief.slice(1)
      .filter(function (r) { return r[1].trim() && applies(r[0], date, weekday); })
      .map(function (r) { return fill(r[1]); }).concat(repeats_(tables, date, tr)),
    german: germanText, cheer: cheer ? fill(cheer[1]) : '', observe: observe ? fill(observe[1]) : '',
    links: { huckleberry: settings['Huckleberry link'] || '', solidStarts: settings['Solid Starts link'] || '', songs: settings['German songs link'] || '', foods: settings['Solid Starts food pages'] || '' },
    lesson: lesson ? { topic: tr(lesson[1].trim()), text: lessonText, more: lessonMore, source: lesson[3].trim(), link: lesson[4].trim() } : null,
    messages: [last('note:parents', 3), last('note:weekparents', 7)].filter(Boolean),
    allergens: tables.Allergens.slice(1).filter(function (r) { return r[0].trim(); }).map(function (r) {
      return { name: tr(r[0].trim()), words: words_(r[1]), caution: tr(r[2].trim()), known: /^y/i.test(r[3]) };
    }),
    answers: tables.Answers.slice(1).filter(function (r) { return r[0].trim() && r[1].trim(); }).map(function (r) {
      return { q: tr(r[0].trim()), a: fill(r[1].trim()), source: r[2].trim() };
    }),
    tomorrow: (function () {
      const day = { date: daysBefore(date, -1), notes: {} };
      PLAN.forEach(function (k) { day.notes[k] = ''; });
      tables.Log.slice(1).forEach(function (r) { if (r[0] === day.date && PLAN.indexOf(r[1]) >= 0) day.notes[r[1]] = r[3]; });
      return day;
    })(),
    fallback: working ? { 'note:solids': tr(settings['Solids when empty'] || ''), 'note:today': tr(settings['Note when empty'] || '') } : { 'note:solids': '', 'note:today': '' },
    holiday: (function () {
      const r = tables.Holidays.slice(1).find(function (x) { return x[0].trim() && x[2].trim() && applies(x[0], date, weekday); });
      return r ? { emoji: r[1].trim(), text: tr(r[2].trim()) } : null;
    })(),
    ideas: tables.Ideas.slice(1).map(function (r) { return tr(r[0].trim()); }).filter(String),
    working: working, back: back,
    weekly: applies(settings['Weekly check-in day'] || 'Fri', date, weekday),
    notes: notes,
    sections: working ? sections : [], // no list on the caregiver's days off
    errand: (rules['Running an errand during your shift?'] || []).map(function (x) {
      return { text: x.text, words: x.source.toLowerCase().split(',').map(function (w) { return w.trim(); }).filter(String) };
    }),
    guide: Object.keys(rules).filter(function (n) {
      return n !== 'Running an errand during your shift?' && !tables.Tasks.slice(1).some(function (r) { return r[0].trim() === n; }) && !used[n];
    }).map(function (n) { return { name: n, title: fill(n), rules: rules[n] }; }),
    missing: missing,
  };
}
