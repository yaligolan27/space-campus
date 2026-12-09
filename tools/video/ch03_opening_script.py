"""Apollo chapter 3 opening video, "When does the satellite pass over me?" (2026-12-09): the narration, one row per change
on screen. Hebrew only (no English version).

Single source of truth for build_timeline.py (run it with --video ch03_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/opening.script.md). Row format as in the chapter 1
modules, without the English fields:
  he    the narration, which is also the caption (digits and units as the chapter writes them)
  say   the Hebrew text sent to the voice when it differs from the caption: numbers in words, so that they agree in gender,
        and niqqud on every word that could be misread (see NIQQUD and MARKED below)
  dur   fixed duration of a row without narration
  hold  seconds of silence added after the row's voice, to let a picture land
  cues  words (or word indices) where the picture changes inside the row; turned into indices below, counted in the text the
        voice reads, each cue searched after the previous one (written without niqqud)
TAKES lists which rows each narration take holds, in spoken order.
The hook is the chapter's own opening: the space station (420 km, about 27,600 km/h, one lap in about an hour and a half,
more than 15 laps a day) is seen from one place only a few times a day, for ten minutes at most. The three passes of the
hook are one computed example with the chapter's model (station at 32 N, 35 E, circular orbit, 51.6 degrees): a pass
through the zenith, the next lap 10.8 degrees up in the north-west, the lap after it 1.5 degrees above the horizon, and
the next high pass (72 degrees) almost five hours after that. Then
why it matters to operators, the five questions of the chapter (topics 1 to 5, as questions, with no answers), what the
learner will be able to do, and the first question of topic 1.
"""

ROWS = [
    # ---- S · A point of light crosses the evening sky
    dict(id="S0", dur=1.2),
    dict(id="s1", he="ערב. השמיים כבר חשוכים, ומעל האופק מופיעה נקודת אור בהירה.", cues=dict(he=["ומעל"])),
    dict(id="a1", he="היא לא ממהרת ולא מאטה. היא עוברת על פני כל השמיים, בשקט, בתוך דקות ספורות.",
         cues=dict(he=["עוברת", "בתוך"])),
    dict(id="a2", he="ואז היא שוקעת בצד השני, ונעלמת.", cues=dict(he=["ונעלמת"]), hold=0.3),
    dict(id="a3", he="זו תחנת החלל. היא טסה בגובה של כ-420 ק״מ, במהירות של כ-27,600 קמ״ש.",
         say="זו תחנת החלל. היא טסה בגובה של כארבע מאות ועשרים קילומטר, במהירות של כעשרים ושבעה אלף ושש מאות קילומטר לשעה.",
         cues=dict(he=["תחנת", "כארבע", "כעשרים"])),
    dict(id="a4", he="הקפה אחת סביב כל כדור הארץ נמשכת אצלה בערך שעה וחצי.",
         say="הַקָּפָה אחת סביב כל כדור הארץ נמשכת אצלה בערך שעה וחצי.",
         cues=dict(he=["שעה"])),
    dict(id="a5", he="כלומר, בעוד שעה וחצי היא אמורה לעבור כאן שוב, באותו מקום בשמיים. נכון?",
         cues=dict(he=["נכון"]), hold=0.6),
    # ---- B · It does not come back the same way
    dict(id="T1", dur=0.6),
    dict(id="b1", he="מחכים שעה וחצי, והיא אכן חוזרת. אבל הפעם נמוך, קרוב לאופק, רחוק בצפון-מערב.",
         cues=dict(he=["חוזרת", "נמוך"])),
    dict(id="b2", he="מחכים עוד שעה וחצי, והיא בקושי מציצה מעל האופק.", cues=dict(he=["בקושי"])),
    dict(id="b3", he="ואחר כך עוברות שעות עד שהיא שוב עוברת גבוה בשמיים.", cues=dict(he=["שעות"]), hold=0.3),
    dict(id="b4", he="בכל הזמן הזה היא לא נעלמה. היא עוברת מעל מקומות אחרים: מעל אוקיינוס, מעל יבשת רחוקה, מעל הצד השני של העולם.",
         cues=dict(he=["אוקיינוס", "יבשת", "הצד"])),
    dict(id="b5", he="התחנה לא נעצרה, ולא שינתה כיוון. היא ממשיכה לחוג על אותו מסלול בדיוק, יותר מ-15 פעמים ביממה.",
         say="התחנה לא נעצרה, ולא שינתה כיוון. היא ממשיכה לחוג על אותו מסלול בדיוק, יותר מחמש עשרה פעמים ביממה.",
         cues=dict(he=["אותו", "יותר"])),
    dict(id="b6", he="ובכל זאת, ממקום אחד על הקרקע רואים אותה רק כמה פעמים ביום, ובכל פעם לכל היותר כעשר דקות.",
         cues=dict(he=["רק", "כעשר"]), hold=0.3),
    dict(id="b7", he="מתי הלוויין עובר מעליי, ולכמה זמן? זו השאלה של הפרק.",
         say="מתי הלוויין עובר מֵעָלַיי, ולכמה זמן? זו השאלה של הפרק.",
         cues=dict(he=["ולכמה"]), hold=1.2),
    # ---- C · For an operator this is the whole job
    dict(id="T2", dur=0.6),
    dict(id="c1", he="למי שמביט בשמיים בערב, זו סקרנות. למי שמפעיל לוויין, זו כל העבודה.", cues=dict(he=["סקרנות", "שמפעיל"])),
    dict(id="c2", he="כל פקודה שנשלחת אל הלוויין, וכל תמונה שיורדת ממנו, עוברות בקו ראייה ישיר בינו לבין תחנת קרקע.",
         cues=dict(he=["פקודה", "תמונה", "בקו"])),
    dict(id="c3", he="וקו כזה קיים רק בדקות הספורות שבהן הלוויין נמצא מעל התחנה.", cues=dict(he=["רק"])),
    dict(id="c4", he="בכל שאר הזמן הוא נמצא מעבר לאופק, ואי אפשר לדבר איתו.",
         say="בכל שאר הזמן הוא נמצא מֵעֵבֶר לאופק, ואי אפשר לדבר איתו.",
         cues=dict(he=["מעבר"])),
    dict(id="c5", he="מי שלא יודע מתי הדקות האלה מגיעות, לא יכול להפעיל לוויין.", hold=0.5),
    # ---- D · Five steps: the chapter's topics, as questions
    dict(id="T3", dur=0.7),
    dict(id="d0", he="בפרק הקודם תיארנו את המסלול ביחס לכוכבים. בפרק הזה נוריד אותו אל הקרקע, בחמישה צעדים.",
         cues=dict(he=["לכוכבים", "נוריד", "בחמישה"])),
    dict(id="d1", he="הראשון: איזה קו הלוויין משרטט על פני כדור הארץ, ולמה על מפה הוא נראה כמו גל.",
         say="הראשון: איזה קו הלוויין משרטט על פני כדור הארץ, ולמה על מַפָּה הוא נִרְאֶה כמו גל.",
         cues=dict(he=["קו", "גל"])),
    dict(id="d2", he="השני: למה הקו הזה זז מהקפה להקפה, ותמיד לאותו כיוון.",
         say="השני: למה הקו הזה זז מֵהַקָּפָה לְהַקָּפָה, ותמיד לאותו כיוון.",
         cues=dict(he=["זז", "ותמיד"])),
    dict(id="d3", he="השלישי: כמה רחוק הלוויין רואה, ומאיזה מרחק רואים אותו מהקרקע.",
         say="השלישי: כמה רחוק הלוויין רוֹאֶה, ומאיזה מרחק רואים אותו מהקרקע.",
         cues=dict(he=["רחוק", "ומאיזה"])),
    dict(id="d4", he="הרביעי: מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום.", cues=dict(he=["קשר", "וכמה"])),
    dict(id="d5", he="והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת המעבר נודדת מיום ליום.",
         say="והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת הַמַּעֲבָר נודדת מיום ליום.",
         cues=dict(he=["באור", "הקרקע", "שעת"]), hold=0.5),
    # ---- E · What you need, what you will be able to do, and the first question
    dict(id="T4", dur=0.6),
    dict(id="e1", he="מהפרקים הקודמים נצטרך בעיקר שני דברים: את זמן המחזור, ואת הנטייה של המסלול. שניהם יקבלו כאן תזכורת קצרה.",
         cues=dict(he=["זמן", "הנטייה"])),
    dict(id="e2", he="מעבר לזה מספיק חשבון פשוט. הנוסחאות מחכות בתיבות ההעמקה, ואפשר להבין את הפרק גם בלעדיהן.",
         say="מֵעֵבֶר לזה מספיק חשבון פשוט. הנוסחאות מחכות בתיבות ההעמקה, ואפשר להבין את הפרק גם בלעדיהן.",
         cues=dict(he=["הנוסחאות"])),
    dict(id="e3", he="בסוף הפרק תוכלו לקחת מסלול ותחנת קרקע, ולהסביר כמה פעמים ביום הם ייפגשו, ולכמה זמן.",
         cues=dict(he=["מסלול", "כמה"])),
    dict(id="e4", he="ותדעו גם למה את נקודת האור ההיא רואים רק סמוך לשקיעה או לזריחה.", cues=dict(he=["רק"]), hold=0.3),
    dict(id="e5", he="מתחילים בשאלה הראשונה: מעל איזה מקום הלוויין נמצא עכשיו?", cues=dict(he=["מעל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a wrong reading of a
# homograph (both readings are spelled the same). Every word with a common second reading, every technical term or
# loanword that may be misread and every rare form is sent with niqqud in say (never in he, the caption). The letters
# of a vocalized word are the letters of the caption, so the transcript check and the cue words (which ignore niqqud)
# still match. MARKED lists every vocalized word with the reading that is meant; listen for each one in the take.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["a4", "a5", "b1", "b2", "b3"],
           "C": ["b4", "b5", "b6", "b7"],
           "D": ["c1", "c2", "c3", "c4", "c5"],
           "E": ["d0", "d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("a4", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b7", "מֵעָלַיי", "me'alay (above me); two yods", "me'alay"),
    ("c4", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("d1", "מַפָּה", "homograph: mapa (map) vs mi-po (from here)", "mapa"),
    ("d1", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("d2", "מֵהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "me-hakafa"),
    ("d2", "לְהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "le-hakafa"),
    ("d3", "רוֹאֶה", "gender homograph (masculine -e / feminine -a)", "ro'e"),
    ("d5", "הַמַּעֲבָר", "homograph: ma'avar (a passage) vs me'ever (beyond)", "ha-ma'avar"),
    ("e2", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
]


def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row). The video is Hebrew only."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r.get("say", r["he"])


def take_text(take, lang="he"):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    w = "".join(ch for ch in w if not "\u0591" <= ch <= "\u05c7")     # niqqud in say (see NIQQUD above) is not part of the cue word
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
