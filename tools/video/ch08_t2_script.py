"""Apollo chapter 8, topic 2 summary video, "From a hole in a box to a telescope" (2026-12-22): the narration, one row
per change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/t2.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), names as they are spoken, and niqqud on every word in MARKED (a homograph, a technical term, a
           loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Numbers follow topic 2 of the chapter (content/topic-02.html): a pinhole makes an upside-down image; from 8 mm to 0.5 mm
the image sharpens and 256 times less light gets in ((8 / 0.5) squared); a truly tiny hole blurs again (diffraction);
law of reflection; refractive index n = c / v: water 1.33, glass 1.5; Snell's law n1 sin(theta1) = n2 sin(theta2),
angles from the normal: air to water at 30 degrees gives 22 degrees; critical angle of glass 41.8 degrees; frequency,
and so color, is kept in a material; dispersion: n = 1.522 for blue (486 nm) and 1.514 for red (656 nm); image size =
focal length x angle: a car 1.8 m wide at 500 km is 3.6 millionths of a radian, 0.72 micrometers behind a 20 cm focal
length, a tenth of an 8 micrometer detector; spherical and chromatic aberration; a mirror has no chromatic aberration,
is polished on one side, is light and supported from behind, and reflects wavelengths that glass absorbs; Hubble 2.4 m,
James Webb 6.5 m; how much is reflected depends on the coating (aluminum on Hubble, gold on Webb; difference from the
course book); a Cassegrain folds a focal length of about 13 m into a telescope a little over 2 m long, where the car
(4.5 m) covers about 15 detectors; Hubble: 57.6 m in 13.2 m; a telescope collects only the light that enters its
aperture (difference from the course book).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic two in brief: how do you gather light into a sharp image?",
         he="סיכום הנושא השני: איך אוספים את האור לתמונה חדה?",
         hold=0.3),
    # ---- A · The camera obscura: sharp or bright
    dict(id="a1", en="To make an image, light has to be sorted: each point of the street to a point of its own.",
         he="כדי לקבל תמונה צריך לסדר את האור: שהאור מכל נקודה ברחוב ינחת בנקודה משלו.",
         cues=dict(en=["sorted", "point"], he=["לסדר", "נקודה"])),
    dict(id="a2", en="The oldest way is the camera obscura: a dark box with a small hole. Light travels straight, so an upside-down image forms on the back wall.",
         he="הדרך הוותיקה ביותר היא לשכה אפלה: קופסה חשוכה ובה נקב קטן. האור נע בקווים ישרים, ועל הדופן שמול הנקב נוצרת דמות הפוכה.",
         say="הדרך הוותיקה ביותר היא לִשְׁכָּה אֲפֵלָה: קופסה חשוכה ובה נֶקֶב קטן. האור נָע בקווים ישרים, ועל הדופן שמול הַנֶּקֶב נוצרת דמות הפוכה.",
         cues=dict(en=["box", "hole", "straight", "upside-down"], he=["קופסה", "נקב", "ישרים", "הפוכה"])),
    dict(id="a3", en="Shrink the hole from eight millimeters to half a millimeter: the image sharpens, but two hundred fifty-six times less light gets in.",
         he="מקטינים את הנקב מ-8 מילימטר לחצי מילימטר: הדמות מתחדדת, אבל נכנס פי 256 פחות אור.",
         say="מקטינים את הַנֶּקֶב משמונה מילימטר לחצי מילימטר: הדמות מתחדדת, אבל נכנס פי מאתיים חמישים ושישה פחות אור.",
         cues=dict(en=["Shrink", "sharpens", "less"], he=["מקטינים", "מתחדדת", "פחות"])),
    dict(id="a4", en="And smaller is not always better: a truly tiny hole blurs the image again. That is diffraction.",
         he="ונקב קטן יותר אינו תמיד טוב יותר: בנקב זעיר באמת הדמות שוב מיטשטשת. זו עקיפה.",
         say="וְנֶקֶב קטן יותר אינו תמיד טוב יותר: בְּנֶקֶב זעיר באמת הדמות שוב מיטשטשת. זו עקיפה.",
         cues=dict(en=["tiny", "diffraction"], he=["זעיר", "עקיפה"])),
    dict(id="a5", en="Sharp or bright, not both. For both you need a wide opening, and rays that bend.",
         he="חד או בהיר, לא שניהם. כדי לקבל גם וגם צריך פתח גדול, וצריך לכופף את הקרניים.",
         say="חד או בהיר, לא שניהם. כדי לקבל גם וגם צריך פֶּתַח גדול, וצריך לכופף את הקרניים.",
         cues=dict(en=["Sharp", "bend"], he=["חד", "לכופף"]), hold=0.4),
    # ---- B · Reflection and refraction: Snell's law
    dict(id="T1", dur=0.6),
    dict(id="b1", en="One way to bend a ray: reflect it. By the law of reflection, the angle of reflection equals the angle of incidence, both measured from the normal.",
         he="דרך אחת לכופף קרן: להחזיר אותה. לפי חוק ההחזרה, זווית ההחזרה שווה לזווית הפגיעה, ושתיהן נמדדות מהאנך.",
         say="דרך אחת לכופף קֶרֶן: להחזיר אותה. לפי חוק הַהַחְזָרָה, זווית הַהַחְזָרָה שווה לזווית הפגיעה, ושתיהן נמדדות מֵהָאֲנָךְ.",
         cues=dict(en=["reflect", "equals", "normal"], he=["להחזיר", "שווה", "מהאנך"])),
    dict(id="b2", en="The other way: refraction. Inside a material light is slower, by its refractive index: one point three three in water, one point five in glass.",
         he="הדרך השנייה: שבירה. בתוך חומר האור איטי יותר, לפי מקדם השבירה שלו: 1.33 במים, 1.5 בזכוכית.",
         say="הדרך השנייה: שבירה. בתוך חומר האור איטי יותר, לפי מְקַדֵּם השבירה שלו: אחת נקודה שלושים ושלוש במים, אחת נקודה חמש בזכוכית.",
         cues=dict(en=["refraction", "slower", "water", "glass"], he=["שבירה", "איטי", "במים", "בזכוכית"])),
    dict(id="b3", en="A ray crossing the boundary at an angle turns, like a cart with one wheel on sand.",
         he="קרן שחוצה את הגבול בזווית מסתובבת, כמו עגלה שגלגל אחד שלה עולה על חול.",
         say="קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל.",
         cues=dict(en=["turns", "cart"], he=["מסתובבת", "עגלה"])),
    dict(id="b4", en="Snell's law: the first index times the sine of the angle of incidence equals the second index times the sine of the angle of refraction.",
         he="חוק סנל: מקדם השבירה הראשון כפול סינוס זווית הפגיעה, שווה למקדם השני כפול סינוס זווית השבירה.",
         say="חוק סְנֶל: מְקַדֵּם השבירה הראשון כפול סינוס זווית הפגיעה, שווה לַמְּקַדֵּם השני כפול סינוס זווית השבירה.",
         cues=dict(en=["first", "incidence", "second", "refraction"], he=["הראשון", "הפגיעה", "השני", "השבירה"])),
    dict(id="b5", en="Air into water at thirty degrees: sine thirty is one half, divided by one point three three. The ray leaves at twenty-two degrees, closer to the normal.",
         he="דוגמה: מאוויר למים ב-30 מעלות. סינוס 30 הוא חצי, חלקי 1.33: הקרן יוצאת ב-22 מעלות, קרוב יותר לאנך.",
         say="דוגמה: מאוויר למים בשלושים מעלות. סינוס שלושים הוא חצי, חֶלְקֵי אחת נקודה שלושים ושלוש: הַקֶּרֶן יוצאת בעשרים ושתיים מעלות, קרוב יותר לָאֲנָךְ.",
         cues=dict(en=["thirty", "half", "twenty-two"], he=["בשלושים", "חצי", "בעשרים"])),
    dict(id="b6", en="Leaving glass, the ray bends away from the normal. Past the critical angle, forty-one point eight degrees, all the light is reflected back in.",
         he="ביציאה מזכוכית הקרן מתרחקת מהאנך. ומעבר לזווית הקריטית, 41.8 מעלות, כל האור מוחזר פנימה.",
         say="ביציאה מזכוכית הַקֶּרֶן מתרחקת מֵהָאֲנָךְ. ומעבר לזווית הקריטית, ארבעים ואחת נקודה שמונה מעלות, כל האור מוחזר פנימה.",
         cues=dict(en=["away", "critical", "reflected"], he=["מתרחקת", "הקריטית", "מוחזר"])),
    dict(id="b7", en="And the color? Speed and wavelength shrink, but the frequency stays. Green stays green.",
         he="ומה עם הצבע? המהירות ואורך הגל קטנים, אבל התדירות נשמרת. ירוק נשאר ירוק.",
         cues=dict(en=["shrink", "frequency", "Green"], he=["קטנים", "התדירות", "ירוק"]), hold=0.4),
    # ---- C · Dispersion
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The index depends slightly on wavelength: blue bends a little more than red. That is dispersion.",
         he="מקדם השבירה תלוי מעט באורך הגל: כחול נשבר קצת יותר מאדום. זו נפיצה.",
         say="מְקַדֵּם השבירה תלוי מעט באורך הגל: כחול נשבר קצת יותר מאדום. זו נְפִיצָה.",
         cues=dict(en=["blue", "dispersion"], he=["כחול", "נפיצה"])),
    dict(id="c2", en="So a prism fans white light into colors. For a sharp image, that is a problem.",
         he="לכן מנסרה פורשת אור לבן למניפה של צבעים. לתמונה חדה, זו בעיה.",
         say="לכן מִנְסָרָה פורשת אור לבן למניפה של צבעים. לתמונה חדה, זו בעיה.",
         cues=dict(en=["prism", "problem"], he=["מנסרה", "בעיה"]), hold=0.4),
    # ---- D · Lenses: focus, focal length and aberrations
    dict(id="T3", dur=0.6),
    dict(id="d1", en="A converging lens bends parallel rays to one point, the focus. The distance from lens to focus is the focal length.",
         he="עדשה מרכזת שוברת קרניים מקבילות אל נקודה אחת, המוקד. המרחק מהעדשה אל המוקד הוא אורך המוקד.",
         say="עדשה מְרַכֶּזֶת שוברת קרניים מקבילות אֶל נקודה אחת, המוקד. המרחק מהעדשה אֶל המוקד הוא אורך המוקד.",
         cues=dict(en=["parallel", "focus", "focal"], he=["מקבילות", "המוקד", "אורך"])),
    dict(id="d2", en="Rays arriving at an angle meet at another point. Every direction gets its own point: that is the image.",
         he="קרניים שמגיעות בזווית נפגשות בנקודה אחרת. כל כיוון מקבל נקודה משלו, וזו התמונה.",
         cues=dict(en=["angle", "direction", "image"], he=["בזווית", "כיוון", "התמונה"])),
    dict(id="d3", en="The rule: image size equals focal length times angle.",
         he="הכלל: גודל הדמות שווה לאורך המוקד כפול הזווית.",
         cues=dict(en=["size", "focal", "angle"], he=["גודל", "לאורך", "הזווית"])),
    dict(id="d4", en="A car one point eight meters wide, five hundred kilometers away, spans three point six millionths. With a twenty-centimeter focal length its image is a tenth of one detector. You need many meters.",
         he="מכונית ברוחב 1.8 מטר, ממרחק 500 ק״מ, היא זווית של 3.6 מיליוניות. באורך מוקד של 20 ס״מ הדמות שלה היא עשירית מגלאי אחד. צריך מטרים רבים.",
         say="מכונית ברוחב אחת נקודה שמונה מטר, ממרחק חמש מאות קילומטר, היא זווית של שלוש נקודה שש מיליוניות. באורך מוקד של עשרים סנטימטר הדמות שלה היא עשירית מִגַּלַּאי אחד. צריך מטרים רבים.",
         cues=dict(en=["three", "twenty-centimeter", "many"], he=["שלוש", "עשרים", "רבים"])),
    dict(id="d5", en="And lenses have aberrations. Spherical: the edges bend too strongly. Chromatic: each color focuses somewhere else.",
         he="ולעדשה יש סטיות. סטייה כדורית: השוליים שוברים חזק מדי. סטייה כרומטית: כל צבע מתמקד במקום אחר.",
         say="ולעדשה יש סטיות. סטייה כדורית: השוליים שוברים חזק מדי. סטייה כרומטית: כל צבע מתמקד במקום אַחֵר.",
         cues=dict(en=["Spherical", "Chromatic"], he=["כדורית", "כרומטית"]), hold=0.4),
    # ---- E · Mirrors, and why a satellite telescope is built from them
    dict(id="T4", dur=0.6),
    dict(id="e1", en="A concave mirror focuses light like a lens, with four advantages. No chromatic aberration: reflection is the same at every wavelength.",
         he="מראה קעורה מרכזת אור כמו עדשה, ויש לה ארבעה יתרונות. אין לה סטייה כרומטית: ההחזרה זהה בכל אורך גל.",
         say="מַרְאָה קְעוּרָה מְרַכֶּזֶת אור כמו עדשה, ויש לה ארבעה יתרונות. אין לה סטייה כרומטית: הַהַחְזָרָה זהה בכל אורך גל.",
         cues=dict(en=["mirror", "four", "chromatic"], he=["מראה", "ארבעה", "כרומטית"])),
    dict(id="e2", en="Only one side is polished. It is light: hollow inside, supported from behind. And it reflects wavelengths that glass absorbs.",
         he="מלטשים בה רק צד אחד. היא קלה: חלולה מבפנים ונתמכת מאחור. והיא מחזירה גם אורכי גל שזכוכית בולעת.",
         cues=dict(en=["one", "light", "absorbs"], he=["צד", "קלה", "בולעת"])),
    dict(id="e3", en="So big telescopes are mirrors: two point four meters in Hubble, six point five in James Webb. And how much they reflect depends on the coating.",
         he="לכן הטלסקופים הגדולים בנויים ממראות: 2.4 מטר בהאבל, 6.5 בג׳יימס וב. וכמה אור מוחזר תלוי בציפוי.",
         say="לכן הטלסקופים הגדולים בנויים מִמַּרְאוֹת: שתיים נקודה ארבע מטר בְּהָאבְּל, שש נקודה חמש בג׳יימס וֶב. וכמה אור מוחזר תלוי בציפוי.",
         cues=dict(en=["Hubble", "Webb", "coating"], he=["בהאבל", "וב", "בציפוי"])),
    dict(id="e4", en="And the focal length? In a Cassegrain telescope the primary mirror sends the light to a small secondary, which returns it through a hole in the primary.",
         he="ואורך המוקד? בטלסקופ קסגרן המראה הראשית שולחת את האור אל מראה משנית קטנה, והיא מחזירה אותו דרך חור במראה הראשית.",
         say="ואורך המוקד? בטלסקופ קַסֶגְרֶן הַמַּרְאָה הראשית שולחת את האור אֶל מַרְאָה משנית קטנה, והיא מחזירה אותו דרך חור בַּמַּרְאָה הראשית.",
         cues=dict(en=["primary", "secondary", "hole"], he=["הראשית", "משנית", "חור"])),
    dict(id="e5", en="The path is folded: thirteen meters of focal length fit in a telescope just over two meters long, and the car spreads over some fifteen detectors.",
         he="הדרך מקופלת: אורך מוקד של 13 מטר נכנס לטלסקופ של קצת יותר משני מטרים, והמכונית מתפרשת על כ-15 גלאים.",
         say="הדרך מקופלת: אורך מוקד של שלושה עשר מטר נכנס לטלסקופ של קצת יותר משני מטרים, והמכונית מתפרשת על כחמישה עשר גַּלָּאִים.",
         cues=dict(en=["folded", "thirteen", "fifteen"], he=["מקופלת", "שלושה", "כחמישה"])),
    dict(id="e6", en="And a telescope does not squeeze light from kilometers of ground. It collects only what enters its opening.",
         he="והטלסקופ אינו דוחס אור משטח של קילומטרים. הוא אוסף רק את מה שנכנס בפתח שלו.",
         say="והטלסקופ אינו דוחס אור משטח של קילומטרים. הוא אוסף רק את מה שנכנס בַּפֶּתַח שלו.",
         cues=dict(en=["squeeze", "opening"], he=["דוחס", "בפתח"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a pinhole forces a choice, sharp or bright. For both, bend the rays, by reflection or refraction.",
         he="שלושה דברים לקחת מהנושא. אחד: נקב כופה בחירה בין חד לבהיר. כדי לקבל גם וגם מכופפים קרניים, בהחזרה או בשבירה.",
         say="שלושה דברים לקחת מהנושא. אחד: נֶקֶב כופה בחירה בין חד לבהיר. כדי לקבל גם וגם מכופפים קרניים, בְּהַחְזָרָה או בשבירה.",
         cues=dict(en=["One", "bend"], he=["אחד", "מכופפים"])),
    dict(id="f2", en="Two: by Snell's law, a ray entering a denser material bends toward the normal. And the index depends slightly on wavelength: dispersion.",
         he="שניים: לפי חוק סנל, קרן שנכנסת לחומר צפוף יותר מתקרבת לאנך. ומקדם השבירה תלוי מעט באורך הגל: נפיצה.",
         say="שניים: לפי חוק סְנֶל, קֶרֶן שנכנסת לחומר צפוף יותר מתקרבת לָאֲנָךְ. וּמְקַדֵּם השבירה תלוי מעט באורך הגל: נְפִיצָה.",
         cues=dict(en=["Two", "dispersion"], he=["שניים", "נפיצה"])),
    dict(id="f3", en="Three: image size is focal length times angle. And a satellite's telescope is built from mirrors, folded as a Cassegrain.",
         he="שלושה: גודל הדמות הוא אורך המוקד כפול הזווית. וטלסקופ של לוויין בנוי ממראות, מקופלות בתצורת קסגרן.",
         say="שלושה: גודל הדמות הוא אורך המוקד כפול הזווית. וטלסקופ של לוויין בנוי מִמַּרְאוֹת, מקופלות בתצורת קַסֶגְרֶן.",
         cues=dict(en=["Three", "mirrors"], he=["שלושה", "ממראות"]), hold=0.5),
    dict(id="f4", en="Now we have a sharp image. But which light does the telescope collect, and what does it tell? That is the next topic.",
         he="יש לנו תמונה חדה. אבל איזה אור הטלסקופ אוסף, ומה האור הזה מספר? זה הנושא הבא.",
         say="יש לנו תמונה חדה. אבל איזה אור הטלסקופ אוסף, ומה האור הזה מְסַפֵּר? זה הנושא הבא.",
         cues=dict(en=["sharp", "which", "next"], he=["חדה", "איזה", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["e6", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
           "C": ["c1", "c2", "d1", "d2", "d3", "d4", "d5"],
           "D": ["e1", "e2", "e3", "e4", "e5"],
           "E": ["e6", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a2", "לִשְׁכָּה", "technical term: lishka afela (camera obscura)", "lishka"),
    ("a2", "אֲפֵלָה", "technical term: lishka afela (camera obscura)", "afela"),
    ("a2", "נֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "nekev"),
    ("a2", "נָע", "homograph: na (moves) vs no'a / ne'a", "na"),
    ("a2", "הַנֶּקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "ha-nekev"),
    ("a3", "הַנֶּקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "ha-nekev"),
    ("a4", "וְנֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "ve-nekev"),
    ("a4", "בְּנֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "be-nekev"),
    ("a5", "פֶּתַח", "homograph: petach (an opening) vs patach (opened)", "petach"),
    ("b1", "קֶרֶן", "homograph: keren (a ray) vs karan (radiated)", "keren"),
    ("b1", "הַהַחְזָרָה", "homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return)", "ha-hachzara"),
    ("b1", "הַהַחְזָרָה", "homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return)", "ha-hachzara"),
    ("b1", "מֵהָאֲנָךְ", "technical term: anakh (the normal, a plumb line)", "me-ha-anakh"),
    ("b2", "מְקַדֵּם", "homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem", "mekadem"),
    ("b3", "קֶרֶן", "homograph: keren (a ray) vs karan (radiated)", "keren"),
    ("b3", "שֶׁחוֹצָה", "homograph: chotsa (crosses, feminine) vs chutsa (outward)", "she-chotsa"),
    ("b3", "עֲגָלָה", "homograph: agala (a cart) vs egla (a calf)", "agala"),
    ("b3", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("b3", "חוֹל", "homograph: chol (sand) vs chul (abroad)", "chol"),
    ("b4", "סְנֶל", "name (Snell)", "snel"),
    ("b4", "מְקַדֵּם", "homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem", "mekadem"),
    ("b4", "לַמְּקַדֵּם", "homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem", "la-mekadem"),
    ("b5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b5", "הַקֶּרֶן", "homograph: keren (a ray) vs karan (radiated)", "ha-keren"),
    ("b5", "לָאֲנָךְ", "technical term: anakh (the normal, a plumb line)", "la-anakh"),
    ("b6", "הַקֶּרֶן", "homograph: keren (a ray) vs karan (radiated)", "ha-keren"),
    ("b6", "מֵהָאֲנָךְ", "technical term: anakh (the normal, a plumb line)", "me-ha-anakh"),
    ("c1", "מְקַדֵּם", "homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem", "mekadem"),
    ("c1", "נְפִיצָה", "rare technical term: nefitsa (dispersion)", "nefitsa"),
    ("c2", "מִנְסָרָה", "technical term: minsara (a prism)", "minsara"),
    ("d1", "מְרַכֶּזֶת", "homograph: merakezet (converging, focuses) vs merkazit (central)", "merakezet"),
    ("d1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("d1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("d4", "מִגַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "mi-galai"),
    ("d5", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("e1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("e1", "קְעוּרָה", "rare word: ke'ura (concave)", "ke'ura"),
    ("e1", "מְרַכֶּזֶת", "homograph: merakezet (converging, focuses) vs merkazit (central)", "merakezet"),
    ("e1", "הַהַחְזָרָה", "homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return)", "ha-hachzara"),
    ("e3", "מִמַּרְאוֹת", "homograph: mi-mar'ot (from mirrors) vs mer'ot", "mi-mar'ot"),
    ("e3", "בְּהָאבְּל", "name (Hubble); the bare word reads ha-evel (the mourning) or aval (but)", "be-habl"),
    ("e3", "וֶב", "name (Webb)", "veb"),
    ("e4", "קַסֶגְרֶן", "name (Cassegrain)", "kasegren"),
    ("e4", "הַמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ha-mar'a"),
    ("e4", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("e4", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("e4", "בַּמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ba-mar'a"),
    ("e5", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("e6", "בַּפֶּתַח", "homograph: petach (an opening) vs patach (opened)", "ba-petach"),
    ("f1", "נֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "nekev"),
    ("f1", "בְּהַחְזָרָה", "homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return)", "be-hachzara"),
    ("f2", "סְנֶל", "name (Snell)", "snel"),
    ("f2", "קֶרֶן", "homograph: keren (a ray) vs karan (radiated)", "keren"),
    ("f2", "לָאֲנָךְ", "technical term: anakh (the normal, a plumb line)", "la-anakh"),
    ("f2", "וּמְקַדֵּם", "homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem", "u-mekadem"),
    ("f2", "נְפִיצָה", "rare technical term: nefitsa (dispersion)", "nefitsa"),
    ("f3", "מִמַּרְאוֹת", "homograph: mi-mar'ot (from mirrors) vs mer'ot", "mi-mar'ot"),
    ("f3", "קַסֶגְרֶן", "name (Cassegrain)", "kasegren"),
    ("f4", "מְסַפֵּר", "homograph: mesaper (tells) vs mispar (a number)", "mesaper"),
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
