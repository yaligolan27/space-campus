"""Apollo chapter 4, topic 3 summary video, "Highly elliptical orbits" (2026-12-09): the narration, one row per change on
screen.

Single source of truth for build_timeline.py (run it with --video ch04_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/04-orbit-types/videos/t3.script.md). Row format as in ch01_t4_script.py
(two versions, English and Hebrew, with Hebrew captions in both; the English version is recorded first):
  en       the English narration, word for word as the voice reads it (numbers and units in words); it is never shown
  he       the Hebrew narration, which is also the caption in both versions
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so they agree in gender),
           acronyms in Hebrew letters, and niqqud on every word in MARKED (a homograph, a technical term, a rare form)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages (cue k is the same picture change); turned into indices below, counted in
           the text the voice reads (en, or say for Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized Hebrew
word and its reading.
Numbers follow topic 3 of the chapter (GM = 398,600.4418 km^3/s^2): a period of almost 12 hours (half a sidereal day,
a = 26,562 km), 24 half-hour dots; at eccentricity 0.737 the far half holds 18 dots and the near half 6: almost 9 of
12 hours; 10 km/s at perigee, 1.5 km/s at apogee; Molniya: perigee 500 to 1,000 km over the south, apogee about
39,700 km (said as "almost 40,000 km"; the perigee's numbers are on screen only), the dots bunch above latitude 63, three satellites 8 hours apart; critical
inclination 63.4 degrees; at 50 degrees the ellipse turns 63 degrees a year (apogee over the equator after a year and
a half, in the south after three years); four crossings of the radiation belts a day; Tundra: one sidereal day,
about 16 hours a day in the northern loop; QZSS: about 8 hours almost overhead from Tokyo.
"""

ROWS = [
    # ---- S · Title; A · To linger instead of standing: equal areas
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the third topic: how do you serve the far north?",
         he="סיכום קצר של הנושא השלישי: איך משרתים את הצפון הרחוק?", hold=0.3),
    dict(id="a1", en="You can't make a satellite stand still above the north. But you can make it linger there.",
         he="אי אפשר להעמיד לוויין מעל הצפון. אבל אפשר לגרום לו להתעכב שם.",
         say="אי אפשר להעמיד לוויין מעל הצפון. אבל אפשר לגרום לו להתעכב שָׁם.",
         cues=dict(en=["north", "linger"], he=["הצפון", "להתעכב"])),
    dict(id="a2", en="Kepler's second law: equal areas in equal times. Close to the Earth the satellite is fast, and far from it, slow.",
         he="החוק השני של קפלר: שטחים שווים בזמנים שווים. קרוב לכדור הארץ הלוויין מהיר, ורחוק ממנו איטי.",
         say="החוק השני של קֶפְּלֶר: שטחים שווים בזמנים שווים. קרוב לכדור הארץ הלוויין מהיר, ורחוק ממנו איטי.",
         cues=dict(en=["areas", "fast", "slow"], he=["שטחים", "מהיר", "איטי"])),
    dict(id="a3", en="On a circular orbit of almost twelve hours, mark the satellite's place every half hour: twelve dots in each half.",
         he="במסלול מעגלי של כמעט 12 שעות נסמן את מקום הלוויין כל חצי שעה: 12 נקודות בכל חצי.",
         say="במסלול מעגלי של כמעט שתים עשרה שעות נסמן את מקום הלוויין כל חצי שעה: שתים עשרה נקודות בכל חצי.",
         cues=dict(en=["circular", "mark", "dots"], he=["מעגלי", "נסמן", "נקודות"]), hold=0.3),
    dict(id="a4", en="Stretch the circle into an ellipse, without changing the period. The dots drift to the far half: eighteen there, and only six in the near one.",
         he="מותחים את המעגל לאליפסה, בלי לשנות את זמן המחזור. הנקודות נודדות אל החצי הרחוק: 18 שם, ורק 6 בקרוב.",
         say="מותחים את המעגל לְאֶלִיפְּסָה, בלי לשנות את זמן המחזור. הנקודות נודדות אֶל החצי הרחוק: שמונה עשרה שָׁם, ורק שש בקרוב.",
         cues=dict(en=["Stretch", "drift", "eighteen", "six"], he=["מותחים", "נודדות", "שמונה", "שש"]), hold=0.4),
    # ---- B · Dwell time, and the Molniya recipe
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The two halves are the same length, but the satellite spends almost nine hours out of twelve in the far half.",
         he="שני החצאים באותו אורך, אבל בחצי הרחוק הלוויין מבלה כמעט 9 שעות מתוך 12.",
         say="שְׁנֵי הַחֲצָאִים באותו אורך, אבל בחצי הרחוק הלוויין מְבַלֶּה כמעט תשע שעות מתוך שתים עשרה.",
         cues=dict(en=["length", "nine"], he=["אורך", "תשע"])),
    dict(id="b2", en="At perigee, the closest point, it sweeps by at ten kilometers per second. At apogee it crawls at one and a half.",
         he="בפריגיאה, הנקודה הקרובה, הוא חולף ב-10 ק״מ בשנייה. באפוגיאה הוא זוחל ב-1.5.",
         say="בַּפֶּרִיגֵיאָה, הנקודה הקרובה, הוא חולף בעשרה קילומטרים בשנייה. בָּאַפּוֹגֵיאָה הוא זוחל בקילומטר וחצי.",
         cues=dict(en=["perigee", "ten", "apogee", "one"], he=["בפריגיאה", "בעשרה", "באפוגיאה", "בקילומטר"])),
    dict(id="b3", en="The time a satellite stays over one region is called dwell time. A highly elliptical orbit gives a long dwell time near apogee.",
         he="לזמן שלוויין נשאר מעל אזור אחד קוראים זמן שהייה. מסלול אליפטי גבוה נותן זמן שהייה ארוך ליד האפוגיאה.",
         say="לזמן שלוויין נשאר מעל אזור אחד קוראים זמן שְׁהִיָּה. מסלול אֶלִיפְּטִי גבוה נותן זמן שְׁהִיָּה ארוך ליד הָאַפּוֹגֵיאָה.",
         cues=dict(en=["called", "elliptical", "long"], he=["קוראים", "אליפטי", "ארוך"]), hold=0.3),
    dict(id="b4", en="That's how a Molniya orbit is built: tilt the orbit and turn the ellipse, until its apogee is over the north.",
         he="כך בנוי מסלול מולניה: מטים את המסלול ומסובבים את האליפסה, עד שהאפוגיאה מעל הצפון.",
         say="כך בנוי מסלול מוֹלְנִיָה: מַטִּים את המסלול וּמְסוֹבְבִים את הָאֶלִיפְּסָה, עד שֶׁהָאַפּוֹגֵיאָה מעל הצפון.",
         cues=dict(en=["Molniya", "tilt", "turn", "north"], he=["מולניה", "מטים", "ומסובבים", "הצפון"])),
    dict(id="b5", en="The period: half a sidereal day. Two laps for every turn of the Earth, and the ground track repeats every day.",
         he="זמן המחזור: חצי יממה כוכבית. שתי הקפות בכל סיבוב של כדור הארץ, והעקבה חוזרת בכל יום.",
         say="זמן המחזור: חצי יממה כוכבית. שתי הַקָּפוֹת בכל סיבוב של כדור הארץ, וְהָעִקְבָה חוזרת בכל יום.",
         cues=dict(en=["half", "Two", "ground"], he=["חצי", "שתי", "והעקבה"]), hold=0.4),
    # ---- C · The Molniya orbit on the map
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The perigee is low, over the south. The apogee is at almost forty thousand kilometers, a little above geostationary altitude.",
         he="הפריגיאה נמוכה, מעל הדרום. האפוגיאה בגובה של כמעט 40,000 ק״מ, מעט מעל הגובה הגאוסטציונרי.",
         say="הַפֶּרִיגֵיאָה נמוכה, מעל הדרום. הָאַפּוֹגֵיאָה בגובה של כמעט ארבעים אלף קילומטר, מעט מעל הַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי.",
         cues=dict(en=["perigee", "apogee", "little"], he=["הפריגיאה", "האפוגיאה", "מעט"])),
    dict(id="c2", en="The satellite crosses the south quickly, climbs north, and almost stops above latitude sixty-three. And half a day later, again, above northern Canada.",
         he="הלוויין חוצה את הדרום במהירות, מטפס צפונה, וכמעט נעצר מעל קו רוחב 63. ואחרי חצי יממה, שוב, מעל צפון קנדה.",
         say="הלוויין חוֹצֶה את הדרום במהירות, מטפס צפונה, וכמעט נעצר מעל קו רוחב שישים ושלוש. ואחרי חצי יממה, שוב, מעל צפון קנדה.",
         cues=dict(en=["crosses", "climbs", "stops", "Canada"], he=["חוצה", "מטפס", "נעצר", "קנדה"])),
    dict(id="c3", en="But it doesn't stand still. After about eight hours it drops away: you need three satellites, and antennas that follow them.",
         he="אבל הוא לא עומד. אחרי כשמונה שעות הוא יורד: צריך שלושה לוויינים, ואנטנות שעוקבות אחריהם.",
         cues=dict(en=["drops", "three", "antennas"], he=["יורד", "שלושה", "ואנטנות"])),
    dict(id="c4", en="The uses: communications, television broadcasts, and today, weather imaging of the Arctic.",
         he="השימוש: תקשורת, שידורי טלוויזיה, וכיום צילום מזג האוויר באזור הארקטי.",
         say="השימוש: תקשורת, שידורי טלוויזיה, וכיום צילום מזג האוויר באזור הָאַרְקְטִי.",
         cues=dict(en=["communications", "television", "weather"], he=["תקשורת", "שידורי", "מזג"]), hold=0.4),
    # ---- D · Why 63.4 degrees: the critical inclination
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The designer chose the altitude and the shape. The inclination, sixty-three point four degrees, was chosen by physics.",
         he="את הגובה ואת הצורה בחר המתכנן. את הנטייה, 63.4°, בחרה הפיזיקה.",
         say="את הַגּוֹבַהּ ואת הצורה בחר המתכנן. את הנטייה, שישים ושלוש נקודה ארבע מעלות, בחרה הפיזיקה.",
         cues=dict(en=["inclination", "physics"], he=["הנטייה", "הפיזיקה"])),
    dict(id="d2", en="The Earth is slightly flattened at the poles, and that flattening slowly turns every ellipse within its plane.",
         he="כדור הארץ פחוס מעט בקטבים, והפחיסות מסובבת לאט כל אליפסה בתוך המישור.",
         say="כדור הארץ פָּחוּס מעט בַּקְּטָבִים, וְהַפְּחִיסוּת מְסוֹבֶבֶת לאט כל אֶלִיפְּסָה בתוך המישור.",
         cues=dict(en=["flattened", "turns"], he=["פחוס", "מסובבת"])),
    dict(id="d3", en="At an inclination of fifty degrees, the apogee reaches the equator after a year and a half, and after three years, the south.",
         he="בנטייה של 50° האפוגיאה מגיעה אחרי שנה וחצי אל קו המשווה, ואחרי שלוש שנים אל הדרום.",
         say="בנטייה של חמישים מעלות הָאַפּוֹגֵיאָה מגיעה אחרי שנה וחצי אֶל קו המשווה, ואחרי שלוש שנים אֶל הדרום.",
         cues=dict(en=["fifty", "half", "three"], he=["חמישים", "וחצי", "שלוש"])),
    dict(id="d4", en="Only at one inclination does the turning stop: the critical inclination. It depends neither on altitude nor on shape.",
         he="רק בנטייה אחת הסיבוב מתאפס: זו הנטייה הקריטית. היא לא תלויה בגובה ולא בצורה.",
         cues=dict(en=["stop", "critical", "depends"], he=["מתאפס", "הקריטית", "תלויה"]), hold=0.4),
    # ---- E · The price, and the family: Tundra and QZSS
    dict(id="T4", dur=0.6),
    dict(id="e1", en="And the price? A tracking antenna, an ever-changing distance, and four crossings of the radiation belts a day.",
         he="ומה המחיר? אנטנה שעוקבת, מרחק שמשתנה כל הזמן, וארבעה מעברים ביממה בחגורות הקרינה.",
         say="ומה המחיר? אנטנה שעוקבת, מרחק שֶׁמִּשְׁתַּנֶּה כל הזמן, וארבעה מעברים ביממה בחגורות הקרינה.",
         cues=dict(en=["tracking", "ever-changing", "four"], he=["אנטנה", "מרחק", "וארבעה"])),
    dict(id="e2", en="And to linger over just one region? Choose a period of a full sidereal day: the Tundra orbit.",
         he="ואם רוצים להתעכב מעל אזור אחד? בוחרים זמן מחזור של יממה כוכבית שלמה: מסלול טונדרה.",
         say="וְאִם רוצים להתעכב מעל אזור אחד? בוחרים זמן מחזור של יממה כוכבית שְׁלֵמָה: מסלול טוּנְדְרָה.",
         cues=dict(en=["one", "sidereal", "Tundra"], he=["אחד", "יממה", "טונדרה"])),
    dict(id="e3", en="The same critical inclination, and the track is an asymmetric figure eight: about sixteen hours a day in the northern loop.",
         he="אותה נטייה קריטית, והעקבה היא 8 לא סימטרי: כ-16 שעות ביממה הלוויין בלולאה הצפונית.",
         say="אותה נטייה קריטית, וְהָעִקְבָה היא שמונה לא סימטרי: כשש עשרה שעות ביממה הלוויין בַּלּוּלָאָה הצפונית.",
         cues=dict(en=["critical", "figure", "sixteen"], he=["קריטית", "שמונה", "כשש"])),
    dict(id="e4", en="Japan's QZSS draws a figure eight like that too. From Tokyo, a satellite stays almost straight overhead for about eight hours.",
         he="גם QZSS של יפן מציירת 8 כזה. מטוקיו לוויין נראה כמעט ישר מעל הראש, כשמונה שעות.",
         say="גם קְיוּ-זֶד-אֶס-אֶס של יַפָּן מציירת שמונה כזה. מִטּוֹקְיוֹ לוויין נִרְאֶה כמעט ישר מעל הראש, כשמונה שעות.",
         cues=dict(en=["Japan's", "draws", "Tokyo", "overhead"], he=["יפן", "מציירת", "מטוקיו", "הראש"]), hold=0.4),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="f2", en="A satellite in an elliptical orbit moves slowly when it's far away, so it spends most of its time near apogee.",
         he="לוויין במסלול אליפטי נע לאט כשהוא רחוק, ולכן מבלה את רוב זמנו ליד האפוגיאה.",
         say="לוויין במסלול אֶלִיפְּטִי נע לאט כשהוא רחוק, ולכן מְבַלֶּה את רוב זמנו ליד הָאַפּוֹגֵיאָה.",
         cues=dict(en=["slowly", "apogee"], he=["לאט", "האפוגיאה"])),
    dict(id="f3", en="The Molniya orbit: half a sidereal day, and an apogee over the north. The satellite lingers but doesn't stand still, so you need three.",
         he="מסלול מולניה: חצי יממה כוכבית, ואפוגיאה מעל הצפון. הלוויין מתעכב אבל לא עומד, ולכן צריך שלושה.",
         say="מסלול מוֹלְנִיָה: חצי יממה כוכבית, וְאַפּוֹגֵיאָה מעל הצפון. הלוויין מתעכב אבל לא עומד, ולכן צריך שלושה.",
         cues=dict(en=["Molniya", "lingers", "three"], he=["מולניה", "מתעכב", "שלושה"])),
    dict(id="f4", en="The critical inclination is sixty-three point four degrees: only there the ellipse doesn't turn, and the apogee stays in the north. Tundra and QZSS: the same idea, with a period of one day.",
         he="הנטייה הקריטית היא 63.4°: רק בה האליפסה לא מסתובבת, והאפוגיאה נשארת בצפון. טונדרה ו-QZSS: אותו רעיון, עם זמן מחזור של יממה.",
         say="הנטייה הקריטית היא שישים ושלוש נקודה ארבע מעלות: רק בה הָאֶלִיפְּסָה לא מסתובבת, וְהָאַפּוֹגֵיאָה נשארת בצפון. טוּנְדְרָה וּקְיוּ-זֶד-אֶס-אֶס: אותו רעיון, עם זמן מחזור של יממה.",
         cues=dict(en=["critical", "stays", "Tundra"], he=["הקריטית", "נשארת", "טונדרה"]), hold=0.4),
    dict(id="f5", en="From forty thousand kilometers you can't see details. Next, we go back down, to a low orbit that passes over the whole Earth, always in the same light.",
         he="מ-40,000 ק״מ לא רואים פרטים. בנושא הבא חוזרים למטה, אל מסלול נמוך שעובר מעל כל כדור הארץ, ותמיד באותו אור.",
         say="מארבעים אלף קילומטר לא רואים פרטים. בנושא הבא חוזרים למטה, אֶל מסלול נמוך שעובר מעל כל כדור הארץ, ותמיד באותו אור.",
         cues=dict(en=["details", "down", "light"], he=["פרטים", "למטה", "אור"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4", "f5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4"],
           "F": ["f1", "f2", "f3", "f4", "f5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a2", "קֶפְּלֶר", "name (Kepler)", "kepler"),
    ("a4", "לְאֶלִיפְּסָה", "loanword (ellipse)", "le-elipsa"),
    ("a4", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("a4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("b1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b1", "הַחֲצָאִים", "rare plural: chatsa'im (halves)", "ha-chatsa'im"),
    ("b1", "מְבַלֶּה", "gender homograph: mevale (he spends time) vs mevala", "mevale"),
    ("b2", "בַּפֶּרִיגֵיאָה", "technical loanword (perigee)", "ba-perige'a"),
    ("b2", "בָּאַפּוֹגֵיאָה", "technical loanword (apogee)", "ba-apoge'a"),
    ("b3", "שְׁהִיָּה", "dwell time (zman shehiya); must not sound like hash'haya (latency)", "shehiya"),
    ("b3", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("b3", "שְׁהִיָּה", "dwell time (zman shehiya); must not sound like hash'haya (latency)", "shehiya"),
    ("b3", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("b4", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("b4", "מַטִּים", "homograph: matim (tilt, verb) vs metim", "matim"),
    ("b4", "וּמְסוֹבְבִים", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "u-mesovevim"),
    ("b4", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("b4", "שֶׁהָאַפּוֹגֵיאָה", "technical loanword (apogee)", "she-ha-apoge'a"),
    ("b5", "הַקָּפוֹת", "plural of hakafa; the bare word can be read ha-kupot / ha-kafot", "hakafot"),
    ("b5", "וְהָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ve-ha-ikva"),
    ("c1", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("c1", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("c1", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("c1", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("c2", "חוֹצֶה", "gender homograph: chotse (he crosses) vs chotsa (she crosses)", "chotse"),
    ("c4", "הָאַרְקְטִי", "loanword (Arctic)", "ha-arkti"),
    ("d1", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d2", "פָּחוּס", "rare word (flattened)", "pachus"),
    ("d2", "בַּקְּטָבִים", "rare plural: ktavim (poles) of kotev", "ba-ktavim"),
    ("d2", "וְהַפְּחִיסוּת", "rare word: pkhisut (the Earth's flattening); can be read pachisot", "ve-ha-pkhisut"),
    ("d2", "מְסוֹבֶבֶת", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevet"),
    ("d2", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("d3", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("d3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("d3", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("e1", "שֶׁמִּשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "she-mishtane"),
    ("e2", "וְאִם", "homograph: ve-im (and if) vs ve-em (and a mother)", "ve-im"),
    ("e2", "שְׁלֵמָה", "homograph: shlema (whole, feminine) vs Shlomo (the name)", "shlema"),
    ("e2", "טוּנְדְרָה", "loanword (Tundra orbit)", "tundra"),
    ("e3", "וְהָעִקְבָה", "homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed)", "ve-ha-ikva"),
    ("e3", "בַּלּוּלָאָה", "rare word: lula'a (loop)", "ba-lula'a"),
    ("e4", "קְיוּ-זֶד-אֶס-אֶס", "QZSS spelled out letter by letter", "kyu zed es es"),
    ("e4", "יַפָּן", "name (Japan)", "yapan"),
    ("e4", "מִטּוֹקְיוֹ", "name (Tokyo)", "mi-tokyo"),
    ("e4", "נִרְאֶה", "homograph: nir'e (looks, is seen) vs nir'a (was seen)", "nir'e"),
    ("f2", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("f2", "מְבַלֶּה", "gender homograph: mevale (he spends time) vs mevala", "mevale"),
    ("f2", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("f3", "מוֹלְנִיָה", "Russian name (Molniya)", "molniya"),
    ("f3", "וְאַפּוֹגֵיאָה", "technical loanword (apogee)", "ve-apoge'a"),
    ("f4", "הָאֶלִיפְּסָה", "loanword (ellipse)", "ha-elipsa"),
    ("f4", "וְהָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ve-ha-apoge'a"),
    ("f4", "טוּנְדְרָה", "loanword (Tundra orbit)", "tundra"),
    ("f4", "וּקְיוּ-זֶד-אֶס-אֶס", "QZSS spelled out letter by letter", "u-kyu zed es es"),
    ("f5", "אֶל", "homograph: el (to) vs al (do not)", "el"),
]

def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang="he"):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    w = "".join(ch for ch in w if not "\u0591" <= ch <= "\u05c7")     # niqqud in say (see NIQQUD above) is not part of the cue word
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
