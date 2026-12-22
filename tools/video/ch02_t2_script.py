"""Apollo chapter 2, topic 2 summary video, "Kepler's laws: the motion along the orbit" (2026-12-09), English and
Hebrew: the narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch02_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/02-orbital-elements/videos/t2.script.md). Row format as in ch01_t4_script.py:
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
Numbers follow topic 2 of the chapter (course constants R = 6,371 km, mu = 398,600.4418 km^3/s^2): Kepler published
his laws in 1609 and 1619, Newton derived them from gravity in 1687; the Molniya orbit (500 x 39,880 km, a = 26,561 km,
period 11.97 h) is flown at 10.05 km/s at perigee and 1.49 km/s at apogee six hours later, a ratio of 6.7, the same as
the ratio of the two distances from the Earth's centre (46,251 / 6,871); of the 12 hours almost 9 (8.84 h) are spent
above 20,000 km; third law: T^2 grows like a^3, so an orbit 4 times larger lasts 8 times longer; the station 93 min,
GPS (a = 26,560 km, 3.9 times the station's 6,791 km) 718 min, the Moon about 27 days; the period depends on a only.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the second topic: where is the satellite fast, where is it slow, and how long does a lap take?",
         he="סיכום קצר של הנושא השני: איפה הלוויין מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה?",
         say="סיכום קצר של הנושא השני: איפה הלוויין מהיר, איפה הוא איטי, וכמה זמן נמשכת הַקָּפָה?", hold=0.3),
    # ---- A · Three laws, and where they come from
    dict(id="a1", en="An ellipse is a line. A satellite is something that moves.",
         he="אליפסה היא קו. לוויין הוא דבר שזז.", cues=dict(en=["line", "moves"], he=["קו", "שזז"])),
    dict(id="a2", en="The laws of this motion were found by Johannes Kepler, from measurements of the planets. Three laws, in sixteen oh nine and sixteen nineteen.",
         he="את החוקים של התנועה הזאת מצא יוהנס קפלר, ממדידות של כוכבי הלכת. שלושה חוקים, ב-1609 וב-1619.",
         say="את החוקים של התנועה הזאת מצא יוֹהָנֶס קֶפְּלֶר, ממדידות של כוכבי הלכת. שלושה חוקים, באלף שש מאות ותשע ובאלף שש מאות ותשע עשרה.",
         cues=dict(en=["Kepler", "Three"], he=["קפלר", "שלושה"])),
    dict(id="a3", en="In sixteen eighty-seven, Newton showed that all three follow from the law of gravity. So they also hold for a satellite that orbits the Earth.",
         he="ב-1687 הראה ניוטון שכל השלושה נובעים מחוק הכבידה. לכן הם נכונים גם ללוויין שמקיף את כדור הארץ.",
         say="באלף שש מאות שמונים ושבע הֶרְאָה ניוטון שכל השלושה נובעים מחוק הכבידה. לכן הם נכונים גם ללוויין שמקיף את כדור הארץ.",
         cues=dict(en=["Newton", "satellite"], he=["ניוטון", "ללוויין"]), hold=0.3),
    dict(id="a4", en="We've already met the first law: the orbit is an ellipse, with the Earth at one focus.",
         he="את החוק הראשון כבר פגשנו: המסלול הוא אליפסה, וכדור הארץ באחד המוקדים שלה.",
         say="את החוק הראשון כבר פגשנו: המסלול הוא אליפסה, וכדור הארץ באחד הַמּוֹקְדִים שלה.",
         cues=dict(en=["ellipse", "one"], he=["אליפסה", "באחד"]), hold=0.4),
    # ---- B · The second law: equal areas in equal times
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Divide one lap into twelve equal time intervals, and at each one draw a line from the Earth to the satellite.",
         he="מחלקים הקפה אחת ל-12 פרקי זמן שווים, ובכל אחד מותחים קו מכדור הארץ אל הלוויין.",
         say="מחלקים הַקָּפָה אחת לשנים עשר פִּרְקֵי זמן שווים, ובכל אחד מותחים קו מכדור הארץ אל הלוויין.",
         cues=dict(en=["twelve", "line"], he=["לשנים", "קו"])),
    dict(id="b2", en="Near perigee the slices are short and wide. Near apogee they're long and narrow. And yet, they all have the same area.",
         he="ליד הפריגיאה הפרוסות קצרות ורחבות. ליד האפוגיאה הן ארוכות וצרות. ובכל זאת, לכולן אותו שטח.",
         say="ליד הַפֶּרִיגֵיאָה הפרוסות קצרות ורחבות. ליד הָאַפּוֹגֵיאָה הן ארוכות וצרות. ובכל זאת, לכולן אותו שטח.",
         cues=dict(en=["short", "long", "area"], he=["קצרות", "ארוכות", "שטח"]), hold=0.4),
    dict(id="b3", en="That's Kepler's second law: the line from the Earth to the satellite sweeps out equal areas in equal times.",
         he="זה החוק השני של קפלר: הקו מכדור הארץ אל הלוויין מכסה שטחים שווים בזמנים שווים.",
         say="זה החוק השני של קֶפְּלֶר: הקו מכדור הארץ אל הלוויין מְכַסֶּה שטחים שווים בזמנים שווים.",
         cues=dict(en=["second", "equal"], he=["השני", "שטחים"]), hold=0.3),
    dict(id="b4", en="A short line needs a long arc to cover the same area. So the satellite is fast when it's close, and slow when it's far.",
         he="כשהקו קצר, צריך קשת ארוכה כדי לכסות אותו שטח. לכן הלוויין מהיר כשהוא קרוב, ואיטי כשהוא רחוק.",
         cues=dict(en=["long", "fast", "slow"], he=["קשת", "מהיר", "ואיטי"])),
    dict(id="b5", en="The speed is highest at perigee, and lowest at apogee. Only on a circle is it constant.",
         he="המהירות הגבוהה ביותר היא בפריגיאה, והנמוכה ביותר באפוגיאה. רק במעגל היא קבועה.",
         say="המהירות הגבוהה ביותר היא בַּפֶּרִיגֵיאָה, והנמוכה ביותר בָּאַפּוֹגֵיאָה. רק במעגל היא קבועה.",
         cues=dict(en=["perigee", "apogee", "circle"], he=["בפריגיאה", "באפוגיאה", "במעגל"]), hold=0.4),
    # ---- C · The Molniya orbit in numbers
    dict(id="T2", dur=0.6),
    dict(id="c1", en="On a Molniya orbit, the satellite passes perigee at ten point zero five kilometers per second. Six hours later, at apogee: only one point four nine.",
         he="במסלול מולניה, הלוויין עובר בפריגיאה ב-10.05 ק״מ בשנייה. שש שעות אחר כך, באפוגיאה: 1.49 בלבד.",
         say="במסלול מוֹלְנִיָה, הלוויין עובר בַּפֶּרִיגֵיאָה בעשר נקודה אפס חמש קילומטר בשנייה. שש שעות אחר כך, בָּאַפּוֹגֵיאָה: אחת נקודה ארבעים ותשע בלבד.",
         cues=dict(en=["ten", "apogee"], he=["בעשר", "באפוגיאה"])),
    dict(id="c2", en="Six point seven times slower. Exactly the ratio between the two distances from the Earth's center.",
         he="פי 6.7 פחות. בדיוק כמו היחס בין שני המרחקים ממרכז כדור הארץ.",
         say="פי שש נקודה שבע פחות. בדיוק כמו היחס בין שני המרחקים ממרכז כדור הארץ.",
         cues=dict(en=["Six", "ratio"], he=["פי", "היחס"]), hold=0.3),
    dict(id="c3", en="It rushes past the Earth within minutes, and lingers near apogee for hours.",
         he="הוא חולף ליד כדור הארץ בתוך דקות, ומשתהה ליד האפוגיאה שעות.",
         say="הוא חולף ליד כדור הארץ בתוך דקות, וּמִשְׁתַּהֶה ליד הָאַפּוֹגֵיאָה שעות.",
         cues=dict(en=["rushes", "lingers"], he=["חולף", "ומשתהה"])),
    dict(id="c4", en="Of a lap's twelve hours, it spends almost nine above twenty thousand kilometers. That's why this orbit was chosen.",
         he="מתוך 12 שעות של הקפה, כמעט 9 שעות הוא נמצא מעל 20,000 ק״מ. בשביל זה בחרו במסלול הזה.",
         say="מתוך שתים עשרה שעות של הַקָּפָה, כמעט תשע שעות הוא נמצא מעל עשרים אלף קילומטר. בשביל זה בחרו במסלול הזה.",
         cues=dict(en=["almost", "That's"], he=["כמעט", "בשביל"]), hold=0.5),
    # ---- D · The third law: the period
    dict(id="T3", dur=0.6),
    dict(id="d1", en="And how long does a lap take? The third law answers that.",
         he="וכמה זמן נמשכת הקפה? על זה עונה החוק השלישי.",
         say="וכמה זמן נמשכת הַקָּפָה? על זה עוֹנֶה החוק השלישי.", cues=dict(en=["third"], he=["השלישי"])),
    dict(id="d2", en="The period squared grows like the semi-major axis cubed: an orbit four times larger takes eight times longer.",
         he="זמן המחזור בריבוע גדל כמו חצי הציר הראשי בשלישית: מסלול גדול פי 4 נמשך פי 8.",
         say="זמן המחזור בריבוע גָּדֵל כמו חצי הציר הראשי בשלישית: מסלול גדול פי ארבעה נמשך פי שמונה.",
         cues=dict(en=["squared", "cubed", "four"], he=["בריבוע", "בשלישית", "ארבעה"]), hold=0.3),
    dict(id="d3", en="The space station: ninety-three minutes. GPS satellites, on an orbit almost four times larger: almost twelve hours. The Moon: about twenty-seven days.",
         he="תחנת החלל: 93 דקות. לווייני GPS, במסלול גדול כמעט פי 4: כמעט 12 שעות. הירח: כ-27 ימים.",
         say="תחנת החלל: תשעים ושלוש דקות. לווייני ג׳י פי אס, במסלול גדול כמעט פי ארבעה: כמעט שתים עשרה שעות. הירח: כעשרים ושבעה ימים.",
         cues=dict(en=["ninety-three", "GPS", "Moon"], he=["תשעים", "לווייני", "הירח"]), hold=0.3),
    dict(id="d4", en="Now, two satellites with the same semi-major axis: one on a circle, one on an elongated ellipse. They set off together.",
         he="ועכשיו שני לוויינים עם אותו חצי ציר ראשי: אחד במעגל, ואחד באליפסה מוארכת. הם יוצאים יחד.",
         cues=dict(en=["circle", "ellipse", "set"], he=["במעגל", "באליפסה", "יוצאים"])),
    dict(id="d5", en="The one on the ellipse gets ahead near perigee, and falls behind near apogee. And both return to the start at the same moment.",
         he="הלוויין שבאליפסה מקדים ליד הפריגיאה, ומפגר ליד האפוגיאה. ושניהם חוזרים לנקודת ההתחלה באותו רגע.",
         say="הלוויין שבאליפסה מקדים ליד הַפֶּרִיגֵיאָה, ומפגר ליד הָאַפּוֹגֵיאָה. ושניהם חוזרים לנקודת ההתחלה באותו רגע.",
         cues=dict(en=["ahead", "behind", "same"], he=["מקדים", "ומפגר", "באותו"]), hold=0.4),
    dict(id="d6", en="The period depends only on the semi-major axis. Not on the eccentricity, and not on the satellite's mass.",
         he="זמן המחזור תלוי רק בחצי הציר הראשי. לא באקסצנטריות, ולא במסה של הלוויין.",
         say="זמן המחזור תלוי רק בחצי הציר הראשי. לא בָּאֶקְסְצֶנְטְרִיּוּת, ולא במסה של הלוויין.",
         cues=dict(en=["only", "eccentricity", "mass"], he=["רק", "באקסצנטריות", "במסה"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="The second law: equal areas in equal times. The satellite is fast at perigee and slow at apogee.",
         he="החוק השני: שטחים שווים בזמנים שווים. הלוויין מהיר בפריגיאה ואיטי באפוגיאה.",
         say="החוק השני: שטחים שווים בזמנים שווים. הלוויין מהיר בַּפֶּרִיגֵיאָה ואיטי בָּאַפּוֹגֵיאָה."),
    dict(id="e3", en="The third law: a larger orbit takes longer. The period squared grows like the semi-major axis cubed.",
         he="החוק השלישי: מסלול גדול יותר נמשך יותר זמן. זמן המחזור בריבוע גדל כמו חצי הציר הראשי בשלישית.",
         say="החוק השלישי: מסלול גדול יותר נמשך יותר זמן. זמן המחזור בריבוע גָּדֵל כמו חצי הציר הראשי בשלישית."),
    dict(id="e4", en="And the period depends only on the semi-major axis: same size, same time, whatever the shape.",
         he="וזמן המחזור תלוי רק בחצי הציר הראשי: אותו גודל, אותו זמן, בכל צורה.", hold=0.4),
    dict(id="e5", en="So far we've drawn the orbit on a page. But that page is somewhere in space. That's the next topic: the orbital plane.",
         he="עד כאן ציירנו את המסלול על דף. אבל הדף הזה נמצא במרחב. בנושא הבא: מישור המסלול.",
         cues=dict(en=["page", "space", "next"], he=["דף", "במרחב", "בנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph (both
# readings are spelled the same). Every word with a common second reading, every technical term or loanword that may be
# misread and every rare form is sent with full niqqud in say (never in he, the caption); MARKED lists each of them.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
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
    ("s1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a2", "יוֹהָנֶס", "name: Johannes", "yohanes"),
    ("a2", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("a3", "הֶרְאָה", "homograph: her'a (showed) vs ha-re'a (the lung)", "her'a"),
    ("a4", "הַמּוֹקְדִים", "may be misread (mukdam, mukadim): the foci", "ha-mokdim"),
    ("b1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b1", "פִּרְקֵי", "construct-state plural: spans of (pirkei)", "pirkei"),
    ("b2", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("b2", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("b3", "קֶפְּלֶר", "name: Kepler", "kepler"),
    ("b3", "מְכַסֶּה", "homograph: mekhase (covers) vs mikhse (a lid)", "mekhase"),
    ("b5", "בַּפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-perige'a"),
    ("b5", "בָּאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-apoge'a"),
    ("c1", "מוֹלְנִיָה", "name (Russian): Molniya", "molniya"),
    ("c1", "בַּפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-perige'a"),
    ("c1", "בָּאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-apoge'a"),
    ("c3", "וּמִשְׁתַּהֶה", "uncommon verb: and lingers", "u-mishtahe"),
    ("c3", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("c4", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d1", "עוֹנֶה", "homograph: masculine one (answers) vs feminine ona", "one"),
    ("d2", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("d5", "הַפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-perige'a"),
    ("d5", "הָאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ha-apoge'a"),
    ("d6", "בָּאֶקְסְצֶנְטְרִיּוּת", "technical term (loanword): the bare spelling may be misread", "ba-ektsentriyut"),
    ("e2", "בַּפֶּרִיגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-perige'a"),
    ("e2", "בָּאַפּוֹגֵיאָה", "technical term (loanword): the bare spelling may be misread", "ba-apoge'a"),
    ("e3", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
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
