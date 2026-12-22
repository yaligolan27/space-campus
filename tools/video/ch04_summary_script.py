"""Apollo chapter 4 summary video, "Every orbit is a deal" (2026-12-09): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/summary.script.md). Row format as in ch01_t4_script.py
(two versions, English and Hebrew, with Hebrew captions in both; the English version is recorded first):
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
The whole catalogue in one pass, as a ladder of six needs, each with the orbit that answers it and the price: see
more (3 % of the Earth from 420 km, 42 % from the geostationary altitude); stand still (almost 36,000 km, one sidereal
day, only above the equator); serve the north (the Molniya orbit, 63.4 degrees, three satellites); see everything in
the same light (polar; about 98 degrees, sun-synchronous); return to the same point (a whole number of laps in a whole
number of days; frozen); cover without a break (three satellites in GEO, tens in medium orbit, thousands in low
orbit). Then one line to read (786 km, sun-synchronous, 10:30, a repeat cycle of ten days: Sentinel-2), the viewer's
turn, and the question of chapter 5.
"""

ROWS = [
    # ---- S · Title; A · Start from the mission; need 1: see more
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter four in one story: how do you choose an orbit for a mission?",
         he="כל הפרק הרביעי בסיפור אחד: איך בוחרים מסלול למשימה?", hold=0.3),
    dict(id="a1", en="The answer is short: start from the mission, not the orbit. All six topics were the road to it.",
         he="התשובה קצרה: מתחילים מהמשימה, ולא מהמסלול. כל ששת הנושאים היו הדרך אליה.",
         cues=dict(en=["mission", "orbit", "six"], he=["מהמשימה", "מהמסלול", "ששת"])),
    dict(id="a2", en="The whole chapter was a ladder of needs. On every rung we gained something, and paid with something else.",
         he="כל הפרק היה סולם של צרכים. בכל שלב קיבלנו משהו, ושילמנו במשהו אחר.",
         say="כל הפרק היה סולם של צרכים. בכל שלב קיבלנו משהו, ושילמנו במשהו אַחֵר.",
         cues=dict(en=["ladder", "gained", "paid"], he=["סולם", "קיבלנו", "ושילמנו"])),
    dict(id="a3", en="First need: to see more. So we go up. From four hundred twenty kilometers you see three percent of the Earth, and from geostationary altitude, forty-two.",
         he="צורך ראשון: לראות יותר. עולים. מגובה 420 ק״מ רואים 3% מכדור הארץ, ומהגובה הגאוסטציונרי 42%.",
         say="צורך ראשון: לראות יותר. עולים. מִגּוֹבַהּ ארבע מאות ועשרים קילומטר רואים שלושה אחוזים מכדור הארץ, וּמֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי ארבעים ושניים.",
         cues=dict(en=["more", "up", "three", "forty-two"], he=["יותר", "עולים", "שלושה", "ארבעים"])),
    dict(id="a4", en="The price: distance. A low satellite sees more sharply, gets a stronger signal, and answers faster.",
         he="המחיר: מרחק. לוויין נמוך רואה חד יותר, מקבל אות חזק יותר, ועונה מהר יותר.",
         say="המחיר: מרחק. לוויין נמוך רוֹאֶה חד יותר, מקבל אות חזק יותר, וְעוֹנֶה מהר יותר.",
         cues=dict(en=["distance", "sharply", "stronger", "answers"], he=["מרחק", "חד", "חזק", "ועונה"]), hold=0.3),
    # ---- B · Needs 2 and 3: stand still; serve the north
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Second need: to stand still. At almost thirty-six thousand kilometers a lap takes one sidereal day, and the satellite stays above one point.",
         he="צורך שני: לעמוד במקום. בגובה של כמעט 36,000 ק״מ ההקפה נמשכת יממה כוכבית, והלוויין נשאר מעל נקודה אחת.",
         say="צורך שֵׁנִי: לעמוד במקום. בגובה של כמעט שלושים ושישה אלף קילומטר הַהַקָּפָה נמשכת יממה כוכבית, והלוויין נשאר מעל נקודה אחת.",
         cues=dict(en=["still", "sidereal", "point"], he=["במקום", "יממה", "נקודה"])),
    dict(id="b2", en="The price: it requires a circular orbit and zero inclination. So it stands only above the equator, and the far north can hardly see it.",
         he="המחיר: הוא מחייב מסלול מעגלי ונטייה אפס. לכן הוא עומד רק מעל קו המשווה, והצפון הרחוק כמעט לא רואה אותו.",
         say="המחיר: הוא מחייב מסלול מעגלי ונטייה אפס. לכן הוא עומד רק מעל קו המשווה, והצפון הרחוק כמעט לא רוֹאֶה אותו.",
         cues=dict(en=["circular", "equator", "north"], he=["מעגלי", "המשווה", "והצפון"]), hold=0.3),
    dict(id="b3", en="Third need: to serve the north. We give up standing still. The Molniya orbit, a long, narrow ellipse inclined at sixty-three point four degrees, lingers for hours over the north.",
         he="צורך שלישי: לשרת את הצפון. מוותרים על העמידה. מסלול מולניה, אליפסה ארוכה וצרה בנטייה של 63.4°, מתעכב שעות מעל הצפון.",
         say="צורך שלישי: לשרת את הצפון. מוותרים על העמידה. מסלול מוֹלְנִיָה, אֶלִיפְּסָה ארוכה וצרה בנטייה של שישים ושלוש נקודה ארבע מעלות, מתעכב שעות מעל הצפון.",
         cues=dict(en=["north", "Molniya", "sixty-three", "lingers"], he=["הצפון", "מולניה", "שישים", "מתעכב"])),
    dict(id="b4", en="The price: it doesn't stand still. You need three satellites, one after another, and antennas that track them.",
         he="המחיר: הוא לא עומד. צריך שלושה לוויינים בזה אחר זה, ואנטנות שעוקבות אחריהם.",
         say="המחיר: הוא לא עומד. צריך שלושה לוויינים בזה אַחַר זה, ואנטנות שעוקבות אחריהם.",
         cues=dict(en=["stand", "three", "antennas"], he=["עומד", "שלושה", "ואנטנות"]), hold=0.3),
    # ---- C · Needs 4 and 5: everything in the same light; back to the same point
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Fourth need: to see everything up close, always in the same light. For detail you go back down, and from there a polar orbit scans the whole Earth.",
         he="צורך רביעי: לראות הכול מקרוב, ותמיד באותו אור. מי שרוצה פירוט חוזר למטה, ומסלול קוטבי סורק משם את כל כדור הארץ.",
         say="צורך רביעי: לראות הכול מקרוב, ותמיד באותו אור. מי שרוצה פירוט חוזר למטה, ומסלול קוֹטְבִּי סורק משם את כל כדור הארץ.",
         cues=dict(en=["light", "down", "scans"], he=["אור", "למטה", "סורק"])),
    dict(id="c2", en="And an inclination of about ninety-eight degrees turns the plane together with the Sun. That's a sun-synchronous orbit, and the local time stays fixed. Most imaging satellites are there.",
         he="ונטייה של כ-98° מסובבת את המישור יחד עם השמש. זה מסלול הליוסינכרוני, והשעה המקומית נשארת קבועה. רוב לווייני הצילום נמצאים שם.",
         say="ונטייה של כתשעים ושמונה מעלות מְסוֹבֶבֶת את המישור יחד עם השמש. זה מסלול הֶלְיוֹסִינְכְרוֹנִי, והשעה המקומית נשארת קבועה. רוב לווייני הצילום נמצאים שָׁם.",
         cues=dict(en=["ninety-eight", "Sun", "sun-synchronous", "fixed", "imaging"], he=["כתשעים", "השמש", "הליוסינכרוני", "קבועה", "הצילום"])),
    dict(id="c3", en="Fifth need: to return to exactly the same point. We lock the ground track, a whole number of laps in a whole number of days, and freeze the altitude.",
         he="צורך חמישי: לחזור בדיוק לאותה נקודה. נועלים את העקבה, מספר שלם של הקפות במספר שלם של ימים, ומקפיאים את הגובה.",
         say="צורך חמישי: לחזור בדיוק לאותה נקודה. נועלים את הָעִקְבָה, מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים, ומקפיאים את הַגּוֹבַהּ.",
         cues=dict(en=["point", "lock", "whole", "freeze"], he=["נקודה", "נועלים", "שלם", "ומקפיאים"])),
    dict(id="c4", en="The price: one such satellite returns to each place only once every few days.",
         he="המחיר: לוויין אחד כזה חוזר לכל מקום רק פעם בכמה ימים.",
         cues=dict(en=["days"], he=["ימים"]), hold=0.3),
    # ---- D · Need 6: cover without a break; every orbit is a deal
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Sixth need: to cover without a break. We match the inclination to the region, and build constellations: three satellites in geostationary orbit, dozens in medium orbit, thousands in low orbit.",
         he="צורך שישי: לכסות בלי הפסקה. מתאימים את הנטייה לאזור, ובונים קונסטלציות: שלושה לוויינים ב-GEO, עשרות במסלול בינוני, אלפים במסלול נמוך.",
         say="צורך שישי: לכסות בלי הפסקה. מתאימים את הנטייה לאזור, ובונים קוֹנְסְטֶלַצְיוֹת: שלושה לוויינים בְּגִ׳יאוֹ, עשרות במסלול בינוני, אלפים במסלול נמוך.",
         cues=dict(en=["break", "inclination", "three", "dozens", "thousands"], he=["הפסקה", "הנטייה", "שלושה", "עשרות", "אלפים"])),
    dict(id="d2", en="The lower the orbit, the more satellites you need. That's the price of being close to the ground.",
         he="ככל שהמסלול נמוך יותר, צריך יותר לוויינים. זה המחיר של הקרבה לקרקע.",
         say="ככל שהמסלול נמוך יותר, צריך יותר לוויינים. זה המחיר של הַקִּרְבָה לקרקע.",
         cues=dict(en=["lower", "price"], he=["נמוך", "המחיר"]), hold=0.3),
    dict(id="d3", en="So there's no good orbit and no bad orbit. There's an orbit that fits the requirements, and a designer who knows what they're giving up.",
         he="לכן אין מסלול טוב ואין מסלול רע. יש מסלול שמתאים לדרישות, ויש מתכנן שיודע על מה הוא מוותר.",
         cues=dict(en=["bad", "requirements", "giving"], he=["רע", "לדרישות", "מוותר"])),
    dict(id="d4", en="Every orbit is a deal.",
         he="כל מסלול הוא עסקה.",
         say="כל מסלול הוא עִסְקָה.", hold=0.6),
    # ---- E · Read one line; your turn
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Now you can read a line like this and understand every word: seven hundred eighty-six kilometers, sun-synchronous, ten thirty, a repeat cycle of ten days.",
         he="עכשיו אפשר לקרוא שורה כזאת ולהבין כל מילה: 786 ק״מ, הליוסינכרוני, 10:30, מחזור חזרה של עשרה ימים.",
         say="עכשיו אפשר לקרוא שורה כזאת ולהבין כל מילה: שבע מאות שמונים ושישה קילומטר, הֶלְיוֹסִינְכְרוֹנִי, עשר וחצי, מחזור חֲזָרָה של עשרה ימים.",
         cues=dict(en=["line", "seven", "sun-synchronous", "ten", "repeat"], he=["שורה", "שבע", "הליוסינכרוני", "עשר", "מחזור"])),
    dict(id="e2", en="Every word in it answers a need: a low altitude for detail, sun-synchronous for constant light, and a repeat cycle for the same angle.",
         he="לכל מילה בה יש צורך: גובה נמוך בשביל פירוט, הליוסינכרוני בשביל אור קבוע, ומחזור חזרה בשביל אותה זווית.",
         say="לכל מילה בה יש צורך: גּוֹבַהּ נמוך בשביל פירוט, הֶלְיוֹסִינְכְרוֹנִי בשביל אור קבוע, ומחזור חֲזָרָה בשביל אותה זווית.",
         cues=dict(en=["detail", "constant", "angle"], he=["פירוט", "קבוע", "זווית"]), hold=0.3),
    dict(id="e3", en="Now it's your turn: take a mission, and propose an orbit for it. And don't forget to say what you gave up.",
         he="ועכשיו תורכם: קחו משימה, והציעו לה מסלול. ואל תשכחו לומר על מה ויתרתם.",
         say="ועכשיו תּוֹרְכֶם: קחו משימה, וְהַצִּיעוּ לה מסלול. וְאַל תשכחו לומר על מה ויתרתם.",
         cues=dict(en=["turn", "orbit", "gave"], he=["תורכם", "מסלול", "ויתרתם"]), hold=0.5),
    # ---- F · What we assumed; the question of chapter 5
    dict(id="T5", dur=0.6),
    dict(id="f1", en="And one more thing. Throughout the chapter we assumed an orbit stays as we planned it.",
         he="ועוד דבר אחד. בכל הפרק הנחנו שמסלול נשאר כמו שתכננו אותו.",
         cues=dict(en=["assumed"], he=["הנחנו"])),
    dict(id="f2", en="But traces of the atmosphere, the pull of the Sun and the Moon, and the Earth's flattening keep moving it, all the time.",
         he="אבל שאריות האטמוספרה, המשיכה של השמש ושל הירח, והפחיסות של כדור הארץ מזיזות אותו כל הזמן.",
         say="אבל שאריות הָאַטְמוֹסְפֵרָה, המשיכה של השמש ושל הירח, וְהַפְּחִיסוּת של כדור הארץ מזיזות אותו כל הזמן.",
         cues=dict(en=["atmosphere", "Sun", "Moon", "flattening"], he=["האטמוספרה", "השמש", "הירח", "והפחיסות"])),
    dict(id="f3", en="So why doesn't an orbit stay as we planned it, and how do you correct it? That's the next chapter: orbital perturbations and maneuvers.",
         he="אז למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו? זה הפרק הבא: הפרעות מסלול ותמרונים.",
         say="אז למה מסלול לא נשאר כמו שתכננו אותו, ואיך מְתַקְּנִים אותו? זה הפרק הבא: הפרעות מסלול וְתִמְרוֹנִים.",
         cues=dict(en=["why", "correct", "next"], he=["למה", "מתקנים", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3"],
           "F": ["f1", "f2", "f3"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3"],
           "F": ["f1", "f2", "f3"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a2", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("a3", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("a3", "וּמֵהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "u-me-ha-gova"),
    ("a3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("a4", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("a4", "וְעוֹנֶה", "homograph: ve-one (and answers, masculine) vs ve-ona (and a season)", "ve-one"),
    ("b1", "שֵׁנִי", "homograph: sheni (second) vs shnei (two of)", "sheni"),
    ("b1", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("b2", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("b3", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("b3", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("b4", "אַחַר", "homograph: achar (after), in 'one after the other', vs acher (other)", "achar"),
    ("c1", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("c2", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("c2", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("c2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c3", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
    ("c3", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("c3", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("c3", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("c3", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("c3", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("c3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d1", "קוֹנְסְטֶלַצְיוֹת", "technical loanword (constellations)", "konstelatsyot"),
    ("d1", "בְּגִ׳יאוֹ", "GEO said as a word", "be-ji-o"),
    ("d2", "הַקִּרְבָה", "homograph: ha-kirva (the closeness) vs hakrava (sacrifice)", "ha-kirva"),
    ("d4", "עִסְקָה", "homograph: iska (a deal) vs aska (she dealt)", "iska"),
    ("e1", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("e1", "חֲזָרָה", "homograph: chazara (return, repeat) vs chazra (she returned)", "chazara"),
    ("e2", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e2", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("e2", "חֲזָרָה", "homograph: chazara (return, repeat) vs chazra (she returned)", "chazara"),
    ("e3", "תּוֹרְכֶם", "rare form: torkhem (your turn)", "torkhem"),
    ("e3", "וְהַצִּיעוּ", "imperative: hatsi'u (propose); same letters as the past tense hitsi'u", "ve-hatsi'u"),
    ("e3", "וְאַל", "homograph: ve-al (and do not) vs ve-el (and to)", "ve-al"),
    ("f2", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("f2", "וְהַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ve-ha-pkhisut"),
    ("f3", "מְתַקְּנִים", "homograph: metaken (corrects) vs mitkan (a facility)", "metaknim"),
    ("f3", "וְתִמְרוֹנִים", "technical term: timronim (maneuvers)", "ve-timronim"),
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
