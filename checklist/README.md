# Daily baby care checklist

A shared checklist that anyone with the link can tick off, with no sign-in. It resets each day. It runs on Google's servers from a Google Sheet, so no computer has to stay on.

## Set up (once, on a computer, about 10 minutes)

1. Go to https://sheets.new and name the Sheet. In **File > Settings**, check the time zone. The list resets at midnight there.
2. Choose **Extensions > Apps Script**. Replace everything in `Code.gs` with this folder's `Code.gs`.
3. Click **+ > HTML**, name it `Index`, and replace everything in it with this folder's `Index.html`. Save.
4. Pick `setup` in the function menu and click **Run**. This also turns on the nightly archive. Google asks for permission and may warn that it has not verified the app. That app is this script. Choose **Advanced**, then **Go to project**, then **Allow**.
5. Choose **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and copy the web app URL.
6. Open the URL in a private window and tick a box to test it. Then send it to the caregiver, who can add it to their home screen.

Anyone who has the URL can see the list and change ticks and notes. Keep addresses, door codes and medical details out of it. Do not share the Sheet itself unless someone should edit the tasks.

The page opens one step at a time, with the full list one tap away. Outings are logged under "Running an errand during your shift?" with a type and a purpose, and are saved in the Archive. "Solids today" and "Note for today" can also be filled in the evening before, with the Tomorrow button. Feedback is on the same page: daily for both sides, plus a weekly check-in. The parents' last message shows at the top of the page on the following days. Everyone with the link can read it.

The food, sleep and milk rules are for a baby under 12 months. Review the Guide and Lessons tabs at her first birthday.

## Change the list

Edit the Sheet, from a phone if you like. Open pages pick up changes within about 30 seconds.

| Tab | What it does |
| --- | --- |
| Settings | Names, app and song links, what to show when the solids or note box is left empty, the Solid Starts food page address, the weekly check-in day, and the caregiver's work days. On other days the page says the caregiver is off and shows no list, and the day does not count in Trends. `Evening email time` is when the parents get the day's summary (`7 PM`, or `off`), and `Evening email to` takes other addresses, with commas; empty means the Sheet's owner |
| Tasks | `Section` is the part of the day, and the page opens the first unfinished part. A section named `All day` holds the habits that go on all day, set to `Reminder`. `Days` is `Every day`, `As needed`, `Reminder` (shown without a tick box, for habits), or a list such as `Mon, Wed, Fri`. `Link` is optional |
| Brief | Reminders at the top, by weekday (`Tue`), yearly date (`12-06`) or exact date (`2027-01-15`) |
| German | Ideas with an empty `When` rotate daily. A date there wins over the rotation |
| Lessons | One short lesson a day. Works like German: empty `When` rotates. `Why and how` is the longer text that opens under the lesson |
| Guide | Rules by topic. A task that starts with the topic and a colon, such as `Meals: ...`, shows them under it. The topic `Running an errand during your shift?` holds tips for the errand box: its third column lists the words, with commas, that make the tip show when they are typed as the place. Other topics, such as the family's approach, show above the task list |
| Encourage | One short message a day at the top of the page |
| Log | Answers from the last week. Leave it alone |
| Archive | Every past day: each task, its status, the reason and the time. Filter it to look back |
| Daily | Share of tasks done each day, with a chart |
| Translations | German for every text, for the English/Deutsch switch on the page. New texts are machine translated and added here; correct them as you like |
| Answers | Questions and short answers for the Help box. Add your own rows |
| Observe | One question a day about what the baby did. The answer is saved in the Archive as "Observed today" |
| More | A longer "Learn more" text for any rule, matched by the rule's exact wording |
| Holidays | A greeting and an emoji shown on special days. Add your own dates, such as birthdays |
| Signs | One new baby sign a week, shown above the usual signs. An empty `When` rotates every Monday |
| Ideas | Purposes offered when an outing is for her development |
| Allergens | Words that mark an allergen, and the caution shown as soon as that food is typed. A logged allergen is asked for again on the next two days. Write Yes under `Eaten before` once she has had it safely |
| Foods | How many days each food was eaten in the last 30 days |
| Trends | Each task over the last 7 and 30 days, most often missed first |

Archive, Daily and Trends update each night at about 1 a.m. Days when nobody used the list are skipped. "Not marked" means nobody answered that task.

The evening email goes out within the hour after the time in Settings, on the caregiver's work days. Run `testEmail` to see one now. When you add it to an older copy, paste the new `Code.gs`, run `setup` and allow the new permission before you deploy the new version.

`{baby}` becomes the name in Settings. If you change the code later, use **Deploy > Manage deployments > Edit > New version** to keep the same URL.

`python3 preview.py out.html` builds a preview that needs no Google account.
