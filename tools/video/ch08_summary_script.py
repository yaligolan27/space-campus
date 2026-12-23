"""Apollo chapter 8 summary video, "The camera that sees a car" (2026-12-22): the narration, one row per change on
screen.

It closes the chapter: the whole chain in one pass, link by link in topic order, how each link is paid for in another,
what the chapter assumed and left out, the chapter product, and the bridge to chapter 9 (user rule, 2026-12-21: at
most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/summary.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), symbols and acronyms as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading. Nothing is recorded yet.
Numbers follow the chapter summary (content/summary.html) and the five topic videos; the video adds no new fact: the
one-line answer (enough light, a small enough angle, fast enough); light is an electromagnetic wave at about 300,000
km/s, also in vacuum, the eye sees 400 to 700 nm, and it comes in photons; a pinhole is sharp and dark, a lens bends
rays to a focus but splits colors and is heavy, a concave mirror brings every color to one focus and is supported from
behind, a Cassegrain folds a long focal length into a short tube; by day the camera collects reflected sunlight, in the
thermal infrared the ground's own heat, also at night; atmospheric windows; healthy vegetation reflects the near
infrared strongly and is red in false color; a car 1.8 m wide from 500 km spans 3.6 millionths of a radian, 80 times
less than the eye resolves; the spot of diffraction is 1.22 lambda / D, so a 30 cm detail needs a mirror of about a
meter; an 8 micrometer detector needs a focal length of about 13 m for 30 cm on the ground; the coarser of pixel and
diffraction limit decides; a 30 cm pixel has 42.5 microseconds per line (about 23,500 lines a second) and collects a few
hundred electrons; the noise is the square root of the count; half the pixel, 8 times less light; TDI, scan
compensation, a big mirror and a low orbit bring the light back; finer detail costs a bigger mirror or a lower orbit,
less light and a narrower strip: 10 to 15 km against 185 km (Landsat) and 290 km (Sentinel-2); 35,000 detectors times
23,500 lines a second is about 800 million pixels a second (chapters 12 and 13); the chapter's assumptions (order of
magnitude, photon noise only, perfect optics, no jitter, no atmospheric blur) and what it left out (image processing,
chapter 12; clouds over about two thirds of the Earth, radar, chapter 10); the product: a camera that counts cars, 40 cm
at most, a signal-to-noise ratio of at least 50, the lightest satellite; chapter 9: signals and RF communication, "how
do you turn information into a radio wave, and back?"
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="All of chapter eight as one chain: how do you photograph from five hundred kilometers up, and see a car?",
         he="כל הפרק השמיני כשרשרת אחת: איך מצלמים מגובה 500 ק״מ ורואים מכונית?",
         say="כל הפרק השמיני כשרשרת אחת: איך מצלמים מִגּוֹבַהּ חמש מאות קילומטר ורואים מכונית?",
         hold=0.3),
    # ---- A · The answer in one line
    dict(id="a1", en="The answer in one line: collect enough light, at a small enough angle, and fast enough.",
         he="התשובה בשורה אחת: אוספים מספיק אור, בזווית קטנה מספיק, ומהר מספיק.",
         cues=dict(en=["light", "angle", "fast"], he=["אור", "בזווית", "ומהר"])),
    dict(id="a2", en="The five topics are its links: from the car, through the mirror, to the number written in the pixel.",
         he="חמשת הנושאים הם החוליות של השרשרת: מהמכונית, דרך המראה, ועד המספר שנרשם בפיקסל.",
         say="חמשת הנושאים הם הַחוּלְיוֹת של השרשרת: מהמכונית, דרך הַמַּרְאָה, ועד הַמִּסְפָּר שנרשם בפיקסל.",
         cues=dict(en=["car", "mirror", "number"], he=["מהמכונית", "המראה", "המספר"]), hold=0.4),
    # ---- B · The chain, link by link
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Link one: what leaves the car is light, an electromagnetic wave at about three hundred thousand kilometers a second, even in vacuum. And it comes in portions, photons, that can be counted.",
         he="הראשונה: מהמכונית יוצא אור, גל אלקטרומגנטי שנע כ-300,000 ק״מ בשנייה, גם בריק. והוא מגיע במנות, פוטונים, שאפשר לספור.",
         say="הראשונה: מהמכונית יוצא אור, גל אֶלֶקְטְרוֹמַגְנֶטִי שֶׁנָּע כשלוש מאות אלף קילומטר בשנייה, גם בָּרִיק. והוא מגיע בְּמָנוֹת, פוֹטוֹנִים, שאפשר לספור.",
         cues=dict(en=["light", "three", "photons"], he=["אור", "כשלוש", "פוטונים"])),
    dict(id="b2", en="Link two: a pinhole is sharp but dark, and a lens splits colors and is heavy. So a satellite's telescope is built from mirrors, folded as a Cassegrain.",
         he="השנייה: נקב חד אבל חשוך, ועדשה מפרידה צבעים וכבדה. לכן טלסקופ של לוויין בנוי ממראות, מקופלות בתצורת קסגרן.",
         say="השנייה: נֶקֶב חד אבל חשוך, ועדשה מפרידה צבעים וּכְבֵדָה. לכן טלסקופ של לוויין בנוי מִמַּרְאוֹת, מקופלות בתצורת קַסֶגְרֶן.",
         cues=dict(en=["pinhole", "lens", "mirrors", "Cassegrain"], he=["נקב", "ועדשה", "ממראות", "קסגרן"]), hold=0.3),
    dict(id="b3", en="Link three: by day the camera sees reflected sunlight. In the thermal infrared, heat the ground itself emits, even at night.",
         he="השלישית: ביום המצלמה רואה אור שמש מוחזר. באינפרה-אדום התרמי, חום שהקרקע עצמה פולטת, גם בלילה.",
         say="השלישית: ביום המצלמה רואה אור שמש מוחזר. בָּאִינְפְרָה-אָדוֹם התרמי, חוֹם שהקרקע עצמה פולטת, גם בלילה.",
         cues=dict(en=["reflected", "heat", "night"], he=["מוחזר", "חום", "בלילה"])),
    dict(id="b4", en="The atmosphere leaves windows, and inside them every material has its own signature. Healthy vegetation reflects the near infrared strongly, so it's red in false color.",
         he="האטמוספרה משאירה חלונות, ובתוכם לכל חומר חתימה משלו. צמחייה בריאה מחזירה חזק אינפרה-אדום קרוב, ולכן היא אדומה בצבע כוזב.",
         say="האטמוספרה משאירה חלונות, ובתוכם לכל חומר חתימה משלו. צמחייה בריאה מחזירה חזק אִינְפְרָה-אָדוֹם קרוב, ולכן היא אדומה בצבע כּוֹזֵב.",
         cues=dict(en=["windows", "signature", "red"], he=["חלונות", "חתימה", "אדומה"]), hold=0.3),
    dict(id="b5", en="Link four, the heart of the question: a car one point eight meters wide, from five hundred kilometers, is three point six millionths of a radian. Eighty times less than the eye resolves.",
         he="הרביעית, לב השאלה: מכונית ברוחב 1.8 מטר, מגובה 500 ק״מ, היא 3.6 מיליוניות רדיאן. פי 80 פחות ממה שהעין מבחינה.",
         say="הרביעית, לב השאלה: מכונית ברוחב אחת נקודה שמונה מטר, מִגּוֹבַהּ חמש מאות קילומטר, היא שלוש נקודה שש מיליוניות רדיאן. פי שמונים פחות ממה שהעין מַבְחִינָה.",
         cues=dict(en=["car", "three", "Eighty"], he=["מכונית", "שלוש", "שמונים"])),
    dict(id="b6", en="Diffraction turns each point into a spot, one point two two lambda over D. So thirty centimeters needs a mirror about a meter wide, and zoom won't help.",
         he="העקיפה הופכת כל נקודה לכתם של 1.22 λ/D. לכן לפרט של 30 ס״מ צריך מראה של כמטר, וזום לא יעזור.",
         say="העקיפה הופכת כל נקודה לכתם של אחת נקודה עשרים ושתיים לַמְדָּא חֶלְקֵי דִּי. לכן לִפְרָט של שלושים סנטימטר צריך מַרְאָה של כמטר, וזום לא יעזור.",
         cues=dict(en=["spot", "meter", "zoom"], he=["לכתם", "כמטר", "וזום"])),
    dict(id="b7", en="For that, an eight-micrometer detector needs a focal length of about thirteen meters. And the coarser of the pixel and the diffraction limit decides what you really see.",
         he="בשביל זה, גלאי של 8 מיקרומטר צריך אורך מוקד של כ-13 מטר. והגס מבין הפיקסל וגבול העקיפה קובע מה באמת רואים.",
         say="בשביל זה, גַּלַּאי של שמונה מיקרומטר צריך אורך מוקד של כשלושה עשר מטר. וְהַגַּס מבין הפיקסל וגבול העקיפה קובע מה באמת רואים.",
         cues=dict(en=["eight-micrometer", "thirteen", "coarser"], he=["שמונה", "כשלושה", "והגס"]), hold=0.3),
    dict(id="b8", en="Link five: turn the light into numbers. A row of detectors scans as the satellite flies, and a thirty-centimeter pixel has only forty-two and a half microseconds per line.",
         he="החמישית: הופכים את האור למספרים. שורת גלאים סורקת תוך כדי טיסה, ולפיקסל של 30 ס״מ יש רק 42.5 מיקרו-שניות לשורה.",
         say="החמישית: הופכים את האור לְמִסְפָּרִים. שורת גַּלָּאִים סורקת תוך כדי טיסה, ולפיקסל של שלושים סנטימטר יש רק ארבעים ושתיים וחצי מיקרו-שניות לשורה.",
         cues=dict(en=["numbers", "row", "forty-two"], he=["למספרים", "שורת", "ארבעים"])),
    dict(id="b9", en="In that time it collects only a few hundred electrons, and the noise is the square root of the count. Half the pixel, eight times less light.",
         he="בזמן כזה הוא אוסף רק כמה מאות אלקטרונים, והרעש הוא שורש המספר. פיקסל קטן פי 2 מקבל פי 8 פחות אור.",
         say="בזמן כזה הוא אוסף רק כמה מאות אלקטרונים, והרעש הוא שורש הַמִּסְפָּר. פיקסל קטן פי שניים מקבל פי שמונה פחות אור.",
         cues=dict(en=["hundred", "root", "eight"], he=["מאות", "שורש", "שמונה"])),
    dict(id="b10", en="So you can't just shrink the pixel. TDI, scan compensation, a big mirror and a low orbit bring the light back.",
         he="לכן אי אפשר פשוט להקטין את הפיקסל. TDI, קיזוז, מראה גדולה ומסלול נמוך מחזירים את האור.",
         say="לכן אי אפשר פשוט להקטין את הפיקסל. טִי דִי אַאי, קיזוז, מַרְאָה גדולה ומסלול נמוך מחזירים את האור.",
         cues=dict(en=["shrink", "TDI", "back"], he=["להקטין", "טי", "מחזירים"]), hold=0.4),
    # ---- C · Every link is paid for in another
    dict(id="T2", dur=0.6),
    dict(id="c1", en="And every link is paid for in another. Finer detail needs a heavier mirror or a lower orbit, and gets less light in every pixel.",
         he="ועל כל חוליה משלמים בחוליה אחרת. פרט קטן יותר דורש מראה כבדה יותר או מסלול נמוך יותר, ומקבל פחות אור בכל פיקסל.",
         say="ועל כל חוּלְיָה משלמים בְּחוּלְיָה אַחֶרֶת. פְּרָט קטן יותר דורש מַרְאָה כְּבֵדָה יותר או מסלול נמוך יותר, ומקבל פחות אור בכל פיקסל.",
         cues=dict(en=["paid", "mirror", "light"], he=["משלמים", "מראה", "אור"])),
    dict(id="c2", en="And the camera covers a narrow strip: ten to fifteen kilometers for cameras that see cars, against a hundred eighty-five on Landsat and two hundred ninety on Sentinel Two.",
         he="והמצלמה מכסה פס צר: 10 עד 15 ק״מ במצלמות שרואות מכוניות, מול 185 ק״מ ב-Landsat ו-290 ב-Sentinel-2.",
         say="והמצלמה מכסה פַּס צר: עשרה עד חמישה עשר קילומטר במצלמות שרואות מכוניות, מול מאה שמונים וחמישה קילומטר בְּלַנְדְסַט ומאתיים ותשעים בְּסֶנְטִינֶל שתיים.",
         cues=dict(en=["strip", "ten", "Landsat"], he=["פס", "עשרה", "בלנדסט"])),
    dict(id="c3", en="So a camera that sees a car and a camera that maps a continent are two different cameras, and they complement each other.",
         he="לכן מצלמה שרואה מכונית ומצלמה שממפה יבשת הן שתי מצלמות שונות, שמשלימות זו את זו.",
         cues=dict(en=["car", "continent", "complement"], he=["מכונית", "יבשת", "שמשלימות"]), hold=0.4),
    dict(id="c4", en="And one price is still unpaid: about eight hundred million pixels for every second of imaging. How to shrink them and send them down is for chapters twelve and thirteen.",
         he="ויש מחיר שעוד לא שילמנו: כ-800 מיליון פיקסלים בכל שנייה של צילום. איך מקטינים אותם ומורידים לקרקע? בפרקים 12 ו-13.",
         say="ויש מחיר שעוד לא שילמנו: כשמונה מאות מיליון פיקסלים בכל שנייה של צילום. איך מקטינים אותם ומורידים לקרקע? בפרקים שתים עשרה ושלוש עשרה.",
         cues=dict(en=["price", "eight", "twelve"], he=["מחיר", "כשמונה", "שתים"]), hold=0.4),
    # ---- D · What we assumed, and what we left out
    dict(id="d1", en="We built all this from simple parts: photon noise only, perfect optics, no jitter and no blur. In reality the spot is bigger.",
         he="בנינו את כל זה מחלקים פשוטים: רק רעש פוטונים, אופטיקה מושלמת, בלי רעידות ובלי טשטוש. במציאות הכתם גדול יותר.",
         say="בנינו את כל זה מֵחֲלָקִים פשוטים: רק רעש פוֹטוֹנִים, אופטיקה מושלמת, בלי רעידות ובלי טשטוש. במציאות הכתם גדול יותר.",
         cues=dict(en=["simple", "optics", "bigger"], he=["פשוטים", "אופטיקה", "גדול"])),
    dict(id="d2", en="Left outside the chapter: image processing, in chapter twelve, and clouds, which cover about two thirds of the Earth. Radar sees through them, in chapter ten.",
         he="ומחוץ לפרק נשארו עיבוד התמונה, בפרק 12, ועננים, שמכסים כשני שלישים מכדור הארץ. דרכם רואים במכ״ם, בפרק 10.",
         say="ומחוץ לפרק נשארו עיבוד התמונה, בפרק שתים עשרה, ועננים, שמכסים כִּשְׁנֵי שלישים מכדור הארץ. דרכם רואים בְּמַכָּם, בפרק עשר.",
         cues=dict(en=["processing", "clouds", "Radar"], he=["עיבוד", "ועננים", "במכם"]), hold=0.5),
    # ---- E · Your turn: a camera that counts cars
    dict(id="T3", dur=0.6),
    dict(id="e1", en="Now it's your turn: a civilian company wants to count cars in parking lots, and asks you for a satellite camera.",
         he="ועכשיו תורכם: חברה אזרחית רוצה לספור מכוניות בחניונים, ומבקשת מכם מצלמה של לוויין.",
         say="ועכשיו תּוֹרְכֶם: חברה אזרחית רוצה לספור מכוניות בחניונים, ומבקשת מכם מצלמה של לוויין.",
         cues=dict(en=["turn", "count", "camera"], he=["תורכם", "לספור", "מצלמה"])),
    dict(id="e2", en="Three requirements: details of forty centimeters at most, a signal-to-noise ratio of at least fifty, and a satellite as light as possible.",
         he="שלוש דרישות: פרטים של 40 ס״מ לכל היותר, יחס אות לרעש של 50 לפחות, ולוויין קל ככל האפשר.",
         say="שלוש דרישות: פרטים של ארבעים סנטימטר לכל היותר, יחס אות לרעש של חמישים לפחות, ולוויין קל ככל האפשר.",
         cues=dict(en=["forty", "fifty", "light"], he=["ארבעים", "חמישים", "קל"])),
    dict(id="e3", en="Write a short proposal: what altitude, which mirror, which pixel and focal length, how many TDI stages, and what you give up.",
         he="כתבו הצעה קצרה: באיזה גובה, איזו מראה, איזה פיקסל ואורך מוקד, כמה שלבי TDI, ועל מה אתם מוותרים.",
         say="כִּתְבוּ הצעה קצרה: באיזה גּוֹבַהּ, איזו מַרְאָה, איזה פיקסל ואורך מוקד, כמה שלבי טִי דִי אַאי, ועל מה אתם מוותרים.",
         cues=dict(en=["altitude", "mirror", "TDI", "give"], he=["גובה", "מראה", "טי", "מוותרים"])),
    dict(id="e4", en="And try it first in the sandbox on the summary page.",
         he="ונסו אותה קודם בארגז החול שבדף הסיכום.",
         say="וְנַסּוּ אותה קודם בארגז החול שבדף הסיכום.",
         cues=dict(en=["sandbox"], he=["בארגז"]), hold=0.5),
    # ---- F · From pixels to a radio wave: chapter 9
    dict(id="T4", dur=0.6),
    dict(id="f1", en="One more thing. At the end of the chain the light became bits, and they must reach the ground on a radio wave.",
         he="ועוד דבר. בסוף השרשרת האור הפך לסיביות, ואותן צריך להוריד לקרקע על גל רדיו.",
         say="ועוד דבר. בסוף השרשרת האור הָפַךְ לסיביות, ואותן צריך להוריד לקרקע על גל רדיו.",
         cues=dict(en=["bits", "radio"], he=["לסיביות", "רדיו"])),
    dict(id="f2", en="So how do you turn information into a radio wave, and back? That's the next chapter: signals and RF communication.",
         he="אז איך הופכים מידע לגל רדיו, ובחזרה? זה הפרק הבא: אותות ותקשורת RF.",
         say="אז איך הופכים מידע לגל רדיו, ובחזרה? זה הפרק הבא: אותות ותקשורת אַר אֶף.",
         cues=dict(en=["information", "back", "next"], he=["מידע", "ובחזרה", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "b1", "b2", "b3", "b4"],
           "B": ["b5", "b6", "b7", "b8", "b9", "b10"],
           "C": ["c1", "c2", "c3", "c4", "d1", "d2"],
           "D": ["e1", "e2", "e3", "e4", "f1", "f2"]},
    "he": {"A": ["s1", "a1", "a2", "b1", "b2", "b3", "b4"],
           "B": ["b5", "b6", "b7", "b8", "b9", "b10"],
           "C": ["c1", "c2", "c3", "c4", "d1", "d2"],
           "D": ["e1", "e2", "e3", "e4", "f1", "f2"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("a2", "הַחוּלְיוֹת", "rare word: chulyot (links of a chain)", "ha-chulyot"),
    ("a2", "הַמַּרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "ha-mar'a"),
    ("a2", "הַמִּסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "ha-mispar"),
    ("b1", "אֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "elektro-magneti"),
    ("b1", "שֶׁנָּע", "homograph: na (moves) vs no'a / ne'a", "she-na"),
    ("b1", "בָּרִיק", "homograph: ba-rik (in vacuum) vs barik / be-reik", "ba-rik"),
    ("b1", "בְּמָנוֹת", "homograph: manot (portions) vs minut / monot", "be-manot"),
    ("b1", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("b2", "נֶקֶב", "homograph: nekev (a pinhole) vs nakav (he pierced, he named)", "nekev"),
    ("b2", "וּכְבֵדָה", "homograph: kveda (heavy, feminine) vs kvada (her liver) / kvuda (honor)", "u-khveda"),
    ("b2", "מִמַּרְאוֹת", "homograph: mi-mar'ot (from mirrors) vs mer'ot", "mi-mar'ot"),
    ("b2", "קַסֶגְרֶן", "name (Cassegrain)", "kasegren"),
    ("b3", "בָּאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ba-infra-adom"),
    ("b3", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("b4", "אִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "infra-adom"),
    ("b4", "כּוֹזֵב", "rare word: kozev (false)", "kozev"),
    ("b5", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("b5", "מַבְחִינָה", "homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of)", "mavchina"),
    ("b6", "לַמְדָּא", "Greek letter lambda", "lamda"),
    ("b6", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b6", "דִּי", "the letter D as it is said (the mirror's diameter); bare די is read dai (enough)", "di"),
    ("b6", "לִפְרָט", "homograph: li-prat (for a detail) vs lifrot (to itemize, to change money)", "li-prat"),
    ("b6", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("b7", "גַּלַּאי", "technical term: galai (a detector); can be read as the construct plural gal'ei", "galai"),
    ("b7", "וְהַגַּס", "homograph: gas (coarse) vs gaz (gas) / gas as a verb", "ve-ha-gas"),
    ("b8", "לְמִסְפָּרִים", "homograph: misparim (numbers) vs mesaprim (tell)", "le-misparim"),
    ("b8", "גַּלָּאִים", "technical term: gala'im (detectors)", "gala'im"),
    ("b9", "הַמִּסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "ha-mispar"),
    ("b10", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("c1", "חוּלְיָה", "rare word: chulya (a link of a chain)", "chulya"),
    ("c1", "בְּחוּלְיָה", "rare word: chulya (a link of a chain)", "be-chulya"),
    ("c1", "אַחֶרֶת", "homograph: acheret (another, feminine) vs acharet / achoret", "acheret"),
    ("c1", "פְּרָט", "homograph: prat (a detail) vs peret / parat", "prat"),
    ("c1", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("c1", "כְּבֵדָה", "homograph: kveda (heavy, feminine) vs kvada (her liver) / kvuda (honor)", "kveda"),
    ("c2", "פַּס", "homograph: pas (a band, a strip) vs pes", "pas"),
    ("c2", "בְּלַנְדְסַט", "name (Landsat)", "be-landsat"),
    ("c2", "בְּסֶנְטִינֶל", "name (Sentinel)", "be-sentinel"),
    ("d1", "מֵחֲלָקִים", "homograph: me-chalakim (from parts) vs mechalkim (divide)", "me-chalakim"),
    ("d1", "פוֹטוֹנִים", "loanword (photons), with f", "fotonim"),
    ("d2", "כִּשְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "ki-shnei"),
    ("d2", "בְּמַכָּם", "acronym read as a word: makam (radar)", "be-makam"),
    ("e1", "תּוֹרְכֶם", "rare form: torkhem (your turn)", "torkhem"),
    ("e3", "כִּתְבוּ", "homograph: kitvu (write!, imperative) vs katvu (they wrote)", "kitvu"),
    ("e3", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e3", "מַרְאָה", "homograph: mar'a (a mirror) vs mar'e (a sight, shows)", "mar'a"),
    ("e4", "וְנַסּוּ", "homograph: ve-nasu (and try!, imperative) vs ve-nasu (and they fled)", "ve-nasu"),
    ("f1", "הָפַךְ", "homograph: hafakh (became, turned) vs hefekh (the opposite)", "hafakh"),
    ("f2", "אַר", "the letter R as it is said (RF)", "ar"),
    ("f2", "אֶף", "the letter F as it is said (RF)", "ef"),
    ("b10", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
    ("e3", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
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
