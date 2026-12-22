"""Apollo chapter 10, topic 5 summary video, "Reading a SAR image" (2026-12-22): the narration, one row per change on
screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can
watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch10_t5; paths in videos.json) and for the script
document. Row format as in ch05_t3_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take; MARKED
lists every vocalized word of say and its reading.
Numbers follow topic 5 of the chapter (content/topic-05.html; fact log plan/01-sources.md): each pixel is placed by
Doppler (along the track) and slant range (across it); the radar does not know height; what is nearer the radar appears
first; mountain cross-section at 40 degrees of incidence: the ray descends at 50 degrees from the horizon, a 53-degree
back slope is in shadow; radar shadow has no information (no sky light), only receiver noise; at 30 degrees the ray
descends at 60 and the shadow is gone; ascending and descending passes light opposite slopes; the front slope (2.8 km on
the ground) takes under 1 km of the image (foreshortening), and is bright; a slope equal to the incidence angle falls into
one line; steeper: layover, the peak before the base (about 1.5 km at 25 degrees); an 80 m building lies up to 114 m
toward the radar, with a 56 m shadow (the chapter's building demo, 35 degrees); the opposite of an oblique photo; small
incidence: little shadow, much foreshortening and layover; large: the reverse; Sentinel-1 29 to 46 degrees; brightness =
backscatter, not colour or heat: roughness relative to the wavelength, shape, moisture; calm water is a mirror, black;
wind ripples about 1 cm roughen it; a flood is black where a field was bright, also at night; oil calms the ripples (dark
patch); a ploughed field is darker in L band (24 cm) than in C; volume scattering in a forest; wet ground brightens;
double bounce (wall + ground, like the corner reflector of topic 2): the bright line at a building's base, cities shine;
speckle: many scatterers per cell in random phase, a millimetre move makes the brightness jump; N looks reduce it by the
square root of N (4 -> half, 16 -> a quarter, pixel 16 times larger); next: polarization and phase (millimetres from
orbit).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five in short: why does a mountain in a radar image lean toward the radar, and what makes a pixel bright?",
         he="סיכום קצר של הנושא החמישי: למה הר בתמונת מכ״ם נוטה אל המכ״ם, ומה עושה פיקסל לבהיר?",
         say="סיכום קָצָר של הנושא החמישי: למה הר בתמונת מַכָּם נוטה אֶל הַמַּכָּם, ומה עושה פיקסל לבהיר?",
         cues=dict(en=["lean", "bright"], he=["נוטה", "לבהיר"]), hold=0.3),
    # ---- A · The image is ordered by distance
    dict(id="a1", en="A SAR image looks like a photo, but each pixel is placed by distance and by Doppler. The radar doesn't know a point's height, only how far it is.",
         he="תמונת SAR נראית כמו צילום, אבל כל פיקסל בה ממוקם לפי מרחק ולפי דופלר. המכ״ם לא יודע גובה, רק כמה רחוק.",
         say="תמונת סָאר נִרְאֵית כמו צילום, אבל כל פיקסל בה ממוקם לפי מרחק ולפי דּוֹפְּלֶר. הַמַּכָּם לא יודע גּוֹבַהּ, רק כמה רחוק.",
         cues=dict(en=["photo", "Doppler", "height"], he=["צילום", "דופלר", "גובה"])),
    dict(id="a2", en="A tower's top is nearer the satellite than its base, so it appears first. That's the rule of this whole topic: what's nearer the radar appears first.",
         he="ראש של מגדל קרוב ללוויין יותר מהבסיס שלו, ולכן מופיע קודם. זה הכלל של כל הנושא: מה שקרוב יותר למכ״ם מופיע קודם.",
         say="ראש של מגדל קרוב ללוויין יותר מהבסיס שלו, ולכן מופיע קודם. זה הכלל של כל הנושא: מה שקרוב יותר לַמַּכָּם מופיע קודם.",
         cues=dict(en=["top", "first", "rule"], he=["ראש", "קודם", "הכלל"]), hold=0.4),
    # ---- B · Shadow
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Take a mountain, with waves arriving at forty degrees of incidence: the ray descends at fifty from the horizon. The back slope, at fifty-three, is steeper, and the wave cannot reach it. Radar shadow, completely black.",
         he="קחו הר, והגלים מגיעים בזווית פגיעה של 40 מעלות: הקרן יורדת בשיפוע של 50 מעלות מהאופק. המדרון האחורי, 53 מעלות, תלול ממנה, והגל לא מגיע אליו: צל מכ״ם, שחור לגמרי.",
         say="קחו הר, והגלים מגיעים בזווית פגיעה של ארבעים מעלות: הקרן יורדת בשיפוע של חמישים מעלות מהאופק. המדרון האחורי, חמישים ושלוש מעלות, תלול ממנה, והגל לא מגיע אליו: צל מַכָּם, שחור לגמרי.",
         cues=dict(en=["forty", "fifty", "fifty-three", "shadow"], he=["ארבעים", "חמישים", "ושלוש", "צל"])),
    dict(id="b2", en="Unlike a shadow in sunlight, which the sky fills with scattered light, a radar shadow has no other source: no echo, no information, only receiver noise.",
         he="בניגוד לצל של שמש, שהשמיים ממלאים באור מפוזר, לצל של מכ״ם אין מקור אחר: אין הד, אין מידע, רק רעש של המקלט.",
         say="בניגוד לצל של שמש, שהשמיים ממלאים באור מפוזר, לצל של מַכָּם אין מקור אחר: אין הד, אין מידע, רק רעש של הַמַּקְלֵט.",
         cues=dict(en=["sunlight", "source", "noise"], he=["שמש", "מקור", "רעש"])),
    dict(id="b3", en="At thirty degrees the ray descends at sixty, and the shadow is gone. And a slope in shadow on one pass is lit on the other.",
         he="בשלושים מעלות הקרן יורדת בשיפוע של 60, והצל נעלם. וצלע שבצל במעבר אחד מוארת במעבר השני.",
         say="בשלושים מעלות הקרן יורדת בשיפוע של שישים, והצל נעלם. וצלע שבצל בְּמַעֲבָר אחד מוארת בַּמַּעֲבָר השני.",
         cues=dict(en=["thirty", "sixty", "other"], he=["בשלושים", "שישים", "השני"]), hold=0.4),
    # ---- C · Foreshortening
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The front slope, facing the radar, runs two point eight kilometers on the ground, but under one in the image: its high top is nearer the radar than the ground below it. That's foreshortening.",
         he="המדרון הקדמי, שפונה אל המכ״ם, נמשך 2.8 ק״מ על הקרקע, אבל בתמונה הוא תופס פחות מקילומטר, כי הראש שלו גבוה, ולכן קרוב למכ״ם יותר מהקרקע שמתחתיו. זה קיצור חזיתי.",
         say="המדרון הקדמי, שפונה אֶל הַמַּכָּם, נמשך שתיים נקודה שמונה קילומטר על הקרקע, אבל בתמונה הוא תופס פחות מקילומטר, כי הראש שלו גבוה, ולכן קרוב לַמַּכָּם יותר מהקרקע שמתחתיו. זה קיצור חזיתי.",
         cues=dict(en=["front", "two", "under", "foreshortening"], he=["הקדמי", "שתיים", "פחות", "חזיתי"])),
    dict(id="c2", en="The squeezed strip is also bright: all the slope's energy lands in fewer pixels.",
         he="והרצועה גם בוהקת: כל האנרגיה של המדרון נאספת לפחות פיקסלים.",
         cues=dict(en=["bright", "energy"], he=["בוהקת", "האנרגיה"])),
    dict(id="c3", en="And when the slope equals the incidence angle, the whole slope falls into a single line.",
         he="וכשהשיפוע שווה בדיוק לזווית הפגיעה, המדרון כולו נופל לקו אחד.",
         cues=dict(en=["equals", "line"], he=["שווה", "לקו"]), hold=0.4),
    # ---- D · Layover and the look angle
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Steeper still, and the top is nearer than the base: the order flips, and the peak appears before the base. That's layover. At twenty-five degrees of incidence, the peak lands about one and a half kilometers before its base.",
         he="ואם המדרון תלול עוד יותר, הראש קרוב יותר מהבסיס, והסדר מתהפך: הפסגה מופיעה לפני הבסיס. זו הטלה. בזווית פגיעה של 25 מעלות הפסגה מופיעה כ-1.5 ק״מ לפני הבסיס.",
         say="ואם המדרון תלול עוד יותר, הראש קרוב יותר מהבסיס, והסדר מתהפך: הפסגה מופיעה לפני הבסיס. זו הֲטָלָה. בזווית פגיעה של עשרים וחמש מעלות הפסגה מופיעה כקילומטר וחצי לפני הבסיס.",
         cues=dict(en=["Steeper", "flips", "layover", "twenty-five", "one"], he=["תלול", "מתהפך", "הטלה", "וחמש", "כקילומטר"])),
    dict(id="d2", en="Buildings always lay over: a wall is a ninety-degree slope. An eighty-meter building lies up to a hundred fourteen meters toward the radar, unlike an oblique photo, with a fifty-six-meter shadow.",
         he="בניינים תמיד בהטלה, כי קיר הוא מדרון של 90 מעלות. בניין של 80 מטר ״שוכב״ עד 114 מטר אל המכ״ם, הפוך מצילום אלכסוני, ומאחוריו צל של 56 מטר.",
         say="בניינים תמיד בַּהֲטָלָה, כי קיר הוא מדרון של תשעים מעלות. בניין של שמונים מטר שוכב עד מאה וארבעה עשר מטר אֶל הַמַּכָּם, הפוך מצילום אלכסוני, ומאחוריו צל של חמישים ושישה מטר.",
         cues=dict(en=["ninety-degree", "eighty-meter", "toward", "shadow"], he=["תשעים", "שמונים", "אל", "צל"])),
    dict(id="d3", en="It's a trade-off. Small incidence: little shadow, much foreshortening and layover. Large incidence: the reverse. Sentinel-1's twenty-nine to forty-six degrees is a compromise.",
         he="זו פשרה. זווית פגיעה קטנה: מעט צל, הרבה קיצור והטלה. זווית גדולה: להפך. ה-29 עד 46 מעלות של Sentinel-1 הן פשרה.",
         say="זו פשרה. זווית פגיעה קטנה: מעט צל, הרבה קיצור וַהֲטָלָה. זווית גדולה: להפך. העשרים ותשע עד ארבעים ושש מעלות של סֶנְטִינֶל אחת הן פשרה.",
         cues=dict(en=["trade-off", "Small", "Large", "compromise"], he=["פשרה", "קטנה", "גדולה", "פשרה"]), hold=0.4),
    # ---- E · What makes a pixel bright
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Now brightness: how much of the wave came back from the cell, called backscatter. Not color, not heat. Three things set it: roughness relative to the wavelength, shape, and moisture.",
         he="ועכשיו בהירות: כמה מהגל חזר מהתא, פיזור לאחור. לא צבע ולא חום. שלושה דברים קובעים אותה: חספוס ביחס לאורך הגל, צורה ולחות.",
         cues=dict(en=["brightness", "backscatter", "color", "roughness", "moisture"], he=["בהירות", "לאחור", "צבע", "חספוס", "ולחות"])),
    dict(id="e2", en="Calm water is a mirror: it sends the wave onward, away from the radar, and looks black. Wind ripples about a centimeter high roughen it.",
         he="מים שקטים הם מראה: הם מחזירים את הגל הלאה, הרחק מהמכ״ם, ונראים שחורים. רוח יוצרת גלים בגובה סנטימטר בערך, והם מחספסים את המשטח.",
         say="מים שקטים הם מַרְאָה: הם מחזירים את הגל הלאה, הרחק מֵהַמַּכָּם, ונראים שחורים. רוח יוצרת גלים בְּגוֹבַהּ סנטימטר בְּעֵרֶךְ, והם מחספסים את המשטח.",
         cues=dict(en=["mirror", "black", "Wind", "roughen"], he=["מראה", "שחורים", "רוח", "מחספסים"])),
    dict(id="e3", en="So a flood is a black patch where a field was bright, even on a stormy night. And an oil slick calms the ripples: a dark patch on a rough sea.",
         he="לכן הצפה נראית כאזור שחור במקום שבו היה שדה בהיר, גם בלילה סוער. וכתם נפט מרסן את הגלים, ונראה כהה על ים מחוספס.",
         say="לכן הצפה נִרְאֵית כאזור שחור במקום שבו היה שדה בהיר, גם בלילה סוער. וכתם נפט מרסן את הגלים, וְנִרְאֶה כהה על ים מחוספס.",
         cues=dict(en=["flood", "stormy", "oil"], he=["הצפה", "סוער", "נפט"])),
    dict(id="e4", en="Smooth and rough are relative to the wavelength: a plowed field is darker in L band, at twenty-four centimeters, than in C. In a forest, the wave scatters again and again: volume scattering.",
         he="חלק ומחוספס נמדדים ביחס לאורך הגל: שדה חרוש כהה יותר בתחום L, בגל של 24 ס״מ, מאשר ב-C. וביער הגל מתפזר שוב ושוב: פיזור בנפח.",
         say="חלק ומחוספס נמדדים ביחס לאורך הגל: שדה חרוש כהה יותר בתחום אֶל, בגל של עשרים וארבעה סנטימטרים, מאשר בְּסִי. וביער הגל מתפזר שוב ושוב: פיזור בנפח.",
         cues=dict(en=["relative", "twenty-four", "forest", "volume"], he=["ביחס", "וארבעה", "וביער", "בנפח"])),
    dict(id="e5", en="Wet ground returns more, so fields brighten after rain. And in a city, a wall and the ground form a corner, like the corner reflector: a double bounce, straight back. That's why cities shine.",
         he="קרקע רטובה מחזירה יותר, ולכן שדות מבהירים אחרי גשם. ובעיר, קיר והקרקע לידו יוצרים פינה, כמו המחזיר הפינתי: החזרה כפולה, ישר בחזרה. לכן ערים בוהקות.",
         say="קרקע רטובה מחזירה יותר, ולכן שדות מבהירים אחרי גשם. ובעיר, קיר והקרקע לידו יוצרים פינה, כמו המחזיר הפינתי: הַחְזָרָה כפולה, ישר בחזרה. לכן ערים בוהקות.",
         cues=dict(en=["Wet", "corner", "double", "shine"], he=["רטובה", "פינה", "כפולה", "בוהקות"]), hold=0.4),
    # ---- F · Speckle and multiple looks
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Up close, an even field is mottled: speckle. Each cell holds many scatterers whose echoes arrive in different phases, adding or canceling. Move one by a millimeter, and the brightness jumps.",
         he="מקרוב, שדה אחיד מנומר: זו גרעיניות. בכל תא מפזרים רבים, וההדים שלהם מגיעים בפאזות שונות, מחזקים או מבטלים. מפזר אחד זז מילימטר, והבהירות קופצת.",
         say="מקרוב, שדה אחיד מנומר: זו גרעיניות. בכל תא מפזרים רבים, וההדים שלהם מגיעים בְּפָאזוֹת שונות, מחזקים או מבטלים. מפזר אחד זז מילימטר, והבהירות קופצת.",
         cues=dict(en=["mottled", "speckle", "phases", "jumps"], he=["מנומר", "גרעיניות", "בפאזות", "קופצת"])),
    dict(id="f2", en="The fix is averaging: split the synthetic aperture into several looks and average. Four looks halve the jumps, sixteen quarter them, but the pixel grows sixteen times. The rule: the square root of the number of looks.",
         he="הפתרון הוא מיצוע: מחלקים את המפתח הסינתטי לכמה מבטים וממצעים. 4 מבטים מקטינים את הקפיצות לחצי, ו-16 לרבע, אבל הפיקסל גדל פי 16. הכלל: לפי השורש של מספר המבטים.",
         say="הפתרון הוא מיצוע: מחלקים את הַמִּפְתָּח הַסִּינְתֶּטִי לכמה מבטים וממצעים. ארבעה מבטים מקטינים את הקפיצות לחצי, ושישה עשר לרבע, אבל הפיקסל גדל פי שישה עשר. הכלל: לפי השורש של מִסְפַּר המבטים.",
         cues=dict(en=["averaging", "Four", "sixteen", "root"], he=["מיצוע", "ארבעה", "ושישה", "השורש"]), hold=0.5),
    # ---- G · Three things to take away; the next topic
    dict(id="T6", dur=0.6),
    dict(id="g1", en="Three things to take away. One: the image is ordered by distance, so peaks lean toward the radar, front slopes squeeze and shine, and steep back slopes are black.",
         he="שלושה דברים לקחת מהנושא. אחד: התמונה מסודרת לפי מרחק. לכן פסגות נוטות אל המכ״ם, מדרונות קדמיים נדחסים ובוהקים, ומדרונות תלולים מאחור שחורים.",
         say="שלושה דברים לקחת מהנושא. אחד: התמונה מסודרת לפי מרחק. לכן פסגות נוטות אֶל הַמַּכָּם, מדרונות קדמיים נדחסים ובוהקים, ומדרונות תלולים מאחור שחורים.",
         cues=dict(en=["One", "lean", "black"], he=["אחד", "נוטות", "שחורים"])),
    dict(id="g2", en="Two: brightness is how much wave came back. Smooth is black; rough ground, forest and corners shine; moisture brightens.",
         he="שניים: בהירות היא כמה מהגל חזר. חלק הוא שחור; קרקע מחוספסת, יער ופינות בוהקים; לחות מבהירה.",
         cues=dict(en=["Two", "Smooth", "moisture"], he=["שניים", "חלק", "לחות"])),
    dict(id="g3", en="Three: speckle comes from many scatterers in one cell. Averaging looks smooths it, at the cost of bigger pixels.",
         he="שלושה: גרעיניות נוצרת ממפזרים רבים בתא אחד. מיצוע מבטים מחליק אותה, במחיר פיקסל גדול יותר.",
         cues=dict(en=["Three", "speckle", "bigger"], he=["שלושה", "גרעיניות", "גדול"]), hold=0.5),
    dict(id="g4", en="Next topic: two more properties of the returning wave. The direction it vibrates in, and its phase, which measures millimeters from orbit.",
         he="בנושא הבא: עוד שתי תכונות של הגל החוזר. הכיוון שבו הוא מתנודד, והפאזה שלו, שמודדת מילימטרים ממסלול.",
         say="בנושא הבא: עוד שתי תכונות של הגל החוזר. הכיוון שבו הוא מתנודד, וְהַפָאזָה שלו, שמודדת מילימטרים ממסלול.",
         cues=dict(en=["Next", "vibrates", "phase", "millimeters"], he=["הבא", "מתנודד", "והפאזה", "מילימטרים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "b1", "b2"],
           "B": ["b3", "c1", "c2", "c3", "d1"],
           "C": ["d2", "d3", "e1", "e2"],
           "D": ["e3", "e4", "e5", "f1"],
           "E": ["f2", "g1", "g2", "g3", "g4"]},
    "he": {"A": ["s1", "a1", "a2", "b1", "b2"],
           "B": ["b3", "c1", "c2", "c3", "d1"],
           "C": ["d2", "d3", "e1", "e2"],
           "D": ["e3", "e4", "e5", "f1"],
           "E": ["f2", "g1", "g2", "g3", "g4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("s1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("s1", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("s1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("a1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("a1", "נִרְאֵית", "homograph: nir'et (looks, f.) vs nir'it", "nir'et"),
    ("a1", "דּוֹפְּלֶר", "foreign name: Doppler", "dopler"),
    ("a1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("a1", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("a2", "לַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "la-makam"),
    ("b1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("b2", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("b2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("b3", "בְּמַעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "be-ma'avar"),
    ("b3", "בַּמַּעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "ba-ma'avar"),
    ("c1", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("c1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("c1", "לַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "la-makam"),
    ("d1", "הֲטָלָה", "technical term: hatala (layover); the bare word can be read hatla", "hatala"),
    ("d2", "בַּהֲטָלָה", "technical term: hatala (layover); the bare word can be read hatla", "ba-hatala"),
    ("d2", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("d2", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("d3", "וַהֲטָלָה", "technical term: hatala (layover); the bare word can be read hatla", "va-hatala"),
    ("d3", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("e2", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, looks)", "mar'a"),
    ("e2", "מֵהַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "me-ha-makam"),
    ("e2", "בְּגוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "be-govah"),
    ("e2", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("e3", "נִרְאֵית", "homograph: nir'et (looks, f.) vs nir'it", "nir'et"),
    ("e3", "וְנִרְאֶה", "homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see)", "ve-nir'e"),
    ("e4", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("e4", "בְּסִי", "an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record)", "be-si"),
    ("e5", "הַחְזָרָה", "homograph: hachzara (a return, a bounce) vs hechzira (she returned)", "hachzara"),
    ("f1", "בְּפָאזוֹת", "loanword plural: fazot (phases), with f", "be-fazot"),
    ("f2", "הַמִּפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "ha-miftach"),
    ("f2", "הַסִּינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "ha-sinteti"),
    ("f2", "מִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells)", "mispar"),
    ("g1", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("g1", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("g4", "וְהַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ve-ha-faza"),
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
