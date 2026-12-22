"""Apollo chapter 3, topic 4 summary video, "Pass, silence and imaging run" (2026-12-09), English and Hebrew: the
narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch03_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/t4.script.md). Row format as in ch03_opening_script.py:
  en    the English narration, word for word what the voice reads: numbers as they are spoken, units spelled out. It is
        never shown: the caption is the Hebrew line in both versions
  he    the Hebrew narration, which is also the caption in both versions (digits and units as the chapter writes them)
  say   the Hebrew text sent to the voice when it differs from the caption: numbers in words, so that they agree in gender,
        and niqqud on every word that could be misread (see NIQQUD and MARKED below)
  dur   fixed duration of a row without narration
  hold  seconds of silence added after the row's voice, to let a picture land
  cues  words (or word indices) per language where the picture changes inside the row; turned into indices below, counted
        in the text the voice reads, each cue searched after the previous one (Hebrew cues are written without niqqud).
        en and he hold the same number of cues in the same order: cue k is the same picture change in both languages
TAKES lists, per language, which rows each narration take holds, in spoken order (the same grouping in both).
Storyboard for the producer: courses/apollo/chapters/03-ground-track-and-passes/videos/plan.md (its last section,
"English version", lists the English terms of the narration and the rows where the English differs in emphasis).
Numbers follow topic 4 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2, the station at 420 km, period 92.8 min):
the best pass above a minimum elevation of 5 degrees lasts 8.2 minutes, less than 9 percent of the lap; a zenith pass lasts
10.4 minutes from horizon to horizon; with the track 1,390 km from the station the maximum elevation is 10 degrees and
the satellite is still 8.3 minutes above the horizon, but never nearer than about 1,500 km (1,493), against 420 km in a
zenith pass; an imaging run at 420 km with up to 30 degrees off the nadir lasts a little more than a minute (68 s); the
track shifts about 23 degrees per lap, so two or three laps in a row cross the station's circle; over a station at
latitude 32: about five passes a day in two series, about 33 minutes of contact; a higher satellite gives more and longer
passes; a station at latitude 78 sees Sentinel-2 on every lap, 14 or 15 passes a day.
The English narration calls the imaging run the "imaging pass" and the station's communication range the "coverage
circle", the English terms of the chapter glossary.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fourth topic: when is there contact with the satellite, for how long, and how many times a day?",
         he="סיכום קצר של הנושא הרביעי: מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום?",
         hold=0.3),
    # ---- A · Pass and silence
    dict(id="a1", en="The part of the lap when the satellite is inside the station's coverage circle is called a pass. Only then can you send it commands and get data back.",
         he="החלק בהקפה שבו הלוויין נמצא בתחום התקשורת של התחנה נקרא חליפה. רק בה אפשר לשלוח אליו פקודות, ולקבל ממנו מידע.",
         say="הַחֵלֶק בַּהַקָּפָה שבו הלוויין נמצא בתחום התקשורת של התחנה נקרא חֲלִיפָה. רק בה אפשר לשלוח אליו פקודות, ולקבל ממנו מידע.",
         cues=dict(en=["inside", "pass", "commands", "data"], he=["בתחום", "חליפה", "פקודות", "מידע"])),
    dict(id="a2", en="The rest of the time is silence: the satellite is beyond the horizon, with no contact at all.",
         he="כל שאר הזמן הוא דממה: הלוויין נמצא מעבר לאופק, ואין איתו שום קשר.",
         say="כל שאר הזמן הוא דְּמָמָה: הלוויין נמצא מֵעֵבֶר לאופק, ואין איתו שום קשר.",
         cues=dict(en=["silence", "no"], he=["דממה", "ואין"])),
    dict(id="a3", en="Look at the ratio. For the space station, above an elevation of five degrees, the best pass lasts eight point two minutes, out of a lap of ninety-two point eight. Less than nine percent.",
         he="שימו לב ליחס. בתחנת החלל, מעל הגבהה של 5 מעלות, החליפה הטובה ביותר נמשכת 8.2 דקות, מתוך הקפה של 92.8. פחות מ-9 אחוזים.",
         say="שימו לב ליחס. בתחנת החלל, מעל הַגְבָּהָה של חמש מעלות, הַחֲלִיפָה הטובה ביותר נמשכת שמונה נקודה שתיים דקות, מתוך הַקָּפָה של תשעים ושתיים נקודה שמונה. פחות מתשעה אחוזים.",
         cues=dict(en=["eight", "ninety-two", "Less"], he=["שמונה", "תשעים", "פחות"])),
    dict(id="a4", en="During the silence, the satellite works alone, following commands sent to it in advance.",
         he="בזמן הדממה הלוויין פועל לבדו, לפי פקודות שנשלחו אליו מראש.",
         say="בזמן הַדְּמָמָה הלוויין פועל לבדו, לפי פקודות שנשלחו אליו מראש.",
         cues=dict(en=["alone"], he=["לבדו"]), hold=0.5),
    # ---- B · One pass: maximum elevation, duration, range
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Not all passes are alike. The difference is the track's distance from the station.",
         he="לא כל החליפות דומות. מה שמבדיל ביניהן הוא המרחק של העקבה מהתחנה.",
         say="לא כל הַחֲלִיפוֹת דומות. מה שמבדיל ביניהן הוא המרחק של הָעִקְבָה מהתחנה.",
         cues=dict(en=["distance"], he=["המרחק"])),
    dict(id="b2", en="When the track runs exactly over the station, the satellite crosses the sky through the zenith. That's a zenith pass, lasting ten point four minutes from horizon to horizon.",
         he="כשהעקבה עוברת בדיוק מעל התחנה, הלוויין חוצה את השמיים דרך הזניט. זו חליפת זניט: 10.4 דקות מאופק לאופק.",
         say="כְּשֶׁהָעִקְבָה עוברת בדיוק מעל התחנה, הלוויין חוֹצֶה את השמיים דרך הַזֵּנִיט. זו חֲלִיפַת זֵנִיט: עשר נקודה ארבע דקות מאופק לאופק.",
         cues=dict(en=["satellite", "pass", "ten"], he=["הלוויין", "חליפת", "עשר"])),
    dict(id="b3", en="The highest angle the satellite reaches in a pass is the maximum elevation. Here, ninety degrees.",
         he="הזווית הגבוהה ביותר שהלוויין מגיע אליה בחליפה היא גובה השיא. כאן, 90 מעלות.",
         say="הזווית הגבוהה ביותר שהלוויין מגיע אליה בַּחֲלִיפָה היא גובה השיא. כאן, תשעים מעלות.",
         cues=dict(en=["maximum", "ninety"], he=["גובה", "תשעים"])),
    dict(id="b4", en="When the track runs thirteen hundred ninety kilometers from the station, the maximum elevation is only ten degrees. And still the satellite stays above the horizon for eight point three minutes.",
         he="כשהעקבה עוברת 1,390 ק״מ מהתחנה, גובה השיא הוא 10 מעלות בלבד. ובכל זאת הוא נמצא מעל האופק 8.3 דקות.",
         say="כְּשֶׁהָעִקְבָה עוברת אלף שלוש מאות ותשעים קילומטר מהתחנה, גובה השיא הוא עשר מעלות בלבד. ובכל זאת הוא נמצא מעל האופק שמונה נקודה שלוש דקות.",
         cues=dict(en=["thirteen", "ten", "eight"], he=["אלף", "עשר", "שמונה"])),
    dict(id="b5", en="The real difference is the range. In a zenith pass, the satellite comes as close as four hundred twenty kilometers. In a ten-degree pass, it stays at least about fifteen hundred kilometers away.",
         he="ההבדל האמיתי הוא בטווח. בחליפת זניט הלוויין מתקרב עד 420 ק״מ. בחליפה של 10 מעלות הוא נשאר במרחק של כ-1,500 ק״מ לפחות.",
         say="ההבדל האמיתי הוא בטווח. בַּחֲלִיפַת זֵנִיט הלוויין מתקרב עד ארבע מאות ועשרים קילומטר. בַּחֲלִיפָה של עשר מעלות הוא נשאר במרחק של כאלף וחמש מאות קילומטר לפחות.",
         cues=dict(en=["range", "four", "about"], he=["בטווח", "ארבע", "כאלף"])),
    dict(id="b6", en="A low pass is a weak pass: little usable time, a weak signal, and a lot of atmosphere in the way.",
         he="חליפה נמוכה היא חליפה חלשה: מעט זמן שמיש, אות חלש, והרבה אטמוספרה בדרך.",
         say="חֲלִיפָה נמוכה היא חֲלִיפָה חלשה: מעט זמן שמיש, אות חלש, והרבה אטמוספרה בדרך.",
         cues=dict(en=["little", "signal", "lot"], he=["מעט", "אות", "והרבה"]), hold=0.5),
    # ---- C · The imaging run
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A satellite isn't in space to talk to the station, but to do a mission. The part of the lap when it flies by the target and photographs it is the imaging pass.",
         he="לוויין לא נמצא בחלל כדי לדבר עם התחנה, אלא כדי לבצע משימה. החלק בהקפה שבו הוא עובר ליד המטרה ומצלם אותה נקרא יעף.",
         say="לוויין לא נמצא בחלל כדי לדבר עם התחנה, אלא כדי לבצע משימה. הַחֵלֶק בַּהַקָּפָה שבו הוא עובר ליד המטרה ומצלם אותה נקרא יַעַף.",
         cues=dict(en=["mission", "target", "imaging"], he=["משימה", "המטרה", "יעף"])),
    dict(id="c2", en="The imaging pass is very short: at the space station's height, just over a minute. And it's in a completely different part of the lap.",
         he="היעף קצר מאוד: בגובה של תחנת החלל, קצת יותר מדקה אחת. והוא נמצא במקום אחר לגמרי בהקפה.",
         say="הַיַּעַף קצר מאוד: בגובה של תחנת החלל, קצת יותר מדקה אחת. והוא נמצא במקום אחר לגמרי בַּהַקָּפָה.",
         cues=dict(en=["just", "completely"], he=["קצת", "במקום"])),
    dict(id="c3", en="So there are three steps: upload a plan in one pass; the satellite captures and stores the pictures in its imaging pass; download them in another pass.",
         he="לכן עובדים בשלושה שלבים: מעלים תוכנית בחליפה אחת, הלוויין מצלם ביעף ושומר בזיכרון, ומורידים את התמונות בחליפה אחרת.",
         say="לכן עובדים בשלושה שלבים: מעלים תוכנית בַּחֲלִיפָה אחת, הלוויין מצלם בַּיַּעַף ושומר בזיכרון, ומורידים את התמונות בַּחֲלִיפָה אחרת.",
         cues=dict(en=["upload", "captures", "download"], he=["מעלים", "מצלם", "ומורידים"]), hold=0.5),
    # ---- D · Series of passes, and how many a day
    dict(id="T3", dur=0.6),
    dict(id="d1", en="And how many times a day? The track shifts west about twenty-three degrees every lap, and the coverage circle stays put. Each time the track crosses it, there's a pass.",
         he="וכמה פעמים ביום? העקבה זזה מערבה כ-23 מעלות בכל הקפה, ותחום התקשורת הוא עיגול קבוע. בכל פעם שהעקבה חוצה אותו, יש חליפה.",
         say="וכמה פעמים ביום? הָעִקְבָה זזה מערבה כעשרים ושלוש מעלות בכל הַקָּפָה, ותחום התקשורת הוא עיגול קבוע. בכל פעם שֶׁהָעִקְבָה חוֹצָה אותו, יש חֲלִיפָה.",
         cues=dict(en=["shifts", "coverage", "pass"], he=["זזה", "ותחום", "חליפה"])),
    dict(id="d2", en="The circle is wide enough for two or three consecutive laps. The next one falls west of it. That's a series of passes.",
         he="העיגול רחב מספיק לשתיים או שלוש הקפות רצופות. ההקפה שאחריהן כבר נופלת מערבה ממנו. זו סדרת חליפות.",
         say="העיגול רחב מספיק לשתיים או שלוש הַקָּפוֹת רצופות. הַהַקָּפָה שאחריהן כבר נופלת מערבה ממנו. זו סִדְרַת חֲלִיפוֹת.",
         cues=dict(en=["two", "falls", "series"], he=["לשתיים", "נופלת", "סדרת"])),
    dict(id="d3", en="Within a series, a short silence of one lap separates the passes. Between series, a long silence of many hours.",
         he="בתוך הסדרה מפרידה דממה קצרה, של הקפה אחת. בין סדרה לסדרה, דממה ארוכה של שעות רבות.",
         say="בתוך הַסִּדְרָה מפרידה דְּמָמָה קצרה, של הַקָּפָה אחת. בין סִדְרָה לְסִדְרָה, דְּמָמָה ארוכה של שעות רבות.",
         cues=dict(en=["short", "long"], he=["קצרה", "ארוכה"])),
    dict(id="d4", en="Usually there are two series a day: one with the satellite heading north, and one heading south. Over a station at latitude thirty-two: about five passes a day, and about thirty-three minutes of contact.",
         he="בדרך כלל יש שתי סדרות ביממה: אחת כשהלוויין עובר בדרכו צפונה, ואחת בדרכו דרומה. מעל תחנה בקו רוחב 32: כחמש חליפות ביממה, וכ-33 דקות של קשר.",
         say="בדרך כלל יש שתי סְדָרוֹת ביממה: אחת כשהלוויין עובר בדרכו צפונה, ואחת בדרכו דרומה. מעל תחנה בקו רוחב שלושים ושתיים: כחמש חֲלִיפוֹת ביממה, וכשלושים ושלוש דקות של קשר.",
         cues=dict(en=["two", "north", "south", "about"], he=["שתי", "צפונה", "דרומה", "כחמש"]), hold=0.4),
    dict(id="d5", en="Three things set this number: the orbit's height, the inclination, and the latitude of the station.",
         he="שלושה דברים קובעים את המספר הזה: גובה המסלול, הנטייה, וקו הרוחב של התחנה.",
         cues=dict(en=["height", "inclination", "latitude"], he=["גובה", "הנטייה", "וקו"])),
    dict(id="d6", en="A higher satellite completes slightly fewer laps, but its coverage circle is much wider. So it gets more passes, and each one is longer.",
         he="לוויין גבוה יותר משלים קצת פחות הקפות, אבל תחום התקשורת שלו רחב בהרבה. לכן יש לו יותר חליפות, וכל אחת ארוכה יותר.",
         say="לוויין גבוה יותר משלים קצת פחות הַקָּפוֹת, אבל תחום התקשורת שלו רחב בהרבה. לכן יש לו יותר חֲלִיפוֹת, וכל אחת ארוכה יותר.",
         cues=dict(en=["fewer", "wider", "more"], he=["פחות", "רחב", "יותר"])),
    dict(id="d7", en="And a station in the far north, at latitude seventy-eight, sees the imaging satellite Sentinel two on every lap: fourteen or fifteen passes a day.",
         he="ותחנה בצפון הרחוק, בקו רוחב 78, רואה את לוויין הצילום סנטינל 2 בכל הקפה: 14 או 15 חליפות ביממה.",
         say="ותחנה בצפון הרחוק, בקו רוחב שבעים ושמונה, רוֹאָה את לוויין הצילום סֶנְטִינֶל שתיים בכל הַקָּפָה: ארבע עשרה או חמש עשרה חֲלִיפוֹת ביממה.",
         cues=dict(en=["seventy-eight", "every"], he=["שבעים", "בכל"]), hold=0.5),
    # ---- E · Three things to take away, and the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="A pass is the part of the lap inside the station's coverage circle; silence is everything else. For a low satellite, a pass lasts up to about ten minutes.",
         he="חליפה היא החלק בהקפה שבו הלוויין בתחום התקשורת של התחנה, ודממה היא כל השאר. בלוויין נמוך, חליפה נמשכת עד כעשר דקות.",
         say="חֲלִיפָה היא הַחֵלֶק בַּהַקָּפָה שבו הלוויין בתחום התקשורת של התחנה, וּדְמָמָה היא כל השאר. בלוויין נמוך, חֲלִיפָה נמשכת עד כעשר דקות."),
    dict(id="e3", en="The imaging pass is the part of the lap spent photographing the target. The pictures are stored on board and come down in a later pass.",
         he="יעף הוא החלק בהקפה שבו הלוויין מצלם את המטרה. התמונות נשמרות בלוויין, ויורדות בחליפה מאוחרת יותר.",
         say="יַעַף הוא הַחֵלֶק בַּהַקָּפָה שבו הלוויין מצלם את המטרה. התמונות נשמרות בלוויין, ויורדות בַּחֲלִיפָה מאוחרת יותר."),
    dict(id="e4", en="Passes come in series of consecutive laps, with a long silence between them. And a higher satellite gives more passes.",
         he="חליפות באות בסדרות של הקפות רצופות, עם דממה ארוכה ביניהן. ולוויין גבוה יותר נותן יותר חליפות.",
         say="חֲלִיפוֹת באות בִּסְדָרוֹת של הַקָּפוֹת רצופות, עם דְּמָמָה ארוכה ביניהן. ולוויין גבוה יותר נותן יותר חֲלִיפוֹת.",
         hold=0.4),
    dict(id="e5", en="Now we know when the satellite passes, and for how long. But at that moment, is there light there? That's the next topic: satellite day and night, and light periods.",
         he="עכשיו ידוע מתי הלוויין עובר, ולכמה זמן. אבל האם באותו רגע יש שם אור? זה הנושא הבא: יום ולילה לווייני ותקופות אור.",
         say="עכשיו ידוע מתי הלוויין עובר, ולכמה זמן. אבל האם באותו רגע יש שָׁם אור? זה הנושא הבא: יום ולילה לַוְויָינִי ותקופות אור.",
         cues=dict(en=["But", "next"], he=["אבל", "הנושא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a wrong reading of a
# homograph (both readings are spelled the same). Every word with a common second reading, every technical term or
# loanword that may be misread and every rare form is sent with niqqud in say (never in he, the caption). The letters
# of a vocalized word are the letters of the caption, so the transcript check and the cue words (which ignore niqqud)
# still match. MARKED lists every vocalized word with the reading that is meant; listen for each one in the take.
OLD = {}            # words in a recorded take that the video does not use (rows marked x... in TAKES)

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2"],
           "D": ["c3", "d1", "d2", "d3"],
           "E": ["d4", "d5", "d6", "d7"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["b5", "b6", "c1", "c2"],
           "D": ["c3", "d1", "d2", "d3"],
           "E": ["d4", "d5", "d6", "d7"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("a1", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("a1", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("a1", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("a2", "דְּמָמָה", "chapter term 'silence' (out of contact); rare word", "demama"),
    ("a2", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("a3", "הַגְבָּהָה", "technical term hagbaha (elevation)", "hagbaha"),
    ("a3", "הַחֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifa"),
    ("a3", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a4", "הַדְּמָמָה", "chapter term 'silence' (out of contact); rare word", "ha-demama"),
    ("b1", "הַחֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ha-halifot"),
    ("b1", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("b2", "כְּשֶׁהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "kshe-ha-ikva"),
    ("b2", "חוֹצֶה", "gender homograph (masculine -e / feminine -a)", "hotse"),
    ("b2", "הַזֵּנִיט", "loanword zenit", "ha-zenit"),
    ("b2", "חֲלִיפַת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifat"),
    ("b2", "זֵנִיט", "loanword zenit", "zenit"),
    ("b3", "בַּחֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ba-halifa"),
    ("b4", "כְּשֶׁהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "kshe-ha-ikva"),
    ("b5", "בַּחֲלִיפַת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ba-halifat"),
    ("b5", "זֵנִיט", "loanword zenit", "zenit"),
    ("b5", "בַּחֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ba-halifa"),
    ("b6", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("c1", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("c1", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("c1", "יַעַף", "chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly)", "ya'af"),
    ("c2", "הַיַּעַף", "chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly)", "ha-ya'af"),
    ("c2", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("c3", "בַּחֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ba-halifa"),
    ("c3", "בַּיַּעַף", "chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly)", "ba-ya'af"),
    ("d1", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("d1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d1", "שֶׁהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "she-ha-ikva"),
    ("d1", "חוֹצָה", "gender homograph (masculine -e / feminine -a)", "hotsa"),
    ("d1", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("d2", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("d2", "הַהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("d2", "סִדְרַת", "sidra (series)", "sidrat"),
    ("d2", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("d3", "הַסִּדְרָה", "sidra (series)", "ha-sidra"),
    ("d3", "דְּמָמָה", "chapter term 'silence' (out of contact); rare word", "demama"),
    ("d3", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d3", "סִדְרָה", "sidra (series)", "sidra"),
    ("d3", "לְסִדְרָה", "sidra (series)", "le-sidra"),
    ("d4", "סְדָרוֹת", "sdarot (plural of sidra); often misread sidrot", "sdarot"),
    ("d4", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("d6", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("d6", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("d7", "רוֹאָה", "gender homograph (masculine -e / feminine -a)", "ro'a"),
    ("d7", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("d7", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d7", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("e2", "חֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifa"),
    ("e2", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("e2", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("e2", "וּדְמָמָה", "chapter term 'silence' (out of contact); rare word", "u-dmama"),
    ("e3", "יַעַף", "chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly)", "ya'af"),
    ("e3", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("e3", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("e3", "בַּחֲלִיפָה", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "ba-halifa"),
    ("e4", "חֲלִיפוֹת", "chapter term 'pass' (spelled like 'suit'); fixes the reading", "halifot"),
    ("e4", "בִּסְדָרוֹת", "sdarot (plural of sidra); often misread sidrot", "bi-sdarot"),
    ("e4", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("e4", "דְּמָמָה", "chapter term 'silence' (out of contact); rare word", "demama"),
    ("e5", "שָׁם", "homograph: sham (there) vs shem (name)", "sham"),
    ("e5", "לַוְויָינִי", "homograph: lavyani (adjective, of a satellite) vs lavyanei (satellites of)", "lavyani"),
]


def spoken(rid, lang="he"):
    """The exact text the voice reads for a row (or an unused old row) in a language: en, or say (else he) in Hebrew."""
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
