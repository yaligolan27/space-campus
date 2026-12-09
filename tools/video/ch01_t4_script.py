"""Apollo chapter 1, topic 4 summary video, "Circular motion and satellite motion" (2026-12-08): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch01_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/t4.script.md). Row format as in ch01_opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
Numbers follow topic 4 of the chapter: a = v^2/r (the station: 7.66 km/s on r = 6,791 km gives 8.64 m/s^2); F = m v^2/r is
a role (string tension, tire friction, gravity); v = sqrt(GM/r), GM = 398,600 km^3/s^2: 7.66 km/s (about 27,600 km/h) at
420 km; GPS at 20,200 km: 3.87 km/s; T = 2 pi r / v: the station 92.8 min, GPS 11 h 58 min, about 15.5 laps and 16 sunrises
a day; geostationary 35,786 km above the equator, 3.07 km/s (over 11,000 km/h), period 23 h 56 min.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fourth topic: how fast must you move to stay in orbit?",
         he="סיכום קצר של הנושא הרביעי: באיזו מהירות צריך לנוע כדי להישאר במסלול?", hold=0.3),
    # ---- A · Uniform circular motion: the stone on a string
    dict(id="a1", en="Picture a stone on a string, circling on smooth ice. Its speed stays the same, and so does its distance from the center.",
         he="אבן קשורה בחוט מסתובבת על קרח חלק. גודל המהירות שלה קבוע, וגם המרחק שלה מהמרכז.",
         cues=dict(en=["speed", "distance"], he=["קבוע", "המרחק"])),
    dict(id="a2", en="Its velocity points along the circle, and its acceleration points to the center.",
         he="המהירות שלה משיקה למעגל, והתאוצה שלה פונה אל המרכז.",
         cues=dict(en=["velocity", "acceleration"], he=["משיקה", "והתאוצה"]), hold=0.3),
    dict(id="a3", en="Cut the string, and the stone goes straight, along the tangent. Not outward: with no force, its velocity stops changing.",
         he="חותכים את החוט, והאבן ממשיכה ישר, לאורך המשיק. לא החוצה: בלי כוח, המהירות שלה מפסיקה להשתנות.",
         cues=dict(en=["Cut", "tangent", "outward"], he=["חותכים", "המשיק", "החוצה"]), hold=0.3),
    dict(id="a4", en="In a turning car you're not thrown out: your body goes straight, and the door pushes you in.",
         he="גם במכונית שפונה, שום דבר לא זורק אותך החוצה: הגוף שלך ממשיך ישר, והדלת דוחפת אותך פנימה.",
         cues=dict(en=["car", "straight", "door"], he=["במכונית", "ישר", "והדלת"]), hold=0.5),
    # ---- B · Centripetal acceleration and force
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The acceleration toward the center is v squared over r.",
         he="התאוצה אל המרכז היא v²/r.",
         say="התאוצה אל המרכז היא וי בריבוע חלקי אר."),
    dict(id="b2", en="Twice the speed needs four times the acceleration; twice the radius, at the same speed, half.",
         he="מהירות כפולה דורשת תאוצה גדולה פי ארבעה. רדיוס כפול, באותה מהירות, דורש חצי.",
         cues=dict(en=["four", "radius"], he=["ארבעה", "רדיוס"]), hold=0.3),
    dict(id="b3", en="Put in the station's speed and radius, and you get eight point six four again.",
         he="מציבים את המהירות והרדיוס של תחנת החלל, ושוב מקבלים 8.64.",
         say="מציבים את המהירות והרדיוס של תחנת החלל, ושוב מקבלים שמונה נקודה שישים וארבע.",
         cues=dict(en=["eight"], he=["שמונה"]), hold=0.3),
    dict(id="b4", en="The force behind it isn't a new kind of force. It's a job: a string's pull, a tire's grip, or gravity.",
         he="הכוח שמאחורי זה אינו סוג חדש של כוח. זה תפקיד: מתיחות של חוט, חיכוך של צמיג, או כבידה.",
         cues=dict(en=["job", "string's", "tire's", "gravity"], he=["תפקיד", "חוט", "צמיג", "כבידה"])),
    dict(id="b5", en="It always pulls at right angles to the velocity, so it only turns it. The speed stays the same.",
         he="הוא מושך תמיד בניצב למהירות, ולכן רק מסובב אותה. גודל המהירות נשאר קבוע.",
         cues=dict(en=["right", "speed"], he=["בניצב", "גודל"]), hold=0.5),
    # ---- C · The orbital velocity
    dict(id="T2", dur=0.6),
    dict(id="c1", en="For a satellite, that force is gravity. The circle needs v squared over r; gravity gives G M over r squared.",
         he="אצל לוויין, הכוח הזה הוא הכבידה. המעגל דורש v²/r, והכבידה נותנת GM/r².",
         say="אצל לוויין, הכוח הזה הוא הכבידה. המעגל דורש וי בריבוע חלקי אר, והכבידה נותנת ג׳י אם חלקי אר בריבוע.",
         cues=dict(en=["circle", "gravity"], he=["המעגל", "והכבידה"])),
    dict(id="c2", en="Too slow, and gravity bends the path too much: the satellite drops. Too fast, and it climbs away.",
         he="לאט מדי, והכבידה מעקמת את הדרך יותר מדי: הלוויין יורד. מהר מדי, והוא מתרחק.",
         cues=dict(en=["slow", "drops", "fast"], he=["לאט", "יורד", "מהר"]), hold=0.3),
    dict(id="c3", en="Only at one speed are they equal. That's the orbital velocity: the square root of G M over r.",
         he="רק במהירות אחת הם שווים. זו המהירות המסלולית: שורש של GM חלקי r.",
         say="רק במהירות אחת הם שווים. זו המהירות המסלולית: שורש של ג׳י אם חלקי אר.",
         cues=dict(en=["one", "orbital"], he=["אחת", "המסלולית"]), hold=0.3),
    dict(id="c4", en="At four hundred and twenty kilometers, it's seven point six six kilometers per second, about twenty-seven thousand six hundred kilometers per hour.",
         he="בגובה 420 ק״מ זה 7.66 ק״מ בשנייה, כ-27,600 קמ״ש.",
         say="בגובה ארבע מאות ועשרים קילומטר זה שבע נקודה שישים ושש קילומטר בשנייה, בערך עשרים ושבעה אלף ושש מאות קילומטר לשעה.",
         cues=dict(en=["seven", "twenty-seven"], he=["שבע", "עשרים"]), hold=0.3),
    dict(id="c5", en="The satellite's mass isn't in it: the station and a screwdriver an astronaut lets go of fly the same orbit.",
         he="המסה של הלוויין לא מופיעה בה: התחנה, ומברג שנשמט מידו של אסטרונאוט, נעים באותו מסלול.",
         cues=dict(en=["station", "same"], he=["התחנה", "באותו"]), hold=0.6),
    # ---- D · Higher is slower; the period
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The radius is in the denominator, so a higher satellite moves slower. GPS satellites, at twenty thousand two hundred kilometers, fly at three point eight seven: about half the station's speed.",
         he="הרדיוס נמצא במכנה, ולכן לוויין גבוה יותר נע לאט יותר. לווייני GPS, בגובה 20,200 ק״מ, נעים ב-3.87 ק״מ בשנייה: כמחצית מהמהירות של התחנה.",
         say="הרדיוס נמצא במכנה, ולכן לוויין גבוה יותר נע לאט יותר. לווייני ג׳י פי אס, בגובה עשרים אלף ומאתיים קילומטר, נעים בשלוש נקודה שמונים ושבע קילומטר בשנייה: כמחצית מהמהירות של התחנה.",
         cues=dict(en=["higher", "GPS", "half"], he=["גבוה", "לווייני", "כמחצית"]), hold=0.3),
    dict(id="d2", en="The time for one lap is the period: the length of the circle divided by the speed.",
         he="הזמן של הקפה אחת הוא זמן המחזור: היקף המעגל חלקי המהירות.",
         cues=dict(en=["period", "length"], he=["המחזור", "היקף"])),
    dict(id="d3", en="A higher satellite loses twice, with a longer path and a slower speed: the station takes ninety-three minutes, GPS almost twelve hours.",
         he="לוויין גבוה מפסיד פעמיים, בדרך ארוכה יותר ובמהירות נמוכה יותר: התחנה מקיפה ב-93 דקות, ולווייני GPS בכמעט 12 שעות.",
         say="לוויין גבוה מפסיד פעמיים, בדרך ארוכה יותר ובמהירות נמוכה יותר: התחנה מקיפה בתשעים ושלוש דקות, ולווייני ג׳י פי אס בכמעט שתים עשרה שעות.",
         cues=dict(en=["twice", "station", "GPS"], he=["פעמיים", "התחנה", "ולווייני"]), hold=0.3),
    dict(id="d4", en="That's about fifteen and a half laps a day: the station's crew sees about sixteen sunrises every day.",
         he="כלומר כ-15 וחצי הקפות ביממה: הצוות בתחנה רואה כ-16 זריחות בכל יום.",
         say="כלומר כחמש עשרה וחצי הקפות ביממה: הצוות בתחנה רואה כשש עשרה זריחות בכל יום.",
         cues=dict(en=["sunrises"], he=["זריחות"]), hold=0.6),
    # ---- E · Geostationary; three things to take away; the next chapter
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Is there a height where one lap takes exactly one turn of the Earth? Only one: thirty-five thousand seven hundred eighty-six kilometers, above the equator.",
         he="האם יש גובה שבו הקפה אחת נמשכת בדיוק סיבוב אחד של כדור הארץ? רק אחד: 35,786 ק״מ, מעל קו המשווה.",
         say="האם יש גובה שבו הַקָּפָה אחת נמשכת בדיוק סיבוב אחד של כדור הארץ? רק אחד: שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר, מעל קו המשווה.",
         cues=dict(en=["Only", "equator"], he=["רק", "המשווה"]), hold=0.3),
    dict(id="e2", en="From the ground it hangs still, so a home dish is aimed at it once. But it moves at over eleven thousand kilometers per hour.",
         he="מהקרקע הוא נראה תלוי במקום, ולכן מכוונים אליו צלחת פעם אחת בלבד. אבל הוא נע ביותר מ-11,000 קמ״ש.",
         say="מהקרקע הוא נראה תלוי במקום, ולכן מכוונים אליו צלחת פעם אחת בלבד. אבל הוא נע ביותר מאחד עשר אלף קילומטר לשעה.",
         cues=dict(en=["dish", "But"], he=["צלחת", "אבל"]), hold=0.6),
    dict(id="e3", en="Three things to take away from this topic.", he="שלושה דברים לקחת מהנושא."),
    dict(id="e4", en="In circular motion the acceleration, v squared over r, points to the center, and a force must provide it.",
         he="בתנועה מעגלית התאוצה, v²/r, פונה אל המרכז, ונדרש כוח שייתן אותה.",
         say="בתנועה מעגלית התאוצה, וי בריבוע חלקי אר, פונה אל המרכז, ונדרש כוח שייתן אותה."),
    dict(id="e5", en="In orbit that force is gravity, so the orbital velocity is the square root of G M over r, whatever the satellite's mass.",
         he="במסלול הכוח הזה הוא הכבידה, ולכן המהירות המסלולית היא שורש של GM חלקי r, בלי קשר למסה של הלוויין.",
         say="במסלול הכוח הזה הוא הכבידה, ולכן המהירות המסלולית היא שורש של ג׳י אם חלקי אר, בלי קשר למסה של הלוויין."),
    dict(id="e6", en="A higher satellite moves slower and takes longer: about ninety minutes low, almost a day at geostationary height.",
         he="לוויין גבוה יותר נע לאט יותר, וזמן המחזור שלו ארוך יותר: כ-90 דקות במסלול נמוך, וכמעט יממה בגובה הגאוסטציונרי.",
         say="לוויין גבוה יותר נע לאט יותר, וזמן המחזור שלו ארוך יותר: כתשעים דקות במסלול נמוך, וכמעט יממה בגובה הגאוסטציונרי.",
         hold=0.4),
    dict(id="e7", en="Every orbit here was a circle. A slightly different speed gives a closed orbit that isn't one: the ellipse. That's the next chapter.",
         he="כל המסלולים כאן היו מעגלים. מהירות מעט שונה נותנת מסלול סגור שאינו מעגל: אליפסה. זה הפרק הבא.",
         cues=dict(en=["ellipse", "next"], he=["אליפסה", "הפרק"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads the bare word הקפה as "ha-kafe" (the coffee), and the speech-to-text check cannot hear the
# difference (both are spelled the same). Rows with that word send it with niqqud in say: הַקָּפָה (hakafa, a lap).
OLD = {"xe1": {"he": "האם יש גובה שבו הקפה אחת נמשכת בדיוק סיבוב אחד של כדור הארץ? רק אחד: שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר, מעל קו המשווה."}}   # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"], "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"], "D": ["d1", "d2", "d3", "d4"], "E": ["e1", "e2", "e3", "e4", "e5", "e6", "e7"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"], "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"], "D": ["d1", "d2", "d3", "d4"], "E": ["xe1", "e2", "e3", "e4", "e5", "e6", "e7"],
           "E1b": ["e1"]},
}
# he E1b (2026-12-09): row e1 re-recorded with niqqud on הקפה (see NIQQUD); take E's first row is no longer used.

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [("8.64", "eight point six four"), ("gm", "G M")],
            "he": [("v", "וי"), ("r", "אר"), ("gm", "ג׳י אם"), ("gps", "ג׳י פי אס"), ("שתיים", "שתים")]}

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
    w = "".join(ch for ch in w if not "\u0591" <= ch <= "\u05c7")     # niqqud in say (see NIQQUD below) is not part of the cue word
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
