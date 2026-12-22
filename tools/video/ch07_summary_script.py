"""Apollo chapter 7 summary video, "The vacuum is not empty" (2026-12-22): the narration, one row per change on screen.

The chapter summary: the whole chapter in one pass (the five topics as five layers added to the view from the space
station's window), how the topics connect (the Sun drives most of the changes; the magnetic field is both the shield
and the trap), the climb from LEO to GEO, three takeaways, the chapter's product handed to the learner without its
numbers, and the bridge to chapter 8 (user rule, 2026-12-21: never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/summary.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages; turned into indices below, counted in the text the voice reads (say for
           Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Numbers follow the chapter summary (content/summary.html) and the five topics, and add no new fact: the Karman line is
an agreement, 100 km in most of the world (FAI) and 80 km in the United States; at 400 km a gas remains that brakes the
satellite and erodes it with atomic oxygen, and its amount changes tenfold and more with solar activity; with no air
there is no convection, and temperature is a balance between radiation absorbed and emitted: a dark surface facing
the Sun heats to 120 degrees, a surface in shadow cools below -100, and a low satellite passes between light and
shadow about 16 times a day; a 1 cm grain at 10 km/s hits like a moving car; as of late 2026 about 47,500 objects are
tracked and about 1.5 million are 1 to 10 cm across; the answers are avoidance, shielding and mitigation; the Sun
sends light, the solar wind and storms in a cycle of about 11 years, cycle 25 peaked in October 2024 and is declining
in December 2026; a moving charge circles a field line, so the Earth's field turns most particles away and builds the
magnetosphere; trapped particles form the Van Allen belts, and over South America, in the South Atlantic Anomaly, the
inner belt comes down to about 200 km; radiation harms in three ways (total dose, a single particle that flips a bit,
charge that builds up and sparks); a storm swells the atmosphere and brings satellites down (February 2022) and shifts
the orbits of thousands of objects; climbing: low LEO (the station) air and atomic oxygen, 800 km the densest debris
and a larger anomaly, navigation orbits at 20,200 km in the heart of the outer belt (total dose), GEO no air and little
debris but charging, and a strong storm can push the magnetosphere in below it; the chapter's product: an observation
satellite launched in 2027 to a sun-synchronous orbit at 550 km for five years, commercial parts, a wall of about 2 mm
of aluminum (97.6 degrees is on screen only); radiation leaves bad pixels in a camera's detector (topic 5); chapter 8:
optics and electro-optical sensing, "how do you photograph from 500 km and see a car?".
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter seven in one picture: what awaits a satellite up there?",
         he="כל הפרק השביעי בתמונה אחת: מה מחכה ללוויין שם למעלה?",
         say="כל הפרק השביעי בתמונה אחת: מה מחכה ללוויין שָׁם למעלה?",
         hold=0.3),
    # ---- A · Back to the window: air, heat and cold
    dict(id="a1", en="Back to the space station's window. The vacuum outside is full, and each topic added a layer to the picture.",
         he="חוזרים לחלון של תחנת החלל. הריק שבחוץ מלא, וכל נושא בפרק הוסיף לתמונה שכבה.",
         say="חוזרים לחלון של תחנת החלל. הָרִיק שבחוץ מָלֵא, וכל נושא בפרק הוסיף לתמונה שִׁכְבָה.",
         cues=dict(en=["window", "full", "layer"], he=["לחלון", "מלא", "שכבה"])),
    dict(id="a2", en="The first layer: air. It has no edge, and the Kármán line is an agreement: a hundred kilometers in most of the world, eighty in the US.",
         he="השכבה הראשונה: אוויר. אין לו קצה, וקו קרמן הוא מוסכמה: 100 ק״מ ברוב העולם, 80 בארצות הברית.",
         say="השכבה הראשונה: אוויר. אין לו קצה, וקו קַרְמָן הוא מוסכמה: מאה קילומטר ברוב העולם, שמונים בארצות הברית.",
         cues=dict(en=["air", "Kármán", "eighty"], he=["אוויר", "קרמן", "שמונים"])),
    dict(id="a3", en="At four hundred kilometers, gas still brakes the satellite, and atomic oxygen erodes its front. With an active Sun, the gas grows tenfold and more.",
         he="בגובה 400 ק״מ נשאר גז שבולם את הלוויין, וחמצן אטומרי ששוחק את החזית. וכשהשמש פעילה, כמות הגז גדלה פי עשרה ויותר.",
         say="בגובה ארבע מאות קילומטר נשאר גז שבולם את הלוויין, וחמצן אָטוֹמָרִי ששוחק את החזית. וכשהשמש פעילה, כמות הגז גְּדֵלָה פי עשרה ויותר.",
         cues=dict(en=["brakes", "oxygen", "tenfold"], he=["שבולם", "אטומרי", "עשרה"]), hold=0.3),
    dict(id="a4", en="The second layer: heat and cold. With no air there's no convection, and temperature is a balance of radiation absorbed and emitted.",
         he="השכבה השנייה: חום וקור. בלי אוויר אין הסעה, והטמפרטורה היא מאזן בין קרינה שנבלעת לקרינה שנפלטת.",
         say="השכבה השנייה: חוֹם וקור. בלי אוויר אין הַסָּעָה, והטמפרטורה היא מאזן בין קרינה שנבלעת לקרינה שנפלטת.",
         cues=dict(en=["heat", "convection", "balance"], he=["חום", "הסעה", "מאזן"])),
    dict(id="a5", en="A dark surface facing the Sun reaches a hundred twenty degrees; in shadow, more than a hundred below zero. And a low satellite goes from light to shadow about sixteen times a day.",
         he="משטח כהה מול השמש מגיע ל-120 מעלות, ובצל ליותר מ-100 מתחת לאפס. ולוויין נמוך עובר בין אור לצל כ-16 פעמים ביממה.",
         say="משטח כהה מול השמש מגיע למאה ועשרים מעלות, וּבַצֵּל ליותר ממאה מתחת לאפס. ולוויין נמוך עובר בין אור לְצֵל כשש עשרה פעמים ביממה.",
         cues=dict(en=["hundred", "shadow", "sixteen"], he=["למאה", "ובצל", "כשש"]), hold=0.4),
    # ---- B · Grains, the Sun, and the price of the shield
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The third layer: grains. Meteoroids, and debris that stays in orbit. A one-centimeter grain at ten kilometers per second hits like a moving car.",
         he="השכבה השלישית: גרגרים. מטאורואידים, וזבל חללי שנשאר במסלול. גרגר של סנטימטר, ב-10 ק״מ בשנייה, פוגע כמו מכונית נוסעת.",
         say="השכבה השלישית: גַּרְגְּרִים. מֵטֵאוֹרוֹאִידִים, וזבל חללי שנשאר במסלול. גַּרְגֵּר של סנטימטר, בעשרה קילומטר בשנייה, פוגע כמו מכונית נוסעת.",
         cues=dict(en=["grains", "debris", "car"], he=["גרגרים", "וזבל", "מכונית"])),
    dict(id="b2", en="As of late twenty twenty-six: about forty-seven thousand five hundred tracked objects, and one and a half million of one to ten centimeters. The answers: avoidance, shielding and debris mitigation.",
         he="נכון לסוף 2026: כ-47,500 עצמים במעקב, וכמיליון וחצי בגודל 1 עד 10 ס״מ. התשובות: התחמקות, מיגון וצמצום פסולת.",
         say="נכון לסוף אלפיים עשרים ושש: כארבעים ושבעה אלף וחמש מאות עֲצָמִים במעקב, וכמיליון וחצי בגודל סנטימטר עד עשרה סנטימטר. התשובות: התחמקות, מיגון וצמצום פסולת.",
         cues=dict(en=["forty-seven", "million", "avoidance"], he=["כארבעים", "וכמיליון", "התחמקות"]), hold=0.3),
    dict(id="b3", en="The fourth layer: the Sun. Light, the solar wind and storms, in a cycle of about eleven years. Cycle twenty-five peaked in October twenty twenty-four, and is now declining.",
         he="השכבה הרביעית: השמש. אור, רוח שמש וסערות, במחזור של כ-11 שנים. מחזור 25 הגיע לשיא באוקטובר 2024, ועכשיו הוא בירידה.",
         say="השכבה הרביעית: השמש. אור, רוח שמש וסערות, במחזור של כאחת עשרה שנים. מחזור עשרים וחמש הגיע לשיא באוקטובר אלפיים עשרים וארבע, ועכשיו הוא בירידה.",
         cues=dict(en=["Sun", "eleven", "declining"], he=["השמש", "כאחת", "בירידה"])),
    dict(id="b4", en="A moving charge circles a magnetic field line. So the Earth's field turns most particles away, and builds a bubble around us: the magnetosphere.",
         he="מטען שנע בשדה מגנטי מסתובב סביב קו השדה. לכן השדה של כדור הארץ מסיט את רוב החלקיקים, ובונה סביבנו בועה: המגנטוספרה.",
         say="מטען שנע בשדה מגנטי מסתובב סביב קו השדה. לכן השדה של כדור הארץ מסיט את רוב החלקיקים, ובונה סביבנו בועה: הַמַּגְנֶטוֹסְפֵרָה.",
         cues=dict(en=["circles", "away", "magnetosphere"], he=["מסתובב", "מסיט", "המגנטוספרה"]), hold=0.3),
    dict(id="b5", en="The fifth layer is the price of that shield: trapped particles form the Van Allen belts. And in the South Atlantic Anomaly, over South America, the inner belt dips to about two hundred kilometers.",
         he="השכבה החמישית היא המחיר של המגן הזה: חלקיקים שנלכדו בו יוצרים את חגורות ואן אלן. ובאנומליה הדרום-אטלנטית, מעל דרום אמריקה, החגורה הפנימית יורדת עד כ-200 ק״מ.",
         say="השכבה החמישית היא המחיר של הַמָּגֵן הזה: חלקיקים שנלכדו בו יוצרים את חֲגוֹרוֹת וָאן אָלֶן. וּבָאָנוֹמַלְיָה הדרום-אטלנטית, מעל דרום אמריקה, הַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר.",
         cues=dict(en=["price", "trapped", "Anomaly"], he=["המחיר", "שנלכדו", "ובאנומליה"])),
    dict(id="b6", en="Radiation harms in three ways: a total dose that wears parts out, one particle that flips a bit, and charge that builds up into a spark.",
         he="והקרינה פוגעת בשלוש דרכים: מינון מצטבר ששוחק רכיבים, חלקיק בודד שהופך ביט, ומטען שמצטבר ומתפרק בניצוץ.",
         say="והקרינה פוגעת בשלוש דרכים: מינון מצטבר ששוחק רכיבים, חלקיק בודד שהופך בִּיט, ומטען שמצטבר ומתפרק בניצוץ.",
         cues=dict(en=["dose", "bit", "spark"], he=["מינון", "ביט", "בניצוץ"]), hold=0.4),
    # ---- C · Not five dangers: one Sun behind them
    dict(id="T2", dur=0.6),
    dict(id="c1", en="But the hazards are linked, and the Sun links them. A solar storm swells the atmosphere and brings satellites down, as in February twenty twenty-two.",
         he="אבל הסכנות קשורות, והשמש קושרת אותן. סערה מהשמש מנפחת את האטמוספרה ומורידה לוויינים, כמו בפברואר 2022.",
         say="אבל הסכנות קשורות, והשמש קושרת אותן. סערה מהשמש מנפחת את הָאַטְמוֹסְפֵרָה ומורידה לוויינים, כמו בפברואר אלפיים עשרים ושתיים.",
         cues=dict(en=["linked", "swells", "February"], he=["קשורות", "מנפחת", "בפברואר"])),
    dict(id="c2", en="It also shifts the orbits of thousands of objects, so collisions are harder to predict.",
         he="והיא משנה מסלולים של אלפי עצמים, ולכן קשה יותר לחזות התנגשויות.",
         say="והיא מְשַׁנָּה מסלולים של אלפי עֲצָמִים, ולכן קשה יותר לחזות התנגשויות.",
         cues=dict(en=["orbits", "collisions"], he=["מסלולים", "התנגשויות"]), hold=0.4),
    # ---- D · Up the orbits: from LEO to GEO
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now let's climb the orbits of chapter four. In low LEO, like the space station, air and atomic oxygen rule, and the Sun decides how much.",
         he="עכשיו נעלה במסלולים של פרק 4. ב-LEO הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן האטומרי, והשמש קובעת כמה.",
         say="עכשיו נַעֲלֶה במסלולים של פרק ארבע. בְּלִיאוֹ הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן הָאָטוֹמָרִי, והשמש קובעת כמה.",
         cues=dict(en=["climb", "LEO", "Sun"], he=["נעלה", "בליאו", "והשמש"])),
    dict(id="d2", en="At eight hundred kilometers the air is almost gone, but the debris is densest there, and the anomaly is larger.",
         he="בגובה 800 ק״מ האוויר כמעט נעלם, אבל שם צפיפות הפסולת הגבוהה ביותר, והאנומליה גדולה יותר.",
         say="בגובה שמונה מאות קילומטר האוויר כמעט נעלם, אבל שָׁם צפיפות הפסולת הגבוהה ביותר, וְהָאָנוֹמַלְיָה גדולה יותר.",
         cues=dict(en=["eight", "debris", "anomaly"], he=["שמונה", "הפסולת", "והאנומליה"])),
    dict(id="d3", en="Navigation orbits, at twenty thousand two hundred kilometers, run through the heart of the outer belt: total dose is the main enemy.",
         he="מסלולי הניווט, בגובה 20,200 ק״מ, עוברים בלב החגורה החיצונית: שם המינון המצטבר הוא האויב העיקרי.",
         say="מסלולי הניווט, בגובה עשרים אלף ומאתיים קילומטר, עוברים בלב הַחֲגוֹרָה החיצונית: שָׁם המינון המצטבר הוא האויב העיקרי.",
         cues=dict(en=["Navigation", "heart", "dose"], he=["הניווט", "בלב", "המינון"])),
    dict(id="d4", en="In GEO there's no air and little debris. But electrons charge the satellite, and a strong storm can push the magnetosphere in below it.",
         he="וב-GEO אין אוויר והפסולת מעטה. אבל אלקטרונים טוענים את הלוויין, וסערה חזקה יכולה לדחוס את המגנטוספרה עד מתחת לגובה שלו.",
         say="וּבְגִ׳יאוֹ אין אוויר והפסולת מְעַטָּה. אבל אלקטרונים טוענים את הלוויין, וסערה חזקה יכולה לדחוס את הַמַּגְנֶטוֹסְפֵרָה עד מתחת לגובה שלו.",
         cues=dict(en=["air", "electrons", "storm"], he=["אוויר", "אלקטרונים", "וסערה"]), hold=0.5),
    # ---- E · Three things to take away from the chapter
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from the chapter. One: the vacuum is not empty: air, heat and cold, grains and charged particles.",
         he="שלושה דברים לקחת מהפרק. אחד: הריק איננו ריק: אוויר, חום וקור, גרגרים וחלקיקים טעונים.",
         say="שלושה דברים לקחת מהפרק. אחד: הָרִיק איננו רֵיק: אוויר, חוֹם וקור, גַּרְגְּרִים וחלקיקים טעונים.",
         cues=dict(en=["One", "empty"], he=["אחד", "ריק"])),
    dict(id="e2", en="Two: every orbit has its own environment, so protection starts from the orbit and the mission.",
         he="שניים: לכל מסלול סביבה משלו, ולכן ההגנה מתחילה מהמסלול ומהמשימה.",
         cues=dict(en=["Two", "own", "protection"], he=["שניים", "משלו", "ההגנה"])),
    dict(id="e3", en="Three: the Sun moves the whole picture, in a cycle of about eleven years, and in storms that come even as it declines.",
         he="שלושה: השמש מזיזה את כל התמונה, במחזור של כ-11 שנים, ובסערות שמגיעות גם כשהמחזור בירידה.",
         say="שלושה: השמש מזיזה את כל התמונה, במחזור של כאחת עשרה שנים, ובסערות שמגיעות גם כשהמחזור בירידה.",
         cues=dict(en=["Three", "storms"], he=["שלושה", "ובסערות"]), hold=0.5),
    # ---- F · Your turn; the next chapter
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Now it's your turn. In twenty twenty-seven, a small company will launch an observation satellite into a sun-synchronous orbit at five hundred fifty kilometers, for five years.",
         he="ועכשיו תורכם. חברה קטנה תשגר ב-2027 לוויין תצפית למסלול הליוסינכרוני בגובה 550 ק״מ, לחמש שנים.",
         say="ועכשיו תּוֹרְכֶם. חברה קטנה תשגר באלפיים עשרים ושבע לוויין תצפית למסלול הֶלְיוֹסִינְכְרוֹנִי בגובה חמש מאות וחמישים קילומטר, לחמש שנים.",
         cues=dict(en=["turn", "sun-synchronous", "years"], he=["תורכם", "הליוסינכרוני", "שנים"])),
    dict(id="f2", en="To save money it is built from ordinary commercial parts, and its wall is thin: about two millimeters of aluminum.",
         he="כדי לחסוך הוא בנוי מרכיבים מסחריים רגילים, והדופן שלו דקה: כ-2 מ״מ אלומיניום.",
         say="כדי לחסוך הוא בנוי מרכיבים מסחריים רגילים, והדופן שלו דקה: כשני מילימטר אלומיניום.",
         cues=dict(en=["commercial", "wall"], he=["מסחריים", "והדופן"])),
    dict(id="f3", en="Write the company an environment report: the three main hazards, a number and a protection for each, and what the solar cycle will change during the mission.",
         he="כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מספר והגנה לכל אחת, ומה ישנה מחזור השמש במהלך המשימה.",
         say="כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מִסְפָּר והגנה לכל אחת, ומה יְשַׁנֶּה מחזור השמש במהלך המשימה.",
         cues=dict(en=["report", "number", "protection", "solar"], he=["דוח", "מספר", "והגנה", "מחזור"]), hold=0.5),
    dict(id="f4", en="And this satellite is built to take pictures. Its camera is exposed too: radiation leaves bad pixels in its detector.",
         he="והלוויין הזה נבנה כדי לצלם. גם המצלמה שלו חשופה: הקרינה משאירה בגלאי שלה פיקסלים פגומים.",
         say="והלוויין הזה נבנה כדי לצלם. גם המצלמה שלו חשופה: הקרינה משאירה בַּגַּלַּאי שלה פיקסלים פגומים.",
         cues=dict(en=["pictures", "camera", "pixels"], he=["לצלם", "המצלמה", "פיקסלים"])),
    dict(id="f5", en="So how do you photograph from five hundred kilometers and see a car? That's the next chapter: optics and electro-optical sensing.",
         he="אז איך מצלמים מגובה 500 קילומטר ורואים מכונית? זה הפרק הבא: אופטיקה וחישה אלקטרו-אופטית.",
         say="אז איך מצלמים מגובה חמש מאות קילומטר ורואים מכונית? זה הפרק הבא: אופטיקה וחישה אֶלֶקְטְרוֹ-אוֹפְּטִית.",
         cues=dict(en=["photograph", "car", "next"], he=["מצלמים", "מכונית", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a1", "הָרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ha-rik"),
    ("a1", "מָלֵא", "homograph: male (full) vs mile (he filled)", "male"),
    ("a1", "שִׁכְבָה", "homograph: shichva (a layer) vs shakhva (she lay down)", "shichva"),
    ("a2", "קַרְמָן", "name (Karman)", "karman"),
    ("a3", "אָטוֹמָרִי", "the chapter's term atomari (atomic, of oxygen): rare word", "atomari"),
    ("a3", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("a4", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("a4", "הַסָּעָה", "homograph: hasa'a (convection; a ride) vs hasi'a (he moved)", "hasa'a"),
    ("a5", "וּבַצֵּל", "homograph: tsel (shadow) vs tsal (roasting)", "u-va-tsel"),
    ("a5", "לְצֵל", "homograph: tsel (shadow) vs tsal (roasting)", "le-tsel"),
    ("b1", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
    ("b1", "מֵטֵאוֹרוֹאִידִים", "technical loanword (meteoroids)", "meteoro'idim"),
    ("b1", "גַּרְגֵּר", "garger (a grain): the bare letters can be read gargar or girger", "garger"),
    ("b2", "עֲצָמִים", "homograph: atsamim (objects) vs atsumim (huge, mighty)", "atsamim"),
    ("b4", "הַמַּגְנֶטוֹסְפֵרָה", "technical loanword (magnetosphere)", "ha-magnetosfera"),
    ("b5", "הַמָּגֵן", "homograph: magen (a shield) vs megen (protects)", "ha-magen"),
    ("b5", "חֲגוֹרוֹת", "homograph: chagora (a belt) vs chagura (girded)", "chagorot"),
    ("b5", "וָאן", "name (Van Allen)", "van"),
    ("b5", "אָלֶן", "name (Van Allen)", "alen"),
    ("b5", "וּבָאָנוֹמַלְיָה", "technical loanword (anomaly)", "u-va-anomalya"),
    ("b5", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("b6", "בִּיט", "loanword (bit): the bare letters can be read bayit (a house) or beit", "bit"),
    ("c1", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("c2", "מְשַׁנָּה", "gender homograph: meshana (she changes) vs meshane / mishne", "meshana"),
    ("c2", "עֲצָמִים", "homograph: atsamim (objects) vs atsumim (huge, mighty)", "atsamim"),
    ("d1", "נַעֲלֶה", "homograph: na'ale (we will go up) vs na'ala (lofty)", "na'ale"),
    ("d1", "בְּלִיאוֹ", "LEO said as a word, as in the field", "be-li-o"),
    ("d1", "הָאָטוֹמָרִי", "the chapter's term atomari (atomic, of oxygen): rare word", "ha-atomari"),
    ("d2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d2", "וְהָאָנוֹמַלְיָה", "technical loanword (anomaly)", "ve-ha-anomalya"),
    ("d3", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("d3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d4", "וּבְגִ׳יאוֹ", "GEO said as a word", "u-ve-ji-o"),
    ("d4", "מְעַטָּה", "homograph: me'ata (little, feminine) vs ma'ate (a cloak, a mantle)", "me'ata"),
    ("d4", "הַמַּגְנֶטוֹסְפֵרָה", "technical loanword (magnetosphere)", "ha-magnetosfera"),
    ("e1", "הָרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ha-rik"),
    ("e1", "רֵיק", "homograph: rek (empty) vs rik (a vacuum)", "rek"),
    ("e1", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("e1", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
    ("f1", "תּוֹרְכֶם", "rare form: torkhem (your turn)", "torkhem"),
    ("f1", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("f3", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("f3", "יְשַׁנֶּה", "homograph: yeshane (will change) vs yashan (old; sleeps)", "yeshane"),
    ("f4", "בַּגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ba-galai"),
    ("f5", "אֶלֶקְטְרוֹ-אוֹפְּטִית", "technical loanword (electro-optical)", "elektro-optit"),
]


def spoken(rid, lang):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    w = "".join(ch for ch in w if not "֑" <= ch <= "ׇ")     # niqqud in say (see NIQQUD above) is not part of the cue word
    return w.strip(".,:;?!\"'()").replace("־", "-")


def _cue_indices():
    """Cue words -> word indices in the spoken text (each searched after the previous cue)."""
    for r in ROWS:
        if "cues" not in r: continue
        for lang, cs in r["cues"].items():
            words = [_strip(w) for w in spoken(r["id"], lang).split()]
            out, k = [], 0
            for c in cs:
                if isinstance(c, int): i = c
                else:
                    try: i = words.index(c, k)
                    except ValueError: raise SystemExit(f"row {r['id']} ({lang}): cue word {c!r} not found after word {k} in {words}")
                out.append(i); k = i + 1
            r["cues"][lang] = out


_cue_indices()
