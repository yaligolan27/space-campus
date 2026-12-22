"""Apollo chapter 7, topic 5 summary video, "Radiation in space and its effect on satellites" (2026-12-22): the
narration, one row per change on screen.

The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: every sub-topic in the topic's order, the key numbers, the
formulas, a worked example, the misconception, the takeaways; never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/t5.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 5 of the chapter (content/topic-05.html; fact log plan/01-sources.md f56 to f69 and f76 to f85): a trapped
particle gyrates around a field line, bounces between two mirror points and drifts around the Earth (protons westward,
electrons eastward); a 10 MeV proton gyrates 130 times a second, bounces in under a second and drifts around the Earth
in about three minutes; the Van Allen belts: the inner one from about 1,000 to 6,000 km (protons, stable), the outer
one from about 13,000 to 60,000 km (electrons, variable); low satellites fly below the inner belt, navigation
satellites at 20,200 km sit in the heart of the outer belt, GEO in its outer part; the Earth's magnet is offset a few
hundred kilometers from the center; at 420 km the field over the South Atlantic is about 19,000 nT against a minimum
of about 24,600 nT for a centered magnet, and the inner belt comes down to about 200 km there (the South Atlantic
Anomaly); a low satellite takes most of its dose there; the damage is done by the belt's protons, not by charge
building up (the chapter's note on the course book); the anomaly grows, drifts west and splits in two; three sources:
trapped particles, solar energetic particles, galactic cosmic rays (weaker when the Sun is active, almost
unshieldable); three kinds of damage: total dose (rad; commercial parts thousands to tens of thousands of rad,
hardened parts 100 krad and more), single events (bit flip, latch-up), charging (two Canadian communications
satellites, Anik E1 and E2, on 20 January 1994); shielding: LEO at 51 degrees behind 5 mm of aluminum about 430 rad a
year, GEO 14 times more, GTO more than a hundred times; 1 mm at GEO: 50 times the dose; 10 mm: only half; worked
example: 10,000 rad / 430 rad a year = about 23 years; the further layers: hardened parts, redundancy and majority
voting, error-correcting code, latch-up protection, safe mode; the picture by orbit (the chapter's closing table).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five in short: where is radiation dangerous, and what does it do to a satellite?",
         he="סיכום הנושא החמישי: איפה הקרינה מסוכנת, ומה היא עושה ללוויין?",
         hold=0.3),
    # ---- A · The Van Allen belts
    dict(id="a1", en="A charged particle spirals around a field line. Near the poles the field grows stronger, and the particle stops and turns back: a mirror point.",
         he="חלקיק טעון נע בסליל סביב קו שדה. ליד הקטבים השדה מתחזק, והחלקיק נעצר וחוזר לאחור: זו נקודת מראה.",
         say="חלקיק טעון נע בִּסְלִיל סביב קו שדה. ליד הַקְּטָבִים השדה מתחזק, והחלקיק נעצר וחוזר לאחור: זו נקודת מַרְאָה.",
         cues=dict(en=["spirals", "poles", "mirror"], he=["בסליל", "הקטבים", "מראה"])),
    dict(id="a2", en="Three motions at once: it circles the line, bounces between two mirror points, and drifts slowly around the Earth. Protons westward, electrons eastward.",
         he="שלוש תנועות בבת אחת: הוא מסתובב סביב הקו, קופץ בין שתי נקודות מראה, וסוחף לאט סביב כדור הארץ. פרוטונים מערבה, אלקטרונים מזרחה.",
         say="שלוש תנועות בבת אחת: הוא מסתובב סביב הקו, קופץ בין שתי נקודות מַרְאָה, וסוחף לאט סביב כדור הארץ. פְּרוֹטוֹנִים מַעֲרָבָה, אלקטרונים מזרחה.",
         cues=dict(en=["circles", "bounces", "drifts", "Protons"], he=["מסתובב", "קופץ", "וסוחף", "פרוטונים"])),
    dict(id="a3", en="A ten-MeV proton circles a hundred thirty times a second, bounces back and forth in under a second, and rounds the Earth in about three minutes. It stays trapped for years.",
         he="פרוטון של 10 MeV מסתובב 130 פעם בשנייה, קופץ הלוך וחזור בפחות משנייה, ומקיף את כדור הארץ בכשלוש דקות. כך הוא לכוד שנים.",
         say="פְּרוֹטוֹן של עשרה מֶגָה אלקטרון וולט מסתובב מאה ושלושים פעם בשנייה, קופץ הלוך וחזור בפחות משנייה, ומקיף את כדור הארץ בכשלוש דקות. כך הוא לכוד שנים.",
         cues=dict(en=["hundred", "bounces", "three"], he=["מאה", "קופץ", "בכשלוש"])),
    dict(id="a4", en="Billions of trapped particles form the Van Allen belts. The inner: protons, from about a thousand to six thousand kilometers, stable. The outer: electrons, from about thirteen thousand to sixty thousand, stormy.",
         he="מיליארדי חלקיקים לכודים יוצרים את חגורות ואן אלן. הפנימית: פרוטונים, מכ-1,000 עד 6,000 ק״מ, והיא יציבה. החיצונית: אלקטרונים, מכ-13,000 עד 60,000, והיא סוערת.",
         say="מיליארדי חלקיקים לכודים יוצרים את חֲגוֹרוֹת וָאן אָלֶן. הפנימית: פְּרוֹטוֹנִים, מכאלף עד שֵׁשֶׁת אלפים קילומטר, והיא יציבה. החיצונית: אלקטרונים, מכשלושה עשר אלף עד שישים אלף, והיא סוערת.",
         cues=dict(en=["Allen", "inner", "outer"], he=["אלן", "הפנימית", "החיצונית"])),
    dict(id="a5", en="And the satellites? Low ones fly below the inner belt. Navigation satellites, at twenty thousand two hundred kilometers, sit in the heart of the outer belt. Geostationary ones, in its outer part.",
         he="ואיפה הלוויינים? הנמוכים מתחת לחגורה הפנימית. לווייני הניווט, ב-20,200 ק״מ, בלב החגורה החיצונית. והגאוסטציונריים בחלק החיצוני שלה.",
         say="ואיפה הלוויינים? הנמוכים מתחת לַחֲגוֹרָה הפנימית. לווייני הניווט, בעשרים אלף ומאתיים קילומטר, בלב הַחֲגוֹרָה החיצונית. וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים בַּחֵלֶק החיצוני שלה.",
         cues=dict(en=["Low", "Navigation", "Geostationary"], he=["הנמוכים", "הניווט", "והגאוסטציונריים"]), hold=0.4),
    # ---- B · The South Atlantic Anomaly
    dict(id="T1", dur=0.6),
    dict(id="b1", en="But the Earth's magnet is offset from the center, by a few hundred kilometers. So over South America and the South Atlantic the field is weaker.",
         he="אבל המגנט של כדור הארץ מוסט מהמרכז, בכמה מאות קילומטרים. לכן מעל דרום אמריקה ודרום האוקיינוס האטלנטי השדה חלש יותר.",
         say="אבל המגנט של כדור הארץ מוּסָט מהמרכז, בכמה מאות קילומטרים. לכן מעל דרום אמריקה ודרום האוקיינוס האטלנטי השדה חלש יותר.",
         cues=dict(en=["offset", "weaker"], he=["מוסט", "חלש"])),
    dict(id="b2", en="At four hundred twenty kilometers: about nineteen thousand nanotesla, instead of some twenty-four thousand six hundred. In a weak field the inner belt dips to about two hundred kilometers. This is the South Atlantic Anomaly.",
         he="בגובה 420 ק״מ: כ-19,000 ננו-טסלה, במקום כ-24,600. בשדה חלש החגורה הפנימית יורדת, עד כ-200 ק״מ. זו האנומליה הדרום-אטלנטית.",
         say="בגובה ארבע מאות ועשרים קילומטר: כתשעה עשר אלף נָנוֹ-טֶסְלָה, במקום כעשרים וארבעה אלף ושש מאות. בשדה חלש הַחֲגוֹרָה הפנימית יורדת, עד כמאתיים קילומטר. זו הָאָנוֹמַלְיָה הדרום-אטלנטית.",
         cues=dict(en=["nineteen", "dips", "Anomaly"], he=["כתשעה", "יורדת", "האנומליה"])),
    dict(id="b3", en="A low satellite crosses it several times a day, for a few minutes, and takes most of its radiation there. So sensitive instruments are switched off in passing.",
         he="לוויין נמוך עובר בה כמה פעמים ביום, לכמה דקות, ושם הוא סופג את רוב הקרינה שלו. לכן מכשירים רגישים כבויים במעבר.",
         say="לוויין נמוך עובר בה כמה פעמים ביום, לכמה דקות, וְשָׁם הוא סופג את רוב הקרינה שלו. לכן מכשירים רגישים כבויים בַּמַּעֲבָר.",
         cues=dict(en=["crosses", "most", "off"], he=["עובר", "רוב", "כבויים"])),
    dict(id="b4", en="And what does the damage there? The belt's protons, not charge building up on the satellite. The anomaly also changes: it grows, drifts west, and is splitting in two.",
         he="ומה פוגע שם ברכיבים? הפרוטונים של החגורה, ולא מטען שמצטבר על הלוויין. והאנומליה משתנה: היא גדלה, נסחפת מערבה ומתפצלת לשניים.",
         say="ומה פוגע שָׁם ברכיבים? הַפְּרוֹטוֹנִים של הַחֲגוֹרָה, ולא מטען שמצטבר על הלוויין. וְהָאָנוֹמַלְיָה מִשְׁתַּנָּה: היא גְּדֵלָה, נסחפת מַעֲרָבָה ומתפצלת לשניים.",
         cues=dict(en=["protons", "grows", "west", "two"], he=["הפרוטונים", "גדלה", "מערבה", "לשניים"]), hold=0.4),
    # ---- C · Cosmic radiation
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Radiation has three sources. Particles trapped in the belts. Energetic particles from the Sun, in events of hours to days. And galactic cosmic rays, from exploding stars.",
         he="לקרינה שלושה מקורות. חלקיקים לכודים בחגורות. חלקיקים אנרגטיים מהשמש, באירועים של שעות עד ימים. וקרינה קוסמית גלקטית, מפיצוצים של כוכבים.",
         say="לקרינה שלושה מקורות. חלקיקים לכודים בַּחֲגוֹרוֹת. חלקיקים אנרגטיים מהשמש, באירועים של שעות עד ימים. וקרינה קוסמית גָּלַקְטִית, מפיצוצים של כוכבים.",
         cues=dict(en=["trapped", "Sun", "galactic"], he=["לכודים", "מהשמש", "גלקטית"])),
    dict(id="c2", en="The galactic kind is weaker precisely when the Sun is active, and almost no shield stops it.",
         he="הקרינה הגלקטית חלשה דווקא כשהשמש פעילה, וכמעט שום מיגון אינו עוצר אותה.",
         say="הקרינה הַגָּלַקְטִית חלשה דווקא כשהשמש פעילה, וכמעט שום מיגון אינו עוצר אותה.",
         cues=dict(en=["weaker", "shield"], he=["חלשה", "מיגון"]), hold=0.4),
    # ---- D · What radiation does to a satellite
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Three kinds of damage. Total dose: wear over years, measured in rad. A commercial part stands thousands to tens of thousands of rad. A hardened one, a hundred thousand and more.",
         he="שלושה סוגי נזק. מינון מצטבר: שחיקה לאורך שנים, שנמדדת ב-rad. רכיב מסחרי עומד באלפים עד עשרות אלפי rad. רכיב מוקשח, במאה אלף ויותר.",
         say="שלושה סוגי נזק. מינון מצטבר: שחיקה לאורך שנים, שנמדדת בְּרָאד. רכיב מסחרי עומד באלפים עד עשרות אלפי רָאד. רכיב מוקשח, במאה אלף ויותר.",
         cues=dict(en=["dose", "commercial", "hardened"], he=["מינון", "מסחרי", "מוקשח"])),
    dict(id="d2", en="A single event: one particle flips a memory bit from zero to one. Or worse, a latch-up: a large current that can burn the part.",
         he="אירוע בודד: חלקיק אחד הופך ביט בזיכרון מאפס לאחת. או גרוע מזה, נעילה: זרם גדול שעלול לשרוף את הרכיב.",
         say="אירוע בודד: חלקיק אחד הופך בִּיט בזיכרון מאפס לאחת. או גרוע מזה, נְעִילָה: זרם גדול שעלול לשרוף את הרכיב.",
         cues=dict(en=["single", "flips", "latch-up"], he=["בודד", "הופך", "נעילה"])),
    dict(id="d3", en="And charging: electrons build up on the satellite and inside it, until a spark jumps. That knocked out two communications satellites in one day, in January nineteen ninety-four.",
         he="וטעינה חשמלית: אלקטרונים מצטברים על הלוויין ובתוכו, עד שנוצר ניצוץ. כך יצאו מפעולה שני לווייני תקשורת ביום אחד, בינואר 1994.",
         say="וטעינה חשמלית: אלקטרונים מצטברים על הלוויין ובתוכו, עד שנוצר ניצוץ. כך יצאו מפעולה שְׁנֵי לווייני תקשורת ביום אחד, בינואר אלף תשע מאות תשעים וארבע.",
         cues=dict(en=["charging", "spark", "two"], he=["וטעינה", "ניצוץ", "שני"]), hold=0.4),
    # ---- E · Protection, and the whole picture
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Protection comes in layers. First, shielding. In low orbit, behind five millimeters of aluminum, a part takes about four hundred thirty rad a year.",
         he="ההגנה בנויה בשכבות. הראשונה: מיגון. במסלול נמוך, מאחורי 5 מ״מ אלומיניום, רכיב סופג כ-430 rad בשנה.",
         say="ההגנה בנויה בשכבות. הראשונה: מיגון. במסלול נמוך, מאחורי חמישה מילימטר אלומיניום, רכיב סופג כארבע מאות ושלושים רָאד בשנה.",
         cues=dict(en=["shielding", "four"], he=["מיגון", "כארבע"])),
    dict(id="e2", en="For example: a commercial part that stands ten thousand rad lasts there ten thousand over four hundred thirty: about twenty-three years. The geostationary dose is fourteen times higher, and the transfer-orbit dose over a hundred times: there the part does not last a year.",
         he="דוגמה: רכיב מסחרי שעומד ב-10,000 rad יחזיק שם 10,000 חלקי 430: כ-23 שנים. במסלול הגאוסטציונרי המינון גבוה פי 14, ובמסלול ההעברה אליו פי יותר ממאה: שם הרכיב אינו שורד אפילו שנה.",
         say="דוגמה: רכיב מסחרי שעומד בעשרת אלפים רָאד יחזיק שָׁם עשרת אלפים חלקי ארבע מאות ושלושים: כעשרים ושלוש שנים. במסלול הַגֵּאוֹסְטַצְיוֹנָרִי המינון גבוה פי ארבעה עשר, ובמסלול ההעברה אליו פי יותר ממאה: שָׁם הרכיב אינו שורד אפילו שנה.",
         cues=dict(en=["twenty-three", "fourteen", "hundred"], he=["כעשרים", "ארבעה", "ממאה"])),
    dict(id="e3", en="And thicker shielding? With one millimeter instead of five, the geostationary dose jumps fifty-fold. With ten millimeters it only halves. Each extra millimeter helps less.",
         he="ומיגון עבה יותר? במילימטר אחד במקום חמישה, המינון במסלול הגאוסטציונרי קופץ פי 50. בעשרה מילימטרים הוא יורד רק בחצי. כל מילימטר נוסף עוזר פחות.",
         say="ומיגון עבה יותר? במילימטר אחד במקום חמישה, המינון במסלול הַגֵּאוֹסְטַצְיוֹנָרִי קופץ פי חמישים. בעשרה מילימטרים הוא יורד רק בחצי. כל מילימטר נוסף עוזר פחות.",
         cues=dict(en=["jumps", "halves", "less"], he=["קופץ", "בחצי", "פחות"])),
    dict(id="e4", en="So more layers follow: hardened parts, redundancy with majority voting, error-correcting code, latch-up protection, and a safe mode.",
         he="לכן באות עוד שכבות: רכיבים מוקשחים, יתירות והצבעת רוב, קוד לתיקון שגיאות, הגנה מנעילה, ומצב בטוח.",
         say="לכן באות עוד שכבות: רכיבים מוקשחים, יְתִירוּת והצבעת רוב, קוד לתיקון שגיאות, הגנה מִנְּעִילָה, ומצב בטוח.",
         cues=dict(en=["hardened", "redundancy", "code", "latch-up", "safe"], he=["מוקשחים", "יתירות", "קוד", "מנעילה", "ומצב"])),
    dict(id="e5", en="And the whole picture depends on altitude. At four hundred kilometers: strong drag, low radiation. At eight hundred: the debris peak. In navigation and geostationary orbits: no drag, but high radiation and charging.",
         he="והתמונה כולה תלויה בגובה. ב-400 ק״מ: גרר חזק וקרינה נמוכה. ב-800: שיא הפסולת. במסלולי הניווט ובמסלול הגאוסטציונרי: אין גרר, אבל קרינה וטעינה גבוהות.",
         say="והתמונה כולה תלויה בגובה. בארבע מאות קילומטר: גְּרָר חזק וקרינה נמוכה. בשמונה מאות: שיא הפסולת. במסלולי הניווט ובמסלול הַגֵּאוֹסְטַצְיוֹנָרִי: אין גְּרָר, אבל קרינה וטעינה גבוהות.",
         cues=dict(en=["four", "eight", "navigation"], he=["בארבע", "בשמונה", "הניווט"]), hold=0.5),
    # ---- F · Three things to take away; the chapter summary
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: the Earth's field traps particles in two belts, an inner one of protons and an outer one of electrons.",
         he="שלושה דברים לקחת מהנושא. אחד: השדה של כדור הארץ לוכד חלקיקים בשתי חגורות, פנימית של פרוטונים וחיצונית של אלקטרונים.",
         say="שלושה דברים לקחת מהנושא. אחד: השדה של כדור הארץ לוכד חלקיקים בשתי חֲגוֹרוֹת, פנימית של פְּרוֹטוֹנִים וחיצונית של אלקטרונים.",
         cues=dict(en=["One", "inner", "outer"], he=["אחד", "פנימית", "וחיצונית"])),
    dict(id="f2", en="Two: in the South Atlantic Anomaly the field is weak, and the inner belt comes down to about two hundred kilometers. There a low satellite takes most of its radiation.",
         he="שניים: באנומליה הדרום-אטלנטית השדה חלש, והחגורה הפנימית יורדת עד כ-200 ק״מ. שם לוויין נמוך סופג את רוב הקרינה שלו.",
         say="שניים: בָּאָנוֹמַלְיָה הדרום-אטלנטית השדה חלש, וְהַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר. שָׁם לוויין נמוך סופג את רוב הקרינה שלו.",
         cues=dict(en=["Two", "two"], he=["שניים", "כמאתיים"])),
    dict(id="f3", en="Three: three kinds of damage, total dose, single events and charging, and protection in layers: shielding, hardened parts, redundancy and error correction.",
         he="שלושה: שלושה סוגי נזק, מינון מצטבר, אירוע בודד וטעינה, והגנה בשכבות: מיגון, רכיבים מוקשחים, יתירות ותיקון שגיאות.",
         say="שלושה: שלושה סוגי נזק, מינון מצטבר, אירוע בודד וטעינה, והגנה בשכבות: מיגון, רכיבים מוקשחים, יְתִירוּת ותיקון שגיאות.",
         cues=dict(en=["Three", "layers"], he=["שלושה", "בשכבות"]), hold=0.5),
    dict(id="f4", en="We have now met everything that waits for a satellite up there. Next: the whole chapter, in one summary.",
         he="פגשנו את כל מה שמחכה ללוויין שם למעלה. בסרטון הבא: הפרק כולו, בסיכום אחד.",
         say="פגשנו את כל מה שמחכה ללוויין שָׁם למעלה. בסרטון הבא: הפרק כולו, בסיכום אחד.",
         cues=dict(en=["everything", "Next"], he=["כל", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "d1", "d2", "d3"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "d1", "d2", "d3"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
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
    ("a1", "בִּסְלִיל", "homograph: slil (a helix, a coil) vs salil (paved)", "bi-slil"),
    ("a1", "הַקְּטָבִים", "plural: ktavim (poles); the bare word can be read ha-kotvim", "ha-ktavim"),
    ("a1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight) / mar'a", "mar'a"),
    ("a2", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight) / mar'a", "mar'a"),
    ("a2", "פְּרוֹטוֹנִים", "loanword (protons)", "protonim"),
    ("a2", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("a3", "פְּרוֹטוֹן", "loanword (proton)", "proton"),
    ("a3", "מֶגָה", "unit prefix (mega)", "mega"),
    ("a4", "חֲגוֹרוֹת", "homograph: chagora (a belt) vs chagura (girded)", "chagorot"),
    ("a4", "וָאן", "name (Van Allen)", "van"),
    ("a4", "אָלֶן", "name (Van Allen)", "alen"),
    ("a4", "פְּרוֹטוֹנִים", "loanword (protons)", "protonim"),
    ("a4", "שֵׁשֶׁת", "homograph: sheshet (six of, construct) vs shishit", "sheshet"),
    ("a5", "לַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "la-chagora"),
    ("a5", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("a5", "וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים", "technical loanword (geostationary, plural)", "ve-ha-ge'ostatsyonariyim"),
    ("a5", "בַּחֵלֶק", "homograph: chelek (a part) vs chalak (smooth)", "ba-chelek"),
    ("b1", "מוּסָט", "homograph: musat (deflected) vs mi-set", "musat"),
    ("b2", "נָנוֹ-טֶסְלָה", "unit name (nanotesla)", "nano-tesla"),
    ("b2", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("b2", "הָאָנוֹמַלְיָה", "technical term (loanword): anomalya", "ha-anomalya"),
    ("b3", "וְשָׁם", "homograph: sham (there) vs shem (a name)", "ve-sham"),
    ("b3", "בַּמַּעֲבָר", "homograph: ma'avar (a passage) vs me'ever (beyond)", "ba-ma'avar"),
    ("b4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b4", "הַפְּרוֹטוֹנִים", "loanword (protons)", "ha-protonim"),
    ("b4", "הַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ha-chagora"),
    ("b4", "וְהָאָנוֹמַלְיָה", "technical term (loanword): anomalya", "ve-ha-anomalya"),
    ("b4", "מִשְׁתַּנָּה", "gender homograph: mishtana (it changes, feminine) vs mishtane", "mishtana"),
    ("b4", "גְּדֵלָה", "homograph: gdela (grows, present) vs gadla (grew)", "gdela"),
    ("b4", "מַעֲרָבָה", "westward; the bare word can be read me'arva / me'urbe", "ma'arava"),
    ("c1", "בַּחֲגוֹרוֹת", "homograph: chagora (a belt) vs chagura (girded)", "ba-chagorot"),
    ("c1", "גָּלַקְטִית", "loanword (galactic, feminine)", "galaktit"),
    ("c2", "הַגָּלַקְטִית", "loanword (galactic, feminine)", "ha-galaktit"),
    ("d1", "בְּרָאד", "unit name (rad)", "be-rad"),
    ("d1", "רָאד", "unit name (rad)", "rad"),
    ("d2", "בִּיט", "loanword (bit)", "bit"),
    ("d2", "נְעִילָה", "technical term: ne'ila (latch-up)", "ne'ila"),
    ("d3", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("e1", "רָאד", "unit name (rad)", "rad"),
    ("e2", "רָאד", "unit name (rad)", "rad"),
    ("e2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("e2", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'ostatsyonari"),
    ("e2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("e3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'ostatsyonari"),
    ("e4", "יְתִירוּת", "technical term: yetirut (redundancy)", "yetirut"),
    ("e4", "מִנְּעִילָה", "technical term: ne'ila (latch-up)", "mi-ne'ila"),
    ("e5", "גְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "grar"),
    ("e5", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'ostatsyonari"),
    ("e5", "גְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "grar"),
    ("f1", "חֲגוֹרוֹת", "homograph: chagora (a belt) vs chagura (girded)", "chagorot"),
    ("f1", "פְּרוֹטוֹנִים", "loanword (protons)", "protonim"),
    ("f2", "בָּאָנוֹמַלְיָה", "technical term (loanword): anomalya", "ba-anomalya"),
    ("f2", "וְהַחֲגוֹרָה", "homograph: chagora (a belt) vs chagura (girded)", "ve-ha-chagora"),
    ("f2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("f3", "יְתִירוּת", "technical term: yetirut (redundancy)", "yetirut"),
    ("f4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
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
