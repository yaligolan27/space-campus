"""Space engineering course, chapter 3, topic 2 video, "the solar cell", second version (2026-12-23). Built by METHOD.md.

Numbers follow content/topic-02.html and sims/topic-02.js: silicon: a quarter of the light too weak, a third to heat, real cells
about 17%; triple junction about 30%. The cell's curve: best point 2.41 V x 0.50 A = 1.2 W. At 75 C 2.10 V and 11% less power.
String: 34 V / 2.10 V = 16.2, so 17 cells; one shaded cell blocks the string without a bypass diode.
The coins (2, 5 and 10 shekels, a drink for 5) are an everyday picture of the band gap, written for this video.
Left to the text: electron-volts and nanometers, the full curve, the cold panel after the shadow.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "A solar cell turns light into electricity. But most of the light is |lost on the way. Why?",
    "תא סולרי הופך אור לחשמל. אבל רוב האור |הולך לאיבוד בדרך. למה?", hold=0.9)
row(R, "s2", "Three questions will take us there. The first one is about |coins.",
    "שלוש שאלות יובילו אותנו לתשובה. הראשונה היא על |מטבעות.", hold=0.9)

row(R, "a1", "First question. A machine sells a drink for |five shekels. It takes one coin each time, and it never gives |change.",
    "שאלה ראשונה. מכונה מוכרת שתייה |ב-5 שקלים. היא לוקחת מטבע אחד בכל פעם, ואף פעם לא מחזירה |עודף.",
    say="שאלה ראשונה. מכונה מוכרת שתייה |בחמישה שקלים. היא לוקחת מטבע אחד בכל פעם, ואף פעם לא מחזירה |עודף.", hold=0.7)
row(R, "a2", "You put in a |two, then a |five, and then a |ten. How many drinks do you get?",
    "מכניסים מטבע של |2, אחר כך של |5, ואחר כך של |10. כמה פחיות מקבלים?",
    say="מכניסים מטבע של |שניים, אחר כך של |חמישה, ואחר כך של |עשרה. כמה פחיות מקבלים?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "Two. The two is |not enough, and it falls back out. The five is |exactly right. The ten also buys |one drink, and the rest is lost.",
    "שתיים. ה-2 |לא מספיק, והוא נופל חזרה. ה-5 |מתאים בדיוק. גם ה-10 קונה |פחית אחת, והשאר אבוד.",
    say="שתיים. המטבע של שניים |לא מספיק, והוא נופל חזרה. החמישה |מתאים בדיוק. גם העשרה קונה |פחית אחת, והשאר אבוד.", hold=1.4)
row(R, "a4", "A solar cell works in the same way. Light arrives in tiny packets, called |photons. Every photon is one |coin.",
    "תא סולרי עובד באותה דרך. האור מגיע במנות זעירות שנקראות |פוטונים. כל פוטון הוא |מטבע אחד.", hold=1.2)
row(R, "a5", "Its color is its value. |Infrared carries little energy. |Blue carries a lot.",
    "הצבע שלו הוא הערך שלו. |תת-אדום נושא מעט אנרגיה. |כחול נושא הרבה.", hold=1.2)
row(R, "a6", "And the price is the energy that sets one electron free. It is called the |band gap.",
    "והמחיר הוא האנרגיה שמשחררת אלקטרון אחד. קוראים לה |פער האנרגיה.", hold=1.6)
row(R, "a7", "Below the gap, the photon |passes through. Above it, one photon frees |one electron, and the rest becomes |heat.",
    "מתחת לפער הפוטון |עובר דרך התא. מעליו, פוטון אחד משחרר |אלקטרון אחד, והשאר הופך |לחום.", hold=2.4)

row(R, "b1", "Second question. The Sun sends |all the colors together. In silicon, a |quarter of the light is too weak, and a |third turns into heat.",
    "שאלה שנייה. השמש שולחת את |כל הצבעים יחד. בתא צורן |רבע מהאור חלש מדי, |ושליש הופך לחום.", hold=0.9)
row(R, "b2", "In the end, real silicon cells keep only about |seventeen percent.",
    "בסוף, תאי צורן אמיתיים שומרים רק |כ-17%.", say="בסוף, תאי צורן אמיתיים שומרים רק |כשבעה עשר אחוז.", hold=0.9)
row(R, "b3", "We cannot change the Sun. How could a cell |catch more of its light?",
    "את השמש אי אפשר לשנות. איך תא יכול |לתפוס יותר מהאור שלה?", hold=0.2)
think(R, "BQ", 7)
row(R, "b4", "One price cannot fit every coin. So we stack |three machines, with |three prices.",
    "מחיר אחד לא מתאים לכל מטבע. לכן מניחים |שלוש מכונות זו על זו, עם |שלושה מחירים.", hold=1.2)
row(R, "b5", "The top cell has the |highest price, and takes only the blue. What is too weak for it |continues down, to a cell that asks for less.",
    "התא העליון דורש את המחיר |הגבוה ביותר, ולוקח רק את הכחול. מה שחלש בשבילו |ממשיך למטה, לתא שדורש פחות.", hold=1.2)
row(R, "b6", "This is a |triple-junction cell. It keeps about |thirty percent.",
    "זה |תא משולש צומת. הוא שומר |כ-30%.", say="זה |תא משולש צומת. הוא שומר |כשלושים אחוז.", hold=1.3)
row(R, "b7", "It costs much more than silicon. But on a satellite, a smaller panel is |almost always worth it.",
    "הוא יקר בהרבה מצורן. אבל בלוויין, לוח קטן יותר |כמעט תמיד משתלם.", hold=2.2)

row(R, "c1", "Third question. The power of a cell is its |voltage, times its |current.",
    "שאלה שלישית. ההספק של תא הוא |המתח שלו, כפול |הזרם.", hold=0.9)
row(R, "c2", "With nothing connected, the voltage is high, but |no current flows. With a bare wire between its two sides, the current is large, but the |voltage is zero.",
    "כשלא מחוברים לשום דבר המתח גבוה, אבל |אין זרם. כשחוט פשוט מחבר בין שני הצדדים הזרם גדול, אבל |המתח הוא אפס.", hold=0.9)
row(R, "c3", "How much power do we get in |each case?", "כמה הספק מקבלים |בכל מקרה?", hold=0.2)
think(R, "CQ", 5)
row(R, "c4", "|Zero, both times. Anything times zero is zero.", "|אפס, בשני המקרים. כל דבר כפול אפס הוא אפס.", hold=1.0)
row(R, "c5", "Between them there is |one best point. For this cell: two point four volts, half an ampere, |one point two watts. It is the |maximum power point.",
    "ביניהם יש |נקודה אחת טובה מכולן. בתא הזה: 2.4 וולט, חצי אמפר, |1.2 ואט. זו |נקודת ההספק המרבי.",
    say="ביניהם יש |נקודה אחת טובה מכולן. בתא הזה: שתיים נקודה ארבע וולט, חצי אמפר, |אחת נקודה שתיים ואט. זו |נקודת ההספק המרבי.", hold=1.8)
row(R, "d1", "In sunlight, with no air to cool it, a panel reaches about |seventy-five degrees. The voltage of a hot cell drops to |two point one.",
    "בשמש, בלי אוויר שיקרר, לוח מגיע |לכ-75 מעלות. המתח של תא חם יורד |ל-2.1.",
    say="בשמש, בלי אוויר שיקרר, לוח מגיע |לכשבעים וחמש מעלות. המתח של תא חם יורד |לשתיים נקודה אחת.", hold=0.9)
row(R, "d2", "Our battery needs |thirty-four volts. So we connect cells in a row, and their voltages |add up. How many hot cells do we need?",
    "הסוללה שלנו צריכה |34 וולט. לכן מחברים תאים בטור, והמתחים שלהם |מצטברים. כמה תאים חמים צריך?",
    say="הסוללה שלנו צריכה |שלושים וארבעה וולט. לכן מחברים תאים בטור, והמתחים שלהם |מצטברים. כמה תאים חמים צריך?", hold=0.2)
think(R, "DQ", 7)
row(R, "d3", "Thirty-four divided by two point one is a little more than sixteen. So, |seventeen cells.",
    "34 חלקי 2.1 הם קצת יותר מ-16. לכן, |17 תאים.",
    say="שלושים וארבע חלקי שתיים נקודה אחת הם קצת יותר משש עשרה. לכן, |שבעה עשר תאים.", hold=1.2)
row(R, "d4", "We count for the |hot cell, because that is when the voltage is lowest.",
    "סופרים לפי התא |החם, כי אז המתח הכי נמוך.", hold=2.0)
row(R, "d5", "A row has one weakness. One cell in the shade |blocks them all. So every cell gets a |bypass diode, a side road for the current.",
    "לטור יש חולשה אחת. תא אחד בצל |חוסם את כולם. לכן כל תא מקבל |דיודת מעקף, דרך צדדית לזרם.", hold=2.0)

row(R, "e1", "Now you, without looking back. Two photons hit the cell, and each has |half of the gap. How many electrons are set free?",
    "עכשיו תורכם, בלי להסתכל אחורה. שני פוטונים פוגעים בתא, ולכל אחד |חצי מהפער. כמה אלקטרונים משתחררים?", hold=0.1)
think(R, "EQ", 5)
row(R, "e2", "|None. Every photon pays alone.", "|אף אחד. כל פוטון משלם לבד.", hold=1.6)
row(R, "f1", "And why do we count the cells for a |hot panel, and not for a cold one?",
    "ולמה סופרים את התאים לפי לוח |חם, ולא לפי לוח קר?", hold=0.1)
think(R, "FQ", 4)
row(R, "f2", "Because a hot cell gives |less voltage.", "כי תא חם נותן |פחות מתח.", hold=1.6)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))
