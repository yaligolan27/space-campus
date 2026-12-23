"""Apollo chapter 7, topic 3 summary video, "Micrometeoroids and space debris" (2026-12-22): the narration, one row per
change on screen.

The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: every sub-topic in the topic's order, the key numbers, the
formulas, a worked example, the misconception, the takeaways; never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/t3.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 3 of the chapter (content/topic-03.html; fact log plan/01-sources.md f27 to f41): meteoroids
pass at 11 to 72 km/s; debris stays in orbit; low-orbit speed about 7.7 km/s, a head-on hit 15 km/s, a typical hit
about 10 km/s (ten times a rifle bullet); E = 1/2 m v^2; an aluminum ball 1 cm across weighs 1.4 g and carries 71 kJ
at 10 km/s, like a 1.4-ton car at 36 km/h; a 10 cm lump shatters a satellite; ESA count for November 2026: about
19,800 satellites in orbit, about 15,700 working, about 47,500 tracked objects, more than 660 break-up events; tracking
from about 10 cm up; about 68 thousand objects above 10 cm, about 1.5 million between 1 and 10 cm, about 230 million
between 1 mm and 1 cm; most debris below 2,000 km, densest between 750 and 1,000 km; drag cleans below 600 km within
years, a fragment at 800 km stays for centuries; the collision of 10 February 2009 at 789 km, 11.7 km/s, more than
2,000 catalogued fragments; Kessler and Cour-Palais 1978; in the chapter's toy model the fragments at 800 km double
within 200 years with no launches, and at 550 km they almost vanish; a push of 1 cm/s moves the satellite 2.6 km after
a day (about 3 x dv x t) and 169 m after one lap; the Whipple shield stops grains up to about 1 cm; mitigation: release
no parts, passivate, clear the orbit (25 years before, 5 years now), GEO graveyard orbit about 300 km above.
The two satellites of 2009 (Iridium 33, Cosmos 2251) are named on screen only.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three in short: what else is moving up there, and how dangerous is it?",
         he="סיכום הנושא השלישי: מה עוד נע שם, וכמה זה מסוכן?",
         say="סיכום הנושא השלישי: מה עוד נָע שָׁם, וכמה זה מסוכן?",
         hold=0.3),
    # ---- A · Meteoroids and space debris
    dict(id="a1", en="Two kinds of objects hit satellites. Meteoroids: natural grains from comets and asteroids, at eleven to seventy-two kilometers per second. They pass once.",
         he="שני סוגי עצמים פוגעים בלוויינים. מטאורואידים: גרגרים טבעיים של שביטים ואסטרואידים, במהירות 11 עד 72 ק״מ בשנייה. הם חולפים פעם אחת.",
         say="שְׁנֵי סוגי עֲצָמִים פוגעים בלוויינים. מֵטֵאוֹרוֹאִידִים: גַּרְגְּרִים טבעיים של שביטים ואסטרואידים, במהירות אחד עשר עד שבעים ושניים קילומטר בשנייה. הם חולפים פעם אחת.",
         cues=dict(en=["Meteoroids", "eleven", "pass"], he=["מטאורואידים", "אחד", "חולפים"])),
    dict(id="a2", en="And space debris: dead satellites, rocket stages and, above all, fragments. It stays in orbit, and it keeps growing.",
         he="וזבל חללי, פסולת חלל: לוויינים מתים, שלבי טילים, ובעיקר רסיסים. הוא נשאר במסלול, והכמות שלו גדלה.",
         say="וזבל חללי, פסולת חלל: לוויינים מתים, שלבי טילים, ובעיקר רסיסים. הוא נשאר במסלול, והכמות שלו גְּדֵלָה.",
         cues=dict(en=["debris", "fragments", "stays"], he=["וזבל", "רסיסים", "נשאר"])),
    dict(id="a3", en="In low orbit everything moves at about seven point seven kilometers per second. Head-on, that is fifteen. A typical hit: about ten, ten times a rifle bullet.",
         he="במסלול נמוך כל עצם נע בכ-7.7 ק״מ בשנייה. פגיעה חזיתית: 15. פגיעה טיפוסית: כ-10, מהר פי עשרה מקליע של רובה.",
         say="במסלול נמוך כל עֶצֶם נָע בכשבע נקודה שבע קילומטר בשנייה. פגיעה חזיתית: חמישה עשר. פגיעה טיפוסית: כעשרה, מהר פי עשרה מִקָּלִיעַ של רוֹבֶה.",
         cues=dict(en=["seven", "fifteen", "ten"], he=["בכשבע", "חמישה", "כעשרה"])),
    dict(id="a4", en="And the energy? Half the mass times the speed squared. Ten times the speed, a hundred times the energy.",
         he="והאנרגיה? חצי המסה כפול ריבוע המהירות. מהירות פי עשרה, אנרגיה פי מאה.",
         say="והאנרגיה? חצי הַמַּסָּה כפול ריבוע המהירות. מהירות פי עשרה, אנרגיה פי מאה.",
         cues=dict(en=["Half", "hundred"], he=["חצי", "מאה"])),
    dict(id="a5", en="For example: a one-centimeter aluminum ball weighs one point four grams. At ten kilometers per second it carries seventy-one kilojoules, like a one-point-four-ton car at thirty-six kilometers per hour.",
         he="דוגמה: כדור אלומיניום בקוטר סנטימטר שוקל 1.4 גרם. ב-10 ק״מ בשנייה יש לו 71 קילוג׳אול, כמו מכונית של 1.4 טון ב-36 קמ״ש.",
         say="דוגמה: כדור אלומיניום בקוטר סנטימטר שוקל אחד נקודה ארבע גרם. בעשרה קילומטר בשנייה יש לו שבעים ואחד קִילוֹגָ׳אוּל, כמו מכונית של אחד נקודה ארבע טון בשלושים ושישה קילומטר לשעה.",
         cues=dict(en=["weighs", "seventy-one", "car"], he=["שוקל", "שבעים", "מכונית"])),
    dict(id="a6", en="A one-millimeter grain punctures a thin wall. A ten-centimeter lump shatters a satellite into thousands of fragments. So the tiny ones are dangerous too.",
         he="גרגר של מילימטר מנקב דופן דקה. גוש של 10 ס״מ מפרק לוויין לאלפי רסיסים. כלומר, גם הזעירים מסוכנים.",
         say="גַּרְגֵּר של מילימטר מנקב דופן דקה. גוש של עשרה סנטימטר מפרק לוויין לאלפי רסיסים. כלומר, גם הזעירים מסוכנים.",
         cues=dict(en=["punctures", "shatters", "tiny"], he=["מנקב", "מפרק", "הזעירים"]), hold=0.4),
    # ---- B · How many, and where
    dict(id="T1", dur=0.6),
    dict(id="b1", en="How many? The European Space Agency's count for November twenty twenty-six: about forty-seven thousand five hundred tracked objects.",
         he="כמה יש? לפי סוכנות החלל האירופית, נכון לנובמבר 2026: כ-47,500 עצמים במעקב.",
         say="כמה יש? לפי סוכנות החלל האירופית, נכון לנובמבר אלפיים עשרים ושש: כארבעים ושבעה אלף וחמש מאות עֲצָמִים במעקב.",
         cues=dict(en=["forty-seven"], he=["כארבעים"])),
    dict(id="b2", en="Only some fifteen thousand seven hundred of them are working satellites. Most are fragments of explosions and collisions.",
         he="רק כ-15,700 מהם הם לוויינים פועלים. רובם רסיסים, של התפוצצויות ושל התנגשויות.",
         say="רק כחמישה עשר אלף ושבע מאות מהם הם לוויינים פועלים. רובם רסיסים, של התפוצצויות ושל התנגשויות.",
         cues=dict(en=["fifteen", "fragments"], he=["כחמישה", "רסיסים"])),
    dict(id="b3", en="From the ground we track only objects of about ten centimeters and up: some sixty-eight thousand. We track those, and dodge.",
         he="מהקרקע עוקבים רק אחרי עצמים של כ-10 ס״מ ומעלה. כאלה יש כ-68 אלף: אחריהם עוקבים, ומהם מתחמקים.",
         say="מהקרקע עוקבים רק אחרי עֲצָמִים של כעשרה סנטימטר ומעלה. כאלה יש כשישים ושמונה אלף: אחריהם עוקבים, ומהם מתחמקים.",
         cues=dict(en=["ten", "sixty-eight", "dodge"], he=["כעשרה", "כשישים", "מתחמקים"])),
    dict(id="b4", en="From a millimeter to a centimeter there are about two hundred thirty million. Against those, we shield.",
         he="ממילימטר עד סנטימטר יש כ-230 מיליון. מפניהם ממגנים.",
         say="ממילימטר עד סנטימטר יש כמאתיים ושלושים מיליון. מפניהם מְמַגְּנִים.",
         cues=dict(en=["two", "shield"], he=["כמאתיים", "ממגנים"])),
    dict(id="b5", en="And in between, one to ten centimeters: about one and a half million. Too small to track, too big to shield. This is the most dangerous group.",
         he="ובאמצע, 1 עד 10 ס״מ: כמיליון וחצי. קטנים מכדי לעקוב אחריהם, וגדולים מכדי שמגן יעצור אותם. זו הקבוצה המסוכנת ביותר.",
         say="ובאמצע, סנטימטר עד עשרה סנטימטר: כמיליון וחצי. קטנים מִכְּדֵי לעקוב אחריהם, וגדולים מִכְּדֵי שֶׁמָּגֵן יעצור אותם. זו הקבוצה המסוכנת ביותר.",
         cues=dict(en=["million", "track", "dangerous"], he=["כמיליון", "לעקוב", "המסוכנת"])),
    dict(id="b6", en="Where? Mostly below two thousand kilometers, peaking between seven hundred fifty and a thousand. Below six hundred, drag cleans up within years. At eight hundred, a fragment stays for centuries.",
         he="איפה? בעיקר מתחת ל-2,000 ק״מ, והשיא בין 750 ל-1,000. מתחת ל-600 ק״מ הגרר מנקה בתוך שנים. בגובה 800 ק״מ רסיס נשאר מאות שנים.",
         say="איפה? בעיקר מתחת לאלפיים קילומטר, והשיא בין שבע מאות וחמישים לאלף. מתחת לשש מאות קילומטר הַגְּרָר מנקה בתוך שנים. בגובה שמונה מאות קילומטר רסיס נשאר מאות שנים.",
         cues=dict(en=["two", "six", "eight"], he=["לאלפיים", "לשש", "שמונה"]), hold=0.4),
    # ---- C · The Kessler syndrome
    dict(id="T2", dur=0.6),
    dict(id="c1", en="In February two thousand nine, at seven hundred eighty-nine kilometers, a working satellite hit a dead one. More than two thousand fragments joined the catalog.",
         he="בפברואר 2009, בגובה 789 ק״מ, לוויין תקשורת פעיל התנגש בלוויין שיצא משימוש. לקטלוג נוספו יותר מ-2,000 רסיסים.",
         say="בפברואר אלפיים ותשע, בגובה שבע מאות שמונים ותשעה קילומטר, לוויין תקשורת פעיל התנגש בלוויין שיצא משימוש. לקטלוג נוספו יותר מאלפיים רסיסים.",
         cues=dict(en=["hit", "two"], he=["התנגש", "מאלפיים"])),
    dict(id="c2", en="In nineteen seventy-eight Donald Kessler and a colleague warned of a process that feeds itself: collisions make fragments, and fragments make more collisions. This is the Kessler syndrome.",
         he="כבר ב-1978 הזהירו דונלד קסלר ועמיתו מתהליך שמזין את עצמו: התנגשויות יוצרות רסיסים, ורסיסים יוצרים התנגשויות. זו תסמונת קסלר.",
         say="כבר באלף תשע מאות שבעים ושמונה הזהירו דונלד קֶסְלֶר ועמיתו מתהליך שמזין את עצמו: התנגשויות יוצרות רסיסים, ורסיסים יוצרים התנגשויות. זו תסמונת קֶסְלֶר.",
         cues=dict(en=["Kessler", "fragments", "syndrome"], he=["קסלר", "רסיסים", "תסמונת"])),
    dict(id="c3", en="In a simple model at eight hundred kilometers, even if launches stop today, the fragments double within two hundred years. The shell has passed the critical density.",
         he="במודל פשוט, בגובה 800 ק״מ, גם אם מפסיקים לשגר היום, מספר הרסיסים מוכפל בתוך 200 שנה. הקליפה עברה את הצפיפות הקריטית.",
         say="במודל פשוט, בגובה שמונה מאות קילומטר, גם אִם מפסיקים לשגר היום, מִסְפַּר הרסיסים מוכפל בתוך מאתיים שנה. הקליפה עברה את הצפיפות הקריטית.",
         cues=dict(en=["stop", "double", "critical"], he=["מפסיקים", "מוכפל", "הקריטית"])),
    dict(id="c4", en="At five hundred fifty kilometers the fragments almost vanish: drag removes them faster than they form. What matters is not how much we launch, but what is left behind.",
         he="בגובה 550 ק״מ הרסיסים כמעט נעלמים: הגרר מוריד אותם מהר משהם נוצרים. כלומר, קובע לא כמה משגרים, אלא מה נשאר מאחור.",
         say="בגובה חמש מאות וחמישים קילומטר הרסיסים כמעט נעלמים: הַגְּרָר מוריד אותם מהר מִשֶּׁהֵם נוצרים. כלומר, קובע לא כמה מְשַׁגְּרִים, אלא מה נשאר מאחור.",
         cues=dict(en=["vanish", "launch", "left"], he=["נעלמים", "משגרים", "נשאר"]), hold=0.4),
    # ---- D · Avoidance, shielding and mitigation
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Three size groups, three answers. First: avoidance. A push of one centimeter per second, a day ahead, moves the satellite two point six kilometers.",
         he="שלוש קבוצות גודל, שלוש תשובות. הראשונה: התחמקות. דחיפה של סנטימטר בשנייה, יממה לפני המפגש, מזיזה את הלוויין 2.6 ק״מ.",
         say="שלוש קבוצות גודל, שלוש תשובות. הראשונה: התחמקות. דחיפה של סנטימטר בשנייה, יממה לפני המפגש, מזיזה את הלוויין שניים נקודה שש קילומטר.",
         cues=dict(en=["avoidance", "push", "two"], he=["התחמקות", "דחיפה", "שניים"])),
    dict(id="d2", en="The rule: the shift is about three times the speed change times the time. One lap ahead, the same push gives only a hundred sixty-nine meters. Early warning decides, not engine power.",
         he="הכלל: ההזזה היא בערך שלוש פעמים שינוי המהירות כפול הזמן. הקפה אחת לפני המפגש, אותה דחיפה מזיזה רק 169 מטר. קובעת ההתראה המוקדמת, לא מנוע חזק.",
         say="הכלל: ההזזה היא בערך שלוש פעמים שינוי המהירות כפול הזמן. הַקָּפָה אחת לפני המפגש, אותה דחיפה מזיזה רק מאה שישים ותשעה מטר. קובעת ההתראה המוקדמת, לא מנוע חזק.",
         cues=dict(en=["three", "hundred", "warning"], he=["שלוש", "מאה", "ההתראה"])),
    dict(id="d3", en="Second: shielding. A Whipple shield is a thin plate ahead of the wall. The grain vaporizes on it, and the cloud spreads out. That stops grains up to about a centimeter.",
         he="השנייה: מיגון. מגן וויפל הוא לוח דק לפני הדופן. הגרגר מתנדף עליו, והענן מתפזר. כך נעצרים גרגרים של עד סנטימטר בערך.",
         say="השנייה: מיגון. מָגֵן וִויפֶּל הוא לוח דק לפני הדופן. הַגַּרְגֵּר מתנדף עליו, והענן מתפזר. כך נעצרים גַּרְגְּרִים של עד סנטימטר בערך.",
         cues=dict(en=["shielding", "plate", "spreads"], he=["מיגון", "לוח", "מתפזר"])),
    dict(id="d4", en="Third: debris mitigation. Release no parts, empty fuel and batteries at the end of life, and clear the orbit: not within twenty-five years, but within five.",
         he="השלישית: צמצום פסולת. לא משחררים חלקים, מרוקנים דלק וסוללות בסוף החיים, ומפנים את המסלול: לא בתוך 25 שנה, אלא בתוך 5.",
         say="השלישית: צמצום פסולת. לא משחררים חֲלָקִים, מרוקנים דֶּלֶק וסוללות בסוף החיים, וּמְפַנִּים את המסלול: לא בתוך עשרים וחמש שנה, אלא בתוך חמש.",
         cues=dict(en=["mitigation", "empty", "clear", "five"], he=["צמצום", "מרוקנים", "ומפנים", "חמש"])),
    dict(id="d5", en="A geostationary satellite cannot come down. It climbs to a graveyard orbit, about three hundred kilometers higher.",
         he="לוויין גאוסטציונרי אינו יכול לרדת. הוא עולה למסלול קבורה, כ-300 ק״מ מעל.",
         say="לוויין גֵּאוֹסְטַצְיוֹנָרִי אינו יכול לרדת. הוא עוֹלֶה למסלול קבורה, כשלוש מאות קילומטר מעל.",
         cues=dict(en=["climbs", "three"], he=["עולה", "כשלוש"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: debris hits at about ten kilometers per second, and energy grows as the speed squared. A one-centimeter ball hits like a moving car.",
         he="שלושה דברים לקחת מהנושא. אחד: זבל חללי פוגע בכ-10 ק״מ בשנייה, והאנרגיה גדלה כמו ריבוע המהירות. כדור של סנטימטר פוגע כמו מכונית נוסעת.",
         say="שלושה דברים לקחת מהנושא. אחד: זבל חללי פוגע בכעשרה קילומטר בשנייה, והאנרגיה גְּדֵלָה כמו ריבוע המהירות. כדור של סנטימטר פוגע כמו מכונית נוסעת.",
         cues=dict(en=["One", "car"], he=["אחד", "מכונית"])),
    dict(id="e2", en="Two: we dodge the big ones, shield against the small, and have no defense against the middle group: about one and a half million objects of one to ten centimeters.",
         he="שניים: מהגדולים מתחמקים, מפני הקטנים ממגנים, ונגד הקבוצה האמצעית אין הגנה: כמיליון וחצי עצמים בגודל 1 עד 10 ס״מ.",
         say="שניים: מהגדולים מתחמקים, מפני הקטנים מְמַגְּנִים, ונגד הקבוצה האמצעית אין הגנה: כמיליון וחצי עֲצָמִים בגודל סנטימטר עד עשרה סנטימטר.",
         cues=dict(en=["Two", "no"], he=["שניים", "אין"])),
    dict(id="e3", en="Three: the Kessler syndrome. Above a critical density, debris grows by itself. So satellites are emptied at the end of life, and cleared from orbit within a few years.",
         he="שלושה: תסמונת קסלר. מעל צפיפות קריטית הפסולת גדלה מעצמה. לכן מרוקנים לוויינים בסוף חייהם, ומפנים אותם מהמסלול בתוך שנים ספורות.",
         say="שלושה: תסמונת קֶסְלֶר. מעל צפיפות קריטית הפסולת גְּדֵלָה מעצמה. לכן מרוקנים לוויינים בסוף חייהם, וּמְפַנִּים אותם מהמסלול בתוך שנים ספורות.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="e4", en="We went down from lumps to grains. The smallest remain: charged particles that come from the Sun. Next topic: the Sun, and the magnetic field.",
         he="ירדנו מגושים לגרגרים. נשאר הקטן מכולם: חלקיקים טעונים שמגיעים מהשמש. בנושא הבא: השמש, והשדה המגנטי.",
         say="ירדנו מגושים לְגַרְגְּרִים. נשאר הקטן מכולם: חלקיקים טעונים שמגיעים מהשמש. בנושא הבא: השמש, והשדה המגנטי.",
         cues=dict(en=["grains", "Next"], he=["לגרגרים", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4"],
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
    ("c4", "מִשֶּׁהֵם", "read right", "mi-she-hem (than they)"),
    ("b5", "מִכְּדֵי", "read right", "mi-kdei (too ... to)"),
    ("a4", "הַמַּסָּה", "read right", "ha-masa (the mass), not hamasa"),
    ("a3", "נָע", "read right", "na (moves)"),
    ("s1", "נָע", "read right", "na (moves)"),
    ("s1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a1", "עֲצָמִים", "uncommon plural: atsamim (objects)", "atsamim"),
    ("a1", "מֵטֵאוֹרוֹאִידִים", "technical term (meteoroids)", "mete'oro'idim"),
    ("a1", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
    ("a2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("a3", "עֶצֶם", "homograph: etsem (an object) vs atsam (he closed his eyes) / otsem", "etsem"),
    ("a3", "מִקָּלִיעַ", "homograph: kali'a (a bullet) vs kli'a (weaving; a shot at a basket)", "mi-kali'a"),
    ("a3", "רוֹבֶה", "homograph: rove (a rifle) vs ruba (most of it)", "rove"),
    ("a5", "קִילוֹגָ׳אוּל", "unit name (kilojoule)", "kilojaul"),
    ("a6", "גַּרְגֵּר", "homograph: garger (a grain) vs girger (gargled)", "garger"),
    ("b1", "עֲצָמִים", "uncommon plural: atsamim (objects)", "atsamim"),
    ("b3", "עֲצָמִים", "uncommon plural: atsamim (objects)", "atsamim"),
    ("b4", "מְמַגְּנִים", "uncommon verb: memagnim (they shield)", "memagnim"),
    ("b5", "שֶׁמָּגֵן", "homograph: magen (a shield) vs megen (protects)", "she-magen"),
    ("b6", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("c2", "קֶסְלֶר", "name (Kessler)", "kesler"),
    ("c2", "קֶסְלֶר", "name (Kessler)", "kesler"),
    ("c3", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("c3", "מִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells) / mispar", "mispar"),
    ("c4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("c4", "מְשַׁגְּרִים", "homograph: meshagrim (they launch) vs mashgerim (launchers)", "meshagrim"),
    ("d2", "הַקָּפָה", "homograph: hakafa (a lap, an orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("d3", "מָגֵן", "homograph: magen (a shield) vs megen (protects)", "magen"),
    ("d3", "וִויפֶּל", "name (Whipple)", "wipel"),
    ("d3", "הַגַּרְגֵּר", "homograph: garger (a grain) vs girger (gargled)", "ha-garger"),
    ("d3", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
    ("d4", "חֲלָקִים", "homograph: chalakim (parts) vs chalakim (smooth, plural) read alike; pointed to keep the stress and vowels", "chalakim"),
    ("d4", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("d4", "וּמְפַנִּים", "homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside)", "u-mefanim"),
    ("d5", "גֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ge'ostatsyonari"),
    ("d5", "עוֹלֶה", "gender homograph: ole (rises, masculine) vs ola", "ole"),
    ("e1", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("e2", "מְמַגְּנִים", "uncommon verb: memagnim (they shield)", "memagnim"),
    ("e2", "עֲצָמִים", "uncommon plural: atsamim (objects)", "atsamim"),
    ("e3", "קֶסְלֶר", "name (Kessler)", "kesler"),
    ("e3", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("e3", "וּמְפַנִּים", "homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside)", "u-mefanim"),
    ("e4", "לְגַרְגְּרִים", "homograph: gargerim (grains) vs gargarim / megargerim", "le-gargerim"),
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
