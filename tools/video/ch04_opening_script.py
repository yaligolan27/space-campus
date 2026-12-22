"""Apollo chapter 4 opening video, "How do you choose an orbit for a mission?" (2026-12-09): the narration, one row per change
on screen. Two versions, English and Hebrew (the captions are Hebrew in both); the English version is recorded first.

Single source of truth for build_timeline.py (run it with --video ch04_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/opening.script.md). Row format as in ch01_t4_script.py:
  en       the English narration, word for word as the voice reads it (numbers and units in words); it is never shown
  he       the Hebrew narration, which is also the caption in both versions
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages (cue k is the same picture change); turned into indices below, counted in
           the text the voice reads (en, or say for Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized Hebrew
word and its reading.
Numbers follow the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2): the geostationary altitude 35,786 km ("almost
36,000"); a low imaging satellite crosses the sky in under ten minutes and laps the Earth in about an hour and a half
(92.8 min at 420 km, 100 min at 786 km); navigation satellites at 20,200 km, about fifty times the station's 420 km (48);
the line the learner will read at the end: 786 km, sun-synchronous, 10:30, a 10-day repeat cycle (Sentinel-2).
"""

ROWS = [
    # ---- S · Title beat and the hook: a dish that never moves
    dict(id="S0", dur=1.2),
    dict(id="s1", en="A satellite dish on the neighbors' roof has been aimed at the same point in the sky for ten years, and nobody touches it.",
         he="צלחת לוויין על הגג של השכנים מכוונת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה.",
         say="צַלַּחַת לוויין על הגג של השכנים מְכֻוֶּנֶת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה.",
         cues=dict(en=["point", "ten"], he=["נקודה", "עשר"]), hold=0.3),
    # ---- A · Three satellites, three very different orbits
    dict(id="a1", en="It has no motor, and it isn't tracking anything. And yet, the broadcast never stops.",
         he="אין לה מנוע, והיא לא עוקבת אחרי שום דבר. ובכל זאת, השידור לא נפסק.",
         cues=dict(en=["motor", "broadcast"], he=["מנוע", "השידור"])),
    dict(id="a2", en="Its satellite is almost thirty-six thousand kilometers above the equator, and seems to hang in place.",
         he="הלוויין שלה נמצא כמעט 36,000 ק״מ מעל קו המשווה, ונראה תלוי במקום.",
         say="הלוויין שלה נמצא כמעט שלושים ושישה אלף קילומטר מעל קו המשווה, וְנִרְאֶה תלוי במקום.",
         cues=dict(en=["thirty-six", "hang"], he=["שלושים", "תלוי"])),
    dict(id="a3", en="An imaging satellite, though, doesn't stay for a moment: it crosses the sky in under ten minutes, and it's gone.",
         he="לוויין צילום, לעומת זאת, לא נשאר לרגע: הוא חוצה את השמיים בפחות מעשר דקות, ונעלם.",
         say="לוויין צילום, לעומת זאת, לא נשאר לרגע: הוא חוֹצֶה את השמיים בפחות מעשר דקות, ונעלם.",
         cues=dict(en=["crosses", "gone"], he=["חוצה", "ונעלם"])),
    dict(id="a4", en="It flies only a few hundred kilometers above the ground, and circles the Earth about once every hour and a half.",
         he="הוא טס כמה מאות קילומטרים בלבד מעל הקרקע, ומקיף את כדור הארץ בערך בכל שעה וחצי.",
         cues=dict(en=["hundred", "circles"], he=["מאות", "ומקיף"])),
    dict(id="a5", en="And right now your phone is receiving signals from navigation satellites, fifty times farther than the space station.",
         he="ולטלפון שלכם מגיעים ברגע זה אותות מלווייני ניווט, רחוקים פי חמישים מתחנת החלל.",
         cues=dict(en=["signals", "fifty"], he=["אותות", "חמישים"])),
    dict(id="a6", en="All three are satellites. All three orbit the same Earth, and obey the same laws you learned in earlier chapters.",
         he="שלושתם לוויינים. שלושתם מקיפים את אותו כדור הארץ, ומצייתים לאותם חוקים שלמדתם בפרקים הקודמים.",
         cues=dict(en=["orbit", "laws"], he=["מקיפים", "חוקים"])),
    dict(id="a7", en="And yet their orbits are completely different: in altitude, shape and direction. Why?",
         he="ובכל זאת, המסלולים שלהם שונים לגמרי: בגובה, בצורה ובכיוון. למה?",
         cues=dict(en=["Why"], he=["למה"]), hold=1.0),
    # ---- B · The orbit is the first decision, and every orbit is a deal
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Because an orbit is never chosen by chance. It's the first decision in planning any space mission.",
         he="כי מסלול לא בוחרים במקרה. הוא ההחלטה הראשונה בתכנון של כל משימת חלל.",
         cues=dict(en=["first"], he=["הראשונה"])),
    dict(id="b2", en="It decides what the satellite sees, in how much detail, how often, and in what light.",
         he="הוא קובע מה הלוויין רואה, באיזה פירוט, כל כמה זמן, ובאיזה אור.",
         say="הוא קובע מה הלוויין רוֹאֶה, באיזה פירוט, כל כמה זמן, ובאיזה אור.",
         cues=dict(en=["sees", "detail", "often", "light"], he=["רואה", "פירוט", "זמן", "אור"])),
    dict(id="b3", en="It also decides how many satellites you need, and what it all costs.",
         he="והוא קובע גם כמה לוויינים צריך, וכמה כל זה יעלה.",
         say="והוא קובע גם כמה לוויינים צריך, וכמה כל זה יַעֲלֶה.",
         cues=dict(en=["satellites", "costs"], he=["לוויינים", "יעלה"])),
    dict(id="b4", en="And no single orbit is good for everything. To see why, let's try swapping them.",
         he="ואין מסלול אחד שטוב לכול. כדי לראות למה, ננסה להחליף ביניהם.",
         cues=dict(en=["swapping"], he=["להחליף"])),
    dict(id="b5", en="Raise the imaging satellite up high, so it sees more. It really does see more, but the details are lost.",
         he="נעלה את לוויין הצילום גבוה, כדי שיראה יותר. הוא באמת רואה יותר, אבל הפרטים נעלמים.",
         say="נַעֲלֶה את לוויין הצילום גבוה, כדי שיראה יותר. הוא באמת רוֹאֶה יותר, אבל הפרטים נעלמים.",
         cues=dict(en=["Raise", "really", "details"], he=["נעלה", "באמת", "הפרטים"])),
    dict(id="b6", en="Bring the TV satellite down close, for a strong signal. Now it passes in minutes, and the dish loses it.",
         he="נוריד את לוויין הטלוויזיה קרוב, כדי שהאות יהיה חזק. עכשיו הוא חולף בדקות, והצלחת מאבדת אותו.",
         say="נוריד את לוויין הטלוויזיה קרוב, כדי שהאות יהיה חזק. עכשיו הוא חולף בדקות, וְהַצַּלַּחַת מאבדת אותו.",
         cues=dict(en=["Bring", "strong", "passes", "loses"], he=["נוריד", "חזק", "חולף", "מאבדת"])),
    dict(id="b7", en="Every orbit gives something, and takes something else. Every orbit is a deal.",
         he="כל מסלול נותן משהו, ולוקח משהו אחר. כל מסלול הוא עסקה.",
         say="כל מסלול נותן משהו, ולוקח משהו אַחֵר. כל מסלול הוא עִסְקָה.",
         cues=dict(en=["gives", "takes", "deal"], he=["נותן", "ולוקח", "עסקה"]), hold=0.6),
    # ---- C · The promise: a catalogue built as a ladder, and its six questions
    dict(id="T2", dur=0.6),
    dict(id="c1", en="This chapter walks through the catalog of orbits, from the lowest to the farthest, but not as a list.",
         he="בפרק הזה נעבור על קטלוג המסלולים, מהנמוך ביותר ועד הרחוק ביותר, אבל לא כרשימה.",
         cues=dict(en=["list"], he=["כרשימה"])),
    dict(id="c2", en="We start with one low satellite, like those of the earlier chapters. It's close, so its view is sharp. But it sees little, and only briefly.",
         he="נתחיל מלוויין נמוך אחד, כמו אלה שפגשתם בפרקים הקודמים. הוא קרוב, ולכן רואה חד. אבל הוא רואה מעט, ולזמן קצר.",
         say="נתחיל מלוויין נמוך אחד, כמו אלה שפגשתם בפרקים הקודמים. הוא קרוב, ולכן רוֹאֶה חד. אבל הוא רוֹאֶה מעט, ולזמן קצר.",
         cues=dict(en=["low", "sharp", "little"], he=["נמוך", "חד", "מעט"])),
    dict(id="c3", en="We'll find an orbit that solves this. The solution creates a new problem, which leads to the next orbit.",
         he="נחפש מסלול שפותר את הבעיה. הפתרון ייצור בעיה חדשה, והיא תוביל למסלול הבא.",
         cues=dict(en=["solves", "new", "next"], he=["שפותר", "חדשה", "הבא"])),
    dict(id="c4", en="On the way, we'll ask six questions. First: what does altitude buy, and what does it cost?",
         he="בדרך נשאל שש שאלות. הראשונה: מה קונים בגובה, ומה משלמים עליו?",
         cues=dict(en=["what"], he=["קונים"])),
    dict(id="c5", en="How do you make a satellite stand still in the sky?",
         he="איך גורמים ללוויין לעמוד במקום בשמיים?"),
    dict(id="c6", en="How do you serve the far north?",
         he="איך משרתים את הצפון הרחוק?"),
    dict(id="c7", en="How do you see the whole Earth up close, and always in the same light?",
         he="איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?"),
    dict(id="c8", en="How do you return to exactly the same point?",
         he="איך חוזרים בדיוק לאותה נקודה?"),
    dict(id="c9", en="And what do you do when one satellite isn't enough?",
         he="ומה עושים כשלוויין אחד לא מספיק?", hold=0.5),
    # ---- D · What you will be able to do, and into topic 1
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end, you'll be able to read a line like this: seven hundred eighty-six kilometers, sun-synchronous, ten thirty, a cycle of ten days.",
         he="בסוף הדרך תדעו לקרוא שורה כזאת: 786 ק״מ, הליוסינכרוני, 10:30, מחזור של 10 ימים.",
         say="בסוף הדרך תדעו לקרוא שורה כזאת: שבע מאות שמונים ושישה קילומטר, הֶלְיוֹסִינְכְרוֹנִי, עשר וחצי, מחזור של עשרה ימים.",
         cues=dict(en=["seven", "sun-synchronous", "ten", "cycle"], he=["שבע", "הליוסינכרוני", "עשר", "מחזור"])),
    dict(id="d2", en="And to tell from it what this satellite is built to do, and what its designers gave up to get there.",
         he="ולהבין ממנה מה הלוויין הזה נועד לעשות, ועל מה המתכננים שלו ויתרו כדי להשיג את זה.",
         cues=dict(en=["built", "gave"], he=["נועד", "ויתרו"])),
    dict(id="d3", en="And you'll go the other way too: take a mission, and choose its orbit. The chapter ends with an orbit proposal of your own.",
         he="ותדעו גם ללכת בכיוון ההפוך: לקחת משימה, ולבחור לה מסלול. בסוף הפרק תכתבו הצעת מסלול משלכם.",
         say="ותדעו גם ללכת בכיוון ההפוך: לקחת משימה, ולבחור לה מסלול. בסוף הפרק תכתבו הַצָּעַת מסלול משלכם.",
         cues=dict(en=["other", "mission", "proposal"], he=["ההפוך", "משימה", "הצעת"])),
    dict(id="d4", en="It all rests on what you already know: speed and period, the ellipse, and the ground track.",
         he="הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אליפסה, ועקבת קרקע.",
         say="הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אֶלִיפְּסָה, וְעִקְבַת קרקע.",
         cues=dict(en=["speed", "ellipse", "ground"], he=["מהירות", "אליפסה", "ועקבת"])),
    dict(id="d5", en="All you need is simple arithmetic. The formulas wait on the side, if you want them.",
         he="כל מה שצריך זה חשבון פשוט. הנוסחאות מחכות בצד, למי שרוצה.",
         cues=dict(en=["formulas"], he=["הנוסחאות"])),
    dict(id="d6", en="We start with the first decision: altitude.",
         he="מתחילים מההחלטה הראשונה: הגובה.",
         say="מתחילים מההחלטה הראשונה: הַגּוֹבַהּ.", hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A1": ["s1", "a1", "a2", "a3"],
           "A2": ["a4", "a5", "a6", "a7"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"]},
    "he": {"A1": ["s1", "a1", "a2", "a3"],
           "A2": ["a4", "a5", "a6", "a7"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "צַלַּחַת", "homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded)", "tsalachat"),
    ("s1", "מְכֻוֶּנֶת", "homograph: mechuvenet (aimed) vs mechavenet (aims)", "mechuvenet"),
    ("a2", "וְנִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "ve-nir'e"),
    ("a3", "חוֹצֶה", "gender homograph: chotse (he crosses) vs chotsa (she crosses)", "chotse"),
    ("b2", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("b3", "יַעֲלֶה", "ya'ale (it will cost); the bare word can be read ya'ala", "ya'ale"),
    ("b5", "נַעֲלֶה", "homograph: na'ale (we will raise) vs na'ala (lofty)", "na'ale"),
    ("b5", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("b6", "וְהַצַּלַּחַת", "homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded)", "ve-ha-tsalachat"),
    ("b7", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("b7", "עִסְקָה", "homograph: iska (a deal) vs aska (she dealt)", "iska"),
    ("c2", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("c2", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("d1", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("d3", "הַצָּעַת", "homograph: hatsa'at (a proposal of) vs hitsa'ta (you proposed)", "hatsa'at"),
    ("d4", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("d4", "וְעִקְבַת", "construct state of ikva (ground track of)", "ve-ikvat"),
    ("d6", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
]

def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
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
