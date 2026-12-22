"""Apollo chapter 5 summary video, "An orbit is something you maintain" (2026-12-09): the narration, one row per change
on screen.

Single source of truth for build_timeline.py (run it with --video ch05_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/summary.script.md). Row format as in ch01_t4_script.py
(both languages) and ch04_t2_script.py (niqqud):
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages; turned into indices below, counted in the text the voice reads (say for
           Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Numbers follow the chapter summary and the six topics: the oblateness turns the station's plane about 5 degrees a day;
the ellipse turns inside its plane except at the critical inclination, 63.4 degrees; the Sun and the Moon tilt the
plane of a geostationary satellite about 0.85 degrees a year; the station sinks about 70 m a day and a satellite
abandoned at 400 km falls within months; a kilometer of altitude costs about half a meter per second and one degree of
inclination 134 m/s; the imaging satellite of the story flies at about 98 degrees with an eccentricity of about a
thousandth; the viewer's task is the chapter's product: a small imaging satellite at about 590 km for five years.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter five in one story: why doesn't an orbit stay as we planned it, and how do you correct it?",
         he="כל הפרק החמישי בסיפור אחד: למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו?",
         say="כל הפרק החמישי בסיפור אחד: למה מסלול לא נשאר כמו שתכננו אותו, ואיך מְתַקְּנִים אותו?",
         hold=0.3),
    # ---- A · The answer: Kepler's orbit is a model
    dict(id="a1", en="The answer: because Kepler's orbit is a model. It assumes a spherical Earth, a perfect vacuum around it, and no other body in the sky.",
         he="התשובה: כי המסלול של קפלר הוא מודל. הוא מניח כדור ארץ כדורי, ריק מוחלט סביבו, ושום גוף אחר בשמיים.",
         say="התשובה: כי המסלול של קֶפְּלֶר הוא מודל. הוא מניח כדור ארץ כדורי, ריק מוחלט סביבו, ושום גוף אַחֵר בשמיים.",
         cues=dict(en=["model", "spherical", "vacuum", "body"], he=["מודל", "כדורי", "ריק", "גוף"])),
    dict(id="a2", en="Everything the model leaves out is a perturbation. Perturbations are small, but they never let go, so the orbit's elements keep moving.",
         he="כל מה שהמודל מזניח הוא הפרעה. ההפרעות קטנות, אבל הן לא מרפות לרגע, ולכן האלמנטים של המסלול זזים כל הזמן.",
         cues=dict(en=["perturbation", "small", "elements"], he=["הפרעה", "קטנות", "האלמנטים"])),
    dict(id="a3", en="And in this chapter we found they do three different things: turn, tilt and lower.",
         he="ובפרק מצאנו שהן עושות שלושה דברים שונים: מסובבות, מטות ומורידות.",
         say="ובפרק מצאנו שהן עושות שלושה דברים שונים: מְסוֹבְבוֹת, מַטּוֹת ומורידות.",
         cues=dict(en=["turn", "tilt", "lower"], he=["מסובבות", "מטות", "ומורידות"]), hold=0.3),
    # ---- B · Who turns, who tilts, who lowers
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The oblateness turns. It turns the orbit plane about the Earth's axis, about five degrees a day for the space station.",
         he="הפחיסות מסובבת. היא מסובבת את מישור המסלול סביב ציר כדור הארץ, כ-5° ביום בתחנת החלל.",
         say="הַפְּחִיסוּת מְסוֹבֶבֶת. היא מְסוֹבֶבֶת את מישור המסלול סביב ציר כדור הארץ, כחמש מעלות ביום בתחנת החלל.",
         cues=dict(en=["oblateness", "axis", "five"], he=["הפחיסות", "ציר", "כחמש"])),
    dict(id="b2", en="And it turns the ellipse inside its plane too, except at the critical inclination, sixty-three point four degrees.",
         he="והיא מסובבת גם את האליפסה בתוך המישור, חוץ מבנטייה הקריטית, 63.4°.",
         say="והיא מְסוֹבֶבֶת גם את הָאֶלִיפְּסָה בתוך המישור, חוץ מבנטייה הקריטית, שישים ושלוש נקודה ארבע מעלות.",
         cues=dict(en=["ellipse", "critical"], he=["האליפסה", "הקריטית"])),
    dict(id="b3", en="The Sun and the Moon tilt. In high orbits they slowly tilt the plane: about zero point eight five degrees a year for a geostationary satellite.",
         he="השמש והירח מטים. במסלולים הגבוהים הם מטים את המישור לאט: כ-0.85° בשנה אצל לוויין גאוסטציונרי.",
         say="השמש והירח מַטִּים. במסלולים הגבוהים הם מַטִּים את המישור לאט: כאפס נקודה שמונים וחמש מעלות בשנה אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי.",
         cues=dict(en=["tilt", "high", "zero"], he=["מטים", "הגבוהים", "כאפס"])),
    dict(id="b4", en="And drag lowers. It is the only one that takes energy from the orbit: the space station sinks about seventy meters a day, and a satellite abandoned at four hundred kilometers falls within months.",
         he="והגרר מוריד. הוא היחיד שלוקח מהמסלול אנרגיה: תחנת החלל יורדת כ-70 מטר ביום, ולוויין שנעזב בגובה 400 ק״מ נופל בתוך חודשים.",
         say="וְהַגְּרָר מוריד. הוא היחיד שלוקח מהמסלול אנרגיה: תחנת החלל יורדת כשבעים מטר ביום, ולוויין שנעזב בגובה ארבע מאות קילומטר נופל בתוך חודשים.",
         cues=dict(en=["drag", "energy", "seventy", "months"], he=["והגרר", "אנרגיה", "כשבעים", "חודשים"]), hold=0.4),
    # ---- C · What you do about it: delta-v, a budget, and what comes free
    dict(id="T2", dur=0.6),
    dict(id="c1", en="What do you do about all this? Every correction is delta-v. A kilometer of altitude costs about half a meter per second, and one degree of inclination costs a hundred thirty-four.",
         he="מה עושים עם כל זה? כל תיקון הוא Δv. קילומטר של גובה עולה כחצי מטר בשנייה, ומעלה אחת של נטייה עולה 134.",
         say="מה עושים עם כל זה? כל תיקון הוא דלתא וי. קילומטר של גּוֹבַהּ עוֹלֶה כחצי מטר בשנייה, וּמַעֲלָה אחת של נטייה עוֹלָה מאה שלושים וארבעה.",
         cues=dict(en=["delta-v", "kilometer", "degree"], he=["דלתא", "קילומטר", "ומעלה"])),
    dict(id="c2", en="Altitude is changed in two small burns. The plane is changed in one, and it is the costliest of all.",
         he="גובה משנים בשתי פעימות קטנות. מישור משנים בפעימה אחת, והיא היקרה מכולן.",
         say="גּוֹבַהּ מְשַׁנִּים בשתי פעימות קטנות. מישור מְשַׁנִּים בפעימה אחת, והיא היקרה מכולן.",
         cues=dict(en=["two", "one"], he=["בשתי", "בפעימה"])),
    dict(id="c3", en="So every active satellite corrects itself again and again, and its fuel is a budget: when it runs out, the mission ends.",
         he="לכן כל לוויין פעיל מתקן את עצמו שוב ושוב, והדלק שלו הוא תקציב: כשהוא נגמר, המשימה נגמרת.",
         say="לכן כל לוויין פעיל מְתַקֵּן את עצמו שוב ושוב, וְהַדֶּלֶק שלו הוא תקציב: כשהוא נגמר, המשימה נגמרת.",
         cues=dict(en=["again", "budget", "ends"], he=["שוב", "תקציב", "נגמרת"])),
    dict(id="c4", en="But you don't always correct. In sun-synchronous, repeat ground track and frozen orbits, the oblateness does for free what the mission needs.",
         he="אבל לא תמיד מתקנים. במסלול הליוסינכרוני, נעול וקפוא, הפחיסות עושה בחינם את מה שהמשימה צריכה.",
         say="אבל לא תמיד מְתַקְּנִים. במסלול הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא, הַפְּחִיסוּת עושה בחינם את מה שהמשימה צריכה.",
         cues=dict(en=["always", "sun-synchronous", "free"], he=["תמיד", "הליוסינכרוני", "בחינם"]), hold=0.4),
    # ---- D · The life of one satellite
    dict(id="T3", dur=0.6),
    dict(id="d1", en="This is the life of one imaging satellite. It is launched to an inclination of about ninety-eight degrees, and the oblateness turns its plane together with the Sun.",
         he="כך נראים החיים של לוויין צילום אחד. הוא משוגר לנטייה של כ-98°, והפחיסות מסובבת את המישור שלו יחד עם השמש.",
         say="כך נראים החיים של לוויין צילום אחד. הוא משוגר לנטייה של כתשעים ושמונה מעלות, וְהַפְּחִיסוּת מְסוֹבֶבֶת את המישור שלו יחד עם השמש.",
         cues=dict(en=["life", "launched", "oblateness"], he=["החיים", "משוגר", "והפחיסות"])),
    dict(id="d2", en="Its altitude is locked, and its orbit frozen: an eccentricity of about a thousandth, and perigee over the north.",
         he="הגובה שלו נעול, והמסלול שלו קפוא: אקסצנטריות של כאלפית ופריגיאה מעל הצפון.",
         say="הַגּוֹבַהּ שלו נעול, והמסלול שלו קָפוּא: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית וּפֶרִיגֵיאָה מעל הצפון.",
         cues=dict(en=["locked", "frozen"], he=["נעול", "קפוא"])),
    dict(id="d3", en="Small, frequent burns give back the altitude that drag took, and now and then the inclination is corrected too, because of the Sun and the Moon.",
         he="פעימות קטנות ותכופות מחזירות את הגובה שהגרר לקח, ומדי פעם מתקנים גם את הנטייה, בגלל השמש והירח.",
         say="פעימות קטנות וּתְכוּפוֹת מחזירות את הַגּוֹבַהּ שֶׁהַגְּרָר לקח, ומדי פעם מְתַקְּנִים גם את הנטייה, בגלל השמש והירח.",
         cues=dict(en=["burns", "altitude", "inclination"], he=["פעימות", "הגובה", "הנטייה"]), hold=0.3),
    dict(id="d4", en="And at the end of its life: one braking burn lowers the perigee, the fuel is emptied and the batteries disconnected, and drag finishes the job.",
         he="ובסוף החיים: פעימת בלימה אחת מורידה את הפריגיאה, מרוקנים את הדלק ומנתקים את הסוללות, והגרר משלים את העבודה.",
         say="ובסוף החיים: פעימת בלימה אחת מורידה את הַפֶּרִיגֵיאָה, מרוקנים את הַדֶּלֶק ומנתקים את הסוללות, וְהַגְּרָר משלים את העבודה.",
         cues=dict(en=["braking", "emptied", "drag"], he=["בלימה", "מרוקנים", "והגרר"])),
    # ---- E · A state you hold; your turn
    dict(id="e1", en="An orbit is not a rail laid once. It is a state you hold.",
         he="מסלול אינו מסילה שמניחים פעם אחת. הוא מצב שמחזיקים.",
         cues=dict(en=["rail", "state"], he=["מסילה", "מצב"])),
    dict(id="e2", en="You fight the perturbations that harm, harness the ones that help, and keep enough fuel to clear the place at the end.",
         he="נלחמים בהפרעות שמזיקות, רותמים את ההפרעות שעוזרות, ומשאירים מספיק דלק כדי לפנות את המקום בסוף.",
         say="נלחמים בהפרעות שמזיקות, רותמים את ההפרעות שעוזרות, ומשאירים מספיק דֶּלֶק כדי לְפַנּוֹת את המקום בסוף.",
         cues=dict(en=["fight", "harness", "keep"], he=["נלחמים", "רותמים", "ומשאירים"]), hold=0.6),
    dict(id="T4", dur=0.6),
    dict(id="e3", en="Now it's your turn. A small imaging satellite, five years, at about five hundred ninety kilometers: always at the same local time, from the same angle and the same altitude.",
         he="ועכשיו תורכם. לוויין צילום קטן, חמש שנים, בגובה של כ-590 ק״מ: תמיד באותה שעה מקומית, מאותה זווית ומאותו גובה.",
         say="ועכשיו תּוֹרְכֶם. לוויין צילום קטן, חמש שנים, בגובה של כחמש מאות ותשעים קילומטר: תמיד באותה שעה מקומית, מאותה זווית ומאותו גּוֹבַהּ.",
         cues=dict(en=["turn", "five", "local"], he=["תורכם", "חמש", "שעה"])),
    dict(id="e4", en="Write it a life plan: which inclination and which shape, which perturbations you'll use and which you'll fight, how much delta-v to set aside, and what happens at the end.",
         he="כתבו לו תוכנית חיים: איזו נטייה ואיזו צורה, באילו הפרעות תשתמשו ובאילו תילחמו, כמה Δv לשריין, ומה יקרה בסוף.",
         say="כתבו לו תוכנית חיים: איזו נטייה ואיזו צורה, באילו הפרעות תשתמשו ובאילו תילחמו, כמה דלתא וי לשריין, ומה יקרה בסוף.",
         cues=dict(en=["inclination", "perturbations", "delta-v", "end"], he=["נטייה", "הפרעות", "דלתא", "בסוף"]), hold=0.5),
    # ---- F · What we took for granted; chapter 6
    dict(id="T5", dur=0.6),
    dict(id="f1", en="And one more thing. All through the chapter we said: a burn forward, perigee over the north, a crossing at ten thirty.",
         he="ועוד דבר אחד. בכל הפרק אמרנו: פעימה קדימה, פריגיאה מעל הצפון, מעבר ב-10:30.",
         say="ועוד דבר אחד. בכל הפרק אמרנו: פעימה קדימה, פֶּרִיגֵיאָה מעל הצפון, מַעֲבָר בעשר וחצי.",
         cues=dict(en=["forward", "north", "ten"], he=["קדימה", "הצפון", "בעשר"])),
    dict(id="f2", en="But forward relative to what? Ten thirty by which clock? And how does the satellite know where its engine is pointing?",
         he="אבל קדימה ביחס למה? 10:30 לפי איזה שעון? ואיך הלוויין יודע לאן המנוע שלו פונה?",
         say="אבל קדימה ביחס למה? עשר וחצי לפי איזה שעון? ואיך הלוויין יודע לאן המנוע שלו פּוֹנֶה?",
         cues=dict(en=["forward", "clock", "engine"], he=["קדימה", "שעון", "המנוע"])),
    dict(id="f3", en="So how does a satellite know what time it is, where it is and where it is looking? That's the next chapter: time, reference frames and attitude.",
         he="אז איך הלוויין יודע מה השעה, איפה הוא ולאן הוא מסתכל? זה הפרק הבא: זמן, מערכות צירים והכוונת הלוויין.",
         say="אז איך הלוויין יודע מה השעה, איפה הוא ולאן הוא מסתכל? זה הפרק הבא: זמן, מערכות צירים וְהַכְוָונַת הלוויין.",
         cues=dict(en=["time", "where", "looking", "next"], he=["השעה", "איפה", "מסתכל", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"],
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
    ("s1", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("a1", "קֶפְּלֶר", "name (Kepler)", "kepler"),
    ("a1", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("a3", "מְסוֹבְבוֹת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevot"),
    ("a3", "מַטּוֹת", "homograph: matot (tilt, feminine plural) vs mitot (beds)", "matot"),
    ("b1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("b1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("b1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("b2", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("b2", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("b3", "מַטִּים", "homograph: matim (tilt, verb) vs metim (the dead)", "matim"),
    ("b3", "מַטִּים", "homograph: matim (tilt, verb) vs metim (the dead)", "matim"),
    ("b3", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("b4", "וְהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ve-ha-grar"),
    ("c1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c1", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("c1", "וּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "u-ma'ala"),
    ("c1", "עוֹלָה", "gender homograph: ola (costs; feminine) vs ole", "ola"),
    ("c2", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c2", "מְשַׁנִּים", "homograph: meshanim (change, plural verb) vs mi-shanim (from years)", "meshanim"),
    ("c2", "מְשַׁנִּים", "homograph: meshanim (change, plural verb) vs mi-shanim (from years)", "meshanim"),
    ("c3", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("c3", "וְהַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ve-ha-delek"),
    ("c4", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("c4", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("c4", "וְקָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "ve-kafu"),
    ("c4", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("d1", "וְהַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ve-ha-pkhisut"),
    ("d1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("d2", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d2", "קָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "kafu"),
    ("d2", "אֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ektsentriyut"),
    ("d2", "כְּאַלְפִּית", "rare form: ke-alpit (about a thousandth)", "ke-alpit"),
    ("d2", "וּפֶרִיגֵיאָה", "technical loanword (perigee)", "u-ferige'a"),
    ("d3", "וּתְכוּפוֹת", "rare word: tkhufot (frequent, plural)", "u-tkhufot"),
    ("d3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d3", "שֶׁהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "she-ha-grar"),
    ("d3", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("d4", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("d4", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("d4", "וְהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ve-ha-grar"),
    ("e2", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("e2", "לְפַנּוֹת", "homograph: lefanot (to vacate) vs lifnot (to turn to)", "lefanot"),
    ("e3", "תּוֹרְכֶם", "rare form: torkhem (your turn)", "torkhem"),
    ("e3", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("f1", "פֶּרִיגֵיאָה", "technical loanword (perigee)", "perige'a"),
    ("f1", "מַעֲבָר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond)", "ma'avar"),
    ("f2", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("f3", "וְהַכְוָונַת", "homograph: hakhvanat (the pointing of, attitude control) vs ha-kavanat (the intention of)", "ve-hakhvanat"),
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
