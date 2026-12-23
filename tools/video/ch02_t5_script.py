"""Apollo chapter 2, topic 5 summary video, "TLE and propagators" (2026-12-09), English and Hebrew: the narration, one
row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t5.script.md). Row format as in ch01_t4_script.py:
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
The TLE on screen is the chapter's own example, NOAA 14 from the CelesTrak format documentation:
  1 23455U 94089A   97320.90946019  .00000140  00000-0  10191-3 0  2621
  2 23455  99.0090 272.6745 0008546 223.1686 136.8816 14.11711747148495
Numbers follow topic 5 of the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): two lines of 69
characters; the epoch 97320.909 is day 320 of 1997; the eccentricity is written without "0." (0008546 = 0.0008546); the
mean motion 14.11711747 laps a day (14.12 in the narration) gives 1,440 / n = 102 min and, by the third law,
a = 7,232 km, about 860 km up; mean motion of the station about 15.5, GPS 2, geostationary 1; the toy model: the station
sinks 70 m a day, which after two weeks is 1 km in height and about 1,000 km along the orbit; a real TLE of a low
satellite is good to about a kilometre at the epoch and loses one to three kilometres a day. On screen only: the
station's catalogue number 25544.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fifth topic: how do the six numbers look in a real file, and how are they moved forward in time?",
         he="סיכום קצר של הנושא החמישי: איך נראים ששת המספרים בקובץ אמיתי, ואיך מקדמים אותם בזמן?",
         say="סיכום קצר של הנושא החמישי: איך נראים שֵׁשֶׁת המספרים בקובץ אמיתי, ואיך מְקַדְּמִים אותם בזמן?", hold=0.3),
    # ---- A · The element set
    dict(id="a1", en="Networks of tracking stations follow tens of thousands of objects orbiting the Earth.",
         he="רשתות של תחנות מעקב עוקבות אחרי עשרות אלפי עצמים שמקיפים את כדור הארץ.",
         say="רשתות של תחנות מעקב עוקבות אחרי עשרות אלפי עֲצָמִים שמקיפים את כדור הארץ.",
         cues=dict(en=["follow", "tens"], he=["עוקבות", "עשרות"])),
    dict(id="a2", en="For each object a short record is published: the six elements, their epoch, and a catalog number that identifies it.",
         he="לכל עצם מפרסמים רשומה קצרה: ששת האלמנטים, זמן הייחוס שלהם, ומספר קטלוגי שמזהה את העצם.",
         say="לכל עצם מפרסמים רשומה קצרה: שֵׁשֶׁת האלמנטים, זמן הייחוס שלהם, ומספר קָטָלוֹגִי שמזהה את העצם.",
         cues=dict(en=["six", "epoch", "catalog"], he=["ששת", "הייחוס", "קטלוגי"])),
    dict(id="a3", en="Such a record is called an element set. The course book calls it a vector, but it isn't the state vector of the previous topic.",
         he="רשומה כזאת נקראת סט אלמנטים. בספר הקורס היא נקראת וקטור, אבל זה לא וקטור המצב מהנושא הקודם.",
         say="רשומה כזאת נקראת סֶט אלמנטים. בספר הקורס היא נקראת וקטור, אבל זה לא וקטור המצב מהנושא הקודם.",
         cues=dict(en=["element", "vector", "state"], he=["סט", "וקטור", "המצב"]), hold=0.4),
    # ---- B · The TLE, field by field
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Its most common form is the TLE: two lines of text, sixty-nine characters each, and every character has a fixed column.",
         he="הצורה הנפוצה ביותר שלה היא ה-TLE: שתי שורות של טקסט, 69 תווים בכל אחת, ולכל תו עמודה קבועה.",
         say="הצורה הנפוצה ביותר שלה היא הַטִּי אל אי: שתי שורות של טקסט, שישים ותשעה תווים בכל אחת, ולכל תָּו עמודה קבועה.",
         cues=dict(en=["two", "sixty-nine", "fixed"], he=["שתי", "שישים", "עמודה"])),
    dict(id="b2", en="The first line answers two questions: who, and when. The catalog number, and the epoch.",
         he="השורה הראשונה עונה על שתי שאלות: מי, ומתי. המספר הקטלוגי, וזמן הייחוס.",
         say="השורה הראשונה עוֹנָה על שתי שאלות: מי, ומתי. המספר הַקָּטָלוֹגִי, וזמן הייחוס.",
         cues=dict(en=["who", "when"], he=["מי", "ומתי"])),
    dict(id="b3", en="The epoch is written as two digits of the year, followed by the day of the year. Here: day three hundred twenty of nineteen ninety-seven.",
         he="זמן הייחוס כתוב כשתי ספרות של שנה, ואחריהן היום בשנה. כאן: היום ה-320 של 1997.",
         say="זמן הייחוס כָּתוּב כשתי סְפָרוֹת של שנה, ואחריהן היום בשנה. כאן: היום השלוש מאות ועשרים של אלף תשע מאות תשעים ושבע.",
         cues=dict(en=["year", "day", "three"], he=["שנה", "היום", "השלוש"]), hold=0.3),
    dict(id="b4", en="The second line is the orbit: inclination, capital omega, eccentricity, argument of perigee, mean anomaly, and mean motion.",
         he="השורה השנייה היא המסלול: אינקלינציה, אומגה גדולה, אקסצנטריות, ארגומנט הפריגיאה, אנומליה ממוצעת, ותנועה ממוצעת.",
         say="השורה השנייה היא המסלול: אִינְקְלִינַצְיָה, אוֹמֶגָה גדולה, אֶקְסְצֶנְטְרִיּוּת, אַרְגוּמֶנְט הַפֶּרִיגֵיאָה, אָנוֹמַלְיָה ממוצעת, ותנועה ממוצעת.",
         cues=dict(en=["inclination", "capital", "eccentricity", "argument", "mean", "and"], he=["אינקלינציה", "אומגה", "אקסצנטריות", "ארגומנט", "אנומליה", "ותנועה"]), hold=0.5),
    dict(id="b5", en="The eccentricity is written without the leading zero and decimal point. Here it's under one thousandth: an almost circular orbit.",
         he="האקסצנטריות כתובה בלי האפס והנקודה שבראשה. כאן היא קטנה מאלפית: המסלול כמעט מעגלי.",
         say="הָאֶקְסְצֶנְטְרִיּוּת כתובה בלי האפס והנקודה שֶׁבְּרֹאשָׁהּ. כאן היא קטנה מֵאַלְפִּית: המסלול כמעט מעגלי.",
         cues=dict(en=["without", "thousandth"], he=["בלי", "מאלפית"])),
    dict(id="b6", en="And two of the six come in disguise: mean anomaly instead of true anomaly, and mean motion instead of the semi-major axis.",
         he="ושניים מהשישה באים בתחפושת: אנומליה ממוצעת במקום האמיתית, ותנועה ממוצעת במקום חצי הציר הראשי.",
         say="ושניים מהשישה באים בתחפושת: אָנוֹמַלְיָה ממוצעת במקום האמיתית, ותנועה ממוצעת במקום חצי הציר הראשי.",
         cues=dict(en=["disguise", "mean", "mean"], he=["בתחפושת", "אנומליה", "ותנועה"]), hold=0.4),
    # ---- C · The mean motion
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The mean motion is the number of laps per day. Here: fourteen point one two.",
         he="התנועה הממוצעת היא מספר ההקפות ביממה. כאן: 14.12.",
         say="התנועה הממוצעת היא מספר הַהַקָּפוֹת ביממה. כאן: ארבע עשרה נקודה שתים עשרה.",
         cues=dict(en=["laps", "fourteen"], he=["ההקפות", "ארבע"])),
    dict(id="c2", en="A day has one thousand four hundred forty minutes. Divide, and you get one lap in one hundred two minutes.",
         he="ביממה יש 1,440 דקות. מחלקים, ומקבלים הקפה אחת ב-102 דקות.",
         say="ביממה יש אלף ארבע מאות וארבעים דקות. מחלקים, ומקבלים הַקָּפָה אחת במאה ושתיים דקות.",
         cues=dict(en=["one", "Divide", "hundred"], he=["אלף", "מחלקים", "במאה"])),
    dict(id="c3", en="From the period, Kepler's third law gives the semi-major axis: seven thousand two hundred thirty-two kilometers. That's a height of about eight hundred sixty kilometers.",
         he="מזמן המחזור, החוק השלישי של קפלר נותן את חצי הציר הראשי: 7,232 ק״מ. כלומר גובה של כ-860 ק״מ.",
         say="מזמן המחזור, החוק השלישי של קֶפְּלֶר נותן את חצי הציר הראשי: שבעת אלפים מאתיים שלושים ושניים קילומטר. כלומר גובה של כשמונה מאות ושישים קילומטר.",
         cues=dict(en=["third", "seven", "about"], he=["השלישי", "שבעת", "כשמונה"]), hold=0.3),
    dict(id="c4", en="For the space station the mean motion is about fifteen and a half. For GPS satellites: two. For a geostationary satellite: one.",
         he="אצל תחנת החלל התנועה הממוצעת היא כ-15.5. אצל לווייני GPS: 2. אצל לוויין גאוסטציונרי: 1.",
         say="אצל תחנת החלל התנועה הממוצעת היא כחמש עשרה וחצי. אצל לווייני ג׳י פי אס: שתיים. אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי: אחת.",
         cues=dict(en=["about", "GPS", "geostationary"], he=["כחמש", "לווייני", "גאוסטציונרי"]), hold=0.4),
    # ---- D · Propagators, and the error that grows
    dict(id="T3", dur=0.6),
    dict(id="d1", en="An element set is true for one moment. To find the satellite at another moment you need a propagator: software that moves the elements forward in time.",
         he="סט אלמנטים נכון לרגע אחד. כדי לדעת איפה הלוויין ברגע אחר צריך פרופגטור: תוכנה שמקדמת את האלמנטים בזמן.",
         say="סֶט אלמנטים נכון לרגע אחד. כדי לדעת איפה הלוויין ברגע אַחֵר צריך פְּרוֹפָּגָטוֹר: תוכנה שמקדמת את האלמנטים בזמן.",
         cues=dict(en=["one", "propagator"], he=["אחד", "פרופגטור"])),
    dict(id="d2", en="The simplest propagator moves only the clock forward: the mean anomaly grows at a steady rate, and everything else stays in place.",
         he="הפרופגטור הפשוט ביותר מקדם רק את השעון: האנומליה הממוצעת גדלה בקצב קבוע, וכל השאר נשאר במקומו.",
         say="הַפְּרוֹפָּגָטוֹר הפשוט ביותר מְקַדֵּם רק את השעון: הָאָנוֹמַלְיָה הממוצעת גְּדֵלָה בקצב קבוע, וכל השאר נשאר במקומו.",
         cues=dict(en=["clock", "everything"], he=["השעון", "השאר"])),
    dict(id="d3", en="The TLE has a propagator of its own, SGP four, which includes the Earth's flattening and atmospheric drag. They are a pair: the numbers were computed for it.",
         he="ל-TLE יש פרופגטור משלו, SGP4, שכולל את הפחיסות של כדור הארץ ואת הגרר האטמוספרי. הם זוג: המספרים חושבו בשבילו.",
         say="לטי אל אי יש פְּרוֹפָּגָטוֹר משלו, אס ג׳י פי ארבע, שכולל את הַפְּחִיסוּת של כדור הארץ ואת הַגְּרָר האטמוספרי. הם זוג: המספרים חוּשְּׁבוּ בשבילו.",
         cues=dict(en=["SGP", "flattening", "atmospheric", "pair"], he=["אס", "הפחיסות", "הגרר", "זוג"]), hold=0.3),
    dict(id="d4", en="And what if drag is left out? A toy experiment: the space station sinks seventy meters a day, and the prediction doesn't know it.",
         he="ומה קורה אם לא מחשבים את הגרר? ניסוי צעצוע: תחנת החלל יורדת 70 מטר ביום, והתחזית לא יודעת על זה.",
         say="ומה קורה אם לא מְחַשְּׁבִים את הַגְּרָר? ניסוי צעצוע: תחנת החלל יורדת שבעים מטר ביום, והתחזית לא יודעת על זה.",
         cues=dict(en=["toy", "sinks", "prediction"], he=["צעצוע", "יורדת", "והתחזית"])),
    dict(id="d5", en="After two weeks, the error in height is just one kilometer. But along the orbit: about a thousand kilometers.",
         he="אחרי שבועיים, הטעות בגובה היא קילומטר אחד בלבד. אבל לאורך המסלול: כ-1,000 ק״מ.",
         say="אחרי שבועיים, הטעות בגובה היא קילומטר אחד בלבד. אבל לאורך המסלול: כְּאֶלֶף קילומטר.",
         cues=dict(en=["one", "along"], he=["קילומטר", "לאורך"]), hold=0.4),
    dict(id="d6", en="A lower orbit is a shorter orbit. Each lap ends a little earlier than predicted, and the gap adds up from lap to lap.",
         he="מסלול נמוך יותר הוא מסלול קצר יותר. כל הקפה נגמרת קצת מוקדם מהתחזית, והפער מצטבר מהקפה להקפה.",
         say="מסלול נמוך יותר הוא מסלול קצר יותר. כל הַקָּפָה נגמרת קצת מוקדם מהתחזית, והפער מצטבר מֵהַקָּפָה לְהַקָּפָה.",
         cues=dict(en=["shorter", "earlier", "adds"], he=["קצר", "מוקדם", "מצטבר"])),
    dict(id="d7", en="A real TLE of a low satellite is accurate to about a kilometer at its epoch, and the error grows by one to three kilometers a day. So always use the newest one.",
         he="TLE אמיתי של לוויין נמוך מדויק עד כדי קילומטר בערך בזמן הייחוס, והשגיאה גדלה בקילומטר עד שלושה בכל יום. לכן משתמשים תמיד בטרי ביותר.",
         say="טי אל אי אמיתי של לוויין נמוך מדויק עד כדי קילומטר בערך בזמן הייחוס, והשגיאה גְּדֵלָה בקילומטר עד שלושה בכל יום. לכן משתמשים תמיד בַּטָּרִי ביותר.",
         cues=dict(en=["kilometer", "grows", "newest"], he=["קילומטר", "גדלה", "בטרי"]), hold=0.5),
    # ---- E · Three things to take away; the chapter summary
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="An element set is the six elements, the epoch and an identifier. In a TLE they are written in two lines.",
         he="סט אלמנטים הוא ששת האלמנטים, זמן הייחוס ומזהה. ב-TLE הם כתובים בשתי שורות.",
         say="סֶט אלמנטים הוא שֵׁשֶׁת האלמנטים, זמן הייחוס ומזהה. בַּטִּי אל אי הם כתובים בשתי שורות."),
    dict(id="e3", en="The mean motion is the number of laps per day. From it we get the period, and the semi-major axis.",
         he="התנועה הממוצעת היא מספר ההקפות ביממה. ממנה מחשבים את זמן המחזור, ואת חצי הציר הראשי.",
         say="התנועה הממוצעת היא מספר הַהַקָּפוֹת ביממה. ממנה מְחַשְּׁבִים את זמן המחזור, ואת חצי הציר הראשי."),
    dict(id="e4", en="A propagator moves the elements forward in time. The error grows, mostly along the orbit, so we use the newest TLE.",
         he="פרופגטור מקדם את האלמנטים בזמן. השגיאה גדלה, בעיקר לאורך המסלול, ולכן משתמשים ב-TLE הטרי ביותר.",
         say="פְּרוֹפָּגָטוֹר מְקַדֵּם את האלמנטים בזמן. השגיאה גְּדֵלָה, בעיקר לאורך המסלול, ולכן משתמשים בַּטִּי אל אי הַטָּרִי ביותר.",
         hold=0.4),
    dict(id="e5", en="Now we can go back to the line that opened the chapter, and read it number by number. That's the chapter summary.",
         he="עכשיו אפשר לחזור אל השורה שפתחה את הפרק, ולקרוא אותה מספר אחרי מספר. זה סיכום הפרק.",
         cues=dict(en=["line", "summary"], he=["השורה", "סיכום"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["d5", "d6", "d7"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["d5", "d6", "d7"],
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
    ("s1", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("s1", "מְקַדְּמִים", "homograph: mekadmim (advance) vs mukdamim (early)", "mekadmim"),
    ("a1", "עֲצָמִים", "uncommon plural: objects", "atsamim"),
    ("a2", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("a2", "קָטָלוֹגִי", "technical term (loanword): the bare spelling may be misread", "katalogi"),
    ("a3", "סֶט", "short loanword (set); the bare word may be read sat", "set"),
    ("b1", "הַטִּי", "the article on the spelled acronym TLE (ti el i)", "ha-ti"),
    ("b1", "תָּו", "short word: a character (tav)", "tav"),
    ("b2", "עוֹנָה", "homograph: feminine ona (answers) vs masculine one, and ona (a season)", "ona"),
    ("b2", "הַקָּטָלוֹגִי", "technical term (loanword): the bare spelling may be misread", "ha-katalogi"),
    ("b3", "כָּתוּב", "homograph: katuv (written) vs ktov (write!)", "katuv"),
    ("b3", "סְפָרוֹת", "homograph: sfarot (digits) vs sifrut (literature)", "sfarot"),
    ("b4", "אִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "inklinatsya"),
    ("b4", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("b4", "אֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ektsentriyut"),
    ("b4", "אַרְגוּמֶנְט", "technical term (loanword): the bare spelling may be misread", "argument"),
    ("b4", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("b4", "אָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "anomalya"),
    ("b5", "הָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ha-ektsentriyut"),
    ("b5", "שֶׁבְּרֹאשָׁהּ", "rare form with two prefixes: at its head", "she-be-rosha"),
    ("b5", "מֵאַלְפִּית", "may be misread (me'alfit): than a thousandth", "me-alpit"),
    ("b6", "אָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "anomalya"),
    ("c1", "הַהַקָּפוֹת", "plural of hakafa (a lap); kept vocalized like the singular", "ha-hakafot"),
    ("c2", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("c3", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("c4", "גֵּאוֹסְטַצְיוֹנָרִי", "technical term (loanword): the bare spelling may be misread", "ge'ostatsyonari"),
    ("d1", "סֶט", "short loanword (set); the bare word may be read sat", "set"),
    ("d1", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
    ("d1", "פְּרוֹפָּגָטוֹר", "technical term (loanword): the bare spelling may be misread", "propagator"),
    ("d2", "הַפְּרוֹפָּגָטוֹר", "technical term (loanword): the bare spelling may be misread", "ha-propagator"),
    ("d2", "מְקַדֵּם", "homograph: mekadem (advances) vs mi-kedem, mukdam", "mekadem"),
    ("d2", "הָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ha-anomalya"),
    ("d2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("d3", "פְּרוֹפָּגָטוֹר", "technical term (loanword): the bare spelling may be misread", "propagator"),
    ("d3", "הַפְּחִיסוּת", "uncommon word: the flattening (oblateness)", "ha-pkhisut"),
    ("d3", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("d3", "חוּשְּׁבוּ", "homograph: khushvu (were computed) vs khashvu (they thought) and khishvu (compute!)", "khushvu"),
    ("d4", "מְחַשְּׁבִים", "homograph: mekhashvim (compute) vs makhshevim (computers)", "mekhashvim"),
    ("d4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("d5", "כְּאֶלֶף", "prefix on a number: about a thousand", "ke-elef"),
    ("d6", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d6", "מֵהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "me-hakafa"),
    ("d6", "לְהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "le-hakafa"),
    ("d7", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("d7", "בַּטָּרִי", "short word with a prefix: the fresh one", "ba-tari"),
    ("e2", "סֶט", "short loanword (set); the bare word may be read sat", "set"),
    ("e2", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("e2", "בַּטִּי", "a prefix on the spelled acronym TLE (ti el i)", "ba-ti"),
    ("e3", "הַהַקָּפוֹת", "plural of hakafa (a lap); kept vocalized like the singular", "ha-hakafot"),
    ("e3", "מְחַשְּׁבִים", "homograph: mekhashvim (compute) vs makhshevim (computers)", "mekhashvim"),
    ("e4", "פְּרוֹפָּגָטוֹר", "technical term (loanword): the bare spelling may be misread", "propagator"),
    ("e4", "מְקַדֵּם", "homograph: mekadem (advances) vs mi-kedem, mukdam", "mekadem"),
    ("e4", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("e4", "בַּטִּי", "a prefix on the spelled acronym TLE (ti el i)", "ba-ti"),
    ("e4", "הַטָּרִי", "short word with the article: the fresh one", "ha-tari"),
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
