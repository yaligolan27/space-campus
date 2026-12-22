"""Apollo chapter 5, topic 6 summary video, "Using orbital perturbations: sun-synchronous, repeat ground track and frozen
orbits" (2026-12-09): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t6; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t6.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 6 of the chapter (the J2 formulas take a = 6,378 km + altitude): the direction to the Sun
advances 360 degrees a year, 0.9856 degrees a day; in a polar orbit the crossing time comes two hours earlier every
month; the sun-synchronous inclination at 600 km is 97.8 degrees (a = 6,978 km; the course book's example writes 600
in the formula, the chapter corrects it); a tenth of a degree of inclination shifts the crossing time 19 minutes a
year; relative to the station's plane (5 degrees a day westward) the Earth completes a turn in 23 h 37 min; 15 laps a
day lock at 562 km at a sun-synchronous inclination and at 497 km at 51.6 degrees; near 98 degrees the oblateness
turns the perigee backward almost 3 degrees a day; J3 is 430 times smaller than J2; the frozen eccentricity is about a
thousandth; the 2006 constellation: six satellites, 72 degrees, 516 km against 800 km, a third of a degree a day, 30
degrees in about three months, about 150 m/s a raise against about 3,700 m/s for the plane change.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the sixth topic: how do you make perturbations work for you?",
         he="סיכום קצר של הנושא השישי: איך גורמים להפרעות לעבוד בשבילנו?",
         hold=0.3),
    # ---- A · The sun-synchronous orbit: the calculation
    dict(id="a1", en="Perturbations aren't random noise: their rates are known in advance, set by altitude and inclination. So you can choose an orbit that the perturbations keep for you.",
         he="הפרעות אינן רעש אקראי: הקצב שלהן ידוע מראש, ותלוי בגובה ובנטייה. לכן אפשר לבחור מסלול שההפרעות שומרות עליו.",
         cues=dict(en=["advance", "altitude", "keep"], he=["מראש", "בגובה", "שומרות"])),
    dict(id="a2", en="A sun-synchronous orbit needs a fixed angle to the Sun. The Sun's direction moves east, three hundred sixty degrees a year, a little under one degree a day.",
         he="מסלול הליוסינכרוני צריך זווית קבועה מול השמש. הכיוון אל השמש מתקדם מזרחה 360° בשנה, קצת פחות ממעלה ביום.",
         say="מסלול הֶלְיוֹסִינְכְרוֹנִי צריך זווית קבועה מול השמש. הכיוון אֶל השמש מתקדם מזרחה שלוש מאות ושישים מעלות בשנה, קצת פחות מִמַּעֲלָה ביום.",
         cues=dict(en=["angle", "east", "under"], he=["זווית", "מזרחה", "ממעלה"])),
    dict(id="a3", en="A polar plane doesn't turn, and its crossing time slips: two hours every month.",
         he="מישור קוטבי לא מסתובב, ושעת המעבר שלו בורחת: שעתיים בכל חודש.",
         say="מישור קוֹטְבִּי לא מסתובב, ושעת הַמַּעֲבָר שלו בורחת: שעתיים בכל חודש.",
         cues=dict(en=["polar", "two"], he=["קוטבי", "שעתיים"])),
    dict(id="a4", en="For the plane to turn east you need a retrograde orbit, just past ninety degrees. From the precession formula, at six hundred kilometers: ninety-seven point eight degrees.",
         he="כדי שהמישור יסתובב מזרחה צריך מסלול נסוג, מעט מעבר ל-90°. מנוסחת הפרצסיה, בגובה 600 ק״מ: 97.8°.",
         say="כדי שהמישור יסתובב מזרחה צריך מסלול נָסוֹג, מעט מֵעֵבֶר לתשעים מעלות. מִנּוּסְחַת הַפְּרֶצֶסְיָה, בגובה שש מאות קילומטר: תשעים ושבע נקודה שמונה מעלות.",
         cues=dict(en=["retrograde", "formula", "ninety-seven"], he=["נסוג", "מנוסחת", "תשעים"])),
    dict(id="a5", en="The formula takes the distance from the Earth's center, sixty-nine hundred seventy-eight kilometers, not the altitude.",
         he="בנוסחה מציבים את המרחק ממרכז כדור הארץ, 6,978 ק״מ, ולא את הגובה.",
         say="בנוסחה מציבים את המרחק ממרכז כדור הארץ, שֵׁשֶׁת אלפים תשע מאות שבעים ושמונה קילומטר, ולא את הַגּוֹבַהּ.",
         cues=dict(en=["distance", "sixty-nine", "altitude"], he=["המרחק", "ששת", "הגובה"])),
    dict(id="a6", en="The balance is delicate: a tenth of a degree of inclination is nineteen minutes a year. So the engine trims small drifts, and the oblateness turns the plane, with no fuel.",
         he="האיזון עדין: עשירית מעלה בנטייה היא 19 דקות בשנה. לכן המנוע מתקן סטיות קטנות, ואת המישור מסובבת הפחיסות, בלי דלק.",
         say="האיזון עדין: עשירית מַעֲלָה בנטייה היא תשע עשרה דקות בשנה. לכן המנוע מְתַקֵּן סטיות קטנות, ואת המישור מְסוֹבֶבֶת הַפְּחִיסוּת, בלי דֶּלֶק.",
         cues=dict(en=["tenth", "engine", "oblateness"], he=["עשירית", "המנוע", "הפחיסות"]), hold=0.4),
    # ---- B · The repeat ground track orbit: the precession correction
    dict(id="T1", dur=0.6),
    dict(id="b1", en="In a repeat ground track orbit the track repeats: the satellite completes a whole number of laps in a whole number of days.",
         he="במסלול נעול העקבה חוזרת על עצמה: הלוויין משלים מספר שלם של הקפות במספר שלם של ימים.",
         say="במסלול נעול הָעִקְבָה חוזרת על עצמה: הלוויין משלים מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים.",
         cues=dict(en=["track", "laps", "days"], he=["העקבה", "הקפות", "ימים"])),
    dict(id="b2", en="The track shifts because the Earth turns relative to the orbit plane. And if the plane itself turns, that turn no longer takes twenty-four hours.",
         he="העקבה זזה כי כדור הארץ מסתובב ביחס למישור המסלול. ואם המישור עצמו מסתובב, הסיבוב הזה כבר לא נמשך 24 שעות.",
         say="הָעִקְבָה זזה כי כדור הארץ מסתובב ביחס למישור המסלול. וְאִם המישור עצמו מסתובב, הסיבוב הזה כבר לא נמשך עשרים וארבע שעות.",
         cues=dict(en=["relative", "itself", "twenty-four"], he=["ביחס", "עצמו", "עשרים"])),
    dict(id="b3", en="Only in a sun-synchronous orbit is it exactly twenty-four hours. Against the space station's plane: twenty-three hours thirty-seven minutes.",
         he="רק במסלול הליוסינכרוני זה 24 שעות בדיוק. מול המישור של תחנת החלל: 23 שעות ו-37 דקות.",
         say="רק במסלול הֶלְיוֹסִינְכְרוֹנִי זה עשרים וארבע שעות בדיוק. מול המישור של תחנת החלל: עשרים ושלוש שעות ושלושים ושבע דקות.",
         cues=dict(en=["sun-synchronous", "plane", "twenty-three"], he=["הליוסינכרוני", "תחנת", "ושלוש"])),
    dict(id="b4", en="So the lock altitude depends on inclination: fifteen laps a day lock at five hundred sixty-two kilometers for a sun-synchronous inclination, and at four ninety-seven for the station's.",
         he="לכן גובה הנעילה תלוי בנטייה: 15 הקפות ביום ננעלות ב-562 ק״מ בנטייה הליוסינכרונית, וב-497 בנטייה של תחנת החלל.",
         say="לכן גּוֹבַהּ הנעילה תלוי בנטייה: חמש עשרה הַקָּפוֹת ביום ננעלות בחמש מאות שישים ושניים קילומטר בנטייה הֶלְיוֹסִינְכְרוֹנִית, ובארבע מאות תשעים ושבעה בנטייה של תחנת החלל.",
         cues=dict(en=["depends", "lock", "four"], he=["תלוי", "ננעלות", "ובארבע"]), hold=0.4),
    # ---- C · The frozen orbit: two perturbations that cancel
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The ellipse turns too: near ninety-eight degrees the oblateness pushes perigee backward, almost three degrees a day, so the satellite passes the same place now low, now high.",
         he="גם האליפסה מסתובבת: בנטייה של כ-98° הפחיסות דוחפת את הפריגיאה אחורה, כמעט 3° ביום, והלוויין חולף מעל אותו מקום פעם נמוך ופעם גבוה.",
         say="גם הָאֶלִיפְּסָה מסתובבת: בנטייה של כתשעים ושמונה מעלות הַפְּחִיסוּת דוחפת את הַפֶּרִיגֵיאָה אחורה, כמעט שלוש מעלות ביום, והלוויין חולף מעל אותו מקום פעם נמוך ופעם גבוה.",
         cues=dict(en=["turns", "backward", "low"], he=["מסתובבת", "אחורה", "נמוך"])),
    dict(id="c2", en="The Earth is also not symmetric north to south: it is slightly pear-shaped. J three measures that, four hundred thirty times smaller than J two.",
         he="כדור הארץ גם לא סימטרי בין צפון לדרום: הוא מעט בצורת אגס. את זה מודד J3, קטן פי 430 מ-J2.",
         say="כדור הארץ גם לא סימטרי בין צפון לדרום: הוא מעט בצורת אגס. את זה מודד ג׳יי שלוש, קטן פי ארבע מאות ושלושים מג׳יי שתיים.",
         cues=dict(en=["symmetric", "pear-shaped", "J"], he=["סימטרי", "אגס", "ג׳יי"])),
    dict(id="c3", en="With perigee over the orbit's northernmost point, the asymmetry pushes it forward, harder the rounder the orbit.",
         he="כשהפריגיאה מעל הנקודה הצפונית של המסלול, האי-סימטריה דוחפת אותה קדימה, וחזק יותר ככל שהמסלול עגול יותר.",
         say="כְּשֶׁהַפֶּרִיגֵיאָה מעל הנקודה הצפונית של המסלול, האי סימטריה דוחפת אותה קדימה, וחזק יותר ככל שהמסלול עגול יותר.",
         cues=dict(en=["northernmost", "forward", "rounder"], he=["הצפונית", "קדימה", "עגול"])),
    dict(id="c4", en="At an eccentricity of about a thousandth the two pushes are equal, and perigee stands still: a frozen orbit. Both perturbations act at full strength, and cancel each other.",
         he="באקסצנטריות של כאלפית שתי הדחיפות שוות, והפריגיאה עומדת במקומה: מסלול קפוא. שתי ההפרעות פועלות במלוא הכוח, ומבטלות זו את זו.",
         say="בְּאֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית שתי הדחיפות שוות, וְהַפֶּרִיגֵיאָה עומדת במקומה: מסלול קָפוּא. שתי ההפרעות פועלות במלוא הכוח, ומבטלות זו את זו.",
         cues=dict(en=["thousandth", "frozen", "cancel"], he=["כאלפית", "קפוא", "ומבטלות"]), hold=0.4),
    # ---- D · Precession instead of fuel; the full picture
    dict(id="T3", dur=0.6),
    dict(id="d1", en="You can also earn a plane change: the precession rate depends on altitude, so satellites at different altitudes drift their planes apart, with no engine.",
         he="ואפשר להרוויח גם שינוי מישור: קצב הפרצסיה תלוי בגובה, ולכן לוויינים בגבהים שונים מרחיקים את המישורים שלהם זה מזה, בלי מנוע.",
         say="ואפשר להרוויח גם שינוי מישור: קצב הַפְּרֶצֶסְיָה תלוי בגובה, ולכן לוויינים בגבהים שונים מרחיקים את המישורים שלהם זה מזה, בלי מנוע.",
         cues=dict(en=["plane", "altitude", "apart"], he=["מישור", "בגובה", "מרחיקים"])),
    dict(id="d2", en="That's how a constellation of six satellites was spread in two thousand six from one launch: the plane of each one waiting below turned faster, and drifted thirty degrees away in about three months.",
         he="כך נפרסה ב-2006 קונסטלציה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק ב-30° בכשלושה חודשים.",
         say="כך נִפְרְסָה באלפיים ושש קוֹנְסְטֶלַצְיָה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק בשלושים מעלות בכשלושה חודשים.",
         cues=dict(en=["six", "waiting", "thirty"], he=["שישה", "שחיכה", "בשלושים"])),
    dict(id="d3", en="Each raise cost about a hundred fifty meters per second. The same plane change by engine costs about thirty-seven hundred, almost twenty-five times more. The price is time.",
         he="כל העלאה עלתה כ-150 מטר בשנייה. שינוי מישור כזה במנוע עולה כ-3,700, כמעט פי 25. המחיר הוא זמן.",
         say="כל העלאה עלתה כמאה וחמישים מטר בשנייה. שינוי מישור כזה במנוע עוֹלֶה כשלושת אלפים ושבע מאות, כמעט פי עשרים וחמישה. המחיר הוא זמן.",
         cues=dict(en=["hundred", "thirty-seven", "time"], he=["כמאה", "כשלושת", "זמן"])),
    dict(id="d4", en="And here is the full picture: drag, the Sun and the Moon you fight with fuel. The oblateness you harness. And at the end of life, even drag works for you.",
         he="וזו התמונה המלאה: בגרר, בשמש ובירח נלחמים בדלק. את הפחיסות רותמים. ובסוף החיים גם הגרר עובד בשבילנו.",
         say="וזו התמונה המלאה: בַּגְּרָר, בשמש ובירח נלחמים בְּדֶלֶק. את הַפְּחִיסוּת רותמים. ובסוף החיים גם הַגְּרָר עובד בשבילנו.",
         cues=dict(en=["fight", "harness", "works"], he=["נלחמים", "רותמים", "עובד"]), hold=0.5),
    # ---- E · Three things to take away; the chapter summary
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: in a sun-synchronous orbit the oblateness turns the plane east at the Sun's pace. It is a retrograde orbit, just past ninety degrees.",
         he="שלושה דברים לקחת מהנושא. אחד: במסלול הליוסינכרוני הפחיסות מסובבת את המישור מזרחה, בקצב של השמש. זה מסלול נסוג, מעט מעבר ל-90°.",
         say="שלושה דברים לקחת מהנושא. אחד: במסלול הֶלְיוֹסִינְכְרוֹנִי הַפְּחִיסוּת מְסוֹבֶבֶת את המישור מזרחה, בקצב של השמש. זה מסלול נָסוֹג, מעט מֵעֵבֶר לתשעים מעלות.",
         cues=dict(en=["One", "east", "retrograde"], he=["אחד", "מזרחה", "נסוג"])),
    dict(id="e2", en="Two: in a repeat ground track orbit you count the Earth's turns relative to the orbit plane. So the lock altitude depends on inclination.",
         he="שניים: במסלול נעול סופרים את הסיבובים של כדור הארץ ביחס למישור המסלול. לכן גובה הנעילה תלוי בנטייה.",
         say="שניים: במסלול נעול סופרים את הסיבובים של כדור הארץ ביחס למישור המסלול. לכן גּוֹבַהּ הנעילה תלוי בנטייה.",
         cues=dict(en=["Two", "turns", "So"], he=["שניים", "הסיבובים", "לכן"])),
    dict(id="e3", en="Three: for a frozen orbit you pick an eccentricity of about a thousandth and perigee over the north. The perturbations don't vanish. They balance each other.",
         he="שלושה: במסלול קפוא בוחרים אקסצנטריות של כאלפית ופריגיאה מעל הצפון. ההפרעות לא נעלמות. הן מאזנות זו את זו.",
         say="שלושה: במסלול קָפוּא בוחרים אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית וּפֶרִיגֵיאָה מעל הצפון. ההפרעות לא נעלמות. הן מאזנות זו את זו.",
         cues=dict(en=["Three", "north", "balance"], he=["שלושה", "הצפון", "מאזנות"]), hold=0.5),
    dict(id="e4", en="In the chapter summary we join all the pieces into the life of one satellite, from launch to disposal.",
         he="בסיכום הפרק נחבר את כל החלקים לחיים של לוויין אחד, מהשיגור ועד הפינוי.",
         cues=dict(en=["pieces", "disposal"], he=["החלקים", "הפינוי"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A1": ["s1", "a1", "a2", "a3"],
           "A2": ["a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A1": ["s1", "a1", "a2", "a3"],
           "A2": ["a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a2", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("a2", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("a2", "מִמַּעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "mi-ma'ala"),
    ("a3", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("a3", "הַמַּעֲבָר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond)", "ha-ma'avar"),
    ("a4", "נָסוֹג", "technical term: nasog (retrograde)", "nasog"),
    ("a4", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("a4", "מִנּוּסְחַת", "homograph: mi-nuschat (from the formula of) vs menusachat (is worded)", "mi-nuschat"),
    ("a4", "הַפְּרֶצֶסְיָה", "technical loanword (precession)", "ha-pretsesya"),
    ("a5", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("a5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("a6", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("a6", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("a6", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("a6", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("a6", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("b1", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
    ("b1", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("b1", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("b1", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("b1", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("b1", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("b2", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
    ("b2", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("b3", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("b4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("b4", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("b4", "הֶלְיוֹסִינְכְרוֹנִית", "technical loanword (sun-synchronous), feminine", "helyo-sinkhronit"),
    ("c1", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("c1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("c1", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("c3", "כְּשֶׁהַפֶּרִיגֵיאָה", "technical loanword (perigee)", "kshe-ha-perige'a"),
    ("c4", "בְּאֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "be-ektsentriyut"),
    ("c4", "כְּאַלְפִּית", "rare form: ke-alpit (about a thousandth)", "ke-alpit"),
    ("c4", "וְהַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ve-ha-perige'a"),
    ("c4", "קָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "kafu"),
    ("d1", "הַפְּרֶצֶסְיָה", "technical loanword (precession)", "ha-pretsesya"),
    ("d2", "נִפְרְסָה", "passive form: nifresa (was deployed); the bare word can be read nifrosa", "nifresa"),
    ("d2", "קוֹנְסְטֶלַצְיָה", "technical loanword (constellation)", "konstelatsya"),
    ("d3", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("d4", "בַּגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ba-grar"),
    ("d4", "בְּדֶלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "be-delek"),
    ("d4", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("d4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e1", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("e1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("e1", "נָסוֹג", "technical term: nasog (retrograde)", "nasog"),
    ("e1", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("e2", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e3", "קָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "kafu"),
    ("e3", "אֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ektsentriyut"),
    ("e3", "כְּאַלְפִּית", "rare form: ke-alpit (about a thousandth)", "ke-alpit"),
    ("e3", "וּפֶרִיגֵיאָה", "technical loanword (perigee)", "u-ferige'a"),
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
