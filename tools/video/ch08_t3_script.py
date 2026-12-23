"""Apollo chapter 8, topic 3 summary video, "Which light is worth measuring, and what does it tell?" (2026-12-22): the
narration, one row per change on screen.

It opens the topic page and sums up the whole topic, so that a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes in either language, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch08_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/08-optics-and-eo-imaging/videos/t3.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 3 of the chapter (content/topic-03.html): two sources of radiation, sunlight the ground reflects
(up to about 3 micrometers) and heat the ground emits (above about 5 micrometers); at 10 micrometers the heat is about
500 times the reflected sunlight; passive and active payloads; Rayleigh scattering: 400 nm scatters about 9 times more
than 700 nm; ozone absorbs the ultraviolet, water vapor and carbon dioxide absorb bands of the infrared; atmospheric
windows; clouds cover about two thirds of the Earth on average; vegetation reflects 5% in red, 11% in green and almost
half (48%) in the near infrared, jumping just past 0.7 micrometers; snow is dark at 1.6 micrometers; Landsat 8 and 9
have 11 bands, Sentinel-2 has 13; false color shows near infrared in red, red in green and green in blue; NDVI =
(NIR - Red) / (NIR + Red): (48 - 5) / (48 + 5) = 43 / 53, about 0.8; bare soil about 0.1; water negative; four
resolutions: spatial, spectral, radiometric, temporal; WorldView Legion: 34 cm panchromatic pixel and 1.36 m (4 times
bigger) in the narrow bands; swath about 10 km against 290 km for Sentinel-2.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic three in brief: which light is worth measuring, and what does it tell?",
         he="סיכום הנושא השלישי: איזה אור כדאי למדוד, ומה הוא מספר?",
         say="סיכום הנושא השלישי: איזה אור כדאי למדוד, ומה הוא מְסַפֵּר?",
         hold=0.3),
    # ---- A · Remote sensing and where the energy comes from
    dict(id="a1", en="Remote sensing: learning about something without touching it. From a satellite, with electromagnetic waves.",
         he="חישה מרחוק: להשיג מידע על עצם בלי לגעת בו. מלוויין עושים את זה בגלים אלקטרומגנטיים.",
         say="חישה מרחוק: להשיג מידע על עצם בלי לגעת בו. מלוויין עושים את זה בגלים אֶלֶקְטְרוֹמַגְנֶטִיִּים.",
         cues=dict(en=["touching", "waves"], he=["לגעת", "בגלים"])),
    dict(id="a2", en="The radiation has two sources. One: sunlight that the ground reflects. Two: heat that the ground itself emits.",
         he="לקרינה יש שני מקורות. הראשון: אור שמש שהקרקע מחזירה. השני: חום שהקרקע פולטת בעצמה.",
         say="לקרינה יש שְׁנֵי מקורות. הראשון: אור שמש שהקרקע מחזירה. השני: חוֹם שהקרקע פולטת בעצמה.",
         cues=dict(en=["sunlight", "heat"], he=["שמש", "חום"])),
    dict(id="a3", en="The rule: up to about three micrometers you see reflected sunlight. Above about five micrometers, the Earth's own heat.",
         he="הכלל: עד כ-3 מיקרומטר רואים אור שמש מוחזר. מעל כ-5 מיקרומטר רואים את החום של כדור הארץ.",
         say="הכלל: עד כשלושה מיקרומטר רואים אור שמש מוחזר. מעל כחמישה מיקרומטר רואים את הַחוֹם של כדור הארץ.",
         cues=dict(en=["three", "five"], he=["כשלושה", "כחמישה"])),
    dict(id="a4", en="At ten micrometers the heat is about five hundred times the reflected light. And at night the reflected light is gone but the heat stays: a thermal camera works in the dark.",
         he="ב-10 מיקרומטר החום חזק פי 500 בערך מהאור המוחזר. ובלילה האור המוחזר נעלם והחום נשאר: מצלמה תרמית מצלמת גם בחושך.",
         say="בעשרה מיקרומטר הַחוֹם חזק פי חמש מאות בערך מהאור המוחזר. ובלילה האור המוחזר נעלם וְהַחוֹם נשאר: מצלמה תרמית מצלמת גם בחושך.",
         cues=dict(en=["five", "night", "thermal"], he=["חמש", "ובלילה", "תרמית"])),
    dict(id="a5", en="The instrument a satellite is built for is its payload. A passive payload collects radiation another source made. An active one, like radar, transmits and collects the echo.",
         he="המכשיר שבשבילו בנו את הלוויין הוא המטע״ד. מטע״ד פסיבי קולט קרינה שמקור אחר יצר. מטע״ד אקטיבי, כמו מכ״ם, משדר וקולט את ההחזר.",
         say="המכשיר שבשבילו בנו את הלוויין הוא הַמִּטְעָד. מִטְעָד פסיבי קולט קרינה שמקור אַחֵר יצר. מִטְעָד אקטיבי, כמו מַכָּם, משדר וקולט את הַהֶחְזֵר.",
         cues=dict(en=["payload", "passive", "active"], he=["המטעד", "פסיבי", "אקטיבי"]), hold=0.4),
    # ---- B · The atmosphere: scattering, absorption and windows
    dict(id="T1", dur=0.6),
    dict(id="b1", en="On its way the light crosses the atmosphere twice, and two things happen to it.",
         he="בדרך האור חוצה את האטמוספרה פעמיים, וקורים לו שני דברים.",
         say="בדרך האור חוֹצֶה את האטמוספרה פעמיים, וקורים לו שְׁנֵי דברים.",
         cues=dict(en=["twice"], he=["פעמיים"])),
    dict(id="b2", en="Scattering: light hits a molecule and changes direction. Blue scatters about nine times more than red, so the sky is blue and the blue band is the haziest.",
         he="פיזור: האור פוגע במולקולה ומשנה כיוון. אור כחול מתפזר פי 9 בערך מאור אדום. לכן השמיים כחולים, והערוץ הכחול הוא המעורפל ביותר.",
         say="פיזור: האור פוגע במולקולה ומשנה כיוון. אור כחול מתפזר פי תשעה בערך מאור אדום. לכן השמיים כחולים, והערוץ הכחול הוא המעורפל ביותר.",
         cues=dict(en=["Scattering", "nine", "sky"], he=["פיזור", "תשעה", "השמיים"])),
    dict(id="b3", en="Absorption: each gas swallows certain wavelengths. Ozone, the ultraviolet. Water vapor and carbon dioxide, whole bands of infrared.",
         he="בליעה: כל גז בולע אורכי גל מסוימים. אוזון בולע את האולטרה-סגול. אדי מים ופחמן דו-חמצני בולעים פסים שלמים באינפרה-אדום.",
         say="בליעה: כל גז בולע אורכי גל מסוימים. אוזון בולע את הָאוּלְטְרָה-סָגוֹל. אֵדֵי מים ופחמן דו-חמצני בולעים פַּסִּים שלמים בָּאִינְפְרָה-אָדוֹם.",
         cues=dict(en=["Absorption", "Ozone", "vapor"], he=["בליעה", "אוזון", "אדי"])),
    dict(id="b4", en="What stays open are the atmospheric windows, and a satellite's bands are chosen inside them.",
         he="מה שנשאר פתוח הם החלונות האטמוספריים, ואת ערוצי הלוויין בוחרים בתוכם.",
         cues=dict(en=["windows", "bands"], he=["החלונות", "ערוצי"])),
    dict(id="b5", en="And clouds block visible light. On average they cover about two thirds of the Earth, so an optical satellite waits for clear sky.",
         he="ועננים חוסמים את האור הנראה. בממוצע הם מכסים כשני שלישים מכדור הארץ, ולכן לוויין צילום אופטי מחכה לשמיים בהירים.",
         say="ועננים חוסמים את האור הַנִּרְאֶה. בממוצע הם מכסים כִּשְׁנֵי שלישים מכדור הארץ, ולכן לוויין צילום אופטי מחכה לשמיים בהירים.",
         cues=dict(en=["clouds", "thirds"], he=["ועננים", "שלישים"]), hold=0.4),
    # ---- C · The spectral signature
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Every material reflects each wavelength differently. That curve is its spectral signature, like a fingerprint.",
         he="כל חומר מחזיר כל אורך גל אחרת. העקומה הזאת היא החתימה הספקטרלית שלו, כמו טביעת אצבע.",
         cues=dict(en=["differently", "signature"], he=["אחרת", "החתימה"])),
    # The page now says "up to 12%" in green (it said 11%). Before the Hebrew recording change this row (he, say, the cue "אחד")
    # and the 11% labels in ch08_t3.js for Hebrew; the English video is live with "eleven" and stays.
    dict(id="c2", en="Vegetation reflects only five percent in red, eleven in green, and just past zero point seven micrometers it jumps: almost half of the near-infrared.",
         he="צמחייה מחזירה רק 5% באדום, 11% בירוק, ומעט אחרי 0.7 מיקרומטר היא מזנקת: כמעט חצי מהאינפרה-אדום הקרוב.",
         say="צמחייה מחזירה רק חמישה אחוזים באדום, אחד עשר אחוזים בירוק, ומעט אחרי אפס נקודה שבע מיקרומטר היא מזנקת: כמעט חצי מֵהָאִינְפְרָה-אָדוֹם הקרוב.",
         cues=dict(en=["five", "eleven", "jumps", "half"], he=["חמישה", "אחד", "מזנקת", "חצי"])),
    dict(id="c3", en="Water absorbs the infrared. Snow is white in the visible but dark at one point six micrometers: that tells snow from cloud.",
         he="מים בולעים את האינפרה-אדום. שלג לבן בנראה, אבל כהה ב-1.6 מיקרומטר: כך מבדילים בין שלג לענן.",
         say="מים בולעים את הָאִינְפְרָה-אָדוֹם. שלג לבן בַּנִּרְאֶה, אבל כהה באחת נקודה שש מיקרומטר: כך מבדילים בין שלג לענן.",
         cues=dict(en=["Water", "Snow", "cloud"], he=["מים", "שלג", "לענן"])),
    dict(id="c4", en="A camera measures this in several spectral bands: eleven on Landsat, thirteen on Sentinel Two. Each pixel gets a value per band.",
         he="מצלמה מודדת את זה בכמה ערוצים ספקטרליים: 11 ב-Landsat, 13 ב-Sentinel-2. כל פיקסל מקבל ערך לכל ערוץ.",
         say="מצלמה מודדת את זה בכמה ערוצים ספקטרליים: אחד עשר בְּלַנְדְסַט, שלושה עשר בְּסֶנְטִינֶל שתיים. כל פיקסל מקבל ערך לכל ערוץ.",
         cues=dict(en=["bands", "eleven", "thirteen", "pixel"], he=["ערוצים", "אחד", "שלושה", "פיקסל"]), hold=0.4),
    # ---- D · Bands, true color and false color
    dict(id="T3", dur=0.6),
    dict(id="d1", en="A screen has three colors: red, green and blue. In true color each band is shown in its own color.",
         he="למסך יש שלושה צבעים: אדום, ירוק וכחול. בצבע אמיתי כל ערוץ מוצג בצבע שלו.",
         cues=dict(en=["three", "true"], he=["שלושה", "אמיתי"])),
    dict(id="d2", en="In false color you show a band the eye cannot see: near-infrared in red, red in green, green in blue.",
         he="בצבע כוזב מציגים ערוץ שהעין לא רואה: האינפרה-אדום הקרוב באדום, האדום בירוק, והירוק בכחול.",
         say="בצבע כּוֹזֵב מציגים ערוץ שהעין לא רואה: הָאִינְפְרָה-אָדוֹם הקרוב באדום, האדום בירוק, והירוק בכחול.",
         cues=dict(en=["false", "near-infrared", "green", "blue"], he=["כוזב", "האינפרה-אדום", "האדום", "בכחול"])),
    dict(id="d3", en="So a healthy field lights up bright red, and a river is almost black: water absorbs the infrared.",
         he="לכן שדה בריא נדלק באדום בוהק, ונהר כמעט שחור: מים בולעים את האינפרה-אדום.",
         say="לכן שדה בריא נדלק באדום בוהק, ונהר כמעט שחור: מים בולעים את הָאִינְפְרָה-אָדוֹם.",
         cues=dict(en=["field", "river"], he=["שדה", "ונהר"])),
    dict(id="d4", en="Red here means healthy plants, not fire. And the data are real and measured: only the colors were swapped.",
         he="אדום כאן פירושו צמחייה בריאה, לא אש. והנתונים אמיתיים ומדודים: רק הצבעים הוחלפו.",
         cues=dict(en=["fire", "real", "swapped"], he=["אש", "אמיתיים", "הוחלפו"])),
    dict(id="d5", en="One number per pixel sums it up, the vegetation index NDVI: near-infrared minus red, divided by near-infrared plus red.",
         he="מספר אחד לכל פיקסל מסכם את זה, מדד הצמחייה NDVI: אינפרה-אדום קרוב פחות אדום, חלקי אינפרה-אדום קרוב ועוד אדום.",
         say="מִסְפָּר אחד לכל פיקסל מסכם את זה, מַדַּד הצמחייה אֶן דִי וִי אַאי: אִינְפְרָה-אָדוֹם קרוב פחות אדום, חֶלְקֵי אִינְפְרָה-אָדוֹם קרוב ועוד אדום.",
         cues=dict(en=["index", "minus", "plus"], he=["מדד", "פחות", "ועוד"])),
    dict(id="d6", en="A healthy leaf: forty-eight minus five is forty-three, divided by fifty-three: about zero point eight. Bare soil: about zero point one. Water: negative.",
         he="עלה בריא: 48 פחות 5 הם 43, חלקי 53: בערך 0.8. אדמה חשופה: כ-0.1. מים: שלילי.",
         say="עָלֶה בריא: ארבעים ושמונה פחות חמש הם ארבעים ושלוש, חֶלְקֵי חמישים ושלוש: בערך אפס נקודה שמונה. אדמה חשופה: כאפס נקודה אחת. מים: שלילי.",
         cues=dict(en=["forty-three", "eight", "soil", "Water"], he=["הם", "שמונה", "אדמה", "מים"]), hold=0.4),
    # ---- E · Four kinds of resolution
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Resolution means telling things apart, and there are four kinds. Spatial: the smallest detail on the ground. Spectral: how many bands, and how narrow.",
         he="רזולוציה היא היכולת להפריד בין דברים, ויש ארבעה סוגים. מרחבית: הפרט הקטן ביותר על הקרקע. ספקטרלית: כמה ערוצים, וכמה הם צרים.",
         say="רזולוציה היא היכולת להפריד בין דברים, ויש ארבעה סוגים. מרחבית: הַפְּרָט הקטן ביותר על הקרקע. ספקטרלית: כמה ערוצים, וכמה הם צרים.",
         cues=dict(en=["four", "Spatial", "Spectral"], he=["ארבעה", "מרחבית", "ספקטרלית"])),
    dict(id="e2", en="Radiometric: how many brightness levels. Temporal: how often you return to the same place.",
         he="רדיומטרית: כמה רמות בהירות. זמנית: כל כמה זמן חוזרים לאותו מקום.",
         cues=dict(en=["Radiometric", "Temporal"], he=["רדיומטרית", "זמנית"])),
    dict(id="e3", en="They compete for the same light. A narrow band collects less, so it needs a bigger pixel: thirty-four centimeters in the wide band, four times that in the narrow ones.",
         he="הן מתחרות על אותו אור. ערוץ צר אוסף פחות אור, ולכן צריך פיקסל גדול יותר: 34 ס״מ בערוץ הרחב, ופי 4 בערוצים הצרים.",
         say="הן מתחרות על אותו אור. ערוץ צר אוסף פחות אור, ולכן צריך פיקסל גדול יותר: שלושים וארבעה סנטימטר בערוץ הרחב, ופי ארבעה בערוצים הצרים.",
         cues=dict(en=["compete", "narrow", "four"], he=["מתחרות", "צר", "ופי"])),
    dict(id="e4", en="And fine detail means a narrow strip: about ten kilometers, against two hundred ninety on Sentinel Two.",
         he="ופרטים קטנים פירושם רצועה צרה: כ-10 ק״מ, מול 290 ק״מ ב-Sentinel-2.",
         say="ופרטים קטנים פירושם רצועה צרה: כעשרה קילומטר, מול מאתיים ותשעים קילומטר בְּסֶנְטִינֶל שתיים.",
         cues=dict(en=["strip", "ten", "ninety"], he=["רצועה", "כעשרה", "ותשעים"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three takeaways. One: a camera is a passive payload. Up to about three micrometers it sees reflected sunlight; above about five, the ground's heat, even at night.",
         he="שלושה דברים לקחת. אחד: מצלמה היא מטע״ד פסיבי. עד כ-3 מיקרומטר היא רואה אור שמש מוחזר, ומעל כ-5 את החום של הקרקע, גם בלילה.",
         say="שלושה דברים לקחת. אחד: מצלמה היא מִטְעָד פסיבי. עד כשלושה מיקרומטר היא רואה אור שמש מוחזר, ומעל כחמישה את הַחוֹם של הקרקע, גם בלילה.",
         cues=dict(en=["One", "heat"], he=["אחד", "החום"])),
    dict(id="f2", en="Two: the atmosphere scatters short waves and absorbs whole bands. Satellite bands sit in the windows, and clouds block visible light.",
         he="שניים: האטמוספרה מפזרת גל קצר ובולעת פסים שלמים. ערוצי הלוויין יושבים בחלונות, ועננים חוסמים את האור הנראה.",
         say="שניים: האטמוספרה מפזרת גל קצר ובולעת פַּסִּים שלמים. ערוצי הלוויין יושבים בחלונות, ועננים חוסמים את האור הַנִּרְאֶה.",
         cues=dict(en=["Two", "windows"], he=["שניים", "בחלונות"])),
    dict(id="f3", en="Three: every material has a spectral signature. Healthy vegetation is bright red in false color, and the data are real.",
         he="שלושה: לכל חומר חתימה ספקטרלית. צמחייה בריאה אדומה בוהקת בצבע כוזב, והנתונים אמיתיים.",
         say="שלושה: לכל חומר חתימה ספקטרלית. צמחייה בריאה אדומה בוהקת בצבע כּוֹזֵב, והנתונים אמיתיים.",
         cues=dict(en=["Three", "false"], he=["שלושה", "כוזב"]), hold=0.5),
    dict(id="f4", en="We know which light to collect. Now the guiding question itself: how much detail can you see from five hundred kilometers? That is the next topic.",
         he="יודעים איזה אור לאסוף. עכשיו השאלה המנחה עצמה: כמה פרט אפשר לראות מגובה 500 ק״מ? זה הנושא הבא.",
         say="יודעים איזה אור לאסוף. עכשיו השאלה המנחה עצמה: כמה פְּרָט אפשר לראות מִגּוֹבַהּ חמש מאות קילומטר? זה הנושא הבא.",
         cues=dict(en=["which", "detail", "next"], he=["איזה", "פרט", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "c1", "c2"],
           "C": ["c3", "c4", "d1", "d2", "d3"],
           "D": ["d4", "d5", "d6", "e1", "e2"],
           "E": ["e3", "e4", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5", "c1", "c2"],
           "C": ["c3", "c4", "d1", "d2", "d3"],
           "D": ["d4", "d5", "d6", "e1", "e2"],
           "E": ["e3", "e4", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "מְסַפֵּר", "homograph: mesaper (tells) vs mispar (a number)", "mesaper"),
    ("a1", "אֶלֶקְטְרוֹמַגְנֶטִיִּים", "technical loanword (electromagnetic)", "elektro-magnetiyim"),
    ("a2", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("a2", "חוֹם", "homograph: chom (heat) vs chum (brown)", "chom"),
    ("a3", "הַחוֹם", "homograph: chom (heat) vs chum (brown)", "ha-chom"),
    ("a4", "הַחוֹם", "homograph: chom (heat) vs chum (brown)", "ha-chom"),
    ("a4", "וְהַחוֹם", "homograph: chom (heat) vs chum (brown)", "ve-ha-chom"),
    ("a5", "הַמִּטְעָד", "acronym read as a word: mit'ad (payload)", "ha-mit'ad"),
    ("a5", "מִטְעָד", "acronym read as a word: mit'ad (payload)", "mit'ad"),
    ("a5", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("a5", "מִטְעָד", "acronym read as a word: mit'ad (payload)", "mit'ad"),
    ("a5", "מַכָּם", "acronym read as a word: makam (radar)", "makam"),
    ("a5", "הַהֶחְזֵר", "homograph: hechzer (the echo, the return) vs hachzar", "ha-hechzer"),
    ("b1", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("b1", "שְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "shnei"),
    ("b3", "הָאוּלְטְרָה-סָגוֹל", "loanword compound (ultraviolet)", "ha-ultra-sagol"),
    ("b3", "אֵדֵי", "homograph: edei (vapors of) vs adei (until, poetic)", "edei"),
    ("b3", "פַּסִּים", "homograph: pasim (bands, strips)", "pasim"),
    ("b3", "בָּאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ba-infra-adom"),
    ("b5", "הַנִּרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed)", "ha-nir'e"),
    ("b5", "כִּשְׁנֵי", "homograph: shnei (two of) vs sheni (second)", "ki-shnei"),
    ("c2", "מֵהָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "me-ha-infra-adom"),
    ("c3", "הָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ha-infra-adom"),
    ("c3", "בַּנִּרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed)", "ba-nir'e"),
    ("c4", "בְּלַנְדְסַט", "name (Landsat)", "be-landsat"),
    ("c4", "בְּסֶנְטִינֶל", "name (Sentinel)", "be-sentinel"),
    ("d2", "כּוֹזֵב", "rare word: kozev (false)", "kozev"),
    ("d2", "הָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ha-infra-adom"),
    ("d3", "הָאִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "ha-infra-adom"),
    ("d5", "מִסְפָּר", "homograph: mispar (a number) vs mesaper (tells)", "mispar"),
    ("d5", "מַדַּד", "homograph: madad (an index, construct) vs madad (he measured)", "madad"),
    ("d5", "אִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "infra-adom"),
    ("d5", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d5", "אִינְפְרָה-אָדוֹם", "loanword compound (infrared)", "infra-adom"),
    ("d6", "עָלֶה", "homograph: ale (a leaf) vs ala (went up) / ole", "ale"),
    ("d6", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("e1", "הַפְּרָט", "homograph: prat (a detail) vs peret / parat", "ha-prat"),
    ("e4", "בְּסֶנְטִינֶל", "name (Sentinel)", "be-sentinel"),
    ("f1", "מִטְעָד", "acronym read as a word: mit'ad (payload)", "mit'ad"),
    ("f1", "הַחוֹם", "homograph: chom (heat) vs chum (brown)", "ha-chom"),
    ("f2", "פַּסִּים", "homograph: pasim (bands, strips)", "pasim"),
    ("f2", "הַנִּרְאֶה", "homograph: nir'e (visible) vs nir'a (seemed)", "ha-nir'e"),
    ("f3", "כּוֹזֵב", "rare word: kozev (false)", "kozev"),
    ("f4", "פְּרָט", "homograph: prat (a detail) vs peret / parat", "prat"),
    ("f4", "מִגּוֹבַהּ", "homograph: mi-gova (from an altitude of) vs megube (backed up)", "mi-gova"),
    ("d5", "אַאי", "a Latin letter said by its name", "ai (the letter I)"),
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
