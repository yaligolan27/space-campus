"""Apollo chapter 13, topic 2 summary video, "Antennas" (2026-12-22): the narration, one row per change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the five parts of topic 2 in order (what an antenna does; the dish focuses
waves; gain and beamwidth; efficiency and the radiation pattern; polarization), says the two corrections of the course
book the way the chapter does (most antennas have no dish, and the dish concentrates rather than scatters; efficiency
is the share used, not the share lost), corrects the idea that gain amplifies, gives the gain formula with every
symbol, works the 7.5 m X-band dish with real numbers, and ends with three takeaways and a bridge to tracking.

Single source of truth for build_timeline.py (run it with --video ch13_t2; paths in videos.json). Row format as in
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
Numbers follow topic 2 of the chapter (content/topic-02.html, sims/topic-02.js, sims/00-shared.js): a satellite
transmits a few watts or less, like an LED bulb, from a few hundred to about 3,000 km; a half-wave rod sends almost
every way and most antennas have no dish; the X-band wavelength is 3.7 cm; tilting the wave by 4 degrees cuts the
sum at the focus by more than half; gain of a dish G = eta (pi D / lambda)^2, in dBi; beamwidth at half power (-3 dB) is about 70 lambda / D degrees; a 7.5 m dish
in X band is 200 wavelengths, about 54 dBi (a quarter of a million), beam about a third of a degree, a circle of about
6 km at 1,000 km; half the diameter gives a quarter of the gain (-6 dB) and a beam twice as wide; the same dish in S
band gives 43 dBi; efficiency 55% to 70%; a dish at 60% loses 40%; uniform lighting puts the first side lobe 17.6 dB
below the peak (about 38 dBi on the 7.5 m dish, peak about 56 dBi); a tapered feed gives -24.6 dB with efficiency 75%
and a wider beam; a linear antenna loses power as cos^2 of the angle: half (3 dB) at 45 degrees, almost all at 90;
Faraday rotation: more than a turn and a half at UHF, about 20 degrees in S band, under 2 degrees in X band; circular
polarization is immune if the sense matches, so stations build feeds for both senses.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two in brief: how does one dish hear a whisper from thousands of kilometers away?",
         he="סיכום הנושא השני: איך צלחת אחת שומעת לחישה מלוויין במרחק אלפי קילומטרים?",
         say="סיכום הנושא השני: איך צַלַּחַת אחת שומעת לְחִישָׁה מלוויין במרחק אלפי קילומטרים?",
         hold=0.3),
    # ---- A · What an antenna does
    dict(id="a1", en="A satellite sends a few watts, like an LED bulb, from up to three thousand kilometers. Spread every way, too little would arrive.",
         he="לוויין משדר וואטים בודדים, כמו נורת לד, ממרחק של עד שלושת אלפים ק״מ. אם האנרגיה תתפזר לכל הכיוונים, יגיע מעט מדי.",
         say="לוויין מְשַׁדֵּר וָואטִים בודדים, כמו נורת לֶד, ממרחק של עד שלושת אלפים קילומטר. אִם האנרגיה תתפזר לכל הכיוונים, יגיע מעט מדי.",
         cues=dict(en=["watts", "thousand", "every"], he=["וואטים", "אלפים", "תתפזר"])),
    dict(id="a2", en="An antenna turns an alternating current into a wave, and a received wave back into current.",
         he="אנטנה ממירה זרם חשמלי משתנה לגל, ובקליטה, גל לזרם.",
         say="אנטנה ממירה זֶרֶם חשמלי משתנה לגל, ובקליטה, גל לְזֶרֶם.",
         cues=dict(en=["current", "received"], he=["זרם", "ובקליטה"])),
    dict(id="a3", en="A half-wave rod sends almost every way. Most antennas are like that, with no dish.",
         he="מוט באורך חצי גל משדר כמעט לכל הצדדים. רוב האנטנות בעולם הן כאלה, בלי צלחת.",
         say="מוט באורך חצי גל מְשַׁדֵּר כמעט לכל הצדדים. רוב האנטנות בעולם הן כאלה, בלי צַלַּחַת.",
         cues=dict(en=["rod", "Most"], he=["מוט", "רוב"])),
    dict(id="a4", en="To beam one way, an antenna must be large against the wavelength, three point seven centimeters in X band. The cheap way: a mirror.",
         he="כדי לשדר לכיוון אחד, אנטנה צריכה להיות גדולה ביחס לאורך הגל: 3.7 ס״מ בתחום X. הדרך הזולה היא מראה.",
         say="כדי לשדר לכיוון אחד, אנטנה צריכה להיות גדולה ביחס לאורך הגל: שלוש נקודה שבע סנטימטר בתחום אֶקְס. הדרך הזולה היא מַרְאָה.",
         cues=dict(en=["large", "three", "mirror"], he=["גדולה", "שלוש", "מראה"]), hold=0.3),
    # ---- B · The dish focuses waves
    dict(id="T1", dur=0.6),
    dict(id="b1", en="At the focus sits a small box, the feed: the antenna itself. The dish is a reflector, a parabolic mirror.",
         he="במוקד הצלחת יש קופסה קטנה, המזין. היא האנטנה עצמה, והצלחת היא מחזיר: מראה פרבולית.",
         say="במוקד הַצַּלַּחַת יש קופסה קטנה, הַמֵּזִין. היא האנטנה עצמה, וְהַצַּלַּחַת היא מַחֲזִיר: מַרְאָה פָּרָבּוֹלִית.",
         cues=dict(en=["feed", "reflector"], he=["המזין", "מחזיר"])),
    dict(id="b2", en="Along the axis every ray travels the same distance, so all reach the focus in phase. The signal is the sum of the whole dish.",
         he="גל שמגיע לאורך הציר מגיע למוקד באותו מופע, כי הדרך של כל קרן שווה. האות הוא סכום של כל הצלחת.",
         say="גל שמגיע לאורך הציר מגיע למוקד באותו מופע, כי הדרך של כל קרן שווה. האות הוא סכום של כל הַצַּלַּחַת.",
         cues=dict(en=["axis", "same", "sum"], he=["הציר", "שווה", "סכום"])),
    dict(id="b3", en="Tilt the wave four degrees, and the sum falls by more than half. The dish hears well only where it points.",
         he="בהטיה של ארבע מעלות הסכום יורד ביותר מחצי. הצלחת שומעת היטב רק את הכיוון שאליו היא מכוונת.",
         say="בהטיה של ארבע מעלות הסכום יורד ביותר מחצי. הַצַּלַּחַת שומעת היטב רק את הכיוון שאליו היא מְכוּוֶּנֶת.",
         cues=dict(en=["four", "only"], he=["ארבע", "רק"])),
    dict(id="b4", en="The book says most antennas have a dish, and that it scatters waves. In fact most have none, and the dish concentrates: it turns the feed's spread into a narrow beam.",
         he="הספר כותב שלרוב האנטנות יש צלחת, ושהיא מפזרת את הגלים. בפועל לרובן אין, והצלחת מרכזת: היא הופכת את מה שהמזין מפזר לאלומה צרה.",
         say="הַסֵּפֶר כותב שלרוב האנטנות יש צַלַּחַת, ושהיא מפזרת את הגלים. בפועל לרובן אין, וְהַצַּלַּחַת מרכזת: היא הופכת את מה שֶׁהַמֵּזִין מפזר לַאֲלוּמָּה צרה.",
         cues=dict(en=["book", "none", "beam"], he=["הספר", "אין", "לאלומה"]), hold=0.4),
    # ---- C · Gain and beamwidth
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Gain: how many times stronger an antenna sends in its best direction than an isotropic one, sending equally every way.",
         he="שבח: פי כמה האנטנה משדרת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה איזוטרופית שמשדרת שווה לכל הכיוונים.",
         say="שֶׁבַח: פִּי כמה האנטנה מְשַׁדֶּרֶת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה אִיזוֹטְרוֹפִּית שֶׁמְּשַׁדֶּרֶת שווה לכל הכיוונים.",
         cues=dict(en=["Gain", "isotropic"], he=["שבח", "איזוטרופית"])),
    dict(id="c2", en="Gain adds no energy; an antenna is no amplifier. What goes one way is taken from all the others.",
         he="השבח לא מוסיף אנרגיה. אנטנה היא לא מגבר: מה שהולך לכיוון אחד נלקח מכל השאר.",
         say="הַשֶּׁבַח לא מוסיף אנרגיה. אנטנה היא לא מַגְבֵּר: מה שהולך לכיוון אחד נלקח מכל השאר.",
         cues=dict(en=["energy", "amplifier", "taken"], he=["אנרגיה", "מגבר", "נלקח"]), hold=0.3),
    dict(id="c3", en="For a dish, G equals eta times pi D over lambda, squared: D the diameter, lambda the wavelength, eta the efficiency. In dBi: decibels over isotropic.",
         he="לצלחת: G שווה η כפול πD חלקי λ, בריבוע: D הקוטר, λ אורך הגל, η הנצילות. ביחידות dBi: דציבלים ביחס לאיזוטרופית.",
         say="לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. ביחידות דִּי בִּי אַאי: דֶּצִיבֶּלִים ביחס לָאִיזוֹטְרוֹפִּית.",
         cues=dict(en=["equals", "diameter", "dBi"], he=["שווה", "הקוטר", "ביחידות"])),
    dict(id="c4", en="Beamwidth is the angle between the half-power points, three decibels down: about seventy lambda over D, in degrees.",
         he="רוחב האלומה: הזווית בין שתי נקודות חצי העוצמה, 3 דציבל מתחת לשיא: בערך 70λ/D מעלות.",
         say="רוחב הָאֲלוּמָּה: הזווית בין שתי נקודות חצי העוצמה, שלושה דֶּצִיבֶּל מתחת לשיא: בְּעֵרֶךְ שבעים לַמְדָּא חֶלְקֵי דִּי מעלות.",
         cues=dict(en=["half-power", "seventy"], he=["חצי", "שבעים"])),
    dict(id="c5", en="Example: a seven-and-a-half-meter dish in X band spans two hundred wavelengths. Gain: about fifty-four dBi, a quarter of a million times.",
         he="דוגמה: צלחת של 7.5 מטר בתחום X היא 200 אורכי גל. השבח שלה כ-54 dBi: ריכוז של פי רבע מיליון.",
         say="דוגמה: צַלַּחַת של שבעה וחצי מטר בתחום אֶקְס היא מאתיים אורכי גל. הַשֶּׁבַח שלה כחמישים וארבעה דִּי בִּי אַאי: ריכוז של פִּי רבע מיליון.",
         cues=dict(en=["seven-and-a-half-meter", "two", "fifty-four", "quarter"], he=["שבעה", "מאתיים", "כחמישים", "רבע"])),
    dict(id="c6", en="Its beam is a third of a degree: at a thousand kilometers, a circle some six kilometers across.",
         he="האלומה שלה רחבה כשליש מעלה: במרחק 1,000 ק״מ, עיגול בקוטר של כשישה קילומטרים.",
         say="הָאֲלוּמָּה שלה רחבה כשליש מעלה: במרחק אלף קילומטר, עיגול בקוטר של כשישה קילומטרים.",
         cues=dict(en=["third", "six"], he=["כשליש", "כשישה"])),
    dict(id="c7", en="Half the diameter: a quarter of the gain, six decibels less, and twice the beam. In S band the same dish gives forty-three dBi.",
         he="חצי מהקוטר: רבע מהשבח, 6 דציבל פחות, ואלומה רחבה פי שניים. בתחום S אותה צלחת נותנת 43 dBi.",
         say="חצי מהקוטר: רבע מֵהַשֶּׁבַח, שישה דֶּצִיבֶּל פחות, וַאֲלוּמָּה רחבה פִּי שניים. בתחום אֶס אותה צַלַּחַת נותנת ארבעים ושלושה דִּי בִּי אַאי.",
         cues=dict(en=["quarter", "twice", "forty-three"], he=["רבע", "שניים", "ארבעים"])),
    dict(id="c8", en="So a big dish must be pointed precisely.",
         he="לכן צלחת גדולה צריך לכוון בדיוק.",
         say="לכן צַלַּחַת גדולה צריך לְכַוֵּון בדיוק.",
         cues=dict(en=["precisely"], he=["בדיוק"]), hold=0.4),
    # ---- D · Efficiency and the radiation pattern
    dict(id="T3", dur=0.6),
    dict(id="d1", en="No dish uses all its area: the lighting is uneven, and the arms block some. Efficiency, the share that works, is usually fifty-five to seventy percent.",
         he="אף צלחת לא מנצלת את כל השטח: ההארה לא אחידה, והזרועות מסתירות. הנצילות, החלק שעובד, היא בדרך כלל 55% עד 70%.",
         say="אף צַלַּחַת לא מנצלת את כל השטח: ההארה לא אחידה, וְהַזְּרוֹעוֹת מסתירות. הַנְּצִילוּת, החלק שעובד, היא בדרך כלל חמישים וחמישה עד שבעים אחוז.",
         cues=dict(en=["area", "arms", "fifty-five"], he=["השטח", "והזרועות", "חמישים"])),
    dict(id="d2", en="The book calls efficiency the waste. It is the reverse: at sixty percent, forty percent is lost.",
         he="הספר מגדיר יעילות כמה שמתבזבז. זה הפוך: בנצילות של 60%, הולכים לאיבוד 40%.",
         say="הַסֵּפֶר מגדיר יעילות כמה שמתבזבז. זה הפוך: בִּנְצִילוּת של שישים אחוז, הולכים לאיבוד ארבעים.",
         cues=dict(en=["waste", "forty"], he=["שמתבזבז", "ארבעים"]), hold=0.3),
    dict(id="d3", en="The radiation pattern, in decibels: a main lobe, and beside it, side lobes.",
         he="עקום הקרינה, בדציבלים: אונה ראשית, ולצידה אונות צד.",
         say="עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד.",
         cues=dict(en=["pattern", "main", "side"], he=["עקום", "אונה", "אונות"])),
    dict(id="d4", en="With even lighting the first side lobe is seventeen point six decibels down: on our dish, still thirty-eight dBi toward where we don't want. Noise gets in.",
         he="בהארה אחידה אונת הצד הראשונה נמוכה ב-17.6 דציבל: בצלחת של 7.5 מטר זה עדיין כ-38 dBi לכיוון לא רצוי. משם נכנס רעש.",
         say="בהארה אחידה אוּנַּת הצד הראשונה נמוכה בשבעה עשר נקודה שש דֶּצִיבֶּל: בְּצַלַּחַת של שבעה וחצי מטר זה עדיין כשלושים ושמונה דִּי בִּי אַאי לכיוון לא רצוי. מִשָּׁם נכנס רעש.",
         cues=dict(en=["seventeen", "thirty-eight", "Noise"], he=["בשבעה", "כשלושים", "רעש"])),
    dict(id="d5", en="Weaken the rim, and side lobes fall to twenty-four point six decibels down, but efficiency drops to seventy-five percent and the beam widens. A trade-off.",
         he="החלשה בשוליים מורידה את אונות הצד ל-24.6 דציבל, אבל הנצילות יורדת ל-75% והאלומה מתרחבת. זו פשרה.",
         say="החלשה בשוליים מורידה את אוּנּוֹת הצד לעשרים וארבע נקודה שש דֶּצִיבֶּל, אבל הַנְּצִילוּת יורדת לשבעים וחמישה אחוז וְהָאֲלוּמָּה מתרחבת. זו פשרה.",
         cues=dict(en=["rim", "twenty-four", "seventy-five", "trade-off"], he=["בשוליים", "לעשרים", "לשבעים", "פשרה"]), hold=0.4),
    # ---- E · Polarization
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Last, polarization: the direction the electric field swings. Linear, along one line, or circular, turning once a cycle.",
         he="ולבסוף, קיטוב: הכיוון שבו השדה החשמלי מתנודד. ליניארי, לאורך קו, או מעגלי, שמסתובב פעם בכל מחזור.",
         say="ולבסוף, קִיטּוּב: הכיוון שבו הַשָּׂדֶה החשמלי מתנודד. לִינֵיאָרִי, לאורך קו, או מעגלי, שמסתובב פעם בכל מחזור.",
         cues=dict(en=["polarization", "Linear", "circular"], he=["קיטוב", "ליניארי", "מעגלי"])),
    dict(id="e2", en="A linear antenna at an angle to the wave loses as cosine squared: half at forty-five degrees, three decibels; almost all at ninety.",
         he="אנטנה ליניארית בזווית לגל מאבדת כמו ריבוע הקוסינוס: חצי ב-45 מעלות, 3 דציבל, וכמעט הכול ב-90.",
         say="אנטנה לִינֵיאָרִית בזווית לגל מאבדת כמו ריבוע הקוסינוס: חצי בארבעים וחמש מעלות, שלושה דֶּצִיבֶּל, וכמעט הכול בתשעים.",
         cues=dict(en=["cosine", "forty-five", "ninety"], he=["הקוסינוס", "בארבעים", "בתשעים"])),
    dict(id="e3", en="And the ionosphere turns the polarization: Faraday rotation. At UHF, over a turn and a half; in S band, about twenty degrees; in X, under two.",
         he="והיונוספרה מסובבת את הקיטוב: סיבוב פאראדיי. ב-UHF יותר מסיבוב וחצי, בתחום S כ-20 מעלות, ובתחום X פחות משתיים.",
         say="וְהַיּוֹנוֹסְפֵרָה מסובבת את הַקִּיטּוּב: סיבוב פָארָדֵיי. בְּיוּ אֵייץ׳ אֶף יותר מסיבוב וחצי, בתחום אֶס כעשרים מעלות, ובתחום אֶקְס פחות משתיים.",
         cues=dict(en=["ionosphere", "Faraday", "UHF", "X"], he=["והיונוספרה", "פארדיי", "ביו", "אקס"])),
    dict(id="e4", en="The fix is circular polarization: a turning field has no angle to miss, if the sense of turning matches. So stations build feeds for both senses.",
         he="הפתרון: קיטוב מעגלי. לשדה שמסתובב אין זווית לפספס, בתנאי שכיוון הסיבוב מתאים. לכן תחנות בונות מזינים לשני הכיוונים.",
         say="הפתרון: קִיטּוּב מעגלי. לְשָׂדֶה שמסתובב אין זווית לפספס, בתנאי שכיוון הסיבוב מתאים. לכן תחנות בונות מְזִינִים לִשְׁנֵי הכיוונים.",
         cues=dict(en=["circular", "angle", "both"], he=["מעגלי", "זווית", "לשני"]), hold=0.4),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: the antenna is the feed, and the dish is a mirror. Gain is concentration, not amplification.",
         he="שלושה דברים לקחת מהנושא. אחד: האנטנה היא המזין, והצלחת היא מראה. שבח הוא ריכוז, לא הגברה.",
         say="שלושה דברים לקחת מהנושא. אחד: האנטנה היא הַמֵּזִין, וְהַצַּלַּחַת היא מַרְאָה. שֶׁבַח הוא ריכוז, לא הגברה.",
         cues=dict(en=["One", "Gain"], he=["אחד", "שבח"])),
    dict(id="f2", en="Two: double the diameter or the frequency, and gain grows four times, six decibels, as the beam halves.",
         he="שניים: קוטר כפול או תדר כפול נותנים פי ארבעה שבח, 6 דציבל, ואלומה צרה בחצי.",
         say="שניים: קוטר כפול או תֶּדֶר כפול נותנים פִּי ארבעה שֶׁבַח, שישה דֶּצִיבֶּל, וַאֲלוּמָּה צרה בחצי.",
         cues=dict(en=["Two", "four", "halves"], he=["שניים", "ארבעה", "בחצי"])),
    dict(id="f3", en="Three: side lobes are a price, and circular polarization ignores both the satellite's spin and Faraday rotation.",
         he="שלושה: אונות צד הן מחיר, וקיטוב מעגלי חסין לסיבוב הלוויין ולסיבוב פאראדיי.",
         say="שלושה: אוּנּוֹת צד הן מחיר, וְקִיטּוּב מעגלי חסין לסיבוב הלוויין ולסיבוב פָארָדֵיי.",
         cues=dict(en=["Three", "circular"], he=["שלושה", "וקיטוב"]), hold=0.5),
    dict(id="f4", en="Next topic: tracking. How a beam a third of a degree wide follows a satellite across the sky, and what happens overhead.",
         he="בנושא הבא: מעקב. איך אלומה של שליש מעלה עוקבת אחרי לוויין שחוצה את השמיים, ומה קורה בדיוק מעל הראש.",
         say="בנושא הבא: מַעֲקָב. איך אֲלוּמָּה של שליש מעלה עוֹקֶבֶת אחרי לוויין שֶׁחוֹצֶה את השמיים, ומה קורה בדיוק מעל הראש.",
         cues=dict(en=["tracking", "third", "overhead"], he=["מעקב", "שליש", "הראש"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("s1", "לְחִישָׁה", "homograph: lechisha (a whisper) vs lachash (a spell); the bare word is ambiguous", "lechisha"),
    ("a1", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("a1", "וָואטִים", "loanword (watts); the double vav is v, not u- or ve-", "vatim"),
    ("a1", "לֶד", "loanword (LED), read as a word", "led"),
    ("a1", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("a2", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("a2", "לְזֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "le-zerem"),
    ("a3", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("a3", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("a4", "אֶקְס", "letter name (X): the X band", "eks"),
    ("a4", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b1", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("b1", "הַמֵּזִין", "technical term: mezin (a feed); the bare word can be read ha-mazin (who feeds)", "ha-mezin"),
    ("b1", "וְהַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ve-ha-tsalachat"),
    ("b1", "מַחֲזִיר", "homograph: machazir (a reflector; returns) vs muchzar (returned)", "machazir"),
    ("b1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b1", "פָּרָבּוֹלִית", "loanword (parabolic)", "parabolit"),
    ("b2", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("b3", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("b3", "מְכוּוֶּנֶת", "homograph: mechuvenet (pointed, directional) vs mechavenet (points)", "mechuvenet"),
    ("b4", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("b4", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("b4", "וְהַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ve-ha-tsalachat"),
    ("b4", "שֶׁהַמֵּזִין", "technical term: mezin (a feed), with she-ha-", "she-ha-mezin"),
    ("b4", "לַאֲלוּמָּה", "technical term: aluma (a beam), with la-", "la-aluma"),
    ("c1", "שֶׁבַח", "technical term: shevach (gain); the bare word can be read shibach (praised)", "shevach"),
    ("c1", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c1", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; feminine) vs mashderet", "meshaderet"),
    ("c1", "אִיזוֹטְרוֹפִּית", "loanword (isotropic)", "izotropit"),
    ("c1", "שֶׁמְּשַׁדֶּרֶת", "homograph: meshaderet (transmits; feminine), with she-", "she-meshaderet"),
    ("c2", "הַשֶּׁבַח", "technical term: shevach (gain); the bare word can be read ha-shibach", "ha-shevach"),
    ("c2", "מַגְבֵּר", "homograph: magber (an amplifier) vs migbar", "magber"),
    ("c3", "לְצַלַּחַת", "technical term: tsalachat (a dish antenna)", "le-tsalachat"),
    ("c3", "אֵטָה", "Greek letter eta", "eta"),
    ("c3", "פַּאי", "Greek letter pi, as in English", "pai"),
    ("c3", "דִּי", "letter name (D)", "di"),
    ("c3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("c3", "דִּי", "letter name (D)", "di"),
    ("c3", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("c3", "אֵטָה", "Greek letter eta", "eta"),
    ("c3", "הַנְּצִילוּת", "technical term: netsilut (efficiency)", "ha-netsilut"),
    ("c3", "דִּי", "letter name (D)", "di"),
    ("c3", "בִּי", "letter name (B)", "bi"),
    ("c3", "אַאי", "letter name (I)", "ai"),
    ("c3", "דֶּצִיבֶּלִים", "loanword (decibel)", "detsibelim"),
    ("c3", "לָאִיזוֹטְרוֹפִּית", "loanword (isotropic)", "la-izotropit"),
    ("c4", "הָאֲלוּמָּה", "technical term: aluma (a beam)", "ha-aluma"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "בְּעֵרֶךְ", "homograph: be-erech (about) vs be-arach", "be-erech"),
    ("c4", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("c4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c4", "דִּי", "letter name (D)", "di"),
    ("c5", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("c5", "אֶקְס", "letter name (X): the X band", "eks"),
    ("c5", "הַשֶּׁבַח", "technical term: shevach (gain); the bare word can be read ha-shibach", "ha-shevach"),
    ("c5", "דִּי", "letter name (D)", "di"),
    ("c5", "בִּי", "letter name (B)", "bi"),
    ("c5", "אַאי", "letter name (I)", "ai"),
    ("c5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c6", "הָאֲלוּמָּה", "technical term: aluma (a beam)", "ha-aluma"),
    ("c7", "מֵהַשֶּׁבַח", "technical term: shevach (gain)", "me-ha-shevach"),
    ("c7", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c7", "וַאֲלוּמָּה", "technical term: aluma (a beam), with va-", "va-aluma"),
    ("c7", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c7", "אֶס", "letter name (S): the S band", "es"),
    ("c7", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("c7", "דִּי", "letter name (D)", "di"),
    ("c7", "בִּי", "letter name (B)", "bi"),
    ("c7", "אַאי", "letter name (I)", "ai"),
    ("c8", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("c8", "לְכַוֵּון", "homograph: lechaven (to point) vs le-kivun (to a direction)", "lechaven"),
    ("d1", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("d1", "וְהַזְּרוֹעוֹת", "homograph: zro'ot (arms, struts) vs zera'ot", "ve-ha-zro'ot"),
    ("d1", "הַנְּצִילוּת", "technical term: netsilut (efficiency)", "ha-netsilut"),
    ("d2", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("d2", "בִּנְצִילוּת", "technical term: netsilut (efficiency)", "bi-netsilut"),
    ("d3", "עֲקוּם", "technical term: akum (a curve, a pattern)", "akum"),
    ("d3", "בְּדֶצִיבֶּלִים", "loanword (decibel)", "be-detsibelim"),
    ("d3", "אוּנָּה", "technical term: una (a lobe); the bare word can be read ona (a season)", "una"),
    ("d3", "אוּנּוֹת", "technical term: unot (lobes); the bare word can be read onot (seasons)", "unot"),
    ("d4", "אוּנַּת", "technical term: unat (the lobe of); the bare word can be read onat", "unat"),
    ("d4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d4", "בְּצַלַּחַת", "technical term: tsalachat (a dish antenna)", "be-tsalachat"),
    ("d4", "דִּי", "letter name (D)", "di"),
    ("d4", "בִּי", "letter name (B)", "bi"),
    ("d4", "אַאי", "letter name (I)", "ai"),
    ("d4", "מִשָּׁם", "homograph: mi-sham (from there) vs mi-shem (from a name)", "mi-sham"),
    ("d5", "אוּנּוֹת", "technical term: unot (lobes); the bare word can be read onot (seasons)", "unot"),
    ("d5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d5", "הַנְּצִילוּת", "technical term: netsilut (efficiency)", "ha-netsilut"),
    ("d5", "וְהָאֲלוּמָּה", "technical term: aluma (a beam), with ve-ha-", "ve-ha-aluma"),
    ("e1", "קִיטּוּב", "technical term: kitov (polarization)", "kitov"),
    ("e1", "הַשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ha-sade"),
    ("e1", "לִינֵיאָרִי", "loanword (linear)", "lineari"),
    ("e2", "לִינֵיאָרִית", "loanword (linear)", "linearit"),
    ("e2", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("e3", "וְהַיּוֹנוֹסְפֵרָה", "loanword (ionosphere)", "ve-ha-yonosfera"),
    ("e3", "הַקִּיטּוּב", "technical term: kitov (polarization)", "ha-kitov"),
    ("e3", "פָארָדֵיי", "name: Faraday (f, not p)", "faradey"),
    ("e3", "בְּיוּ", "letter name (U) in UHF, with be-", "be-yu"),
    ("e3", "אֵייץ׳", "letter name (H)", "eych"),
    ("e3", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("e3", "אֶס", "letter name (S): the S band", "es"),
    ("e3", "אֶקְס", "letter name (X): the X band", "eks"),
    ("e4", "קִיטּוּב", "technical term: kitov (polarization)", "kitov"),
    ("e4", "לְשָׂדֶה", "homograph: sade (a field) vs the construct sde", "le-sade"),
    ("e4", "מְזִינִים", "technical term: mezinim (feeds)", "mezinim"),
    ("e4", "לִשְׁנֵי", "homograph: li-shnei (to two of) vs le-sheni", "li-shnei"),
    ("f1", "הַמֵּזִין", "technical term: mezin (a feed); the bare word can be read ha-mazin (who feeds)", "ha-mezin"),
    ("f1", "וְהַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ve-ha-tsalachat"),
    ("f1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("f1", "שֶׁבַח", "technical term: shevach (gain); the bare word can be read shibach (praised)", "shevach"),
    ("f2", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("f2", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("f2", "שֶׁבַח", "technical term: shevach (gain); the bare word can be read shibach (praised)", "shevach"),
    ("f2", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("f2", "וַאֲלוּמָּה", "technical term: aluma (a beam), with va-", "va-aluma"),
    ("f3", "אוּנּוֹת", "technical term: unot (lobes); the bare word can be read onot (seasons)", "unot"),
    ("f3", "וְקִיטּוּב", "technical term: kitov (polarization)", "ve-kitov"),
    ("f3", "פָארָדֵיי", "name: Faraday (f, not p)", "faradey"),
    ("f4", "מַעֲקָב", "technical term: ma'akav (tracking)", "ma'akav"),
    ("f4", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("f4", "עוֹקֶבֶת", "verb: okevet (follows, tracks), not akevet", "okevet"),
    ("f4", "שֶׁחוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "she-chotse"),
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
