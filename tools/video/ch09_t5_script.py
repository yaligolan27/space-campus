"""Apollo chapter 9, topic 5 summary video, "Cross-correlation" (2026-12-22): the narration, one row per change on screen.
The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t5.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 5 of the chapter (content/topic-05.html; fact log plan/01-sources.md f30 to f36): a GPS signal
reaches a phone 60 to 80 times weaker than the noise, in the same frequencies; cross-correlation slides a template along
the received signal, multiplies point by point and adds, c[s] = sum over k of x[s+k] p[k]; in the demonstration the
template is a code of 31 bits of +1 or -1 and its copy hides at shift 57, where all 31 products are +1 and the sum is 31;
the course book says correlation "performs a convolution" and peaks "at point 0": correlation is convolution without the
flip, and the peak is where the template lines up with its copy; in the sum the signal grows N times and the noise only
by the square root of N (31 chips: about 5.6), so the power ratio improves N times, the processing gain: 31 chips 15 dB,
127 chips 21 dB, 1,023 chips 30 dB (x1,000); a signal 10 times weaker than the noise per chip is lost with 31 chips and
stands about 10 times above the noise with 1,023; GPS sends a code of 1,023 chips at 1.023 million chips a second, so it
repeats every millisecond; per chip, in a band of about 1 MHz, the signal is about 40 times weaker than the noise, and
after 30 dB the peak stands about 5 times above it; a sine template gives many peaks, a pseudo-random code one sharp
peak; it comes from a simple shift-register circuit; different codes hardly resemble each other, so all GPS satellites
share 1,575.42 MHz; a chip lasts about a microsecond, light travels about 300 m in it; a satellite 20,200 km away: about
67 ms, the code repeats about 67 times on the way, the peak gives the position within one period (1 ms, 300 km); radar:
range = c t / 2, an echo after 1 ms comes from 150 km; navigation needs at least four satellites (position and clock
error); in chapter 10 the idea returns as pulse compression.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic five: how to find a known signal that's weaker than the noise.",
         he="סיכום קצר של הנושא החמישי: איך מוצאים אות מוכר שחלש מהרעש?",
         say="סיכום קָצָר של הנושא החמישי: איך מוצאים אות מוכר שחלש מהרעש?",
         cues=dict(en=["weaker"], he=["שחלש"]), hold=0.3),
    # ---- A · Sliding a template along the signal
    dict(id="a1", en="A GPS signal reaches a phone sixty to eighty times weaker than the noise, in the same frequencies. A filter won't help.",
         he="אות GPS מגיע לטלפון חלש מהרעש פי 60 עד 80, באותם תדרים. מסנן לא יעזור.",
         say="אות ג׳י פי אס מגיע לטלפון חלש מהרעש פי שישים עד שמונים, באותם תְּדָרִים. מְסַנֵּן לא יעזור.",
         cues=dict(en=["GPS", "sixty", "filter"], he=["ג׳י", "שישים", "מסנן"])),
    dict(id="a2", en="But the receiver knows the signal's shape, and searches for it. The tool is cross-correlation.",
         he="אבל המקלט יודע איך האות אמור להיראות, ומחפש את הצורה הזו. הכלי הוא קרוס-קורלציה.",
         say="אבל הַמַּקְלֵט יודע איך האות אמור להיראות, ומחפש את הצורה הזו. הכלי הוא קְרוֹס-קוֹרֶלַצְיָה.",
         cues=dict(en=["knows", "shape", "cross-correlation"], he=["יודע", "הצורה", "קרוס-קורלציה"])),
    dict(id="a3", en="Lay the template on the signal, multiply point by point and add up. Then shift by one sample, and repeat.",
         he="מניחים תבנית על האות, כופלים נקודה בנקודה ומחברים. מזיזים בדגימה אחת, וחוזרים.",
         cues=dict(en=["template", "multiply", "add", "shift"], he=["תבנית", "כופלים", "ומחברים", "מזיזים"])),
    dict(id="a4", en="The sums form the correlation. Here x is the received signal, p the template, and s the shift.",
         he="הסכומים הם הקורלציה. כאן x הוא האות שהתקבל, p התבנית, ו-s ההזזה.",
         say="הסכומים הם הַקּוֹרֶלַצְיָה. כאן אִיקְס הוא האות שהתקבל, פִּי התבנית, וְאֶס ההזזה.",
         cues=dict(en=["correlation", "x", "p", "s"], he=["הקורלציה", "איקס", "פי", "ואס"])),
    dict(id="a5", en="In the demo the template is a thirty-one-bit code of plus and minus ones. At most shifts the products cancel.",
         he="בהדגמה התבנית היא קוד של 31 ביטים, פלוס ומינוס 1. ברוב ההזזות המכפלות מתבטלות.",
         say="בהדגמה התבנית היא קוֹד של שלושים ואחד ביטים, פלוס ומינוס אחת. ברוב ההזזות המכפלות מתבטלות.",
         cues=dict(en=["thirty-one-bit", "cancel"], he=["שלושים", "מתבטלות"])),
    dict(id="a6", en="Only at shift fifty-seven does the template sit on its copy: every product is plus one, and the sum jumps to thirty-one.",
         he="רק בהזזה 57 התבנית יושבת על העותק שלה: כל המכפלות הן פלוס 1, והסכום קופץ ל-31.",
         say="רק בהזזה חמישים ושבע התבנית יושבת על העותק שלה: כל המכפלות הן פלוס אחת, והסכום קופץ לשלושים ואחת.",
         cues=dict(en=["fifty-seven", "product", "jumps"], he=["חמישים", "המכפלות", "קופץ"])),
    dict(id="a7", en="The peak shows the signal is there, and when it began, even under noise.",
         he="השיא מגלה שהאות שם, ומתי הוא התחיל. גם כשמוסיפים רעש.",
         say="השיא מגלה שהאות שָׁם, ומתי הוא התחיל. גם כשמוסיפים רעש.",
         cues=dict(en=["there", "when", "noise"], he=["שם", "ומתי", "רעש"])),
    dict(id="a8", en="And a correction to the course book: the peak isn't at zero, but at the shift where the template meets its copy.",
         he="ותיקון לספר הקורס: השיא לא בנקודת האפס, אלא בהזזה שבה התבנית מתיישרת עם העותק.",
         say="ותיקון לְסֵפֶר הקורס: השיא לא בנקודת האפס, אלא בהזזה שבה התבנית מתיישרת עם העותק.",
         cues=dict(en=["correction", "zero", "meets"], he=["ותיקון", "האפס", "מתיישרת"]), hold=0.5),
    # ---- B · A signal buried in noise: the processing gain
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Why didn't the noise ruin the peak? Every bit of the signal adds in the same direction: thirty-one times.",
         he="למה הרעש לא הרס את השיא? כל ביט של האות מוסיף באותו כיוון: פי 31.",
         say="למה הרעש לא הָרַס את השיא? כל ביט של האות מוסיף באותו כיוון: פי שלושים ואחד.",
         cues=dict(en=["noise", "same", "thirty-one"], he=["הרעש", "באותו", "שלושים"])),
    dict(id="b2", en="The noise is random and partly cancels: it grows only to the square root of thirty-one, about five point six.",
         he="הרעש אקראי ומבטל את עצמו בחלקו: הוא גדל רק לשורש של 31, כ-5.6.",
         say="הרעש אקראי ומבטל את עצמו בחלקו: הוא גדל רק לשורש של שלושים ואחד, כחמש נקודה שש.",
         cues=dict(en=["random", "root", "five"], he=["אקראי", "לשורש", "כחמש"])),
    dict(id="b3", en="Each bit of such a code is a chip. N chips improve the signal-to-noise power ratio N times: the processing gain.",
         he="כל ביט של קוד כזה נקרא שבב. עם N שבבים, יחס ההספקים של האות והרעש משתפר פי N. זה רווח העיבוד.",
         say="כל ביט של קוֹד כזה נקרא שְׁבָב. עם אֶן שְׁבָבִים, יחס הַהֶסְפֵּקִים של האות והרעש משתפר פי אֶן. זה רֶווַח העיבוד.",
         cues=dict(en=["chip", "N", "processing"], he=["שבב", "אן", "רווח"])),
    dict(id="b4", en="Thirty-one chips add fifteen decibels. A thousand twenty-three add thirty: a thousand times in power.",
         he="עם 31 שבבים מוסיפים 15 דציבל, ועם 1,023 מוסיפים 30 דציבל: פי 1,000 בהספק.",
         say="עם שלושים ואחד שְׁבָבִים מוסיפים חמישה עשר דֶּצִיבֶּל, ועם אֶלֶף עשרים ושלושה מוסיפים שלושים דֶּצִיבֶּל: פי אלף בַּהֶסְפֵּק.",
         cues=dict(en=["Thirty-one", "thousand"], he=["שלושים", "אלף"])),
    dict(id="b5", en="An example: per chip, the signal is ten times weaker than the noise. Thirty-one chips lose it; a thousand twenty-three put it ten times above.",
         he="דוגמה: בכל שבב האות חלש מהרעש פי 10. ב-31 שבבים הוא נבלע, וב-1,023 הוא עומד פי 10 מעל הרעש.",
         say="דוגמה: בכל שְׁבָב האות חלש מהרעש פי עשרה. בשלושים ואחד שְׁבָבִים הוא נבלע, וּבְאֶלֶף עשרים ושלושה הוא עומד פי עשרה מעל הרעש.",
         cues=dict(en=["ten", "lose", "above"], he=["עשרה", "נבלע", "עומד"])),
    dict(id="b6", en="That's GPS: a thousand twenty-three chips every millisecond. Per chip it's about forty times weaker than the noise, yet the peak stands five times above.",
         he="וזה GPS: קוד של 1,023 שבבים בכל אלפית שנייה. בכל שבב האות חלש מהרעש פי 40 בערך, ובכל זאת השיא עומד פי 5 מעליו.",
         say="וזה ג׳י פי אס: קוֹד של אלף עשרים ושלושה שְׁבָבִים בכל אלפית שנייה. בכל שְׁבָב האות חלש מהרעש פי ארבעים בְּעֵרֶךְ, ובכל זאת השיא עומד פי חמישה מעליו.",
         cues=dict(en=["GPS", "forty", "five"], he=["ג׳י", "ארבעים", "חמישה"])),
    dict(id="b7", en="A signal weaker than the noise isn't lost, if you know what to look for.",
         he="אות שחלש מהרעש אינו אבוד, אם יודעים מה לחפש.",
         say="אות שחלש מהרעש אינו אבוד, אִם יודעים מה לחפש.",
         cues=dict(en=["lost", "look"], he=["אבוד", "לחפש"]), hold=0.5),
    # ---- C · Which template? Codes that resemble only themselves
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Why a code, not a sine? A sine looks like itself after every cycle, so its correlation has many near-equal peaks.",
         he="למה קוד, ולא סינוס? סינוס דומה לעצמו אחרי כל מחזור, ולכן בקורלציה שלו יש שיאים רבים כמעט שווים.",
         say="למה קוֹד, ולא סִינוּס? סִינוּס דומה לעצמו אחרי כל מחזור, ולכן בַּקּוֹרֶלַצְיָה שלו יש שיאים רבים כמעט שווים.",
         cues=dict(en=["sine", "cycle", "peaks"], he=["סינוס", "מחזור", "שיאים"])),
    dict(id="c2", en="A little noise, and the highest peak lands a whole cycle off.",
         he="מעט רעש, והשיא הגבוה ביותר קופץ למחזור הלא נכון.",
         cues=dict(en=["noise", "off"], he=["רעש", "הלא"])),
    dict(id="c3", en="A pseudo-random code has one sharp peak: it looks random, so it resembles itself at no other shift.",
         he="לקוד פסאודו-אקראי יש שיא אחד, חד: הוא נראה אקראי, ולכן לא דומה לעצמו בשום הזזה אחרת.",
         say="לְקוֹד פְּסֵאוּדוֹ-אַקְרָאִי יש שיא אחד, חד: הוא נִרְאֶה אקראי, ולכן לא דומה לעצמו בשום הזזה אַחֶרֶת.",
         cues=dict(en=["pseudo-random", "one", "other"], he=["פסאודו-אקראי", "אחד", "אחרת"])),
    dict(id="c4", en="Yet a simple circuit of memory cells makes it, so transmitter and receiver make the same code.",
         he="אבל מעגל פשוט של תאי זיכרון מייצר אותו, ולכן המשדר והמקלט מייצרים את אותו קוד.",
         say="אבל מַעְגָּל פשוט של תאי זיכרון מייצר אותו, ולכן הַמַּשְׁדֵּר וְהַמַּקְלֵט מייצרים את אותו קוֹד.",
         cues=dict(en=["circuit", "transmitter"], he=["מעגל", "המשדר"])),
    dict(id="c5", en="And different codes hardly resemble each other. So all GPS satellites share one frequency, each with its own code.",
         he="וקודים שונים כמעט לא דומים זה לזה. כך כל לווייני GPS חולקים תדר אחד, כל אחד בקוד משלו.",
         say="וְקוֹדִים שונים כמעט לא דומים זה לזה. כך כל לווייני ג׳י פי אס חולקים תֶּדֶר אחד, כל אחד בְּקוֹד משלו.",
         cues=dict(en=["different", "GPS", "own"], he=["שונים", "ג׳י", "משלו"]), hold=0.5),
    # ---- D · Time of arrival: the bridge to radar and navigation
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The peak also tells when the signal arrived. The travel time, times the speed of light, is the distance.",
         he="השיא אומר גם מתי האות הגיע. זמן הדרך, כפול מהירות האור, הוא המרחק.",
         cues=dict(en=["when", "speed"], he=["מתי", "מהירות"])),
    dict(id="d2", en="A GPS chip lasts about a microsecond: three hundred meters of light travel. Find the peak to a small part of a chip, and the range is good to meters.",
         he="שבב של GPS נמשך כמיליונית שנייה: 300 מטר של דרך האור. מוצאים את השיא בדיוק של חלק קטן משבב, והמרחק מדויק למטרים.",
         say="שְׁבָב של ג׳י פי אס נמשך כמיליונית שנייה: שלוש מאות מטר של דרך האור. מוצאים את השיא בדיוק של חלק קטן מִשְּׁבָב, והמרחק מדויק למטרים.",
         cues=dict(en=["microsecond", "three", "meters"], he=["כמיליונית", "שלוש", "למטרים"])),
    dict(id="d3", en="An example: a satellite twenty thousand two hundred kilometers away. At three hundred thousand kilometers a second: about sixty-seven milliseconds.",
         he="דוגמה: לוויין במרחק 20,200 ק״מ. ב-300,000 ק״מ בשנייה, זה כ-67 אלפיות שנייה.",
         say="דוגמה: לוויין במרחק עשרים אלף ומאתיים קילומטר. בשלוש מאות אלף קילומטר בשנייה, זה כשישים ושבע אלפיות שנייה.",
         cues=dict(en=["twenty", "three", "sixty-seven"], he=["עשרים", "בשלוש", "כשישים"])),
    dict(id="d4", en="The code repeated sixty-seven times on the way, so the peak gives only the place within one period; data from the satellite fills in the rest.",
         he="הקוד חזר בדרך 67 פעמים, ולכן השיא נותן רק את המקום בתוך מחזור אחד. מידע שהלוויין משדר משלים את השאר.",
         say="הַקּוֹד חזר בדרך שישים ושבע פעמים, ולכן השיא נותן רק את המקום בתוך מחזור אחד. מידע שהלוויין מְשַׁדֵּר משלים את השאר.",
         cues=dict(en=["repeated", "one", "data"], he=["חזר", "אחד", "מידע"])),
    dict(id="d5", en="Radar looks for the echo of a known signal. It travels there and back, so the range is the speed of light times the time, halved.",
         he="מכ״ם מחפש את ההד של אות מוכר. ההד הולך וחוזר, ולכן המרחק הוא מהירות האור כפול הזמן, חלקי 2.",
         say="מַכָּ״ם מחפש את הַהֵד של אות מוכר. הַהֵד הולך וחוזר, ולכן המרחק הוא מהירות האור כפול הזמן, חֶלְקֵי שתיים.",
         cues=dict(en=["Radar", "back", "halved"], he=["מכ״ם", "וחוזר", "שתיים"])),
    dict(id="d6", en="An echo after a millisecond comes from a hundred fifty kilometers. Navigation needs at least four satellites: position plus clock error.",
         he="הד אחרי אלפית שנייה בא ממרחק 150 ק״מ. וניווט משתמש בארבעה לוויינים לפחות, למקום ולשגיאת השעון.",
         say="הֵד אחרי אלפית שנייה בא ממרחק מאה וחמישים קילומטר. וניווט משתמש בארבעה לוויינים לפחות, למקום ולשגיאת השעון.",
         cues=dict(en=["millisecond", "Navigation", "clock"], he=["אלפית", "וניווט", "השעון"])),
    dict(id="d7", en="In chapter ten, on radar, the same idea returns as pulse compression.",
         he="ובפרק 10, על מכ״ם, הרעיון יחזור בשם דחיסת פולס.",
         say="ובפרק עשר, על מַכָּ״ם, הרעיון יחזור בשם דחיסת פּוּלְס.",
         cues=dict(en=["ten", "compression"], he=["עשר", "דחיסת"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: correlation slides a template along the signal, multiplies and adds. The peak is where they line up.",
         he="שלושה דברים לקחת מהנושא. אחד: קורלציה מחליקה תבנית על האות, כופלת וסוכמת. השיא נמצא איפה שהם מתיישרים.",
         say="שלושה דברים לקחת מהנושא. אחד: קוֹרֶלַצְיָה מחליקה תבנית על האות, כופלת וסוכמת. השיא נמצא איפה שהם מתיישרים.",
         cues=dict(en=["One", "multiplies", "line"], he=["אחד", "כופלת", "מתיישרים"])),
    dict(id="e2", en="Two: N chips improve the signal-to-noise ratio N times. A thousand twenty-three chips are thirty decibels.",
         he="שניים: N שבבים משפרים את יחס האות לרעש פי N. ו-1,023 שבבים הם 30 דציבל.",
         say="שניים: אֶן שְׁבָבִים משפרים את יחס האות לרעש פי אֶן. וְאֶלֶף עשרים ושלושה שְׁבָבִים הם שלושים דֶּצִיבֶּל.",
         cues=dict(en=["Two", "thirty"], he=["שניים", "שלושים"])),
    dict(id="e3", en="Three: a pseudo-random code gives one peak, different codes share a frequency, and the peak's place is the arrival time.",
         he="שלושה: קוד פסאודו-אקראי נותן שיא אחד, וקודים שונים חולקים תדר. מקום השיא הוא זמן ההגעה.",
         say="שלושה: קוֹד פְּסֵאוּדוֹ-אַקְרָאִי נותן שיא אחד, וְקוֹדִים שונים חולקים תֶּדֶר. מקום השיא הוא זמן ההגעה.",
         cues=dict(en=["Three", "share", "arrival"], he=["שלושה", "חולקים", "ההגעה"]), hold=0.5),
    dict(id="e4", en="But a satellite has no cable to the ground. Next topic: how a current becomes a wave, and how bits ride on it.",
         he="אבל בין הלוויין לקרקע אין כבל. בנושא הבא: איך זרם הופך לגל, ואיך שמים עליו ביטים.",
         say="אבל בין הלוויין לקרקע אין כֶּבֶל. בנושא הבא: איך זֶרֶם הופך לגל, ואיך שמים עליו ביטים.",
         cues=dict(en=["cable", "Next", "bits"], he=["כבל", "הבא", "ביטים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["a7", "a8", "b1", "b2", "b3", "b4", "b5"],
           "C": ["b6", "b7", "c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["d7", "e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["a7", "a8", "b1", "b2", "b3", "b4", "b5"],
           "C": ["b6", "b7", "c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["d7", "e1", "e2", "e3", "e4"]},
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
    ("a1", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("a1", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("a2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("a2", "קְרוֹס-קוֹרֶלַצְיָה", "technical loanword (cross-correlation)", "kros-korelatsya"),
    ("a4", "הַקּוֹרֶלַצְיָה", "technical loanword (correlation)", "ha-korelatsya"),
    ("a4", "אִיקְס", "letter name (x)", "iks"),
    ("a4", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("a4", "וְאֶס", "letter name (s)", "ve-es"),
    ("a5", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("a7", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a8", "לְסֵפֶר", "homograph: sefer (a book) vs sapar (a barber)", "le-sefer"),
    ("b1", "הָרַס", "homograph: haras (destroyed) vs heres (ruin)", "haras"),
    ("b3", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("b3", "שְׁבָב", "technical term: shvav (a chip of a code)", "shvav"),
    ("b3", "אֶן", "letter name (N)", "en"),
    ("b3", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("b3", "הַהֶסְפֵּקִים", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ha-hespekim"),
    ("b3", "אֶן", "letter name (N)", "en"),
    ("b3", "רֶווַח", "homograph: revach (a gain) vs ravach (was relieved)", "revach"),
    ("b4", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("b4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b4", "אֶלֶף", "homograph: elef (a thousand) vs alef (the letter)", "elef"),
    ("b4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b4", "בַּהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ba-hespek"),
    ("b5", "שְׁבָב", "technical term: shvav (a chip of a code)", "shvav"),
    ("b5", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("b5", "וּבְאֶלֶף", "homograph: elef (a thousand) vs alef (the letter)", "u-ve-elef"),
    ("b6", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("b6", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("b6", "שְׁבָב", "technical term: shvav (a chip of a code)", "shvav"),
    ("b6", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("b7", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("c1", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("c1", "סִינוּס", "loanword (sine)", "sinus"),
    ("c1", "סִינוּס", "loanword (sine)", "sinus"),
    ("c1", "בַּקּוֹרֶלַצְיָה", "technical loanword (correlation), with ba-", "ba-korelatsya"),
    ("c3", "לְקוֹד", "short loanword: kod (a code)", "le-kod"),
    ("c3", "פְּסֵאוּדוֹ-אַקְרָאִי", "technical loanword (pseudo-random)", "pse'udo-akra'i"),
    ("c3", "נִרְאֶה", "homograph: nire (looks; we will see) vs nira (was seen)", "nire"),
    ("c3", "אַחֶרֶת", "homograph: acheret (otherwise, other) vs ichart (you were late)", "acheret"),
    ("c4", "מַעְגָּל", "homograph: ma'gal (a circuit) vs me'agel (rounds off)", "ma'gal"),
    ("c4", "הַמַּשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "ha-mashder"),
    ("c4", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("c4", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("c5", "וְקוֹדִים", "short loanword: kod (a code)", "ve-kodim"),
    ("c5", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("c5", "בְּקוֹד", "short loanword: kod (a code)", "be-kod"),
    ("d2", "שְׁבָב", "technical term: shvav (a chip of a code)", "shvav"),
    ("d2", "מִשְּׁבָב", "technical term: shvav (a chip of a code)", "mi-shvav"),
    ("d4", "הַקּוֹד", "short loanword: kod (a code)", "ha-kod"),
    ("d4", "מְשַׁדֵּר", "homograph: meshader (transmits) vs mashder (a transmitter)", "meshader"),
    ("d5", "מַכָּ״ם", "acronym read as a word: makam (radar)", "makam"),
    ("d5", "הַהֵד", "short word: hed (an echo)", "ha-hed"),
    ("d5", "הַהֵד", "short word: hed (an echo)", "ha-hed"),
    ("d5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d6", "הֵד", "short word: hed (an echo)", "hed"),
    ("d7", "מַכָּ״ם", "acronym read as a word: makam (radar)", "makam"),
    ("d7", "פּוּלְס", "loanword (pulse): p, not f", "puls"),
    ("e1", "קוֹרֶלַצְיָה", "technical loanword (correlation)", "korelatsya"),
    ("e2", "אֶן", "letter name (N)", "en"),
    ("e2", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("e2", "אֶן", "letter name (N)", "en"),
    ("e2", "וְאֶלֶף", "homograph: elef (a thousand) vs alef (the letter)", "ve-elef"),
    ("e2", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("e2", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("e3", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("e3", "פְּסֵאוּדוֹ-אַקְרָאִי", "technical loanword (pseudo-random)", "pse'udo-akra'i"),
    ("e3", "וְקוֹדִים", "short loanword: kod (a code)", "ve-kodim"),
    ("e3", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("e4", "כֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "kevel"),
    ("e4", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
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
