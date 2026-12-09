"""Apollo chapter 2, topic 4 summary video, "The six orbital elements" (2026-12-09), Hebrew only: the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch02_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t4.script.md). Row format as in ch01_t4_script.py,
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
Numbers follow topic 4 of the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): the argument of
perigee (small omega) is measured in the orbital plane, in the direction of motion, from the ascending node to the
perigee; Molniya's is 270 degrees, which puts the apogee at the northernmost point; the true anomaly is 0 degrees at
perigee and 180 at apogee; on the Molniya orbit (e = 0.74) the satellite is already at 157 degrees a quarter of a period
after perigee; the mean anomaly is a clock hand, one turn per lap; the anomaly is true only at the epoch; a GPS satellite
(a = 26,560 km, 718 min) and a Molniya satellite (a = 26,561 km, 718 min) share the size and the period, about half a
day, and differ in everything else; the state vector is three numbers of position and three of velocity. On screen in
section D, as in the chapter's sim: from r = 8,000 km, 7.06 km/s gives a circle, 8.5 an ellipse, 6 an orbit that hits the
Earth, 10 an escape (escape speed there 9.98 km/s).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="סיכום קצר של הנושא הרביעי: שני מספרים אחרונים, ואז כל השישה יחד.", hold=0.3),
    # ---- A · The argument of perigee
    dict(id="a1", he="ארבעה מספרים כבר יש לנו: שניים לאליפסה, ושניים למישור שלה.", cues=dict(he=["שניים", "ושניים"])),
    dict(id="a2", he="אבל על הדף עצמו עוד אפשר לסובב את האליפסה סביב המוקד שלה, כמו סביב נעץ. כל סיבוב נותן מסלול אחר.",
         say="אבל על הדף עצמו עוד אפשר לסובב את האליפסה סביב המוקד שלה, כמו סביב נעץ. כל סיבוב נותן מסלול אַחֵר.",
         cues=dict(he=["לסובב", "אחר"])),
    dict(id="a3", he="המספר החמישי הוא ארגומנט הפריגיאה, אומגה קטנה: הזווית במישור המסלול, בכיוון התנועה, מהצומת העולה אל הפריגיאה.",
         say="המספר החמישי הוא אַרְגוּמֶנְט הַפֶּרִיגֵיאָה, אוֹמֶגָה קטנה: הזווית במישור המסלול, בכיוון התנועה, מֵהַצּוֹמֶת הָעוֹלֶה אל הַפֶּרִיגֵיאָה.",
         cues=dict(he=["ארגומנט", "מהצומת", "אל"]), hold=0.3),
    dict(id="a4", he="במסלול מולניה היא 270 מעלות, וכך האפוגיאה נמצאת בנקודה הצפונית ביותר של המסלול.",
         say="במסלול מוֹלְנִיָה היא מאתיים ושבעים מעלות, וכך הָאַפּוֹגֵיאָה נמצאת בנקודה הצפונית ביותר של המסלול.",
         cues=dict(he=["מאתיים", "הצפונית"])),
    dict(id="a5", he="שתי אומגות, וקל להתבלבל. הגדולה נמדדת במישור המשווה ומסובבת את הדף. הקטנה נמדדת במישור המסלול ומסובבת את הציור שעל הדף.",
         say="שתי אוֹמֶגוֹת, וקל להתבלבל. הגדולה נמדדת במישור המשווה ומסובבת את הדף. הקטנה נמדדת במישור המסלול ומסובבת את הציור שעל הדף.",
         cues=dict(he=["הגדולה", "הקטנה"]), hold=0.4),
    # ---- B · The anomaly: where the satellite is
    dict(id="T1", dur=0.6),
    dict(id="b1", he="חמישה מספרים מתארים מסילה קבועה בחלל. אבל מסילה היא לא רכבת: צריך מספר שישי, שאומר איפה הלוויין.",
         cues=dict(he=["מסילה", "רכבת", "שישי"])),
    dict(id="b2", he="זו האנומליה האמיתית: הזווית מהפריגיאה אל הלוויין. בפריגיאה היא 0 מעלות, ובצד השני, באפוגיאה, 180.",
         say="זו הָאָנוֹמַלְיָה האמיתית: הזווית מֵהַפֶּרִיגֵיאָה אל הלוויין. בַּפֶּרִיגֵיאָה היא אפס מעלות, ובצד השני, בָּאַפּוֹגֵיאָה, מאה ושמונים.",
         cues=dict(he=["האנומליה", "אפס", "מאה"])),
    dict(id="b3", he="אבל היא לא מתקדמת בקצב קבוע. במסלול מולניה, רבע מזמן המחזור אחרי הפריגיאה, הלוויין כבר ב-157 מעלות.",
         say="אבל היא לא מתקדמת בקצב קבוע. במסלול מוֹלְנִיָה, רֶבַע מזמן המחזור אחרי הַפֶּרִיגֵיאָה, הלוויין כבר במאה חמישים ושבע מעלות.",
         cues=dict(he=["קבוע", "רבע", "במאה"]), hold=0.3),
    dict(id="b4", he="לכן יש זווית שנייה, האנומליה הממוצעת. היא שעון: מחוג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הקפה.",
         say="לכן יש זווית שנייה, הָאָנוֹמַלְיָה הממוצעת. היא שעון: מָחוֹג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הַקָּפָה.",
         cues=dict(he=["הממוצעת", "מחוג", "סיבוב"])),
    dict(id="b5", he="השעון והלוויין נפגשים רק פעמיים בהקפה: בפריגיאה, ואחר כך באפוגיאה. במסלול מעגלי הם צמודים כל הזמן.",
         say="השעון והלוויין נפגשים רק פעמיים בְּהַקָּפָה: בַּפֶּרִיגֵיאָה, ואחר כך בָּאַפּוֹגֵיאָה. במסלול מעגלי הם צמודים כל הזמן.",
         cues=dict(he=["פעמיים", "מעגלי"]), hold=0.3),
    dict(id="b6", he="חמישה מהמספרים קבועים, והשישי משתנה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, ה-epoch.",
         say="חמישה מהמספרים קבועים, והשישי מִשְׁתַּנֶּה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, הָאֶפּוֹק.",
         cues=dict(he=["קבועים", "והשישי", "הייחוס"]), hold=0.5),
    # ---- C · All six together
    dict(id="T2", dur=0.6),
    dict(id="c1", he="אלה ששת האלמנטים המסלוליים. חצי הציר הראשי והאקסצנטריות: הגודל והצורה.",
         say="אלה שֵׁשֶׁת האלמנטים המסלוליים. חצי הציר הראשי וְהָאֶקְסְצֶנְטְרִיּוּת: הגודל והצורה.",
         cues=dict(he=["ששת", "הגודל"])),
    dict(id="c2", he="האינקלינציה ואומגה גדולה: המישור. ארגומנט הפריגיאה: הכיוון של האליפסה במישור. והאנומליה: המקום של הלוויין.",
         say="הָאִינְקְלִינַצְיָה וְאוֹמֶגָה גדולה: המישור. אַרְגוּמֶנְט הַפֶּרִיגֵיאָה: הכיוון של האליפסה במישור. וְהָאָנוֹמַלְיָה: המקום של הלוויין.",
         cues=dict(he=["המישור", "הכיוון", "המקום"]), hold=0.5),
    dict(id="c3", he="לוויין GPS ולוויין מולניה: כמעט אותו חצי ציר ראשי, ולכן כמעט אותו זמן מחזור, כחצי יממה. כל שאר המספרים שונים, והמסלולים שונים לגמרי.",
         say="לוויין ג׳י פי אס ולוויין מוֹלְנִיָה: כמעט אותו חצי ציר ראשי, ולכן כמעט אותו זמן מחזור, כחצי יממה. כל שאר המספרים שונים, והמסלולים שונים לגמרי.",
         cues=dict(he=["ראשי", "יממה", "שונים"]), hold=0.4),
    # ---- D · Why six: the state vector
    dict(id="T3", dur=0.6),
    dict(id="d1", he="למה דווקא שישה? כי אפשר לתאר את אותו לוויין בדרך אחרת לגמרי.", cues=dict(he=["שישה"])),
    dict(id="d2", he="איפה הוא נמצא: שלושה מספרים. לאן הוא נע, ובאיזו מהירות: עוד שלושה. יחד, זה וקטור המצב.",
         cues=dict(he=["שלושה", "עוד", "וקטור"])),
    dict(id="d3", he="המיקום לבדו לא מספיק: מאותה נקודה, מהירויות שונות נותנות מסלולים שונים.",
         cues=dict(he=["לבדו", "מהירויות"]), hold=0.3),
    dict(id="d4", he="שישה אלמנטים, או מיקום ומהירות: שני תיאורים של אותו דבר, ואפשר לעבור מאחד לשני.",
         cues=dict(he=["אלמנטים", "מיקום", "לעבור"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="ארגומנט הפריגיאה מסובב את האליפסה בתוך המישור, והאנומליה אומרת איפה הלוויין עליה.",
         say="אַרְגוּמֶנְט הַפֶּרִיגֵיאָה מסובב את האליפסה בתוך המישור, וְהָאָנוֹמַלְיָה אומרת איפה הלוויין עָלֶיהָ."),
    dict(id="e3", he="חמישה אלמנטים קבועים, ואחד משתנה. לכן תמיד מצרפים אליהם את זמן הייחוס.",
         say="חמישה אלמנטים קבועים, ואחד מִשְׁתַּנֶּה. לכן תמיד מצרפים אליהם את זמן הייחוס."),
    dict(id="e4", he="ששת האלמנטים ווקטור המצב מכילים אותו מידע: שישה מספרים, לא פחות ולא יותר.",
         say="שֵׁשֶׁת האלמנטים ווקטור המצב מכילים אותו מידע: שישה מספרים, לא פחות ולא יותר.", hold=0.4),
    dict(id="e5", he="מסלולים של עשרות אלפי עצמים מתפרסמים כל יום, בקובצי טקסט קצרים. בנושא הבא פותחים אחד מהם.",
         say="מסלולים של עשרות אלפי עֲצָמִים מתפרסמים כל יום, בְּקוֹבְצֵי טקסט קצרים. בנושא הבא פותחים אחד מהם.",
         cues=dict(he=["עשרות", "בנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2"],
           "D": ["c3", "d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
# Empty until the takes are recorded and transcribed.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# Every vocalized word of say: (row id, the word exactly as in say, why it is vocalized, the intended reading in Latin
# letters). Listen to each of them in the take before it is used; the transcript check cannot tell a wrong reading.
MARKED = [
    ("a2", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
    ("a3", "אַרְגוּמֶנְט", "technical term (loanword): the bare spelling may be misread", "argument"),
    ("a3", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("a3", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("a3", "מֵהַצּוֹמֶת", "technical term: from the node", "me-ha-tsomet"),
    ("a3", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("a3", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("a4", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("a4", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("a5", "אוֹמֶגוֹת", "Greek letter name, plural", "omegot"),
    ("b2", "הָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ha-anomalya"),
    ("b2", "מֵהַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "me-ha-perige'a"),
    ("b2", "בַּפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-perige'a"),
    ("b2", "בָּאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-apoge'a"),
    ("b3", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("b3", "רֶבַע", "homograph: reva (a quarter) vs rova (a district)", "reva"),
    ("b3", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("b4", "הָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ha-anomalya"),
    ("b4", "מָחוֹג", "uncommon word: a clock hand", "makhog"),
    ("b4", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b5", "בְּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "be-hakafa"),
    ("b5", "בַּפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-perige'a"),
    ("b5", "בָּאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-apoge'a"),
    ("b6", "מִשְׁתַּנֶּה", "homograph: masculine mishtane (changes) vs feminine mishtana", "mishtane"),
    ("b6", "הָאֶפּוֹק", "the English word epoch (the chapter's term), said in Hebrew", "ha-epok"),
    ("c1", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("c1", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ve-ha-ektsentriyut"),
    ("c2", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("c2", "וְאוֹמֶגָה", "Greek letter name", "ve-omega"),
    ("c2", "אַרְגוּמֶנְט", "technical term (loanword): the bare spelling may be misread", "argument"),
    ("c2", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("c2", "וְהָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-anomalya"),
    ("c3", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("e2", "אַרְגוּמֶנְט", "technical term (loanword): the bare spelling may be misread", "argument"),
    ("e2", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("e2", "וְהָאָנוֹמַלְיָה", "technical term (loanword): the bare spelling may be misread", "ve-ha-anomalya"),
    ("e2", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("e3", "מִשְׁתַּנֶּה", "homograph: masculine mishtane (changes) vs feminine mishtana", "mishtane"),
    ("e4", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("e5", "עֲצָמִים", "uncommon plural: objects", "atsamim"),
    ("e5", "בְּקוֹבְצֵי", "construct-state plural: in files of", "be-kovtsei"),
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
