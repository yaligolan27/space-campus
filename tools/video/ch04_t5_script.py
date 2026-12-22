"""Apollo chapter 4, topic 5 summary video, "Repeat ground track and frozen orbits" (2026-12-09): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t5.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 5 of the chapter: at 770 km (14.348 laps a day, on screen) no day falls back on the first track;
at 786 km the satellite makes exactly 14.3 laps a day, 143 whole laps in 10 days (Sentinel-2); Landsat: 233 laps in
16 days; one kilometre of altitude makes the track miss by 84 km after ten days; track spacing = the Earth's
circumference (40,075 km) / 143 = 280 km against a swath of 290 km; a 3-day cycle has 43 tracks 932 km apart (said as "more than 900 km") and the
same swath covers less than a third; two satellites halve the revisit time to 5 days; frozen orbit: eccentricity of
about one thousandth with the perigee over the northernmost point; the satellite moves at 7.5 km/s.
"""

ROWS = [
    # ---- S · Title; A · The repeat ground track
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fifth topic: how do you return to exactly the same point, at the same angle and altitude?",
         he="סיכום קצר של הנושא החמישי: איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גובה?",
         say="סיכום קצר של הנושא החמישי: איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גּוֹבַהּ?", hold=0.3),
    dict(id="a1", en="The ground track shifts west with every lap. After a day the satellite is back near where it started. But exactly on the same track?",
         he="העקבה זזה מערבה מהקפה להקפה. אחרי יממה הוא שוב באזור שממנו התחיל. האם בדיוק על אותה עקבה?",
         say="הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה. אחרי יממה הוא שוב באזור שממנו התחיל. הַאִם בדיוק על אותה עִקְבָה?",
         cues=dict(en=["west", "day", "exactly"], he=["מערבה", "יממה", "בדיוק"])),
    dict(id="a2", en="At seven hundred seventy kilometers the answer is no: each day the tracks fall in a new place.",
         he="בגובה 770 ק״מ התשובה היא לא: בכל יום העקבות נופלות במקום חדש.",
         say="בגובה שבע מאות ושבעים קילומטר התשובה היא לא: בכל יום הָעִקְבוֹת נופלות במקום חדש.",
         cues=dict(en=["no", "tracks"], he=["לא", "העקבות"])),
    dict(id="a3", en="Raise it to seven hundred eighty-six kilometers, and it completes exactly fourteen point three laps a day.",
         he="מעלים אותו ל-786 ק״מ, והוא משלים 14.3 הקפות ביממה בדיוק.",
         say="מַעֲלִים אותו לשבע מאות שמונים ושישה קילומטר, והוא משלים ארבע עשרה נקודה שלוש הַקָּפוֹת ביממה בדיוק.",
         cues=dict(en=["Raise", "fourteen"], he=["מעלים", "ארבע"])),
    dict(id="a4", en="After ten days it has completed a hundred forty-three whole laps, and the next lap falls exactly on the first.",
         he="אחרי עשרה ימים הוא השלים 143 הקפות שלמות, וההקפה הבאה נופלת בדיוק על הראשונה.",
         say="אחרי עשרה ימים הוא השלים מאה ארבעים ושלוש הַקָּפוֹת שְׁלֵמוֹת, וְהַהַקָּפָה הבאה נופלת בדיוק על הראשונה.",
         cues=dict(en=["ten", "hundred", "exactly"], he=["עשרה", "מאה", "בדיוק"]), hold=0.4),
    dict(id="a5", en="This is a repeat ground track orbit: a whole number of laps in a whole number of days. The number of days is the repeat cycle.",
         he="זה מסלול נעול: מספר שלם של הקפות במספר שלם של ימים. למספר הימים קוראים מחזור החזרה.",
         say="זה מסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. לְמִסְפַּר הימים קוראים מחזור הַחֲזָרָה.",
         cues=dict(en=["repeat", "whole", "cycle"], he=["נעול", "שלם", "מחזור"])),
    dict(id="a6", en="This is the orbit of Sentinel two. The Landsat satellites are locked to two hundred thirty-three laps in sixteen days.",
         he="זה המסלול של Sentinel-2. לווייני Landsat נעולים על 233 הקפות ב-16 ימים.",
         say="זה המסלול של סֶנְטִינֶל שתיים. לווייני לַנְדְסַט נעולים על מאתיים שלושים ושלוש הַקָּפוֹת בשישה עשר ימים.",
         cues=dict(en=["Sentinel", "Landsat"], he=["סנטינל", "לנדסט"])),
    dict(id="a7", en="And the lock is delicate: one kilometer of altitude, and after ten days the track misses by eighty-four kilometers. So the satellite corrects its altitude again and again.",
         he="והנעילה עדינה: קילומטר אחד בגובה, ואחרי עשרה ימים העקבה מחטיאה ב-84 ק״מ. לכן הלוויין מתקן את הגובה שוב ושוב.",
         say="והנעילה עדינה: קילומטר אחד בגובה, ואחרי עשרה ימים הָעִקְבָה מחטיאה בשמונים וארבעה קילומטר. לכן הלוויין מְתַקֵּן את הַגּוֹבַהּ שוב ושוב.",
         cues=dict(en=["kilometer", "misses", "corrects"], he=["קילומטר", "מחטיאה", "מתקן"]), hold=0.4),
    # ---- B · Track spacing: frequent visits against a dense grid
    dict(id="T1", dur=0.6),
    dict(id="b1", en="So why not lock to a single day, and return to every place every day?",
         he="אז למה לא לנעול על יממה אחת, ולחזור לכל מקום בכל יום?",
         cues=dict(en=["day"], he=["יממה"])),
    dict(id="b2", en="Because in ten days the satellite draws a hundred forty-three tracks. The spacing between them at the equator: two hundred eighty kilometers.",
         he="כי בעשרה ימים הלוויין מצייר 143 עקבות. המרווח ביניהן בקו המשווה: 280 ק״מ.",
         say="כי בעשרה ימים הלוויין מצייר מאה ארבעים ושלוש עִקְבוֹת. הַמִּרְוָח ביניהן בקו המשווה: מאתיים ושמונים קילומטר.",
         cues=dict(en=["tracks", "spacing", "two"], he=["עקבות", "ביניהן", "מאתיים"])),
    dict(id="b3", en="The camera's swath is two hundred ninety kilometers wide, a little more than the spacing. The swaths touch, and there are no gaps.",
         he="רוחב הפס של המצלמה הוא 290 ק״מ, מעט יותר מהמרווח. הפסים נוגעים זה בזה, ואין חורים.",
         say="רוחב הפס של המצלמה הוא מאתיים ותשעים קילומטר, מעט יותר מֵהַמִּרְוָח. הפסים נוגעים זה בזה, ואין חורים.",
         cues=dict(en=["swath", "swaths", "gaps"], he=["הפס", "הפסים", "חורים"]), hold=0.4),
    dict(id="b4", en="A three-day cycle has only forty-three tracks, spaced more than nine hundred kilometers apart. The same swath covers less than a third, and anyone living between the tracks is never imaged.",
         he="במחזור של שלושה ימים יש רק 43 עקבות, במרווח של יותר מ-900 ק״מ. אותו פס מכסה פחות משליש, ומי שגר בין העקבות לא מצולם.",
         say="במחזור של שלושה ימים יש רק ארבעים ושלוש עִקְבוֹת, בְּמִרְוָח של יותר מתשע מאות קילומטר. אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם.",
         cues=dict(en=["three-day", "forty-three", "third", "tracks"], he=["שלושה", "ארבעים", "משליש", "העקבות"])),
    dict(id="b5", en="That's the deal: a short cycle gives frequent visits and a sparse grid. A long cycle gives a dense grid and rare visits.",
         he="זו העסקה: מחזור קצר נותן ביקור תכוף ורשת דלילה. מחזור ארוך נותן רשת צפופה וביקור נדיר.",
         say="זו הָעִסְקָה: מחזור קצר נותן ביקור תָּכוּף ורשת דְּלִילָה. מחזור ארוך נותן רשת צפופה וביקור נדיר.",
         cues=dict(en=["short", "long"], he=["קצר", "ארוך"])),
    dict(id="b6", en="Want both? Add a satellite. The twin Sentinel two satellites image every place once every five days: that's the revisit time.",
         he="רוצים גם וגם? מוסיפים לוויין. שני לווייני Sentinel-2 מצלמים כל מקום פעם בחמישה ימים: זמן הביקור החוזר.",
         say="רוצים גם וגם? מוסיפים לוויין. שְׁנֵי לווייני סֶנְטִינֶל שתיים מצלמים כל מקום פעם בחמישה ימים: זמן הביקור החוזר.",
         cues=dict(en=["Add", "twin", "five", "revisit"], he=["מוסיפים", "שני", "בחמישה", "הביקור"]), hold=0.4),
    # ---- C · The frozen orbit; the identity card
    dict(id="T2", dur=0.6),
    dict(id="c1", en="That leaves altitude. No orbit is a perfect circle, and the flattening turns the ellipse within its plane.",
         he="נשאר הגובה. שום מסלול אינו מעגל מושלם, והפחיסות מסובבת את האליפסה בתוך המישור.",
         say="נשאר הַגּוֹבַהּ. שום מסלול אינו מעגל מושלם, וְהַפְּחִיסוּת מְסוֹבֶבֶת את הָאֶלִיפְּסָה בתוך המישור.",
         cues=dict(en=["altitude", "perfect", "turns"], he=["הגובה", "מושלם", "מסובבת"])),
    dict(id="c2", en="So the satellite passes over the same field sometimes near perigee and sometimes near apogee, and its altitude there changes.",
         he="לכן הלוויין חולף מעל אותו שדה פעם ליד הפריגיאה ופעם ליד האפוגיאה, והגובה שלו שם משתנה.",
         say="לכן הלוויין חולף מעל אותו שדה פעם ליד הַפֶּרִיגֵיאָה ופעם ליד הָאַפּוֹגֵיאָה, וְהַגּוֹבַהּ שלו שָׁם מִשְׁתַּנֶּה.",
         cues=dict(en=["perigee", "apogee", "changes"], he=["הפריגיאה", "האפוגיאה", "משתנה"])),
    dict(id="c3", en="The solution: an eccentricity of about one thousandth, and the perigee over the northernmost point. There, two effects of the Earth cancel each other out.",
         he="הפתרון: אקסצנטריות של כאלפית, ופריגיאה מעל הנקודה הצפונית ביותר. שם שתי השפעות של כדור הארץ מבטלות זו את זו.",
         say="הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר. שָׁם שתי השפעות של כדור הארץ מבטלות זו את זו.",
         cues=dict(en=["thousandth", "northernmost", "cancel"], he=["כאלפית", "הצפונית", "מבטלות"])),
    dict(id="c4", en="That's a frozen orbit. The satellite keeps moving, at seven point five kilometers per second. What's frozen is the ellipse's shape and orientation, so the altitude over each latitude stays the same.",
         he="זה מסלול קפוא. הלוויין ממשיך לנוע, ב-7.5 ק״מ בשנייה. קפואים הצורה והכיוון של האליפסה, ולכן הגובה מעל כל קו רוחב נשמר.",
         say="זה מסלול קָפוּא. הלוויין ממשיך לנוע, בשבעה וחצי קילומטרים בשנייה. קְפוּאִים הצורה והכיוון של הָאֶלִיפְּסָה, ולכן הַגּוֹבַהּ מעל כל קו רוחב נשמר.",
         cues=dict(en=["frozen", "seven", "frozen", "stays"], he=["קפוא", "בשבעה", "קפואים", "נשמר"]), hold=0.4),
    dict(id="c5", en="This is Sentinel two's identity card: sun-synchronous, repeat ground track, and frozen. The same light, the same angle and the same altitude, on every visit.",
         he="זו תעודת הזהות של Sentinel-2: הליוסינכרוני, נעול וקפוא. אותו אור, אותה זווית ואותו גובה, בכל ביקור.",
         say="זו תעודת הזהות של סֶנְטִינֶל שתיים: הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא. אותו אור, אותה זווית ואותו גּוֹבַהּ, בכל ביקור.",
         cues=dict(en=["sun-synchronous", "repeat", "frozen", "light", "angle", "altitude"], he=["הליוסינכרוני", "נעול", "וקפוא", "אור", "זווית", "גובה"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T3", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="A repeat ground track orbit: a whole number of laps in a whole number of days, and the track repeats itself. One kilometer of altitude breaks the lock.",
         he="במסלול נעול: מספר שלם של הקפות במספר שלם של ימים, והעקבה חוזרת על עצמה. קילומטר אחד בגובה שובר את הנעילה.",
         say="במסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים, וְהָעִקְבָה חוזרת על עצמה. קילומטר אחד בגובה שובר את הנעילה.",
         cues=dict(en=["repeat", "repeats", "breaks"], he=["נעול", "והעקבה", "שובר"])),
    dict(id="e3", en="The track spacing is the Earth's circumference divided by the number of laps. A short cycle: frequent visits and a sparse grid. A long cycle: a dense grid and rare visits.",
         he="המרווח בין העקבות הוא היקף כדור הארץ חלקי מספר ההקפות. מחזור קצר: ביקור תכוף ורשת דלילה. מחזור ארוך: רשת צפופה וביקור נדיר.",
         say="הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת. מחזור קצר: ביקור תָּכוּף ורשת דְּלִילָה. מחזור ארוך: רשת צפופה וביקור נדיר.",
         cues=dict(en=["circumference", "short", "long"], he=["היקף", "קצר", "ארוך"])),
    dict(id="e4", en="In a frozen orbit the ellipse's shape and orientation don't drift, and the satellite always crosses each latitude at the same altitude.",
         he="במסלול קפוא הצורה והכיוון של האליפסה לא נודדים, והלוויין עובר מעל כל קו רוחב תמיד באותו גובה.",
         say="במסלול קָפוּא הצורה והכיוון של הָאֶלִיפְּסָה לא נודדים, והלוויין עובר מעל כל קו רוחב תמיד באותו גּוֹבַהּ.",
         cues=dict(en=["frozen", "altitude"], he=["קפוא", "גובה"]), hold=0.4),
    dict(id="e5", en="One satellite returns to each place only once every few days. If you need an image every day, or a link at every moment, you need more than one satellite. That's the next topic.",
         he="לוויין אחד חוזר לכל מקום רק פעם בכמה ימים. מי שצריך תמונה בכל יום, או קשר בכל רגע, צריך יותר מלוויין אחד. זה הנושא הבא.",
         cues=dict(en=["days", "moment", "more"], he=["ימים", "רגע", "מלוויין"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7"],
           "B1": ["b1", "b2", "b3"],
           "B2": ["b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7"],
           "B1": ["b1", "b2", "b3"],
           "B2": ["b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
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
    ("s1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("a1", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
    ("a1", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("a1", "מֵהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "me-hakafa"),
    ("a1", "לְהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "le-hakafa"),
    ("a1", "הַאִם", "homograph: ha'im (question word) vs ha-em (the mother)", "ha'im"),
    ("a1", "עִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ikva"),
    ("a2", "הָעִקְבוֹת", "plural (the tracks); the bare word can be read ha-okvot", "ha-ikvot"),
    ("a3", "מַעֲלִים", "homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim", "ma'alim"),
    ("a3", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("a4", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("a4", "שְׁלֵמוֹת", "homograph: shlemot (whole, plural) vs shlemut (perfection)", "shlemot"),
    ("a4", "וְהַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ve-ha-hakafa"),
    ("a5", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("a5", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("a5", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("a5", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("a5", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("a5", "לְמִסְפַּר", "construct state: le-mispar ha-yamim (to the number of days); the bare word can be read le-saper", "le-mispar (construct)"),
    ("a5", "הַחֲזָרָה", "homograph: chazara (return, repeat) vs chazra (she returned)", "ha-chazara"),
    ("a6", "סֶנְטִינֶל", "satellite name (Sentinel)", "sentinel"),
    ("a6", "לַנְדְסַט", "satellite name (Landsat)", "landsat"),
    ("a6", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("a7", "הָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ha-ikva"),
    ("a7", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("a7", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b2", "עִקְבוֹת", "plural (tracks); the bare word can be read ikvot / okvot", "ikvot"),
    ("b2", "הַמִּרְוָח", "homograph: mirvach (spacing, gap) vs meruvach (spacious)", "ha-mirvach"),
    ("b3", "מֵהַמִּרְוָח", "homograph: mirvach (spacing, gap) vs meruvach (spacious)", "me-ha-mirvach"),
    ("b4", "עִקְבוֹת", "plural (tracks); the bare word can be read ikvot / okvot", "ikvot"),
    ("b4", "בְּמִרְוָח", "homograph: mirvach (spacing, gap) vs meruvach (spacious)", "be-mirvach"),
    ("b4", "מְכַסֶּה", "homograph: mechase (covers) vs michsa (quota) / michse (lid)", "mechase"),
    ("b4", "מִשְּׁלִישׁ", "prefixed form: mi-shlish (than a third); can be read meshalesh", "mi-shlish"),
    ("b4", "שֶׁגָּר", "homograph: she-gar (who lives) vs shager (launch!)", "she-gar"),
    ("b4", "הָעִקְבוֹת", "plural (the tracks); the bare word can be read ha-okvot", "ha-ikvot"),
    ("b5", "הָעִסְקָה", "homograph: iska (a deal) vs aska (she dealt)", "ha-iska"),
    ("b5", "תָּכוּף", "rare word: takhuf (frequent)", "takhuf"),
    ("b5", "דְּלִילָה", "homograph: dlila (sparse) vs Delila (the name)", "dlila"),
    ("b6", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b6", "סֶנְטִינֶל", "satellite name (Sentinel)", "sentinel"),
    ("c1", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c1", "וְהַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ve-ha-pkhisut"),
    ("c1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("c1", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("c2", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("c2", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("c2", "וְהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ve-ha-gova"),
    ("c2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c2", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("c3", "אֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ektsentriyut"),
    ("c3", "כְּאַלְפִּית", "rare form: ke-alpit (about a thousandth)", "ke-alpit"),
    ("c3", "וּפֶרִיגֵיאָה", "technical loanword (perigee)", "u-ferige'a"),
    ("c3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c4", "קָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "kafu"),
    ("c4", "קְפוּאִים", "homograph: kafu (frozen) vs kaf'u (they froze)", "kfu'im"),
    ("c4", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("c4", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c5", "סֶנְטִינֶל", "satellite name (Sentinel)", "sentinel"),
    ("c5", "הֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "helyo-sinkhroni"),
    ("c5", "וְקָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "ve-kafu"),
    ("c5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e2", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("e2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("e2", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("e2", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("e2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("e2", "וְהָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ve-ha-ikva"),
    ("e3", "הַמִּרְוָח", "homograph: mirvach (spacing, gap) vs meruvach (spacious)", "ha-mirvach"),
    ("e3", "הָעִקְבוֹת", "plural (the tracks); the bare word can be read ha-okvot", "ha-ikvot"),
    ("e3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e3", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("e3", "הַהַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "ha-hakafot"),
    ("e3", "תָּכוּף", "rare word: takhuf (frequent)", "takhuf"),
    ("e3", "דְּלִילָה", "homograph: dlila (sparse) vs Delila (the name)", "dlila"),
    ("e4", "קָפוּא", "homograph: kafu (frozen) vs kaf'u (they froze)", "kafu"),
    ("e4", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("e4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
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
