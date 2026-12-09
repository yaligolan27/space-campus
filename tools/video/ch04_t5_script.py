"""Apollo chapter 4, topic 5 summary video, "Repeat ground track and frozen orbits" (2026-12-09): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t5.script.md). Row format as in ch01_t4_script.py, without en (Hebrew only: narration and captions in Hebrew, no English version):
  he       the Hebrew narration, which is also the caption
  say      the text sent to the voice when it differs from the caption: numbers in words (so that they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) where the picture changes inside the row; turned into indices below, counted in the
           text the voice reads (say), niqqud ignored, each cue searched after the previous one
TAKES lists which rows each narration take holds, in spoken order. MARKED lists every vocalized word and its reading.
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
    dict(id="s1", he="סיכום קצר של הנושא החמישי: איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גובה?",
         say="סיכום קצר של הנושא החמישי: איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גּוֹבַהּ?", hold=0.3),
    dict(id="a1", he="העקבה זזה מערבה מהקפה להקפה. אחרי יממה הוא שוב באזור שממנו התחיל. האם בדיוק על אותה עקבה?",
         say="הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה. אחרי יממה הוא שוב באזור שממנו התחיל. הַאִם בדיוק על אותה עִקְבָה?",
         cues=dict(he=["מערבה", "יממה", "בדיוק"])),
    dict(id="a2", he="בגובה 770 ק״מ התשובה היא לא: בכל יום העקבות נופלות במקום חדש.",
         say="בגובה שבע מאות ושבעים קילומטר התשובה היא לא: בכל יום הָעִקְבוֹת נופלות במקום חדש.",
         cues=dict(he=["לא", "העקבות"])),
    dict(id="a3", he="מעלים אותו ל-786 ק״מ, והוא משלים 14.3 הקפות ביממה בדיוק.",
         say="מַעֲלִים אותו לשבע מאות שמונים ושישה קילומטר, והוא משלים ארבע עשרה נקודה שלוש הַקָּפוֹת ביממה בדיוק.",
         cues=dict(he=["מעלים", "ארבע"])),
    dict(id="a4", he="אחרי עשרה ימים הוא השלים 143 הקפות שלמות, וההקפה הבאה נופלת בדיוק על הראשונה.",
         say="אחרי עשרה ימים הוא השלים מאה ארבעים ושלוש הַקָּפוֹת שְׁלֵמוֹת, וְהַהַקָּפָה הבאה נופלת בדיוק על הראשונה.",
         cues=dict(he=["עשרה", "מאה", "בדיוק"]), hold=0.4),
    dict(id="a5", he="זה מסלול נעול: מספר שלם של הקפות במספר שלם של ימים. למספר הימים קוראים מחזור החזרה.",
         say="זה מסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. לְמִסְפַּר הימים קוראים מחזור הַחֲזָרָה.",
         cues=dict(he=["נעול", "שלם", "מחזור"])),
    dict(id="a6", he="זה המסלול של Sentinel-2. לווייני Landsat נעולים על 233 הקפות ב-16 ימים.",
         say="זה המסלול של סֶנְטִינֶל שתיים. לווייני לַנְדְסַט נעולים על מאתיים שלושים ושלוש הַקָּפוֹת בשישה עשר ימים.",
         cues=dict(he=["סנטינל", "לנדסט"])),
    dict(id="a7", he="והנעילה עדינה: קילומטר אחד בגובה, ואחרי עשרה ימים העקבה מחטיאה ב-84 ק״מ. לכן הלוויין מתקן את הגובה שוב ושוב.",
         say="והנעילה עדינה: קילומטר אחד בגובה, ואחרי עשרה ימים הָעִקְבָה מחטיאה בשמונים וארבעה קילומטר. לכן הלוויין מְתַקֵּן את הַגּוֹבַהּ שוב ושוב.",
         cues=dict(he=["קילומטר", "מחטיאה", "מתקן"]), hold=0.4),
    # ---- B · Track spacing: frequent visits against a dense grid
    dict(id="T1", dur=0.6),
    dict(id="b1", he="אז למה לא לנעול על יממה אחת, ולחזור לכל מקום בכל יום?",
         cues=dict(he=["יממה"])),
    dict(id="b2", he="כי בעשרה ימים הלוויין מצייר 143 עקבות. המרווח ביניהן בקו המשווה: 280 ק״מ.",
         say="כי בעשרה ימים הלוויין מצייר מאה ארבעים ושלוש עִקְבוֹת. הַמִּרְוָח ביניהן בקו המשווה: מאתיים ושמונים קילומטר.",
         cues=dict(he=["עקבות", "ביניהן", "מאתיים"])),
    dict(id="b3", he="רוחב הפס של המצלמה הוא 290 ק״מ, מעט יותר מהמרווח. הפסים נוגעים זה בזה, ואין חורים.",
         say="רוחב הפס של המצלמה הוא מאתיים ותשעים קילומטר, מעט יותר מֵהַמִּרְוָח. הפסים נוגעים זה בזה, ואין חורים.",
         cues=dict(he=["הפס", "הפסים", "חורים"]), hold=0.4),
    dict(id="b4", he="במחזור של שלושה ימים יש רק 43 עקבות, במרווח של יותר מ-900 ק״מ. אותו פס מכסה פחות משליש, ומי שגר בין העקבות לא מצולם.",
         say="במחזור של שלושה ימים יש רק ארבעים ושלוש עִקְבוֹת, בְּמִרְוָח של יותר מתשע מאות קילומטר. אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם.",
         cues=dict(he=["שלושה", "ארבעים", "משליש", "העקבות"])),
    dict(id="b5", he="זו העסקה: מחזור קצר נותן ביקור תכוף ורשת דלילה. מחזור ארוך נותן רשת צפופה וביקור נדיר.",
         say="זו הָעִסְקָה: מחזור קצר נותן ביקור תָּכוּף ורשת דְּלִילָה. מחזור ארוך נותן רשת צפופה וביקור נדיר.",
         cues=dict(he=["קצר", "ארוך"])),
    dict(id="b6", he="רוצים גם וגם? מוסיפים לוויין. שני לווייני Sentinel-2 מצלמים כל מקום פעם בחמישה ימים: זמן הביקור החוזר.",
         say="רוצים גם וגם? מוסיפים לוויין. שְׁנֵי לווייני סֶנְטִינֶל שתיים מצלמים כל מקום פעם בחמישה ימים: זמן הביקור החוזר.",
         cues=dict(he=["מוסיפים", "שני", "בחמישה", "הביקור"]), hold=0.4),
    # ---- C · The frozen orbit; the identity card
    dict(id="T2", dur=0.6),
    dict(id="c1", he="נשאר הגובה. שום מסלול אינו מעגל מושלם, והפחיסות מסובבת את האליפסה בתוך המישור.",
         say="נשאר הַגּוֹבַהּ. שום מסלול אינו מעגל מושלם, וְהַפְּחִיסוּת מְסוֹבֶבֶת את הָאֶלִיפְּסָה בתוך המישור.",
         cues=dict(he=["הגובה", "מושלם", "מסובבת"])),
    dict(id="c2", he="לכן הלוויין חולף מעל אותו שדה פעם ליד הפריגיאה ופעם ליד האפוגיאה, והגובה שלו שם משתנה.",
         say="לכן הלוויין חולף מעל אותו שדה פעם ליד הַפֶּרִיגֵיאָה ופעם ליד הָאַפּוֹגֵיאָה, וְהַגּוֹבַהּ שלו שָׁם מִשְׁתַּנֶּה.",
         cues=dict(he=["הפריגיאה", "האפוגיאה", "משתנה"])),
    dict(id="c3", he="הפתרון: אקסצנטריות של כאלפית, ופריגיאה מעל הנקודה הצפונית ביותר. שם שתי השפעות של כדור הארץ מבטלות זו את זו.",
         say="הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר. שָׁם שתי השפעות של כדור הארץ מבטלות זו את זו.",
         cues=dict(he=["כאלפית", "הצפונית", "מבטלות"])),
    dict(id="c4", he="זה מסלול קפוא. הלוויין ממשיך לנוע, ב-7.5 ק״מ בשנייה. קפואים הצורה והכיוון של האליפסה, ולכן הגובה מעל כל קו רוחב נשמר.",
         say="זה מסלול קָפוּא. הלוויין ממשיך לנוע, בשבעה וחצי קילומטרים בשנייה. קְפוּאִים הצורה והכיוון של הָאֶלִיפְּסָה, ולכן הַגּוֹבַהּ מעל כל קו רוחב נשמר.",
         cues=dict(he=["קפוא", "בשבעה", "קפואים", "נשמר"]), hold=0.4),
    dict(id="c5", he="זו תעודת הזהות של Sentinel-2: הליוסינכרוני, נעול וקפוא. אותו אור, אותה זווית ואותו גובה, בכל ביקור.",
         say="זו תעודת הזהות של סֶנְטִינֶל שתיים: הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא. אותו אור, אותה זווית ואותו גּוֹבַהּ, בכל ביקור.",
         cues=dict(he=["הליוסינכרוני", "נעול", "וקפוא", "אור", "זווית", "גובה"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T3", dur=0.6),
    dict(id="e1", he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", he="במסלול נעול: מספר שלם של הקפות במספר שלם של ימים, והעקבה חוזרת על עצמה. קילומטר אחד בגובה שובר את הנעילה.",
         say="במסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים, וְהָעִקְבָה חוזרת על עצמה. קילומטר אחד בגובה שובר את הנעילה.",
         cues=dict(he=["נעול", "והעקבה", "שובר"])),
    dict(id="e3", he="המרווח בין העקבות הוא היקף כדור הארץ חלקי מספר ההקפות. מחזור קצר: ביקור תכוף ורשת דלילה. מחזור ארוך: רשת צפופה וביקור נדיר.",
         say="הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת. מחזור קצר: ביקור תָּכוּף ורשת דְּלִילָה. מחזור ארוך: רשת צפופה וביקור נדיר.",
         cues=dict(he=["היקף", "קצר", "ארוך"])),
    dict(id="e4", he="במסלול קפוא הצורה והכיוון של האליפסה לא נודדים, והלוויין עובר מעל כל קו רוחב תמיד באותו גובה.",
         say="במסלול קָפוּא הצורה והכיוון של הָאֶלִיפְּסָה לא נודדים, והלוויין עובר מעל כל קו רוחב תמיד באותו גּוֹבַהּ.",
         cues=dict(he=["קפוא", "גובה"]), hold=0.4),
    dict(id="e5", he="לוויין אחד חוזר לכל מקום רק פעם בכמה ימים. מי שצריך תמונה בכל יום, או קשר בכל רגע, צריך יותר מלוויין אחד. זה הנושא הבא.",
         cues=dict(he=["ימים", "רגע", "מלוויין"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "he": {"A1": ["s1", "a1", "a2", "a3", "a4"],
           "A2": ["a5", "a6", "a7"],
           "B1": ["b1", "b2", "b3"],
           "B2": ["b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"he": []}

VOICE = {"he": "TBD (the user is choosing the voice)"}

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
