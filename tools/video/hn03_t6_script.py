"""Space engineering course, chapter 3, topic 6 video, "one system", second version (2026-12-23). Built by METHOD.md.

Numbers follow content/topic-06.html and sims/topic-06.js: battery full after 44 of 63 minutes on day one; 1,000 W: 36 A and
64 W lost at 28 V, 10 A and 5 W at 100 V in the example cable (3.6 squared is 13); ours loses about 2% at 28 V. Two batteries of
half the size each: after one fails, the other gives 156 of 400 Wh, about 40% each time instead of 20%. The whole system: 240 W,
2 m2, 800 Wh, 28 V.
Left to the text: the current limiter, the cable's mass, the map of the sources.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "We have panels, a battery and devices. Now we have to connect them into |one system.",
    "יש לנו לוחות, סוללה ומכשירים. עכשיו צריך לחבר אותם |למערכת אחת.", hold=0.9)
row(R, "s2", "Three questions: what to do with |too much power, how to |carry it, and what happens when something |breaks.",
    "שלוש שאלות: מה עושים עם |יותר מדי חשמל, איך |מעבירים אותו, ומה קורה כשמשהו |מתקלקל.", hold=0.9)

row(R, "a1", "First question. It is the first day in orbit, and the panels are new. After |forty-four minutes in the Sun, the battery is |full.",
    "שאלה ראשונה. זה היום הראשון במסלול, והלוחות חדשים. אחרי |44 דקות בשמש הסוללה |מלאה.",
    say="שאלה ראשונה. זה היום הראשון במסלול, והלוחות חדשים. אחרי |ארבעים וארבע דקות בשמש הסוללה |מלאה.", hold=0.7)
row(R, "a2", "The Sun will shine for |nineteen more minutes. Where can the extra power |go?",
    "השמש תאיר עוד |19 דקות. לאן החשמל העודף יכול |ללכת?",
    say="השמש תאיר עוד |תשע עשרה דקות. לאן החשמל העודף יכול |ללכת?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "Not into the battery. Pushing more charge into a full battery |damages it.",
    "לא לסוללה. מי שממשיך לטעון סוללה מלאה |פוגע בה.", hold=1.2)
row(R, "a4", "So we add a |regulator. It opens a side path, and turns the extra power into |heat, that goes out to space.",
    "לכן מוסיפים |מווסת. הוא פותח נתיב צדדי, והופך את העודף |לחום, שיוצא לחלל.", hold=1.4)
row(R, "a5", "There is also a smarter kind. It moves the panel away from its best point, and takes |only what we need. But it is one more device that can |fail.",
    "יש גם סוג חכם יותר. הוא מרחיק את הלוח מהנקודה הטובה שלו, ולוקח |רק כמה שצריך. אבל זה עוד מכשיר שיכול |להתקלקל.", hold=1.4)
row(R, "a6", "Either way, the rule is the same. The extra power must always have |somewhere to go.",
    "בכל מקרה הכלל הוא אותו כלל. לעודף תמיד חייב להיות |לאן ללכת.", hold=2.2)

row(R, "b1", "Second question. One thousand watts go through a cable. At |twenty-eight volts, the current is thirty-six amperes. At |one hundred volts, only ten.",
    "שאלה שנייה. 1,000 ואט עוברים בכבל. ב-|28 וולט הזרם הוא 36 אמפר. ב-|100 וולט, רק 10.",
    say="שאלה שנייה. אלף ואט עוברים בכבל. |בעשרים ושמונה וולט הזרם הוא שלושים ושישה אמפר. |במאה וולט, רק עשרה.", hold=0.8)
row(R, "b2", "The current heats the cable, and this heat is |lost power. In which case do we lose more, and |how much more?",
    "הזרם מחמם את הכבל, והחום הזה הוא |הספק אבוד. באיזה מקרה מאבדים יותר, |ופי כמה?", hold=0.2)
think(R, "BQ", 7)
row(R, "b3", "At twenty-eight volts, we lose |sixty-four watts. At one hundred, only |five.",
    "ב-28 וולט מאבדים |64 ואט. ב-100, רק |5.",
    say="בעשרים ושמונה וולט מאבדים |שישים וארבעה ואט. במאה, רק |חמישה.", hold=1.2)
row(R, "b4", "The current is about |three and a half times larger. But the loss grows with the |square of the current, so it is almost |thirteen times larger.",
    "הזרם גדול |פי שלושה וחצי בערך. אבל ההפסד גדל לפי |ריבוע הזרם, ולכן הוא גדול כמעט |פי 13.",
    say="הזרם גדול |פי שלושה וחצי בערך. אבל ההפסד גדל לפי |ריבוע הזרם, ולכן הוא גדול כמעט |פי שלושה עשר.", hold=1.6)
row(R, "b5", "So large satellites use a |high voltage. Ours is small. At twenty-eight volts it loses only about |two percent, and that is good enough.",
    "לכן לוויינים גדולים עובדים |במתח גבוה. שלנו קטן. ב-28 וולט הוא מאבד רק |כ-2%, וזה מספיק טוב.",
    say="לכן לוויינים גדולים עובדים |במתח גבוה. שלנו קטן. בעשרים ושמונה וולט הוא מאבד רק |כשני אחוזים, וזה מספיק טוב.", hold=2.2)

row(R, "c1", "Third question. There is no technician in orbit, so the important parts come in |pairs. Our battery is really |two halves, of four hundred watt-hours each.",
    "שאלה שלישית. אין טכנאי במסלול, ולכן החלקים החשובים מגיעים |בזוגות. הסוללה שלנו היא בעצם |שני חצאים, 400 ואט-שעה כל אחד.",
    say="שאלה שלישית. אין טכנאי במסלול, ולכן החלקים החשובים מגיעים |בזוגות. הסוללה שלנו היא בעצם |שני חצאים, ארבע מאות ואט-שעה כל אחד.", hold=0.8)
row(R, "c2", "One night takes one hundred and fifty-six. Now one half |fails. Can the satellite |go on?",
    "לילה אחד לוקח 156. עכשיו חצי אחד |מתקלקל. הלוויין יכול |להמשיך?",
    say="לילה אחד לוקח מאה חמישים ושש. עכשיו חצי אחד |מתקלקל. הלוויין יכול |להמשיך?", hold=0.2)
think(R, "CQ", 7)
row(R, "c3", "Yes. The other half can carry the night |alone.", "כן. החצי השני מספיק ללילה |לבד.", hold=1.0)
row(R, "c4", "But now it empties about |forty percent each time, and not twenty. So it will |wear out sooner.",
    "אבל עכשיו הוא מתרוקן |בכ-40% בכל פעם, ולא ב-20%. לכן הוא |יישחק מוקדם יותר.",
    say="אבל עכשיו הוא מתרוקן |בכארבעים אחוז בכל פעם, ולא בעשרים. לכן הוא |יישחק מוקדם יותר.", hold=1.5)
row(R, "c5", "This is the rule of the whole system. No |single failure may end the mission.",
    "זה הכלל של כל המערכת. שום |תקלה בודדת לא תסיים את המשימה.", hold=2.2)
row(R, "c6", "And if things get really bad, the satellite enters |safe mode. It turns to the Sun, switches off what it can, and |waits for commands.",
    "ואם המצב באמת גרוע, הלוויין נכנס |למצב בטוח. הוא פונה לשמש, מכבה את מה שאפשר, |ומחכה לפקודות.", hold=1.6)
row(R, "d1", "And here is the system that we designed in this chapter. A budget of |two hundred and forty watts. |Two square meters of panels. |Eight hundred watt-hours. And a line of |twenty-eight volts.",
    "וזו המערכת שתכננו בפרק הזה. תקציב של |240 ואט. |שני מטרים רבועים של לוחות. |800 ואט-שעה. ופס חשמל של |28 וולט.",
    say="וזו המערכת שתכננו בפרק הזה. תקציב של |מאתיים וארבעים ואט. |שני מטרים רבועים של לוחות. |שמונה מאות ואט-שעה. ופס חשמל של |עשרים ושמונה וולט.", hold=2.4)

row(R, "e1", "Now you, without looking back. The same cable, the same power, and |twice the voltage. What happens to the loss?",
    "עכשיו תורכם, בלי להסתכל אחורה. אותו כבל, אותו הספק, |ומתח כפול. מה קורה להפסד?", hold=0.1)
think(R, "EQ", 6)
row(R, "e2", "It is |four times smaller. Half the current, squared.", "הוא קטן |פי ארבעה. חצי מהזרם, בריבוע.", hold=1.8)
row(R, "f1", "A satellite enters safe mode. What does it do |first?", "לוויין נכנס למצב בטוח. מה הוא עושה |קודם?", hold=0.1)
think(R, "FQ", 4)
row(R, "f2", "It |turns to the Sun.", "הוא |פונה לשמש.", hold=1.6)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))
