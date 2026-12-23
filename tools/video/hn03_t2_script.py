"""Space engineering course, chapter 3, topic 2 summary video, "the solar cell" (2026-12-23). See hn03_t1_script.py.

Numbers follow content/topic-02.html and sims/topic-02.js: photon energy (eV) = 1240 / wavelength (nm); silicon gap 1.12 eV;
1,000 nm = 1.24 eV, 1,500 nm = 0.83, 400 nm = 3.1; silicon: a quarter of the light too weak, a third to heat, 44% at most, real
cells about 17%; triple junction about 30%. The cell's curve: 2.70 V open, best 2.41 V x 0.50 A = 1.2 W; at 2.65 V almost half
the power is lost. At 75 C 2.10 V and 11% less power; at -80 C more than 3 V. String: 34 V / 2.10 V = 16.2, so 17 cells; one
shaded cell blocks 90% of the string's power without a bypass diode.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic two in brief: how does light turn into electricity, and why is |most of it lost?",
    "סיכום נושא 2: איך אור הופך לחשמל, ולמה |רובו הולך לאיבוד?", hold=0.3)
row(R, "a1", "A |solar cell is a thin slice of semiconductor, the size of a |palm, with no moving parts.",
    "|תא סולרי הוא פרוסה דקה של מוליך למחצה, בגודל |כף יד, בלי חלקים נעים.")
row(R, "a2", "It does not run on |heat. It runs on packets of light, called |photons, one at a time.",
    "הוא לא עובד |מחום. הוא עובד ממנות אור שנקראות |פוטונים, אחת אחת.")
row(R, "a3", "The |color of a photon sets its energy: blue carries |more than red, and red more than infrared.",
    "|הצבע של פוטון קובע את האנרגיה שלו: כחול נושא |יותר מאדום, ואדום יותר מתת-אדום.")
row(R, "a4", "Inside the cell, electrons are |tied to their atoms. To break free, an electron needs a minimum of energy: the |band gap.",
    "בתוך התא האלקטרונים |קשורים לאטומים. כדי להשתחרר, אלקטרון צריך מנה מינימלית של אנרגיה: |פער האנרגיה.")
row(R, "a5", "In silicon, a photon of |one thousand nanometers has just enough. It |frees an electron, and almost nothing is wasted.",
    "בצורן, לפוטון של |1,000 ננומטר יש בדיוק מספיק. הוא |משחרר אלקטרון, וכמעט כלום לא מתבזבז.")
row(R, "a6", "At |fifteen hundred nanometers it is too weak. It |passes through, as if the cell were a window.",
    "ב-|1,500 ננומטר הוא חלש מדי. הוא |עובר דרך התא כאילו היה חלון.")
row(R, "a7", "And a |violet photon has almost three times the gap. But it still frees only |one electron. The rest becomes |heat.",
    "לפוטון |סגול יש כמעט פי שלושה מהפער. ובכל זאת הוא משחרר רק אלקטרון |אחד. השאר הופך |לחום.", hold=0.3)
row(R, "b1", "The Sun sends |all the colors together, so a cell loses on both sides. In silicon, a |quarter is too weak, and a |third turns to heat.",
    "השמש שולחת את |כל הצבעים יחד, ולכן תא מפסיד בשני הצדדים. בצורן |רבע חלש מדי, |ושליש הופך לחום.")
row(R, "b2", "Real silicon cells in space give about |seventeen percent.",
    "תאי צורן אמיתיים בחלל נותנים |כ-17%.")
row(R, "b3", "The solution: |don't choose. Stack three thin cells. The |top one takes the blue, and lets the rest |continue down.",
    "הפתרון: |לא לבחור. מניחים שלושה תאים דקים זה על זה. |העליון לוקח את הכחול, והשאר |ממשיך למטה.")
row(R, "b4", "This is a |triple-junction cell. It turns about |thirty percent of the light into electricity. It costs far more, but the panel is |half the size.",
    "זה |תא משולש צומת. הוא הופך |כ-30% מהאור לחשמל. הוא יקר בהרבה, אבל הלוח קטן |בחצי.", hold=0.3)
row(R, "c1", "A cell is not a battery: its voltage depends on what is |connected to it. This is its |curve.",
    "תא הוא לא סוללה: המתח שלו תלוי במה |שמחובר אליו. זו |העקומה שלו.")
row(R, "c2", "Join its two sides directly: the largest current, but |zero voltage, so no power. Connect nothing: the highest voltage, but |no current. Again, no power.",
    "מחברים את שני הצדדים ישר: הזרם הגדול ביותר, אבל |אפס מתח, ואין הספק. לא מחברים כלום: המתח הגבוה ביותר, אבל |אין זרם. שוב אין הספק.")
row(R, "c3", "Between them there is |one best place, the |maximum power point: two point four volts, half an ampere, |one point two watts.",
    "ביניהם יש |מקום אחד טוב מכולם, |נקודת ההספק המרבי: 2.4 וולט, חצי אמפר, |1.2 ואט.")
row(R, "c4", "Go just |a little past it, and almost |half the power is gone.",
    "עוברים אותה |במעט, וכמעט |חצי מההספק אבד.", hold=0.3)
row(R, "d1", "Now, |heat. In sunlight, with no air to cool it, a panel reaches about |seventy-five degrees.",
    "ועכשיו, |חום. בשמש, בלי אוויר שיקרר, לוח מגיע |לכ-75 מעלות.")
row(R, "d2", "A hot cell is a |weaker cell. Its voltage drops, and |eleven percent of the power is lost.",
    "תא חם הוא תא |חלש יותר. המתח שלו יורד, |ו-11% מההספק אובדים.")
row(R, "d3", "Coming out of the shadow, the panel is |frozen. For a few minutes, each cell gives more than |three volts.",
    "ביציאה מהצל הלוח |קפוא. לכמה דקות כל תא נותן יותר |משלושה וולט.", hold=0.3)
row(R, "e1", "One cell gives two point four volts, but the battery needs |thirty-four. So we connect cells in a row, a |string, and their voltages add up.",
    "תא אחד נותן 2.4 וולט, אבל הסוללה צריכה |34. לכן מחברים תאים בטור, |שרשרת, והמתחים מתחברים.")
row(R, "e2", "We design for the |hot cell: two point one volts. Thirty-four divided by two point one is a bit more than sixteen. So, |seventeen cells.",
    "מתכננים לפי התא |החם: 2.1 וולט. 34 חלקי 2.1 הם קצת יותר מ-16. לכן, |17 תאים.")
row(R, "e3", "But in a string, the |same current passes through every cell. If an antenna |shades just one, it blocks them all.",
    "אבל בשרשרת |אותו זרם עובר בכל התאים. אם אנטנה |מצלה על אחד בלבד, הוא חוסם את כולם.")
row(R, "e4", "So every cell gets a |bypass diode: a one-way valve that gives the current |another path. Now only the shaded cell is lost.",
    "לכן לכל תא מצמידים |דיודת מעקף: שסתום חד-כיווני שנותן לזרם |דרך אחרת. עכשיו אובד רק התא המוצל.", hold=0.3)
row(R, "f1", "Three things to remember. A photon above the |gap frees one electron, and the extra becomes heat.",
    "שלושה דברים לזכור. פוטון מעל |הפער משחרר אלקטרון אחד, והעודף הופך לחום.")
row(R, "f2", "|One junction uses about seventeen percent of the light. Three use about thirty.",
    "צומת |אחד מנצל כ-17% מהאור. שלושה מנצלים כ-30%.")
row(R, "f3", "And a |hot cell gives less voltage. So we design strings for the heat, and protect them with diodes.",
    "ותא |חם נותן פחות מתח. לכן מתכננים שרשראות לפי החום, ומגינים עליהן בדיודות.", hold=0.5)
row(R, "g1", "If all this is clear, the |quiz is at the bottom of the page. To go |deeper, just keep reading.",
    "אם הכול ברור, |הבוחן מחכה בתחתית העמוד. כדי |להעמיק, פשוט ממשיכים לקרוא.", hold=1.6)
globals().update(finish(R))
