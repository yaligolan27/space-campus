"""Space engineering course, chapter 2 "הנעה רקטית", topic 5 "משגרים: שלבים, הפסדים ומסלול השיגור": the topic summary
video (2026-12-21). Hebrew only.

It opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and go straight
to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video hn02_t5; paths in videos.json). Row format as in
hn02_opening_script.py: `he` is the caption; `say`, where the voice needs it (numbers as words, niqqud on homographs).
"הכבידה" with a prefix is not said (the voice read "לַכְּבִידָה" as "lachvida", topic 4): the narration says "כוח המשיכה" or a
bare "כְּבִידָה".

Facts, all from the topic text and its sims (content/topic-05.html, sims/topic-05.js; sources in plan/01-sources.md):
  - An empty tank is dead weight; a launcher is a stack of rockets (stages), each drops when empty. Every stage has its own
    mass ratio and the velocity changes add up. 9,400 m/s, kerosene/oxygen (Isp 340 s), structure 8%: one stage does not
    reach, two ~31 t at liftoff per tonne of payload, three 26. Hydrogen/oxygen (450 s, structure 10%): one 48, two ~13.5.
    Each extra stage adds less, and adds engines, separation and an air start: failure points and cost. Most launchers have
    two stages, sometimes with side boosters. Engineering view: the first stage has big thrust and a nozzle for the air
    below; the upper stage works in vacuum with a big nozzle, and its Isp matters more (a kilogram saved there is a kilogram
    of payload); many upper stages burn hydrogen and oxygen, many restart in space.
  - Low orbit 7.8 km/s, launcher budget ~9.4. Most of the gap is gravity loss: a hovering rocket gains nothing; a climbing
    one loses 9.8 m/s every second of climb. T/W 1.3: ~3 min burn, gravity takes almost 1,750 of 4,150 m/s; T/W 3: 750.
    Big engines are dead weight, and a fast launcher in dense air takes drag, heat and loads: most lift off at 1.2-1.5.
    Real: gravity 1.1-1.6 km/s, drag 40-160 m/s, steering tens to hundreds; 1.5-2 km/s above orbital speed; Earth gives
    some back, ~9.4.
  - Gravity turn: vertical for a few seconds, a small pitch kick of a few degrees, then thrust along the velocity and gravity
    bends the path. 2.2 degrees: stage 1 ends after ~2.5 min at ~75 km, ~3 km/s; no kick: 120 km with no horizontal speed;
    4 degrees: flattens early, stays in dense air, the pressure jumps. Max Q ~1 minute after liftoff at 11-14 km (ours 63 s,
    11 km); many launchers throttle down before it. Broom on a palm; the engine sits on a gimbal and tilts a few degrees;
    the guidance computer reads gyroscopes and accelerometers tens of times a second.
  - The ground at the equator moves east ~465 m/s (x cos latitude), a gift for an eastward launch: Kourou 463, Cape
    Canaveral 409, Baikonur 325; west costs. The inclination cannot be smaller than the site's latitude: Canaveral 28.5,
    Kourou 5.2; GTO to GEO ~1.5 km/s from Kourou, ~1.8 from Canaveral. Stages fall along the path: launches go over sea.
"""

ROWS = [
    # ---- S · title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="נושא 5: משגרים, שלבים, הפסדים ומסלול השיגור.",
         say="נושא חמש: מְשַׁגְּרִים, שלבים, הֶפְסֵדִים וּמַסְלוּל הַשִּׁגּוּר.", cues=dict(he=["משגרים", "שלבים"]), hold=0.4),
    dict(id="s2", he="משגר של שלב אחד כמעט לא מגיע למסלול. אז איך משגרים מגיעים אליו כמה פעמים בשבוע? בשלושה רעיונות: שלבים, הדרך למעלה, ומקום השיגור.",
         say="מְשַׁגֵּר של שלב אחד כמעט לא מגיע למסלול. אז איך מְשַׁגְּרִים מגיעים אליו כמה פעמים בשבוע? בשלושה רעיונות: שלבים, הדרך למעלה, וּמְקוֹם הַשִּׁגּוּר.",
         cues=dict(he=["משגר", "אז", "שלבים", "הדרך", "ומקום"]), hold=0.4),
    # ---- A · stages
    dict(id="T1", dur=0.4),
    dict(id="a1", he="מכל ריק הוא משקל מת. לכן בונים את המשגר כערימה של רקטות, שלבים. כשהדלק של שלב נגמר, הוא נפרד ונופל, והשלב הבא דוחף משגר קל בהרבה.",
         say="מְכָל ריק הוא משקל מת. לכן בונים את הַמְּשַׁגֵּר כַּעֲרֵמָה של רָקֶטוֹת, שלבים. כשהדלק של שלב נגמר, הוא נפרד ונופל, והשלב הבא דוחף מְשַׁגֵּר קל בהרבה.",
         cues=dict(he=["מכל", "לכן", "כשהדלק", "והשלב"]), hold=0.3),
    dict(id="a2", he="לכל שלב יחס מסות משלו, ושינויי המהירות של השלבים מצטברים.",
         say="לכל שלב יַחַס מַסּוֹת משלו, ושינויי המהירות של השלבים מצטברים.", cues=dict(he=["לכל", "ושינויי"]), hold=0.3),
    dict(id="a3", he="עם נפט וחמצן ומבנה של 8%, שלב אחד לא מגיע. שני שלבים מגיעים, עם כ-31 טון בהמראה לכל טון מטען. ועם מימן וחמצן, שני שלבים צריכים רק כ-13.5 טון.",
         say="עם נפט וְחַמְצָן וּמִבְנֶה של שמונה אחוזים, שלב אחד לא מגיע. שני שלבים מגיעים, עם כשלושים ואחד טון בהמראה לכל טון מִטְעָן. ועם מימן וְחַמְצָן, שני שלבים צריכים רק כשלושה עשר וחצי טון.",
         cues=dict(he=["עם", "שלב", "שני", "ועם"]), hold=0.3),
    dict(id="a4", he="אז למה לא עשרה שלבים? כי כל שלב נוסף מוסיף פחות, וכל אחד צריך מנועים, הפרדה והדלקה באוויר: עוד נקודות כשל. לכן לרוב המשגרים שני שלבים, לפעמים עם מאיצי צד.",
         say="אז למה לא עשרה שלבים? כי כל שלב נוסף מוסיף פחות, וכל אחד צריך מנועים, הַפְרָדָה וְהַדְלָקָה באוויר: עוד נקודות כֶּשֶׁל. לכן לרוב הַמְּשַׁגְּרִים שני שלבים, לפעמים עם מַאִיצֵי צַד.",
         cues=dict(he=["אז", "כי", "וכל", "לכן", "לפעמים"]), hold=0.3),
    dict(id="a5", he="מבט הנדסי: לשלב הראשון דחף גדול ונחיר לאוויר שלמטה. לשלב העליון נחיר גדול לריק, ושם כל קילוגרם שנחסך הוא עוד קילוגרם מטען. לכן שלבים עליונים רבים שורפים מימן וחמצן, ויודעים להידלק שוב בחלל.",
         say="מבט הנדסי: לשלב הראשון דַּחַף גדול וְנָחִיר לאוויר שלמטה. לשלב העליון נָחִיר גדול לָרִיק, ושם כל קילוגרם שנחסך הוא עוד קילוגרם מִטְעָן. לכן שלבים עליונים רבים שורפים מימן וְחַמְצָן, ויודעים להידלק שוב בחלל.",
         cues=dict(he=["מבט", "לשלב", "לשלב", "ושם", "לכן"]), hold=0.5),
    # ---- B · losses on the way up
    dict(id="T2", dur=0.4),
    dict(id="b1", he="מסלול נמוך דורש כ-7.8 ק\"מ בשנייה, אבל משגר צריך כ-9.4. לאן הולך ההפרש? רובו הולך על הפסד כבידה.",
         say="מסלול נמוך דורש כשבעה נקודה שמונה קילומטרים בשנייה, אבל מְשַׁגֵּר צריך כתשעה נקודה ארבעה. לאן הולך ההפרש? רובו הולך על הֶפְסֵד כְּבִידָה.",
         cues=dict(he=["מסלול", "אבל", "לאן", "רובו"]), hold=0.3),
    dict(id="b2", he="רקטה שמרחפת במקום שורפת דלק ולא צוברת מהירות בכלל. וגם רקטה שעולה מאבדת 9.8 מטר בשנייה מהמהירות שלה, בכל שנייה של טיפוס.",
         say="רָקֶטָה שמרחפת במקום שורפת דלק ולא צוברת מהירות בכלל. וגם רָקֶטָה שעולה מאבדת תשעה נקודה שמונה מטר בשנייה מהמהירות שלה, בכל שנייה של טיפוס.",
         cues=dict(he=["רקטה", "וגם", "בכל"]), hold=0.3),
    dict(id="b3", he="לכן מנוע חזק מפסיד פחות. ביחס דחף למשקל של 1.3, כוח המשיכה לוקח כ-1,750 מטר בשנייה; ביחס של 3, רק 750.",
         say="לכן מנוע חזק מפסיד פחות. ביחס דַּחַף למשקל של אחת נקודה שלוש, כוח המשיכה לוקח כאלף שבע מאות וחמישים מטר בשנייה. ביחס של שלוש, רק שבע מאות וחמישים.",
         cues=dict(he=["לכן", "ביחס", "ביחס"]), hold=0.3),
    dict(id="b3b", he="אבל מנועים חזקים הם משקל מת, ומשגר מהיר מדי באוויר הצפוף סופג עומסים. לכן רוב המשגרים ממריאים ביחס של 1.2 עד 1.5.",
         say="אבל מנועים חזקים הם משקל מת, וּמְשַׁגֵּר מהיר מדי באוויר הצפוף סופג עומסים. לכן רוב הַמְּשַׁגְּרִים ממריאים ביחס של אחת נקודה שתיים עד אחת נקודה חמש.",
         cues=dict(he=["אבל", "לכן"]), hold=0.3),
    dict(id="b4", he="במשגר אמיתי הפסד הכבידה הוא 1.1 עד 1.6 ק\"מ בשנייה, ועוד מעט הולך על גרר ועל היגוי: יחד, 1.5 עד 2 ק\"מ בשנייה מעל המהירות המסלולית.",
         say="בִּמְשַׁגֵּר אמיתי, הֶפְסֵד כְּבִידָה הוא אחד נקודה אחד עד אחד נקודה שש קילומטרים בשנייה, ועוד מעט הולך על גְּרָר ועל הִגּוּי: יחד, אחד וחצי עד שניים קילומטרים בשנייה מעל המהירות הַמַּסְלוּלִית.",
         cues=dict(he=["במשגר", "ועוד", "יחד"]), hold=0.5),
    # ---- C · the way up: gravity turn, max Q, steering
    dict(id="T3", dur=0.4),
    dict(id="c1", he="משגר לא עולה ישר עד החלל ורק שם פונה. הוא עולה אנכית כמה שניות, נוטה כמה מעלות, ומשם המנוע דוחף בכיוון התנועה, וכוח המשיכה מכופף את המסלול אל האופק. זו פנייה בכבידה.",
         say="מְשַׁגֵּר לא עולה ישר עד החלל ורק שם פונה. הוא עולה אנכית כמה שניות, נוטה כמה מעלות, ומשם המנוע דוחף בכיוון התנועה, וכוח המשיכה מְכוֹפֵף את המסלול אל הָאֹפֶק. זו פנייה בִּכְבִידָה.",
         cues=dict(he=["משגר", "הוא", "נוטה", "ומשם", "וכוח", "זו"]), hold=0.3),
    dict(id="c2", he="בהטיה של 2.2 מעלות, השלב הראשון נגמר אחרי כשתי דקות וחצי, בגובה כ-75 ק\"מ ובמהירות כ-3 ק\"מ בשנייה.",
         say="בְּהַטָּיָה של שתיים נקודה שתיים מעלות, השלב הראשון נגמר אחרי כשתי דקות וחצי, בגובה כשבעים וחמישה קילומטרים ובמהירות כשלושה קילומטרים בשנייה.",
         cues=dict(he=["בהטיה"]), hold=0.3),
    dict(id="c2b", he="בלי הטיה, הוא מגיע ל-120 ק\"מ בלי מהירות אופקית. ובהטיה של 4, הוא משתטח מוקדם ונשאר באוויר הצפוף.",
         say="בלי הַטָּיָה, הוא מגיע למאה ועשרים קילומטרים בלי מהירות אֹפְקִית. וּבְהַטָּיָה של ארבע, הוא מִשְׁתַּטֵּחַ מוקדם ונשאר באוויר הצפוף.",
         cues=dict(he=["בלי", "ובהטיה"]), hold=0.3),
    dict(id="c3", he="הרגע הקשה ביותר למבנה הוא הלחץ הדינמי המרבי: כדקה אחרי ההמראה, בגובה 11 עד 14 ק\"מ. משגרים רבים מנמיכים את הדחף לפניו.",
         say="הרגע הקשה ביותר לַמִּבְנֶה הוא הַלַּחַץ הַדִּינָמִי הַמְּרַבִּי: כדקה אחרי ההמראה, בגובה אחד עשר עד ארבעה עשר קילומטרים. מְשַׁגְּרִים רבים מנמיכים את הַדַּחַף לפניו.",
         cues=dict(he=["הרגע", "כדקה", "משגרים"]), hold=0.3),
    dict(id="c4", he="ומה שומר על הכיוון? משגר דומה למטאטא שעומד על כף היד. המנוע יושב על מפרק הטיה, ומחשב הניווט מתקן אותו עשרות פעמים בשנייה, לפי ג'ירוסקופים ומדי תאוצה.",
         say="ומה שומר על הכיוון? מְשַׁגֵּר דומה לְמַטְאֲטֵא שעומד על כף היד. המנוע יושב על מִפְרַק הַטָּיָה, ומחשב הניווט מְתַקֵּן אותו עשרות פעמים בשנייה, לפי גִ'ירוֹסְקוֹפִּים וּמַדֵּי תְּאוּצָה.",
         cues=dict(he=["ומה", "משגר", "המנוע", "ומחשב"]), hold=0.5),
    # ---- D · the launch site
    dict(id="T4", dur=0.4),
    dict(id="d1", he="והמקום: כדור הארץ מסתובב, ועל קו המשווה הקרקע נעה מזרחה בכ-465 מטר בשנייה. משגר שיוצא מזרחה מקבל אותם במתנה: מקורו 463, מכף קנוורל 409. ושיגור מערבה עולה ביוקר.",
         say="והמקום: כדור הארץ מסתובב, ועל קו הַמַּשְׁוֶה הקרקע נעה מזרחה בכארבע מאות שישים וחמישה מטר בשנייה. מְשַׁגֵּר שיוצא מזרחה מקבל אותם במתנה: מִקּוּרוּ, ארבע מאות שישים ושלושה. מִכֵּף קָנָבֶרָל, ארבע מאות ותשעה. ושיגור מערבה עולה ביוקר.",
         cues=dict(he=["והמקום", "ועל", "משגר", "מקורו", "מכף", "ושיגור"]), hold=0.3),
    dict(id="d2", he="והשפעה חשובה עוד יותר: הנטייה של המסלול לא יכולה להיות קטנה מקו הרוחב של האתר. מכף קנוורל, 28.5 מעלות. מקורו, 5.2. לכן המעבר למסלול הגאוסטציונרי זול מקורו בכ-300 מטר בשנייה.",
         say="והשפעה חשובה עוד יותר: הנטייה של המסלול לא יכולה להיות קטנה מקו הרוחב של האתר. מִכֵּף קָנָבֶרָל, עשרים ושמונה וחצי מעלות. מִקּוּרוּ, חמש נקודה שתיים. לכן המעבר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי זול מִקּוּרוּ בכשלוש מאות מטר בשנייה.",
         cues=dict(he=["והשפעה", "הנטייה", "מכף", "מקורו", "לכן"]), hold=0.3),
    dict(id="d3", he="ובטיחות: שלבים ריקים נופלים לאורך המסלול, ולכן משגרים מעל הים.",
         say="ובטיחות: שלבים ריקים נופלים לאורך המסלול, ולכן מְשַׁגְּרִים מעל הים.", cues=dict(he=["ובטיחות", "ולכן"]), hold=0.5),
    # ---- G · takeaways
    dict(id="T5", dur=0.4),
    dict(id="g1", he="שלושה דברים לקחת מהנושא.", hold=0.2),
    dict(id="g2", he="אחד: שלבים זורקים משקל מת, ושינויי המהירות שלהם מצטברים. לרוב המשגרים שניים.",
         say="אחד: שלבים זורקים משקל מת, ושינויי המהירות שלהם מצטברים. לרוב הַמְּשַׁגְּרִים שניים.", cues=dict(he=["אחד"]), hold=0.2),
    dict(id="g3", he="שתיים: משגר צריך כ-9.4 ק\"מ בשנייה ולא 7.8, ורוב ההפרש הוא הפסד כבידה.",
         say="שתיים: מְשַׁגֵּר צריך כתשעה נקודה ארבעה קילומטרים בשנייה ולא שבעה נקודה שמונה, ורוב ההפרש הוא הֶפְסֵד כְּבִידָה.",
         cues=dict(he=["שתיים"]), hold=0.2),
    dict(id="g4", he="שלוש: עולים בפנייה בכבידה, ומשגרים מזרחה, קרוב לקו המשווה ככל שאפשר.",
         say="שלוש: עולים בפנייה בִּכְבִידָה, וּמְשַׁגְּרִים מזרחה, קרוב לקו הַמַּשְׁוֶה ככל שאפשר.", cues=dict(he=["שלוש"]), hold=0.5),
    dict(id="g5", he="מכירים כבר את כל זה? אפשר לגלול ישר לבוחן. ואם משהו היה מהיר מדי, הוא מחכה בטקסט ובסימולציות שלמטה.",
         cues=dict(he=["מכירים", "ואם"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "s2", "a1", "a2", "a3"],
        "B": ["a4", "a5", "b1", "b2"],
        "C": ["b3", "b3b", "b4", "c1"],
        "D": ["c2", "c2b", "c3", "c4"],
        "E": ["d1", "d2", "d3"],
        "F": ["g1", "g2", "g3", "g4", "g5"],
    }
}

STT_SAME = {"he": [("השיגור", "הַשִּׁגּוּר"), ("כערימה", "כַּעֲרֵמָה"), ("כ שלושה", "כשלושה"),
                   ("כ1750", "כאלף שבע מאות וחמישים"), ("750", "שבע מאות וחמישים"), ("היגוי", "הִגּוּי"),
                   ("האופק", "הָאֹפֶק"), ("אופקית", "אֹפְקִית"), ("ארבע עשר", "ארבעה עשר"), ("המשווה", "הַמַּשְׁוֶה"),
                   ("קנוורל", "קָנָבֶרָל"), ("וההשפעה", "והשפעה")]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("מְשַׁגֵּר / מְשַׁגְּרִים", "meshager / meshagrim, a launcher (not a missile)"), ("רָקֶטָה / רָקֶטוֹת", "raketa / raketot"),
          ("כַּעֲרֵמָה", "ka-arema, as a stack"), ("יַחַס מַסּוֹת", "yachas masot, mass ratio"), ("מִבְנֶה", "mivne, structure"),
          ("מִטְעָן", "mit'an, payload"), ("הַפְרָדָה וְהַדְלָקָה", "hafrada ve-hadlaka, separation and ignition"), ("כֶּשֶׁל", "keshel, failure"),
          ("מַאִיצֵי צַד", "ma'itzei tzad, side boosters"), ("נָחִיר", "nachir, nozzle"), ("לָרִיק", "la-rik, for vacuum"),
          ("הֶפְסֵד כְּבִידָה", "hefsed kvida, gravity loss (no prefix on kvida: 'la-kvida' came out as 'lachvida' in topic 4)"),
          ("גְּרָר", "grar, drag"), ("הִגּוּי", "higuy, steering"), ("מְכוֹפֵף", "mechofef, bends"), ("הָאֹפֶק", "ha-ofek, the horizon"),
          ("פְּנִיָּה בִּכְבִידָה", "pniya bichvida, gravity turn"), ("הַטָּיָה", "hataya, a tilt"), ("אֹפְקִית", "ofkit, horizontal"),
          ("מִשְׁתַּטֵּחַ", "mishtate'ach, flattens"), ("הַלַּחַץ הַדִּינָמִי הַמְּרַבִּי", "ha-lachatz ha-dinami ha-merabi, max Q"),
          ("מַטְאֲטֵא", "mat'ate, a broom"), ("מִפְרַק הַטָּיָה", "mifrak hataya, gimbal"), ("גִ'ירוֹסְקוֹפִּים", "gyroscopes"),
          ("מַדֵּי תְּאוּצָה", "madei te'utza, accelerometers"), ("הַמַּשְׁוֶה", "ha-mashve, the equator"), ("מִקּוּרוּ", "mi-Kourou"),
          ("מִכֵּף קָנָבֶרָל", "mi-Kef Kanaveral, from Cape Canaveral"), ("הַנְּטִיָּה", "ha-netiya, the inclination"),
          ("הַגֵּאוֹסְטַצְיוֹנָרִי", "geostationary")]


def spoken(rid, lang):
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r.get("say", r["he"])


def take_text(take, lang):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    return w.strip(".,:;?!\"'()").replace("־", "-")


def _cue_indices():
    import re
    nq = lambda w: re.sub(r"[֑-ׇ]", "", w)
    for r in ROWS:
        if "cues" not in r: continue
        for lang, cs in r["cues"].items():
            words = [nq(_strip(w)) for w in spoken(r["id"], lang).split()]
            out, k = [], 0
            for c in cs:
                if isinstance(c, int): i = c
                else:
                    try: i = words.index(c, k)
                    except ValueError: raise SystemExit(f"row {r['id']} ({lang}): cue word {c!r} not found after word {k} in {words}")
                out.append(i); k = i + 1
            r["cues"][lang] = out


_cue_indices()
