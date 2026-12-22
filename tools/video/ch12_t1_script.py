"""Apollo chapter 12, topic 1 summary video, "An image is a table of numbers" (2026-12-22): the narration, one row per
change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/t1.script.md). Row format as in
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
Facts, all from topic 1 of the chapter (content/topic-01.html; fact log plan/01-sources.md): up close the landscape is
squares, pixels (picture elements), one shade each, and a number in each: 0 black, 255 white, water around 50, the road
around 100; a greyscale image is a matrix, the chapter's image 120 rows by 160 columns, 19,200 numbers; the course
book's three goals of image processing (enhance, draw conclusions, compress); 8 bits per value give 0 to 255; bit
depth; L = 2^n (n bits, L levels): 8 bits 256, 4 bits 16, 1 bit black and white (f1); banding (false contours) where
the shade changes slowly; bit depth sets shades, not detail (misconception m-bits-detail); Sentinel-2 and Landsat 8 keep
12 bits, 4,096 levels, Landsat 9 14 bits, more than 16,000 (f2, f3); a screen shows 256 levels; the extra bits are for
measuring (very dark water and very bright clouds); a colour pixel is an RGB vector of three numbers 0 to 255; full red
and full green with no blue give yellow, not brown (m-rgb-paint): a screen adds light, three sub-pixel lamps (f40);
(0,0,0) is black and (255,255,255) white, the reverse of the course book (difference from the book, f4); equal values
give grey; 256^3 = 16,777,216 colours in 24 bits; a band per wavelength range, each a matrix; a stack of them is a
multispectral image; Sentinel-2 has 13 bands (f5), the chapter's landscape 4 (blue, green, red, near infrared); a
screen lights only red, green and blue, so every display picks three bands; true colour, false colour (near infrared
to the red lamp, green fields turn bright red); false colour fakes nothing (m-false-fake); image size S = M x N x c x n
(rows, columns, bands, bits per value); a 12-megapixel phone photo, 4,000 x 3,000 x 3 x 8 = 288 million bits, 36 MB
(f38); Sentinel-2: 290 km strip, 13 bands of 12 bits, about 1.3 billion
bits per second (f6); downlink 560 Mbit/s, only in contact (f8).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one: how does a picture become a table of numbers? Here's the whole topic, in short.",
         he="נושא 1: ייצוג תמונה במחשב. איך תמונה הופכת לטבלה של מספרים? הנה כל הנושא, בקיצור.",
         say="נושא אחד: ייצוג תמונה במחשב. איך תמונה הופכת לטבלה של מִסְפָּרִים? הנה כל הנושא, בקיצור.",
         cues=dict(en=["table", "whole"], he=["לטבלה", "הנה"]), hold=0.4),
    # ---- A · The image as a matrix
    dict(id="T1", dur=0.5),
    dict(id="a1", en="Zoom into a satellite image and it breaks into squares. Each square is a pixel, a picture element, with one shade.",
         he="מגדילים תמונת לוויין, והנוף מתפרק לריבועים. כל ריבוע הוא פיקסל, רכיב תמונה, ובכל אחד גוון אחד.",
         cues=dict(en=["squares", "pixel"], he=["לריבועים", "פיקסל"])),
    dict(id="a2", en="And each pixel holds a number: zero for black, two fifty-five for white, greys between. Water is around fifty, the road around a hundred.",
         he="ובתוך כל פיקסל יש מספר: 0 לשחור, 255 ללבן, וביניהם כל גווני האפור. המים סביב 50, הכביש סביב 100.",
         say="ובתוך כל פיקסל יש מִסְפָּר: אפס לשחור, מאתיים חמישים וחמש ללבן, וביניהם כל גווני האפור. המים סביב חמישים, הכביש סביב מאה.",
         cues=dict(en=["number", "zero", "Water"], he=["מספר", "אפס", "המים"])),
    dict(id="a3", en="A greyscale image is a matrix, a table of numbers. The chapter's image is a hundred twenty rows by a hundred sixty columns: nineteen thousand two hundred numbers.",
         he="תמונה בגווני אפור היא מטריצה, טבלה של מספרים. בתמונה של הפרק 120 שורות ו-160 עמודות: 19,200 מספרים.",
         say="תמונה בגווני אפור היא מַטְרִיצָה, טבלה של מִסְפָּרִים. בתמונה של הפרק מאה ועשרים שורות ומאה ושישים עמודות: תשעה עשר אלף ומאתיים מִסְפָּרִים.",
         cues=dict(en=["matrix", "rows", "nineteen"], he=["מטריצה", "שורות", "תשעה"])),
    dict(id="a4", en="The computer has no river and no road, only numbers. And the book's three goals of image processing are to enhance, to draw conclusions and to compress.",
         he="למחשב אין נהר ואין כביש, רק מספרים. ולפי הספר, לעיבוד תמונה שלוש מטרות: לשפר, להסיק מסקנות ולדחוס.",
         say="למחשב אין נהר ואין כביש, רק מִסְפָּרִים. ולפי הַסֵּפֶר, לעיבוד תמונה שלוש מטרות: לשפר, להסיק מסקנות ולדחוס.",
         cues=dict(en=["river", "enhance", "conclusions", "compress"], he=["נהר", "לשפר", "להסיק", "ולדחוס"]), hold=0.5),
    # ---- B · Bit depth
    dict(id="T2", dur=0.5),
    dict(id="b1", en="Why zero to two fifty-five? Because each number is stored in eight bits. The number of bits per value is the bit depth.",
         he="למה דווקא 0 עד 255? כי כל מספר נשמר ב-8 ביטים. מספר הביטים לכל ערך נקרא עומק סיביות.",
         say="למה דווקא אפס עד מאתיים חמישים וחמש? כי כל מִסְפָּר נשמר בשמונה ביטים. מִסְפַּר הביטים לכל ערך נקרא עוֹמֶק סִיבִיּוֹת.",
         cues=dict(en=["eight", "depth"], he=["בשמונה", "עומק"])),
    dict(id="b2", en="The number of levels, L, is two to the power n, where n is the number of bits. Eight bits give two fifty-six levels; four bits, sixteen.",
         he="מספר הרמות, L, הוא 2 בחזקת n, ו-n הוא מספר הביטים. שמונה ביטים נותנים 256 רמות, וארבעה ביטים רק 16.",
         say="מִסְפַּר הרמות, אֶל, הוא שתיים בחזקת אֶן, וְאֶן הוא מִסְפַּר הביטים. שמונה ביטים נותנים מאתיים חמישים ושש רמות, וארבעה ביטים רק שש עשרה.",
         cues=dict(en=["levels", "power", "Eight", "four"], he=["הרמות", "בחזקת", "שמונה", "וארבעה"])),
    dict(id="b3", en="With few levels, bands appear where the shade changes slowly: sharp edges that aren't in the landscape. One bit leaves only black and white.",
         he="עם מעט רמות, איפה שהגוון משתנה לאט מופיעים פסים: גבולות חדים שאין בנוף. בביט אחד נשארים רק שחור ולבן.",
         cues=dict(en=["bands", "One"], he=["פסים", "בביט"])),
    dict(id="b4", en="But the road, the river and the houses keep their place and size. Bit depth sets how many shades there are, not how much detail.",
         he="אבל הכביש, הנהר והבתים נשארים באותו מקום ובאותו גודל. עומק הסיביות קובע כמה גוונים יש, לא כמה פרטים.",
         say="אבל הכביש, הנהר והבתים נשארים באותו מקום ובאותו גודל. עוֹמֶק הַסִּיבִיּוֹת קובע כמה גוונים יש, לא כמה פרטים.",
         cues=dict(en=["road", "shades", "detail"], he=["הכביש", "גוונים", "פרטים"]), hold=0.3),
    dict(id="b5", en="Observation satellites keep more: Sentinel two and Landsat eight twelve bits, four thousand ninety-six levels; Landsat nine fourteen, over sixteen thousand.",
         he="לווייני תצפית שומרים יותר: Sentinel-2 ו-Landsat 8 ב-12 ביטים, 4,096 רמות, ו-Landsat 9 ב-14, יותר מ-16,000.",
         say="לווייני תצפית שומרים יותר: סֶנְטִינֶל שתיים וְלַנְדְסַט שמונה בשנים עשר ביטים, ארבעת אלפים תשעים ושש רמות, וְלַנְדְסַט תשע בארבעה עשר, יותר משישה עשר אלף.",
         cues=dict(en=["Sentinel", "four", "fourteen"], he=["סנטינל", "ארבעת", "בארבעה"])),
    dict(id="b6", en="A screen shows only two fifty-six levels. The extra bits are for measuring: room for very dark water and very bright clouds alike.",
         he="המסך מציג רק 256 רמות. הביטים הנוספים הם למדידה: מקום גם למים כהים מאוד וגם לעננים בהירים.",
         say="המסך מציג רק מאתיים חמישים ושש רמות. הביטים הנוספים הם למדידה: מקום גם למים כהים מאוד וגם לעננים בהירים.",
         cues=dict(en=["screen", "measuring", "water", "clouds"], he=["המסך", "למדידה", "למים", "לעננים"]), hold=0.4),
    # ---- C · Colour: the RGB vector
    dict(id="T3", dur=0.5),
    dict(id="c1", en="In color, a pixel is an RGB vector: three numbers, red, green and blue, each zero to two fifty-five.",
         he="בצבע, כל פיקסל הוא וקטור RGB: שלושה מספרים, אדום, ירוק וכחול, כל אחד מ-0 עד 255.",
         say="בצבע, כל פיקסל הוא וֶקְטוֹר אר ג׳י בי: שלושה מִסְפָּרִים, אדום, ירוק וכחול, כל אחד מאפס עד מאתיים חמישים וחמש.",
         cues=dict(en=["RGB", "red", "green", "blue"], he=["אר", "אדום", "ירוק", "וכחול"])),
    dict(id="c2", en="Guess: what do full red and full green, with no blue, make? Not brown, as with paints. Yellow.",
         he="נחשו: מה נותנים אדום מלא, ירוק מלא, ובלי כחול בכלל? לא חום, כמו בצבעי גואש. צהוב.",
         cues=dict(en=["Guess", "brown", "Yellow"], he=["נחשו", "חום", "צהוב"])),
    dict(id="c3", en="A screen doesn't mix paint, it adds light: three tiny lamps per pixel, and red light plus green light reach the eye as yellow.",
         he="המסך לא מערבב צבעים, הוא מדליק אור: בכל פיקסל שלוש נורות זעירות, ואור אדום ועוד אור ירוק נקלטים בעין כצהוב.",
         cues=dict(en=["light", "three", "yellow"], he=["אור", "שלוש", "כצהוב"])),
    dict(id="c4", en="So zero in all three is black, every lamp off, and two fifty-five in all three is white. The course book has it reversed, but zero light is black.",
         he="לכן אפס בשלושתם הוא שחור, כל הנורות כבויות, ו-255 בשלושתם לבן. בספר הקורס כתוב ההפך, אבל אפס אור הוא שחור.",
         say="לכן אפס בשלושתם הוא שחור, כל הנורות כבויות, ומאתיים חמישים וחמש בשלושתם לבן. בְּסֵפֶר הקורס כתוב ההפך, אבל אפס אור הוא שחור.",
         cues=dict(en=["black", "white", "book"], he=["שחור", "לבן", "בספר"])),
    dict(id="c5", en="Three equal values give grey. In all, over sixteen million colors, in twenty-four bits.",
         he="שלושה ערכים שווים נותנים אפור. ובסך הכול, יותר מ-16 מיליון צבעים, ב-24 ביטים.",
         say="שלושה ערכים שווים נותנים אפור. ובסך הכול, יותר משישה עשר מיליון צבעים, בעשרים וארבעה ביטים.",
         cues=dict(en=["grey", "sixteen"], he=["אפור", "משישה"]), hold=0.4),
    # ---- D · The multispectral image
    dict(id="T4", dur=0.5),
    dict(id="d1", en="A satellite measures more than three colors. Each wavelength range is a band, and each band is its own matrix.",
         he="לוויין תצפית מודד יותר משלושה צבעים. כל תחום אורך גל הוא ערוץ, וכל ערוץ הוא מטריצה משלו.",
         say="לוויין תצפית מודד יותר משלושה צבעים. כל תחום אורך גל הוא ערוץ, וכל ערוץ הוא מַטְרִיצָה משלו.",
         cues=dict(en=["band", "matrix"], he=["ערוץ", "מטריצה"])),
    dict(id="d2", en="A stack of them is a multispectral image. Sentinel two has thirteen bands; the chapter's landscape four, including near infrared.",
         he="ערימה של מטריצות כאלה היא תמונה רב-ספקטרלית. ב-Sentinel-2 יש 13 ערוצים; בנוף של הפרק ארבעה, כולל אינפרה-אדום קרוב.",
         say="ערימה של מַטְרִיצוֹת כאלה היא תמונה רַב-סְפֶּקְטְרָלִית. בְּסֶנְטִינֶל שתיים יש שלושה עשר ערוצים; בנוף של הפרק ארבעה, כולל אינפרה-אדום קרוב.",
         cues=dict(en=["stack", "thirteen", "four"], he=["ערימה", "שלושה", "ארבעה"])),
    dict(id="d3", en="But a screen lights only red, green and blue. So every display is a choice: which three bands go to the three lamps.",
         he="אבל המסך מדליק רק אדום, ירוק וכחול. לכן כל תצוגה היא בחירה: אילו שלושה ערוצים לשלוח לשלוש הנורות.",
         cues=dict(en=["screen", "choice"], he=["המסך", "בחירה"])),
    dict(id="d4", en="In true color, red goes to the red lamp. In false color the infrared goes there, and green fields turn bright red.",
         he="בצבע אמיתי האדום הולך לנורה האדומה. בצבע כוזב שולחים לשם את האינפרה-אדום, והשדות הירוקים נצבעים באדום בוהק.",
         say="בצבע אמיתי האדום הולך לנורה האדומה. בצבע כּוֹזֵב שולחים לְשָׁם את האינפרה-אדום, והשדות הירוקים נצבעים באדום בוהק.",
         cues=dict(en=["true", "false", "red"], he=["אמיתי", "כוזב", "באדום"])),
    dict(id="d5", en="False color fakes nothing: the numbers are the same, only their lamps changed.",
         he="צבע כוזב לא מזייף דבר: המספרים לא השתנו, רק השיוך שלהם לנורות.",
         say="צבע כּוֹזֵב לא מְזַיֵּיף דבר: הַמִּסְפָּרִים לא השתנו, רק השיוך שלהם לנורות.",
         cues=dict(en=["nothing", "numbers"], he=["מזייף", "המספרים"]), hold=0.4),
    # ---- E · How much room an image takes
    dict(id="T5", dur=0.5),
    dict(id="e1", en="An image's size in bits, S, is the rows, times the columns, times the bands, times the bits per value.",
         he="גודל התמונה בביטים, S, הוא מספר השורות, כפול מספר העמודות, כפול מספר הערוצים, כפול הביטים לכל ערך.",
         say="גודל התמונה בביטים, אֶס, הוא מִסְפַּר השורות, כפול מִסְפַּר העמודות, כפול מִסְפַּר הערוצים, כפול הביטים לכל ערך.",
         cues=dict(en=["rows", "columns", "bands", "bits"], he=["השורות", "העמודות", "הערוצים", "הביטים"])),
    dict(id="e2", en="A twelve-megapixel phone photo, four thousand by three thousand, three colors of eight bits: two hundred eighty-eight million bits, thirty-six megabytes.",
         he="דוגמה: צילום טלפון של 12 מגה-פיקסל, 4,000 על 3,000, בשלושה צבעים של 8 ביטים: 288 מיליון ביטים, 36 מגה-בייט.",
         say="דוגמה: צילום טלפון של שנים עשר מגה פיקסל, ארבעת אלפים על שלושת אלפים, בשלושה צבעים של שמונה ביטים: מאתיים שמונים ושמונה מיליון ביטים, שלושים ושישה מגה בייט.",
         cues=dict(en=["phone", "four", "two", "thirty-six"], he=["טלפון", "ארבעת", "מאתיים", "שלושים"])),
    dict(id="e3", en="And a satellite? Sentinel two sees a strip two hundred ninety kilometers wide, in thirteen bands of twelve bits, and makes about one point three billion bits a second.",
         he="ולוויין? Sentinel-2 צופה ברצועה של 290 קילומטר, ב-13 ערוצים של 12 ביטים, ומייצר כ-1.3 מיליארד ביטים בשנייה.",
         say="ולוויין? סֶנְטִינֶל שתיים צופה ברצועה של מאתיים ותשעים קילומטר, בשלושה עשר ערוצים של שנים עשר ביטים, ומייצר כאחת נקודה שלוש מיליארד ביטים בשנייה.",
         cues=dict(en=["strip", "thirteen", "billion"], he=["ברצועה", "בשלושה", "כאחת"])),
    dict(id="e4", en="The downlink carries only five hundred sixty million a second, and only during contact.",
         he="וערוץ ההורדה מעביר רק 560 מיליון בשנייה, ורק בדקות של קשר.",
         say="וערוץ ההורדה מעביר רק חמש מאות ושישים מיליון בשנייה, ורק בדקות של קֶשֶׁר.",
         cues=dict(en=["downlink", "contact"], he=["ההורדה", "קשר"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T6", dur=0.5),
    dict(id="f1", en="Three things to take away. One: an image is a matrix of numbers, and processing is arithmetic on them.",
         he="שלושה דברים לקחת מהנושא. אחד: תמונה היא מטריצה של מספרים, וכל עיבוד הוא חשבון עליהם.",
         say="שלושה דברים לקחת מהנושא. אחד: תמונה היא מַטְרִיצָה של מִסְפָּרִים, וכל עיבוד הוא חשבון עליהם.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="f2", en="Two: n bits give two to the n levels: more shades, not more detail.",
         he="שניים: n ביטים נותנים 2 בחזקת n רמות: עוד גוונים, לא עוד פרטים.",
         say="שניים: אֶן ביטים נותנים שתיים בחזקת אֶן רמות: עוד גוונים, לא עוד פרטים.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="f3", en="Three: a color pixel is three numbers of light, so zero is black; a multispectral image is a stack, and a screen shows three.",
         he="שלושה: פיקסל צבעוני הוא שלושה מספרים של אור, ולכן אפס הוא שחור. ותמונה רב-ספקטרלית היא ערימה, שהמסך מציג שלוש מתוכה.",
         say="שלושה: פיקסל צבעוני הוא שלושה מִסְפָּרִים של אור, ולכן אפס הוא שחור. ותמונה רַב-סְפֶּקְטְרָלִית היא ערימה, שהמסך מציג שלוש מתוכה.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="Next, we count the numbers: why does an image look grey and flat, and how do you bring its contrast back?",
         he="בנושא הבא נספור את המספרים, ונגלה למה תמונה נראית אפורה ושטוחה, ואיך מחזירים לה ניגודיות.",
         say="בנושא הבא נספור את הַמִּסְפָּרִים, ונגלה למה תמונה נראית אפורה ושטוחה, ואיך מחזירים לה ניגודיות.",
         cues=dict(en=["count", "grey", "contrast"], he=["נספור", "אפורה", "ניגודיות"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "e1"],
           "E": ["e2", "e3", "e4", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5", "e1"],
           "E": ["e2", "e3", "e4", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a2", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("a3", "מַטְרִיצָה", "loanword (matrix)", "matritsa"),
    ("a3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a4", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a4", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("b1", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("b1", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("b1", "עוֹמֶק", "homograph: omek (depth) vs amok (deep)", "omek"),
    ("b1", "סִיבִיּוֹת", "technical term: sibiyot (bits, in bit depth)", "sibiyot"),
    ("b2", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("b2", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b2", "אֶן", "the letter n, read as its English name", "en"),
    ("b2", "וְאֶן", "the letter n, read as its English name", "ve-en"),
    ("b2", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("b4", "עוֹמֶק", "homograph: omek (depth) vs amok (deep)", "omek"),
    ("b4", "הַסִּיבִיּוֹת", "technical term: sibiyot (bits, in bit depth)", "ha-sibiyot"),
    ("b5", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("b5", "וְלַנְדְסַט", "proper name Landsat", "ve-landsat"),
    ("b5", "וְלַנְדְסַט", "proper name Landsat", "ve-landsat"),
    ("c1", "וֶקְטוֹר", "loanword (vector)", "vektor"),
    ("c1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("c4", "בְּסֵפֶר", "homograph: be-sefer (in the book) vs be-sapar", "be-sefer"),
    ("d1", "מַטְרִיצָה", "loanword (matrix)", "matritsa"),
    ("d2", "מַטְרִיצוֹת", "loanword (matrices)", "matritsot"),
    ("d2", "רַב-סְפֶּקְטְרָלִית", "technical loanword (multispectral)", "rav-spektralit"),
    ("d2", "בְּסֶנְטִינֶל", "proper name Sentinel", "be-sentinel"),
    ("d4", "כּוֹזֵב", "rare word: kozev (false, in false color)", "kozev"),
    ("d4", "לְשָׁם", "homograph: le-sham (to there) vs le-shem (for the sake of)", "le-sham"),
    ("d5", "כּוֹזֵב", "rare word: kozev (false, in false color)", "kozev"),
    ("d5", "מְזַיֵּיף", "homograph: mezayef (fakes) vs mezuyaf (fake)", "mezayef"),
    ("d5", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("e1", "אֶס", "the letter S, read as its English name", "es"),
    ("e1", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("e1", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("e1", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("e3", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("e4", "קֶשֶׁר", "homograph: kesher (contact, a link) vs kashar (he tied)", "kesher"),
    ("f1", "מַטְרִיצָה", "loanword (matrix)", "matritsa"),
    ("f1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("f2", "אֶן", "the letter n, read as its English name", "en"),
    ("f2", "אֶן", "the letter n, read as its English name", "en"),
    ("f3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("f3", "רַב-סְפֶּקְטְרָלִית", "technical loanword (multispectral)", "rav-spektralit"),
    ("f4", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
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
