"""Apollo chapter 10, topic 1 summary video, "The radar principle: echo, range and direction" (2026-12-22): the narration,
one row per change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows
the material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers
can follow).

Single source of truth for build_timeline.py (run it with --video ch10_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/10-radar-and-sar/videos/t1.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Numbers follow topic 1 of the chapter (content/topic-01.html; fact log plan/01-sources.md f1 to f14): an echo from a
cliff after 2 s with sound at about 340 m/s puts the cliff at 340 m; cloud droplets about 0.01 mm, visible light about
half a micron, satellite radars 3 to 70 cm; very heavy rain weakens 3 to 6 cm waves (X and C), 24 cm (L) passes;
1904 on the Rhine: a bell when a barge passed a few hundred metres away, direction without distance (as IEEE says);
R = c t / 2: 300 m of light per microsecond, 150 m of range per microsecond; 500 us -> 75 km; 150 km -> 1,000 us; a
satellite at 700 km looking a little aside is about 850 km from the ground, echo after 5.7 ms; one metre of range needs
a few nanoseconds of timing; beamwidth theta = lambda / D in radians (1 rad = 57 degrees): 10 wavelengths -> 0.1 rad,
5 to 6 degrees, 100 -> half a degree; the US weather radar: 8.5 m dish, 10.5 cm, 81 wavelengths, a beam a little under
one degree; sidelobes 20 times weaker and more (the antenna of the simulation); an airport radar turns once in 4.8 s and
reaches 110 km; at 60 km a 1.5 degree beam smears a target over about 1.5 km; about 160 weather radars in the US.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one in short: how does a radar know how far, and in which direction?",
         he="סיכום קצר של הנושא הראשון: איך מכ״ם יודע כמה רחוק ובאיזה כיוון?",
         say="סיכום קָצָר של הנושא הראשון: איך מַכָּם יודע כמה רחוק ובאיזה כיוון?",
         cues=dict(en=["far", "direction"], he=["רחוק", "כיוון"]), hold=0.3),
    # ---- A · An echo, an active sensor, and clouds
    dict(id="a1", en="Shout at a cliff, and an echo returns two seconds later. Sound moves three hundred forty meters a second, there and back: the cliff is three hundred forty meters away.",
         he="צועקים מול מצוק, ואחרי שתי שניות חוזר הד. הקול נע 340 מטר בשנייה, הלוך וחזור, ולכן המצוק במרחק 340 מטר.",
         say="צועקים מול מצוק, ואחרי שתי שניות חוזר הד. הקול נָע שלוש מאות וארבעים מטר בשנייה, הלוך וחזור, ולכן המצוק במרחק שלוש מאות וארבעים מטר.",
         cues=dict(en=["Shout", "echo", "there", "cliff"], he=["צועקים", "הד", "הלוך", "המצוק"])),
    dict(id="a2", en="A radar does the same with a radio wave, at the speed of light. It's an active sensor, the flashlight and the eye at once, so night doesn't bother it.",
         he="מכ״ם עושה אותו דבר עם גל רדיו, במהירות האור. הוא חיישן אקטיבי: גם הפנס וגם העין. לכן לילה לא מפריע לו.",
         say="מַכָּם עושה אותו דבר עם גל רדיו, במהירות האור. הוא חיישן אקטיבי: גם הפנס וגם העין. לכן לילה לא מפריע לו.",
         cues=dict(en=["radio", "active", "night"], he=["רדיו", "אקטיבי", "לילה"])),
    dict(id="a3", en="And clouds? A cloud droplet is about a hundredth of a millimeter. Visible light, half a micron long, scatters off it, so the cloud is opaque.",
         he="ועננים? טיפת ענן היא כמאית מילימטר. אור נראה, באורך גל של כחצי מיקרון, מתפזר בה, ולכן הענן אטום.",
         say="ועננים? טיפת ענן היא כמאית מילימטר. אור נִרְאֶה, באורך גל של כחצי מיקרון, מתפזר בה, ולכן הענן אטום.",
         cues=dict(en=["droplet", "Visible", "opaque"], he=["טיפת", "נראה", "אטום"])),
    dict(id="a4", en="Satellite radars use waves of three to seventy centimeters, thousands of times longer than the drops. They cross the cloud as if it weren't there.",
         he="מכ״מים של לוויינים משדרים בגלים של 3 עד 70 ס״מ, ארוכים פי אלפים מהטיפות. הם עוברים את הענן כאילו לא היה שם.",
         say="מַכָּמִים של לוויינים משדרים בגלים של שלושה עד שבעים סנטימטרים, ארוכים פי אלפים מהטיפות. הם עוברים את הענן כאילו לא היה שָׁם.",
         cues=dict(en=["three", "thousands", "cross"], he=["שלושה", "אלפים", "עוברים"])),
    dict(id="a5", en="But not through everything: very heavy rain weakens waves of three to six centimeters. A twenty-four-centimeter wave gets through even that.",
         he="אבל לא דרך הכול: גשם כבד מאוד מחליש גלים של 3 עד 6 ס״מ. גל של 24 ס״מ עובר גם אותו.",
         say="אבל לא דרך הכול: גשם כבד מאוד מחליש גלים של שלושה עד שישה סנטימטרים. גל של עשרים וארבעה סנטימטרים עובר גם אותו.",
         cues=dict(en=["rain", "twenty-four-centimeter"], he=["גשם", "עשרים"]), hold=0.4),
    dict(id="a6", en="The idea is old: in nineteen-oh-four, a device on the Rhine rang a bell when a barge passed a few hundred meters away. It gave direction, not distance.",
         he="הרעיון ותיק. ב-1904 צלצל על הריין מכשיר כשדוברה חלפה, כמה מאות מטרים ממנו. הוא נתן כיוון, אבל לא מרחק.",
         say="הרעיון ותיק. באלף תשע מאות וארבע צִלְצֵל על הָרַיְין מכשיר כשדוברה חלפה, כמה מאות מטרים ממנו. הוא נתן כיוון, אבל לא מרחק.",
         cues=dict(en=["Rhine", "direction", "distance"], he=["הריין", "כיוון", "מרחק"]), hold=0.4),
    # ---- B · Range from the echo time
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The wave covers the distance twice, there and back. So the range equals the speed of light times the echo time, divided by two.",
         he="הגל עובר את המרחק פעמיים, הלוך וחזור. לכן הטווח שווה למהירות האור כפול זמן ההד, חלקי 2.",
         say="הגל עובר את המרחק פעמיים, הלוך וחזור. לכן הטווח שווה למהירות האור כפול זמן ההד, חֶלְקֵי שתיים.",
         cues=dict(en=["twice", "range", "light", "time", "two"], he=["פעמיים", "הטווח", "האור", "זמן", "שתיים"])),
    dict(id="b2", en="Light covers three hundred meters in a microsecond. Half that is the chapter's rule of thumb: each microsecond of waiting is a hundred fifty meters of range.",
         he="האור עובר 300 מטר במיקרו-שנייה. חצי מזה הוא כלל האצבע של הפרק: כל מיקרו-שנייה של המתנה היא 150 מטר של טווח.",
         say="האור עובר שלוש מאות מטר במיקרו-שנייה. חצי מזה הוא כלל האצבע של הפרק: כל מיקרו-שנייה של המתנה היא מאה וחמישים מטר של טווח.",
         cues=dict(en=["three", "Half", "hundred"], he=["שלוש", "חצי", "מאה"]), hold=0.3),
    dict(id="b3", en="An echo after five hundred microseconds: a target at seventy-five kilometers. A target at a hundred fifty kilometers: an echo after one millisecond.",
         he="הד אחרי 500 מיקרו-שניות: מטרה ב-75 ק״מ. מטרה ב-150 ק״מ: הד אחרי אלפית שנייה.",
         say="הד אחרי חמש מאות מיקרו-שניות: מטרה בשבעים וחמישה קילומטר. מטרה במאה וחמישים קילומטר: הד אחרי אלפית שנייה.",
         cues=dict(en=["five", "seventy-five", "hundred", "millisecond"], he=["חמש", "בשבעים", "במאה", "אלפית"])),
    dict(id="b4", en="The common mistake is forgetting to divide by two. Then every target looks twice as far as it is.",
         he="הטעות הנפוצה: לשכוח לחלק ב-2. ואז כל מטרה נראית רחוקה פי שניים ממה שהיא.",
         say="הטעות הנפוצה: לשכוח לחלק בשתיים. ואז כל מטרה נראית רחוקה פי שניים ממה שהיא.",
         cues=dict(en=["divide", "twice"], he=["לחלק", "פי"]), hold=0.3),
    dict(id="b5", en="From space: a satellite seven hundred kilometers up, looking slightly aside, is about eight hundred fifty kilometers from the ground. Its echo returns after five point seven milliseconds.",
         he="ומהחלל: לוויין בגובה 700 ק״מ שמביט מעט הצידה נמצא כ-850 ק״מ מהקרקע. ההד חוזר אליו אחרי 5.7 אלפיות שנייה.",
         say="ומהחלל: לוויין בגובה שבע מאות קילומטר שמביט מעט הַצִּידָּה נמצא כשמונה מאות וחמישים קילומטר מהקרקע. ההד חוזר אליו אחרי חמש נקודה שבע אלפיות שנייה.",
         cues=dict(en=["seven", "eight", "five"], he=["שבע", "כשמונה", "חמש"])),
    # ---- C · Direction: the beam
    dict(id="T2", dur=0.6),
    dict(id="c1", en="One echo tells how far, not from where. For direction you need a flashlight, not a bare bulb: an antenna that listens one way at a time.",
         he="הד אחד אומר כמה רחוק, אבל לא מאיפה. בשביל כיוון צריך פנס, לא נורה חשופה: אנטנה שמקשיבה לכיוון אחד בכל פעם.",
         cues=dict(en=["where", "flashlight", "antenna"], he=["מאיפה", "פנס", "אנטנה"])),
    dict(id="c2", en="Straight ahead, the waves from all its parts add up; elsewhere, some cancel. The result is a main lobe, the beam, with weak sidelobes beside it.",
         he="מול האנטנה, הגלים מכל חלקיה מגיעים יחד ומתחזקים. בכיוונים אחרים חלקם מתבטלים. כך נוצרת אונה ראשית, האלומה, ולצידה אונות צד חלשות.",
         say="מול האנטנה, הגלים מכל חלקיה מגיעים יחד ומתחזקים. בכיוונים אחרים חלקם מתבטלים. כך נוצרת אוּנָּה ראשית, הָאֲלוּמָּה, ולצידה אוּנּוֹת צד חלשות.",
         cues=dict(en=["add", "cancel", "main", "sidelobes"], he=["יחד", "מתבטלים", "ראשית", "צד"])),
    dict(id="c3", en="The beamwidth is about the wavelength divided by the antenna's size, in radians. One radian is about fifty-seven degrees.",
         he="רוחב האלומה הוא בערך אורך הגל חלקי גודל האנטנה, ברדיאנים. רדיאן אחד הוא כ-57 מעלות.",
         say="רוחב הָאֲלוּמָּה הוא בְּעֵרֶךְ אורך הגל חֶלְקֵי גודל האנטנה, בְּרַדְיָאנִים. רַדְיָאן אחד הוא כחמישים ושבע מעלות.",
         cues=dict(en=["beamwidth", "wavelength", "size", "radian"], he=["רוחב", "אורך", "גודל", "רדיאן"])),
    dict(id="c4", en="The American weather radar: an eight-and-a-half-meter dish at ten and a half centimeters, eighty-one wavelengths. Its beam is a little under one degree.",
         he="מכ״ם מזג האוויר האמריקני: צלחת של 8.5 מטר בגל של 10.5 ס״מ, 81 אורכי גל. האלומה שלו קצת פחות ממעלה.",
         say="מַכָּם מזג האוויר האמריקני: צַלַּחַת של שמונה וחצי מטר בגל של עשרה וחצי סנטימטר, שמונים ואחד אורכי גל. הָאֲלוּמָּה שלו קצת פחות מִמַּעֲלָה.",
         cues=dict(en=["dish", "eighty-one", "degree"], he=["צלחת", "שמונים", "ממעלה"]), hold=0.3),
    dict(id="c5", en="Note: a bigger antenna gives a narrower beam, not a wider one. And the same dish at double the frequency gives a beam half as wide.",
         he="שימו לב לכיוון: אנטנה גדולה יותר נותנת אלומה צרה יותר, לא רחבה. ואותה צלחת בתדירות כפולה נותנת אלומה ברוחב חצי.",
         say="שימו לב לכיוון: אנטנה גדולה יותר נותנת אֲלוּמָּה צרה יותר, לא רחבה. ואותה צַלַּחַת בתדירות כפולה נותנת אֲלוּמָּה ברוחב חצי.",
         cues=dict(en=["bigger", "narrower", "double", "wide"], he=["גדולה", "צרה", "כפולה", "חצי"])),
    dict(id="c6", en="The radar assumes every echo came from the main lobe. So a very strong target in a sidelobe can appear in the wrong direction.",
         he="המכ״ם מניח שכל הד הגיע מהאונה הראשית. לכן מטרה חזקה מאוד באונת צד יכולה להופיע בכיוון הלא נכון.",
         say="הַמַּכָּם מניח שכל הד הגיע מֵהָאוּנָּה הראשית. לכן מטרה חזקה מאוד בְּאוּנַּת צד יכולה להופיע בכיוון הלא נכון.",
         cues=dict(en=["main", "sidelobe", "wrong"], he=["הראשית", "צד", "הלא"]), hold=0.4),
    # ---- D · Scanning: from range and direction to a map
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The echo time gives range, and where the beam pointed gives direction. Together, one point. To see everything, you turn the beam.",
         he="זמן ההד נותן טווח, והכיוון של האלומה באותו רגע נותן כיוון. יחד, נקודה אחת. כדי לראות הכול, מסובבים את האלומה.",
         say="זמן ההד נותן טווח, והכיוון של הָאֲלוּמָּה באותו רגע נותן כיוון. יחד, נקודה אחת. כדי לראות הכול, מְסוֹבְבִים את הָאֲלוּמָּה.",
         cues=dict(en=["range", "direction", "point", "turn"], he=["טווח", "כיוון", "נקודה", "מסובבים"])),
    dict(id="d2", en="An airport radar turns its beam every four point eight seconds, mapping out to a hundred ten kilometers. With no directional antenna, each target would be a ring, as in chapter one.",
         he="מכ״ם של שדה תעופה מסובב את האלומה פעם ב-4.8 שניות, וממפה עד 110 ק״מ. בלי אנטנה כיוונית, כל מטרה הייתה טבעת, כמו בפרק 1.",
         say="מַכָּם של שדה תעופה מְסוֹבֵב את הָאֲלוּמָּה פעם בארבע נקודה שמונה שניות, וּמְמַפֶּה עד מאה ועשרה קילומטר. בלי אנטנה כיוונית, כל מטרה הייתה טבעת, כמו בפרק אחד.",
         cues=dict(en=["four", "hundred", "ring"], he=["בארבע", "מאה", "טבעת"])),
    dict(id="d3", en="Even a narrow beam smears a target into an arc: at sixty kilometers, a one-and-a-half-degree beam spreads it over a kilometer and a half. Two targets a few hundred meters apart merge into one.",
         he="וגם אלומה צרה מורחת כל מטרה לקשת. ב-60 ק״מ, אלומה של מעלה וחצי מורחת אותה על כקילומטר וחצי. שתי מטרות במרחק כמה מאות מטרים ייראו כאחת.",
         say="וגם אֲלוּמָּה צרה מורחת כל מטרה לקשת. בשישים קילומטר, אֲלוּמָּה של מַעֲלָה וחצי מורחת אותה על כקילומטר וחצי. שתי מטרות במרחק כמה מאות מטרים ייראו כאחת.",
         cues=dict(en=["arc", "sixty", "kilometer", "one"], he=["לקשת", "בשישים", "כקילומטר", "כאחת"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: radar brings its own wave, so it sees at night, and centimeter waves pass through clouds.",
         he="שלושה דברים לקחת מהנושא. אחד: מכ״ם מביא את הגל שלו, ולכן רואה בלילה, וגלים של סנטימטרים עוברים בעננים.",
         say="שלושה דברים לקחת מהנושא. אחד: מַכָּם מביא את הגל שלו, ולכן רואה בלילה, וגלים של סנטימטרים עוברים בעננים.",
         cues=dict(en=["One", "night", "clouds"], he=["אחד", "בלילה", "בעננים"])),
    dict(id="e2", en="Two: range is the speed of light times the echo time, over two, for the round trip. Each microsecond is a hundred fifty meters.",
         he="שניים: הטווח הוא מהירות האור כפול זמן ההד, חלקי 2, כי הדרך הלוך וחזור. כל מיקרו-שנייה היא 150 מטר.",
         say="שניים: הטווח הוא מהירות האור כפול זמן ההד, חֶלְקֵי שתיים, כי הדרך הלוך וחזור. כל מיקרו-שנייה היא מאה וחמישים מטר.",
         cues=dict(en=["Two", "microsecond"], he=["שניים", "מיקרו-שנייה"])),
    dict(id="e3", en="Three: beamwidth is wavelength over antenna size. A narrow, turning beam builds a map, and smears each target across its width.",
         he="שלושה: רוחב האלומה הוא אורך הגל חלקי גודל האנטנה. אלומה צרה שמסתובבת בונה מפה, וכל מטרה נמרחת על רוחבה.",
         say="שלושה: רוחב הָאֲלוּמָּה הוא אורך הגל חֶלְקֵי גודל האנטנה. אֲלוּמָּה צרה שמסתובבת בונה מפה, וכל מטרה נמרחת על רוחבה.",
         cues=dict(en=["Three", "map"], he=["שלושה", "מפה"]), hold=0.5),
    dict(id="e4", en="Next topic: why radars transmit in pulses, and what it costs them: close targets they can't see, and distant ones in the wrong place.",
         he="בנושא הבא: למה מכ״ם משדר בפולסים, ומה זה עולה לו. מטרות קרובות שהוא לא רואה, ורחוקות שמופיעות במקום הלא נכון.",
         say="בנושא הבא: למה מַכָּם משדר בְּפּוּלְסִים, ומה זה עוֹלֶה לו. מטרות קרובות שהוא לא רואה, ורחוקות שמופיעות במקום הלא נכון.",
         cues=dict(en=["pulses", "close", "distant"], he=["בפולסים", "קרובות", "ורחוקות"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3"],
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
    ("s1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("a1", "נָע", "homograph: na (moves) vs no'a / ne'a", "na"),
    ("a2", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("a3", "נִרְאֶה", "homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("a4", "מַכָּמִים", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out; plural", "makamim"),
    ("a4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a6", "צִלְצֵל", "homograph: tsiltsel (rang) vs tsiltsal (a bell, a cymbal)", "tsiltsel"),
    ("a6", "הָרַיְין", "foreign name: the Rhine", "ha-rayn"),
    ("b1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b5", "הַצִּידָּה", "homograph: ha-tsida (to the side) vs ha-tseida (the provisions)", "ha-tsida"),
    ("c2", "אוּנָּה", "technical term: una (a lobe); the bare word can be read ona (a season)", "una"),
    ("c2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("c2", "אוּנּוֹת", "technical term: unot (lobes); the bare word can be read onot (seasons)", "unot"),
    ("c3", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("c3", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("c3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "בְּרַדְיָאנִים", "loanword (radians)", "be-radyanim"),
    ("c3", "רַדְיָאן", "loanword (radian)", "radyan"),
    ("c4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c4", "צַלַּחַת", "homograph: tsalachat (a dish) vs tsalachta (you succeeded, in some forms)", "tsalachat"),
    ("c4", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("c4", "מִמַּעֲלָה", "homograph: mi-ma'ala (than a degree) vs mi-ma'al (from above)", "mi-ma'ala"),
    ("c5", "אֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "aluma"),
    ("c5", "צַלַּחַת", "homograph: tsalachat (a dish) vs tsalachta (you succeeded, in some forms)", "tsalachat"),
    ("c5", "אֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "aluma"),
    ("c6", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("c6", "מֵהָאוּנָּה", "technical term: una (a lobe); the bare word can be read ona (a season)", "me-ha-una"),
    ("c6", "בְּאוּנַּת", "technical term: unat (the lobe of), construct; the bare word can be read be-onat", "be-unat"),
    ("d1", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d1", "מְסוֹבְבִים", "homograph: mesovevim (turn, rotate) vs musavim", "mesovevim"),
    ("d1", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d2", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("d2", "מְסוֹבֵב", "homograph: mesovev (turns) vs musav (turned)", "mesovev"),
    ("d2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d2", "וּמְמַפֶּה", "verb: u-memape (and maps); the bare word can be read u-mi-mapa (and from a map)", "u-memape"),
    ("d3", "אֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "aluma"),
    ("d3", "אֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "aluma"),
    ("d3", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mal'e", "ma'ala"),
    ("e1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("e2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e3", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("e3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e3", "אֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "aluma"),
    ("e4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("e4", "בְּפּוּלְסִים", "loanword (pulses)", "be-pulsim"),
    ("e4", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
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
