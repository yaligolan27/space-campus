"""Apollo chapter 5, topic 3 summary video, "Atmospheric drag and orbital decay" (2026-12-09): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t3; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t3.script.md). Row format as in ch01_t4_script.py
(both languages) and ch04_t2_script.py (niqqud):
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
Numbers follow topic 3 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2): at 420 km the air is 400 billion
times thinner than at the ground, yet the station loses about 70 m of altitude a day; a low satellite moves at 7.7
km/s; drag F = 1/2 C A rho v^2 with C about 2.2; for 1 m^2 at 420 km (rho = 3e-12 kg/m^3, v = 7,660 m/s) F = 0.0002 N,
the weight of a grain of rice; density halves every 40 to 50 km; the solar cycle lasts about 11 years and changes the
density at 400 km by a factor of 20 and more; a geomagnetic storm heats the upper atmosphere within hours (the 38
satellites); lifetime of a typical satellite under a moderate Sun: about 2 days at 200 km, 9 months at 400 km (4
months to 5 years with the Sun), 20 years at 600 km, 300 years at 800 km; break-up at about 80 km.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the third topic: why does a low satellite lose altitude, and when does it fall?",
         he="סיכום קצר של הנושא השלישי: למה לוויין נמוך מאבד גובה, ומתי הוא נופל?",
         say="סיכום קצר של הנושא השלישי: למה לוויין נמוך מאבד גּוֹבַהּ, ומתי הוא נופל?",
         hold=0.3),
    # ---- A · The drag force
    dict(id="a1", en="Where the space station flies, the air is four hundred billion times thinner than the air we breathe. Yet it loses about seventy meters a day.",
         he="בגובה של תחנת החלל האוויר דליל פי 400 מיליארד מהאוויר שאנחנו נושמים. ובכל זאת היא מאבדת שם כ-70 מטר ביום.",
         say="בגובה של תחנת החלל האוויר דליל פי ארבע מאות מיליארד מהאוויר שאנחנו נושמים. ובכל זאת היא מאבדת שָׁם כשבעים מטר ביום.",
         cues=dict(en=["thinner", "loses"], he=["דליל", "מאבדת"])),
    dict(id="a2", en="The answer is speed. Each second the satellite sweeps through seven point seven kilometers of air, hitting every molecule in it.",
         he="התשובה היא המהירות. בכל שנייה הלוויין חוצה 7.7 ק״מ של אוויר, ומתנגש בכל מולקולה בדרך.",
         say="התשובה היא המהירות. בכל שנייה הלוויין חוֹצֶה שבע נקודה שבע קילומטר של אוויר, ומתנגש בכל מולקולה בדרך.",
         cues=dict(en=["speed", "sweeps", "hitting"], he=["המהירות", "חוצה", "ומתנגש"])),
    dict(id="a3", en="The force always acts against the motion. That is drag.",
         he="הכוח שנוצר פועל תמיד נגד כיוון התנועה. זה הגרר.",
         say="הכוח שנוצר פועל תמיד נגד כיוון התנועה. זה הַגְּרָר.",
         cues=dict(en=["against", "drag"], he=["נגד", "הגרר"])),
    dict(id="a4", en="The book's formula: one half, times the drag coefficient, times the cross-section area, times air density, times speed squared.",
         he="נוסחת הספר: חצי, כפול מקדם הגרר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע.",
         say="נוסחת הַסֵּפֶר: חצי, כפול מְקַדֵּם הַגְּרָר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע.",
         cues=dict(en=["coefficient", "area", "density", "speed"], he=["מקדם", "שטח", "צפיפות", "המהירות"])),
    dict(id="a5", en="On one square meter, at four hundred twenty kilometers, that comes to the weight of a grain of rice.",
         he="על מטר רבוע אחד, בגובה 420 ק״מ, יוצא כוח כמו המשקל של גרגיר אורז.",
         say="על מטר רבוע אחד, בגובה ארבע מאות ועשרים קילומטר, יוצא כוח כמו המשקל של גרגיר אורז.",
         cues=dict(en=["square", "rice"], he=["רבוע", "אורז"]), hold=0.4),
    # ---- B · Air density: altitude, the Sun, day and night
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The factor that matters most is density. At low-orbit altitudes it halves every forty to fifty kilometers.",
         he="הגורם שקובע יותר מכול הוא הצפיפות. בגובה של לוויינים נמוכים היא נחתכת בחצי בכל 40 עד 50 ק״מ.",
         say="הגורם שקובע יותר מכול הוא הצפיפות. בגובה של לוויינים נמוכים היא נחתכת בחצי בכל ארבעים עד חמישים קילומטר.",
         cues=dict(en=["density", "halves"], he=["הצפיפות", "בחצי"])),
    dict(id="b2", en="The Sun heats the upper atmosphere, and it swells upward. So at the satellite's altitude there is more air.",
         he="השמש מחממת את האטמוספרה העליונה, והיא מתנפחת כלפי מעלה. לכן בגובה הלוויין יש יותר אוויר.",
         say="השמש מחממת את הָאַטְמוֹסְפֵרָה העליונה, והיא מתנפחת כלפי מעלה. לכן בגובה הלוויין יש יותר אוויר.",
         cues=dict(en=["heats", "upward", "more"], he=["מחממת", "מעלה", "יותר"])),
    dict(id="b3", en="Solar activity rises and falls over about eleven years. Between a minimum and a strong peak, the density at four hundred kilometers changes twenty-fold or more.",
         he="פעילות השמש עולה ויורדת במחזור של כ-11 שנים. בין שפל לשיא חזק, הצפיפות בגובה 400 ק״מ שונה פי 20 ויותר.",
         say="פעילות השמש עוֹלָה ויורדת במחזור של כאחת עשרה שנים. בין שפל לשיא חזק, הצפיפות בגובה ארבע מאות קילומטר שונה פי עשרים ויותר.",
         cues=dict(en=["eleven", "twenty-fold"], he=["כאחת", "עשרים"])),
    dict(id="b4", en="And there are short jumps: a geomagnetic storm heats the atmosphere within hours. That is how the thirty-eight satellites of the opening were lost.",
         he="ויש קפיצות קצרות: סופה גאומגנטית מחממת את האטמוספרה בתוך שעות. כך אבדו 38 הלוויינים מפתיחת הפרק.",
         say="ויש קפיצות קצרות: סופה גֵּאוֹמַגְנֶטִית מחממת את הָאַטְמוֹסְפֵרָה בתוך שעות. כך אבדו שלושים ושמונה הלוויינים מפתיחת הפרק.",
         cues=dict(en=["storm", "thirty-eight"], he=["סופה", "שלושים"])),
    dict(id="b5", en="And within each lap: on the day side the atmosphere is more swollen, so at the satellite's altitude the air is denser than at night.",
         he="וגם בתוך כל הקפה: בצד היום האטמוספרה נפוחה יותר, ובגובה הלוויין האוויר צפוף יותר מאשר בצד הלילה.",
         say="וגם בתוך כל הַקָּפָה: בצד היום הָאַטְמוֹסְפֵרָה נפוחה יותר, ובגובה הלוויין האוויר צפוף יותר מאשר בצד הלילה.",
         cues=dict(en=["day", "denser"], he=["היום", "צפוף"]), hold=0.4),
    # ---- C · Decay: the orbit sinks and becomes round
    dict(id="T2", dur=0.6),
    dict(id="c1", en="What does drag do to the orbit? It takes energy from it, and the semi-major axis shrinks. That is orbital decay.",
         he="מה הגרר עושה למסלול? הוא לוקח ממנו אנרגיה, וחצי הציר הראשי מתקצר. זו דעיכת מסלול.",
         say="מה הַגְּרָר עושה למסלול? הוא לוקח ממנו אנרגיה, וחצי הציר הראשי מתקצר. זו דעיכת מסלול.",
         cues=dict(en=["energy", "shrinks", "decay"], he=["אנרגיה", "מתקצר", "דעיכת"])),
    dict(id="c2", en="In an elliptical orbit nearly all the drag is concentrated near perigee, where the air is far denser.",
         he="במסלול אליפטי כמעט כל הגרר מתרכז ליד הפריגיאה, שם האוויר צפוף בהרבה.",
         say="במסלול אֶלִיפְּטִי כמעט כל הַגְּרָר מתרכז ליד הַפֶּרִיגֵיאָה, שָׁם האוויר צפוף בהרבה.",
         cues=dict(en=["elliptical", "perigee"], he=["אליפטי", "הפריגיאה"])),
    dict(id="c3", en="Braking at perigee lowers the apogee, while perigee itself hardly moves. So the orbit also becomes rounder.",
         he="בלימה בפריגיאה מורידה את האפוגיאה, והפריגיאה עצמה כמעט לא זזה. לכן המסלול גם מתעגל.",
         say="בלימה בַּפֶּרִיגֵיאָה מורידה את הָאַפּוֹגֵיאָה, וְהַפֶּרִיגֵיאָה עצמה כמעט לא זזה. לכן המסלול גם מתעגל.",
         cues=dict(en=["apogee", "hardly", "rounder"], he=["האפוגיאה", "זזה", "מתעגל"])),
    dict(id="c4", en="And a surprise: the satellite that drag brakes circles faster. The braking drops it to a lower orbit, and a lower orbit is a faster one.",
         he="והפתעה: הלוויין שהגרר בולם מקיף מהר יותר. הבלימה מורידה אותו למסלול נמוך יותר, ומסלול נמוך הוא מסלול מהיר.",
         say="והפתעה: הלוויין שֶׁהַגְּרָר בולם מקיף מהר יותר. הבלימה מורידה אותו למסלול נמוך יותר, ומסלול נמוך הוא מסלול מהיר.",
         cues=dict(en=["faster", "lower"], he=["מהר", "נמוך"]), hold=0.4),
    # ---- D · Lifetime in orbit and re-entry
    dict(id="T3", dur=0.6),
    dict(id="d1", en="How long does a satellite nobody corrects stay up? At two hundred kilometers, about two days. At four hundred, about nine months.",
         he="כמה זמן יישאר במסלול לוויין שלא מתקנים? בגובה 200 ק״מ כיומיים. בגובה 400, כתשעה חודשים.",
         say="כמה זמן יישאר במסלול לוויין שלא מְתַקְּנִים? בגובה מאתיים קילומטר כְּיוֹמַיִים. בגובה ארבע מאות, כתשעה חודשים.",
         cues=dict(en=["two", "four"], he=["מאתיים", "ארבע"])),
    dict(id="d2", en="At six hundred kilometers, about twenty years, and at eight hundred, about three hundred. Lifetime grows very fast with altitude.",
         he="בגובה 600 ק״מ כ-20 שנה, ובגובה 800 כ-300 שנה. זמן החיים גדל מהר מאוד עם הגובה.",
         say="בגובה שש מאות קילומטר כעשרים שנה, ובגובה שמונה מאות כשלוש מאות שנה. זמן החיים גָּדֵל מהר מאוד עם הַגּוֹבַהּ.",
         cues=dict(en=["six", "eight", "fast"], he=["שש", "שמונה", "מהר"])),
    dict(id="d3", en="But it all depends on the Sun: at four hundred kilometers, from four months to five years. So you compute a range, not a number.",
         he="אבל הכול תלוי בשמש: בגובה 400 ק״מ, בין ארבעה חודשים לחמש שנים. לכן מחשבים טווח, ולא מספר.",
         say="אבל הכול תלוי בשמש: בגובה ארבע מאות קילומטר, בין ארבעה חודשים לחמש שנים. לכן מחשבים טווח, ולא מִסְפָּר.",
         cues=dict(en=["Sun", "months", "range"], he=["בשמש", "ארבעה", "טווח"]), hold=0.4),
    dict(id="d4", en="As it sinks the air thickens, and the descent speeds up. It spends most of its life near the top, and the end is quick.",
         he="ככל שהוא יורד האוויר מצטופף, והירידה מאיצה. רוב חייו עוברים עליו למעלה, והסוף מהיר.",
         cues=dict(en=["speeds", "top", "quick"], he=["מאיצה", "למעלה", "מהיר"])),
    dict(id="d5", en="At about eighty kilometers it breaks up, and most of it burns. That is re-entry.",
         he="בגובה של כ-80 ק״מ הוא מתפרק, ורובו נשרף. זו הכניסה לאטמוספרה.",
         say="בגובה של כשמונים קילומטר הוא מתפרק, ורובו נשרף. זו הכניסה לָאַטְמוֹסְפֵרָה.",
         cues=dict(en=["breaks", "re-entry"], he=["מתפרק", "הכניסה"])),
    dict(id="d6", en="Really big objects aren't left to chance: one large engine burn brings them down over an empty stretch of ocean.",
         he="גופים גדולים באמת לא משאירים למזל: פעימת מנוע גדולה מורידה אותם אל אזור ריק באוקיינוס.",
         say="גופים גדולים באמת לא משאירים למזל: פעימת מנוע גדולה מורידה אותם אֶל אזור ריק באוקיינוס.",
         cues=dict(en=["burn", "empty"], he=["פעימת", "ריק"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: drag acts against the motion, and depends above all on air density, which falls fast with altitude and rises with solar activity.",
         he="שלושה דברים לקחת מהנושא. אחד: הגרר פועל נגד התנועה, ותלוי יותר מכול בצפיפות האוויר, שיורדת מהר עם הגובה ועולה כשהשמש פעילה.",
         say="שלושה דברים לקחת מהנושא. אחד: הַגְּרָר פועל נגד התנועה, ותלוי יותר מכול בצפיפות האוויר, שיורדת מהר עם הַגּוֹבַהּ וְעוֹלָה כשהשמש פעילה.",
         cues=dict(en=["One", "density", "falls", "rises"], he=["אחד", "בצפיפות", "שיורדת", "ועולה"])),
    dict(id="e2", en="Two: drag lowers the orbit and rounds it, and the satellite itself circles faster.",
         he="שניים: הגרר מוריד את המסלול ומעגל אותו, והלוויין עצמו מקיף מהר יותר.",
         say="שניים: הַגְּרָר מוריד את המסלול וּמְעַגֵּל אותו, והלוויין עצמו מקיף מהר יותר.",
         cues=dict(en=["Two"], he=["שניים"])),
    dict(id="e3", en="Three: lifetime grows very fast with altitude, from days to centuries, and because of the Sun it can only be predicted as a range.",
         he="שלושה: זמן החיים גדל מהר מאוד עם הגובה, מימים עד מאות שנים, ובגלל השמש אפשר לחזות אותו רק כטווח.",
         say="שלושה: זמן החיים גָּדֵל מהר מאוד עם הַגּוֹבַהּ, מימים עד מאות שנים, ובגלל השמש אפשר לחזות אותו רק כטווח.",
         cues=dict(en=["Three", "Sun"], he=["שלושה", "השמש"]), hold=0.5),
    dict(id="e4", en="So how do you stay up? You give the satellite back the speed drag took. That takes an engine.",
         he="אז איך נשארים למעלה? מחזירים ללוויין את המהירות שהגרר לקח. לזה צריך מנוע.",
         say="אז איך נשארים למעלה? מחזירים ללוויין את המהירות שֶׁהַגְּרָר לקח. לזה צריך מנוע.",
         cues=dict(en=["back", "engine"], he=["מחזירים", "מנוע"])),
    dict(id="e5", en="Next topic: maneuvers. How to move a satellite from orbit to orbit, and what it costs.",
         he="בנושא הבא: תמרונים. איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה.",
         say="בנושא הבא: תִּמְרוֹנִים. איך מעבירים לוויין ממסלול למסלול, וכמה זה עוֹלֶה.",
         cues=dict(en=["maneuvers", "costs"], he=["תמרונים", "עולה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D1": ["d1", "d2", "d3"],
           "D2": ["d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4", "b5"],
           "C": ["c1", "c2", "c3", "c4"],
           "D1": ["d1", "d2", "d3"],
           "D2": ["d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("a1", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("a2", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("a3", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("a4", "הַסֵּפֶר", "homograph: ha-sefer (the book) vs ha-sapar (the barber)", "ha-sefer"),
    ("a4", "מְקַדֵּם", "homograph: mekadem (a coefficient) vs mukdam (early) / mi-kedem", "mekadem"),
    ("a4", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("b2", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("b3", "עוֹלָה", "gender homograph: ola (costs; feminine) vs ole", "ola"),
    ("b4", "גֵּאוֹמַגְנֶטִית", "technical loanword (geomagnetic)", "ge'o-magnetit"),
    ("b4", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("b5", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("b5", "הָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "ha-atmosfera"),
    ("c1", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("c2", "אֶלִיפְּטִי", "loanword (elliptical)", "elipti"),
    ("c2", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("c2", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("c2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c3", "בַּפֶּרִיגֵיאָה", "technical loanword (perigee)", "ba-perige'a"),
    ("c3", "הָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ha-apoge'a"),
    ("c3", "וְהַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ve-ha-perige'a"),
    ("c4", "שֶׁהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "she-ha-grar"),
    ("d1", "מְתַקְּנִים", "homograph: metaknim (correct, verb) vs mitkanim (facilities)", "metaknim"),
    ("d1", "כְּיוֹמַיִים", "prefixed form: ke-yomayim (about two days)", "ke-yomayim"),
    ("d2", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("d2", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("d3", "מִסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "mispar"),
    ("d5", "לָאַטְמוֹסְפֵרָה", "loanword (atmosphere)", "la-atmosfera"),
    ("d6", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("e1", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e1", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("e1", "וְעוֹלָה", "gender homograph: ola (rises; feminine) vs ole", "ve-ola"),
    ("e2", "הַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "ha-grar"),
    ("e2", "וּמְעַגֵּל", "homograph: me'agel (rounds, makes round) vs ma'gal (a circle)", "u-me'agel"),
    ("e3", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("e3", "הַגּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "ha-gova"),
    ("e4", "שֶׁהַגְּרָר", "homograph: grar (drag, noun) vs garar (he dragged)", "she-ha-grar"),
    ("e5", "תִּמְרוֹנִים", "technical term: timronim (maneuvers)", "timronim"),
    ("e5", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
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
