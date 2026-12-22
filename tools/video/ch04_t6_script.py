"""Apollo chapter 4, topic 6 summary video, "Inclined orbits, constellations and choosing an orbit" (2026-12-09): the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t6; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t6.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 6 of the chapter: a site at latitude 32 and a satellite at 550 km: three passes a day from a
near-polar orbit, more than six at 45 degrees of inclination; in an inclined orbit like the space station's the local
time of the passes moves 23 minutes a day and goes round in about two months, with about ten days in which the good
passes fall at night; a second plane at 90 degrees passes six hours later; 11 satellites at 780 km in one polar plane
cover a strip of about 30 % of the Earth, six planes of 11 (66 satellites, Iridium) close it; at 20,200 km, 24
satellites in six planes show at least four everywhere (GPS); in 2026: three in GEO, tens in medium orbit, tens to
thousands in low orbit; Starlink alone more than 11,000, about two thirds of all active satellites.
"""

ROWS = [
    # ---- S · Title; A · The inclined orbit
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the sixth topic: what do you do when one satellite isn't enough?",
         he="סיכום קצר של הנושא השישי: מה עושים כשלוויין אחד לא מספיק?", hold=0.3),
    dict(id="a1", en="There are two ways: an orbit that favors our region, or more satellites.",
         he="יש שתי דרכים: מסלול שמעדיף את האזור שלנו, או עוד לוויינים.",
         cues=dict(en=["orbit", "more"], he=["מסלול", "עוד"])),
    dict(id="a2", en="Take a site at latitude thirty-two, and a low satellite. In a near-polar orbit it makes three passes a day over the site.",
         he="ניקח אתר בקו רוחב 32, ולוויין נמוך. במסלול כמעט קוטבי יש לו מעל האתר שלוש חליפות ביממה.",
         say="ניקח אתר בקו רוחב שלושים ושתיים, ולוויין נמוך. במסלול כמעט קוֹטְבִּי יש לו מעל האתר שלוש חֲלִיפוֹת ביממה.",
         cues=dict(en=["site", "near-polar", "three"], he=["אתר", "קוטבי", "שלוש"])),
    dict(id="a3", en="Lower the inclination to forty-five degrees, and the passes rise to more than six: double, from the same satellite at the same altitude.",
         he="מקטינים את הנטייה ל-45°, ומספר החליפות עולה ליותר משש: כפליים, מאותו לוויין ובאותו גובה.",
         say="מקטינים את הנטייה לארבעים וחמש מעלות, וּמִסְפַּר הַחֲלִיפוֹת עוֹלֶה ליותר מִשֵּׁשׁ: כִּפְלַיִים, מאותו לוויין ובאותו גּוֹבַהּ.",
         cues=dict(en=["Lower", "six", "double"], he=["מקטינים", "משש", "כפליים"])),
    dict(id="a4", en="A satellite lingers near its northernmost latitude, like a swing at the top of its arc. When that top is just north of the site, the site benefits.",
         he="לוויין מתעכב ליד קו הרוחב הצפוני ביותר שלו, כמו נדנדה בקצה התנופה. כשהקצה הזה מעט מצפון לאתר, האתר מרוויח.",
         say="לוויין מתעכב ליד קו הרוחב הצפוני ביותר שלו, כמו נדנדה בקצה התנופה. כשהקצה הזה מעט מִצָּפוֹן לאתר, האתר מרוויח.",
         cues=dict(en=["lingers", "swing", "benefits"], he=["מתעכב", "נדנדה", "מרוויח"]), hold=0.3),
    dict(id="a5", en="This is an inclined orbit. The price: no coverage north of the inclination, and the local time drifts.",
         he="זה מסלול נטוי. המחיר: אין כיסוי מצפון לנטייה, והשעה המקומית נודדת.",
         say="זה מסלול נָטוּי. המחיר: אין כיסוי מִצָּפוֹן לנטייה, והשעה המקומית נודדת.",
         cues=dict(en=["inclined", "coverage", "drifts"], he=["נטוי", "כיסוי", "נודדת"])),
    # ---- B · Light and dark, and a first constellation
    dict(id="T1", dur=0.6),
    dict(id="b1", en="In an orbit like the space station's, the local time of the passes comes twenty-three minutes earlier each day, and goes full circle in about two months.",
         he="במסלול כמו של תחנת החלל, השעה המקומית של החליפות מקדימה ב-23 דקות ביום, ומשלימה סיבוב בתוך כחודשיים.",
         say="במסלול כמו של תחנת החלל, השעה המקומית של הַחֲלִיפוֹת מקדימה בעשרים ושלוש דקות ביום, ומשלימה סיבוב בתוך כחודשיים.",
         cues=dict(en=["twenty-three", "two"], he=["בעשרים", "כחודשיים"])),
    dict(id="b2", en="For an imaging satellite that's a problem: once every two months, for about ten days, all the good passes over the site fall at night.",
         he="ללוויין צילום זו בעיה: פעם בחודשיים, במשך כעשרה ימים, כל החליפות הטובות מעל האתר נופלות בלילה.",
         say="ללוויין צילום זו בעיה: פעם בחודשיים, במשך כעשרה ימים, כל הַחֲלִיפוֹת הטובות מעל האתר נופלות בלילה.",
         cues=dict(en=["problem", "ten", "night"], he=["בעיה", "כעשרה", "בלילה"])),
    dict(id="b3", en="A second satellite in the same plane doesn't help: it passes at the same hours. In another plane, ninety degrees away, it passes six hours later.",
         he="לוויין שני באותו מישור לא עוזר: הוא חולף באותן שעות. במישור אחר, בזווית של 90°, הוא חולף שש שעות מאוחר יותר.",
         say="לוויין שֵׁנִי באותו מישור לא עוזר: הוא חולף באותן שעות. במישור אַחֵר, בזווית של תשעים מעלות, הוא חולף שש שעות מאוחר יותר.",
         cues=dict(en=["second", "another", "six"], he=["שני", "אחר", "שש"])),
    dict(id="b4", en="When the first is in the dark, the second is in daylight. Two satellites that complement each other are already a constellation: a group of satellites working as one system.",
         he="כשהראשון בחושך, השני באור. שני לוויינים שמשלימים זה את זה הם כבר קונסטלציה: קבוצת לוויינים שפועלת כמערכת אחת.",
         say="כשהראשון בחושך, השני באור. שְׁנֵי לוויינים שמשלימים זה את זה הם כבר קוֹנְסְטֶלַצְיָה: קבוצת לוויינים שפועלת כמערכת אחת.",
         cues=dict(en=["daylight", "constellation", "one"], he=["באור", "קונסטלציה", "כמערכת"]), hold=0.4),
    # ---- C · A constellation for continuous coverage
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A satellite phone needs a satellite in the sky at every moment, everywhere. Let's start with eleven low satellites, in one polar plane.",
         he="לטלפון לווייני צריך לוויין בשמיים בכל רגע, ובכל מקום. נתחיל ב-11 לוויינים נמוכים, במישור קוטבי אחד.",
         say="לטלפון לווייני צריך לוויין בשמיים בכל רגע, ובכל מקום. נתחיל באחד עשר לוויינים נמוכים, במישור קוֹטְבִּי אחד.",
         cues=dict(en=["moment", "eleven", "polar"], he=["רגע", "באחד", "קוטבי"])),
    dict(id="c2", en="They draw one strip of coverage, about thirty percent of the Earth. More satellites in the same plane only crowd it.",
         he="הם מציירים רצועה אחת של כיסוי, כ-30% מכדור הארץ. לוויינים נוספים באותו מישור רק מצופפים אותה.",
         say="הם מציירים רצועה אחת של כיסוי, כשלושים אחוזים מכדור הארץ. לוויינים נוספים באותו מישור רק מצופפים אותה.",
         cues=dict(en=["strip", "thirty", "crowd"], he=["רצועה", "כשלושים", "מצופפים"])),
    dict(id="c3", en="To close the gaps, add planes. Six planes of eleven close everything: sixty-six satellites, the Iridium phone network.",
         he="כדי לסגור את הרווחים מוסיפים מישורים. שישה מישורים של 11 סוגרים הכול: 66 לוויינים, רשת הטלפונים Iridium.",
         say="כדי לסגור את הרווחים מוסיפים מישורים. שישה מישורים של אחד עשר סוגרים הכול: שישים ושישה לוויינים, רשת הטלפונים אִירִידְיוּם.",
         cues=dict(en=["add", "Six", "sixty-six", "Iridium"], he=["מישורים", "שישה", "שישים", "אירידיום"]), hold=0.4),
    dict(id="c4", en="At twenty thousand two hundred kilometers each satellite sees much more: twenty-four satellites in six planes, and every place sees at least four. This is GPS.",
         he="ב-20,200 ק״מ כל לוויין רואה הרבה יותר: 24 לוויינים בשישה מישורים, וכל מקום רואה לפחות ארבעה. זו מערכת GPS.",
         say="בעשרים אלף ומאתיים קילומטר כל לוויין רוֹאֶה הרבה יותר: עשרים וארבעה לוויינים בשישה מישורים, וכל מקום רוֹאֶה לפחות ארבעה. זו מערכת ג׳י פי אס.",
         cues=dict(en=["twenty", "twenty-four", "four", "This"], he=["בעשרים", "עשרים", "ארבעה", "מערכת"])),
    dict(id="c5", en="That's the price of altitude, this time measured in satellites: the lower you go, the more you need.",
         he="זה המחיר של הגובה, והפעם הוא נמדד בלוויינים: ככל שיורדים, צריך יותר.",
         say="זה המחיר של הַגּוֹבַהּ, והפעם הוא נמדד בלוויינים: ככל שיורדים, צריך יותר.",
         cues=dict(en=["price", "lower"], he=["המחיר", "שיורדים"]), hold=0.3),
    # ---- D · Constellations in 2026
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Here's how it looks in twenty twenty-six: three satellites in geostationary orbit, dozens in medium orbit for navigation, and dozens to thousands in low orbit.",
         he="כך זה נראה ב-2026: שלושה לוויינים ב-GEO, עשרות במסלול בינוני לניווט, ועשרות עד אלפים במסלול נמוך.",
         say="כך זה נִרְאֶה באלפיים עשרים ושש: שלושה לוויינים בְּגִ׳יאוֹ, עשרות במסלול בינוני לניווט, ועשרות עד אלפים במסלול נמוך.",
         cues=dict(en=["three", "dozens", "dozens"], he=["שלושה", "עשרות", "ועשרות"])),
    dict(id="d2", en="Starlink alone operates more than eleven thousand satellites: about two thirds of all active satellites.",
         he="Starlink לבדה מפעילה יותר מ-11,000 לוויינים: כשני שלישים מכל הלוויינים הפעילים.",
         say="סְטַארְלִינְק לבדה מפעילה יותר מאחד עשר אלף לוויינים: כִּשְׁנֵי שלישים מכל הלוויינים הפעילים.",
         cues=dict(en=["eleven", "thirds"], he=["מאחד", "שלישים"])),
    dict(id="d3", en="What do thousands of satellites buy? A short delay and a strong signal. And the cost? Thousands of launches, and an ever more crowded low orbit.",
         he="מה קונים באלפי לוויינים? השהיה קצרה ואות חזק. ומה משלמים? אלפי שיגורים, ומסלול נמוך שהולך ומצטופף.",
         say="מה קונים באלפי לוויינים? הַשְׁהָיָה קצרה ואות חזק. ומה משלמים? אלפי שיגורים, ומסלול נמוך שהולך ומצטופף.",
         cues=dict(en=["buy", "delay", "cost", "crowded"], he=["קונים", "השהיה", "משלמים", "ומצטופף"]), hold=0.4),
    # ---- E · From the mission to the orbit
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Back to the four questions from the start of the chapter: what to see, in how much detail, how often, and where.",
         he="חוזרים לארבע השאלות מתחילת הפרק: מה לראות, באיזה פירוט, כל כמה זמן, ומאיפה.",
         cues=dict(en=["see", "detail", "often", "where"], he=["לראות", "פירוט", "זמן", "ומאיפה"])),
    dict(id="e2", en="Every requirement has its orbit: an antenna that never moves, geostationary. The far north, Molniya. Imaging the whole world, sun-synchronous. Coverage at every moment, a constellation.",
         he="לכל דרישה יש מסלול: אנטנה שלא זזה, גאוסטציונרי. הצפון הרחוק, מולניה. צילום של כל העולם, הליוסינכרוני. כיסוי בכל רגע, קונסטלציה.",
         say="לכל דרישה יש מסלול: אנטנה שלא זזה, גֵּאוֹסְטַצְיוֹנָרִי. הצפון הרחוק, מוֹלְנִיָה. צילום של כל העולם, הֶלְיוֹסִינְכְרוֹנִי. כיסוי בכל רגע, קוֹנְסְטֶלַצְיָה.",
         cues=dict(en=["geostationary", "Molniya", "sun-synchronous", "constellation"], he=["גאוסטציונרי", "מולניה", "הליוסינכרוני", "קונסטלציה"])),
    dict(id="e3", en="The table has no row for the best orbit. Every orbit excels at one thing and pays with another. So you start from the requirements, not the orbit.",
         he="אין בטבלה שורה של המסלול הטוב ביותר. כל מסלול מצטיין במשהו ומשלם במשהו אחר. לכן מתחילים מהדרישות, לא מהמסלול.",
         say="אין בטבלה שורה של המסלול הטוב ביותר. כל מסלול מצטיין במשהו ומשלם במשהו אַחֵר. לכן מתחילים מהדרישות, לא מהמסלול.",
         cues=dict(en=["best", "pays", "requirements"], he=["הטוב", "ומשלם", "מהדרישות"]), hold=0.4),
    # ---- F · Three things to take away; the next chapter
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="f2", en="A satellite spends most of its time near its northernmost latitude. So an inclination a little higher than the site's latitude gives the most passes.",
         he="לוויין מבלה את רוב זמנו ליד קו הרוחב הצפוני ביותר שלו. לכן נטייה מעט גבוהה מקו הרוחב של האתר נותנת הכי הרבה חליפות.",
         say="לוויין מְבַלֶּה את רוב זמנו ליד קו הרוחב הצפוני ביותר שלו. לכן נטייה מעט גבוהה מקו הרוחב של האתר נותנת הכי הרבה חֲלִיפוֹת.",
         cues=dict(en=["northernmost", "passes"], he=["הצפוני", "חליפות"])),
    dict(id="f3", en="A constellation is a group of satellites working as one system. The lower the orbit, the more satellites you need.",
         he="קונסטלציה היא קבוצת לוויינים שפועלת כמערכת אחת. ככל שהמסלול נמוך יותר, צריך יותר לוויינים.",
         say="קוֹנְסְטֶלַצְיָה היא קבוצת לוויינים שפועלת כמערכת אחת. ככל שהמסלול נמוך יותר, צריך יותר לוויינים.",
         cues=dict(en=["constellation", "lower"], he=["קונסטלציה", "נמוך"])),
    dict(id="f4", en="And there's no best orbit: you choose an orbit by the mission requirements, and every choice gives up something else.",
         he="ואין מסלול טוב ביותר: בוחרים מסלול לפי דרישות המשימה, וכל בחירה היא ויתור על משהו אחר.",
         say="ואין מסלול טוב ביותר: בוחרים מסלול לפי דרישות המשימה, וכל בחירה היא ויתור על משהו אַחֵר.",
         cues=dict(en=["best", "gives"], he=["ביותר", "ויתור"]), hold=0.4),
    dict(id="f5", en="Throughout this chapter we assumed an orbit stays in place. In the next chapter we'll see what moves it, and what it costs to keep it.",
         he="בכל הפרק הנחנו שמסלול נשאר במקומו. בפרק הבא נראה מה מזיז אותו, ומה עולה לשמור עליו.",
         say="בכל הפרק הנחנו שמסלול נשאר במקומו. בפרק הבא נִרְאֶה מה מזיז אותו, ומה עוֹלֶה לשמור עליו.",
         cues=dict(en=["assumed", "moves", "keep"], he=["הנחנו", "מזיז", "לשמור"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3"],
           "F": ["f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3"],
           "F": ["f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a2", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("a2", "חֲלִיפוֹת", "the course term for satellite passes; same letters as 'suits' and 'alternately'", "chalifot"),
    ("a3", "וּמִסְפַּר", "construct state: mispar ha-chalifot (the number of passes); the bare word can be read u-mesaper", "u-mispar (construct)"),
    ("a3", "הַחֲלִיפוֹת", "homograph: ha-chalifot (the passes) vs hechlifot / he-chlifot", "ha-chalifot"),
    ("a3", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("a3", "מִשֵּׁשׁ", "prefixed form: mi-shesh (than six); can be read mishesh", "mi-shesh"),
    ("a3", "כִּפְלַיִים", "rare word: kiflayim (twice as much)", "kiflayim"),
    ("a3", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("a4", "מִצָּפוֹן", "homograph: mi-tsafon (north of) vs matspun (conscience)", "mi-tsafon"),
    ("a5", "נָטוּי", "technical term: natuy (inclined)", "natuy"),
    ("a5", "מִצָּפוֹן", "homograph: mi-tsafon (north of) vs matspun (conscience)", "mi-tsafon"),
    ("b1", "הַחֲלִיפוֹת", "homograph: ha-chalifot (the passes) vs hechlifot / he-chlifot", "ha-chalifot"),
    ("b2", "הַחֲלִיפוֹת", "homograph: ha-chalifot (the passes) vs hechlifot / he-chlifot", "ha-chalifot"),
    ("b3", "שֵׁנִי", "homograph: sheni (second) vs shnei (two of)", "sheni"),
    ("b3", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("b4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b4", "קוֹנְסְטֶלַצְיָה", "technical loanword (constellation)", "konstelatsya"),
    ("c1", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("c3", "אִירִידְיוּם", "constellation name (Iridium)", "iridyum"),
    ("c4", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("c4", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("c5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d1", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("d1", "בְּגִ׳יאוֹ", "GEO said as a word", "be-ji-o"),
    ("d2", "סְטַארְלִינְק", "constellation name (Starlink)", "starlink"),
    ("d2", "כִּשְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "ki-shnei"),
    ("d3", "הַשְׁהָיָה", "homograph: hash'haya (latency, delay) vs ha-shehiya (the stay)", "hash'haya"),
    ("e2", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e2", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("e2", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("e2", "קוֹנְסְטֶלַצְיָה", "technical loanword (constellation)", "konstelatsya"),
    ("e3", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("f2", "מְבַלֶּה", "gender homograph: mevale (he spends time) vs mevala", "mevale"),
    ("f2", "חֲלִיפוֹת", "the course term for satellite passes; same letters as 'suits' and 'alternately'", "chalifot"),
    ("f3", "קוֹנְסְטֶלַצְיָה", "technical loanword (constellation)", "konstelatsya"),
    ("f4", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("f5", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("f5", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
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
