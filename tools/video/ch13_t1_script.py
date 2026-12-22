"""Apollo chapter 13, topic 1 summary video, "The ground station and what it does" (2026-12-22): the narration, one row
per change on screen.

The video sits at the top of the topic page and works as a summary: a learner who knows the material can watch it and
go straight to the topic quiz. It walks the four parts of topic 1 in order (one pass in every orbit; survival before
operations; the operational functions; two channels, two rates), corrects the idea that a satellite is always in touch
with the ground and that "the ground station" is one place, works one example with real numbers, and ends with three
takeaways and a bridge to antennas.

Single source of truth for build_timeline.py (run it with --video ch13_t1; paths in videos.json). Row format as in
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
Numbers follow topic 1 of the chapter (content/topic-01.html, sims/topic-01.js): Sentinel-2 flies at 786 km, an orbit
takes about 100 min and the longest pass (straight overhead) about 12.5 min, one eighth of the orbit; a station at a
middle latitude sees the satellite about 43 min a day out of 1,440; time-tagged commands run on a shared time scale
such as UTC; in the battery example the solar array fails 3 h into a 14-hour run, the battery crosses the safe-mode
threshold about six hours later, the station sees four passes (two in the morning, two in the evening after a gap of
almost ten hours) and finds the fault only in the third, almost nine hours after it; with the fault at hour 1 the next
pass catches it before safe mode; four operational functions (mission planning, operational command, tracking and
reception, image handling); Sentinel-2 is run from ESA's control center in Darmstadt, commands and telemetry mostly via
Kiruna, images to Svalbard, Matera and Maspalomas; TT&C in S band (about 2 GHz), payload data in X band (about 8 GHz);
Sentinel-2 S up 64 kbit/s and down 2 Mbit/s, X down 560 Mbit/s; in a 10-minute pass S brings down 1.2 Gbit (about a
seventh of a 1 GB image) and X 336 Gbit (about 42 images), a ratio of 280, while about 38 Mbit of commands go up; CCSDS
was founded in 1982.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one in brief: why does a satellite need a station on the ground, and what does it do for it?",
         he="סיכום הנושא הראשון: למה לוויין צריך תחנה על הקרקע, ומה היא עושה בשבילו?",
         hold=0.3),
    # ---- A · One pass in every orbit
    dict(id="a1", en="A satellite nobody talks to is an expensive lump of metal. A ground station has antennas, radio gear, and planning and processing systems.",
         he="לוויין שאיש לא מדבר איתו הוא גוש מתכת יקר. בתחנת קרקע יש אנטנות, ציוד שידור וקליטה, ומערכות תכנון ועיבוד.",
         cues=dict(en=["lump", "antennas", "planning"], he=["גוש", "אנטנות", "תכנון"])),
    dict(id="a2", en="It has two jobs: keep the satellite alive, and get its work done.",
         he="ויש לה שני תפקידים: שהלוויין יחיה, ושיעשה את העבודה שלשמה שוגר.",
         say="ויש לה שְׁנֵי תפקידים: שהלוויין יחיה, ושיעשה את העבודה שלשמה שוגר.",
         cues=dict(en=["alive", "work"], he=["יחיה", "העבודה"])),
    dict(id="a3", en="But contact is not continuous. A low satellite is seen from the station only during a pass. The rest of the orbit is silence.",
         he="אבל הקשר לא רציף. לוויין נמוך נראה מהתחנה רק בזמן חליפה, ובשאר ההקפה יש דממה.",
         say="אבל הקשר לא רציף. לוויין נמוך נראה מהתחנה רק בזמן חֲלִיפָה, ובשאר הַהַקָּפָה יש דְּמָמָה.",
         cues=dict(en=["continuous", "pass", "silence"], he=["רציף", "חליפה", "דממה"])),
    dict(id="a4", en="At Sentinel-2's altitude, seven hundred eighty-six kilometers, an orbit takes about a hundred minutes; the longest pass, about twelve and a half: one eighth.",
         he="בגובה של סנטינל 2, 786 ק״מ, הקפה נמשכת כ-100 דקות, והחליפה הארוכה ביותר כ-12.5 דקות: שמינית.",
         say="בגובה של סֶנְטִינֶל שתיים, שבע מאות שמונים ושישה קילומטר, הַקָּפָה נמשכת כמאה דקות, וְהַחֲלִיפָה הארוכה ביותר כשתים עשרה וחצי דקות: שמינית.",
         cues=dict(en=["orbit", "longest", "eighth"], he=["הקפה", "והחליפה", "שמינית"])),
    dict(id="a5", en="Most passes are shorter. A station at a middle latitude sees the satellite about forty-three minutes a day, out of fourteen hundred and forty.",
         he="ורוב החליפות קצרות יותר. תחנה בקו רוחב בינוני רואה את הלוויין כ-43 דקות ביום, מתוך 1,440.",
         say="ורוב הַחֲלִיפוֹת קצרות יותר. תחנה בקו רוחב בינוני רוֹאָה את הלוויין כארבעים ושלוש דקות ביום, מתוך אלף ארבע מאות וארבעים.",
         cues=dict(en=["shorter", "forty-three", "fourteen"], he=["קצרות", "כארבעים", "אלף"])),
    dict(id="a6", en="So mostly it is alone, running time-tagged commands from the last pass: image at this time, transmit at that one.",
         he="אז רוב הזמן הלוויין לבד. הוא מבצע פקודות מתוזמנות שעלו בחליפה: לצלם בשעה כזאת, להפעיל משדר בשעה אחרת.",
         say="אז רוב הזמן הלוויין לבד. הוא מבצע פקודות מְתוּזְמָנוֹת שעלו בַּחֲלִיפָה: לצלם בשעה כזאת, להפעיל מַשְׁדֵּר בשעה אַחֶרֶת.",
         cues=dict(en=["alone", "time-tagged", "image"], he=["לבד", "מתוזמנות", "לצלם"])),
    dict(id="a7", en="For the two clocks to agree, both keep the same time scale, such as UTC.",
         he="כדי ששני השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו UTC.",
         say="כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי.",
         cues=dict(en=["clocks", "UTC"], he=["השעונים", "יו"]), hold=0.4),
    # ---- B · Survival before operations
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A satellite is expensive, and nobody can repair it in space. Hence the iron rule: survival comes before operations.",
         he="לוויין הוא יקר, ואי אפשר לתקן אותו בחלל. לכן יש כלל ברזל: שרידות קודמת למבצעיות.",
         say="לוויין הוא יקר, ואי אפשר לתקן אותו בחלל. לכן יש כְּלַל ברזל: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת.",
         cues=dict(en=["repair", "survival"], he=["לתקן", "שרידות"])),
    dict(id="b2", en="The first tool is telemetry: battery voltage, panel current, temperatures, attitude. The second is the command, such as: switch to a backup unit.",
         he="הכלי הראשון הוא טלמטריה: מתח הסוללה, הזרם מהלוחות, טמפרטורות, הכוון. הכלי השני הוא פקודה, למשל מעבר ליחידת גיבוי.",
         say="הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון. הכלי השני הוא פקודה, למשל מעבר ליחידת גיבוי.",
         cues=dict(en=["telemetry", "temperatures", "command"], he=["טלמטריה", "טמפרטורות", "פקודה"])),
    dict(id="b3", en="And if something breaks in the silence, the satellite doesn't wait. It goes into safe mode: payload off, panels to the Sun.",
         he="ואם משהו מתקלקל בדממה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את המטע״ד ומפנה את הלוחות לשמש.",
         say="וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש.",
         cues=dict(en=["breaks", "safe", "Sun"], he=["מתקלקל", "בטוח", "לשמש"])),
    dict(id="b4", en="In the chapter's example the solar array fails three hours in. About six hours later, the satellite enters safe mode on its own.",
         he="בהדגמה של הפרק המערך הסולרי נפגע אחרי שלוש שעות. כשש שעות אחר כך הלוויין נכנס לבד למצב בטוח.",
         say="בהדגמה של הפרק המערך הסולרי נפגע אחרי שלוש שעות. כשש שעות אַחַר כך הלוויין נכנס לבד למצב בטוח.",
         cues=dict(en=["three", "six"], he=["שלוש", "כשש"])),
    dict(id="b5", en="But the station sees it in only four passes, with a gap of almost ten hours. It finds the fault almost nine hours late.",
         he="אבל התחנה רואה אותו רק בארבע חליפות, ויש ביניהן הפסקה של כמעט עשר שעות. היא מגלה את התקלה כמעט תשע שעות אחריה.",
         say="אבל התחנה רוֹאָה אותו רק בארבע חֲלִיפוֹת, ויש ביניהן הפסקה של כמעט עשר שעות. היא מגלה את התקלה כמעט תשע שעות אחריה.",
         cues=dict(en=["four", "ten", "nine"], he=["בארבע", "עשר", "תשע"])),
    dict(id="b6", en="It diagnoses, switches to the backup, and only then takes the satellite out of safe mode.",
         he="היא מאבחנת, עוברת לגיבוי, ורק אז מוציאה את הלוויין ממצב בטוח.",
         cues=dict(en=["diagnoses", "only"], he=["מאבחנת", "מוציאה"])),
    dict(id="b7", en="If the fault comes after one hour, the next pass catches it at once. Same fault, different outcome: it all depends on timing against the passes.",
         he="אם התקלה קורית אחרי שעה אחת, החליפה הבאה תופסת אותה מיד. אותה תקלה, תוצאה אחרת: הכול תלוי בעיתוי ביחס לחליפות.",
         say="אִם התקלה קורית אחרי שעה אחת, הַחֲלִיפָה הבאה תופסת אותה מיד. אותה תקלה, תוצאה אַחֶרֶת: הכול תלוי בעיתוי ביחס לַחֲלִיפוֹת.",
         cues=dict(en=["one", "catches", "Same"], he=["אחת", "תופסת", "תקלה"]), hold=0.4),
    # ---- C · The operational functions
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The book lists four operational functions. Mission planning. And operational command, which turns the plan into time-tagged commands.",
         he="הספר מונה ארבע תכולות מבצעיות: תכנון משימת הצילום, ופיקוד מבצעי שהופך את התכנית לפקודות מתוזמנות.",
         say="הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת.",
         cues=dict(en=["four", "planning", "command"], he=["ארבע", "תכנון", "ופיקוד"])),
    dict(id="c2", en="Tracking and reception: point the antenna and receive. And image handling: processing, archiving and distribution.",
         he="עקיבה וקליטה: לכוון אנטנה ולקלוט. וטיפול בתמונה: עיבוד, ארכוב והפצה.",
         say="עֲקִיבָה וקליטה: לְכַוֵּון אנטנה ולקלוט. וטיפול בתמונה: עיבוד, ארכוב והפצה.",
         cues=dict(en=["Tracking", "image"], he=["עקיבה", "וטיפול"])),
    dict(id="c3", en="A big mission has no single station. Sentinel-2 is run from a control center in Darmstadt; its commands go mostly through Kiruna, in Sweden.",
         he="במשימה גדולה זו לא תחנה אחת. סנטינל 2 מופעל ממרכז בקרה בדרמשטאט, והפקודות עוברות בעיקר דרך קירונה שבשוודיה.",
         say="במשימה גדולה זו לא תחנה אחת. סֶנְטִינֶל שתיים מופעל ממרכז בקרה בְּדַרְמְשְׁטַאט, והפקודות עוברות בעיקר דרך קִירוּנָה שבשוודיה.",
         cues=dict(en=["single", "Darmstadt", "Kiruna"], he=["אחת", "בדרמשטאט", "קירונה"])),
    dict(id="c4", en="The images come down to Svalbard, Matera and Maspalomas. The mission's ground station is a whole network.",
         he="התמונות יורדות לסבאלברד, למאטרה ולמספלומס. תחנת הקרקע של המשימה היא רשת שלמה.",
         say="התמונות יורדות לִסְבָאלְבָּרְד, לְמָאטֶרָה וּלְמַסְפָּלוֹמַס. תחנת הקרקע של המשימה היא רשת שלמה.",
         cues=dict(en=["Svalbard", "network"], he=["לסבאלברד", "רשת"]), hold=0.4),
    # ---- D · Two channels, two rates: TT&C and payload data
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The two jobs need two channels. The control channel, TT&C, must work even in safe mode, so it is slow and reliable: S band, around two gigahertz.",
         he="לשתי העבודות צריך שני ערוצים. ערוץ השליטה, TT&C, חייב לעבוד גם במצב בטוח. לכן הוא איטי ואמין, בתחום S, סביב 2 ג׳יגה-הרץ.",
         say="לשתי העבודות צריך שְׁנֵי ערוצים. ערוץ השליטה, טִי טִי אֶנְד סִי, חייב לעבוד גם במצב בטוח. לכן הוא איטי ואמין, בתחום אֶס, סביב שְׁנֵי ג׳יגה-הֶרְץ.",
         cues=dict(en=["TT&C", "slow", "S"], he=["טי", "איטי", "אס"])),
    dict(id="d2", en="The images go over the payload-data channel: fast, in X band around eight gigahertz, with a pointed antenna.",
         he="התמונות עוברות בערוץ נתוני המטע״ד: מהיר, בתחום X, סביב 8 ג׳יגה-הרץ, עם אנטנה מכוונת.",
         say="התמונות עוברות בערוץ נתוני הַמַּטְעָד: מהיר, בתחום אֶקְס, סביב שמונה ג׳יגה-הֶרְץ, עם אנטנה מְכוּוֶּנֶת.",
         cues=dict(en=["payload-data", "X"], he=["המטעד", "אקס"])),
    dict(id="d3", en="On Sentinel-2, S goes up at sixty-four kilobits per second and down at two megabits. X comes down at five hundred sixty.",
         he="בסנטינל 2 ה-S עולה ב-64 קילו-ביט ויורד ב-2 מגה-ביט בשנייה. ה-X יורד ב-560.",
         say="בְּסֶנְטִינֶל שתיים הָאֶס עוֹלֶה בשישים וארבעה קילו-ביט ויורד בשניים מגה-ביט בשנייה. הָאֶקְס יורד בחמש מאות ושישים.",
         cues=dict(en=["sixty-four", "two", "hundred"], he=["בשישים", "בשניים", "בחמש"])),
    dict(id="d4", en="A worked example: a ten-minute pass. Volume equals rate times time.",
         he="דוגמה: חליפה של עשר דקות. נפח שווה קצב כפול זמן.",
         say="דוגמה: חֲלִיפָה של עשר דקות. נפח שווה קצב כפול זמן.",
         cues=dict(en=["ten-minute", "Volume"], he=["עשר", "נפח"])),
    dict(id="d5", en="S brings down one point two gigabits, about a seventh of one image. X brings down three hundred thirty-six gigabits, about forty-two images: two hundred eighty times more.",
         he="ה-S מוריד 1.2 ג׳יגה-ביט, כשביעית מצילום אחד. ה-X מוריד 336 ג׳יגה-ביט, כ-42 צילומים: פי 280.",
         say="הָאֶס מוריד אחת נקודה שתיים ג׳יגה-ביט, כשביעית מצילום אחד. הָאֶקְס מוריד שלוש מאות שלושים ושישה ג׳יגה-ביט, כארבעים ושניים צילומים: פִּי מאתיים ושמונים.",
         cues=dict(en=["one", "three", "eighty"], he=["אחת", "שלוש", "מאתיים"])),
    dict(id="d6", en="Still, up the S channel go about thirty-eight megabits of commands. Commands are short, so a slow rate is enough for control.",
         he="ובכל זאת, בערוץ ה-S עולים בחליפה כ-38 מגה-ביט של פקודות. פקודות קצרות, ולכן קצב נמוך מספיק לשליטה.",
         say="ובכל זאת, בערוץ הָאֶס עולים בַּחֲלִיפָה כשלושים ושמונה מגה-ביט של פקודות. פקודות קצרות, ולכן קצב נמוך מספיק לשליטה.",
         cues=dict(en=["thirty-eight", "enough"], he=["כשלושים", "מספיק"])),
    dict(id="d7", en="And both sides speak a common language: the CCSDS standards, set by a committee of space agencies. With them, one agency's station can serve another's satellite.",
         he="ושני הצדדים מדברים בשפה משותפת: תקני CCSDS, של ועדה בין-לאומית של סוכנויות חלל. בזכותם תחנה של סוכנות אחת משרתת לוויין של סוכנות אחרת.",
         say="וּשְׁנֵי הצדדים מדברים בשפה משותפת: תקני סִי סִי אֶס דִּי אֶס, של ועדה בין-לאומית של סוכנויות חלל. בזכותם תחנה של סוכנות אחת משרתת לוויין של סוכנות אַחֶרֶת.",
         cues=dict(en=["language", "CCSDS", "serve"], he=["בשפה", "סי", "משרתת"]), hold=0.4),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: a low satellite talks to a station only in short passes, and the rest of the time works alone, by time-tagged commands.",
         he="שלושה דברים לקחת מהנושא. אחד: לוויין נמוך מדבר עם תחנה רק בחליפות קצרות, ובשאר הזמן עובד לבד לפי פקודות מתוזמנות.",
         say="שלושה דברים לקחת מהנושא. אחד: לוויין נמוך מדבר עם תחנה רק בַּחֲלִיפוֹת קצרות, ובשאר הזמן עובד לבד לפי פקודות מְתוּזְמָנוֹת.",
         cues=dict(en=["One", "alone"], he=["אחד", "לבד"])),
    dict(id="e2", en="Two: survival comes before operations.",
         he="שניים: שרידות קודמת למבצעיות.",
         say="שניים: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="e3", en="Three: slow, reliable TT&C for control, and a fast payload-data channel for images.",
         he="שלושה: TT&C איטי ואמין לשליטה, וערוץ מטע״ד מהיר לתמונות.",
         say="שלושה: טִי טִי אֶנְד סִי איטי ואמין לשליטה, וערוץ מַטְעָד מהיר לתמונות.",
         cues=dict(en=["Three", "fast"], he=["שלושה", "מהיר"]), hold=0.5),
    dict(id="e4", en="But how do you bring down five hundred sixty megabits per second from a few-watt transmitter, thousands of kilometers away?",
         he="אבל איך מורידים 560 מגה-ביט בשנייה ממשדר של כמה וואטים, ממרחק של אלפי קילומטרים?",
         say="אבל איך מורידים חמש מאות ושישים מגה-ביט בשנייה מִמַּשְׁדֵּר של כמה וָואטִים, ממרחק של אלפי קילומטרים?",
         cues=dict(en=["five", "few-watt"], he=["חמש", "וואטים"])),
    dict(id="e5", en="Next topic: antennas, and a dish that gathers all the energy into one direction.",
         he="בנושא הבא: אנטנות, וצלחת שמרכזת את כל האנרגיה לכיוון אחד.",
         say="בנושא הבא: אנטנות, וְצַלַּחַת שמרכזת את כל האנרגיה לכיוון אחד.",
         cues=dict(en=["antennas", "one"], he=["אנטנות", "אחד"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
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
    ("a2", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("a3", "חֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "chalifa"),
    ("a3", "הַהַקָּפָה", "homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("a3", "דְּמָמָה", "short technical word: dmama (silence, no contact)", "dmama"),
    ("a4", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("a4", "הַקָּפָה", "homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a4", "וְהַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ve-ha-chalifa"),
    ("a5", "הַחֲלִיפוֹת", "technical term: chalifot (passes)", "ha-chalifot"),
    ("a5", "רוֹאָה", "gender homograph: ro'a (sees; feminine) vs ro'e", "ro'a"),
    ("a6", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("a6", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("a6", "מַשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "mashder"),
    ("a6", "אַחֶרֶת", "homograph: acheret (other) vs ichart (you were late)", "acheret"),
    ("a7", "שֶׁשְּׁנֵי", "homograph: she-shnei (that the two) vs she-sheni (that the second)", "she-shnei"),
    ("a7", "יוּ", "letter name (U), in UTC", "yu"),
    ("a7", "טִי", "letter name (T)", "ti"),
    ("a7", "סִי", "letter name (C)", "si"),
    ("b1", "כְּלַל", "homograph: klal (a rule, construct) vs kalal (included)", "klal"),
    ("b1", "שְׂרִידוּת", "technical term: sridut (survivability)", "sridut"),
    ("b1", "לְמִבְצָעִיּוּת", "technical term: mivtsa'iyut (operations, operability)", "le-mivtsa'iyut"),
    ("b2", "טֶלֶמֶטְרִיָּה", "loanword (telemetry)", "telemetriya"),
    ("b2", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("b2", "הַזֶּרֶם", "homograph: zerem (a current) vs zaram (flowed)", "ha-zerem"),
    ("b2", "הֶכְוֵון", "technical term: hechven (attitude); the bare word can be read as other forms of kivun", "hechven"),
    ("b3", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("b3", "בַּדְּמָמָה", "short technical word: dmama (silence, no contact); with ba-", "ba-dmama"),
    ("b3", "הַמַּטְעָד", "acronym read as a word: mat'ad (payload)", "ha-mat'ad"),
    ("b3", "וּמְפַנֶּה", "homograph: mefane (turns, points) vs mifne (a turning point)", "u-mefane"),
    ("b4", "אַחַר", "homograph: achar (after, in achar kach) vs acher (other)", "achar"),
    ("b5", "רוֹאָה", "gender homograph: ro'a (sees; feminine) vs ro'e", "ro'a"),
    ("b5", "חֲלִיפוֹת", "technical term: chalifot (passes)", "chalifot"),
    ("b7", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b7", "הַחֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "ha-chalifa"),
    ("b7", "אַחֶרֶת", "homograph: acheret (other) vs ichart (you were late)", "acheret"),
    ("b7", "לַחֲלִיפוֹת", "technical term: chalifot (passes); with la-", "la-chalifot"),
    ("c1", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("c1", "תְּכוּלוֹת", "technical term: tchulot (functions, duties)", "tchulot"),
    ("c1", "מִבְצָעִיּוֹת", "technical term: mivtsa'iyot (operational, feminine plural)", "mivtsa'iyot"),
    ("c1", "מִבְצָעִי", "technical term: mivtsa'i (operational)", "mivtsa'i"),
    ("c1", "הַתָּכְנִית", "homograph: tochnit (a plan) vs tachnit", "ha-tochnit"),
    ("c1", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("c2", "עֲקִיבָה", "technical term: akiva (tracking); also a first name", "akiva"),
    ("c2", "לְכַוֵּון", "homograph: lechaven (to point) vs le-kivun (to a direction)", "lechaven"),
    ("c3", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("c3", "בְּדַרְמְשְׁטַאט", "place name Darmstadt", "be-darmshtat"),
    ("c3", "קִירוּנָה", "place name Kiruna", "kiruna"),
    ("c4", "לִסְבָאלְבָּרְד", "place name Svalbard", "li-svalbard"),
    ("c4", "לְמָאטֶרָה", "place name Matera; the bare word can be read le-matara (to a target)", "le-matera"),
    ("c4", "וּלְמַסְפָּלוֹמַס", "place name Maspalomas", "u-le-maspalomas"),
    ("d1", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("d1", "טִי", "letter name (T)", "ti"),
    ("d1", "טִי", "letter name (T)", "ti"),
    ("d1", "אֶנְד", "English word and, in TT&C", "end"),
    ("d1", "סִי", "letter name (C)", "si"),
    ("d1", "אֶס", "letter name (S): the S band", "es"),
    ("d1", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("d1", "ג׳יגה-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "giga-herts"),
    ("d2", "הַמַּטְעָד", "acronym read as a word: mat'ad (payload)", "ha-mat'ad"),
    ("d2", "אֶקְס", "letter name (X): the X band", "eks"),
    ("d2", "ג׳יגה-הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "giga-herts"),
    ("d2", "מְכוּוֶּנֶת", "homograph: mechuvenet (pointed, directional) vs mechavenet (points)", "mechuvenet"),
    ("d3", "בְּסֶנְטִינֶל", "proper name Sentinel", "be-sentinel"),
    ("d3", "הָאֶס", "letter name (S): the S band, with ha-", "ha-es"),
    ("d3", "עוֹלֶה", "gender homograph: ole (goes up, costs; masculine) vs ola", "ole"),
    ("d3", "הָאֶקְס", "letter name (X): the X band, with ha-", "ha-eks"),
    ("d4", "חֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "chalifa"),
    ("d5", "הָאֶס", "letter name (S): the S band, with ha-", "ha-es"),
    ("d5", "הָאֶקְס", "letter name (X): the X band, with ha-", "ha-eks"),
    ("d5", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("d6", "הָאֶס", "letter name (S): the S band, with ha-", "ha-es"),
    ("d6", "בַּחֲלִיפָה", "technical term: chalifa (a pass); with ba-", "ba-chalifa"),
    ("d7", "וּשְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second)", "u-shnei"),
    ("d7", "סִי", "letter name (C)", "si"),
    ("d7", "סִי", "letter name (C)", "si"),
    ("d7", "אֶס", "letter name (S): the S band", "es"),
    ("d7", "דִּי", "letter name (D)", "di"),
    ("d7", "אֶס", "letter name (S): the S band", "es"),
    ("d7", "אַחֶרֶת", "homograph: acheret (other) vs ichart (you were late)", "acheret"),
    ("e1", "בַּחֲלִיפוֹת", "technical term: chalifot (passes); with ba-", "ba-chalifot"),
    ("e1", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("e2", "שְׂרִידוּת", "technical term: sridut (survivability)", "sridut"),
    ("e2", "לְמִבְצָעִיּוּת", "technical term: mivtsa'iyut (operations, operability)", "le-mivtsa'iyut"),
    ("e3", "טִי", "letter name (T)", "ti"),
    ("e3", "טִי", "letter name (T)", "ti"),
    ("e3", "אֶנְד", "English word and, in TT&C", "end"),
    ("e3", "סִי", "letter name (C)", "si"),
    ("e3", "מַטְעָד", "acronym read as a word: mat'ad (payload)", "mat'ad"),
    ("e4", "מִמַּשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "mi-mashder"),
    ("e4", "וָואטִים", "loanword (watts); the double vav is v, not u- or ve-", "vatim"),
    ("e5", "וְצַלַּחַת", "technical term: tsalachat (a dish antenna), with ve-", "ve-tsalachat"),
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
