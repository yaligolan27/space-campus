"""Apollo chapter 7, topic 2 summary video, "Vacuum and temperatures" (2026-12-22): the narration, one row per change
on screen.

The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: every sub-topic in the topic's order, the key numbers, the
formulas, a worked example, the misconception, the takeaways; never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/t2.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 2 of the chapter (content/topic-02.html; fact log plan/01-sources.md f1, f2, f19 to f26): heat
moves by conduction, convection and radiation, and in vacuum there is no convection; a hot black aluminum cube cools
halfway to room temperature in 32 minutes in air and 69 minutes in vacuum; outgassing and cold welding; the solar
constant is 1,361 W/m^2; emitted power grows as the fourth power of the absolute temperature (twice the temperature,
16 times the emission); absorptivity alpha and emissivity epsilon; T = (alpha S cos(theta) / (epsilon sigma))^(1/4)
with sigma = 5.67e-8 W/m^2K^4; a black plate (0.95 / 0.87) facing the Sun settles at 402 K = 129 C, a white one
(0.20 / 0.90) at -3 C, polished aluminum (0.12 / 0.04) at 245 C; at 420 km a lap takes 93 minutes and the shadow
lasts up to 36 of them; a 1 mm black plate swings between 132 C and -71 C every lap, a 20 mm plate only 34 degrees;
more than 5,600 thermal cycles a year (15.5 laps a day); most electronics work between -20 C and 50 C; thermal
control: coatings, a thermal blanket (MLI, 10 to 20 layers; a bare square meter of wall in shadow loses 313 W, under
6 W behind one layer, 2 W behind ten), a radiator, heaters; a bare surface reaches 120 C and more in sunlight and
-100 C in shadow, about 16 times a day.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two in short: why is a satellite hot on one side and cold on the other?",
         he="סיכום הנושא השני: למה לוויין חם בצד אחד וקר בצד אחר?",
         say="סיכום הנושא השני: למה לוויין חם בצד אחד וקר בצד אַחֵר?",
         hold=0.3),
    # ---- A · What is missing when there is no air
    dict(id="a1", en="Vacuum itself has no temperature: almost nothing in it can be hot or cold. Objects have temperatures.",
         he="לריק עצמו אין טמפרטורה: אין בו כמעט מה שיהיה חם או קר. טמפרטורה יש לעצמים.",
         say="לָרִיק עצמו אין טמפרטורה: אין בו כמעט מה שיהיה חם או קר. טמפרטורה יש לָעֲצָמִים.",
         cues=dict(en=["no", "Objects"], he=["אין", "לעצמים"])),
    dict(id="a2", en="Heat moves in three ways. Conduction: through material that touches material. Convection: with a moving gas or liquid. And radiation: light that carries heat.",
         he="חום עובר בשלוש דרכים. הולכה: דרך חומר שנוגע בחומר. הסעה: עם גז או נוזל שנע. וקרינה: אור שנושא חום.",
         say="חוֹם עובר בשלוש דרכים. הוֹלָכָה: דרך חומר שנוגע בחומר. הַסָּעָה: עם גז או נוזל שֶׁנָּע. וקרינה: אור שנושא חוֹם.",
         cues=dict(en=["Conduction", "Convection", "radiation"], he=["הולכה", "הסעה", "וקרינה"])),
    dict(id="a3", en="In vacuum there is no air, so no convection. What remains is conduction inside the satellite, and radiation outward.",
         he="בריק אין אוויר, ולכן אין הסעה. נשארות הולכה בתוך הלוויין, וקרינה כלפי חוץ.",
         say="בָּרִיק אין אוויר, ולכן אין הַסָּעָה. נשארות הוֹלָכָה בתוך הלוויין, וקרינה כלפי חוץ.",
         cues=dict(en=["convection", "conduction", "radiation"], he=["הסעה", "הולכה", "וקרינה"])),
    dict(id="a4", en="A hot cube painted black cools halfway in thirty-two minutes in air, and in sixty-nine minutes in vacuum.",
         he="קובייה חמה צבועה שחור מתקררת חצי מהדרך בתוך 32 דקות באוויר, ובתוך 69 דקות בריק.",
         say="קובייה חמה צבועה שחור מתקררת חצי מהדרך בתוך שלושים ושתיים דקות באוויר, ובתוך שישים ותשע דקות בָּרִיק.",
         cues=dict(en=["thirty-two", "sixty-nine"], he=["שלושים", "שישים"])),
    dict(id="a5", en="So a hot object in vacuum does not freeze at once: it cools slowly. In satellites the common problem is too much heat.",
         he="כלומר, עצם חם בריק אינו קופא מיד: הוא מתקרר לאט. בלוויינים הבעיה הנפוצה היא דווקא עודף חום.",
         say="כלומר, עֶצֶם חם בָּרִיק אינו קופא מיד: הוא מתקרר לאט. בלוויינים הבעיה הנפוצה היא דווקא עודף חוֹם.",
         cues=dict(en=["freeze", "too"], he=["קופא", "עודף"])),
    dict(id="a6", en="Also, in vacuum gases evaporate from materials and condense on lenses, and clean metals can stick together: cold welding.",
         he="ועוד: בריק גזים מתנדפים מחומרים ומתעבים על עדשות, ומתכות נקיות עלולות להיצמד זו לזו, בריתוך קר.",
         say="ועוד: בָּרִיק גזים מתנדפים מחומרים וּמִתְעַבִּים על עדשות, ומתכות נקיות עלולות להיצמד זו לזו, בריתוך קר.",
         cues=dict(en=["evaporate", "stick"], he=["מתנדפים", "להיצמד"]), hold=0.4),
    # ---- B · Heat balance by radiation
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Temperature is worked out like a bank account. In: sunlight, one thousand three hundred sixty-one watts on every square meter. That is the solar constant.",
         he="את הטמפרטורה מחשבים כמו חשבון בנק. נכנס: אור השמש, 1,361 ואט על כל מטר רבוע. זה קבוע השמש.",
         say="את הטמפרטורה מְחַשְּׁבִים כמו חשבון בנק. נכנס: אור השמש, אלף שלוש מאות שישים ואחד וָאט על כל מטר רבוע. זה קבוע השמש.",
         cues=dict(en=["In", "solar"], he=["נכנס", "קבוע"])),
    dict(id="b2", en="Out: the heat the object radiates. It grows as the fourth power of the absolute temperature: double the temperature, sixteen times the emission.",
         he="יוצא: קרינת החום שהעצם פולט. היא גדלה כמו החזקה הרביעית של הטמפרטורה המוחלטת: טמפרטורה כפולה, פליטה פי 16.",
         say="יוצא: קרינת הַחוֹם שֶׁהָעֶצֶם פולט. היא גְּדֵלָה כמו החזקה הרביעית של הטמפרטורה המוחלטת: טמפרטורה כפולה, פְּלִיטָה פי שישה עשר.",
         cues=dict(en=["Out", "fourth", "sixteen"], he=["יוצא", "הרביעית", "שישה"])),
    dict(id="b3", en="The object heats up until emission equals absorption. There the temperature settles.",
         he="העצם מתחמם עד שהפליטה משתווה לבליעה. שם הטמפרטורה מתייצבת.",
         say="הָעֶצֶם מתחמם עד שֶׁהַפְּלִיטָה משתווה לבליעה. שָׁם הטמפרטורה מתייצבת.",
         cues=dict(en=["equals", "settles"], he=["משתווה", "מתייצבת"])),
    dict(id="b4", en="Two numbers of the coating decide. Absorptivity, alpha: the share of sunlight absorbed. And emissivity, epsilon: how much heat it radiates.",
         he="שני מספרים של הציפוי קובעים: הבליעה, אלפא, החלק של אור השמש שנבלע; והפליטה, אפסילון, כמה קרינת חום נפלטת.",
         say="שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אַלְפָא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת.",
         cues=dict(en=["alpha", "epsilon"], he=["אלפא", "אפסילון"])),
    dict(id="b5", en="The formula: the temperature is the fourth root of alpha times the solar constant, over epsilon times the Stefan-Boltzmann constant, sigma.",
         he="הנוסחה: הטמפרטורה היא השורש הרביעי של אלפא כפול קבוע השמש, חלקי אפסילון כפול קבוע סטפן-בולצמן, סיגמא.",
         say="הנוסחה: הטמפרטורה היא השורש הרביעי של אַלְפָא כפול קבוע השמש, חלקי אֶפְּסִילוֹן כפול קבוע סְטֶפָן בּוֹלְצְמָן, סִיגְמָא.",
         cues=dict(en=["root", "alpha", "epsilon", "sigma"], he=["השורש", "אלפא", "אפסילון", "סיגמא"])),
    dict(id="b6", en="A black plate facing the Sun, alpha zero point nine five and epsilon zero point eight seven: four hundred two kelvin, a hundred twenty-nine degrees Celsius. Hotter than boiling water.",
         he="לוח שחור מול השמש, בליעה 0.95 ופליטה 0.87: יוצא 402 קלווין, שהם 129 מעלות צלזיוס. חם ממים רותחים.",
         say="לוח שחור מול השמש, בליעה אפס נקודה תשעים וחמש וּפְלִיטָה אפס נקודה שמונים ושבע: יוצא ארבע מאות ושניים קלווין, שהם מאה עשרים ותשע מעלות צלזיוס. חם ממים רותחים.",
         cues=dict(en=["alpha", "four", "twenty-nine"], he=["בליעה", "ארבע", "מאה"])),
    dict(id="b7", en="A white plate, in the same sunlight: three degrees below zero. And shiny aluminum: two hundred forty-five. It absorbs only twelve percent, but emits only four.",
         he="לוח לבן, באותה שמש: 3 מעלות מתחת לאפס. ואלומיניום מבריק: 245 מעלות. הוא בולע רק 12%, אבל פולט רק 4%.",
         say="לוח לָבָן, באותה שמש: שלוש מעלות מתחת לאפס. ואלומיניום מבריק: מאתיים ארבעים וחמש מעלות. הוא בולע רק שנים עשר אחוזים, אבל פולט רק ארבעה.",
         cues=dict(en=["white", "aluminum", "absorbs"], he=["לבן", "ואלומיניום", "בולע"])),
    dict(id="b8", en="So what decides is the ratio of absorption to emission, not absorption alone.",
         he="לכן קובע היחס בין הבליעה לפליטה, ולא הבליעה לבדה.",
         say="לכן קובע היחס בין הבליעה לַפְּלִיטָה, ולא הבליעה לבדה.",
         cues=dict(en=["ratio"], he=["היחס"]), hold=0.4),
    # ---- C · Hot side, cold side and eclipse
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A satellite is not one plate. The side facing the Sun is scorching, and the side facing deep space drops far below zero. And no air evens them out.",
         he="לוויין אינו לוח אחד. הצד שפונה לשמש לוהט, והצד שפונה לחלל העמוק יורד הרחק מתחת לאפס. ואין אוויר שישווה ביניהם.",
         say="לוויין אינו לוח אחד. הצד שֶׁפּוֹנֶה לשמש לוהט, והצד שֶׁפּוֹנֶה לחלל העמוק יורד הרחק מתחת לאפס. ואין אוויר שֶׁיַּשְׁוֶה ביניהם.",
         cues=dict(en=["scorching", "below", "air"], he=["לוהט", "מתחת", "אוויר"])),
    dict(id="c2", en="And there is time. At four hundred twenty kilometers a lap takes ninety-three minutes, and the Earth's shadow can last up to thirty-six of them.",
         he="ויש גם זמן. בגובה 420 ק״מ הקפה נמשכת 93 דקות, והצל של כדור הארץ יכול להימשך עד 36 מהן.",
         say="ויש גם זמן. בגובה ארבע מאות ועשרים קילומטר הַקָּפָה נמשכת תשעים ושלוש דקות, וְהַצֵּל של כדור הארץ יכול להימשך עד שלושים ושש מהן.",
         cues=dict(en=["ninety-three", "thirty-six"], he=["תשעים", "שלושים"])),
    dict(id="c3", en="A black plate one millimeter thick climbs to a hundred thirty-two degrees in sunlight, and plunges to seventy-one below zero in shadow. Two hundred degrees, every lap.",
         he="לוח שחור בעובי מילימטר מטפס ל-132 מעלות בשמש, וצונח ל-71 מתחת לאפס בצל. מאתיים מעלות, בכל הקפה.",
         say="לוח שחור בעובי מילימטר מטפס למאה שלושים ושתיים מעלות בשמש, וצונח לשבעים ואחת מתחת לאפס בַּצֵּל. מאתיים מעלות, בכל הַקָּפָה.",
         cues=dict(en=["climbs", "plunges", "Two"], he=["מטפס", "וצונח", "מאתיים"])),
    dict(id="c4", en="A plate twenty millimeters thick swings only thirty-four degrees. Mass is a memory of heat.",
         he="לוח בעובי 20 מ״מ משתנה רק ב-34 מעלות. מסה היא זיכרון של חום.",
         say="לוח בעובי עשרים מילימטר מִשְׁתַּנֶּה רק בשלושים וארבע מעלות. מסה היא זיכרון של חוֹם.",
         cues=dict(en=["twenty", "Mass"], he=["עשרים", "מסה"])),
    dict(id="c5", en="So thin, exposed parts suffer: over five thousand six hundred cycles a year fatigue materials and crack solder joints.",
         he="לכן סובלים החלקים הדקים והחשופים: יותר מ-5,600 מחזורים בשנה מעייפים חומרים וסודקים הלחמות.",
         say="לכן סובלים החלקים הדקים והחשופים: יותר מחמשת אלפים ושש מאות מחזורים בשנה מעייפים חומרים וסודקים הלחמות.",
         cues=dict(en=["thin", "cycles"], he=["הדקים", "מחזורים"]), hold=0.4),
    # ---- D · Thermal control: blankets and radiators
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Most electronics work between twenty below zero and fifty degrees. Thermal control keeps that range, with four tools.",
         he="רוב האלקטרוניקה עובדת בין 20 מתחת לאפס ל-50 מעלות. על הטווח הזה שומרת הבקרה התרמית, בארבעה כלים.",
         say="רוב האלקטרוניקה עובדת בין עשרים מתחת לאפס לחמישים מעלות. על הטווח הזה שומרת הַבַּקָּרָה הַתֶּרְמִית, בארבעה כלים.",
         cues=dict(en=["twenty", "four"], he=["עשרים", "בארבעה"])),
    dict(id="d2", en="Coatings, which set absorption and emission. And a thermal blanket: ten to twenty shiny sheets with vacuum between them, so heat crosses only by radiation.",
         he="ציפויים, שקובעים בליעה ופליטה. ושמיכה תרמית: 10 עד 20 יריעות מבריקות וריק ביניהן, כך שחום עובר רק בקרינה.",
         say="ציפויים, שקובעים בליעה וּפְלִיטָה. ושמיכה תֶּרְמִית: עשר עד עשרים יריעות מבריקות וְרִיק ביניהן, כך שֶׁחוֹם עובר רק בקרינה.",
         cues=dict(en=["Coatings", "blanket", "radiation"], he=["ציפויים", "ושמיכה", "בקרינה"])),
    dict(id="d3", en="In shadow, a square meter of bare wall loses three hundred thirteen watts. One layer cuts that to under six, and ten layers to two.",
         he="בצל, מטר רבוע של דופן חשופה מאבד 313 ואט. שכבה אחת מורידה את זה לפחות מ-6, ועשר שכבות ל-2.",
         say="בַּצֵּל, מטר רבוע של דופן חשופה מאבד שלוש מאות ושלושה עשר וָאט. שכבה אחת מורידה את זה לפחות משישה, ועשר שכבות לשניים.",
         cues=dict(en=["three", "One", "ten"], he=["שלוש", "אחת", "ועשר"])),
    dict(id="d4", en="The blanket does not heat. It insulates, both ways: in sunlight it stops overheating, and in shadow, freezing.",
         he="השמיכה אינה מחממת. היא מבודדת, לשני הכיוונים: בשמש היא מונעת מהלוויין להתלהט, ובצל, לקפוא.",
         say="השמיכה אינה מחממת. היא מבודדת, לִשְׁנֵי הכיוונים: בשמש היא מונעת מהלוויין להתלהט, וּבַצֵּל, לקפוא.",
         cues=dict(en=["not", "sunlight", "shadow"], he=["אינה", "בשמש", "ובצל"])),
    dict(id="d5", en="A radiator is a window left open: a surface that absorbs little and emits a lot, facing deep space. And small heaters guard the minimum.",
         he="רדיאטור הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, ופונה אל החלל העמוק. ותנורי חימום קטנים שומרים על המינימום.",
         say="רַדְיָאטוֹר הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, וּפוֹנֶה אֶל החלל העמוק. ותנורי חימום קטנים שומרים על המינימום.",
         cues=dict(en=["radiator", "heaters"], he=["רדיאטור", "ותנורי"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: in vacuum there is no convection. Heat enters and leaves only by radiation, and the ratio of absorption to emission sets the temperature.",
         he="שלושה דברים לקחת מהנושא. אחד: בריק אין הסעה. חום נכנס ויוצא רק בקרינה, והיחס בין הבליעה לפליטה קובע את הטמפרטורה.",
         say="שלושה דברים לקחת מהנושא. אחד: בָּרִיק אין הַסָּעָה. חוֹם נכנס ויוצא רק בקרינה, והיחס בין הבליעה לַפְּלִיטָה קובע את הטמפרטורה.",
         cues=dict(en=["One", "ratio"], he=["אחד", "והיחס"])),
    dict(id="e2", en="Two: space has no single temperature. A bare surface reaches a hundred twenty degrees and more in sunlight, and a hundred below zero in shadow, about sixteen times a day.",
         he="שניים: אין טמפרטורה אחת בחלל. משטח חשוף מגיע ל-120 מעלות ויותר בשמש, ול-100 מתחת לאפס בצל, כ-16 פעמים ביממה.",
         say="שניים: אין טמפרטורה אחת בחלל. משטח חשוף מגיע למאה ועשרים מעלות ויותר בשמש, ולמאה מתחת לאפס בַּצֵּל, כשש עשרה פעמים ביממה.",
         cues=dict(en=["Two", "sixteen"], he=["שניים", "כשש"])),
    dict(id="e3", en="Three: a thermal blanket insulates both ways, a radiator sheds the extra heat, and heaters guard the minimum.",
         he="שלושה: שמיכה תרמית מבודדת לשני הכיוונים, רדיאטור פולט את עודף החום, ותנורים שומרים על המינימום.",
         say="שלושה: שמיכה תֶּרְמִית מבודדת לִשְׁנֵי הכיוונים, רַדְיָאטוֹר פולט את עודף הַחוֹם, ותנורים שומרים על המינימום.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="e4", en="So far the environment worked slowly. Next topic: grains that hit a satellite at kilometers per second.",
         he="עד כאן הסביבה פעלה לאט. בנושא הבא: גרגרים שפוגעים בלוויין במהירות של קילומטרים בשנייה.",
         say="עד כאן הסביבה פעלה לאט. בנושא הבא: גַּרְגְּרִים שפוגעים בלוויין במהירות של קילומטרים בשנייה.",
         cues=dict(en=["slowly", "grains"], he=["לאט", "גרגרים"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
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
    ("d1", "הַבַּקָּרָה", "read right", "ha-bakara (the control)"),
    ("c1", "שֶׁיַּשְׁוֶה", "read right", "she-yashve (that evens out)"),
    ("b5", "סִיגְמָא", "read right", "sigma"),
    ("b5", "אַלְפָא", "read right", "alfa"),
    ("b4", "אַלְפָא", "read right", "alfa"),
    ("a6", "וּמִתְעַבִּים", "read right", "mit'abim (condense)"),
    ("a2", "שֶׁנָּע", "read right", "she-na (that moves)"),
    ("s1", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("a1", "לָרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "la-rik"),
    ("a1", "לָעֲצָמִים", "uncommon plural: atsamim (objects)", "la-atsamim"),
    ("a2", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("a2", "הוֹלָכָה", "technical term: holacha (conduction)", "holacha"),
    ("a2", "הַסָּעָה", "technical term: hasa'a (convection)", "hasa'a"),
    ("a2", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("a3", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("a3", "הַסָּעָה", "technical term: hasa'a (convection)", "hasa'a"),
    ("a3", "הוֹלָכָה", "technical term: holacha (conduction)", "holacha"),
    ("a4", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("a5", "עֶצֶם", "homograph: etsem (an object) vs atsam (he closed his eyes) / otsem", "etsem"),
    ("a5", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("a5", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("a6", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("b1", "מְחַשְּׁבִים", "homograph: mechashvim (compute) vs machshevim (computers)", "mechashvim"),
    ("b1", "וָאט", "unit name (watt)", "vat"),
    ("b2", "הַחוֹם", "homograph: chom (heat) vs chum (brown)", "ha-chom"),
    ("b2", "שֶׁהָעֶצֶם", "homograph: etsem (an object) vs atsam (he closed his eyes) / otsem", "she-ha-etsem"),
    ("b2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("b2", "פְּלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "plita"),
    ("b3", "הָעֶצֶם", "homograph: etsem (an object) vs atsam (he closed his eyes) / otsem", "ha-etsem"),
    ("b3", "שֶׁהַפְּלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "she-ha-plita"),
    ("b3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b4", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b4", "מִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "misparim"),
    ("b4", "הַחֵלֶק", "homograph: ha-chelek (the part) vs he-chalak (the smooth one)", "ha-chelek"),
    ("b4", "וְהַפְּלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "ve-ha-plita"),
    ("b4", "אֶפְּסִילוֹן", "Greek letter name (epsilon)", "epsilon"),
    ("b4", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("b5", "אֶפְּסִילוֹן", "Greek letter name (epsilon)", "epsilon"),
    ("b5", "סְטֶפָן", "name (Stefan)", "stefan"),
    ("b5", "בּוֹלְצְמָן", "name (Boltzmann)", "boltsman"),
    ("b6", "וּפְלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "u-flita"),
    ("b7", "לָבָן", "homograph: lavan (white) vs leben (a sour-milk drink) / Lavan", "lavan"),
    ("b8", "לַפְּלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "la-plita"),
    ("c1", "שֶׁפּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "she-pone"),
    ("c1", "שֶׁפּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "she-pone"),
    ("c2", "הַקָּפָה", "homograph: hakafa (a lap, an orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("c2", "וְהַצֵּל", "homograph: ha-tsel (the shadow) vs hatsel (rescue!)", "ve-ha-tsel"),
    ("c3", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("c3", "הַקָּפָה", "homograph: hakafa (a lap, an orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("c4", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("c4", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("d1", "הַתֶּרְמִית", "homograph: termit (thermal, feminine) vs tarmit (a fraud)", "ha-termit"),
    ("d2", "וּפְלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "u-flita"),
    ("d2", "תֶּרְמִית", "homograph: termit (thermal, feminine) vs tarmit (a fraud)", "termit"),
    ("d2", "וְרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ve-rik"),
    ("d2", "שֶׁחוֹם", "homograph: chom (heat) vs chum (brown)", "she-chom"),
    ("d3", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("d3", "וָאט", "unit name (watt)", "vat"),
    ("d4", "לִשְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "li-shnei"),
    ("d4", "וּבַצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "u-va-tsel"),
    ("d5", "רַדְיָאטוֹר", "loanword (radiator)", "radyator"),
    ("d5", "וּפוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "u-fone"),
    ("d5", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("e1", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("e1", "הַסָּעָה", "technical term: hasa'a (convection)", "hasa'a"),
    ("e1", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("e1", "לַפְּלִיטָה", "homograph: plita (emission) vs pleta (a refugee, feminine)", "la-plita"),
    ("e2", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("e3", "תֶּרְמִית", "homograph: termit (thermal, feminine) vs tarmit (a fraud)", "termit"),
    ("e3", "לִשְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "li-shnei"),
    ("e3", "רַדְיָאטוֹר", "loanword (radiator)", "radyator"),
    ("e3", "הַחוֹם", "homograph: chom (heat) vs chum (brown)", "ha-chom"),
    ("e4", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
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
