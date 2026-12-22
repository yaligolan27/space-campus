"""Apollo chapter 10, topic 2 summary video, "Pulses: PRF, blind range, ambiguity and the radar equation" (2026-12-22):
the narration, one row per change on screen. The video opens the topic page and sums up the whole topic, so a learner who
already knows the material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes,
paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch10_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/10-radar-and-sar/videos/t2.script.md). Row format as in ch05_t3_script.py and
ch10_t1_script.py (en, he = caption, say = what the Hebrew voice reads, dur, hold, cues); TAKES lists the rows of each
narration take; MARKED lists every vocalized word of say and its reading.
Numbers follow topic 2 of the chapter (content/topic-02.html; fact log plan/01-sources.md f12 to f20): from a small target
at 100 km about one part in ten million billion returns (7e-17); PRI and PRF are inverses (PRF 1,000 = a pulse every
millisecond); the US weather radar: pulse 1.57 us, PRF 318 to 1,304, 700 kW; Sentinel-1: pulses up to 100 us, PRF 1,000
to 3,000; blind range c tau / 2 (the course book writes T/2, without c: the chapter corrects it): 1 us -> 150 m, 1.57 us
-> about 235 m, 100 us -> 15 km; unambiguous range c / (2 PRF): 1,000 -> 150 km (a target at 200 km shows at 50), 318 ->
471 km for storms out to 460 km; the echo falls as R^4: double distance, 16 times weaker (one way: 4); the radar equation
Pr = Pt G Ae sigma / ((4 pi)^2 R^4): 1 m^2 at 100 km returns 4.9e-11 W to the weather radar (less than a billionth of a
watt); the four ways to a stronger echo in their order; RCS is the area of an imaginary isotropic reflector; a plate
tilted a few degrees drops by a factor of hundreds; a corner reflector with 30 cm sides at 3 cm is 500 times a sphere its
size (a sphere 7 m across); the course book's "bigger target, bigger RCS" holds only for the same shape and orientation.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two in short: how fast to transmit, and what about targets very close or very far?",
         he="סיכום קצר של הנושא השני: כמה מהר לשדר, ומה קורה למטרות קרובות ורחוקות מאוד?",
         say="סיכום קָצָר של הנושא השני: כמה מהר לשדר, ומה קורה למטרות קרובות ורחוקות מאוד?",
         cues=dict(en=["fast", "close"], he=["מהר", "קרובות"]), hold=0.3),
    # ---- A · Transmit, fall silent, listen
    dict(id="a1", en="The echo is faint: from a small target a hundred kilometers away, one part in ten million billion returns. So a pulse radar takes turns: send a short pulse, fall silent, listen.",
         he="ההד חלש מאוד: ממטרה קטנה ב-100 ק״מ חוזר חלק אחד מעשרה מיליון מיליארד. לכן מכ״ם פולסים עובד בתורות: משדר פולס קצר, שותק ומקשיב.",
         say="ההד חלש מאוד: ממטרה קטנה במאה קילומטר חוזר חלק אחד מעשרה מיליון מיליארד. לכן מַכָּם פּוּלְסִים עובד בתורות: משדר פּוּלְס קָצָר, שותק ומקשיב.",
         cues=dict(en=["faint", "billion", "pulse", "listen"], he=["חלש", "מיליארד", "פולס", "ומקשיב"])),
    dict(id="a2", en="The time between pulses is the PRI; the number of pulses per second is the PRF. A PRF of a thousand is a pulse every millisecond.",
         he="הזמן בין פולס לפולס נקרא PRI, ומספר הפולסים בשנייה נקרא PRF. PRF של אלף הוא פולס כל אלפית שנייה.",
         say="הזמן בין פּוּלְס לְפּוּלְס נקרא פִּי אָר אַי, וּמִסְפַּר הַפּוּלְסִים בשנייה נקרא פִּי אָר אֶף. פִּי אָר אֶף של אלף הוא פּוּלְס כל אלפית שנייה.",
         cues=dict(en=["PRI", "PRF", "thousand"], he=["אי", "אף", "אלף"])),
    dict(id="a3", en="The weather radar's pulse lasts one point five seven microseconds, Sentinel-1's up to a hundred, and both spend almost all their time listening.",
         he="במכ״ם מזג האוויר הפולס נמשך 1.57 מיקרו-שניות, ב-Sentinel-1 עד 100, ושניהם כמעט כל הזמן מקשיבים.",
         say="בְּמַכָּם מזג האוויר הַפּוּלְס נמשך אחת נקודה חמש שבע מיקרו-שניות, בְּסֶנְטִינֶל אחת עד מאה, ושניהם כמעט כל הזמן מקשיבים.",
         cues=dict(en=["one", "Sentinel-1's", "listening"], he=["אחת", "בסנטינל", "מקשיבים"]), hold=0.4),
    # ---- B · The blind range
    dict(id="T1", dur=0.6),
    dict(id="b1", en="While it transmits, the receiver is shut, so an echo that returns before the pulse ends is lost. The blind range is the speed of light times the pulse duration, over two.",
         he="בזמן השידור המקלט סגור, והד שחוזר לפני שהפולס נגמר הולך לאיבוד. לכן הטווח העיוור הוא מהירות האור כפול משך הפולס, חלקי 2.",
         say="בזמן השידור הַמַּקְלֵט סגור, והד שחוזר לפני שֶׁהַפּוּלְס נגמר הולך לאיבוד. לכן הטווח העיוור הוא מהירות האור כפול מֶשֶׁךְ הַפּוּלְס, חֶלְקֵי שתיים.",
         cues=dict(en=["shut", "lost", "blind", "duration", "two"], he=["סגור", "לאיבוד", "העיוור", "משך", "שתיים"])),
    dict(id="b2", en="That's the range formula, with the pulse duration for the echo time. One microsecond: a hundred fifty blind meters. The weather radar: about two hundred thirty-five.",
         he="זו נוסחת הטווח, עם משך הפולס במקום זמן ההד. פולס של מיקרו-שנייה: 150 מטר עיוורים. במכ״ם מזג האוויר, כ-235.",
         say="זו נוסחת הטווח, עם מֶשֶׁךְ הַפּוּלְס במקום זמן ההד. פּוּלְס של מיקרו-שנייה: מאה וחמישים מטר עיוורים. בְּמַכָּם מזג האוויר, כמאתיים שלושים וחמישה.",
         cues=dict(en=["range", "One", "thirty-five"], he=["נוסחת", "מיקרו-שנייה", "שלושים"])),
    dict(id="b3", en="For a satellite it doesn't matter: even fifteen blind kilometers end long before the echo returns from hundreds of kilometers away.",
         he="ללוויין זה לא משנה: גם 15 ק״מ עיוורים נגמרים הרבה לפני שההד חוזר ממאות קילומטרים.",
         say="ללוויין זה לא משנה: גם חמישה עשר קילומטר עיוורים נגמרים הרבה לפני שההד חוזר ממאות קילומטרים.",
         cues=dict(en=["satellite", "fifteen", "hundreds"], he=["ללוויין", "חמישה", "ממאות"])),
    dict(id="b4", en="The course book writes T over two, without the speed of light. But time over two is still a time, not a distance.",
         he="בספר הקורס הנוסחה כתובה T חלקי 2, בלי מהירות האור. אבל זמן חלקי 2 הוא עדיין זמן, לא מרחק.",
         say="בְּסֵפֶר הקורס הנוסחה כתובה טִי חֶלְקֵי שתיים, בלי מהירות האור. אבל זמן חֶלְקֵי שתיים הוא עדיין זמן, לא מרחק.",
         cues=dict(en=["book", "still"], he=["בספר", "עדיין"]), hold=0.4),
    # ---- C · Range ambiguity
    dict(id="T2", dur=0.6),
    dict(id="c1", en="At the other end, an echo returning after the next pulse is timed from the wrong one. It appears too close, a ghost, like a clock hand past twelve.",
         he="ובקצה השני: הד שחוזר אחרי שכבר יצא פולס חדש נמדד מהפולס הלא נכון. הוא מופיע קרוב מדי, כ״רוח״, כמו מחוג של שעון שעבר את ה-12.",
         say="ובקצה השני: הד שחוזר אחרי שכבר יצא פּוּלְס חדש נמדד מֵהַפּוּלְס הלא נכון. הוא מופיע קרוב מדי, כרוח, כמו מחוג של שעון שעבר את השתים עשרה.",
         cues=dict(en=["next", "wrong", "ghost", "clock"], he=["חדש", "הלא", "כרוח", "מחוג"])),
    dict(id="c2", en="That's range ambiguity. A target that's too far doesn't vanish: it appears, in the wrong place.",
         he="זו עמימות טווח. מטרה רחוקה מדי לא נעלמת: היא מופיעה, במקום הלא נכון.",
         cues=dict(en=["ambiguity", "vanish", "wrong"], he=["עמימות", "נעלמת", "הלא"]), hold=0.3),
    dict(id="c3", en="The unambiguous range is the speed of light over twice the PRF. At a PRF of a thousand, that's a hundred fifty kilometers: a target at two hundred shows up at fifty.",
         he="הטווח החד-משמעי הוא מהירות האור חלקי פעמיים ה-PRF. ב-PRF של אלף הוא 150 ק״מ, ומטרה ב-200 ק״מ מופיעה ב-50.",
         say="הטווח החד-משמעי הוא מהירות האור חֶלְקֵי פעמיים הַפִּי אָר אֶף. בְּפִּי אָר אֶף של אלף הוא מאה וחמישים קילומטר, ומטרה במאתיים קילומטר מופיעה בחמישים.",
         cues=dict(en=["unambiguous", "twice", "thousand", "two"], he=["החד-משמעי", "פעמיים", "אלף", "במאתיים"])),
    dict(id="c4", en="To see storms out to four hundred sixty kilometers, the weather radar drops its PRF to three hundred eighteen: a range of four hundred seventy-one.",
         he="כדי לראות סופות עד 460 ק״מ, מכ״ם מזג האוויר יורד ל-PRF של 318: טווח של 471 ק״מ.",
         say="כדי לראות סופות עד ארבע מאות ושישים קילומטר, מַכָּם מזג האוויר יורד לְפִּי אָר אֶף של שלוש מאות שמונה עשרה: טווח של ארבע מאות שבעים ואחד קילומטר.",
         cues=dict(en=["storms", "eighteen", "seventy-one"], he=["סופות", "עשרה", "שבעים"])),
    dict(id="c5", en="No PRF is perfect: too high makes ghosts, too low leaves few echoes per target.",
         he="אז אין PRF מושלם: גבוה מדי יוצר רוחות, ונמוך מדי משאיר מעט הדים על כל מטרה.",
         say="אז אין פִּי אָר אֶף מושלם: גבוה מדי יוצר רוחות, ונמוך מדי משאיר מעט הדים על כל מטרה.",
         cues=dict(en=["high", "low"], he=["גבוה", "ונמוך"]), hold=0.5),
    # ---- D · How strong is the echo: the radar equation
    dict(id="T3", dur=0.6),
    dict(id="d1", en="And how strong is the echo? The wave weakens like R squared on the way out, and again on the way back: R to the fourth.",
         he="וכמה חזק ההד? הגל נחלש כמו R בריבוע בדרך הלוך, ושוב בדרך חזור: R בחזקה רביעית.",
         say="וכמה חזק ההד? הגל נחלש כמו אָר בריבוע בדרך הלוך, ושוב בדרך חזור: אָר בְּחֶזְקָה רביעית.",
         cues=dict(en=["weakens", "again", "fourth"], he=["נחלש", "ושוב", "רביעית"])),
    dict(id="d2", en="Double the distance, and the echo is sixteen times weaker. Not four, like a bulb, whose light makes the trip once.",
         he="מרחק כפול, הד חלש פי 16. לא פי 4, כמו אור של נורה, שעושה את הדרך פעם אחת.",
         say="מרחק כפול, הד חלש פי שישה עשר. לא פי ארבעה, כמו אור של נורה, שעושה את הדרך פעם אחת.",
         cues=dict(en=["sixteen", "four"], he=["שישה", "ארבעה"]), hold=0.4),
    dict(id="d3", en="The radar equation: received power equals transmitted power, times antenna gain, times antenna area, times the target's cross-section, over four pi squared times R to the fourth.",
         he="משוואת המכ״ם: ההספק שחוזר שווה להספק המשודר, כפול שבח האנטנה, כפול השטח שלה, כפול שטח החתך של המטרה, חלקי 4 פאי בריבוע כפול R בחזקה רביעית.",
         say="משוואת הַמַּכָּם: הַהֶסְפֵּק שחוזר שווה לַהֶסְפֵּק המשודר, כפול שֶׁבַח האנטנה, כפול השטח שלה, כפול שטח החתך של המטרה, חֶלְקֵי ארבע פַּאי בריבוע כפול אָר בְּחֶזְקָה רביעית.",
         cues=dict(en=["transmitted", "gain", "area", "cross-section", "fourth"], he=["המשודר", "שבח", "השטח", "החתך", "רביעית"])),
    dict(id="d4", en="From seven hundred kilowatts sent, a one-square-meter target a hundred kilometers away returns less than a billionth of a watt.",
         he="מתוך 700 קילוואט ששודרו, מטרה של מטר רבוע ב-100 ק״מ מחזירה למכ״ם מזג האוויר פחות ממיליארדית וואט.",
         say="מתוך שבע מאות קילוואט ששודרו, מטרה של מטר רבוע במאה קילומטר מחזירה לְמַכָּם מזג האוויר פחות ממיליארדית וָואט.",
         cues=dict(en=["seven", "hundred", "billionth"], he=["שבע", "במאה", "ממיליארדית"])),
    dict(id="d5", en="So, four ways to a stronger echo, in order: get closer, a bigger antenna, more power, or a target that returns more.",
         he="מכאן ארבע דרכים לחזק הד, לפי הסדר: להתקרב, להגדיל אנטנה, להגביר הספק, או מטרה שמחזירה יותר.",
         say="מכאן ארבע דרכים לחזק הד, לפי הסדר: להתקרב, להגדיל אנטנה, להגביר הֶסְפֵּק, או מטרה שמחזירה יותר.",
         cues=dict(en=["closer", "antenna", "power", "target"], he=["להתקרב", "אנטנה", "הספק", "מטרה"]), hold=0.4),
    # ---- E · The radar cross-section
    dict(id="T4", dur=0.6),
    dict(id="e1", en="What a target returns is its radar cross-section, RCS: not its real area, but the area of an imaginary reflector that would echo as strongly.",
         he="כמה המטרה מחזירה? זה שטח החתך המכ״מי, שח״מ. לא השטח האמיתי שלה, אלא שטח של מחזיר דמיוני שהיה מחזיר הד באותה עוצמה.",
         say="כמה המטרה מחזירה? זה שטח החתך הַמַּכָּמִי, שַׁחַם. לא השטח האמיתי שלה, אלא שטח של מחזיר דמיוני שהיה מחזיר הד באותה עוצמה.",
         cues=dict(en=["cross-section", "real", "imaginary"], he=["החתך", "האמיתי", "דמיוני"])),
    dict(id="e2", en="A sphere echoes the same from every side. A flat plate blazes when it faces the wave, but tilted a few degrees, its echo falls hundreds of times.",
         he="כדור מחזיר אותו הד מכל כיוון. לוח שטוח בוהק כשהוא ניצב לגל, אבל מטים אותו בכמה מעלות, והשח״מ צונח פי מאות.",
         say="כדור מחזיר אותו הד מכל כיוון. לוח שטוח בוהק כשהוא ניצב לגל, אבל מַטִּים אותו בכמה מעלות, וְהַשַּׁחַם צונח פי מאות.",
         cues=dict(en=["sphere", "plate", "tilted"], he=["כדור", "לוח", "מטים"])),
    dict(id="e3", en="A corner reflector, three perpendicular plates, sends every ray straight back. With thirty-centimeter sides at a three-centimeter wave, it's five hundred times a sphere its size.",
         he="ומחזיר פינתי, שלושה משטחים ניצבים, מחזיר כל קרן בדיוק אל המקור. בצלע של 30 ס״מ ובגל של 3 ס״מ, הוא חזק פי 500 מכדור בגודלו.",
         say="ומחזיר פינתי, שלושה מִשְׁטָחִים ניצבים, מחזיר כל קֶרֶן בדיוק אֶל המקור. בצלע של שלושים סנטימטרים ובגל של שלושה סנטימטרים, הוא חזק פי חמש מאות מכדור בגודלו.",
         cues=dict(en=["corner", "straight", "five"], he=["פינתי", "המקור", "חמש"]), hold=0.3),
    dict(id="e4", en="The course book says a bigger target returns more. That holds only for the same shape and orientation: RCS depends mostly on those, not on size.",
         he="בספר הקורס כתוב שמטרה גדולה יותר מחזירה יותר. זה נכון רק באותה צורה ובאותו כיוון: השח״מ תלוי בעיקר בצורה ובכיוון, לא בגודל.",
         say="בְּסֵפֶר הקורס כתוב שמטרה גדולה יותר מחזירה יותר. זה נכון רק באותה צורה ובאותו כיוון: הַשַּׁחַם תלוי בעיקר בצורה ובכיוון, לא בגודל.",
         cues=dict(en=["bigger", "mostly", "size"], he=["גדולה", "בעיקר", "בגודל"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a pulse radar transmits, falls silent and listens, and while transmitting it's blind to close targets.",
         he="שלושה דברים לקחת מהנושא. אחד: מכ״ם פולסים משדר, שותק ומקשיב, ובזמן השידור הוא עיוור למטרות קרובות.",
         say="שלושה דברים לקחת מהנושא. אחד: מַכָּם פּוּלְסִים משדר, שותק ומקשיב, ובזמן השידור הוא עיוור למטרות קרובות.",
         cues=dict(en=["One", "blind"], he=["אחד", "עיוור"])),
    dict(id="f2", en="Two: an echo that returns after the next pulse appears too close. The higher the PRF, the shorter the unambiguous range.",
         he="שניים: הד שחוזר אחרי הפולס הבא מופיע קרוב מדי, כרוח. ככל שה-PRF גבוה יותר, הטווח החד-משמעי קצר יותר.",
         say="שניים: הד שחוזר אחרי הַפּוּלְס הבא מופיע קרוב מדי, כרוח. ככל שֶׁהַפִּי אָר אֶף גבוה יותר, הטווח החד-משמעי קָצָר יותר.",
         cues=dict(en=["Two", "close", "PRF"], he=["שניים", "כרוח", "אף"])),
    dict(id="f3", en="Three: the echo fades with distance to the fourth power, and what a target returns depends mostly on its shape and orientation.",
         he="שלושה: ההד נחלש כמו המרחק בחזקה רביעית, וכמה שהמטרה מחזירה תלוי בעיקר בצורה ובכיוון שלה.",
         say="שלושה: ההד נחלש כמו המרחק בְּחֶזְקָה רביעית, וכמה שהמטרה מחזירה תלוי בעיקר בצורה ובכיוון שלה.",
         cues=dict(en=["Three", "shape"], he=["שלושה", "בצורה"]), hold=0.5),
    dict(id="f4", en="Next: detecting a plane is one thing, imaging a city another. How close can two targets be and still look like two?",
         he="בנושא הבא: לגלות מטוס זה דבר אחד, ולצלם עיר זה דבר אחר. כמה קרובות יכולות להיות שתי מטרות, ועדיין להיראות שתיים?",
         cues=dict(en=["plane", "city", "close"], he=["מטוס", "עיר", "קרובות"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "d1", "d2", "d3"],
           "D": ["d4", "d5", "e1", "e2", "e3"],
           "E": ["e4", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "d1", "d2", "d3"],
           "D": ["d4", "d5", "e1", "e2", "e3"],
           "E": ["e4", "f1", "f2", "f3", "f4"]},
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
    ("a1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("a1", "פּוּלְסִים", "loanword plural: pulsim (pulses)", "pulsim"),
    ("a1", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("a1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("a2", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("a2", "לְפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "le-puls"),
    ("a2", "פִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "pi"),
    ("a2", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("a2", "אַי", "an English letter name inside an acronym read letter by letter (I): ai; unvocalized also i (an island)", "ai"),
    ("a2", "וּמִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells)", "u-mispar"),
    ("a2", "הַפּוּלְסִים", "loanword plural: pulsim (pulses)", "ha-pulsim"),
    ("a2", "פִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "pi"),
    ("a2", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("a2", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("a2", "פִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "pi"),
    ("a2", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("a2", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("a2", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("a3", "בְּמַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "be-makam"),
    ("a3", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("a3", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("b1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("b1", "שֶׁהַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "she-ha-puls"),
    ("b1", "מֶשֶׁךְ", "homograph: meshech (the duration of) vs moshech (pulls) / mashach", "meshech"),
    ("b1", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("b1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b2", "מֶשֶׁךְ", "homograph: meshech (the duration of) vs moshech (pulls) / mashach", "meshech"),
    ("b2", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("b2", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("b2", "בְּמַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "be-makam"),
    ("b4", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("b4", "טִי", "an English letter name inside an acronym read letter by letter (T): ti", "ti"),
    ("b4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c1", "פּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "puls"),
    ("c1", "מֵהַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "me-ha-puls"),
    ("c3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "הַפִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "ha-pi"),
    ("c3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("c3", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("c3", "בְּפִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "be-pi"),
    ("c3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("c3", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("c4", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("c4", "לְפִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "le-pi"),
    ("c4", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("c4", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("c5", "פִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "pi"),
    ("c5", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("c5", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("d1", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("d1", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("d1", "בְּחֶזְקָה", "homograph: chezka (a power, an exponent) vs chazaka (possession, presumption)", "be-chezka"),
    ("d3", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
    ("d3", "הַהֶסְפֵּק", "homograph: hespek (power, output) vs hispik (managed, was enough)", "ha-hespek"),
    ("d3", "לַהֶסְפֵּק", "homograph: hespek (power, output) vs hispik (managed, was enough)", "la-hespek"),
    ("d3", "שֶׁבַח", "homograph: shevach (gain, praise) vs shibach (praised)", "shevach"),
    ("d3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d3", "פַּאי", "loanword: pai (the number pi); unvocalized it can be read fai", "pai"),
    ("d3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("d3", "בְּחֶזְקָה", "homograph: chezka (a power, an exponent) vs chazaka (possession, presumption)", "be-chezka"),
    ("d4", "לְמַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "le-makam"),
    ("d4", "וָואט", "loanword: vat (a watt)", "vat"),
    ("d5", "הֶסְפֵּק", "homograph: hespek (power, output) vs hispik (managed, was enough)", "hespek"),
    ("e1", "הַמַּכָּמִי", "adjective from the acronym makam (radar)", "ha-makami"),
    ("e1", "שַׁחַם", "acronym read as a word: shacham (radar cross-section, RCS); the bare letters can be spelled out", "shacham"),
    ("e2", "מַטִּים", "homograph: matim (tilt) vs metim (the dead)", "matim"),
    ("e2", "וְהַשַּׁחַם", "acronym read as a word: shacham (radar cross-section, RCS); the bare letters can be spelled out", "ve-ha-shacham"),
    ("e3", "מִשְׁטָחִים", "homograph: mishtachim (surfaces) vs meshatchim (flatten)", "mishtachim"),
    ("e3", "קֶרֶן", "homograph: keren (a ray, a beam) vs karan (shone) / keren (a fund, a horn)", "keren"),
    ("e3", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("e4", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("e4", "הַשַּׁחַם", "acronym read as a word: shacham (radar cross-section, RCS); the bare letters can be spelled out", "ha-shacham"),
    ("f1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("f1", "פּוּלְסִים", "loanword plural: pulsim (pulses)", "pulsim"),
    ("f2", "הַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "ha-puls"),
    ("f2", "שֶׁהַפִּי", "an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times)", "she-ha-pi"),
    ("f2", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("f2", "אֶף", "an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also)", "ef"),
    ("f2", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("f3", "בְּחֶזְקָה", "homograph: chezka (a power, an exponent) vs chazaka (possession, presumption)", "be-chezka"),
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
