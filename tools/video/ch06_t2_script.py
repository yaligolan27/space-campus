"""Apollo chapter 6, topic 2 summary video, "The Earth's rotation, the seasons and the vernal equinox" (2026-12-22):
the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/t2.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow topic 2 of the chapter: after one turn of 360 degrees relative to the stars the Earth has moved almost
one degree around the Sun and must turn 0.98 degrees more, which takes 3 min 56 s; sidereal day 23 h 56 min 4 s,
solar day 24 h; 366.24 turns and 365.24 sunrises a year; axial tilt 23.44 degrees, measured from the perpendicular to
the orbit plane (the course book: "relative to the equator"); Tel Aviv: 14.1 h of daylight and a noon Sun 81 degrees
high on 21 June, 9.9 h and 34.5 degrees on 22 December; the Earth is closest to the Sun on 3 January (147.1 million
km against 152.1 million km in July, 3 %); the ecliptic and the celestial equator are tilted 23.44 degrees and cross
along one line; the Sun crosses it on 20 March and 23 September; the vernal equinox is the direction from the Earth's
centre to the Sun at the March equinox (the course book: a line); sidereal time is the angle from the vernal equinox
to the Greenwich meridian: 15.04 degrees an hour, 360.9856 degrees a day; theta = 280.4606 + 360.9856474 D (D days
since J2000, UT1); on 7 December 2027 at 10:30, D = 10,201.9375 and theta = 233.47 degrees; a day later 234.5.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two, in short: what does the Earth turn relative to, and where in the sky is a direction that does not move?",
         he="הנושא השני, בקיצור: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז?",
         cues=dict(en=["turn", "direction"], he=["מסתובב", "כיוון"]), hold=0.3),
    # ---- A · Solar day and sidereal day
    dict(id="a1", en="The Earth makes one full turn, three hundred sixty degrees, and the observer faces the same distant star again. But it is not noon yet.",
         he="כדור הארץ מסתובב סיבוב שלם, 360 מעלות, והצופה שוב מול אותו כוכב רחוק. אבל עדיין לא צהריים.",
         say="כדור הארץ מסתובב סיבוב שָׁלֵם, שלוש מאות ושישים מעלות, והצופה שוב מול אותו כוכב רחוק. אבל עדיין לא צהריים.",
         cues=dict(en=["turn", "star", "noon"], he=["סיבוב", "כוכב", "צהריים"])),
    dict(id="a2", en="Meanwhile it moved almost one degree around the Sun. To get back under the Sun it must turn about one degree more, and that takes almost four minutes.",
         he="בינתיים הוא התקדם כמעט מעלה אחת סביב השמש. כדי לחזור אל מתחת לשמש צריך להסתובב עוד כמעלה, וזה לוקח כמעט ארבע דקות.",
         say="בינתיים הוא התקדם כמעט מַעֲלָה אחת סביב השמש. כדי לחזור אֶל מתחת לשמש צריך להסתובב עוד כְּמַעֲלָה, וזה לוקח כמעט ארבע דקות.",
         cues=dict(en=["degree", "more", "four"], he=["מעלה", "עוד", "ארבע"])),
    dict(id="a3", en="So there are two days. A sidereal day, relative to the stars: twenty-three hours fifty-six minutes. A solar day, noon to noon: twenty-four hours.",
         he="מכאן שתי יממות. יממה כוכבית, ביחס לכוכבים: 23 שעות ו-56 דקות. יממה שמשית, מצהריים עד צהריים: 24 שעות.",
         say="מכאן שתי יממות. יממה כוכבית, ביחס לכוכבים: עשרים ושלוש שעות וחמישים ושש דקות. יממה שמשית, מצהריים עד צהריים: עשרים וארבע שעות.",
         cues=dict(en=["sidereal", "solar"], he=["כוכבית", "שמשית"])),
    dict(id="a4", en="The four minutes add up: in one year the Earth turns three hundred sixty-six times, but the Sun rises only three hundred sixty-five times.",
         he="ארבע הדקות מצטברות: בשנה אחת כדור הארץ מסתובב 366 פעמים, אבל השמש זורחת רק 365 פעמים.",
         say="ארבע הדקות מצטברות: בשנה אחת כדור הארץ מסתובב שלוש מאות שישים ושש פעמים, אבל השמש זורחת רק שלוש מאות שישים וחמש פעמים.",
         cues=dict(en=["year", "sixty-six", "sixty-five"], he=["בשנה", "ושש", "וחמש"]), hold=0.4),
    # ---- B · The tilt of the axis and the seasons
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The rotation axis is tilted twenty-three point four four degrees from the perpendicular to the orbit plane, and keeps its direction in space all year.",
         he="ציר הסיבוב נוטה ב-23.44 מעלות מהאנך למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה.",
         say="ציר הסיבוב נוֹטֶה בעשרים ושלוש נקודה ארבע ארבע מעלות מֵהָאֲנָךְ למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה.",
         cues=dict(en=["tilted", "perpendicular", "keeps"], he=["נוטה", "מהאנך", "ושומר"])),
    dict(id="b2", en="In June the north leans toward the Sun: in Tel Aviv the day lasts fourteen hours, and the noon Sun climbs to eighty-one degrees.",
         he="ביוני הצפון מוטה אל השמש: בתל אביב היום נמשך 14 שעות, והשמש מגיעה בצהריים לגובה 81 מעלות.",
         say="ביוני הצפון מוּטֶה אֶל השמש: בתל אביב היום נמשך ארבע עשרה שעות, והשמש מגיעה בצהריים לגובה שמונים ואחת מעלות.",
         cues=dict(en=["June", "fourteen", "eighty-one"], he=["ביוני", "ארבע", "שמונים"])),
    dict(id="b3", en="In December the north leans away: the day lasts under ten hours, and the Sun reaches only thirty-four and a half degrees.",
         he="בדצמבר הצפון מוטה ממנה: היום נמשך פחות מ-10 שעות, והשמש מגיעה רק ל-34.5 מעלות.",
         say="בדצמבר הצפון מוּטֶה ממנה: היום נמשך פחות מעשר שעות, והשמש מגיעה רק לשלושים וארבע וחצי מעלות.",
         cues=dict(en=["December", "ten", "thirty-four"], he=["בדצמבר", "מעשר", "לשלושים"])),
    dict(id="b4", en="And the distance from the Sun? The Earth is closest in January, when Israel has winter. The seasons come from the tilt, not the distance.",
         he="והמרחק מהשמש? דווקא בינואר כדור הארץ הכי קרוב אליה, ובישראל חורף. העונות נובעות מהנטייה, לא מהמרחק.",
         cues=dict(en=["distance", "January", "tilt"], he=["והמרחק", "בינואר", "מהנטייה"])),
    dict(id="b5", en="Note: the tilt is not measured from the equator, as the course book says. The axis is always perpendicular to the equator.",
         he="שימו לב: הנטייה לא נמדדת ביחס לקו המשווה, כמו שכתוב בספר הקורס. הציר תמיד ניצב למשווה.",
         say="שִׂימוּ לב: הנטייה לא נמדדת ביחס לקו הַמַּשְׁוֶוה, כמו שכתוב בְּסֵפֶר הקורס. הציר תמיד ניצב לַמַּשְׁוֶוה.",
         cues=dict(en=["equator", "perpendicular"], he=["המשווה", "ניצב"]), hold=0.4),
    # ---- C · The ecliptic and the vernal equinox
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Seen from the Earth, it is the Sun that moves: about a degree a day against the stars. The path it draws in the sky is the ecliptic plane.",
         he="מכדור הארץ נראה שהשמש היא שנעה: כמעלה ביום על רקע הכוכבים. המסלול שהיא מציירת בשמיים הוא מישור המילקה.",
         say="מכדור הארץ נִרְאֶה שהשמש היא שנעה: כְּמַעֲלָה ביום על רקע הכוכבים. המסלול שהיא מציירת בשמיים הוא מישור הַמִּילְקָה.",
         cues=dict(en=["Sun", "degree", "ecliptic"], he=["שהשמש", "כמעלה", "המילקה"])),
    dict(id="c2", en="The ecliptic and the celestial equator are tilted to each other by the same angle, so they cross along one straight line.",
         he="המילקה והמשווה השמימי נוטים זה מזה באותה זווית, ולכן הם נחתכים בקו ישר אחד.",
         say="הַמִּילְקָה וְהַמַּשְׁוֶוה השמימי נוטים זה מזה באותה זווית, ולכן הם נחתכים בקו ישר אחד.",
         cues=dict(en=["equator", "angle", "line"], he=["והמשווה", "זווית", "בקו"])),
    dict(id="c3", en="The Sun crosses that line twice a year, at the equinoxes: March twentieth and September twenty-third.",
         he="השמש חוצה את הקו הזה פעמיים בשנה, בימי השוויון: ב-20 במרץ וב-23 בספטמבר.",
         say="השמש חוֹצָה את הקו הזה פעמיים בשנה, בימי השוויון: בעשרים בְּמֶרְץ ובעשרים ושלושה בספטמבר.",
         cues=dict(en=["twice", "March", "September"], he=["פעמיים", "במרץ", "בספטמבר"])),
    dict(id="c4", en="The vernal equinox is the direction from the Earth's center to the Sun, at the moment it crosses the equator from south to north, in March.",
         he="נקודת האביב היא הכיוון ממרכז כדור הארץ אל השמש, ברגע שבו היא חוצה את המשווה מדרום לצפון, במרץ.",
         say="נקודת האביב היא הכיוון ממרכז כדור הארץ אֶל השמש, ברגע שבו היא חוֹצָה את הַמַּשְׁוֶוה מדרום לצפון, בְּמֶרְץ.",
         cues=dict(en=["direction", "crosses", "March"], he=["הכיוון", "חוצה", "במרץ"])),
    dict(id="c5", en="It is not a point in space. It is a direction, like north. The course book describes a line, but the line exists for one moment a year, and the direction is always fixed.",
         he="למרות השם, זו לא נקודה בחלל. זה כיוון, כמו צפון. ספר הקורס מתאר קו, אבל הקו קיים רק רגע בשנה, והכיוון קבוע תמיד.",
         say="למרות השם, זו לא נקודה בחלל. זה כיוון, כמו צפון. סֵפֶר הקורס מתאר קו, אבל הקו קיים רק רגע בשנה, והכיוון קבוע תמיד.",
         cues=dict(en=["point", "direction", "line", "fixed"], he=["נקודה", "כיוון", "קו", "קבוע"]), hold=0.4),
    # ---- D · Sidereal time
    dict(id="T3", dur=0.6),
    dict(id="d1", en="It remains to tie this direction to the ground. Sidereal time is the angle from the vernal equinox to the Greenwich meridian.",
         he="נשאר לקשור את הכיוון הזה לקרקע. הזמן הכוכבי הוא הזווית מנקודת האביב אל קו האורך של גריניץ׳.",
         say="נשאר לקשור את הכיוון הזה לקרקע. הזמן הכוכבי הוא הזווית מנקודת האביב אֶל קו האורך של גְּרִינִיץ׳.",
         cues=dict(en=["ground", "angle", "Greenwich"], he=["לקרקע", "הזווית", "גריניץ׳"])),
    dict(id="d2", en="It grows at a steady rate: a little over fifteen degrees an hour, and a full turn plus one degree in twenty-four hours.",
         he="הוא גדל בקצב קבוע: קצת יותר מ-15 מעלות בשעה, וסיבוב שלם ועוד מעלה אחת ב-24 שעות.",
         say="הוא גָּדֵל בקצב קבוע: קצת יותר מחמש עשרה מעלות בשעה, וסיבוב שָׁלֵם ועוד מַעֲלָה אחת בעשרים וארבע שעות.",
         cues=dict(en=["fifteen", "turn", "one"], he=["מחמש", "וסיבוב", "אחת"])),
    dict(id="d3", en="The formula: theta is about two hundred eighty degrees, plus almost three hundred sixty-one degrees for every day since J2000.",
         he="הנוסחה: θ היא כ-280 מעלות, ועוד כמעט 361 מעלות לכל יום שעבר מאז J2000.",
         say="הנוסחה: תֵּטָא היא כמאתיים ושמונים מעלות, ועוד כמעט שלוש מאות שישים ואחת מעלות לכל יום שעבר מאז ג׳יי אלפיים.",
         cues=dict(en=["theta", "plus", "J2000"], he=["תטא", "ועוד", "ג׳יי"])),
    dict(id="d4", en="An example: on December seventh, twenty twenty-seven, at ten thirty UTC, a little over ten thousand days have passed. Remove the whole turns, and two hundred thirty-three and a half degrees remain.",
         he="דוגמה: ב-7 בדצמבר 2027, בשעה 10:30 UTC, עברו קצת יותר מ-10,000 ימים. מורידים סיבובים שלמים, ונשארות 233.5 מעלות.",
         say="דוגמה: בשבעה בדצמבר אלפיים עשרים ושבע, בשעה עשר וחצי יו טי סי, עברו קצת יותר מעשרת אלפים ימים. מורידים סיבובים שלמים, ונשארות מאתיים שלושים ושלוש וחצי מעלות.",
         cues=dict(en=["December", "thousand", "Remove", "remain"], he=["בדצמבר", "מעשרת", "מורידים", "ונשארות"])),
    dict(id="d5", en="And the next day, at the same hour: two hundred thirty-four and a half. One degree more. It is the same degree as the four minutes.",
         he="ולמחרת, באותה שעה: 234.5 מעלות. מעלה אחת יותר. זו אותה מעלה של ארבע הדקות.",
         say="ולמחרת, באותה שעה: מאתיים שלושים וארבע וחצי מעלות. מַעֲלָה אחת יותר. זו אותה מַעֲלָה של ארבע הדקות.",
         cues=dict(en=["next", "One", "four"], he=["ולמחרת", "מעלה", "ארבע"])),
    dict(id="d6", en="Why does a satellite care? Its orbit is described relative to the stars, and its target is on the ground. Sidereal time connects the two.",
         he="למה זה חשוב ללוויין? המסלול שלו מתואר ביחס לכוכבים, והמטרה שלו על הקרקע. הזמן הכוכבי מחבר ביניהם.",
         cues=dict(en=["orbit", "target", "connects"], he=["המסלול", "והמטרה", "מחבר"]), hold=0.4),
    # ---- E · Three takeaways; next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take from this topic. One: a sidereal day is four minutes shorter than a solar day, because the Earth moves on around the Sun meanwhile.",
         he="שלושה דברים לקחת מהנושא. אחד: יממה כוכבית קצרה בארבע דקות מיממה שמשית, כי כדור הארץ מתקדם בינתיים סביב השמש.",
         cues=dict(en=["One", "four", "Sun"], he=["אחד", "בארבע", "השמש"])),
    dict(id="e2", en="Two: the axis is tilted twenty-three point four four degrees and keeps its direction. That makes the seasons, not the distance.",
         he="שניים: הציר נוטה 23.44 מעלות ושומר על כיוונו. מכאן העונות, ולא מהמרחק.",
         say="שניים: הציר נוֹטֶה עשרים ושלוש נקודה ארבע ארבע מעלות ושומר על כיוונו. מכאן העונות, ולא מהמרחק.",
         cues=dict(en=["Two", "seasons"], he=["שניים", "העונות"])),
    dict(id="e3", en="Three: the vernal equinox is a fixed direction among the stars, and sidereal time is the angle from it to the Greenwich meridian.",
         he="שלושה: נקודת האביב היא כיוון קבוע בין הכוכבים, והזמן הכוכבי הוא הזווית ממנה אל קו גריניץ׳.",
         say="שלושה: נקודת האביב היא כיוון קבוע בין הכוכבים, והזמן הכוכבי הוא הזווית ממנה אֶל קו גְּרִינִיץ׳.",
         cues=dict(en=["Three", "angle"], he=["שלושה", "הזווית"]), hold=0.4),
    dict(id="e4", en="We have a clock, and we have a fixed direction in the sky. Now we can answer the question where.",
         he="יש לנו שעון, ויש לנו כיוון קבוע בשמיים. עכשיו אפשר לענות על השאלה איפה.",
         cues=dict(en=["clock", "direction", "where"], he=["שעון", "כיוון", "איפה"])),
    dict(id="e5", en="Next topic: four sets of axes. The same satellite stands still in one, and flies at enormous speed in another.",
         he="בנושא הבא: ארבע מערכות צירים. אותו לוויין עומד במקום באחת, וטס במהירות עצומה באחרת.",
         cues=dict(en=["four", "still", "flies"], he=["ארבע", "עומד", "וטס"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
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
    ("a1", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("a2", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("a2", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("a2", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("b1", "נוֹטֶה", "gender homograph: note (is tilted, masculine) vs nota", "note"),
    ("b1", "מֵהָאֲנָךְ", "rare word: anakh (a vertical line, a perpendicular)", "me-ha-anakh"),
    ("b2", "מוּטֶה", "homograph: mute (tilted, masculine) vs mota", "mute"),
    ("b2", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("b3", "מוּטֶה", "homograph: mute (tilted, masculine) vs mota", "mute"),
    ("b5", "שִׂימוּ", "imperative simu (with sin): simu lev (note)", "simu"),
    ("b5", "הַמַּשְׁוֶוה", "the bare word can be read mishve / hishva: mashve (the equator)", "ha-mashve"),
    ("b5", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("b5", "לַמַּשְׁוֶוה", "the bare word can be read mishve / hishva: mashve (the equator)", "la-mashve"),
    ("c1", "נִרְאֶה", "homograph: nir'e (looks; we will see) vs nir'a (was seen)", "nir'e"),
    ("c1", "כְּמַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ke-ma'ala"),
    ("c1", "הַמִּילְקָה", "rare word: milka (the ecliptic)", "ha-milka"),
    ("c2", "הַמִּילְקָה", "rare word: milka (the ecliptic)", "ha-milka"),
    ("c2", "וְהַמַּשְׁוֶוה", "the bare word can be read mishve / hishva: mashve (the equator)", "ve-ha-mashve"),
    ("c3", "חוֹצָה", "gender homograph: chotsa (crosses, feminine) vs chotse", "chotsa"),
    ("c3", "בְּמֶרְץ", "homograph: be-merts (in March) vs be-merets (vigorously)", "be-merts"),
    ("c4", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("c4", "חוֹצָה", "gender homograph: chotsa (crosses, feminine) vs chotse", "chotsa"),
    ("c4", "הַמַּשְׁוֶוה", "the bare word can be read mishve / hishva: mashve (the equator)", "ha-mashve"),
    ("c4", "בְּמֶרְץ", "homograph: be-merts (in March) vs be-merets (vigorously)", "be-merts"),
    ("c5", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "sefer"),
    ("d1", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("d1", "גְּרִינִיץ׳", "name: Greenwich", "grinich"),
    ("d2", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("d2", "שָׁלֵם", "homograph: shalem (whole) vs shilem (he paid)", "shalem"),
    ("d2", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("d3", "תֵּטָא", "name of a Greek letter", "teta"),
    ("d5", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("d5", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("e2", "נוֹטֶה", "gender homograph: note (is tilted, masculine) vs nota", "note"),
    ("e3", "אֶל", "homograph: el (to; also the name of the letter L) vs al (do not)", "el"),
    ("e3", "גְּרִינִיץ׳", "name: Greenwich", "grinich"),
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
