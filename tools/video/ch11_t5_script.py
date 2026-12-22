"""Apollo chapter 11, topic 5 summary video, "Locating transmitters" (2026-12-22): the narration, one row per change on
screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can
watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).
Emitter location is told only at the public, textbook level of the chapter (search and rescue, air traffic control,
interference on communication satellites); nothing operational is added.

Single source of truth for build_timeline.py (run it with --video ch11_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/t5.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 5 of the chapter (content/topic-05.html; sims/topic-05.js; fact log plan/01-sources.md): the boat's
beacon transmits at 406 MHz; here the receivers are known and the transmitter, and the moment it transmitted, are not.
Two synchronized receivers: the arrival-time difference is the path difference over c (a microsecond is 300 m), TDOA;
worked example: the signal reaches B 10 microseconds after A, so the path to B is 3 km longer (10 x 300 m; the
topic's quiz uses 20 microseconds, so the video does not). One
difference leaves a hyperbola with the receivers as foci (zero: the perpendicular bisector; it cannot exceed the
baseline; in space a hyperboloid); book error corrected: the book says "a shape like a parabola"; near the vertex they
look alike, but a parabola's arms turn parallel while a hyperbola opens toward two lines at an angle. The parallel with
GNSS: the extra time unknown (clock bias there, transmit moment here). A third receiver gives a second hyperbola; B-C
adds nothing; bands, wide crossing inside the triangle, stretched far outside, sometimes two crossings; a nanosecond is
30 cm; 3 microseconds of error instead of 1 make each band 3 times wider and the area about 9 times larger; 3 receivers
in a plane, 4 in space, 3 on the surface; multilateration in air traffic control. Doppler one-way: v_r / lambda, no
factor 2 (radar had 2 v_r / lambda); worked example: lambda = 74 cm at 406 MHz, a low satellite closing at up to 7.4
km/s gives up to about 10 kHz (7,400 / 0.738 = 10,022 Hz); positive, zero at closest approach, negative; the zero time
gives the position along the track, the slope the distance from it; a mirror image, another pass decides. Two moving
satellites: FDOA, another curve; TDOA and FDOA from one pair cross at the transmitter; operators of communication
satellites locate interference this way. One geostationary satellite cannot locate (almost no Doppler, no time
difference) and only relays the alert unless the beacon sends its own GNSS position. Cospas-Sarsat: international,
since 1982, 406 MHz beacons, tens of thousands rescued; MEOSAR repeaters on GPS, Galileo, GLONASS and BeiDou; a burst of
about half a second every about 50 s; through 3 satellites or more, ground stations compute the position within
minutes, to a few km. Answer: navigation and emitter location are the same equation from two sides; the boat uses both.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic five: if a transmitter doesn't say when it transmitted, how do you find it?",
         he="סיכום קצר של הנושא החמישי: ואם המשדר לא מודיע מתי שידר, איך מוצאים אותו?",
         say="סיכום קצר של הנושא החמישי: ואם הַמַּשְׁדֵּר לא מודיע מתי שִׁדֵּר, איך מוצאים אותו?",
         hold=0.3),
    # ---- A · The inverse problem: a time difference and a hyperbola
    dict(id="a1", en="The boat's beacon transmits at four hundred six megahertz. Here the receivers are known, and the transmitter is the unknown.",
         he="משואת המצוקה של הסירה משדרת ב-406 מגה-הרץ. כאן המקלטים ידועים, והמשדר הוא הנעלם.",
         say="מַשּׂוּאַת המצוקה של הסירה מְשַׁדֶּרֶת בארבע מאות ושישה מגה-הרץ. כאן הַמַּקְלְטִים ידועים, וְהַמַּשְׁדֵּר הוא הנעלם.",
         cues=dict(en=["beacon", "receivers", "unknown"], he=["משואת", "המקלטים", "הנעלם"])),
    dict(id="a2", en="And it doesn't say when it transmitted, so one arrival time tells nothing.",
         he="והוא לא מודיע מתי שידר, ולכן זמן הגעה אחד לא אומר כלום.",
         say="והוא לא מודיע מתי שִׁדֵּר, ולכן זמן הגעה אחד לא אומר כלום.",
         cues=dict(en=["when", "nothing"], he=["מתי", "כלום"])),
    dict(id="a3", en="But two synchronized receivers, A and B, can compare: the arrival-time difference is the path difference over the speed of light. That's TDOA.",
         he="אבל שני מקלטים מתואמים, A ו-B, יכולים להשוות: הפרש זמני ההגעה הוא הפרש הדרכים חלקי מהירות האור. זה TDOA.",
         say="אבל שְׁנֵי מַקְלְטִים מתואמים, אֵיי ובי, יכולים להשוות: הפרש זמני ההגעה הוא הפרש הדרכים חלקי מהירות האור. זה טִי דִי אוֹ אֵיי.",
         cues=dict(en=["two", "difference", "TDOA"], he=["שני", "הפרש", "טי"])),
    dict(id="a4", en="Example: the signal reaches B ten microseconds after A. A microsecond is three hundred meters, so the path to B is three kilometers longer.",
         he="דוגמה: האות מגיע ל-B עשר מיקרו-שניות אחרי A. מיקרו-שנייה היא 300 מטר, כלומר הדרך ל-B ארוכה ב-3 ק״מ.",
         say="דוגמה: האות מגיע לבי עשר מיקרו-שניות אחרי אֵיי. מיקרו-שנייה היא שלוש מאות מטר, כלומר הדרך לבי ארוכה בשלושה קילומטרים.",
         cues=dict(en=["ten", "three"], he=["עשר", "בשלושה"])),
    dict(id="a5", en="All the points with that difference lie on a hyperbola, whose foci are the two receivers.",
         he="כל הנקודות עם אותו הפרש יושבות על היפרבולה, שהמוקדים שלה הם שני המקלטים.",
         say="כל הנקודות עם אותו הפרש יושבות על הִיפֶּרְבּוֹלָה, שהמוקדים שלה הם שְׁנֵי הַמַּקְלְטִים.",
         cues=dict(en=["hyperbola", "foci"], he=["היפרבולה", "שהמוקדים"])),
    dict(id="a6", en="Zero difference gives the perpendicular bisector; a larger one tightens the curve around the nearer receiver. In space: a hyperboloid.",
         he="הפרש אפס נותן את האנך האמצעי, והפרש גדול מהדק את העקומה סביב המקלט הקרוב. במרחב: היפרבולואיד.",
         say="הפרש אפס נותן את האנך האמצעי, והפרש גדול מהדק את העקומה סביב הַמַּקְלֵט הקרוב. במרחב: הִיפֶּרְבּוֹלוֹאִיד.",
         cues=dict(en=["Zero", "larger", "space"], he=["אפס", "גדול", "במרחב"])),
    dict(id="a7", en="The course book says: a shape like a parabola. Near the tip they look alike, but a parabola's arms turn parallel, while a hyperbola opens at an angle.",
         he="ספר הקורס אומר: צורה הדומה לפרבולה. ליד הקודקוד הן דומות, אבל זרועות הפרבולה נעשות מקבילות, וההיפרבולה נפתחת בזווית.",
         say="סֵפֶר הקורס אומר: צורה הדומה לְפָּרַבּוֹלָה. ליד הקודקוד הן דומות, אבל זרועות הַפָּרַבּוֹלָה נעשות מקבילות, וְהַהִיפֶּרְבּוֹלָה נפתחת בזווית.",
         cues=dict(en=["parabola", "tip", "parallel", "angle"], he=["לפרבולה", "הקודקוד", "מקבילות", "בזווית"])),
    dict(id="a8", en="Note the parallel: in GNSS the extra unknown was the receiver's clock; here, the moment of transmission.",
         he="ושימו לב: ב-GNSS הנעלם הנוסף היה שעון המקלט, וכאן רגע השידור.",
         say="ושימו לב: בג׳י אֶן אֶס אֶס הנעלם הנוסף היה שעון הַמַּקְלֵט, וכאן רגע השידור.",
         cues=dict(en=["parallel", "clock", "moment"], he=["ושימו", "שעון", "רגע"]), hold=0.4),
    # ---- B · Three receivers and more
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A third receiver, C, gives a second hyperbola, and the transmitter is at the crossing.",
         he="מקלט שלישי, C, נותן היפרבולה שנייה, והמשדר בחיתוך.",
         say="מַקְלֵט שלישי, סי, נותן הִיפֶּרְבּוֹלָה שנייה, וְהַמַּשְׁדֵּר בחיתוך.",
         cues=dict(en=["third", "second", "crossing"], he=["שלישי", "שנייה", "בחיתוך"])),
    dict(id="b2", en="With timing errors each hyperbola is a band. Inside the receivers' triangle the crossing is small; far outside, it stretches.",
         he="עם שגיאת תזמון כל היפרבולה היא פס. בתוך משולש המקלטים החיתוך קטן, ורחוק מחוצה לו הוא נמתח.",
         say="עם שגיאת תזמון כל הִיפֶּרְבּוֹלָה היא פס. בתוך משולש הַמַּקְלְטִים החיתוך קטן, ורחוק מחוצה לו הוא נמתח.",
         cues=dict(en=["band", "Inside", "outside"], he=["פס", "בתוך", "ורחוק"])),
    dict(id="b3", en="Sometimes they cross twice, and a fourth receiver or prior knowledge decides.",
         he="לפעמים הן נחתכות פעמיים, ומקלט רביעי או ידע מוקדם מכריע.",
         say="לפעמים הן נחתכות פעמיים, וּמַקְלֵט רביעי או ידע מוקדם מכריע.",
         cues=dict(en=["twice", "fourth"], he=["פעמיים", "רביעי"])),
    dict(id="b4", en="A nanosecond is thirty centimeters, and three microseconds of error instead of one make the area nine times larger.",
         he="ננו-שנייה היא 30 ס״מ, ושגיאה של 3 מיקרו-שניות במקום אחת מנפחת את האזור פי 9.",
         say="ננו-שנייה היא שלושים סנטימטר, ושגיאה של שלוש מיקרו-שניות במקום אחת מנפחת את האזור פי תשעה.",
         cues=dict(en=["nanosecond", "three", "nine"], he=["ננו-שנייה", "שלוש", "תשעה"])),
    dict(id="b5", en="Three receivers in a plane, four in space, three on the surface.",
         he="במישור צריך שלושה מקלטים, במרחב ארבעה, ועל פני הקרקע שלושה.",
         say="במישור צריך שלושה מַקְלְטִים, במרחב ארבעה, ועל פני הקרקע שלושה.",
         cues=dict(en=["plane", "space", "surface"], he=["במישור", "במרחב", "הקרקע"])),
    dict(id="b6", en="That's multilateration: air traffic control locates aircraft this way.",
         he="זו מולטילטרציה, וכך מאתרים מטוסים בפיקוח טיסה, מתחנות קרקע.",
         say="זו מוּלְטִילָטֶרַצְיָה, וכך מאתרים מטוסים בפיקוח טיסה, מתחנות קרקע.",
         cues=dict(en=["multilateration", "air"], he=["מולטילטרציה", "בפיקוח"]), hold=0.4),
    # ---- C · A frequency difference: FDOA and Doppler
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Satellites can receive too, and they move fast. Doppler: as the distance shrinks, the frequency rises; as it grows, it drops.",
         he="וגם לוויינים יכולים לקלוט, והם זזים מהר. דופלר: כשהמרחק מתקצר התדר עולה, וכשהוא מתארך, יורד.",
         say="וגם לוויינים יכולים לקלוט, והם זזים מהר. דופלר: כשהמרחק מתקצר התדר עוֹלֶה, וכשהוא מתארך, יורד.",
         cues=dict(en=["Satellites", "Doppler", "grows"], he=["לוויינים", "דופלר", "מתארך"])),
    dict(id="c2", en="Radar had a factor of two. Here the signal goes once, and the shift is the closing speed over the wavelength.",
         he="במכ״ם היה גורם 2. כאן האות עובר פעם אחת, וההיסט הוא מהירות ההתקרבות חלקי אורך הגל.",
         say="בְּמַכָּם היה גורם שתיים. כאן האות עובר פעם אחת, וְהַהֵיסֵט הוא מהירות ההתקרבות חלקי אורך הגל.",
         cues=dict(en=["Radar", "once", "wavelength"], he=["במכם", "פעם", "אורך"])),
    dict(id="c3", en="Example: at four hundred six megahertz the wavelength is seventy-four centimeters; a low satellite closing at seven point four kilometers a second gives about ten kilohertz.",
         he="דוגמה: ב-406 מגה-הרץ אורך הגל 74 ס״מ, ולוויין נמוך שמתקרב בעד 7.4 ק״מ בשנייה נותן היסט של כ-10 קילו-הרץ.",
         say="דוגמה: בארבע מאות ושישה מגה-הרץ אורך הגל שבעים וארבעה סנטימטר, ולוויין נמוך שמתקרב בעד שבע נקודה ארבע קילומטר בשנייה נותן הֵיסֵט של כעשרה קילו-הרץ.",
         cues=dict(en=["seventy-four", "seven", "ten"], he=["שבעים", "שבע", "כעשרה"])),
    dict(id="c4", en="The shift is positive on approach, zero at closest approach, then negative. The zero moment gives the place along the track, the slope the distance from it.",
         he="ההיסט חיובי בהתקרבות, אפס בגישה הקרובה ושלילי אחריה. רגע האפס נותן את המקום לאורך העקבה, והשיפוע את המרחק ממנה.",
         say="הַהֵיסֵט חיובי בהתקרבות, אפס בגישה הקרובה ושלילי אחריה. רגע האפס נותן את המקום לאורך הָעִקְבָה, והשיפוע את המרחק ממנה.",
         cues=dict(en=["positive", "zero", "negative", "slope"], he=["חיובי", "אפס", "ושלילי", "והשיפוע"])),
    dict(id="c5", en="But a beacon equally far on the other side gives the same curve: a mirror image. Another pass decides.",
         he="אבל משואה באותו מרחק בצד השני נותנת אותה עקומה: תמונת ראי. מעבר נוסף מכריע.",
         say="אבל מַשּׂוּאָה באותו מרחק בצד השני נותנת אותה עקומה: תמונת ראי. מַעֲבָר נוסף מכריע.",
         cues=dict(en=["mirror", "pass"], he=["ראי", "מעבר"]), hold=0.4),
    dict(id="c6", en="With two moving satellites, the frequency difference they hear, FDOA, gives another curve.",
         he="עם שני לוויינים נעים, הפרש התדרים שהם שומעים, FDOA, נותן עוד עקומה.",
         say="עם שְׁנֵי לוויינים נעים, הפרש התדרים שהם שומעים, אֶף דִי אוֹ אֵיי, נותן עוד עקומה.",
         cues=dict(en=["two", "FDOA", "curve"], he=["שני", "אף", "עקומה"])),
    dict(id="c7", en="One pair gives a time and a frequency difference, and the two curves cross at the transmitter. That's also how interference to communication satellites is found.",
         he="מאותו זוג מקבלים הפרש זמנים והפרש תדרים, ושתי העקומות נחתכות במשדר. כך גם מאתרים הפרעות ללווייני תקשורת.",
         say="מאותו זוג מקבלים הפרש זמנים והפרש תדרים, ושתי העקומות נחתכות בַּמַּשְׁדֵּר. כך גם מאתרים הפרעות ללווייני תקשורת.",
         cues=dict(en=["pair", "cross", "interference"], he=["זוג", "נחתכות", "הפרעות"]), hold=0.4),
    # ---- D · How many satellites are needed
    dict(id="T3", dur=0.6),
    dict(id="d1", en="In short: time differences, three or four receivers. Time and frequency: two moving satellites. Doppler: one low satellite.",
         he="בקיצור: הפרשי זמנים, שלושה או ארבעה מקלטים. זמן ותדר: שני לוויינים נעים. דופלר: לוויין נמוך אחד.",
         say="בקיצור: הפרשי זמנים, שלושה או ארבעה מַקְלְטִים. זמן ותדר: שְׁנֵי לוויינים נעים. דופלר: לוויין נמוך אחד.",
         cues=dict(en=["three", "two", "one"], he=["שלושה", "שני", "אחד"])),
    dict(id="d2", en="One geostationary satellite can't locate: it barely moves, and alone it has no time difference. It only relays the alert, unless the beacon sends its own position.",
         he="ולוויין גאוסטציונרי אחד לא מאתר: הוא כמעט לא זז, ולבד אין לו הפרש זמנים. הוא רק מעביר את ההתרעה, אלא אם המשואה משדרת את מיקומה.",
         say="ולוויין גֵּאוֹסְטַצְיוֹנָרִי אחד לא מאתר: הוא כמעט לא זז, ולבד אין לו הפרש זמנים. הוא רק מעביר את ההתרעה, אלא אם הַמַּשּׂוּאָה מְשַׁדֶּרֶת את מיקומה.",
         cues=dict(en=["geostationary", "moves", "relays", "position"], he=["גאוסטציונרי", "זז", "מעביר", "מיקומה"]), hold=0.4),
    # ---- E · Civil uses, and the answer to the question
    dict(id="T4", dur=0.6),
    dict(id="e1", en="The key use is search and rescue. Cospas-Sarsat, international since nineteen eighty-two, locates distress beacons, and tens of thousands have been rescued.",
         he="השימוש החשוב ביותר הוא חיפוש והצלה. Cospas-Sarsat, מערכת בינלאומית מאז 1982, מאתרת משואות מצוקה, ועשרות אלפי אנשים חולצו בזכותה.",
         say="השימוש החשוב ביותר הוא חיפוש והצלה. קוֹסְפַּס סַרְסַט, מערכת בינלאומית מאז אלף תשע מאות שמונים ושתיים, מאתרת מַשּׂוּאוֹת מצוקה, ועשרות אלפי אנשים חולצו בזכותה.",
         cues=dict(en=["rescue", "Cospas-Sarsat", "tens"], he=["והצלה", "קוספס", "ועשרות"])),
    dict(id="e2", en="Its new generation, MEOSAR, puts rescue repeaters on the navigation satellites: GPS, Galileo, GLONASS and BeiDou.",
         he="הדור החדש שלה, MEOSAR, שם ממסרי חיפוש והצלה על לווייני הניווט עצמם: GPS, Galileo, GLONASS ו-BeiDou.",
         say="הדור החדש שלה, מִיאוֹסָאר, שם מִמְסְרֵי חיפוש והצלה על לווייני הניווט עצמם: ג׳י פי אס, גָּלִילֵאוֹ, גְּלוֹנָאס וּבֵּייְדוֹ.",
         cues=dict(en=["MEOSAR", "navigation"], he=["מיאוסאר", "הניווט"])),
    dict(id="e3", en="The beacon sends a half-second burst about every fifty seconds. Heard through three satellites or more, it's located by ground stations within minutes, to a few kilometers.",
         he="המשואה משדרת התפרצות של כחצי שנייה כל כ-50 שניות. כשהיא נקלטת דרך שלושה לוויינים או יותר, תחנות קרקע מאתרות אותה בתוך דקות, בדיוק של קילומטרים.",
         say="הַמַּשּׂוּאָה מְשַׁדֶּרֶת התפרצות של כחצי שנייה כל כחמישים שניות. כשהיא נקלטת דרך שלושה לוויינים או יותר, תחנות קרקע מאתרות אותה בתוך דקות, בדיוק של קילומטרים.",
         cues=dict(en=["burst", "three", "minutes"], he=["התפרצות", "שלושה", "דקות"])),
    dict(id="e4", en="The chapter's answer: navigation and locating a transmitter are one equation, seen from two sides. Our boat uses both.",
         he="והתשובה לשאלת הפרק: ניווט ואיכון משדרים הם אותה משוואה, משני הצדדים. והסירה שלנו משתמשת בשתיהן.",
         say="והתשובה לשאלת הפרק: ניווט ואיכון מַשְׁדְּרִים הם אותה משוואה, מִשְּׁנֵי הצדדים. והסירה שלנו משתמשת בשתיהן.",
         cues=dict(en=["answer", "equation", "boat"], he=["והתשובה", "משוואה", "והסירה"]), hold=0.5),
    # ---- F · Three things to take away; the chapter summary
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: locating a transmitter measures time differences, and each pair of receivers leaves a hyperbola, not a parabola.",
         he="שלושה דברים לקחת מהנושא. אחד: איכון משדר מודד הפרשי זמני הגעה, וכל זוג מקלטים משאיר היפרבולה, לא פרבולה.",
         say="שלושה דברים לקחת מהנושא. אחד: איכון מַשְׁדֵּר מודד הפרשי זמני הגעה, וכל זוג מַקְלְטִים משאיר הִיפֶּרְבּוֹלָה, לא פָּרַבּוֹלָה.",
         cues=dict(en=["One", "hyperbola"], he=["אחד", "היפרבולה"])),
    dict(id="f2", en="Two: three receivers in a plane, four in space, and the accuracy depends on geometry and timing.",
         he="שניים: שלושה מקלטים במישור, ארבעה במרחב, והדיוק תלוי בגאומטריה ובתזמון.",
         say="שניים: שלושה מַקְלְטִים במישור, ארבעה במרחב, והדיוק תלוי בַּגֵּאוֹמֶטְרְיָה ובתזמון.",
         cues=dict(en=["Two", "geometry"], he=["שניים", "בגאומטריה"])),
    dict(id="f3", en="Three: moving receivers add Doppler and frequency differences.",
         he="שלושה: מקלטים נעים מוסיפים דופלר והפרש תדרים.",
         say="שלושה: מַקְלְטִים נעים מוסיפים דופלר והפרש תדרים.",
         cues=dict(en=["Three", "Doppler", "frequency"], he=["שלושה", "דופלר", "תדרים"]), hold=0.5),
    dict(id="f4", en="That was the last topic. The summary ties it all together on the fishing boat: how it knows where it is, and how it's found.",
         he="זה היה הנושא האחרון. בסיכום נחבר הכול, על סירת הדיג: איך היא יודעת איפה היא, ואיך מוצאים אותה.",
         cues=dict(en=["last", "boat", "found"], he=["האחרון", "סירת", "מוצאים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "D": ["d1", "d2", "e1", "e2", "e3", "e4"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
           "D": ["d1", "d2", "e1", "e2", "e3", "e4"],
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
    ("s1", "הַמַּשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "ha-mashder"),
    ("s1", "שִׁדֵּר", "homograph: shider (transmitted) vs shedar", "shider"),
    ("a1", "מַשּׂוּאַת", "homograph and rare word: masu'at (beacon of; construct) vs mashu'at / mesu'at", "masu'at"),
    ("a1", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("a1", "הַמַּקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "ha-makletim"),
    ("a1", "וְהַמַּשְׁדֵּר", "homograph: ha-mashder (the transmitter; noun) vs meshader (transmits)", "ve-ha-mashder"),
    ("a2", "שִׁדֵּר", "homograph: shider (transmitted) vs shedar", "shider"),
    ("a3", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("a3", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("a3", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("a3", "טִי", "letter name (T in TDOA): ti", "ti"),
    ("a3", "דִי", "letter name (D in TDOA, FDOA): di", "di"),
    ("a3", "אוֹ", "letter name (O in TDOA, FDOA): o, not the word o (or)", "o"),
    ("a3", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("a4", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("a5", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("a5", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("a5", "הַמַּקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "ha-makletim"),
    ("a6", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("a6", "הִיפֶּרְבּוֹלוֹאִיד", "technical loanword (hyperboloid)", "hiperbolo'id"),
    ("a7", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / sfar", "sefer"),
    ("a7", "לְפָּרַבּוֹלָה", "technical loanword (parabola)", "le-parabola"),
    ("a7", "הַפָּרַבּוֹלָה", "technical loanword (parabola)", "ha-parabola"),
    ("a7", "וְהַהִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "ve-ha-hiperbola"),
    ("a8", "אֶן", "letter name in an acronym (GNSS): en, not an / in", "en"),
    ("a8", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("a8", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("a8", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("b1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b1", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("b1", "וְהַמַּשְׁדֵּר", "homograph: ha-mashder (the transmitter; noun) vs meshader (transmits)", "ve-ha-mashder"),
    ("b2", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("b2", "הַמַּקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "ha-makletim"),
    ("b3", "וּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "u-maklet"),
    ("b5", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("b6", "מוּלְטִילָטֶרַצְיָה", "technical loanword (multilateration)", "multilateratsya"),
    ("c1", "עוֹלֶה", "gender homograph: ole (rises; masculine) vs ola", "ole"),
    ("c2", "בְּמַכָּם", "acronym read as a word: be-makam (in radar); written במכ״ם in the caption", "be-makam"),
    ("c2", "וְהַהֵיסֵט", "technical term: heset (shift, offset), not hisat / hesit", "ve-ha-heset"),
    ("c3", "הֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "heset"),
    ("c4", "הַהֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "ha-heset"),
    ("c4", "הָעִקְבָה", "homograph: ha-ikva (the ground track) vs ha-akeva", "ha-ikva"),
    ("c5", "מַשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "masu'a"),
    ("c5", "מַעֲבָר", "homograph: ma'avar (a pass) vs me'ever (beyond)", "ma'avar"),
    ("c6", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("c6", "אֶף", "letter name (F in FDOA): ef, not af (nose, even)", "ef"),
    ("c6", "דִי", "letter name (D in TDOA, FDOA): di", "di"),
    ("c6", "אוֹ", "letter name (O in TDOA, FDOA): o, not the word o (or)", "o"),
    ("c6", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("c7", "בַּמַּשְׁדֵּר", "homograph: ba-mashder (at the transmitter; noun) vs meshader", "ba-mashder"),
    ("d1", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("d1", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("d2", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'ostatsyonari"),
    ("d2", "הַמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "ha-masu'a"),
    ("d2", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("e1", "קוֹסְפַּס", "proper name (Cospas)", "kospas"),
    ("e1", "סַרְסַט", "proper name (Sarsat)", "sarsat"),
    ("e1", "מַשּׂוּאוֹת", "homograph and rare word: masu'ot (beacons)", "masu'ot"),
    ("e2", "מִיאוֹסָאר", "acronym read as a word: MEOSAR (meosar)", "meosar"),
    ("e2", "מִמְסְרֵי", "rare form: mimsere (relays of; construct)", "mimsere"),
    ("e2", "גָּלִילֵאוֹ", "proper name (Galileo): galile'o, not galil", "galile'o"),
    ("e2", "גְּלוֹנָאס", "acronym read as a word: GLONASS (glonas)", "glonas"),
    ("e2", "וּבֵּייְדוֹ", "proper name (BeiDou): beydo", "u-beydo"),
    ("e3", "הַמַּשּׂוּאָה", "homograph and rare word: masu'a (a beacon) vs mashu'a", "ha-masu'a"),
    ("e3", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("e4", "מַשְׁדְּרִים", "homograph: mashdrim (transmitters; noun) vs meshadrim (transmit)", "mashdrim"),
    ("e4", "מִשְּׁנֵי", "homograph: mi-shne (from two) vs mishni (secondary)", "mi-shne"),
    ("f1", "מַשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "mashder"),
    ("f1", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("f1", "הִיפֶּרְבּוֹלָה", "technical loanword (hyperbola)", "hiperbola"),
    ("f1", "פָּרַבּוֹלָה", "technical loanword (parabola)", "parabola"),
    ("f2", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
    ("f2", "בַּגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "ba-ge'ometrya"),
    ("f3", "מַקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "makletim"),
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
