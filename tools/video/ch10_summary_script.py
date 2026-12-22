"""Apollo chapter 10 summary video, "From an echo's time to a picture of the world" (2026-12-22): the narration, one row
per change on screen. It closes the chapter: the whole chain in one pass, how each topic solved the previous one's
problem, the honest limits, three things to take away, the capstone task and the bridge to chapter 11 (user rule,
2026-12-21: at most 5 minutes, paced so viewers can follow; brief: 330 to 450 Hebrew words).

Single source of truth for build_timeline.py (run it with --video ch10_summary; paths in videos.json) and for the script
document. Row format as in ch05_opening_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take;
MARKED lists every vocalized word of say and its reading.
Facts follow the chapter summary (content/summary.html): "bring the light with us"; topic 1: centimetre radio waves cross
clouds and need no sun, 150 m per microsecond, the beam gives direction; topic 2: blind zone, ghost echoes, R^4; topic 3:
chirp and correlation, resolution set by bandwidth not pulse length, 15 km antenna from orbit; topic 4: side-looking,
Doppler marks each point along the track, hundreds of echoes make a simulated antenna, resolution about half the real
antenna at any range; topic 5: ordered by distance, mountains lean toward the satellite with shadow behind, calm water
black, cities bright, an even field mottled; topic 6: polarization and phase (a half-wavelength ruler, millimetres); each
step solved the previous step's problem; honest limits (thousands of scatterers per cell, water vapour and small orbit
errors add false fringes, a good map needs many images); capstone: a radar plan for an emergency authority (flood map
within a day; years of tracking a sinking coastal city); next chapter (course-design.md): chapter 11, satellite
navigation and locating transmitters, "how does a satellite tell you where you are, and how do you find where a
transmitter is?".
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Chapter ten in short: how do you see at night, and through clouds? You bring your own light.",
         he="סיכום פרק 10: איך רואים בלילה ודרך עננים? מביאים את האור איתנו.",
         say="סיכום פרק עשר: איך רואים בלילה ודרך עננים? מביאים את האור איתנו.",
         cues=dict(en=["night", "own"], he=["בלילה", "מביאים"]), hold=0.5),
    # ---- A · The chain, topics 1 to 4
    dict(id="a1", en="Topic one built the simplest radar: a radio wave of centimeters that crosses clouds and needs no sun. The echo's time gives distance, a hundred fifty meters per microsecond, and the beam gives direction.",
         he="בנושא הראשון בנינו את המכ״ם הפשוט ביותר: גל רדיו של סנטימטרים, שעובר דרך עננים ולא צריך שמש. זמן ההד נותן מרחק, 150 מטר לכל מיקרו-שנייה, והאלומה נותנת כיוון.",
         say="בנושא הראשון בנינו את הַמַּכָּם הפשוט ביותר: גל רדיו של סנטימטרים, שעובר דרך עננים ולא צריך שמש. זמן ההד נותן מרחק, מאה וחמישים מטר לכל מיקרו-שנייה, וְהָאֲלוּמָּה נותנת כיוון.",
         cues=dict(en=["one", "clouds", "hundred", "direction"], he=["הראשון", "עננים", "מאה", "כיוון"])),
    dict(id="a2", en="Topic two showed what transmitting in pulses costs: a blind zone up close, ghost echoes from far targets, and an echo that fades like R to the fourth.",
         he="בנושא השני ראינו מה עולה לשדר בפולסים: אזור עיוור קרוב, הדי ״רוח״ של מטרות רחוקות, והד שנחלש כמו R בחזקה רביעית.",
         say="בנושא השני ראינו מה עוֹלֶה לשדר בְּפּוּלְסִים: אזור עיוור קרוב, הדי רוח של מטרות רחוקות, והד שנחלש כמו אָר בְּחֶזְקָה רביעית.",
         cues=dict(en=["two", "blind", "ghost", "fourth"], he=["השני", "עיוור", "רוח", "רביעית"])),
    dict(id="a3", en="Topic three asked how sharp the image is. In range, the chirp and correlation solved it: resolution depends on bandwidth, not on pulse length. Across the beam it didn't help: from orbit, the antenna would be fifteen kilometers long.",
         he="בנושא השלישי שאלנו כמה חדה התמונה. בטווח פתרנו ב-chirp ובקורלציה: הרזולוציה תלויה ברוחב הסרט, לא באורך הפולס. לרוחב האלומה זה לא עזר: מלוויין דרושה אנטנה של 15 ק״מ.",
         say="בנושא השלישי שאלנו כמה חדה התמונה. בטווח פתרנו בְּצִ׳ירְפּ ובקורלציה: הרזולוציה תלויה ברוחב הסרט, לא באורך הַפּוּלְס. לרוחב הָאֲלוּמָּה זה לא עזר: מלוויין דרושה אנטנה של חמישה עשר קילומטר.",
         cues=dict(en=["three", "chirp", "bandwidth", "fifteen"], he=["השלישי", "ובקורלציה", "הסרט", "חמישה"])),
    dict(id="a4", en="In topic four, the satellite built that antenna from its own motion. It looks sideways, so each distance holds one point, and Doppler marks each point along the track.",
         he="בנושא הרביעי הלוויין בנה את האנטנה מהתנועה שלו. הוא מביט לצד, כדי שלכל מרחק תהיה נקודה אחת, ודופלר מסמן כל נקודה לאורך המסלול.",
         say="בנושא הרביעי הלוויין בנה את האנטנה מהתנועה שלו. הוא מביט לצד, כדי שלכל מרחק תהיה נקודה אחת, וְדוֹפְּלֶר מסמן כל נקודה לאורך המסלול.",
         cues=dict(en=["four", "motion", "sideways", "Doppler"], he=["הרביעי", "מהתנועה", "לצד", "ודופלר"])),
    dict(id="a5", en="Hundreds of echoes join into one simulated antenna, and the resolution is about half the real antenna, at any range.",
         he="מאות הדים מצטרפים לאנטנה מדומה, והרזולוציה כחצי האנטנה האמיתית, בכל מרחק.",
         say="מאות הדים מצטרפים לאנטנה מְדוּמָּה, והרזולוציה כחצי האנטנה האמיתית, בכל מרחק.",
         cues=dict(en=["Hundreds", "half", "range"], he=["מאות", "כחצי", "מרחק"]), hold=0.4),
    # ---- B · Topics 5 and 6; how it connects; the honest limits
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Topic five taught us to read the image. Everything is ordered by distance, so mountains lean toward the satellite with shadow behind them; calm water is black, cities shine, and even a uniform field is mottled.",
         he="בנושא החמישי למדנו לקרוא את התמונה. הכול מסודר לפי מרחק, ולכן הרים נוטים אל הלוויין ומאחוריהם צל; מים שקטים שחורים, ערים בוהקות, ושדה אחיד מנומר.",
         say="בנושא החמישי למדנו לקרוא את התמונה. הכול מסודר לפי מרחק, ולכן הרים נוטים אֶל הלוויין ומאחוריהם צל; מים שקטים שחורים, ערים בוהקות, ושדה אחיד מנומר.",
         cues=dict(en=["five", "distance", "shadow", "black", "mottled"], he=["החמישי", "מרחק", "צל", "שחורים", "מנומר"])),
    dict(id="b2", en="And topic six used two properties of the echo we had set aside: polarization, which tells how the wave scattered, and phase, a half-wavelength ruler that measures millimeters.",
         he="ובנושא השישי השתמשנו בשתי תכונות של ההד שזנחנו: הקיטוב, שמספר איך הגל התפזר, והפאזה, סרגל של חצי אורך גל שמודד מילימטרים.",
         say="ובנושא השישי השתמשנו בשתי תכונות של ההד שזנחנו: הקיטוב, שמספר איך הגל התפזר, וְהַפָאזָה, סרגל של חצי אורך גל שמודד מילימטרים.",
         cues=dict(en=["six", "polarization", "phase", "millimeters"], he=["השישי", "הקיטוב", "והפאזה", "מילימטרים"]), hold=0.4),
    dict(id="b3", en="Each step solved the problem of the one before. So remember the chain, not just the formulas: if you know why SAR looks sideways and needs Doppler, you'll also see why mountains lean.",
         he="כל שלב פתר בעיה של השלב שלפניו. לכן כדאי לזכור את השרשרת, לא רק את הנוסחאות: מי שזוכר למה SAR מביט לצד ולמה צריך דופלר, יבין גם למה הרים נוטים.",
         say="כל שלב פתר בעיה של השלב שלפניו. לכן כדאי לזכור את השרשרת, לא רק את הנוסחאות: מי שזוכר למה סָאר מביט לצד ולמה צריך דּוֹפְּלֶר, יבין גם למה הרים נוטים.",
         cues=dict(en=["Each", "chain", "sideways", "lean"], he=["שלב", "השרשרת", "לצד", "נוטים"]), hold=0.5),
    dict(id="b4", en="Honestly, our picture is simpler than reality. Every cell holds thousands of scatterers, and in real interferometry, water vapor and small errors in the satellite's position add false fringes. That's why a good map needs many images, not two.",
         he="ובכנות, התמונה שבנינו פשוטה מהמציאות. בכל תא יש אלפי מפזרים, ובאינטרפרומטריה אמיתית אדי מים ושגיאות קטנות במיקום הלוויין מוסיפים פסים מדומים. לכן מפה טובה דורשת הרבה תמונות, לא שתיים.",
         say="ובכנות, התמונה שבנינו פשוטה מהמציאות. בכל תא יש אלפי מפזרים, ובאינטרפרומטריה אמיתית אדי מים ושגיאות קטנות במיקום הלוויין מוסיפים פסים מְדוּמִּים. לכן מפה טובה דורשת הרבה תמונות, לא שתיים.",
         cues=dict(en=["simpler", "thousands", "vapor", "many"], he=["פשוטה", "אלפי", "אדי", "הרבה"]), hold=0.5),
    # ---- C · Three things to take away; your task; the next chapter
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Three things to take away. One: radar sees at night and through clouds because it brings its own light, in waves of centimeters.",
         he="שלושה דברים לקחת מהפרק. אחד: מכ״ם רואה בלילה ודרך עננים כי הוא מביא את האור שלו, בגלים של סנטימטרים.",
         say="שלושה דברים לקחת מהפרק. אחד: מַכָּם רואה בלילה ודרך עננים כי הוא מביא את האור שלו, בגלים של סנטימטרים.",
         cues=dict(en=["One", "own"], he=["אחד", "האור"])),
    dict(id="c2", en="Two: it measures time, not a picture. Time gives range, the chirp sharpens it, and the satellite's motion builds an antenna kilometers long.",
         he="שניים: הוא מודד זמן, לא תמונה. הזמן נותן טווח, ה-chirp מחדד אותו, והתנועה של הלוויין בונה אנטנה של קילומטרים.",
         say="שניים: הוא מודד זמן, לא תמונה. הזמן נותן טווח, הַצִּ׳ירְפּ מחדד אותו, והתנועה של הלוויין בונה אנטנה של קילומטרים.",
         cues=dict(en=["Two", "time", "chirp", "kilometers"], he=["שניים", "זמן", "מחדד", "קילומטרים"])),
    dict(id="c3", en="Three: the image is ordered by distance, so read it the way the radar does: how far, and how much came back. And its phase measures millimeters.",
         he="שלושה: התמונה מסודרת לפי מרחק, ולכן קוראים אותה כמו המכ״ם: כמה רחוק, וכמה חזר. והפאזה שלה מודדת מילימטרים.",
         say="שלושה: התמונה מסודרת לפי מרחק, ולכן קוראים אותה כמו הַמַּכָּם: כמה רחוק, וכמה חזר. וְהַפָאזָה שלה מודדת מילימטרים.",
         cues=dict(en=["Three", "far", "phase"], he=["שלושה", "רחוק", "והפאזה"]), hold=0.5),
    dict(id="c4", en="Now it's your turn: a radar plan for an emergency authority, with a flood map within a day and years of tracking a sinking coastal city. Choose a band and a polarization for each.",
         he="ועכשיו תורכם: תוכנית מכ״ם לרשות חירום, עם מפת הצפה בתוך יום ומעקב של שנים אחרי עיר חוף ששוקעת. בחרו תחום וקיטוב לכל מוצר.",
         say="ועכשיו תורכם: תוכנית מַכָּם לרשות חירום, עם מפת הצפה בתוך יום ומעקב של שנים אחרי עיר חוף ששוקעת. בחרו תחום וקיטוב לכל מוצר.",
         cues=dict(en=["turn", "flood", "sinking", "band"], he=["תורכם", "הצפה", "ששוקעת", "תחום"]), hold=0.5),
    dict(id="c5", en="Next chapter: satellite navigation and locating transmitters. How does a satellite tell you where you are, and how do you find where a transmitter is? Here we timed an echo; there, the time comes from the satellite.",
         he="בפרק הבא: ניווט לווייני ואיכון משדרים. איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שמשדר? כאן מדדנו זמן של הד, ושם הזמן מגיע מהלוויין.",
         say="בפרק הבא: ניווט לווייני ואיכון משדרים. איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שמשדר? כאן מדדנו זמן של הד, וְשָׁם הזמן מגיע מהלוויין.",
         cues=dict(en=["navigation", "where", "timed", "satellite"], he=["ניווט", "איפה", "מדדנו", "מהלוויין"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["a4", "a5", "b1", "b2"],
           "C": ["b3", "b4", "c1", "c2"],
           "D": ["c3", "c4", "c5"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["a4", "a5", "b1", "b2"],
           "C": ["b3", "b4", "c1", "c2"],
           "D": ["c3", "c4", "c5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("a1", "וְהָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ve-ha-aluma"),
    ("a2", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("a2", "בְּפּוּלְסִים", "loanword (pulses)", "be-pulsim"),
    ("a2", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("a2", "בְּחֶזְקָה", "homograph: chezka (a power, an exponent) vs chazaka (possession, presumption)", "be-chezka"),
    ("a3", "בְּצִ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "be-chirp"),
    ("a3", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("a3", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("a4", "וְדוֹפְּלֶר", "foreign name: Doppler", "ve-dopler"),
    ("a5", "מְדוּמָּה", "homograph: meduma (simulated, f.) vs medama (mimics, f.)", "meduma"),
    ("b1", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("b2", "וְהַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ve-ha-faza"),
    ("b3", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("b3", "דּוֹפְּלֶר", "foreign name: Doppler", "dopler"),
    ("b4", "מְדוּמִּים", "homograph: medumim (false, simulated, pl.) vs medamim (mimic)", "medumim"),
    ("c1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c2", "הַצִּ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "ha-chirp"),
    ("c3", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("c3", "וְהַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ve-ha-faza"),
    ("c4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c5", "וְשָׁם", "homograph: sham (there) vs shem (a name)", "ve-sham"),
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
