"""Apollo chapter 4, topic 2 summary video, "Geosynchronous and geostationary orbits" (2026-12-09): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t2.script.md). Row format as in ch01_t4_script.py, without en (Hebrew only: narration and captions in Hebrew, no English version):
  he       the Hebrew narration, which is also the caption
  say      the text sent to the voice when it differs from the caption: numbers in words (so that they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) where the picture changes inside the row; turned into indices below, counted in the
           text the voice reads (say), niqqud ignored, each cue searched after the previous one
TAKES lists which rows each narration take holds, in spoken order. MARKED lists every vocalized word and its reading.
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
    dict(id="s1", he="סיכום קצר של הנושא השני: איך גורמים ללוויין לעמוד במקום בשמיים?", hold=0.3),
    # ---- A · A satellite that laps at the Earth's rate
    dict(id="a1", he="מסתכלים על כדור הארץ מעל הקוטב הצפוני. הוא מסתובב, ואיתו תחנת קרקע.",
         say="מסתכלים על כדור הארץ מעל הַקּוֹטֶב הצפוני. הוא מסתובב, ואיתו תחנת קרקע.",
         cues=dict(he=["מסתובב", "תחנת"])),
    dict(id="a2", he="לוויין במסלול מעגלי מעל קו המשווה מקיף באותו כיוון. בגובה 20,200 ק״מ הוא מהיר מהתחנה, ועוקף אותה.",
         say="לוויין במסלול מעגלי מעל קו המשווה מקיף באותו כיוון. בגובה עשרים אלף ומאתיים קילומטר הוא מהיר מהתחנה, ועוקף אותה.",
         cues=dict(he=["מעגלי", "עשרים", "ועוקף"])),
    dict(id="a3", he="מעלים אותו. ההקפה מתארכת, והוא מקדים פחות ופחות.",
         say="מַעֲלִים אותו. הַהַקָּפָה מתארכת, והוא מקדים פחות ופחות.",
         cues=dict(he=["מעלים", "פחות"])),
    dict(id="a4", he="בגובה 35,786 ק״מ הוא לא מקדים ולא מפגר: ההקפה שלו נמשכת בדיוק כמו סיבוב אחד של כדור הארץ.",
         say="בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר הוא לא מקדים ולא מפגר: הַהַקָּפָה שלו נמשכת בדיוק כמו סיבוב אחד של כדור הארץ.",
         cues=dict(he=["שלושים", "מפגר", "בדיוק"]), hold=0.3),
    dict(id="a5", he="מהקרקע הוא נראה תלוי במקום. זה מסלול גאוסטציונרי.",
         say="מהקרקע הוא נִרְאֶה תלוי במקום. זה מסלול גֵּאוֹסְטַצְיוֹנָרִי.",
         cues=dict(he=["תלוי", "גאוסטציונרי"])),
    dict(id="a6", he="אבל הוא לא עומד. הוא נע ב-3.07 ק״מ בשנייה, ורק נראה עומד, כי אנחנו מסתובבים איתו.",
         say="אבל הוא לא עומד. הוא נע בשלוש נקודה אפס שבע קילומטר בשנייה, ורק נִרְאֶה עומד, כי אנחנו מסתובבים איתו.",
         cues=dict(he=["עומד", "בשלוש", "מסתובבים"])),
    dict(id="a7", he="וזמן המחזור אינו 24 שעות, אלא 23 שעות ו-56 דקות: יממה כוכבית, סיבוב אחד ביחס לכוכבים.",
         say="וזמן המחזור אינו עשרים וארבע שעות, אלא עשרים ושלוש שעות וחמישים ושש דקות: יממה כוכבית, סיבוב אחד ביחס לכוכבים.",
         cues=dict(he=["עשרים", "יממה", "לכוכבים"])),
    dict(id="a8", he="ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כמעלה ביום.",
         say="ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כְּמַעֲלָה ביום.",
         cues=dict(he=["השמש", "כמעלה"]), hold=0.4),
    # ---- B · Three conditions; geosynchronous against geostationary
    dict(id="T1", dur=0.6),
    dict(id="b1", he="יממה כוכבית הכרחית, אבל לא מספיקה. ננסה להזיז את הלוויין צפונה, שיעמוד מעל ישראל.",
         cues=dict(he=["הכרחית", "צפונה", "ישראל"])),
    dict(id="b2", he="מוסיפים נטייה, והנקודה נפתחת לספרה 8: הלוויין עובר מעל ישראל רק לרגע, יורד אל מעבר לקו המשווה, וחוזר.",
         say="מוסיפים נטייה, והנקודה נפתחת לַסִּפְרָה שמונה: הלוויין עובר מעל ישראל רק לרגע, יורד אֶל מֵעֵבֶר לקו המשווה, וחוזר.",
         cues=dict(he=["נטייה", "רק", "יורד", "וחוזר"])),
    dict(id="b3", he="מישור המסלול עובר תמיד במרכז כדור הארץ. לכן חצי מהזמן הלוויין מצפון לקו המשווה, וחצי מדרום לו.",
         say="מישור המסלול עובר תמיד במרכז כדור הארץ. לכן חצי מהזמן הלוויין מִצָּפוֹן לקו המשווה, וחצי מדרום לו.",
         cues=dict(he=["במרכז", "מצפון", "מדרום"]), hold=0.3),
    dict(id="b4", he="גם הצורה חשובה: במסלול אליפטי הלוויין מקדים ליד הפריגיאה ומפגר ליד האפוגיאה, ומתנדנד מזרחה ומערבה.",
         say="גם הצורה חשובה: במסלול אֶלִיפְּטִי הלוויין מקדים ליד הַפֶּרִיגֵיאָה ומפגר ליד הָאַפּוֹגֵיאָה, ומתנדנד מזרחה וּמַעֲרָבָה.",
         cues=dict(he=["אליפטי", "מקדים", "ומפגר", "ומתנדנד"])),
    dict(id="b5", he="לכן יש שני שמות. גאוסינכרוני: כל מסלול שזמן המחזור שלו יממה כוכבית.",
         say="לכן יש שְׁנֵי שמות. גֵּאוֹסִינְכְרוֹנִי: כל מסלול שזמן המחזור שלו יממה כוכבית.",
         cues=dict(he=["גאוסינכרוני"])),
    dict(id="b6", he="גאוסטציונרי: ה-8 מתכווץ לנקודה. שלושה תנאים יחד: יממה כוכבית, מסלול מעגלי, ונטייה אפס.",
         say="גֵּאוֹסְטַצְיוֹנָרִי: השמונה מתכווץ לנקודה. שלושה תנאים יחד: יממה כוכבית, מסלול מעגלי, ונטייה אפס.",
         cues=dict(he=["גאוסטציונרי", "מתכווץ", "יממה", "מעגלי", "ונטייה"]), hold=0.5),
    # ---- C · What you see from there, and what you do not
    dict(id="T2", dur=0.6),
    dict(id="c1", he="מה רואים משם? 42% מכדור הארץ. אבל לא מכל מקום רואים אותו באותה זווית מעל האופק.",
         say="מה רואים משם? ארבעים ושניים אחוזים מכדור הארץ. אבל לא מכל מקום רואים אותו באותה זווית מעל האופק.",
         cues=dict(he=["ארבעים", "זווית"])),
    dict(id="c2", he="מישראל הוא נראה 53° מעל האופק, גבוה בדרום. לכן הצלחות אצלנו פונות דרומה.",
         say="מישראל הוא נִרְאֶה חמישים ושלוש מעלות מעל האופק, גבוה בדרום. לכן הַצַּלָּחוֹת אצלנו פונות דרומה.",
         cues=dict(he=["חמישים", "הצלחות"])),
    dict(id="c3", he="מזיזים את התחנה צפונה, והלוויין שוקע אל האופק: 22° בקו רוחב 60, ו-11° בקו רוחב 70.",
         say="מזיזים את התחנה צפונה, והלוויין שוקע אֶל האופק: עשרים ושתיים מעלות בקו רוחב שישים, ואחת עשרה מעלות בקו רוחב שבעים.",
         cues=dict(he=["צפונה", "עשרים", "ואחת"])),
    dict(id="c4", he="ומעבר לקו רוחב 81, הוא מתחת לאופק.",
         say="וּמֵעֵבֶר לקו רוחב שמונים ואחת, הוא מתחת לאופק.",
         cues=dict(he=["שמונים"]), hold=0.3),
    dict(id="c5", he="שלושה לוויינים מכסים 98% מכדור הארץ. שתי כיפות סביב הקטבים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן.",
         say="שלושה לוויינים מכסים תשעים ושמונה אחוזים מכדור הארץ. שתי כיפות סביב הַקְּטָבִים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן.",
         cues=dict(he=["שלושה", "הקטבים", "נוספים"]), hold=0.4),
    # ---- D · One belt for everyone
    dict(id="T3", dur=0.6),
    dict(id="d1", he="לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת GEO. כל המדינות חולקות אותו.",
         say="לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת גִ׳יאוֹ. כל המדינות חולקות אותו.",
         cues=dict(he=["מעגל", "חגורת"])),
    dict(id="d2", he="בסוף 2026 פעלו בו כ-580 לוויינים. כל אחד מקבל נקודת שמיים: עמדה מעל קו אורך מסוים, ותדרים לשדר בהם.",
         say="בסוף אלפיים עשרים ושש פעלו בו כחמש מאות ושמונים לוויינים. כל אחד מקבל נקודת שמיים: עֶמְדָּה מעל קו אורך מסוים, ותדרים לשדר בהם.",
         cues=dict(he=["כחמש", "שמיים", "אורך", "ותדרים"])),
    dict(id="d3", he="את העמדות והתדרים מתאם איגוד הטלקומוניקציה הבין-לאומי.",
         say="את העמדות והתדרים מְתָאֵם איגוד הַטֶּלֶקוֹמוּנִיקַצְיָה הבין-לאומי.",
         cues=dict(he=["מתאם"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="בגובה של כמעט 36,000 ק״מ ההקפה נמשכת יממה כוכבית. הלוויין נע מהר, ורק נראה עומד.",
         say="בגובה של כמעט שלושים ושישה אלף קילומטר הַהַקָּפָה נמשכת יממה כוכבית. הלוויין נע מהר, ורק נִרְאֶה עומד.",
         cues=dict(he=["יממה", "נע"])),
    dict(id="e3", he="גאוסינכרוני: זמן מחזור של יממה כוכבית. גאוסטציונרי: גם מעגלי וגם בנטייה אפס, ולכן אפשר לעמוד רק מעל קו המשווה.",
         say="גֵּאוֹסִינְכְרוֹנִי: זמן מחזור של יממה כוכבית. גֵּאוֹסְטַצְיוֹנָרִי: גם מעגלי וגם בנטייה אפס, ולכן אפשר לעמוד רק מעל קו המשווה.",
         cues=dict(he=["גאוסינכרוני", "גאוסטציונרי", "המשווה"])),
    dict(id="e4", he="משם רואים 42% מכדור הארץ, אבל ככל שמצפינים הלוויין נמוך יותר בשמיים, ומעבר לקו רוחב 81 הוא לא נראה.",
         say="משם רואים ארבעים ושניים אחוזים מכדור הארץ, אבל ככל שמצפינים הלוויין נמוך יותר בשמיים, וּמֵעֵבֶר לקו רוחב שמונים ואחת הוא לא נִרְאֶה.",
         cues=dict(he=["ארבעים", "שמצפינים", "שמונים"]), hold=0.4),
    dict(id="e5", he="הצפון הרחוק נשאר בלי שירות. בנושא הבא נוותר על העמידה, ונחפש לוויין שמתעכב שעות מעל הצפון.",
         cues=dict(he=["הצפון", "נוותר", "שמתעכב"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "he": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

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
    """The exact text the voice reads for a row (or an unused old row). Hebrew only: lang is always "he"."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r.get("say", r["he"])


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
