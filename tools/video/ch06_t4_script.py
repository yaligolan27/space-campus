"""Apollo chapter 6, topic 4 summary video, "Attitude: Euler angles, sensors and actuators" (2026-12-22): the narration,
one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/t4.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow topic 4 of the chapter: attitude is the body frame relative to the orbital frame; Euler angles roll (about
X), pitch (about Y), yaw (about Z); all zero = payload at the nadir, panels forward; roll -20 degrees = 183 km to the
right of the track; pitch 30 degrees = a point reached in about 40 s; yaw 90 degrees leaves the camera on the nadir and
turns the panels sideways; the same two 90-degree turns in opposite order end 120 degrees apart (10 degrees: 1.7; 5
degrees: under half a degree); the agreed order is yaw, pitch, roll; no sensor measures attitude directly, a Sun sensor
is blind to a turn about the Sun line, two directions are needed; from 500 km one arcsecond is 2.4 m: star tracker 8
arcseconds = 19 m, Sun sensor 0.1 degree = 870 m, magnetometer 1 degree = 8.7 km; a gyroscope drifting 0.15 degree an
hour, fixed once a lap, reaches 0.24 degree = 2.1 km; fixed every 5 minutes, under 130 m; L = I times omega; a wheel at
3,000 rpm turns the satellite the other way at 3 degrees a second (inertia ratio 6,000); Hubble: four 45 kg wheels turn
11 tonnes; three wheels plus a spare; a steady 100 millionths of a newton metre saturates the wheel in 17.5 hours, about
11 laps; dumping by magnetorquer (electricity only, weak, low orbits) or thruster (fuel, any orbit); the loop runs several
times a second. The chapter's note on the course book ("very heavy wheels") is followed: the wheel need not be heavy.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four, in short: how does a satellite know where it faces, and how does it turn with nothing to hold on to?",
         he="הנושא הרביעי, בקיצור: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי במה להיאחז?",
         say="הנושא הרביעי, בקיצור: איך הלוויין יודע לאן הוא פּוֹנֶה, ואיך הוא מסתובב בלי בַּמֶּה להיאחז?",
         cues=dict(en=["know", "turn"], he=["יודע", "מסתובב"]), hold=0.3),
    # ---- A · Euler angles: roll, pitch, yaw
    dict(id="a1", en="Attitude is the body frame relative to the orbital frame. Not a place: at the same point, a satellite can face any way.",
         he="הכוון הוא המצב של מערכת הגוף ביחס למסלולית. הוא לא מקום: באותה נקודה הלוויין יכול לפנות לכל כיוון.",
         say="הֶכְוֶון הוא המצב של מערכת הגוף ביחס למסלולית. הוא לא מקום: באותה נקודה הלוויין יכול לפנות לכל כיוון.",
         cues=dict(en=["Attitude", "Not", "any"], he=["הכוון", "מקום", "לכל"])),
    dict(id="a2", en="Three Euler angles describe it: roll about X, pitch about Y, yaw about Z.",
         he="מתארים אותו בשלוש זוויות אוילר: גלגול סביב X, עלרוד סביב Y, וסבסוב סביב Z.",
         say="מתארים אותו בשלוש זוויות אוֹילֶר: גלגול סביב איקס, עִלְרוּד סביב וואי, וְסִבְסוּב סביב זֶד.",
         cues=dict(en=["roll", "pitch", "yaw"], he=["גלגול", "עלרוד", "וסבסוב"])),
    dict(id="a3", en="At zero, the frames coincide: camera at the nadir, panels forward.",
         he="כששלושתן אפס, המערכות מתלכדות: המצלמה לנדיר, והפאנלים קדימה.",
         say="כששלושתן אפס, המערכות מתלכדות: המצלמה לנדיר, וְהַפָּאנֵלִים קדימה.",
         cues=dict(en=["zero", "nadir", "panels"], he=["אפס", "לנדיר", "והפאנלים"])),
    dict(id="a4", en="A roll of minus twenty degrees tilts the camera a hundred eighty-three kilometers right. A pitch of thirty tilts it forward, about forty seconds ahead.",
         he="גלגול של מינוס 20 מעלות מטה את המצלמה 183 ק״מ ימינה. עלרוד של 30 מעלות מטה אותה קדימה, לנקודה שהלוויין יגיע אליה בעוד כ-40 שניות.",
         say="גלגול של מינוס עשרים מעלות מַטֶּה את המצלמה מאה שמונים ושלושה קילומטר ימינה. עִלְרוּד של שלושים מעלות מַטֶּה אותה קדימה, לנקודה שהלוויין יגיע אליה בעוד כארבעים שניות.",
         cues=dict(en=["roll", "pitch", "forty"], he=["גלגול", "עלרוד", "כארבעים"])),
    dict(id="a5", en="And a yaw of ninety? The camera spins about its own line of sight and stays on the nadir. Only the panels turn sideways.",
         he="וסבסוב של 90 מעלות? המצלמה מסתובבת סביב קו הראייה שלה, ונשארת על הנדיר. רק הפאנלים פונים הצידה.",
         say="וְסִבְסוּב של תשעים מעלות? המצלמה מסתובבת סביב קו הראייה שלה, ונשארת על הנדיר. רק הַפָּאנֵלִים פּוֹנִים הצידה.",
         cues=dict(en=["yaw", "stays", "panels"], he=["וסבסוב", "ונשארת", "הפאנלים"]), hold=0.4),
    # ---- B · The order of the turns
    dict(id="T1", dur=0.6),
    dict(id="b1", en="But there's a trap. Two identical satellites make the same two ninety-degree turns in opposite order.",
         he="אבל יש מלכודת. שני לוויינים זהים מבצעים אותם שני סיבובים של 90 מעלות, רק בסדר הפוך.",
         say="אבל יש מלכודת. שני לוויינים זהים מבצעים אותם שני סיבובים של תשעים מעלות, רק בסדר הפוך.",
         cues=dict(en=["trap", "same", "opposite"], he=["מלכודת", "אותם", "הפוך"])),
    dict(id="b2", en="They end up a hundred twenty degrees apart. Turns don't add like numbers: order counts.",
         he="הם מסיימים 120 מעלות זה מזה. סיבובים לא מתחברים כמו מספרים: הסדר שלהם קובע.",
         say="הם מסיימים מאה ועשרים מעלות זה מזה. סיבובים לא מתחברים כמו מִסְפָּרִים: הסדר שלהם קובע.",
         cues=dict(en=["hundred", "order"], he=["מאה", "הסדר"])),
    dict(id="b3", en="At ten degrees the gap is one point seven; at five, under half a degree. So the agreed order is yaw, pitch, roll.",
         he="בעשר מעלות ההבדל הוא 1.7, ובחמש פחות מחצי מעלה. לכן מסכימים על סדר: סבסוב, עלרוד, ואז גלגול.",
         say="בעשר מעלות ההבדל הוא אחת נקודה שבע, ובחמש פחות מחצי מַעֲלָה. לכן מסכימים על סדר: סִבְסוּב, עִלְרוּד, ואז גלגול.",
         cues=dict(en=["ten", "five", "yaw"], he=["בעשר", "ובחמש", "סבסוב"]), hold=0.4),
    # ---- C · Attitude sensors
    dict(id="T2", dur=0.6),
    dict(id="c1", en="No instrument measures attitude directly. Sensors measure directions to known things: the Sun, the Earth, the stars.",
         he="אין מכשיר שמודד הכוון ישירות. מודדים כיוון למשהו ידוע: השמש, כדור הארץ, כוכב.",
         say="אין מכשיר שמודד הֶכְוֶון ישירות. מודדים כיוון למשהו ידוע: השמש, כדור הארץ, כוכב.",
         cues=dict(en=["No", "directions", "Sun", "stars"], he=["אין", "מודדים", "השמש", "כוכב"])),
    dict(id="c2", en="A Sun sensor alone won't do: turn the satellite about the Sun line, and it sees no change.",
         he="חיישן שמש לבדו לא מספיק: מסובבים את הלוויין סביב הקו לשמש, והוא לא רואה שינוי.",
         say="חיישן שמש לבדו לא מספיק: מסובבים את הלוויין סביב הקו לשמש, והוא לא רואה שינוי.",
         cues=dict(en=["Sun", "turn", "no"], he=["שמש", "מסובבים", "לא"])),
    dict(id="c3", en="Add a sensor toward the Earth, and the picture is complete. The rule: two different directions.",
         he="חיישן שני, לכיוון כדור הארץ, משלים את התמונה. הכלל: צריך שני כיוונים שונים.",
         say="חיישן שני, לכיוון כדור הארץ, משלים את התמונה. הכלל: צריך שְׁנֵי כיוונים שונים.",
         cues=dict(en=["Earth", "rule", "two"], he=["שני", "הכלל", "שני"])),
    dict(id="c4", en="From five hundred kilometers: a star tracker of eight arcseconds, nineteen meters. A Sun sensor of a tenth of a degree, eight hundred seventy meters. A magnetometer of one degree, eight point seven kilometers.",
         he="מגובה 500 ק״מ, עוקב כוכבים של 8 שניות קשת מכוון ל-19 מטרים. חיישן שמש של עשירית מעלה, 870 מטרים. מגנטומטר של מעלה, 8.7 ק״מ.",
         say="מגובה חמש מאות קילומטר, עוקב כוכבים של שמונה שניות קשת מְכַוֵּון לתשעה עשר מטרים. חיישן שמש של עשירית מַעֲלָה, שמונה מאות ושבעים מטרים. מַגְנֶטוֹמֶטֶר של מַעֲלָה, שמונה נקודה שבע קילומטר.",
         cues=dict(en=["star", "Sun", "magnetometer"], he=["עוקב", "חיישן", "מגנטומטר"])),
    dict(id="c5", en="The gyroscope differs: it doesn't look outside, so it always works, even in shadow. But it measures only turn rate, and its error builds up.",
         he="הג׳ירוסקופ שונה. הוא לא מביט החוצה, ולכן עובד תמיד, גם בצל. אבל הוא מודד רק קצב סיבוב, והשגיאה שלו מצטברת.",
         say="הַג׳ִירוֹסְקוֹפּ שונה. הוא לא מביט החוצה, ולכן עובד תמיד, גם בַּצֵּל. אבל הוא מודד רק קצב סיבוב, והשגיאה שלו מצטברת.",
         cues=dict(en=["gyroscope", "always", "rate", "error"], he=["הג׳ירוסקופ", "תמיד", "קצב", "והשגיאה"])),
    dict(id="c6", en="Drifting zero point one five degrees an hour, fixed once a lap, it misses by two point one kilometers. Fixed every five minutes, under a hundred thirty meters.",
         he="בסחיפה של 0.15 מעלה בשעה ותיקון פעם בהקפה, הטעות מגיעה ל-2.1 ק״מ. בתיקון כל חמש דקות, פחות מ-130 מטרים.",
         say="בסחיפה של אפס נקודה אחת חמש מַעֲלָה בשעה ותיקון פעם בְּהַקָּפָה, הטעות מגיעה לשתיים נקודה אחת קילומטר. בתיקון כל חמש דקות, פחות ממאה ושלושים מטרים.",
         cues=dict(en=["Drifting", "two", "five"], he=["בסחיפה", "לשתיים", "חמש"])),
    dict(id="c7", en="So the gyro gives continuity, and the star tracker resets it whenever it sees the sky.",
         he="לכן הג׳ירוסקופ נותן רצף, ועוקב הכוכבים מאפס את השגיאה שלו בכל פעם שהוא רואה שמיים.",
         say="לכן הַג׳ִירוֹסְקוֹפּ נותן רֶצֶף, ועוקב הכוכבים מְאַפֵּס את השגיאה שלו בכל פעם שהוא רואה שמיים.",
         cues=dict(en=["continuity", "resets"], he=["רצף", "מאפס"]), hold=0.4),
    # ---- D · Reaction wheels
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now, turning. In space there's nothing to push on, but there's a conservation law.",
         he="עכשיו, להסתובב. בחלל אין במה לדחוף, אבל יש חוק שימור.",
         say="עכשיו, להסתובב. בחלל אין בַּמֶּה לדחוף, אבל יש חוק שימור.",
         cues=dict(en=["nothing", "conservation"], he=["אין", "שימור"])),
    dict(id="d2", en="Angular momentum, L, is I times omega: moment of inertia times turn rate. With no outside torque, the total stays fixed.",
         he="תנע זוויתי, L, שווה I כפול אומגה: מומנט ההתמדה כפול קצב הסיבוב. בלי מומנט מבחוץ, הסכום הכולל לא משתנה.",
         say="תֶּנַע זוויתי, אֶל, שווה אַאי כפול אוֹמֶגָה: מומנט ההתמדה כפול קצב הסיבוב. בלי מומנט מבחוץ, הסכום הכולל לא משתנה.",
         cues=dict(en=["L", "I", "omega", "torque"], he=["אל", "אאי", "אומגה", "מבחוץ"])),
    dict(id="d3", en="So put a motorized wheel inside. Spin it to three thousand turns a minute, and the satellite turns the other way, three degrees a second.",
         he="לכן שמים בו גלגל עם מנוע. מאיצים אותו ל-3,000 סיבובים בדקה, והלוויין מסתובב לצד השני, ב-3 מעלות בשנייה.",
         say="לכן שמים בו גַּלְגַּל עם מנוע. מאיצים אותו לשלושת אלפים סיבובים בדקה, והלוויין מסתובב לצד השני, בשלוש מעלות בשנייה.",
         cues=dict(en=["wheel", "three", "other"], he=["גלגל", "לשלושת", "השני"])),
    dict(id="d4", en="Stop the wheel, and the satellite stops at its new angle. No fuel, only electricity.",
         he="בולמים את הגלגל, והלוויין נעצר בזווית החדשה. בלי דלק, רק חשמל.",
         say="בולמים את הַגַּלְגַּל, והלוויין נעצר בזווית החדשה. בלי דלק, רק חשמל.",
         cues=dict(en=["Stop", "fuel"], he=["בולמים", "דלק"])),
    dict(id="d5", en="Why so slow? The satellite's moment of inertia is six thousand times the wheel's. The wheel needn't be heavy: it makes up with speed.",
         he="למה לאט? מומנט ההתמדה של הלוויין גדול פי 6,000. הגלגל לא צריך להיות כבד: הוא מפצה במהירות.",
         say="למה לאט? מומנט ההתמדה של הלוויין גדול פי שישה אלף. הַגַּלְגַּל לא צריך להיות כָּבֵד: הוא מפצה במהירות.",
         cues=dict(en=["slow", "six", "heavy"], he=["לאט", "שישה", "כבד"])),
    dict(id="d6", en="On Hubble, four forty-five-kilogram wheels turn eleven tonnes. One wheel per axis: three, plus usually a spare.",
         he="בטלסקופ האבל ארבעה גלגלים של 45 ק״ג מסובבים 11 טון. גלגל לכל ציר: שלושה, ולרוב גם רזרבי.",
         say="בטלסקופ הָאבֶּל ארבעה גַּלְגַּלִּים של ארבעים וחמישה קילוגרם מסובבים אחד עשר טון. גַּלְגַּל לכל ציר: שלושה, ולרוב גם רזרבי.",
         cues=dict(en=["Hubble", "eleven", "axis"], he=["האבל", "אחד", "לכל"]), hold=0.4),
    # ---- E · Saturation and momentum dumping
    dict(id="T4", dur=0.6),
    dict(id="e1", en="But small, steady outside torques exist: leftover air, sunlight pressure, gravity, the magnetic field.",
         he="אבל מומנט מבחוץ יש, קטן וקבוע: שאריות אוויר, לחץ אור השמש, כוח המשיכה והשדה המגנטי.",
         cues=dict(en=["steady", "air", "sunlight", "magnetic"], he=["וקבוע", "אוויר", "השמש", "המגנטי"])),
    dict(id="e2", en="The wheel absorbs them, spinning faster and faster up to its top speed. Then it loses control: saturation.",
         he="הגלגל סופג אותו ומאיץ עוד ועוד, עד המהירות המרבית. אז הוא מפסיק לשלוט: רוויה.",
         say="הַגַּלְגַּל סופג אותו ומאיץ עוד ועוד, עד המהירות הַמְּרַבִּית. אז הוא מפסיק לשלוט: רְוָוָיָה.",
         cues=dict(en=["absorbs", "top", "saturation"], he=["סופג", "המרבית", "רוויה"])),
    dict(id="e3", en="At a hundred millionths of a newton meter, that takes seventeen and a half hours: about eleven laps.",
         he="בהפרעה של 100 מיליוניות ניוטון·מטר זה קורה אחרי 17.5 שעות, כ-11 הקפות.",
         say="בהפרעה של מאה מיליוניות ניוטון מטר זה קורה אחרי שבע עשרה וחצי שעות, כאחת עשרה הַקָּפוֹת.",
         cues=dict(en=["hundred", "seventeen", "eleven"], he=["מאה", "שבע", "כאחת"])),
    dict(id="e4", en="So the momentum is dumped. A magnetorquer grips the Earth's field for electricity alone, but it is weak: a tool for low orbits.",
         he="לכן פורקים את התנע. מוט מגנטי נאחז בשדה של כדור הארץ ועולה רק חשמל, אבל הוא חלש: כלי למסלולים נמוכים.",
         say="לכן פורקים את הַתֶּנַע. מוט מגנטי נאחז בשדה של כדור הארץ ועולה רק חשמל, אבל הוא חלש: כלי למסלולים נמוכים.",
         cues=dict(en=["dumped", "magnetorquer", "weak"], he=["פורקים", "מגנטי", "חלש"])),
    dict(id="e5", en="A thruster is strong in any orbit, but burns fuel, and fuel sets the lifetime.",
         he="מנוע הכוון חזק בכל מסלול, אבל שורף דלק, והדלק קובע את אורך החיים.",
         say="מנוע הֶכְוֶון חזק בכל מסלול, אבל שורף דלק, והדלק קובע את אורך החיים.",
         cues=dict(en=["thruster", "fuel", "lifetime"], he=["מנוע", "דלק", "החיים"])),
    dict(id="e6", en="The loop: sensors measure, the computer compares, wheels correct, and magnetorquers or thrusters empty them, several times a second.",
         he="וזו הלולאה: חיישנים מודדים, המחשב משווה, הגלגלים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה.",
         say="וזו הלולאה: חיישנים מודדים, המחשב מַשְׁוֶוה, הַגַּלְגַּלִּים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה.",
         cues=dict(en=["sensors", "computer", "wheels", "empty"], he=["חיישנים", "המחשב", "הגלגלים", "מרוקנים"]), hold=0.4),
    # ---- F · Three takeaways; next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take. One: attitude is roll, pitch and yaw, and only in an agreed order.",
         he="שלושה דברים לקחת. אחד: הכוון הוא גלגול, עלרוד וסבסוב, ורק בסדר מוסכם.",
         say="שלושה דברים לקחת. אחד: הֶכְוֶון הוא גלגול, עִלְרוּד וְסִבְסוּב, ורק בסדר מוסכם.",
         cues=dict(en=["One", "roll", "order"], he=["אחד", "גלגול", "בסדר"])),
    dict(id="f2", en="Two: it is measured from two directions at least. The star tracker is precise; the gyroscope fills the gaps.",
         he="שניים: מודדים אותו משני כיוונים לפחות. עוקב הכוכבים מדויק, והג׳ירוסקופ ממלא את הרצף.",
         say="שניים: מודדים אותו מִשְּׁנֵי כיוונים לפחות. עוקב הכוכבים מדויק, וְהַג׳ִירוֹסְקוֹפּ ממלא את הָרֶצֶף.",
         cues=dict(en=["Two", "star", "gyroscope"], he=["שניים", "עוקב", "והג׳ירוסקופ"])),
    dict(id="f3", en="Three: wheels turn the satellite without fuel, up to saturation, and then the momentum is dumped.",
         he="שלושה: גלגלים מסובבים את הלוויין בלי דלק, עד רוויה, ואז פורקים את התנע.",
         say="שלושה: גַּלְגַּלִּים מסובבים את הלוויין בלי דלק, עד רְוָוָיָה, ואז פורקים את הַתֶּנַע.",
         cues=dict(en=["Three", "saturation", "dumped"], he=["שלושה", "רוויה", "פורקים"]), hold=0.4),
    dict(id="f4", en="Now it can face anywhere. But where should it? That almost always depends on one thing: where the Sun is.",
         he="עכשיו הלוויין יכול לפנות לאן שירצה. לאן כדאי לו? זה תלוי כמעט תמיד בדבר אחד: היכן השמש.",
         cues=dict(en=["anywhere", "should", "Sun"], he=["שירצה", "כדאי", "השמש"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "c1", "c2", "c3"],
           "C": ["c4", "c5", "c6", "c7", "d1", "d2"],
           "D": ["d3", "d4", "d5", "d6", "e1", "e2", "e3"],
           "E": ["e4", "e5", "e6", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "c1", "c2", "c3"],
           "C": ["c4", "c5", "c6", "c7", "d1", "d2"],
           "D": ["d3", "d4", "d5", "d6", "e1", "e2", "e3"],
           "E": ["e4", "e5", "e6", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "פּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "pone"),
    ("s1", "בַּמֶּה", "homograph: ba-me (on what) vs bama (a stage)", "ba-me"),
    ("a1", "הֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
    ("a2", "אוֹילֶר", "name: Euler", "oyler"),
    ("a2", "עִלְרוּד", "technical term: ilrud (pitch)", "ilrud"),
    ("a2", "וְסִבְסוּב", "technical term: sivsuv (yaw)", "ve-sivsuv"),
    ("a2", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("a3", "וְהַפָּאנֵלִים", "loanword: panel (a solar panel)", "ve-ha-panelim"),
    ("a4", "מַטֶּה", "homograph: mate (tilts) vs mita (a bed) / mute (tilted)", "mate"),
    ("a4", "עִלְרוּד", "technical term: ilrud (pitch)", "ilrud"),
    ("a4", "מַטֶּה", "homograph: mate (tilts) vs mita (a bed) / mute (tilted)", "mate"),
    ("a5", "וְסִבְסוּב", "technical term: sivsuv (yaw)", "ve-sivsuv"),
    ("a5", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("a5", "פּוֹנִים", "homograph: ponim (face, verb, plural) vs panim (a face)", "ponim"),
    ("b2", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b3", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("b3", "סִבְסוּב", "technical term: sivsuv (yaw)", "sivsuv"),
    ("b3", "עִלְרוּד", "technical term: ilrud (pitch)", "ilrud"),
    ("c1", "הֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
    ("c3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("c4", "מְכַוֵּון", "homograph: mekhaven (aims) vs mekhuvan (aimed)", "mekhaven"),
    ("c4", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("c4", "מַגְנֶטוֹמֶטֶר", "technical loanword (magnetometer)", "magnetometer"),
    ("c4", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("c5", "הַג׳ִירוֹסְקוֹפּ", "loanword: jiroskop (a gyroscope)", "ha-jiroskop"),
    ("c6", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("c6", "בְּהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "be-hakafa"),
    ("c7", "הַג׳ִירוֹסְקוֹפּ", "loanword: jiroskop (a gyroscope)", "ha-jiroskop"),
    ("c7", "רֶצֶף", "homograph: retsef (continuity) vs ritsef (paved)", "retsef"),
    ("c7", "מְאַפֵּס", "homograph: me'apes (resets) vs me-efes (than zero)", "me'apes"),
    ("d1", "בַּמֶּה", "homograph: ba-me (on what) vs bama (a stage)", "ba-me"),
    ("d2", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("d2", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("d2", "אוֹמֶגָה", "name of a Greek letter", "omega"),
    ("d3", "גַּלְגַּל", "homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll)", "galgal"),
    ("d4", "הַגַּלְגַּל", "homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll)", "ha-galgal"),
    ("d5", "הַגַּלְגַּל", "homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll)", "ha-galgal"),
    ("d5", "כָּבֵד", "homograph: kaved (heavy) vs kibed (honored)", "kaved"),
    ("d6", "גַּלְגַּלִּים", "homograph: galgalim (wheels) vs gilgulim (rolls, incarnations)", "galgalim"),
    ("d6", "גַּלְגַּל", "homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll)", "galgal"),
    ("e2", "הַגַּלְגַּל", "homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll)", "ha-galgal"),
    ("e2", "רְוָוָיָה", "rare word: revaya (saturation); the bare letters can be read ravuy", "revaya"),
    ("e3", "הַקָּפוֹת", "the bare word can be read hekefot: hakafot (laps, orbits)", "hakafot"),
    ("e5", "הֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
    ("e6", "מַשְׁוֶוה", "homograph: mashve (compares) vs mushve (compared) / meshave", "mashve"),
    ("e6", "הַגַּלְגַּלִּים", "homograph: galgalim (wheels) vs gilgulim (rolls, incarnations)", "ha-galgalim"),
    ("f1", "הֶכְוֶון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
    ("f1", "עִלְרוּד", "technical term: ilrud (pitch)", "ilrud"),
    ("f1", "וְסִבְסוּב", "technical term: sivsuv (yaw)", "ve-sivsuv"),
    ("f2", "מִשְּׁנֵי", "homograph: mi-shnei (from two of) vs mi-sheni (from the second)", "mi-shnei"),
    ("f2", "וְהַג׳ִירוֹסְקוֹפּ", "loanword: jiroskop (a gyroscope)", "ve-ha-jiroskop"),
    ("f2", "הָרֶצֶף", "homograph: retsef (continuity) vs ritsef (paved)", "ha-retsef"),
    ("f3", "גַּלְגַּלִּים", "homograph: galgalim (wheels) vs gilgulim (rolls, incarnations)", "galgalim"),
    ("f3", "רְוָוָיָה", "rare word: revaya (saturation); the bare letters can be read ravuy", "revaya"),
    ("c5", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("d2", "תֶּנַע", "homograph: tena (momentum) vs tana", "tena"),
    ("e2", "הַמְּרַבִּית", "homograph: merabit (maximal) vs marbit (most of)", "ha-merabit"),
    ("f3", "הַתֶּנַע", "homograph: tena (momentum) vs tana", "ha-tena"),
    ("d6", "הָאבֶּל", "name: Hubble", "habel"),
    ("e4", "הַתֶּנַע", "homograph: tena (momentum) vs tana", "ha-tena"),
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
