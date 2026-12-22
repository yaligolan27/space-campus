"""Apollo chapter 3, topic 2 summary video, "The Earth's rotation and the westward shift of the track" (2026-12-09),
English and Hebrew: the narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch03_t2; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/t2.script.md). Row format as in ch03_opening_script.py:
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
Numbers follow topic 2 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2, sidereal day 86,164.0905 s = 23 h 56 min
4 s): the station at 420 km, period 92.8 min, shift 360 x 92.8 / 1,436.07 = 23.3 degrees per lap, about 2,600 km on the
equator (Tel Aviv to Milan is 2,653 km); all low orbits (200 to 2,000 km) shift 22 to 32 degrees; the drift of the
orbit plane adds about a third of a degree per lap for the station (23.6); 1,440 / 92.8 = 15.5 laps a day; GPS at
20,200 km: two laps per sidereal day, shift 180 degrees, the track closes every day; geostationary: one lap per
sidereal day above the equator, the track is one point; Sentinel-2: 143 laps in exactly 10 days.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the second topic: why doesn't the satellite come back over the same place on its next lap?",
         he="סיכום קצר של הנושא השני: למה הלוויין לא חוזר מעל אותו מקום בהקפה הבאה?",
         say="סיכום קצר של הנושא השני: למה הלוויין לא חוזר מעל אותו מקום בַּהַקָּפָה הבאה?",
         hold=0.3),
    # ---- A · The orbit stands still, the ground runs east
    dict(id="a1", en="The orbital plane isn't attached to the ground. It's fixed, almost completely, relative to the stars.",
         he="מישור המסלול לא מחובר לקרקע. הוא קבוע, כמעט לגמרי, ביחס לכוכבים.", cues=dict(en=["fixed"], he=["קבוע"])),
    dict(id="a2", en="From a fixed point in space it's clear: the orbit ring stays put, and the continents slide beneath it, eastward.",
         he="מנקודה קבועה בחלל רואים את זה היטב: טבעת המסלול עומדת במקום, והיבשות נעות מתחתיה, מזרחה.",
         say="מנקודה קבועה בחלל רואים את זה היטב: טבעת המסלול עומדת במקום, וְהַיַּבָּשׁוֹת נעות מתחתיה, מזרחה.",
         cues=dict(en=["ring", "continents"], he=["טבעת", "והיבשות"])),
    dict(id="a3", en="After one lap, the satellite is back at exactly the same point in space. But the ground that was there has moved on, eastward.",
         he="אחרי הקפה אחת הלוויין חזר בדיוק לאותה נקודה בחלל. אבל הקרקע שהייתה שם קודם כבר התרחקה מזרחה.",
         say="אחרי הַקָּפָה אחת הלוויין חזר בדיוק לאותה נקודה בחלל. אבל הקרקע שהייתה שָׁם קודם כבר התרחקה מזרחה.",
         cues=dict(en=["back", "But"], he=["חזר", "אבל"])),
    dict(id="a4", en="Below it now is different ground, farther west.",
         he="מתחתיו נמצאת עכשיו קרקע אחרת, מערבית יותר.", cues=dict(en=["farther"], he=["מערבית"]), hold=0.3),
    dict(id="a5", en="A map is tied to the ground, so it shows the reverse: the continents stand still, and the track moves.",
         he="המפה מחוברת לקרקע, ולכן עליה הכול נראה הפוך: היבשות עומדות, והעקבה היא שזזה.",
         say="הַמַּפָּה מחוברת לקרקע, ולכן עָלֶיהָ הכול נִרְאֶה הפוך: הַיַּבָּשׁוֹת עומדות, וְהָעִקְבָה היא שזזה.",
         cues=dict(en=["continents", "track"], he=["היבשות", "והעקבה"])),
    dict(id="a6", en="Each lap draws a track west of the last. That's the track's westward shift.",
         he="כל הקפה משרטטת עקבה מערבית לקודמת. זו הזזת העקבה מערבה.",
         say="כל הַקָּפָה משרטטת עִקְבָה מערבית לקודמת. זו הֲזָזַת הָעִקְבָה מערבה.",
         cues=dict(en=["west", "westward"], he=["מערבית", "הזזת"]), hold=0.4),
    dict(id="a7", en="It's like a pen moving back and forth, always along the same line, above a spinning record. On the record, each stroke leaves a new line.",
         he="זה כמו עט שנע הלוך וחזור, תמיד על אותו קו, מעל תקליט מסתובב. על התקליט מצטייר בכל פעם קו חדש.",
         say="זה כמו עֵט שנע הלוך וחזור, תמיד על אותו קו, מעל תקליט מסתובב. על התקליט מצטייר בכל פעם קו חדש.",
         cues=dict(en=["pen", "record", "new"], he=["עט", "תקליט", "קו"])),
    dict(id="a8", en="The Earth always turns east, so the track always falls to the west, in every orbit.",
         he="כדור הארץ מסתובב תמיד מזרחה, ולכן העקבה נופלת תמיד מערבה, בכל מסלול.",
         say="כדור הארץ מסתובב תמיד מזרחה, ולכן הָעִקְבָה נופלת תמיד מערבה, בכל מסלול.",
         cues=dict(en=["east", "west"], he=["מזרחה", "מערבה"]), hold=0.5),
    # ---- B · How far: the period and the sidereal day
    dict(id="T1", dur=0.6),
    dict(id="b1", en="How far west? By exactly the angle the Earth turns during one lap.",
         he="כמה מערבה? בדיוק כמו הזווית שכדור הארץ הספיק להסתובב בזמן הקפה אחת.",
         say="כמה מערבה? בדיוק כמו הזווית שכדור הארץ הספיק להסתובב בזמן הַקָּפָה אחת.",
         cues=dict(en=["angle"], he=["הזווית"])),
    dict(id="b2", en="So we need two numbers. The first is the satellite's orbital period: for the space station, ninety-two point eight minutes.",
         he="לכן צריך שני מספרים. הראשון הוא זמן המחזור של הלוויין: בתחנת החלל, 92.8 דקות.",
         say="לכן צריך שני מספרים. הראשון הוא זמן המחזור של הלוויין: בתחנת החלל, תשעים ושתיים נקודה שמונה דקות.",
         cues=dict(en=["orbital", "ninety-two"], he=["זמן", "תשעים"])),
    dict(id="b3", en="The second is the time of one turn of the Earth relative to the stars: twenty-three hours, fifty-six minutes and four seconds. That's a sidereal day.",
         he="השני הוא הזמן של סיבוב אחד של כדור הארץ ביחס לכוכבים: 23 שעות, 56 דקות ו-4 שניות. זו יממה כוכבית.",
         say="השני הוא הזמן של סיבוב אחד של כדור הארץ ביחס לכוכבים: עשרים ושלוש שעות, חמישים ושש דקות וארבע שניות. זו יממה כוכבית.",
         cues=dict(en=["twenty-three", "sidereal"], he=["עשרים", "יממה"])),
    dict(id="b4", en="Twenty-four hours is the time until the Sun returns to the same place in the sky. In that time, the Earth turns a little more than once.",
         he="24 שעות הן הזמן עד שהשמש חוזרת לאותו מקום בשמיים. בזמן הזה כדור הארץ מסתובב קצת יותר מסיבוב אחד.",
         say="עשרים וארבע שעות הן הזמן עד שהשמש חוזרת לאותו מקום בשמיים. בזמן הזה כדור הארץ מסתובב קצת יותר מסיבוב אחד.",
         cues=dict(en=["Sun", "little"], he=["שהשמש", "קצת"])),
    dict(id="b5", en="The shift is the fraction of the sidereal day that one lap takes, times three hundred sixty degrees.",
         he="ההזזה היא החלק של היממה הכוכבית שההקפה תופסת, כפול 360 מעלות.",
         say="הַהֲזָזָה היא הַחֵלֶק של היממה הכוכבית שֶׁהַהַקָּפָה תופסת, כפול שלוש מאות ושישים מעלות.",
         cues=dict(en=["fraction", "times"], he=["החלק", "כפול"]), hold=0.3),
    dict(id="b6", en="For the space station: twenty-three point three degrees. On the equator, that's about twenty-six hundred kilometers, roughly the distance from Tel Aviv to Milan.",
         he="בתחנת החלל: 23.3 מעלות. על קו המשווה אלה כ-2,600 ק״מ, בערך המרחק מתל אביב למילאנו.",
         say="בתחנת החלל: עשרים ושלוש נקודה שלוש מעלות. על קו המשווה אלה כאלפיים ושש מאות קילומטר, בערך המרחק מתל אביב למילאנו.",
         cues=dict(en=["twenty-three", "twenty-six", "Tel"], he=["עשרים", "כאלפיים", "מתל"]), hold=0.3),
    dict(id="b7", en="A higher orbit, a longer lap, a bigger shift. In all low orbits, it's between twenty-two and thirty-two degrees.",
         he="מסלול גבוה יותר, הקפה ארוכה יותר, הזזה גדולה יותר. בכל המסלולים הנמוכים היא בין 22 ל-32 מעלות.",
         say="מסלול גבוה יותר, הַקָּפָה ארוכה יותר, הֲזָזָה גדולה יותר. בכל המסלולים הנמוכים היא בין עשרים ושתיים לשלושים ושתיים מעלות.",
         cues=dict(en=["higher", "all"], he=["גבוה", "בכל"])),
    dict(id="b8", en="And the orbital plane itself drifts slowly. For the space station that adds about a third of a degree per lap. More on that in topic five.",
         he="וגם מישור המסלול עצמו נודד לאט. בתחנת החלל זה מוסיף כשליש מעלה בכל הקפה. נחזור לזה בנושא 5.",
         say="וגם מישור המסלול עצמו נודד לאט. בתחנת החלל זה מוסיף כשליש מַעֲלָה בכל הַקָּפָה. נחזור לזה בנושא חמש.",
         cues=dict(en=["drifts", "about"], he=["נודד", "כשליש"]), hold=0.5),
    # ---- C · Laps per day, and the shape of the track
    dict(id="T2", dur=0.6),
    dict(id="c1", en="And how many laps a day? Fourteen hundred forty minutes divided by ninety-two point eight: fifteen and a half laps. After a day, the track is spread around the whole Earth.",
         he="וכמה הקפות ביממה? 1,440 דקות חלקי 92.8: 15.5 הקפות. אחרי יממה, העקבה פרושה סביב כל כדור הארץ.",
         say="וכמה הַקָּפוֹת ביממה? אלף ארבע מאות וארבעים דקות חלקי תשעים ושתיים נקודה שמונה: חמש עשרה וחצי הַקָּפוֹת. אחרי יממה, הָעִקְבָה פְּרוּשָׂה סביב כל כדור הארץ.",
         cues=dict(en=["Fourteen", "fifteen", "track"], he=["אלף", "חמש", "העקבה"])),
    dict(id="c2", en="The next day it falls in the gaps, since fifteen and a half isn't a whole number. The net grows denser every day.",
         he="למחרת היא נופלת בתוך הרווחים, כי 15.5 אינו מספר שלם. הרשת מצטופפת מיום ליום.",
         say="למחרת היא נופלת בתוך הרווחים, כי חמש עשרה וחצי אינו מִסְפָּר שלם. הרשת מצטופפת מיום ליום.",
         cues=dict(en=["in", "net"], he=["בתוך", "הרשת"]), hold=0.3),
    dict(id="c3", en="A GPS satellite, at twenty thousand two hundred kilometers, completes exactly two laps in a sidereal day. Its shift is half a turn, so it repeats the same track every day.",
         he="לוויין GPS, בגובה 20,200 ק״מ, משלים בדיוק שתי הקפות ביממה כוכבית. ההזזה שלו היא חצי סיבוב, ולכן הוא חוזר על אותה עקבה בכל יום.",
         say="לוויין ג׳י פי אס, בגובה עשרים אלף ומאתיים קילומטר, משלים בדיוק שתי הַקָּפוֹת ביממה כוכבית. הַהֲזָזָה שלו היא חצי סיבוב, ולכן הוא חוזר על אותה עִקְבָה בכל יום.",
         cues=dict(en=["GPS", "laps", "half", "repeats"], he=["לוויין", "שתי", "חצי", "חוזר"])),
    dict(id="c4", en="A geostationary satellite completes one lap in a sidereal day, above the equator. It keeps exact pace with the ground, and its track is a single point.",
         he="לוויין גאוסטציונרי משלים הקפה אחת ביממה כוכבית, מעל קו המשווה. הוא נע בדיוק בקצב של הקרקע, והעקבה שלו היא נקודה אחת.",
         say="לוויין גֵּאוֹסְטַצְיוֹנָרִי משלים הַקָּפָה אחת ביממה כוכבית, מעל קו המשווה. הוא נע בדיוק בקצב של הקרקע, וְהָעִקְבָה שלו היא נקודה אחת.",
         cues=dict(en=["geostationary", "pace", "single"], he=["לוויין", "בקצב", "נקודה"]), hold=0.3),
    dict(id="c5", en="And the rule: when a whole number of laps fits exactly into a whole number of days, the track repeats itself.",
         he="והכלל: כשמספר שלם של הקפות נכנס בדיוק במספר שלם של ימים, העקבה חוזרת על עצמה.",
         say="והכלל: כְּשֶׁמִּסְפָּר שלם של הַקָּפוֹת נכנס בדיוק בְּמִסְפָּר שלם של ימים, הָעִקְבָה חוזרת על עצמה.",
         cues=dict(en=["laps", "days", "repeats"], he=["הקפות", "ימים", "חוזרת"])),
    dict(id="c6", en="The imaging satellite Sentinel two, for example, completes one hundred forty-three laps in exactly ten days.",
         he="לוויין הצילום סנטינל 2, למשל, משלים 143 הקפות ב-10 ימים בדיוק.",
         say="לוויין הצילום סֶנְטִינֶל שתיים, למשל, משלים מאה ארבעים ושלוש הַקָּפוֹת בעשרה ימים בדיוק.",
         cues=dict(en=["one"], he=["מאה"]), hold=0.5),
    # ---- D · Three things to take away, and the next topic
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="d2", en="The orbital plane is almost fixed relative to the stars, and the Earth turns east beneath it. So each lap draws a track west of the last.",
         he="מישור המסלול כמעט קבוע ביחס לכוכבים, וכדור הארץ מסתובב מתחתיו מזרחה. לכן כל הקפה משרטטת עקבה מערבית לקודמת.",
         say="מישור המסלול כמעט קבוע ביחס לכוכבים, וכדור הארץ מסתובב מתחתיו מזרחה. לכן כל הַקָּפָה משרטטת עִקְבָה מערבית לקודמת."),
    dict(id="d3", en="The shift is three hundred sixty degrees, times the period, divided by the sidereal day. For the space station: twenty-three point three degrees.",
         he="ההזזה היא 360 מעלות, כפול זמן המחזור, חלקי היממה הכוכבית. בתחנת החלל: 23.3 מעלות.",
         say="הַהֲזָזָה היא שלוש מאות ושישים מעלות, כפול זמן המחזור, חלקי היממה הכוכבית. בתחנת החלל: עשרים ושלוש נקודה שלוש מעלות."),
    dict(id="d4", en="A low satellite completes fourteen to sixteen laps a day. And when a whole number of laps fits into a whole number of days, the track repeats itself.",
         he="לוויין נמוך משלים 14 עד 16 הקפות ביממה. וכשמספר שלם של הקפות נכנס במספר שלם של ימים, העקבה חוזרת על עצמה.",
         say="לוויין נמוך משלים ארבע עשרה עד שש עשרה הַקָּפוֹת ביממה. וּכְשֶׁמִּסְפָּר שלם של הַקָּפוֹת נכנס בְּמִסְפָּר שלם של ימים, הָעִקְבָה חוזרת על עצמה.",
         hold=0.4),
    dict(id="d5", en="Now we know what the satellite passes over. But how far does it see, and from how far can you see it? That's the next topic: the footprint and the elevation angle.",
         he="עכשיו ידוע מעל מה הלוויין עובר. אבל כמה רחוק הוא רואה, ומאיזה מרחק רואים אותו? זה הנושא הבא: תחום הכיסוי וזווית ההגבהה.",
         say="עכשיו ידוע מעל מה הלוויין עובר. אבל כמה רחוק הוא רוֹאֶה, ומאיזה מרחק רואים אותו? זה הנושא הבא: תחום הכיסוי וזווית הַהַגְבָּהָה.",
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
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["a6", "a7", "a8", "b1", "b2"],
           "C": ["b3", "b4", "b5", "b6"],
           "D": ["b7", "b8", "c1", "c2"],
           "E": ["c3", "c4", "c5", "c6"],
           "F": ["d1", "d2", "d3", "d4", "d5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["a6", "a7", "a8", "b1", "b2"],
           "C": ["b3", "b4", "b5", "b6"],
           "D": ["b7", "b8", "c1", "c2"],
           "E": ["c3", "c4", "c5", "c6"],
           "F": ["d1", "d2", "d3", "d4", "d5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("s1", "בַּהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "ba-hakafa"),
    ("a2", "וְהַיַּבָּשׁוֹת", "homograph: yabashot (continents) vs yeveshot (dry)", "ve-ha-yabashot"),
    ("a3", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a3", "שָׁם", "homograph: sham (there) vs shem (name)", "sham"),
    ("a5", "הַמַּפָּה", "homograph: mapa (map) vs mi-po (from here)", "ha-mapa"),
    ("a5", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("a5", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("a5", "הַיַּבָּשׁוֹת", "homograph: yabashot (continents) vs yeveshot (dry)", "ha-yabashot"),
    ("a5", "וְהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ve-ha-ikva"),
    ("a6", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("a6", "עִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikva"),
    ("a6", "הֲזָזַת", "technical term hazaza (shift): similar letters in a row", "hazazat"),
    ("a6", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("a7", "עֵט", "short word: et (pen)", "et"),
    ("a8", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("b1", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b5", "הַהֲזָזָה", "technical term hazaza (shift): similar letters in a row", "ha-hazaza"),
    ("b5", "הַחֵלֶק", "homograph: ha-helek (the part) vs he-halak (the smooth one)", "ha-helek"),
    ("b5", "שֶׁהַהַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "she-ha-hakafa"),
    ("b7", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b7", "הֲזָזָה", "technical term hazaza (shift): similar letters in a row", "hazaza"),
    ("b8", "מַעֲלָה", "homograph: ma'ala (degree) vs ma'ale (ascent)", "ma'ala"),
    ("b8", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("c1", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("c1", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("c1", "פְּרוּשָׂה", "homograph: prusa (spread out, with sin) vs prusha", "prusa"),
    ("c2", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("c3", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("c3", "הַהֲזָזָה", "technical term hazaza (shift): similar letters in a row", "ha-hazaza"),
    ("c3", "עִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikva"),
    ("c4", "גֵּאוֹסְטַצְיוֹנָרִי", "long loanword", "geostatsyonari"),
    ("c4", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("c4", "וְהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ve-ha-ikva"),
    ("c5", "כְּשֶׁמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "kshe-mispar"),
    ("c5", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("c5", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("c5", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("c6", "סֶנְטִינֶל", "proper name Sentinel", "sentinel"),
    ("c6", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("d2", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("d2", "עִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikva"),
    ("d3", "הַהֲזָזָה", "technical term hazaza (shift): similar letters in a row", "ha-hazaza"),
    ("d4", "הַקָּפוֹת", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafot"),
    ("d4", "וּכְשֶׁמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "u-khshe-mispar"),
    ("d4", "בְּמִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "be-mispar"),
    ("d4", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("d5", "רוֹאֶה", "gender homograph (masculine -e / feminine -a)", "ro'e"),
    ("d5", "הַהַגְבָּהָה", "technical term hagbaha (elevation)", "ha-hagbaha"),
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
