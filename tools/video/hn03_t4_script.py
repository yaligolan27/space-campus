"""Space engineering course, chapter 3, topic 4 summary video, "the battery" (2026-12-23). See hn03_t1_script.py.

Numbers follow content/topic-04.html and sims/topic-04.js: 240 W x 35 min = 140 Wh; a good laptop battery holds about 70 Wh;
37,000 cycles in 7 years against fewer than 3,000 in a phone; 80% depth of discharge = about 1,500 cycles (four years of a
phone, three and a half months in low orbit), 50% ten months, 20% 37,000. 140/0.9 = 156, /0.2 = 780, so 800 Wh, about 6 kg
(130 Wh/kg). Nickel-hydrogen: 35%, 445 Wh, 12.7 kg. +60 W load: off after about half a day; +10 W: after three days.
Geostationary: shadow up to 70 min, about 1,350 in 15 years, 80% depth, 390 Wh for the same satellite.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic four in brief: how does a satellite live through thirty-seven thousand |nights?",
    "סיכום נושא 4: איך לוויין עובר 37,000 |לילות?", hold=0.3)
row(R, "a1", "A quick estimate. Two hundred and forty watts, for thirty-five minutes of shadow: |one hundred and forty watt-hours.",
    "חשבון מהיר: 240 ואט במשך 35 דקות של צל הם |140 ואט-שעה.")
row(R, "a2", "That is |two good laptop batteries. But engineers would install |eight hundred. Almost |six times more. Why?",
    "אלה |שתי סוללות של מחשב נייד. אבל מהנדסים יתקינו |800. כמעט |פי שישה. למה?", hold=0.5)
row(R, "b1", "First, what is a battery? It stores energy in |materials. Between its two sides, |ions pass through the middle, and electrons |cannot.",
    "קודם, מה זאת סוללה? היא אוגרת אנרגיה |בחומרים. בין שני הצדדים שלה |יונים עוברים באמצע, ואלקטרונים |לא יכולים.")
row(R, "b2", "So the electrons must go |around, through the wire. On the way, they do the work. |Charging pushes everything back.",
    "לכן האלקטרונים חייבים לעבור |מסביב, דרך החוט. בדרך הם עושים את העבודה. |טעינה דוחפת הכול חזרה.", hold=0.3)
row(R, "c1", "Every round trip |wears the battery a little. You know this from your |phone.",
    "כל הלוך ושוב |שוחק מעט את הסוללה. מכירים את זה |מהטלפון.")
row(R, "c2", "A phone goes through fewer than |three thousand cycles in seven years. Our satellite: |thirty-seven thousand.",
    "טלפון עובר בשבע שנים פחות |מ-3,000 מחזורים. הלוויין שלנו: |37,000.")
row(R, "c3", "What decides how long it lasts is the |depth of discharge: the part of the battery that you empty |each time.",
    "מה שקובע כמה היא תחיה הוא |עומק הפריקה: החלק מהסוללה שמרוקנים |בכל פעם.")
row(R, "c4", "Empty |eighty percent, and it lasts about fifteen hundred cycles. In a phone, |four years. In low orbit, only |three and a half months.",
    "מרוקנים |80%, והיא שורדת כ-1,500 מחזורים. בטלפון אלה |ארבע שנים. במסלול נמוך, רק |שלושה חודשים וחצי.")
row(R, "c5", "At |fifty percent, ten months. Only at |twenty percent does it reach thirty-seven thousand.",
    "ב-|50%, עשרה חודשים. רק ב-|20% היא מגיעה ל-37,000.", hold=0.4)
row(R, "d1", "Now we can size it. The satellite needs |one hundred and forty watt-hours. A tenth is lost on the way out, so the battery gives |one hundred and fifty-six.",
    "עכשיו אפשר לחשב. הלוויין צריך |140 ואט-שעה. עשירית אובדת בדרך החוצה, ולכן הסוללה נותנת |156.")
row(R, "d2", "That may be only |a fifth of the battery. So we need five times more: about |eight hundred watt-hours. In lithium-ion, that is |six kilograms.",
    "וזה יכול להיות רק |חמישית מהסוללה. לכן צריך פי חמישה: |כ-800 ואט-שעה. בליתיום-יון אלה |שישה ק״ג.")
row(R, "d3", "Older satellites used |nickel-hydrogen. It is tougher, but stores much less in every kilogram. For us, it would weigh |more than twice as much.",
    "בלוויינים ישנים השתמשו |בניקל-מימן. הוא סיבולתי יותר, אבל אוגר הרבה פחות בכל קילוגרם. אצלנו הוא היה שוקל |יותר מכפול.", hold=0.3)
row(R, "e1", "But a good battery is not enough. In every orbit, the panels must |give back what the shadow |took. This is the |energy balance.",
    "אבל סוללה טובה לא מספיקה. בכל הקפה הלוחות חייבים |להחזיר את מה שהצל |לקח. זה |מאזן האנרגיה.")
row(R, "e2", "Say one device stays on by mistake, and takes |sixty watts more. Everything seems fine. But every night starts |a little lower. And after about half a day, the satellite |goes dark.",
    "נניח שמכשיר אחד נשאר דולק בטעות, וצורך |עוד 60 ואט. הכול נראה תקין. אבל כל לילה מתחיל |קצת נמוך יותר. ואחרי כחצי יממה הלוויין |כבה.")
row(R, "e3", "With only |ten watts too many, the same thing happens, after |three days.",
    "גם עם |10 ואט מיותרים זה קורה, אחרי |שלושה ימים.")
row(R, "e4", "That is why operators watch one number: the |state of charge at the end of every day side. One hundred percent |every time: all is well.",
    "לכן צוותי ההפעלה עוקבים אחרי מספר אחד: |מצב הטעינה בסוף כל קטע אור. 100% |בכל פעם: הכול בסדר.", hold=0.3)
row(R, "f1", "Now move the same satellite to |geostationary orbit. The shadow there is |twice as long. Does it need a battery twice as large?",
    "עכשיו מעבירים את אותו לוויין |למסלול הגאוסטציונרי. הצל שם |ארוך פי שניים. האם צריך סוללה גדולה פי שניים?", hold=0.8)
row(R, "f2", "No. In fifteen years, there are only about |one thousand three hundred and fifty shadows. So it may empty |eighty percent each time, and |half the battery is enough.",
    "לא. ב-15 שנים יש שם רק |כ-1,350 צללים. לכן מותר לרוקן |80% בכל פעם, |וחצי מהסוללה מספיקה.")
row(R, "f3", "It is not only how long the night is. It is |how many nights there are.",
    "זה לא רק כמה הלילה ארוך. זה |כמה לילות יש.", hold=0.4)
row(R, "g1", "Three things to remember. The |smaller the depth of discharge, the more cycles a battery lives.",
    "שלושה דברים לזכור. ככל |שעומק הפריקה קטן, הסוללה חיה יותר מחזורים.")
row(R, "g2", "The |size is the energy of one shadow, divided by the part we may empty. For us, eight hundred watt-hours.",
    "|הגודל הוא האנרגיה של צל אחד, חלקי החלק שמותר לרוקן. אצלנו: 800 ואט-שעה.")
row(R, "g3", "And in every orbit, the panels must |return everything the shadow took.",
    "ובכל הקפה הלוחות חייבים |להחזיר את כל מה שהצל לקח.", hold=0.5)
row(R, "h1", "If all this is clear, the |quiz is at the bottom of the page. To go |deeper, just keep reading.",
    "אם הכול ברור, |הבוחן מחכה בתחתית העמוד. כדי |להעמיק, פשוט ממשיכים לקרוא.", hold=1.6)
globals().update(finish(R))
