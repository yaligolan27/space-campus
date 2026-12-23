"""Apollo chapter 3 opening video, "When does the satellite pass over me?" (2026-12-09), English and Hebrew: the
narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch03_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/opening.script.md). Row format as in the chapter 1
modules:
  en    the English narration, word for word what the voice reads: numbers as they are spoken, units spelled out. It is
        never shown: the caption is the Hebrew line in both versions
  he    the Hebrew narration, which is also the caption in both versions (digits and units as the chapter writes them)
  say   the Hebrew text sent to the voice when it differs from the caption: numbers in words, so that they agree in gender,
        and niqqud on every word that could be misread (see NIQQUD and MARKED below)
  dur   fixed duration of a row without narration
  hold  seconds of silence added after the row's voice, to let a picture land
  cues  words (or word indices) per language where the picture changes inside the row; turned into indices below, counted
        in the text the voice reads, each cue searched after the previous one (Hebrew cues are written without niqqud).
        en and he hold the same number of cues in the same order: cue k is the same picture change in both languages
TAKES lists, per language, which rows each narration take holds, in spoken order (the same grouping in both).
Storyboard for the producer: courses/apollo/chapters/03-ground-track-and-passes/videos/plan.md (its last section,
"English version", lists the English terms of the narration and the rows where the English differs in emphasis).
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
    dict(id="s1", en="Evening. The sky is already dark, and a bright point of light appears above the horizon.",
         he="ערב. השמיים כבר חשוכים, ומעל האופק מופיעה נקודת אור בהירה.", cues=dict(en=["and"], he=["ומעל"])),
    dict(id="a1", en="It never speeds up or slows down. It crosses the whole sky, silently, in a few minutes.",
         he="היא לא ממהרת ולא מאטה. היא עוברת על פני כל השמיים, בשקט, בתוך דקות ספורות.",
         cues=dict(en=["crosses", "in"], he=["עוברת", "בתוך"])),
    dict(id="a2", en="Then it sets on the far side, and disappears.",
         he="ואז היא שוקעת בצד השני, ונעלמת.", cues=dict(en=["disappears"], he=["ונעלמת"]), hold=0.3),
    dict(id="a3", en="That's the space station. It flies about four hundred twenty kilometers up, at about twenty-seven thousand six hundred kilometers per hour.",
         he="זו תחנת החלל. היא טסה בגובה של כ-420 ק״מ, במהירות של כ-27,600 קמ״ש.",
         say="זו תחנת החלל. היא טסה בגובה של כארבע מאות ועשרים קילומטר, במהירות של כעשרים ושבעה אלף ושש מאות קילומטר לשעה.",
         cues=dict(en=["space", "four", "twenty-seven"], he=["תחנת", "כארבע", "כעשרים"])),
    dict(id="a4", en="One lap around the whole Earth takes it about an hour and a half.",
         he="הקפה אחת סביב כל כדור הארץ נמשכת אצלה בערך שעה וחצי.",
         say="הַקָּפָה אחת סביב כל כדור הארץ נמשכת אצלה בערך שעה וחצי.",
         cues=dict(en=["hour"], he=["שעה"])),
    dict(id="a5", en="So in an hour and a half it should be back, in the same place in the sky. Right?",
         he="כלומר, בעוד שעה וחצי היא אמורה לעבור כאן שוב, באותו מקום בשמיים. נכון?",
         cues=dict(en=["Right"], he=["נכון"]), hold=0.6),
    # ---- B · It does not come back the same way
    dict(id="T1", dur=0.6),
    dict(id="b1", en="An hour and a half later, it does come back. But this time low, near the horizon, far in the northwest.",
         he="מחכים שעה וחצי, והיא אכן חוזרת. אבל הפעם נמוך, קרוב לאופק, רחוק בצפון-מערב.",
         cues=dict(en=["back", "low"], he=["חוזרת", "נמוך"])),
    dict(id="b2", en="Another hour and a half, and it barely peeks over the horizon.",
         he="מחכים עוד שעה וחצי, והיא בקושי מציצה מעל האופק.", cues=dict(en=["barely"], he=["בקושי"])),
    dict(id="b3", en="After that, hours go by before it passes high in the sky again.",
         he="ואחר כך עוברות שעות עד שהיא שוב עוברת גבוה בשמיים.", cues=dict(en=["hours"], he=["שעות"]), hold=0.3),
    dict(id="b4", en="All that time, it hasn't vanished. It's passing over other places: over an ocean, over a distant continent, over the other side of the world.",
         he="בכל הזמן הזה היא לא נעלמה. היא עוברת מעל מקומות אחרים: מעל אוקיינוס, מעל יבשת רחוקה, מעל הצד השני של העולם.",
         cues=dict(en=["ocean", "continent", "side"], he=["אוקיינוס", "יבשת", "הצד"])),
    dict(id="b5", en="The station never stopped, and never changed direction. It keeps circling on exactly the same orbit, more than fifteen times a day.",
         he="התחנה לא נעצרה, ולא שינתה כיוון. היא ממשיכה לחוג על אותו מסלול בדיוק, יותר מ-15 פעמים ביממה.",
         say="התחנה לא נעצרה, ולא שינתה כיוון. היא ממשיכה לחוג על אותו מסלול בדיוק, יותר מחמש עשרה פעמים ביממה.",
         cues=dict(en=["exactly", "more"], he=["אותו", "יותר"])),
    dict(id="b6", en="And yet, from one spot on the ground, you see it only a few times a day, each for about ten minutes at most.",
         he="ובכל זאת, ממקום אחד על הקרקע רואים אותה רק כמה פעמים ביום, ובכל פעם לכל היותר כעשר דקות.",
         cues=dict(en=["only", "ten"], he=["רק", "כעשר"]), hold=0.3),
    dict(id="b7", en="When does the satellite pass over me, and for how long? That's this chapter's question.",
         he="מתי הלוויין עובר מעליי, ולכמה זמן? זו השאלה של הפרק.",
         say="מתי הלוויין עובר מֵעָלַיי, ולכמה זמן? זו השאלה של הפרק.",
         cues=dict(en=["and"], he=["ולכמה"]), hold=1.2),
    # ---- C · For an operator this is the whole job
    dict(id="T2", dur=0.6),
    dict(id="c1", en="If you're watching the evening sky, that's curiosity. If you operate a satellite, it's the whole job.",
         he="למי שמביט בשמיים בערב, זו סקרנות. למי שמפעיל לוויין, זו כל העבודה.", cues=dict(en=["curiosity", "operate"], he=["סקרנות", "שמפעיל"])),
    dict(id="c2", en="Every command going up, and every picture coming down, travels along a direct line of sight between the satellite and a ground station.",
         he="כל פקודה שנשלחת אל הלוויין, וכל תמונה שיורדת ממנו, עוברות בקו ראייה ישיר בינו לבין תחנת קרקע.",
         cues=dict(en=["command", "picture", "direct"], he=["פקודה", "תמונה", "בקו"])),
    dict(id="c3", en="And that line exists only in the few minutes the satellite is above the station.",
         he="וקו כזה קיים רק בדקות הספורות שבהן הלוויין נמצא מעל התחנה.", cues=dict(en=["only"], he=["רק"])),
    dict(id="c4", en="The rest of the time it's beyond the horizon, and you can't talk to it.",
         he="בכל שאר הזמן הוא נמצא מעבר לאופק, ואי אפשר לדבר איתו.",
         say="בכל שאר הזמן הוא נמצא מֵעֵבֶר לאופק, ואי אפשר לדבר איתו.",
         cues=dict(en=["beyond"], he=["מעבר"])),
    dict(id="c5", en="If you don't know when those minutes come, you can't operate a satellite.",
         he="מי שלא יודע מתי הדקות האלה מגיעות, לא יכול להפעיל לוויין.", hold=0.5),
    # ---- D · Five steps: the chapter's topics, as questions
    dict(id="T3", dur=0.7),
    dict(id="d0", en="Last chapter, we described the orbit relative to the stars. Now we bring it down to the ground, in five steps.",
         he="בפרק הקודם תיארנו את המסלול ביחס לכוכבים. בפרק הזה נוריד אותו אל הקרקע, בחמישה צעדים.",
         cues=dict(en=["stars", "bring", "five"], he=["לכוכבים", "נוריד", "בחמישה"])),
    dict(id="d1", en="First: what line the satellite draws on the Earth, and why, on a map, it looks like a wave.",
         he="הראשון: איזה קו הלוויין משרטט על פני כדור הארץ, ולמה על מפה הוא נראה כמו גל.",
         say="הראשון: איזה קו הלוויין משרטט על פני כדור הארץ, ולמה על מַפָּה הוא נִרְאֶה כמו גל.",
         cues=dict(en=["line", "wave"], he=["קו", "גל"])),
    dict(id="d2", en="Second: why that line shifts from lap to lap, always in the same direction.",
         he="השני: למה הקו הזה זז מהקפה להקפה, ותמיד לאותו כיוון.",
         say="השני: למה הקו הזה זז מֵהַקָּפָה לְהַקָּפָה, ותמיד לאותו כיוון.",
         cues=dict(en=["shifts", "always"], he=["זז", "ותמיד"])),
    dict(id="d3", en="Third: how far the satellite sees, and from how far you can see it.",
         he="השלישי: כמה רחוק הלוויין רואה, ומאיזה מרחק רואים אותו מהקרקע.",
         say="השלישי: כמה רחוק הלוויין רוֹאֶה, ומאיזה מרחק רואים אותו מהקרקע.",
         cues=dict(en=["far", "from"], he=["רחוק", "ומאיזה"])),
    dict(id="d4", en="Fourth: when there's contact with the satellite, for how long, and how many times a day.",
         he="הרביעי: מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום.", cues=dict(en=["contact", "many"], he=["קשר", "וכמה"])),
    dict(id="d5", en="And fifth: when the satellite is in sunlight, when the ground below it is, and why the pass time drifts day by day.",
         he="והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת המעבר נודדת מיום ליום.",
         say="והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת הַמַּעֲבָר נודדת מיום ליום.",
         cues=dict(en=["sunlight", "ground", "pass"], he=["באור", "הקרקע", "שעת"]), hold=0.5),
    # ---- E · What you need, what you will be able to do, and the first question
    dict(id="T4", dur=0.6),
    dict(id="e1", en="From earlier chapters we need mainly two things: the orbital period, and the orbit's inclination. Both get a short reminder here.",
         he="מהפרקים הקודמים נצטרך בעיקר שני דברים: את זמן המחזור, ואת הנטייה של המסלול. שניהם יקבלו כאן תזכורת קצרה.",
         cues=dict(en=["period", "inclination"], he=["זמן", "הנטייה"])),
    dict(id="e2", en="Beyond that, simple arithmetic is enough. The formulas wait in the deep dive boxes, and you can follow the chapter without them.",
         he="מעבר לזה מספיק חשבון פשוט. הנוסחאות מחכות בתיבות ההעמקה, ואפשר להבין את הפרק גם בלעדיהן.",
         say="מֵעֵבֶר לזה מספיק חשבון פשוט. הנוסחאות מחכות בתיבות ההעמקה, ואפשר להבין את הפרק גם בלעדיהן.",
         cues=dict(en=["formulas"], he=["הנוסחאות"])),
    dict(id="e3", en="By the end, you'll take an orbit and a ground station, and explain how many times a day they meet, and for how long.",
         he="בסוף הפרק תוכלו לקחת מסלול ותחנת קרקע, ולהסביר כמה פעמים ביום הם ייפגשו, ולכמה זמן.",
         cues=dict(en=["orbit", "how"], he=["מסלול", "כמה"])),
    dict(id="e4", en="You'll also know why that point of light is seen only near sunset or sunrise.",
         he="ותדעו גם למה את נקודת האור ההיא רואים רק סמוך לשקיעה או לזריחה.", cues=dict(en=["only"], he=["רק"]), hold=0.3),
    dict(id="e5", en="We start with the first question: which place is the satellite above right now?",
         he="מתחילים בשאלה הראשונה: מעל איזה מקום הלוויין נמצא עכשיו?", cues=dict(en=["which"], he=["מעל"]), hold=1.6),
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
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["a4", "a5", "b1", "b2", "b3"],
           "C": ["b4", "b5", "b6", "b7"],
           "D": ["c1", "c2", "c3", "c4", "c5"],
           "E": ["d0", "d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["a4", "a5", "b1", "b2", "b3"],
           "C": ["b4", "b5", "b6", "b7"],
           "D": ["c1", "c2", "c3", "c4", "c5"],
           "E": ["d0", "d1", "d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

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
    """The exact text the voice reads for a row (or an unused old row) in a language: en, or say (else he) in Hebrew."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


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
