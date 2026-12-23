"""Space engineering course, chapter 3, topic 3 video, "the solar panels", second version (2026-12-23). Built by METHOD.md.

Numbers follow content/topic-03.html and sims/topic-03.js: cosine of the angle (10 deg under 2%, 60 deg half); share of the best
over an orbit: body-mounted about 20%, fixed wing about 30%, turning wing about 60%; ageing 1.5% a year, 10% over 7 years.
One square meter: 1,361 x 0.30 = 408, x 0.77 assembly and heat = 314, x 0.92 angle = 289, x 0.90 age = 260 W. Need in sunlight
487 W (240 W all orbit, with the battery's charge and the losses). 487/260 = 1.9, so 2 m2. Mars 2.3 times the area, Jupiter 27.
Left to the text: silicon panels (3.9 m2), Juno, the names of the losses.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "The best solar cells turn thirty percent of the light into electricity. So how many square meters does our satellite |need?",
    "התאים הטובים ביותר הופכים 30% מהאור לחשמל. אז כמה מטרים רבועים |צריך הלוויין שלנו?",
    say="התאים הטובים ביותר הופכים שלושים אחוז מהאור לחשמל. אז כמה מטרים רבועים |צריך הלוויין שלנו?", hold=0.9)
row(R, "s2", "Before we can answer, three things take their share: the |angle, the |orbit, and the |years.",
    "לפני שנענה, שלושה דברים לוקחים חלק: |הזווית, |ההקפה |והשנים.", hold=0.9)

row(R, "a1", "First question. Hold a sheet of paper in front of a lamp, and look at its |shadow on the wall.",
    "שאלה ראשונה. מחזיקים דף מול מנורה, ומסתכלים על |הצל שלו על הקיר.", hold=0.7)
row(R, "a2", "Now tilt the paper |a little. And then, |a lot. What happens to the shadow?",
    "עכשיו מטים את הדף |קצת. ואחר כך, |הרבה. מה קורה לצל?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "At first, almost |nothing. At ten degrees, the shadow is less than |two percent smaller.",
    "בהתחלה, כמעט |כלום. בזווית של 10 מעלות הצל קטן בפחות |מ-2%.",
    say="בהתחלה, כמעט |כלום. בזווית של עשר מעלות הצל קטן בפחות |משני אחוזים.", hold=1.1)
row(R, "a4", "But then it shrinks fast. At sixty degrees, only |half of it is left.",
    "אבל אז הוא קטן מהר. ב-60 מעלות נשאר רק |חצי ממנו.", say="אבל אז הוא קטן מהר. בשישים מעלות נשאר רק |חצי ממנו.", hold=1.3)
row(R, "a5", "The shadow shows how much light the paper |catches. A solar panel is the same. Its power follows the |cosine of the angle.",
    "הצל מראה כמה אור הדף |תופס. לוח סולרי הוא אותו דבר. ההספק שלו יורד לפי |הקוסינוס של הזווית.", hold=1.8)
row(R, "a6", "So a small error is cheap, and a |large one is very expensive.",
    "לכן סטייה קטנה היא זולה, |וסטייה גדולה יקרה מאוד.", hold=2.2)

row(R, "b1", "Second question. The satellite keeps looking at the Earth, so it slowly |turns away from the Sun, and back.",
    "שאלה שנייה. הלוויין מסתכל כל הזמן על כדור הארץ, ולכן הוא |מסתובב לאט ביחס לשמש.", hold=0.8)
row(R, "b2", "We can put the cells on its |body, on a |fixed wing, or on a wing that |turns with a motor.",
    "אפשר לשים את התאים על |הגוף, על |כנף קבועה, או על כנף |שמנוע מסובב אותה.", hold=0.9)
row(R, "b3", "Over a whole orbit, how much more will the turning wing give than the |fixed one?",
    "בהקפה שלמה, פי כמה תיתן הכנף המסתובבת יותר מהכנף |הקבועה?", hold=0.2)
think(R, "BQ", 7)
row(R, "b4", "Cells on the body give about |twenty percent of the best. A fixed wing, about |thirty. A turning wing, about |sixty.",
    "תאים על הגוף נותנים |כ-20% מהמיטב. כנף קבועה, |כ-30%. כנף מסתובבת, |כ-60%.",
    say="תאים על הגוף נותנים |כעשרים אחוז מהמיטב. כנף קבועה, |כשלושים. כנף מסתובבת, |כשישים.", hold=1.3)
row(R, "b5", "So, about |twice as much. The rest is lost in the |shadow, where no wing can help.",
    "כלומר, |פי שניים בערך. השאר אובד |בצל, ושם אף כנף לא עוזרת.", hold=1.4)
row(R, "b6", "The motor has a price. It is heavy, and one day it could |jam. But without it, our wings would be |twice as large. So we take the motor.",
    "למנוע יש מחיר. הוא כבד, ויום אחד הוא עלול |להיתקע. אבל בלעדיו הכנפיים שלנו היו גדולות |פי שניים. לכן לוקחים מנוע.", hold=2.2)

row(R, "c1", "Third question. Fast particles hit the cells, and damage them a little |every day. In seven years, we lose |ten percent.",
    "שאלה שלישית. חלקיקים מהירים פוגעים בתאים, ומזיקים להם קצת |בכל יום. בשבע שנים מאבדים |10%.",
    say="שאלה שלישית. חלקיקים מהירים פוגעים בתאים, ומזיקים להם קצת |בכל יום. בשבע שנים מאבדים |עשרה אחוזים.", hold=0.8)
row(R, "c2", "So for which day do we choose the size: the |first, or the |last?",
    "אז לפי איזה יום קובעים את הגודל: |הראשון, או |האחרון?", hold=0.2)
think(R, "CQ", 5)
row(R, "c3", "The |last. On that day too, the satellite must work. And on the first day, there is simply |power to spare.",
    "|האחרון. גם ביום הזה הלוויין חייב לעבוד. וביום הראשון פשוט יש |עודף.", hold=1.8)
row(R, "d1", "Now we can find the size. One square meter gets |one thousand three hundred and sixty-one watts of light. The cells keep |four hundred and eight.",
    "עכשיו אפשר לחשב את הגודל. מטר רבוע אחד מקבל |1,361 ואט של אור. התאים שומרים |408.",
    say="עכשיו אפשר לחשב את הגודל. מטר רבוע אחד מקבל |אלף שלוש מאות שישים ואחד ואט של אור. התאים שומרים |ארבע מאות ושמונה.", hold=1.0)
row(R, "d2", "Heat, wires and gaps leave |three hundred and fourteen. The angle leaves |two hundred and eighty-nine. And seven years leave |two hundred and sixty.",
    "חום, חוטים ורווחים משאירים |314. הזווית משאירה |289. ושבע שנים משאירות |260.",
    say="חום, חוטים ורווחים משאירים |שלוש מאות וארבעה עשר. הזווית משאירה |מאתיים שמונים ותשעה. ושבע שנים משאירות |מאתיים ושישים.", hold=1.5)
row(R, "d3", "In sunlight, the panels must run the satellite, and also charge the battery for the night. Together, that is |four hundred and eighty-seven watts.",
    "באור, הלוחות מפעילים את הלוויין וגם טוענים את הסוללה ללילה. יחד זה |487 ואט.",
    say="באור, הלוחות מפעילים את הלוויין וגם טוענים את הסוללה ללילה. יחד זה |ארבע מאות שמונים ושבעה ואט.", hold=0.9)
row(R, "d4", "So how many square meters do we |need?", "אז כמה מטרים רבועים |צריך?", hold=0.2)
think(R, "DQ", 7)
row(R, "d5", "Four hundred and eighty-seven, divided by two hundred and sixty, is |one point nine. We round it up: |two square meters.",
    "487 חלקי 260 הם |1.9. מעגלים למעלה: |שני מטרים רבועים.",
    say="ארבע מאות שמונים ושבע חלקי מאתיים ושישים הם |אחת נקודה תשע. מעגלים למעלה: |שני מטרים רבועים.", hold=2.2)
row(R, "d6", "Far from the Sun, the same satellite needs more. Near Mars, over |twice the area. Near Jupiter, |twenty-seven times.",
    "רחוק מהשמש אותו לוויין צריך יותר. ליד מאדים, יותר |מפי שניים. ליד צדק, |פי 27.",
    say="רחוק מהשמש אותו לוויין צריך יותר. ליד מאדים, יותר |מפי שניים. ליד צדק, |פי עשרים ושבעה.", hold=1.9)

row(R, "e1", "Now you, without looking back. Cells on the body, a fixed wing, or a turning wing. Which one gives the |most over an orbit?",
    "עכשיו תורכם, בלי להסתכל אחורה. תאים על הגוף, כנף קבועה או כנף מסתובבת. מי נותן |הכי הרבה בהקפה?", hold=0.1)
think(R, "EQ", 4)
row(R, "e2", "The |turning wing. About sixty percent of the best.", "|הכנף המסתובבת. כ-60% מהמיטב.",
    say="|הכנף המסתובבת. כשישים אחוז מהמיטב.", hold=1.5)
row(R, "f1", "A bigger satellite needs seven hundred and eighty watts in sunlight. One square meter gives two hundred and sixty. |How many square meters?",
    "לוויין גדול יותר צריך 780 ואט באור. מטר רבוע אחד נותן 260. |כמה מטרים רבועים?",
    say="לוויין גדול יותר צריך שבע מאות ושמונים ואט באור. מטר רבוע אחד נותן מאתיים ושישים. |כמה מטרים רבועים?", hold=0.1)
think(R, "FQ", 6)
row(R, "f2", "|Three.", "|שלושה.", hold=2.0)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))
