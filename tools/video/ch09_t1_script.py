"""Apollo chapter 9, topic 1 summary video, "Charge, field, voltage and current" (2026-12-22): the narration, one row per
change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material
can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t1.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 1 of the chapter (content/topic-01.html; fact log plan/01-sources.md f1 to f11): Coulomb's law
F = k q1 q2 / r^2 with k = 8.99e9; two charges of one microcoulomb 10 cm apart push each other with 0.9 N (the weight of
92 g), at 20 cm with 0.22 N (a quarter), at three times the distance a ninth; the field is an arrow at every point and
F = qE; voltage is energy per coulomb (volt), current is charge per second (ampere), resistance (ohm), V = IR; a 9 V
battery on 450 ohm drives 0.02 A = 20 mA and P = VI = 0.18 W; a sine has an amplitude, a frequency and a phase, T = 1/f;
the note A at 440 Hz has a period of 2.27 ms; a signal runs down a cable at 200,000 km/s and more (two thirds of the
speed of light and up) while the electrons drift at fractions of a millimeter a second.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic one: what moves inside a cable when a signal passes through?",
         he="סיכום קצר של הנושא הראשון: מה זז בתוך כבל כשעובר בו אות?",
         say="סיכום קָצָר של הנושא הראשון: מה זז בתוך כֶּבֶל כשעובר בו אות?",
         cues=dict(en=["cable"], he=["כבל"]), hold=0.3),
    # ---- A · Charge and Coulomb's law
    dict(id="a1", en="Electric charge comes in two kinds: positive, like a proton's, and negative, like an electron's.",
         he="למטען חשמלי יש שני סוגים: חיובי, כמו של פרוטון, ושלילי, כמו של אלקטרון.",
         say="לְמִטְעָן חשמלי יש שְׁנֵי סוגים: חיובי, כמו של פרוטון, ושלילי, כמו של אלקטרון.",
         cues=dict(en=["kinds", "positive", "negative"], he=["סוגים", "חיובי", "ושלילי"])),
    dict(id="a2", en="Like charges repel, and opposite charges attract.",
         he="מטענים מאותו סימן דוחים זה את זה, ומטענים מסימנים שונים מושכים.",
         say="מִטְעָנִים מאותו סימן דוחים זה את זה, וּמִטְעָנִים מסימנים שונים מושכים.",
         cues=dict(en=["repel", "attract"], he=["דוחים", "מושכים"])),
    dict(id="a3", en="Coulomb's law gives the force: a constant, times the two charges, divided by the distance squared.",
         he="את גודל הכוח קובע חוק קולון: קבוע, כפול שני המטענים, חלקי ריבוע המרחק.",
         say="את גודל הכוח קובע חוק קוּלוֹן: קבוע, כפול שְׁנֵי הַמִּטְעָנִים, חֶלְקֵי ריבוע המרחק.",
         cues=dict(en=["Coulomb's", "constant", "charges", "squared"], he=["קולון", "קבוע", "המטענים", "ריבוע"])),
    dict(id="a4", en="An example: two balls, a microcoulomb on each, ten centimeters apart. The force is point nine newtons, the weight of ninety-two grams.",
         he="דוגמה: שני כדורים, על כל אחד מיקרו-קולון, במרחק 10 ס״מ. הכוח הוא 0.9 ניוטון, כמו המשקל של 92 גרם.",
         say="דוגמה: שְׁנֵי כדורים, על כל אחד מיקרו-קוּלוֹן, במרחק עשרה סנטימטרים. הכוח הוא אפס נקודה תשע ניוטון, כמו המשקל של תשעים ושניים גרם.",
         cues=dict(en=["balls", "ten", "newtons", "weight"], he=["כדורים", "עשרה", "ניוטון", "המשקל"])),
    dict(id="a5", en="Move them to twenty centimeters. The force doesn't drop to a half, but to a quarter.",
         he="מרחיקים אותם ל-20 ס״מ. הכוח לא יורד לחצי, אלא לרבע.",
         say="מרחיקים אותם לעשרים סנטימטרים. הכוח לא יורד לחצי, אלא לְרֶבַע.",
         cues=dict(en=["twenty", "half", "quarter"], he=["לעשרים", "לחצי", "לרבע"])),
    dict(id="a6", en="At three times the distance, a ninth. That's the square in the denominator: double the distance, a quarter of the force.",
         he="ובמרחק פי שלושה, תשיעית. זה הריבוע שבמכנה: מרחק כפול, כוח קטן פי ארבעה.",
         cues=dict(en=["ninth", "square", "double"], he=["תשיעית", "הריבוע", "כפול"]), hold=0.5),
    # ---- B · The electric field and superposition
    dict(id="T1", dur=0.6),
    dict(id="b1", en="With several charges, each acts as if the others weren't there, and the forces add like arrows: superposition.",
         he="כשיש כמה מטענים, כל אחד פועל כאילו האחרים לא קיימים, והכוחות מתחברים כמו חצים: סופרפוזיציה.",
         say="כשיש כמה מִטְעָנִים, כל אחד פועל כאילו האחרים לא קיימים, והכוחות מתחברים כמו חִצִּים: סוּפֶּרְפּוֹזִיצְיָה.",
         cues=dict(en=["several", "add", "superposition"], he=["כמה", "מתחברים", "סופרפוזיציה"])),
    dict(id="b2", en="It's handier to ask what a charge does to the space around it. The answer is the electric field: an arrow at every point.",
         he="נוח יותר לשאול מה מטען עושה למקום שסביבו. התשובה היא השדה החשמלי: חץ בכל נקודה במרחב.",
         say="נוח יותר לשאול מה מִטְעָן עושה למקום שסביבו. התשובה היא הַשָּׂדֶה החשמלי: חץ בכל נקודה במרחב.",
         cues=dict(en=["space", "field", "arrow"], he=["למקום", "השדה", "חץ"])),
    dict(id="b3", en="The force on a charge placed there is the charge times the field. The field points away from a positive charge, and toward a negative one.",
         he="הכוח על מטען שמציבים שם הוא המטען כפול השדה. השדה פונה החוצה ממטען חיובי, ופנימה אל מטען שלילי.",
         say="הכוח על מִטְעָן שמציבים שָׁם הוא הַמִּטְעָן כפול הַשָּׂדֶה. הַשָּׂדֶה פונה החוצה מִמִּטְעָן חיובי, ופנימה אֶל מִטְעָן שלילי.",
         cues=dict(en=["times", "away", "toward"], he=["כפול", "החוצה", "ופנימה"])),
    dict(id="b4", en="Between a positive and a negative charge the arrows point the same way, and the field is strong. Between two positive charges they cancel.",
         he="בין מטען חיובי למטען שלילי החצים פונים לאותו צד, והשדה חזק. בין שני מטענים חיוביים הם מבטלים זה את זה.",
         say="בין מִטְעָן חיובי לְמִטְעָן שלילי הַחִצִּים פונים לאותו צד, וְהַשָּׂדֶה חזק. בין שְׁנֵי מִטְעָנִים חיוביים הם מבטלים זה את זה.",
         cues=dict(en=["same", "strong", "cancel"], he=["לאותו", "חזק", "מבטלים"])),
    dict(id="b5", en="Why a field? Because it's the thing that moves: when charges swing in an antenna, the change in the field travels away at the speed of light. A radio wave.",
         he="למה צריך שדה? כי הוא הדבר שזז: כשמטענים מתנודדים באנטנה, השינוי בשדה מתרחק במהירות האור. זה גל רדיו.",
         say="למה צריך שָׂדֶה? כי הוא הַדָּבָר שזז: כְּשֶׁמִּטְעָנִים מתנודדים באנטנה, השינוי בַּשָּׂדֶה מתרחק במהירות האור. זה גל רדיו.",
         cues=dict(en=["moves", "antenna", "light", "radio"], he=["שזז", "באנטנה", "האור", "רדיו"]), hold=0.5),
    # ---- C · Voltage, current and resistance: Ohm's law
    dict(id="T2", dur=0.6),
    dict(id="c1", en="In a metal some electrons are free. A field pushes them, and they flow around a closed circuit.",
         he="במתכת חלק מהאלקטרונים חופשיים. שדה דוחף אותם, והם זורמים במעגל סגור.",
         say="במתכת חלק מהאלקטרונים חופשיים. שָׂדֶה דוחף אותם, והם זורמים בְּמַעְגָּל סגור.",
         cues=dict(en=["free", "pushes", "circuit"], he=["חופשיים", "דוחף", "במעגל"])),
    dict(id="c2", en="Voltage is the push: the energy each coulomb gets, in volts. Current is the charge passing each second, in amperes. Resistance, in ohms, is how hard it is to pass.",
         he="מתח הוא הדחיפה: האנרגיה שכל קולון מקבל, בוולט. זרם הוא המטען שעובר בכל שנייה, באמפר. והתנגדות, באום, אומרת כמה קשה לעבור.",
         say="מֶתַח הוא הדחיפה: האנרגיה שכל קוּלוֹן מקבל, בְּווֹלְט. זֶרֶם הוא הַמִּטְעָן שעובר בכל שנייה, בְּאַמְפֶּר. והתנגדות, בְּאוֹם, אומרת כמה קשה לעבור.",
         cues=dict(en=["Voltage", "Current", "Resistance"], he=["מתח", "זרם", "והתנגדות"])),
    dict(id="c3", en="Ohm's law ties them together: voltage equals current times resistance.",
         he="חוק אום מקשר ביניהם: המתח שווה לזרם כפול ההתנגדות.",
         say="חוק אוֹם מקשר ביניהם: הַמֶּתַח שווה לַזֶּרֶם כפול ההתנגדות.",
         cues=dict(en=["Ohm's", "voltage", "current", "resistance"], he=["אום", "המתח", "לזרם", "ההתנגדות"]), hold=0.3),
    dict(id="c4", en="An example: a nine-volt battery on a resistor of four hundred fifty ohms. The current is nine over four fifty: twenty milliamperes.",
         he="דוגמה: סוללה של 9 וולט ונגד של 450 אום. הזרם הוא 9 חלקי 450: 20 מיליאמפר.",
         say="דוגמה: סוללה של תשעה ווֹלְט וְנַגָּד של ארבע מאות וחמישים אוֹם. הַזֶּרֶם הוא תשע חֶלְקֵי ארבע מאות וחמישים: עשרים מִילִיאַמְפֶּר.",
         cues=dict(en=["battery", "resistor", "over", "twenty"], he=["סוללה", "ונגד", "חלקי", "עשרים"])),
    dict(id="c5", en="The resistor doesn't use up current: what goes in comes out. What stays behind is energy, turned to heat.",
         he="הנגד לא \"צורך\" זרם: מה שנכנס אליו גם יוצא ממנו. מה שנשאר בנגד הוא אנרגיה, שהופכת לחום.",
         say="הַנַּגָּד לא \"צורך\" זֶרֶם: מה שנכנס אליו גם יוצא ממנו. מה שנשאר בַּנַּגָּד הוא אנרגיה, שהופכת לְחוֹם.",
         cues=dict(en=["use", "out", "energy"], he=["צורך", "יוצא", "אנרגיה"])),
    dict(id="c6", en="The rate of that energy is power: voltage times current, in watts. Here: point one eight watts.",
         he="קצב האנרגיה הזאת הוא ההספק: מתח כפול זרם, בוואט. כאן: 0.18 וואט.",
         say="קֶצֶב האנרגיה הזאת הוא הַהֶסְפֵּק: מֶתַח כפול זֶרֶם, בְּוָואט. כאן: אפס נקודה שמונה עשרה וָואט.",
         cues=dict(en=["power", "times", "Here"], he=["ההספק", "כפול", "כאן"]), hold=0.5),
    # ---- D · A signal: a voltage that changes in time
    dict(id="T3", dur=0.6),
    dict(id="d1", en="So far the voltage was constant. In a microphone it rises and falls with the sound. A voltage that changes in time and carries information is a signal.",
         he="עד כאן המתח היה קבוע. במיקרופון הוא עולה ויורד עם הקול. מתח שמשתנה בזמן ונושא מידע הוא אות.",
         say="עד כאן הַמֶּתַח היה קבוע. במיקרופון הוא עוֹלֶה ויורד עם הקול. מֶתַח שֶׁמִּשְׁתַּנֶּה בזמן ונושא מידע הוא אות.",
         cues=dict(en=["constant", "microphone", "signal"], he=["קבוע", "במיקרופון", "אות"])),
    dict(id="d2", en="The simplest signal is a sine, described by three numbers. Amplitude: its greatest height, in volts.",
         he="האות הפשוט ביותר הוא סינוס, ושלושה מספרים מתארים אותו. אמפליטודה: הגובה המרבי שלו, בוולט.",
         say="האות הפשוט ביותר הוא סִינוּס, ושלושה מִסְפָּרִים מתארים אותו. אַמְפְּלִיטוּדָה: הַגּוֹבַהּ המרבי שלו, בְּווֹלְט.",
         cues=dict(en=["sine", "three", "Amplitude"], he=["סינוס", "ושלושה", "אמפליטודה"])),
    dict(id="d3", en="Frequency: the number of cycles per second, in hertz. The period is one over the frequency. And phase: where in its cycle the wave starts, in degrees.",
         he="תדירות: מספר המחזורים בשנייה, בהרץ. זמן המחזור הוא 1 חלקי התדירות. ופאזה: היכן במחזור הגל מתחיל, במעלות.",
         say="תדירות: מִסְפַּר המחזורים בשנייה, בְּהֶרְץ. זמן המחזור הוא אחד חֶלְקֵי התדירות. וּפָאזָה: היכן במחזור הגל מתחיל, במעלות.",
         cues=dict(en=["Frequency", "period", "phase"], he=["תדירות", "זמן", "ופאזה"])),
    dict(id="d4", en="An example: the note A, four hundred forty hertz. One cycle lasts a little over two thousandths of a second.",
         he="דוגמה: התו לה, 440 הרץ. מחזור אחד נמשך קצת יותר משתי אלפיות שנייה.",
         say="דוגמה: התו לה, ארבע מאות וארבעים הֶרְץ. מחזור אחד נמשך קצת יותר משתי אלפיות שנייה.",
         cues=dict(en=["A", "cycle", "thousandths"], he=["לה", "מחזור", "אלפיות"])),
    dict(id="d5", en="Double the frequency, and the tone is higher. Double the amplitude, and it's louder, at the same pitch. Two different things.",
         he="תדירות כפולה: צליל גבוה יותר. אמפליטודה כפולה: צליל חזק יותר, באותו גובה. שני דברים שונים.",
         say="תדירות כפולה: צליל גבוה יותר. אַמְפְּלִיטוּדָה כפולה: צליל חזק יותר, באותו גּוֹבַהּ. שְׁנֵי דברים שונים.",
         cues=dict(en=["frequency", "amplitude", "different"], he=["תדירות", "אמפליטודה", "שונים"]), hold=0.3),
    dict(id="d6", en="A surprise: the signal crosses the cable at two hundred thousand kilometers a second or more, while the electrons creep at under a millimeter a second.",
         he="והפתעה: האות עובר בכבל ב-200,000 ק״מ בשנייה ויותר, והאלקטרונים זזים בפחות ממילימטר בשנייה.",
         say="והפתעה: האות עובר בַּכֶּבֶל במאתיים אלף קילומטר בשנייה ויותר, והאלקטרונים זזים בפחות ממילימטר בשנייה.",
         cues=dict(en=["signal", "two", "electrons"], he=["האות", "במאתיים", "והאלקטרונים"])),
    dict(id="d7", en="The cable is full of electrons, like a pipe full of water. What runs is the change in the field, pushing them all at once.",
         he="הכבל מלא אלקטרונים, כמו צינור מלא מים. מה שרץ הוא השינוי בשדה, שדוחף את כולם כמעט יחד.",
         say="הַכֶּבֶל מלא אלקטרונים, כמו צינור מלא מים. מה שרץ הוא השינוי בַּשָּׂדֶה, שדוחף את כולם כמעט יחד.",
         cues=dict(en=["pipe", "change", "all"], he=["צינור", "השינוי", "כולם"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: the force between charges falls with the square of the distance, and fields add like arrows.",
         he="שלושה דברים לקחת מהנושא. אחד: הכוח בין מטענים נחלש עם ריבוע המרחק, ושדות מתחברים כמו חצים.",
         say="שלושה דברים לקחת מהנושא. אחד: הכוח בין מִטְעָנִים נחלש עם ריבוע המרחק, וְשָׂדוֹת מתחברים כמו חִצִּים.",
         cues=dict(en=["One", "square", "fields"], he=["אחד", "ריבוע", "ושדות"])),
    dict(id="e2", en="Two: voltage equals current times resistance, and power is voltage times current.",
         he="שניים: המתח שווה לזרם כפול ההתנגדות, וההספק הוא מתח כפול זרם.",
         say="שניים: הַמֶּתַח שווה לַזֶּרֶם כפול ההתנגדות, וְהַהֶסְפֵּק הוא מֶתַח כפול זֶרֶם.",
         cues=dict(en=["Two", "resistance", "power"], he=["שניים", "ההתנגדות", "וההספק"])),
    dict(id="e3", en="Three: a signal is a voltage that changes in time. A sine has an amplitude, a frequency and a phase.",
         he="שלושה: אות הוא מתח שמשתנה בזמן. לסינוס יש אמפליטודה, תדירות ופאזה.",
         say="שלושה: אות הוא מֶתַח שֶׁמִּשְׁתַּנֶּה בזמן. לְסִינוּס יש אַמְפְּלִיטוּדָה, תדירות וּפָאזָה.",
         cues=dict(en=["Three", "sine"], he=["שלושה", "לסינוס"]), hold=0.5),
    dict(id="e4", en="But a computer stores only whole numbers. Next topic: how a continuous signal becomes a list of bits, and what is lost on the way.",
         he="אבל מחשב שומר רק מספרים שלמים. בנושא הבא: איך אות רציף הופך לרשימה של ביטים, ומה הולך לאיבוד בדרך.",
         say="אבל מחשב שומר רק מִסְפָּרִים שלמים. בנושא הבא: איך אות רָצִיף הופך לרשימה של ביטים, ומה הולך לאיבוד בדרך.",
         cues=dict(en=["numbers", "Next", "bits"], he=["מספרים", "הבא", "ביטים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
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
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("s1", "כֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "kevel"),
    ("a1", "לְמִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "le-mit'an"),
    ("a1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a2", "מִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'anim"),
    ("a2", "וּמִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "u-mit'anim"),
    ("a3", "קוּלוֹן", "name of a unit and of a law (Coulomb)", "kulon"),
    ("a3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a3", "הַמִּטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "ha-mit'anim"),
    ("a3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("a4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a4", "קוּלוֹן", "name of a unit and of a law (Coulomb)", "kulon"),
    ("a5", "לְרֶבַע", "homograph: reva (a quarter) vs rova (a district)", "le-reva"),
    ("b1", "מִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'anim"),
    ("b1", "חִצִּים", "homograph: chitsim (arrows) vs chatsim (halve)", "chitsim"),
    ("b1", "סוּפֶּרְפּוֹזִיצְיָה", "technical loanword (superposition)", "superpozitsya"),
    ("b2", "מִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'an"),
    ("b2", "הַשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ha-sade"),
    ("b3", "מִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'an"),
    ("b3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b3", "הַמִּטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "ha-mit'an"),
    ("b3", "הַשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ha-sade"),
    ("b3", "הַשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ha-sade"),
    ("b3", "מִמִּטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mi-mit'an"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b3", "מִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'an"),
    ("b4", "מִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'an"),
    ("b4", "לְמִטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "le-mit'an"),
    ("b4", "הַחִצִּים", "homograph: chitsim (arrows) vs chatsim (halve)", "ha-chitsim"),
    ("b4", "וְהַשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ve-ha-sade"),
    ("b4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b4", "מִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'anim"),
    ("b5", "שָׂדֶה", "homograph: sade (a field) vs the construct sde", "sade"),
    ("b5", "הַדָּבָר", "homograph: davar (a thing) vs diber (spoke)", "ha-davar"),
    ("b5", "כְּשֶׁמִּטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "kshe-mit'anim"),
    ("b5", "בַּשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ba-sade"),
    ("c1", "שָׂדֶה", "homograph: sade (a field) vs the construct sde", "sade"),
    ("c1", "בְּמַעְגָּל", "homograph: ma'gal (a circuit) vs me'agel (rounds off)", "be-ma'gal"),
    ("c2", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("c2", "קוּלוֹן", "name of a unit and of a law (Coulomb)", "kulon"),
    ("c2", "בְּווֹלְט", "loanword (volt)", "be-volt"),
    ("c2", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("c2", "הַמִּטְעָן", "homograph: mit'an (a charge) vs mat'en (a charger)", "ha-mit'an"),
    ("c2", "בְּאַמְפֶּר", "loanword (ampere)", "be-amper"),
    ("c2", "בְּאוֹם", "homograph: om (ohm) vs um (the UN)", "be-om"),
    ("c3", "אוֹם", "homograph: om (ohm) vs um (the UN)", "om"),
    ("c3", "הַמֶּתַח", "homograph: metach (voltage) vs matach (stretched)", "ha-metach"),
    ("c3", "לַזֶּרֶם", "homograph: zerem (a current) vs zaram (flowed)", "la-zerem"),
    ("c4", "ווֹלְט", "loanword (volt)", "volt"),
    ("c4", "וְנַגָּד", "homograph: nagad (a resistor) vs neged (against)", "ve-nagad"),
    ("c4", "אוֹם", "homograph: om (ohm) vs um (the UN)", "om"),
    ("c4", "הַזֶּרֶם", "homograph: zerem (a current) vs zaram (flowed)", "ha-zerem"),
    ("c4", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c4", "מִילִיאַמְפֶּר", "loanword (milliampere)", "mili-amper"),
    ("c5", "הַנַּגָּד", "homograph: nagad (a resistor) vs neged (against)", "ha-nagad"),
    ("c5", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("c5", "בַּנַּגָּד", "homograph: nagad (a resistor) vs neged (against)", "ba-nagad"),
    ("c5", "לְחוֹם", "homograph: chom (heat) vs chum (brown)", "le-chom"),
    ("c6", "קֶצֶב", "homograph: ketsev (a rate) vs katsav (a butcher)", "ketsev"),
    ("c6", "הַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ha-hespek"),
    ("c6", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("c6", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("c6", "בְּוָואט", "loanword (watt)", "be-vat"),
    ("c6", "וָואט", "loanword (watt)", "vat"),
    ("d1", "הַמֶּתַח", "homograph: metach (voltage) vs matach (stretched)", "ha-metach"),
    ("d1", "עוֹלֶה", "gender homograph: ole (rises; masculine) vs ola", "ole"),
    ("d1", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("d1", "שֶׁמִּשְׁתַּנֶּה", "homograph: mishtane (changes, varies) vs mishtane (a variable, said the same; kept for the stress)", "she-mishtane"),
    ("d2", "סִינוּס", "loanword (sine)", "sinus"),
    ("d2", "מִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "misparim"),
    ("d2", "אַמְפְּלִיטוּדָה", "loanword (amplitude)", "amplituda"),
    ("d2", "הַגּוֹבַהּ", "homograph: gova (height) vs gove (collects)", "ha-gova"),
    ("d2", "בְּווֹלְט", "loanword (volt)", "be-volt"),
    ("d3", "מִסְפַּר", "construct state: mispar ha-... (the number of); the bare word can be read mesaper", "mispar (construct)"),
    ("d3", "בְּהֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "be-herts"),
    ("d3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d3", "וּפָאזָה", "loanword (phase): f, not p", "u-faza"),
    ("d4", "הֶרְץ", "homograph: herts (hertz) vs ha-rats (the runner)", "herts"),
    ("d5", "אַמְפְּלִיטוּדָה", "loanword (amplitude)", "amplituda"),
    ("d5", "גּוֹבַהּ", "homograph: gova (height) vs gove (collects)", "gova"),
    ("d5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("d6", "בַּכֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "ba-kevel"),
    ("d7", "הַכֶּבֶל", "homograph: kevel (a cable) vs kaval (bound)", "ha-kevel"),
    ("d7", "בַּשָּׂדֶה", "homograph: sade (a field) vs the construct sde", "ba-sade"),
    ("e1", "מִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'anim"),
    ("e1", "וְשָׂדוֹת", "homograph: sade (a field) vs the construct sde", "ve-sadot"),
    ("e1", "חִצִּים", "homograph: chitsim (arrows) vs chatsim (halve)", "chitsim"),
    ("e2", "הַמֶּתַח", "homograph: metach (voltage) vs matach (stretched)", "ha-metach"),
    ("e2", "לַזֶּרֶם", "homograph: zerem (a current) vs zaram (flowed)", "la-zerem"),
    ("e2", "וְהַהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ve-ha-hespek"),
    ("e2", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("e2", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("e3", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("e3", "שֶׁמִּשְׁתַּנֶּה", "homograph: mishtane (changes, varies) vs mishtane (a variable, said the same; kept for the stress)", "she-mishtane"),
    ("e3", "לְסִינוּס", "loanword (sine)", "le-sinus"),
    ("e3", "אַמְפְּלִיטוּדָה", "loanword (amplitude)", "amplituda"),
    ("e3", "וּפָאזָה", "loanword (phase): f, not p", "u-faza"),
    ("e4", "מִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "misparim"),
    ("e4", "רָצִיף", "homograph: ratsif (continuous) vs retsif (a platform)", "ratsif"),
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
