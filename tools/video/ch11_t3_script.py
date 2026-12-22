"""Apollo chapter 11, topic 3 summary video, "Error sources and geometry" (2026-12-22): the narration, one row per change
on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can
watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch11_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/t3.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 3 of the chapter (content/topic-03.html; sims/topic-03.js; fact log plan/01-sources.md): a phone in
open sky is good to about 5 m, between buildings the dot jumps to the next street; errors from the path and from the
layout. Orbit and clock forecast (GPS commits to at most 2 m range error, 95% of the time); ionosphere from about 60 km
to over 1,000 km, up to tens of meters, the largest error in a simple receiver; troposphere about 2.3 m overhead,
several times that near the horizon, mostly dry air so a model removes most; multipath; receiver noise; a low satellite
suffers more. Independent errors add as the root of the sum of squares (UERE); worked example from the topic's error
budget simulation, a satellite 45 degrees up, single frequency: orbit 1.0, ionosphere 3.37, troposphere 0.42,
multipath 0.88, noise 0.3, so UERE = sqrt(13.4) = 3.66 m, about 3.7; dual frequency: about 1.6 m. Clouds and rain hardly
matter (a 19 cm wave). Ionospheric delay goes as 1/f^2: L5 at 1,176 MHz is delayed 1.8 times L1 at 1,575 MHz (1.79);
the broadcast model removes about half; dual frequency removes more than 99.9% at the price of more receiver noise.
Multipath: a hidden satellite seen only by its reflection; a wall 20 m away and a satellite 30 degrees up give more than
30 m (34.6 m computed). Geometry: each distance is a band; perpendicular directions give a small square, nearly the
same direction stretches it to tens of meters though each errs by 5 m; geometry magnifies errors. DOP: position error
is about DOP x UERE; from directions only, known in advance; HDOP, VDOP, PDOP; worked example from the DOP simulation
(UERE 4 m): spread HDOP 1.11, about 4.4 m; bunched HDOP 14.85, about 60 m; narrow street: large error across the street;
vertical usually worse (no satellites below). The quiz's own numbers (UERE 3.5 and HDOP 1.5, 3 m and PDOP 6, and its
budget) are left out so the video does not give its answers away.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic three: why does a phone's position wander by meters?",
         he="סיכום קצר של הנושא השלישי: למה המיקום בטלפון זז במטרים, וליד בניינים בעשרות מטרים?",
         hold=0.3),
    # ---- A · What happens to the signal on the way
    dict(id="a1", en="In open sky a phone is good to about five meters; between buildings the dot jumps streets. The meters come from the signal's path and the satellites' layout.",
         he="בשמיים פתוחים טלפון יודע את מקומו בתוך כ-5 מטרים, ובין בניינים הנקודה קופצת לרחוב הסמוך. המטרים באים מהדרך של האות, ומהסידור של הלוויינים.",
         say="בשמיים פתוחים טלפון יודע את מקומו בתוך כחמישה מטרים, ובין בניינים הנקודה קופצת לרחוב הסמוך. המטרים באים מהדרך של האות, ומהסידור של הלוויינים.",
         cues=dict(en=["five", "jumps", "path", "layout"], he=["כחמישה", "קופצת", "מהדרך", "ומהסידור"]), hold=0.3),
    dict(id="a2", en="Top to bottom: the orbit and clock forecast errs a little, up to two meters.",
         he="מלמעלה למטה: תחזית המסלול והשעון טועה מעט, עד 2 מטרים לפי ההתחייבות של GPS.",
         say="מלמעלה למטה: תחזית המסלול והשעון טועה מעט, עד שני מטרים לפי ההתחייבות של ג׳י פי אס.",
         cues=dict(en=["forecast", "two"], he=["תחזית", "שני"])),
    dict(id="a3", en="The ionosphere, sixty to over a thousand kilometers up, delays the signal by up to tens of meters: the biggest error in a simple receiver.",
         he="היונוספרה, מכ-60 ועד מעל 1,000 ק״מ, מעכבת את האות בעד עשרות מטרים: השגיאה הגדולה במקלט פשוט.",
         say="הַיּוֹנוֹסְפֵרָה, מכשישים ועד מעל אלף קילומטר, מעכבת את האות בעד עשרות מטרים: השגיאה הגדולה בְּמַקְלֵט פשוט.",
         cues=dict(en=["ionosphere", "tens", "biggest"], he=["היונוספרה", "עשרות", "הגדולה"])),
    dict(id="a4", en="The troposphere adds about two point three meters overhead, more at the horizon, but a model removes most.",
         he="הטרופוספרה מוסיפה כ-2.3 מטרים מעל הראש, ופי כמה באופק, אבל מודל מוריד את רובה.",
         say="הַטְּרוֹפּוֹסְפֵרָה מוסיפה כשתיים נקודה שלוש מטרים מעל הראש, ופי כמה באופק, אבל מודל מוריד את רובה.",
         cues=dict(en=["troposphere", "horizon", "model"], he=["הטרופוספרה", "באופק", "מודל"])),
    dict(id="a5", en="Then reflections and receiver noise. Low satellites suffer more: a longer path through the air.",
         he="ואחר כך החזרים ורעש המקלט. לוויין נמוך סובל יותר: האות שלו עושה דרך ארוכה יותר באטמוספרה.",
         say="ואחר כך החזרים ורעש הַמַּקְלֵט. לוויין נמוך סובל יותר: האות שלו עושה דרך ארוכה יותר בָּאַטְמוֹסְפֵרָה.",
         cues=dict(en=["reflections", "noise", "Low"], he=["החזרים", "ורעש", "נמוך"])),
    dict(id="a6", en="Independent errors add like the sides of a right triangle: the root of the sum of squares, each sigma one error in meters.",
         he="השגיאות בלתי תלויות, ולכן מצרפים אותן כמו צלעות של משולש ישר זווית: שורש סכום הריבועים, כשכל סיגמה היא שגיאה אחת במטרים.",
         cues=dict(en=["Independent", "triangle", "sigma"], he=["תלויות", "משולש", "סיגמה"])),
    dict(id="a7", en="Example: a satellite forty-five degrees up, one frequency. A meter of orbit, three point four of ionosphere, under a meter for the rest. Together, about three point seven.",
         he="דוגמה: לוויין 45 מעלות מעל האופק, מקלט חד-תדר. מטר של מסלול, 3.4 של יונוספרה, ופחות ממטר לכל השאר. יחד, כ-3.7 מטרים.",
         say="דוגמה: לוויין ארבעים וחמש מעלות מעל האופק, מַקְלֵט חד-תדר. מטר של מסלול, שלוש נקודה ארבע של יוֹנוֹסְפֵרָה, ופחות ממטר לכל השאר. יחד, כשלוש נקודה שבע מטרים.",
         cues=dict(en=["forty-five", "ionosphere", "Together"], he=["ארבעים", "יונוספרה", "יחד"])),
    dict(id="a8", en="Clouds and rain hardly matter: a nineteen-centimeter wave goes right through them.",
         he="עננים וגשם כמעט לא משפיעים: גל של 19 ס״מ עובר אותם בלי קושי.",
         say="עננים וגשם כמעט לא משפיעים: גל של תשעה עשר סנטימטר עובר אותם בלי קושי.",
         cues=dict(en=["Clouds", "nineteen-centimeter"], he=["עננים", "תשעה"]), hold=0.4),
    # ---- B · The ionosphere and two frequencies
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The ionosphere has a weakness: its delay goes as one over the frequency squared.",
         he="ליונוספרה יש חולשה: ההשהיה שלה תלויה בתדר, כאחת חלקי ריבוע התדר.",
         say="לַיּוֹנוֹסְפֵרָה יש חולשה: ההשהיה שלה תלויה בתדר, כאחת חלקי ריבוע התדר.",
         cues=dict(en=["weakness", "squared"], he=["חולשה", "ריבוע"])),
    dict(id="b2", en="So the L-five signal, at a lower frequency, is delayed one point eight times as much as L-one.",
         he="לכן האות L5, בתדר נמוך יותר, מתעכב פי 1.8 מהאות L1.",
         say="לכן האות אֶל חמש, בתדר נמוך יותר, מתעכב פי אחת נקודה שמונה מהאות אֶל אחת.",
         cues=dict(en=["L-five", "delayed", "L-one"], he=["אל", "מתעכב", "אל"])),
    dict(id="b3", en="A single-frequency receiver uses a model from the navigation message, which removes about half.",
         he="מקלט חד-תדר נעזר במודל מהודעת הניווט, שמוריד כמחצית מהשגיאה.",
         say="מַקְלֵט חד-תדר נעזר במודל מהודעת הניווט, שמוריד כמחצית מהשגיאה.",
         cues=dict(en=["single-frequency", "half"], he=["חד-תדר", "כמחצית"])),
    dict(id="b4", en="A dual-frequency receiver measures on two frequencies. The difference is all ionosphere, so it computes the delay and removes over ninety-nine point nine percent.",
         he="מקלט דו-תדרי מודד בשני תדרים. ההפרש ביניהם כולו יונוספרה, ולכן אפשר לחשב את ההשהיה ולהוריד יותר מ-99.9% ממנה.",
         say="מַקְלֵט דו-תדרי מודד בִּשְׁנֵי תדרים. ההפרש ביניהם כולו יוֹנוֹסְפֵרָה, ולכן אפשר לחשב את ההשהיה ולהוריד יותר מתשעים ותשע נקודה תשע אחוז ממנה.",
         cues=dict(en=["dual-frequency", "difference", "ninety-nine"], he=["דו-תדרי", "ההפרש", "מתשעים"])),
    dict(id="b5", en="The price: a little more noise. In our example, the error drops from three point seven to about one point six meters.",
         he="המחיר: קצת יותר רעש. בדוגמה שלנו השגיאה יורדת מ-3.7 ל-1.6 מטרים בערך.",
         say="המחיר: קצת יותר רעש. בדוגמה שלנו השגיאה יורדת משלוש נקודה שבע לאחת נקודה שש מטרים בערך.",
         cues=dict(en=["price", "three", "one"], he=["המחיר", "משלוש", "לאחת"]), hold=0.4),
    # ---- C · Multipath
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A radio signal bounces off walls, glass and the ground, and takes a longer path. That's multipath.",
         he="אות רדיו מוחזר מקירות, מזכוכית ומהקרקע, ועושה דרך ארוכה יותר. זה ריבוי נתיבים.",
         cues=dict(en=["walls", "longer", "multipath"], he=["מקירות", "ארוכה", "ריבוי"])),
    dict(id="c2", en="If the direct signal arrives too, the harm is small. The hard case is a hidden satellite: only the reflection arrives, and the receiver trusts the long path.",
         he="כשגם האות הישיר מגיע, הנזק קטן. הקשה הוא לוויין מוסתר: רק ההחזר מגיע, והמקלט מודד בביטחון את הדרך הארוכה.",
         say="כשגם האות הישיר מגיע, הנזק קטן. הקשה הוא לוויין מוסתר: רק ההחזר מגיע, וְהַמַּקְלֵט מודד בביטחון את הדרך הארוכה.",
         cues=dict(en=["direct", "hidden", "trusts"], he=["הישיר", "מוסתר", "בביטחון"])),
    dict(id="c3", en="A wall twenty meters away, a satellite thirty degrees up: an error of over thirty meters. That's the jumping blue dot.",
         he="קיר במרחק 20 מטר ולוויין 30 מעלות מעל האופק: שגיאה של יותר מ-30 מטרים. כך קופצת הנקודה הכחולה.",
         say="קיר במרחק עשרים מטר ולוויין שלושים מעלות מעל האופק: שגיאה של יותר משלושים מטרים. כך קופצת הנקודה הכחולה.",
         cues=dict(en=["wall", "error", "jumping"], he=["קיר", "שגיאה", "קופצת"])),
    dict(id="c4", en="And it's the hardest error to correct: it changes when the receiver moves one meter.",
         he="וזו השגיאה הקשה ביותר לתיקון: היא משתנה כשהמקלט זז מטר אחד.",
         say="וזו השגיאה הקשה ביותר לתיקון: היא משתנה כְּשֶׁהַמַּקְלֵט זז מטר אחד.",
         cues=dict(en=["hardest", "moves"], he=["הקשה", "זז"]), hold=0.4),
    # ---- D · Geometry: the crossing angle
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now geometry. The same range error can give a small or large position error, depending on directions.",
         he="ועכשיו הגאומטריה. אותה שגיאת טווח יכולה לתת שגיאת מיקום קטנה או גדולה, לפי הכיוונים ללוויינים.",
         say="ועכשיו הַגֵּאוֹמֶטְרְיָה. אותה שגיאת טווח יכולה לתת שגיאת מיקום קטנה או גדולה, לפי הכיוונים ללוויינים.",
         cues=dict(en=["geometry", "directions"], he=["הגאומטריה", "הכיוונים"])),
    dict(id="d2", en="With an error, each distance is a band, not a line, and the receiver is where the bands cross.",
         he="עם שגיאה, כל מרחק הוא פס ולא קו, והמקלט נמצא בחיתוך הפסים.",
         say="עם שגיאה, כל מרחק הוא פס ולא קו, וְהַמַּקְלֵט נמצא בחיתוך הפסים.",
         cues=dict(en=["band", "cross"], he=["פס", "בחיתוך"])),
    dict(id="d3", en="Perpendicular directions give a small square. Nearly the same direction stretches it over tens of meters, though each errs by only five.",
         he="בכיוונים ניצבים החיתוך הוא ריבוע קטן. בכיוונים כמעט זהים הוא נמתח לעשרות מטרים, אף שכל מדידה טועה רק ב-5.",
         say="בכיוונים ניצבים החיתוך הוא ריבוע קטן. בכיוונים כמעט זהים הוא נמתח לעשרות מטרים, אף שכל מדידה טועה רק בחמישה.",
         cues=dict(en=["Perpendicular", "same", "tens"], he=["ניצבים", "זהים", "לעשרות"])),
    dict(id="d4", en="Geometry doesn't create error. It magnifies the errors already there.",
         he="הגאומטריה לא יוצרת שגיאה. היא מגדילה את השגיאות שכבר קיימות.",
         say="הַגֵּאוֹמֶטְרְיָה לא יוצרת שגיאה. היא מגדילה את השגיאות שכבר קיימות.",
         cues=dict(en=["create", "magnifies"], he=["יוצרת", "מגדילה"]), hold=0.4),
    # ---- E · Dilution of precision (DOP)
    dict(id="T4", dur=0.6),
    dict(id="e1", en="In space it becomes one number, the dilution of precision, DOP. Position error is about DOP times the range error.",
         he="במרחב זה הופך למספר אחד: דילול דיוק, DOP. שגיאת המיקום היא בערך DOP כפול שגיאת הטווח.",
         say="במרחב זה הופך לְמִסְפָּר אחד: דילול דיוק, דּוֹפּ. שגיאת המיקום היא בערך דּוֹפּ כפול שגיאת הטווח.",
         cues=dict(en=["number", "DOP", "times"], he=["למספר", "דופ", "כפול"])),
    dict(id="e2", en="It depends only on the directions, so it's known in advance. HDOP is for the horizontal error, VDOP the vertical, PDOP both.",
         he="הוא תלוי רק בכיוונים ללוויינים, ולכן ידוע מראש. יש HDOP לשגיאה האופקית, VDOP לאנכית ו-PDOP לשתיהן.",
         say="הוא תלוי רק בכיוונים ללוויינים, ולכן ידוע מראש. יש אֵייץ׳ דּוֹפּ לשגיאה האופקית, וִי דּוֹפּ לאנכית וּפִּי דּוֹפּ לשתיהן.",
         cues=dict(en=["directions", "advance", "horizontal"], he=["בכיוונים", "מראש", "האופקית"])),
    dict(id="e3", en="Spread satellites: HDOP near one. With a four-meter range error, about four point four meters on the map.",
         he="לוויינים פזורים: HDOP קרוב ל-1. עם שגיאת טווח של 4 מטרים, כ-4.4 מטרים על המפה.",
         say="לוויינים פזורים: אֵייץ׳ דּוֹפּ קרוב לאחת. עם שגיאת טווח של ארבעה מטרים, כארבע נקודה ארבע מטרים על המפה.",
         cues=dict(en=["Spread", "near", "four-meter"], he=["פזורים", "קרוב", "ארבעה"])),
    dict(id="e4", en="Bunched in one corner of the sky: HDOP near fifteen, about sixty meters, though each satellite is received well.",
         he="מקובצים בפינה אחת של השמיים: HDOP קרוב ל-15, כ-60 מטרים, אף שכל לוויין נקלט היטב.",
         say="מקובצים בפינה אחת של השמיים: אֵייץ׳ דּוֹפּ קרוב לחמש עשרה, כשישים מטרים, אף שכל לוויין נקלט היטב.",
         cues=dict(en=["Bunched", "fifteen", "sixty"], he=["מקובצים", "לחמש", "כשישים"])),
    dict(id="e5", en="In a narrow street only a row along the street is left, and the error across it grows. Height is worse than map position: every satellite is above us.",
         he="ברחוב צר נשארת שורת לוויינים לאורך הרחוב, והשגיאה לרוחבו גדלה. והגובה פחות מדויק מהמפה, כי כל הלוויינים מעלינו.",
         say="ברחוב צר נשארת שורת לוויינים לאורך הרחוב, והשגיאה לרוחבו גדלה. וְהַגּוֹבַהּ פחות מדויק מהמפה, כי כל הלוויינים מעלינו.",
         cues=dict(en=["street", "across", "Height", "above"], he=["ברחוב", "לרוחבו", "והגובה", "מעלינו"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: the signal is delayed in the ionosphere and troposphere, reflected, and noisy. For a simple receiver, the ionosphere dominates.",
         he="שלושה דברים לקחת מהנושא. אחד: האות מתעכב ביונוספרה ובטרופוספרה, מוחזר ונמדד ברעש. במקלט פשוט היונוספרה היא השגיאה הגדולה.",
         say="שלושה דברים לקחת מהנושא. אחד: האות מתעכב בַּיּוֹנוֹסְפֵרָה וּבַטְּרוֹפּוֹסְפֵרָה, מוחזר ונמדד ברעש. בְּמַקְלֵט פשוט הַיּוֹנוֹסְפֵרָה היא השגיאה הגדולה.",
         cues=dict(en=["One", "simple"], he=["אחד", "פשוט"])),
    dict(id="f2", en="Two: a dual-frequency receiver measures the ionosphere and removes it. Multipath is the hardest error.",
         he="שניים: מקלט דו-תדרי מודד את היונוספרה ומבטל אותה. ריבוי נתיבים הוא השגיאה הקשה ביותר.",
         say="שניים: מַקְלֵט דו-תדרי מודד את הַיּוֹנוֹסְפֵרָה ומבטל אותה. ריבוי נתיבים הוא השגיאה הקשה ביותר.",
         cues=dict(en=["Two", "Multipath"], he=["שניים", "ריבוי"])),
    dict(id="f3", en="Three: position error is about DOP times range error. Spread satellites are good, bunched ones bad.",
         he="שלושה: שגיאת המיקום היא בערך DOP כפול שגיאת הטווח. לוויינים פזורים טובים, מקובצים גרועים.",
         say="שלושה: שגיאת המיקום היא בערך דּוֹפּ כפול שגיאת הטווח. לוויינים פזורים טובים, מקובצים גרועים.",
         cues=dict(en=["Three", "DOP", "Spread"], he=["שלושה", "דופ", "פזורים"]), hold=0.5),
    dict(id="f4", en="But a nearby receiver standing at a known spot sees almost the same errors.",
         he="אבל מקלט קרוב, שעומד במקום ידוע, רואה כמעט אותן שגיאות.",
         say="אבל מַקְלֵט קרוב, שעומד במקום ידוע, רואה כמעט אותן שגיאות.",
         cues=dict(en=["known", "same"], he=["ידוע", "אותן"])),
    dict(id="f5", en="Next topic: how such a station cuts the error, how to reach centimeters, and which systems are up there.",
         he="בנושא הבא: איך תחנה כזאת מקטינה את השגיאה, איך מגיעים לסנטימטרים, ואילו מערכות ניווט פועלות.",
         cues=dict(en=["station", "centimeters", "systems"], he=["תחנה", "לסנטימטרים", "מערכות"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a3", "הַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ha-yonosfera"),
    ("a3", "בְּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "be-maklet"),
    ("a4", "הַטְּרוֹפּוֹסְפֵרָה", "technical loanword (troposphere)", "ha-troposfera"),
    ("a5", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("a5", "בָּאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ba-atmosfera"),
    ("a7", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("a7", "יוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "yonosfera"),
    ("b1", "לַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "la-yonosfera"),
    ("b2", "אֶל", "letter name (L, in L1 and L5): el, not al", "el"),
    ("b2", "אֶל", "letter name (L, in L1 and L5): el, not al", "el"),
    ("b3", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b4", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("b4", "בִּשְׁנֵי", "homograph: bi-shne (in two of) vs be-shani", "bi-shne"),
    ("b4", "יוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "yonosfera"),
    ("c2", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("c4", "כְּשֶׁהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ke-she-ha-maklet"),
    ("d1", "הַגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "ha-ge'ometrya"),
    ("d2", "וְהַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ve-ha-maklet"),
    ("d4", "הַגֵּאוֹמֶטְרְיָה", "technical loanword (geometry)", "ha-ge'ometrya"),
    ("e1", "לְמִסְפָּר", "homograph: le-mispar (into a number) vs le-mesaper", "le-mispar"),
    ("e1", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e1", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e2", "אֵייץ׳", "letter name (H in HDOP): eych", "eych"),
    ("e2", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e2", "וִי", "letter name (V in VDOP): vi", "vi"),
    ("e2", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e2", "וּפִּי", "letter name with a prefix (P in PDOP): u-pi, not ufi", "u-pi"),
    ("e2", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e3", "אֵייץ׳", "letter name (H in HDOP): eych", "eych"),
    ("e3", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e4", "אֵייץ׳", "letter name (H in HDOP): eych", "eych"),
    ("e4", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("e5", "וְהַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ve-ha-gova"),
    ("f1", "בַּיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ba-yonosfera"),
    ("f1", "וּבַטְּרוֹפּוֹסְפֵרָה", "technical loanword (troposphere)", "u-va-troposfera"),
    ("f1", "בְּמַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "be-maklet"),
    ("f1", "הַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ha-yonosfera"),
    ("f2", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f2", "הַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ha-yonosfera"),
    ("f3", "דּוֹפּ", "acronym read as a word: DOP (dop)", "dop"),
    ("f4", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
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
