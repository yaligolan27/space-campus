"""Apollo chapter 12, topic 4 summary video, "Lossless compression" (2026-12-22): the narration, one row per change on
screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/t4.script.md). Row format as in
ch05_t3_script.py:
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
its reading. Nothing is recorded yet.
Facts, all from topic 4 of the chapter (content/topic-04.html; fact log plan/01-sources.md): compression is possible
because data has redundancy, in the course book's words "order"; compression ratio = size before / size after, 8 bits
per pixel to 4 is a ratio of 2; lossless returns every bit, lossy loses something for good; no lossless method shrinks
every file: 2^10 = 1,024 files of 10 bits, only 1,023 shorter ones (counting the empty file); the book's RLE example
AABBBBCCCDDDDDEE -> A2B4C3D5E2, 16 letters x 6 bits = 96 bits -> 10 symbols x 7 bits = 70 bits, 1.37 times; pixels
with an 8-bit value and an 8-bit count: a satellite row of 36 values makes 26 runs, 416 bits instead of 288 (1.44 times
larger); the drawn map of the same row: 6 runs, 96 bits, 3 times smaller; RLE wins only if the average run is longer
than 2; LZ77 after Lempel and Ziv, 1977 (the book misprints "77lz"); a triple: steps back, length, next value; on the
drawn map (14, 8, 173), 10 triples, 170 bits instead of 288; a window of 4 values: 17 triples, 289 bits; on the
satellite image 26 triples, bigger than the original; DEFLATE (ZIP, gzip, PNG) adds short codes for frequent symbols
(32 KB window, matches up to 258 bytes); zipping a zipped file saves almost nothing; prediction from the left
neighbour: values spread from about 30 to about 250, differences form a narrow peak around 0, 81% of them 8 levels or
less; entropy 6.4 bits per pixel for the values, 4.8 for the differences (1.7 times); noise of 5 levels: 5.8 bits,
1.4 times; 20 levels: 1.1 times; real satellite images: about 1.5 to 3 times; Landsat 8 and 9 compress losslessly on
board, about 1.5 times; CCSDS 123 averaged 2.7 times on its test set.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four: lossless compression. How do you shrink a file and get it back exactly, bit for bit?",
         he="נושא 4: דחיסה משמרת. איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?",
         say="נושא ארבע: דחיסה מְשַׁמֶּרֶת. איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?",
         cues=dict(en=["lossless", "exactly"], he=["משמרת", "בדיוק"]), hold=0.4),
    # ---- A · Why and how we compress
    dict(id="T1", dur=0.5),
    dict(id="a1", en="A satellite makes more bits than it can send down. The first answer: write the same numbers in fewer bits.",
         he="לוויין צילום מייצר יותר ביטים משהוא יכול לשדר. הפתרון הראשון: לכתוב את אותם מספרים בפחות ביטים.",
         say="לוויין צילום מייצר יותר ביטים משהוא יכול לשדר. הפתרון הראשון: לכתוב את אותם מִסְפָּרִים בפחות ביטים.",
         cues=dict(en=["more", "fewer"], he=["יותר", "בפחות"])),
    dict(id="a2", en="That works because data has redundancy, or in the course book's words, order: a field is hundreds of nearly equal pixels.",
         he="זה אפשרי כי בנתונים יש יתירות, ובלשון הספר: סדר. שדה הוא מאות פיקסלים כמעט באותו ערך.",
         say="זה אפשרי כי בנתונים יש יְתִירוּת, ובלשון הַסֵּפֶר: סֵדֶר. שדה הוא מאות פיקסלים כמעט באותו ערך.",
         cues=dict(en=["redundancy", "order", "field"], he=["יתירות", "סדר", "שדה"])),
    dict(id="a3", en="The compression ratio is the size before over the size after: eight bits per pixel squeezed to four is a ratio of two.",
         he="יחס הדחיסה הוא הגודל לפני חלקי הגודל אחרי: 8 ביט לפיקסל שנדחסו ל-4 הם פי 2.",
         say="יחס הדחיסה הוא הגודל לפני חלקי הגודל אחרי: שמונה ביט לפיקסל שנדחסו לארבעה הם פי שניים.",
         cues=dict(en=["ratio", "two"], he=["יחס", "שניים"])),
    dict(id="a4", en="Lossless compression gives back every bit; lossy compression shrinks more, but loses something for good. This topic is all lossless.",
         he="דחיסה משמרת מחזירה כל ביט. דחיסה מאבדת מקטינה יותר, אבל משהו אובד לתמיד. בנושא הזה הכול משמר.",
         say="דחיסה מְשַׁמֶּרֶת מחזירה כל ביט. דחיסה מְאַבֶּדֶת מקטינה יותר, אבל משהו אובד לתמיד. בנושא הזה הכול מְשַׁמֵּר.",
         cues=dict(en=["Lossless", "lossy"], he=["משמרת", "מאבדת"])),
    dict(id="a5", en="And no lossless method shrinks every file: there are one thousand twenty-four ten-bit files, but only one thousand twenty-three shorter ones.",
         he="ואין שיטה משמרת שמקטינה כל קובץ: יש 1,024 קבצים של 10 ביטים, ורק 1,023 קבצים קצרים יותר.",
         say="ואין שיטה מְשַׁמֶּרֶת שמקטינה כל קובץ: יש אלף עשרים וארבעה קבצים של עשרה ביטים, ורק אלף עשרים ושלושה קבצים קצרים יותר.",
         cues=dict(en=["twenty-four", "twenty-three"], he=["וארבעה", "ושלושה"]), hold=0.4),
    # ---- B · Run-length encoding (RLE)
    dict(id="T2", dur=0.5),
    dict(id="b1", en="The book's example: letters that repeat in runs are written as a letter and a count, A two, B four, C three, D five, E two. That's run-length encoding, R-L-E.",
         he="הדוגמה של הספר: אותיות שחוזרות ברצף נכתבות כאות ומספר: A2B4C3D5E2. זה קידוד אורך רצף, RLE.",
         say="הַדּוּגְמָה של הַסֵּפֶר: אותיות שחוזרות ברצף נכתבות כאות וּמִסְפָּר: אֵיי שתיים, בִּי ארבע, סִי שלוש, דִּי חמש, אִי שתיים. זה קידוד אורך רצף, אר אל אי.",
         cues=dict(en=["runs", "count", "run-length"], he=["ברצף", "ומספר", "קידוד"])),
    dict(id="b2", en="The counts cost bits too, seven per symbol instead of six per letter, yet ninety-six bits become seventy: one point three seven times smaller.",
         he="גם המספרים תופסים ביטים: 7 לכל סמל במקום 6 לכל אות. ובכל זאת 96 ביט הופכים ל-70, פי 1.37.",
         say="גם הַמִּסְפָּרִים תופסים ביטים: שבעה לכל סמל במקום שישה לכל אות. ובכל זאת תשעים ושישה ביט הופכים לשבעים, פי אחת נקודה שלוש שבע.",
         cues=dict(en=["seven", "ninety-six"], he=["שבעה", "תשעים"])),
    dict(id="b3", en="Now a satellite row, with an eight-bit value and count. Neighbors are rarely exactly equal, so thirty-six values make twenty-six runs, and the file grows one point four four times.",
         he="ועכשיו שורה מתמונת לוויין, עם ערך ומונה של 8 ביט. שכנים כמעט אף פעם לא שווים בדיוק, ולכן 36 ערכים יוצרים 26 רצפים, והקובץ גדל פי 1.44.",
         say="ועכשיו שורה מתמונת לוויין, עם ערך ומונה של שמונה ביט. שכנים כמעט אף פעם לא שווים בדיוק, ולכן שלושים ושישה ערכים יוצרים עשרים ושישה רצפים, והקובץ גָּדֵל פי אחת נקודה ארבע ארבע.",
         cues=dict(en=["satellite", "twenty-six", "grows"], he=["לוויין", "עשרים", "גדל"])),
    dict(id="b4", en="A drawn map of the same row has six runs: three times smaller. The rule: RLE wins only if the average run is longer than two, as in maps, cloud masks, and later, JPEG's runs of zeros.",
         he="במפה מצוירת של אותה שורה יש 6 רצפים: קטן פי 3. הכלל: RLE מרוויח רק אם הרצף הממוצע ארוך משניים, כמו במפות, במסכות עננים, ובהמשך ברצפי האפסים של JPEG.",
         say="במפה מצוירת של אותה שורה יש שישה רצפים: קטן פי שלושה. הכלל: אר אל אי מרוויח רק אִם הרצף הממוצע ארוך משניים, כמו במפות, במסכות עננים, ובהמשך ברצפי האפסים של ג׳ייפֶּג.",
         cues=dict(en=["map", "rule", "zeros"], he=["במפה", "הכלל", "האפסים"]), hold=0.4),
    # ---- C · Dictionary coding: LZ77
    dict(id="T3", dur=0.5),
    dict(id="c1", en="In a village, a whole pattern repeats: roof, shadow, yard, and roof again. L-Z seventy-seven, Lempel and Ziv's method from nineteen seventy-seven, points back to it.",
         he="בכפר חוזרת דוגמה שלמה: גג, צל, חצר, ושוב גג. LZ77, השיטה של למפל וזיו מ-1977, מצביעה אליה אחורה.",
         say="בכפר חוזרת דּוּגְמָה שְׁלֵמָה: גג, צל, חצר, ושוב גג. אֶל זֶד שבעים ושבע, השיטה של לֶמְפֶּל וְזִיו מאלף תשע מאות שבעים ושבע, מצביעה אליה אחורה.",
         cues=dict(en=["pattern", "L-Z", "back"], he=["דוגמה", "זד", "אחורה"])),
    dict(id="c2", en="Inside a window of recent values, the encoder writes a triple: how many steps back, how many values to copy, and the next value.",
         he="בתוך חלון של הערכים האחרונים, המקודד כותב שלישייה: כמה צעדים אחורה, כמה ערכים להעתיק, ואת הערך הבא.",
         say="בתוך חלון של הערכים האחרונים, הַמְּקוֹדֵד כותב שלישייה: כמה צעדים אחורה, כמה ערכים להעתיק, ואת הערך הבא.",
         cues=dict(en=["window", "triple", "copy"], he=["חלון", "שלישייה", "להעתיק"])),
    dict(id="c3", en="On the drawn map: fourteen, eight, one seventy-three. Back fourteen, copy eight, add one seventy-three. Ten triples: one hundred seventy bits instead of two eighty-eight.",
         he="במפה המצוירת: 14, 8, 173. חזור 14, העתק 8, הוסף 173. עשר שלישיות: 170 ביט במקום 288.",
         say="במפה המצוירת: ארבע עשרה, שמונה, מאה שבעים ושלוש. חזור ארבע עשרה, העתק שמונה, הוסף מאה שבעים ושלוש. עשר שלישיות: מאה ושבעים ביט במקום מאתיים שמונים ושמונה.",
         cues=dict(en=["fourteen", "Back", "Ten"], he=["ארבע", "חזור", "עשר"])),
    dict(id="c4", en="A window of four misses the earlier houses: seventeen triples. And on the satellite image no two roofs match: twenty-six triples, bigger than the original.",
         he="חלון של 4 כבר לא רואה את הבתים הקודמים: 17 שלישיות. ובתמונת הלוויין אין שני גגות זהים: 26 שלישיות, יותר מהמקור.",
         say="חלון של ארבעה כבר לא רואה את הבתים הקודמים: שבע עשרה שלישיות. ובתמונת הלוויין אין שְׁנֵי גגות זהים: עשרים ושש שלישיות, יותר מהמקור.",
         cues=dict(en=["four", "satellite"], he=["ארבעה", "הלוויין"])),
    dict(id="c5", en="L-Z seventy-seven is the core of DEFLATE, the method of ZIP and PNG. And zipping a file that's already zipped saves almost nothing: its order is used up.",
         he="LZ77 הוא הבסיס של DEFLATE, השיטה של ZIP ושל PNG. ו-ZIP על קובץ שכבר כווץ כמעט לא חוסך: את הסדר שלו כבר ניצלו.",
         say="אֶל זֶד שבעים ושבע הוא הבסיס של דִּיפְלֵייט, השיטה של זִיפּ ושל פִּי אֶן גִ׳י. וְזִיפּ על קובץ שכבר כּוּוַּץ כמעט לא חוסך: את הַסֵּדֶר שלו כבר ניצלו.",
         cues=dict(en=["DEFLATE", "zipping"], he=["דיפלייט", "וזיפ"]), hold=0.4),
    # ---- D · Prediction, differences and the limit of compression
    dict(id="T4", dur=0.5),
    dict(id="d1", en="In a measured image, neighbors are close but not equal. So predict each pixel from its left neighbor and write only the difference; the decoder adds it back.",
         he="בתמונה שנמדדה שכנים קרובים אבל לא שווים. אז חוזים כל פיקסל מהשכן שמשמאל, וכותבים רק את ההפרש. המפענח מוסיף אותו בחזרה.",
         say="בתמונה שנמדדה שכנים קרובים אבל לא שווים. אז חוזים כל פיקסל מהשכן שמשמאל, וכותבים רק את ההפרש. הַמְּפַעְנֵחַ מוסיף אותו בחזרה.",
         cues=dict(en=["predict", "difference", "decoder"], he=["חוזים", "ההפרש", "המפענח"])),
    dict(id="d2", en="The values spread from about thirty to two fifty; the differences crowd around zero: eighty-one percent are within eight levels.",
         he="הערכים פרושים מכמעט 30 עד כמעט 250, וההפרשים צפופים סביב 0: ב-81% מהם, עד 8 רמות.",
         say="הערכים פרושים מכמעט שלושים עד כמעט מאתיים וחמישים, וההפרשים צפופים סביב אפס: בשמונים ואחד אחוז מהם, עד שמונה רמות.",
         cues=dict(en=["values", "differences", "eighty-one"], he=["הערכים", "וההפרשים", "בשמונים"])),
    dict(id="d3", en="Entropy, the average bits per number when common values get short codes, drops from six point four to four point eight: one point seven times.",
         he="האנטרופיה, מספר הביטים הממוצע כשערך שכיח מקבל קוד קצר, יורדת מ-6.4 ל-4.8: פי 1.7.",
         say="הָאֶנְטְרוֹפְּיָה, מִסְפַּר הביטים הממוצע כשערך שכיח מקבל קוד קצר, יורדת משש נקודה ארבע לארבע נקודה שמונה: פי אחת נקודה שבע.",
         cues=dict(en=["Entropy", "six", "one"], he=["האנטרופיה", "משש", "אחת"])),
    dict(id="d4", en="Add noise of five levels and only one point four is left; at twenty levels, one point one. Noise is random: there's no order to predict.",
         he="עם רעש של 5 רמות נשאר רק פי 1.4, ועם 20 רמות פי 1.1. רעש הוא אקראי, ואין בו סדר לחזות.",
         say="עם רעש של חמש רמות נשאר רק פי אחת נקודה ארבע, ועם עשרים רמות פי אחת נקודה אחת. רעש הוא אקראי, ואין בו סֵדֶר לחזות.",
         cues=dict(en=["five", "twenty", "random"], he=["חמש", "עשרים", "אקראי"])),
    dict(id="d5", en="So sensor noise sets the limit: about one and a half to three times on real images. Landsat eight and nine get about one and a half on board; the C-C-S-D-S one twenty-three standard reached two point seven on its test images.",
         he="לכן רעש החיישן הוא הגבול: בתמונות אמיתיות, בערך פי 1.5 עד 3. לנדסט 8 ו-9 דוחסים על הלוויין בערך פי 1.5, ותקן CCSDS 123 הגיע לפי 2.7 בתמונות הבדיקה שלו.",
         say="לכן רעש החיישן הוא הגבול: בתמונות אמיתיות, בערך פי אחד וחצי עד שלושה. לַנְדְסַט שמונה ותשע דוחסים על הלוויין בערך פי אחד וחצי, ותקן סי סי אס די אס מאה עשרים ושלוש הגיע לפי שתיים נקודה שבע בתמונות הבדיקה שלו.",
         cues=dict(en=["limit", "Landsat", "standard"], he=["הגבול", "לנדסט", "ותקן"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T5", dur=0.5),
    dict(id="f1", en="Three things to take away. One: lossless compression returns every bit; it only writes the same order shorter.",
         he="שלושה דברים לקחת מהנושא. אחד: דחיסה משמרת מחזירה כל ביט. היא רק כותבת את אותו סדר קצר יותר.",
         say="שלושה דברים לקחת מהנושא. אחד: דחיסה מְשַׁמֶּרֶת מחזירה כל ביט. היא רק כותבת את אותו סֵדֶר קצר יותר.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="f2", en="Two: RLE writes runs, L-Z seventy-seven points back to repeats. Both shine on drawn images and lose on measured ones.",
         he="שניים: RLE כותב רצפים, ו-LZ77 מצביע אחורה לחזרות. שתיהן מצוינות לתמונות מצוירות, ומפסידות בתמונות שנמדדו.",
         say="שניים: אר אל אי כותב רצפים, וְאֶל זֶד שבעים ושבע מצביע אחורה לחזרות. שתיהן מצוינות לתמונות מצוירות, ומפסידות בתמונות שנמדדו.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="f3", en="Three: in a measured image, predict and write the difference. Noise can't be predicted, so it sets the limit: about one and a half to three times.",
         he="שלושה: בתמונה שנמדדה חוזים וכותבים את ההפרש. הרעש לא ניתן לחיזוי, ולכן הוא הגבול: בערך פי 1.5 עד 3.",
         say="שלושה: בתמונה שנמדדה חוזים וכותבים את ההפרש. הרעש לא ניתן לחיזוי, ולכן הוא הגבול: בערך פי אחד וחצי עד שלושה.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="That's a lot, but often not enough. Next we give up what the eye doesn't see, and watch JPEG shrink an image ten times.",
         he="זה הרבה, אבל לעתים קרובות לא מספיק. בנושא הבא נוותר על מה שהעין לא רואה, ונראה איך JPEG מקטין פי 10.",
         say="זה הרבה, אבל לעתים קרובות לא מספיק. בנושא הבא נוותר על מה שהעין לא רואה, ונראה איך ג׳ייפֶּג מקטין פי עשרה.",
         cues=dict(en=["enough", "eye", "JPEG"], he=["מספיק", "שהעין", "מקטין"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["d5", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["d5", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("a1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a2", "יְתִירוּת", "technical term: yetirut (redundancy)", "yetirut"),
    ("a2", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("a2", "סֵדֶר", "homograph: seder (order) vs sider (he arranged)", "seder"),
    ("a4", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("a4", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("a4", "מְשַׁמֵּר", "homograph: meshamer (preserving, lossless) vs meshumar (preserved, canned)", "meshamer"),
    ("a5", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("b1", "הַדּוּגְמָה", "homograph: dugma (a pattern) vs dagam (he sampled)", "ha-dugma"),
    ("b1", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("b1", "וּמִסְפָּר", "homograph: u-mispar (and a number) vs u-mesaper (and tells)", "u-mispar"),
    ("b1", "אֵיי", "the letter a (or A), read as its English name", "ei"),
    ("b1", "בִּי", "the letter b (or B), read as its English name", "bi"),
    ("b1", "סִי", "the letter C, read as its English name", "si"),
    ("b1", "דִּי", "the letter D, read as its English name", "di"),
    ("b1", "אִי", "the letter E, read as its English name", "i"),
    ("b2", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("b3", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("b4", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b4", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("c1", "דּוּגְמָה", "homograph: dugma (a pattern, an example) vs dagam (he sampled)", "dugma"),
    ("c1", "שְׁלֵמָה", "homograph: shlema (whole, feminine) vs Shlomo (a name)", "shlema"),
    ("c1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c1", "זֶד", "the letter Z, read as zed (as in LZ77)", "zed"),
    ("c1", "לֶמְפֶּל", "proper name Lempel", "lempel"),
    ("c1", "וְזִיו", "proper name Ziv", "ve-ziv"),
    ("c2", "הַמְּקוֹדֵד", "homograph: ha-mekoded (the encoder) vs ha-mekudad (the encoded)", "ha-mekoded"),
    ("c4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("c5", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c5", "זֶד", "the letter Z, read as zed (as in LZ77)", "zed"),
    ("c5", "דִּיפְלֵייט", "name of a method: DEFLATE", "diflet"),
    ("c5", "זִיפּ", "name of a file format: ZIP", "zip"),
    ("c5", "פִּי", "the letter P, read as its English name (in PNG)", "pi"),
    ("c5", "אֶן", "the letter n, read as its English name", "en"),
    ("c5", "גִ׳י", "the letter g, read as its English name", "ji"),
    ("c5", "וְזִיפּ", "loanword (ZIP)", "ve-zip"),
    ("c5", "כּוּוַּץ", "homograph: kuvats (was compressed) vs kivets (compressed)", "kuvats"),
    ("c5", "הַסֵּדֶר", "homograph: ha-seder (the order) vs ha-sadar (the typesetter)", "ha-seder"),
    ("d1", "הַמְּפַעְנֵחַ", "technical term: ha-mefa'ane'ach (the decoder)", "ha-mefa'ane'ach"),
    ("d3", "הָאֶנְטְרוֹפְּיָה", "loanword (entropy)", "ha-entropya"),
    ("d3", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("d4", "סֵדֶר", "homograph: seder (order) vs sider (he arranged)", "seder"),
    ("d5", "לַנְדְסַט", "proper name Landsat", "landsat"),
    ("f1", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("f1", "סֵדֶר", "homograph: seder (order) vs sider (he arranged)", "seder"),
    ("f2", "וְאֶל", "the letter L, read as its English name (in LZ77)", "ve-el"),
    ("f2", "זֶד", "the letter Z, read as zed (as in LZ77)", "zed"),
    ("f4", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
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
