"""Apollo chapter 9 opening video, "How does a picture from space reach the screen?" (2026-12-22): the narration, one
row per change on screen. The video opens the chapter: the hook, the question the chapter answers, the map of its six
topics, and what it takes (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/opening.script.md). Row format as in ch05_opening_script.py:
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
Numbers and claims follow the chapter's opening page (content/opening.html; fact log plan/01-sources.md f33, f34, f46,
source s18): a GPS satellite is about 20,000 km overhead; at the phone about a tenth of a millionth of a billionth of a
watt is left of its signal (about 10^-16 W); the noise the phone's receiver makes by itself, only because it is warm, is
tens of times stronger than the signal; the phone still finds the signal within seconds and measures its arrival time to
a few tens of billionths of a second; an imaging satellite such as Sentinel-2 passes over a ground station and, in the
few minutes it is above the horizon, sends images at hundreds of megabits a second (560 Mb/s, f46; the video says only
"hundreds"); every pixel was an amount of light on a sensor, then a voltage, a number, a string of bits and tiny changes
in a radio wave, and at the station went all the way back; the guiding question "how do you turn information into a
radio wave, and back?"; the six topics (electricity; analog and digital signals; noise, signal-to-noise and bit errors;
the frequency domain; cross-correlation; the electromagnetic wave and modulation); the radar, navigation and ground
station chapters lean on this one; prerequisites: school math and, from chapter 8, wave, frequency, wavelength and the
speed of light; no logarithms (decibels as counting zeros); the math of Fourier and of correlation in deep-dive boxes;
about two hours of study, plus about half an hour for the six topic practice quizzes and half an hour for the summary
practice test; the first topic starts with "what moves inside a cable when a signal goes through it?". The meta outline's
"weakened trillions of times" is not in the chapter and is not used.
"""

ROWS = [
    # ---- S · The hook: a signal weaker than the noise
    dict(id="S0", dur=1.2),
    dict(id="s1", en="A GPS satellite is about twenty thousand kilometers above your head.",
         he="לוויין GPS נמצא כ-20,000 ק״מ מעל הראש שלך.",
         say="לוויין ג׳י פי אס נמצא כעשרים אלף קילומטר מעל הראש שלך.",
         cues=dict(en=["twenty"], he=["כעשרים"]), hold=0.3),
    dict(id="a1", en="By the time its signal reaches your phone, about a tenth of a millionth of a billionth of a watt is left.",
         he="כשהאות שלו מגיע לטלפון, נשארת ממנו בערך עשירית של מיליונית של מיליארדית וואט.",
         say="כשהאות שלו מגיע לטלפון, נשארת ממנו בְּעֵרֶךְ עשירית של מיליונית של מיליארדית וואט.",
         cues=dict(en=["phone", "tenth"], he=["לטלפון", "עשירית"])),
    dict(id="a2", en="So little that the noise the phone's receiver makes by itself, just because it's warm, is tens of times stronger.",
         he="כל כך מעט, שהרעש שהמקלט של הטלפון מייצר בעצמו, רק מפני שהוא חם, חזק מהאות פי עשרות.",
         say="כל כך מעט, שהרעש שֶׁהַמַּקְלֵט של הטלפון מייצר בעצמו, רק מפני שהוא חַם, חזק מהאות פי עשרות.",
         cues=dict(en=["noise", "warm", "tens"], he=["שהרעש", "חם", "עשרות"])),
    dict(id="a3", en="And yet the phone finds the signal within seconds, and times its arrival to a few tens of billionths of a second.",
         he="ובכל זאת הטלפון מוצא את האות בתוך שניות, ומודד את זמן ההגעה שלו בדיוק של כמה עשרות מיליארדיות שנייה.",
         cues=dict(en=["seconds", "arrival"], he=["שניות", "ההגעה"]), hold=0.5),
    # ---- A · The second story: an image comes down
    dict(id="T1", dur=0.6),
    dict(id="b1", en="At the same moment, an imaging satellite like Sentinel-2 passes over a ground station.",
         he="באותו רגע, לוויין צילום כמו Sentinel-2 חולף מעל תחנת קרקע.",
         say="באותו רגע, לוויין צילום כמו סֶנְטִינֶל שתיים חולף מעל תחנת קרקע.",
         cues=dict(en=["Sentinel-2", "station"], he=["סנטינל", "תחנת"])),
    dict(id="b2", en="In the few minutes it's above the horizon, it pours images down to it at hundreds of megabits a second.",
         he="ובדקות הספורות שבהן הוא מעל האופק, הוא שופך אליה תמונות בקצב של מאות מגה-ביט בשנייה.",
         say="ובדקות הספורות שבהן הוא מעל הָאוֹפֶק, הוא שופך אליה תמונות בקצב של מאות מֶגָה-ביט בשנייה.",
         cues=dict(en=["horizon", "hundreds"], he=["האופק", "מאות"])),
    dict(id="b3", en="Every pixel was once an amount of light on a sensor. It became a voltage, a number, a string of bits, and tiny changes in a radio wave.",
         he="כל פיקסל בתמונות היה פעם כמות אור על חיישן. הוא הפך למתח, למספר, לרצף ביטים ולשינויים זעירים בגל רדיו.",
         say="כל פיקסל בתמונות היה פעם כמות אור על חיישן. הוא הפך לְמֶתַח, לְמִסְפָּר, לְרֶצֶף ביטים ולשינויים זעירים בגל רדיו.",
         cues=dict(en=["light", "voltage", "number", "bits", "radio"], he=["אור", "למתח", "למספר", "ביטים", "רדיו"])),
    dict(id="b4", en="And at the station, it went all the way back.",
         he="ובתחנה, הוא עבר את כל הדרך בחזרה.",
         cues=dict(en=["back"], he=["בחזרה"]), hold=0.5),
    # ---- B · The question and the map of the six topics
    dict(id="T2", dur=0.6),
    dict(id="c1", en="This chapter is the language of that path. One question runs through it: how do you turn information into a radio wave, and back?",
         he="הפרק הזה הוא השפה של הדרך הזו. ושאלה אחת עוברת בו: איך הופכים מידע לגל רדיו, ובחזרה?",
         cues=dict(en=["language", "question"], he=["השפה", "ושאלה"]), hold=0.5),
    dict(id="c2", en="Six topics. First, what flows in a cable: charge, field, voltage and current.",
         he="שישה נושאים. קודם, מה זורם בכבל: מטען, שדה, מתח וזרם.",
         say="שישה נושאים. קודם, מה זורם בְּכֶבֶל: מִטְעָן, שָׂדֶה, מֶתַח וְזֶרֶם.",
         cues=dict(en=["Six", "cable"], he=["שישה", "בכבל"])),
    dict(id="c3", en="Then how a continuous signal becomes numbers, and what noise does to them.",
         he="אחר כך, איך אות רציף הופך למספרים, ומה הרעש עושה להם.",
         say="אחר כך, איך אות רָצִיף הופך לְמִסְפָּרִים, ומה הרעש עושה להם.",
         cues=dict(en=["numbers", "noise"], he=["למספרים", "הרעש"])),
    dict(id="c4", en="How to look at a signal as a set of frequencies, to clean it.",
         he="איך מסתכלים על אות כעל אוסף של תדרים, כדי לנקות אותו.",
         say="איך מסתכלים על אות כעל אוסף של תְּדָרִים, כדי לנקות אותו.",
         cues=dict(en=["frequencies", "clean"], he=["תדרים", "לנקות"])),
    dict(id="c5", en="How to find a known signal that's weaker than the noise. And how to put bits on a radio wave.",
         he="איך מוצאים אות מוכר שחלש מהרעש. ואיך שמים ביטים על גל רדיו.",
         cues=dict(en=["weaker", "bits"], he=["שחלש", "ביטים"]), hold=0.5),
    # ---- C · What we will be able to do, what it takes, where we start
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end we'll be able to explain both stories. And the chapters on radar, navigation and the ground station will lean on what we learn here.",
         he="בסוף הפרק נדע להסביר את שני הסיפורים. ופרקי המכ״ם, הניווט ותחנת הקרקע יישענו על מה שנלמד כאן.",
         say="בסוף הפרק נדע להסביר את שני הסיפורים. ופרקי הַמַּכָּ״ם, הניווט ותחנת הקרקע יִשָּׁעֲנוּ על מה שנלמד כאן.",
         cues=dict(en=["both", "radar"], he=["שני", "המכ״ם"])),
    dict(id="d2", en="We'll compute a signal-to-noise ratio in decibels, read a spectrum, and compare AM, FM and PSK.",
         he="נחשב יחס אות לרעש בדציבלים, נקרא ספקטרום, ונשווה בין AM, FM ו-PSK.",
         say="נחשב יחס אות לרעש בְּדֶצִיבֶּלִים, נקרא סְפֶּקְטְרוּם, ונשווה בין אֵיי אֶם, אֶף אֶם וּפִּי אֶס קֵיי.",
         cues=dict(en=["decibels", "spectrum", "compare"], he=["בדציבלים", "ספקטרום", "ונשווה"])),
    dict(id="d3", en="What you need: school math, and from chapter eight, wave, frequency, wavelength and the speed of light. No logarithms: decibels are counted in zeros.",
         he="מה צריך: חשבון של בית ספר, ומפרק 8: גל, תדירות, אורך גל ומהירות האור. לוגריתמים לא צריך: את הדציבלים סופרים באפסים.",
         say="מה צריך: חשבון של בית ספר, ומפרק שמונה: גל, תדירות, אורך גל ומהירות האור. לוֹגָרִיתְמִים לא צריך: את הַדֶּצִיבֶּלִים סופרים באפסים.",
         cues=dict(en=["school", "eight", "zeros"], he=["בית", "שמונה", "באפסים"])),
    dict(id="d4", en="The math of Fourier and of correlation waits in deep-dive boxes, and you can skip it. It takes about two hours, plus about an hour of practice quizzes.",
         he="המתמטיקה של פורייה ושל הקורלציה מחכה בתיבות העמקה, ואפשר לדלג עליה. זה כשעתיים, ועוד כשעה למבחני התרגול.",
         say="המתמטיקה של פוּרְיֵיה ושל הַקּוֹרֶלַצְיָה מחכה בְּתֵיבוֹת הַעֲמָקָה, ואפשר לדלג עליה. זה כשעתיים, ועוד כשעה למבחני התרגול.",
         cues=dict(en=["Fourier", "skip", "two"], he=["פורייה", "לדלג", "כשעתיים"])),
    dict(id="d5", en="We start with a simple question: what moves inside a cable when a signal goes through it?",
         he="מתחילים בשאלה פשוטה: מה זז בתוך כבל כשעובר בו אות?",
         say="מתחילים בשאלה פשוטה: מה זָז בתוך כֶּבֶל כשעובר בו אות?",
         cues=dict(en=["moves", "cable"], he=["זז", "כבל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3", "c4", "c5"],
           "C": ["d1", "d2", "d3", "d4", "d5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3", "c4", "c5"],
           "C": ["d1", "d2", "d3", "d4", "d5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("a2", "שֶׁהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "she-ha-maklet"),
    ("a2", "חַם", "homograph: cham (warm) vs chem", "cham"),
    ("b1", "סֶנְטִינֶל", "name (Sentinel)", "sentinel"),
    ("b2", "הָאוֹפֶק", "homograph: ofek (the horizon) vs afak (restrained himself)", "ha-ofek"),
    ("b2", "מֶגָה-ביט", "loanword (megabit)", "mega-bit"),
    ("b3", "לְמֶתַח", "homograph: metach (voltage) vs matach (stretched)", "le-metach"),
    ("b3", "לְמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "le-mispar"),
    ("b3", "לְרֶצֶף", "homograph: retsef (a sequence) vs ritsef (tiled), with le-", "le-retsef"),
    ("c2", "בְּכֶבֶל", "homograph: kevel (a cable) vs kaval (chained), with be-", "be-khevel"),
    ("c2", "מִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'an"),
    ("c2", "שָׂדֶה", "homograph: sade (a field) vs the construct sde", "sade"),
    ("c2", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("c2", "וְזֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "ve-zerem"),
    ("c3", "רָצִיף", "homograph: ratsif (continuous) vs retsif (a platform)", "ratsif"),
    ("c3", "לְמִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "le-misparim"),
    ("c4", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("d1", "הַמַּכָּ״ם", "acronym read as a word: makam (radar)", "ha-makam"),
    ("d1", "יִשָּׁעֲנוּ", "passive future, read yisha'anu (will lean)", "yisha'anu"),
    ("d2", "בְּדֶצִיבֶּלִים", "loanword (decibel)", "be-detsibelim"),
    ("d2", "סְפֶּקְטְרוּם", "loanword (spectrum)", "spektrum"),
    ("d2", "אֵיי", "letter names of an English acronym", "ey"),
    ("d2", "אֶם", "letter names of an English acronym", "em"),
    ("d2", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("d2", "אֶם", "letter names of an English acronym", "em"),
    ("d2", "וּפִּי", "Latin letter name (P), with u-", "u-pi"),
    ("d2", "אֶס", "letter names of an English acronym", "es"),
    ("d2", "קֵיי", "letter names of an English acronym", "key"),
    ("d3", "לוֹגָרִיתְמִים", "loanword (logarithms)", "logaritmim"),
    ("d3", "הַדֶּצִיבֶּלִים", "loanword (decibel)", "ha-detsibelim"),
    ("d4", "פוּרְיֵיה", "name (Fourier): f, not p", "furye"),
    ("d4", "הַקּוֹרֶלַצְיָה", "technical loanword (correlation)", "ha-korelatsya"),
    ("d4", "בְּתֵיבוֹת", "homograph: teivot (boxes) vs tevot (words, arks)", "be-teivot"),
    ("d4", "הַעֲמָקָה", "homograph: ha'amaka (a deep dive) vs he'emika (deepened)", "ha'amaka"),
    ("d5", "זָז", "short verb, read zaz (moves)", "zaz"),
    ("d5", "כֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "kevel"),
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
