"""Apollo chapter 5 opening video, "Why does an orbit not stay where it was put?" (2026-12-09): the narration, one row
per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/opening.script.md). Row format as in ch01_t4_script.py
(both languages) and ch04_t2_script.py (niqqud):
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
Numbers follow the chapter's opening and topics (R = 6,371 km, GM = 398,600.4418 km^3/s^2): in February 2022, 49
satellites were launched to about 210 km; a storm from the Sun the next day raised the drag by tens of percent and 38
of them burned up within days; the space station (420 km) loses about 70 m of altitude a day, 2 km a month; its orbit
plane turns about 5 degrees a day (4.95), a full turn in 73 days; a geostationary satellite burns fuel every year to
stay in place (about 46 m/s a year north-south). The chapter's six questions are the questions of its six topics.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    # ---- A · The hook: 38 satellites lost with nothing broken
    dict(id="s1", en="In February twenty twenty-two, forty-nine satellites were launched to a very low orbit, about two hundred ten kilometers up.",
         he="בפברואר 2022 שוגרו 49 לוויינים למסלול נמוך מאוד, כ-210 ק״מ מעל הקרקע.",
         say="בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים למסלול נמוך מאוד, כמאתיים ועשרה קילומטר מעל הקרקע.",
         cues=dict(en=["forty-nine", "two"], he=["ארבעים", "כמאתיים"]), hold=0.3),
    dict(id="a1", en="A day later, a storm from the Sun hit the Earth. The thin air up there heated and swelled.",
         he="יום אחרי השיגור פגעה בכדור הארץ סערה מהשמש. האוויר הדליל שבגובה הזה התחמם והתנפח.",
         cues=dict(en=["storm", "heated"], he=["סערה", "התחמם"])),
    dict(id="a2", en="The drag on the satellites jumped by tens of percent. Thirty-eight couldn't climb out, and burned up in the atmosphere within days.",
         he="ההתנגדות שהלוויינים הרגישו קפצה בעשרות אחוזים. 38 מהם לא הצליחו לטפס משם, ונשרפו באטמוספרה בתוך ימים.",
         say="ההתנגדות שהלוויינים הרגישו קפצה בעשרות אחוזים. שלושים ושמונה מהם לא הצליחו לטפס מִשָּׁם, ונשרפו בָּאַטְמוֹסְפֵרָה בתוך ימים.",
         cues=dict(en=["jumped", "Thirty-eight", "burned"], he=["קפצה", "שלושים", "ונשרפו"])),
    dict(id="a3", en="Nobody shot at them, and nothing on board broke. Their orbit just didn't stay as planned.",
         he="אף אחד לא ירה עליהם, ושום דבר לא התקלקל בהם. המסלול שלהם פשוט לא נשאר כמו שתכננו אותו.",
         say="אף אחד לא יָרָה עליהם, ושום דבר לא התקלקל בהם. המסלול שלהם פשוט לא נשאר כמו שתכננו אותו.",
         cues=dict(en=["shot", "broke", "orbit"], he=["ירה", "התקלקל", "המסלול"]), hold=0.8),
    # ---- B · An orbit is not a rail
    dict(id="T1", dur=0.6),
    dict(id="b1", en="So far we've drawn an orbit as a rail: six numbers, one ellipse, and a satellite that repeats it forever.",
         he="עד עכשיו ציירנו מסלול כמו מסילה: שישה מספרים, אליפסה אחת, ולוויין שחוזר עליה לנצח.",
         say="עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח.",
         cues=dict(en=["rail", "six", "ellipse", "repeats"], he=["מסילה", "מספרים", "אליפסה", "שחוזר"])),
    dict(id="b2", en="That holds only if the Earth is a perfect sphere, with not a wisp of air around it, and no Sun or Moon in the sky.",
         he="זה נכון רק אם כדור הארץ הוא כדור מושלם, אם אין סביבו טיפת אוויר, ואם אין בשמיים שמש וירח.",
         say="זה נכון רק אִם כדור הארץ הוא כדור מושלם, אִם אין סביבו טיפת אוויר, וְאִם אין בשמיים שמש וירח.",
         cues=dict(en=["sphere", "air", "Sun"], he=["מושלם", "אוויר", "שמש"])),
    dict(id="b3", en="In reality none of that holds. The Earth is flattened, the atmosphere reaches far higher than it seems, and the Moon and the Sun pull too.",
         he="במציאות שום דבר מזה לא מתקיים. כדור הארץ פחוס, האטמוספרה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם.",
         say="במציאות שום דבר מזה לא מתקיים. כדור הארץ פָּחוּס, הָאַטְמוֹסְפֵרָה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם.",
         cues=dict(en=["flattened", "atmosphere", "Moon"], he=["פחוס", "האטמוספרה", "והירח"])),
    dict(id="b4", en="Each one changes the orbit a little, all the time. And a little, all the time, adds up.",
         he="כל אחד מהם משנה את המסלול קצת, כל הזמן. וקצת, כל הזמן, מצטבר.",
         say="כל אחד מהם מְשַׁנֶּה את המסלול קצת, כל הזמן. וקצת, כל הזמן, מצטבר.",
         cues=dict(en=["little", "adds"], he=["קצת", "מצטבר"]), hold=0.5),
    # ---- C · Three examples and the question
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Three examples. The space station, four hundred twenty kilometers up, loses about seventy meters of altitude a day: two kilometers a month.",
         he="הנה שלוש דוגמאות. תחנת החלל, 420 ק״מ מעלינו, מאבדת כ-70 מטר של גובה בכל יום: שני קילומטרים בחודש.",
         say="הנה שלוש דוגמאות. תחנת החלל, ארבע מאות ועשרים קילומטר מעלינו, מאבדת כשבעים מטר של גּוֹבַהּ בכל יום: שְׁנֵי קילומטרים בחודש.",
         cues=dict(en=["loses", "two"], he=["מאבדת", "שני"])),
    dict(id="c2", en="And that's not all: its orbit plane turns about five degrees a day, a full turn in seventy-three days.",
         he="וזה לא הכול: מישור המסלול שלה מסתובב כ-5° בכל יום, ומשלים סיבוב שלם ב-73 ימים.",
         say="וזה לא הכול: מישור המסלול שלה מסתובב כחמש מעלות בכל יום, ומשלים סיבוב שָׁלֵם בשבעים ושלושה ימים.",
         cues=dict(en=["five", "full"], he=["כחמש", "שלם"])),
    dict(id="c3", en="And a geostationary communications satellite, the one your rooftop dish points at, burns fuel every year just to stay in place.",
         he="ולוויין תקשורת גאוסטציונרי, זה שהצלחת על הגג פונה אליו, שורף דלק בכל שנה רק כדי להישאר במקום.",
         say="ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום.",
         cues=dict(en=["dish", "fuel"], he=["שהצלחת", "דלק"])),
    dict(id="c4", en="Who is moving these orbits? And what does it cost to put them back?",
         he="מי מזיז את המסלולים האלה? וכמה עולה להחזיר אותם למקום?",
         say="מי מזיז את המסלולים האלה? וכמה עוֹלֶה להחזיר אותם למקום?",
         cues=dict(en=["Who", "what"], he=["מזיז", "וכמה"]), hold=0.8),
    # ---- D · The chapter's six questions
    dict(id="T3", dur=0.6),
    dict(id="d1", en="These small forces are called orbital perturbations.",
         he="לכוחות הקטנים האלה קוראים הפרעות מסלול.",
         cues=dict(en=["perturbations"], he=["הפרעות"])),
    dict(id="d2", en="We'll take them one by one: what each does to the orbit, how fast, and at which altitude.",
         he="בפרק הזה נעבור עליהן אחת אחת: מה כל אחת עושה למסלול, כמה מהר, ובאיזה גובה היא חשובה.",
         say="בפרק הזה נעבור עליהן אחת אחת: מה כל אחת עושה למסלול, כמה מהר, ובאיזה גּוֹבַהּ היא חשובה.",
         cues=dict(en=["does", "fast", "altitude"], he=["עושה", "מהר", "גובה"])),
    dict(id="d3", en="We'll ask six questions. First: who turns the orbit's plane?",
         he="נשאל שש שאלות. הראשונה: מי מסובב את מישור המסלול?",
         say="נשאל שש שאלות. הראשונה: מי מְסוֹבֵב את מישור המסלול?",
         cues=dict(en=["First"], he=["הראשונה"])),
    dict(id="d4", en="What else changes in the orbit, and who's responsible at each altitude?",
         he="מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?",
         say="מה עוד מִשְׁתַּנֶּה במסלול, ומי אחראי לזה בכל גּוֹבַהּ?"),
    dict(id="d5", en="Why does a low satellite lose altitude, and when does it fall?",
         he="למה לוויין נמוך מאבד גובה, ומתי הוא נופל?",
         say="למה לוויין נמוך מאבד גּוֹבַהּ, ומתי הוא נופל?"),
    dict(id="d6", en="How do you move a satellite from orbit to orbit, and what does it cost?",
         he="איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?",
         say="איך מעבירים לוויין ממסלול למסלול, וכמה זה עוֹלֶה?"),
    dict(id="d7", en="How much fuel does staying in place take, and what do you do when it runs out?",
         he="כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?",
         say="כמה דֶּלֶק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?"),
    dict(id="d8", en="The last turns the story around: how do you make perturbations work for you?",
         he="והאחרונה הופכת את הסיפור: איך גורמים להפרעות לעבוד בשבילנו?",
         cues=dict(en=["around"], he=["הופכת"]), hold=0.5),
    # ---- E · What you will be able to do; into topic 1
    dict(id="T4", dur=0.6),
    dict(id="e1", en="By the end you'll be able to work out how many degrees a day an orbit's plane turns, and estimate how long a low satellite stays up.",
         he="בסוף הפרק תדעו לחשב בכמה מעלות ביום מסתובב מישור של מסלול, ולהעריך כמה זמן לוויין נמוך יישאר למעלה.",
         cues=dict(en=["degrees", "long"], he=["מעלות", "זמן"])),
    dict(id="e2", en="You'll plan a transfer between two orbits, and explain why a small change of inclination costs so much.",
         he="תדעו לתכנן מעבר בין שני מסלולים, ולהסביר למה שינוי קטן בנטייה יקר כל כך.",
         say="תדעו לתכנן מַעֲבָר בין שְׁנֵי מסלולים, ולהסביר למה שינוי קטן בנטייה יקר כל כך.",
         cues=dict(en=["transfer", "inclination"], he=["מעבר", "בנטייה"])),
    dict(id="e3", en="You'll know what is required of a satellite at the end of its life, and how to choose an orbit the perturbations keep for you.",
         he="תדעו לומר מה נדרש מלוויין בסוף חייו, ואיך בוחרים מסלול שההפרעות שומרות עליו.",
         cues=dict(en=["life", "keep"], he=["חייו", "שומרות"])),
    dict(id="e4", en="And at the end you'll write a life plan for one satellite: from its first orbit to its disposal.",
         he="ובסוף תכתבו תוכנית חיים ללוויין אחד: מהמסלול הראשון ועד הפינוי.",
         cues=dict(en=["disposal"], he=["הפינוי"])),
    dict(id="e5", en="It all rests on what you already know: orbital velocity, the six elements, the ground track, and last chapter's orbits.",
         he="הכול נשען על מה שכבר למדתם: מהירות מסלולית, ששת האלמנטים, עקבת קרקע, והמסלולים של הפרק הקודם.",
         say="הכול נשען על מה שכבר למדתם: מהירות מסלולית, שֵׁשֶׁת האלמנטים, עִקְבַת קרקע, והמסלולים של הפרק הקודם.",
         cues=dict(en=["velocity", "six", "ground", "orbits"], he=["מהירות", "ששת", "עקבת", "והמסלולים"])),
    dict(id="e6", en="The course book's formulas come with a worked example, and the heavier math waits on the side, for those who want it.",
         he="הנוסחאות של ספר הקורס מופיעות עם דוגמה פתורה, והחישובים הכבדים מחכים בצד, למי שרוצה.",
         say="הנוסחאות של סֵפֶר הקורס מופיעות עם דוגמה פתורה, והחישובים הכבדים מחכים בצד, למי שרוצה.",
         cues=dict(en=["formulas", "heavier"], he=["הנוסחאות", "הכבדים"])),
    dict(id="e7", en="We start with an old debt: who turns the plane of the space station's orbit? The answer is in the shape of the Earth.",
         he="מתחילים מחוב ישן: מי מסובב את המישור של תחנת החלל? התשובה נמצאת בצורה של כדור הארץ.",
         say="מתחילים מחוב ישן: מי מְסוֹבֵב את המישור של תחנת החלל? התשובה נמצאת בצורה של כדור הארץ.",
         cues=dict(en=["turns", "shape"], he=["מסובב", "בצורה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"],
           "E1": ["e1", "e2", "e3", "e4"],
           "E2": ["e5", "e6", "e7"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"],
           "E1": ["e1", "e2", "e3", "e4"],
           "E2": ["e5", "e6", "e7"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "שׁוּגְּרוּ", "passive form: shugru (were launched); the bare word can be read shigru (they launched)", "shugru"),
    ("a2", "מִשָּׁם", "homograph: mi-sham (from there) vs mi-shem (from the name of)", "mi-sham"),
    ("a2", "בָּאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ba-atmosfera"),
    ("a3", "יָרָה", "homograph: yara (he fired) vs yore / yira", "yara"),
    ("b1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b1", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("b1", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("b1", "לָנֶצַח", "homograph: la-netsach (forever) vs le-natse'ach (to win)", "la-netsach"),
    ("b2", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b2", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b2", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("b3", "פָּחוּס", "rare word: pachus (flattened)", "pachus"),
    ("b3", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("b4", "מְשַׁנֶּה", "homograph: meshane (changes, verb) vs mishna / mishne", "meshane"),
    ("c1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("c2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("c3", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c3", "שֶׁהַצַּלַּחַת", "homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded)", "she-ha-tsalachat"),
    ("c3", "פּוֹנָה", "gender homograph: pona (faces, feminine) vs pone", "pona"),
    ("c3", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("c4", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("d2", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("d3", "מְסוֹבֵב", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovev"),
    ("d4", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("d4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("d5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("d6", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("d7", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("e2", "מַעֲבָר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond)", "ma'avar"),
    ("e2", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("e5", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("e5", "עִקְבַת", "construct state of ikva (ground track of)", "ikvat"),
    ("e6", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (he counted)", "sefer"),
    ("e7", "מְסוֹבֵב", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovev"),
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
