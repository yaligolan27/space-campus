"""Apollo chapter 5, topic 1 summary video, "The Earth's oblateness and nodal precession" (2026-12-09): the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t1.script.md). Row format as in ch01_t4_script.py
(both languages) and ch04_t2_script.py (niqqud):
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
Numbers follow topic 1 of the chapter (GM = 398,600.4418 km^3/s^2; the J2 formulas take a from the equatorial radius
6,378 km, as the chapter does): in the station's orbit Omega drops about 5 degrees a day and omega rises almost 4
(3.70), the altitude sinks about 2 km a month, the inclination stays; equatorial radius 6,378 km against polar 6,357
km, 21 km; the belt's sideways pull is zero over the equator and the pole and largest at latitude 45, where at 420 km
it is 12 mm/s^2 against 8.6 m/s^2 of gravity, one part in 700; J2 = 0.00108; the book formula dOmega = -2.06474e14
a^-3.5 cos i (1-e^2)^-2 degrees a day: the station (a = 6,798 km, i = 51.6) 4.95 degrees a day westward, a full turn
in 73 days; GPS (20,200 km, 55 degrees) 0.04 a day, about 14 degrees a year; Molniya (e = 0.74) factor 4.9; zero in a
polar orbit, eastward in a retrograde one.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the first topic: who turns the orbit's plane?",
         he="סיכום קצר של הנושא הראשון: מי מסובב את מישור המסלול?",
         say="סיכום קצר של הנושא הראשון: מי מְסוֹבֵב את מישור המסלול?",
         hold=0.3),
    # ---- A · The ideal orbit and orbital perturbations
    dict(id="a1", en="In Kepler's orbit one force acts, the gravity of a spherical Earth, and five of the six elements stay fixed.",
         he="במסלול של קפלר פועל כוח אחד, הכבידה של כדור ארץ כדורי, וחמישה מששת האלמנטים קבועים.",
         say="במסלול של קֶפְּלֶר פועל כוח אחד, הכבידה של כדור ארץ כדורי, וחמישה מששת האלמנטים קבועים.",
         cues=dict(en=["one", "five"], he=["אחד", "וחמישה"])),
    dict(id="a2", en="Track a satellite in the station's orbit for a month, and it isn't so: capital omega drops about five degrees a day, small omega climbs almost four.",
         he="עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אומגה גדולה יורדת כ-5° ביום, ואומגה קטנה עולה כמעט 4°.",
         say="עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אוֹמֶגָה גדולה יורדת כחמש מעלות ביום, וְאוֹמֶגָה קטנה עוֹלָה כמעט ארבע.",
         cues=dict(en=["month", "capital", "small"], he=["חודש", "גדולה", "קטנה"])),
    dict(id="a3", en="The altitude sinks about two kilometers a month. Only the inclination stays put.",
         he="הגובה יורד כשני קילומטרים בחודש. רק הנטייה נשארת במקומה.",
         say="הַגּוֹבַהּ יורד כשני קילומטרים בחודש. רק הנטייה נשארת במקומה.",
         cues=dict(en=["altitude", "inclination"], he=["הגובה", "הנטייה"]), hold=0.3),
    dict(id="a4", en="Any force besides a spherical Earth's gravity is called an orbital perturbation.",
         he="כל כוח חוץ מהכבידה של כדור ארץ כדורי נקרא הפרעת מסלול.",
         cues=dict(en=["perturbation"], he=["הפרעת"])),
    dict(id="a5", en="Perturbations are tiny, but they never let up. So the elements drift slowly, day after day.",
         he="ההפרעות קטנות מאוד, אבל לא מפסיקות לרגע, ולכן האלמנטים משתנים לאט, יום אחרי יום.",
         cues=dict(en=["never", "slowly"], he=["מפסיקות", "לאט"]), hold=0.4),
    # ---- B · A flattened Earth: the belt model
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The biggest comes from the Earth's shape: its equatorial radius is twenty-one kilometers longer than its polar one. That's oblateness.",
         he="הגדולה שבהן נובעת מהצורה של כדור הארץ: הרדיוס שלו במשווה גדול ב-21 ק״מ מהרדיוס בקטבים. זו הפחיסות.",
         say="הגדולה שבהן נובעת מהצורה של כדור הארץ: הרדיוס שלו במשווה גדול בעשרים ואחד קילומטר מהרדיוס בַּקְּטָבִים. זו הַפְּחִיסוּת.",
         cues=dict(en=["radius", "twenty-one", "oblateness"], he=["הרדיוס", "בעשרים", "הפחיסות"])),
    dict(id="b2", en="The belt model pictures it like this: a perfect sphere, plus a belt of mass around the equator.",
         he="מודל החגורה מתאר אותו כך: כדור מושלם, ועוד חגורה של מסה סביב קו המשווה.",
         say="מודל הַחֲגוֹרָה מתאר אותו כך: כדור מושלם, ועוד חֲגוֹרָה של מסה סביב קו המשווה.",
         cues=dict(en=["sphere", "belt"], he=["כדור", "חגורה"])),
    dict(id="b3", en="The sphere pulls the satellite toward the center, as always. The belt adds a small sideways pull, toward the equatorial plane.",
         he="הכדור מושך את הלוויין אל המרכז, כמו תמיד. החגורה מוסיפה משיכה קטנה הצידה, אל מישור המשווה.",
         say="הכדור מושך את הלוויין אֶל המרכז, כמו תמיד. הַחֲגוֹרָה מוסיפה משיכה קטנה הצידה, אֶל מישור המשווה.",
         cues=dict(en=["center", "sideways"], he=["המרכז", "הצידה"])),
    dict(id="b4", en="Over the equator and over the pole the sideways pull is zero. It peaks at latitude forty-five.",
         he="מעל קו המשווה ומעל הקוטב המשיכה הצידית היא אפס. היא הכי גדולה בקו רוחב 45.",
         say="מעל קו המשווה ומעל הַקּוֹטֶב המשיכה הצידית היא אפס. היא הכי גדולה בקו רוחב ארבעים וחמש.",
         cues=dict(en=["equator", "pole", "forty-five"], he=["המשווה", "הקוטב", "ארבעים"])),
    dict(id="b5", en="And even there, at the station's altitude, it's only one seven-hundredth of gravity. Its measure is called J two: just over a thousandth.",
         he="וגם שם, בגובה של תחנת החלל, היא רק אחד חלקי 700 מהכבידה. המספר שמודד אותה נקרא J2: קצת יותר מאלפית.",
         say="וגם שָׁם, בגובה של תחנת החלל, היא רק אחד חלקי שבע מאות מהכבידה. המספר שמודד אותה נקרא ג׳יי שתיים: קצת יותר מֵאַלְפִּית.",
         cues=dict(en=["seven-hundredth", "J"], he=["שבע", "שתיים"]), hold=0.4),
    # ---- C · Precession: the plane turns, it does not fall
    dict(id="T2", dur=0.6),
    dict(id="c1", en="You'd expect a pull toward the equatorial plane to lay the orbit down onto the equator. It doesn't.",
         he="הייתם מצפים שמשיכה אל מישור המשווה תשכיב את המסלול על קו המשווה. זה לא קורה.",
         say="הייתם מצפים שמשיכה אֶל מישור המשווה תשכיב את המסלול על קו המשווה. זה לא קורה.",
         cues=dict(en=["pull", "lay", "doesn't"], he=["שמשיכה", "תשכיב", "לא"])),
    dict(id="c2", en="The satellite circles fast, and its orbit behaves like a spinning top: push it sideways and it doesn't fall. It turns.",
         he="הלוויין מקיף מהר, והמסלול שלו מתנהג כמו סביבון: דוחפים אותו הצידה, והוא לא נופל. הוא מסתובב.",
         cues=dict(en=["top", "fall", "turns"], he=["סביבון", "נופל", "מסתובב"])),
    dict(id="c3", en="On every lap the sideways pull bends the velocity a little, and the satellite crosses the equator slightly before the previous point.",
         he="בכל הקפה, המשיכה הצידית מסיטה מעט את המהירות, והלוויין חוצה את קו המשווה קצת לפני הנקודה הקודמת.",
         say="בכל הַקָּפָה, המשיכה הצידית מסיטה מעט את המהירות, והלוויין חוֹצֶה את קו המשווה קצת לפני הנקודה הקודמת.",
         cues=dict(en=["bends", "crosses"], he=["מסיטה", "חוצה"])),
    dict(id="c4", en="So the line of nodes drifts west, and the whole plane turns around the Earth's axis.",
         he="כך קו הצמתים נודד מערבה, והמישור כולו מסתובב סביב הציר של כדור הארץ.",
         say="כך קו הַצְּמָתִים נודד מַעֲרָבָה, והמישור כולו מסתובב סביב הציר של כדור הארץ.",
         cues=dict(en=["drifts", "turns"], he=["נודד", "מסתובב"])),
    dict(id="c5", en="This is nodal precession: capital omega changes, and the inclination stays as it was.",
         he="זו הפרצסיה של קו הצמתים: אומגה גדולה משתנה, והנטייה נשארת כפי שהייתה.",
         say="זו הַפְּרֶצֶסְיָה של קו הַצְּמָתִים: אוֹמֶגָה גדולה מִשְׁתַּנָּה, והנטייה נשארת כפי שהייתה.",
         cues=dict(en=["capital", "inclination"], he=["אומגה", "והנטייה"]), hold=0.5),
    # ---- D · The rate: the book's formula
    dict(id="T3", dur=0.6),
    dict(id="d1", en="How fast? The course book's formula gives the rate in degrees a day, from three things.",
         he="כמה מהר? הנוסחה של ספר הקורס נותנת את הקצב במעלות ביום, לפי שלושה דברים.",
         say="כמה מהר? הנוסחה של סֵפֶר הקורס נותנת את הקצב במעלות ביום, לפי שלושה דברים.",
         cues=dict(en=["formula", "degrees", "three"], he=["הנוסחה", "במעלות", "שלושה"])),
    dict(id="d2", en="First, altitude, the strongest of all: about five degrees a day for the space station, only about fourteen degrees a year for the GPS satellites.",
         he="הראשון הוא הגובה, והוא החזק מכולם: כ-5° ביום לתחנת החלל, ורק כ-14° בשנה ללווייני GPS.",
         say="הראשון הוא הַגּוֹבַהּ, והוא החזק מכולם: כחמש מעלות ביום לתחנת החלל, ורק כארבע עשרה מעלות בשנה ללווייני ג׳י פי אס.",
         cues=dict(en=["altitude", "five", "fourteen"], he=["הגובה", "כחמש", "כארבע"])),
    dict(id="d3", en="Second, inclination: the rate follows its cosine. In a direct orbit, below ninety degrees, the plane turns west.",
         he="השני הוא הנטייה: הקצב הולך לפי הקוסינוס שלה. במסלול ישר, מתחת ל-90°, המישור מסתובב מערבה.",
         say="השני הוא הנטייה: הקצב הולך לפי הקוסינוס שלה. במסלול ישר, מתחת לתשעים מעלות, המישור מסתובב מַעֲרָבָה.",
         cues=dict(en=["cosine", "west"], he=["הקוסינוס", "מערבה"])),
    dict(id="d4", en="In a polar orbit it doesn't turn at all, and in a retrograde orbit, above ninety, it turns east. We'll need that in the last topic.",
         he="במסלול קוטבי הוא לא מסתובב בכלל, ובמסלול נסוג, מעל 90°, הוא מסתובב מזרחה. את זה נצטרך בנושא האחרון.",
         say="במסלול קוֹטְבִּי הוא לא מסתובב בכלל, ובמסלול נָסוֹג, מעל תשעים מעלות, הוא מסתובב מזרחה. את זה נצטרך בנושא האחרון.",
         cues=dict(en=["polar", "retrograde", "last"], he=["קוטבי", "נסוג", "האחרון"]), hold=0.3),
    dict(id="d5", en="Third, eccentricity: in a very elliptical orbit like Molniya, the rate is almost five times larger.",
         he="השלישי הוא האקסצנטריות: במסלול אליפטי מאוד כמו מולניה, הקצב גדול כמעט פי חמישה.",
         say="השלישי הוא הָאֶקְסְצֶנְטְרִיּוּת: במסלול אֶלִיפְּטִי מאוד כמו מוֹלְנִיָה, הקצב גדול כמעט פי חמישה.",
         cues=dict(en=["eccentricity", "five"], he=["האקסצנטריות", "חמישה"]), hold=0.3),
    dict(id="d6", en="Put in the space station: a semi-major axis of six thousand seven hundred ninety-eight kilometers, an inclination of fifty-one point six degrees. Out comes four point nine five degrees a day, westward.",
         he="מציבים את תחנת החלל: חצי ציר ראשי 6,798 ק״מ ונטייה 51.6°. יוצא 4.95° ביום, מערבה.",
         say="מציבים את תחנת החלל: חצי ציר ראשי שֵׁשֶׁת אלפים שבע מאות תשעים ושמונה קילומטר ונטייה חמישים ואחת נקודה שש מעלות. יוצא ארבע נקודה תשעים וחמש מעלות ביום, מַעֲרָבָה.",
         cues=dict(en=["six", "fifty-one", "four"], he=["ששת", "חמישים", "ארבע"])),
    dict(id="d7", en="So the station's plane completes a full turn in seventy-three days.",
         he="כלומר המישור של תחנת החלל משלים סיבוב שלם ב-73 ימים.",
         say="כלומר המישור של תחנת החלל משלים סיבוב שָׁלֵם בשבעים ושלושה ימים.",
         cues=dict(en=["full"], he=["שלם"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: perturbations are small but persistent, and the biggest is the Earth's oblateness.",
         he="שלושה דברים לקחת מהנושא. אחד: ההפרעות קטנות אבל מתמידות, והגדולה שבהן היא הפחיסות.",
         say="שלושה דברים לקחת מהנושא. אחד: ההפרעות קטנות אבל מתמידות, והגדולה שבהן היא הַפְּחִיסוּת.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="e2", en="Two: the oblateness doesn't topple the orbit. It turns the plane around the Earth's axis, and the inclination stays.",
         he="שניים: הפחיסות לא מפילה את המסלול. היא מסובבת את המישור סביב הציר של כדור הארץ, והנטייה נשארת.",
         say="שניים: הַפְּחִיסוּת לא מפילה את המסלול. היא מְסוֹבֶבֶת את המישור סביב הציר של כדור הארץ, והנטייה נשארת.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="e3", en="Three: the rate depends on altitude, inclination and eccentricity. It plunges with altitude, and vanishes in a polar orbit.",
         he="שלושה: הקצב תלוי בגובה, בנטייה ובאקסצנטריות. הוא צונח עם הגובה, ומתאפס במסלול קוטבי.",
         say="שלושה: הקצב תלוי בגובה, בנטייה וּבָאֶקְסְצֶנְטְרִיּוּת. הוא צונח עם הַגּוֹבַהּ, ומתאפס במסלול קוֹטְבִּי.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="e4", en="But the station's small omega was moving too. The ellipse itself also turns, inside its own plane.",
         he="אבל אומגה קטנה של תחנת החלל זזה גם היא. גם האליפסה עצמה מסתובבת, בתוך המישור שלה.",
         say="אבל אוֹמֶגָה קטנה של תחנת החלל זזה גם היא. גם הָאֶלִיפְּסָה עצמה מסתובבת, בתוך המישור שלה.",
         cues=dict(en=["small", "ellipse"], he=["קטנה", "האליפסה"])),
    dict(id="e5", en="Next topic: apsidal rotation, and who else pulls on the satellite besides the Earth.",
         he="בנושא הבא: סיבוב קו האפסידים, ומי עוד מושך את הלוויין חוץ מכדור הארץ.",
         say="בנושא הבא: סיבוב קו הָאַפְּסִידִים, ומי עוד מושך את הלוויין חוץ מכדור הארץ.",
         cues=dict(en=["apsidal", "who"], he=["האפסידים", "ומי"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D1": ["d1", "d2", "d3", "d4"],
           "D2": ["d5", "d6", "d7"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D1": ["d1", "d2", "d3", "d4"],
           "D2": ["d5", "d6", "d7"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מְסוֹבֵב", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovev"),
    ("a1", "קֶפְּלֶר", "name (Kepler)", "kepler"),
    ("a2", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("a2", "וְאוֹמֶגָה", "Greek letter name", "ve-omega"),
    ("a2", "עוֹלָה", "gender homograph: ola (costs; feminine) vs ole", "ola"),
    ("a3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b1", "בַּקְּטָבִים", "rare plural: ktavim (poles) of kotev", "ba-ktavim"),
    ("b1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("b2", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("b2", "חֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "chagora"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b3", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b4", "הַקּוֹטֶב", "kotev (pole); the bare word can be read ha-kotev / ha-kutav", "ha-kotev"),
    ("b5", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b5", "מֵאַלְפִּית", "rare form: me-alpit (than a thousandth); can be read me'alfit", "me-alpit"),
    ("c1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("c3", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("c4", "הַצְּמָתִים", "rare plural form: tsmatim (nodes)", "ha-tsmatim"),
    ("c4", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("c5", "הַפְּרֶצֶסְיָה", "technical loanword (precession)", "ha-pretsesya"),
    ("c5", "הַצְּמָתִים", "rare plural form: tsmatim (nodes)", "ha-tsmatim"),
    ("c5", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("c5", "מִשְׁתַּנָּה", "gender homograph: mishtana (it changes, feminine) vs mishtane", "mishtana"),
    ("d1", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (he counted)", "sefer"),
    ("d2", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d3", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("d4", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("d4", "נָסוֹג", "technical term: nasog (retrograde)", "nasog"),
    ("d5", "הָאֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ha-ektsentriyut"),
    ("d5", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("d5", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("d6", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("d6", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("d7", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("e1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e2", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e2", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("e3", "וּבָאֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "u-va-ektsentriyut"),
    ("e3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("e3", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("e4", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("e4", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("e5", "הָאַפְּסִידִים", "technical loanword (apsides)", "ha-apsidim"),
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
