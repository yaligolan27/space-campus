"""Apollo chapter 4, topic 1 summary video, "Classifying orbits by altitude" (2026-12-09): the narration, one row per change
on screen.

Single source of truth for build_timeline.py (run it with --video ch04_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t1.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 1 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2, c = 299,792 km/s): the LEO shell up to
2,000 km (4 cm on a basketball of radius 12 cm; the geostationary altitude 35,786 km is 67 cm from it); periods 93 min
at 420 km, almost 12 h at 20,200 km, almost a day at 35,786 km; the visible fraction (1 - R/(R+h))/2: 3 % from 420 km
(a cap of radius about 2,250 km), 38 % from 20,200 km, 42 % from 35,786 km, 49 % from the Moon, never a half; the price
of distance: ten times farther = ten times coarser detail, a hundred times weaker signal, ten times longer delay
(1.8 ms from 550 km, 119 ms from 35,786 km); the four families: LEO up to 2,000 km, MEO up to the geostationary
altitude, GEO one circle above the equator, HEO defined by shape.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the first topic: what does altitude buy, and what does it cost?",
         he="סיכום קצר של הנושא הראשון: מה קונים בגובה, ומה משלמים עליו?", hold=0.3),
    # ---- A · The mission sets the orbit: four questions
    dict(id="a1", en="Orbit design doesn't start with the orbit. It starts with the mission, and four questions about it.",
         he="תכנון של מסלול לא מתחיל במסלול. הוא מתחיל במשימה, ובארבע שאלות עליה.",
         say="תכנון של מסלול לא מתחיל במסלול. הוא מתחיל במשימה, ובארבע שאלות עָלֶיהָ.",
         cues=dict(en=["mission", "four"], he=["במשימה", "ובארבע"])),
    dict(id="a2", en="What must it see? In how much detail? How often? And where?",
         he="מה צריך לראות? באיזה פירוט? כל כמה זמן? ומאיפה?",
         cues=dict(en=["see", "detail", "often", "where"], he=["לראות", "פירוט", "זמן", "ומאיפה"])),
    dict(id="a3", en="The answers are the mission requirements, and the first decision they lead to is altitude.",
         he="התשובות הן דרישות המשימה, וההחלטה הראשונה שנגזרת מהן היא הגובה.",
         say="התשובות הן דרישות המשימה, וההחלטה הראשונה שנגזרת מהן היא הַגּוֹבַהּ.",
         cues=dict(en=["requirements", "altitude"], he=["דרישות", "הגובה"]), hold=0.3),
    # ---- B · One altitude ruler, to scale
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Let's lay all the circular orbits on one ruler, to scale.",
         he="נניח את כל המסלולים המעגליים על סרגל אחד, בקנה מידה.",
         cues=dict(en=["ruler"], he=["סרגל"])),
    dict(id="b2", en="Most satellites fly in a thin shell, within two thousand kilometers of the ground. If the Earth were a basketball, that shell would be four centimeters thick.",
         he="רוב הלוויינים נמצאים ברצועה דקה, עד 2,000 ק״מ מעל הקרקע. אילו כדור הארץ היה כדורסל, עובי הרצועה היה ארבעה סנטימטרים.",
         say="רוב הלוויינים נמצאים ברצועה דקה, עד אלפיים קילומטר מעל הקרקע. אילו כדור הארץ היה כדורסל, עובי הרצועה היה ארבעה סנטימטרים.",
         cues=dict(en=["thin", "basketball", "four"], he=["דקה", "כדורסל", "ארבעה"])),
    dict(id="b3", en="Geostationary altitude, thirty-five thousand seven hundred eighty-six kilometers, is much farther: sixty-seven centimeters from the basketball.",
         he="הגובה הגאוסטציונרי, 35,786 ק״מ, רחוק הרבה יותר: 67 סנטימטרים מהכדורסל.",
         say="הַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר, רחוק הרבה יותר: שישים ושבעה סנטימטרים מהכדורסל.",
         cues=dict(en=["thirty-five", "sixty-seven"], he=["שלושים", "שישים"])),
    dict(id="b4", en="And the higher you go, the longer the lap: ninety-three minutes at the space station's altitude, almost twelve hours for navigation satellites, and almost a day at geostationary altitude.",
         he="וככל שעולים, ההקפה מתארכת: 93 דקות בגובה של תחנת החלל, כמעט 12 שעות אצל לווייני הניווט, וכמעט יממה בגובה הגאוסטציונרי.",
         say="וככל שעולים, הַהַקָּפָה מתארכת: תשעים ושלוש דקות בגובה של תחנת החלל, כמעט שתים עשרה שעות אצל לווייני הניווט, וכמעט יממה בגובה הַגֵּאוֹסְטַצְיוֹנָרִי.",
         cues=dict(en=["ninety-three", "twelve", "day"], he=["תשעים", "שתים", "יממה"]), hold=0.3),
    # ---- C · What altitude gives: footprint and time
    dict(id="T2", dur=0.6),
    dict(id="c1", en="What does altitude give? First, a footprint: the area that sees the satellite above the horizon.",
         he="מה הגובה נותן? קודם כול שטח כיסוי: האזור שממנו רואים את הלוויין מעל האופק.",
         say="מה הַגּוֹבַהּ נותן? קודם כול שטח כיסוי: האזור שממנו רואים את הלוויין מעל האופק.",
         cues=dict(en=["give", "footprint"], he=["נותן", "כיסוי"])),
    dict(id="c2", en="From four hundred twenty kilometers, the space station's altitude, you see only three percent of the Earth.",
         he="מגובה 420 ק״מ, הגובה של תחנת החלל, רואים רק 3% מכדור הארץ.",
         say="מִגּוֹבַהּ ארבע מאות ועשרים קילומטר, הַגּוֹבַהּ של תחנת החלל, רואים רק שלושה אחוזים מכדור הארץ.",
         cues=dict(en=["space", "three"], he=["תחנת", "שלושה"])),
    dict(id="c3", en="From twenty thousand two hundred kilometers you already see thirty-eight percent, and from geostationary altitude, forty-two.",
         he="מגובה 20,200 ק״מ רואים כבר 38%, ומהגובה הגאוסטציונרי 42%.",
         say="מִגּוֹבַהּ עשרים אלף ומאתיים קילומטר רואים כבר שלושים ושמונה אחוזים, וּמֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי ארבעים ושניים.",
         cues=dict(en=["twenty", "geostationary"], he=["עשרים", "הגאוסטציונרי"])),
    dict(id="c4", en="And no more: the sight line is tangent to the Earth, and reaches half only from infinitely far.",
         he="ולא יותר: קו הראייה משיק לכדור, ורק ממרחק אינסופי היה מגיע לחצי.",
         cues=dict(en=["tangent", "infinitely"], he=["משיק", "אינסופי"])),
    dict(id="c5", en="Even from the Moon you see only forty-nine percent: never half.",
         he="גם מהירח רואים רק 49%: אף פעם לא חצי.",
         say="גם מהירח רואים רק ארבעים ותשעה אחוזים: אף פעם לא חצי.",
         cues=dict(en=["forty-nine", "half"], he=["ארבעים", "חצי"]), hold=0.3),
    dict(id="c6", en="Altitude also gives time: a low satellite passes over a site in about ten minutes, and a high one stays above the horizon for hours.",
         he="הגובה נותן גם זמן: לוויין נמוך חולף מעל אתר בתוך כעשר דקות, ולוויין גבוה נשאר מעל האופק שעות.",
         say="הַגּוֹבַהּ נותן גם זמן: לוויין נמוך חולף מעל אתר בתוך כעשר דקות, ולוויין גבוה נשאר מעל האופק שעות.",
         cues=dict(en=["time", "minutes", "hours"], he=["זמן", "דקות", "שעות"])),
    # ---- D · What altitude costs: distance
    dict(id="T3", dur=0.6),
    dict(id="d1", en="So why not put them all up high? Because altitude has a price, and the price is distance.",
         he="אז למה לא לשים את כולם למעלה? כי לגובה יש מחיר, והמחיר הוא מרחק.",
         say="אז למה לא לשים את כולם למעלה? כי לַגּוֹבַהּ יש מחיר, והמחיר הוא מרחק.",
         cues=dict(en=["up", "price", "distance"], he=["למעלה", "מחיר", "מרחק"])),
    dict(id="d2", en="From five hundred kilometers you can count cars in a parking lot. From geostationary altitude, a whole airliner is one pixel.",
         he="מגובה 500 ק״מ אפשר לספור מכוניות במגרש חניה. מהגובה הגאוסטציונרי, מטוס נוסעים שלם הוא פיקסל אחד.",
         say="מִגּוֹבַהּ חמש מאות קילומטר אפשר לספור מכוניות במגרש חניה. מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, מטוס נוסעים שָׁלֵם הוא פיקסל אחד.",
         cues=dict(en=["cars", "one"], he=["מכוניות", "פיקסל"])),
    dict(id="d3", en="The rule: ten times the distance means detail ten times coarser, a signal a hundred times weaker, and a delay ten times longer.",
         he="החוק: מרחק גדול פי עשרה פירושו פרטים גסים פי עשרה, אות חלש פי מאה, והשהיה ארוכה פי עשרה.",
         say="החוק: מרחק גדול פי עשרה פירושו פרטים גסים פי עשרה, אות חלש פי מאה, וְהַשְׁהָיָה ארוכה פי עשרה.",
         cues=dict(en=["detail", "signal", "delay"], he=["פרטים", "אות", "והשהיה"])),
    dict(id="d4", en="From five hundred fifty kilometers, the signal arrives in less than two milliseconds. From geostationary altitude, in a hundred nineteen.",
         he="מגובה 550 ק״מ האות מגיע אחרי פחות מ-2 אלפיות שנייה. מהגובה הגאוסטציונרי, אחרי 119.",
         say="מִגּוֹבַהּ חמש מאות וחמישים קילומטר האות מגיע אחרי פחות משתי אלפיות שנייה. מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, אחרי מאה ותשע עשרה.",
         cues=dict(en=["less", "hundred"], he=["פחות", "מאה"])),
    dict(id="d5", en="A bigger camera and a bigger antenna offset the first two. The delay can't be offset: the speed of light is a limit.",
         he="מצלמה גדולה ואנטנה גדולה מקזזות את שני הראשונים. את ההשהיה אי אפשר לקזז: מהירות האור היא גבול.",
         say="מצלמה גדולה ואנטנה גדולה מקזזות את שְׁנֵי הראשונים. את הַהַשְׁהָיָה אי אפשר לקזז: מהירות האור היא גבול.",
         cues=dict(en=["offset", "delay", "light"], he=["מקזזות", "ההשהיה", "האור"]), hold=0.4),
    # ---- E · The four families; three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="By this trade-off, the ruler is divided into four families.",
         he="לפי הפשרה הזאת מחלקים את הסרגל לארבע משפחות.",
         say="לפי הַפְּשָׁרָה הזאת מחלקים את הסרגל לארבע משפחות.",
         cues=dict(en=["four"], he=["לארבע"])),
    dict(id="e2", en="Low Earth orbit, LEO: up to two thousand kilometers. Home to the space station, imaging satellites and internet networks.",
         he="מסלול נמוך, LEO: עד 2,000 ק״מ. כאן תחנת החלל, לווייני הצילום ורשתות האינטרנט.",
         say="מסלול נמוך, לִיאוֹ: עד אלפיים קילומטר. כאן תחנת החלל, לווייני הצילום ורשתות האינטרנט.",
         cues=dict(en=["Low", "space", "imaging", "internet"], he=["נמוך", "תחנת", "הצילום", "האינטרנט"])),
    dict(id="e3", en="Medium Earth orbit, MEO: above that, up to geostationary altitude. Home to the navigation satellites.",
         he="מסלול בינוני, MEO: מעליו, ועד הגובה הגאוסטציונרי. כאן לווייני הניווט.",
         say="מסלול בינוני, מִיאוֹ: מעליו, ועד הַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי. כאן לווייני הניווט.",
         cues=dict(en=["Medium", "navigation"], he=["בינוני", "הניווט"])),
    dict(id="e4", en="Geostationary orbit, GEO: not a zone, but a single circle above the equator.",
         he="מסלול גאוסטציונרי, GEO: לא אזור, אלא מעגל אחד מעל קו המשווה.",
         say="מסלול גֵּאוֹסְטַצְיוֹנָרִי, גִ׳יאוֹ: לא אזור, אלא מעגל אחד מעל קו המשווה.",
         cues=dict(en=["Geostationary", "circle"], he=["גאוסטציונרי", "מעגל"])),
    dict(id="e5", en="And highly elliptical orbit, HEO: defined by shape, not by altitude. An ellipse that crosses all the zones, twice every lap.",
         he="ומסלול אליפטי גבוה, HEO: מוגדר לפי צורה, לא לפי גובה. אליפסה שחוצה את כל האזורים, פעמיים בכל הקפה.",
         say="ומסלול אֶלִיפְּטִי גבוה, הִיאוֹ: מוגדר לפי צורה, לא לפי גּוֹבַהּ. אֶלִיפְּסָה שֶׁחוֹצָה את כל האזורים, פעמיים בכל הַקָּפָה.",
         cues=dict(en=["elliptical", "shape", "crosses"], he=["אליפטי", "צורה", "שחוצה"]), hold=0.5),
    dict(id="e6", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e7", en="Altitude is a deal. Up high: a large footprint and a long time. Down low: detail, strong signal, short delay.",
         he="הגובה הוא עסקה. למעלה: שטח כיסוי גדול וזמן ארוך. למטה: פירוט, אות חזק והשהיה קצרה.",
         say="הַגּוֹבַהּ הוא עִסְקָה. למעלה: שטח כיסוי גדול וזמן ארוך. למטה: פירוט, אות חזק וְהַשְׁהָיָה קצרה.",
         cues=dict(en=["Up", "Down"], he=["למעלה", "למטה"])),
    dict(id="e8", en="A satellite always sees less than half the globe. Ten times the distance: detail ten times coarser, and a signal a hundred times weaker.",
         he="לוויין רואה תמיד פחות מחצי כדור. ומרחק גדול פי עשרה: פרטים גסים פי עשרה, ואות חלש פי מאה.",
         say="לוויין רוֹאֶה תמיד פחות מחצי כדור. ומרחק גדול פי עשרה: פרטים גסים פי עשרה, ואות חלש פי מאה.",
         cues=dict(en=["half", "signal"], he=["מחצי", "ואות"])),
    dict(id="e9", en="Three families by altitude: low, medium and geostationary. And one by shape: highly elliptical.",
         he="שלוש משפחות לפי גובה: נמוך, בינוני וגאוסטציונרי. ואחת לפי צורה: אליפטי גבוה.",
         say="שלוש משפחות לפי גּוֹבַהּ: נמוך, בינוני וְגֵאוֹסְטַצְיוֹנָרִי. ואחת לפי צורה: אֶלִיפְּטִי גבוה.",
         cues=dict(en=["low", "shape"], he=["נמוך", "צורה"]), hold=0.4),
    dict(id="e10", en="Low and medium orbits are ranges, thousands of kilometers wide. Geostationary orbit is one number, exact to the kilometer. What's special about it? That's the next topic.",
         he="מסלול נמוך ובינוני הם טווחים של אלפי קילומטרים. מסלול גאוסטציונרי הוא מספר אחד, מדויק עד הקילומטר. מה מיוחד בו? זה הנושא הבא.",
         say="מסלול נמוך ובינוני הם טווחים של אלפי קילומטרים. מסלול גֵּאוֹסְטַצְיוֹנָרִי הוא מִסְפָּר אחד, מדויק עד הקילומטר. מה מיוחד בו? זה הנושא הבא.",
         cues=dict(en=["ranges", "one", "special", "next"], he=["טווחים", "אחד", "מיוחד", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E1": ["e1", "e2", "e3", "e4", "e5"],
           "E2": ["e6", "e7", "e8", "e9", "e10"]},
    "he": {"A": ["s1", "a1", "a2", "a3"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E1": ["e1", "e2", "e3", "e4", "e5"],
           "E2": ["e6", "e7", "e8", "e9", "e10"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "עָלֶיהָ", "homograph: aleha (about it) vs aliya (a rise)", "aleha"),
    ("a3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("b4", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("b4", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("c1", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c2", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("c2", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c3", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("c3", "וּמֵהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "u-me-ha-gova"),
    ("c3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("c6", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d1", "לַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "la-gova"),
    ("d2", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("d2", "מֵהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "me-ha-gova"),
    ("d2", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("d2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("d3", "וְהַשְׁהָיָה", "homograph: hash'haya (latency, delay) vs ha-shehiya (the stay)", "ve-hash'haya"),
    ("d4", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("d4", "מֵהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "me-ha-gova"),
    ("d4", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("d5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d5", "הַהַשְׁהָיָה", "homograph: hash'haya (latency, delay) vs ha-shehiya (the stay)", "ha-hash'haya"),
    ("e1", "הַפְּשָׁרָה", "homograph: ha-pshara (the compromise) vs hafshara (thawing)", "ha-pshara"),
    ("e2", "לִיאוֹ", "LEO said as a word, as in the field", "li-o"),
    ("e3", "מִיאוֹ", "MEO said as a word", "mi-o"),
    ("e3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("e3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("e4", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e4", "גִ׳יאוֹ", "GEO said as a word", "ji-o"),
    ("e5", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("e5", "הִיאוֹ", "HEO said as a word", "hi-o"),
    ("e5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e5", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("e5", "שֶׁחוֹצָה", "gender homograph: chotsa (she crosses; the subject is an ellipse) vs chotse", "she-chotsa"),
    ("e5", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("e7", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("e7", "עִסְקָה", "homograph: iska (a deal) vs aska (she dealt)", "iska"),
    ("e7", "וְהַשְׁהָיָה", "homograph: hash'haya (latency, delay) vs ha-shehiya (the stay)", "ve-hash'haya"),
    ("e8", "רוֹאֶה", "gender homograph: ro'e (he sees) vs ro'a (she sees)", "ro'e"),
    ("e9", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e9", "וְגֵאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ve-ge'o-statsyonari"),
    ("e9", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("e10", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("e10", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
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
