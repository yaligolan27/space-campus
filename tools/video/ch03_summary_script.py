"""Apollo chapter 3 summary video, "From the orbit to the pass table" (2026-12-09), English and Hebrew: the narration,
one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch03_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/summary.script.md). Row format as in
ch03_opening_script.py:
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
The whole chain in one pass, with the chapter summary's own example: the space station (420 km, inclination 51.6 degrees)
and an observer in Israel at latitude 32. Step 1: the track and the inclination (32 is deep inside 51.6). Step 2: the
rotation of the Earth, 23 degrees west per lap, 15.5 laps a day, so the track reaches the observer's region twice a day.
Step 3: line of sight, up to 1,760 km from the sub-satellite point above an elevation of 5 degrees. Step 4: about five
passes a day in two series, each about eight minutes at most, about half an hour of contact, more than 97 percent
silence. Step 5: the passes come about 24 minutes earlier each day; peak light periods and dark periods take turns; by eye
only in the twilight window. Then the same five steps for any satellite (a GPS pass lasts hours, a geostationary one
never ends), the assumptions of the chapter, the pass table that prediction software produces, and the bridge to
chapter 4: how do you choose an orbit for a mission?
"""

ROWS = [
    # ---- S · The question of the chapter
    dict(id="S0", dur=1.2),
    dict(id="s1", en="All of chapter three, in one answer: when does the satellite pass over me, and for how long?",
         he="כל הפרק השלישי בתשובה אחת: מתי הלוויין עובר מעליי, ולכמה זמן?",
         say="כל הפרק השלישי בתשובה אחת: מתי הלוויין עובר מֵעָלַיי, ולכמה זמן?",
         hold=0.4),
    dict(id="s2", en="We opened with a point of light in the evening sky that didn't come back to the same place an hour and a half later. Now we can explain why.",
         he="פתחנו בנקודת אור שעברה בשמי הערב, ולא חזרה לאותו מקום אחרי שעה וחצי. עכשיו אפשר להסביר למה.",
         cues=dict(en=["didn't", "Now"], he=["ולא", "עכשיו"])),
    # ---- A · Step 1: the track and the inclination
    dict(id="a1", en="Take the space station, and an observer in Israel, at latitude thirty-two. The answer is built from five steps, one from each topic.",
         he="ניקח את תחנת החלל, וצופה בישראל, בקו רוחב 32. התשובה בנויה מחמישה צעדים, אחד מכל נושא.",
         say="ניקח את תחנת החלל, וְצוֹפֶה בישראל, בקו רוחב שלושים ושתיים. התשובה בנויה מחמישה צעדים, אחד מכל נושא.",
         cues=dict(en=["observer", "five"], he=["וצופה", "מחמישה"])),
    dict(id="a2", en="Step one: does it pass over the observer at all? The satellite draws a ground track: a tilted circle on the globe, a wave on the map.",
         he="צעד ראשון: האם היא עוברת מעליו בכלל? הלוויין משרטט על הקרקע עקבה: עיגול נטוי על הכדור, גל על המפה.",
         say="צעד ראשון: האם היא עוברת מעליו בכלל? הלוויין משרטט על הקרקע עִקְבָה: עיגול נטוי על הכדור, גל על הַמַּפָּה.",
         cues=dict(en=["does", "ground", "wave"], he=["האם", "עקבה", "גל"])),
    dict(id="a3", en="The inclination sets its limits. The station, at an inclination of fifty-one point six degrees, never reaches a higher latitude than that, north or south. Latitude thirty-two is deep inside.",
         he="הנטייה קובעת את הגבולות שלה. התחנה, בנטייה של 51.6 מעלות, לא מגיעה אף פעם לקו רוחב גבוה מזה, בצפון או בדרום. קו רוחב 32 נמצא עמוק בפנים.",
         say="הנטייה קובעת את הגבולות שלה. התחנה, בנטייה של חמישים ואחת נקודה שש מעלות, לא מגיעה אף פעם לקו רוחב גבוה מזה, בצפון או בדרום. קו רוחב שלושים ושתיים נמצא עמוק בפנים.",
         cues=dict(en=["limits", "fifty-one", "deep"], he=["הגבולות", "חמישים", "עמוק"]), hold=0.4),
    # ---- B · Step 2: the Earth turns under the orbit
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Step two: the Earth turns under the orbit. On every lap, the track shifts twenty-three degrees west.",
         he="צעד שני: כדור הארץ מסתובב מתחת למסלול. בכל הקפה העקבה זזה 23 מעלות מערבה.",
         say="צעד שני: כדור הארץ מסתובב מתחת למסלול. בכל הַקָּפָה הָעִקְבָה זזה עשרים ושלוש מעלות מערבה.",
         cues=dict(en=["turns", "shifts"], he=["מסתובב", "זזה"])),
    dict(id="b2", en="In fifteen and a half laps a day, it sweeps all the longitudes. So twice a day, once heading north and once heading south, it reaches the observer's region.",
         he="ב-15.5 הקפות ביממה היא סורקת את כל קווי האורך. לכן פעמיים ביממה, פעם בדרך צפונה ופעם בדרך דרומה, היא מגיעה אל האזור של הצופה.",
         say="בחמש עשרה וחצי הַקָּפוֹת ביממה היא סורקת את כל קווי האורך. לכן פעמיים ביממה, פעם בדרך צפונה ופעם בדרך דרומה, היא מגיעה אל האזור של הַצּוֹפֶה.",
         cues=dict(en=["sweeps", "twice", "north", "south"], he=["סורקת", "פעמיים", "צפונה", "דרומה"]), hold=0.4),
    # ---- C · Step 3: line of sight; step 4: passes and series
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Step three: it doesn't have to pass exactly overhead. A line of sight is enough.",
         he="צעד שלישי: היא לא חייבת לעבור בדיוק מעליו. מספיק קו ראייה.", cues=dict(en=["line"], he=["מספיק"])),
    dict(id="c2", en="From four hundred twenty kilometers up, and above a minimum elevation of five degrees, you can see the satellite from anywhere within seventeen hundred sixty kilometers of the sub-satellite point.",
         he="מגובה 420 ק״מ, ומעל הגבהה מינימלית של 5 מעלות, רואים את הלוויין מכל מקום שנמצא עד 1,760 ק״מ מנקודת תת-הלוויין.",
         say="מגובה ארבע מאות ועשרים קילומטר, ומעל הַגְבָּהָה מינימלית של חמש מעלות, רואים את הלוויין מכל מקום שנמצא עד אלף שבע מאות ושישים קילומטר מנקודת תַּת-הלוויין.",
         cues=dict(en=["five", "seventeen"], he=["חמש", "אלף"])),
    dict(id="c3", en="That circle is wide enough for two or three consecutive laps to cross it.",
         he="העיגול הזה רחב מספיק כדי ששתיים או שלוש הקפות רצופות יעברו בתוכו.",
         say="העיגול הזה רחב מספיק כדי ששתיים או שלוש הַקָּפוֹת רצופות יעברו בתוכו.",
         cues=dict(en=["two"], he=["ששתיים"])),
    dict(id="c4", en="Step four, the answer itself: about five passes a day, in two series. Each pass lasts about eight minutes at most, and in all, about half an hour of contact.",
         he="צעד רביעי, התשובה עצמה: כחמש חליפות ביממה, בשתי סדרות. כל חליפה נמשכת לכל היותר כשמונה דקות, ובסך הכול כחצי שעה של קשר.",
         say="צעד רביעי, התשובה עצמה: כחמש חֲלִיפוֹת ביממה, בשתי סְדָרוֹת. כל חֲלִיפָה נמשכת לכל היותר כשמונה דקות, ובסך הכול כחצי שעה של קשר.",
         cues=dict(en=["five", "two", "eight", "half"], he=["כחמש", "בשתי", "כשמונה", "כחצי"])),
    dict(id="c5", en="All the rest, more than ninety-seven percent of the day, is silence.",
         he="כל השאר, יותר מ-97 אחוזים מהיממה, הוא דממה.",
         say="כל השאר, יותר מתשעים ושבעה אחוזים מהיממה, הוא דְּמָמָה.",
         cues=dict(en=["silence"], he=["דממה"]), hold=0.5),
    # ---- D · Step 5: at what hour, and in what light
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Step five: at what time? The time isn't fixed. The orbital plane drifts, and the passes come about twenty-four minutes earlier every day.",
         he="צעד חמישי: באיזו שעה? השעה לא קבועה. מישור המסלול נודד, והחליפות מקדימות בכ-24 דקות בכל יום.",
         say="צעד חמישי: באיזו שעה? השעה לא קבועה. מישור המסלול נודד, וְהַחֲלִיפוֹת מקדימות בכעשרים וארבע דקות בכל יום.",
         cues=dict(en=["isn't", "come"], he=["לא", "מקדימות"])),
    dict(id="d2", en="So each series alternates between weeks of a peak light period, when all its passes are in daylight, and weeks of a dark period, when they are all at night.",
         he="לכן כל סדרה עוברת לסירוגין שבועות של תקופת שיא אור, שבהם כל החליפות שלה באור יום, ושבועות של תקופת חושך, שבהם כולן בלילה.",
         say="לכן כל סִדְרָה עוברת לסירוגין שבועות של תקופת שיא אור, שבהם כל הַחֲלִיפוֹת שלה באור יום, ושבועות של תקופת חושך, שבהם כולן בלילה.",
         cues=dict(en=["peak", "dark"], he=["שיא", "חושך"])),
    dict(id="d3", en="And to see the station with your own eyes, you have only the twilight window: dark ground, and a satellite still lit.",
         he="ומי שרוצה לראות את התחנה בעיניים, נשאר לו רק חלון הדמדומים: הקרקע חשוכה, והלוויין עדיין מואר.",
         cues=dict(en=["twilight", "dark", "satellite"], he=["חלון", "הקרקע", "והלוויין"]), hold=0.5),
    # ---- E · The same five steps for every satellite
    dict(id="T4", dur=0.6),
    dict(id="e1", en="That's the answer for one satellite and one place. But the same steps work for any satellite: inclination, shift, coverage, passes, light.",
         he="זו התשובה ללוויין אחד ולמקום אחד. אבל הדרך נכונה לכל לוויין: נטייה, הזזה, תחום, חליפות, אור.",
         say="זו התשובה ללוויין אחד ולמקום אחד. אבל הדרך נכונה לכל לוויין: נטייה, הֲזָזָה, תחום, חֲלִיפוֹת, אור.",
         cues=dict(en=["inclination", "shift", "coverage", "passes", "light"], he=["נטייה", "הזזה", "תחום", "חליפות", "אור"])),
    dict(id="e2", en="What changes is the numbers. At the height of a GPS satellite, one pass lasts hours, and in geostationary orbit it never ends.",
         he="מה שמשתנה הוא המספרים. בגובה של לוויין GPS חליפה אחת נמשכת שעות, ובמסלול גאוסטציונרי היא לא נגמרת אף פעם.",
         say="מה שמשתנה הוא המספרים. בגובה של לוויין ג׳י פי אס חֲלִיפָה אחת נמשכת שעות, ובמסלול גֵּאוֹסְטַצְיוֹנָרִי היא לא נגמרת אף פעם.",
         cues=dict(en=["hours", "never"], he=["שעות", "לא"]), hold=0.5),
    # ---- F · The assumptions, and the pass table
    dict(id="T5", dur=0.6),
    dict(id="f1", en="In this chapter we assumed a circular orbit, a smooth round Earth, a horizon without mountains, and a cylindrical shadow. The orbital plane's drift we took as given.",
         he="לאורך הפרק הנחנו מסלול מעגלי, כדור ארץ חלק ועגול, אופק בלי הרים, וצל בצורת גליל. את נדידת מישור המסלול קיבלנו כעובדה.",
         say="לאורך הפרק הנחנו מסלול מעגלי, כדור ארץ חָלָק ועגול, אופק בלי הָרִים, וְצֵל בצורת גליל. את נדידת מישור המסלול קיבלנו כעובדה.",
         cues=dict(en=["circular", "smooth", "horizon", "cylindrical", "orbital"], he=["מעגלי", "כדור", "אופק", "וצל", "נדידת"])),
    dict(id="f2", en="In real life, nobody computes passes by hand. Prediction software takes the latest orbit data, and produces a pass table for each station, accurate to the second.",
         he="במציאות אף אחד לא מחשב חליפות ביד. תוכנת חיזוי מקבלת את נתוני המסלול העדכניים, ומפיקה לכל תחנה לוח חליפות, מדויק לשנייה.",
         say="במציאות אף אחד לא מחשב חֲלִיפוֹת ביד. תוכנת חיזוי מקבלת את נתוני המסלול העדכניים, ומפיקה לכל תחנה לוח חֲלִיפוֹת, מדויק לשנייה.",
         cues=dict(en=["Prediction", "pass"], he=["תוכנת", "לוח"])),
    dict(id="f3", en="What this chapter gives you is the ability to understand that table, and to know in advance what it will likely show.",
         he="מה שהפרק נותן הוא היכולת להבין את הלוח הזה, ולדעת מראש מה סביר שיופיע בו.",
         cues=dict(en=["understand"], he=["להבין"]), hold=0.5),
    # ---- G · The bridge to chapter 4
    dict(id="T6", dur=0.6),
    dict(id="g1", en="Until now the orbit was given, and we asked what follows from it. Now we can turn the question around.",
         he="עד עכשיו המסלול היה נתון, ושאלנו מה יוצא ממנו. עכשיו אפשר להפוך את השאלה.",
         cues=dict(en=["turn"], he=["להפוך"])),
    dict(id="g2", en="Which orbit gives the passes and the light a mission needs? How do you choose an orbit for a mission? That's the next chapter.",
         he="איזה מסלול ייתן את החליפות ואת התאורה שהמשימה צריכה? איך בוחרים מסלול למשימה? זה הפרק הבא.",
         say="איזה מסלול ייתן את הַחֲלִיפוֹת ואת התאורה שהמשימה צריכה? איך בוחרים מסלול למשימה? זה הפרק הבא.",
         cues=dict(en=["How", "next"], he=["איך", "הפרק"]), hold=1.6),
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
    "en": {"A": ["s1", "s2", "a1", "a2"],
           "B": ["a3", "b1", "b2"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "e1", "e2"],
           "E": ["f1", "f2", "f3", "g1", "g2"]},
    "he": {"A": ["s1", "s2", "a1", "a2"],
           "B": ["a3", "b1", "b2"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "e1", "e2"],
           "E": ["f1", "f2", "f3", "g1", "g2"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("s1", "מֵעָלַיי", "me'alay (above me); two yods", "me'alay"),
    ("a1", "וְצוֹפֶה", "gender homograph (masculine -e / feminine -a)", "ve-tsofe"),
    ("a2", "עִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikva"),
    ("a2", "הַמַּפָּה", "homograph: mapa (map) vs mi-po (from here)", "ha-mapa"),
    ("b1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b1", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("b2", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("b2", "הַצּוֹפֶה", "gender homograph (masculine -e / feminine -a)", "ha-tsofe"),
    ("c2", "הַגְבָּהָה", "technical term hagbaha (elevation)", "hagbaha"),
    ("c2", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("c3", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("c4", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("c4", "סְדָרוֹת", "sdarot (plural of sidra); often misread sidrot", "sdarot"),
    ("c4", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("c5", "דְּמָמָה", "chapter term 'silence' (out of contact); rare word", "demama"),
    ("d1", "וְהַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ve-ha-halifot"),
    ("d2", "סִדְרָה", "sidra (series)", "sidra"),
    ("d2", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
    ("e1", "הֲזָזָה", "technical term hazaza (shift): similar letters in a row", "hazaza"),
    ("e1", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("e2", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("e2", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("f1", "חָלָק", "homograph: halak (smooth) vs helek (a part)", "halak"),
    ("f1", "הָרִים", "homograph: harim (mountains) vs herim (lifted)", "harim"),
    ("f1", "וְצֵל", "short word with a prefix: ve-tsel (and a shadow)", "ve-tsel"),
    ("f2", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("g2", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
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
