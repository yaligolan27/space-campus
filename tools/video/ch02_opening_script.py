"""Apollo chapter 2 opening video, "Six numbers" (2026-12-09), English and Hebrew: the narration, one row per change on
screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/opening.script.md). Row format as in ch01_t4_script.py:
  en       the English narration, word for word what the voice reads: numbers as they are spoken, units spelled out,
           Greek letters as words. It is never shown: the caption is the Hebrew line in both versions
  he       the Hebrew narration, which is also the caption in both versions
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), symbols and acronyms as they are spoken, and niqqud on the words listed in MARKED
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; turned into indices below,
           counted in the text the voice reads, each cue searched after the previous one (niqqud is ignored). en and he
           hold the same number of cues in the same order: cue k is the same picture change in both languages
TAKES lists, per language, which rows each narration take holds, in spoken order (the same grouping in both).
Storyboard for the producer: courses/apollo/chapters/02-orbital-elements/videos/plan.md (its last section, "English
version", lists the English terms of the narration).
The video is a hook and a promise, not a summary: it shows the six numbers of a real element set (the second line of the
NOAA 14 example of the CelesTrak format documentation: 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747) and
promises that by the end of the chapter every one of them is a picture. It does not answer the prediction questions of
the topics (what a push does to a circular orbit, where the satellite is fastest, how many planes share one inclination).
Numbers follow the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): the circular orbit at 420 km,
7.66 km/s, one lap in 92.8 min ("about an hour and a half"); Kepler's laws date from 1609 and 1619 ("more than 400
years ago").
"""

ROWS = [
    # ---- A · A line of six numbers
    dict(id="S0", dur=1.2),
    dict(id="s1", en="Here's one line, from a file describing a weather satellite.",
         he="הנה שורה אחת, מתוך קובץ שמתאר לוויין מזג אוויר.", cues=dict(en=["line"], he=["שורה"])),
    dict(id="a1", en="Six numbers, without one word of explanation.",
         he="שישה מספרים, בלי מילה אחת של הסבר.", hold=0.3),
    dict(id="a1b", en="To an untrained eye, it's just a row of digits.",
         he="בעין לא מאומנת, זו סתם שורה של ספרות.", say="בעין לא מאומנת, זו סתם שורה של סְפָרוֹת."),
    dict(id="a2", en="Whoever can read them sees a whole orbit: how big it is, how round, how tilted, which way it faces in space, and where the satellite was when the line was written.",
         he="מי שיודע לקרוא אותם רואה מסלול שלם: כמה הוא גדול, כמה הוא עגול, איך הוא נטוי, לאן הוא פונה בחלל, ואיפה היה הלוויין ברגע שהשורה נכתבה.",
         say="מי שיודע לקרוא אותם רואה מסלול שָׁלֵם: כמה הוא גדול, כמה הוא עגול, איך הוא נטוי, לאן הוא פּוֹנֶה בחלל, ואיפה היה הלוויין ברגע שהשורה נכתבה.",
         cues=dict(en=["big", "round", "tilted", "which", "where"], he=["גדול", "עגול", "נטוי", "לאן", "ואיפה"]), hold=0.3),
    dict(id="a3", en="Lines like this are published every day, for tens of thousands of objects orbiting the Earth: active satellites, dead satellites, and debris.",
         he="שורות כאלה מתפרסמות כל יום, לעשרות אלפי עצמים שמקיפים את כדור הארץ: לוויינים פעילים, לוויינים שסיימו את חייהם, ושברים.",
         say="שורות כאלה מתפרסמות כל יום, לעשרות אלפי עֲצָמִים שמקיפים את כדור הארץ: לוויינים פעילים, לוויינים שסיימו את חייהם, ושברים.",
         cues=dict(en=["tens", "active", "debris"], he=["לעשרות", "פעילים", "ושברים"])),
    dict(id="a4", en="Every tracking program starts from them, and this is the language professionals use to describe an orbit.",
         he="כל תוכנת מעקב מתחילה מהן, וזו השפה שבה מתארים מסלול בשיחה מקצועית.",
         say="כל תּוֹכְנַת מעקב מתחילה מהן, וזו השפה שֶׁבָּהּ מתארים מסלול בשיחה מקצועית.", cues=dict(en=["language"], he=["השפה"])),
    dict(id="a5", en="So how do you describe a whole orbit in six numbers?",
         he="אז איך מתארים מסלול שלם בשישה מספרים?", say="אז איך מתארים מסלול שָׁלֵם בשישה מספרים?", hold=1.4),
    # ---- B · From the circle of chapter 1 to the first question
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Last chapter, we reached the simplest orbit: a circle.",
         he="בפרק הקודם הגענו למסלול הפשוט ביותר: מעגל.", cues=dict(en=["circle"], he=["מעגל"])),
    dict(id="b2", en="One number, the height, determined everything: the speed, and the time of one lap.",
         he="מספר אחד, הגובה, קבע בו הכול: את המהירות, ואת הזמן של הקפה אחת.",
         say="מספר אחד, הגובה, קָבַע בו הכול: את המהירות, ואת הזמן של הַקָּפָה אחת.",
         cues=dict(en=["height", "speed", "time"], he=["הגובה", "המהירות", "הזמן"])),
    dict(id="b3", en="At four hundred twenty kilometers, for example: seven point six six kilometers per second, and a lap in about an hour and a half.",
         he="בגובה 420 ק״מ, למשל: 7.66 ק״מ בשנייה, והקפה בכשעה וחצי.",
         say="בגובה ארבע מאות ועשרים קילומטר, למשל: שבע נקודה שישים ושש קילומטר בשנייה, וְהַקָּפָה בכשעה וחצי.",
         cues=dict(en=["seven", "lap"], he=["שבע", "והקפה"]), hold=0.3),
    dict(id="b4", en="But a circle needs an exact speed, in an exact direction. A real orbit is never a perfect circle.",
         he="אבל מעגל דורש מהירות מדויקת, בכיוון מדויק. מסלול אמיתי אף פעם אינו מעגל מושלם.",
         cues=dict(en=["exact", "real"], he=["מדויקת", "אמיתי"])),
    dict(id="b5", en="So what happens to a satellite moving a little too fast?",
         he="אז מה קורה ללוויין שנע קצת מהר מדי?",
         say="אז מה קורה ללוויין שנע קצת מהר מִדַּי?", cues=dict(en=["too"], he=["מהר"])),
    dict(id="b6", en="Does it move to a higher circle? Spiral away? Or something else?",
         he="הוא עובר למעגל גבוה יותר? מתרחק בספירלה? או משהו אחר?",
         say="הוא עובר למעגל גבוה יותר? מתרחק בִּסְפִּירָלָה? או משהו אַחֵר?",
         cues=dict(en=["higher", "Spiral", "something"], he=["למעגל", "בספירלה", "משהו"]), hold=0.6),
    dict(id="b7", en="That's the chapter's first question. Its answer gives us two numbers: one for the orbit's size, and one for its shape.",
         he="זו השאלה הראשונה של הפרק. מהתשובה נקבל שני מספרים: אחד לגודל של המסלול, ואחד לצורה שלו.",
         cues=dict(en=["size", "shape"], he=["לגודל", "לצורה"]), hold=0.4),
    # ---- C · How the satellite moves: Kepler
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Then we'll ask how the satellite moves along its orbit: where it's fast, where it's slow, and how long a lap takes.",
         he="אחר כך נשאל איך הלוויין נע לאורך המסלול: איפה הוא מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה.",
         say="אחר כך נשאל איך הלוויין נע לאורך המסלול: איפה הוא מהיר, איפה הוא איטי, וכמה זמן נמשכת הַקָּפָה.",
         cues=dict(en=["fast", "slow", "how"], he=["מהיר", "איטי", "וכמה"])),
    dict(id="c2", en="The answers were found by Johannes Kepler, more than four hundred years ago.",
         he="את התשובות מצא יוהנס קפלר, לפני יותר מ-400 שנה.",
         say="את התשובות מצא יוֹהָנֶס קֶפְּלֶר, לפני יותר מארבע מאות שנה.", cues=dict(en=["Kepler", "four"], he=["קפלר", "מארבע"])),
    dict(id="c3", en="He studied planets, not satellites. But exactly the same laws describe every satellite that orbits the Earth.",
         he="הוא חקר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ.",
         say="הוא חָקַר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ.",
         cues=dict(en=["planets", "But"], he=["כוכבי", "אבל"]), hold=0.4),
    dict(id="c4", en="Along the way, a riddle. Two orbits of the same length, end to end: one round, one long and narrow.",
         he="ובדרך נפגוש חידה. שני מסלולים באותו אורך מקצה לקצה: אחד עגול, ואחד מוארך וצר.",
         cues=dict(en=["round", "long"], he=["עגול", "מוארך"])),
    dict(id="c5", en="Two satellites set off together. Which one finishes its lap first?",
         he="שני לוויינים יוצאים יחד. מי מהם ישלים הקפה ראשון?",
         say="שני לוויינים יוצאים יחד. מי מהם ישלים הַקָּפָה ראשון?", cues=dict(en=["set", "Which"], he=["יוצאים", "מי"]), hold=0.6),
    # ---- D · Off the page: the plane in space, and the last two numbers
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Then we'll leave the page. An orbit isn't drawn on paper: it lies in space, around a turning ball.",
         he="ואז נצא מהדף. מסלול לא מצויר על נייר: הוא מונח במרחב, סביב כדור שמסתובב.",
         cues=dict(en=["page", "space", "turning"], he=["מהדף", "במרחב", "שמסתובב"])),
    dict(id="d2", en="Two more numbers will say how its plane is tilted, and which way it faces.",
         he="שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פונה.",
         say="שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פּוֹנֶה.", cues=dict(en=["tilted", "which"], he=["נטוי", "ולאן"])),
    dict(id="d3", en="And we'll find out why this direction is measured against the stars, not the ground.",
         he="ונגלה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע.",
         say="וּנְגַלֶּה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע.", cues=dict(en=["stars", "ground"], he=["לכוכבים", "לקרקע"])),
    dict(id="d4", en="And two last numbers will say where the orbit points within its plane, and where the satellite is.",
         he="ושני מספרים אחרונים יגידו לאן המסלול פונה בתוך המישור, ואיפה עליו נמצא הלוויין.",
         say="ושני מספרים אחרונים יגידו לאן המסלול פּוֹנֶה בתוך המישור, ואיפה עליו נמצא הלוויין.",
         cues=dict(en=["within", "where"], he=["בתוך", "ואיפה"]), hold=0.3),
    dict(id="d5", en="Two for size and shape, two for the plane, two for position. Together: six.",
         he="שניים לגודל ולצורה, שניים למישור, שניים למקום. יחד: שישה.",
         cues=dict(en=["Two", "two", "two", "six"], he=["שניים", "שניים", "שניים", "שישה"]), hold=0.5),
    # ---- E · The file, the promise, the invitation
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Finally, we'll open a real file, the kind published every day, and read it number by number.",
         he="בסוף נפתח קובץ אמיתי, כזה שמתפרסם כל יום, ונקרא אותו מספר אחרי מספר.",
         cues=dict(en=["file", "read"], he=["קובץ", "ונקרא"])),
    dict(id="e2", en="We'll see how to compute where the satellite will be tomorrow, and why that prediction goes out of date.",
         he="נראה איך מחשבים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת.",
         say="נִרְאֶה איך מְחַשְּׁבִים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת.", cues=dict(en=["tomorrow", "goes"], he=["מחר", "מתיישנת"])),
    dict(id="e2b", en="And in the final exercise you'll get another satellite's line, and write its identity card: its orbit, from the numbers alone.",
         he="ובתרגיל המסכם תקבלו שורה של לוויין אחר, ותכתבו לו תעודת זהות: המסלול שלו, מהמספרים בלבד.",
         say="ובתרגיל המסכם תקבלו שורה של לוויין אַחֵר, ותכתבו לו תעודת זהות: המסלול שלו, מהמספרים בלבד.",
         cues=dict(en=["line", "identity"], he=["שורה", "תעודת"]), hold=0.3),
    dict(id="e3", en="All you need is the previous chapter, school math, and angles in degrees.",
         he="כל מה שצריך זה הפרק הקודם, חשבון של בית ספר, וזוויות במעלות.", cues=dict(en=["school", "angles"], he=["חשבון", "וזוויות"])),
    dict(id="e3b", en="There are a few formulas, but you can understand it all without them.",
         he="יש בפרק מעט נוסחאות, ואפשר להבין את כולו גם בלעדיהן."),
    dict(id="e4", en="By the end of the chapter, you'll return to this line, and each number will become a picture.",
         he="בסוף הפרק תחזרו אל השורה הזאת, וכל מספר בה יהפוך לתמונה.", cues=dict(en=["line", "picture"], he=["השורה", "לתמונה"]), hold=0.4),
    dict(id="e5", en="We start with the first question: what happens when the speed isn't exactly the circular speed?",
         he="מתחילים מהשאלה הראשונה: מה קורה כשהמהירות אינה בדיוק המהירות המעגלית?", hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a1b", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e2b", "e3", "e3b", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a1b", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e2b", "e3", "e3b", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
# Empty until the takes are recorded and transcribed.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# Every vocalized word of say: (row id, the word exactly as in say, why it is vocalized, the intended reading in Latin
# letters). Listen to each of them in the take before it is used; the transcript check cannot tell a wrong reading.
MARKED = [
    ("a1b", "סְפָרוֹת", "homograph: sfarot (digits) vs sifrut (literature)", "sfarot"),
    ("a2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("a2", "פּוֹנֶה", "homograph: masculine pone (faces) vs feminine pona", "pone"),
    ("a3", "עֲצָמִים", "uncommon plural: objects", "atsamim"),
    ("a4", "תּוֹכְנַת", "construct state: software of (tokhnat)", "tokhnat"),
    ("a4", "שֶׁבָּהּ", "homograph: she-ba (in which) vs shava (she returned)", "she-ba"),
    ("a5", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("b2", "קָבַע", "homograph: kava (determined) vs keva (permanence)", "kava"),
    ("b2", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b3", "וְהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ve-hakafa"),
    ("b5", "מִדַּי", "homograph: midai (too much) vs madei (uniforms of) and midei (every)", "midai"),
    ("b6", "בִּסְפִּירָלָה", "loanword with a prefix: in a spiral", "bi-spirala"),
    ("b6", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
    ("c1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("c2", "יוֹהָנֶס", "name: Johannes", "yohanes"),
    ("c2", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("c3", "חָקַר", "homograph: khakar (he studied) vs kheker (research)", "khakar"),
    ("c5", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d2", "פּוֹנֶה", "homograph: masculine pone (faces) vs feminine pona", "pone"),
    ("d3", "וּנְגַלֶּה", "homograph: u-negale (and we will find out) vs ve-nigla (was revealed)", "u-negale"),
    ("d4", "פּוֹנֶה", "homograph: masculine pone (faces) vs feminine pona", "pone"),
    ("e2", "נִרְאֶה", "homograph: nir'e (we will see) vs nir'a (she seems)", "nir'e"),
    ("e2", "מְחַשְּׁבִים", "homograph: mekhashvim (compute) vs makhshevim (computers)", "mekhashvim"),
    ("e2b", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
]


def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language: en, or say (else he) in Hebrew."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang="he"):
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


def _check_marked():
    """Every MARKED word is in the say text of its row, and every vocalized word of say is in MARKED."""
    listed = {}
    for rid, w, _why, _read in MARKED:
        if w not in spoken(rid).split() and w not in [x.strip(".,:;?!\"'()") for x in spoken(rid).split()]:
            raise SystemExit(f"MARKED: {w!r} is not a word of row {rid}")
        listed.setdefault(rid, []).append(w)
    for r in ROWS:
        if "dur" in r: continue
        voc = [x.strip(".,:;?!\"'()") for x in spoken(r["id"]).split() if any("֑" <= ch <= "ׇ" for ch in x)]
        if sorted(voc) != sorted(listed.get(r["id"], [])):
            raise SystemExit(f"row {r['id']}: vocalized words {voc} differ from MARKED {listed.get(r['id'], [])}")


_cue_indices()
_check_marked()
