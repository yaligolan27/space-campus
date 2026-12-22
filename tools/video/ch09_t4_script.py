"""Apollo chapter 9, topic 4 summary video, "The frequency domain and filters" (2026-12-22): the narration, one row per
change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material
can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t4.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 4 of the chapter (content/topic-04.html; fact log plan/01-sources.md f17, f26, f28, f29): a square
wave of 200 Hz is a sine at 200 Hz plus a third of the height at 600, a fifth at 1,000 and a seventh at 1,400 (odd
harmonics); a tone of 0.2 V at 1,000 Hz inside 0.5 V of noise cannot be found in time but stands about 16 dB above the
rest in the spectrum, because the noise power is spread over 512 frequencies; white noise has a flat spectrum; a
recording with speech between 400 and 3,000 Hz, a beep at 6,000 Hz, a low hum and white noise has a signal-to-noise
ratio of -1.3 dB, and a filter on the phone band, 300 to 3,400 Hz, lifts it to 11 dB (12 dB, sixteen times in power);
the white noise inside the band stays; a band of 1,000 to 2,000 Hz cuts the speech and the ratio falls below 1 dB; a
resistor and a capacitor make a low-pass filter with the cutoff f = 1/(2 pi R C): in the demonstration the cutoff is
1,000 Hz, where 71% of the amplitude (half the power) passes, and at 10,000 Hz only 10% passes; in a computer a filter
goes to the spectrum, zeroes what is outside the band and goes back to time.
Where the course book gives the voice band as 50 to 3,400 Hz and calls C a "conductor", the video follows the chapter:
the phone band is 300 to 3,400 Hz and C is a capacitor.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic four: how do you separate a signal from noise when they're mixed together?",
         he="סיכום קצר של הנושא הרביעי: איך מפרידים בין אות לרעש כשהם מעורבבים זה בזה?",
         say="סיכום קָצָר של הנושא הרביעי: איך מפרידים בין אות לרעש כשהם מעורבבים זה בזה?",
         cues=dict(en=["mixed"], he=["מעורבבים"]), hold=0.3),
    # ---- A · Every signal is a sum of sines
    dict(id="a1", en="A piano key gives a tone close to a sine, at one frequency. A chord of three keys is three sines, added point by point.",
         he="קליד בפסנתר נותן צליל שקרוב לסינוס, בתדירות אחת. אקורד של שלושה קלידים הוא שלושה סינוסים שמתחברים, נקודה בנקודה.",
         say="קליד בפסנתר נותן צליל שקרוב לְסִינוּס, בתדירות אחת. אקורד של שלושה קלידים הוא שלושה סִינוּסִים שמתחברים, נקודה בנקודה.",
         cues=dict(en=["key", "chord", "added"], he=["קליד", "אקורד", "שמתחברים"])),
    dict(id="a2", en="Fourier's idea: almost any signal can be built as a sum of sines, each with its own frequency, amplitude and phase.",
         he="הרעיון של פורייה: כמעט כל אות אפשר לבנות כסכום של סינוסים, כל אחד בתדירות, באמפליטודה ובפאזה משלו.",
         say="הרעיון של פוּרְיֵיה: כמעט כל אות אפשר לבנות כסכום של סִינוּסִים, כל אחד בתדירות, בָּאַמְפְּלִיטוּדָה וּבַפָאזָה משלו.",
         cues=dict(en=["Fourier's", "sum", "frequency"], he=["פורייה", "כסכום", "בתדירות"])),
    dict(id="a3", en="An example: a square wave of two hundred hertz. It's a sine at two hundred, plus a third of the height at six hundred, a fifth at a thousand, a seventh at fourteen hundred.",
         he="דוגמה: גל ריבועי של 200 הרץ. הוא סינוס של 200, ועוד שליש בגובה ב-600, חמישית ב-1,000, שביעית ב-1,400.",
         say="דוגמה: גל ריבועי של מאתיים הֶרְץ. הוא סִינוּס של מאתיים, ועוד שליש בַּגּוֹבַהּ בשש מאות, חמישית באלף, שביעית באלף וארבע מאות.",
         cues=dict(en=["square", "two", "third", "fifth", "seventh"], he=["ריבועי", "מאתיים", "שליש", "חמישית", "שביעית"])),
    dict(id="a4", en="Each added sine sharpens the corners. A sharp corner is a fast change, and a fast change needs high frequencies.",
         he="כל סינוס נוסף מחדד את הפינות. פינה חדה היא שינוי מהיר, ושינוי מהיר דורש תדרים גבוהים.",
         say="כל סִינוּס נוסף מחדד את הפינות. פינה חדה היא שינוי מהיר, ושינוי מהיר דורש תְּדָרִים גבוהים.",
         cues=dict(en=["sharpens", "corner", "high"], he=["מחדד", "פינה", "גבוהים"])),
    dict(id="a5", en="The multiples of the base frequency are called harmonics, and breaking a signal into its sines is the Fourier transform.",
         he="הכפולות של התדר הבסיסי נקראות הרמוניות, והפירוק של אות לסינוסים הוא התמרת פורייה.",
         say="הכפולות של הַתֶּדֶר הבסיסי נקראות הַרְמוֹנְיוֹת, והפירוק של אות לְסִינוּסִים הוא התמרת פוּרְיֵיה.",
         cues=dict(en=["harmonics", "transform"], he=["הרמוניות", "התמרת"]), hold=0.4),
    # ---- B · The spectrum: the signal in the frequency domain
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A graph of how much of each frequency a signal holds is its spectrum. Its horizontal axis is frequency, not time. A sine, endless in time, is one line there.",
         he="גרף שמראה כמה מכל תדר יש באות נקרא ספקטרום. הציר האופקי שלו הוא תדר, לא זמן. סינוס, שבזמן הוא גל שלא נגמר, הוא שם קו אחד.",
         say="גרף שמראה כמה מכל תֶּדֶר יש באות נקרא סְפֶּקְטְרוּם. הציר האופקי שלו הוא תֶּדֶר, לא זמן. סִינוּס, שבזמן הוא גל שלא נגמר, הוא שָׁם קו אחד.",
         cues=dict(en=["spectrum", "frequency", "line"], he=["ספקטרום", "תדר", "קו"])),
    dict(id="b2", en="Why is that useful? An example: a tone of point two volts at a thousand hertz, inside noise of half a volt. In time, you can't find it.",
         he="למה זה שימושי? דוגמה: צליל של 0.2 וולט ב-1,000 הרץ, בתוך רעש של חצי וולט. בזמן, אי אפשר למצוא אותו.",
         say="למה זה שימושי? דוגמה: צליל של אפס נקודה שתיים ווֹלְט באלף הֶרְץ, בתוך רעש של חצי ווֹלְט. בזמן, אי אפשר למצוא אותו.",
         cues=dict(en=["tone", "noise", "find"], he=["צליל", "רעש", "למצוא"])),
    dict(id="b3", en="In the spectrum the tone is a line, about sixteen decibels above the rest. All its power sits at one frequency; the noise's power is spread over hundreds.",
         he="בספקטרום הצליל הוא קו שבולט כ-16 דציבל מעל השאר. כל ההספק שלו נמצא בתדר אחד, וההספק של הרעש מפוזר על מאות תדרים.",
         say="בַּסְּפֶּקְטְרוּם הצליל הוא קו שבולט כשישה עשר דֶּצִיבֶּל מעל השאר. כל הַהֶסְפֵּק שלו נמצא בְּתֶדֶר אחד, וְהַהֶסְפֵּק של הרעש מפוזר על מאות תְּדָרִים.",
         cues=dict(en=["line", "sixteen", "one", "spread"], he=["קו", "כשישה", "אחד", "מפוזר"])),
    dict(id="b4", en="Noise with a flat spectrum, the same at every frequency, is called white noise. Thermal noise is white: that's why its power grows with the bandwidth.",
         he="רעש שהספקטרום שלו שטוח, באותו גובה בכל התדרים, נקרא רעש לבן. הרעש התרמי הוא רעש לבן, ולכן ההספק שלו גדל עם רוחב הפס.",
         say="רעש שֶׁהַסְּפֶּקְטְרוּם שלו שטוח, באותו גּוֹבַהּ בכל הַתְּדָרִים, נקרא רעש לָבָן. הרעש הַתֶּרְמִי הוא רעש לָבָן, ולכן הַהֶסְפֵּק שלו גדל עם רוחב הַפַּס.",
         cues=dict(en=["flat", "white", "Thermal", "bandwidth"], he=["שטוח", "לבן", "התרמי", "הפס"]), hold=0.5),
    # ---- C · Filters
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A filter keeps one range of frequencies and weakens the rest. A low-pass keeps what's below some frequency, a high-pass what's above, a band-pass what's between two edges.",
         he="מסנן משאיר תחום תדרים אחד ומחליש את השאר. מעביר נמוכים משאיר את מה שמתחת לתדר מסוים, מעביר גבוהים את מה שמעליו, ומעביר פס את מה שבין שני קצוות.",
         say="מְסַנֵּן משאיר תחום תְּדָרִים אחד ומחליש את השאר. מעביר נמוכים משאיר את מה שמתחת לְתֶדֶר מסוים, מעביר גבוהים את מה שמעליו, ומעביר פַּס את מה שבין שְׁנֵי קצוות.",
         cues=dict(en=["filter", "low-pass", "high-pass", "band-pass"], he=["מסנן", "נמוכים", "גבוהים", "פס"])),
    dict(id="c2", en="The width of the range that passes, in hertz, is the bandwidth.",
         he="רוחב התחום שהמסנן מעביר, בהרץ, הוא רוחב הסרט שלו.",
         say="רוחב התחום שֶׁהַמְּסַנֵּן מעביר, בְּהֶרְץ, הוא רוחב הסרט שלו.",
         cues=dict(en=["width", "bandwidth"], he=["רוחב", "הסרט"])),
    dict(id="c3", en="An example: a recording with speech between four hundred and three thousand hertz, a beep at six thousand, a low hum, and white noise everywhere. Signal-to-noise ratio: minus one point three decibels.",
         he="דוגמה: הקלטה שיש בה דיבור בין 400 ל-3,000 הרץ, צפצוף ב-6,000, זמזום נמוך, ורעש לבן בכל התדרים. יחס האות לרעש: מינוס 1.3 דציבל.",
         say="דוגמה: הקלטה שיש בה דיבור בין ארבע מאות לשלושת אלפים הֶרְץ, צפצוף בששת אלפים, זמזום נמוך, ורעש לָבָן בכל הַתְּדָרִים. יחס האות לרעש: מינוס אחת נקודה שלוש דֶּצִיבֶּל.",
         cues=dict(en=["speech", "beep", "hum", "white", "minus"], he=["דיבור", "צפצוף", "זמזום", "לבן", "מינוס"])),
    dict(id="c4", en="A filter on the phone band, three hundred to thirty-four hundred hertz, lifts it to eleven decibels: sixteen times better. The beep and the hum are gone.",
         he="מסנן בפס של הטלפון, 300 עד 3,400 הרץ, מעלה אותו ל-11 דציבל: פי 16 בהספק. הצפצוף והזמזום נעלמו.",
         say="מְסַנֵּן בַּפַּס של הטלפון, שלוש מאות עד שלושת אלפים וארבע מאות הֶרְץ, מעלה אותו לאחד עשר דֶּצִיבֶּל: פי שישה עשר בַּהֶסְפֵּק. הצפצוף והזמזום נעלמו.",
         cues=dict(en=["band", "eleven", "sixteen", "gone"], he=["בפס", "לאחד", "שישה", "נעלמו"])),
    dict(id="c5", en="But the white noise inside the band stays: there, the filter can't tell it from the speech.",
         he="אבל הרעש הלבן שבתוך הפס נשאר: שם המסנן לא יכול להבדיל בינו לבין הדיבור.",
         say="אבל הרעש הַלָּבָן שבתוך הַפַּס נשאר: שָׁם הַמְּסַנֵּן לא יכול להבדיל בינו לבין הדיבור.",
         cues=dict(en=["inside", "can't"], he=["שבתוך", "לא"])),
    dict(id="c6", en="And a narrower band? Less noise gets in, but the filter cuts the speech itself, and the ratio drops below one decibel. The rule: the band should be exactly as wide as the signal.",
         he="ופס צר יותר? נכנס פחות רעש, אבל המסנן חותך את הדיבור עצמו, והיחס צונח אל מתחת לדציבל אחד. הכלל: הפס צריך להיות רחב בדיוק כמו האות.",
         say="וּפַס צר יותר? נכנס פחות רעש, אבל הַמְּסַנֵּן חותך את הדיבור עצמו, והיחס צונח אֶל מתחת לְדֶצִיבֶּל אחד. הכלל: הַפַּס צריך להיות רחב בדיוק כמו האות.",
         cues=dict(en=["narrower", "cuts", "drops", "exactly"], he=["צר", "חותך", "צונח", "בדיוק"]), hold=0.5),
    # ---- D · A filter in a circuit and a filter in a computer
    dict(id="T3", dur=0.6),
    dict(id="d1", en="What is a filter made of? A resistor and a capacitor are enough. The capacitor needs time to charge through the resistor.",
         he="ממה בונים מסנן? מספיקים נגד וקבל. הקבל צריך זמן כדי להיטען דרך הנגד.",
         say="ממה בונים מְסַנֵּן? מספיקים נַגָּד וְקַבָּל. הַקַּבָּל צריך זמן כדי להיטען דרך הַנַּגָּד.",
         cues=dict(en=["resistor", "capacitor", "time"], he=["נגד", "וקבל", "זמן"])),
    dict(id="d2", en="A slow signal gets through: the capacitor keeps up. A fast one flips before the capacitor charges, and the output is small. A low-pass filter.",
         he="אות איטי עובר: הקבל מספיק להיטען. אות מהיר מתהפך לפני שהקבל נטען, והיציאה קטנה. זה מעביר נמוכים.",
         say="אות איטי עובר: הַקַּבָּל מספיק להיטען. אות מהיר מתהפך לפני שֶׁהַקַּבָּל נטען, והיציאה קטנה. זה מעביר נמוכים.",
         cues=dict(en=["slow", "fast", "small", "low-pass"], he=["איטי", "מהיר", "קטנה", "נמוכים"])),
    dict(id="d3", en="Its cutoff frequency is one over two pi, times R, times C. Here it's a thousand hertz: there, seventy-one percent of the amplitude passes, half the power. At ten thousand hertz, only ten percent.",
         he="תדר הקיטעון שלו הוא 1 חלקי 2 פאי, כפול R, כפול C. בדוגמה הוא 1,000 הרץ: שם עוברים 71 אחוז מהאמפליטודה, חצי מההספק. ב-10,000 הרץ, רק 10 אחוז.",
         say="תֶּדֶר הַקִּיטָּעוֹן שלו הוא אחד חֶלְקֵי שתיים פאי, כפול אָר, כפול סִי. בדוגמה הוא אלף הֶרְץ: שָׁם עוברים שבעים ואחד אחוז מֵהָאַמְפְּלִיטוּדָה, חצי מֵהַהֶסְפֵּק. בעשרת אלפים הֶרְץ, רק עשרה אחוז.",
         cues=dict(en=["cutoff", "thousand", "seventy-one", "half", "ten"], he=["הקיטעון", "אלף", "שבעים", "חצי", "בעשרת"])),
    dict(id="d4", en="An inductor with a capacitor passes one narrow band: that's how a radio tunes to a station.",
         he="משרן וקבל יחד מעבירים פס צר סביב תדר אחד: כך מכשיר רדיו מתכוונן לתחנה.",
         say="מַשְׁרֵן וְקַבָּל יחד מעבירים פַּס צר סביב תֶּדֶר אחד: כך מכשיר רדיו מתכוונן לתחנה.",
         cues=dict(en=["inductor", "narrow", "radio"], he=["משרן", "צר", "רדיו"])),
    dict(id="d5", en="And once the signal is digital, you filter in a computer: go to the spectrum, zero the frequencies you don't want, and go back to time.",
         he="וכשהאות כבר דיגיטלי, מסננים במחשב: עוברים לספקטרום, מאפסים את התדרים שלא רוצים, וחוזרים לזמן.",
         say="וכשהאות כבר דיגיטלי, מְסַנְּנִים במחשב: עוברים לַסְּפֶּקְטְרוּם, מאפסים את הַתְּדָרִים שלא רוצים, וחוזרים לזמן.",
         cues=dict(en=["computer", "spectrum", "zero", "back"], he=["במחשב", "לספקטרום", "מאפסים", "וחוזרים"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: every signal is a sum of sines, and sharp corners need high frequencies.",
         he="שלושה דברים לקחת מהנושא. אחד: כל אות הוא סכום של סינוסים, ופינות חדות דורשות תדרים גבוהים.",
         say="שלושה דברים לקחת מהנושא. אחד: כל אות הוא סכום של סִינוּסִים, ופינות חדות דורשות תְּדָרִים גבוהים.",
         cues=dict(en=["One", "sum", "corners"], he=["אחד", "סכום", "ופינות"])),
    dict(id="e2", en="Two: the spectrum shows how much of each frequency there is. A sine is one line, white noise a flat floor: so a tone lost in time stands out in frequency.",
         he="שניים: הספקטרום מראה כמה מכל תדר יש באות. סינוס הוא קו אחד, ורעש לבן הוא רצפה שטוחה. לכן צליל שנבלע בזמן בולט בתדר.",
         say="שניים: הַסְּפֶּקְטְרוּם מראה כמה מכל תֶּדֶר יש באות. סִינוּס הוא קו אחד, ורעש לָבָן הוא רצפה שטוחה. לכן צליל שנבלע בזמן בולט בַּתֶּדֶר.",
         cues=dict(en=["Two", "line", "floor", "stands"], he=["שניים", "קו", "רצפה", "בולט"])),
    dict(id="e3", en="Three: a filter removes what's outside the band, but not the noise inside it. The band should be exactly as wide as the signal.",
         he="שלושה: מסנן מסיר את מה שמחוץ לפס, אבל לא את הרעש שבתוכו. הפס צריך להיות רחב בדיוק כמו האות.",
         say="שלושה: מְסַנֵּן מסיר את מה שמחוץ לַפַּס, אבל לא את הרעש שבתוכו. הַפַּס צריך להיות רחב בדיוק כמו האות.",
         cues=dict(en=["Three", "outside", "inside", "wide"], he=["שלושה", "שמחוץ", "שבתוכו", "רחב"]), hold=0.5),
    dict(id="e4", en="But a GPS signal is sixty to eighty times weaker than the noise, in the very same frequencies. A filter won't help. But the receiver knows what the signal looks like. That's the next topic.",
         he="אבל אות GPS חלש מהרעש פי 60 עד 80, בדיוק באותם תדרים. מסנן לא יעזור. המקלט יודע משהו אחר: איך האות אמור להיראות. על זה, בנושא הבא.",
         say="אבל אות ג׳י פי אס חלש מהרעש פי שישים עד שמונים, בדיוק באותם תְּדָרִים. מְסַנֵּן לא יעזור. הַמַּקְלֵט יודע משהו אַחֵר: איך האות אמור להיראות. על זה, בנושא הבא.",
         cues=dict(en=["GPS", "filter", "looks", "next"], he=["ג׳י", "מסנן", "להיראות", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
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
    ("a1", "לְסִינוּס", "loanword (sine)", "le-sinus"),
    ("a1", "סִינוּסִים", "loanword (sine)", "sinusim"),
    ("a2", "פוּרְיֵיה", "name (Fourier): f, not p", "furye"),
    ("a2", "סִינוּסִים", "loanword (sine)", "sinusim"),
    ("a2", "בָּאַמְפְּלִיטוּדָה", "loanword (amplitude)", "ba-amplituda"),
    ("a2", "וּבַפָאזָה", "loanword (phase): f, not p", "u-va-faza"),
    ("a3", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("a3", "סִינוּס", "loanword (sine)", "sinus"),
    ("a3", "בַּגּוֹבַהּ", "homograph: gova (height) vs gove (collects)", "ba-gova"),
    ("a4", "סִינוּס", "loanword (sine)", "sinus"),
    ("a4", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("a5", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("a5", "הַרְמוֹנְיוֹת", "loanword (harmonics)", "harmonyot"),
    ("a5", "לְסִינוּסִים", "loanword (sine)", "le-sinusim"),
    ("a5", "פוּרְיֵיה", "name (Fourier): f, not p", "furye"),
    ("b1", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("b1", "סְפֶּקְטְרוּם", "loanword (spectrum)", "spektrum"),
    ("b1", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("b1", "סִינוּס", "loanword (sine)", "sinus"),
    ("b1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b2", "ווֹלְט", "loanword (volt)", "volt"),
    ("b2", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("b2", "ווֹלְט", "loanword (volt)", "volt"),
    ("b3", "בַּסְּפֶּקְטְרוּם", "loanword (spectrum)", "ba-spektrum"),
    ("b3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b3", "הַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ha-hespek"),
    ("b3", "בְּתֶדֶר", "technical term: teder (frequency)", "be-teder"),
    ("b3", "וְהַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ve-ha-hespek"),
    ("b3", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("b4", "שֶׁהַסְּפֶּקְטְרוּם", "loanword (spectrum)", "she-ha-spektrum"),
    ("b4", "גּוֹבַהּ", "homograph: gova (height) vs gove (collects)", "gova"),
    ("b4", "הַתְּדָרִים", "technical term: teder (frequency)", "ha-tdarim"),
    ("b4", "לָבָן", "homograph: lavan (white) vs le-ven (to a son)", "lavan"),
    ("b4", "הַתֶּרְמִי", "loanword (thermal)", "ha-termi"),
    ("b4", "לָבָן", "homograph: lavan (white) vs le-ven (to a son)", "lavan"),
    ("b4", "הַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ha-hespek"),
    ("b4", "הַפַּס", "short word: pas (a band) vs pes", "ha-pas"),
    ("c1", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("c1", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("c1", "לְתֶדֶר", "technical term: teder (frequency)", "le-teder"),
    ("c1", "פַּס", "short word: pas (a band) vs pes", "pas"),
    ("c1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("c2", "שֶׁהַמְּסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "she-ha-mesanen"),
    ("c2", "בְּהֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "be-herts"),
    ("c3", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("c3", "לָבָן", "homograph: lavan (white) vs le-ven (to a son)", "lavan"),
    ("c3", "הַתְּדָרִים", "technical term: teder (frequency)", "ha-tdarim"),
    ("c3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("c4", "בַּפַּס", "short word: pas (a band) vs pes", "ba-pas"),
    ("c4", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "בַּהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ba-hespek"),
    ("c5", "הַלָּבָן", "homograph: lavan (white) vs le-ven (to a son)", "ha-lavan"),
    ("c5", "הַפַּס", "short word: pas (a band) vs pes", "ha-pas"),
    ("c5", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c5", "הַמְּסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "ha-mesanen"),
    ("c6", "וּפַס", "short word: pas (a band) vs pes", "u-fas"),
    ("c6", "הַמְּסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "ha-mesanen"),
    ("c6", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c6", "לְדֶצִיבֶּל", "loanword (decibel)", "le-detsibel"),
    ("c6", "הַפַּס", "short word: pas (a band) vs pes", "ha-pas"),
    ("d1", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("d1", "נַגָּד", "homograph: nagad (a resistor) vs neged (against)", "nagad"),
    ("d1", "וְקַבָּל", "homograph: kabal (a capacitor) vs kibel (received)", "ve-kabal"),
    ("d1", "הַקַּבָּל", "homograph: kabal (a capacitor) vs kibel (received)", "ha-kabal"),
    ("d1", "הַנַּגָּד", "homograph: nagad (a resistor) vs neged (against)", "ha-nagad"),
    ("d2", "הַקַּבָּל", "homograph: kabal (a capacitor) vs kibel (received)", "ha-kabal"),
    ("d2", "שֶׁהַקַּבָּל", "homograph: kabal (a capacitor) vs kibel (received)", "she-ha-kabal"),
    ("d3", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("d3", "הַקִּיטָּעוֹן", "technical term: kita'on (cutoff)", "ha-kita'on"),
    ("d3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d3", "אָר", "letter name (R)", "ar"),
    ("d3", "סִי", "letter name (C)", "si"),
    ("d3", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("d3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d3", "מֵהָאַמְפְּלִיטוּדָה", "loanword (amplitude)", "me-ha-amplituda"),
    ("d3", "מֵהַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "me-ha-hespek"),
    ("d3", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("d4", "מַשְׁרֵן", "technical term: mashren (an inductor)", "mashren"),
    ("d4", "וְקַבָּל", "homograph: kabal (a capacitor) vs kibel (received)", "ve-kabal"),
    ("d4", "פַּס", "short word: pas (a band) vs pes", "pas"),
    ("d4", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("d5", "מְסַנְּנִים", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanenim"),
    ("d5", "לַסְּפֶּקְטְרוּם", "loanword (spectrum)", "la-spektrum"),
    ("d5", "הַתְּדָרִים", "technical term: teder (frequency)", "ha-tdarim"),
    ("e1", "סִינוּסִים", "loanword (sine)", "sinusim"),
    ("e1", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("e2", "הַסְּפֶּקְטְרוּם", "loanword (spectrum)", "ha-spektrum"),
    ("e2", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("e2", "סִינוּס", "loanword (sine)", "sinus"),
    ("e2", "לָבָן", "homograph: lavan (white) vs le-ven (to a son)", "lavan"),
    ("e2", "בַּתֶּדֶר", "technical term: teder (frequency)", "ba-teder"),
    ("e3", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("e3", "לַפַּס", "short word: pas (a band) vs pes", "la-pas"),
    ("e3", "הַפַּס", "short word: pas (a band) vs pes", "ha-pas"),
    ("e4", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("e4", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("e4", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("e4", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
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
