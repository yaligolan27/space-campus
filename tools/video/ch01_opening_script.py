"""Apollo chapter 1 opening video, "Why doesn't a satellite fall?" (2026-12-08): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch01_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/opening.script.md). Same row format as opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
Numbers follow the chapter (course constants R = 6371 km, mu = 398600.4418 km^3/s^2): the station at 420 km, 7.66 km/s,
92.8 min, gravity there 88 % of the ground's; 4.9 m of fall in the first second against 4.9 m of curve along 7.9 km;
35,786 km and 23 h 56 min for the far orbit.
"""

ROWS = [
    # ---- A · Everything falls, and yet the station stays up
    dict(id="A0", dur=1.2),
    dict(id="a1", en="Let go of a key, and it falls.", he="שחררו מפתח מהיד, והוא נופל.",
         cues=dict(en=["and"], he=["והוא"])),
    dict(id="a2", en="A stone, an apple, a plane with its engines off: anything that isn't held up falls down.",
         he="אבן, תפוח, מטוס שהמנועים שלו כבו: כל מה שלא מחזיקים אותו נופל למטה.",
         cues=dict(en=["stone", "apple", "plane", "anything"], he=["אבן", "תפוח", "מטוס", "כל"])),
    dict(id="a3", en="And yet, right now, a space station is flying over our heads.", he="ובכל זאת, ממש עכשיו, תחנת חלל טסה מעל הראש שלנו.",
         cues=dict(en=["station"], he=["תחנת"])),
    dict(id="a4", en="More than four hundred tons of metal, the size of a football field.", he="יותר מ-400 טון של מתכת, בגודל של מגרש כדורגל.",
         say="יותר מארבע מאות טון של מתכת, בגודל של מגרש כדורגל.", cues=dict(en=["four", "football"], he=["מארבע", "מגרש"])),
    dict(id="a5", en="No engine holds it up, and nothing supports it from below.", he="שום מנוע לא מחזיק אותה למעלה, ושום דבר לא תומך בה מלמטה.",
         cues=dict(en=["No", "nothing"], he=["שום", "ושום"])),
    dict(id="a6", en="It has been up there since 1998, circling the whole Earth about every hour and a half.",
         he="היא שם מאז 1998, ומקיפה את כל כדור הארץ בערך בכל שעה וחצי.",
         say="היא שם מאז אלף תשע מאות תשעים ושמונה, ומקיפה את כל כדור הארץ בערך בכל שעה וחצי.",
         cues=dict(en=["since", "circling"], he=["מאז", "ומקיפה"])),
    dict(id="a7", en="So why doesn't it fall?", he="אז למה היא לא נופלת?", hold=1.4),
    # ---- B · The usual answer is wrong
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Most people would say: because there's no gravity in space.", he="רוב האנשים יענו: כי בחלל אין כבידה.",
         cues=dict(en=["because"], he=["כי"])),
    dict(id="b2", en="That's wrong.", he="זאת טעות.", hold=0.4),
    dict(id="b3", en="The station flies about four hundred kilometers up.", he="התחנה טסה בגובה של כ-400 קילומטר.",
         say="התחנה טסה בגובה של כארבע מאות קילומטר.", cues=dict(en=["four"], he=["כארבע"])),
    dict(id="b4", en="If the Earth were a basketball, that would be less than a centimeter above it.",
         he="אם כדור הארץ היה כדורסל, זה פחות מסנטימטר מעליו.", cues=dict(en=["basketball", "less"], he=["כדורסל", "פחות"])),
    dict(id="b5", en="So close that gravity up there is still almost ninety percent of what you feel right now.",
         he="כל כך קרוב, שהכבידה שם היא עדיין כמעט 90 אחוז ממה שאתם מרגישים עכשיו.",
         say="כל כך קרוב, שהכבידה שם היא עדיין כמעט תשעים אחוז ממה שאתם מרגישים עכשיו.",
         cues=dict(en=["gravity", "ninety"], he=["שהכבידה", "תשעים"])),
    dict(id="b6", en="Gravity is pulling the station down all the time. So why doesn't it come down?",
         he="הכבידה מושכת את התחנה למטה כל הזמן. אז למה היא לא יורדת?", cues=dict(en=["So"], he=["אז"]), hold=0.5),
    # ---- C · Newton's cannon: a fall that keeps missing
    dict(id="T2", dur=0.6),
    dict(id="c1", en="More than three hundred years ago, Isaac Newton imagined a cannon on top of a very high mountain, above the air.",
         he="לפני יותר מ-300 שנה, אייזק ניוטון דמיין תותח על הר גבוה מאוד, מעל האוויר.",
         say="לפני יותר משלוש מאות שנה, אייזק ניוטון דמיין תותח על הר גבוה מאוד, מעל האוויר.",
         cues=dict(en=["Isaac", "cannon"], he=["אייזק", "תותח"])),
    dict(id="c2", en="Fire it gently, and the ball curves down and hits the ground near the mountain.",
         he="יורים חלש, והכדור מתעקם למטה ופוגע בקרקע ליד ההר.", cues=dict(en=[0], he=[0])),
    dict(id="c3", en="Fire it faster, and it lands farther away, because while it falls, the ground curves away beneath it.",
         he="יורים מהר יותר, והוא נוחת רחוק יותר, כי בזמן שהוא נופל, הקרקע מתעקלת ומתרחקת ממנו.",
         cues=dict(en=[0, "because"], he=[0, "כי"])),
    dict(id="c4", en="Fire it fast enough, and the ground curves away exactly as fast as the ball falls.",
         he="יורים מהר מספיק, והקרקע מתעקלת בדיוק בקצב שבו הכדור נופל.", cues=dict(en=[0], he=[0])),
    dict(id="c5", en="Near the ground, anything falls almost five meters in its first second.",
         he="ליד הקרקע, כל גוף נופל כמעט חמישה מטרים בשנייה הראשונה.", cues=dict(en=["falls"], he=["נופל"])),
    dict(id="c6", en="And over almost eight kilometers, the curved Earth drops away by the same five meters.",
         he="ולאורך כמעט שמונה קילומטרים, פני כדור הארץ מתעקלים ויורדים באותם חמישה מטרים.",
         cues=dict(en=["eight", "drops"], he=["שמונה", "ויורדים"])),
    dict(id="c7", en="So a ball flying sideways at almost eight kilometers per second keeps falling, and never gets any closer to the ground.",
         he="לכן כדור שטס הצידה בכמעט שמונה קילומטרים בשנייה נופל כל הזמן, ואף פעם לא מתקרב לקרקע.",
         cues=dict(en=["keeps", "never"], he=["נופל", "ואף"])),
    dict(id="c8", en="It goes all the way around the Earth, and comes back to the mountain from the other side.",
         he="הוא מקיף את כל כדור הארץ, וחוזר אל ההר מהצד השני.", cues=dict(en=["comes"], he=["וחוזר"])),
    dict(id="c9", en="That's an orbit: a fall that keeps missing the Earth.", he="זה מסלול: נפילה שמחטיאה את כדור הארץ, שוב ושוב.",
         cues=dict(en=["orbit", "fall"], he=["מסלול", "נפילה"]), hold=0.5),
    dict(id="c10", en="And the space station is Newton's cannonball. It has been falling since 1998, and it keeps on missing.",
         he="ותחנת החלל היא כדור התותח של ניוטון. היא נופלת מאז 1998, וממשיכה להחטיא.",
         say="ותחנת החלל היא כדור התותח של ניוטון. היא נופלת מאז אלף תשע מאות תשעים ושמונה, וממשיכה להחטיא.",
         cues=dict(en=["space", "It"], he=["ותחנת", "נופלת"]), hold=0.6),
    # ---- D · Four steps: the chapter's topics
    dict(id="T3", dur=0.7),
    dict(id="d0", en="This answer opens new questions, and this chapter answers them in four steps.",
         he="התשובה הזאת פותחת שאלות חדשות, והפרק עונה עליהן בארבעה צעדים.", cues=dict(en=["four"], he=["בארבעה"])),
    dict(id="d1", en="First, a language for motion: vectors, velocity and acceleration, and why the station accelerates all the time, even when its speed stays the same.",
         he="הראשון: שפה לתיאור תנועה. וקטורים, מהירות ותאוצה, ולמה התחנה מאיצה כל הזמן, גם כשגודל המהירות שלה קבוע.",
         cues=dict(en=["vectors", "velocity", "acceleration", "why"], he=["וקטורים", "מהירות", "ותאוצה", "ולמה"])),
    dict(id="d2", en="Second, what changes motion: Newton's three laws. Without a force, the station would fly off in a straight line, and never come back.",
         he="השני: מה משנה תנועה. שלושת חוקי ניוטון. בלי כוח, התחנה הייתה ממשיכה בקו ישר, ולא חוזרת לעולם.",
         cues=dict(en=["Without", "straight"], he=["בלי", "בקו"])),
    dict(id="d3", en="Third, gravity: why a hammer and a feather, dropped on the Moon by an Apollo astronaut, hit the ground together.",
         he="השלישי: כבידה. למה פטיש ונוצה, שהפיל אסטרונאוט של אפולו על הירח, פגעו בקרקע יחד.",
         cues=dict(en=["hammer", "hit"], he=["פטיש", "פגעו"])),
    dict(id="d4", en="And why astronauts float, although gravity up there is almost full: they're falling together with their station.",
         he="ולמה אסטרונאוטים מרחפים, אף שהכבידה שם כמעט מלאה: הם נופלים יחד עם התחנה.",
         cues=dict(en=["float", "falling"], he=["מרחפים", "נופלים"])),
    dict(id="d5", en="Fourth, circular motion: how fast a satellite must fly at every height, and how long one lap takes.",
         he="הרביעי: תנועה מעגלית. באיזו מהירות לוויין חייב לטוס בכל גובה, וכמה זמן נמשכת הקפה.",
         say="הרביעי: תנועה מעגלית. באיזו מהירות לוויין חייב לטוס בכל גובה, וכמה זמן נמשכת הַקָּפָה.",
         cues=dict(en=["how", "how"], he=["באיזו", "וכמה"])),
    dict(id="d6", en="The higher the satellite, the slower it moves.", he="ככל שהלוויין גבוה יותר, הוא נע לאט יותר.",
         cues=dict(en=["slower"], he=["לאט"])),
    dict(id="d7", en="At 35,786 kilometers above the equator, one lap takes exactly as long as one turn of the Earth, so the satellite stays above the same spot.",
         he="בגובה 35,786 קילומטר מעל קו המשווה, הקפה נמשכת בדיוק כמו סיבוב של כדור הארץ, והלוויין נשאר מעל אותה נקודה.",
         say="בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר מעל קו המשווה, הַקָּפָה נמשכת בדיוק כמו סיבוב של כדור הארץ, והלוויין נשאר מעל אותה נקודה.",
         cues=dict(en=["one", "stays"], he=["הקפה", "והלוויין"]), hold=0.6),
    # ---- E · What you need, and what you'll be able to do
    dict(id="T4", dur=0.6),
    dict(id="e1", en="All you need is school math. Everything else, we'll build here, step by step.",
         he="כל מה שצריך זה חשבון של בית ספר. את כל השאר נבנה כאן, צעד אחר צעד.", cues=dict(en=["Everything"], he=["את"])),
    dict(id="e2", en="By the end of this chapter, you'll be able to explain to anyone why a satellite doesn't fall, and work out how fast it has to fly.",
         he="בסוף הפרק תוכלו להסביר לכל אחד למה לוויין לא נופל, ולחשב באיזו מהירות הוא חייב לטוס.",
         cues=dict(en=["explain", "work"], he=["להסביר", "ולחשב"])),
    dict(id="e3", en="Let's begin.", he="בואו נתחיל.", hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads the bare word הקפה as "ha-kafe" (the coffee), and the speech-to-text check cannot hear the
# difference (both are spelled the same). Rows with that word send it with niqqud in say: הַקָּפָה (hakafa, a lap).
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["a1", "a2", "a3", "a4", "a5", "a6", "a7"], "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C1": ["c1", "c2", "c3", "c4", "c5"], "C2": ["c6", "c7", "c8", "c9", "c10"],
           "D1": ["d0", "d1", "d2", "d3", "d4"], "D2": ["d5", "d6", "d7"], "E": ["e1", "e2", "e3"]},
    "he": {"A": ["a1", "a2", "a3", "a4", "a5", "a6", "a7"], "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C1": ["c1", "c2", "c3", "c4", "c5"], "C2": ["c6", "c7", "c8", "c9", "c10"],
           "D1": ["d0", "d1", "d2", "d3", "d4"], "D2b": ["d5", "d6", "d7"], "E": ["e1", "e2", "e3"]},
}
# he D2b (2026-12-09) replaces take D2, re-recorded with niqqud on הקפה (see NIQQUD).

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {
    "en": [("300", "three hundred"), ("thirty-five thousand seven hundred eighty-six", "35,786")],
    "he": [("מ-400", "מארבע מאות"), ("מ-300", "משלוש מאות"), ("לווין", "לוויין")],
}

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
