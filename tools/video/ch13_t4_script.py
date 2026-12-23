"""Apollo chapter 13, topic 4 summary video, "The link budget" (2026-12-22): the narration, one row per change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the four parts of topic 4 in order (free-space path loss; EIRP, receive gain
and G/T; the link margin; data rate, pass time and volume), corrects two ideas the chapter corrects ("twice as far,
half as strong", and "a high frequency gets lost in space"), gives the path-loss and volume formulas with every
symbol, works the chapter's UNOOSA budget with real numbers, and ends with three takeaways and a bridge to networks of
stations.

Single source of truth for build_timeline.py (run it with --video ch13_t4; paths in videos.json). Row format as in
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
Numbers follow topic 4 of the chapter (content/topic-04.html, sims/topic-04.js, sims/00-shared.js H.UNO): a small
satellite sends a tenth of a watt and less than a millionth of a millionth reaches the dish; twice the distance gives
a quarter of the power, 6 dB less (one square at 500 km, four at 1,000, sixteen at 2,000); Lfs = (4 pi d / lambda)^2;
in S band at 2.25 GHz and 1,407 km the loss is 162.5 dB, one part in about 18 million billion; the wavelength enters
through the isotropic antenna's effective area lambda^2 / 4 pi; the UNOOSA example: a satellite at 500 km sends in S
band to a 2.4 m dish; 0.1 W = 20 dBm, cable -1 dB, satellite antenna +4 dBi, EIRP 23 dBm; dish 32 dBi at 50%; system
noise temperature 135 K, ground 290 K through the side lobes; G/T = 32 - 21.3 = 10.7 dB/K; a 7.5 m X-band dish
publishes about 31.5 dB/K; in X band (8.1 GHz) the loss grows 11 dB and the same dish gains 11 dB; rain is the real
price of a high frequency; BPSK needs Eb/N0 = 9.6 dB for one bit in 100,000; the signal arrives at about -107.4 dBm,
about 2 x 10^-14 W; margin about 10 dB; ten times the rate takes the margin away; at 5 degrees elevation the range is
about 2,100 km and costs about 3.4 dB more; double the rate costs 3 dB, ten times 10 dB; under 100 MHz in S band for
space operations, 375 MHz in X band for Earth observation; volume = rate x contact time: 560 Mbit/s for 10 min is 336
Gbit, about 42 GB; Matera (41 degrees) sees Sentinel-2 about five times a day, about 50 min, about 1.6 Tbit, a quarter
of a day's imaging; Svalbard (78 degrees) about 150 min a day; a 10-degree minimum elevation loses time at both ends.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four in brief: how weak does the signal arrive, and how many bits can we get out of it?",
         he="סיכום הנושא הרביעי: כמה חלש מגיע האות, וכמה ביטים אפשר להוציא ממנו?",
         hold=0.3),
    dict(id="s2", en="A small satellite sends a tenth of a watt; less than a millionth of a millionth reaches the dish. Enough? That is the link budget.",
         he="לוויין קטן משדר עשירית וואט, ולצלחת מגיע פחות ממיליונית של מיליונית מזה. האם זה מספיק? זה תקציב הקישור.",
         say="לוויין קטן מְשַׁדֵּר עשירית וואט, וְלַצַּלַּחַת מגיע פחות ממיליונית של מיליונית מזה. האם זה מספיק? זה תקציב הקישור.",
         cues=dict(en=["tenth", "millionth", "budget"], he=["עשירית", "ממיליונית", "תקציב"])),
    # ---- A · Free-space path loss
    dict(id="T1", dur=0.6),
    dict(id="a1", en="Energy spreads over a sphere, whose area grows with the square of the distance. Twice as far: a quarter per square meter, six decibels less.",
         he="האנרגיה מתפרשת על כדור, ששטחו גדל עם ריבוע המרחק. במרחק כפול: רבע לכל מטר רבוע, 6 דציבל פחות.",
         say="האנרגיה מתפרשת על כדור, ששטחו גָּדֵל עם ריבוע המרחק. במרחק כפול: רבע לכל מטר רבוע, שישה דֶּצִיבֶּל פחות.",
         cues=dict(en=["sphere", "Twice", "quarter", "six"], he=["כדור", "כפול", "רבע", "שישה"])),
    dict(id="a2", en="Intuition says twice as far, half as strong. Geometry says a quarter: one square at five hundred kilometers, four at a thousand, sixteen at two thousand.",
         he="האינטואיציה אומרת פי שניים רחוק, פי שניים חלש. הגאומטריה אומרת רבע: משבצת אחת ב-500 ק״מ, ארבע ב-1,000, שש עשרה ב-2,000.",
         say="האינטואיציה אומרת פִּי שניים רחוק, פִּי שניים חלש. הַגֵּאוֹמֶטְרְיָה אומרת רבע: משבצת אחת בחמש מאות קילומטר, ארבע באלף, שש עשרה באלפיים.",
         cues=dict(en=["Intuition", "Geometry", "five", "sixteen"], he=["האינטואיציה", "הגאומטריה", "בחמש", "שש"]), hold=0.3),
    dict(id="a3", en="In one number, the free-space path loss: L equals four pi d over lambda, squared, where d is the distance and lambda the wavelength.",
         he="במספר אחד, הפסד המרחב החופשי: L שווה 4πd חלקי λ, בריבוע. d הוא המרחק, λ אורך הגל.",
         say="במספר אחד, הֶפְסֵד המרחב החופשי: אֶל שווה ארבע פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע. דִּי הוא המרחק, לַמְדָּא אורך הגל.",
         cues=dict(en=["path", "equals", "distance"], he=["הפסד", "שווה", "המרחק"])),
    dict(id="a4", en="In S band, at fourteen hundred and seven kilometers, that is a hundred sixty-two point five decibels: one part in about eighteen million billion.",
         he="בתחום S, במרחק 1,407 ק״מ, זה 162.5 דציבל: חלק אחד מכ-18 מיליון מיליארד.",
         say="בתחום אֶס, במרחק אלף ארבע מאות ושבעה קילומטר, זה מאה שישים ושתיים נקודה חמש דֶּצִיבֶּל: חלק אחד מכשמונה עשר מיליון מיליארד.",
         cues=dict(en=["fourteen", "sixty-two", "eighteen"], he=["אלף", "שישים", "מכשמונה"])),
    dict(id="a5", en="And the wavelength? High frequencies don't get lost in space. It enters because an isotropic antenna's catching area, lambda squared over four pi, shrinks.",
         he="ואורך הגל? תדר גבוה לא הולך לאיבוד בחלל. הוא נכנס כי השטח האפקטיבי של אנטנה איזוטרופית, λ² חלקי 4π, קטן.",
         say="ואורך הגל? תֶּדֶר גבוה לא הולך לאיבוד בחלל. הוא נכנס כי השטח האפקטיבי של אנטנה אִיזוֹטְרוֹפִּית, לַמְדָּא בריבוע חֶלְקֵי ארבע פַּאי, קטן.",
         cues=dict(en=["lost", "area"], he=["לאיבוד", "השטח"]), hold=0.4),
    # ---- B · EIRP, receive gain and G/T
    dict(id="T2", dur=0.6),
    dict(id="b1", en="What makes up for it? The chapter's worked example, from UNOOSA: a satellite at five hundred kilometers sends in S band to a two-point-four-meter dish.",
         he="מה מפצה? הדוגמה הפתורה של UNOOSA: לוויין בגובה 500 ק״מ משדר בתחום S לצלחת של 2.4 מטר.",
         say="מה מפצה? הדוגמה הפתורה של יוּנוּסָה: לוויין בגובה חמש מאות קילומטר מְשַׁדֵּר בתחום אֶס לְצַלַּחַת של שתיים נקודה ארבע מטר.",
         cues=dict(en=["UNOOSA", "five", "two-point-four-meter"], he=["יונוסה", "חמש", "שתיים"])),
    dict(id="b2", en="A tenth of a watt is twenty dBm. Minus one for the cable, plus four for the satellite's antenna: an EIRP of twenty-three dBm.",
         he="עשירית וואט היא 20 dBm. פחות 1 לכבל, ועוד 4 לאנטנת הלוויין: EIRP של 23 dBm.",
         say="עשירית וואט היא עשרים דִּי בִּי אֶם. פחות אחד לַכֶּבֶל, ועוד ארבע לאנטנת הלוויין: אִי אַאי אָר פִּי של עשרים ושלושה דִּי בִּי אֶם.",
         cues=dict(en=["twenty", "cable", "EIRP"], he=["עשרים", "לכבל", "אי"])),
    dict(id="b3", en="The dish adds thirty-two dBi. All the noise adds up to one system temperature, a hundred thirty-five kelvin, with warm ground leaking in through side lobes.",
         he="הצלחת מוסיפה 32 dBi. כל הרעש מסוכם בטמפרטורת מערכת אחת, 135 קלווין, כשהקרקע החמה נכנסת דרך אונות הצד.",
         say="הַצַּלַּחַת מוסיפה שלושים ושניים דִּי בִּי אַאי. כל הרעש מסוכם בטמפרטורת מערכת אחת, מאה שלושים וחמישה קֶלְווִין, כשהקרקע החמה נכנסת דרך אוּנּוֹת הצד.",
         cues=dict(en=["thirty-two", "temperature", "ground"], he=["שלושים", "בטמפרטורת", "כשהקרקע"])),
    dict(id="b4", en="Gain over temperature, G over T: thirty-two minus twenty-one point three, ten point seven decibels per kelvin. That is a receiving station's quality mark.",
         he="השבח חלקי הטמפרטורה, G/T: 32 פחות 21.3, כלומר 10.7 דציבל לקלווין. זה מדד האיכות של תחנה קולטת.",
         say="הַשֶּׁבַח חֶלְקֵי הטמפרטורה, ג׳י חֶלְקֵי טִי: שלושים ושתיים פחות עשרים ואחת נקודה שלוש, כלומר עשר נקודה שבע דֶּצִיבֶּל לְקֶלְווִין. זה מדד האיכות של תחנה קולטת.",
         cues=dict(en=["G", "minus", "quality"], he=["ג׳י", "פחות", "מדד"])),
    dict(id="b5", en="In X band the loss grows by eleven decibels, but the same dish gains exactly eleven more: frequency cancels out. Its real price is rain.",
         he="בתחום X ההפסד גדל ב-11 דציבל, אבל אותה צלחת מקבלת בדיוק 11 יותר: התדר מתקזז. המחיר האמיתי שלו הוא גשם.",
         say="בתחום אֶקְס ההפסד גָּדֵל באחת עשרה דֶּצִיבֶּל, אבל אותה צַלַּחַת מקבלת בדיוק אחת עשרה יותר: הַתֶּדֶר מתקזז. המחיר האמיתי שלו הוא גשם.",
         cues=dict(en=["eleven", "same", "cancels", "rain"], he=["באחת", "אותה", "מתקזז", "גשם"]), hold=0.4),
    # ---- C · The link margin
    dict(id="T3", dur=0.6),
    dict(id="c1", en="How much is needed depends on the rate: Eb over N zero, energy per bit over noise, sets how many bits flip. BPSK needs nine point six decibels for one error in a hundred thousand.",
         he="כמה צריך? תלוי בקצב: Eb/N0, אנרגיה לביט מול הרעש, קובע כמה ביטים יתהפכו. ב-BPSK צריך 9.6 דציבל לשגיאה אחת מכל 100,000.",
         say="כמה צריך? תלוי בקצב: אִי בִּי חֶלְקֵי אֶן אֶפֶס, אנרגיה לביט מול הרעש, קובע כמה ביטים יתהפכו. בְּבִּי פִּי אֶס קֵיי צריך תשע נקודה שש דֶּצִיבֶּל לשגיאה אחת מכל מאה אלף.",
         cues=dict(en=["rate", "Eb", "flip", "nine"], he=["בקצב", "אי", "יתהפכו", "תשע"])),
    dict(id="c3", en="Add it up: twenty-three, minus a hundred sixty-two point five, plus thirty-two. About a hundred seven dBm below a milliwatt arrives.",
         he="מחברים: 23, פחות 162.5, ועוד 32. מגיעים לכ-107.4 dBm מתחת למיליוואט.",
         say="מחברים: עשרים ושלוש, פחות מאה שישים ושתיים נקודה חמש, ועוד שלושים ושתיים. מגיעים לכמאה ושבע נקודה ארבע דִּי בִּי אֶם מתחת למיליוואט.",
         cues=dict(en=["twenty-three", "plus", "seven"], he=["עשרים", "ועוד", "ושבע"])),
    dict(id="c4", en="The gap between what arrives and what is needed is the link margin. Here, about ten decibels.",
         he="ההפרש בין מה שמגיע לבין מה שנדרש הוא מרווח הקישור. כאן, כ-10 דציבל.",
         say="ההפרש בין מה שמגיע לבין מה שנדרש הוא מִרְווַח הקישור. כאן, כעשרה דֶּצִיבֶּל.",
         cues=dict(en=["gap", "margin", "ten"], he=["ההפרש", "מרווח", "כעשרה"])),
    dict(id="c5", en="Ten times the rate, and the margin is nearly gone. At five degrees elevation, about three point four decibels more are lost.",
         he="קצב פי 10, והמרווח כמעט נעלם. בהגבהה של 5 מעלות הולכים עוד כ-3.4 דציבל.",
         say="קצב פִּי עשרה, וְהַמִּרְווָח כמעט נעלם. בְּהַגְבָּהָה של חמש מעלות הולכים עוד כשלוש נקודה ארבע דֶּצִיבֶּל.",
         cues=dict(en=["Ten", "five", "three"], he=["עשרה", "חמש", "כשלוש"])),
    dict(id="c6", en="Why keep a margin? Pointing, polarization, rain and aging take more. And a negative margin is not silence: it is more bit errors than the mission accepts.",
         he="למה צריך מרווח? הצבעה, קיטוב, גשם והזדקנות לוקחים עוד. ומרווח שלילי הוא לא שקט: הוא יותר שגיאות ממה שהמשימה מקבלת.",
         say="למה צריך מִרְווָח? הַצְבָּעָה, קִיטּוּב, גשם והזדקנות לוקחים עוד. וּמִרְווָח שלילי הוא לא שקט: הוא יותר שגיאות ממה שהמשימה מקבלת.",
         cues=dict(en=["margin", "rain", "negative"], he=["מרווח", "גשם", "ומרווח"]), hold=0.4),
    # ---- D · Data rate, pass time and volume
    dict(id="T4", dur=0.6),
    dict(id="d1", en="Double the rate costs three decibels, ten times costs ten. More bits are paid for elsewhere: a bigger dish, a stronger transmitter, a better code.",
         he="קצב כפול עולה 3 דציבל, וקצב פי 10 עולה 10. ביטים נוספים משלמים במקום אחר: צלחת גדולה, משדר חזק, קוד יעיל.",
         say="קצב כפול עוֹלֶה שלושה דֶּצִיבֶּל, וקצב פִּי עשרה עוֹלֶה עשרה. ביטים נוספים משלמים במקום אַחֵר: צַלַּחַת גדולה, מַשְׁדֵּר חזק, קוד יעיל.",
         cues=dict(en=["Double", "ten", "dish"], he=["כפול", "עשרה", "צלחת"])),
    dict(id="d2", en="Bandwidth too: under a hundred megahertz in S band, three hundred seventy-five in X. So the images go in X.",
         he="וצריך רוחב סרט: פחות מ-100 מגה-הרץ בתחום S, ו-375 בתחום X. לכן התמונות יורדות ב-X.",
         say="וצריך רוחב סרט: פחות ממאה מגה-הֶרְץ בתחום אֶס, ושלוש מאות שבעים וחמישה בתחום אֶקְס. לכן התמונות יורדות בְּאֶקְס.",
         cues=dict(en=["Bandwidth", "hundred", "three", "images"], he=["רוחב", "ממאה", "ושלוש", "התמונות"])),
    dict(id="d3", en="The other half is time. Volume equals rate times contact time: five hundred sixty megabits per second for ten minutes is three hundred thirty-six gigabits.",
         he="החצי השני הוא זמן. נפח שווה קצב כפול זמן קשר: 560 מגה-ביט בשנייה במשך 10 דקות הם 336 ג׳יגה-ביט.",
         say="החצי השני הוא זמן. נפח שווה קצב כפול זמן קשר: חמש מאות ושישים מגה-ביט בשנייה במשך עשר דקות הם שלוש מאות שלושים ושישה ג׳יגה-ביט.",
         cues=dict(en=["time", "Volume", "three"], he=["זמן", "נפח", "שלוש"])),
    dict(id="d4", en="Matera, at forty-one degrees, sees Sentinel-2 about fifty minutes a day: one point six terabits, a quarter of what it images. Svalbard, at seventy-eight, about a hundred fifty minutes.",
         he="מאטרה, בקו רוחב 41, רואה את סנטינל 2 כ-50 דקות ביממה: כ-1.6 טרה-ביט, רבע ממה שהוא מצלם. סבאלברד, ב-78, כ-150 דקות.",
         say="מָאטֶרָה, בקו רוחב ארבעים ואחת, רוֹאָה את סֶנְטִינֶל שתיים כחמישים דקות ביממה: כאחת נקודה שש טרה-ביט, רבע ממה שהוא מצלם. סְבָאלְבָּרְד, בשבעים ושמונה, כמאה וחמישים דקות.",
         cues=dict(en=["Matera", "fifty", "one", "quarter", "Svalbard"], he=["מאטרה", "כחמישים", "כאחת", "רבע", "סבאלברד"])),
    dict(id="d5", en="A higher minimum elevation cuts time at both ends of the pass: low elevation gives a weaker link, but longer.",
         he="הגבהה מינימלית גבוהה יותר מקצצת זמן בשני קצות החליפה: בהגבהה נמוכה הקישור חלש יותר, אבל ארוך יותר.",
         say="הַגְבָּהָה מינימלית גבוהה יותר מקצצת זמן בִּשְׁנֵי קצות הַחֲלִיפָה: בְּהַגְבָּהָה נמוכה הקישור חלש יותר, אבל ארוך יותר.",
         cues=dict(en=["cuts", "weaker"], he=["מקצצת", "חלש"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="e1", en="Three things to take away. One: twice the distance, a quarter of the power, six decibels less. From a low satellite to a station, a hundred sixty decibels and more.",
         he="שלושה דברים לקחת מהנושא. אחד: במרחק כפול מגיע רבע, 6 דציבל פחות. בין לוויין נמוך לתחנה ההפסד הוא 160 דציבל ויותר.",
         say="שלושה דברים לקחת מהנושא. אחד: במרחק כפול מגיע רבע, שישה דֶּצִיבֶּל פחות. בין לוויין נמוך לתחנה ההפסד הוא מאה שישים דֶּצִיבֶּל ויותר.",
         cues=dict(en=["One", "quarter", "hundred"], he=["אחד", "רבע", "מאה"])),
    dict(id="e2", en="Two: the budget adds everything in decibels, and the margin is what is left above the needed Eb over N zero, with some kept in reserve.",
         he="שניים: התקציב מחבר הכול בדציבלים, והמרווח הוא מה שנשאר מעל ה-Eb/N0 הנדרש, עם רזרבה.",
         say="שניים: התקציב מחבר הכול בְּדֶצִיבֶּלִים, וְהַמִּרְווָח הוא מה שנשאר מעל הָאִי בִּי חֶלְקֵי אֶן אֶפֶס הנדרש, עם רזרבה.",
         cues=dict(en=["Two", "margin", "reserve"], he=["שניים", "והמרווח", "רזרבה"])),
    dict(id="e3", en="Three: double the rate costs three decibels, and volume is rate times contact time. Where the station stands matters as much as the dish.",
         he="שלושה: קצב כפול עולה 3 דציבל, ונפח הוא קצב כפול זמן קשר. לכן מיקום התחנה חשוב כמו הצלחת.",
         say="שלושה: קצב כפול עוֹלֶה שלושה דֶּצִיבֶּל, ונפח הוא קצב כפול זמן קשר. לכן מיקום התחנה חשוב כמו הַצַּלַּחַת.",
         cues=dict(en=["Three", "volume", "station"], he=["שלושה", "ונפח", "מיקום"]), hold=0.5),
    dict(id="e4", en="One mid-latitude station brings down a quarter of a day's images. Next topic: station networks, and where to put them.",
         he="תחנה אחת בקו רוחב בינוני מורידה רבע ממה שהלוויין מצלם. בנושא הבא: רשתות של תחנות, ואיפה להציב אותן.",
         cues=dict(en=["quarter", "networks"], he=["רבע", "רשתות"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "s2", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "s2", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c3", "c4", "c5", "c6"],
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
    ("s2", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("s2", "וְלַצַּלַּחַת", "technical term: tsalachat (a dish antenna), with ve-la-", "ve-la-tsalachat"),
    ("a1", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("a1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("a2", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("a2", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("a2", "הַגֵּאוֹמֶטְרְיָה", "loanword (geometry)", "ha-ge'ometriya"),
    ("a3", "הֶפְסֵד", "homograph: hefsed (a loss) vs hifsid (lost)", "hefsed"),
    ("a3", "אֶל", "homograph: el (to; also the letter L) vs al (do not)", "el"),
    ("a3", "פַּאי", "Greek letter pi, as in English", "pai"),
    ("a3", "דִּי", "letter name (D)", "di"),
    ("a3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("a3", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("a3", "דִּי", "letter name (D)", "di"),
    ("a3", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("a4", "אֶס", "letter name (S): the S band", "es"),
    ("a4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("a5", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("a5", "אִיזוֹטְרוֹפִּית", "loanword (isotropic)", "izotropit"),
    ("a5", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("a5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("a5", "פַּאי", "Greek letter pi, as in English", "pai"),
    ("b1", "יוּנוּסָה", "acronym read as a word: UNOOSA", "yunusa"),
    ("b1", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("b1", "אֶס", "letter name (S): the S band", "es"),
    ("b1", "לְצַלַּחַת", "technical term: tsalachat (a dish antenna)", "le-tsalachat"),
    ("b2", "דִּי", "letter name (D)", "di"),
    ("b2", "בִּי", "letter name (B)", "bi"),
    ("b2", "אֶם", "letter name (M); bare also im (if) or em (a mother)", "em"),
    ("b2", "לַכֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "la-kevel"),
    ("b2", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("b2", "אַאי", "letter name (I)", "ai"),
    ("b2", "אָר", "letter name (R)", "ar"),
    ("b2", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("b2", "דִּי", "letter name (D)", "di"),
    ("b2", "בִּי", "letter name (B)", "bi"),
    ("b2", "אֶם", "letter name (M); bare also im (if) or em (a mother)", "em"),
    ("b3", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("b3", "דִּי", "letter name (D)", "di"),
    ("b3", "בִּי", "letter name (B)", "bi"),
    ("b3", "אַאי", "letter name (I)", "ai"),
    ("b3", "קֶלְווִין", "loanword (kelvin)", "kelvin"),
    ("b3", "אוּנּוֹת", "technical term: unot (lobes); the bare word can be read onot (seasons)", "unot"),
    ("b4", "הַשֶּׁבַח", "technical term: shevach (gain); the bare word can be read ha-shibach", "ha-shevach"),
    ("b4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b4", "טִי", "letter name (T)", "ti"),
    ("b4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b4", "לְקֶלְווִין", "loanword (kelvin)", "le-kelvin"),
    ("b5", "אֶקְס", "letter name (X): the X band", "eks"),
    ("b5", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("b5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b5", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("b5", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("c1", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("c1", "בִּי", "letter name (B)", "bi"),
    ("c1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c1", "אֶן", "letter name (N)", "en"),
    ("c1", "אֶפֶס", "short word: efes (zero), in N zero", "efes"),
    ("c1", "בְּבִּי", "letter name (B) in BPSK, with be-", "be-bi"),
    ("c1", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c1", "אֶס", "letter name (S): the S band", "es"),
    ("c1", "קֵיי", "letter name (K), in Ka band", "key"),
    ("c1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c3", "דִּי", "letter name (D)", "di"),
    ("c3", "בִּי", "letter name (B)", "bi"),
    ("c3", "אֶם", "letter name (M); bare also im (if) or em (a mother)", "em"),
    ("c4", "מִרְווַח", "technical term: mirvach (margin), construct", "mirvach"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c5", "וְהַמִּרְווָח", "technical term: mirvach (margin)", "ve-ha-mirvach"),
    ("c5", "בְּהַגְבָּהָה", "technical term: hagbaha (elevation)", "be-hagbaha"),
    ("c5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c6", "מִרְווָח", "technical term: mirvach (margin); the bare word can be read marvach (spacious)", "mirvach"),
    ("c6", "הַצְבָּעָה", "homograph: hatsba'a (pointing) vs hatsba'a (a vote); stress and vowels", "hatsba'a"),
    ("c6", "קִיטּוּב", "technical term: kitov (polarization)", "kitov"),
    ("c6", "וּמִרְווָח", "technical term: mirvach (margin)", "u-mirvach"),
    ("d1", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("d1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d1", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("d1", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("d1", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("d1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("d1", "מַשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "mashder"),
    ("d2", "מגה-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "mega-herts"),
    ("d2", "אֶס", "letter name (S): the S band", "es"),
    ("d2", "אֶקְס", "letter name (X): the X band", "eks"),
    ("d2", "בְּאֶקְס", "letter name (X): the X band, with be-", "be-eks"),
    ("d4", "מָאטֶרָה", "place name Matera; the bare word can be read matara (a target)", "matera"),
    ("d4", "רוֹאָה", "gender homograph: ro'a (sees; feminine) vs ro'e", "ro'a"),
    ("d4", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("d4", "סְבָאלְבָּרְד", "place name Svalbard", "svalbard"),
    ("d5", "הַגְבָּהָה", "technical term: hagbaha (elevation)", "hagbaha"),
    ("d5", "בִּשְׁנֵי", "homograph: bi-shnei (in two of) vs be-sheni (on Monday)", "bi-shnei"),
    ("d5", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("d5", "בְּהַגְבָּהָה", "technical term: hagbaha (elevation)", "be-hagbaha"),
    ("e1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("e1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("e2", "בְּדֶצִיבֶּלִים", "loanword (decibel)", "be-detsibelim"),
    ("e2", "וְהַמִּרְווָח", "technical term: mirvach (margin)", "ve-ha-mirvach"),
    ("e2", "הָאִי", "letter name (E), with ha-; bare also ha-i (the island)", "ha-i"),
    ("e2", "בִּי", "letter name (B)", "bi"),
    ("e2", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e2", "אֶן", "letter name (N)", "en"),
    ("e2", "אֶפֶס", "short word: efes (zero), in N zero", "efes"),
    ("e3", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("e3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("e3", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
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
