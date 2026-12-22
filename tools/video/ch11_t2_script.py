"""Apollo chapter 11, topic 2 summary video, "Clock bias and four satellites" (2026-12-22): the narration, one row per
change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material
can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch11_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/11-gnss-and-geolocation/videos/t2.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 2 of the chapter (content/topic-02.html; fact log plan/01-sources.md): the satellite's atomic clock
is good to nanoseconds, a phone's quartz crystal costs a few shekels and can be off by milliseconds, and a millisecond
is 300 km. A clock that runs ahead makes every distance too long by the same amount (clock bias); the measured distance
is a pseudorange. Worked example: a clock 10 microseconds ahead adds 3 km to every circle (10 x 300 m); a wrong guess
leaves a triangle, one guess a point. rho_k = sqrt((x-x_k)^2 + (y-y_k)^2 + (z-z_k)^2) + c*b. Four unknowns (x, y, z,
b), so at least four satellites; in the plane three transmitters; book error corrected: the book says three satellites
(each a circle), which needs a perfect clock; a receiver that knows its height (a ship) can use three. The receiver
borrows the satellites' accuracy through the fourth satellite, so a cheap chip is enough. Guess and correct from the
last position: each step cuts the error tens of times, under a millimeter after 3 to 4 steps; 10 and more satellites,
least squares, an inconsistent satellite can be rejected. Atomic clocks (caesium, rubidium), drift up to a millisecond
from system time, corrected through the navigation message. Relativity at GPS altitude: +45 microseconds a day from
gravity, -7 from speed, net +38 microseconds a day; x 300 m = more than 11 km a day; on the space station speed wins;
the two cancel at about 3,200 km; the clock is tuned before launch to 10.22999999543 MHz instead of 10.23 MHz (on
screen only). After the fix the receiver knows system time to about 100 ns (time transfer: cellular networks, power
grids, finance). Bridge: the clocks are solved, yet the phone's position still moves by meters (topic 3).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic two: if the phone's clock is off by a millisecond, how is the position right?",
         he="סיכום קצר של הנושא השני: אם השעון בטלפון טועה באלפית שנייה, איך המיקום יוצא מדויק?",
         hold=0.3),
    # ---- A · A clock that is wrong: the pseudorange
    dict(id="a1", en="The satellite's atomic clock is good to nanoseconds. A phone's quartz crystal costs a few shekels, and can be off by milliseconds.",
         he="בלוויין יש שעון אטומי, מדויק לננו-שניות. בטלפון יש גביש קוורץ של כמה שקלים, שיכול לטעות באלפיות שנייה.",
         cues=dict(en=["atomic", "quartz", "milliseconds"], he=["אטומי", "קוורץ", "באלפיות"])),
    dict(id="a2", en="And a millisecond is three hundred kilometers. But you don't need a good clock: its error is measured along with the position.",
         he="ואלפית שנייה היא 300 ק״מ. אבל לא צריך שעון טוב: את הטעות שלו מודדים יחד עם המקום.",
         say="ואלפית שנייה היא שלוש מאות קילומטר. אבל לא צריך שעון טוב: את הטעות שלו מודדים יחד עם המקום.",
         cues=dict(en=["three", "need", "along"], he=["שלוש", "צריך", "יחד"]), hold=0.4),
    dict(id="a3", en="A receiver clock running ahead makes every distance too long, all by the same amount: it's one clock.",
         he="שעון מקלט שמקדים מאריך את כל המרחקים, וכולם באותה כמות, כי זה אותו שעון.",
         say="שעון מַקְלֵט שמקדים מאריך את כל המרחקים, וכולם באותה כמות, כי זה אותו שעון.",
         cues=dict(en=["ahead", "same"], he=["שמקדים", "באותה"])),
    dict(id="a4", en="That offset is the clock bias, and the distance measured with it is a pseudorange: almost a range.",
         he="להפרש הזה קוראים היסט שעון, ולמרחק שנמדד איתו, פסאודו-טווח: ״כמעט מרחק״.",
         say="להפרש הזה קוראים הֵיסֵט שעון, ולמרחק שנמדד איתו, פְּסֵאוּדוֹ-טווח: ״כמעט מרחק״.",
         cues=dict(en=["bias", "pseudorange"], he=["היסט", "פסאודו-טווח"])),
    dict(id="a5", en="Example: a clock ten microseconds ahead grows every circle by three kilometers. They no longer meet; a triangle is left.",
         he="דוגמה: שעון שמקדים ב-10 מיקרו-שניות מגדיל כל מעגל ב-3 ק״מ. המעגלים כבר לא נפגשים, ונשאר משולש.",
         say="דוגמה: שעון שמקדים בעשר מיקרו-שניות מגדיל כל מַעְגָּל בשלושה קילומטרים. הַמַּעְגָּלִים כבר לא נפגשים, ונשאר משולש.",
         cues=dict(en=["ten", "three", "triangle"], he=["בעשר", "בשלושה", "משולש"])),
    dict(id="a6", en="The receiver guesses the bias, and only one guess shrinks the triangle to a point. It gives both the bias and the position.",
         he="המקלט מנחש את ההיסט, ורק ניחוש אחד מכווץ את המשולש לנקודה. הוא נותן גם את ההיסט וגם את המקום.",
         say="הַמַּקְלֵט מנחש את הַהֵיסֵט, ורק ניחוש אחד מכווץ את המשולש לנקודה. הוא נותן גם את הַהֵיסֵט וגם את המקום.",
         cues=dict(en=["guesses", "one", "both"], he=["מנחש", "אחד", "גם"]), hold=0.4),
    dict(id="a7", en="In symbols: each measured pseudorange is the true distance to satellite k, plus the clock bias times the speed of light.",
         he="בנוסחה: כל פסאודו-טווח שנמדד הוא המרחק האמיתי ללוויין k, ועוד היסט השעון כפול מהירות האור.",
         say="בנוסחה: כל פְּסֵאוּדוֹ-טווח שנמדד הוא המרחק האמיתי ללוויין קיי, ועוד הֵיסֵט השעון כפול מהירות האור.",
         cues=dict(en=["true", "bias"], he=["האמיתי", "היסט"])),
    dict(id="a8", en="x, y, z: the receiver's position. The satellite's comes from the navigation message. b: the bias.",
         he="המקום של המקלט הוא x, y, z. המקום של הלוויין מגיע מהודעת הניווט, ו-b הוא ההיסט.",
         say="המקום של הַמַּקְלֵט הוא אקס, וואי, זד. המקום של הלוויין מגיע מהודעת הניווט, ובי הוא הַהֵיסֵט.",
         cues=dict(en=["receiver's", "satellite's", "bias"], he=["המקלט", "הלוויין", "ההיסט"]), hold=0.4),
    # ---- B · The fourth satellite
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Four unknowns, three for the position and one for the clock, need four equations: at least four satellites.",
         he="ארבעה נעלמים, שלושה למקום ואחד לשעון, דורשים ארבע משוואות: ארבעה לוויינים לפחות.",
         cues=dict(en=["Four", "equations", "four"], he=["ארבעה", "משוואות", "ארבעה"])),
    dict(id="b2", en="In the plane, the position has only two unknowns, so three transmitters were enough.",
         he="במישור יש רק שני נעלמים למקום, ולכן הספיקו שלושה משדרים.",
         say="במישור יש רק שְׁנֵי נעלמים למקום, ולכן הספיקו שלושה מַשְׁדְּרִים.",
         cues=dict(en=["plane", "three"], he=["במישור", "שלושה"])),
    dict(id="b3", en="The course book says three satellites are enough. That's true only with a perfect clock. In three dimensions you need four.",
         he="ספר הקורס אומר ששלושה לוויינים מספיקים. זה נכון רק עם שעון מושלם. במרחב צריך ארבעה.",
         say="סֵפֶר הקורס אומר ששלושה לוויינים מספיקים. זה נכון רק עם שעון מושלם. במרחב צריך ארבעה.",
         cues=dict(en=["book", "perfect", "four"], he=["ספר", "מושלם", "ארבעה"])),
    dict(id="b4", en="A ship, which knows its height, can make do with three.",
         he="ספינה, שיודעת את הגובה שלה, יכולה להסתפק בשלושה.",
         say="ספינה, שיודעת את הַגּוֹבַהּ שלה, יכולה להסתפק בשלושה.",
         cues=dict(en=["ship", "three"], he=["ספינה", "בשלושה"])),
    dict(id="b5", en="The surprise: the receiver needs no accurate clock. It borrows the atomic clocks' accuracy through the fourth satellite, so a cheap chip will do.",
         he="וההפתעה: המקלט לא צריך שעון מדויק. הוא שואל את הדיוק של השעונים האטומיים דרך הלוויין הרביעי, ולכן שבב זול מספיק.",
         say="וההפתעה: הַמַּקְלֵט לא צריך שעון מדויק. הוא שואל את הדיוק של השעונים האטומיים דרך הלוויין הרביעי, ולכן שבב זול מספיק.",
         cues=dict(en=["surprise", "borrows", "chip"], he=["וההפתעה", "שואל", "שבב"]), hold=0.5),
    # ---- C · How the receiver solves
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The equations aren't linear, because of the square root. So the receiver guesses, checks how far off it is, and corrects.",
         he="המשוואות לא ליניאריות, בגלל השורש. אז המקלט מנחש, בודק כמה הוא טועה, ומתקן.",
         say="המשוואות לא ליניאריות, בגלל השורש. אז הַמַּקְלֵט מנחש, בודק כמה הוא טועה, וּמְתַקֵּן.",
         cues=dict(en=["root", "guesses", "corrects"], he=["השורש", "מנחש", "ומתקן"])),
    dict(id="c2", en="It starts from its last position, compares the expected pseudoranges with the measured ones, and corrects position and clock together.",
         he="הוא מתחיל מהמקום האחרון שלו, משווה את הפסאודו-טווחים הצפויים למדודים, ומתקן מקום ושעון יחד.",
         say="הוא מתחיל מהמקום האחרון שלו, משווה את הַפְּסֵאוּדוֹ-טווחים הצפויים למדודים, וּמְתַקֵּן מקום ושעון יחד.",
         cues=dict(en=["last", "compares", "together"], he=["האחרון", "משווה", "יחד"])),
    dict(id="c3", en="Each step cuts the error tens of times. After three or four steps, it's smaller than a millimeter.",
         he="כל צעד מקטין את הטעות פי עשרות. אחרי שלושה או ארבעה צעדים היא קטנה ממילימטר.",
         cues=dict(en=["tens", "millimeter"], he=["עשרות", "ממילימטר"])),
    dict(id="c4", en="In practice, ten satellites and more are in view. The receiver takes the best fit, and a satellite that disagrees is thrown out.",
         he="בפועל רואים עשרה לוויינים ויותר. המקלט בוחר את הפתרון שמתאים לכולם הכי טוב, ולוויין שלא מסתדר עם האחרים נפסל.",
         say="בפועל רואים עשרה לוויינים ויותר. הַמַּקְלֵט בוחר את הפתרון שמתאים לכולם הכי טוב, ולוויין שלא מסתדר עם האחרים נפסל.",
         cues=dict(en=["ten", "best", "disagrees"], he=["עשרה", "הפתרון", "מסתדר"]), hold=0.4),
    # ---- D · Atomic clocks and relativity
    dict(id="T3", dur=0.6),
    dict(id="d1", en="All this rests on satellite clocks that agree to nanoseconds: several atomic clocks in each satellite, cesium or rubidium.",
         he="כל זה נשען על שעוני לוויינים שמסכימים לננו-שניות: כמה שעונים אטומיים בכל לוויין, של צזיום או רובידיום.",
         say="כל זה נשען על שעוני לוויינים שמסכימים לננו-שניות: כמה שעונים אטומיים בכל לוויין, של צֶזְיוּם או רוּבִּידְיוּם.",
         cues=dict(en=["agree", "atomic", "cesium"], he=["שמסכימים", "אטומיים", "צזיום"])),
    dict(id="d2", en="They drift too, sometimes by up to a millisecond, and the control segment broadcasts the correction in the navigation message.",
         he="גם הם סוטים, לפעמים עד אלפית שנייה, ומקטע הבקרה משדר את התיקון בהודעת הניווט.",
         say="גם הם סוטים, לפעמים עד אלפית שנייה, וּמִקְטַע הבקרה מְשַׁדֵּר את התיקון בהודעת הניווט.",
         cues=dict(en=["drift", "control"], he=["סוטים", "ומקטע"])),
    dict(id="d3", en="Then there's relativity. By general relativity, weaker gravity higher up makes a clock run fast. By special relativity, speed makes it run slow.",
         he="ויש יחסות. לפי היחסות הכללית, כבידה חלשה, למעלה, מקדימה את השעון. לפי הפרטית, מהירות מאטה אותו.",
         cues=dict(en=["general", "special"], he=["הכללית", "הפרטית"])),
    dict(id="d4", en="At GPS altitude: forty-five microseconds a day ahead from gravity, seven behind from speed. Net, thirty-eight a day.",
         he="בגובה של GPS: 45 מיקרו-שניות ביום קדימה מהכבידה, 7 אחורה מהמהירות. בסך הכול 38 ביום.",
         say="בְּגוֹבַהּ של ג׳י פי אס: ארבעים וחמש מיקרו-שניות ביום קדימה מהכבידה, שבע אחורה מהמהירות. בסך הכול שלושים ושמונה ביום.",
         cues=dict(en=["forty-five", "seven", "thirty-eight"], he=["ארבעים", "שבע", "שלושים"])),
    dict(id="d5", en="Times three hundred meters, that's over eleven kilometers a day. Uncorrected, the position would be off by kilometers.",
         he="כפול 300 מטר, זה יותר מ-11 ק״מ ביום. בלי תיקון, המיקום היה בורח בקילומטרים.",
         say="כפול שלוש מאות מטר, זה יותר מאחד עשר קילומטר ביום. בלי תיקון, המיקום היה בורח בקילומטרים.",
         cues=dict(en=["eleven", "Uncorrected"], he=["מאחד", "בלי"]), hold=0.4),
    dict(id="d6", en="On the space station, speed wins. At about three thousand two hundred kilometers, the two cancel.",
         he="בתחנת החלל המהירות מנצחת, ובגובה של כ-3,200 ק״מ שתי ההשפעות מתקזזות.",
         say="בתחנת החלל המהירות מנצחת, וּבְגוֹבַהּ של כשלושת אלפים ומאתיים קילומטר שתי ההשפעות מתקזזות.",
         cues=dict(en=["station", "three"], he=["בתחנת", "כשלושת"])),
    dict(id="d7", en="The fix is made before launch: the clock is tuned slightly low, and in orbit it ticks just right.",
         he="את התיקון עושים לפני השיגור: מכוונים את השעון לתדר נמוך מעט, ובחלל הוא מתקתק בדיוק נכון.",
         cues=dict(en=["launch", "low", "right"], he=["השיגור", "נמוך", "נכון"]), hold=0.4),
    # ---- E · The receiver as a clock
    dict(id="T4", dur=0.6),
    dict(id="e1", en="A bonus: the solved receiver knows the time to about a hundred nanoseconds. Every navigation receiver is also an excellent clock.",
         he="ותוצאת לוואי: אחרי הפתרון המקלט יודע את השעה בדיוק של כמאה ננו-שניות. כל מקלט ניווט הוא גם שעון מצוין.",
         say="ותוצאת לוואי: אחרי הפתרון הַמַּקְלֵט יודע את השעה בדיוק של כמאה ננו-שניות. כל מַקְלֵט ניווט הוא גם שעון מצוין.",
         cues=dict(en=["bonus", "hundred", "clock"], he=["לוואי", "כמאה", "שעון"])),
    dict(id="e2", en="That's time transfer, used by cellular networks, power grids and financial firms. Many GPS users need only the time.",
         he="לזה קוראים העברת זמן. רשתות סלולריות, רשתות חשמל ומוסדות פיננסיים נשענים עליה, ורבים צריכים מ-GPS רק את השעה.",
         say="לזה קוראים העברת זמן. רשתות סלולריות, רשתות חשמל ומוסדות פיננסיים נשענים עליה, ורבים צריכים מג׳י פי אס רק את השעה.",
         cues=dict(en=["transfer", "cellular", "only"], he=["העברת", "רשתות", "רק"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: the receiver's clock error adds the same distance to every measurement: a pseudorange.",
         he="שלושה דברים לקחת מהנושא. אחד: טעות בשעון המקלט מוסיפה אותו מרחק לכל המדידות: פסאודו-טווח.",
         say="שלושה דברים לקחת מהנושא. אחד: טעות בשעון הַמַּקְלֵט מוסיפה אותו מרחק לכל המדידות: פְּסֵאוּדוֹ-טווח.",
         cues=dict(en=["One", "same"], he=["אחד", "אותו"])),
    dict(id="f2", en="Two: four unknowns, so at least four satellites. The receiver solves by guessing and correcting, with no costly clock.",
         he="שניים: ארבעה נעלמים, ולכן ארבעה לוויינים לפחות. המקלט פותר בניחוש ותיקון, בלי שעון יקר.",
         say="שניים: ארבעה נעלמים, ולכן ארבעה לוויינים לפחות. הַמַּקְלֵט פותר בניחוש ותיקון, בלי שעון יקר.",
         cues=dict(en=["Two", "four", "guessing"], he=["שניים", "ארבעה", "בניחוש"])),
    dict(id="f3", en="Three: the satellite clocks are atomic, and corrected for relativity: thirty-eight microseconds a day.",
         he="שלושה: שעוני הלוויינים אטומיים, ומתוקנים גם ליחסות: 38 מיקרו-שניות ביום.",
         say="שלושה: שעוני הלוויינים אטומיים, ומתוקנים גם ליחסות: שלושים ושמונה מיקרו-שניות ביום.",
         cues=dict(en=["Three", "thirty-eight"], he=["שלושה", "שלושים"]), hold=0.5),
    dict(id="f4", en="The clocks are solved. Yet a phone's position still wanders by meters, near tall buildings by tens.",
         he="השעונים פתורים. ובכל זאת המיקום בטלפון זז במטרים, וליד בניינים גבוהים בעשרות מטרים.",
         cues=dict(en=["solved", "meters", "buildings"], he=["פתורים", "במטרים", "בניינים"])),
    dict(id="f5", en="Next topic: what happens to the signal on its way, and why the layout of the satellites matters.",
         he="בנושא הבא: מה קורה לאות בדרך, ולמה הסידור של הלוויינים בשמיים חשוב.",
         cues=dict(en=["signal", "layout"], he=["לאות", "הסידור"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
           "E": ["e1", "e2", "f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
           "E": ["e1", "e2", "f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a3", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("a4", "הֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "heset"),
    ("a4", "פְּסֵאוּדוֹ-טווח", "technical loanword (pseudo-range); the second half is left unpointed, as טווח in ch05", "pse'udo-tvach"),
    ("a5", "מַעְגָּל", "homograph: ma'gal (a circle) vs me'agel (rounds off)", "ma'gal"),
    ("a5", "הַמַּעְגָּלִים", "homograph: ma'galim (circles) vs me'aglim (round off)", "ha-ma'galim"),
    ("a6", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("a6", "הַהֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "ha-heset"),
    ("a6", "הַהֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "ha-heset"),
    ("a7", "פְּסֵאוּדוֹ-טווח", "technical loanword (pseudo-range); the second half is left unpointed, as טווח in ch05", "pse'udo-tvach"),
    ("a7", "הֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "heset"),
    ("a8", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("a8", "הַהֵיסֵט", "technical term: heset (bias, offset), not hisat / hesit", "ha-heset"),
    ("b2", "שְׁנֵי", "homograph: shne (two of; construct) vs shani", "shne"),
    ("b2", "מַשְׁדְּרִים", "homograph: mashdrim (transmitters; noun) vs meshadrim (transmit)", "mashdrim"),
    ("b3", "סֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / sfar", "sefer"),
    ("b4", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b5", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("c1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("c1", "וּמְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "u-metaken"),
    ("c2", "הַפְּסֵאוּדוֹ-טווחים", "technical loanword (pseudo-ranges); the second half is left unpointed", "ha-pse'udo-tvachim"),
    ("c2", "וּמְתַקֵּן", "homograph: metaken (corrects) vs mitkan (a facility)", "u-metaken"),
    ("c4", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("d1", "צֶזְיוּם", "technical loanword (caesium)", "tsezyum"),
    ("d1", "רוּבִּידְיוּם", "technical loanword (rubidium)", "rubidyum"),
    ("d2", "וּמִקְטַע", "technical term: mikta (segment of; construct)", "u-mikta"),
    ("d2", "מְשַׁדֵּר", "homograph: meshader (transmits; verb) vs mashder (a transmitter)", "meshader"),
    ("d4", "בְּגוֹבַהּ", "homograph: be-gova (at an altitude of) vs gove (collects)", "be-gova"),
    ("d6", "וּבְגוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "u-ve-gova"),
    ("e1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("e1", "מַקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "maklet"),
    ("f1", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("f1", "פְּסֵאוּדוֹ-טווח", "technical loanword (pseudo-range); the second half is left unpointed, as טווח in ch05", "pse'udo-tvach"),
    ("f2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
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
