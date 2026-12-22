"""Apollo chapter 11, topic 1 summary video, "Measuring distance from arrival time" (2026-12-22): the narration, one row
per change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the
material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can
follow).

Single source of truth for build_timeline.py (run it with --video ch11_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/t1.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 1 of the chapter (content/topic-01.html; fact log plan/01-sources.md): GNSS is the general name and
GPS one system of several; 30 km from tower A leaves a circle (a locus), 45 km from tower B two points, a third distance
one (trilateration: distances only, no angles); towers on one line leave a mirror point. A tower transmits at 12:00:00
and the signal arrives 100 microseconds later: at about 300,000 km/s it travelled 30 km; rho = c * delta t; a
microsecond is 300 m, a nanosecond 30 cm, a millisecond 300 km, so meters need nanoseconds. A GPS satellite overhead is
20,200 km away (67 ms), at the horizon almost 25,800 km (86 ms). GNSS is one-way (book error corrected: the device does
not transmit; that is radar, chapter 10, which divides by 2, so there a microsecond is 150 m); unlimited users, the
satellite does not know who uses it; the price is two clocks that must agree. In space a distance is a sphere (21,000
km example); two spheres meet in a circle, three in two points, the other far in space; a GPS satellite sees about 38%
of the Earth; two rings cross at two points hundreds to thousands of km apart; being on the ground is an extra
measurement. GPS satellites move at almost 4 km/s and circle twice a day; the navigation message carries the
ephemeris, a clock correction and the status of the other satellites, at 50 bit/s (about half a minute from a cold
start; phones download it over the cellular network); three segments (space: more than 30 GPS satellites in 6 planes;
control; user, unlimited); GPS orbit 20,200 km, period 11 h 58 min = half a sidereal day. A cheap quartz clock can be
off by a millisecond = 300 km (bridge to topic 2).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic one: how do distances become a position, and how do you measure the distance to a satellite?",
         he="סיכום קצר של הנושא הראשון: איך מרחקים הופכים למיקום, ואיך מודדים מרחק ללוויין שאף פעם לא נוגעים בו?",
         hold=0.3),
    # ---- A · One distance, one locus
    dict(id="a1", en="The general name is GNSS, a global navigation satellite system. GPS is only one of several.",
         he="השם הכללי הוא GNSS, מערכת ניווט לוויינית. GPS היא רק אחת מכמה מערכות.",
         say="השם הכללי הוא ג׳י אֶן אֶס אֶס, מערכת ניווט לוויינית. ג׳י פי אס היא רק אחת מכמה מערכות.",
         cues=dict(en=["GNSS", "several"], he=["מערכת", "מכמה"])),
    dict(id="a2", en="You're on a boat in fog, and you hear that you're exactly thirty kilometers from tower A. Where are you?",
         he="אתם בסירה בערפל, ושומעים שאתם בדיוק 30 ק״מ ממגדל A. איפה אתם?",
         say="אתם בסירה בערפל, ושומעים שאתם בדיוק שלושים קילומטר ממגדל אֵיי. איפה אתם?",
         cues=dict(en=["fog", "thirty"], he=["בערפל", "שלושים"])),
    dict(id="a3", en="Anywhere thirty kilometers from the tower: on a circle. A set of places like that is called a locus.",
         he="בכל נקודה במרחק 30 ק״מ מהמגדל: על מעגל. לקבוצת מקומות כזאת קוראים מקום גאומטרי.",
         say="בכל נקודה במרחק שלושים קילומטר מהמגדל: על מַעְגָּל. לקבוצת מקומות כזאת קוראים מקום גֵּאוֹמֶטְרִי.",
         cues=dict(en=["circle", "locus"], he=["מעגל", "מקום"])),
    dict(id="a4", en="Add forty-five kilometers from tower B, and two points are left. A third distance leaves one. That is trilateration: only distances, not a single angle.",
         he="מוסיפים 45 ק״מ ממגדל B, ונשארות שתי נקודות. מרחק שלישי משאיר אחת. זו טרילטרציה: רק מרחקים, בלי אף זווית.",
         say="מוסיפים ארבעים וחמישה קילומטר ממגדל בי, ונשארות שתי נקודות. מרחק שלישי משאיר אחת. זו טְרִילָטֶרַצְיָה: רק מרחקים, בלי אף זווית.",
         cues=dict(en=["forty-five", "third", "trilateration"], he=["ארבעים", "שלישי", "טרילטרציה"])),
    dict(id="a5", en="A trap: when the towers stand on one straight line, the mirror point across the line fits too. Geometry matters.",
         he="מלכודת: כשהמגדלים על קו ישר אחד, גם הנקודה המשתקפת מעבר לקו מתאימה. הגאומטריה חשובה.",
         say="מלכודת: כשהמגדלים על קו ישר אחד, גם הנקודה המשתקפת מעבר לקו מתאימה. הַגֵּאוֹמֶטְרְיָה חשובה.",
         cues=dict(en=["line", "mirror", "Geometry"], he=["ישר", "המשתקפת", "הגאומטריה"]), hold=0.4),
    # ---- B · Distance from time: a one-way signal
    dict(id="T1", dur=0.6),
    dict(id="b1", en="You can't stretch a tape to a satellite, but you can measure time. A tower transmits at exactly noon, and the signal arrives a hundred microseconds later.",
         he="אי אפשר למתוח סרט מדידה ללוויין, אבל אפשר למדוד זמן. מגדל משדר ב-12:00:00 בדיוק, והאות מגיע אחרי 100 מיקרו-שניות.",
         say="אי אפשר למתוח סרט מדידה ללוויין, אבל אפשר למדוד זמן. מגדל מְשַׁדֵּר בשתים עשרה בדיוק, והאות מגיע אחרי מאה מיקרו-שניות.",
         cues=dict(en=["tape", "time", "hundred"], he=["סרט", "זמן", "מאה"])),
    dict(id="b2", en="At the speed of light, about three hundred thousand kilometers a second, that is thirty kilometers.",
         he="במהירות האור, כ-300 אלף ק״מ בשנייה, זה 30 ק״מ.",
         say="במהירות האור, כשלוש מאות אלף קילומטר בשנייה, זה שלושים קילומטר.",
         cues=dict(en=["light", "thirty"], he=["האור", "שלושים"])),
    dict(id="b3", en="Distance equals the speed of light times the travel time. Its symbol is rho, for range.",
         he="המרחק שווה למהירות האור כפול הזמן מהשידור ועד הקליטה. מסמנים אותו באות היוונית רו.",
         say="המרחק שווה למהירות האור כפול הזמן מהשידור ועד הקליטה. מסמנים אותו באות היוונית רוֹ.",
         cues=dict(en=["equals", "times", "rho"], he=["שווה", "כפול", "רו"])),
    dict(id="b4", en="A microsecond is three hundred meters, a nanosecond thirty centimeters, a millisecond three hundred kilometers.",
         he="מיקרו-שנייה היא 300 מטר, ננו-שנייה 30 ס״מ, ואלפית שנייה 300 ק״מ.",
         say="מיקרו-שנייה היא שלוש מאות מטר, ננו-שנייה שלושים סנטימטר, ואלפית שנייה שלוש מאות קילומטר.",
         cues=dict(en=["microsecond", "nanosecond", "millisecond"], he=["מיקרו-שנייה", "ננו-שנייה", "ואלפית"])),
    dict(id="b5", en="So a position good to a few meters needs time good to a few nanoseconds.",
         he="לכן מיקום בדיוק של מטרים דורש זמן בדיוק של כמה ננו-שניות.",
         cues=dict(en=["meters", "nanoseconds"], he=["מטרים", "ננו-שניות"]), hold=0.4),
    dict(id="b6", en="A GPS satellite overhead is twenty thousand two hundred kilometers away: sixty-seven milliseconds. At the horizon, eighty-six.",
         he="לוויין GPS מעל הראש נמצא 20,200 ק״מ מכם: 67 אלפיות שנייה. באופק, 86.",
         say="לוויין ג׳י פי אס מעל הראש נמצא עשרים אלף ומאתיים קילומטר מכם: שישים ושבע אלפיות שנייה. באופק, שמונים ושש.",
         cues=dict(en=["overhead", "sixty-seven", "horizon"], he=["הראש", "שישים", "באופק"])),
    dict(id="b7", en="Notice who talks. The satellite broadcasts the time and its position, and the receiver only listens. The system is one-way.",
         he="שימו לב מי מדבר. הלוויין משדר את השעה ואת מקומו, והמקלט רק מקשיב. המערכת חד-כיוונית.",
         say="שימו לב מי מדבר. הלוויין מְשַׁדֵּר את השעה ואת מקומו, וְהַמַּקְלֵט רק מקשיב. המערכת חד-כיוונית.",
         cues=dict(en=["satellite", "receiver", "one-way"], he=["הלוויין", "והמקלט", "חד-כיוונית"])),
    dict(id="b8", en="So there's no limit to the number of users, and the satellite doesn't know who uses it, or where.",
         he="לכן אין גבול למספר המשתמשים, והלוויין לא יודע מי משתמש בו ואיפה.",
         say="לכן אין גבול לְמִסְפַּר המשתמשים, והלוויין לא יודע מי משתמש בו ואיפה.",
         cues=dict(en=["limit", "know"], he=["גבול", "יודע"])),
    dict(id="b9", en="The course book says the device transmits and the satellites answer. That's radar, from chapter ten, not GNSS.",
         he="ספר הקורס אומר שהמכשיר משדר ללוויינים והם מחזירים אות. זה מכ״ם, מפרק 10, לא GNSS.",
         say="סֵפֶר הקורס אומר שהמכשיר מְשַׁדֵּר ללוויינים והם מחזירים אות. זה מַכָּם, מפרק עשר, לא ג׳י אֶן אֶס אֶס.",
         cues=dict(en=["book", "radar"], he=["ספר", "זה"])),
    dict(id="b10", en="Radar divides by two: the wave goes there and back. Here it goes one way. The price: two clocks, satellite and receiver, that must agree.",
         he="מכ״ם מחלק ב-2, כי הגל הולך וחוזר. כאן האות עובר פעם אחת. המחיר: שני שעונים, בלוויין ובמקלט, שצריכים להסכים.",
         say="מַכָּם מחלק בשתיים, כי הגל הולך וחוזר. כאן האות עובר פעם אחת. המחיר: שְׁנֵי שעונים, בלוויין וּבַמַּקְלֵט, שצריכים להסכים.",
         cues=dict(en=["divides", "one", "price"], he=["מחלק", "אחת", "המחיר"]), hold=0.5),
    # ---- C · Three dimensions: spheres
    dict(id="T2", dur=0.6),
    dict(id="c1", en="In space, one distance leaves a sphere, not a circle.",
         he="בחלל, מרחק אחד משאיר כדור, לא מעגל.",
         say="בחלל, מרחק אחד משאיר כדור, לא מַעְגָּל.",
         cues=dict(en=["sphere"], he=["כדור"])),
    dict(id="c2", en="Two spheres cut in a circle, and three in two points: the receiver, and another point far out in space.",
         he="שני כדורים נחתכים במעגל, ושלושה בשתי נקודות: המקלט, ועוד נקודה רחוק בחלל.",
         say="שְׁנֵי כדורים נחתכים בְּמַעְגָּל, ושלושה בשתי נקודות: הַמַּקְלֵט, ועוד נקודה רחוק בחלל.",
         cues=dict(en=["Two", "three", "another"], he=["שני", "ושלושה", "ועוד"])),
    dict(id="c3", en="On the ground, each sphere is a ring. A GPS satellite sees about thirty-eight percent of the Earth, so the rings are huge.",
         he="על פני הקרקע כל כדור הוא טבעת. לוויין GPS רואה כ-38% מכדור הארץ, ולכן הטבעות ענקיות.",
         say="על פני הקרקע כל כדור הוא טבעת. לוויין ג׳י פי אס רואה כשלושים ושמונה אחוז מכדור הארץ, ולכן הטבעות ענקיות.",
         cues=dict(en=["ring", "thirty-eight", "huge"], he=["טבעת", "כשלושים", "ענקיות"])),
    dict(id="c4", en="Two rings cross at two distant points; three leave one. Assuming we're on the ground is really one more measurement.",
         he="שתי טבעות נחתכות בשתי נקודות רחוקות זו מזו, ושלוש משאירות אחת. ההנחה שאנחנו על הקרקע היא בעצם מדידה נוספת.",
         cues=dict(en=["Two", "three", "Assuming"], he=["שתי", "ושלוש", "ההנחה"])),
    dict(id="c5", en="An aircraft, a drone or a low satellite can't assume that. They need the full spheres.",
         he="מטוס, רחפן או לוויין נמוך לא יכולים להניח את זה. הם צריכים את הכדורים המלאים.",
         cues=dict(en=["aircraft", "full"], he=["מטוס", "המלאים"]), hold=0.4),
    # ---- D · Where is the satellite: the navigation message
    dict(id="T3", dur=0.6),
    dict(id="d1", en="But where is the satellite? GPS satellites move at almost four kilometers a second. A receiver wrong about the satellite's place is wrong about its own.",
         he="אבל איפה הלוויין? לווייני GPS נעים כמעט 4 ק״מ בשנייה. אם המקלט טועה במקום הלוויין, הוא טועה גם במקום שלו.",
         say="אבל איפה הלוויין? לווייני ג׳י פי אס נעים כמעט ארבעה קילומטר בשנייה. אם הַמַּקְלֵט טועה במקום הלוויין, הוא טועה גם במקום שלו.",
         cues=dict(en=["where", "four", "wrong"], he=["איפה", "ארבעה", "טועה"])),
    dict(id="d2", en="So each satellite also broadcasts a navigation message: its ephemeris, an exact description of its orbit, a clock correction, and the others' status.",
         he="לכן כל לוויין משדר גם הודעת ניווט: אפמריס, תיאור מדויק של המסלול שלו, תיקון לשעון שלו, ומצב הלוויינים האחרים.",
         say="לכן כל לוויין מְשַׁדֵּר גם הודעת ניווט: אֶפֶמֶרִיס, תיאור מדויק של המסלול שלו, תיקון לשעון שלו, ומצב הלוויינים האחרים.",
         cues=dict(en=["message", "ephemeris", "clock", "status"], he=["הודעת", "אפמריס", "לשעון", "ומצב"])),
    dict(id="d3", en="The message is slow, fifty bits a second: reading it from scratch takes about half a minute. Phones download the same data over the cellular network.",
         he="ההודעה איטית, 50 סיביות בשנייה: לקרוא אותה מאפס לוקח כחצי דקה. טלפונים מורידים את אותו מידע מהרשת הסלולרית.",
         say="ההודעה איטית, חמישים סיביות בשנייה: לקרוא אותה מאפס לוקח כחצי דקה. טלפונים מורידים את אותו מידע מהרשת הסלולרית.",
         cues=dict(en=["slow", "half", "cellular"], he=["איטית", "כחצי", "הסלולרית"])),
    dict(id="d4", en="Each system has three segments. Space: the satellites, more than thirty in GPS, in six orbital planes.",
         he="לכל מערכת שלושה מקטעים. מקטע החלל: הלוויינים, ב-GPS יותר משלושים, בשישה מישורי מסלול.",
         say="לכל מערכת שלושה מִקְטָעִים. מִקְטַע החלל: הלוויינים, בג׳י פי אס יותר משלושים, בשישה מישורי מסלול.",
         cues=dict(en=["three", "Space", "six"], he=["שלושה", "מקטע", "בשישה"])),
    dict(id="d5", en="Control: ground stations that track the satellites, compute orbits and clocks, and upload fresh messages. And users: every receiver, without limit.",
         he="מקטע הבקרה: תחנות קרקע שעוקבות אחרי הלוויינים, מחשבות מסלולים ושעונים, ומעלות הודעות מעודכנות. ומקטע המשתמש: כל המקלטים, בלי הגבלה.",
         say="מִקְטַע הבקרה: תחנות קרקע שעוקבות אחרי הלוויינים, מחשבות מסלולים ושעונים, ומעלות הודעות מעודכנות. וּמִקְטַע המשתמש: כל הַמַּקְלְטִים, בלי הגבלה.",
         cues=dict(en=["Control", "upload", "users"], he=["הבקרה", "ומעלות", "המשתמש"])),
    dict(id="d6", en="A GPS orbit is twenty thousand two hundred kilometers high, with a period of eleven hours and fifty-eight minutes: half a sidereal day.",
         he="מסלול GPS בגובה 20,200 ק״מ, וזמן המחזור 11 שעות ו-58 דקות: חצי יממה כוכבית.",
         say="מסלול ג׳י פי אס בְּגוֹבַהּ עשרים אלף ומאתיים קילומטר, וזמן המחזור אחת עשרה שעות וחמישים ושמונה דקות: חצי יממה כוכבית.",
         cues=dict(en=["twenty", "eleven", "sidereal"], he=["עשרים", "אחת", "כוכבית"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: each distance leaves a circle, and in space a sphere. Three distances leave a single point.",
         he="שלושה דברים לקחת מהנושא. אחד: כל מרחק משאיר מעגל, ובמרחב כדור. שלושה מרחקים משאירים נקודה אחת.",
         say="שלושה דברים לקחת מהנושא. אחד: כל מרחק משאיר מַעְגָּל, ובמרחב כדור. שלושה מרחקים משאירים נקודה אחת.",
         cues=dict(en=["One", "sphere"], he=["אחד", "כדור"])),
    dict(id="e2", en="Two: distance is the speed of light times the travel time. A microsecond is three hundred meters.",
         he="שניים: המרחק הוא מהירות האור כפול זמן ההגעה. מיקרו-שנייה היא 300 מטר.",
         say="שניים: המרחק הוא מהירות האור כפול זמן ההגעה. מיקרו-שנייה היא שלוש מאות מטר.",
         cues=dict(en=["Two", "microsecond"], he=["שניים", "מיקרו-שנייה"])),
    dict(id="e3", en="Three: GNSS is one-way. The satellites broadcast, and the receiver only listens and computes.",
         he="שלושה: GNSS חד-כיווני. הלוויינים משדרים, והמקלט רק מקשיב ומחשב.",
         say="שלושה: ג׳י אֶן אֶס אֶס חד-כיווני. הלוויינים מְשַׁדְּרִים, וְהַמַּקְלֵט רק מקשיב ומחשב.",
         cues=dict(en=["Three", "listens"], he=["שלושה", "מקשיב"]), hold=0.5),
    dict(id="e4", en="But the cheap quartz clock in a phone can be off by a thousandth of a second. That's three hundred kilometers.",
         he="אבל שעון הקוורץ הזול בטלפון יכול לטעות באלפית שנייה. זה 300 ק״מ.",
         say="אבל שעון הקוורץ הזול בטלפון יכול לטעות באלפית שנייה. זה שלוש מאות קילומטר.",
         cues=dict(en=["quartz", "three"], he=["הקוורץ", "שלוש"])),
    dict(id="e5", en="Next topic: the clock bias, and why a receiver needs a fourth satellite.",
         he="בנושא הבא: היסט השעון, ולמה המקלט צריך לוויין רביעי.",
         say="בנושא הבא: הֵיסֵט השעון, ולמה הַמַּקְלֵט צריך לוויין רביעי.",
         cues=dict(en=["clock", "fourth"], he=["השעון", "רביעי"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["b7", "b8", "b9", "b10", "c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["b7", "b8", "b9", "b10", "c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "אֶן", "letter name in an acronym (GNSS): en, not an / in", "en"),
    ("a1", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("a1", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("a2", "אֵיי", "letter name (A): ey, not iyey (islands of)", "ey"),
    ("a3", "מַעְגָּל", "homograph: ma'gal (a circle) vs me'agel (rounds off)", "ma'gal"),
    ("a3", "גֵּאוֹמֶטְרִי", "technical loanword (geometric)", "ge'ometri"),
    ("a4", "טְרִילָטֶרַצְיָה", "technical loanword (trilateration)", "trilateratsya"),
    ("a5", "הַגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "ha-ge'ometrya"),
    ("b1", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("b3", "רוֹ", "Greek letter name: ro (rho), not ru", "ro"),
    ("b7", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("b7", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("b8", "לְמִסְפַּר", "homograph: le-mispar (to the number of) vs le-mesaper (to a narrator)", "le-mispar"),
    ("b9", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / sfar", "sefer"),
    ("b9", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("b9", "מַכָּם", "acronym read as a word: makam (radar); written מכ״ם in the caption", "makam"),
    ("b9", "אֶן", "letter name in an acronym (GNSS): en, not an / in", "en"),
    ("b9", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("b9", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("b10", "מַכָּם", "acronym read as a word: makam (radar); written מכ״ם in the caption", "makam"),
    ("b10", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("b10", "וּבַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "u-va-maklet"),
    ("c1", "מַעְגָּל", "homograph: ma'gal (a circle) vs me'agel (rounds off)", "ma'gal"),
    ("c2", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("c2", "בְּמַעְגָּל", "homograph: ma'gal (a circle) vs me'agel (rounds off)", "be-ma'gal"),
    ("c2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d2", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("d2", "אֶפֶמֶרִיס", "technical loanword (ephemeris)", "efemeris"),
    ("d4", "מִקְטָעִים", "technical term: miktaim (segments)", "miktaim"),
    ("d4", "מִקְטַע", "technical term: mikta (segment of; construct)", "mikta"),
    ("d5", "מִקְטַע", "technical term: mikta (segment of; construct)", "mikta"),
    ("d5", "וּמִקְטַע", "technical term: mikta (segment of; construct)", "u-mikta"),
    ("d5", "הַמַּקְלְטִים", "homograph: makletim (receivers) vs miklatim (shelters)", "ha-makletim"),
    ("d6", "בְּגוֹבַהּ", "homograph: be-gova (at an altitude of) vs gove (collects)", "be-gova"),
    ("e1", "מַעְגָּל", "homograph: ma'gal (a circle) vs me'agel (rounds off)", "ma'gal"),
    ("e3", "אֶן", "letter name in an acronym (GNSS): en, not an / in", "en"),
    ("e3", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e3", "אֶס", "letter name in an acronym (GNSS): es, not as", "es"),
    ("e3", "מְשַׁדְּרִים", "homograph: meshadrim (transmit; verb) vs mashdrim (transmitters)", "meshadrim"),
    ("e3", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("e5", "הֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "heset"),
    ("e5", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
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
