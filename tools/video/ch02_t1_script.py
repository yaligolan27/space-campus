"""Apollo chapter 2, topic 1 summary video, "The ellipse: the shape of the orbit" (2026-12-09), English and Hebrew: the
narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t1.script.md). Row format as in ch01_t4_script.py:
  en       the English narration, word for word what the voice reads: numbers as they are spoken, units spelled out,
           Greek letters as words. It is never shown: the caption is the Hebrew line in both versions
  he       the Hebrew narration, which is also the caption in both versions
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), symbols and acronyms as they are spoken, and niqqud on the words listed in MARKED
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads, each cue searched after the previous one (niqqud is ignored). en and he
           hold the same number of cues in the same order: cue k is the same picture change in both languages
TAKES lists, per language, which rows each narration take holds, in spoken order (the same grouping in both).
Storyboard for the producer: courses/apollo/chapters/02-orbital-elements/videos/plan.md (its last section, "English
version", lists the English terms of the narration).
Numbers follow topic 1 of the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): the circle at
420 km, 7.66 km/s; a push to 8.5 km/s at that point lifts the opposite side to about 4,500 km (4,498) and a push to
10 km/s to more than 32,000 km (32,678); braking to 7.6 km/s lowers the opposite side to about 200 km (207, on screen);
e = c/a; at e = 0.1 the focus is a tenth of a from the centre and the width is smaller than the length by half a
percent (b/a = 0.995); the station's eccentricity is below 0.001, Molniya 0.74; Molniya's perigee is 500 km up and its
apogee 39,880 km up (a = 26,561 km); heights are distances from the centre minus 6,371 km.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the first topic: what happens to an orbit when the speed isn't exactly the circular speed?",
         he="סיכום קצר של הנושא הראשון: מה קורה למסלול כשהמהירות אינה בדיוק המהירות המעגלית?", hold=0.3),
    # ---- A · One push stretches the circle
    dict(id="a1", en="A satellite orbits the Earth in a circle, four hundred twenty kilometers up. Its speed: seven point six six kilometers per second.",
         he="לוויין מקיף את כדור הארץ במעגל, בגובה 420 ק״מ. המהירות שלו: 7.66 ק״מ בשנייה.",
         say="לוויין מקיף את כדור הארץ במעגל, בגובה ארבע מאות ועשרים קילומטר. המהירות שלו: שבע נקודה שישים ושש קילומטר בשנייה.",
         cues=dict(en=["circle", "seven"], he=["במעגל", "שבע"])),
    dict(id="a2", en="At one point it gets a short push, forward: eight point five kilometers per second.",
         he="בנקודה אחת נותנים לו דחיפה קצרה, קדימה: 8.5 ק״מ בשנייה.",
         say="בנקודה אחת נותנים לו דחיפה קצרה, קדימה: שמונה וחצי קילומטר בשנייה.", cues=dict(en=["push", "eight"], he=["דחיפה", "שמונה"])),
    dict(id="a3", en="It doesn't move to a higher circle, and it doesn't spiral away. The orbit stretches, and closes.",
         he="הוא לא עובר למעגל גבוה יותר, וגם לא מתרחק בספירלה. המסלול נמתח, ונסגר.",
         say="הוא לא עובר למעגל גבוה יותר, וגם לא מתרחק בִּסְפִּירָלָה. המסלול נמתח, ונסגר.",
         cues=dict(en=["higher", "spiral", "stretches"], he=["למעגל", "בספירלה", "נמתח"]), hold=0.3),
    dict(id="a4", en="The push point stays where it was, four hundred twenty kilometers up. What rises is the opposite side: to about four thousand five hundred kilometers.",
         he="נקודת הדחיפה נשארת במקומה, בגובה 420 ק״מ. מה שעולה הוא הצד הנגדי: עד כ-4,500 ק״מ.",
         say="נקודת הדחיפה נשארת במקומה, בגובה ארבע מאות ועשרים קילומטר. מה שעולה הוא הצד הנגדי: עד כארבעת אלפים וחמש מאות קילומטר.",
         cues=dict(en=["stays", "opposite", "about"], he=["נשארת", "הנגדי", "כארבעת"])),
    dict(id="a4b", en="A bigger push, to ten kilometers per second, lifts it to more than thirty-two thousand kilometers.",
         he="דחיפה גדולה יותר, ל-10 ק״מ בשנייה, מרימה אותו ליותר מ-32,000 ק״מ.",
         say="דחיפה גדולה יותר, לעשרה קילומטר בשנייה, מרימה אותו ליותר משלושים ושניים אלף קילומטר.",
         cues=dict(en=["ten", "more"], he=["לעשרה", "ליותר"]), hold=0.3),
    dict(id="a5", en="Why does it come back? Moving away, it climbs against gravity and loses speed, like a ball thrown upward. On the opposite side it's already too slow, and falls back.",
         he="למה הוא חוזר? כשהוא מתרחק הוא מטפס נגד הכבידה ומאבד מהירות, כמו כדור שנזרק למעלה. בצד הנגדי הוא כבר איטי מדי, ונופל חזרה.",
         say="למה הוא חוזר? כשהוא מתרחק הוא מטפס נגד הכבידה ומאבד מהירות, כמו כדור שנזרק למעלה. בצד הנגדי הוא כבר איטי מִדַּי, ונופל חזרה.",
         cues=dict(en=["climbs", "ball", "slow"], he=["מטפס", "כדור", "איטי"]), hold=0.3),
    dict(id="a6", en="Braking does the same thing, in reverse: it lowers the opposite side. That's how a spacecraft is brought home.",
         he="בלימה עושה את אותו דבר, בכיוון ההפוך: היא מורידה את הצד הנגדי. כך מחזירים חללית הביתה.",
         cues=dict(en=["Braking", "lowers", "spacecraft"], he=["בלימה", "מורידה", "חללית"]), hold=0.5),
    # ---- B · The ellipse, its foci, and Kepler's first law
    dict(id="T1", dur=0.6),
    dict(id="b1", en="This shape has a name, an ellipse, and you can draw one: two pins, a loose string, and a pencil that pulls it tight.",
         he="לצורה הזאת יש שם, אליפסה, ואפשר לצייר אותה: שני נעצים, חוט רפוי, ועיפרון שמותח אותו.",
         say="לצורה הזאת יש שֵׁם, אליפסה, ואפשר לצייר אותה: שני נְעָצִים, חוט רפוי, ועיפרון שמותח אותו.",
         cues=dict(en=["ellipse", "pins", "loose", "pencil"], he=["אליפסה", "נעצים", "חוט", "ועיפרון"])),
    dict(id="b2", en="The string doesn't stretch, so the sum of the distances to both pins is constant, at every point on the curve. The pins are the ellipse's foci.",
         he="החוט לא מתארך, ולכן סכום המרחקים משני הנעצים קבוע, בכל נקודה על הקו. הנעצים הם המוקדים של האליפסה.",
         say="החוט לא מתארך, ולכן סכום המרחקים משני הַנְּעָצִים קבוע, בכל נקודה על הקו. הַנְּעָצִים הם הַמּוֹקְדִים של האליפסה.",
         cues=dict(en=["sum", "foci"], he=["סכום", "המוקדים"]), hold=0.3),
    dict(id="b3", en="Bring the foci together, and the ellipse gets rounder. When they meet, you get a circle.",
         he="מקרבים את המוקדים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.",
         say="מקרבים את הַמּוֹקְדִים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.",
         cues=dict(en=["Bring", "circle"], he=["מקרבים", "מעגל"])),
    dict(id="b4", en="And where is the Earth? Not at the center. It sits at one of the foci. That's Kepler's first law.",
         he="ואיפה כדור הארץ? לא במרכז. הוא נמצא באחד המוקדים. זה החוק הראשון של קפלר.",
         say="ואיפה כדור הארץ? לא במרכז. הוא נמצא באחד הַמּוֹקְדִים. זה החוק הראשון של קֶפְּלֶר.",
         cues=dict(en=["center", "one", "Kepler's"], he=["במרכז", "באחד", "החוק"]), hold=0.3),
    dict(id="b5", en="At the other focus there is nothing. It's an empty point in space, needed only to define the shape.",
         he="במוקד השני אין שום דבר. הוא נקודה ריקה בחלל, שנחוצה רק כדי להגדיר את הצורה.",
         cues=dict(en=["empty"], he=["ריקה"]), hold=0.4),
    # ---- C · Semi-major axis and eccentricity
    dict(id="T2", dur=0.6),
    dict(id="c1", en="To describe an ellipse you need two numbers. The first is the semi-major axis: half of its length. It sets the size.",
         he="כדי לתאר אליפסה צריך שני מספרים. הראשון הוא חצי הציר הראשי: חצי מהאורך שלה. הוא קובע את הגודל.",
         cues=dict(en=["axis", "size"], he=["הראשי", "הגודל"])),
    dict(id="c2", en="The second is the eccentricity: the distance from center to focus, divided by the semi-major axis.",
         he="השני הוא האקסצנטריות: המרחק מהמרכז אל המוקד, חלקי חצי הציר הראשי.",
         say="השני הוא הָאֶקְסְצֶנְטְרִיּוּת: המרחק מהמרכז אל המוקד, חֶלְקֵי חצי הציר הראשי.",
         cues=dict(en=["eccentricity", "distance", "divided"], he=["האקסצנטריות", "המרחק", "חלקי"]), hold=0.4),
    dict(id="c3", en="At eccentricity zero you get a circle. As it approaches one, the ellipse grows long and narrow.",
         he="באקסצנטריות 0 מתקבל מעגל. כשהיא מתקרבת ל-1, האליפסה נעשית ארוכה וצרה.",
         say="בְּאֶקְסְצֶנְטְרִיּוּת אפס מתקבל מעגל. כשהיא מתקרבת לאחת, האליפסה נעשית ארוכה וצרה.",
         cues=dict(en=["circle", "long"], he=["מעגל", "ארוכה"])),
    dict(id="c4", en="But notice: at eccentricity zero point one, the Earth is already off-center by a tenth, while the width is only half a percent less than the length.",
         he="אבל שימו לב: באקסצנטריות 0.1 כדור הארץ כבר מוזז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.",
         say="אבל שימו לב: בְּאֶקְסְצֶנְטְרִיּוּת אפס נקודה אחת כדור הארץ כבר מוּזָז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.",
         cues=dict(en=["off-center", "width"], he=["מוזז", "והרוחב"])),
    dict(id="c5", en="Eccentricity doesn't measure how squashed the ellipse is. It measures how far the focus is from the center.",
         he="האקסצנטריות לא מודדת כמה האליפסה מעוכה. היא מודדת כמה המוקד רחוק מהמרכז.",
         say="הָאֶקְסְצֶנְטְרִיּוּת לא מודדת כמה האליפסה מעוכה. היא מודדת כמה המוקד רחוק מהמרכז.",
         cues=dict(en=["squashed", "focus"], he=["מעוכה", "המוקד"]), hold=0.3),
    dict(id="c6", en="For the space station it's less than one thousandth. For Molniya satellites: zero point seven four.",
         he="אצל תחנת החלל היא קטנה מאלפית. אצל לווייני מולניה: 0.74.",
         say="אצל תחנת החלל היא קטנה מֵאַלְפִּית. אצל לווייני מוֹלְנִיָה: אפס נקודה שבעים וארבע.",
         cues=dict(en=["space", "Molniya"], he=["תחנת", "לווייני"]), hold=0.4),
    # ---- D · Perigee and apogee
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The two ends of the major axis have names. The point closest to the Earth is the perigee, and the farthest is the apogee.",
         he="לשני הקצוות של הציר הראשי יש שמות. הנקודה הקרובה ביותר לכדור הארץ היא הפריגיאה, והרחוקה ביותר היא האפוגיאה.",
         say="לשני הקצוות של הציר הראשי יש שמות. הנקודה הקרובה ביותר לכדור הארץ היא הַפֶּרִיגֵיאָה, והרחוקה ביותר היא הָאַפּוֹגֵיאָה.",
         cues=dict(en=["perigee", "apogee"], he=["הפריגיאה", "האפוגיאה"])),
    dict(id="d2", en="The semi-major axis is the average of these two distances.",
         he="חצי הציר הראשי הוא הממוצע של שני המרחקים האלה.", cues=dict(en=["average"], he=["הממוצע"])),
    dict(id="d3", en="Notice: these are distances from the Earth's center, not heights. To get a height, subtract the Earth's radius: six thousand three hundred seventy-one kilometers.",
         he="שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גבהים. כדי לקבל גובה מחסירים 6,371 ק״מ, הרדיוס של כדור הארץ.",
         say="שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גְּבָהִים. כדי לקבל גובה מחסירים שישת אלפים שלוש מאות שבעים ואחד קילומטר, הרדיוס של כדור הארץ.",
         cues=dict(en=["center", "subtract"], he=["ממרכז", "מחסירים"]), hold=0.3),
    dict(id="d4", en="On a Molniya orbit, for example: the perigee is only five hundred kilometers up, and the apogee thirty-nine thousand eight hundred eighty kilometers up.",
         he="במסלול מולניה, למשל: הפריגיאה בגובה 500 ק״מ בלבד, והאפוגיאה בגובה 39,880 ק״מ.",
         say="במסלול מוֹלְנִיָה, למשל: הַפֶּרִיגֵיאָה בגובה חמש מאות קילומטר בלבד, וְהָאַפּוֹגֵיאָה בגובה שלושים ותשעה אלף שמונה מאות ושמונים קילומטר.",
         cues=dict(en=["perigee", "apogee"], he=["הפריגיאה", "והאפוגיאה"]), hold=0.3),
    dict(id="d5", en="One number for height can no longer describe such an orbit. Two numbers can: the semi-major axis and the eccentricity.",
         he="מספר אחד של גובה כבר לא מתאר מסלול כזה. שני מספרים, כן: חצי הציר הראשי והאקסצנטריות.",
         say="מספר אחד של גובה כבר לא מתאר מסלול כזה. שני מספרים, כן: חצי הציר הראשי וְהָאֶקְסְצֶנְטְרִיּוּת.",
         cues=dict(en=["Two", "axis"], he=["שני", "הראשי"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="Changing the speed at one point changes the opposite side of the orbit, and the orbit stays closed: an ellipse.",
         he="שינוי מהירות בנקודה אחת משנה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה.",
         say="שינוי מהירות בנקודה אחת מְשַׁנֶּה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה."),
    dict(id="e3", en="The Earth sits at a focus of the ellipse, not at its center. That's Kepler's first law.",
         he="כדור הארץ נמצא במוקד של האליפסה, לא במרכז שלה. זה החוק הראשון של קפלר.",
         say="כדור הארץ נמצא במוקד של האליפסה, לא במרכז שלה. זה החוק הראשון של קֶפְּלֶר."),
    dict(id="e4", en="The semi-major axis sets the size, and the eccentricity sets the shape. Perigee and apogee are the nearest and the farthest points.",
         he="חצי הציר הראשי קובע את הגודל, והאקסצנטריות קובעת את הצורה. הפריגיאה והאפוגיאה הן הנקודה הקרובה והנקודה הרחוקה.",
         say="חצי הציר הראשי קובע את הגודל, וְהָאֶקְסְצֶנְטְרִיּוּת קובעת את הצורה. הַפֶּרִיגֵיאָה וְהָאַפּוֹגֵיאָה הן הנקודה הקרובה והנקודה הרחוקה.",
         hold=0.4),
    dict(id="e5", en="An ellipse is only a line. Where on it is the satellite fast, and where slow? That's the next topic: Kepler's laws.",
         he="אליפסה היא רק קו. איפה הלוויין נע עליה מהר, ואיפה לאט? בנושא הבא: חוקי קפלר.",
         say="אליפסה היא רק קו. איפה הלוויין נע עָלֶיהָ מהר, ואיפה לאט? בנושא הבא: חוקי קֶפְּלֶר.",
         cues=dict(en=["fast", "next"], he=["מהר", "בנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["a4b", "a5", "a6"],
           "C": ["b1", "b2", "b3", "b4", "b5"],
           "D": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "E": ["d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["a4b", "a5", "a6"],
           "C": ["b1", "b2", "b3", "b4", "b5"],
           "D": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "E": ["d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
# Empty until the takes are recorded and transcribed.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# Every vocalized word of say: (row id, the word exactly as in say, why it is vocalized, the intended reading in Latin
# letters). Listen to each of them in the take before it is used; the transcript check cannot tell a wrong reading.
MARKED = [
    ("a3", "בִּסְפִּירָלָה", "loanword with a prefix: in a spiral", "bi-spirala"),
    ("a5", "מִדַּי", "homograph: midai (too much) vs madei (uniforms of) and midei (every)", "midai"),
    ("b1", "שֵׁם", "homograph: shem (a name) vs sham (there)", "shem"),
    ("b1", "נְעָצִים", "uncommon word: thumbtacks", "ne'atsim"),
    ("b2", "הַנְּעָצִים", "uncommon word: the thumbtacks", "ha-ne'atsim"),
    ("b2", "הַנְּעָצִים", "uncommon word: the thumbtacks", "ha-ne'atsim"),
    ("b2", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b3", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b4", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b4", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("c2", "הָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ha-ektsentriyut"),
    ("c2", "חֶלְקֵי", "homograph: khelkei (divided by) vs khelki (partial)", "khelkei"),
    ("c3", "בְּאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "be-ektsentriyut"),
    ("c4", "בְּאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "be-ektsentriyut"),
    ("c4", "מוּזָז", "uncommon passive form: shifted", "muzaz"),
    ("c5", "הָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ha-ektsentriyut"),
    ("c6", "מֵאַלְפִּית", "may be misread (me'alfit): than a thousandth", "me-alpit"),
    ("c6", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("d1", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d1", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("d3", "גְּבָהִים", "rare plural form: heights", "gvahim"),
    ("d4", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("d4", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d4", "וְהָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-apoge'a"),
    ("d5", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ve-ha-ektsentriyut"),
    ("e2", "מְשַׁנֶּה", "homograph: meshane (changes) vs mishne (secondary)", "meshane"),
    ("e3", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("e4", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ve-ha-ektsentriyut"),
    ("e4", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("e4", "וְהָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-apoge'a"),
    ("e5", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("e5", "קֶפְּלֶר", "name: Kepler", "kepler"),
]


def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language: en, or say (else he) in Hebrew."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang="he"):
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


def _check_marked():
    """Every MARKED word is in the say text of its row, and every vocalized word of say is in MARKED."""
    listed = {}
    for rid, w, _why, _read in MARKED:
        if w not in spoken(rid).split() and w not in [x.strip(".,:;?!\"'()") for x in spoken(rid).split()]:
            raise SystemExit(f"MARKED: {w!r} is not a word of row {rid}")
        listed.setdefault(rid, []).append(w)
    for r in ROWS:
        if "dur" in r: continue
        voc = [x.strip(".,:;?!\"'()") for x in spoken(r["id"]).split() if any("֑" <= ch <= "ׇ" for ch in x)]
        if sorted(voc) != sorted(listed.get(r["id"], [])):
            raise SystemExit(f"row {r['id']}: vocalized words {voc} differ from MARKED {listed.get(r['id'], [])}")


_cue_indices()
_check_marked()
