"""Apollo chapter 1 summary video, "From the first arrow to the orbit" (2026-12-08): the narration, one row per change on
screen.

Single source of truth for build_timeline.py (run it with --video ch01_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/summary.script.md). Row format as in ch01_opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
The video retells the chapter's summary page (content/summary.html) as one chain of four steps, and builds one picture
along the way: the station's velocity arrow (topic 1), the straight line it would follow without a force (topic 2),
gravity as that force, 88 % of the ground's at 420 km, and Newton's cannon (topic 3), then v = sqrt(GM/r) and
T = 2 pi r / v (topic 4). Numbers follow the chapter (R = 6,371 km, GM = 398,600 km^3/s^2): the station at 420 km,
7.66 km/s, 92.8 min; geostationary 35,786 km above the equator, 23 h 56 min. Then the two mistakes the chapter's
closing task asks the learner to correct, the chapter's three assumptions and where the course drops them
(chapter 2: the ellipse; chapter 5: the thin air, the Earth's flattening, the Moon and the Sun), and that task itself.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter one, in one story: from the first arrow to the orbit.",
         he="כל הפרק הראשון בסיפור אחד: מהחץ הראשון ועד המסלול.", cues=dict(en=["first"], he=["מהחץ"]), hold=0.4),
    # ---- A · The question, answered
    dict(id="a1", en="We opened with a question: why doesn't the space station fall?",
         he="פתחנו את הפרק בשאלה: למה תחנת החלל לא נופלת?", cues=dict(en=["why"], he=["למה"])),
    dict(id="a2", en="Now we can answer it. It does fall, all the time. It just keeps missing the Earth.",
         he="עכשיו אפשר לענות. היא כן נופלת, כל הזמן. היא פשוט מחטיאה את כדור הארץ, שוב ושוב.",
         cues=dict(en=["does", "missing"], he=["כן", "מחטיאה"]), hold=0.3),
    dict(id="a3", en="Four steps got us here.", he="הגענו לתשובה בארבעה צעדים.", cues=dict(en=["Four"], he=["בארבעה"]), hold=0.4),
    # ---- B · Step 1: vectors
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Step one, a language: vectors. Arrows with a size and a direction.",
         he="צעד ראשון, שפה: וקטורים. חצים שיש להם גודל וכיוון.",
         cues=dict(en=["vectors", "size", "direction"], he=["וקטורים", "גודל", "וכיוון"])),
    dict(id="b2", en="The station's speed never changes, but its direction keeps turning.",
         he="גודל המהירות של התחנה לא משתנה, אבל הכיוון שלה מסתובב כל הזמן.", cues=dict(en=["direction"], he=["הכיוון"])),
    dict(id="b3", en="A change in velocity is acceleration. So the station accelerates all the time, toward the Earth.",
         he="שינוי במהירות הוא תאוצה. לכן התחנה מאיצה כל הזמן, לעבר כדור הארץ.",
         cues=dict(en=["acceleration", "toward"], he=["תאוצה", "לעבר"]), hold=0.3),
    # ---- C · Step 2: Newton's laws
    dict(id="T2", dur=0.5),
    dict(id="c1", en="Step two, Newton's laws. Acceleration needs a force. Without one, the station would fly off in a straight line.",
         he="צעד שני, חוקי ניוטון. תאוצה דורשת כוח. בלי כוח, התחנה הייתה ממשיכה בקו ישר ומתרחקת לחלל.",
         cues=dict(en=["Acceleration", "Without"], he=["תאוצה", "בלי"])),
    dict(id="c2", en="So something must be pulling it toward the center, all the time.",
         he="אז משהו חייב למשוך אותה אל המרכז, כל הזמן.", cues=dict(en=["pulling"], he=["למשוך"]), hold=0.3),
    # ---- D · Step 3: gravity, and a fall that keeps missing
    dict(id="T3", dur=0.5),
    dict(id="d1", en="Step three: that force is gravity. At the station's height, it still pulls with eighty-eight percent of its strength on the ground.",
         he="צעד שלישי: הכוח הזה הוא הכבידה. בגובה של התחנה היא עדיין מושכת ב-88 אחוז מהעוצמה שלה על הקרקע.",
         say="צעד שלישי: הכוח הזה הוא הכבידה. בגובה של התחנה היא עדיין מושכת בשמונים ושמונה אחוז מהעוצמה שלה על הקרקע.",
         cues=dict(en=["gravity", "eighty-eight"], he=["הכבידה", "בשמונים"]), hold=0.3),
    dict(id="d2", en="Newton's cannon showed what this pull does to a body flying sideways fast enough: it falls exactly as fast as the ground curves away beneath it.",
         he="התותח של ניוטון הראה מה המשיכה הזאת עושה לגוף שטס הצידה מהר מספיק: הוא נופל בדיוק בקצב שבו הקרקע מתעקלת מתחתיו.",
         cues=dict(en=["cannon", "sideways", "falls", "ground"], he=["התותח", "הצידה", "נופל", "הקרקע"])),
    dict(id="d3", en="So it keeps falling, and never gets any closer.", he="ולכן הוא נופל כל הזמן, ואף פעם לא מתקרב.",
         cues=dict(en=["never"], he=["ואף"]), hold=0.4),
    # ---- E · Step 4: how fast
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Step four: how fast. What the circle needs must equal what gravity gives. From that came the orbital velocity, and the period, the time of one lap.",
         he="צעד רביעי: כמה מהר. מה שהמעגל דורש חייב להיות שווה למה שהכבידה נותנת. מכאן קיבלנו את המהירות המסלולית, ואת זמן המחזור, הזמן של הקפה אחת.",
         say="צעד רביעי: כמה מהר. מה שהמעגל דורש חייב להיות שווה למה שהכבידה נותנת. מכאן קיבלנו את המהירות המסלולית, ואת זמן המחזור, הזמן של הַקָּפָה אחת.",
         cues=dict(en=["needs", "gives", "orbital", "period"], he=["דורש", "נותנת", "המהירות", "זמן"])),
    dict(id="e2", en="In a low orbit, that's almost eight kilometers per second, and a lap takes about an hour and a half.",
         he="במסלול נמוך זה כמעט 8 ק״מ בשנייה, והקפה נמשכת כשעה וחצי.",
         say="במסלול נמוך זה כמעט שמונה קילומטרים בשנייה, וְהַקָּפָה נמשכת כשעה וחצי.",
         cues=dict(en=["eight", "lap"], he=["שמונה", "והקפה"]), hold=0.3),
    dict(id="e3", en="The higher you go, the weaker gravity gets: the satellite moves slower, and a lap takes longer.",
         he="ככל שעולים, הכבידה נחלשת, הלוויין נע לאט יותר, וההקפה מתארכת.",
         say="ככל שעולים, הכבידה נחלשת, הלוויין נע לאט יותר, וְהַהַקָּפָה מתארכת.",
         cues=dict(en=["higher", "slower", "longer"], he=["שעולים", "לאט", "וההקפה"])),
    dict(id="e4", en="At 35,786 kilometers above the equator, a lap takes exactly as long as one turn of the Earth, so the satellite stays above the same spot.",
         he="בגובה 35,786 ק״מ מעל קו המשווה, הקפה נמשכת בדיוק כמו סיבוב אחד של כדור הארץ, והלוויין נשאר מעל אותה נקודה.",
         say="בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר מעל קו המשווה, הַקָּפָה נמשכת בדיוק כמו סיבוב אחד של כדור הארץ, והלוויין נשאר מעל אותה נקודה.",
         cues=dict(en=["lap", "stays"], he=["הקפה", "והלוויין"]), hold=0.3),
    dict(id="e5", en="And the satellite's mass changes nothing: a tiny satellite and the space station, at the same height, move at exactly the same speed.",
         he="והמסה של הלוויין לא משנה דבר: לוויין זעיר ותחנת החלל, באותו גובה, נעים באותה מהירות בדיוק.",
         cues=dict(en=["tiny", "exactly"], he=["זעיר", "נעים"]), hold=0.5),
    # ---- F · Two common mistakes
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Now you can fix two common mistakes.", he="עכשיו אפשר לתקן שתי טעויות נפוצות.", hold=0.2),
    dict(id="f2", en="Astronauts don't float because there's no gravity. They float because they're falling together with their station.",
         he="אסטרונאוטים לא מרחפים כי אין כבידה. הם מרחפים כי הם נופלים יחד עם התחנה.",
         cues=dict(en=["no", "falling"], he=["אין", "נופלים"]), hold=0.3),
    dict(id="f3", en="And a satellite needs no engine to keep moving. There's almost no air up there to slow it down, so it simply keeps going.",
         he="ולוויין לא צריך מנוע כדי להמשיך לנוע. כמעט אין שם אוויר שיאט אותו, ולכן הוא פשוט ממשיך.",
         cues=dict(en=["engine", "air", "simply"], he=["מנוע", "אוויר", "פשוט"]), hold=0.5),
    # ---- G · What we assumed, what comes next, and your turn
    dict(id="T6", dur=0.6),
    dict(id="g1", en="Along the way we assumed three things: a perfectly circular orbit, a perfectly uniform, round Earth, and no force but its gravity.",
         he="בדרך הנחנו שלושה דברים: שהמסלול הוא מעגל מושלם, שכדור הארץ הוא כדור אחיד, ושאין שום כוח מלבד הכבידה שלו.",
         cues=dict(en=["circular", "uniform", "no"], he=["שהמסלול", "שכדור", "ושאין"])),
    dict(id="g2", en="None of them is exact. In chapter two we drop the circle and meet the ellipse, and in chapter five we'll see what thin air, the Earth's flattening, the Moon and the Sun do.",
         he="אף אחת מההנחות האלה לא מדויקת. בפרק 2 נוותר על המעגל ונפגוש את האליפסה, ובפרק 5 נראה מה עושים שאריות האטמוספרה, הפחיסות של כדור הארץ, הירח והשמש.",
         say="אף אחת מההנחות האלה לא מדויקת. בפרק שתיים נוותר על המעגל ונפגוש את האליפסה, ובפרק חמש נראה מה עושים שאריות האטמוספרה, הפחיסות של כדור הארץ, הירח והשמש.",
         cues=dict(en=["None", "ellipse", "five", "thin", "flattening", "Moon"],
                   he=["אף", "האליפסה", "ובפרק", "שאריות", "הפחיסות", "הירח"]), hold=0.5),
    dict(id="g3", en="Now it's your turn: explain it to a friend, without a single formula.",
         he="ועכשיו תורכם: הסבירו את זה לחבר, בלי אף נוסחה.", cues=dict(en=["explain", "without"], he=["הסבירו", "בלי"]), hold=1.8),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads the bare word הקפה as "ha-kafe" (the coffee), and the speech-to-text check cannot hear the
# difference (both are spelled the same). Rows with that word send it with niqqud in say: הַקָּפָה (hakafa, a lap).
OLD = {"xe1": {"he": "צעד רביעי: כמה מהר. מה שהמעגל דורש חייב להיות שווה למה שהכבידה נותנת. מכאן קיבלנו את המהירות המסלולית, ואת זמן המחזור, הזמן של הקפה אחת."}, "xe2": {"he": "במסלול נמוך זה כמעט שמונה קילומטרים בשנייה, והקפה נמשכת כשעה וחצי."},
       "xe3": {"he": "ככל שעולים, הכבידה נחלשת, הלוויין נע לאט יותר, וההקפה מתארכת."},
       "xe4": {"he": "בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר מעל קו המשווה, הקפה נמשכת בדיוק כמו סיבוב אחד של כדור הארץ, והלוויין נשאר מעל אותה נקודה."}}   # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"], "B": ["b1", "b2", "b3", "c1", "c2"], "C": ["d1", "d2", "d3"],
           "D": ["e1", "e2", "e3", "e4", "e5"], "E": ["f1", "f2", "f3", "g1", "g2", "g3"]},
    "he": {"A": ["s1", "a1", "a2", "a3"], "B": ["b1", "b2", "b3", "c1", "c2"], "C": ["d1", "d2", "d3"],
           "D": ["xe1", "xe2", "xe3", "xe4", "e5"], "Db": ["e1", "e2", "e3", "e4"],
           "E": ["f1", "f2", "f3", "g1", "g2", "g3"]},
}
# he Db (2026-12-09): rows e1 to e4 re-recorded with niqqud on הקפה (see NIQQUD); take D now gives only e5.

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [("88", "eighty-eight percent"), ("thirty-five thousand seven hundred eighty-six", "35,786")],
            "he": [("חיצים", "חצים"), ("ב-88", "בשמונים ושמונה"), ("קמה", "כמה"), ("האטמוספירה", "האטמוספרה"),
                   ("והקפה מתארכת", "וההקפה מתארכת")]}   # take Db, row e3: the word lasts 0.44 s against 0.36 s for והקפה in e2, so the second ha is said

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
