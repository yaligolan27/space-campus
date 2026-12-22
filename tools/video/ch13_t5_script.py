"""Apollo chapter 13, topic 5 summary video, "Station types and networks" (2026-12-22): the narration, one row per
change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the four parts of topic 5 in order (one station, how many passes a day;
networks of stations; the book's station types GCS, GRS, SOP, UCS and BDB; survivability of the ground segment),
corrects the idea that the best place for a station is the equator, says the chapter's corrections of the course book
the way the chapter does (Buck Data Buy is really a data buy or an archive order; a receiving station orders as late
as about 45 minutes before the pass; the book's answer on SOP versus UCS really compares SOP with GRS), works the
Sentinel-2 network with real numbers, and ends with three takeaways and a bridge to the mission chain.

Single source of truth for build_timeline.py (run it with --video ch13_t5; paths in videos.json). Row format as in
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
Numbers follow topic 5 of the chapter (content/topic-05.html, sims/topic-05.js, sims/00-shared.js LAT_P/LAT_M): one
mid-latitude station brings down about a quarter of what Sentinel-2 images in a day; a station on the equator sees it
about 3.7 times a day, about 36 min, under 3% of the time; Matera (41 degrees) about five passes; Kiruna (68) about
eleven; Svalbard (78) almost all of the 14 orbits, about 150 min a day; SvalSat at 78 N has more than 160 antennas;
a polar station never sees a low equatorial satellite; the measure of a network
is its longest gap; Matera, Maspalomas and Svalbard together give about 230 min a day in about 19 windows, longest gap
about 1.5 h, more than the satellite images; without Svalbard about 80 min and a gap of almost 8 h; ESTRACK serves more
than 20 missions; NASA's DSN has three sites about 120 degrees apart, each with a 70 m dish; commercial networks rent
antenna time by the minute, booked 15 min to a week ahead (ground station as a service); SatNOGS has more than 500
stations; CCSDS lets an antenna in Sweden receive a Japanese satellite; a geostationary relay sees a low satellite about
70% of the day, two nearly all of it; EDRS by laser up to 1.8 Gbit/s; the relay terminal points at 40,000 km; the
book's five station types and their permissions; a receiving station orders as late as about 45 min before the pass;
ground survivability: several antennas and sites, a distant backup center, fixed and mobile stations, power, two
lines, authenticated and encrypted commands; redundancy is chosen by cost.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five in brief: where do you put stations, how do they work together, and who may do what?",
         he="סיכום הנושא החמישי: איפה מציבים תחנות, איך הן עובדות יחד, ומי רשאי לעשות מה?",
         hold=0.3),
    dict(id="s2", en="One mid-latitude station brings down only a quarter of the images, and a bigger dish adds no contact time. The answer is geography.",
         he="תחנה אחת בקו רוחב בינוני מורידה רק רבע מהצילומים, וצלחת גדולה לא מוסיפה זמן קשר. הפתרון הוא גאוגרפי.",
         say="תחנה אחת בקו רוחב בינוני מורידה רק רבע מהצילומים, וְצַלַּחַת גדולה לא מוסיפה זמן קשר. הפתרון הוא גאוגרפי.",
         cues=dict(en=["quarter", "dish", "geography"], he=["רבע", "וצלחת", "גאוגרפי"])),
    # ---- A · One station, how many passes a day?
    dict(id="T1", dur=0.6),
    dict(id="a1", en="A sun-synchronous satellite passes near both poles on every orbit. So where should a station stand?",
         he="לוויין במסלול מסונכרן שמש עובר ליד שני הקטבים בכל הקפה. אז איפה כדאי להציב תחנה?",
         say="לוויין במסלול מסונכרן שמש עובר ליד שְׁנֵי הקטבים בכל הַקָּפָה. אז איפה כדאי להציב תחנה?",
         cues=dict(en=["poles", "station"], he=["הקטבים", "תחנה"])),
    dict(id="a2", en="On the equator: about three point seven passes a day, some thirty-six minutes, under three percent of the time. At Matera, forty-one degrees: about five.",
         he="בקו המשווה: כ-3.7 חליפות ביממה, כ-36 דקות, פחות משלושה אחוזים מהזמן. במאטרה, בקו רוחב 41: כחמש.",
         say="בקו המשווה: כשלוש נקודה שבע חֲלִיפוֹת ביממה, כשלושים ושש דקות, פחות משלושה אחוזים מהזמן. בְּמָאטֶרָה, בקו רוחב ארבעים ואחת: כחמש.",
         cues=dict(en=["equator", "thirty-six", "Matera"], he=["המשווה", "כשלושים", "במאטרה"])),
    dict(id="a3", en="And at Svalbard, seventy-eight degrees: almost all fourteen orbits, about a hundred fifty minutes a day. All of a polar satellite's orbits meet near the pole.",
         he="ובסבאלברד, ב-78: כמעט כל 14 ההקפות, כ-150 דקות ביממה. כל המסלולים של לוויין קוטבי מתכנסים ליד הקוטב.",
         say="וּבִסְבָאלְבָּרְד, בשבעים ושמונה: כמעט כל ארבע עשרה הַהַקָּפוֹת, כמאה וחמישים דקות ביממה. כל המסלולים של לוויין קוֹטְבִּי מתכנסים ליד הקוטב.",
         cues=dict(en=["Svalbard", "hundred", "pole"], he=["ובסבאלברד", "כמאה", "הקוטב"])),
    dict(id="a4", en="So a polar station is a polar mission's most precious asset: SvalSat, at seventy-eight north, has more than a hundred sixty antennas.",
         he="לכן תחנה קוטבית היא הנכס היקר ביותר של משימה קוטבית: ב-SvalSat, ב-78 צפון, יש יותר מ-160 אנטנות.",
         say="לכן תחנה קוֹטְבִּית היא הנכס היקר ביותר של משימה קוֹטְבִּית: בִּסְבָאלְסָאט, בשבעים ושמונה צפון, יש יותר ממאה ושישים אנטנות.",
         cues=dict(en=["precious", "hundred"], he=["הנכס", "ממאה"])),
    dict(id="a5", en="But only for a polar satellite: a polar station never sees a low equatorial one. The best station depends on the orbit.",
         he="אבל רק ללוויין קוטבי: תחנה קוטבית לא תראה לעולם לוויין משווני נמוך. התחנה הטובה ביותר תלויה במסלול.",
         say="אבל רק ללוויין קוֹטְבִּי: תחנה קוֹטְבִּית לא תראה לעולם לוויין משווני נמוך. התחנה הטובה ביותר תלויה במסלול.",
         cues=dict(en=["only", "never", "depends"], he=["רק", "לעולם", "תלויה"]), hold=0.4),
    # ---- B · Networks of stations
    dict(id="T2", dur=0.6),
    dict(id="b1", en="Missions join stations into networks, and what counts is the longest gap without contact.",
         he="משימות מחברות תחנות לרשת, והמדד החשוב הוא הפער הארוך ביותר בלי קשר.",
         cues=dict(en=["networks", "longest"], he=["לרשת", "הארוך"])),
    dict(id="b2", en="Sentinel-2's three core stations, Matera, Maspalomas and Svalbard, give about two hundred thirty minutes a day, and the longest gap is about an hour and a half. That is more than it images.",
         he="שלוש תחנות הליבה של סנטינל 2, מאטרה, מספלומס וסבאלברד, נותנות כ-230 דקות ביממה, והפער הארוך כשעה וחצי. זה יותר ממה שהוא מצלם.",
         say="שלוש תחנות הליבה של סֶנְטִינֶל שתיים, מָאטֶרָה, מַסְפָּלוֹמַס וּסְבָאלְבָּרְד, נותנות כמאתיים ושלושים דקות ביממה, והפער הארוך כשעה וחצי. זה יותר ממה שהוא מצלם.",
         cues=dict(en=["three", "thirty", "hour", "more"], he=["שלוש", "כמאתיים", "כשעה", "יותר"])),
    dict(id="b3", en="Without Svalbard, contact drops to about eighty minutes, and the longest gap grows to almost eight hours.",
         he="בלי סבאלברד, זמן הקשר יורד לכ-80 דקות, והפער הארוך מתארך לכמעט שמונה שעות.",
         say="בלי סְבָאלְבָּרְד, זמן הקשר יורד לכשמונים דקות, והפער הארוך מתארך לכמעט שמונה שעות.",
         cues=dict(en=["Svalbard", "eighty", "eight"], he=["סבאלברד", "לכשמונים", "שמונה"])),
    dict(id="b4", en="Nobody builds this alone, and CCSDS lets them share: ESA's ESTRACK serves over twenty missions, and NASA's Deep Space Network has three sites, a hundred twenty degrees apart.",
         he="אף אחד לא בונה רשת לבד, ותקני CCSDS מאפשרים לשתף: ESTRACK האירופית משרתת יותר מ-20 משימות, וה-DSN של NASA מחזיקה שלושה אתרים, 120 מעלות זה מזה.",
         say="אף אחד לא בונה רשת לבד, ותקני סִי סִי אֶס דִּי אֶס מאפשרים לשתף: אֶסְטְרָאק האירופית משרתת יותר מעשרים משימות, וְהַדִּי אֶס אֶן של נָאסָא מחזיקה שלושה אתרים, מאה ועשרים מעלות זה מזה.",
         cues=dict(en=["alone", "CCSDS", "ESTRACK", "three"], he=["לבד", "סי", "אסטראק", "שלושה"])),
    dict(id="b5", en="Commercial networks rent antenna minutes, booked a quarter of an hour to a week ahead: ground station as a service. SatNOGS, an open amateur network, has over five hundred stations.",
         he="רשתות מסחריות משכירות דקות אנטנה, בהזמנה של רבע שעה עד שבוע מראש: תחנת קרקע כשירות. ו-SatNOGS, רשת פתוחה של חובבים, מונה יותר מ-500 תחנות.",
         say="רשתות מסחריות משכירות דקות אנטנה, בהזמנה של רבע שעה עד שבוע מראש: תחנת קרקע כשירות. וְסָאט נוֹגְס, רשת פתוחה של חובבים, מונה יותר מחמש מאות תחנות.",
         cues=dict(en=["minutes", "service", "SatNOGS"], he=["דקות", "כשירות", "וסאט"])),
    dict(id="b7", en="Or skip the ground: a geostationary relay sees the low satellite about seventy percent of the day, and two see nearly all of it. Europe's EDRS sends up to one point eight gigabits per second by laser.",
         he="או בלי קרקע: ממסר גאוסטציונרי רואה את הלוויין הנמוך כ-70% מהיממה, ושניים כמעט את כולה. EDRS האירופית שולחת בלייזר עד 1.8 ג׳יגה-ביט בשנייה.",
         say="או בלי קרקע: מִמְסָר גֵּאוֹסְטַצְיוֹנָרִי רוֹאֶה את הלוויין הנמוך כשבעים אחוז מהיממה, ושניים כמעט את כולה. אִי דִּי אָר אֶס האירופית שולחת בלייזר עד אחת נקודה שמונה ג׳יגה-ביט בשנייה.",
         cues=dict(en=["relay", "seventy", "two", "EDRS"], he=["ממסר", "כשבעים", "ושניים", "אי"])),
    dict(id="b8", en="The price: an extra, costly satellite, and a terminal that must point at a spot forty thousand kilometers away.",
         he="המחיר: לוויין נוסף ויקר, ומסוף שצריך לכוון בדיוק לנקודה במרחק 40,000 ק״מ.",
         say="המחיר: לוויין נוסף ויקר, ומסוף שצריך לְכַוֵּון בדיוק לנקודה במרחק ארבעים אלף קילומטר.",
         cues=dict(en=["price", "forty"], he=["המחיר", "ארבעים"]), hold=0.4),
    # ---- C · Station types by the book: GCS, GRS, SOP, UCS and BDB
    dict(id="T3", dur=0.6),
    dict(id="c1", en="The book sorts stations by permissions. GCS, the control station, does everything.",
         he="הספר ממיין תחנות לפי הרשאות. GCS, תחנת השליטה, עושה הכול.",
         say="הַסֵּפֶר ממיין תחנות לפי הרשאות. ג׳י סִי אֶס, תחנת השליטה, עושה הכול.",
         cues=dict(en=["book", "GCS", "everything"], he=["הספר", "ג׳י", "הכול"])),
    dict(id="c2", en="GRS only receives and processes. It sends no commands, and orders images from the operator: today, as late as about forty-five minutes before the pass.",
         he="GRS רק קולטת ומעבדת. היא לא שולחת פקודות, ומזמינה צילומים מהמפעיל: היום, עד כ-45 דקות לפני החליפה.",
         say="ג׳י אָר אֶס רק קולטת ומעבדת. היא לא שולחת פקודות, ומזמינה צילומים מהמפעיל: היום, עד כארבעים וחמש דקות לפני הַחֲלִיפָה.",
         cues=dict(en=["GRS", "commands", "forty-five"], he=["ג׳י", "פקודות", "כארבעים"])),
    dict(id="c3", en="SOP gets operational permissions from the main operator: it plans passes and sends operational commands, but survival stays with the operator.",
         he="SOP מקבלת הרשאות מבצעיות מהמפעיל הראשי: מתכננת יעפים ושולחת פיקוד מבצעי, אבל השרידות נשארת אצלו.",
         say="אֶס אוֹ פִּי מקבלת הרשאות מִבְצָעִיּוֹת מהמפעיל הראשי: מתכננת יְעָפִים ושולחת פיקוד מִבְצָעִי, אבל הַשְּׂרִידוּת נשארת אצלו.",
         cues=dict(en=["SOP", "plans", "survival"], he=["אס", "מתכננת", "השרידות"])),
    dict(id="c4", en="UCS is the operational part inside the main station, with all permissions. And what the book calls Buck Data Buy is really a data buy or an archive order: no station at all.",
         he="UCS הוא החלק המבצעי בתוך התחנה הראשית, עם כל ההרשאות. ומה שהספר קורא Buck Data Buy הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה.",
         say="יוּ סִי אֶס הוא החלק הַמִּבְצָעִי בתוך התחנה הראשית, עם כל ההרשאות. ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה.",
         cues=dict(en=["UCS", "Buck", "archive"], he=["יו", "באק", "מהארכיון"])),
    dict(id="c5", en="The book's answer on SOP versus UCS really compares SOP with GRS. The real difference: UCS is inside, with every permission; SOP is an outside partner with limited ones.",
         he="התשובה בספר על SOP מול UCS משווה בפועל בין SOP ל-GRS. ההבדל האמיתי: UCS בפנים, עם כל ההרשאות; SOP שותף חיצוני עם הרשאות מוגבלות.",
         say="התשובה בַּסֵּפֶר על אֶס אוֹ פִּי מול יוּ סִי אֶס משווה בפועל בין אֶס אוֹ פִּי לְג׳י אָר אֶס. ההבדל האמיתי: יוּ סִי אֶס בפנים, עם כל ההרשאות; אֶס אוֹ פִּי שותף חיצוני עם הרשאות מוגבלות.",
         cues=dict(en=["answer", "really", "real"], he=["התשובה", "בפועל", "האמיתי"])),
    dict(id="c6", en="One ladder: more control means a faster, more tailored image, at a higher price and responsibility. The archive is cheapest, but holds only what was already taken.",
         he="סולם אחד: יותר שליטה פירושה תמונה מהירה ומדויקת יותר, במחיר ובאחריות גבוהים יותר. הארכיון הכי זול, אבל יש בו רק מה שכבר צולם.",
         cues=dict(en=["ladder", "price", "archive"], he=["סולם", "במחיר", "הארכיון"]), hold=0.4),
    # ---- D · Survivability of the ground segment
    dict(id="T4", dur=0.6),
    dict(id="d1", en="On the ground too, no single failure may stop the mission. A network is already redundancy.",
         he="גם בקרקע, אף כשל יחיד לא אמור לעצור את המשימה. רשת היא כבר יתירות.",
         say="גם בקרקע, אף כשל יחיד לא אמור לעצור את המשימה. רשת היא כבר יְתִירוּת.",
         cues=dict(en=["single", "redundancy"], he=["יחיד", "יתירות"])),
    dict(id="d2", en="Add a distant backup center, mobile stations on trucks, generators, two separate lines, and authenticated, encrypted commands.",
         he="ועוד: מרכז גיבוי רחוק, תחנות ניידות על משאיות, גנרטורים, שני קווי תקשורת, ופקודות מאומתות ומוצפנות.",
         say="ועוד: מרכז גיבוי רחוק, תחנות ניידות על משאיות, גנרטורים, שְׁנֵי קווי תקשורת, ופקודות מאומתות ומוצפנות.",
         cues=dict(en=["backup", "mobile", "encrypted"], he=["גיבוי", "ניידות", "ומוצפנות"])),
    dict(id="d3", en="Each layer costs money: a weather satellite a whole country relies on gets more of it than a university experiment.",
         he="כל שכבה עולה כסף: לוויין מזג אוויר שמדינה שלמה תלויה בו מקבל יותר מניסוי של אוניברסיטה.",
         say="כל שכבה עוֹלָה כסף: לוויין מזג אוויר שמדינה שלמה תלויה בו מקבל יותר מניסוי של אוניברסיטה.",
         cues=dict(en=["money", "weather", "university"], he=["כסף", "מזג", "אוניברסיטה"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="e1", en="Three things to take away. One: a polar satellite passes the poles every orbit, so the best station depends on the orbit: about four passes a day at the equator, almost fourteen at seventy-eight degrees.",
         he="שלושה דברים לקחת מהנושא. אחד: לוויין קוטבי עובר ליד הקטבים בכל הקפה, ולכן התחנה הטובה תלויה במסלול: כ-4 חליפות ביום בקו המשווה, כמעט 14 ב-78.",
         say="שלושה דברים לקחת מהנושא. אחד: לוויין קוֹטְבִּי עובר ליד הקטבים בכל הַקָּפָה, ולכן התחנה הטובה תלויה במסלול: כארבע חֲלִיפוֹת ביום בקו המשווה, כמעט ארבע עשרה בשבעים ושמונה.",
         cues=dict(en=["One", "orbit", "four", "fourteen"], he=["אחד", "במסלול", "כארבע", "ארבע"])),
    dict(id="e2", en="Two: shared networks that speak CCSDS shorten the longest gap, and a relay shortens it more.",
         he="שניים: רשתות משותפות שמדברות CCSDS מקצרות את הפער הארוך, וממסר מקצר אותו עוד.",
         say="שניים: רשתות משותפות שמדברות סִי סִי אֶס דִּי אֶס מקצרות את הפער הארוך, וּמִמְסָר מקצר אותו עוד.",
         cues=dict(en=["Two", "relay"], he=["שניים", "וממסר"])),
    dict(id="e3", en="Three: GCS does it all, GRS only receives, SOP gets operational rights, UCS is the operational part inside, and a data buy needs no station.",
         he="שלושה: GCS עושה הכול, GRS רק קולטת, SOP מקבלת הרשאות מבצעיות, UCS הוא החלק המבצעי בפנים, ורכישת נתונים לא צריכה תחנה.",
         say="שלושה: ג׳י סִי אֶס עושה הכול, ג׳י אָר אֶס רק קולטת, אֶס אוֹ פִּי מקבלת הרשאות מִבְצָעִיּוֹת, יוּ סִי אֶס הוא החלק הַמִּבְצָעִי בפנים, ורכישת נתונים לא צריכה תחנה.",
         cues=dict(en=["Three", "GCS", "data"], he=["שלושה", "ג׳י", "ורכישת"]), hold=0.5),
    dict(id="e4", en="Stations, networks, permissions. Next topic, the last of the course: the whole chain, from a customer's request to the image on the screen.",
         he="תחנות, רשתות, הרשאות. בנושא הבא, האחרון בקורס: השרשרת כולה, מבקשת הלקוח ועד התמונה על המסך.",
         cues=dict(en=["last", "request", "screen"], he=["האחרון", "מבקשת", "המסך"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet


TAKES = {
    "en": {"A": ["s1", "s2", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b7", "b8"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "s2", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b7", "b8"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3"],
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
    ("s2", "וְצַלַּחַת", "technical term: tsalachat (a dish antenna), with ve-", "ve-tsalachat"),
    ("a1", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("a1", "הַקָּפָה", "homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a2", "חֲלִיפוֹת", "technical term: chalifot (passes)", "chalifot"),
    ("a2", "בְּמָאטֶרָה", "place name Matera; the bare word can be read be-matara (in a target)", "be-matera"),
    ("a3", "וּבִסְבָאלְבָּרְד", "place name Svalbard", "u-vi-svalbard"),
    ("a3", "הַהַקָּפוֹת", "homograph: hakafot (orbits) vs ha-kafot (spoons)", "ha-hakafot"),
    ("a3", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("a4", "קוֹטְבִּית", "technical term: kotbit (polar, feminine)", "kotbit"),
    ("a4", "קוֹטְבִּית", "technical term: kotbit (polar, feminine)", "kotbit"),
    ("a4", "בִּסְבָאלְסָאט", "place name SvalSat (a station on Svalbard), with bi-", "bi-svalsat"),
    ("a5", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("a5", "קוֹטְבִּית", "technical term: kotbit (polar, feminine)", "kotbit"),
    ("b2", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("b2", "מָאטֶרָה", "place name Matera; the bare word can be read matara (a target)", "matera"),
    ("b2", "מַסְפָּלוֹמַס", "place name Maspalomas", "maspalomas"),
    ("b2", "וּסְבָאלְבָּרְד", "place name Svalbard, with u-", "u-svalbard"),
    ("b3", "סְבָאלְבָּרְד", "place name Svalbard", "svalbard"),
    ("b4", "סִי", "letter name (C)", "si"),
    ("b4", "סִי", "letter name (C)", "si"),
    ("b4", "אֶס", "letter name (S): the S band", "es"),
    ("b4", "דִּי", "letter name (D)", "di"),
    ("b4", "אֶס", "letter name (S): the S band", "es"),
    ("b4", "אֶסְטְרָאק", "network name ESTRACK", "estrak"),
    ("b4", "וְהַדִּי", "letter name (D) in DSN, with ve-ha-", "ve-ha-di"),
    ("b4", "אֶס", "letter name (S): the S band", "es"),
    ("b4", "אֶן", "letter name (N)", "en"),
    ("b4", "נָאסָא", "agency name NASA", "nasa"),
    ("b5", "וְסָאט", "name SatNOGS, first part, with ve-", "ve-sat"),
    ("b5", "נוֹגְס", "name SatNOGS, second part", "nogs"),
    ("b7", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("b7", "גֵּאוֹסְטַצְיוֹנָרִי", "loanword (geostationary)", "ge'ostatsyonari"),
    ("b7", "רוֹאֶה", "gender homograph: ro'e (sees; masculine) vs ro'a", "ro'e"),
    ("b7", "אִי", "letter name (E); bare also i (an island) or ei", "i"),
    ("b7", "דִּי", "letter name (D)", "di"),
    ("b7", "אָר", "letter name (R)", "ar"),
    ("b7", "אֶס", "letter name (S): the S band", "es"),
    ("b8", "לְכַוֵּון", "homograph: lechaven (to point) vs le-kivun (to a direction)", "lechaven"),
    ("c1", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("c1", "סִי", "letter name (C)", "si"),
    ("c1", "אֶס", "letter name (S): the S band", "es"),
    ("c2", "אָר", "letter name (R)", "ar"),
    ("c2", "אֶס", "letter name (S): the S band", "es"),
    ("c2", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("c3", "אֶס", "letter name (S): the S band", "es"),
    ("c3", "אוֹ", "letter name (O); bare also o (or)", "o"),
    ("c3", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c3", "מִבְצָעִיּוֹת", "technical term: mivtsa'iyot (operational, feminine plural)", "mivtsa'iyot"),
    ("c3", "יְעָפִים", "technical term: ye'afim (passes for imaging)", "ye'afim"),
    ("c3", "מִבְצָעִי", "technical term: mivtsa'i (operational)", "mivtsa'i"),
    ("c3", "הַשְּׂרִידוּת", "technical term: sridut (survivability)", "ha-sridut"),
    ("c4", "יוּ", "letter name (U), in UTC", "yu"),
    ("c4", "סִי", "letter name (C)", "si"),
    ("c4", "אֶס", "letter name (S): the S band", "es"),
    ("c4", "הַמִּבְצָעִי", "technical term: mivtsa'i (operational)", "ha-mivtsa'i"),
    ("c4", "שֶׁהַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "she-ha-sefer"),
    ("c4", "בַּאק", "English word Buck, in the book's term", "bak"),
    ("c4", "דָּאטָה", "English word data", "data"),
    ("c4", "בַּיי", "English word buy", "bai"),
    ("c5", "בַּסֵּפֶר", "homograph: ba-sefer (in the book) vs ba-sapar", "ba-sefer"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "אוֹ", "letter name (O); bare also o (or)", "o"),
    ("c5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c5", "יוּ", "letter name (U), in UTC", "yu"),
    ("c5", "סִי", "letter name (C)", "si"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "אוֹ", "letter name (O); bare also o (or)", "o"),
    ("c5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("c5", "לְג׳י", "letter name (G) in GRS, with le-", "le-ji"),
    ("c5", "אָר", "letter name (R)", "ar"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "יוּ", "letter name (U), in UTC", "yu"),
    ("c5", "סִי", "letter name (C)", "si"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "אֶס", "letter name (S): the S band", "es"),
    ("c5", "אוֹ", "letter name (O); bare also o (or)", "o"),
    ("c5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("d1", "יְתִירוּת", "technical term: yetirut (redundancy)", "yetirut"),
    ("d2", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("d3", "עוֹלָה", "gender homograph: ola (goes up, costs; feminine) vs ole", "ola"),
    ("e1", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("e1", "הַקָּפָה", "homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("e1", "חֲלִיפוֹת", "technical term: chalifot (passes)", "chalifot"),
    ("e2", "סִי", "letter name (C)", "si"),
    ("e2", "סִי", "letter name (C)", "si"),
    ("e2", "אֶס", "letter name (S): the S band", "es"),
    ("e2", "דִּי", "letter name (D)", "di"),
    ("e2", "אֶס", "letter name (S): the S band", "es"),
    ("e2", "וּמִמְסָר", "technical term: mimsar (a relay), with u-", "u-mimsar"),
    ("e3", "סִי", "letter name (C)", "si"),
    ("e3", "אֶס", "letter name (S): the S band", "es"),
    ("e3", "אָר", "letter name (R)", "ar"),
    ("e3", "אֶס", "letter name (S): the S band", "es"),
    ("e3", "אֶס", "letter name (S): the S band", "es"),
    ("e3", "אוֹ", "letter name (O); bare also o (or)", "o"),
    ("e3", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("e3", "מִבְצָעִיּוֹת", "technical term: mivtsa'iyot (operational, feminine plural)", "mivtsa'iyot"),
    ("e3", "יוּ", "letter name (U), in UTC", "yu"),
    ("e3", "סִי", "letter name (C)", "si"),
    ("e3", "אֶס", "letter name (S): the S band", "es"),
    ("e3", "הַמִּבְצָעִי", "technical term: mivtsa'i (operational)", "ha-mivtsa'i"),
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
