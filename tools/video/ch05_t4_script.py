"""Apollo chapter 5, topic 4 summary video, "Maneuvers: delta-v, raising altitude and changing inclination" (2026-12-09):
the narration, one row per change on screen.

Single source of truth for build_timeline.py (run it with --video ch05_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t4.script.md). Row format as in ch01_t4_script.py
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
Numbers follow topic 4 of the chapter (R = 6,371 km, GM = 398,600.4418 km^3/s^2, impulsive burns, circular coplanar
orbits): fuel fraction of a small hydrazine engine (specific impulse 220 s): 4.5 % for 100 m/s, 84 % for 4,000 m/s;
Hohmann transfer from 420 km to 4,500 km: 839 + 745 = 1,584 m/s in 69 minutes (at apogee the satellite has 5.31 km/s
and needs 6.06); in low orbit one kilometer of altitude costs about half a meter per second (20 km: 11 m/s, 0.5 % of
the mass); 420 km to the geostationary orbit: 3,849 m/s, 83 %; plane change dv = 2 v sin(di/2): 134 m/s per degree at
7.66 km/s (the same price raises the orbit by more than 200 km), 1,335 m/s for 10 degrees (46 %), 7.66 km/s for 60
degrees.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of the fourth topic: how do you move a satellite from orbit to orbit, and what does it cost?",
         he="סיכום קצר של הנושא הרביעי: איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?",
         say="סיכום קצר של הנושא הרביעי: איך מעבירים לוויין ממסלול למסלול, וכמה זה עוֹלֶה?",
         hold=0.3),
    # ---- A · A burn and delta-v
    dict(id="a1", en="A maneuver changes the orbit with an engine. The engine runs briefly, so we treat it as a burn: an instant in which only the velocity changes.",
         he="תמרון הוא שינוי של המסלול בעזרת מנוע. המנוע פועל זמן קצר, ולכן חושבים עליו כעל פעימה: רגע שבו רק המהירות משתנה.",
         say="תִּמְרוֹן הוא שינוי של המסלול בעזרת מנוע. המנוע פועל זמן קצר, ולכן חושבים עליו כעל פעימה: רגע שבו רק המהירות מִשְׁתַּנָּה.",
         cues=dict(en=["maneuver", "briefly", "burn"], he=["תמרון", "קצר", "פעימה"])),
    dict(id="a2", en="Three rules for a burn: the new orbit is again an ellipse, the burn point stays on it, and the change shows up on the opposite side.",
         he="שלושה כללים לפעימה: המסלול החדש הוא שוב אליפסה, נקודת הפעימה נשארת עליו, והשינוי מתבטא בצד הנגדי.",
         say="שלושה כללים לפעימה: המסלול החדש הוא שוב אֶלִיפְּסָה, נקודת הפעימה נשארת עליו, והשינוי מתבטא בצד הנגדי.",
         cues=dict(en=["ellipse", "point", "opposite"], he=["אליפסה", "נקודת", "הנגדי"])),
    dict(id="a3", en="So to raise an orbit you don't push up. You push forward, along the motion, and the opposite side rises.",
         he="לכן כדי להעלות מסלול לא דוחפים למעלה. דוחפים קדימה, בכיוון התנועה, והצד הנגדי עולה.",
         say="לכן כדי להעלות מסלול לא דוחפים למעלה. דוחפים קדימה, בכיוון התנועה, והצד הנגדי עוֹלֶה.",
         cues=dict(en=["up", "forward", "rises"], he=["למעלה", "קדימה", "עולה"])),
    dict(id="a4", en="Its size is the change in velocity, delta-v, in meters per second. That is the currency: every transfer has a price, whatever the satellite's size.",
         he="גודל התמרון נמדד בשינוי המהירות, Δv, במטר בשנייה. זה המטבע: לכל מעבר יש מחיר, והוא לא תלוי בגודל הלוויין.",
         say="גודל הַתִּמְרוֹן נמדד בשינוי המהירות, דלתא וי, במטר בשנייה. זה הַמַּטְבֵּעַ: לכל מַעֲבָר יש מחיר, והוא לא תלוי בגודל הלוויין.",
         cues=dict(en=["delta-v", "currency", "size"], he=["דלתא", "המטבע", "בגודל"]), hold=0.3),
    # ---- B · Raising altitude in two burns: the Hohmann transfer
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A satellite in a circular orbit at four hundred twenty kilometers must move to a circular orbit at forty-five hundred.",
         he="לוויין במסלול מעגלי בגובה 420 ק״מ צריך לעבור למסלול מעגלי בגובה 4,500 ק״מ.",
         say="לוויין במסלול מעגלי בגובה ארבע מאות ועשרים קילומטר צריך לעבור למסלול מעגלי בגובה ארבעת אלפים וחמש מאות קילומטר.",
         cues=dict(en=["four", "forty-five"], he=["ארבע", "ארבעת"])),
    dict(id="b2", en="A first burn forward, eight hundred thirty-nine meters per second. The orbit becomes an ellipse: perigee at the burn point, apogee opposite, at forty-five hundred kilometers.",
         he="פעימה ראשונה קדימה, 839 מטר בשנייה. המסלול נעשה אליפסה: הפריגיאה בנקודת הפעימה, והאפוגיאה בצד הנגדי, בגובה 4,500.",
         say="פעימה ראשונה קדימה, שמונה מאות שלושים ותשעה מטר בשנייה. המסלול נעשה אֶלִיפְּסָה: הַפֶּרִיגֵיאָה בנקודת הפעימה, וְהָאַפּוֹגֵיאָה בצד הנגדי, בגובה ארבעת אלפים וחמש מאות.",
         cues=dict(en=["eight", "ellipse", "perigee", "apogee"], he=["שמונה", "אליפסה", "הפריגיאה", "והאפוגיאה"])),
    dict(id="b3", en="With no second burn it comes back down every lap. At apogee it is too slow for a circular orbit.",
         he="בלי פעימה נוספת הלוויין יחזור למטה בכל הקפה. באפוגיאה הוא איטי מדי בשביל מסלול מעגלי.",
         say="בלי פעימה נוספת הלוויין יחזור למטה בכל הַקָּפָה. בָּאַפּוֹגֵיאָה הוא איטי מדי בשביל מסלול מעגלי.",
         cues=dict(en=["comes", "slow"], he=["יחזור", "איטי"]), hold=0.3),
    dict(id="b4", en="A second burn, seven hundred forty-five meters per second, forward again, lifts perigee, and the orbit is circular again.",
         he="פעימה שנייה, 745 מטר בשנייה, שוב קדימה, מרימה את הפריגיאה, והמסלול שוב מעגלי.",
         say="פעימה שנייה, שבע מאות ארבעים וחמישה מטר בשנייה, שוב קדימה, מרימה את הַפֶּרִיגֵיאָה, והמסלול שוב מעגלי.",
         cues=dict(en=["seven", "lifts", "circular"], he=["שבע", "מרימה", "מעגלי"])),
    dict(id="b5", en="That is a Hohmann transfer: two burns, both forward, half a lap apart. Here it costs fifteen hundred eighty-four meters per second and takes sixty-nine minutes.",
         he="זה מעבר הוהמן: שתי פעימות, שתיהן קדימה, בהפרש של חצי הקפה. כאן הוא עולה 1,584 מטר בשנייה ונמשך 69 דקות.",
         say="זה מַעֲבַר הוֹהְמָן: שתי פעימות, שתיהן קדימה, בהפרש של חצי הַקָּפָה. כאן הוא עוֹלֶה אלף חמש מאות שמונים וארבעה מטר בשנייה ונמשך שישים ותשע דקות.",
         cues=dict(en=["Hohmann", "fifteen", "sixty-nine"], he=["הוהמן", "אלף", "שישים"]), hold=0.4),
    dict(id="b6", en="In low orbit, a kilometer of altitude costs about half a meter per second. Reaching geostationary orbit takes thirty-eight hundred forty-nine.",
         he="במסלול נמוך, כל קילומטר של גובה עולה כחצי מטר בשנייה. עד המסלול הגאוסטציונרי צריך 3,849.",
         say="במסלול נמוך, כל קילומטר של גּוֹבַהּ עוֹלֶה כחצי מטר בשנייה. עד המסלול הַגֵּאוֹסְטַצְיוֹנָרִי צריך שלושת אלפים שמונה מאות ארבעים ותשעה.",
         cues=dict(en=["half", "thirty-eight"], he=["כחצי", "שלושת"]), hold=0.4),
    # ---- C · Changing inclination
    dict(id="T2", dur=0.6),
    dict(id="c1", en="And to change the plane itself? You burn at the node, over the equator, at right angles to the motion.",
         he="ומה אם רוצים לשנות את המישור עצמו? את הפעימה נותנים בצומת, מעל קו המשווה, בניצב לכיוון התנועה.",
         say="ומה אִם רוצים לשנות את המישור עצמו? את הפעימה נותנים בַּצּוֹמֶת, מעל קו המשווה, בניצב לכיוון התנועה.",
         cues=dict(en=["plane", "node", "right"], he=["המישור", "בצומת", "בניצב"])),
    dict(id="c2", en="A plane change adds no speed. It turns the velocity: same size, new direction.",
         he="בשינוי מישור לא מוסיפים מהירות. מסובבים אותה: אותו גודל, כיוון אחר.",
         say="בשינוי מישור לא מוסיפים מהירות. מְסוֹבְבִים אותה: אותו גודל, כיוון אַחֵר.",
         cues=dict(en=["adds", "turns"], he=["מוסיפים", "מסובבים"])),
    dict(id="c3", en="The price is twice the speed, times the sine of half the angle. In low orbit, one degree costs a hundred thirty-four meters per second.",
         he="המחיר הוא פעמיים המהירות, כפול הסינוס של חצי הזווית. במסלול נמוך, מעלה אחת עולה 134 מטר בשנייה.",
         say="המחיר הוא פעמיים המהירות, כפול הסינוס של חצי הזווית. במסלול נמוך, מַעֲלָה אחת עוֹלָה מאה שלושים וארבעה מטר בשנייה.",
         cues=dict(en=["twice", "one"], he=["פעמיים", "אחת"])),
    dict(id="c4", en="The same price would raise the orbit by more than two hundred kilometers. And sixty degrees cost seven point six six kilometers per second: a whole new launch.",
         he="באותו מחיר אפשר להעלות את המסלול ביותר מ-200 ק״מ. ו-60° עולות 7.66 ק״מ בשנייה: כמו שיגור חדש.",
         say="באותו מחיר אפשר להעלות את המסלול ביותר ממאתיים קילומטר. ושישים מעלות עולות שבע נקודה שישים ושש קילומטר בשנייה: כמו שיגור חדש.",
         cues=dict(en=["two", "sixty", "launch"], he=["ממאתיים", "ושישים", "שיגור"])),
    dict(id="c5", en="So inclination is set at launch. And if you must turn the plane, do it where the satellite is slow: high up, at apogee.",
         he="לכן את הנטייה קובעים בשיגור. ואם חייבים לסובב, עושים את זה במקום שבו הלוויין איטי: גבוה, באפוגיאה.",
         say="לכן את הנטייה קובעים בשיגור. וְאִם חייבים לסובב, עושים את זה במקום שבו הלוויין איטי: גבוה, בָּאַפּוֹגֵיאָה.",
         cues=dict(en=["launch", "slow"], he=["בשיגור", "איטי"]), hold=0.4),
    # ---- D · What is cheap and what is expensive
    dict(id="T3", dur=0.6),
    dict(id="d1", en="And what does all this cost in fuel? Fuel grows faster than delta-v: with a small hydrazine engine, a hundred meters per second cost four and a half percent of the mass, and four thousand, eighty-four.",
         he="וכמה דלק עולה כל זה? הדלק גדל מהר יותר מה-Δv: במנוע הידרזין קטן, 100 מטר בשנייה עולים 4.5% מהמסה, ו-4,000 כבר 84%.",
         say="וכמה דֶּלֶק עוֹלֶה כל זה? הַדֶּלֶק גָּדֵל מהר יותר מהדלתא וי: במנוע הִידְרָזִין קטן, מאה מטר בשנייה עולים ארבעה וחצי אחוזים מהמסה, וארבעת אלפים כבר שמונים וארבעה.",
         cues=dict(en=["faster", "hundred", "thousand"], he=["מהר", "מאה", "וארבעת"])),
    dict(id="d2", en="Put it all on one scale. Raising a low orbit by twenty kilometers: eleven meters per second, half a percent of the mass.",
         he="שמים הכול על סולם אחד. העלאה של 20 ק״מ במסלול נמוך: 11 מטר בשנייה, חצי אחוז מהמסה.",
         say="שמים הכול על סולם אחד. העלאה של עשרים קילומטר במסלול נמוך: אחד עשר מטר בשנייה, חצי אחוז מהמסה.",
         cues=dict(en=["scale", "twenty"], he=["סולם", "עשרים"])),
    dict(id="d3", en="A ten-degree inclination change: thirteen hundred thirty-five meters per second, nearly half the satellite. The transfer to geostationary orbit: eighty-three percent.",
         he="שינוי נטייה של עשר מעלות: 1,335 מטר בשנייה, כמעט חצי מהלוויין. המעבר למסלול הגאוסטציונרי: 83%.",
         say="שינוי נטייה של עשר מעלות: אלף שלוש מאות שלושים וחמישה מטר בשנייה, כמעט חצי מהלוויין. הַמַּעֲבָר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי: שמונים ושלושה אחוזים.",
         cues=dict(en=["ten-degree", "half", "transfer"], he=["עשר", "חצי", "המעבר"])),
    dict(id="d4", en="Small altitude corrections are very cheap. Long transfers are left to the launcher. And a plane change is avoided any way you can.",
         he="תיקוני גובה קטנים זולים מאוד. מעברים רחוקים משאירים למשגר. ומשינוי מישור נמנעים בכל דרך.",
         say="תיקוני גּוֹבַהּ קטנים זולים מאוד. מעברים רחוקים משאירים למשגר. ומשינוי מישור נמנעים בכל דרך.",
         cues=dict(en=["cheap", "launcher", "avoided"], he=["זולים", "למשגר", "נמנעים"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: a maneuver is a change of velocity in a short burn, priced in delta-v.",
         he="שלושה דברים לקחת מהנושא. אחד: תמרון הוא שינוי מהירות בפעימה קצרה, והמחיר שלו נמדד ב-Δv.",
         say="שלושה דברים לקחת מהנושא. אחד: תִּמְרוֹן הוא שינוי מהירות בפעימה קצרה, והמחיר שלו נמדד בדלתא וי.",
         cues=dict(en=["One"], he=["אחד"])),
    dict(id="e2", en="Two: from one circular orbit to another you go in two forward burns, half a lap apart: a Hohmann transfer.",
         he="שניים: ממסלול מעגלי אחד לאחר עוברים בשתי פעימות קדימה, בהפרש של חצי הקפה: מעבר הוהמן.",
         say="שניים: ממסלול מעגלי אחד לְאַחֵר עוברים בשתי פעימות קדימה, בהפרש של חצי הַקָּפָה: מַעֲבַר הוֹהְמָן.",
         cues=dict(en=["Two", "half", "Hohmann"], he=["שניים", "בהפרש", "הוהמן"])),
    dict(id="e3", en="Three: an inclination change is made at the node, at right angles to the orbit, and it is the costliest maneuver: a hundred thirty-four meters per second per degree.",
         he="שלושה: שינוי נטייה נותנים בצומת, בניצב למסלול, והוא התמרון היקר ביותר: 134 מטר בשנייה על כל מעלה.",
         say="שלושה: שינוי נטייה נותנים בַּצּוֹמֶת, בניצב למסלול, והוא הַתִּמְרוֹן היקר ביותר: מאה שלושים וארבעה מטר בשנייה על כל מַעֲלָה.",
         cues=dict(en=["Three", "node", "costliest"], he=["שלושה", "בצומת", "היקר"]), hold=0.5),
    dict(id="e4", en="And if every maneuver costs fuel, and fuel is finite, how long can you hold a satellite in place?",
         he="ואם כל תמרון עולה דלק, והדלק סופי, כמה זמן אפשר להחזיק לוויין במקומו?",
         say="וְאִם כל תִּמְרוֹן עוֹלֶה דֶּלֶק, וְהַדֶּלֶק סופי, כמה זמן אפשר להחזיק לוויין במקומו?",
         cues=dict(en=["fuel", "long"], he=["דלק", "זמן"])),
    dict(id="e5", en="Next topic: station keeping, and what you do when the fuel runs out.",
         he="בנושא הבא: תחזוקת מסלול, ומה עושים כשהדלק נגמר.",
         say="בנושא הבא: תחזוקת מסלול, ומה עושים כְּשֶׁהַדֶּלֶק נגמר.",
         cues=dict(en=["keeping", "runs"], he=["תחזוקת", "נגמר"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B1": ["b1", "b2", "b3"],
           "B2": ["b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4"],
           "E": ["e1", "e2", "e3", "e4", "e5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4"],
           "B1": ["b1", "b2", "b3"],
           "B2": ["b4", "b5", "b6"],
           "C": ["c1", "c2", "c3", "c4", "c5"],
           "D": ["d1", "d2", "d3", "d4"],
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
    ("s1", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("a1", "תִּמְרוֹן", "technical term: timron (a maneuver)", "timron"),
    ("a1", "מִשְׁתַּנָּה", "gender homograph: mishtana (it changes, feminine) vs mishtane", "mishtana"),
    ("a2", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("a3", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("a4", "הַתִּמְרוֹן", "technical term: timron (a maneuver)", "ha-timron"),
    ("a4", "הַמַּטְבֵּעַ", "homograph: matbe'a (a coin, the currency) vs mitba'a (a mint)", "ha-matbe'a"),
    ("a4", "מַעֲבָר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond)", "ma'avar"),
    ("b2", "אֶלִיפְּסָה", "loanword (ellipse)", "elipsa"),
    ("b2", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("b2", "וְהָאַפּוֹגֵיאָה", "technical loanword (apogee)", "ve-ha-apoge'a"),
    ("b3", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("b3", "בָּאַפּוֹגֵיאָה", "technical loanword (apogee)", "ba-apoge'a"),
    ("b4", "הַפֶּרִיגֵיאָה", "technical loanword (perigee)", "ha-perige'a"),
    ("b5", "מַעֲבַר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond); construct state", "ma'avar"),
    ("b5", "הוֹהְמָן", "name (Hohmann)", "homan"),
    ("b5", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("b5", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("b6", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("b6", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("b6", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("c1", "אִם", "homograph: im (if) vs em (a mother)", "im"),
    ("c1", "בַּצּוֹמֶת", "technical term: tsomet (a node)", "ba-tsomet"),
    ("c2", "מְסוֹבְבִים", "homograph: mesovev (turns something, active) vs mesuvav (turned)", "mesovevim"),
    ("c2", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("c3", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("c3", "עוֹלָה", "gender homograph: ola (costs; feminine) vs ole", "ola"),
    ("c5", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("c5", "בָּאַפּוֹגֵיאָה", "technical loanword (apogee)", "ba-apoge'a"),
    ("d1", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("d1", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("d1", "הַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ha-delek"),
    ("d1", "גָּדֵל", "homograph: gadel (grows) vs gadal (grew)", "gadel"),
    ("d1", "הִידְרָזִין", "loanword (hydrazine)", "hidrazin"),
    ("d3", "הַמַּעֲבָר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond)", "ha-ma'avar"),
    ("d3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'o-statsyonari"),
    ("d4", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("e1", "תִּמְרוֹן", "technical term: timron (a maneuver)", "timron"),
    ("e2", "לְאַחֵר", "homograph: le-acher (to another) vs le-achar (after)", "le-acher"),
    ("e2", "הַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "hakafa"),
    ("e2", "מַעֲבַר", "homograph: ma'avar (a transfer, a passage) vs me'ever (beyond); construct state", "ma'avar"),
    ("e2", "הוֹהְמָן", "name (Hohmann)", "homan"),
    ("e3", "בַּצּוֹמֶת", "technical term: tsomet (a node)", "ba-tsomet"),
    ("e3", "הַתִּמְרוֹן", "technical term: timron (a maneuver)", "ha-timron"),
    ("e3", "מַעֲלָה", "homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up)", "ma'ala"),
    ("e4", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("e4", "תִּמְרוֹן", "technical term: timron (a maneuver)", "timron"),
    ("e4", "עוֹלֶה", "gender homograph: ole (rises, costs; masculine) vs ola", "ole"),
    ("e4", "דֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "delek"),
    ("e4", "וְהַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "ve-ha-delek"),
    ("e5", "כְּשֶׁהַדֶּלֶק", "homograph: delek (fuel) vs dalak (burned, chased)", "kshe-ha-delek"),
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
