"""Apollo chapter 5, topic 5 summary video, "Station keeping and end-of-life disposal" (2026-12-09): the narration, one
row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t5.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 5 of the chapter (GEO r = 42,164 km, v = 3.075 km/s): the station loses about 70 m a day and
needs two or three reboosts a year, about 15 m/s (40 in a peak year of the Sun); a typical satellite needs about 8 m/s
a year at 500 km and less than 1 at 700 km; the geostationary box is a tenth of a degree each way, about 74 km; the
Sun and the Moon tilt the plane about 0.85 degrees a year; north-south keeping about 46 m/s a year, east-west up to
1.7; 15 years in the box need 750 m/s: 29 % of the mass with hydrazine, under 5 % with an electric engine;
international guidelines (IADC, 2025 text): no more than 25 years in orbit after the mission; United States (FCC) and
Europe (ESA): 5 years; at 800 km a burn of 116 m/s turns about 280 years into 5; graveyard orbit about 300 km above
the geostationary ring for 11 m/s.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fifth topic: how much fuel does staying in place take, and what do you do when it runs out?",
         he="סיכום קצר של הנושא החמישי: כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?",
         say="סיכום קצר של הנושא החמישי: כמה דֶּלֶק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?",
         hold=0.3),
    # ---- A · Keeping a low orbit
    dict(id="a1", en="An active satellite isn't just in its orbit. It is held there: perturbations push it out, and small burns bring it back. That is station keeping.",
         he="לוויין פעיל אינו נמצא במסלול שלו. הוא מוחזק בו: ההפרעות דוחפות אותו החוצה, והוא חוזר בפעימות קטנות. זו תחזוקת מסלול.",
         cues=dict(en=["held", "burns", "keeping"], he=["מוחזק", "בפעימות", "תחזוקת"])),
    dict(id="a2", en="In low orbit the enemy is drag. The space station loses about seventy meters a day, and a forward burn lifts it back: a reboost.",
         he="במסלול נמוך האויב הוא הגרר. תחנת החלל מאבדת כ-70 מטר ביום, ופעימה קדימה מחזירה אותה למעלה: הרמת מסלול.",
         say="במסלול נמוך האויב הוא הַגְּרָר. תחנת החלל מאבדת כשבעים מטר ביום, ופעימה קדימה מחזירה אותה למעלה: הרמת מסלול.",
         cues=dict(en=["drag", "seventy", "reboost"], he=["הגרר", "כשבעים", "הרמת"])),
    dict(id="a3", en="Its altitude graph is a sawtooth: two or three reboosts a year, about fifteen meters per second. In a peak solar year, forty.",
         he="גרף הגובה שלה נראה כמו שיני מסור: שתיים או שלוש הרמות בשנה, כ-15 מטר בשנייה. בשנת שיא של השמש, 40.",
         say="גרף הַגּוֹבַהּ שלה נִרְאֶה כמו שִׁינֵּי מַסּוֹר: שתיים או שלוש הרמות בשנה, כחמישה עשר מטר בשנייה. בשנת שיא של השמש, ארבעים.",
         cues=dict(en=["sawtooth", "fifteen", "forty"], he=["מסור", "כחמישה", "ארבעים"])),
    dict(id="a4", en="Higher is cheaper: about eight meters per second a year at five hundred kilometers, and less than one at seven hundred.",
         he="גבוה יותר זה זול יותר: כ-8 מטר בשנייה לשנה בגובה 500 ק״מ, ופחות ממטר אחד בגובה 700.",
         say="גבוה יותר זה זול יותר: כשמונה מטר בשנייה לשנה בגובה חמש מאות קילומטר, ופחות ממטר אחד בגובה שבע מאות.",
         cues=dict(en=["eight", "less"], he=["כשמונה", "ופחות"]), hold=0.4),
    # ---- B · Keeping station in the geostationary orbit
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A geostationary satellite stands still only because it is held. It has a box in the sky: a tenth of a degree each way, about seventy-four kilometers.",
         he="לוויין גאוסטציונרי עומד במקומו רק מפני שמחזיקים אותו. יש לו תיבה בשמיים: עשירית מעלה לכל כיוון, כ-74 ק״מ.",
         say="לוויין גֵּאוֹסְטַצְיוֹנָרִי עומד במקומו רק מפני שמחזיקים אותו. יש לו תיבה בשמיים: עשירית מַעֲלָה לכל כיוון, כשבעים וארבעה קילומטר.",
         cues=dict(en=["held", "box", "seventy-four"], he=["שמחזיקים", "תיבה", "כשבעים"])),
    dict(id="b2", en="The Sun and the Moon tilt its plane, about zero point eight five degrees a year, and it starts to ride up and down in the sky. The fix: north-south keeping.",
         he="השמש והירח מטים את המישור שלו, כ-0.85° בשנה, והוא מתחיל לעלות ולרדת בשמיים. התיקון: תחזוקת צפון-דרום.",
         say="השמש והירח מַטִּים את המישור שלו, כאפס נקודה שמונים וחמש מעלות בשנה, והוא מתחיל לעלות ולרדת בשמיים. התיקון: תחזוקת צפון דרום.",
         cues=dict(en=["tilt", "ride", "fix"], he=["מטים", "לעלות", "התיקון"])),
    dict(id="b3", en="The shape of the equator drags it along the ring, toward one of two stable points. The fix: east-west keeping.",
         he="הצורה של קו המשווה סוחפת אותו לאורך הטבעת, אל אחת משתי נקודות יציבות. התיקון: תחזוקת מזרח-מערב.",
         say="הצורה של קו המשווה סוחפת אותו לאורך הטבעת, אֶל אחת משתי נקודות יַצִּיבוֹת. התיקון: תחזוקת מזרח מערב.",
         cues=dict(en=["drags", "stable", "fix"], he=["סוחפת", "יציבות", "התיקון"])),
    dict(id="b4", en="The price: about forty-six meters per second a year north-south, and up to one point seven east-west. Nearly all the fuel goes to the Sun and the Moon.",
         he="המחיר: כ-46 מטר בשנייה לשנה לצפון-דרום, ועד 1.7 למזרח-מערב. כמעט כל הדלק הולך על השמש והירח.",
         say="המחיר: כארבעים ושישה מטר בשנייה לשנה לצפון דרום, ועד אחד נקודה שבע למזרח מערב. כמעט כל הַדֶּלֶק הולך על השמש והירח.",
         cues=dict(en=["forty-six", "one", "fuel"], he=["כארבעים", "אחד", "הדלק"]), hold=0.4),
    # ---- C · The delta-v budget
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A satellite is launched with a fixed amount of fuel, and can't be refueled. That fuel is its delta-v budget, and every maneuver draws on it.",
         he="לוויין משוגר עם כמות דלק קבועה, ואי אפשר לתדלק אותו. הדלק הזה הוא תקציב Δv, וכל תמרון יורד ממנו.",
         say="לוויין משוגר עם כמות דֶּלֶק קבועה, ואי אפשר לתדלק אותו. הַדֶּלֶק הזה הוא תקציב דלתא וי, וכל תִּמְרוֹן יורד ממנו.",
         cues=dict(en=["fixed", "budget", "maneuver"], he=["קבועה", "תקציב", "תמרון"])),
    dict(id="c2", en="A geostationary communications satellite planned for fifteen years needs seven hundred fifty meters per second just to stay in its box.",
         he="לוויין תקשורת גאוסטציונרי שמתוכנן ל-15 שנה צריך 750 מטר בשנייה רק כדי להישאר בתיבה.",
         say="לוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי שמתוכנן לחמש עשרה שנה צריך שבע מאות וחמישים מטר בשנייה רק כדי להישאר בתיבה.",
         cues=dict(en=["fifteen", "seven"], he=["לחמש", "שבע"])),
    dict(id="c3", en="With a hydrazine engine that is twenty-nine percent of its mass. With an electric engine, under five percent.",
         he="במנוע הידרזין זה 29% מהמסה שלו. במנוע חשמלי, פחות מ-5%.",
         say="במנוע הִידְרָזִין זה עשרים ותשעה אחוזים מהמסה שלו. במנוע חשמלי, פחות מחמישה אחוזים.",
         cues=dict(en=["twenty-nine", "electric"], he=["עשרים", "חשמלי"])),
    dict(id="c4", en="When the fuel runs out, the mission ends, even if every instrument works. In most missions it is fuel that sets the end.",
         he="כשהדלק נגמר, המשימה נגמרת, גם אם כל המכשירים עובדים. ברוב המשימות הדלק הוא שקובע את הסוף.",
         say="כְּשֶׁהַדֶּלֶק נגמר, המשימה נגמרת, גם אִם כל המכשירים עובדים. ברוב המשימות הַדֶּלֶק הוא שקובע את הסוף.",
         cues=dict(en=["runs", "instrument", "end"], he=["נגמר", "המכשירים", "הסוף"]), hold=0.4),
    # ---- D · End of life: clear the orbit
    dict(id="T3", dur=0.6),
    dict(id="d1", en="A satellite out of fuel doesn't vanish. At eight hundred kilometers it stays in orbit for centuries, uncontrolled, a danger to other satellites.",
         he="לוויין שנגמר לו הדלק לא נעלם. בגובה 800 ק״מ הוא יישאר במסלול מאות שנים, בלי שליטה, ויסכן לוויינים אחרים.",
         say="לוויין שנגמר לו הַדֶּלֶק לא נעלם. בגובה שמונה מאות קילומטר הוא יישאר במסלול מאות שנים, בלי שליטה, ויסכן לוויינים אחרים.",
         cues=dict(en=["vanish", "centuries", "danger"], he=["נעלם", "שנים", "ויסכן"])),
    dict(id="d2", en="So at the end of its life you clear the orbit. In low orbit one braking burn that lowers the perigee is enough, and drag does the rest.",
         he="לכן בסוף החיים מפנים את המסלול. במסלול נמוך מספיקה פעימת בלימה אחת שמורידה את הפריגיאה, והגרר עושה את השאר.",
         say="לכן בסוף החיים מְפַנִּים את המסלול. במסלול נמוך מספיקה פעימת בלימה אחת שמורידה את הַפֶּרִיגֵיאָה, וְהַגְּרָר עושה את השאר.",
         cues=dict(en=["clear", "braking", "drag"], he=["מפנים", "בלימה", "והגרר"])),
    dict(id="d3", en="The international guidelines: no more than twenty-five years in orbit. The new rules in the United States and in Europe: five years.",
         he="ההנחיות הבין-לאומיות: לא יותר מ-25 שנים במסלול. הכללים החדשים בארצות הברית ובאירופה: 5 שנים.",
         say="ההנחיות הבין לאומיות: לא יותר מעשרים וחמש שנים במסלול. הכללים החדשים בארצות הברית ובאירופה: חמש שנים.",
         cues=dict(en=["twenty-five", "five"], he=["מעשרים", "חמש"])),
    dict(id="d4", en="At eight hundred kilometers, a burn of a hundred sixteen meters per second turns two hundred eighty years into five.",
         he="בגובה 800 ק״מ, פעימה של 116 מטר בשנייה מקצרת 280 שנה לחמש שנים.",
         say="בגובה שמונה מאות קילומטר, פעימה של מאה ושישה עשר מטר בשנייה מקצרת מאתיים ושמונים שנה לחמש שנים.",
         cues=dict(en=["sixteen", "five"], he=["ושישה", "לחמש"])),
    dict(id="d5", en="From geostationary orbit you can't come down. You raise the satellite about three hundred kilometers above the ring, to a graveyard orbit, for eleven meters per second.",
         he="ממסלול גאוסטציונרי אי אפשר לרדת. מעלים את הלוויין כ-300 ק״מ מעל הטבעת, למסלול קבורה, ב-11 מטר בשנייה.",
         say="ממסלול גֵּאוֹסְטַצְיוֹנָרִי אי אפשר לרדת. מַעֲלִים את הלוויין כשלוש מאות קילומטר מעל הטבעת, למסלול קבורה, באחד עשר מטר בשנייה.",
         cues=dict(en=["down", "graveyard", "eleven"], he=["לרדת", "קבורה", "באחד"])),
    dict(id="d6", en="And in every orbit, the last step is passivation: empty the fuel and the pressure and disconnect the batteries, so the satellite can't explode.",
         he="ובכל מסלול, הצעד האחרון הוא פסיבציה: מרוקנים את הדלק והלחץ ומנתקים את הסוללות, כדי שהלוויין לא יתפוצץ.",
         say="ובכל מסלול, הצעד האחרון הוא פָּסִיבַצְיָה: מרוקנים את הַדֶּלֶק והלחץ ומנתקים את הסוללות, כדי שהלוויין לא יתפוצץ.",
         cues=dict(en=["passivation", "empty", "batteries"], he=["פסיבציה", "מרוקנים", "הסוללות"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: every active satellite corrects its orbit again and again. Down low against drag, and in geostationary orbit against the Sun and the Moon.",
         he="שלושה דברים לקחת מהנושא. אחד: כל לוויין פעיל מתקן את המסלול שלו שוב ושוב. למטה נגד הגרר, ובמסלול גאוסטציונרי נגד השמש והירח.",
         say="שלושה דברים לקחת מהנושא. אחד: כל לוויין פעיל מְתַקֵּן את המסלול שלו שוב ושוב. למטה נגד הַגְּרָר, ובמסלול גֵּאוֹסְטַצְיוֹנָרִי נגד השמש והירח.",
         cues=dict(en=["One", "Down", "geostationary"], he=["אחד", "למטה", "ובמסלול"])),
    dict(id="e2", en="Two: fuel is a finite delta-v budget, and it usually sets the length of life.",
         he="שניים: הדלק הוא תקציב Δv סופי, ובדרך כלל הוא שקובע את אורך החיים.",
         say="שניים: הַדֶּלֶק הוא תקציב דלתא וי סופי, ובדרך כלל הוא שקובע את אורך החיים.",
         cues=dict(en=["Two", "sets"], he=["שניים", "שקובע"])),
    dict(id="e3", en="Three: at the end of life you clear the orbit. A low satellite is brought down into the atmosphere, a geostationary one is raised to a graveyard orbit, and both are made safe.",
         he="שלושה: בסוף החיים מפנים את המסלול. לוויין נמוך מורידים אל האטמוספרה, לוויין גאוסטציונרי מעלים למסלול קבורה, ואת שניהם מנטרלים.",
         say="שלושה: בסוף החיים מְפַנִּים את המסלול. לוויין נמוך מורידים אֶל הָאַטְמוֹסְפֵרָה, לוויין גֵּאוֹסְטַצְיוֹנָרִי מַעֲלִים למסלול קבורה, ואת שניהם מנטרלים.",
         cues=dict(en=["Three", "low", "geostationary", "safe"], he=["שלושה", "נמוך", "גאוסטציונרי", "מנטרלים"]), hold=0.5),
    dict(id="e4", en="So far perturbations were an enemy you fight with fuel. But their rates can be computed in advance.",
         he="עד כאן ההפרעות היו אויב שנלחמים בו בדלק. אבל את הקצב שלהן אפשר לחשב מראש.",
         say="עד כאן ההפרעות היו אויב שנלחמים בו בְּדֶלֶק. אבל את הקצב שלהן אפשר לחשב מראש.",
         cues=dict(en=["enemy", "computed"], he=["אויב", "לחשב"])),
    dict(id="e5", en="Next topic: how to make perturbations work for you.",
         he="בנושא הבא: איך גורמים להפרעות לעבוד בשבילנו.",
         cues=dict(en=["work"], he=["לעבוד"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D1": ["d1", "d2", "d3"],
           "D2": ["d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D1": ["d1", "d2", "d3"],
           "D2": ["d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("a2", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("a3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("a3", "נִרְאֶה", "homograph: nir'e (looks, is seen; we will see) vs nir'a (was seen)", "nir'e"),
    ("a3", "שִׁינֵּי", "construct state: shinei (teeth of); the bare word can be read sheni / shinui", "shinei"),
    ("a3", "מַסּוֹר", "homograph: masor (a saw) vs masur (devoted, handed over)", "masor"),
    ("b1", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("b1", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("b2", "מַטִּים", "homograph: matim (tilt, verb) vs metim (the dead)", "matim"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b3", "יַצִּיבוֹת", "homograph: yatsivot (stable, plural) vs yetsivut (stability)", "yatsivot"),
    ("b4", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("c1", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("c1", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("c1", "תִּמְרוֹן", "technical term: timron (a maneuver)", "timron"),
    ("c2", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c3", "הִידְרָזִין", "loanword (hydrazine)", "hidrazin"),
    ("c4", "כְּשֶׁהַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "kshe-ha-delek"),
    ("c4", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("c4", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("d1", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("d2", "מְפַנִּים", "homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside)", "mefanim"),
    ("d2", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("d2", "וְהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ve-ha-grar"),
    ("d5", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("d5", "מַעֲלִים", "homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim", "ma'alim"),
    ("d6", "פָּסִיבַצְיָה", "technical loanword (passivation)", "pasivatsya"),
    ("d6", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("e1", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("e1", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e1", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e2", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("e3", "מְפַנִּים", "homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside)", "mefanim"),
    ("e3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("e3", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("e3", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e3", "מַעֲלִים", "homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim", "ma'alim"),
    ("e4", "בְּדֶלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "be-delek"),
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
