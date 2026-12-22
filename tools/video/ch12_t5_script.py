"""Apollo chapter 12, topic 5 summary video, "Lossy compression, and on the satellite" (2026-12-22): the narration, one
row per change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/t5.script.md). Row format as in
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
Facts, all from topic 5 of the chapter (content/topic-05.html; fact log plan/01-sources.md): a 12-megapixel phone photo
is 4,000 x 3,000 x 3 x 8 = 288 million bits, 36 MB, saved as a few MB (10 times and more); the course book's two traits
of vision (less sensitive to fine detail, far more sensitive to brightness than to colour); Y = 0.299R + 0.587G +
0.114B (about 30%, 59% and 11%); chroma subsampling, one colour value per 2 x 2 square; with 4 x 4 squares coarse colour
keeps 38% of the data and looks almost like the original, coarse brightness keeps 69% and looks blurred; 8 x 8 blocks,
64 fixed patterns, the DCT gives 64 coefficients; in a smooth field block 6 coefficients rebuild it within about 4
levels and 15 within 2; with all 64 the block returns exactly; the book calls the DCT lossy (not accurate, the loss is
in quantization); 37 / 16 = 2.31, stored 2, decoded 32, an error of 5; 5 / 24 = 0.21, stored 0; zero runs coded like
RLE; JPEG, 1992; quality 50: 87% of coefficients zero, 7.5 times smaller, mean error 3.4 levels; quality 10: 21 times,
block artefacts; quality 50 is not half of anything; Sentinel-2: about 1.3 Gbit/s, X-band downlink 560 Mbit/s, only in
contact; on average 17 minutes of imaging per 101-minute orbit, about 1,326 Gbit; the camera compresses about 2.9 times
(about 450 Mbit/s of imaging), to about 457 Gbit, 13.6 minutes of downlink; without compression almost 40 minutes;
Sentinel-2 uses a lossy wavelet method from the CCSDS 122 family, its ratio tuned per band; the book calls the
advantages "חד משמעיים", in orbit there is a price (computing with little power; in a compressed stream one wrong bit can
corrupt what follows; CCSDS 122 splits the image into independently decoded segments); for measurement the criterion is
sensor noise, not the eye; the book's "lossy, tuned to vision" holds for images meant for viewing; lossless (Landsat 8
and 9, 1.5 to 3 times), near-lossless (added to CCSDS 123 in 2019, planned for the next Landsat at about 3 times).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five: lossy compression, and on the satellite. What do you give up to shrink ten times, and who decides?",
         he="נושא 5: דחיסה מאבדת ועל הלוויין. על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?",
         say="נושא חמש: דחיסה מְאַבֶּדֶת ועל הלוויין. על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?",
         cues=dict(en=["lossy", "decides"], he=["מאבדת", "מחליט"]), hold=0.4),
    # ---- A · What the eye does not see
    dict(id="T1", dur=0.5),
    dict(id="a1", en="A phone photo of thirty-six megabytes is saved as just a few: ten times smaller, or more. The secret: keep only what the eye really sees.",
         he="תמונת טלפון של 36 מגה-בייט נשמרת בכמה מגה-בייט בלבד: פי 10 פחות, ויותר. הסוד: לשמור רק את מה שהעין באמת רואה.",
         say="תמונת טלפון של שלושים ושישה מגה-בייט נשמרת בכמה מגה-בייט בלבד: פי עשרה פחות, ויותר. הסוד: לשמור רק את מה שהעין באמת רואה.",
         cues=dict(en=["thirty-six", "few", "eye"], he=["שלושים", "בכמה", "שהעין"])),
    dict(id="a2", en="The course book names two traits of vision: the eye is less sensitive to fine detail, and far more sensitive to brightness than to color.",
         he="הספר מונה שתי תכונות של הראייה: העין פחות רגישה לפרטים עדינים, ויותר רגישה לבהירות מאשר לצבע.",
         say="הַסֵּפֶר מונה שתי תכונות של הראייה: העין פחות רגישה לפרטים עדינים, ויותר רגישה לבהירות מאשר לצבע.",
         cues=dict(en=["detail", "brightness"], he=["לפרטים", "לבהירות"])),
    dict(id="a3", en="So JPEG splits brightness from color. Brightness, Y, is about thirty percent red, fifty-nine green and eleven blue; two more numbers hold the color.",
         he="לכן JPEG מפריד בהירות מצבע: Y = 0.299R + 0.587G + 0.114B היא הבהירות, ועוד שני מספרים שומרים את הצבע.",
         say="לכן ג׳ייפֶּג מפריד בהירות מצבע. הבהירות היא בערך שלושים אחוז אדום, חמישים ותשעה ירוק ואחד עשר כחול, ועוד שְׁנֵי מִסְפָּרִים שומרים את הצבע.",
         cues=dict(en=["Brightness", "green", "color"], he=["הבהירות", "ירוק", "הצבע"])),
    dict(id="a4", en="Chroma subsampling stores the color coarser. With four-by-four squares, coarse color keeps thirty-eight percent of the data and looks almost original; coarse brightness keeps sixty-nine, and looks blocky.",
         he="דגימת צבע מופחתת שומרת את הצבע גס יותר. בריבועים של 4 על 4, צבע גס שומר 38% מהנתונים ונראה כמעט כמו המקור, ובהירות גסה שומרת 69% ונראית מלאה ריבועים.",
         say="דגימת צבע מופחתת שומרת את הצבע גס יותר. בריבועים של ארבע על ארבע, צבע גס שומר שלושים ושמונה אחוז מהנתונים ונראה כמעט כמו המקור, ובהירות גסה שומרת שישים ותשעה אחוז ונראית מלאה ריבועים.",
         cues=dict(en=["coarser", "thirty-eight", "sixty-nine"], he=["גס", "שלושים", "שישים"]), hold=0.4),
    # ---- B · DCT: the block as a sum of patterns
    dict(id="T2", dur=0.5),
    dict(id="b1", en="For detail, JPEG cuts the image into eight-by-eight blocks, each a sum of sixty-four fixed patterns, from flat to ever faster waves.",
         he="לפרטים, JPEG מחלק את התמונה לבלוקים של 8 על 8, וכל בלוק הוא סכום של 64 דוגמאות קבועות: מאחידה ועד גלים מהירים.",
         say="לפרטים, ג׳ייפֶּג מחלק את התמונה לבלוקים של שמונה על שמונה, וכל בלוק הוא סכום של שישים וארבע דּוּגְמָאוֹת קבועות: מאחידה ועד גלים מהירים.",
         cues=dict(en=["blocks", "sixty-four", "waves"], he=["לבלוקים", "שישים", "גלים"])),
    dict(id="b2", en="The math that finds how much of each pattern is in a block is the D-C-T, and it gives sixty-four coefficients.",
         he="החשבון שמוצא כמה מכל דוגמה יש בבלוק הוא DCT, והוא נותן 64 מקדמים.",
         say="החשבון שמוצא כמה מכל דּוּגְמָה יש בבלוק הוא די סי טי, והוא נותן שישים וארבעה מְקַדְּמִים.",
         cues=dict(en=["D-C-T", "coefficients"], he=["די", "מקדמים"])),
    dict(id="b3", en="In a smooth field block, six coefficients rebuild it within about four levels. A village block needs more: its details live in the high coefficients.",
         he="בבלוק חלק של שדה, 6 מקדמים מחזירים אותו בשגיאה של כ-4 רמות. בבלוק של הכפר צריך יותר: הפרטים נמצאים במקדמים הגבוהים.",
         say="בבלוק חלק של שדה, שישה מְקַדְּמִים מחזירים אותו בשגיאה של בערך ארבע רמות. בבלוק של הכפר צריך יותר: הפרטים נמצאים בַּמְּקַדְּמִים הגבוהים.",
         cues=dict(en=["six", "village"], he=["שישה", "הכפר"])),
    dict(id="b4", en="The course book calls the DCT lossy. Not quite: sixty-four numbers go in, sixty-four come out, and the block returns exactly. The loss comes next.",
         he="לפי הספר, DCT היא שיטה מאבדת. זה לא מדויק: 64 מספרים נכנסים, 64 יוצאים, והבלוק חוזר בדיוק. האובדן קורה בשלב הבא.",
         say="לפי הַסֵּפֶר, די סי טי היא שיטה מְאַבֶּדֶת. זה לא מדויק: שישים וארבעה מִסְפָּרִים נכנסים, שישים וארבעה יוצאים, והבלוק חוזר בדיוק. האובדן קורה בשלב הבא.",
         cues=dict(en=["book", "sixty-four", "next"], he=["הספר", "שישים", "הבא"]), hold=0.4),
    # ---- C · JPEG: quantizing the coefficients
    dict(id="T3", dur=0.5),
    dict(id="c1", en="JPEG quantizes: it divides each coefficient by a number from a fixed table and rounds, with large divisors for the fast patterns.",
         he="JPEG מכמת: מחלק כל מקדם במספר מטבלה קבועה ומעגל לשלם, ולדוגמאות המהירות המחלק גדול.",
         say="ג׳ייפֶּג מכמת: מחלק כל מְקַדֵּם בְּמִסְפָּר מטבלה קבועה ומעגל לַשָּׁלֵם, וְלַדּוּגְמָאוֹת המהירות המחלק גדול.",
         cues=dict(en=["quantizes", "fast"], he=["מכמת", "המהירות"])),
    dict(id="c2", en="Thirty-seven over a divisor of sixteen is two point three one: stored as two, back as thirty-two, an error of five. Five over twenty-four: stored as zero, the pattern gone.",
         he="37 חלקי 16 הם 2.31: נשמר 2, וחוזר 32, שגיאה של 5. ו-5 חלקי 24: נשמר 0, והדוגמה נעלמת.",
         say="שלושים ושבע חלקי שש עשרה הם שתיים נקודה שלוש אחת: נשמר שתיים, וחוזר שלושים ושתיים, שגיאה של חמש. וחמש חלקי עשרים וארבע: נשמר אפס, וְהַדּוּגְמָה נעלמת.",
         cues=dict(en=["Thirty-seven", "twenty-four", "gone"], he=["שלושים", "עשרים", "נעלמת"])),
    dict(id="c3", en="Here, and only here, information is lost. The zeros form long runs, written much like RLE. That's JPEG, the standard from nineteen ninety-two.",
         he="כאן, ורק כאן, המידע הולך לאיבוד. האפסים יוצרים רצפים ארוכים, שנכתבים כמו RLE. זה JPEG, התקן מ-1992.",
         say="כאן, ורק כאן, המידע הולך לאיבוד. האפסים יוצרים רצפים ארוכים, שנכתבים כמו אר אל אי. זה ג׳ייפֶּג, התקן מאלף תשע מאות תשעים ושתיים.",
         cues=dict(en=["only", "zeros", "standard"], he=["ורק", "האפסים", "התקן"])),
    dict(id="c4", en="At quality fifty, eighty-seven percent of the coefficients are zero: seven and a half times smaller, with an error of three point four levels. At quality ten, twenty-one times, and blocks show.",
         he="באיכות 50 מתאפסים 87% מהמקדמים: קטן פי 7.5, ושגיאה של 3.4 רמות. באיכות 10, פי 21, ורואים בלוקים.",
         say="באיכות חמישים מתאפסים שמונים ושבעה אחוז מֵהַמְּקַדְּמִים: קטן פי שבעה וחצי, ושגיאה של שלוש נקודה ארבע רמות. באיכות עשר, פי עשרים ואחד, ורואים בלוקים.",
         cues=dict(en=["fifty", "seven", "ten"], he=["חמישים", "שבעה", "עשר"])),
    dict(id="c5", en="And quality fifty isn't half of anything: it only tunes the table.",
         he="ואיכות 50 היא לא חצי מכלום: היא רק מכוונת את הטבלה.",
         say="ואיכות חמישים היא לא חצי מכלום: היא רק מכוונת את הטבלה.",
         cues=dict(en=["half", "tunes"], he=["חצי", "מכוונת"]), hold=0.4),
    # ---- D · Compression on the satellite
    dict(id="T4", dur=0.5),
    dict(id="d1", en="On the satellite: Sentinel two makes about one point three billion bits a second, but its X-band downlink carries five hundred sixty million, only during contact.",
         he="ועל הלוויין: Sentinel-2 מייצר כ-1.3 גיגה-ביט בשנייה, אבל ערוץ ההורדה בתחום X מעביר 560 מגה-ביט בשנייה, ורק בזמן קשר.",
         say="ועל הלוויין: סֶנְטִינֶל שתיים מייצר בערך אחת נקודה שלוש גיגה-ביט בשנייה, אבל ערוץ ההורדה בתחום אֶקְס מעביר חמש מאות ושישים מגה-ביט בשנייה, ורק בזמן קשר.",
         cues=dict(en=["Sentinel", "five", "contact"], he=["סנטינל", "חמש", "קשר"])),
    dict(id="d2", en="Seventeen minutes of imaging per orbit collect about one thousand three hundred twenty-six gigabits. Compressed about two point nine times, that's thirteen point six minutes of downlink; without compression, almost forty.",
         he="ב-17 דקות צילום בכל הקפה נאספים כ-1,326 גיגה-ביט. דחיסה של פי 2.9 הופכת אותם ל-13.6 דקות הורדה. בלי דחיסה: כמעט 40.",
         say="בשבע עשרה דקות צילום בכל הַקָּפָה נאספים בערך אלף שלוש מאות עשרים ושישה גיגה-ביט. דחיסה של פי שתיים נקודה תשע הופכת אותם לשלוש עשרה נקודה שש דקות הורדה. בלי דחיסה: כמעט ארבעים.",
         cues=dict(en=["Seventeen", "two", "thirteen", "without"], he=["עשרה", "שתיים", "לשלוש", "בלי"])),
    dict(id="d4", en="Sentinel two uses a lossy wavelet method from the C-C-S-D-S one twenty-two family, its ratio tuned for each band.",
         he="ב-Sentinel-2 הדחיסה היא התמרת גלים מאבדת, מהמשפחה של תקן CCSDS 122, ויחס הדחיסה מכוון לכל ערוץ.",
         say="בְּסֶנְטִינֶל שתיים הדחיסה היא הַתְמָרַת גלים מְאַבֶּדֶת, מהמשפחה של תקן סי סי אס די אס מאה עשרים ושתיים, ויחס הדחיסה מכוון לכל ערוץ.",
         cues=dict(en=["wavelet", "band"], he=["גלים", "ערוץ"])),
    dict(id="d5", en="The book calls compression's advantages clear-cut. In orbit there's a price: computing with little power, and one wrong bit can spoil everything after it.",
         he="הספר קורא ליתרונות הדחיסה חד משמעיים. על הלוויין יש לה מחיר: חישוב עם מעט חשמל, וביט שגוי אחד משבש את כל מה שאחריו.",
         say="הַסֵּפֶר קורא ליתרונות הדחיסה חד משמעיים. על הלוויין יש לה מחיר: חישוב עם מעט חשמל, וביט שגוי אחד משבש את כל מה שאחריו.",
         cues=dict(en=["price", "bit"], he=["מחיר", "וביט"]), hold=0.5),
    # ---- E · What to compress, and how
    dict(id="T5", dur=0.5),
    dict(id="e1", en="A satellite image is a measurement, often read by calculations that see what the eye misses. So the criterion is sensor noise, not the eye.",
         he="תמונת לוויין היא מדידה, ולעתים קוראים אותה חישובים, שרואים גם מה שהעין מפספסת. לכן הקריטריון הוא רעש החיישן, לא העין.",
         say="תמונת לוויין היא מדידה, ולעתים קוראים אותה חישובים, שרואים גם מה שהעין מפספסת. לכן הַקְּרִיטֶרְיוֹן הוא רעש החיישן, לא העין.",
         cues=dict(en=["measurement", "criterion"], he=["מדידה", "הקריטריון"])),
    dict(id="e2", en="The book says images are usually compressed for the eye. True for viewing. For measurement: lossless, near-lossless, or lossy tuned to sensor noise.",
         he="הספר כותב שתמונות נדחסות לרוב לפי העין. זה נכון לצפייה. למדידה: משמרת, כמעט משמרת, או מאבדת לפי רעש החיישן.",
         say="הַסֵּפֶר כותב שתמונות נדחסות לרוב לפי העין. זה נכון לצפייה. למדידה: מְשַׁמֶּרֶת, כמעט מְשַׁמֶּרֶת, או מְאַבֶּדֶת לפי רעש החיישן.",
         cues=dict(en=["book", "viewing", "measurement"], he=["הספר", "לצפייה", "למדידה"])),
    dict(id="e3", en="Lossless, as on Landsat eight and nine, reaches one and a half to three. Near-lossless keeps every pixel within a set amount, below the sensor noise, and reaches about three.",
         he="משמרת, כמו בלנדסט 8 ו-9, מגיעה לפי 1.5 עד 3. כמעט משמרת שומרת כל פיקסל בתוך כמות קבועה, קטנה מרעש החיישן, ומגיעה לפי 3 בערך.",
         say="מְשַׁמֶּרֶת, כמו בְּלַנְדְסַט שמונה ותשע, מגיעה לפי אחד וחצי עד שלושה. כמעט מְשַׁמֶּרֶת שומרת כל פיקסל בתוך כמות קבועה, קטנה מרעש החיישן, ומגיעה לפי שלושה בערך.",
         cues=dict(en=["Lossless", "Near-lossless", "about"], he=["משמרת", "כמעט", "בערך"])),
    dict(id="e4", en="A decision about compression is always a decision about purpose: who will use the image, and what they need to see in it.",
         he="החלטה על דחיסה היא תמיד החלטה על מטרה: מי ישתמש בתמונה, ומה הוא צריך לראות בה.",
         cues=dict(en=["purpose", "see"], he=["מטרה", "לראות"]), hold=0.5),
    # ---- F · Three things to take away; the chapter summary
    dict(id="T6", dur=0.5),
    dict(id="f1", en="Three things to take away. One: lossy compression gives up what the eye sees least: color, and fine detail.",
         he="שלושה דברים לקחת מהנושא. אחד: דחיסה מאבדת מוותרת על מה שהעין רואה פחות: צבע, ופרטים עדינים.",
         say="שלושה דברים לקחת מהנושא. אחד: דחיסה מְאַבֶּדֶת מוותרת על מה שהעין רואה פחות: צבע, ופרטים עדינים.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="f2", en="Two: in JPEG the DCT loses nothing; the loss is in quantization, where most coefficients round to zero.",
         he="שניים: ב-JPEG ה-DCT לא מאבדת דבר. האובדן קורה בכימוי, שבו רוב המקדמים מתעגלים לאפס.",
         say="שניים: בְּג׳ייפֶּג די סי טי לא מְאַבֶּדֶת דבר. האובדן קורה בַּכִּימּוּי, שבו רוב הַמְּקַדְּמִים מתעגלים לאפס.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="f3", en="Three: on a satellite, compression is part of the data budget, and for measurement, the criterion is sensor noise.",
         he="שלושה: על הלוויין הדחיסה היא חלק מתקציב הנתונים, ולתמונות מדידה הקריטריון הוא רעש החיישן.",
         say="שלושה: על הלוויין הדחיסה היא חלק מתקציב הנתונים, ולתמונות מדידה הַקְּרִיטֶרְיוֹן הוא רעש החיישן.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="That's the whole road from landscape to file. In the chapter summary, you'll plan an imaging satellite's compression and downlink yourself.",
         he="זו כל הדרך מהנוף אל הקובץ. בסיכום הפרק תתכננו בעצמכם את הדחיסה וההורדה של לוויין צילום.",
         cues=dict(en=["road", "summary", "plan"], he=["הדרך", "בסיכום", "תתכננו"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "d1"],
           "D": ["d2", "d4", "d5", "e1", "e2"],
           "E": ["e3", "e4", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "d1"],
           "D": ["d2", "d4", "d5", "e1", "e2"],
           "E": ["e3", "e4", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("a2", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("a3", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("a3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a3", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b1", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("b1", "דּוּגְמָאוֹת", "technical sense: dugmaot (patterns)", "dugmaot"),
    ("b2", "דּוּגְמָה", "homograph: dugma (a pattern, an example) vs dagam (he sampled)", "dugma"),
    ("b2", "מְקַדְּמִים", "homograph: mekadmim (coefficients) vs mukdamim (early)", "mekadmim"),
    ("b3", "מְקַדְּמִים", "homograph: mekadmim (coefficients) vs mukdamim (early)", "mekadmim"),
    ("b3", "בַּמְּקַדְּמִים", "homograph: ba-mekadmim (in the coefficients) vs mukdamim (early)", "ba-mekadmim"),
    ("b4", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("b4", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("b4", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("c1", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("c1", "מְקַדֵּם", "homograph: mekadem (a coefficient) vs mukdam (early)", "mekadem"),
    ("c1", "בְּמִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "be-mispar"),
    ("c1", "לַשָּׁלֵם", "homograph: la-shalem (to a whole number) vs le-shalem (to pay)", "la-shalem"),
    ("c1", "וְלַדּוּגְמָאוֹת", "technical sense: dugmaot (patterns)", "ve-la-dugmaot"),
    ("c2", "וְהַדּוּגְמָה", "homograph: dugma (a pattern) vs dagam (he sampled)", "ve-ha-dugma"),
    ("c3", "ג׳ייפֶּג", "acronym JPEG, read as one word", "jeipeg"),
    ("c4", "מֵהַמְּקַדְּמִים", "homograph: ha-mekadmim (the coefficients) vs mukdamim (early)", "me-ha-mekadmim"),
    ("d1", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("d1", "אֶקְס", "the letter X, read as its English name (X band)", "ex"),
    ("d2", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("d4", "בְּסֶנְטִינֶל", "proper name Sentinel", "be-sentinel"),
    ("d4", "הַתְמָרַת", "technical term: hatmarat (transform of)", "hatmarat"),
    ("d4", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("d5", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("e1", "הַקְּרִיטֶרְיוֹן", "loanword (criterion)", "ha-kriteryon"),
    ("e2", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("e2", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("e2", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("e2", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("e3", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("e3", "בְּלַנְדְסַט", "proper name Landsat", "be-landsat"),
    ("e3", "מְשַׁמֶּרֶת", "homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard)", "meshameret"),
    ("f1", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("f2", "בְּג׳ייפֶּג", "acronym JPEG, read as one word", "be-jeipeg"),
    ("f2", "מְאַבֶּדֶת", "technical term: me'abedet (lossy, losing)", "me'abedet"),
    ("f2", "בַּכִּימּוּי", "technical term: kimui (quantization)", "ba-kimui"),
    ("f2", "הַמְּקַדְּמִים", "homograph: ha-mekadmim (the coefficients) vs mukdamim (early)", "ha-mekadmim"),
    ("f3", "הַקְּרִיטֶרְיוֹן", "loanword (criterion)", "ha-kriteryon"),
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
