"""Space engineering course, chapter 3, topic 3 summary video, "the solar panels" (2026-12-23). See hn03_t1_script.py.

Numbers follow content/topic-03.html and sims/topic-03.js: cosine of the angle (10 deg under 2%, 22.5 deg 8%, 60 deg half);
share of the best over an orbit: body-mounted about 20%, fixed wing about 30%, turning wing about 60%; ageing 1.5% a year,
10% over 7 years. Chain per square meter: 1,361 x 0.30 = 408, x 0.77 assembly and heat = 314, x 0.92 angle = 289, x 0.90
age = 260 W. Need in sunlight: 487 W (240 W all orbit, with the battery's charge and the losses). 487/260 = 1.9, so 2 m2
(silicon: 3.9 m2). Mars 2.3 times the area, Jupiter 27; Juno: three wings, about 14 kW at Earth, about 500 W at Jupiter.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic three in brief: how many square meters of panel does our satellite |need?",
    "סיכום נושא 3: כמה מטרים רבועים של לוח |צריך הלוויין שלנו?", hold=0.3)
row(R, "a1", "In the last topic, the best cells turned |thirty percent of the light into electricity. That was in the |laboratory.",
    "בנושא הקודם התאים הטובים ביותר הפכו |30% מהאור לחשמל. זה היה |במעבדה.")
row(R, "a2", "On a real satellite, three things take their share: the |angle, the |heat, and the |years.",
    "בלוויין אמיתי שלושה דברים לוקחים חלק: |הזווית, |החום |והשנים.", hold=0.3)
row(R, "b1", "First, the angle. When the panel |faces the Sun, it catches all of the light. When it |tilts, it catches less, by the |cosine of the angle.",
    "קודם הזווית. כשהלוח |פונה לשמש הוא תופס את כל האור. כשהוא |נוטה הוא תופס פחות, לפי |הקוסינוס של הזווית.")
row(R, "b2", "At |ten degrees, you lose less than two percent. At |twenty-two and a half, eight percent. At |sixty, half.",
    "ב-|10 מעלות מפסידים פחות מ-2%. ב-|22.5 מפסידים 8%. ב-|60, חצי.")
row(R, "b3", "So small errors are cheap, and |large ones are very expensive.",
    "סטייה קטנה היא זולה, |וסטייה גדולה יקרה מאוד.", hold=0.3)
row(R, "c1", "How do we keep a panel facing the Sun, while the satellite looks at the |Earth? There are |three ways.",
    "איך לוח נשאר מול השמש, כשהלוויין מסתכל על |כדור הארץ? יש |שלוש דרכים.")
row(R, "c2", "Cells on the |body: simple, but over an orbit they give only about |twenty percent of the best.",
    "תאים על |הגוף: פשוט, אבל לאורך הקפה הם נותנים רק |כ-20% מהמיטב.")
row(R, "c3", "A |fixed wing: about |thirty percent.",
    "כנף |קבועה: |כ-30%.")
row(R, "c4", "And a wing that |turns on a motor: about |sixty. The rest is the time in the shadow.",
    "וכנף |שמסתובבת על מנוע: |כ-60%. את השאר לוקח הזמן בצל.")
row(R, "c5", "The motor has a price: mass, vibration, and a part that can |jam. But without it, our wings would be |twice as large. So we take the motor.",
    "למנוע יש מחיר: מסה, רעידות וחלק |שיכול להיתקע. אבל בלעדיו הכנפיים שלנו היו גדולות |פי שניים. לכן לוקחים מנוע.", hold=0.3)
row(R, "d1", "Now, the years. Fast particles from the |radiation belts hit the cells and damage them, a little |every day.",
    "ועכשיו השנים. חלקיקים מהירים |מחגורות הקרינה פוגעים בתאים ומזיקים להם, קצת |בכל יום.")
row(R, "d2", "In our orbit, that costs about one and a half percent a year. After |seven years, |ten percent is gone.",
    "במסלול שלנו זה עולה בערך 1.5% בשנה. אחרי |שבע שנים |10% אבדו.")
row(R, "d3", "Engineers use two names: power at the |beginning of life, and power at the |end of life.",
    "למהנדסים יש שני שמות: הספק |בתחילת החיים, והספק |בסוף החיים.")
row(R, "d4", "We size the panel for the |last day. So on the |first day, there is power to spare.",
    "את הלוח מתכננים ליום |האחרון. לכן ביום |הראשון יש עודף.", hold=0.3)
row(R, "e1", "Let's do it. In sunlight, the panels must run the satellite, and also |charge the battery for the night. Together, that takes |four hundred and eighty-seven watts.",
    "בואו נחשב. באור, הלוחות צריכים להפעיל את הלוויין וגם |לטעון את הסוללה ללילה. יחד זה |487 ואט.")
row(R, "e2", "Start with one square meter: |one thousand three hundred and sixty-one watts of light. The cells keep |thirty percent.",
    "מתחילים ממטר רבוע אחד: |1,361 ואט של אור. התאים שומרים |30%.")
row(R, "e3", "Heat, wires, and gaps between the cells leave |three hundred and fourteen. The angle leaves |two hundred and eighty-nine. And seven years leave |two hundred and sixty.",
    "חום, חוטים ורווחים בין התאים משאירים |314. הזווית משאירה |289. ושבע שנים משאירות |260.")
row(R, "e4", "Now divide: four hundred and eighty-seven by two hundred and sixty is |one point nine. We round it up: |two square meters.",
    "עכשיו מחלקים: 487 חלקי 260 הם |1.9. מעגלים למעלה: |שני מטרים רבועים.")
row(R, "e5", "With |silicon cells, we would need three point nine. |Twice as large, and heavier to turn.",
    "עם תאי |צורן היינו צריכים 3.9. |פי שניים, וכבד יותר לסיבוב.", hold=0.4)
row(R, "f1", "And far from the Sun? The same satellite near |Mars would need more than |twice the area.",
    "ורחוק מהשמש? אותו לוויין ליד |מאדים היה צריך יותר |מפי שניים שטח.")
row(R, "f2", "Near |Jupiter, |twenty-seven times.",
    "ליד |צדק, |פי 27.")
row(R, "f3", "The Juno spacecraft does work there on sunlight. Its |three huge wings could make fourteen thousand watts near the Earth. At Jupiter, they make about |five hundred.",
    "החללית Juno באמת עובדת שם על אור שמש. |שלוש הכנפיים הענקיות שלה היו נותנות ליד כדור הארץ 14,000 ואט. ליד צדק הן נותנות |כ-500.", hold=0.4)
row(R, "g1", "Three things to remember. Power falls with the |cosine of the angle, so large wings turn to follow the Sun.",
    "שלושה דברים לזכור. ההספק יורד לפי |קוסינוס הזווית, ולכן כנפיים גדולות מסתובבות אחרי השמש.")
row(R, "g2", "Panels |age, so we design them for the last day of the mission.",
    "לוחות |מזדקנים, ולכן מתכננים אותם ליום האחרון של המשימה.")
row(R, "g3", "And the |area is the power we need, divided by what one square meter gives. For us, two square meters.",
    "|והשטח הוא ההספק הדרוש, חלקי מה שנותן מטר רבוע אחד. אצלנו: שני מטרים רבועים.", hold=0.5)
row(R, "h1", "If all this is clear, the |quiz is at the bottom of the page. To go |deeper, just keep reading.",
    "אם הכול ברור, |הבוחן מחכה בתחתית העמוד. כדי |להעמיק, פשוט ממשיכים לקרוא.", hold=1.6)
globals().update(finish(R))
