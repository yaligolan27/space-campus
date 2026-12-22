"""Apollo chapter 11 summary video, "The same equation, in both directions" (2026-12-22): the narration, one row per
change on screen. The video sums up the whole chapter in one pass, shows how the topics connect, works the chapter's
closing case (the fishing boat) and bridges to chapter 12 (user rule, 2026-12-21: at most 5 minutes, paced so viewers
can follow).

Single source of truth for build_timeline.py (run it with --video ch11_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/summary.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Story and numbers follow the chapter's summary page (content/summary.html) and topics 1 to 5: time is distance, a
microsecond is 300 m; the satellites know where and when and broadcast both, the receiver only listens, each satellite
gives a sphere; the receiver's clock adds the same distance to every measurement, so four satellites, not three;
atomic clocks corrected for relativity (38 microseconds a day); errors from the ionosphere, troposphere, reflections and
noise, multiplied by geometry (DOP); a reference station cancels what is shared, SBAS does it for a continent, RTK
measures the carrier and reaches centimeters; four global systems; the inverse problem: time differences (a
hyperbola) and, with moving receivers, frequency differences; Cospas-Sarsat through repeaters on the navigation
satellites; one equation from two sides. A map row ties the five topics into one chain; the receiver, once solved, knows
the time to about 100 ns (topic 2); SBAS commits to 3 m, RTK reaches 1 to 2 cm (topic 4). The closing case: a boat 300 km offshore with a GNSS receiver and a 406 MHz
beacon; the receiver sends nothing, uses at least four satellites and is good to a few meters; the beacon's burst is
located through three satellites or more from time and frequency differences within minutes to a few km; one
geostationary satellite cannot locate it (almost no Doppler, no second receiver). The page's honest note on
simplifications is one row. Next chapter (course-design.md): how an image becomes numbers, and how to shrink it without
losing it.
"""

ROWS = [
    # ---- S · The chapter's question
    dict(id="S0", dur=1.2),
    dict(id="s1", en="The chapter summary: how does a satellite tell you where you are, and how do you find someone who transmits?",
         he="סיכום הפרק: איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שמשדר?",
         say="סיכום הפרק: איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שֶׁמְּשַׁדֵּר?",
         cues=dict(en=["satellite", "transmits"], he=["לוויין", "שמשדר"]), hold=0.3),
    # ---- A · One fact: time is distance
    dict(id="a1", en="Both answers rest on one fact: a radio signal travels at the speed of light, so time is distance. A microsecond is three hundred meters.",
         he="שתי התשובות נשענות על עובדה אחת: אות רדיו נע במהירות האור, ולכן זמן הוא מרחק. מיקרו-שנייה היא 300 מטר.",
         say="שתי התשובות נשענות על עובדה אחת: אות רדיו נע במהירות האור, ולכן זמן הוא מרחק. מיקרו-שנייה היא שלוש מאות מטר.",
         cues=dict(en=["light", "distance", "microsecond"], he=["האור", "מרחק", "מיקרו-שנייה"])),
    dict(id="a2", en="Everything else is a question of who knows what.",
         he="כל השאר הוא שאלה של מי יודע מה.",
         cues=dict(en=["who"], he=["מי"])),
    dict(id="a3", en="Five topics, one chain: distance from time, a fourth satellite for the clock, the errors on the way, the corrections, and the problem turned around.",
         he="חמישה נושאים, שרשרת אחת: מרחק מזמן, לוויין רביעי בשביל השעון, השגיאות בדרך, התיקונים, והבעיה ההפוכה.",
         cues=dict(en=["distance", "fourth", "errors", "corrections", "around"], he=["מרחק", "רביעי", "השגיאות", "התיקונים", "ההפוכה"]), hold=0.4),
    # ---- B · Navigation: the receiver looks for itself
    dict(id="T1", dur=0.6),
    dict(id="b1", en="In navigation, the satellites know where they are and what time it is, and broadcast both. The receiver only listens, and each satellite gives it a distance: a sphere of possible places.",
         he="בניווט הלוויינים יודעים איפה הם ומה השעה, ומשדרים את שניהם. המקלט רק מקשיב, ומכל לוויין מקבל מרחק: כדור של מקומות אפשריים.",
         say="בניווט הלוויינים יודעים איפה הם ומה השעה, וּמְשַׁדְּרִים את שניהם. הַמַּקְלֵט רק מקשיב, ומכל לוויין מקבל מרחק: כדור של מקומות אפשריים.",
         cues=dict(en=["broadcast", "listens", "sphere"], he=["ומשדרים", "מקשיב", "כדור"])),
    dict(id="b2", en="The receiver's clock is wrong, and adds the same distance to every measurement. A fourth satellite solves it: four satellites, not three.",
         he="השעון של המקלט טועה, ומוסיף את אותו מרחק לכל המדידות. הלוויין הרביעי פותר את זה: ארבעה לוויינים, לא שלושה.",
         say="השעון של הַמַּקְלֵט טועה, ומוסיף את אותו מרחק לכל המדידות. הלוויין הרביעי פותר את זה: ארבעה לוויינים, לא שלושה.",
         cues=dict(en=["clock", "fourth", "three"], he=["השעון", "הרביעי", "שלושה"])),
    dict(id="b3", en="The satellites' clocks are atomic, and corrected even for relativity: thirty-eight microseconds a day. And once solved, the receiver itself knows the time to about a hundred nanoseconds.",
         he="שעוני הלוויינים אטומיים, ומתוקנים אפילו ליחסות: 38 מיקרו-שניות ביום. ואחרי הפתרון גם המקלט יודע את השעה, בדיוק של כמאה ננו-שניות.",
         say="שעוני הלוויינים אטומיים, ומתוקנים אפילו ליחסות: שלושים ושמונה מיקרו-שניות ביום. ואחרי הפתרון גם הַמַּקְלֵט יודע את השעה, בדיוק של כמאה ננו-שניות.",
         cues=dict(en=["atomic", "thirty-eight", "hundred"], he=["אטומיים", "שלושים", "כמאה"]), hold=0.4),
    # ---- C · Errors, corrections and the systems
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The meters come from the ionosphere, the troposphere, reflections and noise. And geometry multiplies the range error by DOP.",
         he="המטרים באים מהיונוספרה, מהטרופוספרה, מההחזרים ומהרעש. והגאומטריה מכפילה את שגיאת הטווח ב-DOP.",
         say="המטרים באים מֵהַיּוֹנוֹסְפֵרָה, מֵהַטְּרוֹפּוֹסְפֵרָה, מההחזרים ומהרעש. וְהַגֵּאוֹמֶטְרְיָה מכפילה את שגיאת הטווח בְּדוֹפּ.",
         cues=dict(en=["ionosphere", "reflections", "DOP"], he=["מהיונוספרה", "מההחזרים", "בדופ"])),
    dict(id="c2", en="A reference station cancels what's shared. SBAS does it for a continent, to within three meters. RTK measures the carrier wave itself, and reaches a centimeter or two.",
         he="תחנת ייחוס מבטלת את מה שמשותף, SBAS עושה זאת ליבשת, עד 3 מטרים, ו-RTK מודד את הגל הנושא עצמו ומגיע לסנטימטר או שניים.",
         say="תחנת ייחוס מבטלת את מה שמשותף, אֶס-בָּאס עושה זאת ליבשת, עד שלושה מטרים, ואר טי קיי מודד את הגל הנושא עצמו ומגיע לסנטימטר או שניים.",
         cues=dict(en=["reference", "SBAS", "RTK"], he=["ייחוס", "אס-באס", "ואר"])),
    dict(id="c3", en="And four global systems, GPS, GLONASS, Galileo and BeiDou, fill the sky.",
         he="וארבע מערכות עולמיות, GPS, GLONASS, Galileo ו-BeiDou, ממלאות את השמיים.",
         say="וארבע מערכות עולמיות, ג׳י פי אס, גְּלוֹנָאס, גָּלִילֵאוֹ וּבֵּייְדוֹ, ממלאות את השמיים.",
         cues=dict(en=["four", "sky"], he=["וארבע", "השמיים"]), hold=0.4),
    # ---- D · The problem turned around
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Then we turned the problem around. When the transmitter is unknown and doesn't say when it transmitted, you measure differences.",
         he="ואז הפכנו את הבעיה. כשהמשדר לא ידוע ולא מודיע מתי שידר, מודדים הפרשים.",
         say="ואז הפכנו את הבעיה. כְּשֶׁהַמַּשְׁדֵּר לא ידוע ולא מודיע מתי שִׁדֵּר, מודדים הפרשים.",
         cues=dict(en=["around", "differences"], he=["הפכנו", "הפרשים"])),
    dict(id="d2", en="A time difference of arrival leaves a hyperbola, and moving receivers add a frequency difference.",
         he="הפרש זמני הגעה משאיר היפרבולה, ומקלטים נעים מוסיפים הפרש תדרים.",
         say="הפרש זמני הגעה משאיר הִיפֶּרְבּוֹלָה, וּמַקְלְטִים נעים מוסיפים הפרש תדרים.",
         cues=dict(en=["hyperbola", "frequency"], he=["היפרבולה", "תדרים"])),
    dict(id="d3", en="That's how Cospas-Sarsat finds distress beacons, through repeaters on the very same navigation satellites.",
         he="כך Cospas-Sarsat מוצאת משואות מצוקה, דרך ממסרים שעל אותם לווייני ניווט.",
         say="כך קוֹסְפַּס סַרְסַט מוצאת מַשּׂוּאוֹת מצוקה, דרך מִמְסָרִים שעל אותם לווייני ניווט.",
         cues=dict(en=["Cospas-Sarsat", "repeaters"], he=["קוספס", "ממסרים"])),
    dict(id="d4", en="Navigation and locating are the same equation: once from the receiver's side, once from the transmitter's.",
         he="ניווט ואיכון הם אותה משוואה, פעם מצד המקלט ופעם מצד המשדר.",
         say="ניווט ואיכון הם אותה משוואה, פעם מצד הַמַּקְלֵט ופעם מצד הַמַּשְׁדֵּר.",
         cues=dict(en=["same", "receiver's", "transmitter's"], he=["אותה", "המקלט", "המשדר"]), hold=0.5),
    # ---- E · The boat, worked through
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Back to the boat: three hundred kilometers from shore, with a GNSS receiver and a distress beacon at four hundred six megahertz.",
         he="נחזור לסירה: 300 ק״מ מהחוף, עם מקלט GNSS ומשואת מצוקה ב-406 מגה-הרץ.",
         say="נחזור לסירה: שלוש מאות קילומטר מהחוף, עם מַקְלֵט ג׳י אֶן אֶס אֶס וּמַשּׂוּאַת מצוקה בארבע מאות ושישה מגה-הרץ.",
         cues=dict(en=["three", "receiver", "beacon"], he=["שלוש", "מקלט", "ומשואת"])),
    dict(id="e2", en="Its receiver transmits nothing. It listens to at least four satellites, and in open sea knows its place to a few meters.",
         he="המקלט שלה לא משדר כלום. הוא מקשיב לארבעה לוויינים לפחות, ובים פתוח יודע את מקומו בדיוק של כמה מטרים.",
         say="הַמַּקְלֵט שלה לא מְשַׁדֵּר כלום. הוא מקשיב לארבעה לוויינים לפחות, ובים פתוח יודע את מקומו בדיוק של כמה מטרים.",
         cues=dict(en=["nothing", "four", "few"], he=["כלום", "לארבעה", "כמה"])),
    dict(id="e3", en="The beacon has no known moment of transmission. Its burst, heard through three satellites or more, is located from time and frequency differences, within minutes, to a few kilometers.",
         he="למשואה אין רגע שידור ידוע. ההתפרצות שלה, שנקלטת דרך שלושה לוויינים או יותר, מאותרת מהפרשי זמנים ותדרים, בתוך דקות, בדיוק של קילומטרים.",
         say="לַמַּשּׂוּאָה אין רגע שידור ידוע. ההתפרצות שלה, שנקלטת דרך שלושה לוויינים או יותר, מאותרת מהפרשי זמנים ותדרים, בתוך דקות, בדיוק של קילומטרים.",
         cues=dict(en=["moment", "three", "minutes"], he=["רגע", "שלושה", "דקות"])),
    dict(id="e4", en="And one geostationary satellite that hears it can't locate it: it barely moves, so there's almost no Doppler, and it has no second receiver.",
         he="ולוויין גאוסטציונרי אחד ששומע אותה לא מאתר אותה: הוא כמעט לא זז, אז כמעט אין דופלר, ואין לו מקלט שני.",
         say="ולוויין גֵּאוֹסְטַצְיוֹנָרִי אחד ששומע אותה לא מאתר אותה: הוא כמעט לא זז, אז כמעט אין דופלר, ואין לו מַקְלֵט שני.",
         cues=dict(en=["geostationary", "Doppler", "second"], he=["גאוסטציונרי", "דופלר", "שני"]), hold=0.5),
    # ---- F · Three things to take away; the next chapter
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away from the chapter. One: time is distance, and a receiver that only listens needs four satellites: three for its place, one for its clock.",
         he="שלושה דברים לקחת מהפרק. אחד: זמן הוא מרחק, ומקלט שרק מקשיב צריך ארבעה לוויינים, שלושה למקום ואחד לשעון.",
         say="שלושה דברים לקחת מהפרק. אחד: זמן הוא מרחק, וּמַקְלֵט שרק מקשיב צריך ארבעה לוויינים, שלושה למקום ואחד לשעון.",
         cues=dict(en=["One", "four"], he=["אחד", "ארבעה"])),
    dict(id="f2", en="Two: errors come from the path and from geometry, and corrections from nearby or global stations take meters down to centimeters.",
         he="שניים: השגיאות באות מהדרך ומהגאומטריה, ותיקונים מתחנות קרובות או מרשת עולמית מורידים ממטרים לסנטימטרים.",
         say="שניים: השגיאות באות מהדרך וּמֵהַגֵּאוֹמֶטְרְיָה, ותיקונים מתחנות קרובות או מרשת עולמית מורידים ממטרים לסנטימטרים.",
         cues=dict(en=["Two", "corrections"], he=["שניים", "ותיקונים"])),
    dict(id="f3", en="Three: to find a transmitter, you measure differences, of time and of frequency. A hyperbola, not a parabola.",
         he="שלושה: כדי למצוא משדר מודדים הפרשים, של זמנים ושל תדרים. היפרבולה, לא פרבולה.",
         say="שלושה: כדי למצוא מַשְׁדֵּר מודדים הפרשים, של זמנים ושל תדרים. הִיפֶּרְבּוֹלָה, לא פָּרַבּוֹלָה.",
         cues=dict(en=["Three", "hyperbola"], he=["שלושה", "היפרבולה"]), hold=0.5),
    dict(id="f4", en="The chapter simplified a lot: most simulations are flat, the constellations are ideal, and the error budget is representative, not measured.",
         he="הפרק פישט הרבה: רוב ההדמיות במישור, הקונסטלציות אחידות, ותקציב השגיאות מייצג, לא מדידה.",
         cues=dict(en=["simplified", "constellations", "budget"], he=["פישט", "הקונסטלציות", "ותקציב"])),
    dict(id="f5", en="Next chapter: how an image becomes numbers, and how to shrink it without losing it.",
         he="בפרק הבא: איך תמונה הופכת למספרים, ואיך מקטינים אותה בלי לאבד אותה.",
         say="בפרק הבא: איך תמונה הופכת לְמִסְפָּרִים, ואיך מקטינים אותה בלי לאבד אותה.",
         cues=dict(en=["image", "shrink"], he=["תמונה", "מקטינים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2", "b3"],
           "B": ["c1", "c2", "c3", "d1", "d2", "d3", "d4"],
           "C": ["e1", "e2", "e3", "e4"],
           "D": ["f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2", "b3"],
           "B": ["c1", "c2", "c3", "d1", "d2", "d3", "d4"],
           "C": ["e1", "e2", "e3", "e4"],
           "D": ["f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "שֶׁמְּשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "she-meshader"),
    ("b1", "וּמְשַׁדְּרִים", "homograph: meshadrim (transmit; verb) vs mashdrim (transmitters)", "u-meshadrim"),
    ("b1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("b2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("b3", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("c1", "מֵהַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "me-ha-yonosfera"),
    ("c1", "מֵהַטְּרוֹפּוֹסְפֵרָה", "technical loanword (troposphere)", "me-ha-troposfera"),
    ("c1", "וְהַגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "ve-ha-ge'ometrya"),
    ("c1", "בְּדוֹפּ", "acronym read as a word with a prefix: be-dop (by DOP)", "be-dop"),
    ("c2", "אֶס-בָּאס", "acronym read as a word: SBAS (es-bas)", "es-bas"),
    ("c3", "גְּלוֹנָאס", "acronym read as a word: GLONASS (glonas)", "glonas"),
    ("c3", "גָּלִילֵאוֹ", "proper name (Galileo): galile'o, not galil", "galile'o"),
    ("c3", "וּבֵּייְדוֹ", "proper name (BeiDou): beydo", "u-beydo"),
    ("d1", "כְּשֶׁהַמַּשְׁדֵּר", "homograph: ha-mashder (the transmitter; noun) vs meshader (transmits)", "ke-she-ha-mashder"),
    ("d1", "שִׁדֵּר", "homograph: shider (transmitted) vs shedar", "shider"),
    ("d2", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("d2", "וּמַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "u-makletim"),
    ("d3", "קוֹסְפַּס", "proper name (Cospas)", "kospas"),
    ("d3", "סַרְסַט", "proper name (Sarsat)", "sarsat"),
    ("d3", "מַשּׂוּאוֹת", "homograph and rare word: masu'ot (beacons)", "masu'ot"),
    ("d3", "מִמְסָרִים", "rare word: mimsarim (relays, repeaters)", "mimsarim"),
    ("d4", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d4", "הַמַּשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "ha-mashder"),
    ("e1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("e1", "אֶן", "letter name in an acronym (GNSS): en, not an / in", "en"),
    ("e1", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e1", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e1", "וּמַשּׂוּאַת", "homograph and rare word: masu'at (beacon of; construct)", "u-masu'at"),
    ("e2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("e2", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("e3", "לַמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon)", "la-masu'a"),
    ("e4", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'ostatsyonari"),
    ("e4", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f1", "וּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "u-maklet"),
    ("f2", "וּמֵהַגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "u-me-ha-ge'ometrya"),
    ("f3", "מַשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "mashder"),
    ("f3", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("f3", "פָּרַבּוֹלָה", "technical loanword (parabola)", "parabola"),
    ("f5", "לְמִסְפָּרִים", "homograph: le-misparim (into numbers) vs le-mesaprim (to narrators)", "le-misparim"),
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
