"""Apollo chapter 4, topic 4 summary video, "Polar and sun-synchronous orbits" (2026-12-09): the narration, one row per change
on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t4.script.md). Row format as in ch01_t4_script.py, without en (Hebrew only: narration and captions in Hebrew, no English version):
  he       the Hebrew narration, which is also the caption
  say      the text sent to the voice when it differs from the caption: numbers in words (so that they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) where the picture changes inside the row; turned into indices below, counted in the
           text the voice reads (say), niqqud ignored, each cue searched after the previous one
TAKES lists which rows each narration take holds, in spoken order. MARKED lists every vocalized word and its reading.
Numbers follow topic 4 of the chapter: an orbit at 30 degrees of inclination stays between latitudes 30 north and 30
south; at 800 km a lap takes about 100 minutes, the Earth turns 25 degrees under it and the next strip is about
2,800 km to the west; 14 laps a day; the direction to the Sun changes by about one degree a day, so the local time of
a plane fixed in space drifts about four minutes a day: 10:30 becomes 4:30 before dawn after three months; the
sun-synchronous orbit turns its plane eastward one degree a day; the inclination that does it is about 98 degrees in
low orbit (97.4 at 500 km, 98.2 at 700 km, 99.5 at 1,000 km); 10:30 for imaging (Sentinel-2), 6:00 or 18:00 (the
dawn-dusk orbit) for radar; at 10:30 the satellite is in the Earth's shadow for about a third of each lap.
"""

ROWS = [
    # ---- S · Title; A · Inclination and coverage: the polar orbit
    dict(id="S0", dur=1.0),
    dict(id="s1", he="סיכום קצר של הנושא הרביעי: איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?", hold=0.3),
    dict(id="a1", he="מסלול הוא טבעת שקבועה במרחב, וכדור הארץ מסתובב מתחתיה.",
         cues=dict(he=["טבעת", "מסתובב"])),
    dict(id="a2", he="בנטייה של 30° הלוויין נע רק בין קו רוחב 30 צפון ל-30 דרום. מעל ישראל הוא לא עובר לעולם.",
         say="בנטייה של שלושים מעלות הלוויין נע רק בין קו רוחב שלושים צפון לשלושים דרום. מעל ישראל הוא לא עובר לעולם.",
         cues=dict(he=["שלושים", "צפון", "ישראל"])),
    dict(id="a3", he="מגדילים את הנטייה, והרצועה מתרחבת. רק ב-90° היא מכסה הכול: זה מסלול קוטבי, שעובר מעל שני הקטבים.",
         say="מגדילים את הנטייה, והרצועה מתרחבת. רק בתשעים מעלות היא מְכַסָּה הכול: זה מסלול קוֹטְבִּי, שעובר מעל שְׁנֵי הַקְּטָבִים.",
         cues=dict(he=["מגדילים", "בתשעים", "קוטבי"]), hold=0.3),
    dict(id="a4", he="בכל הקפה, כ-100 דקות, כדור הארץ מסתובב 25°, והלוויין מוצא מתחתיו רצועה חדשה, כ-2,800 ק״מ מערבה.",
         say="בכל הַקָּפָה, כמאה דקות, כדור הארץ מסתובב עשרים וחמש מעלות, והלוויין מוֹצֵא מתחתיו רצועה חדשה, כאלפיים ושמונה מאות קילומטר מַעֲרָבָה.",
         cues=dict(he=["כמאה", "עשרים", "רצועה", "כאלפיים"])),
    dict(id="a5", he="אחרי יממה ו-14 הקפות כל קווי האורך עברו מתחתיו. המישור לא מסתובב עם כדור הארץ, ולכן המסלול הקוטבי סורק את כולו.",
         say="אחרי יממה וארבע עשרה הַקָּפוֹת כל קווי האורך עברו מתחתיו. המישור לא מסתובב עם כדור הארץ, ולכן המסלול הַקּוֹטְבִּי סורק את כולו.",
         cues=dict(he=["וארבע", "המישור", "סורק"]), hold=0.4),
    # ---- B · The problem: the local time drifts
    dict(id="T1", dur=0.6),
    dict(id="b1", he="אבל באיזה אור? כדי להשוות תמונות צריך אותה שעה מקומית, ואותם צללים.",
         cues=dict(he=["אור", "מקומית", "צללים"])),
    dict(id="b2", he="מסתכלים מלמעלה על שנה שלמה. המישור שומר על הכיוון שלו במרחב, כמו מחט של מצפן.",
         say="מסתכלים מלמעלה על שנה שְׁלֵמָה. המישור שומר על הכיוון שלו במרחב, כמו מחט של מַצְפֵּן.",
         cues=dict(he=["מלמעלה", "המישור", "מחט"])),
    dict(id="b3", he="אבל כדור הארץ מתקדם סביב השמש, והכיוון אל השמש משתנה כמעלה ביום. אותה מעלה מהיממה הכוכבית.",
         say="אבל כדור הארץ מתקדם סביב השמש, והכיוון אֶל השמש מִשְׁתַּנֶּה כְּמַעֲלָה ביום. אותה מַעֲלָה מהיממה הכוכבית.",
         cues=dict(he=["מתקדם", "כמעלה", "הכוכבית"])),
    dict(id="b4", he="לכן השעה המקומית נודדת כארבע דקות ביום. מי שהתחיל ב-10:30 בבוקר חוצה את קו המשווה, אחרי שלושה חודשים, ב-4:30 לפנות בוקר.",
         say="לכן השעה המקומית נודדת כארבע דקות ביום. מי שהתחיל בעשר וחצי בבוקר חוֹצֶה את קו המשווה, אחרי שלושה חודשים, בארבע וחצי לפנות בוקר.",
         cues=dict(he=["כארבע", "בעשר", "שלושה", "בארבע"]), hold=0.4),
    # ---- C · The sun-synchronous orbit
    dict(id="T2", dur=0.6),
    dict(id="c1", he="הפתרון: לסובב את המישור מזרחה, מעלה אחת ביום, יחד עם השמש. זה מסלול הליוסינכרוני.",
         say="הפתרון: לסובב את המישור מזרחה, מַעֲלָה אחת ביום, יחד עם השמש. זה מסלול הֶלְיוֹסִינְכְרוֹנִי.",
         cues=dict(he=["מזרחה", "מעלה", "הליוסינכרוני"]), hold=0.3),
    dict(id="c2", he="מי מסובב אותו? לא מנועים. הפחיסות של כדור הארץ מסובבת את המישור, בקצב שתלוי בגובה ובנטייה.",
         say="מי מְסוֹבֵב אותו? לא מנועים. הַפְּחִיסוּת של כדור הארץ מְסוֹבֶבֶת את המישור, בקצב שתלוי בגובה ובנטייה.",
         cues=dict(he=["מנועים", "הפחיסות", "בגובה"])),
    dict(id="c3", he="בנטייה קטנה מ-90° המישור מסתובב מערבה. ב-90° בדיוק הוא לא מסתובב. רק בנטייה גדולה מ-90°, במסלול נסוג, הוא מסתובב מזרחה.",
         say="בנטייה קטנה מתשעים מעלות המישור מסתובב מַעֲרָבָה. בתשעים בדיוק הוא לא מסתובב. רק בנטייה גדולה מתשעים, במסלול נָסוֹג, הוא מסתובב מזרחה.",
         cues=dict(he=["מערבה", "בדיוק", "נסוג"])),
    dict(id="c4", he="במסלול נמוך הנטייה המתאימה היא כ-98°. לכל גובה יש נטייה אחת, ולכן בוחרים גובה, והנטייה נקבעת מעצמה.",
         say="במסלול נמוך הנטייה המתאימה היא כתשעים ושמונה מעלות. לכל גּוֹבַהּ יש נטייה אחת, ולכן בוחרים גּוֹבַהּ, והנטייה נקבעת מֵעַצְמָהּ.",
         cues=dict(he=["כתשעים", "אחת", "נקבעת"])),
    dict(id="c5", he="זה כמעט קוטבי: הלוויין עובר מעל כמעט כל כדור הארץ, ותמיד באותה שעה. לכן רוב לווייני הצילום נמצאים כאן.",
         say="זה כמעט קוֹטְבִּי: הלוויין עובר מעל כמעט כל כדור הארץ, ותמיד באותה שעה. לכן רוב לווייני הצילום נמצאים כאן.",
         cues=dict(he=["קוטבי", "שעה", "הצילום"]), hold=0.4),
    # ---- D · Which hour
    dict(id="T3", dur=0.6),
    dict(id="d1", he="איזו שעה? את זה בוחר המתכנן. סביב 10:30 בבוקר, כמו Sentinel-2: השמש מאירה היטב, והצללים הקצרים מבליטים את צורת השטח.",
         say="איזו שעה? את זה בוחר המתכנן. סביב עשר וחצי בבוקר, כמו סֶנְטִינֶל שתיים: השמש מאירה היטב, והצללים הקצרים מבליטים את צורת השטח.",
         cues=dict(he=["שעה", "עשר", "השמש", "והצללים"])),
    dict(id="d2", he="ב-6:00 או ב-18:00 הלוויין טס מעל הקו שבין יום ללילה. זה מסלול דמדומים: הקרקע חשוכה, אבל הלוויין באור כמעט כל הזמן.",
         say="בשש בבוקר או בשש בערב הלוויין טס מעל הקו שבין יום ללילה. זה מסלול דִּמְדּוּמִים: הקרקע חשוכה, אבל הלוויין באור כמעט כל הזמן.",
         cues=dict(he=["בשש", "הקו", "דמדומים", "באור"])),
    dict(id="d3", he="לכן זה המסלול של לווייני מכ״ם, שמאירים את הקרקע בעצמם וצורכים הרבה חשמל.",
         say="לכן זה המסלול של לווייני מַכָּ״ם, שמאירים את הקרקע בעצמם וצורכים הרבה חשמל.",
         cues=dict(he=["המסלול", "שמאירים", "חשמל"])),
    dict(id="d4", he="ושימו לב: הליוסינכרוני אינו תמיד באור. במסלול של 10:30 הלוויין נכנס לצל כדור הארץ בכל הקפה, ונשאר בו כשליש ממנה.",
         say="וְשִׂימוּ לב: הֶלְיוֹסִינְכְרוֹנִי אינו תמיד באור. במסלול של עשר וחצי הלוויין נכנס לצל כדור הארץ בכל הַקָּפָה, ונשאר בו כִּשְׁלִישׁ ממנה.",
         cues=dict(he=["באור", "לצל", "כשליש"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="לוויין עובר רק מעל קווי רוחב שאינם גבוהים מהנטייה שלו. במסלול קוטבי כדור הארץ מסתובב מתחת למישור, ובתוך יממה כולו עובר מתחת ללוויין.",
         say="לוויין עובר רק מעל קווי רוחב שאינם גבוהים מהנטייה שלו. במסלול קוֹטְבִּי כדור הארץ מסתובב מתחת למישור, ובתוך יממה כולו עובר מתחת ללוויין.",
         cues=dict(he=["מהנטייה", "קוטבי", "יממה"])),
    dict(id="e3", he="מישור שקבוע במרחב משנה את הזווית שלו ביחס לשמש כמעלה ביום, ולכן השעה המקומית נודדת כארבע דקות ביום.",
         say="מישור שקבוע במרחב מְשַׁנֶּה את הזווית שלו ביחס לשמש כְּמַעֲלָה ביום, ולכן השעה המקומית נודדת כארבע דקות ביום.",
         cues=dict(he=["כמעלה", "כארבע"])),
    dict(id="e4", he="במסלול הליוסינכרוני הפחיסות מסובבת את המישור מזרחה במעלה ביום, והשעה נשארת קבועה. הנטייה היא כ-98°, ואת השעה בוחרים לפי המשימה.",
         say="במסלול הֶלְיוֹסִינְכְרוֹנִי הַפְּחִיסוּת מְסוֹבֶבֶת את המישור מזרחה בְּמַעֲלָה ביום, והשעה נשארת קבועה. הנטייה היא כתשעים ושמונה מעלות, ואת השעה בוחרים לפי המשימה.",
         cues=dict(he=["מזרחה", "קבועה", "כתשעים", "המשימה"]), hold=0.4),
    dict(id="e5", he="יש לנו לוויין שעובר מעל כל כדור הארץ, ותמיד באותה שעה. אבל האם הוא חוזר בדיוק מעל אותו שדה? בנושא הבא ננעל את העקבה.",
         say="יש לנו לוויין שעובר מעל כל כדור הארץ, ותמיד באותה שעה. אבל הַאִם הוא חוזר בדיוק מעל אותו שדה? בנושא הבא ננעל את הָעִקְבָה.",
         cues=dict(he=["שעה", "שדה", "ננעל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "he": {"A1": ["s1", "a1", "a2", "a3"],
           "A2": ["a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a3", "מְכַסָּה", "gender homograph: mechasa (she covers) vs mechase / michsa (quota)", "mechasa"),
    ("a3", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("a3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a3", "הַקְּטָבִים", "rare plural: ktavim (poles) of kotev", "ha-ktavim"),
    ("a4", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("a4", "מוֹצֵא", "homograph: motse (finds) vs motsa (origin)", "motse"),
    ("a4", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("a5", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("a5", "הַקּוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "ha-kotbi"),
    ("b2", "שְׁלֵמָה", "homograph: shlema (whole, feminine) vs Shlomo (the name)", "shlema"),
    ("b2", "מַצְפֵּן", "homograph: matspen (compass) vs mitspan", "matspen"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b3", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("b3", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("b3", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("b4", "חוֹצֶה", "gender homograph: chotse (he crosses) vs chotsa (she crosses)", "chotse"),
    ("c1", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("c1", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("c2", "מְסוֹבֵב", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovev"),
    ("c2", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("c2", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("c3", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("c3", "נָסוֹג", "technical term: nasog (retrograde)", "nasog"),
    ("c4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c4", "מֵעַצְמָהּ", "homograph: me-atsma (by itself) vs ma'atsama (a great power)", "me-atsma"),
    ("c5", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("d1", "סֶנְטִינֶל", "satellite name (Sentinel)", "sentinel"),
    ("d2", "דִּמְדּוּמִים", "rare word: dimdumim (twilight)", "dimdumim"),
    ("d3", "מַכָּ״ם", "acronym read as a word (radar); the bare letters can be read mi-kem", "makam"),
    ("d4", "וְשִׂימוּ", "imperative simu (with sin): simu lev (note)", "ve-simu"),
    ("d4", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("d4", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("d4", "כִּשְׁלִישׁ", "prefixed form: ki-shlish (about a third)", "ki-shlish"),
    ("e2", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("e3", "מְשַׁנֶּה", "homograph: meshane (changes, verb) vs mishna / mishne", "meshane"),
    ("e3", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("e4", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("e4", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e4", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("e4", "בְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "be-ma'ala"),
    ("e5", "הַאִם", "homograph: ha'im (question word) vs ha-em (the mother)", "ha'im"),
    ("e5", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
]

def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row). Hebrew only: lang is always "he"."""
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
