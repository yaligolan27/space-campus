"""Apollo chapter 3, topic 5 summary video, "Satellite day and night, and light periods" (2026-12-09): the narration,
one row per change on screen. Hebrew only (no English version).

Single source of truth for build_timeline.py (run it with --video ch03_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/t5.script.md). Row format as in ch03_opening_script.py:
  he    the narration, which is also the caption (digits and units as the chapter writes them)
  say   the Hebrew text sent to the voice when it differs from the caption: numbers in words, so that they agree in gender,
        and niqqud on every word that could be misread (see NIQQUD and MARKED below)
  dur   fixed duration of a row without narration
  hold  seconds of silence added after the row's voice, to let a picture land
  cues  words (or word indices) where the picture changes inside the row; turned into indices below, counted in the text the
        voice reads, each cue searched after the previous one (written without niqqud)
TAKES lists which rows each narration take holds, in spoken order.
Numbers follow topic 5 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2, cylindrical shadow, Sun in the orbit
plane unless said otherwise): the station (420 km, period 92.8 min) is in the shadow 38.7 percent of the lap, 36 minutes,
and in the light 57 minutes, 15 or 16 times a day; GPS 7.7 percent; geostationary 4.8 percent; the night lasts about 35
minutes in all low orbits (400 to 2,000 km) and 69 minutes in the geostationary orbit; for the station the eclipse
vanishes above a beta angle of 69.7 degrees; a geostationary satellite has eclipses only in two seasons around the
equinoxes; one hour after sunset (equator, equinox) the shadow reaches 225 km above the observer, and the twilight window
at 420 km lasts 81 minutes; the station's orbit plane drifts about 5 degrees a day westward and the Sun's direction about
1 degree a day eastward, about 6 degrees a day together, so the passes come about 24 minutes earlier each day and return
after about 60 days; at an inclination of about 97 degrees the drift matches the Sun (the sun-synchronous orbit).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="סיכום קצר של הנושא החמישי: מתי הלוויין באור, ומתי הקרקע שמתחתיו באור?",
         hold=0.3),
    # ---- A · Satellite day, satellite night, eclipse
    dict(id="a1", he="כדור הארץ מטיל צל. השמש רחוקה מאוד, ולכן הצל הוא גליל ארוך, שרוחבו כרוחב כדור הארץ.",
         say="כדור הארץ מטיל צל. השמש רחוקה מאוד, ולכן הַצֵּל הוא גליל ארוך, שרוחבו כרוחב כדור הארץ.",
         cues=dict(he=["צל", "גליל"])),
    dict(id="a2", he="והלוויין עובר דרך הגליל הזה שוב ושוב.", cues=dict(he=["עובר"])),
    dict(id="a3", he="החלק בהקפה שבו הלוויין מואר הוא היום הלווייני. החלק שבו הוא בצל כדור הארץ הוא הלילה הלווייני, או ליקוי.",
         say="הַחֵלֶק בַּהַקָּפָה שבו הלוויין מואר הוא היום הַלַּוְויָינִי. הַחֵלֶק שבו הוא בְּצֵל כדור הארץ הוא הלילה הַלַּוְויָינִי, או ליקוי.",
         cues=dict(he=["מואר", "היום", "הלילה", "ליקוי"])),
    dict(id="a4", he="בתחנת החלל: 36 דקות של חושך, ואחריהן 57 דקות של אור. וכך 15 או 16 פעמים ביממה.",
         say="בתחנת החלל: שלושים ושש דקות של חושך, ואחריהן חמישים ושבע דקות של אור. וכך חמש עשרה או שש עשרה פעמים ביממה.",
         cues=dict(he=["שלושים", "חמישים", "וכך"])),
    dict(id="a5", he="בלילה הלווייני הפאנלים לא מייצרים חשמל, והלוויין פועל מהסוללות. הוא גם מתקרר, ומתחמם שוב, בכל הקפה.",
         say="בלילה הַלַּוְויָינִי הַפָּאנֵלִים לא מייצרים חשמל, והלוויין פועל מהסוללות. הוא גם מתקרר, ומתחמם שוב, בכל הַקָּפָה.",
         cues=dict(he=["הפאנלים", "מהסוללות", "מתקרר"]), hold=0.5),
    # ---- B · The eclipse, the altitude and the direction of the Sun
    dict(id="T1", dur=0.6),
    dict(id="b1", he="רוחב הצל קבוע. מסלול גבוה הוא מעגל גדול יותר, ולכן הצל תופס ממנו חלק קטן יותר.",
         say="רוחב הַצֵּל קבוע. מסלול גבוה הוא מעגל גדול יותר, ולכן הַצֵּל תופס ממנו חֵלֶק קטן יותר.",
         cues=dict(he=["מעגל", "תופס"])),
    dict(id="b2", he="בתחנת החלל, 39 אחוזים מההקפה. בלוויין GPS, פחות מ-8. ובמסלול גאוסטציונרי, פחות מ-5.",
         say="בתחנת החלל, שלושים ותשעה אחוזים מֵהַהַקָּפָה. בלוויין ג׳י פי אס, פחות משמונה. ובמסלול גֵּאוֹסְטַצְיוֹנָרִי, פחות מחמישה.",
         cues=dict(he=["שלושים", "בלוויין", "ובמסלול"])),
    dict(id="b3", he="בדקות התמונה אחרת. בכל המסלולים הנמוכים הלילה נמשך כ-35 דקות, ובמסלול גאוסטציונרי 69.",
         say="בדקות התמונה אחרת. בכל המסלולים הנמוכים הלילה נמשך כשלושים וחמש דקות, ובמסלול גֵּאוֹסְטַצְיוֹנָרִי שישים ותשע.",
         cues=dict(he=["כשלושים", "שישים"]), hold=0.3),
    dict(id="b4", he="וכל זה כשהשמש נמצאת בדיוק במישור המסלול. הזווית בין השמש למישור נקראת זווית בטא.",
         say="וכל זה כשהשמש נמצאת בדיוק במישור המסלול. הזווית בין השמש למישור נקראת זווית בֵּטָא.",
         cues=dict(he=["במישור", "זווית"])),
    dict(id="b5", he="ככל שזווית בטא גדולה יותר, הלילה מתקצר. בתחנת החלל, מעל 70 מעלות בערך, הוא נעלם: המסלול כולו עוקף את הצל.",
         say="ככל שזווית בֵּטָא גדולה יותר, הלילה מתקצר. בתחנת החלל, מעל שבעים מעלות בערך, הוא נעלם: המסלול כולו עוקף את הַצֵּל.",
         cues=dict(he=["מתקצר", "נעלם"])),
    dict(id="b6", he="ולוויין גאוסטציונרי נכנס לליקוי רק בשתי עונות בשנה, סביב ימי השוויון.",
         say="ולוויין גֵּאוֹסְטַצְיוֹנָרִי נכנס לליקוי רק בשתי עונות בשנה, סביב ימי השוויון.",
         cues=dict(he=["רק"]), hold=0.5),
    # ---- C · Two lights: the satellite's and the ground's
    dict(id="T2", dur=0.6),
    dict(id="c1", he="ויש שאלה אחרת: האם הקרקע שמתחת ללוויין מוארת? אלה שתי תאורות שונות.", cues=dict(he=["הקרקע", "שתי"])),
    dict(id="c2", he="בצהריים הקרקע מוארת, וגם הלוויין. בחצות שניהם בחושך.", cues=dict(he=["בצהריים", "בחצות"])),
    dict(id="c3", he="אבל שעה אחרי השקיעה הקרקע כבר חשוכה, והלוויין עדיין מואר. הצל מגיע שם רק עד גובה 225 ק״מ, והלוויין בגובה 420.",
         say="אבל שעה אחרי השקיעה הקרקע כבר חשוכה, והלוויין עדיין מואר. הַצֵּל מגיע שָׁם רק עד גובה מאתיים עשרים וחמישה קילומטר, והלוויין בגובה ארבע מאות ועשרים.",
         cues=dict(he=["חשוכה", "והלוויין", "הצל", "ארבע"]), hold=0.4),
    dict(id="c4", he="זה חלון הדמדומים. בגובה של תחנת החלל הוא נמשך עד 81 דקות אחרי השקיעה, וכך גם לפני הזריחה. רק בו אפשר לראות לוויין בעין.",
         say="זה חלון הדמדומים. בגובה של תחנת החלל הוא נמשך עד שמונים ואחת דקות אחרי השקיעה, וכך גם לפני הזריחה. רק בו אפשר לראות לוויין בעין.",
         cues=dict(he=["חלון", "שמונים", "וכך", "רק"])),
    dict(id="c5", he="למצלמה הכלל הפוך: צילום באור נראה צריך יום במטרה. לוויין מואר מעל קרקע חשוכה לא יעזור לה.",
         say="למצלמה הכלל הפוך: צילום באור נִרְאֶה צריך יום במטרה. לוויין מואר מעל קרקע חשוכה לא יעזור לה.",
         cues=dict(he=["צילום", "לוויין"]), hold=0.5),
    # ---- D · The pass time drifts: dark period, light period, peak light period
    dict(id="T3", dur=0.6),
    dict(id="d1", he="ובאיזו שעה הלוויין עובר? לא באותה שעה בכל יום. מישור המסלול של תחנת החלל נודד כ-5 מעלות ביום מערבה, וכיוון השמש זז כמעלה ביום מזרחה.",
         say="ובאיזו שעה הלוויין עובר? לא באותה שעה בכל יום. מישור המסלול של תחנת החלל נודד כחמש מעלות ביום מערבה, וכיוון השמש זז כְּמַעֲלָה ביום מזרחה.",
         cues=dict(he=["לא", "מישור", "וכיוון"])),
    dict(id="d2", he="ביחד, כ-6 מעלות ביום. כדור הארץ מסתובב מעלה אחת ב-4 דקות, ולכן החליפות מקדימות בכ-24 דקות בכל יום, וחוזרות לאותה שעה אחרי כ-60 יום.",
         say="ביחד, כשש מעלות ביום. כדור הארץ מסתובב מַעֲלָה אחת בארבע דקות, ולכן הַחֲלִיפוֹת מקדימות בכעשרים וארבע דקות בכל יום, וחוזרות לאותה שעה אחרי כשישים יום.",
         cues=dict(he=["כשש", "מקדימות", "וחוזרות"]), hold=0.3),
    dict(id="d3", he="מכאן שלוש תקופות, לפי החליפות של סדרה אחת מעל המקום. תקופת חושך: כל החליפות בסדרה קורות בלילה.",
         say="מכאן שלוש תקופות, לפי הַחֲלִיפוֹת של סִדְרָה אחת מעל המקום. תקופת חושך: כל הַחֲלִיפוֹת בַּסִּדְרָה קורות בלילה.",
         cues=dict(he=["שלוש", "תקופת"])),
    dict(id="d4", he="תקופת אור: לפחות חליפה אחת בסדרה קורית באור יום. ותקופת שיא אור: כולן קורות באור יום.",
         say="תקופת אור: לפחות חֲלִיפָה אחת בַּסִּדְרָה קורית באור יום. ותקופת שיא אור: כולן קורות באור יום.",
         cues=dict(he=["תקופת", "ותקופת"]), hold=0.4),
    dict(id="d5", he="ויש נטייה אחת, כ-97 מעלות, שבה מישור המסלול נודד בדיוק בקצב של השמש, והלוויין עובר מעל כל מקום באותה שעה מקומית. זה המסלול ההליוסינכרוני.",
         say="ויש נטייה אחת, כתשעים ושבע מעלות, שבה מישור המסלול נודד בדיוק בקצב של השמש, והלוויין עובר מעל כל מקום באותה שעה מקומית. זה המסלול הַהֶלְיוֹסִינְכְרוֹנִי.",
         cues=dict(he=["כתשעים", "באותה", "המסלול"]), hold=0.5),
    # ---- E · Three things to take away, and the chapter summary
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="בכל הקפה יש ללוויין יום ולילה משלו. בתחנת החלל הלילה תופס עד 39 אחוזים ממנה, ופחות במסלול גבוה, או כשמישור המסלול נוטה אל מול השמש.",
         say="בכל הַקָּפָה יש ללוויין יום ולילה משלו. בתחנת החלל הלילה תופס עד שלושים ותשעה אחוזים ממנה, ופחות במסלול גבוה, או כשמישור המסלול נוֹטֶה אל מול השמש."),
    dict(id="e3", he="תאורת הלוויין ותאורת הקרקע הן שני דברים שונים. צילום באור נראה צריך קרקע מוארת, ולוויין נראה בעין רק בחלון הדמדומים.",
         say="תאורת הלוויין ותאורת הקרקע הן שני דברים שונים. צילום באור נִרְאֶה צריך קרקע מוארת, ולוויין נִרְאֶה בעין רק בחלון הדמדומים."),
    dict(id="e4", he="במסלול שאינו הליוסינכרוני, שעת החליפות נודדת מיום ליום. לכן מתחלפות תקופת חושך, תקופת אור ותקופת שיא אור.",
         say="במסלול שאינו הֶלְיוֹסִינְכְרוֹנִי, שעת הַחֲלִיפוֹת נודדת מיום ליום. לכן מתחלפות תקופת חושך, תקופת אור ותקופת שיא אור.",
         hold=0.4),
    dict(id="e5", he="אלה היו כל החלקים. בסיכום הפרק נחבר אותם לתשובה אחת: מתי הלוויין עובר מעליי, ולכמה זמן.",
         say="אלה היו כל החלקים. בסיכום הפרק נחבר אותם לתשובה אחת: מתי הלוויין עובר מֵעָלַיי, ולכמה זמן.",
         cues=dict(he=["בסיכום", "מתי"]), hold=1.6),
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
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["a5", "b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2", "c3"],
           "D": ["c4", "c5", "d1"],
           "E": ["d2", "d3", "d4", "d5"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("a1", "הַצֵּל", "homograph: ha-tsel (the shadow) vs hatsel (rescue!)", "ha-tsel"),
    ("a3", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("a3", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("a3", "הַלַּוְויָינִי", "homograph: lavyani (adjective, of a satellite) vs lavyanei (satellites of)", "ha-lavyani"),
    ("a3", "בְּצֵל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "be-tsel (in the shadow of)"),
    ("a5", "הַלַּוְויָינִי", "homograph: lavyani (adjective, of a satellite) vs lavyanei (satellites of)", "ha-lavyani"),
    ("a5", "הַפָּאנֵלִים", "loanword panelim (panels)", "ha-panelim"),
    ("a5", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b1", "הַצֵּל", "homograph: ha-tsel (the shadow) vs hatsel (rescue!)", "ha-tsel"),
    ("b1", "חֵלֶק", "homograph: helek (a part) vs halak (smooth)", "helek"),
    ("b2", "מֵהַהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "me-ha-hakafa"),
    ("b2", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("b3", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("b4", "בֵּטָא", "name of the Greek letter β", "beta"),
    ("b5", "בֵּטָא", "name of the Greek letter β", "beta"),
    ("b5", "הַצֵּל", "homograph: ha-tsel (the shadow) vs hatsel (rescue!)", "ha-tsel"),
    ("b6", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("c3", "הַצֵּל", "homograph: ha-tsel (the shadow) vs hatsel (rescue!)", "ha-tsel"),
    ("c3", "שָׁם", "homograph: sham (there) vs shem (name)", "sham"),
    ("c5", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("d1", "כְּמַעֲלָה", "homograph: ma'ala (degree) vs ma'ale (ascent)", "ke-ma'ala"),
    ("d2", "מַעֲלָה", "homograph: ma'ala (degree) vs ma'ale (ascent)", "ma'ala"),
    ("d2", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
    ("d3", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
    ("d3", "סִדְרָה", "sidra (series)", "sidra"),
    ("d3", "בַּסִּדְרָה", "sidra (series)", "ba-sidra"),
    ("d4", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("d4", "בַּסִּדְרָה", "sidra (series)", "ba-sidra"),
    ("d5", "הַהֶלְיוֹסִינְכְרוֹנִי", "long loanword", "ha-helyosinkhroni"),
    ("e2", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("e2", "נוֹטֶה", "gender homograph (masculine -e / feminine -a)", "note"),
    ("e3", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("e4", "הֶלְיוֹסִינְכְרוֹנִי", "long loanword", "helyosinkhroni"),
    ("e4", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
    ("e5", "מֵעָלַיי", "me'alay (above me); two yods", "me'alay"),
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
