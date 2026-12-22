"""Apollo chapter 4, topic 2 summary video, "Geosynchronous and geostationary orbits" (2026-12-09): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t2.script.md). Row format as in ch01_t4_script.py
(two versions, English and Hebrew, with Hebrew captions in both; the English version is recorded first):
  en       the English narration, word for word as the voice reads it (numbers and units in words); it is never shown
  he       the Hebrew narration, which is also the caption in both versions
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages (cue k is the same picture change); turned into indices below, counted in
           the text the voice reads (en, or say for Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized Hebrew
word and its reading.
Numbers follow topic 2 of the chapter (GM = 398,600.4418 km^3/s^2, sidereal day 86,164 s): at 35,786 km above the equator
(r = 42,164 km) one lap takes a sidereal day, 23 h 56 min; the satellite moves at 3.07 km/s; the 4 missing minutes are
the Earth's motion around the Sun, about one degree a day; a satellite at 20,200 km overtakes the ground; an inclined
orbit of one sidereal day draws a figure 8 (31.5 degrees: over Israel for a moment, then to 31.5 degrees south); three
conditions: one sidereal day, circular, zero inclination; elevation of the satellite from its own meridian: 53 degrees
from Israel, 22 at latitude 60, 11 at latitude 70, below the horizon beyond latitude 81; three satellites cover 98 %,
never the polar caps; about 580 active satellites in the belt at the end of 2026, slots and frequencies coordinated
by the ITU.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the second topic: how do you make a satellite stand still in the sky?",
         he="סיכום קצר של הנושא השני: איך גורמים ללוויין לעמוד במקום בשמיים?", hold=0.3),
    # ---- A · A satellite that laps at the Earth's rate
    dict(id="a1", en="Look at the Earth from above the North Pole. It turns, carrying a ground station with it.",
         he="מסתכלים על כדור הארץ מעל הקוטב הצפוני. הוא מסתובב, ואיתו תחנת קרקע.",
         say="מסתכלים על כדור הארץ מעל הַקּוֹטֶב הצפוני. הוא מסתובב, ואיתו תחנת קרקע.",
         cues=dict(en=["turns", "ground"], he=["מסתובב", "תחנת"])),
    dict(id="a2", en="A satellite in a circular orbit above the equator goes around the same way. At twenty thousand two hundred kilometers it's faster, and overtakes the station.",
         he="לוויין במסלול מעגלי מעל קו המשווה מקיף באותו כיוון. בגובה 20,200 ק״מ הוא מהיר מהתחנה, ועוקף אותה.",
         say="לוויין במסלול מעגלי מעל קו המשווה מקיף באותו כיוון. בגובה עשרים אלף ומאתיים קילומטר הוא מהיר מהתחנה, ועוקף אותה.",
         cues=dict(en=["circular", "twenty", "overtakes"], he=["מעגלי", "עשרים", "ועוקף"])),
    dict(id="a3", en="Raise it. The lap gets longer, and it pulls ahead less and less.",
         he="מעלים אותו. ההקפה מתארכת, והוא מקדים פחות ופחות.",
         say="מַעֲלִים אותו. הַהַקָּפָה מתארכת, והוא מקדים פחות ופחות.",
         cues=dict(en=["Raise", "less"], he=["מעלים", "פחות"])),
    dict(id="a4", en="At thirty-five thousand seven hundred eighty-six kilometers it neither pulls ahead nor falls behind: its lap takes exactly as long as one turn of the Earth.",
         he="בגובה 35,786 ק״מ הוא לא מקדים ולא מפגר: ההקפה שלו נמשכת בדיוק כמו סיבוב אחד של כדור הארץ.",
         say="בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר הוא לא מקדים ולא מפגר: הַהַקָּפָה שלו נמשכת בדיוק כמו סיבוב אחד של כדור הארץ.",
         cues=dict(en=["thirty-five", "falls", "exactly"], he=["שלושים", "מפגר", "בדיוק"]), hold=0.3),
    dict(id="a5", en="From the ground it seems to hang still. That's a geostationary orbit.",
         he="מהקרקע הוא נראה תלוי במקום. זה מסלול גאוסטציונרי.",
         say="מהקרקע הוא נִרְאֶה תלוי במקום. זה מסלול גֵּאוֹסְטַצְיוֹנָרִי.",
         cues=dict(en=["hang", "geostationary"], he=["תלוי", "גאוסטציונרי"])),
    dict(id="a6", en="But it isn't standing still. It moves at three point zero seven kilometers per second, and only seems still because we turn with it.",
         he="אבל הוא לא עומד. הוא נע ב-3.07 ק״מ בשנייה, ורק נראה עומד, כי אנחנו מסתובבים איתו.",
         say="אבל הוא לא עומד. הוא נע בשלוש נקודה אפס שבע קילומטר בשנייה, ורק נִרְאֶה עומד, כי אנחנו מסתובבים איתו.",
         cues=dict(en=["standing", "three", "turn"], he=["עומד", "בשלוש", "מסתובבים"])),
    dict(id="a7", en="And the period isn't twenty-four hours, but twenty-three hours and fifty-six minutes: a sidereal day, one turn relative to the stars.",
         he="וזמן המחזור אינו 24 שעות, אלא 23 שעות ו-56 דקות: יממה כוכבית, סיבוב אחד ביחס לכוכבים.",
         say="וזמן המחזור אינו עשרים וארבע שעות, אלא עשרים ושלוש שעות וחמישים ושש דקות: יממה כוכבית, סיבוב אחד ביחס לכוכבים.",
         cues=dict(en=["twenty-four", "sidereal", "stars"], he=["עשרים", "יממה", "לכוכבים"])),
    dict(id="a8", en="The four missing minutes come from our motion around the Sun: about one degree a day.",
         he="ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כמעלה ביום.",
         say="ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כְּמַעֲלָה ביום.",
         cues=dict(en=["Sun", "about"], he=["השמש", "כמעלה"]), hold=0.4),
    # ---- B · Three conditions; geosynchronous against geostationary
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A sidereal day is necessary, but not enough. Let's try moving the satellite north, to stand above Israel.",
         he="יממה כוכבית הכרחית, אבל לא מספיקה. ננסה להזיז את הלוויין צפונה, שיעמוד מעל ישראל.",
         cues=dict(en=["necessary", "north", "Israel"], he=["הכרחית", "צפונה", "ישראל"])),
    dict(id="b2", en="Add inclination, and the point opens into a figure eight: the satellite passes over Israel only for a moment, drops beyond the equator, and returns.",
         he="מוסיפים נטייה, והנקודה נפתחת לספרה 8: הלוויין עובר מעל ישראל רק לרגע, יורד אל מעבר לקו המשווה, וחוזר.",
         say="מוסיפים נטייה, והנקודה נפתחת לַסִּפְרָה שמונה: הלוויין עובר מעל ישראל רק לרגע, יורד אֶל מֵעֵבֶר לקו המשווה, וחוזר.",
         cues=dict(en=["inclination", "only", "drops", "returns"], he=["נטייה", "רק", "יורד", "וחוזר"])),
    dict(id="b3", en="The orbital plane always passes through the Earth's center. So the satellite spends half its time north of the equator, and half south.",
         he="מישור המסלול עובר תמיד במרכז כדור הארץ. לכן חצי מהזמן הלוויין מצפון לקו המשווה, וחצי מדרום לו.",
         say="מישור המסלול עובר תמיד במרכז כדור הארץ. לכן חצי מהזמן הלוויין מִצָּפוֹן לקו המשווה, וחצי מדרום לו.",
         cues=dict(en=["center", "north", "south"], he=["במרכז", "מצפון", "מדרום"]), hold=0.3),
    dict(id="b4", en="Shape matters too: in an elliptical orbit the satellite pulls ahead near perigee and falls behind near apogee, swinging east and west.",
         he="גם הצורה חשובה: במסלול אליפטי הלוויין מקדים ליד הפריגיאה ומפגר ליד האפוגיאה, ומתנדנד מזרחה ומערבה.",
         say="גם הצורה חשובה: במסלול אֶלִיפְּטִי הלוויין מקדים ליד הַפֶּרִיגֵיאָה ומפגר ליד הָאַפּוֹגֵיאָה, ומתנדנד מזרחה וּמַעֲרָבָה.",
         cues=dict(en=["elliptical", "pulls", "falls", "swinging"], he=["אליפטי", "מקדים", "ומפגר", "ומתנדנד"])),
    dict(id="b5", en="So there are two names. Geosynchronous: any orbit whose period is one sidereal day.",
         he="לכן יש שני שמות. גאוסינכרוני: כל מסלול שזמן המחזור שלו יממה כוכבית.",
         say="לכן יש שְׁנֵי שמות. גֵּאוֹסִינְכְרוֹנִי: כל מסלול שזמן המחזור שלו יממה כוכבית.",
         cues=dict(en=["Geosynchronous"], he=["גאוסינכרוני"])),
    dict(id="b6", en="Geostationary: the eight shrinks to a point. Three conditions together: a sidereal day, a circular orbit, and zero inclination.",
         he="גאוסטציונרי: ה-8 מתכווץ לנקודה. שלושה תנאים יחד: יממה כוכבית, מסלול מעגלי, ונטייה אפס.",
         say="גֵּאוֹסְטַצְיוֹנָרִי: השמונה מתכווץ לנקודה. שלושה תנאים יחד: יממה כוכבית, מסלול מעגלי, ונטייה אפס.",
         cues=dict(en=["Geostationary", "shrinks", "sidereal", "circular", "zero"], he=["גאוסטציונרי", "מתכווץ", "יממה", "מעגלי", "ונטייה"]), hold=0.5),
    # ---- C · What you see from there, and what you do not
    dict(id="T2", dur=0.6),
    dict(id="c1", en="What does it see? Forty-two percent of the Earth. But not every place sees it at the same angle above the horizon.",
         he="מה רואים משם? 42% מכדור הארץ. אבל לא מכל מקום רואים אותו באותה זווית מעל האופק.",
         say="מה רואים משם? ארבעים ושניים אחוזים מכדור הארץ. אבל לא מכל מקום רואים אותו באותה זווית מעל האופק.",
         cues=dict(en=["Forty-two", "angle"], he=["ארבעים", "זווית"])),
    dict(id="c2", en="From Israel it's fifty-three degrees above the horizon, high in the south. That's why dishes here face south.",
         he="מישראל הוא נראה 53° מעל האופק, גבוה בדרום. לכן הצלחות אצלנו פונות דרומה.",
         say="מישראל הוא נִרְאֶה חמישים ושלוש מעלות מעל האופק, גבוה בדרום. לכן הַצַּלָּחוֹת אצלנו פונות דרומה.",
         cues=dict(en=["fifty-three", "dishes"], he=["חמישים", "הצלחות"])),
    dict(id="c3", en="Move the station north, and the satellite sinks toward the horizon: twenty-two degrees at latitude sixty, and eleven degrees at latitude seventy.",
         he="מזיזים את התחנה צפונה, והלוויין שוקע אל האופק: 22° בקו רוחב 60, ו-11° בקו רוחב 70.",
         say="מזיזים את התחנה צפונה, והלוויין שוקע אֶל האופק: עשרים ושתיים מעלות בקו רוחב שישים, ואחת עשרה מעלות בקו רוחב שבעים.",
         cues=dict(en=["north", "twenty-two", "eleven"], he=["צפונה", "עשרים", "ואחת"])),
    dict(id="c4", en="And beyond latitude eighty-one, it's below the horizon.",
         he="ומעבר לקו רוחב 81, הוא מתחת לאופק.",
         say="וּמֵעֵבֶר לקו רוחב שמונים ואחת, הוא מתחת לאופק.",
         cues=dict(en=["eighty-one"], he=["שמונים"]), hold=0.3),
    dict(id="c5", en="Three satellites cover ninety-eight percent of the Earth. Two caps around the poles are left out, and more satellites above the equator won't cover them.",
         he="שלושה לוויינים מכסים 98% מכדור הארץ. שתי כיפות סביב הקטבים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן.",
         say="שלושה לוויינים מכסים תשעים ושמונה אחוזים מכדור הארץ. שתי כיפות סביב הַקְּטָבִים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן.",
         cues=dict(en=["Three", "poles", "more"], he=["שלושה", "הקטבים", "נוספים"]), hold=0.4),
    # ---- D · One belt for everyone
    dict(id="T3", dur=0.6),
    dict(id="d1", en="All of this has one address: a single circle above the equator, the geostationary belt. Every country shares it.",
         he="לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת GEO. כל המדינות חולקות אותו.",
         say="לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת גִ׳יאוֹ. כל המדינות חולקות אותו.",
         cues=dict(en=["circle", "geostationary"], he=["מעגל", "חגורת"])),
    dict(id="d2", en="At the end of twenty twenty-six it held about five hundred eighty active satellites. Each gets an orbital slot: a position above one longitude, and frequencies to transmit on.",
         he="בסוף 2026 פעלו בו כ-580 לוויינים. כל אחד מקבל נקודת שמיים: עמדה מעל קו אורך מסוים, ותדרים לשדר בהם.",
         say="בסוף אלפיים עשרים ושש פעלו בו כחמש מאות ושמונים לוויינים. כל אחד מקבל נקודת שמיים: עֶמְדָּה מעל קו אורך מסוים, ותדרים לשדר בהם.",
         cues=dict(en=["about", "slot", "longitude", "frequencies"], he=["כחמש", "שמיים", "אורך", "ותדרים"])),
    dict(id="d3", en="The slots and frequencies are coordinated by the International Telecommunication Union.",
         he="את העמדות והתדרים מתאם איגוד הטלקומוניקציה הבין-לאומי.",
         say="את העמדות והתדרים מְתָאֵם איגוד הַטֶּלֶקוֹמוּנִיקַצְיָה הבין-לאומי.",
         cues=dict(en=["coordinated"], he=["מתאם"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="At almost thirty-six thousand kilometers, a lap takes one sidereal day. The satellite moves fast, and only seems to stand still.",
         he="בגובה של כמעט 36,000 ק״מ ההקפה נמשכת יממה כוכבית. הלוויין נע מהר, ורק נראה עומד.",
         say="בגובה של כמעט שלושים ושישה אלף קילומטר הַהַקָּפָה נמשכת יממה כוכבית. הלוויין נע מהר, ורק נִרְאֶה עומד.",
         cues=dict(en=["sidereal", "moves"], he=["יממה", "נע"])),
    dict(id="e3", en="Geosynchronous: a period of one sidereal day. Geostationary: also circular and at zero inclination, so a satellite can stand still only above the equator.",
         he="גאוסינכרוני: זמן מחזור של יממה כוכבית. גאוסטציונרי: גם מעגלי וגם בנטייה אפס, ולכן אפשר לעמוד רק מעל קו המשווה.",
         say="גֵּאוֹסִינְכְרוֹנִי: זמן מחזור של יממה כוכבית. גֵּאוֹסְטַצְיוֹנָרִי: גם מעגלי וגם בנטייה אפס, ולכן אפשר לעמוד רק מעל קו המשווה.",
         cues=dict(en=["Geosynchronous", "Geostationary", "equator"], he=["גאוסינכרוני", "גאוסטציונרי", "המשווה"])),
    dict(id="e4", en="From there it sees forty-two percent of the Earth, but farther north it sits lower in the sky, and beyond latitude eighty-one it's out of sight.",
         he="משם רואים 42% מכדור הארץ, אבל ככל שמצפינים הלוויין נמוך יותר בשמיים, ומעבר לקו רוחב 81 הוא לא נראה.",
         say="משם רואים ארבעים ושניים אחוזים מכדור הארץ, אבל ככל שמצפינים הלוויין נמוך יותר בשמיים, וּמֵעֵבֶר לקו רוחב שמונים ואחת הוא לא נִרְאֶה.",
         cues=dict(en=["forty-two", "north", "eighty-one"], he=["ארבעים", "שמצפינים", "שמונים"]), hold=0.4),
    dict(id="e5", en="The far north gets no service. In the next topic we give up standing still, and look for a satellite that lingers for hours over the north.",
         he="הצפון הרחוק נשאר בלי שירות. בנושא הבא נוותר על העמידה, ונחפש לוויין שמתעכב שעות מעל הצפון.",
         cues=dict(en=["north", "give", "lingers"], he=["הצפון", "נוותר", "שמתעכב"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3"],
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
    ("a1", "הַקּוֹטֶב", "kotev (pole); the bare word can be read ha-kotev / ha-kutav", "ha-kotev"),
    ("a3", "מַעֲלִים", "homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim", "ma'alim"),
    ("a3", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("a4", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("a5", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("a5", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("a6", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("a8", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("b2", "לַסִּפְרָה", "homograph: sifra (digit) vs safra (she counted) / sfara", "la-sifra"),
    ("b2", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b2", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("b3", "מִצָּפוֹן", "homograph: mi-tsafon (north of) vs matspun (conscience)", "mi-tsafon"),
    ("b4", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("b4", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("b4", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("b4", "וּמַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "u-ma'arava"),
    ("b5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b5", "גֵּאוֹסִינְכְרוֹנִי", "technical loanword (geosynchronous)", "ge'o-sinkhroni"),
    ("b6", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c2", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("c2", "הַצַּלָּחוֹת", "homograph: ha-tsalachot (the dishes) vs hatslachot (successes)", "ha-tsalachot"),
    ("c3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c4", "וּמֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "u-me'ever"),
    ("c5", "הַקְּטָבִים", "rare plural: ktavim (poles) of kotev", "ha-ktavim"),
    ("d1", "גִ׳יאוֹ", "GEO said as a word", "ji-o"),
    ("d2", "עֶמְדָּה", "homograph: emda (a position, slot) vs amda (she stood)", "emda"),
    ("d3", "מְתָאֵם", "homograph: meta'em (coordinates, verb) vs mit'am (correlation)", "meta'em"),
    ("d3", "הַטֶּלֶקוֹמוּנִיקַצְיָה", "long loanword (telecommunication)", "ha-telekomunikatsya"),
    ("e2", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("e2", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("e3", "גֵּאוֹסִינְכְרוֹנִי", "technical loanword (geosynchronous)", "ge'o-sinkhroni"),
    ("e3", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e4", "וּמֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "u-me'ever"),
    ("e4", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
]

def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang="he"):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    w = "".join(ch for ch in w if not "\u0591" <= ch <= "\u05c7")     # niqqud in say (see NIQQUD above) is not part of the cue word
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
