"""Apollo chapter 5, topic 2 summary video, "Apsidal rotation and more gravity perturbations" (2026-12-09): the
narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t2.script.md). Row format as in ch01_t4_script.py
(both languages) and ch04_t2_script.py (niqqud):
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
Numbers follow topic 2 of the chapter (GM = 398,600.4418 km^3/s^2; a from the equatorial radius 6,378 km): the book
formula domega = 1.032e14 a^-3.5 (4 - 5 sin^2 i) (1-e^2)^-2 degrees a day; the station (a = 6,798 km, i = 51.6) 3.7
degrees a day forward, a full turn of the ellipse in 97 days; the bracket is 4 at zero inclination and zero at the
critical inclination 63.4 degrees (and 116.6), at any altitude and eccentricity; an uncorrected geostationary
satellite gains about 0.85 degrees of inclination a year; solar radiation pressure is about 4.5 millionths of a newton
per square meter and does not weaken with altitude; at 420 km the oblateness is thousands of times larger than every
other perturbation, at GPS altitude 11 times the Moon, at geostationary altitude the Moon nearly equals it; at 800 km
the Moon pulls 100 times harder than the residual air, yet only drag lowers the orbit.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the second topic: what else changes in the orbit, and who's responsible at each altitude?",
         he="סיכום קצר של הנושא השני: מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?",
         say="סיכום קצר של הנושא השני: מה עוד מִשְׁתַּנֶּה במסלול, ומי אחראי לזה בכל גּוֹבַהּ?",
         hold=0.3),
    # ---- A · Apsidal rotation
    dict(id="a1", en="In an elliptical orbit, the line joining perigee and apogee is the line of apsides. Small omega measures where it points.",
         he="במסלול אליפטי, הקו שמחבר את הפריגיאה ואת האפוגיאה הוא קו האפסידים. אומגה קטנה מודדת לאן הוא פונה.",
         say="במסלול אֶלִיפְּטִי, הקו שמחבר את הַפֶּרִיגֵיאָה ואת הָאַפּוֹגֵיאָה הוא קו הָאַפְּסִידִים. אוֹמֶגָה קטנה מודדת לאן הוא פּוֹנֶה.",
         cues=dict(en=["perigee", "apogee", "apsides", "omega"], he=["הפריגיאה", "האפוגיאה", "האפסידים", "אומגה"])),
    dict(id="a2", en="Around a perfect sphere the ellipse closes on itself. The belt spoils that.",
         he="סביב כדור מושלם האליפסה נסגרת על עצמה. החגורה מקלקלת את זה.",
         say="סביב כדור מושלם הָאֶלִיפְּסָה נסגרת על עצמה. הַחֲגוֹרָה מקלקלת את זה.",
         cues=dict(en=["closes", "belt"], he=["נסגרת", "החגורה"])),
    dict(id="a3", en="Now perigee advances a little each lap: the ellipse slowly turns inside its plane, keeping its size and shape. That is apsidal rotation.",
         he="עכשיו הפריגיאה מתקדמת מעט בכל הקפה: האליפסה מסתובבת לאט בתוך המישור שלה, בלי לשנות גודל או צורה. זה סיבוב קו האפסידים.",
         say="עכשיו הַפֶּרִיגֵיאָה מתקדמת מעט בכל הַקָּפָה: הָאֶלִיפְּסָה מסתובבת לאט בתוך המישור שלה, בלי לשנות גודל או צורה. זה סיבוב קו הָאַפְּסִידִים.",
         cues=dict(en=["advances", "turns", "size", "apsidal"], he=["מתקדמת", "מסתובבת", "גודל", "סיבוב"])),
    dict(id="a4", en="For the space station: three point seven degrees a day, forward, a full turn in ninety-seven days.",
         he="אצל תחנת החלל: 3.7° ביום קדימה, סיבוב שלם ב-97 ימים.",
         say="אצל תחנת החלל: שלוש נקודה שבע מעלות ביום קדימה, סיבוב שָׁלֵם בתשעים ושבעה ימים.",
         cues=dict(en=["three", "full"], he=["שלוש", "שלם"])),
    dict(id="a5", en="These are the two elements the oblateness keeps changing: capital omega, the plane, and small omega, the ellipse inside it.",
         he="אלה שני האלמנטים שהפחיסות משנה בהתמדה: אומגה גדולה, המישור, ואומגה קטנה, האליפסה שבתוכו.",
         say="אלה שְׁנֵי האלמנטים שֶׁהַפְּחִיסוּת מְשַׁנָּה בהתמדה: אוֹמֶגָה גדולה, המישור, וְאוֹמֶגָה קטנה, הָאֶלִיפְּסָה שבתוכו.",
         cues=dict(en=["capital", "small"], he=["גדולה", "קטנה"]), hold=0.4),
    # ---- B · The critical inclination
    dict(id="T1", dur=0.6),
    dict(id="b1", en="In small omega's formula, the cosine gives way to the bracket four minus five sine squared of the inclination.",
         he="בנוסחה של אומגה קטנה, במקום הקוסינוס מופיע הסוגר (4 − 5·sin² i).",
         say="בנוסחה של אוֹמֶגָה קטנה, במקום הקוסינוס מופיע הסוגר ארבע פחות חמש סינוס בריבוע של הנטייה.",
         cues=dict(en=["omega's", "bracket"], he=["קטנה", "הסוגר"])),
    dict(id="b2", en="At zero inclination it equals four, and perigee moves forward. As the inclination grows it drops, and at sixty-three point four degrees it hits zero.",
         he="בנטייה אפס הוא שווה ארבע, והפריגיאה נעה קדימה. ככל שהנטייה גדלה הוא יורד, ובנטייה 63.4° הוא מתאפס.",
         say="בנטייה אפס הוא שווה ארבע, וְהַפֶּרִיגֵיאָה נעה קדימה. ככל שהנטייה גְּדֵלָה הוא יורד, ובנטייה שישים ושלוש נקודה ארבע מעלות הוא מתאפס.",
         cues=dict(en=["four", "drops", "sixty-three"], he=["ארבע", "יורד", "שישים"])),
    dict(id="b3", en="That is the critical inclination. There the ellipse doesn't turn, which is why a Molniya orbit's apogee stays over the north.",
         he="זו הנטייה הקריטית. שם האליפסה לא מסתובבת, ולכן האפוגיאה של מסלול מולניה נשארת מעל הצפון.",
         say="זו הנטייה הקריטית. שָׁם הָאֶלִיפְּסָה לא מסתובבת, ולכן הָאַפּוֹגֵיאָה של מסלול מוֹלְנִיָה נשארת מעל הצפון.",
         cues=dict(en=["critical", "ellipse", "apogee"], he=["הקריטית", "האליפסה", "האפוגיאה"])),
    dict(id="b4", en="There is a second critical inclination, one hundred sixteen point six degrees, in a retrograde orbit. Between the two, perigee moves backward.",
         he="יש נטייה קריטית שנייה, 116.6°, במסלול נסוג. בין שתיהן הפריגיאה נעה אחורה.",
         say="יש נטייה קריטית שנייה, מאה ושש עשרה נקודה שש מעלות, במסלול נָסוֹג. בין שתיהן הַפֶּרִיגֵיאָה נעה אחורה.",
         cues=dict(en=["hundred", "backward"], he=["מאה", "אחורה"])),
    dict(id="b5", en="Altitude and eccentricity only set how fast the ellipse turns, not where it stops. And the plane keeps turning there too.",
         he="הגובה והאקסצנטריות קובעים רק כמה מהר האליפסה מסתובבת, לא איפה היא נעצרת. והמישור ממשיך להסתובב גם שם.",
         say="הַגּוֹבַהּ וְהָאֶקְסְצֶנְטְרִיּוּת קובעים רק כמה מהר הָאֶלִיפְּסָה מסתובבת, לא איפה היא נעצרת. והמישור ממשיך להסתובב גם שָׁם.",
         cues=dict(en=["fast", "stops", "plane"], he=["מהר", "נעצרת", "והמישור"]), hold=0.4),
    # ---- C · An uneven field, the Moon, the Sun and sunlight
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The Earth's mass isn't spread evenly, and the orbit picks up small dips and bumps. The course book calls them orbit breathing.",
         he="המסה של כדור הארץ לא מפוזרת בו באופן אחיד, והמסלול מקבל שקעים ובליטות קטנים. ספר הקורס קורא להם נשימות מסלול.",
         say="המסה של כדור הארץ לא מפוזרת בו באופן אחיד, והמסלול מקבל שקעים ובליטות קטנים. סֵפֶר הקורס קורא להם נשימות מסלול.",
         cues=dict(en=["mass", "dips", "breathing"], he=["המסה", "שקעים", "נשימות"])),
    dict(id="c2", en="They are periodic: what one lap adds, another cancels. Only a cumulative change, like the turning of the plane, alters the orbit itself.",
         he="הן מחזוריות: מה שמוסיפה הקפה אחת, מבטלת הקפה אחרת. רק שינוי מצטבר, כמו הסיבוב של המישור, משנה את המסלול עצמו.",
         say="הן מחזוריות: מה שמוסיפה הַקָּפָה אחת, מבטלת הַקָּפָה אחרת. רק שינוי מצטבר, כמו הסיבוב של המישור, מְשַׁנֶּה את המסלול עצמו.",
         cues=dict(en=["periodic", "cumulative"], he=["מחזוריות", "מצטבר"]), hold=0.3),
    dict(id="c3", en="The Moon and the Sun pull on the satellite too. But they pull on the Earth as well, and only the difference between the pulls changes the orbit.",
         he="גם הירח והשמש מושכים את הלוויין. אבל הם מושכים גם את כדור הארץ, ורק ההפרש בין המשיכות משנה את המסלול.",
         say="גם הירח והשמש מושכים את הלוויין. אבל הם מושכים גם את כדור הארץ, ורק ההפרש בין המשיכות מְשַׁנֶּה את המסלול.",
         cues=dict(en=["satellite", "Earth", "difference"], he=["הלוויין", "הארץ", "ההפרש"])),
    dict(id="c4", en="That is the third-body perturbation. In high orbits the Moon and the Sun tilt the plane: about zero point eight five degrees a year for an uncorrected geostationary satellite.",
         he="זו הפרעת גוף שלישי. במסלולים גבוהים הירח והשמש מטים את המישור: כ-0.85° בשנה אצל לוויין גאוסטציונרי שלא מתקנים.",
         say="זו הפרעת גוף שלישי. במסלולים גבוהים הירח והשמש מַטִּים את המישור: כאפס נקודה שמונים וחמש מעלות בשנה אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי שלא מְתַקְּנִים.",
         cues=dict(en=["third-body", "tilt", "zero"], he=["שלישי", "מטים", "כאפס"])),
    dict(id="c5", en="And the last one isn't gravity: sunlight pushes on every surface it hits. That is solar radiation pressure: tiny, but it doesn't fade with altitude.",
         he="וההפרעה האחרונה אינה כבידה: אור השמש דוחף כל משטח שהוא פוגע בו. זה לחץ קרינת השמש: זעיר, אבל לא נחלש עם הגובה.",
         say="וההפרעה האחרונה אינה כבידה: אור השמש דוחף כל משטח שהוא פוגע בו. זה לחץ קרינת השמש: זעיר, אבל לא נחלש עם הַגּוֹבַהּ.",
         cues=dict(en=["sunlight", "pressure", "fade"], he=["אור", "לחץ", "נחלש"]), hold=0.4),
    # ---- D · Who dominates at which altitude
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Who rules at which altitude? At the station's altitude the oblateness is thousands of times bigger than any other perturbation.",
         he="מי שולט באיזה גובה? בגובה של תחנת החלל הפחיסות גדולה מכל שאר ההפרעות פי אלפים.",
         say="מי שולט באיזה גּוֹבַהּ? בגובה של תחנת החלל הַפְּחִיסוּת גדולה מכל שאר ההפרעות פי אלפים.",
         cues=dict(en=["rules", "station's", "thousands"], he=["שולט", "החלל", "אלפים"])),
    dict(id="d2", en="Going up, it weakens fast, and the Moon and the Sun gain. At GPS altitude it leads the Moon by only eleven times.",
         he="ככל שעולים היא נחלשת מהר, והירח והשמש מתחזקים. בגובה של לווייני GPS היא מובילה רק פי 11 על הירח.",
         say="ככל שעולים היא נחלשת מהר, והירח והשמש מתחזקים. בגובה של לווייני ג׳י פי אס היא מובילה רק פי אחד עשר על הירח.",
         cues=dict(en=["weakens", "gain", "eleven"], he=["נחלשת", "מתחזקים", "אחד"])),
    dict(id="d3", en="At geostationary altitude the Moon nearly matches it, and the Moon and the Sun together already exceed it.",
         he="בגובה הגאוסטציונרי הירח כמעט משתווה לה, והירח והשמש יחד כבר עולים עליה.",
         say="בגובה הַגֵּאוֹסְטַצְיוֹנָרִי הירח כמעט משתווה לה, והירח והשמש יחד כבר עולים עָלֶיהָ.",
         cues=dict(en=["matches", "together"], he=["משתווה", "יחד"]), hold=0.4),
    dict(id="d4", en="And drag? At eight hundred kilometers the Moon pulls a hundred times harder than the leftover air. Yet only drag brings satellites down.",
         he="והגרר? בגובה 800 ק״מ הירח מושך את הלוויין חזק פי 100 משאריות האוויר. ובכל זאת, רק הגרר מוריד לוויינים.",
         say="וְהַגְּרָר? בגובה שמונה מאות קילומטר הירח מושך את הלוויין חזק פי מאה משאריות האוויר. ובכל זאת, רק הַגְּרָר מוריד לוויינים.",
         cues=dict(en=["eight", 10, "brings"], he=["שמונה", "מאה", "מוריד"])),   # en 10: the "hundred" of "a hundred times", not of "eight hundred"
    dict(id="d5", en="The Moon's pull keeps changing direction along the orbit, and mostly cancels. Drag always acts against the motion, and takes energy every lap.",
         he="המשיכה של הירח מחליפה כיוון ביחס למסלול, ורוב ההשפעה שלה מתבטלת. הגרר פועל תמיד נגד התנועה, ולוקח אנרגיה בכל הקפה.",
         say="המשיכה של הירח מחליפה כיוון ביחס למסלול, ורוב ההשפעה שלה מתבטלת. הַגְּרָר פועל תמיד נגד התנועה, ולוקח אנרגיה בכל הַקָּפָה.",
         cues=dict(en=["direction", "cancels", "against", "energy"], he=["כיוון", "מתבטלת", "נגד", "אנרגיה"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: the oblateness also turns the ellipse inside its plane. Capital and small omega change; the rest is kept.",
         he="שלושה דברים לקחת מהנושא. אחד: הפחיסות מסובבת גם את האליפסה בתוך המישור. אומגה גדולה ואומגה קטנה משתנות, והשאר נשמר.",
         say="שלושה דברים לקחת מהנושא. אחד: הַפְּחִיסוּת מְסוֹבֶבֶת גם את הָאֶלִיפְּסָה בתוך המישור. אוֹמֶגָה גדולה וְאוֹמֶגָה קטנה משתנות, והשאר נשמר.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="e2", en="Two: at the critical inclination, sixty-three point four degrees, the ellipse doesn't turn, at any altitude and any eccentricity.",
         he="שניים: בנטייה הקריטית, 63.4°, האליפסה לא מסתובבת, בכל גובה ובכל אקסצנטריות.",
         say="שניים: בנטייה הקריטית, שישים ושלוש נקודה ארבע מעלות, הָאֶלִיפְּסָה לא מסתובבת, בכל גּוֹבַהּ ובכל אֶקְסְצֶנְטְרִיּוּת.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="e3", en="Three: down low, oblateness and drag rule. Higher up the oblateness weakens, drag vanishes, and the Moon, the Sun and sunlight take their place.",
         he="שלושה: למטה שולטות הפחיסות והגרר. למעלה הפחיסות נחלשת, הגרר נעלם, והירח, השמש ואור השמש תופסים את מקומם.",
         say="שלושה: למטה שולטות הַפְּחִיסוּת וְהַגְּרָר. למעלה הַפְּחִיסוּת נחלשת, הַגְּרָר נעלם, והירח, השמש ואור השמש תופסים את מקומם.",
         cues=dict(en=["Three", "Higher"], he=["שלושה", "למעלה"])),
    dict(id="e4", en="Gravity's forces turn the orbit and tilt it. Only drag lowers it.",
         he="כוחות הכבידה מסובבים את המסלול ומטים אותו. רק הגרר מוריד אותו.",
         say="כוחות הכבידה מְסוֹבְבִים את המסלול וּמַטִּים אותו. רק הַגְּרָר מוריד אותו.",
         cues=dict(en=["turn", "tilt", "drag"], he=["מסובבים", "ומטים", "הגרר"]), hold=0.5),
    dict(id="e5", en="Next topic: why a low satellite loses altitude, and when it falls.",
         he="בנושא הבא: למה לוויין נמוך מאבד גובה, ומתי הוא נופל.",
         say="בנושא הבא: למה לוויין נמוך מאבד גּוֹבַהּ, ומתי הוא נופל.",
         cues=dict(en=["altitude", "falls"], he=["גובה", "נופל"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C1": ["c1", "c2"],
           "C2": ["c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C1": ["c1", "c2"],
           "C2": ["c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("s1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("a1", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("a1", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("a1", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("a1", "הָאַפְּסִידִים", "technical loanword (apsides)", "ha-apsidim"),
    ("a1", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("a1", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("a2", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("a2", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("a3", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("a3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("a3", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("a3", "הָאַפְּסִידִים", "technical loanword (apsides)", "ha-apsidim"),
    ("a4", "שָׁלֵם", "homograph: shalem (whole) vs shilem (paid)", "shalem"),
    ("a5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a5", "שֶׁהַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "she-ha-pkhisut"),
    ("a5", "מְשַׁנָּה", "gender homograph: meshana (she changes) vs meshane / mishna", "meshana"),
    ("a5", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("a5", "וְאוֹמֶגָה", "Greek letter name", "ve-omega"),
    ("a5", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("b1", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("b2", "וְהַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ve-ha-perige'a"),
    ("b2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("b3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b3", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("b3", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("b3", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("b4", "נָסוֹג", "technical term: nasog (retrograde)", "nasog"),
    ("b4", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("b5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b5", "וְהָאֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ve-ha-ektsentriyut"),
    ("b5", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("b5", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c1", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (he counted)", "sefer"),
    ("c2", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("c2", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("c2", "מְשַׁנֶּה", "homograph: meshane (changes, verb) vs mishna / mishne", "meshane"),
    ("c3", "מְשַׁנֶּה", "homograph: meshane (changes, verb) vs mishna / mishne", "meshane"),
    ("c4", "מַטִּים", "homograph: matim (tilt, verb) vs metim (the dead)", "matim"),
    ("c4", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c4", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("c5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("d1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("d3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("d3", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("d4", "וְהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ve-ha-grar"),
    ("d4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("d5", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("d5", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("e1", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e1", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("e1", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("e1", "אוֹמֶגָה", "Greek letter name", "omega"),
    ("e1", "וְאוֹמֶגָה", "Greek letter name", "ve-omega"),
    ("e2", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("e2", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e2", "אֶקְסְצֶנְטְרִיּוּת", "technical loanword (eccentricity)", "ektsentriyut"),
    ("e3", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e3", "וְהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ve-ha-grar"),
    ("e3", "הַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ha-pkhisut"),
    ("e3", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e4", "מְסוֹבְבִים", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevim"),
    ("e4", "וּמַטִּים", "homograph: matim (tilt, plural) vs metim (dead)", "u-matim"),
    ("e4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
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
