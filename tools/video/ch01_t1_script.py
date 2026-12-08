"""Apollo chapter 1, topic 1 summary video, "Vectors and kinematics" (2026-12-08): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch01_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/t1.script.md). Row format as in ch01_opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
Numbers follow topic 1 of the chapter: the plane at 800 km/h with a 300 km/h crosswind -> 854 km/h, about 21 degrees east
of north (1,100 with the wind behind, 500 against it); the station at 7.66 km/s (about 27,600 km/h; Tel Aviv to Eilat,
about 280 km in a straight line, in about 37 s); a car from 0 to 100 km/h in 10 s -> 2.8 m/s^2; the station's
acceleration 8.64 m/s^2 toward the Earth's centre, against 9.8 m/s^2 for a falling stone.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the first topic: how to describe motion, before asking what causes it.",
         he="סיכום קצר של הנושא הראשון: איך מתארים תנועה, עוד לפני ששואלים מה גורם לה.", hold=0.3),
    # ---- A · Scalars and vectors
    dict(id="a1", en="Say a satellite is four hundred kilometers away from you.", he="נניח שלוויין נמצא 400 קילומטר מכם.",
         say="נניח שלוויין נמצא ארבע מאות קילומטר מכם.", cues=dict(en=["four"], he=["ארבע"])),
    dict(id="a2", en="Where is it? Anywhere on this ring.", he="איפה הוא? בכל מקום על הטבעת הזאת.",
         cues=dict(en=["Anywhere"], he=["בכל"])),
    dict(id="a3", en="Add a direction, sixty degrees east of north, and the ring shrinks to a single arrow.",
         he="הוסיפו כיוון, 60 מעלות מזרחה מהצפון, והטבעת מתכווצת לחץ אחד.",
         say="הוסיפו כיוון, שישים מעלות מזרחה מהצפון, והטבעת מתכווצת לחץ אחד.",
         cues=dict(en=["direction", "ring"], he=["כיוון", "והטבעת"]), hold=0.3),
    dict(id="a4", en="A number alone is a scalar: a time, a mass, a temperature.", he="מספר לבדו הוא סקלר: זמן, מסה, טמפרטורה.",
         cues=dict(en=["scalar", "time", "mass", "temperature"], he=["סקלר", "זמן", "מסה", "טמפרטורה"])),
    dict(id="a5", en="A number with a direction is a vector: position, velocity, and later on, acceleration and force.",
         he="מספר עם כיוון הוא וקטור: מיקום, מהירות, ובהמשך גם תאוצה וכוח.",
         cues=dict(en=["vector", "position", "velocity", "acceleration"], he=["וקטור", "מיקום", "מהירות", "תאוצה"])),
    dict(id="a6", en="We draw a vector as an arrow: its length shows the size, and it points in the direction.",
         he="וקטור מציירים כחץ: האורך שלו מראה את הגודל, והוא מצביע על הכיוון.",
         cues=dict(en=["length", "points"], he=["האורך", "מצביע"]), hold=0.4),
    # ---- B · Adding vectors, components
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A plane flies north at eight hundred kilometers per hour, and a crosswind blows east at three hundred.",
         he="מטוס טס צפונה ב-800 קמ״ש, ורוח צד נושבת מזרחה ב-300.",
         say="מטוס טס צפונה בשמונה מאות קילומטר לשעה, ורוח צד נושבת מזרחה בשלוש מאות.",
         cues=dict(en=["north", "crosswind"], he=["צפונה", "ורוח"])),
    dict(id="b2", en="To add them, put the tail of one arrow at the head of the other. The sum runs from the first tail to the last head.",
         he="כדי לחבר, מציבים את הזנב של חץ אחד בראש של השני. הסכום הוא החץ מהזנב הראשון אל הראש האחרון.",
         cues=dict(en=["tail", "sum"], he=["הזנב", "הסכום"])),
    dict(id="b3", en="Eight hundred fifty-four kilometers per hour, about twenty-one degrees east of north.",
         he="854 קמ״ש, בערך 21 מעלות מזרחה מהצפון.",
         say="שמונה מאות חמישים וארבעה קילומטר לשעה, בערך עשרים ואחת מעלות מזרחה מהצפון.",
         cues=dict(en=["about"], he=["בערך"]), hold=0.3),
    dict(id="b4", en="Not eleven hundred, and not five hundred. You get those only with the wind straight behind you, or straight ahead.",
         he="לא 1,100 ולא 500. אלה מתקבלים רק כשהרוח נושבת בדיוק מאחור, או בדיוק מקדימה.",
         say="לא אלף ומאה ולא חמש מאות. אלה מתקבלים רק כשהרוח נושבת בדיוק מאחור, או בדיוק מקדימה.",
         cues=dict(en=["eleven", "five", "behind", "ahead"], he=["אלף", "חמש", "מאחור", "מקדימה"])),
    dict(id="b5", en="To subtract a vector, flip it around and add it.", he="כדי לחסר וקטור, הופכים את הכיוון שלו ומחברים.",
         cues=dict(en=["flip", "add"], he=["הופכים", "ומחברים"]), hold=0.3),
    dict(id="b6", en="On a set of axes, an arrow splits into components. Turn the axes, and the numbers change, but the arrow stays the same.",
         he="על מערכת צירים, החץ מתפרק לרכיבים. מסובבים את הצירים, והמספרים משתנים, אבל החץ נשאר אותו חץ.",
         cues=dict(en=["components", "Turn", "arrow"], he=["לרכיבים", "מסובבים", "אבל"]), hold=0.4),
    # ---- C · Velocity
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Now, motion. A satellite's position is an arrow from the center of the Earth.",
         he="ועכשיו, תנועה. המיקום של לוויין הוא חץ ממרכז כדור הארץ.", cues=dict(en=["position"], he=["המיקום"])),
    dict(id="c2", en="A moment later it has moved on. The change in position is called the displacement.",
         he="רגע אחר כך הוא כבר התקדם. לשינוי במיקום קוראים העתק.", cues=dict(en=["change"], he=["לשינוי"])),
    dict(id="c3", en="Divide the displacement by the time it took, and you get the velocity.",
         he="מחלקים את ההעתק בזמן שעבר, ומקבלים את המהירות.", cues=dict(en=["Divide", "velocity"], he=["מחלקים", "המהירות"])),
    dict(id="c4", en="Make the time window shorter and shorter, and the velocity arrow lies along the path, tangent to it.",
         he="מקצרים את חלון הזמן עוד ועוד, וחץ המהירות נשכב לאורך המסלול, משיק לו.",
         cues=dict(en=["shorter", "tangent"], he=["מקצרים", "משיק"]), hold=0.3),
    dict(id="c5", en="For the space station, that's seven point six six kilometers per second, about twenty-seven thousand six hundred kilometers per hour.",
         he="אצל תחנת החלל זה 7.66 קילומטר בשנייה, בערך 27,600 קמ״ש.",
         say="אצל תחנת החלל זה שבע נקודה שש שש קילומטר בשנייה, בערך עשרים ושבעה אלף שש מאות קילומטר לשעה.",
         cues=dict(en=["seven", "about"], he=["שבע", "בערך"])),
    dict(id="c6", en="From Tel Aviv to Eilat in less than forty seconds.", he="מתל אביב לאילת בפחות מ-40 שניות.",
         say="מתל אביב לאילת בפחות מארבעים שניות.", cues=dict(en=["Eilat"], he=["לאילת"]), hold=0.6),
    # ---- D · Acceleration
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Acceleration is the rate at which velocity changes: the change in velocity, divided by the time.",
         he="תאוצה היא קצב השינוי של המהירות: השינוי במהירות, חלקי הזמן.", cues=dict(en=["divided"], he=["חלקי"])),
    dict(id="d2", en="A car that goes from zero to a hundred kilometers per hour in ten seconds gains two point eight meters per second, every second.",
         he="מכונית שמגיעה מאפס ל-100 קמ״ש בעשר שניות מוסיפה 2.8 מטרים לשנייה, בכל שנייה.",
         say="מכונית שמגיעה מאפס למאה קילומטר לשעה בעשר שניות מוסיפה שתיים נקודה שמונה מטרים לשנייה, בכל שנייה.",
         cues=dict(en=["zero", "two"], he=["מאפס", "שתיים"]), hold=0.3),
    dict(id="d3", en="But velocity is a vector, so a change of direction alone is also an acceleration.",
         he="אבל מהירות היא וקטור, ולכן גם שינוי של כיוון בלבד הוא תאוצה.", cues=dict(en=["direction"], he=["כיוון"])),
    dict(id="d4", en="Take two velocity arrows of the station, a moment apart: the same length, in different directions.",
         he="קחו שני חיצי מהירות של התחנה, בהפרש של רגע: אותו אורך, בכיוונים שונים.",
         cues=dict(en=["two", "same"], he=["שני", "אותו"])),
    dict(id="d5", en="Subtract them, and the change points straight at the center of the Earth.",
         he="מחסרים אותם, והשינוי מצביע בדיוק אל מרכז כדור הארץ.", cues=dict(en=["Subtract", "points"], he=["מחסרים", "מצביע"]), hold=0.9),
    dict(id="d6", en="The station accelerates toward the Earth all the time: eight point six four meters per second squared, almost as much as a falling stone.",
         he="התחנה מאיצה לעבר כדור הארץ כל הזמן: 8.64 מטר לשנייה בריבוע, כמעט כמו אבן שנופלת.",
         say="התחנה מאיצה לעבר כדור הארץ כל הזמן: שמונה נקודה שש ארבע מטר לשנייה בריבוע, כמעט כמו אבן שנופלת.",
         cues=dict(en=["eight", "almost"], he=["שמונה", "כמעט"]), hold=0.6),
    # ---- E · Three things to take away, and what comes next
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="A scalar is a number alone. A vector is a size with a direction, and vectors add tail to head.",
         he="סקלר הוא מספר לבדו. וקטור הוא גודל עם כיוון, ומחברים וקטורים זנב אל ראש."),
    dict(id="e3", en="Velocity is the rate of change of position, and acceleration is the rate of change of velocity.",
         he="מהירות היא קצב השינוי של המיקום, ותאוצה היא קצב השינוי של המהירות."),
    dict(id="e4", en="And a change of direction alone is an acceleration: anything that moves in a circle at a steady speed accelerates toward the center.",
         he="וגם שינוי של כיוון בלבד הוא תאוצה: גוף שנע במעגל בגודל מהירות קבוע מאיץ כל הזמן אל המרכז.", hold=0.4),
    dict(id="e5", en="But acceleration doesn't happen by itself. What pulls the station toward the Earth? That's the next topic: forces.",
         he="אבל תאוצה לא קורית מעצמה. מה מושך את התחנה לעבר כדור הארץ? זה הנושא הבא: כוחות.",
         cues=dict(en=["What", "next"], he=["מה", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"], "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"], "D": ["d1", "d2", "d3", "d4", "d5", "d6"], "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"], "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"], "D": ["d1", "d2", "d3", "d4", "d5", "d6"], "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": [("חצי", "חיצי")]}

VOICE = {"en": "ElevenLabs eleven_v4, voice Magellan, Deep Documentary Narrator (CJlEMfhTiz6ruIfdcWB8)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}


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
