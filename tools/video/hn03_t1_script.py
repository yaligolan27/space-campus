"""Space engineering course, chapter 3, topic 1 video, "how much power, and when there is Sun", second version (2026-12-23).
Built by METHOD.md: three questions, time to think before each answer, one worked example each, and a recall at the end.
Whoever knows the material can watch it and go straight to the quiz; whoever does not should understand the topic from it alone.

Numbers follow content/topic-01.html and sims/topic-01.js: camera 200 W at 15% (30 W on average), attitude control 60 W always;
average 200 W, 240 W with 20% margin; solar constant 1,361 W/m2 (5.7 times 240); orbit 98.6 minutes, up to 35 of shadow;
240 W x 35 min = 140 Wh; geostationary: about 90 shadows a year, up to about 70 minutes; transmitter 150 W at 10% = 15 W.
Left to the text: the inverse square law and the planets, the beta angle, the dawn-dusk orbit, the peak and the schedule.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "How much electricity does a satellite need? And what does it do when there is no |Sun?",
    "כמה חשמל לוויין צריך? ומה הוא עושה כשאין |שמש?", hold=0.9)
row(R, "s2", "We will answer with three questions. Before each answer, you get a few seconds to |think.",
    "נענה בשלוש שאלות. לפני כל תשובה יש כמה שניות |לחשוב.", hold=0.9)

row(R, "a1", "First question. A small lamp of |ten watts is on for a whole day. A heater of |two hundred watts is on for one hour.",
    "שאלה ראשונה. מנורה קטנה של |10 ואט דולקת יממה שלמה. תנור של |200 ואט עובד שעה אחת.",
    say="שאלה ראשונה. מנורה קטנה של |עשרה ואט דולקת יממה שלמה. תנור של |מאתיים ואט עובד שעה אחת.", hold=0.6)
row(R, "a2", "Which one uses |more electricity?", "מי מהם צורך |יותר חשמל?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "To answer, we need two words that are easy to mix up: |power, and |energy.",
    "כדי לענות צריך שתי מילים שקל לבלבל ביניהן: |הספק, |ואנרגיה.", hold=0.6)
row(R, "a4", "|Power is how fast we use electricity. Think of the flow from a tap. We measure it in |watts.",
    "|הספק הוא הקצב שבו משתמשים בחשמל. חשבו על הזרימה בברז. מודדים אותו |בוואט.", hold=1.5)
row(R, "a5", "|Energy is how much we used in total. Think of the water that collected in the bucket. We measure it in |watt-hours.",
    "|אנרגיה היא הכמות הכוללת. חשבו על המים שהצטברו בדלי. מודדים אותה |בוואט-שעה.", hold=1.5)
row(R, "a6", "So energy is power, |times time.", "כלומר, אנרגיה היא הספק |כפול זמן.", hold=1.7)
row(R, "a7", "The lamp: ten watts, times twenty-four hours. That is |two hundred and forty watt-hours.",
    "המנורה: 10 ואט כפול 24 שעות. יחד |240 ואט-שעה.",
    say="המנורה: עשרה ואט כפול עשרים וארבע שעות. יחד |מאתיים וארבעים ואט-שעה.", hold=1.1)
row(R, "a8", "The heater: two hundred watts, times one hour. Only |two hundred.",
    "התנור: 200 ואט כפול שעה אחת. רק |200.", say="התנור: מאתיים ואט כפול שעה אחת. רק |מאתיים.", hold=1.1)
row(R, "a9", "The small lamp used more, because |time counts too.",
    "המנורה הקטנה צרכה יותר, כי גם |הזמן נחשב.", hold=2.4)

row(R, "b1", "Second question. Here are two devices of our satellite. The camera takes |two hundred watts, but it works only |fifteen percent of the time.",
    "שאלה שנייה. הנה שני מכשירים בלוויין שלנו. המצלמה צורכת |200 ואט, אבל עובדת רק |15% מהזמן.",
    say="שאלה שנייה. הנה שני מכשירים בלוויין שלנו. המצלמה צורכת |מאתיים ואט, אבל עובדת רק |חמישה עשר אחוז מהזמן.", hold=0.7)
row(R, "b2", "The attitude control, which keeps the satellite pointed, takes only |sixty. But it |never stops.",
    "בקרת המצב, ששומרת על הכיוון של הלוויין, צורכת רק |60. אבל היא |לא נחה לרגע.",
    say="בקרת המצב, ששומרת על הכיוון של הלוויין, צורכת רק |שישים. אבל היא |לא נחה לרגע.", hold=0.6)
row(R, "b3", "Over a whole orbit, which one uses |more?", "בהקפה שלמה, מי משתיהן צורכת |יותר?", hold=0.2)
think(R, "BQ", 7)
row(R, "b4", "It is the same idea, power times time. Two hundred, times fifteen percent: on average, the camera costs only |thirty watts.",
    "זה אותו רעיון, הספק כפול זמן. 200 כפול 15%: בממוצע המצלמה עולה רק |30 ואט.",
    say="זה אותו רעיון, הספק כפול זמן. מאתיים כפול חמישה עשר אחוז: בממוצע המצלמה עולה רק |שלושים ואט.", hold=1.3)
row(R, "b5", "The attitude control stays at sixty. That is |twice the camera.",
    "בקרת המצב נשארת 60. זה |פי שניים מהמצלמה.", say="בקרת המצב נשארת שישים. זה |פי שניים מהמצלמה.", hold=1.2)
row(R, "b6", "The part of the time in which a device works is called its |duty cycle.",
    "החלק מהזמן שבו מכשיר עובד נקרא |מקדם פעולה.", hold=1.6)
row(R, "b7", "Now we do the same for all |seven devices, and add them up. The average is |two hundred watts.",
    "עכשיו עושים אותו דבר לכל |שבעת המכשירים, ומחברים. הממוצע הוא |200 ואט.",
    say="עכשיו עושים אותו דבר לכל |שבעת המכשירים, ומחברים. הממוצע הוא |מאתיים ואט.", hold=2.4)
row(R, "b8", "First estimates almost always grow. So we add a |margin of twenty percent, and design for |two hundred and forty.",
    "הערכות ראשונות כמעט תמיד גדלות. לכן מוסיפים |מרווח של 20%, ומתכננים לפי |240 ואט.",
    say="הערכות ראשונות כמעט תמיד גדלות. לכן מוסיפים |מרווח של עשרים אחוז, ומתכננים לפי |מאתיים וארבעים ואט.", hold=1.5)
row(R, "b9", "This is the |power budget. Every other part of the power system is sized by it.",
    "זה |תקציב ההספק. לפיו קובעים את הגודל של כל חלק אחר במערכת החשמל.", hold=2.2)

row(R, "c1", "Third question. Near the Earth, one square meter that faces the Sun receives |one thousand three hundred and sixty-one watts of light.",
    "שאלה שלישית. ליד כדור הארץ, מטר רבוע אחד שפונה לשמש מקבל |1,361 ואט של אור.",
    say="שאלה שלישית. ליד כדור הארץ, מטר רבוע אחד שפונה לשמש מקבל |אלף שלוש מאות שישים ואחד ואט של אור.", hold=0.7)
row(R, "c2", "That is more than five times what we need. So why does the satellite also carry a |battery?",
    "זה יותר מפי חמישה ממה שצריך. אז למה הלוויין נושא גם |סוללה?", hold=0.2)
think(R, "CQ", 7)
row(R, "d1", "Because of the |shadow of the Earth. A low satellite flies through it on almost every orbit.",
    "בגלל |הצל של כדור הארץ. לוויין נמוך עובר בו כמעט בכל הקפה.", hold=1.2)
row(R, "d2", "One orbit takes ninety-nine minutes. Up to |thirty-five of them are dark. That is about a |third.",
    "הקפה אחת נמשכת 99 דקות. עד |35 מהן בחושך. זה בערך |שליש.",
    say="הקפה אחת נמשכת תשעים ותשע דקות. עד |שלושים וחמש מהן בחושך. זה בערך |שליש.", hold=1.5)
row(R, "d3", "So how much energy must wait in the battery? Two hundred and forty watts, for |thirty-five minutes.",
    "אז כמה אנרגיה צריכה לחכות בסוללה? 240 ואט, במשך |35 דקות.",
    say="אז כמה אנרגיה צריכה לחכות בסוללה? מאתיים וארבעים ואט, במשך |שלושים וחמש דקות.", hold=0.2)
think(R, "DQ", 7)
row(R, "d4", "Thirty-five minutes are a bit more than half an hour, so: |one hundred and forty watt-hours. And on the next orbit, |again.",
    "35 דקות הן קצת יותר מחצי שעה, ולכן: |140 ואט-שעה. ובהקפה הבאה, |שוב.",
    say="שלושים וחמש דקות הן קצת יותר מחצי שעה, ולכן: |מאה וארבעים ואט-שעה. ובהקפה הבאה, |שוב.", hold=1.8)
row(R, "d5", "Far away, in |geostationary orbit, the shadow is rare: about ninety times a year. But it can last |seventy minutes.",
    "רחוק יותר, במסלול |הגאוסטציונרי, הצל נדיר: כ-90 פעמים בשנה. אבל הוא יכול להימשך |70 דקות.",
    say="רחוק יותר, במסלול |הגאוסטציונרי, הצל נדיר: כתשעים פעמים בשנה. אבל הוא יכול להימשך |שבעים דקות.", hold=1.5)
row(R, "d6", "So a power system needs a |source for the light, and |storage for the dark.",
    "לכן מערכת חשמל צריכה |מקור לזמן האור, |ואגירה לזמן החושך.", hold=2.4)

row(R, "e1", "Now you, without looking back. A battery holds eight hundred. |Watts, or watt-hours?",
    "עכשיו תורכם, בלי להסתכל אחורה. בסוללה יש 800. |ואט או ואט-שעה?",
    say="עכשיו תורכם, בלי להסתכל אחורה. בסוללה יש שמונה מאות. |ואט או ואט-שעה?", hold=0.1)
think(R, "EQ", 4)
row(R, "e2", "|Watt-hours. It is an amount.", "|ואט-שעה. זו כמות.", hold=1.5)
row(R, "f1", "A transmitter of one hundred and fifty watts works ten percent of the time. What does it |add to the average?",
    "משדר של 150 ואט עובד 10% מהזמן. כמה הוא |מוסיף לממוצע?",
    say="משדר של מאה וחמישים ואט עובד עשרה אחוזים מהזמן. כמה הוא |מוסיף לממוצע?", hold=0.1)
think(R, "FQ", 5)
row(R, "f2", "|Fifteen watts.", "|15 ואט.", say="|חמישה עשר ואט.", hold=1.8)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))
