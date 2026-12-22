"""Apollo chapter 9, topic 3 summary video, "Noise, SNR and bit errors" (2026-12-22): the narration, one row per change on
screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch
it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t3.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 3 of the chapter (content/topic-03.html; fact log plan/01-sources.md f21 to f25, f33, f34): thermal
noise is in every receiver and its power grows with the temperature and with the bandwidth (about 4e-21 W per hertz at
room temperature, so about 8e-15 W in the 2 MHz of a GPS receiver); SNR = P_signal / P_noise; a 1 V sine has 0.5 W and
0.3 V of noise has 0.09 W, a ratio of 5.6; an amplifier amplifies both and does not improve the ratio; decibels count
zeros: x10 is 10 dB, x100 is 20, x1,000,000 is 60, /1,000 is -30, x2 is 3, so x2,000 is 30 + 3 = 33 dB; a GPS signal
reaches the receiver at about -19 dB, 60 to 80 times weaker than the noise; with +1 V and -1 V and a decision threshold
at zero, one bit in 1,300 is wrong at 7 dB and one in 260,000 at 10 dB (two hundred times fewer for twice the power);
after ten hops an analog relay chain has one bit in seven wrong and a digital chain one in 230 (one in 2,300 after a
single hop); an error-correcting code adds computed bits before transmission.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic three: what does noise do to a signal, and when do the bits start to go wrong?",
         he="סיכום קצר של הנושא השלישי: מה הרעש עושה לאות, ומתי הביטים מתחילים לטעות?",
         say="סיכום קָצָר של הנושא השלישי: מה הרעש עושה לאות, ומתי הביטים מתחילים לטעות?",
         cues=dict(en=["noise"], he=["הרעש"]), hold=0.3),
    # ---- A · Noise
    dict(id="a1", en="Noise is whatever the receiver picks up that the source didn't send: like people talking behind you while a friend speaks.",
         he="רעש הוא כל מה שהמקלט קולט ולא נשלח מהמקור: כמו אנשים שמדברים ברקע בזמן שיחה עם חבר.",
         say="רעש הוא כל מה שֶׁהַמַּקְלֵט קולט ולא נשלח מהמקור: כמו אנשים שמדברים ברקע בזמן שיחה עם חבר.",
         cues=dict(en=["Noise", "people"], he=["רעש", "אנשים"])),
    dict(id="a2", en="Some noise can't be escaped: in every conductor, free electrons jitter with heat. That's thermal noise, in every resistor, cable and amplifier.",
         he="יש רעש שאי אפשר לברוח ממנו: בכל מוליך, האלקטרונים החופשיים רוטטים מהחום. זה רעש תרמי, והוא נמצא בכל נגד, כבל ומגבר.",
         say="יש רעש שאי אפשר לברוח ממנו: בכל מוליך, האלקטרונים החופשיים רוטטים מֵהַחוֹם. זה רעש תֶּרְמִי, והוא נמצא בכל נַגָּד, כֶּבֶל וּמַגְבֵּר.",
         cues=dict(en=["conductor", "thermal", "resistor"], he=["מוליך", "תרמי", "נגד"])),
    dict(id="a3", en="Its power grows with the temperature, and with the band the receiver listens to. A band ten times wider collects ten times the noise.",
         he="ההספק שלו גדל עם הטמפרטורה, ועם רוחב הפס שהמקלט מקשיב לו. פס רחב פי 10 אוסף פי 10 רעש.",
         say="הַהֶסְפֵּק שלו גדל עם הטמפרטורה, ועם רוחב הַפַּס שֶׁהַמַּקְלֵט מקשיב לו. פַּס רחב פי עשרה אוסף פי עשרה רעש.",
         cues=dict(en=["temperature", "band", "ten"], he=["הטמפרטורה", "הפס", "עשרה"])),
    dict(id="a4", en="Its values are random, but most are near zero and large ones are rare: a bell shape, whose width is the noise strength.",
         he="הערכים שלו אקראיים, אבל רובם קרובים לאפס, וערכים גדולים נדירים: צורת פעמון, שהרוחב שלה הוא עוצמת הרעש.",
         cues=dict(en=["random", "zero", "bell", "width"], he=["אקראיים", "לאפס", "פעמון", "שהרוחב"]), hold=0.4),
    # ---- B · Signal-to-noise ratio
    dict(id="T1", dur=0.6),
    dict(id="b1", en="How much noise is a lot? It depends on the signal. What counts is the signal-to-noise ratio: the signal's power divided by the noise's power.",
         he="כמה רעש זה הרבה? תלוי באות. מה שקובע הוא היחס: יחס אות לרעש, הספק האות חלקי הספק הרעש.",
         say="כמה רעש זה הרבה? תלוי באות. מה שקובע הוא היחס: יחס אות לרעש, הֶסְפֵּק האות חֶלְקֵי הֶסְפֵּק הרעש.",
         cues=dict(en=["signal", "ratio", "divided"], he=["באות", "היחס", "חלקי"])),
    dict(id="b2", en="An example: a sine of one volt has a power of half a watt. Noise of point three volts has point zero nine. The ratio: five point six.",
         he="דוגמה: לסינוס של וולט אחד יש הספק של חצי וואט. לרעש של 0.3 וולט, 0.09 וואט. היחס: פי 5.6.",
         say="דוגמה: לְסִינוּס של ווֹלְט אחד יש הֶסְפֵּק של חצי וָואט. לרעש של אפס נקודה שלוש ווֹלְט, אפס נקודה אפס תשע וָואט. היחס: פי חמש נקודה שש.",
         cues=dict(en=["sine", "Noise", "ratio"], he=["לסינוס", "לרעש", "היחס"])),
    dict(id="b3", en="The obvious fix is to amplify. But an amplifier makes everything ten times bigger, signal and noise together. The ratio doesn't improve; the amplifier even adds noise of its own.",
         he="הפתרון המתבקש הוא להגביר. אבל מגבר מגדיל הכול פי 10, את האות ואת הרעש יחד. היחס לא משתפר, והמגבר אף מוסיף רעש משלו.",
         say="הפתרון המתבקש הוא להגביר. אבל מַגְבֵּר מגדיל הכול פי עשרה, את האות ואת הרעש יחד. היחס לא משתפר, וְהַמַּגְבֵּר אף מוסיף רעש משלו.",
         cues=dict(en=["amplify", "together", "improve", "adds"], he=["להגביר", "יחד", "משתפר", "מוסיף"])),
    dict(id="b4", en="The ratio is improved only before the noise mixes in: a stronger transmitter, a bigger antenna, a colder receiver, a narrower band.",
         he="את היחס משפרים רק לפני שהרעש מתערבב באות: משדר חזק יותר, אנטנה גדולה יותר, מקלט קר יותר, פס צר יותר.",
         say="את היחס משפרים רק לפני שהרעש מתערבב באות: מַשְׁדֵּר חזק יותר, אנטנה גדולה יותר, מַקְלֵט קר יותר, פַּס צר יותר.",
         cues=dict(en=["before", "transmitter", "antenna", "receiver", "band"], he=["לפני", "משדר", "אנטנה", "מקלט", "פס"]), hold=0.5),
    # ---- C · Decibels
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The ratios in satellite links run from one hundredth to a million. So engineers write them in decibels: count the zeros and multiply by ten.",
         he="היחסים בתקשורת לוויינים נעים מחלקי מאה ועד פי מיליון. לכן כותבים אותם בדציבלים: סופרים אפסים וכופלים ב-10.",
         say="היחסים בתקשורת לוויינים נעים מֵחֶלְקֵי מאה ועד פי מיליון. לכן כותבים אותם בְּדֶצִיבֶּלִים: סופרים אפסים וכופלים בעשר.",
         cues=dict(en=["million", "decibels", "zeros"], he=["מיליון", "בדציבלים", "אפסים"])),
    dict(id="c2", en="Times ten is ten decibels. Times a hundred, twenty. Times a million, sixty. And dividing gives a minus: one thousandth is minus thirty.",
         he="פי 10 הוא 10 דציבל. פי 100 הוא 20. פי מיליון, 60. ולחלוקה מוסיפים מינוס: חלקי 1,000 הוא מינוס 30.",
         say="פי עשרה הוא עשרה דֶּצִיבֶּל. פי מאה הוא עשרים. פי מיליון, שישים. ולחלוקה מוסיפים מינוס: חֶלְקֵי אלף הוא מינוס שלושים.",
         cues=dict(en=["ten", "hundred", "million", "minus"], he=["עשרה", "מאה", "מיליון", "מינוס"])),
    dict(id="c3", en="One more rule: times two is three decibels. And multiplying ratios becomes adding decibels: times two thousand is thirty plus three. Thirty-three decibels.",
         he="ועוד כלל אחד: פי 2 הוא 3 דציבל. וכפל של יחסים הופך לחיבור של דציבלים: פי 2,000 הוא 30 ועוד 3, כלומר 33 דציבל.",
         say="ועוד כלל אחד: פי שניים הוא שלושה דֶּצִיבֶּל. וכפל של יחסים הופך לחיבור של דֶּצִיבֶּלִים: פי אלפיים הוא שלושים ועוד שלושה, כלומר שלושים ושלושה דֶּצִיבֶּל.",
         cues=dict(en=["two", "adding", "thousand", "Thirty-three"], he=["שניים", "לחיבור", "אלפיים", "ושלושה"])),
    dict(id="c4", en="And a GPS signal arrives at about minus nineteen decibels: sixty to eighty times weaker than the noise. Topic five shows how the receiver still finds it.",
         he="ואות GPS מגיע למקלט ביחס של מינוס 19 דציבל בערך: הוא חלש מהרעש פי 60 עד 80. בנושא 5 נראה איך המקלט מוצא אותו בכל זאת.",
         say="ואות ג׳י פי אס מגיע לַמַּקְלֵט ביחס של מינוס תשעה עשר דֶּצִיבֶּל בְּעֵרֶךְ: הוא חלש מהרעש פי שישים עד שמונים. בנושא חמש נִרְאֶה איך הַמַּקְלֵט מוֹצֵא אותו בכל זאת.",
         cues=dict(en=["GPS", "minus", "weaker", "five"], he=["ג׳י", "מינוס", "חלש", "חמש"]), hold=0.5),
    # ---- D · Bit errors
    dict(id="T3", dur=0.6),
    dict(id="d1", en="With bits, the practical question is how many flip. Say a one is sent as plus one volt, and a zero as minus one volt.",
         he="כשהאות הוא ביטים, השאלה המעשית היא כמה מהם מתהפכים. נניח ש-1 נשלח כמתח של פלוס וולט, ו-0 כמינוס וולט.",
         say="כשהאות הוא ביטים, השאלה המעשית היא כמה מהם מתהפכים. נניח שאחד נשלח כְּמֶתַח של פלוס ווֹלְט, ואפס כמינוס ווֹלְט.",
         cues=dict(en=["flip", "one", "zero"], he=["מתהפכים", "שאחד", "ואפס"])),
    dict(id="d2", en="The receiver measures the voltage in the middle of each bit, and compares it with a decision threshold: above zero, a one. Below, a zero.",
         he="המקלט מודד את המתח באמצע כל ביט, ומשווה אותו לסף החלטה: מעל אפס, 1. מתחת, 0.",
         say="הַמַּקְלֵט מודד את הַמֶּתַח באמצע כל ביט, ומשווה אותו לְסַף החלטה: מעל אפס, אחד. מתחת, אפס.",
         cues=dict(en=["middle", "threshold", "above", "Below"], he=["באמצע", "לסף", "מעל", "מתחת"])),
    dict(id="d3", en="An error happens when the noise, at that moment, pushes the value across the threshold. The share of bits that flip is the bit error rate.",
         he="שגיאה קורית כשהרעש, ברגע המדידה, דוחף את הערך אל הצד הלא נכון של הסף. החלק של הביטים שמתהפכים הוא קצב שגיאות הביטים.",
         say="שגיאה קורית כשהרעש, ברגע המדידה, דוחף את הָעֵרֶךְ אֶל הצד הלא נכון של הַסַּף. החלק של הביטים שמתהפכים הוא קֶצֶב שגיאות הביטים.",
         cues=dict(en=["error", "across", "rate"], he=["שגיאה", "הלא", "קצב"])),
    dict(id="d4", en="And the curve is very steep. At seven decibels, one bit in thirteen hundred is wrong. At ten, only twice the power, one in two hundred sixty thousand: two hundred times fewer.",
         he="והעקומה תלולה מאוד. ב-7 דציבל, ביט אחד מכל 1,300 שגוי. ב-10 דציבל, הספק כפול בלבד, אחד מכל 260,000: פי מאתיים פחות.",
         say="וְהָעֲקוּמָּה תלולה מאוד. בשבעה דֶּצִיבֶּל, ביט אחד מכל אלף ושלוש מאות שגוי. בעשרה דֶּצִיבֶּל, הֶסְפֵּק כפול בלבד, אחד מכל מאתיים ושישים אלף: פי מאתיים פחות.",
         cues=dict(en=["curve", "seven", "ten", "fewer"], he=["והעקומה", "בשבעה", "בעשרה", "פחות"])),
    dict(id="d5", en="Why? An error needs noise far out in the bell's tail, and the tail drops fast. So below a certain level the link is useless, and a few decibels above, almost perfect.",
         he="למה? שגיאה דורשת רעש רחוק, בזנב של הפעמון, והזנב יורד מהר. לכן מתחת לרמה מסוימת הקישור לא שמיש, וכמה דציבלים מעליה הוא כמעט מושלם.",
         say="למה? שגיאה דורשת רעש רחוק, בזנב של הפעמון, והזנב יורד מהר. לכן מתחת לרמה מסוימת הקישור לא שמיש, וכמה דֶּצִיבֶּלִים מעליה הוא כמעט מושלם.",
         cues=dict(en=["tail", "fast", "useless", "perfect"], he=["בזנב", "מהר", "שמיש", "מושלם"]), hold=0.5),
    # ---- E · Why digital holds up better
    dict(id="T4", dur=0.6),
    dict(id="e1", en="On a long path the signal passes through relays. An analog relay amplifies and passes on everything, noise included, so noise piles up hop after hop.",
         he="בדרך ארוכה האות עובר דרך תחנות ממסר. ממסר אנלוגי מגביר ומשדר הלאה הכול, כולל הרעש, והרעש מצטבר מקטע לקטע.",
         say="בדרך ארוכה האות עובר דרך תחנות מִמְסָר. מִמְסָר אנלוגי מגביר וּמְשַׁדֵּר הלאה הכול, כולל הרעש, והרעש מצטבר מקטע לקטע.",
         cues=dict(en=["relays", "analog", "piles"], he=["ממסר", "אנלוגי", "מצטבר"])),
    dict(id="e2", en="A digital relay decides what each bit was, and sends on a fresh, clean bit. After ten hops: analog, one bit in seven is wrong. Digital, one in two hundred thirty.",
         he="ממסר דיגיטלי מחליט מה היה כל ביט, ושולח הלאה ביט חדש ונקי. אחרי עשרה קטעים: באנלוגי, ביט אחד מכל שבעה שגוי. בדיגיטלי, אחד מכל 230.",
         say="מִמְסָר דיגיטלי מחליט מה היה כל ביט, ושולח הלאה ביט חדש ונקי. אחרי עשרה קטעים: באנלוגי, ביט אחד מכל שבעה שגוי. בדיגיטלי, אחד מכל מאתיים ושלושים.",
         cues=dict(en=["digital", "clean", "ten", "seven", "thirty"], he=["דיגיטלי", "ונקי", "עשרה", "שבעה", "ושלושים"])),
    dict(id="e3", en="And the remaining errors can be corrected: an error-correcting code adds computed bits before sending, and the receiver uses them to repair.",
         he="ואת השגיאות שנשארו אפשר לתקן: קוד לתיקון שגיאות מוסיף לפני השידור ביטים מחושבים, והמקלט מתקן בעזרתם.",
         say="ואת השגיאות שנשארו אפשר לתקן: קוֹד לתיקון שגיאות מוסיף לפני השידור ביטים מחושבים, וְהַמַּקְלֵט מְתַקֵּן בעזרתם.",
         cues=dict(en=["corrected", "code", "repair"], he=["לתקן", "קוד", "מתקן"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: thermal noise is in every receiver. What counts is the signal-to-noise ratio, and an amplifier doesn't improve it.",
         he="שלושה דברים לקחת מהנושא. אחד: רעש תרמי קיים בכל מקלט. מה שקובע הוא יחס האות לרעש, ומגבר לא משפר אותו.",
         say="שלושה דברים לקחת מהנושא. אחד: רעש תֶּרְמִי קיים בכל מַקְלֵט. מה שקובע הוא יחס האות לרעש, וּמַגְבֵּר לא משפר אותו.",
         cues=dict(en=["One", "ratio", "amplifier"], he=["אחד", "יחס", "ומגבר"])),
    dict(id="f2", en="Two: decibels count zeros. Times ten is ten, times two is three, and multiplying becomes adding.",
         he="שניים: דציבלים סופרים אפסים. פי 10 הוא 10, פי 2 הוא 3, וכפל הופך לחיבור.",
         say="שניים: דֶּצִיבֶּלִים סופרים אפסים. פי עשרה הוא עשר, פי שניים הוא שלוש, וכפל הופך לחיבור.",
         cues=dict(en=["Two", "ten", "two", "adding"], he=["שניים", "עשרה", "שניים", "לחיבור"])),
    dict(id="f3", en="Three: a bit flips when noise crosses the decision threshold, and the error rate falls steeply. A digital relay rebuilds the bits and piles up no noise.",
         he="שלושה: ביט מתהפך כשהרעש חוצה את סף ההחלטה, וקצב השגיאות יורד בתלילות. ממסר דיגיטלי משחזר את הביטים ולא צובר רעש.",
         say="שלושה: ביט מתהפך כשהרעש חוצה את סַף ההחלטה, וְקֶצֶב השגיאות יורד בתלילות. מִמְסָר דיגיטלי משחזר את הביטים ולא צובר רעש.",
         cues=dict(en=["Three", "threshold", "steeply", "relay"], he=["שלושה", "סף", "בתלילות", "ממסר"]), hold=0.5),
    dict(id="f4", en="Against time, noise and signal can't be pulled apart. But they differ in their frequencies. Next topic: looking at a signal through its frequencies.",
         he="בגרף של מתח מול זמן אי אפשר להפריד בין הרעש לאות. אבל הם שונים בתדרים שלהם. בנושא הבא: מסתכלים על אות דרך התדרים שלו.",
         say="בגרף של מֶתַח מול זמן אי אפשר להפריד בין הרעש לאות. אבל הם שונים בַּתְּדָרִים שלהם. בנושא הבא: מסתכלים על אות דרך הַתְּדָרִים שלו.",
         cues=dict(en=["time", "frequencies", "Next"], he=["זמן", "בתדרים", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4"]},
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
    ("a1", "שֶׁהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "she-ha-maklet"),
    ("a2", "מֵהַחוֹם", "homograph: chom (heat) vs chum (brown)", "me-ha-chom"),
    ("a2", "תֶּרְמִי", "loanword (thermal)", "termi"),
    ("a2", "נַגָּד", "homograph: nagad (a resistor) vs neged (against)", "nagad"),
    ("a2", "כֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "kevel"),
    ("a2", "וּמַגְבֵּר", "homograph: magber (an amplifier) vs magbir (amplifies)", "u-magber"),
    ("a3", "הַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ha-hespek"),
    ("a3", "הַפַּס", "short word: pas (a band) vs pes", "ha-pas"),
    ("a3", "שֶׁהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "she-ha-maklet"),
    ("a3", "פַּס", "short word: pas (a band) vs pes", "pas"),
    ("b1", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("b1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b1", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("b2", "לְסִינוּס", "loanword (sine)", "le-sinus"),
    ("b2", "ווֹלְט", "loanword (volt)", "volt"),
    ("b2", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("b2", "וָואט", "loanword (watt)", "vat"),
    ("b2", "ווֹלְט", "loanword (volt)", "volt"),
    ("b2", "וָואט", "loanword (watt)", "vat"),
    ("b3", "מַגְבֵּר", "homograph: magber (an amplifier) vs magbir (amplifies)", "magber"),
    ("b3", "וְהַמַּגְבֵּר", "homograph: magber (an amplifier) vs magbir (amplifies)", "ve-ha-magber"),
    ("b4", "מַשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "mashder"),
    ("b4", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b4", "פַּס", "short word: pas (a band) vs pes", "pas"),
    ("c1", "מֵחֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "me-chelkei"),
    ("c1", "בְּדֶצִיבֶּלִים", "loanword (decibel)", "be-detsibelim"),
    ("c2", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c3", "דֶּצִיבֶּלִים", "loanword (decibel)", "detsibelim"),
    ("c3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "לַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "la-maklet"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("c4", "נִרְאֶה", "homograph: nire (looks; we will see) vs nira (was seen)", "nire"),
    ("c4", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("c4", "מוֹצֵא", "homograph: motse (finds) vs motsa (origin)", "motse"),
    ("d1", "כְּמֶתַח", "homograph: metach (voltage) vs matach (stretched)", "ke-metach"),
    ("d1", "ווֹלְט", "loanword (volt)", "volt"),
    ("d1", "ווֹלְט", "loanword (volt)", "volt"),
    ("d2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d2", "הַמֶּתַח", "homograph: metach (voltage) vs matach (stretched)", "ha-metach"),
    ("d2", "לְסַף", "short word: saf (a threshold) vs sof", "le-saf"),
    ("d3", "הָעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "ha-erech"),
    ("d3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("d3", "הַסַּף", "short word: saf (a threshold) vs sof", "ha-saf"),
    ("d3", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("d4", "וְהָעֲקוּמָּה", "technical term: akuma (a curve)", "ve-ha-akuma"),
    ("d4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d4", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("d5", "דֶּצִיבֶּלִים", "loanword (decibel)", "detsibelim"),
    ("e1", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("e1", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("e1", "וּמְשַׁדֵּר", "homograph: meshader (transmits) vs mashder (a transmitter)", "u-meshader"),
    ("e2", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("e3", "קוֹד", "short loanword: kod (a code)", "kod"),
    ("e3", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("e3", "מְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "metaken"),
    ("f1", "תֶּרְמִי", "loanword (thermal)", "termi"),
    ("f1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f1", "וּמַגְבֵּר", "homograph: magber (an amplifier) vs magbir (amplifies)", "u-magber"),
    ("f2", "דֶּצִיבֶּלִים", "loanword (decibel)", "detsibelim"),
    ("f3", "סַף", "short word: saf (a threshold) vs sof", "saf"),
    ("f3", "וְקֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ve-ketsev"),
    ("f3", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("f4", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("f4", "בַּתְּדָרִים", "technical term: teder (frequency)", "ba-tdarim"),
    ("f4", "הַתְּדָרִים", "technical term: teder (frequency)", "ha-tdarim"),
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
