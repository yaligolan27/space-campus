"""Apollo chapter 11 opening video, "How does a satellite tell you where you are?" (2026-12-22): the narration, one row
per change on screen.

Single source of truth for build_timeline.py (run it with --video ch11_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/opening.script.md). Row format as in ch05_t3_script.py:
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
Story and numbers follow the chapter's opening page (content/opening.html): a small fishing boat far from shore at night,
engine dead, water coming in; a distress beacon the size of a phone; within minutes a rescue center hundreds of
kilometers away knows of the distress, within less than a quarter of an hour it knows where, to a few kilometers, and
closer still if the beacon has a navigation receiver. Two ways: the receiver listens to dozens of satellites that
broadcast the time and their position (about 20 thousand km up: topic 1, 20,200 km for GPS) and sends nothing; or the
beacon only transmits and satellites find it from the differences. One idea: a radio signal moves at the speed of
light, so time is distance; a microsecond is 300 m, and meters need clocks good to nanoseconds (topic 1). The five
questions are the guiding questions of the five topics (plan/02-design.md). Prerequisites from the page: chapters 1, 2
and 4 (rings of possible places, period, MEO), 6 (GPS time), 9 (correlation, arrival time), 10 (Doppler); simple
arithmetic in the body, algebra in the "deeper" boxes.
"""

ROWS = [
    # ---- S · The boat
    dict(id="S0", dur=1.2),
    dict(id="s1", en="A small fishing boat, far from shore, at night. The engine is dead, and water is coming in.",
         he="סירת דייגים קטנה, הרחק מהחוף, בלילה. המנוע מת, והמים נכנסים.",
         cues=dict(en=["night", "engine", "water"], he=["בלילה", "המנוע", "והמים"]), hold=0.3),
    # ---- A · A beacon, minutes, a point on the map
    dict(id="a1", en="The fisherman switches on a distress beacon, the size of a phone.",
         he="הדייג מפעיל משואת מצוקה בגודל של טלפון.",
         say="הדייג מפעיל מַשּׂוּאַת מצוקה בגודל של טלפון.",
         cues=dict(en=["beacon"], he=["משואת"])),
    dict(id="a2", en="Within minutes, a rescue center hundreds of kilometers away knows that someone is in distress.",
         he="תוך דקות ספורות, מרכז חילוץ במרחק מאות קילומטרים יודע שיש מצוקה.",
         cues=dict(en=["minutes", "rescue"], he=["דקות", "מרכז"])),
    dict(id="a3", en="Within less than a quarter of an hour, it also knows where: a point on the map, to within a few kilometers.",
         he="ותוך פחות מרבע שעה הוא יודע גם איפה: נקודה על המפה, בדיוק של קילומטרים בודדים.",
         cues=dict(en=["quarter", "point", "few"], he=["מרבע", "נקודה", "קילומטרים"])),
    dict(id="a4", en="And if the beacon carries a navigation receiver, even closer than that.",
         he="ואם יש במשואה מקלט ניווט, בדיוק רב עוד יותר.",
         say="ואם יש בַּמַּשּׂוּאָה מַקְלֵט ניווט, בדיוק רב עוד יותר.",
         cues=dict(en=["receiver"], he=["מקלט"]), hold=0.5),
    # ---- B · Two ways for the position to arrive
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The position can arrive in two ways. In the first, the beacon itself knows where it is, because it has a navigation receiver, like every phone.",
         he="המיקום יכול להגיע בשתי דרכים. בדרך הראשונה המשואה עצמה יודעת איפה היא, כי יש בה מקלט ניווט, כמו בכל טלפון.",
         say="המיקום יכול להגיע בשתי דרכים. בדרך הראשונה הַמַּשּׂוּאָה עצמה יודעת איפה היא, כי יש בה מַקְלֵט ניווט, כמו בכל טלפון.",
         cues=dict(en=["two", "first", "phone"], he=["בשתי", "הראשונה", "טלפון"])),
    dict(id="b2", en="Such a receiver sends nothing. It listens to dozens of satellites, about twenty thousand kilometers up, that broadcast the time and their position all the time.",
         he="מקלט כזה לא שולח כלום. הוא מקשיב לעשרות לוויינים בגובה של כ-20 אלף ק״מ, שמשדרים כל הזמן את השעה ואת מקומם.",
         say="מַקְלֵט כזה לא שולח כלום. הוא מקשיב לעשרות לוויינים בגובה של כעשרים אלף קילומטר, שֶׁמְּשַׁדְּרִים כל הזמן את השעה ואת מקומם.",
         cues=dict(en=["nothing", "listens", "time"], he=["כלום", "מקשיב", "השעה"])),
    dict(id="b3", en="From them it works out where it is. That is how your phone knows where you are, to within a few meters.",
         he="מהם הוא מחשב את מקומו. כך הטלפון יודע איפה אתם, בדיוק של מטרים בודדים.",
         cues=dict(en=["works", "phone"], he=["מחשב", "הטלפון"]), hold=0.4),
    dict(id="b4", en="In the second way, the beacon knows nothing. It only transmits.",
         he="בדרך השנייה המשואה לא יודעת כלום. היא רק משדרת.",
         say="בדרך השנייה הַמַּשּׂוּאָה לא יודעת כלום. היא רק מְשַׁדֶּרֶת.",
         cues=dict(en=["second", "transmits"], he=["השנייה", "משדרת"])),
    dict(id="b5", en="Satellites that pick up the signal, each in a different place and at a slightly different time, find from the differences where it came from.",
         he="לוויינים שקולטים את השידור, כל אחד במקום אחר ובזמן מעט אחר, מגלים מההפרשים מאיפה הוא יצא.",
         say="לוויינים שקולטים את השידור, כל אחד במקום אַחֵר ובזמן מעט אַחֵר, מגלים מההפרשים מאיפה הוא יצא.",
         cues=dict(en=["pick", "differences"], he=["שקולטים", "מההפרשים"]), hold=0.5),
    # ---- C · Time is distance
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Both ways rest on one idea. A radio signal travels at the speed of light, so time is distance.",
         he="שתי הדרכים נשענות על אותו רעיון. אות רדיו נע במהירות האור, ולכן זמן הוא מרחק.",
         cues=dict(en=["idea", "light", "distance"], he=["רעיון", "האור", "מרחק"])),
    dict(id="c2", en="In one millionth of a second, one microsecond, light covers three hundred meters.",
         he="במיליונית שנייה, מיקרו-שנייה אחת, האור עובר 300 מטר.",
         say="במיליונית שנייה, מיקרו-שנייה אחת, האור עובר שלוש מאות מטר.",
         cues=dict(en=["millionth", "three"], he=["במיליונית", "שלוש"])),
    dict(id="c3", en="So a position good to a few meters needs clocks good to a few billionths of a second.",
         he="לכן מיקום בדיוק של מטרים דורש שעונים בדיוק של מיליארדיות שנייה.",
         cues=dict(en=["meters", "billionths"], he=["מטרים", "מיליארדיות"]), hold=0.5),
    # ---- D · Five questions, five topics
    dict(id="T3", dur=0.6),
    dict(id="d1", en="We'll build the idea step by step, in five topics. Each one answers a question.",
         he="נבנה את הרעיון צעד אחרי צעד, בחמישה נושאים. כל נושא עונה על שאלה.",
         cues=dict(en=["step", "five"], he=["צעד", "בחמישה"])),
    dict(id="d2", en="One: how do distances turn into a position, and how do you measure the distance to a satellite?",
         he="הראשונה: איך מרחקים הופכים למיקום, ואיך מודדים מרחק ללוויין?",
         cues=dict(en=["distances", "measure"], he=["מרחקים", "מודדים"])),
    dict(id="d3", en="Two: if the receiver's clock is wrong, how is the position right? And why four satellites, not three?",
         he="השנייה: אם השעון של המקלט טועה, איך המיקום מדויק? ולמה ארבעה לוויינים ולא שלושה?",
         say="השנייה: אם השעון של הַמַּקְלֵט טועה, איך המיקום מדויק? ולמה ארבעה לוויינים ולא שלושה?",
         cues=dict(en=["clock", "four"], he=["השעון", "ארבעה"])),
    dict(id="d4", en="Three: why does the position on your phone wander by meters?",
         he="השלישית: למה המיקום בטלפון זז במטרים?",
         cues=dict(en=["wander"], he=["זז"])),
    dict(id="d5", en="Four: how do you get down to centimeters, and who is broadcasting at all?",
         he="הרביעית: איך מגיעים לסנטימטרים, ומי בכלל משדר?",
         say="הרביעית: איך מגיעים לסנטימטרים, ומי בכלל מְשַׁדֵּר?",
         cues=dict(en=["centimeters", "broadcasting"], he=["לסנטימטרים", "משדר"])),
    dict(id="d6", en="And five: what if the transmitter doesn't say when it transmitted? There we turn the problem around.",
         he="והחמישית: ומה אם המשדר לא מודיע מתי שידר? שם נהפוך את הבעיה.",
         say="והחמישית: ומה אם הַמַּשְׁדֵּר לא מודיע מתי שִׁדֵּר? שָׁם נהפוך את הבעיה.",
         cues=dict(en=["transmitter", "around"], he=["המשדר", "נהפוך"]), hold=0.5),
    # ---- E · What you will be able to do; into topic 1
    dict(id="T4", dur=0.6),
    dict(id="e1", en="By the end you'll be able to work out a distance from an arrival time, and explain why a receiver only listens.",
         he="בסוף הפרק תדעו לחשב מרחק מזמן הגעה, ולהסביר למה מקלט רק מקשיב.",
         say="בסוף הפרק תדעו לחשב מרחק מזמן הגעה, ולהסביר למה מַקְלֵט רק מקשיב.",
         cues=dict(en=["distance", "listens"], he=["מרחק", "מקשיב"])),
    dict(id="e2", en="You'll judge from the layout of the satellites how good a position will be, and how many receivers it takes to locate a transmitter.",
         he="תדעו להעריך מפיזור הלוויינים כמה טוב יהיה המיקום, וכמה מקלטים צריך כדי לאתר משדר.",
         say="תדעו להעריך מפיזור הלוויינים כמה טוב יהיה המיקום, וכמה מַקְלְטִים צריך כדי לאתר מַשְׁדֵּר.",
         cues=dict(en=["layout", "receivers"], he=["מפיזור", "מקלטים"])),
    dict(id="e3", en="It rests on earlier chapters: medium orbits, GPS time, correlation and arrival time, and the Doppler effect.",
         he="הכול נשען על פרקים קודמים: מסלולי ביניים, זמן GPS, קורלציה וזמן הגעה, ואפקט דופלר.",
         say="הכול נשען על פרקים קודמים: מסלולי בֵּינַיִים, זמן ג׳י פי אס, קורלציה וזמן הגעה, ואפקט דופלר.",
         cues=dict(en=["orbits", "correlation", "Doppler"], he=["מסלולי", "קורלציה", "דופלר"])),
    dict(id="e4", en="Simple arithmetic is enough. The algebra waits on the side, for those who want it.",
         he="מספיק חשבון פשוט. האלגברה מחכה בצד, למי שרוצה.",
         cues=dict(en=["arithmetic", "algebra"], he=["חשבון", "האלגברה"])),
    dict(id="e5", en="We start with the simplest question: if you know how far you are from one tower, where are you?",
         he="מתחילים מהשאלה הפשוטה ביותר: אם אתם יודעים כמה אתם רחוקים ממגדל אחד, איפה אתם?",
         cues=dict(en=["tower", "where"], he=["ממגדל", "איפה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "D": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "D": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "מַשּׂוּאַת", "homograph and rare word: masu'at (beacon of; construct) vs mashu'at / mesu'at", "masu'at"),
    ("a4", "בַּמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "ba-masu'a"),
    ("a4", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b1", "הַמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "ha-masu'a"),
    ("b1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b2", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b2", "שֶׁמְּשַׁדְּרִים", "homograph: meshadrim (transmit; verb) vs mashdrim (transmitters)", "she-meshadrim"),
    ("b4", "הַמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "ha-masu'a"),
    ("b4", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("b5", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("b5", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("d3", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d5", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("d6", "הַמַּשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "ha-mashder"),
    ("d6", "שִׁדֵּר", "homograph: shider (transmitted) vs shedar", "shider"),
    ("d6", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("e1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("e2", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("e2", "מַשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "mashder"),
    ("e3", "בֵּינַיִים", "rare form: benayim (medium, in-between)", "benayim"),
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
