"""Apollo chapter 12 opening video, "What does a satellite really send?" (2026-12-22): the narration, one row per change
on screen.

It opens the chapter page: a hook, the chapter's guiding question, its five topic questions as a map, and the way into
topic 1 (user rule, 2026-12-21: the opening runs 2:15 to 3:00, never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch12_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/opening.script.md). Row format as in
ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Facts, all from the chapter (content/opening.html, content/topic-01.html; fact log plan/01-sources.md): the chapter's
landscape (fields, river, road, village) seen up close is squares with a number in each, 0 black to 255 white; water
around 50, the road around 100, a concrete roof above 230; the ground station receives a stream of zeros and ones, not
a picture; Sentinel-2 images a 290 km strip in 13 bands (f5), some invisible to the eye, and makes about 1.3 billion
bits per second of imaging (f6); its downlink carries less than half of that (560 Mbit/s, f8), and only in the
minutes of contact; sent raw, most images would stay in memory and be erased; yet more than 1.5 TB of images a day come
down from the two satellites (f11); the numbers users get are not exactly the measured ones, but close enough; the
guiding question and the five topic questions (data/00-meta.json, content/topic-0K.html); prerequisites from chapters 8
and 9 (content/opening.html).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    # ---- A · The zoom: an image is numbers
    dict(id="s1", en="Here is a landscape seen from above: fields, a river, a road and a small village. Let's zoom in.",
         he="הנה נוף שצולם מלמעלה: שדות, נהר, כביש וכפר קטן. בואו נתקרב אליו.",
         cues=dict(en=["fields", "zoom"], he=["שדות", "נתקרב"]), hold=0.3),
    dict(id="a1", en="Up close it breaks into squares, each one a single shade. Closer still, and every square holds a number.",
         he="מקרוב הנוף מתפרק לריבועים, ובכל ריבוע גוון אחד. עוד קצת, ובכל ריבוע מופיע מספר.",
         say="מקרוב הנוף מתפרק לריבועים, ובכל ריבוע גוון אחד. עוד קצת, ובכל ריבוע מופיע מִסְפָּר.",
         cues=dict(en=["squares", "number"], he=["לריבועים", "מספר"])),
    dict(id="a2", en="The water is dark, around fifty. The road is brighter, around a hundred. A concrete roof in the village is almost white, above two hundred thirty.",
         he="המים כהים, סביב 50. הכביש בהיר יותר, סביב 100. וגג בטון בכפר כמעט לבן, מעל 230.",
         say="המים כהים, סביב חמישים. הכביש בהיר יותר, סביב מאה. וגג בטון בכפר כמעט לבן, מעל מאתיים ושלושים.",
         cues=dict(en=["water", "road", "roof"], he=["המים", "הכביש", "וגג"])),
    dict(id="a3", en="What reaches the ground station is not a picture. It's a long stream of numbers, written in zeros and ones.",
         he="לתחנת הקרקע לא מגיעה תמונה. מגיע רצף ארוך של מספרים, כתובים באפסים ובאחדות.",
         say="לתחנת הקרקע לא מגיעה תמונה. מגיע רצף ארוך של מִסְפָּרִים, כתובים באפסים ובאחדות.",
         cues=dict(en=["picture", "stream", "zeros"], he=["תמונה", "רצף", "באפסים"]), hold=0.6),
    # ---- B · Too many numbers for the downlink
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The Sentinel two satellite images a strip two hundred ninety kilometers wide, in thirteen colors, some of them colors the eye can't see.",
         he="הלוויין Sentinel-2 מצלם רצועה ברוחב 290 קילומטר, ב-13 צבעים, וחלקם צבעים שהעין לא רואה.",
         say="הלוויין סֶנְטִינֶל שתיים מצלם רצועה ברוחב מאתיים ותשעים קילומטר, בשלושה עשר צבעים, וחלקם צבעים שהעין לא רואה.",
         cues=dict(en=["strip", "thirteen", "eye"], he=["רצועה", "בשלושה", "שהעין"])),
    dict(id="b2", en="Every second of imaging, about one point three billion bits are born on board.",
         he="בכל שנייה של צילום נולדים אצלו כ-1.3 מיליארד ביטים.",
         say="בכל שנייה של צילום נולדים אצלו כאחת נקודה שלוש מיליארד ביטים.",
         cues=dict(en=["second", "billion"], he=["שנייה", "מיליארד"])),
    dict(id="b3", en="But the radio link that brings them down carries less than half of that, and only in the minutes when the satellite is in contact with the ground.",
         he="אבל ערוץ הרדיו שמוריד אותם לקרקע מעביר פחות מחצי מזה, ורק בדקות שבהן יש ללוויין קשר עם הקרקע.",
         say="אבל ערוץ הרדיו שמוריד אותם לקרקע מעביר פחות מחצי מזה, ורק בדקות שבהן יש ללוויין קֶשֶׁר עם הקרקע.",
         cues=dict(en=["link", "half", "contact"], he=["ערוץ", "מחצי", "קשר"])),
    dict(id="b4", en="If it sent every bit as it is, most of the images would stay in its memory and be erased.",
         he="אילו הלוויין היה שולח את כל הביטים כמו שהם, רוב התמונות היו נשארות בזיכרון שלו ונמחקות.",
         cues=dict(en=["every", "memory"], he=["הביטים", "בזיכרון"]), hold=0.5),
    dict(id="b5", en="And yet every day more than one and a half terabytes of images come down from the two satellites, and farmers and climate researchers measure from them without a second thought.",
         he="ובכל זאת, בכל יום יורדים לקרקע יותר מטרה-בייט וחצי של תמונות משני הלוויינים, וחקלאים וחוקרי אקלים מודדים מהן בלי לחשוב פעמיים.",
         say="ובכל זאת, בכל יום יורדים לקרקע יותר מִטֶּרָה בייט וחצי של תמונות מִשְּׁנֵי הלוויינים, וחקלאים וחוקרי אקלים מודדים מהן בלי לחשוב פעמיים.",
         cues=dict(en=["terabytes", "farmers"], he=["מטרה", "וחקלאים"])),
    dict(id="b6", en="The numbers they get aren't exactly the ones the sensor measured, but they're close enough. Someone decided what may be given up.",
         he="המספרים שהם מקבלים אינם בדיוק המספרים שהחיישן מדד, אבל הם קרובים מספיק. מישהו החליט על מה מותר לוותר.",
         say="הַמִּסְפָּרִים שהם מקבלים אינם בדיוק הַמִּסְפָּרִים שהחיישן מדד, אבל הם קרובים מספיק. מישהו החליט על מה מותר לוותר.",
         cues=dict(en=["exactly", "close", "decided"], he=["בדיוק", "קרובים", "החליט"]), hold=0.8),
    # ---- C · The chapter's question, and its five steps
    dict(id="T2", dur=0.6),
    dict(id="c1", en="That's the chapter's question: how does an image become numbers, and how do you shrink it without losing it?",
         he="זו השאלה של הפרק: איך תמונה הופכת למספרים, ואיך מקטינים אותה בלי לאבד אותה?",
         say="זו השאלה של הפרק: איך תמונה הופכת לְמִסְפָּרִים, ואיך מקטינים אותה בלי לאבד אותה?",
         cues=dict(en=["numbers", "shrink"], he=["למספרים", "מקטינים"]), hold=0.4),
    dict(id="c2", en="We'll answer it in five steps. First: how does an image become a table of numbers?",
         he="נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מספרים?",
         say="נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מִסְפָּרִים?",
         cues=dict(en=["five", "First"], he=["בחמישה", "הראשון"])),
    dict(id="c3", en="Second: how do you see detail in an image where every pixel is nearly the same shade?",
         he="השני: איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?",
         cues=dict(en=["Second"], he=["השני"])),
    dict(id="c4", en="Third: how do you clean noise out of an image without erasing its detail?",
         he="השלישי: איך מנקים תמונה מרעש בלי למחוק את הפרטים?",
         cues=dict(en=["Third"], he=["השלישי"])),
    dict(id="c5", en="Fourth: how do you shrink a file and get it back exactly, bit for bit?",
         he="הרביעי: איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?",
         cues=dict(en=["Fourth"], he=["הרביעי"])),
    dict(id="c6", en="And fifth: what do you give up to shrink it tenfold, and who decides?",
         he="והחמישי: על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?",
         cues=dict(en=["fifth", "decides"], he=["והחמישי", "מחליט"]), hold=0.6),
    # ---- D · The way in: the satellite again, what you need, topic 1
    dict(id="T3", dur=0.6),
    dict(id="d1", en="At the end we'll come back to the satellite, and work out ourselves how much it must compress to bring down what it imaged.",
         he="בסוף נחזור ללוויין, ונחשב בעצמנו כמה הוא חייב לדחוס כדי להוריד את מה שצילם.",
         cues=dict(en=["satellite", "compress"], he=["ללוויין", "לדחוס"])),
    dict(id="d2", en="All it takes is school arithmetic, plus a reminder from chapters eight and nine: pixels, bands, bits and noise.",
         he="צריך רק חשבון של בית ספר, ותזכורת מפרקים 8 ו-9: פיקסלים, ערוצים, ביטים ורעש.",
         say="צריך רק חשבון של בית סֵפֶר, ותזכורת מפרקים שמונה ותשע: פיקסלים, ערוצים, ביטים ורעש.",
         cues=dict(en=["arithmetic", "eight"], he=["חשבון", "שמונה"])),
    dict(id="d3", en="We start with the simplest question: what is actually written inside one pixel?",
         he="מתחילים מהשאלה הפשוטה ביותר: מה בעצם כתוב בתוך פיקסל אחד?",
         cues=dict(en=["simplest", "pixel"], he=["הפשוטה", "פיקסל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "d1", "d2", "d3"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "d1", "d2", "d3"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("a3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b1", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("b3", "קֶשֶׁר", "homograph: kesher (contact, a link) vs kashar (he tied)", "kesher"),
    ("b5", "מִטֶּרָה", "homograph: mi-tera (than a tera-, in terabyte) vs matara (a target)", "mi-tera"),
    ("b5", "מִשְּׁנֵי", "homograph: mi-shnei (from the two) vs mi-sheni (from the second)", "mi-shnei"),
    ("b6", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("b6", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("c1", "לְמִסְפָּרִים", "homograph: le-misparim (into numbers) vs mesaprim (tell)", "le-misparim"),
    ("c2", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("d2", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (he counted)", "sefer"),
]


def spoken(rid, lang):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang):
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


_cue_indices()
