"""Apollo chapter 6, topic 3 summary video, "Coordinate frames" (2026-12-22): the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/t3.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow topic 3 of the chapter: the imaging satellite at 500 km is 6,871 km from the Earth's centre; a point at
(4, 3) becomes (5.0, 0.6) when the axes turn 30 degrees, and (2, 0) when the origin moves; the inertial frame (IF in the
course book, ECI): origin at the Earth's centre, Z to the north pole, X to the vernal equinox, fixed among the stars (the
course book: "fixed relative to the Sun"; the Sun moves through it about a degree a day); ECEF: Z to the pole, X through
the equator at longitude 0 (the Gulf of Guinea), turning with the ground; in six hours the Earth turns 90 degrees, Tel
Aviv moves at 0.39 km/s and the geostationary satellite at 3.07 km/s in the inertial frame, and both stand still in
ECEF; the angle between the two X axes is sidereal time; the orbital frame (RF in the course book, LVLH): origin at the
satellite, Z to the nadir, X forward, Y perpendicular to the plane; it turns once a lap, 3.8 degrees a minute at 500 km
(one turn every 94.5 minutes); X along the velocity only in a circular orbit (the chapter's note on the course book);
the body frame (BF): X out of the sensitive side of the panels, Z along the payload's line of sight (the camera), Y
along the panels; a body tilt of 20 degrees to the right points the camera 183 km to the right of the ground track.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three, in short: where is the satellite? It depends on what you measure from.",
         he="הנושא השלישי, בקיצור: איפה הלוויין? תלוי ביחס למה מודדים.",
         cues=dict(en=["where", "measure"], he=["איפה", "מודדים"]), hold=0.3),
    # ---- A · A frame: an origin and three directions
    dict(id="a1", en="The satellite is five hundred kilometers above Tel Aviv, six thousand eight hundred seventy-one kilometers from the Earth's center, and the target is below, a little to the right.",
         he="הלוויין 500 ק״מ מעל תל אביב, 6,871 ק״מ ממרכז כדור הארץ, והמטרה מתחתיו ומעט ימינה.",
         say="הלוויין חמש מאות קילומטר מעל תל אביב, שישה אלף שמונה מאות שבעים ואחד קילומטר ממרכז כדור הארץ, והמטרה מתחתיו ומעט ימינה.",
         cues=dict(en=["Tel", "center", "right"], he=["תל", "ממרכז", "ימינה"])),
    dict(id="a2", en="Each measures from somewhere else. A frame is an origin and three axes at right angles: X, Y and Z. A place is three numbers.",
         he="כל תיאור מודד מנקודה שונה. מערכת צירים היא ראשית ושלושה צירים ניצבים: X, Y ו-Z. מקום הוא שלושה מספרים.",
         say="כל תיאור מודד מנקודה שונה. מערכת צירים היא ראשית ושלושה צירים ניצבים: איקס, וואי וְזֶד. מקום הוא שלושה מִסְפָּרִים.",
         cues=dict(en=["else", "origin", "X", "three"], he=["שונה", "ראשית", "איקס", "שלושה"])),
    dict(id="a3", en="A point on a page: four and three. Turn the axes thirty degrees: five and zero point six. Move the origin: two and zero. The point never moved.",
         he="נקודה על דף: 4 ו-3. מסובבים את הצירים ב-30 מעלות: 5.0 ו-0.6. מזיזים את הראשית: 2 ו-0. הנקודה לא זזה.",
         say="נקודה על דף: ארבע ושלוש. מסובבים את הצירים בשלושים מעלות: חמש ואפס נקודה שש. מזיזים את הראשית: שתיים ואפס. הנקודה לא זזה.",
         cues=dict(en=["four", "Turn", "Move", "never"], he=["ארבע", "מסובבים", "מזיזים", "לא"])),
    dict(id="a4", en="So numbers without their frame mean nothing. In space there is one more question: what do the axes turn with?",
         he="לכן מספרים בלי המערכת שלהם חסרי משמעות. ובחלל יש עוד שאלה: עם מה הצירים מסתובבים?",
         say="לכן מִסְפָּרִים בלי המערכת שלהם חסרי משמעות. ובחלל יש עוד שאלה: עם מה הצירים מסתובבים?",
         cues=dict(en=["without", "turn"], he=["בלי", "מסתובבים"]), hold=0.4),
    # ---- B · The inertial frame (IF, ECI)
    dict(id="T1", dur=0.6),
    dict(id="b1", en="First, the inertial frame, ECI. Origin at the Earth's center, Z to the north pole, X to the vernal equinox, and Y completing the set.",
         he="המערכת הראשונה: האינרציאלית, ECI. הראשית במרכז כדור הארץ, ציר Z לקוטב הצפוני, ציר X לנקודת האביב, וציר Y משלים.",
         say="המערכת הראשונה: הָאִינֶרְצְיָאלִית, אי סי אַיי. הראשית במרכז כדור הארץ, ציר זֶד לקוטב הצפוני, ציר איקס לנקודת האביב, וציר וואי משלים.",
         cues=dict(en=["inertial", "Origin", "Z", "X", "Y"], he=["האינרציאלית", "הראשית", "זד", "איקס", "וואי"])),
    dict(id="b2", en="The axes don't turn with the Earth. They are fixed among the distant stars, and the Earth spins inside them.",
         he="הצירים לא מסתובבים עם כדור הארץ. הם קבועים ביחס לכוכבים הרחוקים, וכדור הארץ מסתובב בתוכם.",
         cues=dict(en=["don't", "stars", "spins"], he=["לא", "לכוכבים", "מסתובב"])),
    dict(id="b3", en="We have drawn orbits here since chapter one, and the orbital elements are defined here.",
         he="בה ציירנו מסלולים מאז פרק 1, ובה מוגדרים האלמנטים של המסלול.",
         say="בה ציירנו מסלולים מאז פרק אחד, ובה מוגדרים האלמנטים של המסלול.",
         cues=dict(en=["orbits", "elements"], he=["מסלולים", "האלמנטים"])),
    dict(id="b4", en="The course book says fixed to the Sun. In fact, fixed to the stars: the Sun moves through this frame about a degree a day.",
         he="בספר הקורס כתוב שהכיוונים קבועים ביחס לשמש. הם קבועים ביחס לכוכבים: השמש נעה בה כמעלה ביום.",
         say="בְּסֵפֶר הקורס כתוב שהכיוונים קבועים ביחס לשמש. הם קבועים ביחס לכוכבים: השמש נעה בה כְּמַעֲלָה ביום.",
         cues=dict(en=["Sun", "stars", "degree"], he=["לשמש", "לכוכבים", "כמעלה"]), hold=0.4),
    # ---- C · ECEF: the frame that turns with the Earth
    dict(id="T2", dur=0.6),
    dict(id="c1", en="But a city keeps moving through it. So a second frame, ECEF, is fixed to the Earth and turns with it.",
         he="אבל עיר נעה במערכת הזאת כל הזמן. לכן יש מערכת שנייה, ECEF, שקבועה בכדור הארץ ומסתובבת איתו.",
         say="אבל עיר נעה במערכת הזאת כל הזמן. לכן יש מערכת שנייה, אי סי אי אֶף, שקבועה בכדור הארץ ומסתובבת איתו.",
         cues=dict(en=["city", "ECEF", "turns"], he=["עיר", "אי", "ומסתובבת"])),
    dict(id="c2", en="Z to the pole, as before; X through the equator at longitude zero, in the Gulf of Guinea. Every place gets three fixed numbers.",
         he="ציר Z לקוטב, כמו קודם. ציר X עובר בקו המשווה בקו אורך 0, במפרץ גינאה. לכל מקום יש בה שלושה מספרים קבועים.",
         say="ציר זֶד לקוטב, כמו קודם. ציר איקס עובר בקו הַמַּשְׁוֶוה בקו אורך אפס, במפרץ גִּינֵאָה. לכל מקום יש בה שלושה מִסְפָּרִים קבועים.",
         cues=dict(en=["Z", "X", "Guinea", "fixed"], he=["זד", "איקס", "גינאה", "קבועים"])),
    dict(id="c3", en="Watch both for six hours. In the inertial frame the Earth turns ninety degrees, and Tel Aviv moves at zero point three nine kilometers a second.",
         he="צופים בשתיהן שש שעות. באינרציאלית כדור הארץ מסתובב 90 מעלות, ותל אביב נעה ב-0.39 ק״מ בשנייה.",
         say="צופים בשתיהן שש שעות. בָּאִינֶרְצְיָאלִית כדור הארץ מסתובב תשעים מעלות, ותל אביב נעה באפס נקודה שלוש תשע קילומטר בשנייה.",
         cues=dict(en=["six", "ninety", "Tel"], he=["שש", "תשעים", "ותל"])),
    dict(id="c4", en="A geostationary satellite flies there at three point zero seven kilometers a second. In ECEF, both are frozen.",
         he="ולוויין גאוסטציונרי טס בה ב-3.07 ק״מ בשנייה. ב-ECEF שניהם קפואים במקום.",
         say="ולוויין גֵּאוֹסְטַצְיוֹנָרִי טס בה בשלוש נקודה אפס שבע קילומטר בשנייה. באי סי אי אֶף שניהם קפואים במקום.",
         cues=dict(en=["geostationary", "ECEF", "frozen"], he=["גאוסטציונרי", "באי", "קפואים"])),
    dict(id="c5", en="So a geostationary satellite does not stand still. It stands still in ECEF.",
         he="לוויין גאוסטציונרי לא עומד. הוא עומד ב-ECEF.",
         say="לוויין גֵּאוֹסְטַצְיוֹנָרִי לא עומד. הוא עומד באי סי אי אֶף.",
         cues=dict(en=["not", "ECEF"], he=["לא", "באי"])),
    dict(id="c6", en="And the angle between the two X axes, from the vernal equinox to Greenwich, is sidereal time.",
         he="והזווית בין שני צירי ה-X, מנקודת האביב לגריניץ׳, היא הזמן הכוכבי.",
         say="והזווית בין שני צירי האיקס, מנקודת האביב לִגְרִינִיץ׳, היא הזמן הכוכבי.",
         cues=dict(en=["angle", "vernal", "Greenwich", "sidereal"], he=["והזווית", "האביב", "לגריניץ׳", "הכוכבי"]), hold=0.4),
    # ---- D · The orbital frame (RF, LVLH)
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The satellite itself cares about down and forward: that is the orbital frame.",
         he="הלוויין עצמו צריך לדעת איפה למטה ואיפה קדימה. לכך יש את המערכת המסלולית.",
         cues=dict(en=["down", "forward", "orbital"], he=["למטה", "קדימה", "המסלולית"])),
    dict(id="d2", en="Origin at the satellite. Z to the Earth's center: the nadir. X forward, along the motion. Y perpendicular to the orbit plane.",
         he="הראשית בלוויין. ציר Z למרכז כדור הארץ: הנדיר. ציר X קדימה, בכיוון התנועה. ציר Y ניצב למישור המסלול.",
         say="הראשית בלוויין. ציר זֶד למרכז כדור הארץ: הנדיר. ציר איקס קדימה, בכיוון התנועה. ציר וואי ניצב למישור המסלול.",
         cues=dict(en=["Origin", "Z", "X", "Y"], he=["הראשית", "זד", "איקס", "וואי"])),
    dict(id="d3", en="It travels with the satellite and turns as it goes: a quarter lap, ninety degrees; a whole lap, a whole turn. At five hundred kilometers, three point eight degrees a minute.",
         he="המערכת נוסעת עם הלוויין ומסתובבת איתו: רבע הקפה, 90 מעלות. הקפה שלמה, סיבוב שלם. ב-500 ק״מ זה 3.8 מעלות בדקה.",
         say="המערכת נוסעת עם הלוויין ומסתובבת איתו: רבע הַקָּפָה, תשעים מעלות. הַקָּפָה שְׁלֵמָה, סיבוב שָׁלֵם. בחמש מאות קילומטר זה שלוש נקודה שמונה מעלות בדקה.",
         cues=dict(en=["quarter", "whole", "three"], he=["רבע", "הקפה", "שלוש"])),
    dict(id="d4", en="So a satellite whose camera always looks down seems steady. But it turns nonstop: once every ninety-four and a half minutes.",
         he="לכן לוויין שהמצלמה שלו תמיד למטה נראה יציב לגמרי. אבל הוא מסתובב בלי הפסקה: סיבוב כל 94.5 דקות.",
         say="לכן לוויין שהמצלמה שלו תמיד למטה נִרְאֶה יציב לגמרי. אבל הוא מסתובב בלי הפסקה: סיבוב כל תשעים וארבע וחצי דקות.",
         cues=dict(en=["steady", "turns", "ninety-four"], he=["יציב", "מסתובב", "תשעים"])),
    dict(id="d5", en="One caution: X lies along the velocity only in a circular orbit. In an ellipse, Z stays on the nadir and X perpendicular to it.",
         he="זהירות: X בכיוון המהירות רק במסלול מעגלי. באליפסה שומרים את Z על הנדיר, ו-X ניצב לו.",
         say="זהירות: איקס בכיוון המהירות רק במסלול מעגלי. בָּאֶלִיפְּסָה שומרים את זֶד על הנדיר, ואיקס ניצב לו.",
         cues=dict(en=["circular", "ellipse"], he=["מעגלי", "באליפסה"]), hold=0.4),
    # ---- E · The body frame (BF); a frame for every job
    dict(id="T4", dur=0.6),
    dict(id="e1", en="The fourth frame, the body frame, is glued to the satellite's structure.",
         he="המערכת הרביעית, מערכת הגוף, מודבקת למבנה הלוויין.",
         cues=dict(en=["body", "glued"], he=["הגוף", "מודבקת"])),
    dict(id="e2", en="In the course book, X points out of the panels' sensitive side, Z along the payload's line of sight, the camera, and Y along the panels.",
         he="בספר הקורס ציר X יוצא מהצד הרגיש של הפאנלים, Z לאורך קו הראייה של המטען, המצלמה, וציר Y לאורך הפאנלים.",
         say="בְּסֵפֶר הקורס ציר איקס יוצא מהצד הרגיש של הַפָּאנֵלִים, זֶד לאורך קו הראייה של המטען, המצלמה, וציר וואי לאורך הַפָּאנֵלִים.",
         cues=dict(en=["X", "Z", "camera", "Y"], he=["איקס", "זד", "המצלמה", "וואי"])),
    dict(id="e3", en="Every part has fixed numbers in it, from the day it was mounted.",
         he="לכל רכיב יש בה מספרים קבועים, מהיום שבו הורכב.",
         say="לכל רכיב יש בה מִסְפָּרִים קבועים, מהיום שבו הוּרְכַּב.",
         cues=dict(en=["fixed", "mounted"], he=["קבועים", "הורכב"])),
    dict(id="e4", en="Untilted, the two frames on the satellite coincide.",
         he="כשהגוף לא מוטה, שתי המערכות שעל הלוויין מתלכדות.",
         say="כשהגוף לא מוּטֶה, שתי המערכות שעל הלוויין מתלכדות.",
         cues=dict(en=["Untilted", "coincide"], he=["מוטה", "מתלכדות"])),
    dict(id="e5", en="Tilt it twenty degrees right, as in the command: the body frame turns, the orbital frame stays, and the camera looks a hundred eighty-three kilometers right of the track.",
         he="מטים אותו 20 מעלות ימינה, כמו בפקודה. מערכת הגוף מסתובבת, המסלולית נשארת, והמצלמה מביטה 183 ק״מ מימין לעקבה.",
         say="מַטִּים אותו עשרים מעלות ימינה, כמו בפקודה. מערכת הגוף מסתובבת, המסלולית נשארת, והמצלמה מביטה מאה שמונים ושלושה קילומטר מימין לָעִקְבָה.",
         cues=dict(en=["twenty", "turns", "stays", "hundred"], he=["עשרים", "מסתובבת", "נשארת", "מאה"]), hold=0.4),
    dict(id="e6", en="The four frames don't compete. Each holds something still: the orbit in the inertial frame, targets in ECEF, the nadir in the orbital frame, parts in the body frame.",
         he="ארבע המערכות לא מתחרות. כל אחת נבחרה כי משהו עומד בה במקום: המסלול באינרציאלית, המטרות ב-ECEF, הנדיר במסלולית, והרכיבים בגוף.",
         say="ארבע המערכות לא מתחרות. כל אחת נבחרה כי משהו עומד בה במקום: המסלול בָּאִינֶרְצְיָאלִית, המטרות באי סי אי אֶף, הנדיר במסלולית, והרכיבים בגוף.",
         cues=dict(en=["compete", "orbit", "targets", "nadir", "parts"], he=["מתחרות", "המסלול", "המטרות", "הנדיר", "והרכיבים"]), hold=0.4),
    # ---- F · Three takeaways; next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take. One: the same point gets other numbers in each frame, so always name the frame.",
         he="שלושה דברים לקחת. אחד: אותה נקודה מקבלת מספרים אחרים בכל מערכת, ולכן תמיד אומרים באיזו.",
         say="שלושה דברים לקחת. אחד: אותה נקודה מקבלת מִסְפָּרִים אחרים בכל מערכת, ולכן תמיד אומרים באיזו.",
         cues=dict(en=["One", "same", "name"], he=["אחד", "אותה", "באיזו"])),
    dict(id="f2", en="Two: at the Earth's center, the inertial frame is fixed among the stars, ECEF turns with the ground, and the angle between them is sidereal time.",
         he="שניים: במרכז כדור הארץ, האינרציאלית קבועה בין הכוכבים ו-ECEF מסתובבת עם הקרקע. הזווית ביניהן היא הזמן הכוכבי.",
         say="שניים: במרכז כדור הארץ, הָאִינֶרְצְיָאלִית קבועה בין הכוכבים, ואי סי אי אֶף מסתובבת עם הקרקע. הזווית ביניהן היא הזמן הכוכבי.",
         cues=dict(en=["Two", "inertial", "ECEF", "angle"], he=["שניים", "האינרציאלית", "ואי", "הזווית"])),
    dict(id="f3", en="Three: on the satellite, the orbital frame turns once a lap, and the body frame is glued to the structure.",
         he="שלושה: על הלוויין, המסלולית מסתובבת פעם בהקפה, ומערכת הגוף צמודה למבנה.",
         say="שלושה: על הלוויין, המסלולית מסתובבת פעם בְּהַקָּפָה, ומערכת הגוף צמודה למבנה.",
         cues=dict(en=["Three", "orbital", "body"], he=["שלושה", "המסלולית", "הגוף"]), hold=0.4),
    dict(id="f4", en="When the satellite tilts its camera, those two frames part. The angle between them is attitude: the next topic.",
         he="כשהלוויין מטה את המצלמה, שתי המערכות שעליו נפרדות. לזווית ביניהן קוראים הכוון, והיא הנושא הבא.",
         say="כשהלוויין מַטֶּה את המצלמה, שתי המערכות שעליו נפרדות. לזווית ביניהן קוראים הֶכְוֵון, והיא הנושא הבא.",
         cues=dict(en=["tilts", "part", "attitude", "next"], he=["מטה", "נפרדות", "הכוון", "הבא"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "c6", "d1", "d2"],
           "D": ["d3", "d4", "d5", "e1", "e2", "e3", "e4"],
           "E": ["e5", "e6", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "c6", "d1", "d2"],
           "D": ["d3", "d4", "d5", "e1", "e2", "e3", "e4"],
           "E": ["e5", "e6", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a2", "וְזֶד", "a Latin letter said by its name; the bare letters can be read zad", "ve-zed"),
    ("a2", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a4", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b1", "הָאִינֶרְצְיָאלִית", "technical loanword (inertial)", "ha-inertsyalit"),
    ("b1", "אַיי", "a Latin letter said by its name", "ai (the letter I)"),
    ("b1", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("b4", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("b4", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("c1", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("c2", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("c2", "הַמַּשְׁוֶוה", "the bare word can be read mishve / hishva: mashve (the equator)", "ha-mashve"),
    ("c2", "גִּינֵאָה", "name: Guinea", "gine'a"),
    ("c2", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("c3", "בָּאִינֶרְצְיָאלִית", "technical loanword (inertial)", "ba-inertsyalit"),
    ("c4", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c4", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("c5", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'o-statsyonari"),
    ("c5", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("c6", "לִגְרִינִיץ׳", "name: Greenwich", "li-grinich"),
    ("d2", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("d3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("d3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("d3", "שְׁלֵמָה", "homograph: shlema (whole, feminine) vs Shlomo (the name)", "shlema"),
    ("d3", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("d4", "נִרְאֶה", "homograph: nir'e (looks; we will see) vs nir'a (was seen)", "nir'e"),
    ("d5", "בָּאֶלִיפְּסָה", "loanword: elipsa (an ellipse)", "ba-elipsa"),
    ("d5", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("e2", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("e2", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("e2", "זֶד", "a Latin letter said by its name; the bare letters can be read zad", "zed (the letter Z)"),
    ("e2", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("e3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("e3", "הוּרְכַּב", "passive form: hurkav (was mounted)", "hurkav"),
    ("e4", "מוּטֶה", "homograph: mute (tilted, masculine) vs mota", "mute"),
    ("e5", "מַטִּים", "homograph: matim (tilt, plural) vs mitot (beds) / metim (the dead)", "matim"),
    ("e5", "לָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city)", "la-ikva"),
    ("e6", "בָּאִינֶרְצְיָאלִית", "technical loanword (inertial)", "ba-inertsyalit"),
    ("e6", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("f1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("f2", "הָאִינֶרְצְיָאלִית", "technical loanword (inertial)", "ha-inertsyalit"),
    ("f2", "אֶף", "a Latin letter said by its name; the bare letters read af (nose; also)", "ef (the letter F)"),
    ("f3", "בְּהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "be-hakafa"),
    ("f4", "מַטֶּה", "homograph: mate (tilts) vs mita (a bed) / mute (tilted)", "mate"),
    ("f4", "הֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "hekhven"),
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
