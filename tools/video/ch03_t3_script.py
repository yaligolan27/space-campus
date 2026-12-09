"""Apollo chapter 3, topic 3 summary video, "The footprint and the elevation angle" (2026-12-09): the narration, one row
per change on screen. Hebrew only (no English version).

Single source of truth for build_timeline.py (run it with --video ch03_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/t3.script.md). Row format as in ch03_opening_script.py:
  he    the narration, which is also the caption (digits and units as the chapter writes them)
  say   the Hebrew text sent to the voice when it differs from the caption: numbers in words, so that they agree in gender,
        and niqqud on every word that could be misread (see NIQQUD and MARKED below)
  dur   fixed duration of a row without narration
  hold  seconds of silence added after the row's voice, to let a picture land
  cues  words (or word indices) where the picture changes inside the row; turned into indices below, counted in the text the
        voice reads, each cue searched after the previous one (written without niqqud)
TAKES lists which rows each narration take holds, in spoken order.
Numbers follow topic 3 of the chapter (R = 6,371 km, the station at 420 km): the satellite's horizon is 20.26 degrees from
the sub-satellite point, 2,252 km on the ground, 3.1 percent of the surface; Rome is 2,250 km from Tel Aviv (on the
horizon circle), Madrid 3,543 km (beyond it); 420 / 6,371 = 6.6 percent; GPS (20,200 km) sees 38 percent, geostationary
42 percent, never half; elevation 23 degrees at a ground distance of 800 km and 10 degrees at 1,390 km; slant range 420 km
at the zenith and 2,351 km on the horizon, 5.6 times, so the signal is 31 times weaker; minimum elevation 5 degrees leaves
a radius of 1,761 km and 10 degrees leaves 1,390 km, 38 percent of the area; on the flat map the station's circle is
about three times as wide as it is tall at latitude 68 and spans the whole map at latitude 78.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="סיכום קצר של הנושא השלישי: כמה רחוק הלוויין רואה, ומאיפה רואים אותו?",
         say="סיכום קצר של הנושא השלישי: כמה רחוק הלוויין רוֹאֶה, ומאיפה רואים אותו?",
         hold=0.3),
    # ---- A · The satellite's horizon and the footprint
    dict(id="a1", he="כדור הארץ עגול, ולכן הוא מסתיר את עצמו. קווי הראייה שיוצאים מהלוויין נוגעים בקרקע ונעצרים. זה האופק של הלוויין.",
         cues=dict(he=["קווי", "נוגעים", "האופק"])),
    dict(id="a2", he="כל מה שבתוך האופק הזה הוא תחום הכיסוי: כיפה עגולה סביב נקודת תת-הלוויין.",
         say="כל מה שבתוך האופק הזה הוא תחום הכיסוי: כיפה עגולה סביב נקודת תַּת-הלוויין.",
         cues=dict(he=["תחום", "כיפה"])),
    dict(id="a3", he="מגובה 420 ק״מ, הרדיוס של הכיפה הוא 2,252 ק״מ: רק 3 אחוזים מפני כדור הארץ.",
         say="מגובה ארבע מאות ועשרים קילומטר, הרדיוס של הכיפה הוא אלפיים מאתיים חמישים ושניים קילומטר: רק שלושה אחוזים מפני כדור הארץ.",
         cues=dict(he=["הרדיוס", "רק"])),
    dict(id="a4", he="כשתחנת החלל נמצאת בדיוק מעל תל אביב, רומא נמצאת על קו האופק שלה, ומדריד כבר מעבר לו.",
         say="כשתחנת החלל נמצאת בדיוק מעל תל אביב, רומא נמצאת על קו האופק שלה, ומדריד כבר מֵעֵבֶר לו.",
         cues=dict(he=["תל", "רומא", "ומדריד"]), hold=0.4),
    dict(id="a5", he="הסיבה: הגובה הזה הוא פחות מ-7 אחוזים מרדיוס כדור הארץ. הלוויין כמעט מלטף את הקרקע.",
         say="הסיבה: הגובה הזה הוא פחות משבעה אחוזים מרדיוס כדור הארץ. הלוויין כמעט מלטף את הקרקע.",
         cues=dict(he=["פחות", "מלטף"])),
    dict(id="a6", he="ככל שהלוויין גבוה יותר, הכיפה מתרחבת. לוויין GPS רואה 38 אחוזים מפני כדור הארץ, ולוויין גאוסטציונרי 42.",
         say="ככל שהלוויין גבוה יותר, הכיפה מתרחבת. לוויין ג׳י פי אס רוֹאֶה שלושים ושמונה אחוזים מפני כדור הארץ, ולוויין גֵּאוֹסְטַצְיוֹנָרִי ארבעים ושניים.",
         cues=dict(he=["מתרחבת", "שלושים", "ארבעים"])),
    dict(id="a7", he="אבל אף פעם לא חצי. כדי לראות חצי כדור בדיוק, צריך להתרחק עד אינסוף.", cues=dict(he=["חצי"]), hold=0.5),
    # ---- B · Elevation angle and slant range
    dict(id="T1", dur=0.6),
    dict(id="b1", he="עכשיו נעמוד על הקרקע. הזווית בין האופק שלכם לבין קו הראייה אל הלוויין היא זווית ההגבהה.",
         say="עכשיו נעמוד על הקרקע. הזווית בין האופק שלכם לבין קו הראייה אל הלוויין היא זווית הַהַגְבָּהָה.",
         cues=dict(he=["נעמוד", "הזווית", "זווית"])),
    dict(id="b2", he="היא אפס כשהלוויין על האופק, ו-90 מעלות כשהוא בזניט. זו זווית בשמיים שלכם, לא הגובה של הלוויין.",
         say="היא אפס כשהלוויין על האופק, ותשעים מעלות כשהוא בַּזֵּנִיט. זו זווית בשמיים שלכם, לא הגובה של הלוויין.",
         cues=dict(he=["אפס", "ותשעים", "לא"])),
    dict(id="b3", he="והיא יורדת מהר. כשנקודת תת-הלוויין במרחק 800 ק״מ מכם, הלוויין כבר רק 23 מעלות מעל האופק.",
         say="והיא יורדת מהר. כשנקודת תַּת-הלוויין במרחק שמונה מאות קילומטר מכם, הלוויין כבר רק עשרים ושלוש מעלות מעל האופק.",
         cues=dict(he=["שמונה", "עשרים"])),
    dict(id="b4", he="במרחק 1,390 ק״מ נשארו 10 מעלות בלבד.",
         say="במרחק אלף שלוש מאות ותשעים קילומטר נשארו עשר מעלות בלבד.",
         cues=dict(he=["עשר"]), hold=0.3),
    dict(id="b5", he="יחד איתה משתנה הטווח: המרחק בקו ישר ביניכם לבין הלוויין. בזניט הוא 420 ק״מ, ועל האופק 2,351 ק״מ: פי 5.6.",
         say="יחד איתה משתנה הטווח: המרחק בקו ישר ביניכם לבין הלוויין. בַּזֵּנִיט הוא ארבע מאות ועשרים קילומטר, ועל האופק אלפיים שלוש מאות חמישים ואחד קילומטר: פי חמישה נקודה שש.",
         cues=dict(he=["הטווח", "בזניט", "ועל", "פי"])),
    dict(id="b6", he="עוצמת האות נחלשת לפי ריבוע המרחק. לכן האות מלוויין שעל האופק חלש פי 31 מאשר בזניט.",
         say="עוצמת האות נחלשת לפי ריבוע המרחק. לכן האות מלוויין שעל האופק חלש פי שלושים ואחד מאשר בַּזֵּנִיט.",
         cues=dict(he=["ריבוע", "פי"]), hold=0.5),
    # ---- C · Minimum elevation
    dict(id="T2", dur=0.6),
    dict(id="c1", he="ליד האופק הכול פועל נגד התחנה: הרים ומבנים מסתירים, האות עובר דרך הרבה אטמוספרה, והטווח ארוך.",
         say="ליד האופק הכול פועל נגד התחנה: הָרִים ומבנים מסתירים, האות עובר דרך הרבה אטמוספרה, והטווח ארוך.",
         cues=dict(he=["הרים", "האות", "והטווח"])),
    dict(id="c2", he="לכן לכל תחנת קרקע נקבעת זווית הגבהה מינימלית, בדרך כלל 5 עד 10 מעלות. התחנה עובדת מול הלוויין רק כשהוא גבוה ממנה.",
         say="לכן לכל תחנת קרקע נקבעת זווית הַגְבָּהָה מינימלית, בדרך כלל חמש עד עשר מעלות. התחנה עובדת מול הלוויין רק כשהוא גבוה ממנה.",
         cues=dict(he=["זווית", "רק"])),
    dict(id="c3", he="זה לא ויתור קטן. הגבהה מינימלית של 5 מעלות מצמצמת את הרדיוס ל-1,761 ק״מ.",
         say="זה לא ויתור קטן. הַגְבָּהָה מינימלית של חמש מעלות מצמצמת את הרדיוס לאלף שבע מאות שישים ואחד קילומטר.",
         cues=dict(he=["לא", "מצמצמת"])),
    dict(id="c4", he="ו-10 מעלות משאירות 1,390 ק״מ, ורק 38 אחוזים מהשטח. ליד האופק, כל מעלה היא מרחק גדול על הקרקע.",
         say="ועשר מעלות משאירות אלף שלוש מאות ותשעים קילומטר, ורק שלושים ושמונה אחוזים מהשטח. ליד האופק, כל מַעֲלָה היא מרחק גדול על הקרקע.",
         cues=dict(he=["משאירות", "ורק", "כל"]), hold=0.5),
    # ---- D · The station's communication range, on the globe and on the flat map
    dict(id="T3", dur=0.6),
    dict(id="d1", he="את אותו דבר אפשר לצייר גם סביב התחנה. אם מהלוויין רואים את התחנה, גם מהתחנה רואים את הלוויין.",
         cues=dict(he=["סביב", "אם"])),
    dict(id="d2", he="העיגול שסביב התחנה הוא תחום התקשורת שלה. והכלל: יש קשר עם הלוויין בדיוק כשנקודת תת-הלוויין נמצאת בתוך התחום.",
         say="העיגול שסביב התחנה הוא תחום התקשורת שלה. והכלל: יש קשר עם הלוויין בדיוק כשנקודת תַּת-הלוויין נמצאת בתוך התחום.",
         cues=dict(he=["תחום", "קשר"]), hold=0.3),
    dict(id="d3", he="על הכדור, התחום הוא תמיד עיגול. על המפה השטוחה הוא נמתח לרוחב, ככל שהתחנה רחוקה יותר מקו המשווה.",
         say="על הכדור, התחום הוא תמיד עיגול. על הַמַּפָּה השטוחה הוא נמתח לרוחב, ככל שהתחנה רחוקה יותר מקו המשווה.",
         cues=dict(he=["עיגול", "נמתח"])),
    dict(id="d4", he="בקו רוחב 68, הוא כבר רחב פי שלושה מהגובה שלו. ובקו רוחב 78 הוא נמרח לכל רוחב המפה, כי הקוטב נמצא בתוכו.",
         say="בקו רוחב שישים ושמונה, הוא כבר רחב פי שלושה מהגובה שלו. ובקו רוחב שבעים ושמונה הוא נמרח לכל רוחב הַמַּפָּה, כי הקוטב נמצא בתוכו.",
         cues=dict(he=["פי", "נמרח"]), hold=0.5),
    # ---- E · Three things to take away, and the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="לוויין רואה רק כיפה שהאופק שלו תוחם: מהגובה של תחנת החלל, 3 אחוזים מפני כדור הארץ.",
         say="לוויין רוֹאֶה רק כיפה שהאופק שלו תוחם: מהגובה של תחנת החלל, שלושה אחוזים מפני כדור הארץ."),
    dict(id="e3", he="זווית ההגבהה היא הגובה של הלוויין בשמיים של הצופה, מאפס באופק עד 90 בזניט. היא יורדת מהר עם המרחק.",
         say="זווית הַהַגְבָּהָה היא הגובה של הלוויין בשמיים של הַצּוֹפֶה, מאפס באופק עד תשעים בַּזֵּנִיט. היא יורדת מהר עם המרחק."),
    dict(id="e4", he="תחנה עובדת רק מעל הגבהה מינימלית, לרוב 5 עד 10 מעלות. מה שנשאר הוא תחום התקשורת: עיגול סביב התחנה.",
         say="תחנה עובדת רק מעל הַגְבָּהָה מינימלית, לרוב חמש עד עשר מעלות. מה שנשאר הוא תחום התקשורת: עיגול סביב התחנה.",
         hold=0.4),
    dict(id="e5", he="העקבה נודדת מערבה, והתחום של התחנה עומד במקום. מה קורה כשהם נפגשים? זה הנושא הבא: חליפה, דממה ויעף.",
         say="הָעִקְבָה נודדת מערבה, והתחום של התחנה עומד במקום. מה קוֹרֶה כשהם נפגשים? זה הנושא הבא: חֲלִיפָה, דְּמָמָה וְיַעַף.",
         cues=dict(he=["מה", "הנושא"]), hold=1.6),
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
           "B": ["a5", "a6", "a7", "b1", "b2"],
           "C": ["b3", "b4", "b5", "b6"],
           "D": ["c1", "c2", "c3", "c4"],
           "E": ["d1", "d2", "d3", "d4"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("s1", "רוֹאֶה", "gender homograph (masculine -e / feminine -a)", "ro'e"),
    ("a2", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("a4", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("a6", "רוֹאֶה", "gender homograph (masculine -e / feminine -a)", "ro'e"),
    ("a6", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("b1", "הַהַגְבָּהָה", "technical term hagbaha (elevation)", "ha-hagbaha"),
    ("b2", "בַּזֵּנִיט", "loanword zenit", "ba-zenit"),
    ("b3", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("b5", "בַּזֵּנִיט", "loanword zenit", "ba-zenit"),
    ("b6", "בַּזֵּנִיט", "loanword zenit", "ba-zenit"),
    ("c1", "הָרִים", "homograph: harim (mountains) vs herim (lifted)", "harim"),
    ("c2", "הַגְבָּהָה", "technical term hagbaha (elevation)", "hagbaha"),
    ("c3", "הַגְבָּהָה", "technical term hagbaha (elevation)", "hagbaha"),
    ("c4", "מַעֲלָה", "homograph: ma'ala (degree) vs ma'ale (ascent)", "ma'ala"),
    ("d2", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("d3", "הַמַּפָּה", "homograph: mapa (map) vs mi-po (from here)", "ha-mapa"),
    ("d4", "הַמַּפָּה", "homograph: mapa (map) vs mi-po (from here)", "ha-mapa"),
    ("e2", "רוֹאֶה", "gender homograph (masculine -e / feminine -a)", "ro'e"),
    ("e3", "הַהַגְבָּהָה", "technical term hagbaha (elevation)", "ha-hagbaha"),
    ("e3", "הַצּוֹפֶה", "gender homograph (masculine -e / feminine -a)", "ha-tsofe"),
    ("e3", "בַּזֵּנִיט", "loanword zenit", "ba-zenit"),
    ("e4", "הַגְבָּהָה", "technical term hagbaha (elevation)", "hagbaha"),
    ("e5", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("e5", "קוֹרֶה", "homograph: kore (happens) vs kora (a beam)", "kore"),
    ("e5", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("e5", "דְּמָמָה", "chapter term 'silence' (out of contact); rare word", "demama"),
    ("e5", "וְיַעַף", "chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly)", "ve-ya'af"),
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
