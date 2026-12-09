"""Apollo chapter 2, topic 1 summary video, "The ellipse: the shape of the orbit" (2026-12-09), Hebrew only: the
narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch02_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t1.script.md). Row format as in ch01_t4_script.py,
without the English fields:
  he       the narration, which is also the caption
  say      the text sent to the voice when it differs from the caption: numbers in words (so that they agree in gender),
           symbols and acronyms as they are spoken, and niqqud on the words listed in MARKED
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) where the picture changes inside the row; turned into indices below, counted in the
           text the voice reads, each cue searched after the previous one (niqqud is ignored)
TAKES lists which rows each narration take holds, in spoken order. Storyboard for the producer:
courses/apollo/chapters/02-orbital-elements/videos/plan.md.
Numbers follow topic 1 of the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): the circle at
420 km, 7.66 km/s; a push to 8.5 km/s at that point lifts the opposite side to about 4,500 km (4,498) and a push to
10 km/s to more than 32,000 km (32,678); braking to 7.6 km/s lowers the opposite side to about 200 km (207, on screen);
e = c/a; at e = 0.1 the focus is a tenth of a from the centre and the width is smaller than the length by half a
percent (b/a = 0.995); the station's eccentricity is below 0.001, Molniya 0.74; Molniya's perigee is 500 km up and its
apogee 39,880 km up (a = 26,561 km); heights are distances from the centre minus 6,371 km.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="סיכום קצר של הנושא הראשון: מה קורה למסלול כשהמהירות אינה בדיוק המהירות המעגלית?", hold=0.3),
    # ---- A · One push stretches the circle
    dict(id="a1", he="לוויין מקיף את כדור הארץ במעגל, בגובה 420 ק״מ. המהירות שלו: 7.66 ק״מ בשנייה.",
         say="לוויין מקיף את כדור הארץ במעגל, בגובה ארבע מאות ועשרים קילומטר. המהירות שלו: שבע נקודה שישים ושש קילומטר בשנייה.",
         cues=dict(he=["במעגל", "שבע"])),
    dict(id="a2", he="בנקודה אחת נותנים לו דחיפה קצרה, קדימה: 8.5 ק״מ בשנייה.",
         say="בנקודה אחת נותנים לו דחיפה קצרה, קדימה: שמונה וחצי קילומטר בשנייה.", cues=dict(he=["דחיפה", "שמונה"])),
    dict(id="a3", he="הוא לא עובר למעגל גבוה יותר, וגם לא מתרחק בספירלה. המסלול נמתח, ונסגר.",
         say="הוא לא עובר למעגל גבוה יותר, וגם לא מתרחק בִּסְפִּירָלָה. המסלול נמתח, ונסגר.",
         cues=dict(he=["למעגל", "בספירלה", "נמתח"]), hold=0.3),
    dict(id="a4", he="נקודת הדחיפה נשארת במקומה, בגובה 420 ק״מ. מה שעולה הוא הצד הנגדי: עד כ-4,500 ק״מ.",
         say="נקודת הדחיפה נשארת במקומה, בגובה ארבע מאות ועשרים קילומטר. מה שעולה הוא הצד הנגדי: עד כארבעת אלפים וחמש מאות קילומטר.",
         cues=dict(he=["נשארת", "הנגדי", "כארבעת"])),
    dict(id="a4b", he="דחיפה גדולה יותר, ל-10 ק״מ בשנייה, מרימה אותו ליותר מ-32,000 ק״מ.",
         say="דחיפה גדולה יותר, לעשרה קילומטר בשנייה, מרימה אותו ליותר משלושים ושניים אלף קילומטר.",
         cues=dict(he=["לעשרה", "ליותר"]), hold=0.3),
    dict(id="a5", he="למה הוא חוזר? כשהוא מתרחק הוא מטפס נגד הכבידה ומאבד מהירות, כמו כדור שנזרק למעלה. בצד הנגדי הוא כבר איטי מדי, ונופל חזרה.",
         say="למה הוא חוזר? כשהוא מתרחק הוא מטפס נגד הכבידה ומאבד מהירות, כמו כדור שנזרק למעלה. בצד הנגדי הוא כבר איטי מִדַּי, ונופל חזרה.",
         cues=dict(he=["מטפס", "כדור", "איטי"]), hold=0.3),
    dict(id="a6", he="בלימה עושה את אותו דבר, בכיוון ההפוך: היא מורידה את הצד הנגדי. כך מחזירים חללית הביתה.",
         cues=dict(he=["בלימה", "מורידה", "חללית"]), hold=0.5),
    # ---- B · The ellipse, its foci, and Kepler's first law
    dict(id="T1", dur=0.6),
    dict(id="b1", he="לצורה הזאת יש שם, אליפסה, ואפשר לצייר אותה: שני נעצים, חוט רפוי, ועיפרון שמותח אותו.",
         say="לצורה הזאת יש שֵׁם, אליפסה, ואפשר לצייר אותה: שני נְעָצִים, חוט רפוי, ועיפרון שמותח אותו.",
         cues=dict(he=["אליפסה", "נעצים", "חוט", "ועיפרון"])),
    dict(id="b2", he="החוט לא מתארך, ולכן סכום המרחקים משני הנעצים קבוע, בכל נקודה על הקו. הנעצים הם המוקדים של האליפסה.",
         say="החוט לא מתארך, ולכן סכום המרחקים משני הַנְּעָצִים קבוע, בכל נקודה על הקו. הַנְּעָצִים הם הַמּוֹקְדִים של האליפסה.",
         cues=dict(he=["סכום", "המוקדים"]), hold=0.3),
    dict(id="b3", he="מקרבים את המוקדים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.",
         say="מקרבים את הַמּוֹקְדִים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.",
         cues=dict(he=["מקרבים", "מעגל"])),
    dict(id="b4", he="ואיפה כדור הארץ? לא במרכז. הוא נמצא באחד המוקדים. זה החוק הראשון של קפלר.",
         say="ואיפה כדור הארץ? לא במרכז. הוא נמצא באחד הַמּוֹקְדִים. זה החוק הראשון של קֶפְּלֶר.",
         cues=dict(he=["במרכז", "באחד", "החוק"]), hold=0.3),
    dict(id="b5", he="במוקד השני אין שום דבר. הוא נקודה ריקה בחלל, שנחוצה רק כדי להגדיר את הצורה.",
         cues=dict(he=["ריקה"]), hold=0.4),
    # ---- C · Semi-major axis and eccentricity
    dict(id="T2", dur=0.6),
    dict(id="c1", he="כדי לתאר אליפסה צריך שני מספרים. הראשון הוא חצי הציר הראשי: חצי מהאורך שלה. הוא קובע את הגודל.",
         cues=dict(he=["הראשי", "הגודל"])),
    dict(id="c2", he="השני הוא האקסצנטריות: המרחק מהמרכז אל המוקד, חלקי חצי הציר הראשי.",
         say="השני הוא הָאֶקְסְצֶנְטְרִיּוּת: המרחק מהמרכז אל המוקד, חֶלְקֵי חצי הציר הראשי.",
         cues=dict(he=["האקסצנטריות", "המרחק", "חלקי"]), hold=0.4),
    dict(id="c3", he="באקסצנטריות 0 מתקבל מעגל. כשהיא מתקרבת ל-1, האליפסה נעשית ארוכה וצרה.",
         say="בְּאֶקְסְצֶנְטְרִיּוּת אפס מתקבל מעגל. כשהיא מתקרבת לאחת, האליפסה נעשית ארוכה וצרה.",
         cues=dict(he=["מעגל", "ארוכה"])),
    dict(id="c4", he="אבל שימו לב: באקסצנטריות 0.1 כדור הארץ כבר מוזז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.",
         say="אבל שימו לב: בְּאֶקְסְצֶנְטְרִיּוּת אפס נקודה אחת כדור הארץ כבר מוּזָז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.",
         cues=dict(he=["מוזז", "והרוחב"])),
    dict(id="c5", he="האקסצנטריות לא מודדת כמה האליפסה מעוכה. היא מודדת כמה המוקד רחוק מהמרכז.",
         say="הָאֶקְסְצֶנְטְרִיּוּת לא מודדת כמה האליפסה מעוכה. היא מודדת כמה המוקד רחוק מהמרכז.",
         cues=dict(he=["מעוכה", "המוקד"]), hold=0.3),
    dict(id="c6", he="אצל תחנת החלל היא קטנה מאלפית. אצל לווייני מולניה: 0.74.",
         say="אצל תחנת החלל היא קטנה מֵאַלְפִּית. אצל לווייני מוֹלְנִיָה: אפס נקודה שבעים וארבע.",
         cues=dict(he=["תחנת", "לווייני"]), hold=0.4),
    # ---- D · Perigee and apogee
    dict(id="T3", dur=0.6),
    dict(id="d1", he="לשני הקצוות של הציר הראשי יש שמות. הנקודה הקרובה ביותר לכדור הארץ היא הפריגיאה, והרחוקה ביותר היא האפוגיאה.",
         say="לשני הקצוות של הציר הראשי יש שמות. הנקודה הקרובה ביותר לכדור הארץ היא הַפֶּרִיגֵיאָה, והרחוקה ביותר היא הָאַפּוֹגֵיאָה.",
         cues=dict(he=["הפריגיאה", "האפוגיאה"])),
    dict(id="d2", he="חצי הציר הראשי הוא הממוצע של שני המרחקים האלה.", cues=dict(he=["הממוצע"])),
    dict(id="d3", he="שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גבהים. כדי לקבל גובה מחסירים 6,371 ק״מ, הרדיוס של כדור הארץ.",
         say="שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גְּבָהִים. כדי לקבל גובה מחסירים שישת אלפים שלוש מאות שבעים ואחד קילומטר, הרדיוס של כדור הארץ.",
         cues=dict(he=["ממרכז", "מחסירים"]), hold=0.3),
    dict(id="d4", he="במסלול מולניה, למשל: הפריגיאה בגובה 500 ק״מ בלבד, והאפוגיאה בגובה 39,880 ק״מ.",
         say="במסלול מוֹלְנִיָה, למשל: הַפֶּרִיגֵיאָה בגובה חמש מאות קילומטר בלבד, וְהָאַפּוֹגֵיאָה בגובה שלושים ותשעה אלף שמונה מאות ושמונים קילומטר.",
         cues=dict(he=["הפריגיאה", "והאפוגיאה"]), hold=0.3),
    dict(id="d5", he="מספר אחד של גובה כבר לא מתאר מסלול כזה. שני מספרים, כן: חצי הציר הראשי והאקסצנטריות.",
         say="מספר אחד של גובה כבר לא מתאר מסלול כזה. שני מספרים, כן: חצי הציר הראשי וְהָאֶקְסְצֶנְטְרִיּוּת.",
         cues=dict(he=["שני", "הראשי"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="שינוי מהירות בנקודה אחת משנה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה.",
         say="שינוי מהירות בנקודה אחת מְשַׁנֶּה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה."),
    dict(id="e3", he="כדור הארץ נמצא במוקד של האליפסה, לא במרכז שלה. זה החוק הראשון של קפלר.",
         say="כדור הארץ נמצא במוקד של האליפסה, לא במרכז שלה. זה החוק הראשון של קֶפְּלֶר."),
    dict(id="e4", he="חצי הציר הראשי קובע את הגודל, והאקסצנטריות קובעת את הצורה. הפריגיאה והאפוגיאה הן הנקודה הקרובה והנקודה הרחוקה.",
         say="חצי הציר הראשי קובע את הגודל, וְהָאֶקְסְצֶנְטְרִיּוּת קובעת את הצורה. הַפֶּרִיגֵיאָה וְהָאַפּוֹגֵיאָה הן הנקודה הקרובה והנקודה הרחוקה.",
         hold=0.4),
    dict(id="e5", he="אליפסה היא רק קו. איפה הלוויין נע עליה מהר, ואיפה לאט? בנושא הבא: חוקי קפלר.",
         say="אליפסה היא רק קו. איפה הלוויין נע עָלֶיהָ מהר, ואיפה לאט? בנושא הבא: חוקי קֶפְּלֶר.",
         cues=dict(he=["מהר", "בנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["a4b", "a5", "a6"],
           "C": ["b1", "b2", "b3", "b4", "b5"],
           "D": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "E": ["d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
# Empty until the takes are recorded and transcribed.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# Every vocalized word of say: (row id, the word exactly as in say, why it is vocalized, the intended reading in Latin
# letters). Listen to each of them in the take before it is used; the transcript check cannot tell a wrong reading.
MARKED = [
    ("a3", "בִּסְפִּירָלָה", "loanword with a prefix: in a spiral", "bi-spirala"),
    ("a5", "מִדַּי", "homograph: midai (too much) vs madei (uniforms of) and midei (every)", "midai"),
    ("b1", "שֵׁם", "homograph: shem (a name) vs sham (there)", "shem"),
    ("b1", "נְעָצִים", "uncommon word: thumbtacks", "ne'atsim"),
    ("b2", "הַנְּעָצִים", "uncommon word: the thumbtacks", "ha-ne'atsim"),
    ("b2", "הַנְּעָצִים", "uncommon word: the thumbtacks", "ha-ne'atsim"),
    ("b2", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b3", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b4", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b4", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("c2", "הָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ha-ektsentriyut"),
    ("c2", "חֶלְקֵי", "homograph: khelkei (divided by) vs khelki (partial)", "khelkei"),
    ("c3", "בְּאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "be-ektsentriyut"),
    ("c4", "בְּאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "be-ektsentriyut"),
    ("c4", "מוּזָז", "uncommon passive form: shifted", "muzaz"),
    ("c5", "הָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ha-ektsentriyut"),
    ("c6", "מֵאַלְפִּית", "may be misread (me'alfit): than a thousandth", "me-alpit"),
    ("c6", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("d1", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d1", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("d3", "גְּבָהִים", "rare plural form: heights", "gvahim"),
    ("d4", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("d4", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d4", "וְהָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-apoge'a"),
    ("d5", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ve-ha-ektsentriyut"),
    ("e2", "מְשַׁנֶּה", "homograph: meshane (changes) vs mishne (secondary)", "meshane"),
    ("e3", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("e4", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ve-ha-ektsentriyut"),
    ("e4", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("e4", "וְהָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-apoge'a"),
    ("e5", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("e5", "קֶפְּלֶר", "name: Kepler", "kepler"),
]


def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row). This video is Hebrew only."""
    if lang != "he": raise KeyError(f"this video is Hebrew only, no {lang!r} narration")
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r.get("say", r["he"])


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
