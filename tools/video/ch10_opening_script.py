"""Apollo chapter 10 opening video, "How do you see at night and through clouds?" (2026-12-22): the narration, one row
per change on screen. It opens the chapter: the hook, the chapter's question, a map of its six topics, what the learner
will be able to do, and what to bring from earlier chapters (user rule, 2026-12-21: at most 5 minutes, paced so viewers
can follow; brief: 230 to 330 Hebrew words).

Single source of truth for build_timeline.py (run it with --video ch10_opening; paths in videos.json) and for the script
document. Row format as in ch05_opening_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take;
MARKED lists every vocalized word of say and its reading.
Facts follow the chapter opening (content/opening.html) and its topic list: a river floods at night in a storm, heavy
cloud for days; an imaging satellite sees only the cloud top, and nothing at night; by the next morning rescue teams have
a map of the flood taken in the dark and through the cloud, at a resolution of a few metres; radar brings its own light,
a short radio wave that crosses clouds; chapter 8: a camera needs sun and clear skies, about two thirds of the Earth is
usually under cloud; radar does not photograph, it measures time; one-metre detail from hundreds of kilometres would need
a 15 km antenna (the opening says "hundreds of kilometres"; the meta outline's "700 km" is not used); the six topics in
order; the skills of the brief; prerequisites from chapters 8 and 9 (one-line reminders); about two hours of text and
demos plus practice tests.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Chapter ten: radar and SAR. How do you see at night, and through clouds?",
         he="פרק 10: מכ״ם ו-SAR. איך רואים בלילה, ודרך עננים?",
         say="פרק עשר: מַכָּם וְסָאר. איך רואים בלילה, ודרך עננים?",
         cues=dict(en=["radar", "night", "clouds"], he=["מכם", "בלילה", "עננים"]), hold=0.5),
    # ---- A · The hook
    dict(id="a1", en="A river overflows at night, in a storm. Heavy cloud covers the whole area, and will for days.",
         he="נהר עולה על גדותיו בלילה, בסערה. ענן כבד מכסה את כל האזור, ויכסה אותו עוד כמה ימים.",
         say="נהר עוֹלֶה על גדותיו בלילה, בסערה. ענן כבד מכסה את כל האזור, ויכסה אותו עוד כמה ימים.",
         cues=dict(en=["river", "cloud", "days"], he=["נהר", "ענן", "ימים"])),
    dict(id="a2", en="An imaging satellite passing overhead sees one thing: the top of the cloud. And at night, not even that.",
         he="לוויין צילום שחולף מעל רואה דבר אחד: את החלק העליון של הענן. ובלילה, אפילו לא את זה.",
         cues=dict(en=["imaging", "top", "night"], he=["צילום", "העליון", "ובלילה"]), hold=0.4),
    dict(id="a3", en="Yet by the next morning, rescue teams hold a map of the flooded area, taken in the dark and through the cloud, at a resolution of a few meters.",
         he="ובכל זאת, למחרת בבוקר יש בידי צוותי ההצלה מפה של השטח המוצף, שצולמה בחושך ודרך הענן, ברזולוציה של מטרים בודדים.",
         cues=dict(en=["morning", "map", "dark", "meters"], he=["בבוקר", "מפה", "בחושך", "מטרים"]), hold=0.5),
    dict(id="b1", en="That map came from a radar satellite. It doesn't wait for sunlight: it brings its own light, a short radio wave that passes through clouds as if they weren't there, hits the ground and comes back.",
         he="המפה הזאת הגיעה מלוויין מכ״ם. הוא לא מחכה לשמש: הוא מביא אור משלו, גל רדיו קצר שעובר דרך העננים כאילו אינם, פוגע בקרקע וחוזר.",
         say="המפה הזאת הגיעה מלוויין מַכָּם. הוא לא מחכה לשמש: הוא מביא אור משלו, גל רדיו קָצָר שעובר דרך העננים כאילו אינם, פוגע בקרקע וחוזר.",
         cues=dict(en=["radar", "own", "clouds", "back"], he=["מכם", "משלו", "העננים", "וחוזר"])),
    dict(id="b2", en="In chapter eight we saw that a camera needs sunlight and clear skies, and that about two-thirds of the Earth is usually under cloud. A sensor that brings its own light solves both at once.",
         he="בפרק 8 ראינו שמצלמה צריכה שמש ושמיים נקיים, ושבדרך כלל כשני שלישים מכדור הארץ מכוסים בעננים. חיישן שמביא אור משלו פותר את שתי הבעיות בבת אחת.",
         say="בפרק שמונה ראינו שמצלמה צריכה שמש ושמיים נקיים, ושבדרך כלל כִּשְׁנֵי שלישים מכדור הארץ מכוסים בעננים. חיישן שמביא אור משלו פותר את שתי הבעיות בבת אחת.",
         cues=dict(en=["eight", "two-thirds", "both"], he=["שמונה", "שלישים", "שתי"])),
    dict(id="b3", en="But radar doesn't take pictures. It measures time: how long the echo took to return. This chapter builds, step by step, the road from an echo's time to an image.",
         he="אבל מכ״ם לא מצלם. הוא מודד זמן: כמה זמן לקח להד לחזור. בפרק הזה נבנה, צעד אחרי צעד, את הדרך מזמן של הד לתמונה.",
         say="אבל מַכָּם לא מצלם. הוא מודד זמן: כמה זמן לקח להד לחזור. בפרק הזה נבנה, צעד אחרי צעד, את הדרך מזמן של הד לתמונה.",
         cues=dict(en=["pictures", "time", "step", "image"], he=["מצלם", "זמן", "צעד", "לתמונה"]), hold=0.5),
    # ---- C · The map of the chapter
    dict(id="T1", dur=0.6),
    dict(id="c1", en="Six topics. One: the simplest radar, which says only: something is there, this far away. Range from the echo's time, and direction from the beam.",
         he="שישה נושאים. אחד: המכ״ם הפשוט ביותר, שאומר רק ״יש שם משהו, במרחק כזה״. טווח מזמן ההד, וכיוון מהאלומה.",
         say="שישה נושאים. אחד: הַמַּכָּם הפשוט ביותר, שאומר רק יש שָׁם משהו, במרחק כזה. טווח מזמן ההד, וכיוון מֵהָאֲלוּמָּה.",
         cues=dict(en=["Six", "simplest", "Range", "direction"], he=["שישה", "הפשוט", "טווח", "וכיוון"])),
    dict(id="c2", en="Two: why a radar transmits in pulses, and what that costs: a blind zone up close, ghosts from far away, and an echo that fades with distance to the fourth power.",
         he="שניים: למה מכ״ם משדר בפולסים, ומה זה עולה: אזור עיוור מקרוב, ״רוחות״ מרחוק, והד שנחלש עם המרחק בחזקה רביעית.",
         say="שניים: למה מַכָּם משדר בְּפּוּלְסִים, ומה זה עוֹלֶה: אזור עיוור מקרוב, רוחות מרחוק, והד שנחלש עם המרחק בְּחֶזְקָה רביעית.",
         cues=dict(en=["Two", "pulses", "blind", "ghosts", "fourth"], he=["שניים", "בפולסים", "עיוור", "רוחות", "רביעית"])),
    dict(id="c3", en="Three: resolution. To image one meter from hundreds of kilometers up, you'd need an antenna fifteen kilometers long.",
         he="שלושה: רזולוציה. כדי לצלם מטר אחד מגובה של מאות קילומטרים, צריך אנטנה באורך 15 קילומטרים.",
         say="שלושה: רזולוציה. כדי לצלם מטר אחד מִגּוֹבַהּ של מאות קילומטרים, צריך אנטנה באורך חמישה עשר קילומטרים.",
         cues=dict(en=["Three", "meter", "fifteen"], he=["שלושה", "מטר", "חמישה"])),
    dict(id="c4", en="Four: how SAR satellites build such an antenna from their own motion.",
         he="ארבעה: איך לווייני SAR בונים אנטנה כזאת מהתנועה שלהם.",
         say="ארבעה: איך לווייני סָאר בונים אנטנה כזאת מהתנועה שלהם.",
         cues=dict(en=["Four", "motion"], he=["ארבעה", "מהתנועה"])),
    dict(id="c5", en="Five: reading the strange image that results, where mountains lean toward the satellite and calm water looks black.",
         he="חמישה: לקרוא את התמונה המוזרה שמתקבלת, שבה הרים נוטים אל הלוויין ומים שקטים נראים שחורים.",
         say="חמישה: לקרוא את התמונה המוזרה שמתקבלת, שבה הרים נוטים אֶל הלוויין ומים שקטים נראים שחורים.",
         cues=dict(en=["Five", "mountains", "black"], he=["חמישה", "הרים", "שחורים"])),
    dict(id="c6", en="And six: what more the returning wave can tell, down to ground movements of millimeters.",
         he="ושישה: מה עוד מספר הגל שחוזר, עד תזוזות של מילימטרים בקרקע.",
         cues=dict(en=["six", "millimeters"], he=["ושישה", "מילימטרים"]), hold=0.5),
    # ---- D · What you will be able to do; what to bring
    dict(id="T2", dur=0.6),
    dict(id="d1", en="By the end, you'll calculate range from an echo's time and resolution from the beam, and read a SAR image: shadow, foreshortening, layover and brightness.",
         he="בסוף הפרק תחשבו מרחק מזמן ההד ורזולוציה מהאלומה, ותפענחו תמונת SAR: צל, קיצור חזיתי, הטלה ובהירות.",
         say="בסוף הפרק תחשבו מרחק מזמן ההד ורזולוציה מֵהָאֲלוּמָּה, ותפענחו תמונת סָאר: צל, קיצור חזיתי, הֲטָלָה ובהירות.",
         cues=dict(en=["end", "range", "SAR", "brightness"], he=["בסוף", "מרחק", "סאר", "ובהירות"])),
    dict(id="d2", en="You'll need wavelength and active sensors from chapter eight, and bandwidth, correlation and phase from chapter nine. Each gets a one-line reminder.",
         he="תצטרכו אורך גל וחיישן אקטיבי מפרק 8, ורוחב סרט, קורלציה ופאזה מפרק 9. כל מושג מהם יקבל כאן שורת תזכורת.",
         say="תצטרכו אורך גל וחיישן אקטיבי מפרק שמונה, ורוחב סרט, קורלציה וּפָאזָה מפרק תשע. כל מושג מהם יקבל כאן שורת תזכורת.",
         cues=dict(en=["eight", "nine", "reminder"], he=["שמונה", "תשע", "תזכורת"])),
    dict(id="d3", en="About two hours of reading and demos, plus practice tests. Let's start with the simplest radar of all: an echo.",
         he="כשעתיים של טקסט והדגמות, ועוד מבחני תרגול. נתחיל במכ״ם הפשוט ביותר: הד.",
         say="כשעתיים של טקסט והדגמות, ועוד מבחני תרגול. נתחיל בְּמַכָּם הפשוט ביותר: הד.",
         cues=dict(en=["two", "practice", "echo"], he=["כשעתיים", "תרגול", "הד"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1"],
           "B": ["b2", "b3", "c1", "c2"],
           "C": ["c3", "c4", "c5", "c6", "d1", "d2", "d3"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1"],
           "B": ["b2", "b3", "c1", "c2"],
           "C": ["c3", "c4", "c5", "c6", "d1", "d2", "d3"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("s1", "וְסָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "ve-sar"),
    ("a1", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("b1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("b1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("b2", "כִּשְׁנֵי", "homograph: shnei (two of, construct) vs shani / shni", "ki-shnei"),
    ("b3", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("c1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c1", "מֵהָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "me-ha-aluma"),
    ("c2", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c2", "בְּפּוּלְסִים", "loanword (pulses)", "be-pulsim"),
    ("c2", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("c2", "בְּחֶזְקָה", "homograph: chezka (a power, an exponent) vs chazaka (possession, presumption)", "be-chezka"),
    ("c3", "מִגּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "mi-govah"),
    ("c4", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("c5", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("d1", "מֵהָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "me-ha-aluma"),
    ("d1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("d1", "הֲטָלָה", "technical term: hatala (layover); the bare word can be read hatla", "hatala"),
    ("d2", "וּפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "u-faza"),
    ("d3", "בְּמַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "be-makam"),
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
