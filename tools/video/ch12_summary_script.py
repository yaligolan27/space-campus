"""Apollo chapter 12 summary video, "From detector to file" (2026-12-22): the narration, one row per change on screen.

It opens the chapter summary page: it answers the guiding question in one story, from the sensor to the ground station,
names what each step keeps and what it loses, hands the learner the product task without solving it, and bridges to
chapter 13 (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/summary.script.md). Row format as in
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
Facts, all from the chapter (content/summary.html and the five topics; fact log plan/01-sources.md): an image is a table
of numbers; 0 black, 255 white; n bits give 2^n levels; observation satellites keep 12 to 14 bits, to measure; a colour
pixel is three numbers of light, (0, 0, 0) is black; satellites add bands the eye cannot see; stretch and equalization
restore contrast and add no shade; what is clipped is lost; enhance to display, measure on the original numbers; mean
for Gaussian noise, median for salt and pepper, the smallest window that is enough; sharpening steepens edges, adds
halos and noise, adds no detail; lossless: RLE and LZ77 use repeats, prediction uses similar neighbours, noise stops it
at about 1.5 to 3 times; lossy: coarse colour and the high coefficients of each block, the DCT only rewrites, the
quantization erases, JPEG 10 times and more; Sentinel-2 about 1.3 Gbit/s, without compression the data does not fit
the contact time; what may be lost depends on who reads the image: for the eye it must look the same, for measurement
the error must be smaller than the sensor noise; the product task (summary page): a civilian Sentinel-2-like imaging
satellite, users compute a vegetation index and compare fields between years, one ground station near the pole with
about 10 minutes of contact per orbit, a second station for rent adds about 5 minutes; plan the compression, ratio,
contact minutes and what is given up, and test it in the sandbox; chapter 13: "תחנת הקרקע ושרשרת המשימה".
"""

ROWS = [
    # ---- S · Title and the guiding question
    dict(id="S0", dur=1.0),
    dict(id="s1", en="The whole chapter in one story: how does an image become numbers, and how do you make it smaller?",
         he="כל הפרק בסיפור אחד: איך תמונה הופכת למספרים, ואיך מקטינים אותה?",
         say="כל הפרק בסיפור אחד: איך תמונה הופכת לְמִסְפָּרִים, ואיך מקטינים אותה?",
         cues=dict(en=["numbers", "smaller"], he=["למספרים", "מקטינים"]), hold=0.5),
    dict(id="a1", en="The answer to the first half: an image is a table of numbers, and everything we did in this chapter is arithmetic on them.",
         he="התשובה לחצי הראשון: תמונה היא טבלה של מספרים, וכל מה שעשינו בפרק הוא חשבון על המספרים האלה.",
         say="התשובה לחצי הראשון: תמונה היא טבלה של מִסְפָּרִים, וכל מה שעשינו בפרק הוא חשבון על הַמִּסְפָּרִים האלה.",
         cues=dict(en=["table", "arithmetic"], he=["טבלה", "חשבון"])),
    # ---- A · From measurement to number
    dict(id="T1", dur=0.6),
    dict(id="a2", en="Each pixel measures light: zero is black, two fifty-five white. n bits give two to the n levels, and observation satellites keep twelve to fourteen bits, to measure, not to show.",
         he="כל פיקסל הוא מדידה של אור: 0 שחור, 255 לבן. n ביטים נותנים 2 בחזקת n רמות, ולווייני תצפית שומרים 12 עד 14 ביטים, כדי למדוד ולא כדי להראות.",
         say="כל פיקסל הוא מדידה של אור: אפס שחור, מאתיים חמישים וחמש לבן. אֶן ביטים נותנים שתיים בחזקת אֶן רמות, ולווייני תצפית שומרים שנים עשר עד ארבעה עשר ביטים, כדי למדוד ולא כדי להראות.",
         cues=dict(en=["zero", "bits", "twelve"], he=["אפס", "ביטים", "שנים"])),
    dict(id="a3", en="A color pixel is three numbers of light, so zero, zero, zero is black. And a satellite measures more bands, even ones the eye can't see.",
         he="פיקסל צבעוני הוא שלושה מספרים של אור, ולכן 0, 0, 0 הוא שחור. ולוויין מודד עוד ערוצים, גם כאלה שהעין לא רואה.",
         say="פיקסל צבעוני הוא שלושה מִסְפָּרִים של אור, ולכן אפס, אפס, אפס הוא שחור. ולוויין מודד עוד ערוצים, גם כאלה שהעין לא רואה.",
         cues=dict(en=["three", "bands"], he=["שלושה", "ערוצים"]), hold=0.4),
    # ---- B · From numbers to an image the eye understands
    dict(id="T2", dur=0.6),
    dict(id="b1", en="The histogram counts the numbers and shows why an image looks grey and flat. A stretch and equalization bring back contrast, but add no new shade.",
         he="ההיסטוגרמה סופרת את המספרים, ומראה למה תמונה נראית אפורה ושטוחה. מתיחה והשוואת היסטוגרמה מחזירות ניגודיות, אבל לא מוסיפות אף גוון.",
         say="הַהִיסְטוֹגְרַמָּה סופרת את הַמִּסְפָּרִים, ומראה למה תמונה נראית אפורה ושטוחה. מתיחה וְהַשְׁוָואַת הִיסְטוֹגְרַמָּה מחזירות ניגודיות, אבל לא מוסיפות אף גוון.",
         cues=dict(en=["histogram", "stretch", "shade"], he=["ההיסטוגרמה", "מתיחה", "גוון"])),
    dict(id="b2", en="What's clipped is lost. So enhance to display, and measure on the original numbers.",
         he="ומה שנחתך אבד. לכן משפרים כדי להציג, ומודדים על המספרים המקוריים.",
         say="ומה שנחתך אָבַד. לכן משפרים כדי להציג, ומודדים על הַמִּסְפָּרִים המקוריים.",
         cues=dict(en=["clipped", "measure"], he=["שנחתך", "ומודדים"])),
    dict(id="b3", en="Noise is fixed from the neighbors: the mean for Gaussian noise, the median for salt and pepper, in the smallest window that's enough.",
         he="רעש מתקנים מהשכנים: ממוצע לרעש גאוסי, חציון למלח ופלפל, בחלון הקטן שמספיק.",
         say="רעש מתקנים מהשכנים: ממוצע לרעש גָּאוּסִי, חֶצְיוֹן למלח ופלפל, בחלון הקטן שמספיק.",
         cues=dict(en=["neighbors", "median"], he=["מהשכנים", "חציון"])),
    dict(id="b4", en="And sharpening makes edges steeper, with halos and noise, but never adds a detail that wasn't captured.",
         he="וחידוד מחדד קצוות, עם הילות ורעש, אבל לא מוסיף אף פרט שלא נקלט.",
         cues=dict(en=["sharpening", "detail"], he=["וחידוד", "פרט"]), hold=0.4),
    # ---- C · Making it smaller
    dict(id="T3", dur=0.6),
    dict(id="c1", en="The second half of the question: how to make it smaller. Even a clean image is too big: a satellite collects more than it can send down.",
         he="החצי השני של השאלה: איך מקטינים. גם תמונה נקייה גדולה מדי: לוויין אוסף יותר ממה שהוא יכול להוריד.",
         cues=dict(en=["second", "satellite"], he=["השני", "לוויין"])),
    dict(id="c2", en="Lossless compression writes the same numbers in fewer bits: RLE and L-Z seventy-seven use repeats, prediction uses similar neighbors. But noise is random, so it stops at about one and a half to three times.",
         he="דחיסה משמרת כותבת את אותם מספרים בפחות ביטים: RLE ו-LZ77 מנצלים חזרות, וחיזוי מנצל שכנים דומים. אבל הרעש אקראי, ולכן היא נעצרת בערך בפי 1.5 עד 3.",
         say="דחיסה מְשַׁמֶּרֶת כותבת את אותם מִסְפָּרִים בפחות ביטים: אר אל אי וְאֶל זֶד שבעים ושבע מנצלים חזרות, וחיזוי מנצל שכנים דומים. אבל הרעש אקראי, ולכן היא נעצרת בערך בפי אחד וחצי עד שלושה.",
         cues=dict(en=["Lossless", "prediction", "noise"], he=["משמרת", "וחיזוי", "הרעש"])),
    dict(id="c3", en="Lossy compression gives up detailed color and the high coefficients of each block. The DCT only rewrote the block; quantization erased. That's how JPEG reaches ten times and more.",
         he="דחיסה מאבדת מוותרת על צבע מפורט ועל המקדמים הגבוהים של כל בלוק. ה-DCT רק כתבה את הבלוק אחרת, והכימוי מחק. כך JPEG מגיע לפי 10 ויותר.",
         say="דחיסה מְאַבֶּדֶת מוותרת על צבע מפורט ועל הַמְּקַדְּמִים הגבוהים של כל בלוק. די סי טי רק כתבה את הבלוק אחרת, וְהַכִּימּוּי מחק. כך ג׳ייפֶּג מגיע לפי עשרה ויותר.",
         cues=dict(en=["Lossy", "quantization", "JPEG"], he=["מאבדת", "והכימוי", "ג׳ייפג"])),
    dict(id="c4", en="And on the satellite, compression isn't decoration but part of the budget: Sentinel two makes one point three billion bits a second, and without compression the data simply doesn't fit the contact time.",
         he="ועל הלוויין הדחיסה היא לא קישוט אלא חלק מתקציב: Sentinel-2 מייצר 1.3 גיגה-ביט בשנייה, ובלי דחיסה הנתונים פשוט לא נכנסים לזמן הקשר.",
         say="ועל הלוויין הדחיסה היא לא קישוט אלא חלק מתקציב: סֶנְטִינֶל שתיים מייצר אחת נקודה שלוש גיגה-ביט בשנייה, ובלי דחיסה הנתונים פשוט לא נכנסים לזמן הקשר.",
         cues=dict(en=["budget", "Sentinel", "contact"], he=["מתקציב", "סנטינל", "הקשר"]), hold=0.5),
    # ---- D · What may be lost; three things from the chapter
    dict(id="T4", dur=0.6),
    dict(id="d1", en="So what may be lost? It depends on who reads the image. For the eye, it's enough that it looks the same.",
         he="אז מה מותר לאבד? זה תלוי במי שיקרא את התמונה. לעין מספיק שהתמונה תיראה אותו דבר.",
         cues=dict(en=["lost", "eye"], he=["לאבד", "לעין"])),
    dict(id="d2", en="For measurement, the error must be smaller than the noise the sensor adds anyway.",
         he="למדידה צריך שהשגיאה תהיה קטנה מהרעש שהחיישן ממילא מוסיף.",
         cues=dict(en=["measurement", "noise"], he=["למדידה", "מהרעש"]), hold=0.5),
    dict(id="d3", en="Three things from the whole chapter. One: an image is numbers, and every step is arithmetic on them.",
         he="שלושה דברים מכל הפרק. אחד: תמונה היא מספרים, וכל שלב הוא חשבון עליהם.",
         say="שלושה דברים מכל הפרק. אחד: תמונה היא מִסְפָּרִים, וכל שלב הוא חשבון עליהם.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="d4", en="Two: enhancing and cleaning change the numbers for the eye; you measure on the originals.",
         he="שניים: שיפור וניקוי משנים את המספרים בשביל העין, ומודדים על המקוריים.",
         say="שניים: שיפור וניקוי משנים את הַמִּסְפָּרִים בשביל העין, ומודדים על המקוריים.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="d5", en="Three: compression is a decision about who reads the image, an eye or a calculation.",
         he="שלושה: דחיסה היא החלטה על מי שיקרא את התמונה, עין או חישוב.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    # ---- E · Your turn
    dict(id="T5", dur=0.6),
    dict(id="e1", en="Now it's your turn. A civilian imaging satellite like Sentinel two; its users compute a vegetation index; one ground station near the pole, about ten minutes of contact per orbit, and a second station you can rent.",
         he="ועכשיו תורכם. לוויין צילום אזרחי דמוי Sentinel-2, שהמשתמשים שלו מחשבים מדד צמחייה. תחנת קרקע אחת ליד הקוטב, כ-10 דקות קשר בהקפה, ותחנה שנייה שאפשר לשכור.",
         say="ועכשיו תורכם. לוויין צילום אזרחי דמוי סֶנְטִינֶל שתיים, שהמשתמשים שלו מחשבים מדד צמחייה. תחנת קרקע אחת ליד הקוטב, בערך עשר דקות קשר בכל הַקָּפָה, ותחנה שנייה שאפשר לשכור.",
         cues=dict(en=["turn", "vegetation", "ten", "second"], he=["תורכם", "צמחייה", "עשר", "שנייה"])),
    dict(id="e2", en="Write it a plan: which compression, at what ratio, how many minutes of contact, and what you give up. Then try it in the sandbox.",
         he="כתבו לו תוכנית: איזו דחיסה, באיזה יחס, כמה דקות קשר, ועל מה אתם מוותרים. ואז נסו אותה בארגז החול.",
         cues=dict(en=["plan", "sandbox"], he=["תוכנית", "החול"]), hold=0.5),
    # ---- F · The next chapter
    dict(id="T6", dur=0.6),
    dict(id="f1", en="And one question is left: who asked for this picture in the first place, and what happens between the request and the image on the screen?",
         he="ונשארה שאלה אחת: מי ביקש את התמונה הזאת מלכתחילה, ומה קורה בין הבקשה לצילום לבין התמונה על המסך?",
         cues=dict(en=["asked", "screen"], he=["ביקש", "המסך"])),
    dict(id="f2", en="That's the next chapter: the ground station and the mission chain.",
         he="זה הפרק הבא: תחנת הקרקע ושרשרת המשימה.",
         cues=dict(en=["ground"], he=["תחנת"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3", "c4"],
           "C": ["d1", "d2", "d3", "d4", "d5", "e1", "e2", "f1", "f2"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3", "c4"],
           "C": ["d1", "d2", "d3", "d4", "d5", "e1", "e2", "f1", "f2"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "לְמִסְפָּרִים", "homograph: le-misparim (into numbers) vs mesaprim (tell)", "le-misparim"),
    ("a1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a1", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("a2", "אֶן", "the letter n, read as its English name", "en"),
    ("a2", "אֶן", "the letter n, read as its English name", "en"),
    ("a3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b1", "הַהִיסְטוֹגְרַמָּה", "loanword (histogram)", "ha-histograma"),
    ("b1", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("b1", "וְהַשְׁוָואַת", "construct state: hashva'at (equalization of)", "ve-hashva'at"),
    ("b1", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("b2", "אָבַד", "homograph: avad (was lost) vs oved (loses)", "avad"),
    ("b2", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("b3", "גָּאוּסִי", "technical loanword (Gaussian)", "ga'usi"),
    ("b3", "חֶצְיוֹן", "technical term: chetsyon (median)", "chetsyon"),
    ("c2", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("c2", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("c2", "וְאֶל", "the letter L, read as its English name (in LZ77)", "ve-el"),
    ("c2", "זֶד", "the letter Z, read as zed (as in LZ77)", "zed"),
    ("c3", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("c3", "הַמְּקַדְּמִים", "homograph: ha-mekadmim (the coefficients) vs mukdamim (early)", "ha-mekadmim"),
    ("c3", "וְהַכִּימּוּי", "technical term: kimui (quantization)", "ve-ha-kimui"),
    ("c3", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("c4", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("d3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("d4", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("e1", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("e1", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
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
