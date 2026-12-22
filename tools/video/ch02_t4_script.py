"""Apollo chapter 2, topic 4 summary video, "The six orbital elements" (2026-12-09), English and Hebrew: the narration,
one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t4.script.md). Row format as in ch01_t4_script.py:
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
    dict(id="s1", en="A short summary of the fourth topic: two last numbers, then all six together.",
         he="סיכום קצר של הנושא הרביעי: שני מספרים אחרונים, ואז כל השישה יחד.", hold=0.3),
    # ---- A · The argument of perigee
    dict(id="a1", en="We already have four numbers: two for the ellipse, two for its plane.",
         he="ארבעה מספרים כבר יש לנו: שניים לאליפסה, ושניים למישור שלה.", cues=dict(en=["two", "two"], he=["שניים", "ושניים"])),
    dict(id="a2", en="But on the page itself, the ellipse can still turn about its focus, as if on a pin. Each turn gives a different orbit.",
         he="אבל על הדף עצמו עוד אפשר לסובב את האליפסה סביב המוקד שלה, כמו סביב נעץ. כל סיבוב נותן מסלול אחר.",
         say="אבל על הדף עצמו עוד אפשר לסובב את האליפסה סביב המוקד שלה, כמו סביב נעץ. כל סיבוב נותן מסלול אַחֵר.",
         cues=dict(en=["turn", "different"], he=["לסובב", "אחר"])),
    dict(id="a3", en="The fifth number is the argument of perigee, small omega: the angle in the orbital plane, in the direction of motion, from the ascending node to perigee.",
         he="המספר החמישי הוא ארגומנט הפריגיאה, אומגה קטנה: הזווית במישור המסלול, בכיוון התנועה, מהצומת העולה אל הפריגיאה.",
         say="המספר החמישי הוא אַרְגוּמֶנְט הַפֶּרִיגֵיאָה, אוֹמֶגָה קטנה: הזווית במישור המסלול, בכיוון התנועה, מֵהַצּוֹמֶת הָעוֹלֶה אל הַפֶּרִיגֵיאָה.",
         cues=dict(en=["argument", "from", "to"], he=["ארגומנט", "מהצומת", "אל"]), hold=0.3),
    dict(id="a4", en="On a Molniya orbit it's two hundred seventy degrees, which puts the apogee at the orbit's northernmost point.",
         he="במסלול מולניה היא 270 מעלות, וכך האפוגיאה נמצאת בנקודה הצפונית ביותר של המסלול.",
         say="במסלול מוֹלְנִיָה היא מאתיים ושבעים מעלות, וכך הָאַפּוֹגֵיאָה נמצאת בנקודה הצפונית ביותר של המסלול.",
         cues=dict(en=["two", "northernmost"], he=["מאתיים", "הצפונית"])),
    dict(id="a5", en="Two omegas, easy to confuse. Capital omega is measured in the equatorial plane and turns the page. Small omega, in the orbital plane, turns the drawing on the page.",
         he="שתי אומגות, וקל להתבלבל. הגדולה נמדדת במישור המשווה ומסובבת את הדף. הקטנה נמדדת במישור המסלול ומסובבת את הציור שעל הדף.",
         say="שתי אוֹמֶגוֹת, וקל להתבלבל. הגדולה נמדדת במישור המשווה ומסובבת את הדף. הקטנה נמדדת במישור המסלול ומסובבת את הציור שעל הדף.",
         cues=dict(en=["Capital", "Small"], he=["הגדולה", "הקטנה"]), hold=0.4),
    # ---- B · The anomaly: where the satellite is
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Five numbers describe a fixed track in space. But a track isn't a train: a sixth number must say where the satellite is.",
         he="חמישה מספרים מתארים מסילה קבועה בחלל. אבל מסילה היא לא רכבת: צריך מספר שישי, שאומר איפה הלוויין.",
         cues=dict(en=["track", "train", "sixth"], he=["מסילה", "רכבת", "שישי"])),
    dict(id="b2", en="That's the true anomaly: the angle from perigee to the satellite. At perigee it's zero degrees, and on the other side, at apogee, one hundred eighty.",
         he="זו האנומליה האמיתית: הזווית מהפריגיאה אל הלוויין. בפריגיאה היא 0 מעלות, ובצד השני, באפוגיאה, 180.",
         say="זו הָאָנוֹמַלְיָה האמיתית: הזווית מֵהַפֶּרִיגֵיאָה אל הלוויין. בַּפֶּרִיגֵיאָה היא אפס מעלות, ובצד השני, בָּאַפּוֹגֵיאָה, מאה ושמונים.",
         cues=dict(en=["true", "zero", "one"], he=["האנומליה", "אפס", "מאה"])),
    dict(id="b3", en="But it doesn't advance at a steady rate. On a Molniya orbit, a quarter of the period after perigee, the satellite is already at one hundred fifty-seven degrees.",
         he="אבל היא לא מתקדמת בקצב קבוע. במסלול מולניה, רבע מזמן המחזור אחרי הפריגיאה, הלוויין כבר ב-157 מעלות.",
         say="אבל היא לא מתקדמת בקצב קבוע. במסלול מוֹלְנִיָה, רֶבַע מזמן המחזור אחרי הַפֶּרִיגֵיאָה, הלוויין כבר במאה חמישים ושבע מעלות.",
         cues=dict(en=["steady", "quarter", "one"], he=["קבוע", "רבע", "במאה"]), hold=0.3),
    dict(id="b4", en="So there's a second angle, the mean anomaly. It's a clock: a hand turning at a steady rate, one full turn per lap.",
         he="לכן יש זווית שנייה, האנומליה הממוצעת. היא שעון: מחוג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הקפה.",
         say="לכן יש זווית שנייה, הָאָנוֹמַלְיָה הממוצעת. היא שעון: מָחוֹג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הַקָּפָה.",
         cues=dict(en=["mean", "hand", "turn"], he=["הממוצעת", "מחוג", "סיבוב"])),
    dict(id="b5", en="The clock and the satellite meet only twice a lap: at perigee, then at apogee. On a circular orbit they always stay together.",
         he="השעון והלוויין נפגשים רק פעמיים בהקפה: בפריגיאה, ואחר כך באפוגיאה. במסלול מעגלי הם צמודים כל הזמן.",
         say="השעון והלוויין נפגשים רק פעמיים בְּהַקָּפָה: בַּפֶּרִיגֵיאָה, ואחר כך בָּאַפּוֹגֵיאָה. במסלול מעגלי הם צמודים כל הזמן.",
         cues=dict(en=["twice", "circular"], he=["פעמיים", "מעגלי"]), hold=0.3),
    dict(id="b6", en="Five numbers are constant, and the sixth keeps changing. So it's true for one moment only: the reference time, or epoch.",
         he="חמישה מהמספרים קבועים, והשישי משתנה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, ה-epoch.",
         say="חמישה מהמספרים קבועים, והשישי מִשְׁתַּנֶּה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, הָאֶפּוֹק.",
         cues=dict(en=["constant", "sixth", "reference"], he=["קבועים", "והשישי", "הייחוס"]), hold=0.5),
    # ---- C · All six together
    dict(id="T2", dur=0.6),
    dict(id="c1", en="These are the six orbital elements. Semi-major axis and eccentricity: size and shape.",
         he="אלה ששת האלמנטים המסלוליים. חצי הציר הראשי והאקסצנטריות: הגודל והצורה.",
         say="אלה שֵׁשֶׁת האלמנטים המסלוליים. חצי הציר הראשי וְהָאֶקְסְצֶנְטְרִיּוּת: הגודל והצורה.",
         cues=dict(en=["six", "size"], he=["ששת", "הגודל"])),
    dict(id="c2", en="Inclination and capital omega: the plane. Argument of perigee: the ellipse's direction in the plane. And the anomaly: the satellite's position.",
         he="האינקלינציה ואומגה גדולה: המישור. ארגומנט הפריגיאה: הכיוון של האליפסה במישור. והאנומליה: המקום של הלוויין.",
         say="הָאִינְקְלִינַצְיָה וְאוֹמֶגָה גדולה: המישור. אַרְגוּמֶנְט הַפֶּרִיגֵיאָה: הכיוון של האליפסה במישור. וְהָאָנוֹמַלְיָה: המקום של הלוויין.",
         cues=dict(en=["plane", "direction", "position"], he=["המישור", "הכיוון", "המקום"]), hold=0.5),
    dict(id="c3", en="GPS and Molniya satellites: almost the same semi-major axis, so almost the same period, about half a day. All the other numbers differ, and the orbits are completely different.",
         he="לוויין GPS ולוויין מולניה: כמעט אותו חצי ציר ראשי, ולכן כמעט אותו זמן מחזור, כחצי יממה. כל שאר המספרים שונים, והמסלולים שונים לגמרי.",
         say="לוויין ג׳י פי אס ולוויין מוֹלְנִיָה: כמעט אותו חצי ציר ראשי, ולכן כמעט אותו זמן מחזור, כחצי יממה. כל שאר המספרים שונים, והמסלולים שונים לגמרי.",
         cues=dict(en=["axis", "day", "differ"], he=["ראשי", "יממה", "שונים"]), hold=0.4),
    # ---- D · Why six: the state vector
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Why six, exactly? Because the same satellite can be described in a completely different way.",
         he="למה דווקא שישה? כי אפשר לתאר את אותו לוויין בדרך אחרת לגמרי.", cues=dict(en=["six"], he=["שישה"])),
    dict(id="d2", en="Where it is: three numbers. Which way it's moving, and how fast: three more. Together, that's the state vector.",
         he="איפה הוא נמצא: שלושה מספרים. לאן הוא נע, ובאיזו מהירות: עוד שלושה. יחד, זה וקטור המצב.",
         cues=dict(en=["three", "three", "state"], he=["שלושה", "עוד", "וקטור"])),
    dict(id="d3", en="Position alone is not enough: from the same point, different velocities give different orbits.",
         he="המיקום לבדו לא מספיק: מאותה נקודה, מהירויות שונות נותנות מסלולים שונים.",
         cues=dict(en=["alone", "different"], he=["לבדו", "מהירויות"]), hold=0.3),
    dict(id="d4", en="Six elements, or position and velocity: two descriptions of the same thing, and you can convert between them.",
         he="שישה אלמנטים, או מיקום ומהירות: שני תיאורים של אותו דבר, ואפשר לעבור מאחד לשני.",
         cues=dict(en=["elements", "position", "convert"], he=["אלמנטים", "מיקום", "לעבור"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="The argument of perigee turns the ellipse within its plane, and the anomaly says where the satellite is.",
         he="ארגומנט הפריגיאה מסובב את האליפסה בתוך המישור, והאנומליה אומרת איפה הלוויין עליה.",
         say="אַרְגוּמֶנְט הַפֶּרִיגֵיאָה מסובב את האליפסה בתוך המישור, וְהָאָנוֹמַלְיָה אומרת איפה הלוויין עָלֶיהָ."),
    dict(id="e3", en="Five elements are constant, and one changes. So they always come with their epoch.",
         he="חמישה אלמנטים קבועים, ואחד משתנה. לכן תמיד מצרפים אליהם את זמן הייחוס.",
         say="חמישה אלמנטים קבועים, ואחד מִשְׁתַּנֶּה. לכן תמיד מצרפים אליהם את זמן הייחוס."),
    dict(id="e4", en="The six elements and the state vector carry the same information: six numbers, no more, no less.",
         he="ששת האלמנטים ווקטור המצב מכילים אותו מידע: שישה מספרים, לא פחות ולא יותר.",
         say="שֵׁשֶׁת האלמנטים ווקטור המצב מכילים אותו מידע: שישה מספרים, לא פחות ולא יותר.", hold=0.4),
    dict(id="e5", en="The orbits of tens of thousands of objects are published every day, in short text files. In the next topic, we open one.",
         he="מסלולים של עשרות אלפי עצמים מתפרסמים כל יום, בקובצי טקסט קצרים. בנושא הבא פותחים אחד מהם.",
         say="מסלולים של עשרות אלפי עֲצָמִים מתפרסמים כל יום, בְּקוֹבְצֵי טקסט קצרים. בנושא הבא פותחים אחד מהם.",
         cues=dict(en=["tens", "next"], he=["עשרות", "בנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2"],
           "D": ["c3", "d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2"],
           "D": ["c3", "d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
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
