"""Apollo chapter 2, topic 3 summary video, "The orbital plane in space" (2026-12-09), English and Hebrew: the
narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t3.script.md). Row format as in ch01_t4_script.py:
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
Numbers follow topic 3 of the chapter: the inclination runs from 0 to 180 degrees (prograde below 90, polar at 90,
retrograde above 90); the space station 51.6 degrees, Sentinel-2 98.6 degrees; GPS has six planes, all inclined 55
degrees, their ascending nodes 60 degrees apart; the Earth turns about 15 degrees an hour (360 degrees in 23 h 56 min:
15.04), so an angle measured from Greenwich changes all the time; Omega (RAAN) is measured in the equatorial plane,
eastward, from the vernal equinox to the ascending node. The vernal equinox is used as the chapter uses it, a fixed
direction among the stars (its definition waits for chapter 6).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the third topic: what page is the ellipse drawn on, and which way does that page face?",
         he="סיכום קצר של הנושא השלישי: על איזה דף מצוירת האליפסה, ולאן הדף הזה פונה?",
         say="סיכום קצר של הנושא השלישי: על איזה דף מצוירת האליפסה, ולאן הדף הזה פּוֹנֶה?", hold=0.3),
    # ---- A · The page and the table: the orbital plane
    dict(id="a1", en="Draw an ellipse on a page, lay it on the table, and lift one edge.",
         he="מציירים אליפסה על דף, מניחים אותו על השולחן, ומרימים קצה אחד.",
         cues=dict(en=["page", "table", "lift"], he=["דף", "השולחן", "ומרימים"])),
    dict(id="a2", en="The ellipse hasn't changed. It's just somewhere else in space. The page is the orbital plane.",
         he="האליפסה לא השתנתה. היא רק נמצאת במקום אחר במרחב. הדף הוא מישור המסלול.",
         say="האליפסה לא השתנתה. היא רק נמצאת במקום אַחֵר במרחב. הדף הוא מישור המסלול.",
         cues=dict(en=["else", "orbital"], he=["אחר", "מישור"]), hold=0.3),
    dict(id="a3", en="Gravity pulls the satellite toward the Earth's center, within the plane. Nothing pushes it sideways. So the plane always passes through the Earth's center.",
         he="הכבידה מושכת את הלוויין אל מרכז כדור הארץ, בתוך המישור. שום דבר לא דוחף אותו הצידה. לכן המישור עובר תמיד דרך מרכז כדור הארץ.",
         cues=dict(en=["pulls", "sideways", "through"], he=["מושכת", "הצידה", "דרך"])),
    dict(id="a4", en="And the plane keeps its direction in space. The Earth turns inside it, like a ball inside a hoop.",
         he="והמישור שומר על הכיוון שלו במרחב. כדור הארץ מסתובב בתוכו, כמו כדור בתוך חישוק.",
         cues=dict(en=["keeps", "turns", "hoop"], he=["שומר", "מסתובב", "חישוק"]), hold=0.3),
    dict(id="a5", en="To say how a page is tilted takes two numbers: how much, and in which direction.",
         he="כדי לומר איך דף נטוי צריך שני מספרים: כמה הוא נטוי, ולאיזה כיוון.",
         cues=dict(en=["much", "which"], he=["כמה", "ולאיזה"]), hold=0.4),
    # ---- B · The inclination
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The first number is the inclination: the angle between the orbital plane and the equatorial plane.",
         he="המספר הראשון הוא האינקלינציה: הזווית בין מישור המסלול למישור המשווה.",
         say="המספר הראשון הוא הָאִינְקְלִינַצְיָה: הזווית בין מישור המסלול למישור המשווה.",
         cues=dict(en=["inclination", "angle"], he=["האינקלינציה", "הזווית"])),
    dict(id="b2", en="Between zero and ninety degrees the orbit is prograde: the satellite moves with the Earth's rotation. The space station: fifty-one point six degrees.",
         he="בין 0 ל-90 מעלות המסלול פרוגרדי: הלוויין נע עם כיוון הסיבוב של כדור הארץ. תחנת החלל: 51.6 מעלות.",
         say="בין אפס לתשעים מעלות המסלול פְּרוֹגְרָדִי: הלוויין נע עם כיוון הסיבוב של כדור הארץ. תחנת החלל: חמישים ואחת נקודה שש מעלות.",
         cues=dict(en=["prograde", "space"], he=["פרוגרדי", "תחנת"])),
    dict(id="b3", en="At ninety degrees the orbit is polar: it passes over both poles.",
         he="ב-90 מעלות המסלול קוטבי: הוא עובר מעל שני הקטבים.",
         say="בתשעים מעלות המסלול קוֹטְבִּי: הוא עובר מעל שני הַקְּטָבִים.", cues=dict(en=["polar", "poles"], he=["קוטבי", "הקטבים"])),
    dict(id="b4", en="Above ninety degrees it's retrograde: against the rotation. Sentinel two, for example: ninety-eight point six degrees.",
         he="מעל 90 מעלות הוא רטרוגרדי: נגד כיוון הסיבוב. סנטינל 2, למשל: 98.6 מעלות.",
         say="מעל תשעים מעלות הוא רֶטְרוֹגְרָדִי: נגד כיוון הסיבוב. סֶנְטִינֶל שתיים, למשל: תשעים ושמונה נקודה שש מעלות.",
         cues=dict(en=["retrograde", "Sentinel"], he=["רטרוגרדי", "סנטינל"]), hold=0.3),
    dict(id="b5", en="The angle is measured up to one hundred eighty degrees. Orbits at eighty and at one hundred degrees are tilted equally, and move in opposite directions.",
         he="הזווית נמדדת עד 180 מעלות. מסלול ב-80 מעלות ומסלול ב-100 מעלות נטויים באותה מידה, ונעים בכיוונים הפוכים.",
         say="הזווית נמדדת עד מאה ושמונים מעלות. מסלול בשמונים מעלות ומסלול במאה מעלות נטויים באותה מידה, ונעים בכיוונים הפוכים.",
         cues=dict(en=["one", "Orbits", "opposite"], he=["מאה", "בשמונים", "הפוכים"]), hold=0.4),
    # ---- C · One inclination, many planes: the line of nodes
    dict(id="T2", dur=0.6),
    dict(id="c1", en="But the inclination alone doesn't fix the plane. Swing it around the Earth's axis, like a revolving door, and the angle doesn't change.",
         he="אבל האינקלינציה לבדה לא קובעת את המישור. מסובבים אותו סביב ציר כדור הארץ, כמו דלת מסתובבת, והזווית לא משתנה.",
         say="אבל הָאִינְקְלִינַצְיָה לבדה לא קובעת את המישור. מסובבים אותו סביב ציר כדור הארץ, כמו דלת מסתובבת, והזווית לא מִשְׁתַּנָּה.",
         cues=dict(en=["alone", "Swing", "revolving"], he=["לבדה", "מסובבים", "דלת"])),
    dict(id="c2", en="The orbital plane cuts the equatorial plane along a straight line: the line of nodes.",
         he="מישור המסלול חותך את מישור המשווה לאורך קו ישר: קו הצמתים.",
         say="מישור המסלול חותך את מישור המשווה לאורך קו ישר: קו הַצְּמָתִים.", cues=dict(en=["cuts", "nodes"], he=["חותך", "הצמתים"])),
    dict(id="c3", en="At one end of it the satellite crosses the equator from south to north. That's the ascending node.",
         he="בקצה אחד שלו הלוויין חוצה את המשווה מדרום לצפון. זה הצומת העולה.",
         say="בקצה אחד שלו הלוויין חוֹצֶה את המשווה מדרום לצפון. זה הַצּוֹמֶת הָעוֹלֶה.",
         cues=dict(en=["south", "ascending"], he=["מדרום", "הצומת"]), hold=0.3),
    dict(id="c4", en="The GPS system has six planes, all at an inclination of fifty-five degrees. Their ascending nodes are sixty degrees apart.",
         he="למערכת GPS יש שישה מישורים, כולם באינקלינציה של 55 מעלות. הצמתים העולים שלהם מרוחקים 60 מעלות זה מזה.",
         say="למערכת ג׳י פי אס יש שישה מישורים, כולם בְּאִינְקְלִינַצְיָה של חמישים וחמש מעלות. הַצְּמָתִים העולים שלהם מרוחקים שישים מעלות זה מזה.",
         cues=dict(en=["six", "fifty-five", "sixty"], he=["שישה", "חמישים", "שישים"]), hold=0.4),
    # ---- D · Where the angle is measured from: the vernal equinox, and Omega
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Where is the ascending node's direction measured from? Not from the Greenwich meridian: the Earth turns about fifteen degrees an hour, while the plane stays in place.",
         he="מאיפה מודדים את הכיוון של הצומת העולה? לא מקו גריניץ׳: כדור הארץ מסתובב כ-15 מעלות בשעה, והמישור נשאר במקומו.",
         say="מאיפה מודדים את הכיוון של הַצּוֹמֶת הָעוֹלֶה? לא מִקַּו גריניץ׳: כדור הארץ מסתובב כחמש עשרה מעלות בשעה, והמישור נשאר במקומו.",
         cues=dict(en=["Greenwich", "turns", "stays"], he=["גריניץ׳", "מסתובב", "נשאר"])),
    dict(id="d2", en="A number that keeps changing can't describe a plane that doesn't move. We need a fixed direction among the stars: it's called the vernal equinox.",
         he="מספר שמשתנה כל הזמן לא יכול לתאר מישור שלא זז. צריך כיוון קבוע בין הכוכבים, והוא נקרא נקודת האביב.",
         say="מספר שֶׁמִּשְׁתַּנֶּה כל הזמן לא יכול לתאר מישור שלא זז. צריך כיוון קבוע בין הכוכבים, והוא נקרא נקודת האביב.",
         cues=dict(en=["stars", "vernal"], he=["הכוכבים", "האביב"]), hold=0.3),
    dict(id="d3", en="From the vernal equinox we measure eastward, in the equatorial plane, to the ascending node. That's capital omega, the right ascension of the ascending node: RAAN for short.",
         he="מנקודת האביב מודדים מזרחה, במישור המשווה, עד הצומת העולה. זו אומגה גדולה, ובקיצור RAAN.",
         say="מנקודת האביב מודדים מזרחה, במישור המשווה, עד הַצּוֹמֶת הָעוֹלֶה. זו אוֹמֶגָה גדולה, ובקיצור רָאן.",
         cues=dict(en=["eastward", "ascending", "omega"], he=["מזרחה", "הצומת", "אומגה"]), hold=0.5),
    dict(id="d4", en="The inclination says how much the plane is tilted. Capital omega says in which direction. Together they fix the plane.",
         he="האינקלינציה אומרת כמה המישור נטוי. אומגה גדולה אומרת לאיזה כיוון. שתיהן יחד קובעות את המישור.",
         say="הָאִינְקְלִינַצְיָה אומרת כמה המישור נטוי. אוֹמֶגָה גדולה אומרת לאיזה כיוון. שתיהן יחד קובעות את המישור.",
         cues=dict(en=["how", "which", "Together"], he=["כמה", "לאיזה", "יחד"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="The orbital plane passes through the Earth's center, and keeps its direction relative to the stars. The Earth turns inside it.",
         he="מישור המסלול עובר דרך מרכז כדור הארץ, ושומר על הכיוון שלו ביחס לכוכבים. כדור הארץ מסתובב בתוכו."),
    dict(id="e3", en="The inclination is the angle between the plane and the equator: prograde up to ninety degrees, retrograde above ninety.",
         he="האינקלינציה היא הזווית בין המישור למשווה: עד 90 מעלות המסלול פרוגרדי, ומעל 90 רטרוגרדי.",
         say="הָאִינְקְלִינַצְיָה היא הזווית בין המישור למשווה: עד תשעים מעלות המסלול פְּרוֹגְרָדִי, ומעל תשעים רֶטְרוֹגְרָדִי."),
    dict(id="e4", en="Capital omega is the direction of the ascending node, measured from the vernal equinox, not from the ground.",
         he="אומגה גדולה היא הכיוון של הצומת העולה, והיא נמדדת מנקודת האביב, לא מהקרקע.",
         say="אוֹמֶגָה גדולה היא הכיוון של הַצּוֹמֶת הָעוֹלֶה, והיא נמדדת מנקודת האביב, לא מהקרקע.", hold=0.4),
    dict(id="e5", en="We already have four numbers. Two are missing: where the ellipse points within the plane, and where the satellite is. That's the next topic.",
         he="ארבעה מספרים כבר יש לנו. חסרים שניים: לאן האליפסה פונה בתוך המישור, ואיפה הלוויין. זה הנושא הבא.",
         say="ארבעה מספרים כבר יש לנו. חסרים שניים: לאן האליפסה פּוֹנָה בתוך המישור, ואיפה הלוויין. זה הנושא הבא.",
         cues=dict(en=["four", "Two", "next"], he=["ארבעה", "שניים", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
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
    ("s1", "פּוֹנֶה", "homograph: masculine pone (faces) vs feminine pona", "pone"),
    ("a2", "אַחֵר", "homograph: akher (another) vs akhar (after)", "akher"),
    ("b1", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("b2", "פְּרוֹגְרָדִי", "technical term (loanword): the bare spelling may be misread", "progradi"),
    ("b3", "קוֹטְבִּי", "may be misread (kutvi, katbi); from kotev, a pole", "kotbi"),
    ("b3", "הַקְּטָבִים", "rare plural form: the poles", "ha-ktavim"),
    ("b4", "רֶטְרוֹגְרָדִי", "technical term (loanword): the bare spelling may be misread", "retrogradi"),
    ("b4", "סֶנְטִינֶל", "name: Sentinel", "sentinel"),
    ("c1", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("c1", "מִשְׁתַּנָּה", "homograph: feminine mishtana (changes) vs masculine mishtane", "mishtana"),
    ("c2", "הַצְּמָתִים", "rare plural form: the nodes", "ha-tsmatim"),
    ("c3", "חוֹצֶה", "homograph: khotse (crosses) vs khutsa (outward)", "khotse"),
    ("c3", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("c3", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("c4", "בְּאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "be-inklinatsya"),
    ("c4", "הַצְּמָתִים", "rare plural form: the nodes", "ha-tsmatim"),
    ("d1", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("d1", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("d1", "מִקַּו", "short word with a prefix: from the line of", "mi-kav"),
    ("d2", "שֶׁמִּשְׁתַּנֶּה", "homograph: masculine mishtane (changes) vs feminine mishtana", "she-mishtane"),
    ("d3", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("d3", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("d3", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("d3", "רָאן", "the acronym RAAN said as one word", "ran"),
    ("d4", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("d4", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("e3", "הָאִינְקְלִינַצְיָה", "technical term (loanword): the bare spelling may be misread", "ha-inklinatsya"),
    ("e3", "פְּרוֹגְרָדִי", "technical term (loanword): the bare spelling may be misread", "progradi"),
    ("e3", "רֶטְרוֹגְרָדִי", "technical term (loanword): the bare spelling may be misread", "retrogradi"),
    ("e4", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("e4", "הַצּוֹמֶת", "technical term: the node (masculine)", "ha-tsomet"),
    ("e4", "הָעוֹלֶה", "homograph: masculine ole (ascending) vs feminine ola", "ha-ole"),
    ("e5", "פּוֹנָה", "homograph: feminine pona (faces) vs masculine pone", "pona"),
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
