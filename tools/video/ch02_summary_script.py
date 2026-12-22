"""Apollo chapter 2 summary video, "From the numbers to the orbit" (2026-12-09), English and Hebrew: the narration, one
row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/summary.script.md). Row format as in ch01_t4_script.py:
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
The whole chain in one pass, on the line that opened the chapter (the second line of the NOAA 14 example of the
CelesTrak format documentation: 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747), read with the four questions of
the chapter summary: size and shape, the plane, where the ellipse points, where the satellite is. Numbers (course
constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): 14.117 laps a day (14.12 in the narration) is one lap in 102 min
and, by the third law, a = 7,232 km; eccentricity 0.0008546, so the focus is only about 6 km from the centre
(c = e a = 6.2 km); inclination 99.0 degrees, nearly polar and retrograde; Omega 272.7 degrees east of the vernal
equinox; argument of perigee 223.2 degrees after the ascending node; mean anomaly 136.9 degrees, 38% of the period since
perigee; 223.2 + 136.9 = 360.1 degrees, so at the epoch the satellite was almost exactly at the ascending node
(computed, not in the chapter text). It ends on what the elements do not say directly and on the question of chapter 3.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    dict(id="s1", en="All of chapter two, in one line of numbers.",
         he="כל הפרק השני, בשורה אחת של מספרים.", hold=0.3),
    # ---- A · The line and the question
    dict(id="a1", en="This is the line that opened the chapter, and its question: how do you describe a whole orbit in six numbers?",
         he="זו השורה שפתחה את הפרק, והשאלה שלו: איך מתארים מסלול שלם בשישה מספרים?",
         say="זו השורה שפתחה את הפרק, והשאלה שלו: איך מתארים מסלול שָׁלֵם בשישה מספרים?", cues=dict(en=["line", "how"], he=["השורה", "איך"])),
    dict(id="a2", en="The answer: ask four questions, and answer each with one number or two.",
         he="התשובה: שואלים ארבע שאלות, ועונים על כל אחת במספר אחד או בשניים.", cues=dict(en=["four", "one"], he=["ארבע", "במספר"])),
    dict(id="a2b", en="What size and shape, in which plane, where the ellipse points, and where the satellite is.",
         he="מה הגודל והצורה, באיזה מישור, לאן האליפסה פונה, ואיפה הלוויין.",
         say="מה הגודל והצורה, באיזה מישור, לאן האליפסה פּוֹנָה, ואיפה הלוויין.",
         cues=dict(en=["size", "plane", "where", "where"], he=["הגודל", "מישור", "לאן", "ואיפה"])),
    dict(id="a3", en="We read the line, and build the orbit from it.",
         he="קוראים את השורה, ובונים ממנה את המסלול.", cues=dict(en=["build"], he=["ובונים"]), hold=0.4),
    # ---- B · First question: size and shape
    dict(id="T1", dur=0.6),
    dict(id="b1", en="First question: what size and shape? A closed orbit is an ellipse, with the Earth at one of its foci.",
         he="שאלה ראשונה: מה הגודל והצורה? מסלול סגור הוא אליפסה, וכדור הארץ נמצא באחד המוקדים שלה.",
         say="שאלה ראשונה: מה הגודל והצורה? מסלול סגור הוא אליפסה, וכדור הארץ נמצא באחד הַמּוֹקְדִים שלה.",
         cues=dict(en=["size", "ellipse", "one"], he=["הגודל", "אליפסה", "באחד"])),
    dict(id="b2", en="The size hides in the last number: fourteen point one two laps per day. That's one lap in one hundred two minutes.",
         he="הגודל מסתתר במספר האחרון: 14.12 הקפות ביממה. כלומר הקפה אחת ב-102 דקות.",
         say="הגודל מסתתר במספר האחרון: ארבע עשרה נקודה שתים עשרה הַקָּפוֹת ביממה. כלומר הַקָּפָה אחת במאה ושתיים דקות.",
         cues=dict(en=["last", "That's"], he=["האחרון", "כלומר"])),
    dict(id="b3", en="By Kepler's third law, the period sets the semi-major axis: seven thousand two hundred thirty-two kilometers.",
         he="לפי החוק השלישי של קפלר, זמן המחזור קובע את חצי הציר הראשי: 7,232 ק״מ.",
         say="לפי החוק השלישי של קֶפְּלֶר, זמן המחזור קובע את חצי הציר הראשי: שבעת אלפים מאתיים שלושים ושניים קילומטר.",
         cues=dict(en=["third", "seven"], he=["השלישי", "שבעת"]), hold=0.3),
    dict(id="b4", en="The shape: an eccentricity under one thousandth. The focus is only about six kilometers off-center, and the orbit is almost a circle.",
         he="הצורה: אקסצנטריות קטנה מאלפית. המוקד רחוק מהמרכז רק כ-6 ק״מ, והמסלול כמעט מעגל.",
         say="הצורה: אֶקְסְצֶנְטְרִיּוּת קטנה מֵאַלְפִּית. המוקד רחוק מהמרכז רק כשישה קילומטר, והמסלול כמעט מעגל.",
         cues=dict(en=["eccentricity", "focus", "circle"], he=["אקסצנטריות", "המוקד", "מעגל"])),
    dict(id="b5", en="On a more elongated orbit we'd see the second law: fast near perigee, slow near apogee.",
         he="במסלול מוארך יותר היינו רואים את החוק השני: מהר ליד הפריגיאה, לאט ליד האפוגיאה.",
         say="במסלול מוארך יותר היינו רואים את החוק השני: מהר ליד הַפֶּרִיגֵיאָה, לאט ליד הָאַפּוֹגֵיאָה.",
         cues=dict(en=["elongated", "fast", "slow"], he=["מוארך", "מהר", "לאט"]), hold=0.4),
    # ---- C · Second question: the plane
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Second question: in which plane? The inclination here is ninety-nine degrees: an almost polar orbit, and retrograde.",
         he="שאלה שנייה: באיזה מישור? האינקלינציה כאן 99 מעלות: מסלול כמעט קוטבי, ורטרוגרדי.",
         say="שאלה שנייה: באיזה מישור? הָאִינְקְלִינַצְיָה כאן תשעים ותשע מעלות: מסלול כמעט קוֹטְבִּי, וְרֶטְרוֹגְרָדִי.",
         cues=dict(en=["plane", "ninety-nine", "polar"], he=["מישור", "תשעים", "קוטבי"])),
    dict(id="c2", en="Capital omega: the ascending node is two hundred seventy-two point seven degrees east of the vernal equinox.",
         he="אומגה גדולה: הצומת העולה נמצא 272.7 מעלות מזרחה מנקודת האביב.",
         say="אוֹמֶגָה גדולה: הַצּוֹמֶת הָעוֹלֶה נמצא מאתיים שבעים ושתיים נקודה שבע מעלות מזרחה מנקודת האביב.",
         cues=dict(en=["ascending", "two"], he=["הצומת", "מאתיים"])),
    dict(id="c2b", en="The inclination says how much the plane is tilted, and capital omega says in which direction.",
         he="האינקלינציה אומרת כמה המישור נטוי, ואומגה גדולה אומרת לאיזה כיוון.",
         say="הָאִינְקְלִינַצְיָה אומרת כמה המישור נטוי, וְאוֹמֶגָה גדולה אומרת לאיזה כיוון.", cues=dict(en=["how", "which"], he=["כמה", "לאיזה"])),
    dict(id="c3", en="This plane is fixed relative to the stars, and the Earth turns inside it.",
         he="המישור הזה קבוע ביחס לכוכבים, וכדור הארץ מסתובב בתוכו.", cues=dict(en=["fixed", "turns"], he=["קבוע", "מסתובב"]), hold=0.4),
    # ---- D · Third and fourth questions: the ellipse in the plane, the satellite on it
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Third question: where does the ellipse point within its plane? The argument of perigee: two hundred twenty-three point two degrees past the ascending node.",
         he="שאלה שלישית: לאן האליפסה פונה בתוך המישור? ארגומנט הפריגיאה: 223.2 מעלות אחרי הצומת העולה.",
         say="שאלה שלישית: לאן האליפסה פּוֹנָה בתוך המישור? אַרְגוּמֶנְט הַפֶּרִיגֵיאָה: מאתיים עשרים ושלוש נקודה שתיים מעלות אחרי הַצּוֹמֶת הָעוֹלֶה.",
         cues=dict(en=["where", "argument", "two"], he=["לאן", "ארגומנט", "מאתיים"])),
    dict(id="d2", en="Fourth question: where is the satellite? The mean anomaly, one hundred thirty-six point nine degrees: thirty-eight percent of the period has passed since perigee.",
         he="שאלה רביעית: איפה הלוויין? האנומליה הממוצעת, 136.9 מעלות: עברו 38 אחוזים מזמן המחזור מאז הפריגיאה.",
         say="שאלה רביעית: איפה הלוויין? הָאָנוֹמַלְיָה הממוצעת, מאה שלושים ושש נקודה תשע מעלות: עברו שלושים ושמונה אחוזים מזמן המחזור מאז הַפֶּרִיגֵיאָה.",
         cues=dict(en=["where", "mean", "thirty-eight"], he=["איפה", "האנומליה", "עברו"])),
    dict(id="d2b", en="Two hundred twenty-three plus one hundred thirty-seven makes three hundred sixty degrees: at the epoch, the satellite was almost exactly at the ascending node, heading north.",
         he="223 ועוד 137 הן 360 מעלות: בזמן הייחוס הלוויין היה כמעט בדיוק בצומת העולה, בדרכו צפונה.",
         say="מאתיים עשרים ושלוש ועוד מאה שלושים ושבע הן שלוש מאות ושישים מעלות: בזמן הייחוס הלוויין היה כמעט בדיוק בַּצּוֹמֶת הָעוֹלֶה, בדרכו צפונה.",
         cues=dict(en=["three", "ascending"], he=["שלוש", "בצומת"]), hold=0.3),
    dict(id="d3", en="It's the only number that changes during a lap, so it means something only with its epoch.",
         he="זה המספר היחיד שמשתנה תוך כדי ההקפה, ולכן יש לו ערך רק יחד עם זמן הייחוס.",
         say="זה המספר היחיד שֶׁמִּשְׁתַּנֶּה תוך כדי הַהַקָּפָה, ולכן יש לו ערך רק יחד עם זמן הייחוס.",
         cues=dict(en=["only", "epoch"], he=["היחיד", "הייחוס"])),
    dict(id="d4", en="Six groups of digits, and a whole orbit.",
         he="שש קבוצות של ספרות, ומסלול שלם.", say="שש קבוצות של סְפָרוֹת, ומסלול שָׁלֵם.", hold=0.8),
    dict(id="d5", en="The same information can also be written as position and velocity: a state vector.",
         he="ואותו מידע אפשר לכתוב גם כמיקום ומהירות: וקטור מצב.", cues=dict(en=["position", "state"], he=["כמיקום", "וקטור"]), hold=0.3),
    # ---- E · One moment only: propagation, and the ideal model
    dict(id="T4", dur=0.6),
    dict(id="e1", en="This line is part of a TLE, and it's true for one moment. To find the satellite at another moment, a propagator moves it forward in time.",
         he="השורה הזאת היא חלק מ-TLE, והיא נכונה לרגע אחד. כדי לדעת איפה הלוויין ברגע אחר, פרופגטור מקדם אותה בזמן.",
         say="השורה הזאת היא חֵלֶק מִטִּי אל אי, והיא נכונה לרגע אחד. כדי לדעת איפה הלוויין ברגע אַחֵר, פְּרוֹפָּגָטוֹר מְקַדֵּם אותה בזמן.",
         cues=dict(en=["part", "another", "propagator"], he=["חלק", "אחר", "פרופגטור"])),
    dict(id="e2", en="But the error grows with time, mostly along the orbit. Every TLE has an expiration date.",
         he="אבל השגיאה גדלה עם הזמן, בעיקר לאורך המסלול. לכל TLE יש תאריך תפוגה.",
         say="אבל השגיאה גְּדֵלָה עם הזמן, בעיקר לאורך המסלול. לכל טי אל אי יש תאריך תְּפוּגָה.",
         cues=dict(en=["error", "expiration"], he=["השגיאה", "תפוגה"]), hold=0.3),
    dict(id="e3", en="The whole chapter rests on an ideal model: the Earth as a perfect sphere, with no atmosphere, no Sun and no Moon.",
         he="כל הפרק נשען על מודל אידאלי: כדור ארץ שהוא כדור מושלם, בלי אטמוספרה, בלי שמש ובלי ירח.",
         say="כל הפרק נשען על מודל אִידֵאָלִי: כדור ארץ שהוא כדור מושלם, בלי אטמוספרה, בלי שמש ובלי ירח.",
         cues=dict(en=["perfect", "atmosphere", "Sun", "Moon"], he=["מושלם", "אטמוספרה", "שמש", "ירח"])),
    dict(id="e4", en="In this model five elements stay constant forever. In reality they drift slowly. What moves them, we'll see in chapter five.",
         he="במודל הזה חמישה אלמנטים קבועים לנצח. במציאות הם זזים לאט. מה מזיז אותם, נראה בפרק 5.",
         say="במודל הזה חמישה אלמנטים קבועים לָנֶצַח. במציאות הם זזים לאט. מה מזיז אותם, נִרְאֶה בפרק חמש.",
         cues=dict(en=["forever", "drift", "chapter"], he=["לנצח", "זזים", "בפרק"]), hold=0.4),
    # ---- F · Your turn, and the question of the next chapter
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Now it's your turn. In the final exercise you'll get another satellite's line, and write its identity card.",
         he="ועכשיו תורכם. בתרגיל המסכם תקבלו שורה של לוויין אחר, ותכתבו לו תעודת זהות.",
         say="ועכשיו תּוֹרְכֶם. בתרגיל המסכם תקבלו שורה של לוויין אַחֵר, ותכתבו לו תעודת זהות.",
         cues=dict(en=["your", "line", "identity"], he=["תורכם", "שורה", "תעודת"])),
    dict(id="f2", en="And one thing the elements don't say directly.",
         he="ודבר אחד האלמנטים לא אומרים ישירות."),
    dict(id="f3", en="The orbit is fixed in space, and the Earth turns beneath it. So which place does the satellite pass over, and when?",
         he="המסלול קבוע בחלל, וכדור הארץ מסתובב מתחתיו. אז מעל איזה מקום הלוויין עובר, ומתי?",
         cues=dict(en=["fixed", "turns", "which"], he=["קבוע", "מסתובב", "מעל"])),
    dict(id="f4", en="When does the satellite pass over me, and for how long? That's the next chapter's question.",
         he="מתי הלוויין עובר מעליי, ולכמה זמן? זו השאלה של הפרק הבא.", hold=1.8),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a2b", "a3", "b1"],
           "B": ["b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c2b", "c3"],
           "D": ["d1", "d2", "d2b", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a2b", "a3", "b1"],
           "B": ["b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c2b", "c3"],
           "D": ["d1", "d2", "d2b", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4"]},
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
    ("a1", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("a2b", "פּוֹנָה", "homograph: feminine pona (faces) vs masculine pone", "pona"),
    ("b1", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b2", "הַקָּפוֹת", "plural of hakafa (a lap); kept vocalized like the singular", "hakafot"),
    ("b2", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b3", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("b4", "אֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ektsentriyut"),
    ("b4", "מֵאַלְפִּית", "may be misread (me'alfit): than a thousandth", "me-alpit"),
    ("b5", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("b5", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("c1", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("c1", "קוֹטְבִּי", "may be misread (kutvi, katbi); from kotev, a pole", "kotbi"),
    ("c1", "וְרֶטְרוֹגְרָדִי", "technical term (loanword): the bare spelling may be misread", "ve-retrogradi"),
    ("c2", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("c2", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("c2", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("c2b", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("c2b", "וְאוֹמֶגָה", "Greek letter name", "ve-omega"),
    ("d1", "פּוֹנָה", "homograph: feminine pona (faces) vs masculine pone", "pona"),
    ("d1", "אַרְגוּמֶנְט", "technical term (loanword): the bare spelling may be misread", "argument"),
    ("d1", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d1", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("d1", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("d2", "הָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ha-anomalya"),
    ("d2", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d2b", "בַּצּוֹמֶת", "technical term: at the node", "ba-tsomet"),
    ("d2b", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("d3", "שֶׁמִּשְׁתַּנֶּה", "homograph: masculine mishtane (changes) vs feminine mishtana", "she-mishtane"),
    ("d3", "הַהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("d4", "סְפָרוֹת", "homograph: sfarot (digits) vs sifrut (literature)", "sfarot"),
    ("d4", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("e1", "חֵלֶק", "homograph: khelek (a part) vs khalak (smooth) and khilek (he divided)", "khelek"),
    ("e1", "מִטִּי", "a prefix on the spelled acronym TLE (ti el i)", "mi-ti"),
    ("e1", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
    ("e1", "פְּרוֹפָּגָטוֹר", "technical term (loanword): the bare spelling may be misread", "propagator"),
    ("e1", "מְקַדֵּם", "homograph: mekadem (advances) vs mi-kedem, mukdam", "mekadem"),
    ("e2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("e2", "תְּפוּגָה", "uncommon word: expiry", "tfuga"),
    ("e3", "אִידֵאָלִי", "loanword: ideal", "ide'ali"),
    ("e4", "לָנֶצַח", "homograph: la-netsakh (forever) vs le-natse'akh (to win)", "la-netsakh"),
    ("e4", "נִרְאֶה", "homograph: nir'e (we will see) vs nir'a (she seems)", "nir'e"),
    ("f1", "תּוֹרְכֶם", "rare possessive form: your turn", "torkhem"),
    ("f1", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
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
