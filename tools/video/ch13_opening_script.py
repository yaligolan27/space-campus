"""Apollo chapter 13 opening video, "What happens between the request for an image and the image on the screen?"
(2026-12-22): the narration, one row per change on screen.

The video opens the chapter page: the hook (a river floods in the morning, by evening a map from satellite images is on
the rescue teams' screens), the chain that runs between the request and the map, told the way the chapter's opening
tells it, the questions the chapter answers (one per topic, in the order of the six topics: the map of the chapter),
what the learner will be able to do, what the chapter rests on, and a bridge to topic 1.

Single source of truth for build_timeline.py (run it with --video ch13_opening; paths in videos.json). Row format as in
ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages; turned into indices below, counted in the text the voice reads (say for
           Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Everything follows the chapter's opening page (content/opening.html): the flood story (a river in Europe, a request by
noon, a map by evening, images taken that day from hundreds of kilometers up), the chain (who passes when; commands
uploaded in a few minutes of contact over a station; the satellite images alone and stores; over another station,
perhaps near the North Pole, a dish tracks it and receives the bits; computers make an image, correct it and put it on a
map; every link is a topic of the course), the chapter's questions and goals, and the prerequisites (chapters 3, 4, 9
and 10, each concept with a reminder line; the chapter points back to every chapter before it).
"""

ROWS = [
    # ---- S · Title and hook
    dict(id="S0", dur=1.2),
    dict(id="s1", en="One morning, a river in Europe bursts its banks.",
         he="בוקר אחד נהר באירופה עולה על גדותיו.",
         say="בוקר אחד נהר באירופה עוֹלֶה על גדותיו.",
         hold=0.3),
    dict(id="a1", en="By noon, the local emergency authority asks for a map of the flooded area.",
         he="עד הצהריים רשות החירום המקומית מבקשת מפה של השטח המוצף.",
         cues=dict(en=["noon", "map"], he=["הצהריים", "מפה"])),
    dict(id="a2", en="By evening, the map is on the rescue teams' screens: the edges of the water, the blocked roads, the villages cut off.",
         he="ובערב המפה כבר על המסכים של צוותי ההצלה: גבולות המים, הכבישים החסומים, הכפרים המנותקים.",
         cues=dict(en=["evening", "water", "roads", "villages"], he=["ובערב", "המים", "הכבישים", "הכפרים"])),
    dict(id="a3", en="It was built from satellite images taken that same day, from hundreds of kilometers up. What happened in between?",
         he="היא נבנתה מתמונות לוויין שצולמו באותו יום, מגובה של מאות קילומטרים. מה קרה בדרך?",
         cues=dict(en=["satellite", "between"], he=["לוויין", "בדרך"]), hold=0.8),
    # ---- A · The chain
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Someone took the request and worked out which satellites would pass over the area, and when.",
         he="מישהו קיבל את הבקשה, ובדק אילו לוויינים יעברו מעל האזור, ומתי.",
         cues=dict(en=["request", "satellites"], he=["הבקשה", "לוויינים"])),
    dict(id="b2", en="Someone wrote commands, and they went up to a satellite in a few minutes of contact over a station.",
         he="מישהו כתב פקודות, והן עלו ללוויין בכמה דקות של קשר מעל תחנה.",
         cues=dict(en=["commands", "minutes"], he=["פקודות", "דקות"])),
    dict(id="b3", en="The satellite took the images alone, with no one talking to it, and kept them in memory.",
         he="הלוויין צילם לבד, כשאיש לא דיבר איתו, ושמר את התמונות בזיכרון.",
         cues=dict(en=["alone", "memory"], he=["לבד", "בזיכרון"])),
    dict(id="b4", en="Over another station, perhaps near the North Pole, a dish tracked it across the sky and caught the bits.",
         he="מעל תחנה אחרת, אולי ליד הקוטב הצפוני, צלחת עקבה אחריו בשמיים וקלטה את הביטים.",
         say="מעל תחנה אַחֶרֶת, אולי ליד הקוטב הצפוני, צַלַּחַת עָקְבָה אחריו בשמיים וקלטה את הביטים.",
         cues=dict(en=["Pole", "dish", "bits"], he=["הקוטב", "צלחת", "הביטים"])),
    dict(id="b5", en="Computers turned them into an image, corrected it and laid it on a map. Every link in that chain is a topic we learned in this course.",
         he="מחשבים הפכו אותם לתמונה, תיקנו אותה והניחו אותה על מפה. כל חוליה בשרשרת הזאת היא נושא שלמדנו בקורס.",
         say="מַחְשְׁבִים הפכו אותם לתמונה, תיקנו אותה והניחו אותה על מפה. כל חוליה בשרשרת הזאת היא נושא שלמדנו בקורס.",
         cues=dict(en=["Computers", "map", "link"], he=["מחשבים", "מפה", "חוליה"]), hold=0.8),
    # ---- B · The questions: a map of the six topics
    dict(id="T2", dur=0.6),
    dict(id="c1", en="This last chapter is about what happens on the ground, and about the chain as a whole. Six questions.",
         he="הפרק האחרון עוסק במה שקורה על הקרקע, ובשרשרת כולה. שש שאלות.",
         cues=dict(en=["ground", "Six"], he=["הקרקע", "שש"])),
    dict(id="c2", en="What does a ground station do in each pass, and why does the satellite's survival come before any image?",
         he="מה תחנת קרקע עושה בכל חליפה, ולמה השרידות של הלוויין קודמת לכל צילום?",
         say="מה תחנת קרקע עושה בכל חֲלִיפָה, ולמה הַשְּׂרִידוּת של הלוויין קודמת לכל צילום?",
         cues=dict(en=["survival"], he=["השרידות"])),
    dict(id="c3", en="How does a dish hear a whisper from thousands of kilometers away?",
         he="איך צלחת שומעת לחישה מאלפי קילומטרים?",
         say="איך צַלַּחַת שומעת לְחִישָׁה מאלפי קילומטרים?"),
    dict(id="c4", en="How does it follow a satellite that crosses the sky in minutes?",
         he="איך היא עוקבת אחרי לוויין שחוצה את השמיים בדקות?",
         say="איך היא עוֹקֶבֶת אחרי לוויין שֶׁחוֹצֶה את השמיים בדקות?"),
    dict(id="c5", en="How do you work out whether the link will close at all?",
         he="איך מחשבים אם הקישור בכלל ייסגר?",
         say="איך מְחַשְּׁבִים אִם הקישור בכלל ייסגר?"),
    dict(id="c6", en="Why are the most important stations for imaging satellites near the poles, and who else keeps antennas around the world?",
         he="למה התחנות החשובות ביותר ללווייני צילום נמצאות ליד הקטבים, ומי עוד מחזיק אנטנות בעולם?",
         cues=dict(en=["poles", "antennas"], he=["הקטבים", "אנטנות"])),
    dict(id="c7", en="And where, in the chain from request to image, does the time go?",
         he="ואיפה, בשרשרת מהבקשה ועד התמונה, הולך הזמן?",
         cues=dict(en=["chain", "time"], he=["בשרשרת", "הזמן"]), hold=0.5),
    # ---- C · What you will be able to do; what it rests on; the first topic
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end you'll be able to tell the control channel from the data channel, estimate a dish's gain and beamwidth, and build a simple link budget in decibels.",
         he="בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שבח ורוחב אלומה של צלחת, ולבנות תקציב קישור פשוט בדציבלים.",
         say="בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שֶׁבַח ורוחב אֲלוּמָּה של צַלַּחַת, ולבנות תקציב קישור פשוט בִּדְצִיבֶּלִים.",
         cues=dict(en=["channel", "gain", "budget"], he=["השליטה", "שבח", "תקציב"])),
    dict(id="d2", en="You'll compare types of station, and trace the chain from request to product, slow link included.",
         he="תשווה בין סוגי תחנות, ותתאר את השרשרת מהבקשה ועד המוצר, עם החוליה האיטית שבה.",
         cues=dict(en=["compare", "chain", "slow"], he=["תשווה", "השרשרת", "האיטית"])),
    dict(id="d3", en="It builds on chapters three, four, nine and ten: passes and silence, sun-synchronous orbits, decibels, beams and Doppler. Each gets a reminder line here.",
         he="הפרק נשען על פרקים 3, 4, 9 ו-10: חליפה ודממה, מסלול הליוסינכרוני, דציבלים, אלומות ודופלר. כל מושג מקבל כאן שורת תזכורת.",
         say="הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. כל מושג מקבל כאן שורת תזכורת.",
         cues=dict(en=["three", "passes", "Doppler", "reminder"], he=["שלוש", "חליפה", "ודופלר", "תזכורת"])),
    dict(id="d4", en="And since this is the last chapter, it points back to every chapter before it. About two hours of text and demos, and an hour more for the practice tests.",
         he="ומכיוון שזה הפרק האחרון, הוא מפנה לכל הפרקים שלפניו. כשעתיים של טקסט והדגמות, ועוד כשעה למבחני התרגול.",
         cues=dict(en=["every", "hours"], he=["לכל", "כשעתיים"])),
    dict(id="d5", en="We start at the ground station: what does it do in the few minutes a satellite is overhead?",
         he="נתחיל בתחנת הקרקע: מה היא עושה בכמה הדקות שהלוויין מעליה?",
         hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet


TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "D": ["d1", "d2", "d3", "d4", "d5"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "D": ["d1", "d2", "d3", "d4", "d5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("b4", "אַחֶרֶת", "homograph: acheret (other) vs ichart (you were late)", "acheret"),
    ("b4", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("b4", "עָקְבָה", "homograph: akva (it tracked, the dish) vs ikva (a ground track)", "akva"),
    ("b5", "מַחְשְׁבִים", "homograph: machshevim (computers) vs mechashvim (they calculate)", "machshevim"),
    ("c2", "חֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "chalifa"),
    ("c2", "הַשְּׂרִידוּת", "technical term: sridut (survivability)", "ha-sridut"),
    ("c3", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("c3", "לְחִישָׁה", "homograph: lechisha (a whisper) vs lachash (a spell); the bare word is ambiguous", "lechisha"),
    ("c4", "עוֹקֶבֶת", "verb: okevet (follows, tracks), not akevet", "okevet"),
    ("c4", "שֶׁחוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "she-chotse"),
    ("c5", "מְחַשְּׁבִים", "homograph: mechashvim (calculate) vs machshevim (computers)", "mechashvim"),
    ("c5", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("d1", "שֶׁבַח", "technical term: shevach (gain); the bare word can be read shibach (praised)", "shevach"),
    ("d1", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("d1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("d1", "בִּדְצִיבֶּלִים", "loanword: bi-detsibelim (in decibels)", "bi-detsibelim"),
    ("d3", "חֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "chalifa"),
    ("d3", "וּדְמָמָה", "course term: u-dmama (and silence, the time between passes)", "u-dmama"),
    ("d3", "הֶלְיוֹסִינְכְרוֹנִי", "loanword: heliosinchroni (sun-synchronous)", "heliosinchroni"),
    ("d3", "דֶּצִיבֶּלִים", "loanword (decibel)", "detsibelim"),
    ("d3", "אֲלוּמּוֹת", "technical term: alumot (beams)", "alumot"),
    ("d3", "וְדוֹפְּלֶר", "name: ve-Doppler (and Doppler)", "ve-Doppler"),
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
