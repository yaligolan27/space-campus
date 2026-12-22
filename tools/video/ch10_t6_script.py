"""Apollo chapter 10, topic 6 summary video, "Advanced capabilities: polarization and interferometry" (2026-12-22): the
narration, one row per change on screen. The video opens the topic page and sums up the whole topic, so a learner who
already knows the material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes,
paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch10_t6; paths in videos.json) and for the script
document. Row format as in ch05_t3_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take; MARKED
lists every vocalized word of say and its reading.
Numbers follow topic 6 of the chapter (content/topic-06.html; fact log plan/01-sources.md): polarization = the direction
the electric field vibrates, H or V; channels HH, HV, VH, VV (transmit, then receive); surface scattering strong in VV,
volume (canopy) returns much HV, double bounce stands out in HH; colour SAR images are false colour (HH red, HV green, VV
blue in the chapter's demo); Sentinel-1 to the ground and back about 1,700 km, about 30 million wavelengths; in C band 14
mm of motion turns the phase half a circle, 28 mm a full turn, not 55 mm because the wave covers the move twice; a fringe
= half a wavelength along the line of sight: X 1.6 cm, C 2.8 cm, L 12 cm; a single millimetre shows (one part in a
billion of 850 km); a full turn looks like zero, a single image's phase is random (speckle): differences between two
images and counting turns; Sentinel-1 repeats every 12 days; InSAR; a volcano rising 10 cm, seen at 35 degrees: 8.2 cm
along the line of sight, just under 3 fringes in C, more than 5 in X, under 1 in L; 1993 Nature cover: Landers earthquake
(June 1992, M7.3, ERS-1); Venice's historic centre sinks about 1 mm a year; line of sight only: ascending and descending
passes combined; coherence: a forest loses its fringes in 12 days, L band keeps them; two antennas at once: height
(a DEM); 200 m apart -> about 55 m per fringe, 300 m -> 37 m; SRTM, February 2000, Endeavour, 60 m mast, about 80% of the
land, 30 m grid; the course book's single method is two (chapter note): time difference -> motion, place difference ->
height; bands: X 3.1 cm detail, C 5.5 cm workhorse (Sentinel-1), L 24 cm into forests (NISAR), P about 70 cm, wood in
forests (Biomass).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic six in short: what else can we learn from the returning wave?",
         he="סיכום קצר של הנושא השישי: מה עוד אפשר ללמוד מהגל שחוזר?",
         say="סיכום קָצָר של הנושא השישי: מה עוד אפשר ללמוד מהגל שחוזר?",
         cues=dict(en=["else", "wave"], he=["עוד", "מהגל"]), hold=0.3),
    # ---- A · Polarization
    dict(id="a1", en="A radio wave's electric field vibrates across its direction of travel, like a shaken rope: up and down, or side to side. That direction is the polarization: horizontal, H, or vertical, V.",
         he="השדה החשמלי של גל רדיו מתנודד לרוחב כיוון ההתקדמות, כמו חבל שמנערים: למעלה ולמטה, או מצד לצד. זה הקיטוב: אופקי, H, או אנכי, V.",
         say="השדה החשמלי של גל רדיו מתנודד לרוחב כיוון ההתקדמות, כמו חבל שמנערים: למעלה ולמטה, או מצד לצד. זה הקיטוב: אופקי, אֵייץ׳, או אנכי, וִי.",
         cues=dict(en=["vibrates", "rope", "polarization", "horizontal", "vertical"], he=["מתנודד", "חבל", "הקיטוב", "אופקי", "אנכי"])),
    dict(id="a2", en="Two letters name a channel, transmit then receive: HH, HV, VH and VV.",
         he="כל ערוץ נכתב בשתי אותיות, שידור ואז קליטה: HH, ‏HV, ‏VH ו-VV.",
         say="כל ערוץ נכתב בשתי אותיות, שידור ואז קליטה: אֵייץ׳ אֵייץ׳, אֵייץ׳ וִי, וִי אֵייץ׳, וְוִי וִי.",
         cues=dict(en=["letters", "transmit"], he=["אותיות", "שידור"])),
    dict(id="a3", en="Bare ground keeps the direction: strong in VV. A forest canopy scatters the wave and turns it: lots of HV. A wall and the ground make a double bounce: strong in HH.",
         he="קרקע חשופה שומרת על הכיוון: חזקה ב-VV. צמרת של יער מפזרת את הגל ומסובבת אותו: הרבה HV. קיר וקרקע יוצרים החזרה כפולה: חזקה ב-HH.",
         say="קרקע חשופה שומרת על הכיוון: חזקה בְּוִי וִי. צמרת של יער מפזרת את הגל ומסובבת אותו: הרבה אֵייץ׳ וִי. קיר וקרקע יוצרים הַחְזָרָה כפולה: חזקה בְּאֵייץ׳ אֵייץ׳.",
         cues=dict(en=["Bare", "forest", "lots", "double"], he=["חשופה", "יער", "הרבה", "כפולה"])),
    dict(id="a4", en="And a color SAR image is false color: one channel in red, one in green, one in blue.",
         he="ותמונת SAR צבעונית היא צבע מדומה: ערוץ אחד באדום, אחד בירוק ואחד בכחול.",
         say="ותמונת סָאר צבעונית היא צבע מְדוּמֶּה: ערוץ אחד באדום, אחד בירוק ואחד בכחול.",
         cues=dict(en=["false", "red", "blue"], he=["מדומה", "באדום", "בכחול"]), hold=0.4),
    # ---- B · Phase as a ruler
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The processor also keeps each pixel's phase. From Sentinel-1 to the ground and back is about thirty million wavelengths; the phase tells only where in the last one the wave arrived.",
         he="המעבד שומר לכל פיקסל גם את הפאזה. מ-Sentinel-1 לקרקע וחזרה יש כ-30 מיליון אורכי גל, והפאזה אומרת רק איפה בתוך האחרון הגל הגיע.",
         say="הַמְּעַבֵּד שומר לכל פיקסל גם את הַפָאזָה. מִסֶּנְטִינֶל אחת לקרקע וחזרה יש כשלושים מיליון אורכי גל, וְהַפָאזָה אומרת רק איפה בתוך האחרון הגל הגיע.",
         cues=dict(en=["phase", "thirty", "last"], he=["הפאזה", "כשלושים", "האחרון"])),
    dict(id="b2", en="Move the ground fourteen millimeters, and in C band the phase turns half a circle; at twenty-eight, a full turn. Not fifty-five, because the wave covers the move twice.",
         he="קרקע שזזה 14 מ״מ מסובבת את הפאזה בתחום C בחצי סיבוב, ו-28 מ״מ בסיבוב שלם. לא 55, כי הגל עובר את התזוזה פעמיים.",
         say="קרקע שזזה ארבעה עשר מילימטר מסובבת את הַפָאזָה בתחום סִי בחצי סיבוב, ועשרים ושמונה מילימטר בסיבוב שלם. לא חמישים וחמישה, כי הגל עובר את התזוזה פעמיים.",
         cues=dict(en=["fourteen", "half", "twenty-eight", "twice"], he=["ארבעה", "בחצי", "ועשרים", "פעמיים"])),
    dict(id="b3", en="So each full turn is half a wavelength along the line of sight: one point six centimeters in X, two point eight in C, twelve in L. And even a single millimeter shows.",
         he="לכן כל סיבוב שלם הוא חצי אורך גל לאורך קו הראייה: 1.6 ס״מ ב-X, ‏2.8 ב-C ו-12 ב-L. וגם מילימטר אחד כבר נראה.",
         say="לכן כל סיבוב שלם הוא חצי אורך גל לאורך קו הראייה: אחת נקודה שש סנטימטרים באקס, שתיים נקודה שמונה בְּסִי ושתים עשרה בְּאֶל. וגם מילימטר אחד כבר נִרְאֶה.",
         cues=dict(en=["half", "one", "two", "twelve", "millimeter"], he=["חצי", "אחת", "שתיים", "ושתים", "מילימטר"])),
    dict(id="b4", en="Two limits: a full turn looks like zero, and a single image's phase is random, from speckle. The fix: the difference between two images, and counting turns.",
         he="שתי מגבלות: סיבוב שלם נראה כמו אפס, והפאזה בתמונה אחת אקראית, בגלל הגרעיניות. הפתרון: הפרש בין שתי תמונות, וספירת סיבובים.",
         say="שתי מגבלות: סיבוב שלם נִרְאֶה כמו אפס, וְהַפָאזָה בתמונה אחת אקראית, בגלל הגרעיניות. הפתרון: הפרש בין שתי תמונות, וספירת סיבובים.",
         cues=dict(en=["limits", "zero", "random", "difference"], he=["מגבלות", "אפס", "אקראית", "הפרש"]), hold=0.4),
    # ---- C · Interferometry of motion
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Image the same area twice from the same spot in orbit, as Sentinel-1 does every twelve days, and subtract: the random part cancels, leaving only the change in distance. That's InSAR, and each fringe is half a wavelength.",
         he="מצלמים את אותו שטח פעמיים מאותו מקום במסלול, כמו Sentinel-1 כל 12 ימים, ומחסרים: החלק האקראי מתקזז, ונשאר רק השינוי במרחק. זו אינטרפרומטריה, InSAR, וכל פס הוא חצי אורך גל.",
         say="מצלמים את אותו שטח פעמיים מאותו מקום במסלול, כמו סֶנְטִינֶל אחת כל שנים עשר ימים, ומחסרים: החלק האקראי מתקזז, ונשאר רק השינוי במרחק. זו אינטרפרומטריה, אִינְסָאר, וכל פַּס הוא חצי אורך גל.",
         cues=dict(en=["twice", "twelve", "cancels", "InSAR", "half"], he=["פעמיים", "עשר", "מתקזז", "אינסאר", "חצי"])),
    dict(id="c2", en="A volcano rises ten centimeters. At thirty-five degrees, the radar sees eight point two along its line of sight: just under three fringes in C, over five in X, under one in L.",
         he="הר געש מתרומם ב-10 ס״מ. בזווית של 35 מעלות המכ״ם רואה לאורך קו הראייה 8.2 ס״מ: קצת פחות משלושה פסים ב-C, יותר מחמישה ב-X ופחות מאחד ב-L.",
         say="הר געש מתרומם בעשרה סנטימטרים. בזווית של שלושים וחמש מעלות הַמַּכָּם רואה לאורך קו הראייה שמונה נקודה שתיים סנטימטרים: קצת פחות משלושה פסים בְּסִי, יותר מחמישה באקס ופחות מאחד בְּאֶל.",
         cues=dict(en=["ten", "thirty-five", "eight", "three", "five"], he=["בעשרה", "שלושים", "שמונה", "משלושה", "מחמישה"])),
    dict(id="c3", en="In 1993, such a map of the Landers earthquake made the cover of Nature. And Venice's historic center sinks about a millimeter a year.",
         he="ב-1993 מפה כזאת של רעידת האדמה בלנדרס הופיעה על שער Nature. ומרכז ונציה ההיסטורי שוקע כמילימטר בשנה.",
         say="בשנת אלף תשע מאות תשעים ושלוש מפה כזאת של רעידת האדמה בְּלַנְדֶרְס הופיעה על שער נֵייצֶ׳ר. ומרכז ונציה ההיסטורי שוקע כמילימטר בשנה.",
         cues=dict(en=["1993", "Landers", "Venice's"], he=["בשנת", "בלנדרס", "ונציה"])),
    dict(id="c4", en="The fringes measure only motion along the line of sight. So ascending and descending passes, from the east and the west, are combined to separate vertical from east-west motion.",
         he="הפסים מודדים רק תזוזה לאורך קו הראייה. לכן משלבים מעבר עולה ומעבר יורד, ממזרח וממערב, כדי להפריד תנועה אנכית מתנועה ממזרח למערב.",
         say="הפסים מודדים רק תזוזה לאורך קו הראייה. לכן משלבים מַעֲבָר עוֹלֶה וּמַעֲבָר יוֹרֵד, ממזרח וממערב, כדי להפריד תנועה אנכית מתנועה ממזרח למערב.",
         cues=dict(en=["only", "ascending", "separate"], he=["רק", "עולה", "להפריד"])),
    dict(id="c5", en="And the cell must stay the same between the images: coherence. A forest loses its fringes within twelve days; long L waves reach the trunks and keep them.",
         he="והתא צריך להישאר אותו תא בין הצילומים: קוהרנטיות. ביער הפסים נמחקים תוך 12 ימים; הגל הארוך של L מגיע לגזעים ושומר עליהם.",
         say="והתא צריך להישאר אותו תא בין הצילומים: קוהרנטיות. ביער הפסים נמחקים תוך שנים עשר ימים; הגל הארוך של אֶל מגיע לגזעים ושומר עליהם.",
         cues=dict(en=["coherence", "forest", "trunks"], he=["קוהרנטיות", "ביער", "לגזעים"]), hold=0.4),
    # ---- D · Height maps from two antennas
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now two antennas at the same moment, a little apart. Nothing moves, but the difference in each point's distance to them depends on its height. The fringes are height contours: an elevation map.",
         he="ועכשיו שתי אנטנות באותו רגע, קרובות זו לזו. שום דבר לא זז, אבל ההפרש במרחק של כל נקודה אליהן תלוי בגובה שלה. הפסים הם קווי גובה: מפת גובה.",
         say="ועכשיו שתי אנטנות באותו רגע, קרובות זו לזו. שום דבר לא זז, אבל ההפרש במרחק של כל נקודה אליהן תלוי בַּגּוֹבַהּ שלה. הפסים הם קווי גּוֹבַהּ: מפת גּוֹבַהּ.",
         cues=dict(en=["two", "Nothing", "height", "contours"], he=["שתי", "זז", "תלוי", "קווי"])),
    dict(id="d2", en="Antennas two hundred meters apart give about fifty-five meters of height per fringe; three hundred meters, thirty-seven.",
         he="במרחק 200 מטר בין האנטנות כל פס הוא כ-55 מטר גובה, וב-300 מטר כ-37.",
         say="במרחק מאתיים מטר בין האנטנות כל פַּס הוא כחמישים וחמישה מטר גּוֹבַהּ, ובשלוש מאות מטר כשלושים ושבעה.",
         cues=dict(en=["two", "fifty-five", "thirty-seven"], he=["מאתיים", "כחמישים", "כשלושים"])),
    dict(id="d3", en="In 2000, the shuttle Endeavour flew SRTM, with a second antenna on a sixty-meter mast, and mapped about eighty percent of the land on a thirty-meter grid.",
         he="ב-2000 טסה המעבורת Endeavour במשימת SRTM, עם אנטנה שנייה על מוט של 60 מטר, ומיפתה כ-80% מהיבשה בסריג של 30 מטר.",
         say="באלפיים טסה המעבורת אֶנְדֶבֶר במשימת אֶס אָר טִי אֶם, עם אנטנה שנייה על מוט של שישים מטר, ומיפתה כשמונים אחוז מהיבשה בסריג של שלושים מטר.",
         cues=dict(en=["Endeavour", "sixty-meter", "eighty", "thirty-meter"], he=["אנדבר", "שישים", "כשמונים", "שלושים"])),
    dict(id="d4", en="The course book calls interferometry one method. It's two: a time difference from the same place measures motion; a place difference at the same time measures height.",
         he="בספר הקורס אינטרפרומטריה היא שיטה אחת. אלה שתיים: הפרש זמן מאותו מקום מודד תזוזה, והפרש מקום באותו זמן מודד גובה.",
         say="בְּסֵפֶר הקורס אינטרפרומטריה היא שיטה אחת. אלה שתיים: הפרש זמן מאותו מקום מודד תזוזה, והפרש מקום באותו זמן מודד גּוֹבַהּ.",
         cues=dict(en=["book", "two", "motion", "height"], he=["בספר", "שתיים", "תזוזה", "גובה"]), hold=0.4),
    # ---- E · Which wave to choose
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Which wave? Each band is a trade-off. X, three centimeters: fine detail. C, five and a half: the workhorse, Sentinel-1. L, twenty-four: into the forest, NISAR. P, about seventy: how much wood a forest holds, Biomass.",
         he="איזה גל לבחור? כל תחום הוא פשרה. X, ‏3 ס״מ: פרטים קטנים. C, ‏5.5: סוס העבודה, Sentinel-1. L, ‏24: חודר ליער, NISAR. P, כ-70: כמה עץ יש ביער, Biomass.",
         say="איזה גל לבחור? כל תחום הוא פשרה. אקס, שלושה סנטימטרים: פרטים קטנים. סִי, חמישה וחצי: סוס העבודה, סֶנְטִינֶל אחת. אֶל, עשרים וארבעה: חודר ליער, נִיסָאר. פִּי, כשבעים: כמה עץ יש ביער, בַּיוֹמָאס.",
         cues=dict(en=["trade-off", "X", "C", "L", "P"], he=["פשרה", "אקס", "סי", "אל", "פי"]), hold=0.5),
    # ---- F · Three things to take away; the next part
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: polarization tells how the wave scattered, and a color SAR image is false color.",
         he="שלושה דברים לקחת מהנושא. אחד: הקיטוב מספר איך הגל התפזר, ותמונת SAR צבעונית היא צבע מדומה.",
         say="שלושה דברים לקחת מהנושא. אחד: הקיטוב מספר איך הגל התפזר, ותמונת סָאר צבעונית היא צבע מְדוּמֶּה.",
         cues=dict(en=["One", "polarization", "false"], he=["אחד", "הקיטוב", "מדומה"])),
    dict(id="f2", en="Two: phase is a ruler. Each fringe is half a wavelength along the line of sight: two point eight centimeters for Sentinel-1.",
         he="שניים: הפאזה היא סרגל. כל פס הוא חצי אורך גל לאורך קו הראייה: 2.8 ס״מ ב-Sentinel-1.",
         say="שניים: הַפָאזָה היא סרגל. כל פַּס הוא חצי אורך גל לאורך קו הראייה: שתיים נקודה שמונה סנטימטרים בְּסֶנְטִינֶל אחת.",
         cues=dict(en=["Two", "ruler", "two"], he=["שניים", "סרגל", "שתיים"])),
    dict(id="f3", en="Three: interferometry needs coherence. Two times measure motion; two places measure height.",
         he="שלושה: אינטרפרומטריה צריכה קוהרנטיות. שני זמנים מודדים תזוזה, ושני מקומות מודדים גובה.",
         say="שלושה: אינטרפרומטריה צריכה קוהרנטיות. שני זמנים מודדים תזוזה, ושני מקומות מודדים גּוֹבַהּ.",
         cues=dict(en=["Three", "times", "places"], he=["שלושה", "זמנים", "מקומות"]), hold=0.5),
    dict(id="f4", en="That's the end of the road, from an echo's time to a picture of the world. In the chapter summary, we'll run the whole chain once, and plan a radar mission of your own.",
         he="זה סוף הדרך, מזמן של הד לתמונה של העולם. בסיכום הפרק נעבור על כל השרשרת פעם אחת, ותתכננו משימת מכ״ם משלכם.",
         say="זה סוף הדרך, מזמן של הד לתמונה של העולם. בסיכום הפרק נעבור על כל השרשרת פעם אחת, ותתכננו משימת מַכָּם משלכם.",
         cues=dict(en=["end", "summary", "mission"], he=["סוף", "בסיכום", "משימת"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "e1"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "e1"],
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
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("a1", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a1", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a2", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a2", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a2", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a2", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a2", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a2", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a2", "וְוִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "ve-vi"),
    ("a2", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a3", "בְּוִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "be-vi"),
    ("a3", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a3", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a3", "וִי", "an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav", "vi"),
    ("a3", "הַחְזָרָה", "homograph: hachzara (a return, a bounce) vs hechzira (she returned)", "hachzara"),
    ("a3", "בְּאֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "be-eich"),
    ("a3", "אֵייץ׳", "an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich", "eich"),
    ("a4", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("a4", "מְדוּמֶּה", "homograph: medume (simulated) vs medame (mimics)", "medume"),
    ("b1", "הַמְּעַבֵּד", "homograph: me'abed (a processor) vs ma'bada (a lab)", "ha-me'abed"),
    ("b1", "הַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ha-faza"),
    ("b1", "מִסֶּנְטִינֶל", "foreign name: Sentinel", "mi-sentinel"),
    ("b1", "וְהַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ve-ha-faza"),
    ("b2", "הַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ha-faza"),
    ("b2", "סִי", "an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record)", "si"),
    ("b3", "בְּסִי", "an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record)", "be-si"),
    ("b3", "בְּאֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "be-el"),
    ("b3", "נִרְאֶה", "homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("b4", "נִרְאֶה", "homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("b4", "וְהַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ve-ha-faza"),
    ("c1", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("c1", "אִינְסָאר", "acronym read as a word: insar (InSAR, interferometric SAR)", "insar"),
    ("c1", "פַּס", "homograph: pas (a stripe, a fringe) vs pes / pas (passed)", "pas"),
    ("c2", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("c2", "בְּסִי", "an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record)", "be-si"),
    ("c2", "בְּאֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "be-el"),
    ("c3", "בְּלַנְדֶרְס", "foreign name: Landers (California)", "be-landers"),
    ("c3", "נֵייצֶ׳ר", "foreign name: the journal Nature", "neicher"),
    ("c4", "מַעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "ma'avar"),
    ("c4", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("c4", "וּמַעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "u-ma'avar"),
    ("c4", "יוֹרֵד", "homograph: yored (descending) vs yarad (went down)", "yored"),
    ("c5", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("d1", "בַּגּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "ba-govah"),
    ("d1", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("d1", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("d2", "פַּס", "homograph: pas (a stripe, a fringe) vs pes / pas (passed)", "pas"),
    ("d2", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("d3", "אֶנְדֶבֶר", "foreign name: Endeavour (the space shuttle)", "endever"),
    ("d3", "אֶס", "an English letter name inside an acronym read letter by letter (S): es", "es"),
    ("d3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("d3", "טִי", "an English letter name inside an acronym read letter by letter (T): ti", "ti"),
    ("d3", "אֶם", "an English letter name inside an acronym read letter by letter (M): em; unvocalized also im (if) or em (a mother)", "em"),
    ("d4", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("d4", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("e1", "סִי", "an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record)", "si"),
    ("e1", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("e1", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("e1", "נִיסָאר", "foreign name: NISAR", "nisar"),
    ("e1", "פִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "pi"),
    ("e1", "בַּיוֹמָאס", "foreign name: Biomass (the ESA satellite)", "bayomas"),
    ("f1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("f1", "מְדוּמֶּה", "homograph: medume (simulated) vs medame (mimics)", "medume"),
    ("f2", "הַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ha-faza"),
    ("f2", "פַּס", "homograph: pas (a stripe, a fringe) vs pes / pas (passed)", "pas"),
    ("f2", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("f3", "גּוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "govah"),
    ("f4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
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
