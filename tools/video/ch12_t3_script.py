"""Apollo chapter 12, topic 3 summary video, "Noise, filtering and sharpening" (2026-12-22): the narration, one row per
change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch12_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/12-image-processing-and-compression/videos/t3.script.md). Row format as in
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
Facts, all from topic 3 of the chapter (content/topic-03.html; fact log plan/01-sources.md): every pixel is a
measurement with a small error; Gaussian noise moves every pixel a little, small deviations common and large ones rare
(a bell curve), the thermal noise of the sensor's electronics (chapter 9); salt-and-pepper noise (the course book's
description) sends random pixels to 0 or 255 and leaves the rest exact: dead detectors stuck on black or white, or a
flipped high bit in transmission, which moves a pixel by 128 levels; neighbouring pixels are usually alike, noise is
random; a window (kernel), usually 3 by 3, slides over the image and writes one number per place into a new image; mean
filter; median filter (the book's "פילטר חציוני"): sort nine values, take the fifth; the worked example 93 x3, 85 x2,
77 x3 and a 0 of noise: sum 680, mean 75.6, median 85, the true value 85; with 10% salt and pepper a 3 by 3 mean takes
the error from 43 levels to 16 and the median below 6; with Gaussian noise the mean takes it from 20 to below 9 and the
median does a little worse; the median keeps edges; 3 by 3 gives the best result for every noise (only the mean on
salt and pepper improves one more step, at 5 by 5); at 9 by 9 the houses vanish; unsharp masking g = f + k (f - f-bar);
at k = 1 halos appear and the noise on the green field nearly doubles; at k = 3 the halos around the roofs pass 255 and
are clipped; sharpening adds no detail (the licence plate in the movies).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three: noise, filtering and sharpening. How do you clean an image without erasing its details?",
         he="נושא 3: רעש, סינון וחידוד. איך מנקים תמונה בלי למחוק את הפרטים?",
         say="נושא שלוש: רעש, סינון וחידוד. איך מנקים תמונה בלי למחוק את הפרטים?",
         cues=dict(en=["noise", "clean"], he=["רעש", "מנקים"]), hold=0.4),
    # ---- A · Noise in the image
    dict(id="T1", dur=0.5),
    dict(id="a1", en="Every pixel is a measurement with a small error. A noisy pixel is a wrong number, and we don't know the right one.",
         he="כל פיקסל הוא מדידה עם טעות קטנה. פיקסל עם רעש הוא מספר שגוי, ואת הנכון אנחנו לא יודעים.",
         say="כל פיקסל הוא מדידה עם טעות קטנה. פיקסל עם רעש הוא מִסְפָּר שגוי, ואת הנכון אנחנו לא יודעים.",
         cues=dict(en=["measurement", "wrong"], he=["מדידה", "שגוי"])),
    dict(id="a2", en="Gaussian noise moves every pixel a little, up or down, on a bell curve: small steps common, big ones rare. It's the sensor's electronic noise, from chapter nine.",
         he="רעש גאוסי מזיז כל פיקסל קצת, למעלה או למטה, לפי עקומת פעמון: סטיות קטנות שכיחות, וגדולות נדירות. זה הרעש של האלקטרוניקה בחיישן, מפרק 9.",
         say="רעש גָּאוּסִי מזיז כל פיקסל קצת, למעלה או למטה, לפי עקומת פעמון: סטיות קטנות שכיחות, וגדולות נדירות. זה הרעש של האלקטרוניקה בחיישן, מפרק תשע.",
         cues=dict(en=["Gaussian", "bell", "electronic"], he=["גאוסי", "פעמון", "האלקטרוניקה"])),
    dict(id="a3", en="Salt-and-pepper noise sends a few random pixels to zero or two fifty-five and leaves the rest exact: a dead detector, or a flipped high bit, worth one hundred twenty-eight levels.",
         he="רעש מלח ופלפל שולח פיקסלים אקראיים ל-0 או ל-255, והשאר מדויקים: גלאי פגום, או ביט גבוה שהתהפך בשידור, ששווה 128 רמות.",
         say="רעש מלח ופלפל שולח פיקסלים אקראיים לאפס או למאתיים חמישים וחמש, והשאר מדויקים: גלאי פגום, או ביט גבוה שהתהפך בשידור, ששווה מאה עשרים ושמונה רמות.",
         cues=dict(en=["Salt-and-pepper", "zero", "detector", "bit"], he=["מלח", "לאפס", "גלאי", "ביט"])),
    dict(id="a4", en="Along one row: Gaussian noise makes the line tremble everywhere; salt and pepper leaves it exact, with a few spikes to the floor or the ceiling.",
         he="לאורך שורה אחת: בגאוסי הקו רועד לכל אורכו, ובמלח ופלפל הוא מדויק, עם כמה קוצים עד הרצפה או התקרה.",
         say="לאורך שורה אחת: בַּגָּאוּסִי הקו רועד לכל אורכו, ובמלח ופלפל הוא מדויק, עם כמה קוצים עד הרצפה או התקרה.",
         cues=dict(en=["tremble", "spikes"], he=["רועד", "קוצים"]), hold=0.4),
    # ---- B · Neighbours and the window
    dict(id="T2", dur=0.5),
    dict(id="b1", en="The idea behind every filter: neighboring pixels are usually alike, while noise is random, different in each one.",
         he="הרעיון מאחורי כל המסננים: פיקסלים שכנים בדרך כלל דומים, והרעש אקראי, ובכל פיקסל הוא אחר.",
         cues=dict(en=["neighboring", "random"], he=["שכנים", "אקראי"])),
    dict(id="b2", en="The tool is a window, or kernel, usually three by three. It slides across the image, computing one number at each place into a new image.",
         he="הכלי הוא חלון, או גרעין, בדרך כלל 3 על 3 סביב הפיקסל. מעבירים אותו על התמונה, ובכל מקום מחשבים מספר אחד לתמונה חדשה.",
         say="הכלי הוא חלון, או גַּרְעִין, בדרך כלל שלוש על שלוש סביב הפיקסל. מעבירים אותו על התמונה, ובכל מקום מחשבים מִסְפָּר אחד לתמונה חדשה.",
         cues=dict(en=["window", "three", "slides", "new"], he=["חלון", "שלוש", "מעבירים", "חדשה"])),
    dict(id="b3", en="A mean filter takes the average of the window. A median filter sorts the nine values and takes the middle one, the fifth.",
         he="מסנן ממוצע לוקח את הממוצע של החלון. מסנן חציוני, בלשון הספר פילטר חציוני, מסדר את תשעת הערכים ולוקח את החמישי, האמצעי.",
         say="מסנן ממוצע לוקח את הממוצע של החלון. מסנן חֶצְיוֹנִי, בלשון הַסֵּפֶר פילטר חֶצְיוֹנִי, מסדר את תשעת הערכים ולוקח את החמישי, האמצעי.",
         cues=dict(en=["mean", "median", "fifth"], he=["ממוצע", "חציוני", "החמישי"])),
    dict(id="b4", en="An example: ninety-three three times, eighty-five twice, seventy-seven three times, and in the middle, a zero of noise.",
         he="דוגמה: שלוש פעמים 93, פעמיים 85, שלוש פעמים 77, ובמרכז 0 של רעש.",
         say="דּוּגְמָה: שלוש פעמים תשעים ושלוש, פעמיים שמונים וחמש, שלוש פעמים שבעים ושבע, ובמרכז אפס של רעש.",
         cues=dict(en=["ninety-three", "zero"], he=["תשעים", "אפס"])),
    dict(id="b5", en="The sum is six hundred eighty; the mean, seventy-five point six. Sorted, the fifth value is eighty-five, exactly the value without noise.",
         he="הסכום 680, והממוצע 75.6. בסדר עולה, החמישי הוא 85: בדיוק הערך בלי רעש.",
         say="הסכום שש מאות ושמונים, והממוצע שבעים וחמש נקודה שש. בסדר עולה, החמישי הוא שמונים וחמש: בדיוק הערך בלי רעש.",
         cues=dict(en=["sum", "fifth", "exactly"], he=["הסכום", "החמישי", "בדיוק"])),
    dict(id="b6", en="One noisy pixel pulled the mean down almost ten levels, and didn't move the median at all: the zero stays at the end of the list.",
         he="פיקסל רעש אחד משך את הממוצע כמעט עשר רמות למטה, ואת החציון לא הזיז בכלל: האפס נשאר בקצה הרשימה.",
         say="פיקסל רעש אחד משך את הממוצע כמעט עשר רמות למטה, ואת הַחֶצְיוֹן לא הזיז בכלל: האפס נשאר בקצה הרשימה.",
         cues=dict(en=["mean", "median"], he=["הממוצע", "החציון"]), hold=0.4),
    # ---- C · Mean filter versus median filter
    dict(id="T3", dur=0.5),
    dict(id="c1", en="Now guess: with ten percent salt and pepper, which three-by-three filter cleans better, mean or median?",
         he="עכשיו נחשו: כש-10% מהפיקסלים הם מלח ופלפל, איזה מסנן של 3 על 3 ינקה טוב יותר, ממוצע או חציון?",
         say="עכשיו נחשו: כשעשרה אחוזים מהפיקסלים הם מלח ופלפל, איזה מסנן של שלוש על שלוש ינקה טוב יותר, ממוצע או חֶצְיוֹן?",
         cues=dict(en=["guess"], he=["נחשו"]), hold=0.8),
    dict(id="c2", en="The mean smears each white dot into a grey stain: error from forty-three levels to sixteen. The median: under six. The dots just vanish.",
         he="הממוצע מורח כל נקודה לבנה לכתם אפור: השגיאה יורדת מ-43 רמות ל-16. החציון: לפחות מ-6. הנקודות פשוט נעלמות.",
         say="הממוצע מורח כל נקודה לבנה לכתם אפור: השגיאה יורדת מארבעים ושלוש רמות לשש עשרה. הַחֶצְיוֹן: לפחות משש. הנקודות פשוט נעלמות.",
         cues=dict(en=["smears", "sixteen", "median"], he=["מורח", "עשרה", "החציון"])),
    dict(id="c3", en="With Gaussian noise it flips: the mean takes the error from twenty to under nine, the median a bit less: small errors in all directions cancel in an average.",
         he="ברעש גאוסי זה מתהפך: הממוצע מוריד את השגיאה מ-20 לפחות מ-9, והחציון קצת פחות, כי טעויות קטנות לכל הכיוונים מתקזזות בממוצע.",
         say="ברעש גָּאוּסִי זה מתהפך: הממוצע מוריד את השגיאה מעשרים לפחות מתשע, וְהַחֶצְיוֹן קצת פחות, כי טעויות קטנות לכל הכיוונים מתקזזות בממוצע.",
         cues=dict(en=["Gaussian", "twenty", "cancel"], he=["גאוסי", "מעשרים", "מתקזזות"])),
    dict(id="c4", en="And the median keeps edges: at a border between fields, the mean smears an in-between value, while the median picks from the larger group, so the edge stays sharp.",
         he="והחציון שומר על קצוות: על גבול בין שדות הממוצע נותן ערך ביניים ומורח אותו, והחציון בוחר מהקבוצה הגדולה בחלון, והגבול נשאר חד.",
         say="וְהַחֶצְיוֹן שומר על קצוות: על גבול בין שדות הממוצע נותן ערך ביניים ומורח אותו, וְהַחֶצְיוֹן בוחר מהקבוצה הגדולה בחלון, והגבול נשאר חד.",
         cues=dict(en=["border", "smears", "sharp"], he=["גבול", "ומורח", "חד"])),
    dict(id="c5", en="A bigger window removes more noise and more detail: at nine by nine the houses vanish too. Three by three does best; choose the smallest window that's enough.",
         he="חלון גדול מנקה יותר רעש ומוחק יותר פרטים: ב-9 על 9 נעלמים גם הבתים. 3 על 3 נותן את התוצאה הטובה ביותר. בוחרים את החלון הקטן שמספיק.",
         say="חלון גדול מנקה יותר רעש ומוחק יותר פרטים: בתשע על תשע נעלמים גם הבתים. שלוש על שלוש נותן את התוצאה הטובה ביותר. בוחרים את החלון הקטן שמספיק.",
         cues=dict(en=["bigger", "nine", "Three"], he=["גדול", "בתשע", "שלוש"]), hold=0.4),
    # ---- D · Sharpening
    dict(id="T4", dur=0.5),
    dict(id="d1", en="The opposite problem is blur: optics smear light, so edges are softer than in the landscape. Sharpening tries to restore them.",
         he="הבעיה ההפוכה היא טשטוש: כל אופטיקה מורחת את האור, והקצוות רכים מכפי שהם בנוף. חידוד מנסה להחזיר את החדות.",
         say="הבעיה ההפוכה היא טשטוש: כל אוֹפְּטִיקָה מורחת את האור, והקצוות רכים מכפי שהם בנוף. חידוד מנסה להחזיר את החדות.",
         cues=dict(en=["blur", "Sharpening"], he=["טשטוש", "חידוד"])),
    dict(id="d2", en="The common method, unsharp masking: blur the image on purpose and subtract the blurred copy; only the edges are left.",
         he="השיטה הנפוצה היא מסכה לא חדה: מטשטשים את התמונה בכוונה, מחסרים את הגרסה המטושטשת מהמקורית, ונשארים רק הקצוות.",
         say="השיטה הנפוצה היא מַסֵּכָה לא חדה: מטשטשים את התמונה בכוונה, מחסרים את הגרסה המטושטשת מהמקורית, ונשארים רק הקצוות.",
         cues=dict(en=["unsharp", "subtract", "edges"], he=["מסכה", "מחסרים", "הקצוות"])),
    dict(id="d3", en="Then add that difference back, k times: g equals f plus k times, f minus f bar, where f bar is the blurred copy, k the strength, and g the result.",
         he="ואת ההפרש מוסיפים בחזרה פי k: g שווה f ועוד k כפול f פחות f̄. כאן f̄ הגרסה המטושטשת, k עוצמת החידוד, ו-g התוצאה.",
         say="ואת ההפרש מוסיפים בחזרה פי קֵיי: גִ׳י שווה אֶף ועוד קֵיי כפול אֶף פחות אֶף-בָּר. כאן אֶף-בָּר הגרסה המטושטשת, קֵיי עוצמת החידוד, וְגִ׳י התוצאה.",
         cues=dict(en=["back", "equals", "blurred", "strength"], he=["בחזרה", "שווה", "המטושטשת", "עוצמת"])),
    dict(id="d5", en="But at k equals one, the profile overshoots by the river bank: a bright band, a dark band, a halo. At k equals three, around the roofs, it passes two fifty-five and is clipped.",
         he="אבל כאשר k שווה 1, הקו בגרף עולה מעל השדה ויורד מתחת למים: פס בהיר ופס כהה, הילה. כאשר k שווה 3, סביב הגגות, הוא עובר את 255 ונחתך.",
         say="אבל כאשר קֵיי שווה אחת, הקו בגרף עולה מעל השדה ויורד מתחת למים: פס בהיר ופס כהה, הילה. כאשר קֵיי שווה שלוש, סביב הגגות, הוא עובר את מאתיים חמישים וחמש ונחתך.",
         cues=dict(en=["overshoots", "halo", "three", "clipped"], he=["עולה", "הילה", "שלוש", "ונחתך"])),
    dict(id="d6", en="And sharpening can't tell edges from noise, which also changes fast: on the green field, noise nearly doubles at k equals one.",
         he="והחידוד לא מבדיל בין קצה לרעש, שגם הוא משתנה מהר: בשדה הירוק הרעש כמעט מוכפל כבר כאשר k שווה 1.",
         say="והחידוד לא מבדיל בין קצה לרעש, שגם הוא מִשְׁתַּנֶּה מהר: בשדה הירוק הרעש כמעט מוכפל כבר כאשר קֵיי שווה אחת.",
         cues=dict(en=["noise", "doubles"], he=["לרעש", "מוכפל"])),
    dict(id="d7", en="Nor does it add detail. The movie license plate won't appear: what's smaller than a pixel, or erased by blur, isn't in the numbers.",
         he="וחידוד לא מוסיף פרטים. לוחית הרישוי מהסרטים לא תופיע: מה שקטן מפיקסל, או שהטשטוש מחק, לא נמצא במספרים.",
         say="וחידוד לא מוסיף פרטים. לוחית הרישוי מהסרטים לא תופיע: מה שקטן מפיקסל, או שהטשטוש מחק, לא נמצא בַּמִּסְפָּרִים.",
         cues=dict(en=["detail", "plate", "numbers"], he=["פרטים", "לוחית", "במספרים"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T5", dur=0.5),
    dict(id="f1", en="Three things to take away. One: Gaussian noise moves every pixel a little; salt and pepper throws a few to zero or two fifty-five.",
         he="שלושה דברים לקחת מהנושא. אחד: רעש גאוסי מזיז כל פיקסל קצת. מלח ופלפל זורק פיקסלים בודדים ל-0 או ל-255.",
         say="שלושה דברים לקחת מהנושא. אחד: רעש גָּאוּסִי מזיז כל פיקסל קצת. מלח ופלפל זורק פיקסלים בודדים לאפס או למאתיים חמישים וחמש.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="f2", en="Two: a filter computes each pixel from its neighbors: mean for Gaussian noise, median for salt and pepper, which keeps edges, in the smallest window that's enough.",
         he="שניים: מסנן מחשב כל פיקסל מהשכנים שלו. ממוצע לרעש גאוסי, חציון למלח ופלפל, והוא שומר על קצוות. והחלון: הקטן שמספיק.",
         say="שניים: מסנן מחשב כל פיקסל מהשכנים שלו. ממוצע לרעש גָּאוּסִי, חֶצְיוֹן למלח ופלפל, והוא שומר על קצוות. והחלון: הקטן שמספיק.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="f3", en="Three: sharpening sharpens edges, creates halos and amplifies noise, and adds no detail that wasn't captured.",
         he="שלושה: חידוד מחדד קצוות, יוצר הילות ומגביר רעש, ולא מוסיף אף פרט שלא נקלט.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="The image is clean; now it must be sent. Next: the order inside an image, and how to write it shorter yet get back the same numbers, bit for bit.",
         he="התמונה נקייה, ועכשיו צריך לשלוח אותה. בנושא הבא: הסדר שבתמונה, ואיך כותבים אותה קצר יותר, ומקבלים בחזרה את אותם מספרים בדיוק.",
         say="התמונה נקייה, ועכשיו צריך לשלוח אותה. בנושא הבא: הַסֵּדֶר שבתמונה, ואיך כותבים אותה קצר יותר, ומקבלים בחזרה את אותם מִסְפָּרִים בדיוק.",
         cues=dict(en=["sent", "order", "same"], he=["לשלוח", "הסדר", "בדיוק"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d5"],
           "E": ["d6", "d7", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d5"],
           "E": ["d6", "d7", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("a2", "גָּאוּסִי", "technical loanword (Gaussian)", "ga'usi"),
    ("a4", "בַּגָּאוּסִי", "loanword (Gaussian, after Gauss)", "ba-ga'usi"),
    ("b2", "גַּרְעִין", "technical term: gar'in (kernel)", "gar'in"),
    ("b2", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("b3", "חֶצְיוֹנִי", "technical term: chetsyoni (median, adjective)", "chetsyoni"),
    ("b3", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("b3", "חֶצְיוֹנִי", "technical term: chetsyoni (median, adjective)", "chetsyoni"),
    ("b4", "דּוּגְמָה", "homograph: dugma (a pattern, an example) vs dagam (he sampled)", "dugma"),
    ("b6", "הַחֶצְיוֹן", "technical term: chetsyon (median)", "ha-chetsyon"),
    ("c1", "חֶצְיוֹן", "technical term: chetsyon (median)", "chetsyon"),
    ("c2", "הַחֶצְיוֹן", "technical term: chetsyon (median)", "ha-chetsyon"),
    ("c3", "גָּאוּסִי", "technical loanword (Gaussian)", "ga'usi"),
    ("c3", "וְהַחֶצְיוֹן", "technical term: chetsyon (median)", "ve-ha-chetsyon"),
    ("c4", "וְהַחֶצְיוֹן", "technical term: chetsyon (median)", "ve-ha-chetsyon"),
    ("c4", "וְהַחֶצְיוֹן", "technical term: chetsyon (median)", "ve-ha-chetsyon"),
    ("d1", "אוֹפְּטִיקָה", "loanword (optics)", "optika"),
    ("d2", "מַסֵּכָה", "homograph: masecha (a mask) vs maskha", "masecha"),
    ("d3", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d3", "גִ׳י", "the letter g, read as its English name", "ji"),
    ("d3", "אֶף", "the letter f, read as its English name", "ef"),
    ("d3", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d3", "אֶף", "the letter f, read as its English name", "ef"),
    ("d3", "אֶף-בָּר", "the symbol f-bar, read as English letter names", "ef-bar"),
    ("d3", "אֶף-בָּר", "the symbol f-bar, read as English letter names", "ef-bar"),
    ("d3", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d3", "וְגִ׳י", "the letter g, read as its English name", "ve-ji"),
    ("d5", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d5", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d6", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("d6", "קֵיי", "the letter k, read as its English name", "kei"),
    ("d7", "בַּמִּסְפָּרִים", "homograph: ba-misparim (in the numbers) vs mesaprim (tell)", "ba-misparim"),
    ("f1", "גָּאוּסִי", "technical loanword (Gaussian)", "ga'usi"),
    ("f2", "גָּאוּסִי", "technical loanword (Gaussian)", "ga'usi"),
    ("f2", "חֶצְיוֹן", "technical term: chetsyon (median)", "chetsyon"),
    ("f4", "הַסֵּדֶר", "homograph: ha-seder (the order) vs ha-sadar (the typesetter)", "ha-seder"),
    ("f4", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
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
