"""Apollo chapter 12, topic 2 summary video, "Histogram and contrast" (2026-12-22): the narration, one row per change on
screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/t2.script.md). Row format as in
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
Facts, all from topic 2 of the chapter (content/topic-02.html; fact log plan/01-sources.md): the histogram counts how
many pixels have each value, 0 to 255 along the axis; in the chapter's landscape the tall narrow hill around 74 is the
green fields, the dry fields around 116, ploughed soil 150 to 160, the roofs at the bright end; pixels near 50 are the
river and the woods; the histogram says how many, not where (m-hist-position): shuffled pixels give the same histogram;
contrast is the distance between dark and bright shades; the book's three hard cases: dark (all to the left), bright
(all to the right), grey (one narrow hill); the hazy image: every pixel between 106 and 165, 46 distinct shades of 256;
scattered light in the atmosphere adds about the same to every pixel (chapter 8); a lone tall bar at 0 or 255 marks
clipped pixels; the linear stretch v_new = 255 (v - a) / (b - a), below a to 0, above b to 255 (f29); limits 106 and
165: every difference grows 4.3 times (255 / 59), so 10 levels become 43, nothing clipped; limits 110 and 145: 3% of the
pixels clipped; the usual compromise clips about 2% at each end (QGIS default, f29); after the stretch 36 shades instead
of 46 (m-stretch-adds); the book's "שוויון היסטוגרמה", the usual name השוואת היסטוגרמה; a dark image with a bright
village already spans 4 to 244; the cumulative histogram as the mapping (f28): a pixel darker than 30% of the image gets
30% of the way to 255; value 20 becomes 106 because 42% of the pixels are 20 or darker; the result is roughly flat;
shades drop from 124 to 78; noise in the water is stretched (m-eq-best); display versus measurement: the same field can
get 104 in one image and 180 a week later; a vegetation index from stretched bands means nothing (m-measure-enhanced);
software stretches on screen and keeps the file.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two: the histogram and contrast enhancement. How do you see detail in an image where every pixel is nearly the same shade?",
         he="נושא 2: היסטוגרמה ושיפור ניגודיות. איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?",
         say="נושא שתיים: הִיסְטוֹגְרַמָּה ושיפור ניגודיות. איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?",
         cues=dict(en=["histogram", "detail"], he=["היסטוגרמה", "פרטים"]), hold=0.4),
    # ---- A · The histogram
    dict(id="T1", dur=0.5),
    dict(id="a1", en="You can't read nineteen thousand two hundred numbers, but you can count them: a histogram counts how many pixels have each value.",
         he="אי אפשר לקרוא 19,200 מספרים, אבל אפשר לספור אותם: היסטוגרמה סופרת כמה פיקסלים יש בכל ערך.",
         say="אי אפשר לקרוא תשעה עשר אלף ומאתיים מִסְפָּרִים, אבל אפשר לספור אותם: הִיסְטוֹגְרַמָּה סופרת כמה פיקסלים יש בכל ערך.",
         cues=dict(en=["count", "histogram"], he=["לספור", "היסטוגרמה"])),
    dict(id="a2", en="Along the bottom, the values zero to two fifty-five; the height of each bar is how many pixels have that value.",
         he="על הציר האופקי הערכים מ-0 עד 255, וגובה כל עמודה הוא מספר הפיקסלים בערך הזה.",
         say="על הציר האופקי הערכים מאפס עד מאתיים חמישים וחמש, וגובה כל עמודה הוא מִסְפַּר הפיקסלים בערך הזה.",
         cues=dict(en=["values", "height"], he=["הערכים", "וגובה"])),
    dict(id="a3", en="In our landscape, the tall narrow hill near seventy-four is the green fields; to its right, dry fields and plowed soil, then roofs.",
         he="בנוף שלנו, הגבעה הגבוהה והצרה סביב 74 היא השדות הירוקים. מימינה השדות היבשים והאדמה החרושה, ובקצה הגגות.",
         say="בנוף שלנו, הגבעה הגבוהה והצרה סביב שבעים וארבע היא השדות הירוקים. מימינה השדות היבשים והאדמה החרושה, ובקצה הגגות.",
         cues=dict(en=["hill", "dry", "roofs"], he=["הגבעה", "היבשים", "הגגות"])),
    dict(id="a4", en="Now light up every pixel near fifty: the river and the woods. Water and trees, far apart, share the same bars.",
         he="עכשיו נדליק את הפיקסלים שסביב 50: נדלקים הנהר והחורש. מים ועצים, בשני מקומות רחוקים, באותן עמודות.",
         say="עכשיו נדליק את הפיקסלים שסביב חמישים: נדלקים הנהר והחורש. מים ועצים, בִּשְׁנֵי מקומות רחוקים, באותן עמודות.",
         cues=dict(en=["fifty", "river", "same"], he=["חמישים", "הנהר", "באותן"])),
    dict(id="a5", en="The histogram says how many, not where: shuffle the pixels like cards and you get noise, with the same histogram.",
         he="ההיסטוגרמה אומרת כמה, לא איפה: ערבבו את הפיקסלים כמו קלפים, ויוצא רעש עם אותה היסטוגרמה בדיוק.",
         say="הַהִיסְטוֹגְרַמָּה אומרת כמה, לא איפה: ערבבו את הפיקסלים כמו קלפים, ויוצא רעש עם אותה הִיסְטוֹגְרַמָּה בדיוק.",
         cues=dict(en=["many", "where", "shuffle", "same"], he=["כמה", "איפה", "ערבבו", "אותה"]), hold=0.4),
    # ---- B · What the histogram reveals
    dict(id="T2", dur=0.5),
    dict(id="b1", en="Contrast is the distance between dark and bright shades. In the histogram, it's how wide the hills spread.",
         he="ניגודיות היא המרחק בין הגוונים הכהים לבהירים. בהיסטוגרמה רואים אותה ברוחב שהגבעות תופסות.",
         say="ניגודיות היא המרחק בין הגוונים הכהים לבהירים. בַּהִיסְטוֹגְרַמָּה רואים אותה ברוחב שהגבעות תופסות.",
         cues=dict(en=["Contrast", "wide"], he=["ניגודיות", "ברוחב"])),
    dict(id="b2", en="In a dark image everything is pushed left; in a bright one, right; and in a grey one, a single narrow hill is left in the middle.",
         he="בתמונה כהה הכול דחוק שמאלה. בתמונה בהירה, ימינה. ובתמונה אפורה נשארת גבעה צרה אחת באמצע.",
         cues=dict(en=["dark", "bright", "grey"], he=["כהה", "בהירה", "אפורה"])),
    dict(id="b3", en="In the chapter's hazy image every pixel lies between one hundred six and one sixty-five: just forty-six shades of two fifty-six.",
         he="בתמונת האובך של הפרק כל הפיקסלים בין 106 ל-165, ורק 46 גוונים שונים מתוך 256.",
         say="בתמונת הָאוֹבֶךְ של הפרק כל הפיקסלים בין מאה ושש למאה שישים וחמש, ורק ארבעים ושישה גוונים שונים מתוך מאתיים חמישים ושישה.",
         cues=dict(en=["hazy", "forty-six"], he=["האובך", "ארבעים"])),
    dict(id="b4", en="Haze is common from space: the atmosphere adds about the same light to every pixel, so the hills shift right and squeeze together.",
         he="זה שכיח מהחלל: האטמוספרה מוסיפה לכל פיקסל בערך אותה כמות אור, והגבעות זזות ימינה ונדחסות.",
         say="זה שכיח מהחלל: הָאַטְמוֹסְפֵרָה מוסיפה לכל פיקסל בערך אותה כמות אור, והגבעות זזות ימינה ונדחסות.",
         cues=dict(en=["atmosphere", "shift"], he=["האטמוספרה", "זזות"])),
    dict(id="b5", en="A warning sign: a lone tall bar at zero or two fifty-five. Those pixels hit the end of the scale; their true values are lost.",
         he="וסימן אזהרה: עמודה גבוהה בודדת ב-0 או ב-255. הפיקסלים שם הגיעו לקצה הסקאלה, והערך האמיתי שלהם אבד.",
         say="וסימן אזהרה: עמודה גבוהה בודדת באפס או במאתיים חמישים וחמש. הפיקסלים שָׁם הגיעו לקצה הסקאלה, והערך האמיתי שלהם אָבַד.",
         cues=dict(en=["tall", "end"], he=["גבוהה", "לקצה"]), hold=0.4),
    # ---- C · The linear contrast stretch
    dict(id="T3", dur=0.5),
    dict(id="c1", en="The first fix, the linear stretch: send a lower limit a to zero, an upper limit b to two fifty-five, and everything between along a straight line.",
         he="התיקון הראשון, מתיחה ליניארית: גבול תחתון a הולך ל-0, גבול עליון b הולך ל-255, וכל מה שביניהם בקו ישר.",
         say="התיקון הראשון, מתיחה ליניארית: גבול תחתון אֵיי הולך לאפס, גבול עליון בִּי הולך למאתיים חמישים וחמש, וכל מה שביניהם בקו ישר.",
         cues=dict(en=["stretch", "lower", "straight"], he=["מתיחה", "תחתון", "בקו"])),
    dict(id="c2", en="The new value: two fifty-five times v minus a, over b minus a, with v the old value. Below a, zero; above b, two fifty-five.",
         he="הערך החדש: 255 כפול v פחות a, חלקי b פחות a, כאשר v הוא הערך הישן. מתחת ל-a יוצא 0, ומעל b יוצא 255.",
         say="הערך החדש: מאתיים חמישים וחמש כפול וִי פחות אֵיי, חלקי בִּי פחות אֵיי, כאשר וִי הוא הערך הישן. מתחת לְאֵיי יוצא אפס, ומעל בִּי יוצא מאתיים חמישים וחמש.",
         cues=dict(en=["new", "Below", "above"], he=["החדש", "מתחת", "ומעל"])),
    dict(id="c3", en="With limits at the hill's edges, one hundred six and one sixty-five, every difference grows four point three times: ten levels become forty-three.",
         he="עם גבולות בקצות הגבעה, 106 ו-165, כל הפרש גדל פי 4.3: הפרש של 10 רמות הופך ל-43.",
         say="עם גבולות בקצות הגבעה, מאה ושש ומאה שישים וחמש, כל הפרש גָּדֵל פי ארבע נקודה שלוש: הפרש של עשר רמות הופך לארבעים ושלוש.",
         cues=dict(en=["edges", "four", "ten"], he=["בקצות", "ארבע", "עשר"])),
    dict(id="c4", en="Narrower limits, one ten and one forty-five, add contrast but clip three percent of the pixels to black or white, erasing their differences.",
         he="גבולות צרים יותר, 110 ו-145, מוסיפים ניגודיות, אבל חותכים 3% מהפיקסלים לשחור או ללבן ומוחקים את ההבדלים ביניהם.",
         say="גבולות צרים יותר, מאה ועשר ומאה ארבעים וחמש, מוסיפים ניגודיות, אבל חותכים שלושה אחוזים מהפיקסלים לשחור או ללבן ומוחקים את ההבדלים ביניהם.",
         cues=dict(en=["Narrower", "three", "erasing"], he=["צרים", "שלושה", "ומוחקים"])),
    dict(id="c5", en="So the usual choice clips about two percent at each end. Many programs do this by default.",
         he="לכן חותכים בדרך כלל בערך 2% מכל קצה, וכך עושות תוכנות רבות כברירת מחדל.",
         say="לכן חותכים בדרך כלל בערך שְׁנֵי אחוזים מכל קצה, וכך עושות תוכנות רבות כברירת מחדל.",
         cues=dict(en=["two", "programs"], he=["שני", "תוכנות"])),
    dict(id="c6", en="Then count: thirty-six shades, not forty-six. A stretch pulls shades apart, but never creates a new one.",
         he="ונספור: 36 גוונים במקום 46. מתיחה מרחיקה גוונים זה מזה, אבל לא יוצרת גוון חדש.",
         say="ונספור: שלושים ושישה גוונים במקום ארבעים ושישה. מתיחה מרחיקה גוונים זה מזה, אבל לא יוצרת גוון חדש.",
         cues=dict(en=["count", "thirty-six", "never"], he=["ונספור", "שלושים", "יוצרת"]), hold=0.4),
    # ---- D · Histogram equalization
    dict(id="T4", dur=0.5),
    dict(id="d1", en="Its weakness: it stretches everything equally. A dark image with a bright village already spans four to two forty-four; there's nothing to stretch.",
         he="החולשה: המתיחה מותחת הכול באותה מידה. תמונה כהה עם כפר בהיר כבר פרושה מ-4 עד 244, ואין מה למתוח.",
         say="החולשה: המתיחה מותחת הכול באותה מידה. תמונה כהה עם כפר בהיר כבר פרושה מארבע עד מאתיים ארבעים וארבע, ואין מה למתוח.",
         cues=dict(en=["weakness", "dark", "nothing"], he=["החולשה", "כהה", "למתוח"])),
    dict(id="d2", en="The course book's answer is histogram equalization, which maps every value through the cumulative histogram.",
         he="הספר מציע שוויון היסטוגרמה; השם המקובל הוא השוואת היסטוגרמה. המיפוי שלה הוא ההיסטוגרמה המצטברת.",
         say="הַסֵּפֶר מציע שִׁוְויוֹן הִיסְטוֹגְרַמָּה; השם המקובל הוא הַשְׁוָואַת הִיסְטוֹגְרַמָּה. המיפוי שלה הוא הַהִיסְטוֹגְרַמָּה הַמִּצְטַבֶּרֶת.",
         cues=dict(en=["equalization", "cumulative"], he=["שוויון", "המצטברת"])),
    dict(id="d3", en="For each value, it gives the share of pixels as dark or darker: a pixel darker than thirty percent of the image goes thirty percent of the way up.",
         he="לכל ערך היא נותנת את חלק הפיקסלים שכהים ממנו או שווים לו. פיקסל שכהה מ-30% מהתמונה מקבל 30% מהדרך ל-255.",
         say="לכל ערך היא נותנת את חלק הפיקסלים שכהים ממנו או שווים לו. פיקסל שכהה משלושים אחוז מהתמונה מקבל שלושים אחוז מהדרך למאתיים חמישים וחמש.",
         cues=dict(en=["share", "thirty"], he=["חלק", "משלושים"])),
    dict(id="d4", en="Value twenty becomes one hundred six, since forty-two percent of pixels are that dark or darker. Where pixels crowd, the curve is steep.",
         he="ערך 20 הופך ל-106, כי 42% מהפיקסלים כהים ממנו או שווים לו. איפה שהפיקסלים צפופים העקומה תלולה, והטווח נמתח.",
         say="ערך עשרים הופך למאה ושש, כי ארבעים ושניים אחוז מהפיקסלים כהים ממנו או שווים לו. איפה שהפיקסלים צפופים העקומה תלולה, והטווח נמתח.",
         cues=dict(en=["twenty", "forty-two", "steep"], he=["עשרים", "ארבעים", "תלולה"])),
    dict(id="d5", en="The result is roughly flat, the shades drop again, from one twenty-four to seventy-eight, and the noise is stretched too: the water looks grainy.",
         he="התוצאה שטוחה בערך, הגוונים שוב יורדים, מ-124 ל-78, וגם הרעש נמתח: המים נראים מגורענים.",
         say="התוצאה שטוחה בערך, הגוונים שוב יורדים, ממאה עשרים וארבעה לשבעים ושמונה, וגם הרעש נמתח: המים נראים מגורענים.",
         cues=dict(en=["flat", "seventy-eight", "noise"], he=["שטוחה", "לשבעים", "הרעש"]), hold=0.4),
    # ---- E · Display versus measurement
    dict(id="T5", dur=0.5),
    dict(id="e1", en="All this changed numbers to help the eye. For looking, that's welcome. Before measuring, it's forbidden.",
         he="כל מה שעשינו שינה מספרים כדי שהעין תראה טוב יותר. כשמסתכלים, זה רצוי. לפני שמודדים, זה אסור.",
         say="כל מה שעשינו שינה מִסְפָּרִים כדי שהעין תראה טוב יותר. כשמסתכלים, זה רצוי. לפני שמודדים, זה אסור.",
         cues=dict(en=["eye", "looking", "measuring"], he=["שהעין", "כשמסתכלים", "שמודדים"])),
    dict(id="e2", en="The mapping depends on the image: one field may get one hundred eighty, and a week later one hundred four, just from more clouds.",
         he="המיפוי תלוי בתמונה: אותו שדה יכול לקבל 180, ושבוע אחר כך 104, רק בגלל יותר עננים.",
         say="המיפוי תלוי בתמונה: אותו שדה יכול לקבל מאה ושמונים, ושבוע אחר כך מאה וארבע, רק בגלל יותר עננים.",
         cues=dict(en=["mapping", "hundred", "week", "clouds"], he=["המיפוי", "מאה", "ושבוע", "עננים"])),
    dict(id="e3", en="And a vegetation index, red against infrared, means nothing if each band was stretched differently. So stretch on screen; measure on the original numbers.",
         he="ומדד צמחייה, אדום מול אינפרה-אדום, מאבד משמעות אם כל ערוץ נמתח אחרת. לכן מותחים על המסך, ומודדים על המספרים המקוריים.",
         say="ומדד צמחייה, אדום מול אינפרה-אדום, מאבד משמעות אִם כל ערוץ נמתח אחרת. לכן מותחים על המסך, ומודדים על הַמִּסְפָּרִים המקוריים.",
         cues=dict(en=["vegetation", "screen", "original"], he=["ומדד", "המסך", "המקוריים"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T6", dur=0.5),
    dict(id="f1", en="Three things to take away. One: a histogram counts the pixels at each value; it shows brightness and contrast, not where.",
         he="שלושה דברים לקחת מהנושא. אחד: ההיסטוגרמה סופרת כמה פיקסלים יש בכל ערך. היא מראה בהירות וניגודיות, לא איפה.",
         say="שלושה דברים לקחת מהנושא. אחד: הַהִיסְטוֹגְרַמָּה סופרת כמה פיקסלים יש בכל ערך. היא מראה בהירות וניגודיות, לא איפה.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="f2", en="Two: a stretch spreads a to b over the whole scale and clips the rest; equalization stretches most where pixels crowd, noise included.",
         he="שניים: מתיחה פורשת את a עד b על כל הסקאלה וחותכת את השאר. השוואה מותחת הכי הרבה איפה שהפיקסלים צפופים, גם את הרעש.",
         say="שניים: מתיחה פורשת את אֵיי עד בִּי על כל הסקאלה וחותכת את השאר. הַשְׁוָואָה מותחת הכי הרבה איפה שהפיקסלים צפופים, גם את הרעש.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="f3", en="Three: neither adds information. Enhance to display; measure on the original numbers.",
         he="שלושה: אף אחת מהן לא מוסיפה מידע. משפרים כדי להציג, ומודדים על המספרים המקוריים.",
         say="שלושה: אף אחת מהן לא מוסיפה מידע. משפרים כדי להציג, ומודדים על הַמִּסְפָּרִים המקוריים.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="The stretch pulled the noise apart too. Next: two kinds of noise, and cleaning each pixel with help from its neighbors.",
         he="המתיחה הרחיקה גם את הרעש. בנושא הבא: שני סוגי רעש, וניקוי כל פיקסל בעזרת השכנים שלו.",
         say="המתיחה הרחיקה גם את הרעש. בנושא הבא: שְׁנֵי סוגי רעש, וניקוי כל פיקסל בעזרת השכנים שלו.",
         cues=dict(en=["noise", "two", "neighbors"], he=["הרעש", "שני", "השכנים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("a1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("a1", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("a2", "מִסְפַּר", "construct state: mispar (the number of) vs mesaper (tells)", "mispar"),
    ("a4", "בִּשְׁנֵי", "homograph: bi-shnei (in two of) vs be-sheni (on Monday)", "bi-shnei"),
    ("a5", "הַהִיסְטוֹגְרַמָּה", "loanword (histogram)", "ha-histograma"),
    ("a5", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("b1", "בַּהִיסְטוֹגְרַמָּה", "loanword (histogram)", "ba-histogramma"),
    ("b3", "הָאוֹבֶךְ", "rare word: ovech (haze)", "ha-ovech"),
    ("b4", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("b5", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b5", "אָבַד", "homograph: avad (was lost) vs oved (loses)", "avad"),
    ("c1", "אֵיי", "the letter a (or A), read as its English name", "ei"),
    ("c1", "בִּי", "the letter b (or B), read as its English name", "bi"),
    ("c2", "וִי", "the letter v, read as its English name", "vi"),
    ("c2", "אֵיי", "the letter a (or A), read as its English name", "ei"),
    ("c2", "בִּי", "the letter b (or B), read as its English name", "bi"),
    ("c2", "אֵיי", "the letter a (or A), read as its English name", "ei"),
    ("c2", "וִי", "the letter v, read as its English name", "vi"),
    ("c2", "לְאֵיי", "the letter a, read as its English name", "le-ei"),
    ("c2", "בִּי", "the letter b (or B), read as its English name", "bi"),
    ("c3", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("c5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d2", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("d2", "שִׁוְויוֹן", "the course book's term: shivyon (equality, in histogram equality)", "shivyon"),
    ("d2", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("d2", "הַשְׁוָואַת", "construct state: hashva'at (equalization of)", "hashva'at"),
    ("d2", "הִיסְטוֹגְרַמָּה", "loanword (histogram)", "histograma"),
    ("d2", "הַהִיסְטוֹגְרַמָּה", "loanword (histogram)", "ha-histograma"),
    ("d2", "הַמִּצְטַבֶּרֶת", "technical term: mitstaberet (cumulative)", "ha-mitstaberet"),
    ("e1", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("e3", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("e3", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("f1", "הַהִיסְטוֹגְרַמָּה", "loanword (histogram)", "ha-histograma"),
    ("f2", "אֵיי", "the letter a (or A), read as its English name", "ei"),
    ("f2", "בִּי", "the letter b (or B), read as its English name", "bi"),
    ("f2", "הַשְׁוָואָה", "technical term: hashva'a (equalization); bare form also hashave", "hashva'a"),
    ("f3", "הַמִּסְפָּרִים", "homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell)", "ha-misparim"),
    ("f4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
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
