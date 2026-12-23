"""Apollo chapter 13, topic 6 summary video, "Mission planning and the mission chain" (2026-12-22): the narration, one
row per change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the five parts of topic 6 in order (planning an image: requests, opportunities
and constraints; priorities and conflicts; from command to image: upload, imaging, storage and download; from bits to
product: processing, archive and distribution; the whole chain), corrects two ideas (that an image comes down the
moment it is taken; that processing is the slow part of the chain), works the chapter's examples with real numbers
(imaging opportunities over the Po Valley, one pass and nine requests, the chain demo in hours), and ends with three
takeaways and a bridge to the chapter summary.

Single source of truth for build_timeline.py (run it with --video ch13_t6; paths in videos.json). Row format as in
ch05_t3_script.py:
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
Numbers follow topic 6 of the chapter (content/topic-06.html, sims/topic-06.js, plan/01-sources.md f1, f22-f24,
f42-f47): a request names an area, a window, a resolution and a cloud limit; the Po Valley at 45 degrees north; an
imaging opportunity is a pass close enough, with the target in the swath, in daylight and unblocked; Sentinel-2 imaging
straight down sees the fields three times a month (10-day repeat), with a half chance of cloud about 1.5 usable images;
northern Norway at 70 degrees: 12 (on screen only); rolling up to 15 degrees, 9 days of 30; 30 degrees, 21; 45 degrees, every day; the
price is a bigger ground pixel; clouds (radar sees through), light (the 10:30 descending passes), memory and energy; a
two-minute pass with nine requests at 1.5 degrees a second: five fit, all three high-priority ones by priority, one of
them lost in pass order; twice as fast six, a slow satellite three; Sentinel-2 takes no requests; time-tagged commands
(open the camera for eight seconds), clocks on UTC or GPS time; the plan goes up in S band after a telemetry check; the
image waits in memory until the next pass and comes down in X band at 560 Mbit/s; with a polar station the wait is under
an hour on average, without one up to several hours; a geostationary relay or a customer's direct receiving station
shortens it; processing levels L0, L1A/L1B, L1C (100 by 100 km tiles, top-of-atmosphere reflectance), L2A (surface
reflectance); a tenth of a degree of pointing error moves a pixel about 1.4 km from 786 km; Sentinel-2 products are free
on a Copernicus portal; Copernicus EMS gives a first report about 4 hours after activation and can pre-task up to 48
hours ahead; the International Charter (active since 2000, one point open at any hour: on screen only) joins 17
agencies and operators, 1,000th activation in November 2025; the chain demo: next pass after 20 hours, image to the customer after
about 25.5 hours, processing 1.5 hours; without the polar station about 5.5 hours more; with an immediate pass under 6
hours; from the archive about 2 hours, only for what was already imaged.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic six in brief: from a request to an image on the screen, and where the time goes.",
         he="סיכום הנושא השישי: מבקשה ועד תמונה על המסך, ואיפה הולך הזמן.",
         hold=0.3),
    # ---- A · Planning an image: requests, opportunities, constraints
    dict(id="T1", dur=0.6),
    dict(id="a1", en="Farmers in Italy's Po Valley, forty-five degrees north, want an image of their fields this month: area, window, resolution, cloud limit.",
         he="חקלאים בעמק הפו, בקו רוחב 45, מבקשים תמונה של השדות בחודש הקרוב: אזור, פרק זמן, רזולוציה, וכמה עננים מותר.",
         say="חקלאים בעמק הַפּוֹ, בקו רוחב ארבעים וחמש, מבקשים תמונה של השדות בחודש הקרוב: אזור, פרק זמן, רזולוציה, וכמה עננים מותר.",
         cues=dict(en=["Po", "area", "cloud"], he=["הפו", "אזור", "עננים"])),
    dict(id="a2", en="First question: when is imaging possible at all? A pass close enough, the target in the swath, in daylight: an imaging opportunity.",
         he="השאלה הראשונה: מתי אפשר לצלם בכלל? יעף קרוב מספיק, המטרה ברוחב הפס, ביום: זו הזדמנות צילום.",
         say="השאלה הראשונה: מתי אפשר לצלם בכלל? יַעַף קרוב מספיק, המטרה ברוחב הפס, ביום: זו הזדמנות צילום.",
         cues=dict(en=["possible", "opportunity"], he=["בכלל", "הזדמנות"])),
    dict(id="a3", en="Sentinel-2, looking straight down: three opportunities a month, one every ten days. With fifty percent cloud, about one and a half usable images.",
         he="סנטינל 2, שמצלם רק אנכית: שלוש הזדמנויות בחודש, פעם בעשרה ימים. עם סיכוי של חצי לעננים, כתמונה וחצי שימושיות.",
         say="סֶנְטִינֶל שתיים, שמצלם רק אנכית: שלוש הזדמנויות בחודש, פעם בעשרה ימים. עם סיכוי של חצי לעננים, כתמונה וחצי שימושיות.",
         cues=dict(en=["three", "cloud"], he=["שלוש", "לעננים"])),
    dict(id="a4", en="An agile satellite rolls sideways. Fifteen degrees: nine days of thirty. Thirty: twenty-one. Forty-five: every day. The price: a bigger ground pixel.",
         he="לוויין זריז מטה את עצמו הצידה. עד 15 מעלות: 9 ימים מתוך 30. עד 30: 21. עד 45: כל יום. המחיר: פיקסל גדול יותר על הקרקע.",
         say="לוויין זריז מַטֶּה את עצמו הצידה. עד חמש עשרה מעלות: תשעה ימים מתוך שלושים. עד שלושים: עשרים ואחד. עד ארבעים וחמש: כל יום. המחיר: פיקסל גדול יותר על הקרקע.",
         cues=dict(en=["Fifteen", "Thirty", "pixel"], he=["חמש", 15, "פיקסל"])),
    dict(id="a5", en="Plus clouds, which only radar sees through; light, so only the ten-thirty morning passes count; and memory and energy.",
         he="ועוד אילוצים: עננים, שרק מכ\"ם רואה דרכם; אור, ולכן רק המעברים של 10:30 בבוקר; זיכרון ואנרגיה.",
         say="ועוד אילוצים: עננים, שרק מַכָּ\"ם רוֹאֶה דרכם; אור, ולכן רק המעברים של עשר וחצי בבוקר; זיכרון ואנרגיה.",
         cues=dict(en=["clouds", "light", "memory"], he=["עננים", "אור", "זיכרון"]), hold=0.4),
    # ---- B · Priorities and conflicts
    dict(id="T2", dur=0.6),
    dict(id="b1", en="A pass usually meets many requests, and between shots the satellite turns and settles. Two minutes, nine requests, one and a half degrees a second: five fit, all three important ones included.",
         he="ביעף יש בדרך כלל הרבה בקשות, ובין צילום לצילום הלוויין מסתובב ומתייצב. שתי דקות, תשע בקשות, 1.5 מעלות בשנייה: נכנסות חמש, ושלוש החשובות ביניהן.",
         say="בְּיַעַף יש בדרך כלל הרבה בקשות, ובין צילום לצילום הלוויין מסתובב ומתייצב. שתי דקות, תשע בקשות, אחת וחצי מעלות בשנייה: נכנסות חמש, ושלוש החשובות ביניהן.",
         cues=dict(en=["many", "turns", "nine", "five"], he=["בקשות", "מסתובב", "תשע", "חמש"])),
    dict(id="b2", en="Fill in pass order: five again, but an important one drops out. Twice as fast: six. Slow: three.",
         he="מילוי לפי הסדר ביעף: שוב חמש, אבל מטרה חשובה יוצאת. פי שניים מהר: שש. איטי: שלוש.",
         say="מילוי לפי הסדר בַּיַּעַף: שוב חמש, אבל מטרה חשובה יוצאת. פִּי שניים מהר: שש. איטי: שלוש.",
         cues=dict(en=["order", "Twice", "Slow"], he=["הסדר", "פי", "איטי"])),
    dict(id="b3", en="That is mission planning: the most important first, updated daily with the cloud forecast. Sentinel-2 takes no requests: it images all land on a fixed plan.",
         he="זה תכנון משימה: החשוב קודם, ועדכון כל יום לפי תחזית העננים. סנטינל 2 לא מקבל בקשות: הוא מצלם כל יבשה לפי תכנית קבועה.",
         say="זה תכנון משימה: החשוב קודם, ועדכון כל יום לפי תחזית העננים. סֶנְטִינֶל שתיים לא מקבל בקשות: הוא מצלם כל יבשה לפי תָּכְנִית קבועה.",
         cues=dict(en=["planning", "forecast", "Sentinel-2"], he=["תכנון", "תחזית", "סנטינל"]), hold=0.4),
    # ---- C · From command to image: upload, imaging, storage, download
    dict(id="T3", dur=0.6),
    dict(id="c1", en="The plan becomes time-tagged commands: at this time, turn; open the camera for eight seconds; transmit over a station. Clocks keep UTC or GPS time.",
         he="התכנית הופכת לפקודות מתוזמנות: בשעה כזאת להסתובב, לפתוח את המצלמה לשמונה שניות, לשדר מעל תחנה. השעונים על UTC או זמן GPS.",
         say="הַתָּכְנִית הופכת לפקודות מְתוּזְמָנוֹת: בשעה כזאת להסתובב, לפתוח את המצלמה לשמונה שניות, לשדר מעל תחנה. השעונים על יוּ טִי סִי או זמן ג׳י פִּי אֶס.",
         cues=dict(en=["time-tagged", "camera", "UTC"], he=["מתוזמנות", "המצלמה", "יו"])),
    dict(id="c2", en="They go up in S band during a pass, after telemetry shows all is well. Then the satellite works alone: turns, images, compresses, stores.",
         he="הן עולות בחליפה, בתחום S, אחרי שהטלמטריה מראה שהכול תקין. מכאן הלוויין לבד: מסתובב, מצלם, דוחס ושומר.",
         say="הן עולות בַּחֲלִיפָה, בתחום אֶס, אחרי שֶׁהַטֶּלֶמֶטְרִיָּה מראה שהכול תקין. מכאן הלוויין לבד: מסתובב, מצלם, דוחס ושומר.",
         cues=dict(en=["S", "telemetry", "alone"], he=["אס", "שהטלמטריה", "לבד"])),
    dict(id="c3", en="A common mistake: the image is not sent as it is taken. Usually no station is in range, so it waits in memory for the next pass, then goes down in X band: five hundred sixty megabits a second.",
         he="טעות נפוצה: התמונה לא יורדת ברגע הצילום. לרוב אין תחנה בטווח, אז היא מחכה בזיכרון לחליפה הבאה, ויורדת בתחום X ב-560 מגה-ביט בשנייה.",
         say="טעות נפוצה: התמונה לא יורדת ברגע הצילום. לרוב אין תחנה בטווח, אז היא מחכה בזיכרון לַחֲלִיפָה הבאה, ויורדת בתחום אֶקְס בחמש מאות ושישים מגה-ביט בשנייה.",
         cues=dict(en=["mistake", "memory", "X"], he=["טעות", "בזיכרון", "אקס"])),
    dict(id="c4", en="With a polar station the wait averages under an hour; without one, hours. A geostationary relay or a customer's station cuts it to almost nothing.",
         he="עם תחנה קוטבית ההמתנה קצרה משעה בממוצע; בלעדיה, שעות. ממסר גאוסטציונרי או תחנת קליטה של לקוח מקצרים אותה כמעט לאפס.",
         say="עם תחנה קוֹטְבִּית ההמתנה קצרה משעה בממוצע; בלעדיה, שעות. מִמְסָר גֵּאוֹסְטַצְיוֹנָרִי או תחנת קליטה של לקוח מקצרים אותה כמעט לאפס.",
         cues=dict(en=["polar", "relay", "customer's"], he=["קוטבית", "ממסר", "קליטה"]), hold=0.4),
    # ---- D · From bits to product: processing, archive, distribution
    dict(id="T4", dur=0.6),
    dict(id="d1", en="On the ground, the receiver decodes, corrects errors and unpacks the CCSDS packets. Then come processing levels.",
         he="בקרקע המקלט מפענח, מתקן שגיאות ומפרק את מנות ה-CCSDS. משם, רמות עיבוד.",
         say="בקרקע הַמַּקְלֵט מפענח, מְתַקֵּן שגיאות ומפרק את מנות הַסִּי סִי אֶס דִּי אֶס. מִשָּׁם, רמות עיבוד.",
         cues=dict(en=["CCSDS", "levels"], he=["מנות", "רמות"])),
    dict(id="d2", en="L zero: raw and compressed. L one A and B: calibrated. L one C: each pixel on the map, top of atmosphere, in hundred-kilometer tiles. L two A: atmosphere corrected, the ground itself, what a farmer compares.",
         he="L0: גולמי ודחוס. L1A ו-L1B: מכוילים. L1C: כל פיקסל במקומו על המפה, בראש האטמוספרה, באריחים של 100 ק\"מ. L2A: אחרי תיקון אטמוספרי, הקרקע עצמה, מה שהחקלאי משווה.",
         say="אֶל אֶפֶס: גולמי ודחוס. אֶל אחת אֵיי וְאֶל אחת בִּי: מְכוּיָּלִים. אֶל אחת סִי: כל פיקסל במקומו על המפה, בראש הָאַטְמוֹסְפֵרָה, באריחים של מאה קילומטר. אֶל שתיים אֵיי: אחרי תיקון אַטְמוֹסְפֵרִי, הקרקע עצמה, מה שהחקלאי משווה.",
         cues=dict(en=["zero", "calibrated", "map", "two"], he=["אפס", "מכוילים", "המפה", "שתיים"])),
    dict(id="d3", en="To place a pixel: position from GNSS, pointing from the star tracker. A tenth of a degree off moves it about one point four kilometers.",
         he="כדי למקם פיקסל: מיקום מ-GNSS, הכוון מעוקב הכוכבים. עשירית מעלה של טעות מזיזה אותו בכ-1.4 ק\"מ.",
         say="כדי למקם פיקסל: מיקום מג׳י אֶן אֶס אֶס, הֶכְוֶון מעוקב הכוכבים. עשירית מעלה של טעות מזיזה אותו בכאחד נקודה ארבע קילומטר.",
         cues=dict(en=["GNSS", "star", "tenth"], he=["מג׳י", "הכוכבים", "עשירית"])),
    dict(id="d4", en="Products are archived with a catalogue. Sentinel-2 products are free on a Copernicus portal; a past image needs only a search.",
         he="המוצרים נשמרים בארכיון עם קטלוג. מוצרי סנטינל 2 חינם בפורטל של קופרניקוס, ותמונה מהעבר צריכה רק חיפוש.",
         say="המוצרים נשמרים בארכיון עם קטלוג. מוצרי סֶנְטִינֶל שתיים חינם בפורטל של קופרניקוס, ותמונה מהעבר צריכה רק חיפוש.",
         cues=dict(en=["archived", "free", "search"], he=["בארכיון", "חינם", "חיפוש"])),
    dict(id="d5", en="In a disaster the chain shortens: Copernicus emergency mapping gives a first report about four hours after activation, and can order images forty-eight hours ahead. The International Charter, seventeen agencies, reached its thousandth activation in November twenty twenty-five.",
         he="באסון השרשרת מתקצרת: מיפוי החירום של קופרניקוס נותן דיווח ראשון כ-4 שעות מההפעלה, ומזמין צילומים עד 48 שעות מראש. האמנה הבין-לאומית לאסונות, 17 סוכנויות, הופעלה בפעם ה-1,000 בנובמבר 2025.",
         say="באסון השרשרת מתקצרת: מיפוי החירום של קופרניקוס נותן דיווח ראשון כארבע שעות מההפעלה, ומזמין צילומים עד ארבעים ושמונה שעות מראש. האמנה הבין-לאומית לאסונות, שבע עשרה סוכנויות, הופעלה בפעם האלף בנובמבר אלפיים עשרים וחמש.",
         cues=dict(en=["disaster", "four", "forty-eight", "Charter"], he=["באסון", "כארבע", "ארבעים", "האמנה"]), hold=0.4),
    # ---- E · The whole chain
    dict(id="T5", dur=0.6),
    dict(id="e1", en="On one time line: in the demo the next pass comes after twenty hours, and the customer has the image after about twenty-five and a half. Processing: one and a half.",
         he="השרשרת כולה על ציר זמן אחד: בהדגמה היעף הבא מגיע אחרי 20 שעות, והתמונה אצל הלקוח אחרי כ-25 וחצי. העיבוד: שעה וחצי.",
         say="השרשרת כולה על ציר זמן אחד: בהדגמה הַיַּעַף הבא מגיע אחרי עשרים שעות, והתמונה אצל הלקוח אחרי כעשרים וחמש וחצי. העיבוד: שעה וחצי.",
         cues=dict(en=["line", "twenty", "customer", "Processing"], he=["ציר", "עשרים", "הלקוח", "העיבוד"])),
    dict(id="e2", en="No polar station: about five and a half hours more. A pass right away: under six hours. The archive: about two hours, but only for what was already imaged.",
         he="בלי תחנה קוטבית: עוד כחמש וחצי שעות. יעף מיד: פחות משש שעות. מהארכיון: כשעתיים, אבל רק ממה שכבר צולם.",
         say="בלי תחנה קוֹטְבִּית: עוד כחמש וחצי שעות. יַעַף מיד: פחות משש שעות. מהארכיון: כשעתיים, אבל רק ממה שכבר צולם.",
         cues=dict(en=["polar", "away", "archive"], he=["קוטבית", "מיד", "מהארכיון"])),
    dict(id="e3", en="Processing is not the slow link; waiting is, for an opportunity or a pass. So shorten the chain with more satellites, fast tilting, polar stations, relays and ordering ahead, not a faster computer.",
         he="העיבוד הוא לא החוליה האיטית; ההמתנה היא, להזדמנות או לחליפה. לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוטביות, ממסרים והזמנה מראש, לא במחשב מהיר יותר.",
         say="העיבוד הוא לא החוליה האיטית; ההמתנה היא, להזדמנות או לַחֲלִיפָה. לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוֹטְבִּיּוֹת, מִמְסָרִים והזמנה מראש, לא במחשב מהיר יותר.",
         cues=dict(en=["slow", "waiting", "satellites", "computer"], he=["האיטית", "ההמתנה", "לוויינים", "במחשב"]), hold=0.5),
    # ---- F · Three things to take away; the summary
    dict(id="T6", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a target is imaged only on a pass close enough, by day, without cloud; tilting adds chances but costs resolution.",
         he="שלושה דברים לקחת מהנושא. אחד: מצלמים מטרה רק ביעף קרוב מספיק, ביום ובלי עננים; הטיה מוסיפה הזדמנויות ועולה ברזולוציה.",
         say="שלושה דברים לקחת מהנושא. אחד: מצלמים מטרה רק בְּיַעַף קרוב מספיק, ביום ובלי עננים; הטיה מוסיפה הזדמנויות וְעוֹלָה ברזולוציה.",
         cues=dict(en=["One", "tilting"], he=["אחד", "הטיה"])),
    dict(id="f2", en="Two: planning chooses by priority and uploads time-tagged commands in a pass; the image comes down at the next pass.",
         he="שניים: התכנון בוחר לפי עדיפות ומעלה פקודות מתוזמנות בחליפה; התמונה יורדת רק בחליפה הבאה.",
         say="שניים: התכנון בוחר לפי עדיפות ומעלה פקודות מְתוּזְמָנוֹת בַּחֲלִיפָה; התמונה יורדת רק בַּחֲלִיפָה הבאה.",
         cues=dict(en=["Two", "image"], he=["שניים", "התמונה"])),
    dict(id="f3", en="Three: bits become products, L zero to L two A, and the slow link is the wait, not the processing.",
         he="שלושה: ביטים הופכים למוצרים, מ-L0 עד L2A, והחוליה האיטית היא ההמתנה, לא העיבוד.",
         say="שלושה: ביטים הופכים למוצרים, מֵאֶל אֶפֶס עד אֶל שתיים אֵיי, והחוליה האיטית היא ההמתנה, לא העיבוד.",
         cues=dict(en=["Three", "slow"], he=["שלושה", "האיטית"]), hold=0.5),
    dict(id="f4", en="That was the last topic. In the summary: one request from start to finish, with the whole course in it.",
         he="זה היה הנושא האחרון. בסיכום: בקשת צילום אחת מתחילתה ועד סופה, והקורס כולו בתוכה.",
         cues=dict(en=["last", "summary", "course"], he=["האחרון", "בסיכום", "והקורס"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet


TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "c1", "c2", "c3", "c4"],
           "C": ["d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2", "e3"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "c1", "c2", "c3", "c4"],
           "C": ["d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2", "e3"],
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
    ("a1", "הַפּוֹ", "place name: ha-Po (the Po river and valley)", "ha-Po"),
    ("a2", "יַעַף", "course term: yaaf (a pass over a target, a flyby); the bare word is rare and can be misread", "yaaf"),
    ("a3", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("a4", "מַטֶּה", "homograph: mate (tilts) vs mate (headquarters, a staff) vs mata (down)", "mate"),
    ("a5", "מַכָּ\"ם", "acronym read as a word: makam (radar)", "makam"),
    ("a5", "רוֹאֶה", "gender homograph: ro'e (sees; masculine) vs ro'a", "ro'e"),
    ("b1", "בְּיַעַף", "course term: be-yaaf (on a pass over the target)", "be-yaaf"),
    ("b2", "בַּיַּעַף", "course term: ba-yaaf (on the pass)", "ba-yaaf"),
    ("b2", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("b3", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("b3", "תָּכְנִית", "homograph: tochnit (a plan, program) vs tachnit", "tochnit"),
    ("c1", "הַתָּכְנִית", "homograph: tochnit (a plan) vs tachnit", "ha-tochnit"),
    ("c1", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("c1", "יוּ", "letter name (U), in UTC", "yu"),
    ("c1", "טִי", "letter name (T)", "ti"),
    ("c1", "סִי", "letter name (C)", "si"),
    ("c1", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c1", "אֶס", "letter name (S): the S band", "es"),
    ("c2", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("c2", "אֶס", "letter name (S): the S band", "es"),
    ("c2", "שֶׁהַטֶּלֶמֶטְרִיָּה", "technical term: she-ha-telemetriya (that the telemetry)", "she-ha-telemetriya"),
    ("c3", "לַחֲלִיפָה", "course term: la-chalifa (for a pass over a station); the bare word reads as a suit", "la-chalifa"),
    ("c3", "אֶקְס", "letter name (X): the X band", "eks"),
    ("c4", "קוֹטְבִּית", "technical term: kotbit (polar, feminine)", "kotbit"),
    ("c4", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("c4", "גֵּאוֹסְטַצְיוֹנָרִי", "loanword (geostationary)", "ge'ostatsyonari"),
    ("d1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d1", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("d1", "הַסִּי", "letter name with the article: ha-si (the C of CCSDS)", "ha-si"),
    ("d1", "סִי", "letter name (C)", "si"),
    ("d1", "אֶס", "letter name (S): the S band", "es"),
    ("d1", "דִּי", "letter name (D)", "di"),
    ("d1", "אֶס", "letter name (S): the S band", "es"),
    ("d1", "מִשָּׁם", "homograph: mi-sham (from there) vs mi-shem (from a name)", "mi-sham"),
    ("d2", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("d2", "אֶפֶס", "short word: efes (zero), in N zero", "efes"),
    ("d2", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("d2", "אֵיי", "letter name (A), in Ka band", "ey"),
    ("d2", "וְאֶל", "letter name with and: ve-el (and L)", "ve-el"),
    ("d2", "בִּי", "letter name (B)", "bi"),
    ("d2", "מְכוּיָּלִים", "technical term: mechuyalim (calibrated)", "mechuyalim"),
    ("d2", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("d2", "סִי", "letter name (C)", "si"),
    ("d2", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("d2", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("d2", "אֵיי", "letter name (A), in Ka band", "ey"),
    ("d2", "אַטְמוֹסְפֵרִי", "loanword: atmosferi (atmospheric)", "atmosferi"),
    ("d3", "אֶן", "letter name (N)", "en"),
    ("d3", "אֶס", "letter name (S): the S band", "es"),
    ("d3", "אֶס", "letter name (S): the S band", "es"),
    ("d3", "הֶכְוֶון", "technical term: hechven (attitude); the bare word can be read as other forms of kivun", "hechven"),
    ("d4", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("e1", "הַיַּעַף", "course term: ha-yaaf (the pass over the target)", "ha-yaaf"),
    ("e2", "קוֹטְבִּית", "technical term: kotbit (polar, feminine)", "kotbit"),
    ("e2", "יַעַף", "course term: yaaf (a pass over a target, a flyby); the bare word is rare and can be misread", "yaaf"),
    ("e3", "לַחֲלִיפָה", "course term: la-chalifa (for a pass over a station); the bare word reads as a suit", "la-chalifa"),
    ("e3", "קוֹטְבִּיּוֹת", "technical term: kotbiyot (polar, plural)", "kotbiyot"),
    ("e3", "מִמְסָרִים", "technical term: mimsarim (relays)", "mimsarim"),
    ("f1", "בְּיַעַף", "course term: be-yaaf (on a pass over the target)", "be-yaaf"),
    ("f1", "וְעוֹלָה", "homograph: ve-ola (and costs) vs ve-ole (and rises, masculine)", "ve-ola"),
    ("f2", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("f2", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("f2", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("f3", "מֵאֶל", "letter name with from: me-el (from L)", "me-el"),
    ("f3", "אֶפֶס", "short word: efes (zero), in N zero", "efes"),
    ("f3", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("f3", "אֵיי", "letter name (A), in Ka band", "ey"),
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
