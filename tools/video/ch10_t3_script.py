"""Apollo chapter 10, topic 3 summary video, "Resolution: range, pulse compression and azimuth" (2026-12-22): the
narration, one row per change on screen. The video opens the topic page and sums up the whole topic, so a learner who
already knows the material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes,
paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch10_t3; paths in videos.json) and for the script
document. Row format as in ch05_t3_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take; MARKED
lists every vocalized word of say and its reading.
Numbers follow topic 3 of the chapter (content/topic-03.html; fact log plan/01-sources.md): resolution is the smallest gap
between two points that still appear as two; two echoes separate if the targets are at least half a pulse length apart
(the second echo covers the extra distance twice): Delta R = c tau / 2, the same formula as the blind range; 1 us -> 150 m;
1 m needs 6.7 ns; a pulse 150 times shorter carries 150 times less energy at the same power; the chirp (LFM): frequency
rising at a steady rate along the pulse; correlation with a copy (chapter 9) compresses it to a peak of width c / (2B);
the pulse duration leaves the formula; Sentinel-1: pulses up to 100 us (30 km of wave in the air), bandwidth up to
100 MHz -> 1.5 m; TerraSAR-X 300 MHz -> 0.5 m; a longer chirp adds energy (signal to noise), not sharpness; real-antenna
azimuth resolution R lambda / D grows with range; Sentinel-1: 12.3 m antenna, 5.5 cm, 850 km -> 3.8 km; names (chapter
authors' note): "מפתח" is the antenna size D, the angle lambda / D is "רוחב אלומה" (the course book calls the angle
"מפתח האנטנה"); improving: shorter waves stop passing clouds, the antenna must fit a rocket; a phased array steers by a
phase difference between elements, nothing moves; Sentinel-1 steers about 25 degrees in elevation; steering does not
narrow the beam; 500 km x 0.03 m / 1 m = 15 km antenna; the largest SAR antennas today are 12 m reflectors (NISAR,
Biomass); the satellite flies at 7.5 km/s.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three in short: how close can two targets be, and still look like two?",
         he="סיכום קצר של הנושא השלישי: כמה קרובות יכולות להיות שתי מטרות, ועדיין להיראות שתיים?",
         say="סיכום קָצָר של הנושא השלישי: כמה קרובות יכולות להיות שתי מטרות, ועדיין להיראות שתיים?",
         cues=dict(en=["close", "two"], he=["קרובות", "שתיים"]), hold=0.3),
    # ---- A · Range resolution
    dict(id="a1", en="Resolution is the smallest gap at which two points still look like two. Along the range and across it, each runs into its own wall.",
         he="רזולוציה היא המרחק הקטן ביותר שבו שתי נקודות עדיין נראות שתיים. לאורך הטווח ולרוחבו, כל אחת נתקלת בקיר משלה.",
         say="רזולוציה היא המרחק הקטן ביותר שבו שתי נקודות עדיין נִרְאוֹת שתיים. לאורך הטווח ולרוחבו, כל אחת נתקלת בקיר משלה.",
         cues=dict(en=["smallest", "two", "wall"], he=["הקטן", "שתיים", "בקיר"])),
    dict(id="a2", en="Two targets, one behind the other. Each echo lasts as long as the pulse, and if the echoes overlap they merge into one lump. They separate only when the targets are half a pulse length apart: the second echo covers the extra distance twice.",
         he="שתי מטרות זו מאחורי זו. כל הד נמשך כמו הפולס, ואם ההדים חופפים הם מתמזגים לגוש אחד. הם נפרדים רק כשהמטרות רחוקות חצי מאורך הפולס: ההד השני עובר את המרחק הנוסף פעמיים.",
         say="שתי מטרות זו מאחורי זו. כל הד נמשך כמו הַפּוּלְס, ואם ההדים חופפים הם מתמזגים לגוש אחד. הם נפרדים רק כשהמטרות רחוקות חצי מאורך הַפּוּלְס: ההד השני עובר את המרחק הנוסף פעמיים.",
         cues=dict(en=["behind", "merge", "half", "twice"], he=["מאחורי", "מתמזגים", "חצי", "פעמיים"])),
    dict(id="a3", en="So range resolution is again the speed of light times the pulse duration, over two, like the blind range. A microsecond pulse separates targets a hundred fifty meters apart: enough for planes, not for buildings.",
         he="לכן רזולוציית הטווח היא שוב cτ/2, כמו הטווח העיוור. פולס של מיקרו-שנייה מפריד מטרות במרחק 150 מטר: מספיק למטוסים, לא לבניינים.",
         say="לכן רזולוציית הטווח היא שוב מהירות האור כפול מֶשֶׁךְ הַפּוּלְס, חֶלְקֵי שתיים, כמו הטווח העיוור. פּוּלְס של מיקרו-שנייה מפריד מטרות במרחק מאה וחמישים מטר: מספיק למטוסים, לא לבניינים.",
         cues=dict(en=["again", "blind", "microsecond", "planes"], he=["שוב", "העיוור", "מיקרו-שנייה", "למטוסים"])),
    dict(id="a4", en="One meter would need a pulse of six point seven nanoseconds, with a hundred fifty times less energy. From orbit, its echo would drown in noise.",
         he="למטר צריך פולס של 6.7 ננו-שניות, עם אנרגיה קטנה פי 150. ממסלול, ההד שלו ייבלע ברעש.",
         say="למטר צריך פּוּלְס של שש נקודה שבע ננו-שניות, עם אנרגיה קטנה פי מאה וחמישים. ממסלול, ההד שלו ייבלע ברעש.",
         cues=dict(en=["meter", "energy", "noise"], he=["למטר", "אנרגיה", "ברעש"]), hold=0.4),
    # ---- B · Chirp and pulse compression
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The way out is a long pulse, full of energy, with a signature. In a chirp, named after a bird's call, the frequency rises steadily from start to end.",
         he="הפתרון: פולס ארוך ומלא אנרגיה, עם חתימה. ב-chirp, על שם ציוץ של ציפור, התדירות עולה בקצב קבוע מתחילתו ועד סופו.",
         say="הפתרון: פּוּלְס ארוך ומלא אנרגיה, עם חתימה. בְּצִ׳ירְפּ, על שם ציוץ של ציפור, התדירות עוֹלָה בקצב קבוע מתחילתו ועד סופו.",
         cues=dict(en=["long", "bird's", "frequency"], he=["ארוך", "ציוץ", "התדירות"])),
    dict(id="b2", en="The receiver correlates the echo with a copy of the pulse, as in chapter nine. Only at the exact shift do the frequencies match, and the long pulse compresses into one narrow peak.",
         he="במקלט עושים להד קורלציה עם עותק של הפולס, כמו בפרק 9. רק בהזזה המדויקת התדירויות מתאימות, והפולס הארוך נדחס לפסגה צרה.",
         say="בַּמַּקְלֵט עושים להד קורלציה עם עותק של הַפּוּלְס, כמו בפרק תשע. רק בהזזה המדויקת התדירויות מתאימות, וְהַפּוּלְס הארוך נדחס לפסגה צרה.",
         cues=dict(en=["copy", "exact", "narrow"], he=["עותק", "המדויקת", "צרה"])),
    dict(id="b3", en="The peak's width depends only on the bandwidth B, the span of frequencies swept: range resolution is c over twice B. The pulse duration has left the formula, free to carry energy.",
         he="רוחב הפסגה תלוי רק ברוחב הסרט B, טווח התדרים שנסרק: רזולוציית הטווח היא c חלקי 2B. משך הפולס יצא מהנוסחה, והוא חופשי לשאת אנרגיה.",
         say="רוחב הפסגה תלוי רק ברוחב הסרט, בִּי, טווח הַתְּדָרִים שנסרק: רזולוציית הטווח היא מהירות האור חֶלְקֵי פעמיים בִּי. מֶשֶׁךְ הַפּוּלְס יצא מהנוסחה, והוא חופשי לשאת אנרגיה.",
         cues=dict(en=["bandwidth", "span", "twice", "free"], he=["הסרט", "התדרים", "פעמיים", "חופשי"])),
    dict(id="b4", en="Sentinel-1's pulses last up to a hundred microseconds, thirty kilometers of wave in the air, with up to a hundred megahertz of bandwidth: one and a half meters.",
         he="ב-Sentinel-1 הפולסים נמשכים עד 100 מיקרו-שניות, 30 ק״מ של גל באוויר, ברוחב סרט של עד 100 מגה-הרץ: 1.5 מטר.",
         say="בְּסֶנְטִינֶל אחת הַפּוּלְסִים נמשכים עד מאה מיקרו-שניות, שלושים קילומטר של גל באוויר, ברוחב סרט של עד מאה מֵגָה-הֶרְץ: מטר וחצי.",
         cues=dict(en=["hundred", "thirty", "one"], he=["מאה", "שלושים", "וחצי"])),
    dict(id="b5", en="And a longer chirp isn't sharper: it adds energy against the noise. Sharpness comes only from bandwidth.",
         he="ו-chirp ארוך יותר לא חד יותר: הוא מוסיף אנרגיה מול הרעש. החדות באה רק מרוחב הסרט.",
         say="וְצִ׳ירְפּ ארוך יותר לא חד יותר: הוא מוסיף אנרגיה מול הרעש. החדות באה רק מרוחב הסרט.",
         cues=dict(en=["longer", "energy", "bandwidth"], he=["ארוך", "אנרגיה", "מרוחב"]), hold=0.5),
    # ---- C · Azimuth resolution
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Now two targets at the same range, side by side. Their echoes arrive together; only direction separates them, and the beam is about lambda over D wide.",
         he="ועכשיו שתי מטרות באותו מרחק, זו לצד זו. ההדים מגיעים יחד, ורק הכיוון מפריד ביניהן. והאלומה רחבה כ-λ/D.",
         say="ועכשיו שתי מטרות באותו מרחק, זו לצד זו. ההדים מגיעים יחד, ורק הכיוון מפריד ביניהן. וְהָאֲלוּמָּה רחבה בְּעֵרֶךְ לַמְדָה חֶלְקֵי דִּי.",
         cues=dict(en=["same", "direction", "lambda"], he=["מרחק", "הכיוון", "למדה"])),
    dict(id="c2", en="So the beam's footprint is the azimuth resolution: the range, times the wavelength, over the antenna length.",
         he="רוחב הכתם של האלומה הוא רזולוציית האזימוט: המרחק, כפול אורך הגל, חלקי אורך האנטנה.",
         say="רוחב הכתם של הָאֲלוּמָּה הוא רזולוציית הָאַזִּימוּט: המרחק, כפול אורך הגל, חֶלְקֵי אורך האנטנה.",
         cues=dict(en=["azimuth", "range", "wavelength", "length"], he=["האזימוט", "המרחק", "הגל", "אורך"])),
    dict(id="c3", en="Sentinel-1: a twelve point three meter antenna, a five point five centimeter wave, eight hundred fifty kilometers. The footprint: three point eight kilometers, a whole village.",
         he="ב-Sentinel-1: אנטנה של 12.3 מטר, גל של 5.5 ס״מ, 850 ק״מ. הכתם: 3.8 ק״מ, כפר שלם.",
         say="בְּסֶנְטִינֶל אחת: אנטנה של שתים עשרה נקודה שלוש מטר, גל של חמש נקודה חמש סנטימטרים, שמונה מאות וחמישים קילומטר. הכתם: שלוש נקודה שמונה קילומטר, כפר שלם.",
         cues=dict(en=["twelve", "five", "eight", "three", "village"], he=["שתים", "חמש", "שמונה", "שלוש", "כפר"])),
    dict(id="c4", en="Unlike range resolution, this one depends on distance: twice as far, twice as coarse.",
         he="ובניגוד לרזולוציית הטווח, זו תלויה במרחק: פי 2 רחוק יותר, פי 2 גרוע יותר.",
         say="ובניגוד לרזולוציית הטווח, זו תלויה במרחק: פי שתיים רחוק יותר, פי שתיים גרוע יותר.",
         cues=dict(en=["Unlike", "distance", "twice"], he=["ובניגוד", "במרחק", "שתיים"]), hold=0.4),
    dict(id="c5", en="On names: the antenna's size, D, is its aperture. The course book gives that name to the angle lambda over D; here, that angle is the beamwidth.",
         he="ועל השמות: לגודל האנטנה, D, קוראים מפתח. בספר הקורס כך נקראת הזווית λ/D. כאן הזווית היא רוחב האלומה.",
         say="ועל השמות: לגודל האנטנה, דִּי, קוראים מִפְתָּח. בְּסֵפֶר הקורס כך נקראת הזווית לַמְדָה חֶלְקֵי דִּי. כאן הזווית היא רוחב הָאֲלוּמָּה.",
         cues=dict(en=["aperture", "book", "beamwidth"], he=["מפתח", "בספר", "האלומה"]), hold=0.4),
    dict(id="c6", en="To improve it: shorter waves, but too short and they stop passing through clouds. Or a bigger antenna, but it has to fit in a rocket.",
         he="איך משפרים? גל קצר יותר, אבל קצר מדי כבר לא עובר בעננים. או אנטנה גדולה יותר, אבל היא צריכה להיכנס לטיל.",
         say="איך משפרים? גל קָצָר יותר, אבל קָצָר מדי כבר לא עובר בעננים. או אנטנה גדולה יותר, אבל היא צריכה להיכנס לטיל.",
         cues=dict(en=["shorter", "clouds", "bigger", "rocket"], he=["קצר", "בעננים", "גדולה", "לטיל"])),
    # ---- D · Phased array; the 15-kilometer antenna
    dict(id="T3", dur=0.6),
    dict(id="d1", en="A phased array is a row of small elements sending the same wave. Shift each one's phase a little more than its neighbor's, and the wavefront tilts: the beam turns, and nothing moves.",
         he="מערך מופע הוא שורה של רכיבים קטנים שמשדרים אותו גל. מזיזים את הפאזה של כל רכיב קצת יותר מהשכן, והחזית נוטה: האלומה פונה, ושום דבר לא זז.",
         say="מערך מופע הוא שורה של רכיבים קטנים שמשדרים אותו גל. מזיזים את הַפָאזָה של כל רכיב קצת יותר מהשכן, והחזית נוטה: הָאֲלוּמָּה פונה, ושום דבר לא זז.",
         cues=dict(en=["phased", "phase", "tilts", "nothing"], he=["מופע", "הפאזה", "נוטה", "זז"])),
    dict(id="d2", en="Sentinel-1's antenna is such an array, steering its beam over about twenty-five degrees in elevation. But steering doesn't narrow the beam.",
         he="גם האנטנה של Sentinel-1 היא מערך כזה, ומכוונת את האלומה בגובה, בטווח של כ-25 מעלות. אבל כיוון לא מצר את האלומה.",
         say="גם האנטנה של סֶנְטִינֶל אחת היא מערך כזה, ומכוונת את הָאֲלוּמָּה בְּגוֹבַהּ, בטווח של כעשרים וחמש מעלות. אבל כיוון לא מֵצֵר את הָאֲלוּמָּה.",
         cues=dict(en=["array", "twenty-five", "narrow"], he=["מערך", "וחמש", "מצר"]), hold=0.4),
    dict(id="d3", en="Now the wall. From five hundred kilometers, at three centimeters, one-meter detail needs an antenna the range times the wavelength over one meter: fifteen kilometers.",
         he="ועכשיו הקיר. מ-500 ק״מ, בגל של 3 ס״מ, פרטים של מטר דורשים אנטנה באורך המרחק כפול אורך הגל חלקי מטר: 15 קילומטרים.",
         say="ועכשיו הקיר. מחמש מאות קילומטר, בגל של שלושה סנטימטרים, פרטים של מטר דורשים אנטנה באורך המרחק כפול אורך הגל חֶלְקֵי מטר: חמישה עשר קילומטרים.",
         cues=dict(en=["wall", "five", "three", "fifteen"], he=["הקיר", "מחמש", "שלושה", "חמישה"])),
    dict(id="d4", en="The largest SAR antennas today, on NISAR and Biomass, are twelve-meter reflectors. But the satellite flies at seven and a half kilometers a second.",
         he="האנטנות הגדולות ביותר ב-SAR היום, של NISAR ושל Biomass, הן רפלקטורים של 12 מטר. אבל הלוויין טס 7.5 ק״מ בשנייה.",
         say="האנטנות הגדולות ביותר בְּסָאר היום, של נִיסָאר ושל בַּיוֹמָאס, הן רפלקטורים של שתים עשרה מטר. אבל הלוויין טס שבעה וחצי קילומטר בשנייה.",
         cues=dict(en=["largest", "twelve-meter", "seven"], he=["הגדולות", "שתים", "שבעה"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: a simple pulse resolves half its length in the air. Short is sharp, but weak.",
         he="שלושה דברים לקחת מהנושא. אחד: פולס פשוט מפריד חצי מאורכו באוויר. קצר הוא חד, אבל חלש.",
         say="שלושה דברים לקחת מהנושא. אחד: פּוּלְס פשוט מפריד חצי מאורכו באוויר. קָצָר הוא חד, אבל חלש.",
         cues=dict(en=["One", "Short"], he=["אחד", "קצר"])),
    dict(id="e2", en="Two: a compressed chirp resolves c over twice the bandwidth, and its length is free for energy.",
         he="שניים: chirp דחוס מפריד c חלקי פעמיים רוחב הסרט, והאורך שלו חופשי לאנרגיה.",
         say="שניים: צִ׳ירְפּ דחוס מפריד מהירות האור חֶלְקֵי פעמיים רוחב הסרט, והאורך שלו חופשי לאנרגיה.",
         cues=dict(en=["Two", "bandwidth"], he=["שניים", "הסרט"])),
    dict(id="e3", en="Three: in azimuth, a real antenna resolves the range times lambda over D. From orbit, one meter needs kilometers of antenna.",
         he="שלושה: באזימוט, אנטנה אמיתית מפרידה R·λ/D. ממסלול, לפרטים של מטר צריך קילומטרים של אנטנה.",
         say="שלושה: בָּאַזִּימוּט, אנטנה אמיתית מפרידה אָר כפול לַמְדָה חֶלְקֵי דִּי. ממסלול, לפרטים של מטר צריך קילומטרים של אנטנה.",
         cues=dict(en=["Three", "orbit"], he=["שלושה", "ממסלול"]), hold=0.5),
    dict(id="e4", en="Next topic: how a twelve-meter antenna mimics one kilometers long, using the satellite's motion and the Doppler effect. Synthetic aperture radar.",
         he="בנושא הבא: איך אנטנה של 12 מטר מדמה אנטנה של קילומטרים, בעזרת התנועה של הלוויין ואפקט דופלר: מכ״ם מפתח סינתטי.",
         say="בנושא הבא: איך אנטנה של שתים עשרה מטר מְדַמָּה אנטנה של קילומטרים, בעזרת התנועה של הלוויין ואפקט דּוֹפְּלֶר: מַכָּם מִפְתָּח סִינְתֶּטִי.",
         cues=dict(en=["twelve-meter", "Doppler", "Synthetic"], he=["שתים", "דופלר", "סינתטי"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"]},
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
    ("a1", "נִרְאוֹת", "homograph: nir'ot (look, appear) vs nir'ut (visibility)", "nir'ot"),
    ("a2", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("a2", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("a3", "מֶשֶׁךְ", "homograph: meshech (the duration of) vs moshech (pulls) / mashach", "meshech"),
    ("a3", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("a3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("a3", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("a4", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("b1", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("b1", "בְּצִ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "be-chirp"),
    ("b1", "עוֹלָה", "homograph: ola (rises) vs ala (cost) / ole", "ola"),
    ("b2", "בַּמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ba-maklet"),
    ("b2", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("b2", "וְהַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ve-ha-puls"),
    ("b3", "בִּי", "an English letter name inside an acronym read letter by letter (B): bi; unvocalized also bi (in me)", "bi"),
    ("b3", "הַתְּדָרִים", "technical term: tdarim (frequencies); pointed so the voice does not read tidrim or tadirim", "ha-tdarim"),
    ("b3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b3", "בִּי", "an English letter name inside an acronym read letter by letter (B): bi; unvocalized also bi (in me)", "bi"),
    ("b3", "מֶשֶׁךְ", "homograph: meshech (the duration of) vs moshech (pulls) / mashach", "meshech"),
    ("b3", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("b4", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("b4", "הַפּוּלְסִים", "loanword plural: pulsim (pulses)", "ha-pulsim"),
    ("b4", "מֵגָה-הֶרְץ", "loanword unit: mega-herts (megahertz)", "mega-herts"),
    ("b5", "וְצִ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "ve-chirp"),
    ("c1", "וְהָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ve-ha-aluma"),
    ("c1", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("c1", "לַמְדָה", "the Greek letter lambda (wavelength): lamda", "lamda"),
    ("c1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c1", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("c2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("c2", "הָאַזִּימוּט", "technical term: azimut (azimuth: the direction across the beam, along the track for SAR)", "ha-azimut"),
    ("c2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("c5", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("c5", "מִפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "miftach"),
    ("c5", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("c5", "לַמְדָה", "the Greek letter lambda (wavelength): lamda", "lamda"),
    ("c5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c5", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("c5", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("c6", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("c6", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("d1", "הַפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "ha-faza"),
    ("d1", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d2", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("d2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d2", "בְּגוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "be-govah"),
    ("d2", "מֵצֵר", "homograph: metser (narrows) vs metsar (a strait) / meitsar (distress)", "metser"),
    ("d2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d4", "בְּסָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "be-sar"),
    ("d4", "נִיסָאר", "foreign name: NISAR", "nisar"),
    ("d4", "בַּיוֹמָאס", "foreign name: Biomass (the ESA satellite)", "bayomas"),
    ("e1", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("e1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("e2", "צִ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "chirp"),
    ("e2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e3", "בָּאַזִּימוּט", "technical term: azimut (azimuth: the direction across the beam, along the track for SAR)", "ba-azimut"),
    ("e3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("e3", "לַמְדָה", "the Greek letter lambda (wavelength): lamda", "lamda"),
    ("e3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e3", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("e4", "מְדַמָּה", "homograph: medama (mimics, f.: the antenna) vs dima (imagined)", "medama"),
    ("e4", "דּוֹפְּלֶר", "foreign name: Doppler", "dopler"),
    ("e4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("e4", "מִפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "miftach"),
    ("e4", "סִינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "sinteti"),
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
