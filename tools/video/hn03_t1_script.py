"""Space engineering course, chapter 3, topic 1 summary video, "how much power, and when there is Sun" (2026-12-23). It sits at
the top of the topic page: whoever knows the material can watch it and go straight to the quiz.

Numbers follow content/topic-01.html and sims/topic-01.js: computer 40 W, attitude control 60, receiver 10, power system 15,
always on (125 W); heating 50 W at 60%, camera 200 W at 15%, transmitter 150 W at 10%; average 200 W, 240 W with 20% margin,
525 W with everything on. Solar constant 1,361 W/m2; Mars 590, Jupiter 50, Neptune 1.5. Orbit 98.6 minutes, 35 of shadow at
beta 0 (a cylinder shadow, 700 km), 16 at beta 60. Geostationary: about 90 shadows a year, up to about 70 minutes.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic one in brief: how much electricity does a satellite use, and how long is it without the |Sun?",
    "סיכום נושא 1: כמה חשמל לוויין צורך, וכמה זמן הוא נשאר בלי |שמש?", hold=0.3)
row(R, "a1", "Two words that are easy to mix up. |Power is a rate, in watts. |Energy is an amount, in watt-hours.",
    "שתי מילים שקל לבלבל ביניהן. |הספק הוא קצב, בוואט. |אנרגיה היא כמות, בוואט-שעה.")
row(R, "a2", "Think of a tap and a bucket. Power is the |flow from the tap. Energy is the |water in the bucket.",
    "חשבו על ברז ועל דלי. ההספק הוא |הזרימה בברז. האנרגיה היא |המים שבדלי.")
row(R, "a3", "A sixty-watt device that runs for |one hour uses sixty watt-hours. In |ten minutes, only ten.",
    "מכשיר של 60 ואט שעובד |שעה צורך 60 ואט-שעה. |בעשר דקות, רק 10.")
row(R, "a4", "A solar panel is a tap, so we measure it in |watts. A battery is a bucket, so we measure it in |watt-hours.",
    "לוח סולרי הוא ברז, ולכן מודדים אותו |בוואט. סוללה היא דלי, ולכן מודדים אותה |בוואט-שעה.")
row(R, "a5", "Power itself is a product: |current, times |voltage. Two amperes at twenty-eight volts are |fifty-six watts.",
    "ההספק עצמו הוא מכפלה: |זרם כפול |מתח. שני אמפר ב-28 וולט הם |56 ואט.", hold=0.3)
row(R, "b1", "Now our satellite. It has |seven devices. The computer, the attitude control, the receiver and the power system |always run.",
    "עכשיו הלוויין שלנו. יש בו |שבעה מכשירים. המחשב, בקרת המצב, המקלט ומערכת החשמל |עובדים תמיד.")
row(R, "b2", "Together they take |one hundred and twenty-five watts.",
    "יחד הם צורכים |125 ואט.")
row(R, "b3", "The |camera takes two hundred, more than any other device. But it works only |fifteen percent of the orbit.",
    "|המצלמה צורכת 200, יותר מכל מכשיר אחר. אבל היא עובדת רק |15% מההקפה.")
row(R, "b4", "That share is the |duty cycle. So on average, the camera costs just |thirty watts.",
    "החלק הזה הוא |מקדם הפעולה. לכן בממוצע המצלמה עולה רק |30 ואט.")
row(R, "b5", "Add the heater and the transmitter the same way, and the |average is two hundred watts. This table is the |power budget.",
    "מוסיפים כך גם את החימום ואת המשדר, |והממוצע הוא 200 ואט. הטבלה הזאת היא |תקציב ההספק.")
row(R, "b6", "Early estimates almost always grow. So we add a |margin of twenty percent, and design for |two hundred and forty.",
    "הערכות ראשונות כמעט תמיד גדלות. לכן מוסיפים |מרווח של 20%, ומתכננים לפי |240 ואט.")
row(R, "b7", "And if everything runs |at once? Five hundred and twenty-five. So we keep a |schedule: never photograph and transmit at the same moment.",
    "ואם הכול דולק |יחד? 525 ואט. לכן יש |סדר יום: לא מצלמים ומשדרים באותו רגע.", hold=0.3)
row(R, "c1", "Where does it all come from? Near the Earth, every square meter that faces the Sun receives |one thousand three hundred and sixty-one watts of light.",
    "מאיפה זה בא? ליד כדור הארץ, כל מטר רבוע שפונה לשמש מקבל |1,361 ואט של אור.")
row(R, "c2", "This is the |solar constant. Farther out, the light spreads, by the |inverse square law.",
    "זה |קבוע השמש. רחוק יותר האור מתפשט, לפי |חוק הריבוע ההפוך.")
row(R, "c3", "At |Mars, less than half. At |Jupiter, fifty watts. At |Neptune, one and a half: a small night light.",
    "ליד |מאדים, פחות מחצי. ליד |צדק, 50 ואט. ליד |נפטון, ואט וחצי: נורת לילה קטנה.", hold=0.3)
row(R, "d1", "Around the Earth the problem is different: the |shadow. A low satellite crosses it on almost |every orbit.",
    "סביב כדור הארץ הבעיה אחרת: |הצל. לוויין נמוך חוצה אותו כמעט |בכל הקפה.")
row(R, "d2", "Our orbit takes ninety-nine minutes. Up to |thirty-five of them are dark. |Sixty-three are left for sunlight.",
    "ההקפה שלנו נמשכת 99 דקות. עד |35 מהן בחושך. נשארות |63 דקות של אור.")
row(R, "d3", "How long the shadow lasts depends on the |beta angle, between the Sun and the plane of the orbit. As it |grows, the shadow gets shorter.",
    "אורך הצל תלוי |בזווית בטא, בין השמש לבין מישור המסלול. ככל שהיא |גדלה, הצל מתקצר.")
row(R, "d4", "An orbit that |rides the line between day and night has almost no shadow. Radar satellites like it. Our camera doesn't: there, every field lies in |long shadows.",
    "במסלול |שרוכב על הגבול בין יום ללילה כמעט אין צל. לווייני מכ״ם אוהבים אותו. המצלמה שלנו לא: שם כל שדה מוצף |בצללים ארוכים.")
row(R, "d5", "In |geostationary orbit it is the opposite: only about ninety shadows a year, but each one lasts up to |seventy minutes.",
    "במסלול |הגאוסטציונרי המצב הפוך: רק כ-90 צללים בשנה, אבל כל אחד נמשך עד |70 דקות.", hold=0.3)
row(R, "e1", "That is why almost every satellite has the same four parts. A |source. |Storage for the dark. |Regulation that keeps it steady. And |distribution to every device.",
    "לכן כמעט בכל לוויין יש אותם ארבעה חלקים. |מקור. |אגירה לחושך. |ויסות שמייצב. |וחלוקה לכל מכשיר.", hold=0.3)
row(R, "f1", "Three things to remember. |Power is a rate, in watts. Energy is an amount, in watt-hours.",
    "שלושה דברים לזכור. |הספק הוא קצב, בוואט. אנרגיה היא כמות, בוואט-שעה.")
row(R, "f2", "A |power budget adds up power times duty cycle, plus a margin. For us, two hundred and forty watts.",
    "|תקציב הספק הוא סכום של הספק כפול מקדם פעולה, ועוד מרווח. אצלנו: 240 ואט.")
row(R, "f3", "And in low orbit, about a |third of the time is dark.",
    "ובמסלול נמוך, כשליש |מהזמן חשוך.", hold=0.5)
row(R, "g1", "If all this is clear, the |quiz is at the bottom of the page. To go |deeper, just keep reading.",
    "אם הכול ברור, |הבוחן מחכה בתחתית העמוד. כדי |להעמיק, פשוט ממשיכים לקרוא.", hold=1.6)
globals().update(finish(R))
