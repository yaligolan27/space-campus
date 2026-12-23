"""Apollo chapter 6 summary video, "What time, where, and where to look" (2026-12-22): the narration, one row per change
on screen.

Single source of truth for build_timeline.py (run it with --video ch06_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/summary.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow the chapter summary and its worked command file: UT1 follows the Earth's rotation, TAI counts atomic
seconds, UTC is TAI shifted by 37 leap seconds and continuous from 20 May 2027, GPS time is 18 s ahead of UTC, MJD keeps a
moment as one number; one second is 7 km on the ground; the Earth turns about 361 degrees a day relative to the vernal
equinox; the command of Tuesday 7 December 2027, 10:30:00 Israel time = 08:30:00 UTC = GPS 08:30:18, week 2,500,
203,418 s; MJD 61,746.3542; forgetting the 18 s moves the image about 127 km; GMST at 08:30 UTC is 203.4 degrees;
"20 degrees right" is a roll of -20 degrees about X from the nadir attitude, 183 km from the track; the Sun: solar
declination 22.6 S, gamma at the target about 57 degrees, a 10 m building casts about 15 m, even at noon (about 09:32 UTC)
gamma only falls to about 54.7; the satellite is in sunlight; during the shot the camera sets the attitude and the
batteries cover the power, before and after it maximum Sun or cruise; simplified: precession and nutation, UT1 instead of
UTC, quaternions instead of Euler angles, relativity (chapter 11); next chapter: the space environment.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter six in one story: how does a satellite know what time it is, where it is, and where it is looking?",
         he="כל הפרק השישי בסיפור אחד: איך הלוויין יודע מה השעה, איפה הוא, ולאן הוא מסתכל?",
         cues=dict(en=["time", "where", "looking"], he=["השעה", "איפה", "מסתכל"]), hold=0.3),
    # ---- A · What time is it?
    dict(id="a1", en="Back to the command: at ten thirty, tilt the camera twenty degrees right and shoot. It looked simple. It hides three questions.",
         he="חוזרים לפקודה: ב-10:30:00 להטות את המצלמה 20 מעלות ימינה ולצלם. היא נראתה פשוטה. מסתתרות בה שלוש שאלות.",
         say="חוזרים לפקודה: בשעה עשר שלושים ואפס שניות להטות את המצלמה עשרים מעלות ימינה ולצלם. היא נִרְאֲתָה פשוטה. מסתתרות בה שלוש שאלות.",
         cues=dict(en=["command", "simple", "three"], he=["לפקודה", "פשוטה", "שלוש"])),
    dict(id="a2", en="What time? There is no single clock. UT1 follows the Earth's rotation, and TAI counts steady atomic seconds.",
         he="מה השעה? אין שעון אחד. UT1 עוקב אחרי סיבוב כדור הארץ, ו-TAI סופר שניות אטומיות קבועות.",
         say="מה השעה? אין שעון אחד. יו טי אחת עוקב אחרי סיבוב כדור הארץ, וטי אֵיי אַאי סוֹפֵר שניות אֲטוֹמִיּוֹת קבועות.",
         cues=dict(en=["What", "UT1", "TAI"], he=["מה", "יו", "וטי"])),
    dict(id="a3", en="UTC is TAI shifted by thirty-seven seconds, continuous since May twentieth, twenty twenty-seven. GPS time runs eighteen seconds ahead of it, and MJD keeps each moment as one number.",
         he="UTC הוא TAI שהוזז ב-37 שניות, ומ-20 במאי 2027 הוא רציף. זמן GPS מקדים אותו ב-18 שניות, ו-MJD שומר כל רגע כמספר אחד.",
         say="יו טי סי הוא טי אֵיי אַאי שֶׁהוּזַז בשלושים ושבע שניות, ומעשרים בְּמַאי אלפיים עשרים ושבע הוא רָצִיף. זמן ג׳י פי אס מקדים אותו בשמונה עשרה שניות, וְאֶם ג׳יי די שומר כל רגע כְּמִסְפָּר אחד.",
         cues=dict(en=["UTC", "GPS", "MJD"], he=["יו", "ג׳י", "ואם"])),
    dict(id="a4", en="And the clock must be exact, because one second is seven kilometers on the ground.",
         he="והשעון חייב להיות מדויק, כי שנייה אחת היא 7 ק״מ על הקרקע.",
         say="והשעון חייב להיות מדויק, כי שנייה אחת היא שבעה קילומטרים על הקרקע.",
         cues=dict(en=["exact", "seven"], he=["מדויק", "שבעה"]), hold=0.4),
    # ---- B · Where am I? Where am I looking?
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Where am I? The vernal equinox gives a direction that does not move. The Earth turns about three hundred sixty-one degrees a day against it, and its angle is sidereal time.",
         he="איפה אני? נקודת האביב נותנת כיוון שלא זז. כדור הארץ מסתובב ביחס אליה כ-361 מעלות ביממה, והזווית שלו היא הזמן הכוכבי.",
         say="איפה אני? נקודת האביב נותנת כיוון שלא זז. כדור הארץ מסתובב ביחס אליה כשלוש מאות שישים ואחת מעלות ביממה, והזווית שלו היא הזמן הכוכבי.",
         cues=dict(en=["Where", "vernal", "three", "sidereal"], he=["איפה", "האביב", "כשלוש", "הכוכבי"])),
    dict(id="b2", en="The orbit is computed in the inertial frame, the target is fixed in ECEF, and sidereal time links them. Right is defined in the orbital frame, and the camera and panels in the body frame.",
         he="המסלול מחושב במערכת האינרציאלית, המטרה קבועה ב-ECEF, והזמן הכוכבי מחבר ביניהן. ״ימינה״ מוגדר במערכת המסלולית, והמצלמה והפאנלים במערכת הגוף.",
         say="המסלול מחושב במערכת הָאִינֶרְצְיָאלִית, המטרה קבועה באִי סִי אִי אֶף, והזמן הכוכבי מחבר ביניהן. ימינה מוגדר במערכת המסלולית, והמצלמה וְהַפָּאנֵלִים במערכת הגוף.",
         cues=dict(en=["inertial", "ECEF", "Right", "body"], he=["האינרציאלית", "באי", "ימינה", "הגוף"])),
    dict(id="b3", en="Where am I looking? Attitude is the body frame relative to the orbital frame. Twenty degrees right is a roll of minus twenty degrees.",
         he="לאן אני מסתכל? ההכוון הוא מערכת הגוף ביחס למסלולית. ״20 מעלות ימינה״ הוא גלגול של מינוס 20 מעלות.",
         say="לאן אני מסתכל? הַהֶכְוֶון הוא מערכת הגוף ביחס למסלולית. עשרים מעלות ימינה הוא גלגול של מינוס עשרים מעלות.",
         cues=dict(en=["looking", "Attitude", "roll"], he=["מסתכל", "ההכוון", "גלגול"])),
    dict(id="b4", en="A star tracker and a gyroscope tell the satellite where it faces, and reaction wheels turn it without fuel, until their momentum must be dumped.",
         he="עוקב כוכבים וג׳ירוסקופ אומרים ללוויין לאן הוא פונה, וגלגלי תנע מסובבים אותו בלי דלק, עד שצריך לפרוק את התנע.",
         say="עוקב כוכבים וְג׳ִירוֹסְקוֹפּ אומרים ללוויין לאן הוא פּוֹנֶה, וְגַלְגַּלֵּי תֶּנַע מסובבים אותו בלי דלק, עד שצריך לפרוק את הַתֶּנַע.",
         cues=dict(en=["star", "wheels", "dumped"], he=["עוקב", "וגלגלי", "לפרוק"])),
    dict(id="b5", en="And the Sun: beta decides if the satellite is in shadow, alpha how much power, and gamma whether the target is lit. The attitude mode is the compromise.",
         he="והשמש: בטא קובעת אם הלוויין בצל, אלפא כמה חשמל, וגמא אם המטרה מוארת. מצב ההכוון הוא הפשרה.",
         say="והשמש: בֵּטָא קובעת אִם הלוויין בַּצֵּל, אַלְפָא כמה חשמל, וְגַמָּא אִם המטרה מוּאֶרֶת. מצב הַהֶכְוֶון הוא הַפְּשָׁרָה.",
         cues=dict(en=["beta", "alpha", "gamma", "compromise"], he=["בטא", "אלפא", "וגמא", "הפשרה"]), hold=0.4),
    # ---- C · The command file
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Now the command file. Tuesday, December seventh, twenty twenty-seven, ten thirty Israel time, is eight thirty UTC.",
         he="ועכשיו תיק הפקודה. יום שלישי, 7 בדצמבר 2027, 10:30 שעון ישראל, הן 08:30 UTC.",
         say="ועכשיו תיק הפקודה. יום שלישי, שבעה בדצמבר אלפיים עשרים ושבע, עשר וחצי שעון ישראל, הן שמונה וחצי יו טי סי.",
         cues=dict(en=["file", "December", "eight"], he=["תיק", "בדצמבר", "שמונה"])),
    dict(id="c2", en="In GPS time that is eight thirty and eighteen seconds: week two thousand five hundred, two hundred three thousand four hundred eighteen seconds in. Forget the eighteen seconds, and the image moves a hundred twenty-seven kilometers.",
         he="בזמן GPS: 08:30:18, שבוע 2,500, 203,418 שניות מתחילתו. מי ששוכח את 18 השניות מזיז את התמונה כ-127 ק״מ.",
         say="בזמן ג׳י פי אס: שמונה וחצי ושמונה עשרה שניות, שבוע אלפיים וחמש מאות, מאתיים ושלושה אלף ארבע מאות ושמונה עשרה שניות מתחילתו. מי ששוכח את שמונה עשרה השניות מזיז את התמונה כמאה עשרים ושבעה קילומטרים.",
         cues=dict(en=["GPS", "week", "Forget"], he=["ג׳י", "שבוע", "ששוכח"])),
    dict(id="c3", en="Sidereal time at Greenwich is two hundred three point four degrees: the turn that takes the target from ECEF to the inertial frame. From there, into the orbital frame, where right is defined.",
         he="הזמן הכוכבי בגריניץ׳ הוא 203.4 מעלות: הסיבוב שמעביר את המטרה מ-ECEF לאינרציאלית. ומשם למערכת המסלולית, שבה ״ימינה״ מוגדר.",
         say="הזמן הכוכבי בִּגְרִינִיץ׳ הוא מאתיים ושלוש נקודה ארבע מעלות: הסיבוב שמעביר את המטרה מאִי סִי אִי אֶף לָאִינֶרְצְיָאלִית. ומשם למערכת המסלולית, שבה ימינה מוגדר.",
         cues=dict(en=["Greenwich", "ECEF", "orbital"], he=["בגריניץ׳", "מאי", "המסלולית"])),
    dict(id="c4", en="A roll of minus twenty degrees about X tilts the camera a hundred eighty-three kilometers off the track. The star tracker measures it, and the wheels turn it.",
         he="גלגול של מינוס 20 מעלות סביב X מטה את המצלמה 183 ק״מ מהעקבה. עוקב הכוכבים מודד, והגלגלים מסובבים.",
         say="גלגול של מינוס עשרים מעלות סביב איקס מַטֶּה את המצלמה מאה שמונים ושלושה קילומטר מֵהָעִקְבָה. עוקב הכוכבים מודד, וְהַגַּלְגַּלִּים מסובבים.",
         cues=dict(en=["roll", "hundred", "star", "wheels"], he=["גלגול", "מאה", "עוקב", "והגלגלים"])),
    dict(id="c5", en="The Sun: gamma at the target is about fifty-seven degrees. The target is lit, but a ten-meter building casts a fifteen-meter shadow. Even at noon, gamma only falls to fifty-four point seven.",
         he="השמש: גמא במטרה כ-57 מעלות. המטרה מוארת, אבל בניין של 10 מטרים מטיל צל של כ-15 מטרים. גם בצהריים, רק 54.7.",
         say="השמש: גַּמָּא במטרה כחמישים ושבע מעלות. המטרה מוּאֶרֶת, אבל בניין של עשרה מטרים מטיל צל של כחמישה עשר מטרים. גם בצהריים, רק חמישים וארבע נקודה שבע.",
         cues=dict(en=["gamma", "building", "noon"], he=["גמא", "בניין", "בצהריים"])),
    dict(id="c6", en="During the shot the camera sets the attitude and the batteries cover the power. Before and after it, maximum Sun or cruise.",
         he="בזמן הצילום המצלמה קובעת את ההכוון, והמצברים מכסים את החשמל. לפניו ואחריו, מקסימום שמש או שיוט.",
         say="בזמן הצילום המצלמה קובעת את הַהֶכְוֶון, והמצברים מכסים את החשמל. לפניו ואחריו, מקסימום שמש או שיוט.",
         cues=dict(en=["camera", "batteries", "Before"], he=["המצלמה", "והמצברים", "לפניו"]), hold=0.4),
    # ---- D · Simplifications; the next chapter
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The chapter simplified: the real transformation also needs the slow wobble of the Earth's axis and UT1, satellite computers use quaternions, and relativity waits for chapter eleven.",
         he="הפרק פישט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת UT1, מחשבי לוויינים עובדים בקווטרניונים, ותורת היחסות מחכה לפרק 11.",
         say="הפרק פִּישֵּׁט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת יו טי אחת, מחשבי לוויינים עובדים בִּקְוָוטֶרְנְיוֹנִים, ותורת היחסות מחכה לפרק אחת עשרה.",
         cues=dict(en=["simplified", "quaternions", "relativity"], he=["פישט", "בקווטרניונים", "היחסות"])),
    dict(id="d2", en="A clock, frames and an attitude: a mistake in any one of them is a picture of somewhere else.",
         he="שעון, מערכות צירים והכוון: טעות באחד מהם היא תמונה של מקום אחר.",
         say="שעון, מערכות צירים וְהֶכְוֶון: טעות באחד מהם היא תמונה של מקום אַחֵר.",
         cues=dict(en=["clock", "mistake", "somewhere"], he=["שעון", "טעות", "מקום"]), hold=0.4),
    dict(id="d3", en="But the satellite is not alone up there. Leftover air, radiation, particles from the Sun and a magnetic field meet it every lap. Next chapter: the space environment.",
         he="אבל הלוויין לא לבד שם למעלה. שאריות אטמוספרה, קרינה, חלקיקים מהשמש ושדה מגנטי פוגשים אותו בכל הקפה. בפרק הבא: סביבת החלל.",
         say="אבל הלוויין לא לבד שם למעלה. שאריות אטמוספרה, קרינה, חלקיקים מהשמש ושדה מגנטי פוגשים אותו בכל הַקָּפָה. בפרק הבא: סביבת החלל.",
         cues=dict(en=["alone", "radiation", "Next"], he=["לבד", "קרינה", "בפרק"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "b5", "c1"],
           "C": ["c2", "c3", "c4", "c5"],
           "D": ["c6", "d1", "d2", "d3"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "b5", "c1"],
           "C": ["c2", "c3", "c4", "c5"],
           "D": ["c6", "d1", "d2", "d3"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "נִרְאֲתָה", "homograph: nir'ata (looked, feminine) vs nir'ate (we will see you)", "nir'ata"),
    ("a2", "אֵיי", "a Latin letter said by its name", "ei (the letter A)"),
    ("a2", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("a2", "אֲטוֹמִיּוֹת", "loanword: atomi (atomic); the bare letters can be read atumi (opaque)", "atomiyot"),
    ("a3", "אֵיי", "a Latin letter said by its name", "ei (the letter A)"),
    ("a3", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("a3", "שֶׁהוּזַז", "passive form: huzaz (was shifted)", "she-huzaz"),
    ("a3", "בְּמַאי", "homograph: be-may (in May) vs bamai (a director)", "be-may"),
    ("a3", "רָצִיף", "homograph: ratsif (continuous) vs retsif (a platform)", "ratsif"),
    ("a3", "וְאֶם", "a Latin letter said by its name", "ve-em (and the letter M)"),
    ("a3", "כְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ke-mispar"),
    ("b2", "הָאִינֶרְצְיָאלִית", "technical loanword (inertial)", "ha-inertsyalit"),
    ("b2", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("b2", "וְהַפָּאנֵלִים", "loanword: panel (a solar panel)", "ve-ha-panelim"),
    ("b3", "הַהֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ha-hekhven"),
    ("b4", "וְג׳ִירוֹסְקוֹפּ", "loanword: jiroskop (a gyroscope)", "ve-jiroskop"),
    ("b4", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("b4", "וְגַלְגַּלֵּי", "construct state: galgalei (wheels of); the bare word can be read gilgulei", "ve-galgalei"),
    ("b5", "בֵּטָא", "name of a Greek letter", "beta"),
    ("b5", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b5", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("b5", "וְגַמָּא", "name of a Greek letter", "ve-gama"),
    ("b5", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b5", "מוּאֶרֶת", "passive form: mu'eret (lit, feminine)", "mu'eret"),
    ("b5", "הַהֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ha-hekhven"),
    ("b5", "הַפְּשָׁרָה", "homograph: pshara (a compromise) vs hafshara (thawing)", "ha-pshara"),
    ("c3", "בִּגְרִינִיץ׳", "name: Greenwich", "bi-grinich"),
    ("c3", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("c3", "לָאִינֶרְצְיָאלִית", "technical loanword (inertial)", "la-inertsyalit"),
    ("c4", "מַטֶּה", "homograph: mate (tilts) vs mita (a bed) / mute (tilted)", "mate"),
    ("c4", "מֵהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city)", "me-ha-ikva"),
    ("c4", "וְהַגַּלְגַּלִּים", "homograph: galgalim (wheels) vs gilgulim (rolls, incarnations)", "ve-ha-galgalim"),
    ("c5", "גַּמָּא", "name of a Greek letter", "gama"),
    ("c5", "מוּאֶרֶת", "passive form: mu'eret (lit, feminine)", "mu'eret"),
    ("c6", "הַהֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ha-hekhven"),
    ("d1", "פִּישֵּׁט", "homograph: pishet (simplified) vs pashat (stripped off) / peshet (flax)", "pishet"),
    ("d1", "בִּקְוָוטֶרְנְיוֹנִים", "technical loanword (quaternions)", "bi-kvaternyonim"),
    ("d2", "וְהֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ve-hekhven"),
    ("d2", "אַחֵר", "homograph: acher (another) vs achar (after)", "acher"),
    ("d3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("b5", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("a2", "סוֹפֵר", "homograph: sofer (counts) vs super", "sofer"),
    ("b4", "תֶּנַע", "homograph: tena (momentum) vs tana", "tena"),
    ("b4", "הַתֶּנַע", "homograph: tena (momentum) vs tana", "ha-tena"),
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
