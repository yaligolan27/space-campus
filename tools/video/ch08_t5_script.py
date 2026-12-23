"""Apollo chapter 8, topic 5 summary video, "From the photon to the picture" (2026-12-22): the narration, one row per
change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/t5.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), names as they are spoken, and niqqud on every word in MARKED (a homograph, a technical term, a
           loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Numbers follow topic 5 of the chapter (content/topic-05.html): a photon can free an electron in silicon; quantum
efficiency above one half in good detectors; silicon is blind above about 1.1 micrometers; n bits give 2^n levels
(8 bits 256, 11 bits 2,048); a full well is saturation; pushbroom: one long row of detectors across the track;
T_line = GSD / V_scan: 0.3 m / 7,060 m/s = 42.5 microseconds, about 23,500 lines per second; a line time twice too
long squeezes the picture by 2 along the track; slowing the scan to half speed doubles the line time and the light,
and in 6 seconds covers 21 km instead of 42 km; noise is about the square root of the count: 100 electrons give a
signal-to-noise ratio of 10, 10,000 give 100; the 30 cm pixel collects about 470 electrons per line time (ratio about
22); a 15 cm pixel collects 8 times less (a quarter of the area, half the line time): about 60 electrons, ratio about
8; TDI with 16 rows collects 16 times the light and improves the ratio 4 times, to about 86; a camera that sees a car:
a mirror of about 1 m, a focal length of about 13 m, a row of tens of thousands of detectors, TDI and a low orbit;
35,000 detectors x 30 cm = 10.5 km of swath, against 185 km (Landsat) and 290 km (Sentinel-2).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five in brief: from the photon to the picture. Is there enough light?",
         he="סיכום הנושא החמישי: מהפוטון לתמונה. האם יש מספיק אור?",
         say="סיכום הנושא החמישי: מֵהַפוֹטוֹן לתמונה. האם יש מספיק אור?",
         hold=0.3),
    # ---- A · From the photon to a number
    dict(id="a1", en="A detector is a silicon surface cut into tiny squares, one per pixel. A photon that hits a square can free an electron.",
         he="גלאי הוא משטח של סיליקון, מחולק לריבועים זעירים, אחד לכל פיקסל. פוטון שפוגע בריבוע יכול לשחרר בו אלקטרון.",
         say="גַּלַּאי הוא משטח של סיליקון, מחולק לריבועים זעירים, אחד לכל פיקסל. פוֹטוֹן שפוגע בריבוע יכול לשחרר בו אלקטרון.",
         cues=dict(en=["squares", "photon", "electron"], he=["לריבועים", "פוטון", "אלקטרון"])),
    dict(id="a2", en="Not every photon succeeds: in good detectors, more than half do. And above about one point one micrometers silicon is blind, so the infrared needs other materials.",
         he="לא כל פוטון מצליח: בגלאים טובים, יותר מחצי. ומעל כ-1.1 מיקרומטר הסיליקון עיוור, ולאינפרה-אדום צריך חומרים אחרים.",
         say="לא כל פוֹטוֹן מצליח: בְּגַלָּאִים טובים, יותר מחצי. ומעל כאחת נקודה אחת מיקרומטר הסיליקון עיוור, וְלָאִינְפְרָה-אָדוֹם צריך חומרים אחרים.",
         cues=dict(en=["half", "blind"], he=["מחצי", "עיוור"])),
    dict(id="a3", en="The electrons gather in a well. When the exposure ends they are counted, and the count becomes a number.",
         he="האלקטרונים נאספים בבאר. בסוף החשיפה סופרים אותם, והספירה הופכת למספר.",
         say="האלקטרונים נאספים בַּבְּאֵר. בסוף החשיפה סוֹפְרִים אותם, והספירה הופכת לְמִסְפָּר.",
         cues=dict(en=["well", "counted", "number"], he=["בבאר", "סופרים", "למספר"])),
    dict(id="a4", en="With n bits there are two to the power n levels: two hundred fifty-six in eight bits, two thousand forty-eight in eleven.",
         he="ב-n סיביות יש 2 בחזקת n רמות: 256 ב-8 סיביות, 2,048 ב-11 סיביות.",
         say="בְּאֶן סיביות יש שתיים בחזקת אֶן רמות: מאתיים חמישים ושש בשמונה סיביות, אלפיים ארבעים ושמונה באחת עשרה סיביות.",
         cues=dict(en=["levels", "eight", "eleven"], he=["רמות", "בשמונה", "באחת"])),
    dict(id="a5", en="Bits set how many shades of gray there are, not how sharp the picture is. And a full well is saturation: more light no longer changes the number.",
         he="סיביות קובעות כמה דרגות של אפור יש, לא כמה התמונה חדה. ובאר מלאה היא רוויה: אור נוסף כבר לא משנה את המספר.",
         say="סיביות קובעות כמה דרגות של אפור יש, לא כמה התמונה חדה. וּבְאֵר מלאה היא רְוָויָה: אור נוסף כבר לא משנה את הַמִּסְפָּר.",
         cues=dict(en=["gray", "sharp", "saturation"], he=["אפור", "חדה", "רוויה"]), hold=0.4),
    # ---- B · Pushbroom scanning and line time
    dict(id="T1", dur=0.6),
    dict(id="b1", en="How is the picture built? A pushbroom camera has one long row of detectors, across the track. The satellite's motion pushes it forward, and the picture grows line by line.",
         he="ואיך נבנית התמונה? במצלמת pushbroom יש שורה ארוכה אחת של גלאים, לרוחב המסלול. תנועת הלוויין דוחפת אותה קדימה, והתמונה נבנית שורה אחרי שורה.",
         say="ואיך נבנית התמונה? במצלמת פּוּשְׁבְּרוּם יש שורה ארוכה אחת של גַּלָּאִים, לרוחב המסלול. תנועת הלוויין דוחפת אותה קדימה, והתמונה נבנית שורה אחרי שורה.",
         cues=dict(en=["row", "forward", "line"], he=["שורה", "קדימה", "אחרי"])),
    dict(id="b2", en="Each line must be read exactly when the ground has moved one pixel. So the line time equals the GSD divided by the scan speed.",
         he="כל שורה צריך לקרוא בדיוק כשהקרקע זזה פיקסל אחד. לכן זמן השורה שווה ל-GSD חלקי מהירות הסריקה.",
         say="כל שורה צריך לקרוא בדיוק כשהקרקע זזה פיקסל אחד. לכן זמן השורה שווה לג'י אס די חֶלְקֵי מהירות הסריקה.",
         cues=dict(en=["one", "time", "speed"], he=["אחד", "זמן", "מהירות"])),
    dict(id="b3", en="With numbers: thirty centimeters divided by seven thousand sixty meters per second gives forty-two and a half microseconds. Over twenty-three thousand lines every second.",
         he="במספרים: 30 ס״מ חלקי 7,060 מטר בשנייה הם 42.5 מיקרו-שניות. יותר מ-23,000 שורות בכל שנייה.",
         say="בְּמִסְפָּרִים: שלושים סנטימטר חֶלְקֵי שבעת אלפים ושישים מטר בשנייה הם ארבעים ושתיים וחצי מיקרו-שניות. יותר מעשרים ושלושה אלף שורות בכל שנייה.",
         cues=dict(en=["thirty", "seven", "forty-two", "lines"], he=["שלושים", "שבעת", "ארבעים", "שורות"])),
    dict(id="b4", en="A line time twice too long squeezes the picture along the track. A line time too short stretches it.",
         he="זמן שורה ארוך פי 2 דוחס את התמונה לאורך המסלול. זמן שורה קצר מדי מותח אותה.",
         say="זמן שורה ארוך פי שניים דוחס את התמונה לאורך המסלול. זמן שורה קצר מדי מותח אותה.",
         cues=dict(en=["squeezes", "stretches"], he=["דוחס", "מותח"]), hold=0.4),
    # ---- C · Scan speed and slowing the scan
    dict(id="T2", dur=0.6),
    dict(id="c1", en="And in poor light? You cannot simply lengthen the line time: the picture would be squeezed. Instead the satellite rotates while imaging, and the line moves over the ground more slowly.",
         he="ומה עושים בתאורה חלשה? אי אפשר פשוט להאריך את זמן השורה: התמונה תידחס. במקום זה הלוויין מסתובב בזמן הצילום, והשורה נעה על הקרקע לאט יותר.",
         say="ומה עושים בתאורה חלשה? אי אפשר פשוט להאריך את זמן השורה: התמונה תידחס. במקום זה הלוויין מסתובב בזמן הצילום, והשורה נָעָה על הקרקע לאט יותר.",
         cues=dict(en=["lengthen", "rotates", "slowly"], he=["להאריך", "מסתובב", "לאט"])),
    dict(id="c2", en="At half the scan speed the line time doubles: twice the light in every pixel. The price: in six seconds, a strip of twenty-one kilometers instead of forty-two.",
         he="בחצי ממהירות הסריקה זמן השורה כפול: פי 2 אור בכל פיקסל. המחיר: בשש שניות מצלמים רצועה של 21 ק״מ במקום 42.",
         say="בחצי ממהירות הסריקה זמן השורה כפול: פי שניים אור בכל פיקסל. המחיר: בשש שניות מצלמים רצועה של עשרים ואחד קילומטר במקום ארבעים ושניים.",
         cues=dict(en=["half", "twice", "twenty-one"], he=["בחצי", "פי", "עשרים"])),
    dict(id="c3", en="This is called scan compensation: you slow the scan and gain light, at the cost of area.",
         he="זה נקרא קיזוז: מאטים את הסריקה ומקבלים יותר אור, על חשבון השטח.",
         cues=dict(en=["compensation", "area"], he=["קיזוז", "השטח"]), hold=0.4),
    # ---- D · Noise, and why you cannot just shrink the pixel
    dict(id="T3", dur=0.6),
    dict(id="d1", en="And is there enough light? Photons arrive at random, like raindrops. So there is noise, about the square root of the count.",
         he="ויש מספיק אור? פוטונים מגיעים באקראי, כמו טיפות גשם. לכן יש רעש, בערך השורש של מספר הפוטונים.",
         say="ויש מספיק אור? פוֹטוֹנִים מגיעים באקראי, כמו טיפות גשם. לכן יש רעש, בערך השורש של מִסְפַּר הַפוֹטוֹנִים.",
         cues=dict(en=["random", "noise", "root"], he=["באקראי", "רעש", "השורש"])),
    dict(id="d2", en="A hundred electrons: noise of ten, a signal-to-noise ratio of ten. Ten thousand electrons: a ratio of a hundred. The fuller the well, the cleaner the picture.",
         he="100 אלקטרונים: רעש של 10, ויחס אות לרעש של 10. 10,000 אלקטרונים: יחס של 100. ככל שהבאר מלאה יותר, התמונה נקייה יותר.",
         say="מאה אלקטרונים: רעש של עשרה, ויחס אות לרעש של עשר. עשרת אלפים אלקטרונים: יחס של מאה. ככל שֶׁהַבְּאֵר מלאה יותר, התמונה נקייה יותר.",
         cues=dict(en=["hundred", "ratio", "thousand", "cleaner"], he=["מאה", "ויחס", "אלפים", "נקייה"])),
    dict(id="d3", en="Our thirty-centimeter pixel collects only about four hundred seventy electrons in one line time: a ratio of about twenty-two.",
         he="הפיקסל שלנו, 30 ס״מ, אוסף בזמן שורה אחד רק כ-470 אלקטרונים: יחס אות לרעש של כ-22.",
         say="הפיקסל שלנו, שלושים סנטימטר, אוסף בזמן שורה אחד רק כארבע מאות ושבעים אלקטרונים: יחס אות לרעש של כעשרים ושתיים.",
         cues=dict(en=["four", "twenty-two"], he=["כארבע", "כעשרים"])),
    dict(id="d4", en="So why not just shrink the pixel? Half the side means a quarter of the area and half the line time: eight times less light. About sixty electrons, a ratio of about eight.",
         he="אז למה לא פשוט להקטין את הפיקסל? חצי צלע היא רבע שטח וחצי זמן שורה: פי 8 פחות אור. כ-60 אלקטרונים, ויחס של כ-8.",
         say="אז למה לא פשוט להקטין את הפיקסל? חצי צלע היא רבע שטח וחצי זמן שורה: פי שמונה פחות אור. כשישים אלקטרונים, ויחס של כשמונה.",
         cues=dict(en=["shrink", "quarter", "eight", "sixty"], he=["להקטין", "רבע", "שמונה", "כשישים"])),
    dict(id="d5", en="The fix is TDI: several rows of detectors one after another, with the charge moving along with the image. Sixteen rows collect sixteen times the light, and the ratio improves fourfold, to about eighty-six.",
         he="הפתרון הוא TDI: כמה שורות גלאים זו אחרי זו, והמטען נע יחד עם הדמות. 16 שורות אוספות פי 16 אור, ויחס האות לרעש משתפר פי 4, לכ-86.",
         say="הפתרון הוא טִי דִי אַאי: כמה שורות גַּלָּאִים זו אחרי זו, והמטען נָע יחד עם הדמות. שש עשרה שורות אוספות פי שישה עשר אור, ויחס האות לרעש משתפר פי ארבעה, לכשמונים ושש.",
         cues=dict(en=["rows", "charge", "Sixteen", "fourfold"], he=["שורות", "והמטען", "שש", "ארבעה"]), hold=0.4),
    # ---- E · The full picture: a camera that sees a car
    dict(id="T4", dur=0.6),
    dict(id="e1", en="So what does a camera that sees a car need? A mirror about a meter wide. A focal length of about thirteen meters, folded. A row of tens of thousands of detectors. TDI. And a low orbit.",
         he="אז מה צריכה מצלמה שרואה מכונית? מראה של כמטר. אורך מוקד של כ-13 מטר, מקופל. שורה של עשרות אלפי גלאים. TDI. ומסלול נמוך.",
         say="אז מה צריכה מצלמה שרואה מכונית? מַרְאָה של כמטר. אורך מוקד של כשלושה עשר מטר, מקופל. שורה של עשרות אלפי גַּלָּאִים. טִי דִי אַאי. ומסלול נמוך.",
         cues=dict(en=["mirror", "focal", "row", "TDI", "orbit"], he=["מראה", "מוקד", "שורה", "טי", "ומסלול"])),
    dict(id="e2", en="And there is a price. Thirty-five thousand detectors of thirty centimeters cover a strip only ten and a half kilometers wide. Mapping cameras give up detail and gain area: a hundred eighty-five kilometers, even two hundred ninety.",
         he="ויש מחיר. 35,000 גלאים של 30 ס״מ מכסים פס של 10.5 ק״מ בלבד. מצלמות מיפוי מוותרות על הפרט ומרוויחות שטח: 185 ק״מ, ואפילו 290.",
         say="ויש מחיר. שלושים וחמישה אלף גַּלָּאִים של שלושים סנטימטר מכסים פַּס של עשרה וחצי קילומטר בלבד. מצלמות מיפוי מוותרות על הַפְּרָט ומרוויחות שטח: מאה שמונים וחמישה קילומטר, ואפילו מאתיים ותשעים.",
         cues=dict(en=["price", "ten", "Mapping", "ninety"], he=["מחיר", "עשרה", "מיפוי", "ותשעים"]), hold=0.5),
    # ---- F · Three things to take away; what comes next
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three takeaways. One: photons free electrons in each pixel's well, and the count becomes a number. Bits are brightness levels, not sharpness, and a full well is saturation.",
         he="שלושה דברים לקחת. אחד: פוטונים משחררים אלקטרונים בבאר של כל פיקסל, והספירה הופכת למספר. סיביות הן רמות בהירות, לא חדות, ובאר מלאה היא רוויה.",
         say="שלושה דברים לקחת. אחד: פוֹטוֹנִים משחררים אלקטרונים בַּבְּאֵר של כל פיקסל, והספירה הופכת לְמִסְפָּר. סיביות הן רמות בהירות, לא חַדּוּת, וּבְאֵר מלאה היא רְוָויָה.",
         cues=dict(en=["One", "Bits"], he=["אחד", "סיביות"])),
    dict(id="f2", en="Two: a pushbroom camera builds the picture line by line. The line time is the GSD divided by the scan speed: forty-two and a half microseconds for our pixel.",
         he="שניים: מצלמת pushbroom בונה את התמונה שורה אחרי שורה. זמן השורה הוא ה-GSD חלקי מהירות הסריקה: 42.5 מיקרו-שניות בפיקסל שלנו.",
         say="שניים: מצלמת פּוּשְׁבְּרוּם בונה את התמונה שורה אחרי שורה. זמן השורה הוא הג'י אס די חֶלְקֵי מהירות הסריקה: ארבעים ושתיים וחצי מיקרו-שניות בפיקסל שלנו.",
         cues=dict(en=["Two", "time"], he=["שניים", "זמן"])),
    dict(id="f3", en="Three: the noise is the square root of the photon count. A pixel half the size gets eight times less light. TDI and a big mirror bring the light back, and the price of fine detail is a narrow strip.",
         he="שלושה: הרעש הוא שורש מספר הפוטונים. פיקסל קטן פי 2 מקבל פי 8 פחות אור. TDI ומראה גדולה מחזירים את האור, והמחיר של רזולוציה גבוהה הוא פס צר.",
         say="שלושה: הרעש הוא שורש מִסְפַּר הַפוֹטוֹנִים. פיקסל קטן פי שניים מקבל פי שמונה פחות אור. טִי דִי אַאי וּמַרְאָה גדולה מחזירים את האור, והמחיר של רזולוציה גבוהה הוא פַּס צר.",
         cues=dict(en=["Three", "price"], he=["שלושה", "והמחיר"]), hold=0.5),
    dict(id="f4", en="That was the last topic. In the chapter summary we tie it all together, and you design a camera yourself.",
         he="זה היה הנושא האחרון. בסיכום הפרק נחבר את הכול, ותתכננו מצלמה בעצמכם.",
         cues=dict(en=["last", "summary", "design"], he=["האחרון", "בסיכום", "ותתכננו"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2"],
           "E": ["f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מֵהַפוֹטוֹן", "technical term: photon (the letter pe is read f)", "me-ha-foton"),
    ("a1", "גַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "galai"),
    ("a1", "פוֹטוֹן", "loanword (photon), with f", "foton"),
    ("a2", "פוֹטוֹן", "loanword (photon), with f", "foton"),
    ("a2", "בְּגַלָּאִים", "technical term: galai (a detector); can be read gal'ei (waves of)", "be-gala'im"),
    ("a2", "וְלָאִינְפְרָה-אָדוֹם", "loanword: infra-adom (infrared)", "ve-la-infra-adom"),
    ("a3", "בַּבְּאֵר", "homograph: be'er (a well) vs bar (a bar) / be'er (explained)", "ba-be'er"),
    ("a3", "סוֹפְרִים", "homograph: sofrim (count, plural) vs sfarim (books)", "sofrim"),
    ("a3", "לְמִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "le-mispar"),
    ("a4", "בְּאֶן", "the letter n, said en", "be-en"),
    ("a4", "אֶן", "the letter n, said en", "en"),
    ("a5", "וּבְאֵר", "homograph: be'er (a well) vs bar (a bar) / be'er (explained)", "u-ve'er"),
    ("a5", "רְוָויָה", "homograph: revaya (saturation) vs revuya (saturated)", "revaya"),
    ("a5", "הַמִּסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "ha-mispar"),
    ("b1", "פּוּשְׁבְּרוּם", "loanword: pushbroom", "pushbrum"),
    ("b1", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("b2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b3", "בְּמִסְפָּרִים", "homograph: mispar (a number) vs mesaper (tells)", "be-misparim"),
    ("b3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c1", "נָעָה", "homograph: na'a (moves, feminine) vs ne'a / no'a", "na'a"),
    ("d1", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("d1", "מִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells)", "mispar"),
    ("d1", "הַפוֹטוֹנִים", "loanword (photons), with f", "ha-fotonim"),
    ("d2", "שֶׁהַבְּאֵר", "homograph: be'er (a well) vs bar (a bar) / be'er (explained)", "she-ha-be'er"),
    ("d5", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("d5", "נָע", "homograph: na (moves) vs no'a / ne'a", "na"),
    ("e1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("e1", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("e2", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("e2", "פַּס", "homograph: pas (a band, a strip) vs pes", "pas"),
    ("e2", "הַפְּרָט", "homograph: prat (a detail) vs peret / parat", "ha-prat"),
    ("f1", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("f1", "בַּבְּאֵר", "homograph: be'er (a well) vs bar (a bar) / be'er (explained)", "ba-be'er"),
    ("f1", "לְמִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "le-mispar"),
    ("f1", "חַדּוּת", "homograph: chadut (sharpness) vs chadot (sharp, feminine plural)", "chadut"),
    ("f1", "וּבְאֵר", "homograph: be'er (a well) vs bar (a bar) / be'er (explained)", "u-ve'er"),
    ("f1", "רְוָויָה", "homograph: revaya (saturation) vs revuya (saturated)", "revaya"),
    ("f2", "פּוּשְׁבְּרוּם", "loanword: pushbroom", "pushbrum"),
    ("f2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("f3", "מִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells)", "mispar"),
    ("f3", "הַפוֹטוֹנִים", "loanword (photons), with f", "ha-fotonim"),
    ("f3", "וּמַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "u-mar'a"),
    ("f3", "פַּס", "homograph: pas (a band, a strip) vs pes", "pas"),
    ("d5", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("e1", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("f3", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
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
