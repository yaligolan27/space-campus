"""Apollo chapter 8, topic 1 summary video, "Waves, light and the spectrum" (2026-12-22): the narration, one row per
change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/t1.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a technical term, a
           loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Numbers follow topic 1 of the chapter (content/topic-01.html): a wave carries energy and no matter; its speed is
wavelength times frequency, so half the wavelength is twice the frequency, and amplitude is a separate knob; a rope
wave is transverse, sound is longitudinal; sunlight crosses 150 million km of vacuum; light is an electromagnetic wave
at 299,792 km/s (about 300,000): 8.3 minutes from the Sun, 1.7 thousandths of a second over 500 km; c = lambda x f: a
100 MHz radio station has a 3 m wave; the spectrum from radio to gamma has one speed in vacuum; the eye sees 400 to
700 nm; near infrared behaves like light, at about 10 micrometers every body at room temperature glows; light is
absorbed in photons, E = h x f: blue 2.76 eV, green 2.25, red 1.91, thermal infrared (10 micrometers) 0.124, 18 times
less than green; the wave and the photons are two descriptions of the same light (difference from the course book);
light meeting matter is reflected, transmitted, absorbed or scattered; a leaf reflects 12% of green and about half of
the near infrared; a red car under green lamps looks almost black.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic one in brief: what actually travels from the car to the satellite?",
         he="סיכום הנושא הראשון: מה בעצם מגיע מהמכונית אל הלוויין?",
         say="סיכום הנושא הראשון: מה בעצם מגיע מהמכונית אֶל הלוויין?",
         hold=0.3),
    # ---- A · A wave: a disturbance that travels
    dict(id="a1", en="No matter passes from the car to the satellite. Light does. To understand light, start with a rope.",
         he="שום חומר לא עובר מהמכונית אל הלוויין. עובר אור. וכדי להבין אור, מתחילים מחבל.",
         say="שום חומר לא עובר מהמכונית אֶל הלוויין. עובר אור. וכדי להבין אור, מתחילים מֵחֶבֶל.",
         cues=dict(en=["matter", "Light", "rope"], he=["חומר", "אור", "מחבל"])),
    dict(id="a2", en="Shake one end, and crests run along the rope. But each point only moves up and down in place.",
         he="מנענעים את הקצה, ולאורך החבל רצות פסגות. אבל כל נקודה בו רק עולה ויורדת במקומה.",
         say="מנענעים את הקצה, ולאורך הַחֶבֶל רצות פסגות. אבל כל נקודה בו רק עוֹלָה ויורדת במקומה.",
         cues=dict(en=["crests", "point"], he=["פסגות", "נקודה"])),
    dict(id="a3", en="That is a wave: a disturbance that travels and carries energy, but no matter.",
         he="זה גל: הפרעה שמתקדמת ומעבירה אנרגיה, בלי להעביר חומר.",
         cues=dict(en=["wave", "energy"], he=["גל", "אנרגיה"])),
    dict(id="a4", en="Amplitude is the height of a crest. Wavelength, lambda, is the distance between crests. Frequency is how many crests pass each second.",
         he="משרעת היא גובה הפסגה. אורך גל, למדא, הוא המרחק בין שתי פסגות. תדירות היא מספר הפסגות שעוברות בשנייה.",
         say="מִשְׂרַעַת היא גּוֹבַהּ הפסגה. אורך גל, לַמְדָּא, הוא המרחק בין שתי פסגות. תדירות היא מִסְפַּר הפסגות שעוברות בשנייה.",
         cues=dict(en=["Amplitude", "Wavelength", "Frequency"], he=["משרעת", "אורך", "תדירות"])),
    dict(id="a5", en="And phase is where in its cycle a point is.",
         he="ומופע הוא השלב במחזור שבו נמצאת נקודה.",
         cues=dict(en=["phase"], he=["ומופע"])),
    dict(id="a6", en="In one period the wave advances one wavelength. So its speed is wavelength times frequency.",
         he="בזמן מחזור אחד הגל מתקדם אורך גל אחד. לכן המהירות שלו היא אורך הגל כפול התדירות.",
         cues=dict(en=["period", "speed"], he=["מחזור", "המהירות"])),
    dict(id="a7", en="Halve the wavelength, and the frequency doubles. Raise the amplitude, and nothing moves: a stronger wave is not a faster wave.",
         he="מקצרים את אורך הגל לחצי, והתדירות מוכפלת. מגדילים את המשרעת, והתדירות לא זזה: גל חזק יותר אינו גל מהיר יותר.",
         say="מקצרים את אורך הגל לחצי, והתדירות מוכפלת. מגדילים את הַמִּשְׂרַעַת, והתדירות לא זזה: גל חזק יותר אינו גל מהיר יותר.",
         cues=dict(en=["Halve", "amplitude", "stronger"], he=["מקצרים", "המשרעת", "חזק"]), hold=0.4),
    dict(id="a8", en="On a rope the disturbance is across the direction of travel: a transverse wave. In sound it is along it: a longitudinal wave.",
         he="בחבל ההפרעה ניצבת לכיוון ההתקדמות: זה גל רוחבי. בקול היא לאורך הכיוון: גל אורכי.",
         say="בַּחֶבֶל ההפרעה ניצבת לכיוון ההתקדמות: זה גל רוֹחְבִּי. בקול היא לאורך הכיוון: גל אוֹרְכִּי.",
         cues=dict(en=["transverse", "longitudinal"], he=["רוחבי", "אורכי"]), hold=0.4),
    # ---- B · Light: an electromagnetic wave
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A rope wave needs a rope, and sound needs air. But sunlight crosses a hundred fifty million kilometers of vacuum. What is waving?",
         he="גל בחבל צריך חבל, וקול צריך אוויר. אבל אור השמש חוצה 150 מיליון ק״מ של ריק. מה מתנודד בו?",
         say="גל בַּחֶבֶל צריך חֶבֶל, וקול צריך אוויר. אבל אור השמש חוֹצֶה מאה וחמישים מיליון קילומטר של רִיק. מה מתנודד בו?",
         cues=dict(en=["rope", "air", "vacuum"], he=["חבל", "אוויר", "ריק"])),
    dict(id="b2", en="An electric field and a magnetic field, feeding each other as they go. That is an electromagnetic wave, and it is transverse too.",
         he="שדה חשמלי ושדה מגנטי, שמזינים זה את זה ומתקדמים יחד. זה גל אלקטרומגנטי, וגם הוא גל רוחבי.",
         say="שדה חשמלי ושדה מגנטי, שמזינים זה את זה ומתקדמים יחד. זה גל אֶלֶקְטְרוֹמַגְנֶטִי, וגם הוא גל רוֹחְבִּי.",
         cues=dict(en=["electric", "magnetic", "electromagnetic"], he=["חשמלי", "מגנטי", "אלקטרומגנטי"])),
    dict(id="b3", en="In vacuum it covers about three hundred thousand kilometers a second. From the car to the satellite: one point seven thousandths of a second.",
         he="בריק הוא נע כ-300,000 ק״מ בשנייה. מהמכונית אל הלוויין: 1.7 אלפיות שנייה.",
         say="בָּרִיק הוא נָע כשלוש מאות אלף קילומטר בשנייה. מהמכונית אֶל הלוויין: אחת נקודה שבע אלפיות שנייה.",
         cues=dict(en=["three", "car"], he=["כשלוש", "מהמכונית"])),
    dict(id="b4", en="The rope's rule holds here too: the speed of light equals wavelength times frequency.",
         he="והקשר מהחבל נכון גם כאן: מהירות האור שווה לאורך הגל כפול התדירות.",
         say="והקשר מֵהַחֶבֶל נכון גם כאן: מהירות האור שווה לאורך הגל כפול התדירות.",
         cues=dict(en=["speed", "wavelength", "frequency"], he=["מהירות", "לאורך", "התדירות"])),
    dict(id="b5", en="For example, a radio station sends a hundred million oscillations a second. Three hundred million meters a second, divided by a hundred million: a three-meter wave.",
         he="דוגמה: תחנת רדיו משדרת 100 מיליון תנודות בשנייה. 300 מיליון מטר בשנייה חלקי 100 מיליון: אורך הגל 3 מטר.",
         say="דוגמה: תחנת רדיו משדרת מאה מיליון תנודות בשנייה. שלוש מאות מיליון מטר בשנייה חֶלְקֵי מאה מיליון: אורך הגל שלושה מטר.",
         cues=dict(en=["hundred", "divided", "three-meter"], he=["מאה", "חלקי", "שלושה"]), hold=0.4),
    # ---- C · The electromagnetic spectrum
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Visible light is one narrow band of a wide family: the electromagnetic spectrum.",
         he="אור נראה הוא רק פס צר אחד ממשפחה רחבה: הספקטרום האלקטרומגנטי.",
         say="אור נִרְאֶה הוא רק פַּס צר אחד ממשפחה רחבה: הַסְּפֶּקְטְרוּם הָאֶלֶקְטְרוֹמַגְנֶטִי.",
         cues=dict(en=["band", "spectrum"], he=["פס", "הספקטרום"])),
    dict(id="c2", en="From long waves to short: radio, microwave, infrared, visible light, ultraviolet, X-rays and gamma rays.",
         he="מהגל הארוך לקצר: רדיו, מיקרוגל, אינפרה-אדום, אור נראה, אולטרה-סגול, קרני X וקרני גמא.",
         say="מהגל הארוך לקצר: רדיו, מיקרוגל, אִינְפְרָה-אָדוֹם, אור נִרְאֶה, אוּלְטְרָה-סָגוֹל, קרני אִיקְס וקרני גַּמָּא.",
         cues=dict(en=["radio", "microwave", "infrared", "visible", "ultraviolet", "X-rays", "gamma"],
                   he=["רדיו", "מיקרוגל", "אינפרה-אדום", "נראה", "אולטרה-סגול", "איקס", "גמא"])),
    dict(id="c3", en="Radio waves are not slower than light, and X-rays are not faster. All share one speed in vacuum, and differ only in wavelength.",
         he="גלי רדיו אינם איטיים מאור, וקרני X אינן מהירות ממנו. לכולם מהירות אחת בריק, והם נבדלים רק באורך הגל.",
         say="גלי רדיו אינם איטיים מאור, וקרני אִיקְס אינן מהירות ממנו. לכולם מהירות אחת בָּרִיק, והם נבדלים רק באורך הגל.",
         cues=dict(en=["slower", "one", "wavelength"], he=["איטיים", "אחת", "באורך"])),
    dict(id="c4", en="The eye sees only four hundred to seven hundred nanometers.",
         he="העין רואה מכל זה רק בין 400 ל-700 ננומטר.",
         say="העין רואה מכל זה רק בין ארבע מאות לשבע מאות ננומטר.",
         cues=dict(en=["eye"], he=["העין"])),
    dict(id="c5", en="Just past red comes the infrared. Its near part behaves like light: the Sun shines in it, and materials reflect it.",
         he="מיד אחרי האדום בא האינפרה-אדום. החלק הקרוב מתנהג כמו אור: השמש מאירה בו, והחומרים מחזירים אותו.",
         say="מיד אחרי האדום בא הָאִינְפְרָה-אָדוֹם. החלק הקרוב מתנהג כמו אור: השמש מאירה בו, והחומרים מחזירים אותו.",
         cues=dict(en=["infrared", "near"], he=["האינפרה-אדום", "הקרוב"])),
    dict(id="c6", en="In the far part, around ten micrometers, every body at room temperature glows on its own.",
         he="בחלק הרחוק, סביב 10 מיקרומטר, כל גוף בטמפרטורת החדר זורח בעצמו.",
         say="בחלק הרחוק, סביב עשרה מיקרומטר, כל גוף בטמפרטורת החדר זורח בעצמו.",
         cues=dict(en=["ten", "glows"], he=["עשרה", "זורח"]), hold=0.4),
    # ---- D · A wave and also particles: the photon
    dict(id="T3", dur=0.6),
    dict(id="d1", en="One more thing: light is absorbed in portions, called photons. That is why a dim-light photo comes out grainy, and why a camera's detector counts portions.",
         he="ועוד דבר: האור נבלע במנות, והן נקראות פוטונים. לכן תמונה באור חלש יוצאת גרעינית, וגלאי של מצלמה סופר מנות.",
         say="ועוד דבר: האור נבלע בְּמָנוֹת, והן נקראות פוֹטוֹנִים. לכן תמונה באור חלש יוצאת גרעינית, וְגַלַּאי של מצלמה סוֹפֵר מָנוֹת.",
         cues=dict(en=["portions", "photons", "grainy", "counts"], he=["במנות", "פוטונים", "גרעינית", "סופר"])),
    dict(id="d2", en="A photon's energy equals Planck's constant times the frequency.",
         he="אנרגיית הפוטון שווה לקבוע פלאנק כפול התדירות.",
         say="אנרגיית הַפוֹטוֹן שווה לקבוע פְּלַאנְק כפול התדירות.",
         cues=dict(en=["energy", "Planck's", "frequency"], he=["אנרגיית", "פלאנק", "התדירות"])),
    dict(id="d3", en="Higher frequency, stronger photon: blue carries more than red. And a thermal-infrared photon carries eighteen times less than a green one.",
         he="תדירות גבוהה יותר, פוטון חזק יותר: כחול נושא יותר מאדום. ופוטון אינפרה-אדום תרמי נושא פי 18 פחות מפוטון ירוק.",
         say="תדירות גבוהה יותר, פוֹטוֹן חזק יותר: כחול נושא יותר מאדום. וּפוֹטוֹן אִינְפְרָה-אָדוֹם תרמי נושא פי שמונה עשר פחות מִפוֹטוֹן ירוק.",
         cues=dict(en=["blue", "thermal-infrared", "eighteen"], he=["כחול", "אינפרה-אדום", "שמונה"])),
    dict(id="d4", en="So bright light is not energetic light. Bright red light is many photons, each one weak. Sunburn takes ultraviolet photons.",
         he="לכן אור חזק אינו אור אנרגטי. אור אדום חזק הוא הרבה פוטונים, וכל אחד מהם חלש. כוויית שמש נגרמת מפוטונים של אולטרה-סגול.",
         say="לכן אור חזק אינו אור אנרגטי. אור אדום חזק הוא הרבה פוֹטוֹנִים, וכל אחד מהם חלש. כְּוִויַּית שמש נגרמת מִפוֹטוֹנִים של אוּלְטְרָה-סָגוֹל.",
         cues=dict(en=["red", "Sunburn"], he=["אדום", "כוויית"])),
    dict(id="d5", en="And a photon is not a particle riding the wave. Wave and photons are two descriptions of the same light.",
         he="והפוטון אינו חלקיק שרוכב על הגל. הגל והפוטונים הם שני תיאורים של אותו אור.",
         say="וְהַפוֹטוֹן אינו חלקיק שרוכב על הגל. הגל וְהַפוֹטוֹנִים הם שְׁנֵי תיאורים של אותו אור.",
         cues=dict(en=["riding", "two"], he=["שרוכב", "שני"]), hold=0.4),
    # ---- E · Light meets matter
    dict(id="T4", dur=0.6),
    dict(id="e1", en="What happens when light meets matter? It is reflected, transmitted or absorbed. And small particles scatter it in all directions.",
         he="מה קורה לאור שפוגש חומר? הוא מוחזר, עובר דרכו או נבלע. וחלקיקים קטנים מפזרים אותו לכל הכיוונים.",
         cues=dict(en=["reflected", "transmitted", "absorbed", "scatter"], he=["מוחזר", "עובר", "נבלע", "מפזרים"])),
    dict(id="e2", en="The split depends on the material, and on the wavelength. A leaf reflects only twelve percent of green light, but about half of the near infrared.",
         he="החלוקה תלויה בחומר, וגם באורך הגל. עלה מחזיר רק 12% מהאור הירוק, אבל כמחצית מהאינפרה-אדום הקרוב.",
         say="החלוקה תלויה בחומר, וגם באורך הגל. עָלֶה מחזיר רק שנים עשר אחוזים מהאור הירוק, אבל כמחצית מֵהָאִינְפְרָה-אָדוֹם הקרוב.",
         cues=dict(en=["wavelength", "twelve", "half"], he=["באורך", "שנים", "כמחצית"])),
    dict(id="e3", en="An object's color is what it reflects of the light falling on it. A red car under green lamps looks almost black.",
         he="הצבע של עצם הוא מה שהוא מחזיר מהאור שמאיר אותו. מכונית אדומה בחניון שמואר רק בנורות ירוקות נראית כמעט שחורה.",
         cues=dict(en=["color", "red", "black"], he=["הצבע", "אדומה", "שחורה"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: a wave travels without carrying matter, and its speed is wavelength times frequency.",
         he="שלושה דברים לקחת מהנושא. אחד: גל מתקדם בלי להעביר חומר, והמהירות שלו היא אורך הגל כפול התדירות.",
         cues=dict(en=["One", "speed"], he=["אחד", "והמהירות"])),
    dict(id="f2", en="Two: light is an electromagnetic wave. The whole spectrum shares one speed in vacuum, and a photon's energy grows with frequency.",
         he="שניים: אור הוא גל אלקטרומגנטי. כל הספקטרום נע בריק באותה מהירות, ואנרגיית הפוטון גדלה עם התדירות.",
         say="שניים: אור הוא גל אֶלֶקְטְרוֹמַגְנֶטִי. כל הַסְּפֶּקְטְרוּם נָע בָּרִיק באותה מהירות, ואנרגיית הַפוֹטוֹן גְּדֵלָה עם התדירות.",
         cues=dict(en=["Two", "photon's"], he=["שניים", "הפוטון"])),
    dict(id="f3", en="Three: light meeting matter is reflected, transmitted, absorbed or scattered, depending on the material and the wavelength.",
         he="שלושה: אור שפוגש חומר מוחזר, עובר, נבלע או מתפזר, לפי החומר ולפי אורך הגל.",
         cues=dict(en=["Three"], he=["שלושה"]), hold=0.5),
    dict(id="f4", en="Light leaves the car in all directions, and only a tiny part reaches the satellite. How do you turn it into a sharp image?",
         he="האור מוחזר מהמכונית לכל הכיוונים, ורק חלק זעיר ממנו פוגע בלוויין. איך הופכים אותו לתמונה חדה?",
         cues=dict(en=["directions", "tiny", "sharp"], he=["הכיוונים", "זעיר", "חדה"])),
    dict(id="f5", en="Next: a pinhole, a lens and a mirror.",
         he="בנושא הבא: נקב, עדשה ומראה.",
         say="בנושא הבא: נֶקֶב, עדשה וּמַרְאָה.",
         cues=dict(en=["pinhole", "lens", "mirror"], he=["נקב", "עדשה", "ומראה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"],
           "E": ["e1", "e2", "e3", "f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("a1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("a1", "מֵחֶבֶל", "homograph: me-chevel (from a rope) vs mechabel (a saboteur)", "me-chevel"),
    ("a2", "הַחֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "ha-chevel"),
    ("a2", "עוֹלָה", "gender homograph: ola (rises, feminine) vs ole", "ola"),
    ("a4", "מִשְׂרַעַת", "rare technical term: misra'at (amplitude)", "misra'at"),
    ("a4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("a4", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("a4", "מִסְפַּר", "homograph: mispar (the number of, construct) vs mesaper (tells)", "mispar"),
    ("a7", "הַמִּשְׂרַעַת", "rare technical term: misra'at (amplitude)", "ha-misra'at"),
    ("a8", "בַּחֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "ba-chevel"),
    ("a8", "רוֹחְבִּי", "technical term: rochbi (transverse); can be read rechavi", "rochbi"),
    ("a8", "אוֹרְכִּי", "technical term: orki (longitudinal); can be read orkhei", "orki"),
    ("b1", "בַּחֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "ba-chevel"),
    ("b1", "חֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "chevel"),
    ("b1", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("b1", "רִיק", "homograph: rik (vacuum) vs reik (empty)", "rik"),
    ("b2", "אֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "elektro-magneti"),
    ("b2", "רוֹחְבִּי", "technical term: rochbi (transverse); can be read rechavi", "rochbi"),
    ("b3", "בָּרִיק", "homograph: ba-rik (in vacuum) vs barik / be-reik", "ba-rik"),
    ("b3", "נָע", "homograph: na (moves) vs no'a / ne'a", "na"),
    ("b3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("b4", "מֵהַחֶבֶל", "homograph: chevel (a rope) vs chaval (a pity)", "me-ha-chevel"),
    ("b5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c1", "נִרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("c1", "פַּס", "homograph: pas (a band, a strip) vs pes", "pas"),
    ("c1", "הַסְּפֶּקְטְרוּם", "loanword (the spectrum)", "ha-spektrum"),
    ("c1", "הָאֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "ha-elektro-magneti"),
    ("c2", "אִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "infra-adom"),
    ("c2", "נִרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("c2", "אוּלְטְרָה-סָגוֹל", "loanword compound (ultraviolet)", "ultra-sagol"),
    ("c2", "אִיקְס", "the letter X as it is said", "iks"),
    ("c2", "גַּמָּא", "Greek letter gamma", "gama"),
    ("c3", "אִיקְס", "the letter X as it is said", "iks"),
    ("c3", "בָּרִיק", "homograph: ba-rik (in vacuum) vs barik / be-reik", "ba-rik"),
    ("c5", "הָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ha-infra-adom"),
    ("d1", "בְּמָנוֹת", "homograph: manot (portions) vs minut / monot", "be-manot"),
    ("d1", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("d1", "וְגַלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "ve-galai"),
    ("d1", "סוֹפֵר", "homograph: sofer (counts) vs super / safar (counted)", "sofer"),
    ("d1", "מָנוֹת", "homograph: manot (portions) vs minut / monot", "manot"),
    ("d2", "הַפוֹטוֹן", "loanword (photon), with f", "ha-foton"),
    ("d2", "פְּלַאנְק", "name (Planck)", "plank"),
    ("d3", "פוֹטוֹן", "loanword (photon), with f", "foton"),
    ("d3", "וּפוֹטוֹן", "loanword (photon), with f", "u-foton"),
    ("d3", "אִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "infra-adom"),
    ("d3", "מִפוֹטוֹן", "loanword (photon), with f", "mi-foton"),
    ("d4", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("d4", "כְּוִויַּית", "construct state: kviyat (a burn of)", "kviyat"),
    ("d4", "מִפוֹטוֹנִים", "loanword (photons), with f", "mi-fotonim"),
    ("d4", "אוּלְטְרָה-סָגוֹל", "loanword compound (ultraviolet)", "ultra-sagol"),
    ("d5", "וְהַפוֹטוֹן", "loanword (photon), with f", "ve-ha-foton"),
    ("d5", "וְהַפוֹטוֹנִים", "loanword (photons), with f", "ve-ha-fotonim"),
    ("d5", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("e2", "עָלֶה", "homograph: ale (a leaf) vs ala (went up) / ole", "ale"),
    ("e2", "מֵהָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "me-ha-infra-adom"),
    ("f2", "אֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "elektro-magneti"),
    ("f2", "הַסְּפֶּקְטְרוּם", "loanword (the spectrum)", "ha-spektrum"),
    ("f2", "נָע", "homograph: na (moves) vs no'a / ne'a", "na"),
    ("f2", "בָּרִיק", "homograph: ba-rik (in vacuum) vs barik / be-reik", "ba-rik"),
    ("f2", "הַפוֹטוֹן", "loanword (photon), with f", "ha-foton"),
    ("f2", "גְּדֵלָה", "homograph: gdela (grows, feminine) vs gadla (grew)", "gdela"),
    ("f5", "נֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "nekev"),
    ("f5", "וּמַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "u-mar'a"),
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
