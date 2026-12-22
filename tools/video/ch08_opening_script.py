"""Apollo chapter 8 opening video, "A car from five hundred kilometers up" (2026-12-22): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch08_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/opening.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms as they are spoken, and niqqud on every word in MARKED (a homograph, a technical term, a
           loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Numbers follow the chapter's opening (content/opening.html; R = 6,371 km, GM = 398,600.4418 km^3/s^2): a commercial
imaging satellite passes more than 500 km up at 7.6 km/s (7.62 at 500 km) and its picture shows the shape of a parked
car; a 30 cm detail from 500 km is 0.6 millionths of a radian, like 1 mm seen from 1.7 km; the eye resolves about 300
millionths of a radian, 150 m from that height: a stadium, not a car; everything in the camera is a trade-off:
sharpness against light, mirror size against weight, fine detail against wide area. The five links of the chain are
the questions of the chapter's five topics; the chapter is the base for chapters 9 (signals), 10 (radar) and 12 (image
processing).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    # ---- A · The hook: the shape of a car, from more than 500 km
    dict(id="s1", en="Open a picture from a commercial imaging satellite, and zoom in all the way.",
         he="פתחו תמונה של לוויין צילום מסחרי, והגדילו אותה עד הסוף.",
         say="פִּתְחוּ תמונה של לוויין צילום מסחרי, וְהַגְדִּילוּ אותה עד הסוף.",
         cues=dict(en=["picture", "zoom"], he=["תמונה", "והגדילו"]), hold=0.3),
    dict(id="a1", en="Cars are parked along the street, and you can see the shape of each one: the hood, the windshield, the shadow it casts.",
         he="ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מכסה המנוע, השמשה הקדמית, והצל שהיא מטילה.",
         say="ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מִכְסֵה המנוע, הַשִּׁמְשָׁה הקדמית, והצל שהיא מטילה.",
         cues=dict(en=["shape", "hood", "windshield", "shadow"], he=["הצורה", "מכסה", "השמשה", "והצל"])),
    dict(id="a2", en="The satellite that took the picture passed more than five hundred kilometers overhead, at seven point six kilometers a second.",
         he="הלוויין שצילם אותן חלף מעליהן בגובה של יותר מ-500 ק״מ, במהירות של 7.6 ק״מ בשנייה.",
         say="הלוויין שצילם אותן חלף מעליהן בגובה של יותר מחמש מאות קילומטר, במהירות של שבע נקודה שש קילומטר בשנייה.",
         cues=dict(en=["five", "seven"], he=["מחמש", "שבע"])),
    dict(id="a3", en="A thirty-centimeter detail from that height is like one millimeter, seen from one point seven kilometers away.",
         he="פרט של 30 ס״מ מגובה כזה הוא כמו מילימטר אחד, שרואים ממרחק של 1.7 ק״מ.",
         say="פְּרָט של שלושים סנטימטר מִגּוֹבַהּ כזה הוא כמו מילימטר אחד, שרואים ממרחק של אחת נקודה שבע קילומטר.",
         cues=dict(en=["thirty-centimeter", "millimeter"], he=["שלושים", "מילימטר"]), hold=0.8),
    # ---- B · The eye, the zoom, and the trade-offs
    dict(id="T1", dur=0.6),
    dict(id="b1", en="If you were up there yourself, your eye would only make out details of about a hundred fifty meters.",
         he="אילו הייתם שם למעלה בעצמכם, העין שלכם הייתה מבחינה רק בפרטים של כ-150 מטר.",
         say="אילו הייתם שָׁם למעלה בעצמכם, העין שלכם הייתה מַבְחִינָה רק בפרטים של כמאה וחמישים מטר.",
         cues=dict(en=["eye", "hundred"], he=["העין", "כמאה"])),
    dict(id="b2", en="A stadium, yes. A car, no.",
         he="אצטדיון הייתם רואים. מכונית, לא.",
         cues=dict(en=["stadium", "car"], he=["אצטדיון", "מכונית"])),
    dict(id="b3", en="So what does the camera have that the eye doesn't? And why not just add zoom, until you can read a license plate?",
         he="אז מה יש במצלמה שאין בעין? ולמה אי אפשר פשוט להוסיף זום, עד שרואים לוחית רישוי?",
         cues=dict(en=["camera", "zoom", "plate"], he=["במצלמה", "זום", "לוחית"])),
    dict(id="b4", en="It turns out everything in such a camera is a trade-off: sharpness against light, mirror size against the satellite's weight, fine detail against wide area.",
         he="מתברר שכל דבר במצלמה כזאת הוא פשרה: בין חדות לכמות האור, בין גודל המראה למשקל הלוויין, בין פרט קטן לשטח גדול.",
         say="מתברר שכל דבר במצלמה כזאת הוא פשרה: בין חַדּוּת לכמות האור, בין גודל הַמַּרְאָה למשקל הלוויין, בין פְּרָט קטן לשטח גדול.",
         cues=dict(en=["sharpness", "mirror", "detail"], he=["חדות", "המראה", "פרט"]), hold=0.8),
    # ---- C · The chapter as a chain of five links
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The chapter is built as a chain, from the car to the picture, with five links.",
         he="הפרק בנוי כשרשרת, מהמכונית אל התמונה, ובה חמש חוליות.",
         say="הפרק בנוי כשרשרת, מהמכונית אֶל התמונה, ובה חמש חוּלְיוֹת.",
         cues=dict(en=["chain", "five"], he=["כשרשרת", "חמש"])),
    dict(id="c2", en="First: what leaves the car? Light, which is a wave, and also a stream of small portions.",
         he="הראשונה: מה יוצא מהמכונית? אור, שהוא גל, וגם זרם של מנות.",
         say="הראשונה: מה יוצא מהמכונית? אור, שהוא גל, וגם זרם של מָנוֹת.",
         cues=dict(en=["First", "wave", "portions"], he=["הראשונה", "גל", "מנות"])),
    dict(id="c3", en="Second: how do you gather that light into a sharp image? With a pinhole, a lens and a mirror.",
         he="השנייה: איך אוספים את האור לתמונה חדה? בנקב, בעדשה ובמראה.",
         say="השנייה: איך אוספים את האור לתמונה חדה? בְּנֶקֶב, בעדשה וּבְמַרְאָה.",
         cues=dict(en=["Second", "pinhole", "lens", "mirror"], he=["השנייה", "בנקב", "בעדשה", "ובמראה"])),
    dict(id="c4", en="Third: which light is worth measuring, and what does it tell about what it met on the way?",
         he="השלישית: איזה אור כדאי למדוד, ומה הוא מספר על מה שפגש בדרך?",
         say="השלישית: איזה אור כדאי למדוד, ומה הוא מְסַפֵּר על מה שפגש בדרך?",
         cues=dict(en=["Third", "tell"], he=["השלישית", "מספר"])),
    dict(id="c5", en="Fourth: what sets the smallest detail you can see from space?",
         he="הרביעית: מה קובע את הפרט הקטן ביותר שאפשר לראות מהחלל?",
         say="הרביעית: מה קובע את הַפְּרָט הקטן ביותר שאפשר לראות מהחלל?",
         cues=dict(en=["Fourth", "smallest"], he=["הרביעית", "הקטן"])),
    dict(id="c6", en="And fifth: how does a row of detectors turn light into numbers, and why is it the amount of light that limits the zoom?",
         he="והחמישית: איך שורה של גלאים הופכת אור למספרים, ולמה דווקא כמות האור מגבילה את הזום?",
         say="והחמישית: איך שורה של גַּלָּאִים הופכת אור לְמִסְפָּרִים, ולמה דווקא כמות האור מגבילה את הזום?",
         cues=dict(en=["fifth", "numbers", "limits"], he=["והחמישית", "למספרים", "מגבילה"]), hold=0.6),
    # ---- D · What you will be able to do; into topic 1
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end you'll place a wavelength on the spectrum, and explain why a satellite's telescope is built from mirrors.",
         he="בסוף הפרק תדעו למקם אורך גל על הספקטרום, ולהסביר למה טלסקופ של לוויין בנוי ממראות.",
         say="בסוף הפרק תדעו למקם אורך גל על הַסְּפֶּקְטְרוּם, ולהסביר למה טלסקופ של לוויין בנוי מִמַּרְאוֹת.",
         cues=dict(en=["spectrum", "mirrors"], he=["הספקטרום", "ממראות"])),
    dict(id="d2", en="You'll read a false-color image, and work out the size of a pixel on the ground.",
         he="תדעו לקרוא תמונה בצבע כוזב, ולחשב את גודל הפיקסל על הקרקע.",
         say="תדעו לקרוא תמונה בצבע כּוֹזֵב, ולחשב את גודל הפיקסל על הקרקע.",
         cues=dict(en=["false-color", "pixel"], he=["כוזב", "הפיקסל"])),
    dict(id="d3", en="And you'll explain why you can't just keep shrinking the pixel.",
         he="ותדעו להסביר למה אי אפשר פשוט להקטין את הפיקסל עוד ועוד.",
         cues=dict(en=["shrinking"], he=["להקטין"])),
    dict(id="d4", en="This chapter is also the base for the ones that follow: signals, radar and image processing.",
         he="הפרק הזה הוא גם הבסיס לפרקים הבאים: לאותות, למכ״ם ולעיבוד תמונה.",
         say="הפרק הזה הוא גם הבסיס לפרקים הבאים: לאותות, לְמַכָּם ולעיבוד תמונה.",
         cues=dict(en=["signals", "radar", "image"], he=["לאותות", "למכם", "ולעיבוד"]), hold=0.4),
    dict(id="d5", en="It all rests on what you already know: speed in low orbit, the ground track, the sun-synchronous orbit, and the fact that every body radiates heat.",
         he="הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עקבת קרקע, מסלול הליוסינכרוני, והעובדה שכל גוף קורן חום.",
         say="הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עִקְבַת קרקע, מסלול הֶלְיוֹסִינְכְרוֹנִי, והעובדה שכל גוף קוֹרֵן חוֹם.",
         cues=dict(en=["speed", "ground", "sun-synchronous", "heat"], he=["מהירות", "עקבת", "הליוסינכרוני", "חום"])),
    dict(id="d6", en="The math is multiplying, dividing and powers of ten. Heavier calculations wait on the side, for those who want them.",
         he="והמתמטיקה: כפל, חילוק וחזקות של 10. חישובים כבדים יותר מחכים בצד, למי שרוצה.",
         say="והמתמטיקה: כפל, חילוק וחזקות של עשר. חישובים כבדים יותר מחכים בצד, למי שרוצה.",
         cues=dict(en=["powers", "Heavier"], he=["וחזקות", "כבדים"]), hold=0.4),
    dict(id="d7", en="We start with what leaves the car. And to understand light, we begin with something simpler: a rope.",
         he="מתחילים ממה שיוצא מהמכונית. וכדי להבין אור, נתחיל מדבר פשוט יותר: חבל.",
         say="מתחילים ממה שיוצא מהמכונית. וכדי להבין אור, נתחיל מדבר פשוט יותר: חֶבֶל.",
         cues=dict(en=["car", "rope"], he=["מהמכונית", "חבל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "פִּתְחוּ", "homograph: pitchu (open!, imperative) vs patchu (they opened)", "pitchu"),
    ("s1", "וְהַגְדִּילוּ", "homograph: ve-hagdilu (and enlarge!, imperative) vs ve-higdilu (and they enlarged)", "ve-hagdilu"),
    ("a1", "מִכְסֵה", "homograph: mikhse (the cover of) vs mekhase (covers) / mikhsa (a quota)", "mikhse"),
    ("a1", "הַשִּׁמְשָׁה", "rare word: shimsha (a windshield, a pane); can be read ha-shemesh with a suffix", "ha-shimsha"),
    ("a3", "פְּרָט", "homograph: prat (a detail) vs peret / parat", "prat"),
    ("a3", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("b1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b1", "מַבְחִינָה", "homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of)", "mavchina"),
    ("b4", "חַדּוּת", "homograph: chadut (sharpness) vs chadot (sharp, feminine plural)", "chadut"),
    ("b4", "הַמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ha-mar'a"),
    ("b4", "פְּרָט", "homograph: prat (a detail) vs peret / parat", "prat"),
    ("c1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c1", "חוּלְיוֹת", "rare word: chulyot (links of a chain)", "chulyot"),
    ("c2", "מָנוֹת", "homograph: manot (portions) vs minut / monot", "manot"),
    ("c3", "בְּנֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "be-nekev"),
    ("c3", "וּבְמַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "u-ve-mar'a"),
    ("c4", "מְסַפֵּר", "homograph: mesaper (tells) vs mispar (a number)", "mesaper"),
    ("c5", "הַפְּרָט", "homograph: prat (a detail) vs peret / parat", "ha-prat"),
    ("c6", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("c6", "לְמִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "le-misparim"),
    ("d1", "הַסְּפֶּקְטְרוּם", "loanword (the spectrum)", "ha-spektrum"),
    ("d1", "מִמַּרְאוֹת", "homograph: mi-mar'ot (from mirrors) vs mer'ot", "mi-mar'ot"),
    ("d2", "כּוֹזֵב", "rare word: kozev (false)", "kozev"),
    ("d4", "לְמַכָּם", "acronym read as a word: makam (radar)", "le-makam"),
    ("d5", "עִקְבַת", "construct state of ikva (ground track of)", "ikvat"),
    ("d5", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("d5", "קוֹרֵן", "homograph: koren (radiates) vs karan (radiated) / keren (a ray)", "koren"),
    ("d5", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("d7", "חֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "chevel"),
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
