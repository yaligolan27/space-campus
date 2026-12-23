"""Apollo chapter 6, topic 1 summary video, "Time scales and time formats" (2026-12-22): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/t1.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow topic 1 of the chapter: the imaging satellite at 500 km, its sub-satellite point runs at 7.06 km/s, so
a clock error of 1 ms is 7 m and 1 s is 7 km; UT1: a day of 86,400 s, in the twentieth century longer by one to two
milliseconds (1.7 ms a day adds up to 0.62 s a year, a whole second in under two years); TAI: 9,192,631,770 cycles of
cesium 133, counted since 1958, now 37 s away from the Earth's clock; UTC (1972): atomic second plus leap seconds, kept
within 0.9 s of UT1; it started 10 s behind TAI, 27 leap seconds since (the last on 31 December 2016), so TAI - UTC =
37 s; from 20 May 2027 no more leap seconds; GPS time: started 6 January 1980, TAI - GPS = 19 s, GPS - UTC = 37 - 19 =
18 s, which is 127 km on the ground; the broadcast week number has 10 bits and resets every 1,024 weeks (19.6 years):
August 1999, April 2019, next November 2038; local time in Israel is UTC + 2 h (winter) or + 3 h (summer);
MJD = JD - 2,400,000.5, day zero 17 November 1858; worked example: 10 January 2000 at 09:00 is MJD 51,553.375, which
is 8.875 days after J2000 (noon of 1 January 2000, MJD 51,544.5); the course book calls 8.875 the MJD.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one, in short: which clock sets the time, when the Earth itself is not exact?",
         he="הנושא הראשון, בקיצור: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק?",
         cues=dict(en=["clock", "Earth"], he=["שעון", "הארץ"]), hold=0.3),
    # ---- A · Scale and format; the Earth's clock (UT1)
    dict(id="a1", en="Our imaging satellite covers seven kilometers of ground every second. So a clock error is a position error: one millisecond is seven meters.",
         he="לוויין הצילום שלנו עובר 7 ק״מ על הקרקע בכל שנייה. לכן שגיאת שעון היא שגיאת מקום: אלפית שנייה היא 7 מטרים.",
         say="לוויין הצילום שלנו עובר שבעה קילומטרים על הקרקע בכל שנייה. לכן שגיאת שעון היא שגיאת מקום: אַלְפִּית שנייה היא שבעה מטרים.",
         cues=dict(en=["seven", "error", "millisecond"], he=["שבעה", "שגיאת", "אלפית"])),
    dict(id="a2", en="A time scale sets how we measure: how long a second is, and from when we count. A time format only sets how we display it.",
         he="סקאלת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סופרים. פורמט זמן קובע רק איך מציגים את הרגע.",
         say="סְקָאלַת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סוֹפְרִים. פוֹרְמָט זמן קובע רק איך מציגים את הרגע.",
         cues=dict(en=["scale", "second", "count", "format"], he=["סקאלת", "שנייה", "סופרים", "פורמט"])),
    dict(id="a3", en="The first clock, UT1, is the Earth itself: one day, divided into eighty-six thousand four hundred seconds.",
         he="השעון הראשון, UT1, הוא כדור הארץ עצמו: יממה אחת, שמחולקת ל-86,400 שניות.",
         say="השעון הראשון, יו טי אחת, הוא כדור הארץ עצמו: יממה אחת, שמחולקת לשמונים ושישה אלף ארבע מאות שניות.",
         cues=dict(en=["UT1", "day", "seconds"], he=["יו", "יממה", "שניות"])),
    dict(id="a4", en="But the Earth runs slow. In the twentieth century the day was one to two milliseconds too long, and in under two years that adds up to a whole second.",
         he="אבל כדור הארץ שעון איטי. במאה העשרים היממה הייתה ארוכה מזה באלפית שנייה עד שתיים, ובפחות משנתיים זה מצטבר לשנייה שלמה.",
         say="אבל כדור הארץ שעון איטי. במאה העשרים היממה הייתה ארוכה מזה בְּאַלְפִּית שנייה עד שתיים, ובפחות מִשְּׁנָתַיִים זה מצטבר לשנייה שְׁלֵמָה.",
         cues=dict(en=["slow", "milliseconds", "second"], he=["איטי", "באלפית", "לשנייה"])),
    dict(id="a5", en="It is not a clock that keeps slowing down. It is a clock that is already slow, so it falls behind every day.",
         he="זה לא שעון שהולך ומאט. זה שעון שכבר איטי, ולכן הוא צובר פיגור בכל יום.",
         cues=dict(en=["not", "already", "behind"], he=["לא", "שכבר", "פיגור"]), hold=0.4),
    # ---- B · The atomic clock (TAI) and the compromise (UTC)
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The second clock, TAI, is atomic time: a second is over nine billion cycles of cesium radiation, always.",
         he="השעון השני, TAI, הוא הזמן האטומי: שנייה היא יותר מ-9 מיליארד מחזורים של קרינת צסיום, תמיד.",
         say="השעון השני, טי אֵיי אַאי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד.",
         cues=dict(en=["TAI", "nine", "always"], he=["טי", "מתשעה", "תמיד"])),
    dict(id="b2", en="It ignores the Earth, so it slowly drifts away from it: thirty-seven seconds so far.",
         he="הוא אדיש לכדור הארץ, ולכן מתרחק ממנו לאט: כבר 37 שניות.",
         say="הוא אדיש לכדור הארץ, ולכן מתרחק ממנו לאט: כבר שלושים ושבע שניות.",
         cues=dict(en=["drifts", "thirty-seven"], he=["מתרחק", "שלושים"])),
    dict(id="b3", en="The third, UTC, is the time the world lives by. It is a compromise: its second is atomic.",
         he="השלישי, UTC, הוא הזמן שהעולם חי לפיו. זו פשרה: השנייה שלו אטומית.",
         say="השלישי, יו טי סי, הוא הזמן שהעולם חי לפיו. זו פְּשָׁרָה: השנייה שלו אָטוֹמִית.",
         cues=dict(en=["UTC", "compromise", "atomic"], he=["יו", "פשרה", "אטומית"])),
    dict(id="b4", en="And now and then a leap second is added, so that it never strays more than zero point nine seconds from the Earth.",
         he="ומדי פעם מוסיפים לו שנייה מעוברת, כדי שלא יתרחק מכדור הארץ ביותר מ-0.9 שניות.",
         say="ומדי פעם מוסיפים לו שנייה מְעוּבֶּרֶת, כדי שלא יתרחק מכדור הארץ ביותר מֵאֶפֶס נקודה תשע שניות.",
         cues=dict(en=["leap", "nine"], he=["מעוברת", "תשע"])),
    dict(id="b5", en="Twenty-seven leap seconds were added so far. With the ten seconds it started with, UTC is thirty-seven seconds behind atomic time.",
         he="עד היום נוספו 27 שניות מעוברות. עם 10 השניות של ההתחלה, UTC מפגר אחרי הזמן האטומי ב-37 שניות.",
         say="עד היום נוספו עשרים ושבע שניות מְעוּבָּרוֹת. עם עשר השניות של ההתחלה, יו טי סי מפגר אחרי הזמן הָאָטוֹמִי בשלושים ושבע שניות.",
         cues=dict(en=["Twenty-seven", "ten", "thirty-seven"], he=["עשרים", "עשר", "בשלושים"])),
    dict(id="b6", en="But a minute of sixty-one seconds crashes software. So it was decided: from May twentieth, twenty twenty-seven, no more leap seconds.",
         he="אבל דקה של 61 שניות מפילה תוכנות. לכן הוחלט: מ-20 במאי 2027 אין עוד שניות מעוברות.",
         say="אבל דקה של שישים ואחת שניות מפילה תוכנות. לכן הוּחְלַט: מעשרים בְּמַאי אלפיים עשרים ושבע אין עוד שניות מְעוּבָּרוֹת.",
         cues=dict(en=["sixty-one", "May", "no"], he=["שישים", "במאי", "אין"])),
    dict(id="b7", en="And UTC is not London's clock. It is an atomic clock, shifted by whole seconds.",
         he="ו-UTC איננו השעון של לונדון. הוא שעון אטומי, שהוזז בשניות שלמות.",
         say="ויו טי סי איננו השעון של לונדון. הוא שעון אָטוֹמִי, שֶׁהוּזַז בשניות שְׁלֵמוֹת.",
         cues=dict(en=["London's", "atomic", "whole"], he=["לונדון", "אטומי", "שלמות"]), hold=0.4),
    # ---- C · GPS time
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Satellites have a fourth clock: GPS time. It is atomic too, and continuous: it never had a leap second.",
         he="ללוויינים יש שעון רביעי: זמן GPS. גם הוא אטומי, והוא רציף: לא היו בו שניות מעוברות אף פעם.",
         say="ללוויינים יש שעון רביעי: זמן ג׳י פי אס. גם הוא אָטוֹמִי, והוא רָצִיף: לא היו בו שניות מְעוּבָּרוֹת אף פעם.",
         cues=dict(en=["GPS", "continuous"], he=["ג׳י", "רציף"])),
    dict(id="c2", en="It was started in nineteen eighty, and ever since it is exactly nineteen seconds behind atomic time.",
         he="הוא הופעל ב-1980, ומאז הוא מפגר אחרי הזמן האטומי ב-19 שניות בדיוק.",
         say="הוא הוּפְעַל באלף תשע מאות ושמונים, ומאז הוא מפגר אחרי הזמן הָאָטוֹמִי בתשע עשרה שניות בדיוק.",
         cues=dict(en=["eighty", "nineteen"], he=["ושמונים", "בתשע"])),
    dict(id="c3", en="Subtract: thirty-seven minus nineteen. GPS time is eighteen seconds ahead of UTC.",
         he="מחסרים: 37 פחות 19. זמן GPS מקדים את UTC ב-18 שניות.",
         say="מחסרים: שלושים ושבע פחות תשע עשרה. זמן ג׳י פי אס מקדים את יו טי סי בשמונה עשרה שניות.",
         cues=dict(en=["thirty-seven", "eighteen"], he=["שלושים", "בשמונה"])),
    dict(id="c4", en="A satellite that forgets them shoots a hundred twenty-seven kilometers from the target.",
         he="לוויין ששוכח אותן מצלם 127 ק״מ מהמטרה.",
         say="לוויין ששוכח אותן מצלם מאה עשרים ושבעה קילומטרים מהמטרה.",
         cues=dict(en=["forgets", "hundred"], he=["ששוכח", "מאה"]), hold=0.4),
    dict(id="c5", en="In the broadcast, the week number has only ten bits, so it resets every one thousand twenty-four weeks: almost twenty years.",
         he="בשידור, למספר השבוע יש רק 10 סיביות, ולכן הוא מתאפס כל 1,024 שבועות: כמעט 20 שנים.",
         say="בשידור, לְמִסְפַּר השבוע יש רק עשר סִיבִיּוֹת, ולכן הוא מתאפס כל אלף עשרים וארבעה שבועות: כמעט עשרים שנים.",
         cues=dict(en=["ten", "resets", "twenty"], he=["עשר", "מתאפס", "עשרים"])),
    dict(id="c6", en="It happened twice, and will happen again in twenty thirty-eight. The scale is fine. The fault is all in the format.",
         he="זה קרה כבר פעמיים, ויקרה שוב ב-2038. הסקאלה תקינה. התקלה כולה בפורמט.",
         say="זה קרה כבר פעמיים, ויקרה שוב באלפיים שלושים ושמונה. הַסְּקָאלָה תקינה. התקלה כולה בַּפוֹרְמָט.",
         cues=dict(en=["twice", "again", "scale", "format"], he=["פעמיים", "שוב", "הסקאלה", "בפורמט"]), hold=0.4),
    # ---- D · Time formats: local time, JD and MJD
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now the formats. Local time is UTC plus a whole number of hours: in Israel two in winter, three in summer.",
         he="ועכשיו הפורמטים. זמן מקומי הוא UTC ועוד היסט של שעות שלמות: בישראל שעתיים בחורף, שלוש בקיץ.",
         say="ועכשיו הַפוֹרְמָטִים. זמן מקומי הוא יו טי סי ועוד הֶיסֵּט של שעות שְׁלֵמוֹת: בישראל שעתיים בחורף, שלוש בקיץ.",
         cues=dict(en=["Local", "two", "three"], he=["מקומי", "שעתיים", "שלוש"])),
    dict(id="d2", en="A computer prefers one number that runs forward. The Julian date, JD, counts days, with a fraction of a day.",
         he="למחשב נוח מספר אחד שרץ קדימה. התאריך היוליאני, JD, סופר ימים, כולל שבר של יום.",
         say="למחשב נוח מִסְפָּר אחד שרץ קדימה. התאריך הַיּוּלְיָאנִי, ג׳יי די, סוֹפֵר ימים, כולל שֶׁבֶר של יום.",
         cues=dict(en=["number", "Julian", "fraction"], he=["מספר", "היוליאני", "שבר"])),
    dict(id="d3", en="MJD is the Julian date minus two million four hundred thousand, point five: a shorter number, that changes at midnight.",
         he="ה-MJD הוא התאריך היוליאני פחות 2,400,000.5: מספר קצר יותר, שמתחלף בחצות.",
         say="אֶם ג׳יי די הוא התאריך הַיּוּלְיָאנִי פחות שְׁנֵי מיליון ארבע מאות אלף, נקודה חמש: מִסְפָּר קצר יותר, שמתחלף בחצות.",
         cues=dict(en=["MJD", "minus", "shorter", "midnight"], he=["ג׳יי", "פחות", "קצר", "בחצות"])),
    dict(id="d4", en="An example: January tenth, two thousand, at nine in the morning. At midnight that day the number is fifty-one thousand, five hundred fifty-three.",
         he="דוגמה: 10 בינואר 2000 בתשע בבוקר. בחצות של אותו יום המספר הוא 51,553.",
         say="דוגמה: עשרה בינואר אלפיים בתשע בבוקר. בחצות של אותו יום הַמִּסְפָּר הוא חמישים ואחד אלף חמש מאות חמישים ושלוש.",
         cues=dict(en=["January", "midnight", "fifty-one"], he=["בינואר", "בחצות", "חמישים"])),
    dict(id="d5", en="Nine hours are nine over twenty-four, that is zero point three seven five of a day. That fraction goes after the point.",
         he="תשע שעות הן 9 חלקי 24, כלומר 0.375 של יממה. את השבר הזה כותבים אחרי הנקודה.",
         say="תשע שעות הן תשע חלקי עשרים וארבע, כלומר אפס נקודה שלוש שבע חמש של יממה. את השבר הזה כותבים אחרי הנקודה.",
         cues=dict(en=["Nine", "zero", "after"], he=["תשע", "אפס", "אחרי"])),
    dict(id="d6", en="In the course book the answer is eight point eight seven five. That is the number of days since J2000, noon on January first, two thousand, not the MJD.",
         he="ובספר הקורס התשובה היא 8.875. זה מספר הימים מאז J2000, צהרי 1 בינואר 2000, ולא ה-MJD.",
         say="וּבְסֵפֶר הקורס התשובה היא שמונה נקודה שמונה שבע חמש. זה מִסְפַּר הימים מאז ג׳יי אלפיים, צהרי אחד בינואר אלפיים, ולא אֶם ג׳יי די.",
         cues=dict(en=["eight", "J2000", "not"], he=["שמונה", "ג׳יי", "ולא"]), hold=0.4),
    # ---- E · Three takeaways; next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take from this topic. One: UT1 follows the Earth, TAI is atomic, and UTC is an atomic clock shifted by thirty-seven seconds.",
         he="שלושה דברים לקחת מהנושא. אחד: UT1 צמוד לכדור הארץ, TAI אטומי, ו-UTC הוא שעון אטומי שהוזז ב-37 שניות.",
         say="שלושה דברים לקחת מהנושא. אחד: יו טי אחת צמוד לכדור הארץ, טי אֵיי אַאי אָטוֹמִי, ויו טי סי הוא שעון אָטוֹמִי שֶׁהוּזַז בשלושים ושבע שניות.",
         cues=dict(en=["One", "TAI", "UTC"], he=["אחד", "טי", "ויו"])),
    dict(id="e2", en="Two: GPS time is continuous, and eighteen seconds ahead of UTC.",
         he="שניים: זמן GPS רציף, ומקדים את UTC ב-18 שניות.",
         say="שניים: זמן ג׳י פי אס רָצִיף, ומקדים את יו טי סי בשמונה עשרה שניות.",
         cues=dict(en=["Two", "eighteen"], he=["שניים", "בשמונה"])),
    dict(id="e3", en="Three: a scale sets how we measure, a format only how we display. MJD is a running count of days, since eighteen fifty-eight.",
         he="שלושה: סקאלה קובעת איך מודדים, ופורמט רק איך מציגים. MJD הוא מספר רץ של ימים, מאז 1858.",
         say="שלושה: סְקָאלָה קובעת איך מודדים, וּפוֹרְמָט רק איך מציגים. אֶם ג׳יי די הוא מִסְפָּר רץ של ימים, מאז אלף שמונה מאות חמישים ושמונה.",
         cues=dict(en=["Three", "format", "MJD"], he=["שלושה", "ופורמט", "ג׳יי"]), hold=0.4),
    dict(id="e4", en="We have an agreed clock. But rotation is always measured relative to something: the Sun, or the stars?",
         he="יש לנו שעון מוסכם. אבל סיבוב נמדד תמיד ביחס למשהו: לשמש, או לכוכבים?",
         cues=dict(en=["clock", "Sun", "stars"], he=["שעון", "לשמש", "לכוכבים"])),
    dict(id="e5", en="Next topic: the two answers differ by four minutes, and in that difference hides a fixed direction in the sky.",
         he="בנושא הבא: שתי התשובות שונות בארבע דקות, ובהבדל הזה מסתתר כיוון קבוע בשמיים.",
         cues=dict(en=["four", "direction"], he=["בארבע", "כיוון"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "אַלְפִּית", "rare form: alpit (a thousandth)", "alpit"),
    ("a2", "סְקָאלַת", "loanword: skala (a scale)", "skalat"),
    ("a2", "סוֹפְרִים", "homograph: sofrim (count) vs sfarim (books)", "sofrim"),
    ("a2", "פוֹרְמָט", "loanword: format", "format"),
    ("a4", "בְּאַלְפִּית", "rare form: alpit (a thousandth)", "be-alpit"),
    ("a4", "מִשְּׁנָתַיִים", "prefixed form: mi-shnatayim (than two years)", "mi-shnatayim"),
    ("a4", "שְׁלֵמָה", "homograph: shlema (whole, feminine) vs Shlomo (the name)", "shlema"),
    ("b1", "אֵיי", "a Latin letter said by its name", "ei (the letter A)"),
    ("b1", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("b1", "הָאָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "ha-atomi"),
    ("b1", "צֶסְיוּם", "loanword: tsesyum (cesium)", "tsesyum"),
    ("b3", "פְּשָׁרָה", "homograph: pshara (a compromise) vs hafshara (thawing)", "pshara"),
    ("b3", "אָטוֹמִית", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomit"),
    ("b4", "מְעוּבֶּרֶת", "technical term: shniya me'uberet (a leap second)", "me'uberet"),
    ("b4", "מֵאֶפֶס", "homograph: me-efes (than zero) vs me'apes (resets)", "me-efes"),
    ("b5", "מְעוּבָּרוֹת", "technical term: shniya me'uberet (a leap second)", "me'ubarot"),
    ("b5", "הָאָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "ha-atomi"),
    ("b6", "הוּחְלַט", "passive form: huchlat (it was decided)", "huchlat"),
    ("b6", "בְּמַאי", "homograph: be-may (in May) vs bamai (a director)", "be-may"),
    ("b6", "מְעוּבָּרוֹת", "technical term: shniya me'uberet (a leap second)", "me'ubarot"),
    ("b7", "אָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomi"),
    ("b7", "שֶׁהוּזַז", "passive form: huzaz (was shifted)", "she-huzaz"),
    ("b7", "שְׁלֵמוֹת", "homograph: shlemot (whole, plural) vs shlemut (perfection)", "shlemot"),
    ("c1", "אָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomi"),
    ("c1", "רָצִיף", "homograph: ratsif (continuous) vs retsif (a platform)", "ratsif"),
    ("c1", "מְעוּבָּרוֹת", "technical term: shniya me'uberet (a leap second)", "me'ubarot"),
    ("c2", "הוּפְעַל", "passive form: huf'al (was started)", "huf'al"),
    ("c2", "הָאָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "ha-atomi"),
    ("c5", "לְמִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read le-saper", "le-mispar (construct)"),
    ("c5", "סִיבִיּוֹת", "rare word: sibiyot (bits)", "sibiyot"),
    ("c6", "הַסְּקָאלָה", "loanword: skala (a scale)", "ha-skala"),
    ("c6", "בַּפוֹרְמָט", "loanword: format", "ba-format"),
    ("d1", "הַפוֹרְמָטִים", "loanword: format", "ha-formatim"),
    ("d1", "שְׁלֵמוֹת", "homograph: shlemot (whole, plural) vs shlemut (perfection)", "shlemot"),
    ("d2", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("d2", "הַיּוּלְיָאנִי", "loanword: yulyani (Julian)", "ha-yulyani"),
    ("d2", "סוֹפֵר", "homograph: sofer (counts) vs super", "sofer"),
    ("d2", "שֶׁבֶר", "homograph: shever (a fraction) vs shavar (broke)", "shever"),
    ("d3", "אֶם", "a Latin letter said by its name", "em (the letter M)"),
    ("d3", "הַיּוּלְיָאנִי", "loanword: yulyani (Julian)", "ha-yulyani"),
    ("d3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d3", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("d4", "הַמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ha-mispar"),
    ("d6", "וּבְסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "u-ve-sefer"),
    ("d6", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("d6", "אֶם", "a Latin letter said by its name", "em (the letter M)"),
    ("e1", "אֵיי", "a Latin letter said by its name", "ei (the letter A)"),
    ("e1", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("e1", "אָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomi"),
    ("e1", "אָטוֹמִי", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomi"),
    ("e1", "שֶׁהוּזַז", "passive form: huzaz (was shifted)", "she-huzaz"),
    ("e2", "רָצִיף", "homograph: ratsif (continuous) vs retsif (a platform)", "ratsif"),
    ("e3", "סְקָאלָה", "loanword: skala (a scale)", "skala"),
    ("e3", "וּפוֹרְמָט", "loanword: format", "u-format"),
    ("e3", "אֶם", "a Latin letter said by its name", "em (the letter M)"),
    ("e3", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("d1", "הֶיסֵּט", "homograph: heset (offset) vs hisit (incited)", "heset"),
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
