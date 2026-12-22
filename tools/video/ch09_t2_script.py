"""Apollo chapter 9, topic 2 summary video, "From analog to digital" (2026-12-22): the narration, one row per change on
screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch
it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t2.script.md). Row format as in ch05_t3_script.py:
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
its reading.
Numbers follow topic 2 of the chapter (content/topic-02.html; fact log plan/01-sources.md f13 to f19): n bits give 2^n
combinations and a byte gives 256; 101001 in binary is 32 + 8 + 1 = 41; the byte 01000001 is the number 65, the letter A
in ASCII, or a dark gray pixel; a 1,000 Hz tone is rebuilt exactly from 4,000 and from 2,200 samples a second, and at
1,100 samples a second the samples sit on a false 100 Hz sine (aliasing; a wheel turning 25 times a second filmed at 24
frames a second seems to turn once a second); the Nyquist criterion: sample at more than twice the highest frequency;
2 bits give 4 levels and an error of up to half a step (a quarter of a volt in the demonstration), 6 bits give 64 levels,
each extra bit halves the error; the data rate is the sample rate times the bits per sample, and a digital phone carries
8,000 x 8 = 64,000 bits a second; reconstruction is exact (apart from the quantization error) if the signal has no
frequencies above half the sample rate, so a phone filters out everything above about 3,400 Hz before sampling.
Where the course book calls quantization "in other words sampling", the video follows the chapter: two separate steps.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic two: how do you turn a measurement into numbers, and back?",
         he="סיכום קצר של הנושא השני: איך הופכים מדידה למספרים, ובחזרה?",
         say="סיכום קָצָר של הנושא השני: איך הופכים מדידה לְמִסְפָּרִים, ובחזרה?",
         cues=dict(en=["numbers"], he=["למספרים"]), hold=0.3),
    # ---- A · Analog and digital
    dict(id="a1", en="An analog signal can take any value, at any moment. Like the mercury in an old thermometer: it rises smoothly.",
         he="אות אנלוגי יכול לקבל כל ערך, בכל רגע. כמו הכספית במדחום ישן: היא עולה ברציפות.",
         say="אות אנלוגי יכול לקבל כל עֵרֶךְ, בכל רגע. כמו הכספית במדחום ישן: היא עוֹלָה ברציפות.",
         cues=dict(en=["analog", "mercury"], he=["אנלוגי", "הכספית"])),
    dict(id="a2", en="A thermometer with digits shows a new value once a second, out of a closed list. That's a digital signal: a list of numbers.",
         he="מדחום עם ספרות מראה ערך חדש פעם בשנייה, מתוך רשימה סגורה. זה אות דיגיטלי: רשימה של מספרים.",
         say="מדחום עם ספרות מראה עֵרֶךְ חדש פעם בשנייה, מתוך רשימה סגורה. זה אות דיגיטלי: רשימה של מִסְפָּרִים.",
         cues=dict(en=["digits", "second", "digital"], he=["ספרות", "בשנייה", "דיגיטלי"])),
    dict(id="a3", en="Why bother? Because numbers can be stored, copied and sent without changing. A copy of a file is identical down to the last bit.",
         he="למה לטרוח? כי מספרים אפשר לשמור, להעתיק ולשלוח בלי שישתנו. העתק של קובץ זהה למקור עד הביט האחרון.",
         say="למה לטרוח? כי מִסְפָּרִים אפשר לשמור, להעתיק ולשלוח בלי שישתנו. העתק של קובץ זהה למקור עד הביט האחרון.",
         cues=dict(en=["numbers", "copy"], he=["מספרים", "העתק"]), hold=0.4),
    # ---- B · Bits, binary and format
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Every number is stored as a row of bits. A bit is a choice between two options: zero or one.",
         he="כל מספר נשמר כשורה של ביטים. ביט הוא בחירה בין שתי אפשרויות: 0 או 1.",
         say="כל מִסְפָּר נשמר כשורה של ביטים. ביט הוא בחירה בין שתי אפשרויות: אפס או אחד.",
         cues=dict(en=["bits", "choice", "zero"], he=["ביטים", "בחירה", "אפס"])),
    dict(id="b2", en="Each extra bit doubles the count: the number of combinations is two to the power of the number of bits. A byte, eight bits, gives two fifty-six.",
         he="כל ביט נוסף מכפיל: מספר הצירופים הוא 2 בחזקת מספר הביטים. שמונה ביטים, בייט, נותנים 256 צירופים.",
         say="כל ביט נוסף מכפיל: מִסְפַּר הצירופים הוא שתיים בחזקת מִסְפַּר הביטים. שמונה ביטים, בייט, נותנים מאתיים חמישים ושישה צירופים.",
         cues=dict(en=["doubles", "power", "byte"], he=["מכפיל", "בחזקת", "בייט"])),
    dict(id="b3", en="To read a row as a number, each bit is worth twice the bit to its right. One-zero-one-zero-zero-one is thirty-two plus eight plus one: forty-one.",
         he="כדי לקרוא שורה כמספר: כל ביט שווה פי שניים מהביט שמימינו. 101001 הוא 32 ועוד 8 ועוד 1, כלומר 41.",
         say="כדי לקרוא שורה כְּמִסְפָּר: כל ביט שווה פי שניים מהביט שמימינו. אחת אפס אחת אפס אפס אחת הוא שלושים ושתיים ועוד שמונה ועוד אחת, כלומר ארבעים ואחת.",
         cues=dict(en=["twice", "thirty-two", "forty-one"], he=["שניים", "שלושים", "ארבעים"])),
    dict(id="b4", en="And the same eight bits can be the number sixty-five, the letter A, or a dark gray pixel. What tells you how to read them is the format.",
         he="ואותם שמונה ביטים יכולים להיות המספר 65, האות A, או פיקסל אפור כהה. מה שקובע איך לקרוא אותם הוא הפורמט.",
         say="ואותם שמונה ביטים יכולים להיות הַמִּסְפָּר שישים וחמש, האות אֵיי, או פיקסל אפור כהה. מה שקובע איך לקרוא אותם הוא הַפוֹרְמָט.",
         cues=dict(en=["sixty-five", "A", "pixel", "format"], he=["שישים", "איי", "פיקסל", "הפורמט"]), hold=0.5),
    # ---- C · Sampling and the Nyquist criterion
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The first step is sampling: measure the signal at fixed moments, and keep only those values. The measurements per second are the sample rate.",
         he="הצעד הראשון הוא דגימה: מודדים את האות ברגעים קבועים, ושומרים רק את הערכים האלה. מספר המדידות בשנייה הוא קצב הדגימה.",
         say="הצעד הראשון הוא דגימה: מודדים את האות ברגעים קבועים, ושומרים רק את הערכים האלה. מִסְפַּר המדידות בשנייה הוא קֶצֶב הדגימה.",
         cues=dict(en=["sampling", "moments", "rate"], he=["דגימה", "ברגעים", "קצב"])),
    dict(id="c2", en="An example: a pure tone of a thousand hertz. At four thousand samples a second, the rebuilt signal is exact. At twenty-two hundred, still fine.",
         he="דוגמה: צליל טהור של 1,000 הרץ. ב-4,000 דגימות בשנייה השחזור מחזיר אותו בדיוק. גם ב-2,200 זה עובד.",
         say="דוגמה: צליל טהור של אלף הֶרְץ. בארבעת אלפים דגימות בשנייה השחזור מחזיר אותו בדיוק. גם באלפיים ומאתיים זה עובד.",
         cues=dict(en=["tone", "four", "twenty-two"], he=["צליל", "בארבעת", "באלפיים"])),
    dict(id="c3", en="But at eleven hundred samples a second, the samples sit exactly on a slow sine of one hundred hertz, which was never in the signal.",
         he="אבל ב-1,100 דגימות בשנייה, הדגימות יושבות בדיוק על סינוס איטי של 100 הרץ, שלא היה באות בכלל.",
         say="אבל באלף ומאה דגימות בשנייה, הדגימות יושבות בדיוק על סִינוּס איטי של מאה הֶרְץ, שלא היה באות בכלל.",
         cues=dict(en=["eleven", "slow", "never"], he=["באלף", "איטי", "שלא"])),
    dict(id="c4", en="Sampling too slowly doesn't just blur the details. It creates a false frequency, and nobody can tell it's false. This is called aliasing.",
         he="דגימה איטית מדי לא רק מטשטשת פרטים. היא יוצרת תדר מזויף, ואי אפשר לדעת שהוא מזויף. לתופעה קוראים קיפול.",
         say="דגימה איטית מדי לא רק מטשטשת פרטים. היא יוצרת תֶּדֶר מזויף, ואי אפשר לדעת שהוא מזויף. לתופעה קוראים קיפול.",
         cues=dict(en=["blur", "false", "aliasing"], he=["מטשטשת", "מזויף", "קיפול"])),
    dict(id="c5", en="Like a wheel in a film: it turns twenty-five times a second, the camera takes twenty-four frames, and it seems to turn once a second.",
         he="כמו גלגל בסרט: הוא מסתובב 25 פעמים בשנייה, המצלמה מצלמת 24 תמונות, ונראה שהוא מסתובב פעם אחת בשנייה.",
         say="כמו גלגל בסרט: הוא מסתובב עשרים וחמש פעמים בשנייה, המצלמה מצלמת עשרים וארבע תמונות, וְנִרְאֶה שהוא מסתובב פעם אחת בשנייה.",
         cues=dict(en=["wheel", "twenty-five", "twenty-four", "once"], he=["גלגל", "עשרים", "המצלמה", "פעם"])),
    dict(id="c6", en="The rule is the Nyquist criterion: sample at more than twice the highest frequency in the signal. For a thousand hertz, more than two thousand samples a second.",
         he="הכלל הוא תנאי נייקוויסט: דוגמים ביותר מפעמיים התדר הגבוה ביותר שבאות. לצליל של 1,000 הרץ, יותר מ-2,000 דגימות בשנייה.",
         say="הכלל הוא תנאי נַיְיקְוִויסְט: דוגמים ביותר מפעמיים הַתֶּדֶר הגבוה ביותר שבאות. לצליל של אלף הֶרְץ, יותר מאלפיים דגימות בשנייה.",
         cues=dict(en=["Nyquist", "twice", "two"], he=["נייקוויסט", "מפעמיים", "מאלפיים"]), hold=0.5),
    # ---- D · Quantization and its error
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The second step is quantization: each value is rounded to the nearest level, out of a fixed number of levels.",
         he="הצעד השני הוא כימוי: מעגלים כל ערך לרמה הקרובה ביותר, מתוך מספר קבוע של רמות.",
         say="הצעד השני הוא כִּימוּי: מְעַגְּלִים כל עֵרֶךְ לרמה הקרובה ביותר, מתוך מִסְפָּר קבוע של רָמוֹת.",
         cues=dict(en=["quantization", "nearest"], he=["כימוי", "הקרובה"])),
    dict(id="d2", en="With two bits there are only four levels, and the signal turns into coarse steps. The error reaches half a step: here, a quarter of a volt.",
         he="עם שני ביטים יש רק ארבע רמות, והאות הופך למדרגות גסות. השגיאה מגיעה עד חצי מדרגה: כאן, רבע וולט.",
         say="עם שְׁנֵי ביטים יש רק ארבע רָמוֹת, והאות הופך למדרגות גסות. השגיאה מגיעה עד חצי מדרגה: כאן, רֶבַע ווֹלְט.",
         cues=dict(en=["four", "steps", "half"], he=["ארבע", "למדרגות", "חצי"])),
    dict(id="d3", en="With six bits there are sixty-four levels. Each extra bit halves the error. But it never reaches zero: digital is always an approximation.",
         he="עם שישה ביטים יש 64 רמות. כל ביט נוסף מחלק את השגיאה בשניים. אבל היא לא מתאפסת לעולם: הדיגיטלי הוא תמיד קירוב.",
         say="עם שישה ביטים יש שישים וארבע רָמוֹת. כל ביט נוסף מחלק את השגיאה בשניים. אבל היא לא מתאפסת לעולם: הדיגיטלי הוא תמיד קירוב.",
         cues=dict(en=["sixty-four", "halves", "never"], he=["שישים", "מחלק", "לא"])),
    dict(id="d4", en="Mind the difference: sampling and quantization are two separate steps. Sampling cuts time; quantization rounds the value. Two decisions: how often to measure, and how many bits per measurement.",
         he="שימו לב: דגימה וכימוי הם שני צעדים נפרדים. הדגימה חותכת את הזמן, והכימוי מעגל את הערך. שתי החלטות: כמה פעמים בשנייה למדוד, וכמה ביטים לתת לכל מדידה.",
         say="שימו לב: דגימה וְכִימוּי הם שְׁנֵי צעדים נפרדים. הדגימה חותכת את הזמן, וְהַכִּימוּי מְעַגֵּל את הָעֵרֶךְ. שתי החלטות: כמה פעמים בשנייה למדוד, וכמה ביטים לתת לכל מדידה.",
         cues=dict(en=["separate", "time", "value", "decisions"], he=["נפרדים", "הזמן", "הערך", "החלטות"]), hold=0.5),
    # ---- E · The four stages, the data rate and reconstruction
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Together, the conversion has four stages: take the signal, cut time into equal slots, measure the value in each slot, and round it.",
         he="ביחד, ההמרה היא ארבעה שלבים: לוקחים את האות, מחלקים את הזמן למקטעים קבועים, מודדים את הערך בכל מקטע, ומעגלים אותו.",
         say="ביחד, ההמרה היא ארבעה שלבים: לוקחים את האות, מחלקים את הזמן למקטעים קבועים, מודדים את הָעֵרֶךְ בכל מקטע, וּמְעַגְּלִים אותו.",
         cues=dict(en=["four", "slots", "measure", "round"], he=["ארבעה", "למקטעים", "מודדים", "ומעגלים"])),
    dict(id="e2", en="How many bits come out? The data rate is the sample rate times the number of bits in each sample.",
         he="כמה ביטים יוצאים? קצב הנתונים הוא קצב הדגימה כפול מספר הביטים בכל דגימה.",
         say="כמה ביטים יוצאים? קֶצֶב הנתונים הוא קֶצֶב הדגימה כפול מִסְפַּר הביטים בכל דגימה.",
         cues=dict(en=["data", "sample", "bits"], he=["הנתונים", "הדגימה", "הביטים"])),
    dict(id="e3", en="An example: a digital phone samples eight thousand times a second, with eight bits. Eight thousand times eight: sixty-four thousand bits a second.",
         he="דוגמה: טלפון דיגיטלי דוגם 8,000 פעמים בשנייה, ב-8 ביטים. 8,000 כפול 8: 64,000 ביטים בשנייה.",
         say="דוגמה: טלפון דיגיטלי דוגם שמונת אלפים פעמים בשנייה, בשמונה ביטים. שמונת אלפים כפול שמונה: שישים וארבעה אלף ביטים בשנייה.",
         cues=dict(en=["phone", "eight", "sixty-four"], he=["טלפון", "שמונת", "שישים"])),
    dict(id="e4", en="The way back, reconstruction, is exact only if nothing in the signal is above half the sample rate. So high frequencies are filtered out before sampling: in a phone, above about thirty-four hundred hertz.",
         he="והדרך חזרה, השחזור, מדויקת רק אם אין באות תדרים מעל חצי קצב הדגימה. לכן מסננים את התדרים הגבוהים לפני הדגימה: בטלפון, כל מה שמעל 3,400 הרץ בערך.",
         say="והדרך חזרה, השחזור, מדויקת רק אִם אין באות תְּדָרִים מעל חצי קֶצֶב הדגימה. לכן מְסַנְּנִים את הַתְּדָרִים הגבוהים לפני הדגימה: בטלפון, כל מה שמעל שלושת אלפים וארבע מאות הֶרְץ בְּעֵרֶךְ.",
         cues=dict(en=["back", "half", "filtered", "phone"], he=["חזרה", "חצי", "מסננים", "בטלפון"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a digital signal is a list of numbers. Bits are just choices, and the format says what they mean.",
         he="שלושה דברים לקחת מהנושא. אחד: אות דיגיטלי הוא רשימה של מספרים. ביטים הם רק בחירות, והפורמט קובע מה הם אומרים.",
         say="שלושה דברים לקחת מהנושא. אחד: אות דיגיטלי הוא רשימה של מִסְפָּרִים. ביטים הם רק בחירות, וְהַפוֹרְמָט קובע מה הם אומרים.",
         cues=dict(en=["One", "numbers", "format"], he=["אחד", "מספרים", "והפורמט"])),
    dict(id="f2", en="Two: the conversion is two steps, sampling in time and quantization in value. Sample at more than twice the highest frequency, or a false frequency appears.",
         he="שניים: ההמרה היא שני צעדים, דגימה בזמן וכימוי בערך. דוגמים ביותר מפעמיים התדר הגבוה, אחרת נוצר תדר מזויף.",
         say="שניים: ההמרה היא שְׁנֵי צעדים, דגימה בזמן וְכִימוּי בְּעֵרֶךְ. דוגמים ביותר מפעמיים הַתֶּדֶר הגבוה, אחרת נוצר תֶּדֶר מזויף.",
         cues=dict(en=["Two", "sampling", "twice", "false"], he=["שניים", "דגימה", "מפעמיים", "מזויף"])),
    dict(id="f3", en="Three: the data rate is the sample rate times the bits per sample. And before sampling, filter.",
         he="שלושה: קצב הנתונים הוא קצב הדגימה כפול הביטים לדגימה. ולפני שדוגמים, מסננים.",
         say="שלושה: קֶצֶב הנתונים הוא קֶצֶב הדגימה כפול הביטים לדגימה. ולפני שדוגמים, מְסַנְּנִים.",
         cues=dict(en=["Three", "times", "filter"], he=["שלושה", "כפול", "מסננים"]), hold=0.5),
    dict(id="f4", en="We have bits. Now they set out, and on the way noise is waiting. Next topic: what noise does to a signal, and when bits start to go wrong.",
         he="יש לנו ביטים. עכשיו הם יוצאים לדרך, ובדרך מחכה להם רעש. בנושא הבא: מה הרעש עושה לאות, ומתי הביטים מתחילים לטעות.",
         cues=dict(en=["bits", "noise", "Next"], he=["ביטים", "רעש", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2", "b3", "b4"],
           "B": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "C": ["d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2", "b3", "b4"],
           "B": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "C": ["d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4"],
           "E": ["f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("s1", "לְמִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "le-misparim"),
    ("a1", "עֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "erech"),
    ("a1", "עוֹלָה", "gender homograph: ola (rises; feminine) vs ole", "ola"),
    ("a2", "עֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "erech"),
    ("a2", "מִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "misparim"),
    ("a3", "מִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "misparim"),
    ("b1", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("b2", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("b2", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("b3", "כְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ke-mispar"),
    ("b4", "הַמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ha-mispar"),
    ("b4", "אֵיי", "letter name (A)", "ey"),
    ("b4", "הַפוֹרְמָט", "loanword (format): f, not p", "ha-format"),
    ("c1", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("c1", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("c2", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("c3", "סִינוּס", "loanword (sine)", "sinus"),
    ("c3", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("c4", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("c5", "וְנִרְאֶה", "homograph: nire (looks; we will see) vs nira (was seen)", "ve-nire"),
    ("c6", "נַיְיקְוִויסְט", "name (Nyquist)", "naykvist"),
    ("c6", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("c6", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("d1", "כִּימוּי", "technical term: kimuy (quantization)", "kimuy"),
    ("d1", "מְעַגְּלִים", "homograph: me'aglim (round off) vs ma'galim (circles, circuits)", "me'aglim"),
    ("d1", "עֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "erech"),
    ("d1", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("d1", "רָמוֹת", "homograph: ramot (levels) vs ramut", "ramot"),
    ("d2", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d2", "רָמוֹת", "homograph: ramot (levels) vs ramut", "ramot"),
    ("d2", "רֶבַע", "homograph: reva (a quarter) vs rova (a district)", "reva"),
    ("d2", "ווֹלְט", "loanword (volt)", "volt"),
    ("d3", "רָמוֹת", "homograph: ramot (levels) vs ramut", "ramot"),
    ("d4", "וְכִימוּי", "technical term: kimuy (quantization)", "ve-chimuy"),
    ("d4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d4", "וְהַכִּימוּי", "technical term: kimuy (quantization)", "ve-ha-kimuy"),
    ("d4", "מְעַגֵּל", "homograph: me'agel (rounds off) vs ma'gal (a circuit)", "me'agel"),
    ("d4", "הָעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "ha-erech"),
    ("e1", "הָעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "ha-erech"),
    ("e1", "וּמְעַגְּלִים", "homograph: me'aglim (round off) vs ma'galim (circles, circuits)", "u-me'aglim"),
    ("e2", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("e2", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("e2", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("e4", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("e4", "תְּדָרִים", "technical term: teder (frequency)", "tdarim"),
    ("e4", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("e4", "מְסַנְּנִים", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanenim"),
    ("e4", "הַתְּדָרִים", "technical term: teder (frequency)", "ha-tdarim"),
    ("e4", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("e4", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("f1", "מִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "misparim"),
    ("f1", "וְהַפוֹרְמָט", "loanword (format): f, not p", "ve-ha-format"),
    ("f2", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("f2", "וְכִימוּי", "technical term: kimuy (quantization)", "ve-chimuy"),
    ("f2", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("f2", "הַתֶּדֶר", "technical term: teder (frequency)", "ha-teder"),
    ("f2", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("f3", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("f3", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("f3", "מְסַנְּנִים", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanenim"),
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
