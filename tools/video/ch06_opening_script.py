"""Apollo chapter 6 opening video, "What time is it, where am I and where am I looking?" (2026-12-22): the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/opening.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow the chapter's opening (content/opening.html) and topic 1: the command "at 10:30:00 tilt the camera 20
degrees to the right and shoot"; the imaging satellite flies at 500 km, at almost 8 km/s (7.61 km/s), alone; a clock
that is one second off moves the picture 7 km (the sub-satellite point runs at 7.06 km/s). The five questions are the
guiding questions of topics 1 to 5; the product at the end of the chapter is the command file (content/summary.html).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    # ---- A · The command
    dict(id="s1", en="A ground station sends an imaging satellite a short command: at ten thirty and zero seconds, tilt the camera twenty degrees right, and shoot.",
         he="תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה 10:30:00 הטה את המצלמה 20 מעלות ימינה, וצלם.",
         say="תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה עשר שלושים ואפס שניות הַטֵּה את המצלמה עשרים מעלות ימינה, וְצַלֵּם.",
         cues=dict(en=["command", "tilt", "shoot"], he=["פקודה", "הטה", "וצלם"]), hold=0.3),
    dict(id="a1", en="The satellite is five hundred kilometers up, flying at almost eight kilometers a second, with nobody on board. It must carry out the command alone.",
         he="הלוויין טס בגובה 500 ק״מ, בכמעט 8 ק״מ בשנייה, ואין איתו אף אחד. את הפקודה הוא צריך לבצע לבד.",
         say="הלוויין טס בגובה חמש מאות קילומטר, בכמעט שמונה קילומטרים בשנייה, ואין איתו אף אחד. את הפקודה הוא צריך לבצע לבד.",
         cues=dict(en=["five", "eight", "alone"], he=["חמש", "שמונה", "לבד"])),
    dict(id="a2", en="It sounds simple. But three questions hide inside this command.",
         he="זה נשמע פשוט. אבל בתוך הפקודה הזאת מסתתרות שלוש שאלות.",
         cues=dict(en=["three"], he=["שלוש"]), hold=0.4),
    # ---- B · Three hidden questions
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The first question: ten thirty and zero seconds, by which clock?",
         he="השאלה הראשונה: 10:30:00 לפי איזה שעון?",
         say="השאלה הראשונה: עשר שלושים ואפס שניות, לפי איזה שעון?",
         cues=dict(en=["clock"], he=["שעון"])),
    dict(id="b2", en="A clock one second off moves the picture seven kilometers. The target is out of the frame.",
         he="שעון שטועה בשנייה אחת מזיז את התמונה 7 ק״מ. המטרה כבר לא בתמונה.",
         say="שעון שֶׁטּוֹעֶה בשנייה אחת מזיז את התמונה שבעה קילומטרים. המטרה כבר לא בתמונה.",
         cues=dict(en=["second", "seven", "target"], he=["בשנייה", "שבעה", "המטרה"])),
    dict(id="b3", en="The second question: right relative to what? In space there is no floor, no north and no horizon.",
         he="השאלה השנייה: ימינה ביחס למה? בחלל אין רצפה, אין צפון ואין אופק.",
         cues=dict(en=["right", "floor", "north", "horizon"], he=["ימינה", "רצפה", "צפון", "אופק"])),
    dict(id="b4", en="Right must be defined by something both the satellite and the planners agree on.",
         he="ימינה צריך להיות מוגדר לפי משהו שגם הלוויין וגם המתכננים מסכימים עליו.",
         cues=dict(en=["agree"], he=["מסכימים"])),
    dict(id="b5", en="And the third: how do you turn at all in a vacuum, with nothing to hold and nothing to push against?",
         he="והשאלה השלישית: איך בכלל מסתובבים בריק, כשאין במה להיאחז ואין במה לדחוף?",
         say="והשאלה השלישית: איך בכלל מסתובבים בָּרִיק, כשאין במה להיאחז ואין במה לדחוף?",
         cues=dict(en=["turn", "push"], he=["מסתובבים", "לדחוף"]), hold=0.4),
    # ---- C · The map of the chapter
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Until now the satellite was a point moving along an orbit. In this chapter it stops being a point.",
         he="בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה הוא מפסיק להיות נקודה.",
         cues=dict(en=["point", "stops"], he=["נקודה", "מפסיק"])),
    dict(id="c2", en="We will build it a clock, and sets of axes for measuring place and direction. And we will see how it measures where it points, and how it changes that.",
         he="נבנה לו שעון. נבנה מערכות צירים, שלפיהן מודדים מקום וכיוון. ונראה איך הוא מודד לאן הוא פונה, ואיך הוא משנה את זה.",
         say="נבנה לו שעון. נבנה מערכות צירים, שלפיהן מודדים מקום וכיוון. וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה.",
         cues=dict(en=["clock", "axes", "points"], he=["שעון", "צירים", "פונה"])),
    dict(id="c3", en="Topic one: which clock sets the time, when the Earth itself is not exact?",
         he="בנושא הראשון: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק?",
         cues=dict(en=["clock", "Earth"], he=["שעון", "הארץ"])),
    dict(id="c4", en="Topic two: what does the Earth turn relative to, and where in the sky is a direction that does not move?",
         he="בנושא השני: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז?",
         cues=dict(en=["turn", "direction"], he=["מסתובב", "כיוון"])),
    dict(id="c5", en="Topic three: where is the satellite? That depends on what you measure from. We will meet four sets of axes.",
         he="בנושא השלישי: איפה הלוויין? תלוי ביחס למה מודדים. נכיר ארבע מערכות צירים.",
         cues=dict(en=["where", "four"], he=["איפה", "ארבע"])),
    dict(id="c6", en="Topic four: how does the satellite know where it points, and how does it turn with nothing to hold?",
         he="בנושא הרביעי: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי להיאחז בדבר?",
         say="בנושא הרביעי: איך הלוויין יודע לאן הוא פּוֹנֶה, ואיך הוא מסתובב בלי להיאחז בדבר?",
         cues=dict(en=["know", "turn"], he=["יודע", "מסתובב"])),
    dict(id="c7", en="And topic five: where does the Sun shine from, on the orbit, the panels and the target?",
         he="ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הפאנלים ועל המטרה?",
         say="ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הַפָּאנֵלִים ועל המטרה?",
         cues=dict(en=["orbit", "panels", "target"], he=["המסלול", "הפאנלים", "המטרה"]), hold=0.4),
    # ---- D · What you will be able to do; into topic 1
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end you will convert a time from one clock to another, and write one moment as a single number.",
         he="בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כמספר אחד.",
         say="בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כְּמִסְפָּר אחד.",
         cues=dict(en=["convert", "number"], he=["להמיר", "כמספר"])),
    dict(id="d2", en="You will choose axes for each job, and describe an attitude with three angles: roll, pitch and yaw.",
         he="תדעו לבחור מערכת צירים לכל עבודה, ולתאר הכוון בשלוש זוויות: גלגול, עלרוד וסבסוב.",
         say="תדעו לבחור מערכת צירים לכל עבודה, ולתאר הֶכְוֵון בשלוש זוויות: גלגול, עִלְרוּד וְסִבְסוּב.",
         cues=dict(en=["axes", "roll", "pitch", "yaw"], he=["צירים", "גלגול", "עלרוד", "וסבסוב"])),
    dict(id="d3", en="And from three Sun angles you will tell whether the satellite has power and whether the target is lit.",
         he="ותדעו לומר, לפי שלוש זוויות שמש, אם יש ללוויין חשמל ואם המטרה מוארת.",
         say="ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת.",
         cues=dict(en=["Sun", "power", "lit"], he=["שמש", "חשמל", "מוארת"])),
    dict(id="d4", en="The chapter rests on what you know: speed and period, the orbital plane, the ground track and the eclipse, and the sun-synchronous orbit.",
         he="הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עקבת הקרקע והליקוי, והמסלול ההליוסינכרוני.",
         say="הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עִקְבַת הקרקע והליקוי, והמסלול הַהֶלְיוֹסִינְכְרוֹנִי.",
         cues=dict(en=["speed", "plane", "track", "sun-synchronous"], he=["מהירות", "מישור", "עקבת", "ההליוסינכרוני"])),
    dict(id="d5", en="At the end we return to this command, and you will write its command file: when exactly, in which axes, and which rotation.",
         he="בסוף נחזור לפקודה הזאת, ותכתבו לה תיק פקודה: מתי בדיוק, לפי אילו צירים, ואיזה סיבוב.",
         cues=dict(en=["command", "when", "axes", "rotation"], he=["לפקודה", "מתי", "צירים", "סיבוב"])),
    dict(id="d6", en="We start with the first question. What time is it?",
         he="מתחילים בשאלה הראשונה. מה השעה?",
         cues=dict(en=["time"], he=["השעה"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "b1", "b2", "b3", "b4", "b5"],
           "B": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "C": ["d1", "d2", "d3", "d4", "d5", "d6"]},
    "he": {"A": ["s1", "a1", "a2", "b1", "b2", "b3", "b4", "b5"],
           "B": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "C": ["d1", "d2", "d3", "d4", "d5", "d6"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "הַטֵּה", "imperative: hate (tilt!) vs hita (he tilted)", "hate"),
    ("s1", "וְצַלֵּם", "imperative: tsalem (shoot!) vs tselem (an image) / tsalam (a photographer)", "ve-tsalem"),
    ("b2", "שֶׁטּוֹעֶה", "gender homograph: to'e (errs, masculine) vs to'a", "she-to'e"),
    ("b5", "בָּרִיק", "homograph: ba-rik (in a vacuum) vs barik / brik", "ba-rik"),
    ("c2", "וְנִרְאֶה", "homograph: nir'e (looks; we will see) vs nir'a (was seen)", "ve-nir'e"),
    ("c2", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("c2", "מְשַׁנֶּה", "homograph: meshane (changes something) vs mishne (secondary)", "meshane"),
    ("c6", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("c7", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("d1", "כְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ke-mispar"),
    ("d2", "הֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
    ("d2", "עִלְרוּד", "technical term: ilrud (pitch)", "ilrud"),
    ("d2", "וְסִבְסוּב", "technical term: sivsuv (yaw)", "ve-sivsuv"),
    ("d3", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("d3", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("d3", "מוּאֶרֶת", "passive form: mu'eret (lit, feminine)", "mu'eret"),
    ("d4", "עִקְבַת", "homograph: ikva (track) vs Aqaba (the city)", "ikvat"),
    ("d4", "הַהֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "ha-helyo-sinkhroni"),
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
