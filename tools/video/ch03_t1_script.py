"""Apollo chapter 3, topic 1 summary video, "Nadir, zenith and the ground track" (2026-12-09), English and Hebrew: the
narration, one row per change on screen.

The English version is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew
narration is recorded later. The pictures follow the same rows and cues in both languages.

Single source of truth for build_timeline.py (run it with --video ch03_t1; paths in videos.json) and for the script
document (courses/apollo/chapters/03-ground-track-and-passes/videos/t1.script.md). Row format as in ch03_opening_script.py:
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
Numbers follow topic 1 of the chapter (R = 6,371 km): a satellite at 786 km looking 25 degrees off the nadir sees a point
372 km from the sub-satellite point; Tel Aviv at about 32 N, 35 E; the track reaches exactly the latitude of the
inclination: the station (51.6 degrees) stays between 51.6 N and 51.6 S, London (51.5 N) on the edge of the band, Oslo
(59.9 N) outside it; inclination 0: the equator; 90: polar, every latitude; 120 (retrograde): up to latitude 60 only
(180 minus the inclination).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the first topic: where is the satellite relative to the ground, and what line does it draw on it?",
         he="סיכום קצר של הנושא הראשון: איפה הלוויין נמצא ביחס לקרקע, ואיזה קו הוא משרטט עליה?",
         say="סיכום קצר של הנושא הראשון: איפה הלוויין נמצא ביחס לקרקע, ואיזה קו הוא משרטט עָלֶיהָ?",
         hold=0.3),
    # ---- A · Nadir, sub-satellite point, zenith, off-nadir angle
    dict(id="a1", en="Every satellite has one direction that never changes: straight down, toward the center of the Earth. That's the nadir.",
         he="מכל לוויין יוצא כיוון אחד שלא משתנה: ישר למטה, אל מרכז כדור הארץ. זה הנדיר.",
         say="מכל לוויין יוצא כיוון אחד שלא משתנה: ישר למטה, אל מרכז כדור הארץ. זה הַנָּדִיר.",
         cues=dict(en=["straight", "nadir"], he=["ישר", "הנדיר"])),
    dict(id="a2", en="Where the nadir meets the ground is the sub-satellite point. When we say a satellite is over Cyprus, we mean that point.",
         he="המקום שבו הנדיר פוגש את הקרקע הוא נקודת תת-הלוויין. כשאומרים שלוויין נמצא מעל קפריסין, מתכוונים לנקודה הזאת.",
         say="המקום שבו הַנָּדִיר פוגש את הקרקע הוא נקודת תַּת-הלוויין. כשאומרים שלוויין נמצא מעל קפריסין, מתכוונים לנקודה הזאת.",
         cues=dict(en=["sub-satellite", "Cyprus"], he=["נקודת", "קפריסין"])),
    dict(id="a3", en="The second direction belongs to someone on the ground: straight up, away from the Earth's center. That's the zenith.",
         he="הכיוון השני שייך למי שעומד על הקרקע: ישר למעלה, הרחק ממרכז כדור הארץ. זה הזניט.",
         say="הכיוון השני שייך למי שעומד על הקרקע: ישר למעלה, הרחק ממרכז כדור הארץ. זה הַזֵּנִיט.",
         cues=dict(en=["straight", "zenith"], he=["למעלה", "הזניט"])),
    dict(id="a4", en="Every observer has their own zenith. Only when you stand exactly at the sub-satellite point does your zenith pass through the satellite.",
         he="לכל צופה זניט משלו. רק כשהוא עומד בדיוק בנקודת תת-הלוויין, הזניט שלו עובר דרך הלוויין.",
         say="לכל צוֹפֶה זֵנִיט משלו. רק כשהוא עומד בדיוק בנקודת תַּת-הלוויין, הַזֵּנִיט שלו עובר דרך הלוויין.",
         cues=dict(en=["own", "Only"], he=["משלו", "רק"]), hold=0.3),
    dict(id="a5", en="A satellite doesn't have to look straight down. The angle between its viewing direction and the nadir is the off-nadir angle.",
         he="ולוויין לא חייב להסתכל ישר למטה. הזווית בין כיוון ההסתכלות שלו לבין הנדיר נקראת זווית מהנדיר.",
         say="ולוויין לא חייב להסתכל ישר למטה. הזווית בין כיוון ההסתכלות שלו לבין הַנָּדִיר נקראת זווית מֵהַנָּדִיר.",
         cues=dict(en=["angle"], he=["הזווית"])),
    dict(id="a6", en="From seven hundred eighty-six kilometers up, an angle of twenty-five degrees moves the view three hundred seventy-two kilometers away from the sub-satellite point.",
         he="מגובה 786 ק״מ, זווית של 25 מעלות מרחיקה את המבט 372 ק״מ מנקודת תת-הלוויין.",
         say="מגובה שבע מאות שמונים ושישה קילומטר, זווית של עשרים וחמש מעלות מרחיקה את המבט שלוש מאות שבעים ושניים קילומטר מנקודת תַּת-הלוויין.",
         cues=dict(en=["angle", "moves"], he=["זווית", "מרחיקה"])),
    dict(id="a7", en="That's how a satellite can photograph even places it doesn't pass directly over.",
         he="כך לוויין מצלם גם מקומות שהוא לא עובר בדיוק מעליהם.", hold=0.4),
    # ---- B · Latitude and longitude, and the flat map
    dict(id="T1", dur=0.6),
    dict(id="b1", en="To say where this point is, you need an address made of two numbers.",
         he="כדי לומר איפה הנקודה הזאת נמצאת, צריך כתובת של שני מספרים.", cues=dict(en=["address"], he=["כתובת"])),
    dict(id="b2", en="Latitude: how far north or south of the equator. Longitude: how far east or west of the Greenwich meridian.",
         he="קו רוחב: כמה צפונה או דרומה מקו המשווה. קו אורך: כמה מזרחה או מערבה מקו גריניץ׳.",
         cues=dict(en=["Latitude", "Longitude"], he=["רוחב", "אורך"])),
    dict(id="b3", en="Tel Aviv, for example: thirty-two degrees north, thirty-five degrees east.",
         he="תל אביב, למשל: 32 מעלות צפון, 35 מעלות מזרח.",
         say="תל אביב, למשל: שלושים ושתיים מעלות צפון, שלושים וחמש מעלות מזרח.",
         cues=dict(en=["thirty-two", "thirty-five"], he=["שלושים", "שלושים"])),
    dict(id="b4", en="On the globe, the lines of longitude converge and meet at the poles. The flat map draws them parallel, so it stretches everything near the poles sideways.",
         he="על הכדור, קווי האורך מתכנסים ונפגשים בקטבים. המפה השטוחה מציירת אותם מקבילים, ולכן היא מותחת לרוחב כל מה שקרוב לקטבים.",
         say="על הכדור, קווי האורך מתכנסים ונפגשים בַּקְּטָבִים. הַמַּפָּה השטוחה מציירת אותם מקבילים, ולכן היא מותחת לרוחב כל מה שקרוב לַקְּטָבִים.",
         cues=dict(en=["converge", "flat", "stretches"], he=["מתכנסים", "המפה", "מותחת"]), hold=0.4),
    # ---- C · The ground track: a circle on the globe, a wave on the map
    dict(id="T2", dur=0.6),
    dict(id="c1", en="The satellite moves, and the sub-satellite point travels with it. The line it draws is the ground track.",
         he="הלוויין נע, ונקודת תת-הלוויין נעה איתו על הקרקע. הקו שהיא משרטטת הוא עקבת הקרקע.",
         say="הלוויין נע, ונקודת תַּת-הלוויין נעה איתו על הקרקע. הקו שהיא משרטטת הוא עִקְבַת הקרקע.",
         cues=dict(en=["travels", "ground"], he=["נעה", "עקבת"])),
    dict(id="c2", en="What does it look like? Let's stop the Earth for a moment. On the globe, the track is one circle, tilted relative to the equator.",
         he="איך הוא נראה? נעצור לרגע את כדור הארץ. על הכדור, העקבה היא עיגול אחד, נטוי ביחס לקו המשווה.",
         say="איך הוא נִרְאֶה? נעצור לרגע את כדור הארץ. על הכדור, הָעִקְבָה היא עיגול אחד, נטוי ביחס לקו המשווה.",
         cues=dict(en=["stop", "circle"], he=["נעצור", "עיגול"])),
    dict(id="c3", en="Now unroll the globe into a flat map. The very same circle now looks like a wave.",
         he="עכשיו פורשים את הכדור למפה שטוחה. אותו עיגול בדיוק נראה עליה כמו גל.",
         say="עכשיו פּוֹרְשִׂים את הכדור לְמַפָּה שטוחה. אותו עיגול בדיוק נִרְאֶה עָלֶיהָ כמו גל.",
         cues=dict(en=["unroll", "wave"], he=["פורשים", "גל"]), hold=0.4),
    dict(id="c4", en="The satellite doesn't zigzag. The half of the circle north of the equator became a hill, and the southern half a valley.",
         he="הלוויין לא מזגזג. החצי של העיגול שמצפון לקו המשווה הפך לגבעה, והחצי שמדרום לו הפך לעמק.",
         cues=dict(en=["half", "southern"], he=["החצי", "והחצי"])),
    dict(id="c5", en="At the top of the hill, the satellite is at its northernmost point, and for a moment it moves due east.",
         he="בשיא הגבעה הלוויין נמצא בנקודה הצפונית ביותר שלו, ושם הוא נע לרגע בדיוק מזרחה.",
         say="בשיא הגבעה הלוויין נמצא בנקודה הצפונית ביותר שלו, וְשָׁם הוא נע לרגע בדיוק מזרחה.",
         cues=dict(en=["At", "east"], he=["בשיא", "מזרחה"]), hold=0.4),
    # ---- D · The inclination sets the latitude band
    dict(id="T3", dur=0.6),
    dict(id="d1", en="What sets how high the wave climbs? The inclination: the angle between the orbital plane and the equatorial plane.",
         he="מה קובע כמה גבוה הגל מטפס? הנטייה: הזווית בין מישור המסלול למישור קו המשווה.",
         cues=dict(en=["inclination"], he=["הנטייה"])),
    dict(id="d2", en="The inclination is also the highest latitude the track reaches, north and south. Not beyond it.",
         he="הנטייה היא גם קו הרוחב הגבוה ביותר שהעקבה מגיעה אליו, בצפון ובדרום. לא מעבר לו.",
         say="הנטייה היא גם קו הרוחב הגבוה ביותר שֶׁהָעִקְבָה מגיעה אליו, בצפון ובדרום. לא מֵעֵבֶר לו.",
         cues=dict(en=["highest", "Not"], he=["קו", "לא"])),
    dict(id="d3", en="The space station, at an inclination of fifty-one point six degrees, passes only over what lies between fifty-one point six north and fifty-one point six south.",
         he="תחנת החלל, בנטייה של 51.6 מעלות, עוברת רק מעל מה שבין 51.6 צפון ל-51.6 דרום.",
         say="תחנת החלל, בנטייה של חמישים ואחת נקודה שש מעלות, עוברת רק מעל מה שבין חמישים ואחת נקודה שש צפון לחמישים ואחת נקודה שש דרום.",
         cues=dict(en=["only"], he=["רק"])),
    dict(id="d4", en="London sits right on the edge of the band. Oslo is already outside it.",
         he="לונדון נמצאת בדיוק על שפת הרצועה. אוסלו כבר מחוץ לה.",
         say="לונדון נמצאת בדיוק על שְׂפַת הרצועה. אוסלו כבר מחוץ לה.",
         cues=dict(en=["London", "Oslo"], he=["לונדון", "אוסלו"]), hold=0.3),
    dict(id="d5", en="At inclination zero, the track is a straight line along the equator. At inclination ninety, a polar orbit, it passes over every latitude, from pole to pole.",
         he="בנטייה אפס העקבה היא קו ישר על קו המשווה. בנטייה 90, מסלול קוטבי, היא עוברת מעל כל קו רוחב, מקוטב לקוטב.",
         say="בנטייה אפס הָעִקְבָה היא קו ישר על קו המשווה. בנטייה תשעים, מסלול קוטבי, היא עוברת מעל כל קו רוחב, מקוטב לקוטב.",
         cues=dict(en=["zero", "ninety"], he=["אפס", "תשעים"])),
    dict(id="d6", en="And above ninety, the band narrows again, and the satellite moves west, against the Earth's rotation. That's a retrograde orbit.",
         he="ומעל 90 הרצועה שוב מצטמצמת, והלוויין נע מערבה, נגד הסיבוב של כדור הארץ. זה מסלול נסוג.",
         say="ומעל תשעים הרצועה שוב מצטמצמת, והלוויין נע מערבה, נגד הסיבוב של כדור הארץ. זה מסלול נָסוֹג.",
         cues=dict(en=["narrows", "west", "retrograde"], he=["מצטמצמת", "מערבה", "נסוג"])),
    dict(id="d7", en="At inclination one hundred twenty, it reaches only latitude sixty: one hundred eighty minus the inclination.",
         he="בנטייה 120 הוא מגיע רק עד קו רוחב 60: 180 פחות הנטייה.",
         say="בנטייה מאה ועשרים הוא מגיע רק עד קו רוחב שישים: מאה ושמונים פחות הנטייה.",
         cues=dict(en=["sixty"], he=["שישים"]), hold=0.5),
    # ---- E · Three things to take away, and the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away from this topic.",
         he="שלושה דברים לקחת מהנושא."),
    dict(id="e2", en="The nadir goes straight down from the satellite, and meets the ground at the sub-satellite point. The zenith goes straight up from the observer.",
         he="הנדיר יוצא מהלוויין ישר למטה, ופוגש את הקרקע בנקודת תת-הלוויין. הזניט יוצא מהצופה ישר למעלה.",
         say="הַנָּדִיר יוצא מהלוויין ישר למטה, ופוגש את הקרקע בנקודת תַּת-הלוויין. הַזֵּנִיט יוצא מֵהַצּוֹפֶה ישר למעלה."),
    dict(id="e3", en="The ground track is the line the sub-satellite point draws: a tilted circle on the globe, and a wave on a flat map.",
         he="עקבת הקרקע היא הקו שנקודת תת-הלוויין משרטטת: עיגול נטוי על הכדור, וגל על מפה שטוחה.",
         say="עִקְבַת הקרקע היא הקו שנקודת תַּת-הלוויין משרטטת: עיגול נטוי על הכדור, וגל על מַפָּה שטוחה."),
    dict(id="e4", en="And the inclination sets the highest latitude the track reaches. In a retrograde orbit: one hundred eighty degrees minus the inclination.",
         he="והנטייה קובעת עד איזה קו רוחב העקבה מגיעה. במסלול נסוג: 180 מעלות פחות הנטייה.",
         say="והנטייה קובעת עד איזה קו רוחב הָעִקְבָה מגיעה. במסלול נָסוֹג: מאה ושמונים מעלות פחות הנטייה.",
         hold=0.4),
    dict(id="e5", en="But we stopped the Earth, so the track repeated itself on every lap. What happens when we let it go? That's the next topic: the Earth's rotation and the shift of the track.",
         he="אבל עצרנו את כדור הארץ, ולכן העקבה חזרה על עצמה בכל הקפה. מה קורה כשמשחררים אותו? זה הנושא הבא: סיבוב כדור הארץ והזזת העקבה.",
         say="אבל עצרנו את כדור הארץ, ולכן הָעִקְבָה חזרה על עצמה בכל הַקָּפָה. מה קוֹרֶה כשמשחררים אותו? זה הנושא הבא: סיבוב כדור הארץ וַהֲזָזַת הָעִקְבָה.",
         cues=dict(en=["What", "next"], he=["מה", "הנושא"]), hold=1.6),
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
           "B": ["a5", "a6", "a7", "b1", "b2"],
           "C": ["b3", "b4", "c1", "c2"],
           "D": ["c3", "c4", "c5", "d1", "d2"],
           "E": ["d3", "d4", "d5", "d6", "d7"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B": ["a5", "a6", "a7", "b1", "b2"],
           "C": ["b3", "b4", "c1", "c2"],
           "D": ["c3", "c4", "c5", "d1", "d2"],
           "E": ["d3", "d4", "d5", "d6", "d7"],
           "F": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits or in words, a spelling variant): the words
# it heard -> the script words they stand for. build_timeline.py accepts only these pairs, and prints every use.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# (row, the word exactly as it is in say, why it is vocalized, the intended reading in Latin letters)
MARKED = [
    ("s1", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("a1", "הַנָּדִיר", "loanword nadir; spelled like nadir (rare)", "ha-nadir"),
    ("a2", "הַנָּדִיר", "loanword nadir; spelled like nadir (rare)", "ha-nadir"),
    ("a2", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("a3", "הַזֵּנִיט", "loanword zenit", "ha-zenit"),
    ("a4", "צוֹפֶה", "gender homograph (masculine -e / feminine -a)", "tsofe"),
    ("a4", "זֵנִיט", "loanword zenit", "zenit"),
    ("a4", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("a4", "הַזֵּנִיט", "loanword zenit", "ha-zenit"),
    ("a5", "הַנָּדִיר", "loanword nadir; spelled like nadir (rare)", "ha-nadir"),
    ("a5", "מֵהַנָּדִיר", "loanword nadir; spelled like nadir (rare)", "me-ha-nadir"),
    ("a6", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("b4", "בַּקְּטָבִים", "plural ktavim (poles); may be misread", "ba-ktavim"),
    ("b4", "הַמַּפָּה", "homograph: mapa (map) vs mi-po (from here)", "ha-mapa"),
    ("b4", "לַקְּטָבִים", "plural ktavim (poles); may be misread", "la-ktavim"),
    ("c1", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("c1", "עִקְבַת", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikvat"),
    ("c2", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("c2", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("c3", "פּוֹרְשִׂים", "homograph: porsim (spread out, with sin) vs porshim (retire)", "porsim"),
    ("c3", "לְמַפָּה", "homograph: mapa (map) vs mi-po (from here)", "le-mapa"),
    ("c3", "נִרְאֶה", "homograph: nir'e (looks, is seen; visible) vs nir'a (was seen)", "nir'e"),
    ("c3", "עָלֶיהָ", "homograph: aleha (on it) vs aliya (a rise)", "aleha"),
    ("c5", "וְשָׁם", "homograph: sham (there) vs shem (name)", "ve-sham"),
    ("d2", "שֶׁהָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "she-ha-ikva"),
    ("d2", "מֵעֵבֶר", "homograph: me'ever (beyond) vs ma'avar (a passage)", "me'ever"),
    ("d4", "שְׂפַת", "sfat (the edge of), with sin", "sfat"),
    ("d5", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("d6", "נָסוֹג", "technical term nasog (retrograde)", "nasog"),
    ("e2", "הַנָּדִיר", "loanword nadir; spelled like nadir (rare)", "ha-nadir"),
    ("e2", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("e2", "הַזֵּנִיט", "loanword zenit", "ha-zenit"),
    ("e2", "מֵהַצּוֹפֶה", "gender homograph (masculine -e / feminine -a)", "me-ha-tsofe"),
    ("e3", "עִקְבַת", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ikvat"),
    ("e3", "תַּת-הלוויין", "homograph: tat (sub-) vs tet (to give)", "tat-ha-lavyan"),
    ("e3", "מַפָּה", "homograph: mapa (map) vs mi-po (from here)", "mapa"),
    ("e4", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("e4", "נָסוֹג", "technical term nasog (retrograde)", "nasog"),
    ("e5", "הָעִקְבָה", "homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading", "ha-ikva"),
    ("e5", "הַקָּפָה", "homograph: hakafa (a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("e5", "קוֹרֶה", "homograph: kore (happens) vs kora (a beam)", "kore"),
    ("e5", "וַהֲזָזַת", "technical term hazaza (shift): similar letters in a row", "va-hazazat"),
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
