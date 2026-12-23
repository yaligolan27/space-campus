"""Space engineering course, chapter 3, topic 5 summary video, "without the Sun" (2026-12-23). See hn03_t1_script.py.

Numbers follow content/topic-05.html and sims/topic-05.js: fuel cell 0.37 kg of hydrogen and oxygen per kWh; the Space Shuttle,
14 kW for a week: 870 kg of gases against 18 tonnes of batteries; our satellite: 15 kg a week, 5.5 tonnes in 7 years. Heat per
kilogram: polonium-210 141 kW, half-life 138 days; plutonium-238 570 W, 87.7 years; americium-241 a fifth of that, centuries.
Curiosity and Perseverance: 2,000 W of heat to about 110 W (under 6%), 45 kg. Stirling about 30%, not used for power in space
yet. SNAP-10A (USA, 1965): 43 days, stopped by a voltage regulator. Three units for our satellite: 135 kg of its 400.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Topic five in brief: what powers a spacecraft where there is |no Sun?",
    "סיכום נושא 5: מה מפעיל חללית במקום שבו |אין שמש?", hold=0.3)
row(R, "a1", "A battery covers |hours. Solar panels cover |years, but only near the Sun. Between them there are |gaps.",
    "סוללה מכסה |שעות. לוחות מכסים |שנים, אבל רק ליד השמש. ביניהם נשארים |מקומות ריקים.")
row(R, "a2", "A crew that needs kilowatts for a |week. A rover in the |dusty winter of Mars. A probe |beyond Saturn. For these, you bring your power from home.",
    "צוות שצריך קילוואטים |לשבוע. רכב |בחורף המאובק של מאדים. גשושית |מעבר לשבתאי. לכולם צריך מקור שמביאים מהבית.", hold=0.3)
row(R, "b1", "First, the |fuel cell. Hydrogen comes in on |one side, and oxygen on |the other.",
    "קודם, |תא דלק. מימן נכנס |מצד אחד, וחמצן |מהצד השני.")
row(R, "b2", "Without a flame, they become water. And on the way, the electrons are forced to go |through the wire. As long as the gases flow, it |keeps working.",
    "בלי להבה הם הופכים למים. ובדרך האלקטרונים נאלצים לעבור |דרך החוט. כל עוד הגזים זורמים, התא |ממשיך לעבוד.")
row(R, "b3", "One week of the Space Shuttle took |eight hundred and seventy kilograms of gas. Batteries would have weighed |eighteen tons. And the astronauts |drank the water.",
    "שבוע של מעבורת החלל דרש |870 ק״ג של גזים. סוללות היו שוקלות |18 טון. ואת המים |האסטרונאוטים שתו.")
row(R, "b4", "For our satellite, a week would take |fifteen kilograms. But seven years: |five and a half tons.",
    "ללוויין שלנו שבוע היה עולה |15 ק״ג. אבל שבע שנים: |חמישה טון וחצי.")
row(R, "b5", "So fuel cells are good for |days and weeks of high power. Not for |years.",
    "לכן תאי דלק טובים |לימים ולשבועות של הספק גבוה. לא |לשנים.", hold=0.3)
row(R, "c1", "For years, we use a radioactive |isotope. Its atoms break apart by themselves, one by one, and each one |heats the material.",
    "לשנים משתמשים |באיזוטופ רדיואקטיבי. האטומים שלו מתפרקים מעצמם, אחד אחד, וכל אחד |מחמם את החומר.")
row(R, "c2", "You cannot turn it |off, and you cannot turn it |up. It is simply a piece of material that |stays hot.",
    "אי אפשר |לכבות אותו, ואי אפשר |להגביר אותו. זה פשוט גוש שנשאר |חם.")
row(R, "c3", "The time until half of it is gone is the |half-life. Fast decay gives a lot of heat for a |short time. Slow decay gives little heat for a |long time.",
    "הזמן עד שנשאר חצי הוא |זמן מחצית החיים. פירוק מהיר נותן הרבה חום לזמן |קצר. פירוק איטי נותן מעט חום לזמן |ארוך.")
row(R, "c4", "Polonium is |two hundred and fifty times stronger, but in |three years its advantage is gone. Americium lasts for centuries, but it is |weak.",
    "פולוניום חזק |פי 250, אבל אחרי |שלוש שנים היתרון שלו נעלם. אמריציום מחזיק מאות שנים, אבל הוא |חלש.")
row(R, "c5", "The usual choice is between them: |plutonium two thirty-eight. |Five hundred and seventy watts of heat per kilogram, with a half-life of |eighty-eight years.",
    "הבחירה המקובלת נמצאת ביניהם: |פלוטוניום-238. |570 ואט של חום לק״ג, וזמן מחצית חיים של |88 שנים.", hold=0.3)
row(R, "d1", "But heat is not electricity. It can do work only when it |flows from a hot side to a cold side, and |never all of it.",
    "אבל חום הוא לא חשמל. הוא עושה עבודה רק כשהוא |זורם מצד חם לצד קר, |ואף פעם לא כולו.")
row(R, "d2", "The simple way is a |thermocouple: two materials joined together, hot on one side and cold on the other. That makes a |voltage. Nothing moves.",
    "הדרך הפשוטה היא |צמד תרמי: שני חומרים מחוברים, צד חם וצד קר. כך נוצר |מתח. שום דבר לא זז.")
row(R, "d3", "In the Mars rover Perseverance, |two thousand watts of heat become |one hundred and ten watts of electricity. Less than |six percent.",
    "ברכב Perseverance על מאדים |2,000 ואט של חום הופכים |ל-110 ואט של חשמל. פחות |מ-6%.")
row(R, "d4", "A |Stirling engine could reach about |thirty percent. But it has moving parts, and nobody can repair them there. So far, no mission has used one |for its power.",
    "|מנוע סטירלינג יכול להגיע |לכ-30%. אבל יש בו חלקים נעים, ושם אין מי שיתקן. עד היום אף משימה לא קיבלה ממנו |חשמל.", hold=0.3)
row(R, "e1", "For kilowatts, there is the nuclear |reactor. It splits atoms in a chain reaction, and its rate can be |controlled.",
    "לקילוואטים יש |כור גרעיני. הוא מבקע אטומים בתגובת שרשרת, ואת הקצב שלו אפשר |לקבוע.")
row(R, "e2", "The United States flew one, in |nineteen sixty-five. It worked for |forty-three days, and stopped. Not because of the reactor. Because of a |voltage regulator.",
    "ארצות הברית הטיסה אחד, |ב-1965. הוא עבד |43 ימים, ונעצר. לא בגלל הכור. בגלל |מווסת מתח.", hold=0.4)
row(R, "f1", "So when do we give up the Sun? When it is |too far, beyond Jupiter. When it |disappears for weeks, as in the night of the Moon. Or when a |crew needs a lot of power for a short time.",
    "אז מתי מוותרים על השמש? כשהיא |רחוקה מדי, מעבר לצדק. כשהיא |נעלמת לשבועות, כמו בלילה על הירח. או כשצוות |צריך הרבה הספק לזמן קצר.")
row(R, "f2", "Near the Earth, almost never. For our satellite, |three of these generators would weigh |one hundred and thirty-five kilograms. A |third of the satellite.",
    "ליד כדור הארץ, כמעט אף פעם. ללוויין שלנו היו דרושים |שלושה גנרטורים כאלה, |135 ק״ג. |שליש מהלוויין.", hold=0.4)
row(R, "g1", "Three things to remember. A |fuel cell is for days and weeks of high power.",
    "שלושה דברים לזכור. |תא דלק מתאים לימים ולשבועות של הספק גבוה.")
row(R, "g2", "An |isotope gives heat for decades, and a converter turns only a small part of it into electricity.",
    "|איזוטופ נותן חום עשרות שנים, וממיר הופך רק חלק קטן ממנו לחשמל.")
row(R, "g3", "And near the Earth, the |Sun almost always wins.",
    "וליד כדור הארץ, |השמש כמעט תמיד מנצחת.", hold=0.5)
row(R, "h1", "If all this is clear, the |quiz is at the bottom of the page. To go |deeper, just keep reading.",
    "אם הכול ברור, |הבוחן מחכה בתחתית העמוד. כדי |להעמיק, פשוט ממשיכים לקרוא.", hold=1.6)
globals().update(finish(R))
