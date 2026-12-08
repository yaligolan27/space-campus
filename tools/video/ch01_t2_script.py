"""Apollo chapter 1, topic 2 summary video, "Forces and Newton's laws" (2026-12-08): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch01_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/01-orbital-mechanics/videos/t2.script.md). Row format as in ch01_opening_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads (say for Hebrew), each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order.
Numbers follow topic 2 of the chapter: 1 N is about a small apple pressing on the hand; two forces of 40 N give 80, 57 or
0 N; Voyager 1 (launched 1977, about 17 km/s, one light-day from the Earth in November 2026); Dawn's ion engine, 91 mN
(a sheet of paper on the hand) on 1,218 kg -> 0.000075 m/s^2, more than 4 days from 0 to 100 km/h; the first stage of
Falcon 9, more than 2.5 t of gas a second, about 7,600,000 N; a person of 80 kg weighs 785 N on the Earth, 130 N on the Moon.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the second topic: what makes motion change?",
         he="סיכום קצר של הנושא השני: מה גורם לתנועה להשתנות?", hold=0.3),
    # ---- A · Force and net force
    dict(id="a1", en="A force is a push or a pull of one body on another, and it can change that body's motion.",
         he="כוח הוא דחיפה או משיכה של גוף אחד על גוף אחר, והוא יכול לשנות את התנועה שלו.",
         cues=dict(en=["push", "pull", "change"], he=["דחיפה", "משיכה", "לשנות"])),
    dict(id="a2", en="It has a size and a direction, so it's a vector, measured in newtons. One newton is about a small apple on your hand.",
         he="יש לו גודל וכיוון, ולכן הוא וקטור, ומודדים אותו בניוטון. ניוטון אחד הוא בערך תפוח קטן שמונח על כף היד.",
         cues=dict(en=["vector", "newtons", "apple"], he=["וקטור", "בניוטון", "תפוח"]), hold=0.3),
    dict(id="a3", en="When several forces act on one body, it responds only to their sum: the net force.",
         he="כשכמה כוחות פועלים על אותו גוף, הוא מגיב רק לסכום שלהם: הכוח השקול.",
         cues=dict(en=["several", "sum"], he=["כוחות", "לסכום"])),
    dict(id="a4", en="Two forces of forty newtons can add up to eighty, fifty-seven, or zero, depending on their directions.",
         he="שני כוחות של 40 ניוטון יכולים לתת שקול של 80, של 57 או של אפס, לפי הכיוונים.",
         say="שני כוחות של ארבעים ניוטון יכולים לתת שקול של שמונים, של חמישים ושבעה או של אפס, לפי הכיוונים.",
         cues=dict(en=["eighty", "fifty-seven", "zero"], he=["שמונים", "חמישים", "אפס"]), hold=0.3),
    dict(id="a5", en="With a net force of zero, the forces are balanced.",
         he="כשהשקול אפס, הכוחות מאוזנים.",
         cues=dict(en=["balanced"], he=["מאוזנים"]), hold=0.6),
    # ---- B · The first law: inertia
    dict(id="T1", dur=0.6),
    dict(id="b1", en="And when the net force is zero? Everyday experience says a body stops.",
         he="ומה קורה כשהשקול אפס? הניסיון היומיומי אומר שהגוף נעצר.",
         cues=dict(en=["Everyday"], he=["הניסיון"])),
    dict(id="b2", en="Give a puck the same push on smoother and smoother surfaces, and it slides farther each time.",
         he="תנו לדיסקית אותה דחיפה על משטחים חלקים יותר ויותר, והיא מחליקה רחוק יותר בכל פעם.",
         cues=dict(en=["smoother", "farther"], he=["חלקים", "רחוק"])),
    dict(id="b3", en="With no friction, its speed never drops. Galileo's point: what stops a sliding body is a force, friction.",
         he="בלי חיכוך, המהירות שלה לא יורדת. הטיעון של גלילאו: מה שעוצר גוף מחליק הוא כוח, החיכוך.",
         cues=dict(en=["no", "Galileo's", "force"], he=["בלי", "גלילאו", "כוח"]), hold=0.3),
    dict(id="b4", en="Newton made it his first law, the law of inertia: with zero net force, a body keeps moving in a straight line at a constant speed.",
         he="ניוטון קבע זאת כחוק הראשון שלו, חוק ההתמדה: כשהשקול אפס, גוף ממשיך לנוע בקו ישר ובמהירות קבועה.",
         cues=dict(en=["inertia", "straight"], he=["ההתמדה", "בקו"])),
    dict(id="b5", en="A force isn't needed to keep moving. It's needed to change the motion.",
         he="כוח לא נדרש כדי לנוע. הוא נדרש כדי לשנות את התנועה.",
         cues=dict(en=["change"], he=["לשנות"]), hold=0.5),
    dict(id="b6", en="Voyager 1, launched in 1977, hasn't been pushed by an engine for over forty years, and still flies at about seventeen kilometers per second.",
         he="וויאג׳ר 1 שוגרה ב-1977, ויותר מארבעים שנה שום מנוע לא דוחף אותה, אבל היא עדיין טסה במהירות של כ-17 ק״מ בשנייה.",
         say="וויאג׳ר אחת שוגרה באלף תשע מאות שבעים ושבע, ויותר מארבעים שנה שום מנוע לא דוחף אותה, אבל היא עדיין טסה במהירות של בערך שבעה עשר קילומטר בשנייה.",
         cues=dict(en=["engine", "flies"], he=["מנוע", "טסה"])),
    dict(id="b7", en="In November 2026 it reached one light-day from the Earth.",
         he="בנובמבר 2026 היא הגיעה למרחק של יום אור אחד מכדור הארץ.",
         say="בנובמבר אלפיים עשרים ושש היא הגיעה למרחק של יום אור אחד מכדור הארץ.",
         cues=dict(en=["light-day"], he=["יום"]), hold=1.2),
    # ---- C · The second law: force, mass and acceleration
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The second law says how much the motion changes: the net force equals mass times acceleration.",
         he="החוק השני אומר בכמה התנועה משתנה: הכוח השקול שווה למסה כפול התאוצה.",
         cues=dict(en=["equals"], he=["שווה"]), hold=0.3),
    dict(id="c2", en="Double the force, and the acceleration doubles. Double the mass, and it halves.",
         he="כוח כפול נותן תאוצה כפולה. מסה כפולה, והתאוצה יורדת לחצי.",
         cues=dict(en=["acceleration", "mass"], he=["תאוצה", "מסה"])),
    dict(id="c3", en="And the acceleration always points along the net force.",
         he="והתאוצה תמיד בכיוון של הכוח השקול.",
         cues=dict(en=["along"], he=["בכיוון"]), hold=0.4),
    dict(id="c4", en="The Dawn probe's ion engine pushed with ninety-one thousandths of a newton, about a sheet of paper resting on your hand.",
         he="מנוע היונים של הגשושית Dawn דחף בכוח של 91 אלפיות ניוטון, בערך דף נייר שמונח על כף היד.",
         say="מנוע היונים של הגשושית דון דחף בכוח של תשעים ואחת אלפיות ניוטון, בערך דף נייר שמונח על כף היד.",
         cues=dict(en=["ninety-one", "sheet"], he=["תשעים", "דף"])),
    dict(id="c5", en="On a spacecraft of over a ton, that's more than four days from zero to a hundred kilometers per hour, but it kept pushing for years.",
         he="על חללית של יותר מטון, זה יותר מארבעה ימים מאפס ל-100 קמ״ש, אבל הוא המשיך לדחוף שנים.",
         say="על חללית של יותר מטון, זה יותר מארבעה ימים מאפס למאה קילומטר לשעה, אבל הוא המשיך לדחוף שנים.",
         cues=dict(en=["four", "years"], he=["מארבעה", "שנים"]), hold=0.6),
    # ---- D · The third law: action and reaction
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The third law: forces come in pairs. An astronaut pushes a tool bag away, and the bag pushes back just as hard, the opposite way.",
         he="החוק השלישי: כוחות באים בזוגות. אסטרונאוט דוחף תיק כלים, והתיק דוחף אותו בחזרה באותה עוצמה, בכיוון ההפוך.",
         cues=dict(en=["astronaut", "pushes", "back"], he=["אסטרונאוט", "דוחף", "בחזרה"]), hold=0.3),
    dict(id="d2", en="Equal forces, different results: the light bag flies off fast, and the heavy astronaut drifts back slowly.",
         he="כוחות שווים, תוצאות שונות: התיק הקל עף מהר, והאסטרונאוט הכבד נסחף לאחור לאט.",
         cues=dict(en=["light", "heavy"], he=["הקל", "הכבד"])),
    dict(id="d3", en="They don't cancel out, because they act on two different bodies.",
         he="הם לא מבטלים זה את זה, כי הם פועלים על שני גופים שונים.",
         cues=dict(en=["two"], he=["שני"]), hold=0.4),
    dict(id="d4", en="That's how a rocket works: it throws gas backward, and the gas pushes it forward. So it works in a vacuum, too.",
         he="כך עובד מנוע רקטי: הוא זורק גז לאחור, והגז דוחף אותו קדימה. לכן הוא פועל גם בריק.",
         cues=dict(en=["gas", "forward", "vacuum"], he=["גז", "קדימה", "בריק"])),
    dict(id="d5", en="A Falcon 9's first stage throws out over two and a half tons of gas a second, and gets pushed with about seven point six million newtons.",
         he="השלב הראשון של Falcon 9 זורק בכל שנייה יותר משני טונות וחצי של גז, ונדחף בכוח של כ-7.6 מיליון ניוטון.",
         say="השלב הראשון של פלקון תשע זורק בכל שנייה יותר משני טונות וחצי של גז, ונדחף בכוח של בערך שבעה נקודה שש מיליון ניוטון.",
         cues=dict(en=["two", "seven"], he=["משני", "שבעה"]), hold=0.6),
    # ---- E · Mass and weight, three things to take away, and the question that leads to topic 3
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Last, mass and weight. Mass is how much matter a body has, and how hard it is to change its motion: the same everywhere.",
         he="ולבסוף, מסה ומשקל. מסה היא כמות החומר בגוף, ועד כמה קשה לשנות את התנועה שלו: זהה בכל מקום.",
         cues=dict(en=["matter", "same"], he=["כמות", "זהה"])),
    dict(id="e2", en="Weight is the pull of gravity on it, mass times g: eighty kilograms weighs seven hundred eighty-five newtons on the Earth, a hundred thirty on the Moon.",
         he="משקל הוא כוח הכבידה שפועל עליו, מסה כפול g: שמונים ק״ג שוקלים 785 ניוטון על כדור הארץ, ו-130 על הירח.",
         say="משקל הוא כוח הכבידה שפועל עליו, מסה כפול ג׳י: שמונים קילוגרם שוקלים שבע מאות שמונים וחמישה ניוטון על כדור הארץ, ומאה שלושים על הירח.",
         cues=dict(en=["times", "eighty", "Moon"], he=["כפול", "שמונים", "הירח"]), hold=0.6),
    dict(id="e3", en="Three things to take away from this topic.", he="שלושה דברים לקחת מהנושא."),
    dict(id="e4", en="A body responds to the net force, and with zero net force its velocity doesn't change.",
         he="גוף מגיב לכוח השקול, וכשהשקול אפס, המהירות שלו לא משתנה."),
    dict(id="e5", en="The net force is mass times acceleration, along the force.",
         he="הכוח השקול הוא מסה כפול תאוצה, בכיוון הכוח."),
    dict(id="e6", en="Forces come in equal and opposite pairs, on two different bodies. And mass stays the same, while weight changes.",
         he="כוחות באים בזוגות שווים והפוכים, על שני גופים שונים. והמסה קבועה, אבל המשקל משתנה.", hold=0.4),
    dict(id="e7", en="Back to the station: it accelerates toward the Earth, so a net force acts on it, yet nothing touches it. What is pulling it? That's the next topic: gravity.",
         he="ובחזרה לתחנה: היא מאיצה לעבר כדור הארץ, ולכן פועל עליה כוח שקול, אבל שום דבר לא נוגע בה. מה מושך אותה? זה הנושא הבא: הכבידה.",
         cues=dict(en=["nothing", "What", "next"], he=["שום", "מה", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"], "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5"], "D": ["d1", "d2", "d3", "d4", "d5"], "E": ["e1", "e2", "e3", "e4", "e5", "e6", "e7"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"], "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5"], "D": ["d1", "d2", "d3", "d4", "d5"], "E": ["e1", "e2", "e3", "e4", "e5", "e6", "e7"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [("40", "forty"), ("17", "seventeen"), ("light day", "light-day")],
            "he": [("ויאג'ר", "וויאג׳ר"), ("שבע עשר", "שבעה עשר"), ("g", "ג׳י")]}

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
