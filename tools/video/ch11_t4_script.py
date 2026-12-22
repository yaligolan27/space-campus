"""Apollo chapter 11, topic 4 summary video, "Corrections and the navigation systems" (2026-12-22): the narration, one row
per change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the
material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can
follow).

Single source of truth for build_timeline.py (run it with --video ch11_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/t4.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 4 of the chapter (content/topic-04.html; sims/topic-04.js; fact log plan/01-sources.md): a few
meters are fine for a car, not for a surveyor, a tractor or a drone; errors belong to the area. A reference station at
a known spot compares the true and the measured distance and broadcasts the difference (differential correction); near
it the range error drops from almost 4 m to about 1 m, not to zero (multipath and noise are local, the station adds its
own); far away the ionosphere differs and the fix weakens. SBAS: a network and a computing center, orbit and clock
corrections and an ionosphere map, broadcast through a geostationary satellite on the GPS frequency; WAAS (North
America), EGNOS (Europe: about 40 stations, 3 geostationary satellites, commitment 3 m horizontal and 4 m vertical at
95%); integrity warnings let aircraft use it on landing approaches. Code reaches about a meter; the L1 carrier repeats
every 19 cm (0.1903 m), phase to about 1% = about 2 mm; integer ambiguity (100 million or 100 million and one waves);
a code error of a meter either way leaves about ten candidates (2 m / 0.19 m); a nearby station, a second frequency
(L5: a common match only every 75 cm, widelane 0.751 m) and time narrow them. RTK: a base sends its measurements with
the phase, 1 to 2 cm horizontal, base within 10 to 20 km, error growing about 1 mm per km; surveyors, construction
machines, precision farming. PPP: a global network computes orbits and clocks to centimeters, the receiver is dual
frequency, tens of centimeters after a convergence time; Galileo HAS free since January 2023, aim 20 cm horizontal (40
cm vertical on screen). Ladder: phone about 5 m, SBAS up to 3 m, PPP/HAS tens of cm, RTK 1 to 2 cm; none fixes
multipath. Systems: GPS 20,200 km, GLONASS 19,100 km, Galileo 23,222 km (spoken "about 23,200"), BeiDou about 21,500 km;
book error corrected: the book says 20,000 to 30,000 km and 12 hours, in fact 19,100 to 23,222 km and periods from
about 11 1/4 to about 14 h, only GPS exactly twice a sidereal day; BeiDou also has satellites that stay over Asia;
regional QZSS (Japan, a satellite high over Japan) and NavIC (India); a multi-GNSS receiver sees 20 to 35 satellites
above 10 degrees in the simulation, against 5 to 10 for one system.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic four: from meters to centimeters, and who broadcasts all those signals?",
         he="סיכום קצר של הנושא הרביעי: איך מגיעים ממטרים לסנטימטרים, ומי משדר את כל האותות?",
         say="סיכום קצר של הנושא הרביעי: איך מגיעים ממטרים לסנטימטרים, ומי מְשַׁדֵּר את כל האותות?",
         hold=0.3),
    # ---- A · A reference station: the differential correction
    dict(id="a1", en="A few meters are fine for a car, not for a surveyor, a tractor, or a drone landing on a small pad.",
         he="כמה מטרים מספיקים לרכב, אבל לא למודד, לטרקטור או לרחפן שנוחת על משטח קטן.",
         cues=dict(en=["car", "surveyor", "drone"], he=["לרכב", "למודד", "לרחפן"])),
    dict(id="a2", en="Most errors arise on the way, so they belong to the area: a nearby receiver sees almost the same.",
         he="רוב השגיאות נוצרות בדרך, ולכן הן שייכות לאזור: מקלט קרוב רואה כמעט אותן.",
         say="רוב השגיאות נוצרות בדרך, ולכן הן שייכות לאזור: מַקְלֵט קרוב רואה כמעט אותן.",
         cues=dict(en=["area", "nearby"], he=["לאזור", "קרוב"]), hold=0.3),
    dict(id="a3", en="A reference station at a known spot computes each satellite's true distance and compares it with the measured one. The difference is the error, here and now.",
         he="תחנת ייחוס במקום ידוע מחשבת את המרחק הנכון לכל לוויין, ומשווה למרחק שהיא מודדת. ההפרש הוא השגיאה, כאן ועכשיו.",
         cues=dict(en=["reference", "compares", "difference"], he=["ייחוס", "ומשווה", "ההפרש"])),
    dict(id="a4", en="It broadcasts these errors, and a nearby receiver subtracts them. That's a differential correction.",
         he="היא משדרת את השגיאות, ומקלט קרוב מחסיר אותן. זה תיקון דיפרנציאלי.",
         say="היא מְשַׁדֶּרֶת את השגיאות, וּמַקְלֵט קרוב מחסיר אותן. זה תיקון דִּיפֶרֶנְצְיָאלִי.",
         cues=dict(en=["broadcasts", "differential"], he=["משדרת", "דיפרנציאלי"])),
    dict(id="a5", en="Near it, the range error drops from almost four meters to about one, not zero: multipath and noise are local.",
         he="ליד התחנה שגיאת הטווח יורדת מכמעט 4 מטרים לכמטר, לא לאפס: ריבוי נתיבים ורעש הם מקומיים.",
         say="ליד התחנה שגיאת הטווח יורדת מכמעט ארבעה מטרים לכמטר, לא לאפס: ריבוי נתיבים ורעש הם מקומיים.",
         cues=dict(en=["four", "zero", "local"], he=["ארבעה", "לאפס", "מקומיים"])),
    dict(id="a6", en="Far away, under a different ionosphere, the fix weakens.",
         he="ורחוק מהתחנה, מתחת ליונוספרה אחרת, התיקון נחלש.",
         say="ורחוק מהתחנה, מתחת לַיּוֹנוֹסְפֵרָה אחרת, התיקון נחלש.",
         cues=dict(en=["Far", "weakens"], he=["ורחוק", "נחלש"]), hold=0.4),
    # ---- B · SBAS: corrections from the sky
    dict(id="T1", dur=0.6),
    dict(id="b1", en="For a whole continent, a network of stations and a computing center work out orbit and clock corrections, and a map of the ionosphere.",
         he="כדי לתקן יבשת, רשת תחנות ומרכז חישוב מחשבים תיקון למסלול ולשעון של כל לוויין, ומפה של היונוספרה.",
         say="כדי לתקן יבשת, רשת תחנות ומרכז חישוב מחשבים תיקון למסלול ולשעון של כל לוויין, ומפה של הַיּוֹנוֹסְפֵרָה.",
         cues=dict(en=["continent", "orbit", "map"], he=["יבשת", "למסלול", "ומפה"])),
    dict(id="b2", en="They come down through a geostationary satellite on the GPS frequency, so an ordinary receiver picks them up. That's SBAS.",
         he="התיקונים יורדים דרך לוויין גאוסטציונרי בתדר של GPS, כך שמקלט רגיל קולט אותם. זו מערכת תיקונים לוויינית, SBAS.",
         say="התיקונים יורדים דרך לוויין גֵּאוֹסְטַצְיוֹנָרִי בתדר של ג׳י פי אס, כך שֶׁמַּקְלֵט רגיל קולט אותם. זו מערכת תיקונים לוויינית, אֶס-בָּאס.",
         cues=dict(en=["geostationary", "ordinary", "SBAS"], he=["גאוסטציונרי", "רגיל", "אס-באס"])),
    dict(id="b3", en="North America has WAAS, Europe EGNOS, with about forty stations. It commits to three meters horizontally, four vertically.",
         he="בצפון אמריקה פועלת WAAS, ובאירופה EGNOS, עם כ-40 תחנות. היא מתחייבת לעד 3 מטרים באופק ו-4 בגובה.",
         say="בצפון אמריקה פועלת וָואס, ובאירופה אֶגְנוֹס, עם כארבעים תחנות. היא מתחייבת לעד שלושה מטרים באופק וארבעה בַּגּוֹבַהּ.",
         cues=dict(en=["WAAS", "forty", "commits"], he=["וואס", "כארבעים", "מתחייבת"])),
    dict(id="b4", en="And it warns when a satellite sends bad data, so aircraft use it on landing approaches.",
         he="והיא מתריעה כשלוויין משדר נתונים שגויים, ולכן מטוסים משתמשים בה בגישה לנחיתה.",
         say="והיא מתריעה כשלוויין מְשַׁדֵּר נתונים שגויים, ולכן מטוסים משתמשים בה בגישה לנחיתה.",
         cues=dict(en=["warns", "aircraft"], he=["מתריעה", "מטוסים"]), hold=0.4),
    # ---- C · RTK: a ruler of 19 centimeters
    dict(id="T2", dur=0.6),
    dict(id="c1", en="With all that, the code gets to about a meter. For centimeters, you measure the carrier wave under the code.",
         he="עם כל התיקונים, מדידת הקוד מגיעה לכמטר. לסנטימטרים מודדים את הגל הנושא שעליו רכוב הקוד.",
         cues=dict(en=["meter", "carrier"], he=["לכמטר", "הנושא"])),
    dict(id="c2", en="At L-one the wave repeats every nineteen centimeters, and its phase is measured to about one percent: some two millimeters.",
         he="בתדר L1 הגל חוזר כל 19 ס״מ, ואת הפאזה שלו מודדים בדיוק של כאחוז: כ-2 מילימטרים.",
         say="בתדר אֶל אחת הגל חוזר כל תשעה עשר סנטימטר, ואת הפאזה שלו מודדים בדיוק של כאחוז: כשני מילימטרים.",
         cues=dict(en=["nineteen", "phase", "two"], he=["תשעה", "הפאזה", "כשני"])),
    dict(id="c3", en="But the phase doesn't say how many whole waves lie on the way: a hundred million, or one more? That's the integer ambiguity.",
         he="אבל הפאזה לא אומרת כמה גלים שלמים יש בדרך: מאה מיליון, או מאה מיליון ועוד אחד? זו העמימות השלמה.",
         cues=dict(en=["whole", "hundred", "ambiguity"], he=["שלמים", "מאה", "העמימות"])),
    dict(id="c4", en="With a code error of a meter either way, about ten candidates fit.",
         he="עם שגיאת קוד של מטר לכל צד, מתאימים כעשרה מועמדים.",
         cues=dict(en=["meter", "ten"], he=["מטר", "כעשרה"])),
    dict(id="c5", en="A nearby station shrinks the code error, a second frequency leaves a match only every seventy-five centimeters, and time, as the satellites move, leaves the right one.",
         he="תחנה קרובה מקטינה את שגיאת הקוד, תדר שני משאיר התאמה רק כל 75 ס״מ, והזמן, כשהלוויינים זזים, משאיר את הנכון.",
         say="תחנה קרובה מקטינה את שגיאת הקוד, תדר שני משאיר התאמה רק כל שבעים וחמישה סנטימטר, והזמן, כשהלוויינים זזים, משאיר את הנכון.",
         cues=dict(en=["station", "seventy-five", "time"], he=["תחנה", "שבעים", "והזמן"])),
    dict(id="c6", en="In real time, that's RTK: a base station sends its measurements, phase included, and the receiver gets to a centimeter or two.",
         he="בזמן אמת זו שיטת RTK: תחנת בסיס שולחת את המדידות שלה, כולל הפאזה, והמקלט מגיע לסנטימטר או שניים.",
         say="בזמן אמת זו שיטת אר טי קיי: תחנת בסיס שולחת את המדידות שלה, כולל הפאזה, וְהַמַּקְלֵט מגיע לסנטימטר או שניים.",
         cues=dict(en=["RTK", "base", "two"], he=["קיי", "בסיס", "שניים"])),
    dict(id="c7", en="The base must be close, ten or twenty kilometers at most: the error grows about a millimeter per kilometer.",
         he="הבסיס צריך להיות קרוב, עד 10 או 20 ק״מ, כי השגיאה גדלה בכמילימטר לכל קילומטר.",
         say="הבסיס צריך להיות קרוב, עד עשרה או עשרים קילומטר, כי השגיאה גדלה בכמילימטר לכל קילומטר.",
         cues=dict(en=["ten", "millimeter"], he=["עשרה", "בכמילימטר"]), hold=0.4),
    # ---- D · PPP and HAS: corrections for the whole world
    dict(id="T3", dur=0.6),
    dict(id="d1", en="At sea there's no base. So a global network computes orbits and clocks to centimeters, and a dual-frequency receiver does the rest.",
         he="בלב ים אין בסיס קרוב. אז רשת עולמית מחשבת מסלולים ושעונים בדיוק של סנטימטרים, ומקלט דו-תדרי עושה את השאר.",
         say="בלב ים אין בסיס קרוב. אז רשת עולמית מחשבת מסלולים ושעונים בדיוק של סנטימטרים, וּמַקְלֵט דו-תדרי עושה את השאר.",
         cues=dict(en=["sea", "global", "dual-frequency"], he=["ים", "עולמית", "דו-תדרי"])),
    dict(id="d2", en="That's precise point positioning, PPP: tens of centimeters after a convergence time. Since January twenty twenty-three, Galileo's H-A-S offers it free.",
         he="זה מיקום נקודתי מדויק, PPP: עשרות סנטימטרים, אחרי זמן התכנסות. ומאז ינואר 2023 Galileo משדרת שירות כזה בחינם, HAS.",
         say="זה מיקום נקודתי מדויק, פי פי פי: עשרות סנטימטרים, אחרי זמן התכנסות. ומאז ינואר אלפיים עשרים ושלוש גָּלִילֵאוֹ מְשַׁדֶּרֶת שירות כזה בחינם, אֵייץ׳ אֵיי אֶס.",
         cues=dict(en=["PPP", "January", "free"], he=["פי", "ינואר", "בחינם"])),
    dict(id="d3", en="The accuracy ladder: a phone, about five meters. SBAS, up to three. PPP and H-A-S, tens of centimeters. RTK, one or two centimeters.",
         he="סולם הדיוק: טלפון, כ-5 מטרים. SBAS, עד 3. PPP ו-HAS, עשרות סנטימטרים. RTK, סנטימטר או שניים.",
         say="סולם הדיוק: טלפון, כחמישה מטרים. אֶס-בָּאס, עד שלושה. פי פי פי ואֵייץ׳ אֵיי אֶס, עשרות סנטימטרים. אר טי קיי, סנטימטר או שניים.",
         cues=dict(en=["phone", "SBAS", "PPP", "RTK"], he=["טלפון", "אס-באס", "פי", "אר"])),
    dict(id="d4", en="None of them fixes multipath: it's born in the walls beside the receiver.",
         he="ואף אחת מהן לא מתקנת ריבוי נתיבים: הוא נוצר בקירות שליד המקלט.",
         say="ואף אחת מהן לא מתקנת ריבוי נתיבים: הוא נוצר בקירות שליד הַמַּקְלֵט.",
         cues=dict(en=["None", "multipath", "walls"], he=["ואף", "ריבוי", "בקירות"]), hold=0.5),
    # ---- E · The systems working in 2026
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Four global systems fly today, all in medium orbits.",
         he="פועלות היום ארבע מערכות עולמיות, כולן במסלול בינוני.",
         cues=dict(en=["Four", "medium"], he=["ארבע", "בינוני"])),
    dict(id="e2", en="GPS at twenty thousand two hundred kilometers, GLONASS at nineteen thousand one hundred, Galileo at about twenty-three thousand two hundred, and BeiDou at about twenty-one thousand five hundred.",
         he="GPS האמריקאית ב-20,200 ק״מ, GLONASS הרוסית ב-19,100, Galileo האירופית בכ-23,200, ו-BeiDou הסינית בכ-21,500.",
         say="ג׳י פי אס האמריקאית בעשרים אלף ומאתיים קילומטר, גְּלוֹנָאס הרוסית בתשעה עשר אלף ומאה, גָּלִילֵאוֹ האירופית בכעשרים ושלושה אלף ומאתיים, וּבֵּייְדוֹ הסינית בכעשרים ואחד אלף וחמש מאות.",
         cues=dict(en=["GLONASS", "Galileo", "BeiDou"], he=["גלונאס", "גלילאו", "וביידו"])),
    dict(id="e3", en="The course book says twenty to thirty thousand kilometers and twelve hours. In fact, periods run from about eleven and a quarter to fourteen hours; only GPS circles exactly twice a sidereal day.",
         he="ספר הקורס אומר 20 עד 30 אלף ק״מ ו-12 שעות. בפועל זמני המחזור הם מכ-11 ורבע עד כ-14 שעות, ורק GPS מקיפה בדיוק פעמיים ביממה כוכבית.",
         say="סֵפֶר הקורס אומר עשרים עד שלושים אלף קילומטר ושתים עשרה שעות. בפועל זמני המחזור הם מכאחת עשרה ורבע עד כארבע עשרה שעות, ורק ג׳י פי אס מקיפה בדיוק פעמיים ביממה כוכבית.",
         cues=dict(en=["book", "eleven", "twice"], he=["ספר", "מכאחת", "פעמיים"])),
    dict(id="e4", en="BeiDou also has satellites that stay over Asia, and there are two regional systems: Japan's QZSS and India's NavIC.",
         he="ל-BeiDou יש גם לוויינים שנשארים מעל אסיה, ויש שתי מערכות אזוריות: QZSS של יפן ו-NavIC של הודו.",
         say="לְבֵּייְדוֹ יש גם לוויינים שנשארים מעל אסיה, ויש שתי מערכות אזוריות: קְיוּ זֶד אֶס אֶס של יפן וְנָאבִיק של הודו.",
         cues=dict(en=["Asia", "QZSS", "NavIC"], he=["אסיה", "קיו", "ונאביק"])),
    dict(id="e5", en="A multi-GNSS receiver, like almost every new phone, sees twenty to thirty-five satellites instead of five to ten: enough even in a narrow street.",
         he="מקלט רב-מערכתי, כמו כמעט כל טלפון חדש, רואה 20 עד 35 לוויינים במקום 5 עד 10, וגם ברחוב צר יש לו מספיק.",
         say="מַקְלֵט רב-מערכתי, כמו כמעט כל טלפון חדש, רואה עשרים עד שלושים וחמישה לוויינים במקום חמישה עד עשרה, וגם ברחוב צר יש לו מספיק.",
         cues=dict(en=["multi-GNSS", "twenty", "street"], he=["רב-מערכתי", "עשרים", "ברחוב"]), hold=0.5),
    # ---- F · Three things to take away; the last topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a reference station cancels the shared errors, not the local ones, and the fix weakens with distance.",
         he="שלושה דברים לקחת מהנושא. אחד: תחנת ייחוס מבטלת את השגיאות המשותפות, לא את המקומיות, והתיקון נחלש עם המרחק.",
         cues=dict(en=["One", "shared", "weakens"], he=["אחד", "המשותפות", "נחלש"])),
    dict(id="f2", en="Two: phase measures millimeters, but the number of whole waves is unknown. RTK solves it with a nearby base.",
         he="שניים: הפאזה מודדת מילימטרים, אבל מספר הגלים השלמים לא ידוע. RTK פותר אותו בעזרת בסיס קרוב.",
         say="שניים: הפאזה מודדת מילימטרים, אבל מִסְפַּר הגלים השלמים לא ידוע. אר טי קיי פותר אותו בעזרת בסיס קרוב.",
         cues=dict(en=["Two", "whole", "RTK"], he=["שניים", "השלמים", "אר"])),
    dict(id="f3", en="Three: four global systems and two regional ones. A multi-system receiver sees dozens of satellites.",
         he="שלושה: ארבע מערכות עולמיות ושתיים אזוריות. מקלט רב-מערכתי רואה עשרות לוויינים.",
         say="שלושה: ארבע מערכות עולמיות ושתיים אזוריות. מַקְלֵט רב-מערכתי רואה עשרות לוויינים.",
         cues=dict(en=["Three", "regional", "dozens"], he=["שלושה", "אזוריות", "עשרות"]), hold=0.5),
    dict(id="f4", en="So far the transmitters were known. In the last topic we turn the problem around, and look for a transmitter that doesn't say when it transmitted.",
         he="עד עכשיו המשדרים היו ידועים. בנושא האחרון נהפוך את הבעיה, ונחפש משדר שלא מודיע מתי שידר.",
         say="עד עכשיו הַמַּשְׁדְּרִים היו ידועים. בנושא האחרון נהפוך את הבעיה, ונחפש מַשְׁדֵּר שלא מודיע מתי שִׁדֵּר.",
         cues=dict(en=["known", "around", "transmitter"], he=["ידועים", "נהפוך", "משדר"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "c6", "c7", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "c6", "c7", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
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
    ("s1", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("a2", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("a4", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("a4", "וּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "u-maklet"),
    ("a4", "דִּיפֶרֶנְצְיָאלִי", "technical loanword (differential)", "diferentsyali"),
    ("a6", "לַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "la-yonosfera"),
    ("b1", "הַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ha-yonosfera"),
    ("b2", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'ostatsyonari"),
    ("b2", "שֶׁמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "she-maklet"),
    ("b2", "אֶס-בָּאס", "acronym read as a word: SBAS (es-bas)", "es-bas"),
    ("b3", "וָואס", "acronym read as a word: WAAS (vas)", "vas"),
    ("b3", "אֶגְנוֹס", "acronym read as a word: EGNOS (egnos)", "egnos"),
    ("b3", "בַּגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ba-gova"),
    ("b4", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("c2", "אֶל", "letter name (L, in L1 and L5): el, not al", "el"),
    ("c6", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("d1", "וּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "u-maklet"),
    ("d2", "גָּלִילֵאוֹ", "proper name (Galileo): galile'o, not galil", "galile'o"),
    ("d2", "מְשַׁדֶּרֶת", "homograph: meshaderet (transmits; verb) vs mashderet", "meshaderet"),
    ("d2", "אֵייץ׳", "letter name (H in HDOP): eych", "eych"),
    ("d2", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("d2", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("d3", "אֶס-בָּאס", "acronym read as a word: SBAS (es-bas)", "es-bas"),
    ("d3", "ואֵייץ׳", "letter name with a prefix (H in HAS): ve-eych", "ve-eych"),
    ("d3", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("d3", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("d4", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("e2", "גְּלוֹנָאס", "acronym read as a word: GLONASS (glonas)", "glonas"),
    ("e2", "גָּלִילֵאוֹ", "proper name (Galileo): galile'o, not galil", "galile'o"),
    ("e2", "וּבֵּייְדוֹ", "proper name (BeiDou): beydo", "u-beydo"),
    ("e3", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / sfar", "sefer"),
    ("e4", "לְבֵּייְדוֹ", "proper name (BeiDou): beydo", "le-beydo"),
    ("e4", "קְיוּ", "letter name (Q in QZSS): kyu", "kyu"),
    ("e4", "זֶד", "letter name (Z in QZSS): zed", "zed"),
    ("e4", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e4", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e4", "וְנָאבִיק", "proper name (NavIC): navik", "ve-navik"),
    ("e5", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f2", "מִסְפַּר", "homograph: mispar (number of; construct) vs mesaper (tells)", "mispar"),
    ("f3", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f4", "הַמַּשְׁדְּרִים", "homograph: ha-mashdrim (the transmitters; noun) vs ha-meshadrim (who transmit)", "ha-mashdrim"),
    ("f4", "מַשְׁדֵּר", "homograph: mashder (a transmitter; noun) vs meshader (transmits)", "mashder"),
    ("f4", "שִׁדֵּר", "homograph: shider (transmitted) vs shedar", "shider"),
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
