"""Apollo chapter 2, topic 3 summary video, "The orbital plane in space" (2026-12-09), Hebrew only: the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch02_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t3.script.md). Row format as in ch01_t4_script.py,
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
    dict(id="s1", he="סיכום קצר של הנושא השלישי: על איזה דף מצוירת האליפסה, ולאן הדף הזה פונה?",
         say="סיכום קצר של הנושא השלישי: על איזה דף מצוירת האליפסה, ולאן הדף הזה פּוֹנֶה?", hold=0.3),
    # ---- A · The page and the table: the orbital plane
    dict(id="a1", he="מציירים אליפסה על דף, מניחים אותו על השולחן, ומרימים קצה אחד.",
         cues=dict(he=["דף", "השולחן", "ומרימים"])),
    dict(id="a2", he="האליפסה לא השתנתה. היא רק נמצאת במקום אחר במרחב. הדף הוא מישור המסלול.",
         say="האליפסה לא השתנתה. היא רק נמצאת במקום אַחֵר במרחב. הדף הוא מישור המסלול.",
         cues=dict(he=["אחר", "מישור"]), hold=0.3),
    dict(id="a3", he="הכבידה מושכת את הלוויין אל מרכז כדור הארץ, בתוך המישור. שום דבר לא דוחף אותו הצידה. לכן המישור עובר תמיד דרך מרכז כדור הארץ.",
         cues=dict(he=["מושכת", "הצידה", "דרך"])),
    dict(id="a4", he="והמישור שומר על הכיוון שלו במרחב. כדור הארץ מסתובב בתוכו, כמו כדור בתוך חישוק.",
         cues=dict(he=["שומר", "מסתובב", "חישוק"]), hold=0.3),
    dict(id="a5", he="כדי לומר איך דף נטוי צריך שני מספרים: כמה הוא נטוי, ולאיזה כיוון.",
         cues=dict(he=["כמה", "ולאיזה"]), hold=0.4),
    # ---- B · The inclination
    dict(id="T1", dur=0.6),
    dict(id="b1", he="המספר הראשון הוא האינקלינציה: הזווית בין מישור המסלול למישור המשווה.",
         say="המספר הראשון הוא הָאִינְקְלִינַצְיָה: הזווית בין מישור המסלול למישור המשווה.",
         cues=dict(he=["האינקלינציה", "הזווית"])),
    dict(id="b2", he="בין 0 ל-90 מעלות המסלול פרוגרדי: הלוויין נע עם כיוון הסיבוב של כדור הארץ. תחנת החלל: 51.6 מעלות.",
         say="בין אפס לתשעים מעלות המסלול פְּרוֹגְרָדִי: הלוויין נע עם כיוון הסיבוב של כדור הארץ. תחנת החלל: חמישים ואחת נקודה שש מעלות.",
         cues=dict(he=["פרוגרדי", "תחנת"])),
    dict(id="b3", he="ב-90 מעלות המסלול קוטבי: הוא עובר מעל שני הקטבים.",
         say="בתשעים מעלות המסלול קוֹטְבִּי: הוא עובר מעל שני הַקְּטָבִים.", cues=dict(he=["קוטבי", "הקטבים"])),
    dict(id="b4", he="מעל 90 מעלות הוא רטרוגרדי: נגד כיוון הסיבוב. סנטינל 2, למשל: 98.6 מעלות.",
         say="מעל תשעים מעלות הוא רֶטְרוֹגְרָדִי: נגד כיוון הסיבוב. סֶנְטִינֶל שתיים, למשל: תשעים ושמונה נקודה שש מעלות.",
         cues=dict(he=["רטרוגרדי", "סנטינל"]), hold=0.3),
    dict(id="b5", he="הזווית נמדדת עד 180 מעלות. מסלול ב-80 מעלות ומסלול ב-100 מעלות נטויים באותה מידה, ונעים בכיוונים הפוכים.",
         say="הזווית נמדדת עד מאה ושמונים מעלות. מסלול בשמונים מעלות ומסלול במאה מעלות נטויים באותה מידה, ונעים בכיוונים הפוכים.",
         cues=dict(he=["מאה", "בשמונים", "הפוכים"]), hold=0.4),
    # ---- C · One inclination, many planes: the line of nodes
    dict(id="T2", dur=0.6),
    dict(id="c1", he="אבל האינקלינציה לבדה לא קובעת את המישור. מסובבים אותו סביב ציר כדור הארץ, כמו דלת מסתובבת, והזווית לא משתנה.",
         say="אבל הָאִינְקְלִינַצְיָה לבדה לא קובעת את המישור. מסובבים אותו סביב ציר כדור הארץ, כמו דלת מסתובבת, והזווית לא מִשְׁתַּנָּה.",
         cues=dict(he=["לבדה", "מסובבים", "דלת"])),
    dict(id="c2", he="מישור המסלול חותך את מישור המשווה לאורך קו ישר: קו הצמתים.",
         say="מישור המסלול חותך את מישור המשווה לאורך קו ישר: קו הַצְּמָתִים.", cues=dict(he=["חותך", "הצמתים"])),
    dict(id="c3", he="בקצה אחד שלו הלוויין חוצה את המשווה מדרום לצפון. זה הצומת העולה.",
         say="בקצה אחד שלו הלוויין חוֹצֶה את המשווה מדרום לצפון. זה הַצּוֹמֶת הָעוֹלֶה.",
         cues=dict(he=["מדרום", "הצומת"]), hold=0.3),
    dict(id="c4", he="למערכת GPS יש שישה מישורים, כולם באינקלינציה של 55 מעלות. הצמתים העולים שלהם מרוחקים 60 מעלות זה מזה.",
         say="למערכת ג׳י פי אס יש שישה מישורים, כולם בְּאִינְקְלִינַצְיָה של חמישים וחמש מעלות. הַצְּמָתִים העולים שלהם מרוחקים שישים מעלות זה מזה.",
         cues=dict(he=["שישה", "חמישים", "שישים"]), hold=0.4),
    # ---- D · Where the angle is measured from: the vernal equinox, and Omega
    dict(id="T3", dur=0.6),
    dict(id="d1", he="מאיפה מודדים את הכיוון של הצומת העולה? לא מקו גריניץ׳: כדור הארץ מסתובב כ-15 מעלות בשעה, והמישור נשאר במקומו.",
         say="מאיפה מודדים את הכיוון של הַצּוֹמֶת הָעוֹלֶה? לא מִקַּו גריניץ׳: כדור הארץ מסתובב כחמש עשרה מעלות בשעה, והמישור נשאר במקומו.",
         cues=dict(he=["גריניץ׳", "מסתובב", "נשאר"])),
    dict(id="d2", he="מספר שמשתנה כל הזמן לא יכול לתאר מישור שלא זז. צריך כיוון קבוע בין הכוכבים, והוא נקרא נקודת האביב.",
         say="מספר שֶׁמִּשְׁתַּנֶּה כל הזמן לא יכול לתאר מישור שלא זז. צריך כיוון קבוע בין הכוכבים, והוא נקרא נקודת האביב.",
         cues=dict(he=["הכוכבים", "האביב"]), hold=0.3),
    dict(id="d3", he="מנקודת האביב מודדים מזרחה, במישור המשווה, עד הצומת העולה. זו אומגה גדולה, ובקיצור RAAN.",
         say="מנקודת האביב מודדים מזרחה, במישור המשווה, עד הַצּוֹמֶת הָעוֹלֶה. זו אוֹמֶגָה גדולה, ובקיצור רָאן.",
         cues=dict(he=["מזרחה", "הצומת", "אומגה"]), hold=0.5),
    dict(id="d4", he="האינקלינציה אומרת כמה המישור נטוי. אומגה גדולה אומרת לאיזה כיוון. שתיהן יחד קובעות את המישור.",
         say="הָאִינְקְלִינַצְיָה אומרת כמה המישור נטוי. אוֹמֶגָה גדולה אומרת לאיזה כיוון. שתיהן יחד קובעות את המישור.",
         cues=dict(he=["כמה", "לאיזה", "יחד"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="מישור המסלול עובר דרך מרכז כדור הארץ, ושומר על הכיוון שלו ביחס לכוכבים. כדור הארץ מסתובב בתוכו."),
    dict(id="e3", he="האינקלינציה היא הזווית בין המישור למשווה: עד 90 מעלות המסלול פרוגרדי, ומעל 90 רטרוגרדי.",
         say="הָאִינְקְלִינַצְיָה היא הזווית בין המישור למשווה: עד תשעים מעלות המסלול פְּרוֹגְרָדִי, ומעל תשעים רֶטְרוֹגְרָדִי."),
    dict(id="e4", he="אומגה גדולה היא הכיוון של הצומת העולה, והיא נמדדת מנקודת האביב, לא מהקרקע.",
         say="אוֹמֶגָה גדולה היא הכיוון של הַצּוֹמֶת הָעוֹלֶה, והיא נמדדת מנקודת האביב, לא מהקרקע.", hold=0.4),
    dict(id="e5", he="ארבעה מספרים כבר יש לנו. חסרים שניים: לאן האליפסה פונה בתוך המישור, ואיפה הלוויין. זה הנושא הבא.",
         say="ארבעה מספרים כבר יש לנו. חסרים שניים: לאן האליפסה פּוֹנָה בתוך המישור, ואיפה הלוויין. זה הנושא הבא.",
         cues=dict(he=["ארבעה", "שניים", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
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
