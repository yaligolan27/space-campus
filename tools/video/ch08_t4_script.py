"""Apollo chapter 8, topic 4 summary video, "What sets the smallest detail you can see from space?" (2026-12-22): the
narration, one row per change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/t4.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 4 of the chapter (content/topic-04.html): size = distance x angle (angle in radians); one
microradian is 1 mm at 1 km and 0.5 m from 500 km; the eye resolves about 300 microradians, 150 m from 500 km; a car
1.8 m wide is 3.6 microradians (80 times smaller); 30 cm needs 0.6 microradians; from 1,000 km the same angle covers
60 cm; diffraction limit theta = 1.22 lambda / D (Rayleigh criterion); for 30 cm from 500 km in green light (0.55
micrometers) D is about 1.1 m; thermal infrared (10 micrometers) is 18 times longer than green, so a 1.1 m mirror
separates about 5.5 m; GSD = p H / f: 8 micrometers x 500 km / 13.3 m = 30 cm; at 30 degrees off nadir the pixel grows
by 1.15 across the tilt and by 1.33 along it; the GRD is never smaller than the GSD; a 10 cm pixel behind a 1.1 m
mirror is no sharper, a 1 m pixel wastes the mirror: the coarser of the two decides; one or two pixels detect, several
pixels across recognize; at 30 cm a car is about 15 by 6 pixels.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four in brief: what sets the smallest detail you can see from space?",
         he="סיכום הנושא הרביעי: מה קובע את הפרט הקטן ביותר שרואים מהחלל?",
         say="סיכום הנושא הרביעי: מה קובע את הַפְּרָט הקטן ביותר שרואים מהחלל?",
         hold=0.3),
    # ---- A · From an angle to a size on the ground
    dict(id="a1", en="A far object looks small because it spans a small angle. The link is simple: size equals distance times angle.",
         he="עצם רחוק נראה קטן כי הוא תופס זווית קטנה. הקשר פשוט: גודל שווה למרחק כפול זווית.",
         say="עצם רחוק נִרְאֶה קטן כי הוא תופס זווית קטנה. הקשר פשוט: גודל שווה למרחק כפול זווית.",
         cues=dict(en=["angle", "size", "distance"], he=["זווית", "גודל", "למרחק"])),
    dict(id="a2", en="We count in microradians. One microradian is one millimeter seen from a kilometer away, or half a meter from five hundred kilometers.",
         he="מודדים במיקרו-רדיאן. מיקרו-רדיאן אחד הוא מילימטר אחד ממרחק קילומטר, או חצי מטר מגובה 500 ק״מ.",
         say="מודדים במיקרו-רדיאן. מיקרו-רדיאן אחד הוא מילימטר אחד ממרחק קילומטר, או חצי מטר מִגּוֹבַהּ חמש מאות קילומטר.",
         cues=dict(en=["millimeter", "half"], he=["מילימטר", "חצי"])),
    dict(id="a3", en="The eye resolves about three hundred microradians. From five hundred kilometers that is a hundred fifty meters: a soccer field, not a car.",
         he="העין מבחינה בכ-300 מיקרו-רדיאן. מגובה 500 ק״מ זה 150 מטר: מגרש כדורגל, לא מכונית.",
         say="העין מַבְחִינָה בכשלוש מאות מיקרו-רדיאן. מִגּוֹבַהּ חמש מאות קילומטר זה מאה וחמישים מטר: מגרש כדורגל, לא מכונית.",
         cues=dict(en=["three", "fifty", "car"], he=["בכשלוש", "וחמישים", "מכונית"])),
    dict(id="a4", en="A car spans three point six microradians, eighty times less than the eye resolves. And a thirty-centimeter detail needs zero point six.",
         he="מכונית תופסת 3.6 מיקרו-רדיאן, פי 80 פחות ממה שהעין מבחינה. ופרט של 30 ס״מ דורש 0.6 מיקרו-רדיאן.",
         say="מכונית תופסת שלוש נקודה שש מיקרו-רדיאן, פי שמונים פחות ממה שהעין מַבְחִינָה. וּפְרָט של שלושים סנטימטר דורש אפס נקודה שש מיקרו-רדיאן.",
         cues=dict(en=["three", "eighty", "zero"], he=["שלוש", "שמונים", "אפס"])),
    dict(id="a5", en="From a thousand kilometers the same angle covers sixty centimeters. That is why imaging satellites fly low.",
         he="מגובה 1,000 ק״מ אותה זווית מכסה 60 ס״מ. לכן לווייני צילום טסים נמוך.",
         say="מִגּוֹבַהּ אלף קילומטר אותה זווית מכסה שישים סנטימטר. לכן לווייני צילום טסים נמוך.",
         cues=dict(en=["sixty", "low"], he=["שישים", "נמוך"]), hold=0.4),
    # ---- B · Diffraction and the diffraction limit
    dict(id="T1", dur=0.6),
    dict(id="b1", en="What limits the angle? Diffraction: light passing through an opening spreads slightly, because it is a wave. And every mirror is an opening.",
         he="מה מגביל את הזווית? עקיפה: אור שעובר דרך פתח מתפשט מעט לצדדים, כי הוא גל. וכל מראה היא פתח.",
         say="מה מגביל את הזווית? עקיפה: אור שעובר דרך פֶּתַח מתפשט מעט לצדדים, כי הוא גל. וכל מַרְאָה היא פֶּתַח.",
         cues=dict(en=["Diffraction", "spreads", "mirror"], he=["עקיפה", "מתפשט", "מראה"])),
    dict(id="b2", en="So even a perfect mirror turns each point into a spot: a bright disc with faint rings around it.",
         he="לכן גם מראה מושלמת הופכת כל נקודה לכתם: דיסקה בהירה, ומסביבה טבעות חלשות.",
         say="לכן גם מַרְאָה מושלמת הופכת כל נקודה לכתם: דיסקה בהירה, ומסביבה טבעות חלשות.",
         cues=dict(en=["spot", "rings"], he=["לכתם", "טבעות"])),
    dict(id="b3", en="The diffraction limit: the smallest angle a mirror separates is about one point two two times the wavelength, divided by the mirror's diameter.",
         he="גבול הדיפרקציה: הזווית הקטנה ביותר שמראה מפרידה היא בערך 1.22 כפול אורך הגל, חלקי קוטר המראה.",
         say="גבול הדיפרקציה: הזווית הקטנה ביותר שֶׁמַּרְאָה מפרידה היא בערך אחת נקודה עשרים ושתיים כפול אורך הגל, חֶלְקֵי קוטר הַמַּרְאָה.",
         cues=dict(en=["angle", "wavelength", "diameter"], he=["הזווית", "אורך", "קוטר"])),
    dict(id="b4", en="A mirror twice as wide gives a spot half the size. And zoom does not help: enlarging the image enlarges the spot too.",
         he="מראה גדולה פי 2 נותנת כתם קטן פי 2. וזום לא עוזר: הגדלה של הדמות מגדילה גם את הכתם.",
         say="מַרְאָה גדולה פי שניים נותנת כתם קטן פי שניים. וזום לא עוזר: הגדלה של הדמות מגדילה גם את הכתם.",
         cues=dict(en=["twice", "zoom"], he=["גדולה", "וזום"])),
    dict(id="b5", en="An example. To separate thirty centimeters from five hundred kilometers in green light, the formula asks for a mirror about one point one meters wide.",
         he="דוגמה: כדי להפריד 30 ס״מ מגובה 500 ק״מ באור ירוק, הנוסחה דורשת מראה בקוטר של כ-1.1 מטר.",
         say="דוגמה: כדי להפריד שלושים סנטימטר מִגּוֹבַהּ חמש מאות קילומטר באור ירוק, הנוסחה דורשת מַרְאָה בקוטר של כאחת נקודה אחת מטר.",
         cues=dict(en=["thirty", "green", "one"], he=["שלושים", "ירוק", "כאחת"])),
    dict(id="b6", en="And the spot grows with wavelength. In the thermal infrared, eighteen times longer than green, the same mirror separates only about five and a half meters.",
         he="והכתם גדל עם אורך הגל. באינפרה-אדום התרמי, ארוך פי 18 מירוק, אותה מראה מפרידה רק כ-5.5 מטר.",
         say="והכתם גָּדֵל עם אורך הגל. בָּאִינְפְרָה-אָדוֹם התרמי, ארוך פי שמונה עשר מירוק, אותה מַרְאָה מפרידה רק כחמישה וחצי מטרים.",
         cues=dict(en=["grows", "eighteen", "five"], he=["גדל", "שמונה", "כחמישה"]), hold=0.4),
    # ---- C · GSD: the detector's footprint on the ground
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Behind the telescope sits an array of detectors, and each one sees a small patch of ground. Its size is the GSD: the detector's footprint on the ground.",
         he="מאחורי הטלסקופ יושב מערך גלאים, וכל גלאי רואה חלקת קרקע קטנה. הגודל שלה הוא ה-GSD: היטל הגלאי על הקרקע.",
         say="מאחורי הטלסקופ יושב מערך גַּלָּאִים, וכל גַּלַּאי רואה חלקת קרקע קטנה. הגודל שלה הוא הג'י אס די: היטל הַגַּלַּאי על הקרקע.",
         cues=dict(en=["detectors", "patch", "footprint"], he=["גלאים", "חלקת", "היטל"])),
    dict(id="c2", en="Two similar triangles give it: inside the camera, the detector and the focal length; outside, the ground pixel and the altitude.",
         he="נותנים אותו שני משולשים דומים: בתוך המצלמה, הגלאי ואורך המוקד; ובחוץ, הפיקסל על הקרקע והגובה.",
         say="נותנים אותו שְׁנֵי משולשים דומים: בתוך המצלמה, הַגַּלַּאי ואורך המוקד; ובחוץ, הפיקסל על הקרקע וְהַגּוֹבַהּ.",
         cues=dict(en=["triangles", "inside", "outside"], he=["משולשים", "בתוך", "ובחוץ"])),
    dict(id="c3", en="So the GSD equals the detector size times the altitude, divided by the focal length.",
         he="לכן ה-GSD שווה לגודל הגלאי כפול הגובה, חלקי אורך המוקד.",
         say="לכן הג'י אס די שווה לגודל הַגַּלַּאי כפול הַגּוֹבַהּ, חֶלְקֵי אורך המוקד.",
         cues=dict(en=["detector", "altitude", "focal"], he=["הגלאי", "הגובה", "המוקד"])),
    dict(id="c4", en="With numbers: an eight-micrometer detector, five hundred kilometers of altitude, a focal length of thirteen point three meters. The result: thirty centimeters.",
         he="במספרים: גלאי של 8 מיקרומטר, גובה של 500 ק״מ, אורך מוקד של 13.3 מטר. התוצאה: 30 ס״מ.",
         say="בְּמִסְפָּרִים: גַּלַּאי של שמונה מיקרומטר, גּוֹבַהּ של חמש מאות קילומטר, אורך מוקד של שלוש עשרה נקודה שלוש מטר. התוצאה: שלושים סנטימטר.",
         cues=dict(en=["eight-micrometer", "five", "thirteen", "thirty"], he=["שמונה", "חמש", "שלוש", "שלושים"])),
    dict(id="c5", en="Twice the altitude, twice the pixel. And tilting the view thirty degrees to the side stretches the pixel: by one point one five across the tilt, and one point three three along it.",
         he="גובה כפול, פיקסל כפול. וגם הטיה של המבט ב-30 מעלות הצידה מגדילה את הפיקסל: פי 1.15 בניצב להטיה, ופי 1.33 בכיוון ההטיה.",
         say="גּוֹבַהּ כפול, פיקסל כפול. וגם הטיה של המבט בשלושים מעלות הצידה מגדילה את הפיקסל: פי אחת נקודה חמש עשרה בניצב להטיה, ופי אחת נקודה שלושים ושלוש בכיוון ההטיה.",
         cues=dict(en=["Twice", "tilting", "across", "along"], he=["כפול", "הטיה", "בניצב", "בכיוון"]), hold=0.4),
    # ---- D · GSD against GRD
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Ads quote the GSD. But that is only the sampling distance. What the image really separates is the GRD, and it is never smaller than the GSD.",
         he="בפרסומות מציינים את ה-GSD. אבל זה רק מרחק הדגימה. מה שבאמת מובחן בתמונה הוא ה-GRD, והוא אף פעם לא קטן מה-GSD.",
         say="בפרסומות מציינים את הג'י אס די. אבל זה רק מרחק הדגימה. מה שבאמת מובחן בתמונה הוא הג'י אר די, והוא אף פעם לא קטן מהג'י אס די.",
         cues=dict(en=["sampling", "GRD", "never"], he=["הדגימה", "אר", "אף"])),
    dict(id="d2", en="Shrink the pixel to ten centimeters behind the same mirror: three times more pixels each way, but the picture gets no sharper. Diffraction decides.",
         he="מקטינים את הפיקסל ל-10 ס״מ מאחורי אותה מראה: פי 3 פיקסלים בכל כיוון, אבל התמונה לא נעשית חדה יותר. העקיפה קובעת.",
         say="מקטינים את הפיקסל לעשרה סנטימטר מאחורי אותה מַרְאָה: פי שלושה פיקסלים בכל כיוון, אבל התמונה לא נעשית חדה יותר. העקיפה קובעת.",
         cues=dict(en=["ten", "three", "Diffraction"], he=["לעשרה", "שלושה", "העקיפה"])),
    dict(id="d3", en="And a one-meter pixel wastes the mirror. The rule: the coarser of the two, pixel or diffraction limit, decides. So designers keep them close.",
         he="ופיקסל של מטר מבזבז את המראה. הכלל: הגס מבין השניים, הפיקסל או גבול העקיפה, קובע. לכן מתכננים אותם קרובים זה לזה.",
         say="ופיקסל של מטר מבזבז את הַמַּרְאָה. הכלל: הַגַּס מבין השניים, הפיקסל או גבול העקיפה, קובע. לכן מתכננים אותם קרובים זה לזה.",
         cues=dict(en=["wastes", "coarser", "close"], he=["מבזבז", "הגס", "קרובים"]), hold=0.4),
    # ---- E · What you see at each resolution
    dict(id="T4", dur=0.6),
    dict(id="e1", en="And what do you see? To detect that something exists, one or two pixels are enough. To recognize its shape you need several pixels across it.",
         he="ומה רואים? כדי לגלות שעצם קיים מספיקים פיקסל או שניים. כדי לזהות את הצורה שלו צריך כמה פיקסלים לרוחבו.",
         cues=dict(en=["detect", "recognize"], he=["לגלות", "לזהות"])),
    dict(id="e2", en="At thirty meters: fields and main roads. At ten: roads and big buildings. At one meter a car is a blob. At thirty centimeters it has a shape: fifteen pixels by six.",
         he="ב-30 מטר: שדות וכבישים ראשיים. ב-10 מטר: כבישים ובניינים גדולים. במטר אחד מכונית היא כתם. וב-30 ס״מ יש לה צורה: 15 פיקסלים על 6.",
         say="בשלושים מטר: שדות וכבישים ראשיים. בעשרה מטרים: כבישים ובניינים גדולים. במטר אחד מכונית היא כתם. ובשלושים סנטימטר יש לה צורה: חמישה עשר פיקסלים על שישה.",
         cues=dict(en=["thirty", "ten", "blob", "shape"], he=["בשלושים", "בעשרה", "כתם", "צורה"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three takeaways. One: size on the ground is distance times angle. A car from five hundred kilometers spans three point six microradians, and the eye resolves about three hundred.",
         he="שלושה דברים לקחת. אחד: גודל על הקרקע הוא מרחק כפול זווית. מכונית מגובה 500 ק״מ היא 3.6 מיקרו-רדיאן, והעין מבחינה רק בכ-300.",
         say="שלושה דברים לקחת. אחד: גודל על הקרקע הוא מרחק כפול זווית. מכונית מִגּוֹבַהּ חמש מאות קילומטר היא שלוש נקודה שש מיקרו-רדיאן, והעין מַבְחִינָה רק בכשלוש מאות.",
         cues=dict(en=["One", "car"], he=["אחד", "מכונית"])),
    dict(id="f2", en="Two: diffraction turns every point into a spot. A bigger mirror gives a smaller spot, and zoom does not help.",
         he="שניים: עקיפה הופכת כל נקודה לכתם. מראה גדולה יותר נותנת כתם קטן יותר, וזום לא עוזר.",
         say="שניים: עקיפה הופכת כל נקודה לכתם. מַרְאָה גדולה יותר נותנת כתם קטן יותר, וזום לא עוזר.",
         cues=dict(en=["Two", "zoom"], he=["שניים", "וזום"])),
    dict(id="f3", en="Three: the GSD is detector size times altitude, divided by focal length. And what you really separate, the GRD, is set by the coarser: the pixel or the diffraction limit.",
         he="שלושה: ה-GSD הוא גודל הגלאי כפול הגובה, חלקי אורך המוקד. ומה שבאמת מובחן, ה-GRD, נקבע לפי הגס מבין הפיקסל וגבול העקיפה.",
         say="שלושה: הג'י אס די הוא גודל הַגַּלַּאי כפול הַגּוֹבַהּ, חֶלְקֵי אורך המוקד. ומה שבאמת מובחן, הג'י אר די, נקבע לפי הַגַּס מבין הפיקסל וגבול העקיפה.",
         cues=dict(en=["Three", "coarser"], he=["שלושה", "הגס"]), hold=0.5),
    dict(id="f4", en="So we need a big mirror, a long focal length and a low orbit. One question is left: does enough light reach each of these tiny pixels? That is the next topic.",
         he="אז צריך מראה גדולה, אורך מוקד ארוך ומסלול נמוך. נשארה שאלה אחת: האם מגיע מספיק אור לכל פיקסל קטן כזה? זה הנושא הבא.",
         say="אז צריך מַרְאָה גדולה, אורך מוקד ארוך ומסלול נמוך. נשארה שאלה אחת: האם מגיע מספיק אור לכל פיקסל קטן כזה? זה הנושא הבא.",
         cues=dict(en=["mirror", "light", "next"], he=["מראה", "אור", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "e1", "e2"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "e1", "e2"],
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
    ("s1", "הַפְּרָט", "homograph: prat (a detail) vs peret / parat", "ha-prat"),
    ("a1", "נִרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("a2", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("a3", "מַבְחִינָה", "homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of)", "mavchina"),
    ("a3", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("a4", "מַבְחִינָה", "homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of)", "mavchina"),
    ("a4", "וּפְרָט", "homograph: prat (a detail) vs parat (he itemized)", "u-frat"),
    ("a5", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("b1", "פֶּתַח", "homograph: petach (an opening) vs patach (opened)", "petach"),
    ("b1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b1", "פֶּתַח", "homograph: petach (an opening) vs patach (opened)", "petach"),
    ("b2", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b3", "שֶׁמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "she-mar'a"),
    ("b3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b3", "הַמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ha-mar'a"),
    ("b4", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b5", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("b5", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b6", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("b6", "בָּאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ba-infra-adom"),
    ("b6", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("c1", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("c1", "גַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "galai"),
    ("c1", "הַגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ha-galai"),
    ("c2", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("c2", "הַגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ha-galai"),
    ("c2", "וְהַגּוֹבַהּ", "homograph: gova (altitude) vs gavoha (tall)", "ve-ha-gova"),
    ("c3", "הַגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ha-galai"),
    ("c3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c4", "בְּמִסְפָּרִים", "homograph: mispar (a number) vs mesaper (tells)", "be-misparim"),
    ("c4", "גַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "galai"),
    ("c4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("d2", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("d3", "הַמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ha-mar'a"),
    ("d3", "הַגַּס", "homograph: ha-gas (the coarse one)", "ha-gas"),
    ("f1", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("f1", "מַבְחִינָה", "homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of)", "mavchina"),
    ("f2", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("f3", "הַגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ha-galai"),
    ("f3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("f3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("f3", "הַגַּס", "homograph: ha-gas (the coarse one)", "ha-gas"),
    ("f4", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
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
