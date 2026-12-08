"""Apollo chapter 1, topic 3 summary video, "Gravity and free fall" (2026-12-08): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch01_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/t3.script.md). Row format as in ch01_opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
Numbers follow topic 3 of the chapter: Apollo 15 (2 August 1971), David Scott drops a 1.32 kg hammer and a falcon feather;
g = 9.81 m/s^2 (35 km/h after 1 s, 106 km/h after 3 s); F = G m1 m2 / r^2, G = 6.674e-11, two 1 t satellites 10 m apart
pull with less than a millionth of a newton; g = GM/r^2 (9.82 at 6,371 km); 8.64 m/s^2 = 88% at 420 km, 0.56 at GPS
height, 0.22 (about 2%) at 35,786 km, 0.0027 at the Moon; Earth as a 30 cm plate puts the station 1 cm above the rim;
Newton's cannon (1728) on a 420 km mountain, 7.66 km/s; 80 kg weighs 785 N on the ground and 691 N at the station.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the third topic: how can you fall without ever reaching the ground?",
         he="סיכום קצר של הנושא השלישי: איך אפשר ליפול בלי להגיע לקרקע?", hold=0.3),
    # ---- A · All bodies fall alike: the hammer and the feather, g
    dict(id="a1", en="On the Moon in 1971, astronaut David Scott dropped a hammer and a feather at the same moment.",
         he="על הירח ב-1971, האסטרונאוט דיוויד סקוט שחרר פטיש ונוצה באותו רגע.",
         say="על הירח באלף תשע מאות שבעים ואחת, האסטרונאוט דיוויד סקוט שחרר פטיש ונוצה באותו רגע.",
         cues=dict(en=["dropped"], he=["שחרר"])),
    dict(id="a2", en="With no air, they landed together. On the Earth, the feather lags only because of the air.",
         he="בלי אוויר, הם נחתו יחד. על כדור הארץ, הנוצה מפגרת רק בגלל האוויר.",
         cues=dict(en=["together", "Earth"], he=["יחד", "כדור"]), hold=0.3),
    dict(id="a3", en="Without air, all bodies fall with the same acceleration, g: about nine point eight one meters per second squared.",
         he="בלי אוויר כל הגופים נופלים באותה תאוצה, g: כ-9.81 מ׳/ש².",
         say="בלי אוויר כל הגופים נופלים באותה תאוצה, ג׳י: בערך תשע נקודה שמונים ואחת מטר לשנייה בריבוע.",
         cues=dict(en=["g", "nine"], he=["ג׳י", "תשע"]), hold=0.3),
    dict(id="a4", en="Why? Gravity pulls the heavier hammer harder, exactly in proportion to its mass, so its acceleration comes out the same.",
         he="למה? הכבידה מושכת את הפטיש הכבד חזק יותר, בדיוק ביחס למסה שלו, ולכן התאוצה שלו יוצאת זהה.",
         cues=dict(en=["harder", "same"], he=["חזק", "זהה"]), hold=0.5),
    # ---- B · The law of gravitation
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Newton went further: the force that drops an apple also holds the Moon, and it acts between any two bodies.",
         he="ניוטון הלך צעד נוסף: הכוח שמפיל תפוח מחזיק גם את הירח, והוא פועל בין כל שני גופים.",
         cues=dict(en=["apple", "Moon", "any"], he=["תפוח", "הירח", "כל"])),
    dict(id="b2", en="The force grows with each of the two masses, and falls with the square of the distance between their centers.",
         he="הכוח גדל עם כל אחת משתי המסות, וקטן עם ריבוע המרחק בין המרכזים.",
         cues=dict(en=["masses", "square"], he=["המסות", "ריבוע"])),
    dict(id="b3", en="Twice as far, and a quarter is left. Three times as far, a ninth.",
         he="במרחק כפול נשאר רבע, ובמרחק משולש נשארת תשיעית.",
         cues=dict(en=["quarter", "Three"], he=["רבע", "משולש"]), hold=0.3),
    dict(id="b4", en="Its constant is tiny, so gravity is felt only when one body is huge, like the Earth.",
         he="הקבוע בחוק זעיר, ולכן מרגישים כבידה רק כשאחד הגופים עצום, כמו כדור הארץ.",
         cues=dict(en=["huge"], he=["עצום"])),
    dict(id="b5", en="Near the Earth, the falling body's own mass cancels out: g depends only on the Earth's mass and the distance from its center.",
         he="ליד כדור הארץ, המסה של הגוף הנופל מצטמצמת: g תלויה רק במסה של כדור הארץ ובמרחק ממרכזו.",
         say="ליד כדור הארץ, המסה של הגוף הנופל מצטמצמת: ג׳י תלויה רק במסה של כדור הארץ ובמרחק ממרכזו.",
         cues=dict(en=["cancels", "only"], he=["מצטמצמת", "רק"]), hold=0.5),
    # ---- C · Gravity at a satellite's height
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Many think there's no gravity at the space station. In fact, eighty-eight percent of it is left: g is eight point six four, the station's acceleration from the first topic.",
         he="רבים חושבים שבתחנת החלל אין כבידה. בפועל נשארים שם 88% ממנה: g היא 8.64, התאוצה של התחנה מהנושא הראשון.",
         say="רבים חושבים שבתחנת החלל אין כבידה. בפועל נשארים שם שמונים ושמונה אחוז ממנה: ג׳י היא שמונה נקודה שישים וארבע, התאוצה של התחנה מהנושא הראשון.",
         cues=dict(en=["eighty-eight", "station's"], he=["שמונים", "התאוצה"]), hold=0.3),
    dict(id="c2", en="What counts is the distance from the Earth's center: on a plate-sized Earth, the station flies just one centimeter above the rim.",
         he="מה שקובע הוא המרחק ממרכז כדור הארץ: על כדור ארץ בגודל של צלחת, התחנה טסה סנטימטר אחד בלבד מעל השפה.",
         cues=dict(en=["center", "plate-sized"], he=["ממרכז", "צלחת"]), hold=0.3),
    dict(id="c3", en="Even at thirty-six thousand kilometers, about two percent is left, and at the Moon, enough to hold it in orbit. Gravity has no edge.",
         he="גם בגובה 36 אלף ק״מ נשארים כ-2%, ובמרחק של הירח, מספיק כדי להחזיק אותו במסלול. לכבידה אין קצה.",
         say="גם בגובה שלושים ושישה אלף קילומטר נשארים בערך שני אחוזים, ובמרחק של הירח, מספיק כדי להחזיק אותו במסלול. לכבידה אין קצה.",
         cues=dict(en=["thirty-six", "Moon", "edge"], he=["שלושים", "הירח", "קצה"]), hold=0.6),
    # ---- D · Free fall, a sideways throw, and Newton's cannon
    dict(id="T3", dur=0.6),
    dict(id="d1", en="So why doesn't the station fall? It does. Free fall means gravity is the only force acting.",
         he="אז למה התחנה לא נופלת? היא נופלת. נפילה חופשית פירושה שהכבידה היא הכוח היחיד.",
         cues=dict(en=["does", "Free"], he=["היא", "נפילה"]), hold=0.3),
    dict(id="d2", en="Drop one ball as you throw another sideways: they land together. The sideways speed only moves the landing point.",
         he="משמיטים כדור אחד ובאותו רגע זורקים כדור שני הצידה: הם נוחתים יחד. המהירות הצידה רק מרחיקה את נקודת הנחיתה.",
         cues=dict(en=["throw", "together", "moves"], he=["זורקים", "יחד", "מרחיקה"])),
    dict(id="d3", en="Newton imagined a cannon on a very high mountain: the faster the shot, the farther it lands, as the ground curves away beneath it.",
         he="ניוטון דמיין תותח על הר גבוה מאוד: ככל שהירייה מהירה יותר, הכדור נוחת רחוק יותר, כי הקרקע מתעקלת ומתרחקת מתחתיו.",
         cues=dict(en=["cannon", "faster", "curves"], he=["תותח", "ככל", "מתעקלת"])),
    dict(id="d4", en="At seven point six six kilometers per second, the ground curves away just as fast as the ball falls. It keeps falling, but never lands: that's an orbit.",
         he="במהירות של 7.66 ק״מ בשנייה, הקרקע מתרחקת בדיוק באותו קצב שבו הכדור נופל. הוא ממשיך ליפול, אבל לא נוחת: זה מסלול.",
         say="במהירות של שבע נקודה שישים ושש קילומטר בשנייה, הקרקע מתרחקת בדיוק באותו קצב שבו הכדור נופל. הוא ממשיך ליפול, אבל לא נוחת: זה מסלול.",
         cues=dict(en=["seven", "keeps", "orbit"], he=["שבע", "ממשיך", "מסלול"]), hold=0.3),
    dict(id="d5", en="And no engine pushes it. A satellite needs an engine to reach orbit, not to stay there.",
         he="ושום מנוע לא דוחף אותו. לוויין צריך מנוע כדי להגיע למסלול, לא כדי להישאר בו.",
         cues=dict(en=["satellite"], he=["לוויין"]), hold=0.6),
    # ---- E · Weightlessness, three things to take away, and the question that leads to topic 4
    dict(id="T4", dur=0.6),
    dict(id="e1", en="So why do astronauts float? Up there, a person of eighty kilograms still weighs six hundred and ninety-one newtons.",
         he="אז למה האסטרונאוטים מרחפים? בגובה התחנה, אדם של 80 ק״ג עדיין שוקל 691 ניוטון.",
         say="אז למה האסטרונאוטים מרחפים? בגובה התחנה, אדם של שמונים קילוגרם עדיין שוקל שש מאות תשעים ואחד ניוטון.",
         cues=dict(en=["eighty"], he=["שמונים"]), hold=0.3),
    dict(id="e2", en="You never feel gravity itself, only the floor pushing on you. If an elevator's cable snaps, the floor stops pushing, and the scale reads zero.",
         he="את הכבידה עצמה לא מרגישים, רק את הרצפה שדוחפת אותנו. כשהכבל של מעלית נקרע, הרצפה מפסיקה לדחוף, והמאזניים מראים אפס.",
         cues=dict(en=["floor", "cable", "zero"], he=["הרצפה", "כשהכבל", "אפס"])),
    dict(id="e3", en="That's weightlessness: not a lack of gravity, but falling together. The station is a falling elevator that keeps missing the Earth.",
         he="זה חוסר משקל: לא היעדר כבידה, אלא נפילה משותפת. התחנה היא מעלית נופלת שמחטיאה את כדור הארץ שוב ושוב.",
         cues=dict(en=["weightlessness", "station"], he=["חוסר", "התחנה"]), hold=0.6),
    dict(id="e4", en="Three things to take away from this topic.", he="שלושה דברים לקחת מהנושא."),
    dict(id="e5", en="Without air, all bodies fall with the same acceleration, and gravity falls with the square of the distance.",
         he="בלי אוויר כל הגופים נופלים באותה תאוצה, והכבידה קטנה עם ריבוע המרחק."),
    dict(id="e6", en="Gravity doesn't vanish in space: eighty-eight percent is left at the station.",
         he="הכבידה לא נעלמת בחלל: בגובה התחנה נשארים 88%.",
         say="הכבידה לא נעלמת בחלל: בגובה התחנה נשארים שמונים ושמונה אחוז."),
    dict(id="e7", en="An orbit is a free fall that keeps missing the Earth, and weightlessness is falling together.",
         he="מסלול הוא נפילה חופשית שמחטיאה את כדור הארץ, וחוסר משקל הוא נפילה משותפת.", hold=0.4),
    dict(id="e8", en="Only one exact speed gives a circle. Where does it come from, and how does it change with height? That's the next topic.",
         he="רק מהירות אחת בדיוק נותנת מעגל. מאיפה היא מגיעה, ואיך היא משתנה עם הגובה? זה הנושא הבא.",
         cues=dict(en=["Where", "next"], he=["מאיפה", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"], "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3"], "D": ["d1", "d2", "d3", "d4", "d5"], "E": ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"], "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3"], "D": ["d1", "d2", "d3", "d4", "d5"], "E": ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [("nineteen seventy-one", "1971"), ("88%", "eighty-eight percent"), ("8.64", "eight point six four"),
                   ("36,000", "thirty-six thousand"), ("2%", "two percent"), ("7.66", "seven point six six")],
            "he": [("g", "ג׳י"), ("שאחד", "כשאחד"), ("מהנוסע", "מהנושא"), ("מתעכלת", "מתעקלת")]}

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
