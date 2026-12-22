"""Apollo chapter 13, topic 3 summary video, "Tracking" (2026-12-22): the narration, one row per change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the five parts of topic 3 in order (azimuth and elevation; the zenith pass and
the keyhole; program track and autotrack; Doppler on reception; a geostationary satellite and a dish that does not
move), corrects the idea that the pass straight overhead is the easy one, gives the pointing-loss rule with every
symbol, works the pointing error of a TLE on three dishes with real numbers, and ends with three takeaways and a
bridge to the link budget.

Single source of truth for build_timeline.py (run it with --video ch13_t3; paths in videos.json). Row format as in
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
Numbers follow topic 3 of the chapter (content/topic-03.html, sims/topic-03.js, sims/00-shared.js): a 7.5 m X-band
dish has a beam of a third of a degree, narrower than the Moon; a satellite at 786 km crosses the sky in under 13 min;
azimuth from north clockwise (east 90, south 180, west 270); in a pass peaking at 40 degrees the azimuth turns under
half a degree a second; the dish waits at the rising azimuth a minute or two before the pass; at a peak of 87 degrees
the dish must turn about 10 degrees a second, at 89 degrees about 30, and through the zenith the azimuth jumps 180
degrees; the keyhole is wider for a lower satellite; three fixes (lose seconds, a third axis, an X-Y mount); a TLE is
about 1 km off on its day and grows 1 to 3 km a day; 1 km at 1,000 km is 0.06 degrees; a 2.4 m S-band dish has a beam
of almost 4 degrees; on the 7.5 m X-band dish 3 km cost 3 dB; at Ka band (beam a tenth of a degree) 1 km costs more
than 3 dB; pointing loss about 12 (e / theta)^2 dB, half a beamwidth costs 3 dB; autotrack and program track together;
Doppler: up to 6.6 km/s along the line of sight, up
to 179 kHz each way in X band and about 50 kHz in S band, fastest mid-pass, about 1.7 kHz a second on a zenith pass;
uplink pre-compensation; Doppler measurements are the Tracking of TT&C; a geostationary dish points once and corrects
only for the small figure eight.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three in brief: how do you point a narrow dish at a satellite racing across the sky at seven kilometers a second?",
         he="סיכום הנושא השלישי: איך מכוונים צלחת צרה אל לוויין שחולף בשמיים במהירות 7 ק״מ בשנייה?",
         say="סיכום הנושא השלישי: איך מְכַוְּונִים צַלַּחַת צרה אֶל לוויין שחולף בשמיים במהירות שבעה קילומטר בשנייה?",
         hold=0.3),
    dict(id="s2", en="The beam of a big X-band dish is a third of a degree, narrower than the Moon, and the satellite crosses the sky in under thirteen minutes.",
         he="האלומה של צלחת גדולה בתחום X רחבה כשליש מעלה, צרה מהירח, והלוויין חוצה את השמיים בפחות מ-13 דקות.",
         say="הָאֲלוּמָּה של צַלַּחַת גדולה בתחום אֶקְס רחבה כשליש מעלה, צרה מהירח, והלוויין חוֹצֶה את השמיים בפחות משלוש עשרה דקות.",
         cues=dict(en=["third", "Moon", "thirteen"], he=["כשליש", "מהירח", "משלוש"])),
    # ---- A · Azimuth and elevation
    dict(id="T1", dur=0.6),
    dict(id="a1", en="Pointing takes two angles: elevation above the horizon, and azimuth along it, from north, clockwise.",
         he="כדי לכוון צריך שתי זוויות: הגבהה מעל האופק, ואזימוט לאורכו, מהצפון בכיוון השעון.",
         say="כדי לְכַוֵּון צריך שתי זוויות: הַגְבָּהָה מעל האופק, וְאָזִימוּט לאורכו, מהצפון בכיוון השעון.",
         cues=dict(en=["two", "elevation", "azimuth", "north"], he=["שתי", "הגבהה", "ואזימוט", "מהצפון"])),
    dict(id="a2", en="Most dishes turn on exactly these two axes.",
         he="רוב הצלחות מסתובבות בדיוק על שני הצירים האלה.",
         say="רוב הַצַּלָּחוֹת מסתובבות בדיוק על שְׁנֵי הצירים האלה.",
         cues=dict(en=["axes"], he=["הצירים"])),
    dict(id="a3", en="In a pass that peaks at forty degrees, both angles change slowly: the azimuth turns under half a degree a second. Any motor can do that.",
         he="בחליפה עם שיא של 40 מעלות שתי הזוויות משתנות לאט: האזימוט מסתובב בפחות מחצי מעלה בשנייה. כל מנוע עומד בזה.",
         say="בַּחֲלִיפָה עם שיא של ארבעים מעלות שתי הזוויות משתנות לאט: הָאָזִימוּט מסתובב בפחות מחצי מעלה בשנייה. כל מנוע עומד בזה.",
         cues=dict(en=["forty", "half", "motor"], he=["ארבעים", "מחצי", "מנוע"])),
    dict(id="a4", en="And from the pass schedule, the dish is already waiting at the right azimuth before the satellite appears.",
         he="ולפי לוח החליפות, הצלחת מחכה באזימוט הנכון עוד לפני שהלוויין מופיע.",
         say="ולפי לוח הַחֲלִיפוֹת, הַצַּלַּחַת מחכה בָּאָזִימוּט הנכון עוד לפני שהלוויין מופיע.",
         cues=dict(en=["schedule", "waiting"], he=["לוח", "מחכה"]), hold=0.3),
    # ---- B · The zenith pass and the keyhole
    dict(id="T2", dur=0.6),
    dict(id="b1", en="The best pass for the link goes straight overhead: short range, thin air. It is also the hardest to track.",
         he="החליפה הטובה ביותר לקישור עוברת ממש מעל הראש: טווח קצר, אטמוספרה דקה. והיא גם הקשה ביותר למעקב.",
         say="הַחֲלִיפָה הטובה ביותר לקישור עוברת ממש מעל הראש: טווח קצר, אַטְמוֹסְפֵרָה דקה. והיא גם הקשה ביותר לְמַעֲקָב.",
         cues=dict(en=["overhead", "hardest"], he=["הראש", "הקשה"])),
    dict(id="b2", en="At an eighty-seven-degree peak, the dish must turn about ten degrees a second mid-pass; at eighty-nine, thirty. Through the zenith, the azimuth jumps one-eighty at once.",
         he="בשיא של 87 מעלות, באמצע החליפה הצלחת צריכה להסתובב כעשר מעלות בשנייה. ב-89, שלושים. ובדיוק דרך הזניט, האזימוט קופץ ב-180 ברגע אחד.",
         say="בשיא של שמונים ושבע מעלות, באמצע הַחֲלִיפָה הַצַּלַּחַת צריכה להסתובב כעשר מעלות בשנייה. בשמונים ותשע, שלושים. ובדיוק דרך הַזֵּנִיט, הָאָזִימוּט קופץ במאה ושמונים ברגע אחד.",
         cues=dict(en=["eighty-seven-degree", "ten", "eighty-nine", "zenith"], he=["שמונים", "כעשר", "בשמונים", "הזניט"])),
    dict(id="b3", en="A dish of several tons can't turn that fast. The area near the zenith where the azimuth motor falls behind is the keyhole. The lower the satellite, the wider it gets.",
         he="צלחת של כמה טונות לא מסתובבת כך. האזור ליד הזניט, שבו מנוע האזימוט לא עומד בקצב, נקרא בור המנעול. ככל שהלוויין נמוך יותר, הוא רחב יותר.",
         say="צַלַּחַת של כמה טונות לא מסתובבת כך. האזור ליד הַזֵּנִיט, שבו מנוע הָאָזִימוּט לא עומד בקצב, נקרא בּוֹר המנעול. ככל שהלוויין נמוך יותר, הוא רחב יותר.",
         cues=dict(en=["tons", "keyhole", "lower"], he=["טונות", "בור", "נמוך"])),
    dict(id="b4", en="The fixes: lose a few seconds, add a third axis, or use an X-Y mount, which moves the keyhole to the horizon.",
         he="הפתרונות: לוותר על כמה שניות, להוסיף ציר שלישי, או צלחת X-Y שמעבירה את בור המנעול לאופק.",
         say="הפתרונות: לוותר על כמה שניות, להוסיף ציר שלישי, או צַלַּחַת אֶקְס וַויי שמעבירה את בּוֹר המנעול לאופק.",
         cues=dict(en=["seconds", "third", "horizon"], he=["שניות", "שלישי", "לאופק"]), hold=0.4),
    # ---- C · Program track and autotrack
    dict(id="T3", dur=0.6),
    dict(id="c1", en="Where to point? Program track: azimuth and elevation for every second, computed in advance from the orbit.",
         he="לאן לכוון? מעקב לפי תכנית: אזימוט והגבהה לכל שנייה, שחושבו מראש מהמסלול.",
         say="לאן לְכַוֵּון? מַעֲקָב לפי תָּכְנִית: אָזִימוּט וְהַגְבָּהָה לכל שנייה, שחושבו מראש מהמסלול.",
         cues=dict(en=["Program", "advance"], he=["מעקב", "מראש"])),
    dict(id="c2", en="With a TLE, the error is about a kilometer on day one, growing one to three kilometers a day. One kilometer at a thousand is point zero six degrees.",
         he="ב-TLE השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום. קילומטר במרחק 1,000 ק״מ הוא 0.06 מעלות.",
         say="בְּטִי אֶל אִי השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום. קילומטר במרחק אלף קילומטר הוא אפס נקודה אפס שש מעלות.",
         cues=dict(en=["TLE", "growing", "point"], he=["בטי", "וגדלה", "אפס"])),
    dict(id="c3", en="Is that a lot? A two-point-four-meter S-band dish, with a beam of almost four degrees, doesn't mind.",
         he="האם זה הרבה? לצלחת של 2.4 מטר בתחום S, עם אלומה של כמעט 4 מעלות, זה לא משנה.",
         say="האם זה הרבה? לְצַלַּחַת של שתיים נקודה ארבע מטר בתחום אֶס, עם אֲלוּמָּה של כמעט ארבע מעלות, זה לא משנה.",
         cues=dict(en=["two-point-four-meter", "four"], he=["שתיים", "ארבע"])),
    dict(id="c4", en="On the seven-and-a-half-meter X-band dish, three kilometers already cost half the signal, three decibels. At Ka band, with a beam a tenth of a degree wide, even one kilometer costs more than three.",
         he="בצלחת של 7.5 מטר בתחום X, שלושה קילומטרים כבר עולים חצי מהאות, 3 דציבל. בתחום Ka, עם אלומה של עשירית מעלה, גם קילומטר אחד עולה יותר מ-3 דציבל.",
         say="בְּצַלַּחַת של שבעה וחצי מטר בתחום אֶקְס, שלושה קילומטרים כבר עולים חצי מהאות, שלושה דֶּצִיבֶּל. בתחום קֵיי אֵיי, עם אֲלוּמָּה של עשירית מעלה, גם קילומטר אחד עוֹלֶה יותר משלושה דֶּצִיבֶּל.",
         cues=dict(en=["three", "Ka", "one"], he=["שלושה", "קיי", "אחד"])),
    dict(id="c5", en="That is pointing loss: about twelve times e over theta, squared, in decibels, where e is the pointing error and theta the beamwidth. Half a beamwidth off costs three decibels.",
         he="זה הפסד הצבעה: בקירוב 12 כפול e חלקי θ, בריבוע, בדציבלים. e היא שגיאת ההצבעה, θ רוחב האלומה. שגיאה של חצי רוחב אלומה עולה 3 דציבל.",
         say="זה הֶפְסֵד הַצְבָּעָה: בקירוב שתים עשרה כפול אִי חֶלְקֵי תֵּטָא, בריבוע, בְּדֶצִיבֶּלִים. אִי היא שגיאת הַהַצְבָּעָה, תֵּטָא רוחב הָאֲלוּמָּה. שגיאה של חצי רוחב אֲלוּמָּה עוֹלָה שלושה דֶּצִיבֶּל.",
         cues=dict(en=["pointing", "twelve", "Half"], he=["הפסד", "שתים", "חצי"])),
    dict(id="c6", en="So big dishes add autotrack: the feed senses which side of the beam the satellite is on, and the motors follow the signal. Stations use both.",
         he="לכן צלחות גדולות מוסיפות מעקב עצמי: המזין מודד לאיזה צד של האלומה הלוויין נמצא, והמנועים מתקנים לפי האות. משתמשים בשניהם.",
         say="לכן צַלָּחוֹת גדולות מוסיפות מַעֲקָב עצמי: הַמֵּזִין מודד לאיזה צד של הָאֲלוּמָּה הלוויין נמצא, והמנועים מְתַקְּנִים לפי האות. משתמשים בשניהם.",
         cues=dict(en=["autotrack", "side", "both"], he=["מעקב", "צד", "בשניהם"]), hold=0.4),
    # ---- D · Doppler on reception
    dict(id="T4", dur=0.6),
    dict(id="d1", en="And the signal arrives shifted: Doppler. The satellite approaches until mid-pass, then recedes, at up to six point six kilometers a second along the line of sight.",
         he="גם כשהכיוון מושלם, האות מגיע בתדר אחר: דופלר. הלוויין מתקרב עד אמצע החליפה ואז מתרחק, במהירות של עד 6.6 ק״מ בשנייה לאורך קו הראייה.",
         say="גם כשהכיוון מושלם, האות מגיע בְּתֶדֶר אַחֵר: דּוֹפְּלֶר. הלוויין מתקרב עד אמצע הַחֲלִיפָה ואז מתרחק, במהירות של עד שש נקודה שש קילומטר בשנייה לאורך קו הראייה.",
         cues=dict(en=["Doppler", "approaches", "six"], he=["דופלר", "מתקרב", "שש"])),
    dict(id="d2", en="In X band the shift reaches a hundred seventy-nine kilohertz each way; in S band, about fifty. It changes fastest mid-pass: about one point seven kilohertz every second on a zenith pass.",
         he="בתחום X ההסטה מגיעה ל-179 קילו-הרץ לכל כיוון, ובתחום S לכ-50. היא משתנה הכי מהר באמצע החליפה: בחליפת זניט כ-1.7 קילו-הרץ בכל שנייה.",
         say="בתחום אֶקְס ההסטה מגיעה למאה שבעים ותשעה קילו-הֶרְץ לכל כיוון, ובתחום אֶס לכחמישים. היא משתנה הכי מהר באמצע הַחֲלִיפָה: בַּחֲלִיפַת זֵנִיט כאחת נקודה שבע קילו-הֶרְץ בכל שנייה.",
         cues=dict(en=["hundred", "fifty", "fastest", "one"], he=["למאה", "לכחמישים", "מהר", "כאחת"])),
    dict(id="d3", en="The receiver locks onto the moving frequency with a loop. Uplinking, the station shifts its own frequency in advance.",
         he="המקלט ננעל על התדר הנודד בלולאה. ובשידור ללוויין, התחנה מזיזה את התדר שלה מראש.",
         say="הַמַּקְלֵט ננעל על הַתֶּדֶר הנודד בלולאה. ובשידור ללוויין, התחנה מזיזה את הַתֶּדֶר שלה מראש.",
         cues=dict(en=["loop", "Uplinking"], he=["בלולאה", "ובשידור"])),
    dict(id="d4", en="And Doppler is useful too: the exact shift gives the satellite's speed along the line of sight. That is the Tracking in TT&C, one of the tools that fix the orbit.",
         he="ולדופלר יש גם צד מועיל: מההסטה המדויקת מחשבים את מהירות הלוויין לאורך קו הראייה. זה ה-Tracking שב-TT&C, אחד הכלים לקביעת המסלול.",
         say="וּלְדוֹפְּלֶר יש גם צד מועיל: מההסטה המדויקת מְחַשְּׁבִים את מהירות הלוויין לאורך קו הראייה. זה הַטְּרֶקִינְג שֶׁבְּטִי טִי אֶנְד סִי, אחד הכלים לקביעת המסלול.",
         cues=dict(en=["useful", "speed", "Tracking"], he=["מועיל", "מהירות", "הטרקינג"]), hold=0.4),
    # ---- E · A geostationary satellite: a dish that does not move
    dict(id="T5", dur=0.6),
    dict(id="e1", en="All this is for a low satellite. A geostationary one stands still in the sky: point once, no passes, almost no Doppler. That is why a TV dish on a roof never moves.",
         he="כל זה נכון ללוויין נמוך. לוויין גאוסטציונרי עומד במקום בשמיים: מכוונים פעם אחת, אין חליפות וכמעט אין דופלר. לכן צלחת טלוויזיה על הגג לא זזה.",
         say="כל זה נכון ללוויין נמוך. לוויין גֵּאוֹסְטַצְיוֹנָרִי עומד במקום בשמיים: מְכַוְּונִים פעם אחת, אין חֲלִיפוֹת וכמעט אין דּוֹפְּלֶר. לכן צַלַּחַת טלוויזיה על הגג לא זזה.",
         cues=dict(en=["geostationary", "once", "TV"], he=["גאוסטציונרי", "פעם", "טלוויזיה"])),
    dict(id="e2", en="Big dishes still correct slowly for a small figure eight in the sky: a fraction of a degree a day, not a ten-minute race.",
         he="צלחות גדולות עוד מתקנות לאט בגלל שמינייה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות.",
         say="צַלָּחוֹת גדולות עוד מְתַקְּנוֹת לאט בגלל שְׁמִינִיָּיה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות.",
         cues=dict(en=["eight", "fraction"], he=["שמינייה", "שבריר"]), hold=0.4),
    # ---- F · Three things to take away; the next topic
    dict(id="T6", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a dish points in azimuth and elevation, and near the zenith lies the keyhole.",
         he="שלושה דברים לקחת מהנושא. אחד: מכוונים צלחת באזימוט ובהגבהה, וליד הזניט יש בור מנעול.",
         say="שלושה דברים לקחת מהנושא. אחד: מְכַוְּונִים צַלַּחַת בְּאָזִימוּט וּבְהַגְבָּהָה, וליד הַזֵּנִיט יש בּוֹר מנעול.",
         cues=dict(en=["One", "keyhole"], he=["אחד", "בור"])),
    dict(id="f2", en="Two: program track points by prediction, and autotrack corrects by the signal. A narrow dish needs both: half a beamwidth off costs three decibels.",
         he="שניים: מעקב לפי תכנית מכוון לפי חיזוי, ומעקב עצמי מתקן לפי האות. צלחת צרה צריכה את שניהם: חצי רוחב אלומה עולה 3 דציבל.",
         say="שניים: מַעֲקָב לפי תָּכְנִית מְכַוֵּון לפי חיזוי, וּמַעֲקָב עצמי מְתַקֵּן לפי האות. צַלַּחַת צרה צריכה את שניהם: חצי רוחב אֲלוּמָּה עוֹלֶה שלושה דֶּצִיבֶּל.",
         cues=dict(en=["Two", "autotrack", "half"], he=["שניים", "ומעקב", "חצי"])),
    dict(id="f3", en="Three: Doppler shifts the frequency by tens to hundreds of kilohertz, fastest mid-pass. The receiver tracks it, and the shift helps fix the orbit.",
         he="שלושה: הדופלר מזיז את התדר בעשרות עד מאות קילו-הרץ, הכי מהר באמצע החליפה. המקלט עוקב אחריו, והמדידה עוזרת לקבוע את המסלול.",
         say="שלושה: הַדּוֹפְּלֶר מזיז את הַתֶּדֶר בעשרות עד מאות קילו-הֶרְץ, הכי מהר באמצע הַחֲלִיפָה. הַמַּקְלֵט עוקב אחריו, והמדידה עוזרת לקבוע את המסלול.",
         cues=dict(en=["Three", "receiver"], he=["שלושה", "המקלט"]), hold=0.5),
    dict(id="f4", en="The dish points, the receiver is locked. Next topic, the link budget: how much signal arrives, and is it enough for five hundred sixty megabits per second?",
         he="הצלחת מכוונת והמקלט נעול. בנושא הבא, תקציב הקישור: כמה אות בכלל מגיע, והאם הוא מספיק ל-560 מגה-ביט בשנייה?",
         say="הַצַּלַּחַת מְכוּוֶּנֶת וְהַמַּקְלֵט נעול. בנושא הבא, תקציב הקישור: כמה אות בכלל מגיע, והאם הוא מספיק לחמש מאות ושישים מגה-ביט בשנייה?",
         cues=dict(en=["locked", "budget", "five"], he=["נעול", "תקציב", "לחמש"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "s2", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "e1", "e2"],
           "F": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "s2", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "e1", "e2"],
           "F": ["f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מְכַוְּונִים", "homograph: mechavnim (point, aim; plural) vs mechuvanim (pointed)", "mechavnim"),
    ("s1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("s1", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("s2", "הָאֲלוּמָּה", "technical term: aluma (a beam)", "ha-aluma"),
    ("s2", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("s2", "אֶקְס", "letter name (X): the X band", "eks"),
    ("s2", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("a1", "לְכַוֵּון", "homograph: lechaven (to point) vs le-kivun (to a direction)", "lechaven"),
    ("a1", "הַגְבָּהָה", "technical term: hagbaha (elevation)", "hagbaha"),
    ("a1", "וְאָזִימוּט", "loanword (azimuth)", "ve-azimut"),
    ("a2", "הַצַּלָּחוֹת", "technical term: tsalachot (dish antennas)", "ha-tsalachot"),
    ("a2", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("a3", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("a3", "הָאָזִימוּט", "loanword (azimuth)", "ha-azimut"),
    ("a4", "הַחֲלִיפוֹת", "technical term: chalifot (passes)", "ha-chalifot"),
    ("a4", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("a4", "בָּאָזִימוּט", "loanword (azimuth), with ba-", "ba-azimut"),
    ("b1", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("b1", "אַטְמוֹסְפֵרָה", "loanword (atmosphere)", "atmosfera"),
    ("b1", "לְמַעֲקָב", "technical term: ma'akav (tracking)", "le-ma'akav"),
    ("b2", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("b2", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("b2", "הַזֵּנִיט", "loanword (zenith)", "ha-zenit"),
    ("b2", "הָאָזִימוּט", "loanword (azimuth)", "ha-azimut"),
    ("b3", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("b3", "הַזֵּנִיט", "loanword (zenith)", "ha-zenit"),
    ("b3", "הָאָזִימוּט", "loanword (azimuth)", "ha-azimut"),
    ("b3", "בּוֹר", "homograph: bor (a pit, the keyhole) vs bur (uncultivated)", "bor"),
    ("b4", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("b4", "אֶקְס", "letter name (X): the X band", "eks"),
    ("b4", "וַויי", "letter name (Y), with va-", "va-way"),
    ("b4", "בּוֹר", "homograph: bor (a pit, the keyhole) vs bur (uncultivated)", "bor"),
    ("c1", "לְכַוֵּון", "homograph: lechaven (to point) vs le-kivun (to a direction)", "lechaven"),
    ("c1", "מַעֲקָב", "technical term: ma'akav (tracking)", "ma'akav"),
    ("c1", "תָּכְנִית", "homograph: tochnit (a plan, program) vs tachnit", "tochnit"),
    ("c1", "אָזִימוּט", "loanword (azimuth)", "azimut"),
    ("c1", "וְהַגְבָּהָה", "technical term: hagbaha (elevation)", "ve-ha-hagbaha"),
    ("c2", "בְּטִי", "letter name (T) in TLE, with be-", "be-ti"),
    ("c2", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("c2", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("c3", "לְצַלַּחַת", "technical term: tsalachat (a dish antenna)", "le-tsalachat"),
    ("c3", "אֶס", "letter name (S): the S band", "es"),
    ("c3", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("c4", "בְּצַלַּחַת", "technical term: tsalachat (a dish antenna)", "be-tsalachat"),
    ("c4", "אֶקְס", "letter name (X): the X band", "eks"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "קֵיי", "letter name (K), in Ka band", "key"),
    ("c4", "אֵיי", "letter name (A), in Ka band", "ey"),
    ("c4", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("c4", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c5", "הֶפְסֵד", "homograph: hefsed (a loss) vs hifsid (lost)", "hefsed"),
    ("c5", "הַצְבָּעָה", "homograph: hatsba'a (pointing) vs hatsba'a (a vote); stress and vowels", "hatsba'a"),
    ("c5", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("c5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c5", "תֵּטָא", "Greek letter theta", "teta"),
    ("c5", "בְּדֶצִיבֶּלִים", "loanword (decibel)", "be-detsibelim"),
    ("c5", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("c5", "הַהַצְבָּעָה", "homograph: hatsba'a (pointing) vs a vote", "ha-hatsba'a"),
    ("c5", "תֵּטָא", "Greek letter theta", "teta"),
    ("c5", "הָאֲלוּמָּה", "technical term: aluma (a beam)", "ha-aluma"),
    ("c5", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("c5", "עוֹלָה", "gender homograph: ola (goes up, costs; feminine) vs ole", "ola"),
    ("c5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c6", "צַלָּחוֹת", "technical term: tsalachot (dish antennas)", "tsalachot"),
    ("c6", "מַעֲקָב", "technical term: ma'akav (tracking)", "ma'akav"),
    ("c6", "הַמֵּזִין", "technical term: mezin (a feed); the bare word can be read ha-mazin (who feeds)", "ha-mezin"),
    ("c6", "הָאֲלוּמָּה", "technical term: aluma (a beam)", "ha-aluma"),
    ("c6", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("d1", "בְּתֶדֶר", "technical term: teder (frequency)", "be-teder"),
    ("d1", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("d1", "דּוֹפְּלֶר", "name: Doppler", "dopler"),
    ("d1", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("d2", "אֶקְס", "letter name (X): the X band", "eks"),
    ("d2", "קילו-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "kilo-herts"),
    ("d2", "אֶס", "letter name (S): the S band", "es"),
    ("d2", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("d2", "בַּחֲלִיפַת", "technical term: chalifat (a pass of), construct, with ba-", "ba-chalifat"),
    ("d2", "זֵנִיט", "loanword (zenith)", "zenit"),
    ("d2", "קילו-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "kilo-herts"),
    ("d3", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d3", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("d3", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("d4", "וּלְדוֹפְּלֶר", "name: Doppler, with u-le-", "u-le-dopler"),
    ("d4", "מְחַשְּׁבִים", "homograph: mechashvim (calculate) vs machshevim (computers)", "mechashvim"),
    ("d4", "הַטְּרֶקִינְג", "English word Tracking, with ha-", "ha-treking"),
    ("d4", "שֶׁבְּטִי", "letter name (T) in TT&C, with she-be-", "she-be-ti"),
    ("d4", "טִי", "letter name (T)", "ti"),
    ("d4", "אֶנְד", "English word and, in TT&C", "end"),
    ("d4", "סִי", "letter name (C)", "si"),
    ("e1", "גֵּאוֹסְטַצְיוֹנָרִי", "loanword (geostationary)", "ge'ostatsyonari"),
    ("e1", "מְכַוְּונִים", "homograph: mechavnim (point, aim; plural) vs mechuvanim (pointed)", "mechavnim"),
    ("e1", "חֲלִיפוֹת", "technical term: chalifot (passes)", "chalifot"),
    ("e1", "דּוֹפְּלֶר", "name: Doppler", "dopler"),
    ("e1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("e2", "צַלָּחוֹת", "technical term: tsalachot (dish antennas)", "tsalachot"),
    ("e2", "מְתַקְּנוֹת", "homograph: metaknot (correct, verb; feminine) vs mitkanot", "metaknot"),
    ("e2", "שְׁמִינִיָּיה", "homograph: shminiya (a figure eight) vs shminiya (an eighth-grade class)", "shminiya"),
    ("f1", "מְכַוְּונִים", "homograph: mechavnim (point, aim; plural) vs mechuvanim (pointed)", "mechavnim"),
    ("f1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("f1", "בְּאָזִימוּט", "loanword (azimuth)", "be-azimut"),
    ("f1", "וּבְהַגְבָּהָה", "technical term: hagbaha (elevation)", "u-ve-hagbaha"),
    ("f1", "הַזֵּנִיט", "loanword (zenith)", "ha-zenit"),
    ("f1", "בּוֹר", "homograph: bor (a pit, the keyhole) vs bur (uncultivated)", "bor"),
    ("f2", "מַעֲקָב", "technical term: ma'akav (tracking)", "ma'akav"),
    ("f2", "תָּכְנִית", "homograph: tochnit (a plan, program) vs tachnit", "tochnit"),
    ("f2", "מְכַוֵּון", "homograph: mechaven (points, aims) vs mechuvan (pointed)", "mechaven"),
    ("f2", "וּמַעֲקָב", "technical term: ma'akav (tracking)", "u-ma'akav"),
    ("f2", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("f2", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("f2", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("f2", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("f2", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("f3", "הַדּוֹפְּלֶר", "name: Doppler, with ha-", "ha-dopler"),
    ("f3", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("f3", "קילו-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "kilo-herts"),
    ("f3", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("f3", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("f4", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("f4", "מְכוּוֶּנֶת", "homograph: mechuvenet (pointed, directional) vs mechavenet (points)", "mechuvenet"),
    ("f4", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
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
