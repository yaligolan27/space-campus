"""Space engineering course, chapter 3, topic 4 video, "the battery", second version (2026-12-23). Built by METHOD.md.

Numbers follow content/topic-04.html and sims/topic-04.js: 240 W x 35 min = 140 Wh; a good laptop battery holds about 70 Wh;
almost 15 shadows a day, 37,000 cycles in 7 years; 80% depth of discharge = about 1,500 cycles, 20% = 37,000. 140/0.9 = 156,
x 5 = 780, so 800 Wh, about 6 kg (130 Wh/kg). +10 W load: dark after about three days.
Left to the text: nickel-hydrogen, the geostationary case, the depth of 50%.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "Our satellite will pass through thirty-seven thousand nights. What kind of battery can |survive that?",
    "הלוויין שלנו יעבור 37,000 לילות. איזו סוללה יכולה |לשרוד את זה?",
    say="הלוויין שלנו יעבור שלושים ושבעה אלף לילות. איזו סוללה יכולה |לשרוד את זה?", hold=0.9)
row(R, "s2", "Three questions will take us there: how |deep, how |large, and how to know that all is |well.",
    "שלוש שאלות יובילו אותנו לתשובה: כמה |עמוק, כמה |גדול, ואיך יודעים שהכול |בסדר.", hold=0.9)

row(R, "a1", "First question. One night takes |one hundred and forty watt-hours. A good laptop battery holds about |seventy.",
    "שאלה ראשונה. לילה אחד צורך |140 ואט-שעה. בסוללה של מחשב נייד טוב יש |כ-70.",
    say="שאלה ראשונה. לילה אחד צורך |מאה וארבעים ואט-שעה. בסוללה של מחשב נייד טוב יש |כשבעים.", hold=0.7)
row(R, "a2", "So |two of them should be enough. But engineers install |eight hundred. Why?",
    "אז |שתיים כאלה אמורות להספיק. אבל מהנדסים מתקינים |800. למה?",
    say="אז |שתיים כאלה אמורות להספיק. אבל מהנדסים מתקינים |שמונה מאות. למה?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "Because of the number of nights. We charge a phone about |once a day. The satellite enters the shadow almost |fifteen times a day.",
    "בגלל מספר הלילות. טלפון טוענים בערך |פעם ביום. הלוויין נכנס לצל כמעט |15 פעמים ביום.",
    say="בגלל מספר הלילות. טלפון טוענים בערך |פעם ביום. הלוויין נכנס לצל כמעט |חמש עשרה פעמים ביום.", hold=1.2)
row(R, "a4", "Inside the battery, |ions move from side to side, and the electrons go around, |through the wire. Every round trip wears it |a little.",
    "בתוך הסוללה |יונים עוברים מצד לצד, והאלקטרונים עוברים מסביב, |דרך החוט. כל הלוך ושוב שוחק אותה |מעט.", hold=1.2)
row(R, "a5", "How much? That depends on the |depth of discharge: the part of the battery that we empty |each time.",
    "כמה? זה תלוי |בעומק הפריקה: החלק מהסוללה שמרוקנים |בכל פעם.", hold=1.6)
row(R, "a6", "Empty |eighty percent each time, and it lives about |fifteen hundred cycles.",
    "מרוקנים |80% בכל פעם, והיא חיה |כ-1,500 מחזורים.",
    say="מרוקנים |שמונים אחוז בכל פעם, והיא חיה |כאלף חמש מאות מחזורים.", hold=1.1)
row(R, "a7", "Empty only |twenty percent, and it reaches |thirty-seven thousand. A small sip each time, and a |long life.",
    "מרוקנים רק |20%, והיא מגיעה |ל-37,000. לגימה קטנה בכל פעם, |וחיים ארוכים.",
    say="מרוקנים רק |עשרים אחוז, והיא מגיעה |לשלושים ושבעה אלף. לגימה קטנה בכל פעם, |וחיים ארוכים.", hold=2.4)

row(R, "b1", "Second question. The satellite needs one hundred and forty watt-hours a night. Some is lost on the way, so the battery gives |one hundred and fifty-six.",
    "שאלה שנייה. הלוויין צריך 140 ואט-שעה בלילה. חלק אובד בדרך, ולכן הסוללה נותנת |156.",
    say="שאלה שנייה. הלוויין צריך מאה וארבעים ואט-שעה בלילה. חלק אובד בדרך, ולכן הסוללה נותנת |מאה חמישים ושש.", hold=0.9)
row(R, "b2", "And that may be only |twenty percent of it. So how large must the |whole battery be?",
    "וזה יכול להיות רק |20% ממנה. אז כמה גדולה צריכה להיות |הסוללה כולה?",
    say="וזה יכול להיות רק |עשרים אחוז ממנה. אז כמה גדולה צריכה להיות |הסוללה כולה?", hold=0.2)
think(R, "BQ", 7)
row(R, "b3", "Twenty percent is one part of |five. Five times one hundred and fifty-six is |seven hundred and eighty.",
    "20% הם חלק אחד |מחמישה. חמש פעמים 156 הם |780.",
    say="עשרים אחוז הם חלק אחד |מחמישה. חמש פעמים מאה חמישים ושש הם |שבע מאות ושמונים.", hold=1.2)
row(R, "b4", "We round it up: |eight hundred watt-hours. In lithium-ion, that is about |six kilograms.",
    "מעגלים למעלה: |800 ואט-שעה. בליתיום-יון אלה |כ-6 ק״ג.",
    say="מעגלים למעלה: |שמונה מאות ואט-שעה. בליתיום-יון אלה |כשישה קילוגרמים.", hold=1.4)
row(R, "b5", "Most of this battery is |never used. It is there to make the small part live for |seven years.",
    "ברוב הסוללה הזאת |לא משתמשים אף פעם. היא שם כדי שהחלק הקטן יחיה |שבע שנים.", hold=2.4)

row(R, "c1", "Third question. One device stays on by mistake, and takes only |ten watts more. The battery is almost full, and |everything works.",
    "שאלה שלישית. מכשיר אחד נשאר דולק בטעות, וצורך רק |10 ואט יותר. הסוללה כמעט מלאה, |והכול עובד.",
    say="שאלה שלישית. מכשיר אחד נשאר דולק בטעות, וצורך רק |עשרה ואט יותר. הסוללה כמעט מלאה, |והכול עובד.", hold=0.8)
row(R, "c2", "Is there a |problem?", "יש כאן |בעיה?", hold=0.2)
think(R, "CQ", 7)
row(R, "c3", "Yes. In every orbit, the panels must |give back what the shadow took. Now they give back |a little less.",
    "כן. בכל הקפה הלוחות חייבים |להחזיר את מה שהצל לקח. עכשיו הם מחזירים |קצת פחות.", hold=1.3)
row(R, "c4", "So every night begins a little |lower than the one before. After about |three days, the satellite goes dark.",
    "לכן כל לילה מתחיל קצת |נמוך יותר מהקודם. אחרי |כשלושה ימים הלוויין נכבה.", hold=1.5)
row(R, "c5", "This is the |energy balance. It has to close in |every single orbit.",
    "זה |מאזן האנרגיה. הוא חייב להיסגר |בכל הקפה והקפה.", hold=1.4)
row(R, "c6", "So the team watches one number: the charge at the |end of the sunlight. It must always come back to |one hundred percent.",
    "לכן הצוות עוקב אחרי מספר אחד: מצב הטעינה |בסוף קטע האור. הוא חייב לחזור תמיד |ל-100%.",
    say="לכן הצוות עוקב אחרי מספר אחד: מצב הטעינה |בסוף קטע האור. הוא חייב לחזור תמיד |למאה אחוז.", hold=2.4)

row(R, "e1", "Now you, without looking back. Why is the battery |five times larger than what one night takes?",
    "עכשיו תורכם, בלי להסתכל אחורה. למה הסוללה גדולה |פי חמישה ממה שלילה אחד צורך?", hold=0.1)
think(R, "EQ", 5)
row(R, "e2", "So that every night empties only a |small part of it, and it lives long.",
    "כדי שכל לילה ירוקן רק |חלק קטן ממנה, והיא תחיה הרבה זמן.", hold=1.6)
row(R, "f1", "The shadow takes one hundred watt-hours, and the panels return |ninety-five. How will this end?",
    "הצל לוקח 100 ואט-שעה, והלוחות מחזירים |95. איך זה ייגמר?",
    say="הצל לוקח מאה ואט-שעה, והלוחות מחזירים |תשעים וחמש. איך זה ייגמר?", hold=0.1)
think(R, "FQ", 5)
row(R, "f2", "With an |empty battery. It is only a matter of time.", "|בסוללה ריקה. זה רק עניין של זמן.", hold=1.6)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))
