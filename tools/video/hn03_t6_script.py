"""Space engineering course, chapter 3, topic 6 summary video, "one system, and choosing a source" (2026-12-23). See hn03_t1.

Numbers follow content/topic-06.html and sims/topic-06.js: battery full after 44 of 63 minutes on day one; peak power tracking
costs about 5%; 1,000 W: 36 A and 64 W lost at 28 V, 10 A and 5 W at 100 V in the example cable; small satellites 28 V,
communications satellites 50 or 100 V, space station panels 160 V; ours: 525 W, 18.75 A, 10.5 W, 2%. Current limiter within
milliseconds. 240 W, 487 W in sunlight, 2 m2, 800 Wh, 28 V; a 400 W Hall thruster needs 3.7 m2.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic six in brief: panels, a battery and devices. Who |manages them, and what happens when something breaks?",
    "סיכום נושא 6: לוחות, סוללה ומכשירים. מי |מנהל אותם, ומה קורה כשמשהו נשבר?", hold=0.3)
row(R, "a1", "On day one, our panels make |too much power. The battery is full after |forty-four minutes, and there are nineteen more minutes of |Sun.",
    "ביום הראשון הלוחות שלנו נותנים |יותר מדי. הסוללה מתמלאת אחרי |44 דקות, ונשארות עוד 19 דקות של |שמש.")
row(R, "a2", "That extra power must go |somewhere. If it goes into a full battery, it |damages it.",
    "החשמל העודף חייב ללכת |לאנשהו. אם הוא נכנס לסוללה מלאה, הוא |פוגע בה.")
row(R, "a3", "So between them we put a |regulator. There are two kinds.",
    "לכן שמים ביניהם |מווסת. יש שני סוגים.", hold=0.2)
row(R, "a4", "The simple one, a |shunt, opens a side path, and turns the extra power into |heat, that is sent out to space.",
    "הפשוט, |מווסת מקבילי, פותח נתיב צדדי, והופך את העודף |לחום שנפלט לחלל.")
row(R, "a5", "The clever one, |peak power tracking, takes from the panel |only what is needed. But it is one more device that can fail, and it costs about |five percent.",
    "המתוחכם, |מעקב אחר נקודת ההספק, לוקח מהלוח |רק כמה שצריך. אבל זה עוד מכשיר שיכול להתקלקל, והוא עולה |כ-5%.")
row(R, "a6", "Our light is steady, and the mission is long. So we choose the |simple one.",
    "אצלנו האור קבוע והמשימה ארוכה. לכן בוחרים |בפשוט.", hold=0.3)
row(R, "b1", "Next: which |voltage? All the devices share one pair of wires, the |power bus.",
    "השאלה הבאה: איזה |מתח? כל המכשירים מחוברים לאותו זוג חוטים, |פס החשמל.")
row(R, "b2", "The same power can be a |large current at a low voltage, or a |small current at a high voltage. And the wire's loss grows with the |square of the current.",
    "אותו הספק יכול לעבור |בזרם גדול ובמתח נמוך, או |בזרם קטן ובמתח גבוה. וההפסד בחוט גדל עם |ריבוע הזרם.")
row(R, "b3", "Send one thousand watts at |twenty-eight volts, and this wire loses |sixty-four. At |one hundred volts, only |five.",
    "מעבירים 1,000 ואט ב-|28 וולט, ובחוט הזה אובדים |64. ב-|100 וולט, רק |5.")
row(R, "b4", "So small satellites use |twenty-eight volts, and large communications satellites |fifty or one hundred.",
    "לכן לוויינים קטנים עובדים ב-|28 וולט, ולווייני תקשורת גדולים ב-|50 או ב-100.")
row(R, "b5", "Ours is small. At twenty-eight volts, it loses about |two percent. Good enough.",
    "שלנו קטן. ב-28 וולט אובדים |כ-2%. זה מספיק טוב.", hold=0.3)
row(R, "c1", "And when something |breaks? There is no technician in orbit. So we follow one rule: no |single failure may end the mission.",
    "ומה אם משהו |נשבר? אין טכנאי במסלול. לכן יש כלל אחד: שום |תקלה בודדת לא תסיים את המשימה.")
row(R, "c2", "A |short circuit in the camera could pull down the voltage of the |whole satellite. A |current limiter cuts the camera off, within thousandths of a second.",
    "|קצר במצלמה יכול להפיל את המתח של |כל הלוויין. |מגביל זרם מנתק אותה בתוך אלפיות שנייה.")
row(R, "c3", "The important parts come in |pairs: two wings, two batteries, two regulators. If |one battery fails, the other keeps going alone.",
    "החלקים החשובים מגיעים |בזוגות: שתי כנפיים, שתי סוללות, שני מווסתים. אם |סוללה אחת מתקלקלת, השנייה ממשיכה לבד.")
row(R, "c4", "And if a |whole wing is lost, the satellite enters |safe mode. It turns to the Sun, switches off all that it can live without, and |waits for commands.",
    "ואם אובדת |כנף שלמה, הלוויין נכנס |למצב בטוח. הוא פונה לשמש, מכבה את מה שאפשר לחיות בלעדיו, |ומחכה לפקודות.", hold=0.3)
row(R, "d1", "Now we can answer the question of the chapter: which |source? Ask three things. |How much power? For |how long? And |how far from the Sun?",
    "עכשיו אפשר לענות על השאלה של הפרק: איזה |מקור? שואלים שלוש שאלות. |כמה הספק? |לכמה זמן? |וכמה רחוק מהשמש?")
row(R, "d2", "Minutes, like a launcher: a |battery. Days, with a crew: a |fuel cell. Years, near the Sun: |panels. Years, far away: |nuclear heat.",
    "דקות, כמו משגר: |סוללה. ימים, עם צוות: |תא דלק. שנים, ליד השמש: |לוחות. שנים, רחוק: |חום גרעיני.", hold=0.4)
row(R, "e1", "And our satellite? It needs |two hundred and forty watts. |Two square meters of panels, on a wing that turns.",
    "והלוויין שלנו? הוא צריך |240 ואט. |שני מטרים רבועים של לוחות, על כנף שמסתובבת.")
row(R, "e2", "A battery of |eight hundred watt-hours, for thirty-seven thousand shadows. A bus of |twenty-eight volts.",
    "סוללה של |800 ואט-שעה, ל-37,000 צללים. ופס של |28 וולט.")
row(R, "e3", "And the |electric thruster from chapter two? It would need almost |twice the panels. In systems engineering, every choice |reaches the others.",
    "ומה עם |המנוע החשמלי מפרק 2? הוא היה דורש כמעט |כפול לוחות. בהנדסת מערכת כל החלטה |משפיעה על האחרות.", hold=0.4)
row(R, "f1", "Three things to remember. |Extra power must go somewhere, and a regulator decides where.",
    "שלושה דברים לזכור. |עודף חשמל חייב ללכת לאנשהו, ומווסת מחליט לאן.")
row(R, "f2", "A higher |voltage means less loss, because the loss follows the square of the current.",
    "|מתח גבוה יותר פירושו פחות הפסד, כי ההפסד הולך לפי ריבוע הזרם.")
row(R, "f3", "And choose a |source by power, time and distance. Then make sure that no single failure can end the mission.",
    "ובוחרים |מקור לפי הספק, זמן ומרחק. ואז דואגים ששום תקלה בודדת לא תסיים את המשימה.", hold=0.5)
row(R, "g1", "The |quiz is at the bottom of the page. After it, in the chapter summary, the customer |asks for a change. And you will design the answer.",
    "|הבוחן מחכה בתחתית העמוד. אחריו, בסיכום הפרק, הלקוח |מבקש שינוי. את התשובה מתכננים אתם.", hold=1.6)
globals().update(finish(R))
