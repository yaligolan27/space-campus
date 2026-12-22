"""Apollo chapter 7, topic 1 summary video, "The edge of space and the residual atmosphere" (2026-12-22): the narration,
one row per change on screen.

The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: every sub-topic in the topic's order, the key numbers, the
formulas, a worked example, the misconception, the takeaways; never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/t1.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 1 of the chapter (content/topic-01.html; fact log plan/01-sources.md f3 to f18): the air is 3.5
times thinner at 11 km and 2.4 million times thinner at 100 km; over the first 100 km the density halves on average
every 5 km; barometric formula rho = rho0 * e^(-h/H) with rho0 = 1.225 kg/m^3 and a scale height H of about 7 km (a
drop by e = 2.7 per H); at 400 km the air is more than 300 billion times thinner and still holds about 150 million
particles per cm^3; Karman's idea: the speed a wing needs, v = sqrt(2 m g / (rho S CL)), grows as the air thins and
meets orbital speed (about 7.8 km/s) at 63 km for a heavy airplane and 85 km for a light glider; the line by
agreement: 100 km (FAI), 80 km (50 miles, United States), no number in international law; a satellite at 100 km would
fall almost at once; the residual atmosphere and the thermosphere; a satellite crosses the gas at 7.7 km/s and each
square meter of its front meets almost a kilogram of gas a year (3.89e-12 kg/m^3 x 7,660 m/s x 3.156e7 s = 0.94 kg);
at 400 km the density under an average Sun is almost 7 times that under a quiet Sun and 89 times under a very stormy
one; February 2022: 38 of 49 satellites lost from about 210 km; the gas is hundreds of degrees, over 1,000 under a
stormy Sun (topic text, simulation t1-thermo; fact log f9: about 700, 1,000 and 1,600 K), but temperature is not heat; atomic oxygen is the main component between about 180 and 650 km; bare Kapton on the ram side at 400 km
loses about 97 microns a year, so a 25 micron sheet would be gone within three months; a thin silicon-oxide coat.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one in short: where does space begin, and what is left of the air up there?",
         he="סיכום הנושא הראשון: היכן מתחיל החלל, ומה נשאר שם מהאוויר?",
         say="סיכום הנושא הראשון: היכן מתחיל החלל, ומה נשאר שָׁם מהאוויר?",
         hold=0.3),
    # ---- A · An atmosphere with no edge
    dict(id="a1", en="Most people would say space begins where the air ends. But the air doesn't end anywhere.",
         he="רוב האנשים יענו שהחלל מתחיל במקום שבו נגמר האוויר. אבל האוויר לא נגמר בשום מקום.",
         cues=dict(en=["ends", "But"], he=["נגמר", "אבל"])),
    dict(id="a2", en="The air above presses on the air below. So it is dense near the ground, and thins as you climb.",
         he="האוויר שלמעלה לוחץ על האוויר שלמטה. לכן הוא דחוס ליד הקרקע, ומתדלדל ככל שעולים.",
         cues=dict(en=["presses", "dense", "thins"], he=["לוחץ", "דחוס", "ומתדלדל"])),
    dict(id="a3", en="At eleven kilometers, where airliners fly, it is three and a half times thinner. At a hundred kilometers, two point four million times.",
         he="בגובה 11 ק״מ, שבו טסים מטוסי נוסעים, הוא דליל פי 3.5. בגובה 100 ק״מ, פי 2.4 מיליון.",
         say="בגובה אחד עשר קילומטר, שבו טסים מטוסי נוסעים, הוא דליל פי שלושה וחצי. בגובה מאה קילומטר, פי שניים נקודה ארבע מיליון.",
         cues=dict(en=["eleven", "hundred"], he=["אחד", "מאה"])),
    dict(id="a4", en="Over the first hundred kilometers, density halves about every five kilometers.",
         he="במאה הקילומטרים הראשונים הצפיפות יורדת בממוצע פי שניים בכל 5 ק״מ.",
         say="במאה הקילומטרים הראשונים הצפיפות יורדת בממוצע פי שניים בכל חמישה קילומטר.",
         cues=dict(en=["halves"], he=["שניים"])),
    dict(id="a5", en="The barometric formula: density at sea level, times e to the minus altitude over the scale height, about seven kilometers.",
         he="זו הנוסחה הברומטרית: הצפיפות בגובה פני הים, כפול e בחזקת מינוס הגובה חלקי גובה הסקאלה, כ-7 ק״מ.",
         say="זו הנוסחה הַבָּרוֹמֶטְרִית: הצפיפות בגובה פני הים, כפול אִי בחזקת מינוס הַגּוֹבַהּ חלקי גּוֹבַהּ הסקאלה, כשבעה קילומטר.",
         cues=dict(en=["density", "e", "altitude", "seven"], he=["הצפיפות", "אי", "הגובה", "כשבעה"])),
    dict(id="a6", en="And it never reaches zero. At four hundred kilometers the air is three hundred billion times thinner, yet each cubic centimeter still holds a hundred fifty million particles.",
         he="והעקומה לא מגיעה לאפס. בגובה 400 ק״מ האוויר דליל יותר מפי 300 מיליארד, ועדיין יש בכל סנטימטר מעוקב כ-150 מיליון חלקיקים.",
         say="והעקומה לא מגיעה לאפס. בגובה ארבע מאות קילומטר האוויר דליל יותר מפי שלוש מאות מיליארד, ועדיין יש בכל סנטימטר מעוקב כמאה וחמישים מיליון חלקיקים.",
         cues=dict(en=["four", "cubic"], he=["ארבע", "סנטימטר"]), hold=0.4),
    # ---- B · The Karman line
    dict(id="T1", dur=0.6),
    dict(id="b1", en="If the air has no edge, where do you draw the line? The engineer Theodore von Kármán had an idea.",
         he="אם לאוויר אין קצה, איפה מעבירים את הקו? המהנדס תיאודור פון קרמן הציע רעיון.",
         say="אִם לאוויר אין קצה, איפה מעבירים את הקו? המהנדס תיאודור פון קַרְמָן הציע רעיון.",
         cues=dict(en=["line", "Kármán"], he=["הקו", "קרמן"])),
    dict(id="b2", en="An airplane leans on the air. In thinner air it must fly faster to get the same lift.",
         he="מטוס נשען על האוויר. כשהאוויר דליל יותר, הוא חייב לטוס מהר יותר כדי לקבל אותו עילוי.",
         cues=dict(en=["leans", "faster"], he=["נשען", "מהר"])),
    dict(id="b3", en="The condition: lift equals weight. That gives the speed the wing needs, and it grows as density drops.",
         he="התנאי: עילוי ששווה למשקל. מכאן המהירות שהכנף צריכה, והיא גדלה ככל שהצפיפות יורדת.",
         say="התנאי: עילוי ששווה למשקל. מכאן המהירות שהכנף צריכה, והיא גְּדֵלָה ככל שהצפיפות יורדת.",
         cues=dict(en=["lift", "speed", "grows"], he=["עילוי", "המהירות", "גדלה"])),
    dict(id="b4", en="At some altitude it equals orbital speed, about seven point eight kilometers a second. Above that the wing adds nothing: flight ends there.",
         he="בגובה מסוים היא משתווה למהירות המסלולית, כ-7.8 ק״מ בשנייה. מעליו הכנף לא מוסיפה דבר: שם נגמרת התעופה.",
         say="בגובה מסוים היא משתווה למהירות המסלולית, כשבע נקודה שמונה קילומטר בשנייה. מעליו הכנף לא מוסיפה דבר: שָׁם נגמרת התעופה.",
         cues=dict(en=["equals", "Above", "ends"], he=["משתווה", "מעליו", "נגמרת"])),
    dict(id="b5", en="The altitude depends on the aircraft: sixty-three kilometers for a heavy airplane, eighty-five for a light glider. So the number is a matter of agreement.",
         he="הגובה תלוי במטוס: 63 ק״מ למטוס כבד, 85 לדאון קל. לכן המספר הוא עניין של הסכמה.",
         say="הַגּוֹבַהּ תלוי במטוס: שישים ושלושה קילומטר למטוס כבד, שמונים וחמישה לְדָאוֹן קל. לכן הַמִּסְפָּר הוא עניין של הסכמה.",
         cues=dict(en=["sixty-three", "eighty-five", "agreement"], he=["שישים", "שמונים", "הסכמה"])),
    dict(id="b6", en="A hundred kilometers, by the International Aeronautical Federation, the FAI: the accepted Kármán line. Eighty in the United States. And international law sets no boundary.",
         he="100 ק״מ לפי FAI, הפדרציה האווירונאוטית הבין-לאומית: זה קו קרמן המקובל. 80 ק״מ בארצות הברית. והחוק הבין-לאומי אינו קובע גבול.",
         say="מאה קילומטר לפי הפדרציה האווירונאוטית הבין-לאומית: זה קו קַרְמָן המקובל. שמונים קילומטר בארצות הברית. והחוק הבין-לאומי אינו קובע גבול.",
         cues=dict(en=["hundred", "Eighty", "law"], he=["מאה", "שמונים", "והחוק"])),
    dict(id="b7", en="And it is not the altitude where you can orbit: a satellite at a hundred kilometers would brake and fall almost at once.",
         he="וזה אינו הגובה שבו אפשר להקיף את כדור הארץ: לוויין בגובה 100 ק״מ היה נבלם ונופל כמעט מיד.",
         say="וזה אינו הַגּוֹבַהּ שבו אפשר להקיף את כדור הארץ: לוויין בגובה מאה קילומטר היה נבלם ונופל כמעט מיד.",
         cues=dict(en=["orbit", "brake"], he=["להקיף", "נבלם"]), hold=0.4),
    # ---- C · The residual atmosphere and the Sun
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The thin gas left at satellite altitudes is the residual atmosphere, and its layer is the thermosphere.",
         he="לגז הדליל שנשאר בגובה הלוויינים קוראים האטמוספרה השיורית, ולשכבה שלו תרמוספרה.",
         say="לגז הדליל שנשאר בגובה הלוויינים קוראים הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית, ולשכבה שלו תֶּרְמוֹסְפֵרָה.",
         cues=dict(en=["residual", "thermosphere"], he=["השיורית", "תרמוספרה"])),
    dict(id="c2", en="A satellite crosses it at seven point seven kilometers a second. Each square meter of its front meets almost a kilogram of gas a year: the source of drag.",
         he="לוויין חוצה אותו ב-7.7 ק״מ בשנייה, וכל מטר רבוע בחזית שלו פוגע בשנה בכמעט קילוגרם של גז. זה מקור הגרר.",
         say="לוויין חוֹצֶה אותו בשבע נקודה שבע קילומטר בשנייה, וכל מטר רבוע בחזית שלו פוגע בשנה בכמעט קילוגרם של גז. זה מקור הַגְּרָר.",
         cues=dict(en=["crosses", "kilogram", "drag"], he=["חוצה", "קילוגרם", "הגרר"])),
    dict(id="c3", en="And the amount isn't constant: ultraviolet light and X-rays from the Sun heat the thermosphere, and it swells upward.",
         he="וכמות הגז אינה קבועה: קרינה אולטרה-סגולה וקרני X מהשמש מחממות את התרמוספרה, והיא מתנפחת כלפי מעלה.",
         say="וכמות הגז אינה קבועה: קרינה אולטרה-סגולה וקרני איקס מהשמש מחממות את הַתֶּרְמוֹסְפֵרָה, והיא מתנפחת כלפי מעלה.",
         cues=dict(en=["constant", "heat", "swells"], he=["קבועה", "מחממות", "מתנפחת"])),
    dict(id="c4", en="At four hundred kilometers, the density under an average Sun is almost seven times that of a quiet Sun. Under a very stormy Sun, eighty-nine times.",
         he="בגובה 400 ק״מ הצפיפות בשמש ממוצעת גדולה כמעט פי 7 מאשר בשמש שקטה. בשמש סוערת מאוד, פי 89.",
         say="בגובה ארבע מאות קילומטר הצפיפות בשמש ממוצעת גדולה כמעט פי שבעה מאשר בשמש שקטה. בשמש סוערת מאוד, פי שמונים ותשעה.",
         cues=dict(en=["seven", "eighty-nine"], he=["שבעה", "שמונים"])),
    dict(id="c5", en="That is how thirty-eight of forty-nine satellites were lost in February twenty twenty-two: a storm from the Sun swelled the atmosphere at about two hundred ten kilometers.",
         he="כך אבדו 38 מתוך 49 לוויינים בפברואר 2022: סערה מהשמש ניפחה את האטמוספרה בגובה של כ-210 ק״מ.",
         say="כך אבדו שלושים ושמונה מתוך ארבעים ותשעה לוויינים בפברואר אלפיים עשרים ושתיים: סערה מהשמש ניפחה את הָאַטְמוֹסְפֵרָה בגובה של כמאתיים ועשרה קילומטר.",
         cues=dict(en=["thirty-eight", "storm"], he=["שלושים", "סערה"])),
    dict(id="c6", en="The gas there is hundreds of degrees, over a thousand under a stormy Sun, yet a satellite doesn't burn. Temperature is not heat: there are almost no particles to hand the heat over.",
         he="הגז שם חם מאות מעלות, ובשמש סוערת יותר מאלף, ובכל זאת לוויין לא נשרף בו. טמפרטורה אינה חום: כמעט אין שם חלקיקים שימסרו אותו.",
         say="הגז שָׁם חם מאות מעלות, ובשמש סוערת יותר מאלף, ובכל זאת לוויין לא נשרף בו. טמפרטורה אינה חוֹם: כמעט אין שָׁם חלקיקים שימסרו אותו.",
         cues=dict(en=["thousand", "not"], he=["מאלף", "אינה"]), hold=0.4),
    # ---- D · Atomic oxygen
    dict(id="T3", dur=0.6),
    dict(id="d1", en="What is the gas made of? Ultraviolet light splits oxygen molecules into single atoms: atomic oxygen.",
         he="ממה עשוי הגז? הקרינה האולטרה-סגולה מפרקת מולקולות חמצן לאטומים בודדים: חמצן אטומרי.",
         say="ממה עשוי הגז? הקרינה האולטרה-סגולה מפרקת מולקולות חמצן לאטומים בודדים: חמצן אָטוֹמָרִי.",
         cues=dict(en=["splits", "atomic"], he=["מפרקת", "אטומרי"])),
    dict(id="d2", en="Between about a hundred eighty and six hundred fifty kilometers, it is the main component.",
         he="בין 180 ל-650 ק״מ בערך הוא המרכיב העיקרי של האטמוספרה השיורית.",
         say="בין מאה ושמונים לשש מאות וחמישים קילומטר בערך הוא המרכיב העיקרי של הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית.",
         cues=dict(en=["main"], he=["המרכיב"])),
    dict(id="d3", en="The satellite meets the atoms head-on, on the side facing its motion: the ram side. Each atom combines with the material, and erodes it.",
         he="הלוויין פוגש את האטומים מלפנים, בצד שפונה לכיוון התנועה: החזית. כל אטום מתרכב עם החומר, ושוחק אותו.",
         say="הלוויין פוגש את האטומים מלפנים, בצד שֶׁפּוֹנֶה לכיוון התנועה: החזית. כל אטום מתרכב עם החומר, ושוחק אותו.",
         cues=dict(en=["head-on", "ram", "erodes"], he=["מלפנים", "החזית", "ושוחק"])),
    dict(id="d4", en="At four hundred kilometers, bare Kapton loses about ninety-seven microns a year. A twenty-five micron sheet would be gone in three months.",
         he="בגובה 400 ק״מ נשחקים מקפטון חשוף כ-97 מיקרון בשנה. יריעה של 25 מיקרון הייתה נעלמת בתוך שלושה חודשים.",
         say="בגובה ארבע מאות קילומטר נשחקים מִקַּפְּטוֹן חשוף כתשעים ושבעה מיקרון בשנה. יריעה של עשרים וחמישה מיקרון הייתה נעלמת בתוך שלושה חודשים.",
         cues=dict(en=["ninety-seven", "three"], he=["כתשעים", "שלושה"])),
    dict(id="d5", en="So the ram side gets materials that don't oxidize, and sensitive ones get a thin coat of silicon oxide: in fact, glass.",
         he="לכן בוחרים לחזית חומרים שאינם מתחמצנים, ומצפים חומרים רגישים בשכבה דקה של תחמוצת צורן: בעצם, זכוכית.",
         say="לכן בוחרים לחזית חומרים שאינם מתחמצנים, ומצפים חומרים רגישים בשכבה דקה של תחמוצת צוֹרָן: בעצם, זכוכית.",
         cues=dict(en=["oxidize", "glass"], he=["מתחמצנים", "זכוכית"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: the atmosphere has no edge, and the Kármán line is an agreement: a hundred kilometers in most of the world, eighty in the United States.",
         he="שלושה דברים לקחת מהנושא. אחד: לאטמוספרה אין קצה, וקו קרמן הוא הסכמה: 100 ק״מ ברוב העולם, 80 בארצות הברית.",
         say="שלושה דברים לקחת מהנושא. אחד: לָאַטְמוֹסְפֵרָה אין קצה, וקו קַרְמָן הוא הסכמה: מאה קילומטר ברוב העולם, שמונים בארצות הברית.",
         cues=dict(en=["One", "hundred"], he=["אחד", "מאה"])),
    dict(id="e2", en="Two: a thin gas remains at satellite altitudes, and when the Sun is active its density grows several-fold, up to tens of times.",
         he="שניים: בגובה הלוויינים נשאר גז דליל, וכשהשמש פעילה הצפיפות שלו גדלה פי כמה ועד פי עשרות.",
         say="שניים: בגובה הלוויינים נשאר גז דליל, וכשהשמש פעילה הצפיפות שלו גְּדֵלָה פי כמה ועד פי עשרות.",
         cues=dict(en=["Two", "active"], he=["שניים", "פעילה"])),
    dict(id="e3", en="Three: atomic oxygen erodes the satellite's ram side, so it is designed for from the start.",
         he="שלושה: חמצן אטומרי שוחק את חזית הלוויין, ולכן מתחשבים בו כבר בתכנון.",
         say="שלושה: חמצן אָטוֹמָרִי שוחק את חזית הלוויין, ולכן מתחשבים בו כבר בתכנון.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="e4", en="A gas this thin hardly passes any heat. So what sets a satellite's temperature? That is the next topic: vacuum and temperatures.",
         he="גז דליל כל כך כמעט אינו מוסר חום. אז מה קובע את הטמפרטורה של לוויין? זה הנושא הבא: ריק וטמפרטורות.",
         say="גז דליל כל כך כמעט אינו מוסר חוֹם. אז מה קובע את הטמפרטורה של לוויין? זה הנושא הבא: רִיק וטמפרטורות.",
         cues=dict(en=["heat", "temperature", "next"], he=["חום", "הטמפרטורה", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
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
    ("s1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a5", "הַבָּרוֹמֶטְרִית", "technical loanword (barometric)", "ha-barometrit"),
    ("a5", "אִי", "the letter e (base of the natural logarithm), said as a letter name", "i"),
    ("a5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("a5", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("b1", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("b1", "קַרְמָן", "name (Karman)", "karman"),
    ("b3", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("b4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b5", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("b5", "לְדָאוֹן", "da'on (a glider): rare word, the bare letters can be read as the English 'down'", "le-da'on"),
    ("b5", "הַמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ha-mispar"),
    ("b6", "קַרְמָן", "name (Karman)", "karman"),
    ("b7", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c1", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("c1", "הַשִּׁיּוּרִית", "rare word: shiyurit (residual)", "ha-shiyurit"),
    ("c1", "תֶּרְמוֹסְפֵרָה", "technical loanword (thermosphere)", "termosfera"),
    ("c2", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("c2", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("c3", "הַתֶּרְמוֹסְפֵרָה", "technical loanword (thermosphere)", "ha-termosfera"),
    ("c5", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("c6", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c6", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("c6", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d1", "אָטוֹמָרִי", "the chapter's term atomari (atomic, of oxygen): rare word", "atomari"),
    ("d2", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("d2", "הַשִּׁיּוּרִית", "rare word: shiyurit (residual)", "ha-shiyurit"),
    ("d3", "שֶׁפּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "she-pone"),
    ("d4", "מִקַּפְּטוֹן", "material name (Kapton)", "mi-kapton"),
    ("d5", "צוֹרָן", "tsoran (silicon): rare word", "tsoran"),
    ("e1", "לָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "la-atmosfera"),
    ("e1", "קַרְמָן", "name (Karman)", "karman"),
    ("e2", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("e3", "אָטוֹמָרִי", "the chapter's term atomari (atomic, of oxygen): rare word", "atomari"),
    ("e4", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("e4", "רִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "rik"),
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
