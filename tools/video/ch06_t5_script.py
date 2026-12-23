"""Apollo chapter 6, topic 5 summary video, "Sun angles and attitude modes" (2026-12-22): the narration, one row per
change on screen.

Single source of truth for build_timeline.py (run it with --video ch06_t5; paths in videos.json) and for the script
document (courses/apollo/chapters/06-time-frames-attitude/videos/t5.script.md). Row format as in ch05_t3_script.py
(en, he, say, dur, hold, cues); TAKES lists the rows of each narration take; MARKED lists every vocalized word.
Numbers follow topic 5 of the chapter: beta = Sun to orbit plane (inertial frame), alpha = Sun to the panel normal, body X
(the only one that depends on attitude), gamma = Sun to the local vertical at the target (the ground); the space
station's plane turns about 6 degrees a day relative to the Sun (a cycle of about 60 days), beta up to 75 degrees, no
eclipse above 69.7; the 10:30 sun-synchronous orbit: beta 17 to 27 degrees, about 34 of 100 minutes in shadow; dawn-dusk:
58 to 87 degrees, eclipses of up to 19 minutes around 21 June; P = Pmax cos(alpha): 45 degrees 71 percent, 30 degrees 87,
60 degrees half, 90 degrees nothing; a forward panel on a nadir-pointing satellite works from sunrise to noon, 22 percent
on average; dawn-dusk yaw 270 degrees: 100 percent with the camera on the nadir; beta does not change when the satellite
turns; Tel Aviv, 21 June, 10:30: gamma 21.6 degrees, a 10 m building casts 4 m; noon 8.6 degrees, never zero;
gamma at noon = |latitude - solar declination|; Tel Aviv at 32 degrees, north of 23.44; December noon 55.5 degrees, 14.6 m;
the course book's "gamma is zero at 12:00" holds only between 23.44 N and S (the chapter's note); attitude modes at beta 20
degrees: imaging 21 percent and maximum drag, maximum Sun 63 percent (camera sideways), minimum drag 22 percent, cruise
as much power as maximum Sun with about a third less drag; even alpha needs a clock, a frame and an attitude.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic five, in short: where does the Sun shine from? On the orbit, on the panels, and on the target.",
         he="הנושא החמישי, בקיצור: מאיפה השמש מאירה? על המסלול, על הפאנלים ועל המטרה.",
         say="הנושא החמישי, בקיצור: מאיפה השמש מאירה? על המסלול, על הַפָּאנֵלִים ועל המטרה.",
         cues=dict(en=["orbit", "panels", "target"], he=["המסלול", "הפאנלים", "המטרה"]), hold=0.3),
    # ---- A · Three Sun angles
    dict(id="a1", en="Back to the command. Before the shot, three questions: is the satellite in sunlight? Do the panels get Sun? Is the target lit?",
         he="חוזרים לפקודה. לפני הצילום, שלוש שאלות: האם הלוויין באור? האם הפאנלים מקבלים שמש? והאם המטרה מוארת?",
         say="חוזרים לפקודה. לפני הצילום, שלוש שאלות: הַאִם הלוויין באור? הַאִם הַפָּאנֵלִים מקבלים שמש? וְהַאִם המטרה מוּאֶרֶת?",
         cues=dict(en=["command", "sunlight", "panels", "lit"], he=["לפקודה", "באור", "הפאנלים", "מוארת"])),
    dict(id="a2", en="Each has its own angle. Beta: between the Sun and the orbit plane. Alpha: between the Sun and the panels' normal, the body's X axis. Gamma: between the Sun and the vertical at the target.",
         he="לכל אחת זווית משלה. בטא: בין השמש למישור המסלול. אלפא: בין השמש לניצב לפאנלים, ציר X של הגוף. גמא: בין השמש לאנך במטרה.",
         say="לכל אחת זווית משלה. בֵּטָא: בין השמש למישור המסלול. אַלְפָא: בין השמש לניצב לַפָּאנֵלִים, ציר איקס של הגוף. גַּמָּא: בין השמש לָאֲנָךְ במטרה.",
         cues=dict(en=["Beta", "Alpha", "Gamma"], he=["בטא", "אלפא", "גמא"])),
    dict(id="a3", en="Only alpha depends on attitude. Beta belongs to the orbit, and gamma to the ground.",
         he="רק אלפא תלויה בהכוון. בטא שייכת למסלול, וגמא לקרקע.",
         say="רק אַלְפָא תלויה בְּהֶכְוֵון. בֵּטָא שייכת למסלול, וְגַמָּא לקרקע.",
         cues=dict(en=["alpha", "Beta", "gamma"], he=["אלפא", "בטא", "וגמא"]), hold=0.4),
    # ---- B · Beta through the year
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Beta is set by the Sun and the orbit plane, and both move slowly. The satellite can turn however it likes; beta won't move.",
         he="בטא נקבעת מהשמש וממישור המסלול, ושניהם נעים לאט. הלוויין יכול להסתובב איך שירצה, ובטא לא תזוז.",
         say="בֵּטָא נקבעת מהשמש וממישור המסלול, ושניהם נעים לאט. הלוויין יכול להסתובב איך שירצה, וּבֵטָא לא תזוז.",
         cues=dict(en=["Sun", "plane", "won't"], he=["מהשמש", "וממישור", "לא"])),
    dict(id="b2", en="For the space station it swings in a cycle of about sixty days, up to seventy-five degrees each way. Above sixty-nine point seven, there is no eclipse at all.",
         he="בתחנת החלל היא מתנדנדת במחזור של כ-60 יום, עד 75 מעלות לכל צד. מעל 69.7 מעלות אין ליקוי בכלל.",
         say="בתחנת החלל היא מתנדנדת במחזור של כשישים יום, עד שבעים וחמש מעלות לכל צד. מעל שישים ותשע נקודה שבע מעלות אין ליקוי בכלל.",
         cues=dict(en=["station", "seventy-five", "eclipse"], he=["החלל", "שבעים", "ליקוי"])),
    dict(id="b3", en="In the ten-thirty sun-synchronous orbit beta barely moves, seventeen to twenty-seven degrees, and about thirty-four minutes of every hundred are in shadow.",
         he="בהליוסינכרוני של 10:30 בטא כמעט קבועה, בין 17 ל-27 מעלות, וכ-34 דקות מכל 100 עוברות בצל.",
         say="בַּהֶלְיוֹסִינְכְרוֹנִי של עשר וחצי בֵּטָא כמעט קבועה, בין שבע עשרה לעשרים ושבע מעלות, וכשלושים וארבע דקות מכל מאה עוברות בַּצֵּל.",
         cues=dict(en=["sun-synchronous", "seventeen", "thirty-four"], he=["בהליוסינכרוני", "שבע", "וכשלושים"])),
    dict(id="b4", en="In a dawn-dusk orbit it stays high, fifty-eight to eighty-seven degrees. Only around June twenty-first is there an eclipse, up to nineteen minutes a lap.",
         he="במסלול דמדומים היא גבוהה, 58 עד 87 מעלות. רק סביב 21 ביוני יש ליקוי, עד 19 דקות בהקפה.",
         say="במסלול דמדומים היא גבוהה, חמישים ושמונה עד שמונים ושבע מעלות. רק סביב העשרים ואחד ביוני יש ליקוי, עד תשע עשרה דקות בְּהַקָּפָה.",
         cues=dict(en=["dawn-dusk", "June", "nineteen"], he=["דמדומים", "ביוני", "תשע"]), hold=0.4),
    # ---- C · Alpha and the panels
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A tilted panel sees a narrower beam. Power, P, is the maximum power, with the Sun head-on, times the cosine of alpha.",
         he="פאנל נוטה רואה אלומה צרה יותר. ההספק שווה להספק המרבי, כשהשמש פוגעת חזיתית, כפול קוסינוס אלפא.",
         say="פָּאנֵל נוֹטֶה רואה אלומה צרה יותר. הַהֶסְפֵּק שווה לַהֶסְפֵּק הַמְּרַבִּי, כשהשמש פוגעת חזיתית, כפול קוֹסִינוּס אַלְפָא.",
         cues=dict(en=["narrower", "maximum", "cosine"], he=["צרה", "המרבי", "קוסינוס"])),
    dict(id="c2", en="So at forty-five degrees a panel gives seventy-one percent, not half. At thirty, eighty-seven; at sixty, half; at ninety, nothing.",
         he="לכן ב-45 מעלות הפאנל נותן 71%, ולא חצי. ב-30 מעלות 87%, ב-60 חצי, וב-90 כלום.",
         say="לכן בארבעים וחמש מעלות הַפָּאנֵל נותן שבעים ואחד אחוז, ולא חצי. בשלושים מעלות שמונים ושבעה אחוז, בשישים חצי, ובתשעים כלום.",
         cues=dict(en=["forty-five", "not", "thirty", "ninety"], he=["בארבעים", "ולא", "בשלושים", "ובתשעים"])),
    dict(id="c3", en="A nadir-pointing satellite turns once a lap, so alpha keeps changing. A panel facing forward works only from sunrise to noon: twenty-two percent on average.",
         he="לוויין שמביט תמיד לנדיר מסתובב פעם בהקפה, ולכן אלפא משתנה כל הזמן. פאנל שפונה קדימה עובד רק מהזריחה עד הצהריים: 22% בממוצע.",
         say="לוויין שמביט תמיד לנדיר מסתובב פעם בְּהַקָּפָה, ולכן אַלְפָא משתנה כל הזמן. פָּאנֵל שֶׁפּוֹנֶה קדימה עובד רק מהזריחה עד הצהריים: עשרים ושניים אחוז בממוצע.",
         cues=dict(en=["nadir-pointing", "changing", "forward", "twenty-two"], he=["לנדיר", "משתנה", "שפונה", "עשרים"])),
    dict(id="c4", en="In a dawn-dusk orbit, a yaw of two hundred seventy degrees turns the panels sideways, straight at the Sun: a hundred percent all lap, with the camera still on the nadir.",
         he="במסלול דמדומים, סבסוב של 270 מעלות מפנה את הפאנלים הצידה, ישר לשמש: 100% כל ההקפה, והמצלמה עדיין על הנדיר.",
         say="במסלול דמדומים, סִבְסוּב של מָאתַיִים ושבעים מעלות מפנה את הַפָּאנֵלִים הצידה, ישר לשמש: מאה אחוז כל הַהַקָּפָה, והמצלמה עדיין על הנדיר.",
         cues=dict(en=["yaw", "Sun", "hundred", "camera"], he=["סבסוב", "לשמש", "מאה", "והמצלמה"])),
    dict(id="c5", en="And through all those turns, beta never changed. Only alpha did.",
         he="ובכל הסיבובים האלה בטא לא השתנתה. רק אלפא.",
         say="ובכל הסיבובים האלה בֵּטָא לא השתנתה. רק אַלְפָא.",
         cues=dict(en=["beta", "alpha"], he=["בטא", "אלפא"]), hold=0.4),
    # ---- D · Gamma and the light on the target
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Gamma is set on the ground, by hour, season and latitude. On June twenty-first at ten thirty in Tel Aviv it is twenty-one point six degrees: a ten-meter building casts a four-meter shadow.",
         he="גמא נקבעת על הקרקע: לפי השעה, העונה וקו הרוחב. ב-21 ביוני ב-10:30 בתל אביב היא 21.6 מעלות: בניין של 10 מטרים מטיל צל של 4 מטרים.",
         say="גַּמָּא נקבעת על הקרקע: לפי השעה, העונה וקו הרוחב. בעשרים ואחד ביוני בעשר וחצי בתל אביב היא עשרים ואחת נקודה שש מעלות: בניין של עשרה מטרים מטיל צל של ארבעה מטרים.",
         cues=dict(en=["ground", "June", "twenty-one", "building"], he=["הקרקע", "ביוני", "עשרים", "בניין"])),
    dict(id="d2", en="At noon it drops to eight point six degrees, but never to zero. At noon, gamma is the latitude minus the Sun's declination: the latitude the Sun stands straight above.",
         he="בצהריים היא יורדת ל-8.6 מעלות, אבל לא לאפס. בצהריים, גמא שווה לקו הרוחב פחות נטיית השמש: קו הרוחב שהשמש עומדת בדיוק מעליו.",
         say="בצהריים היא יורדת לשמונה נקודה שש מעלות, אבל לא לאפס. בצהריים, גַּמָּא שווה לקו הרוחב פחות נטיית השמש: קו הרוחב שהשמש עומדת בדיוק מעליו.",
         cues=dict(en=["eight", "never", "latitude", "declination"], he=["לשמונה", "לא", "לקו", "נטיית"])),
    dict(id="d3", en="Tel Aviv is at thirty-two degrees, north of twenty-three point four four, so the Sun is never straight overhead. In December, noon gamma is fifty-five point five: a fourteen point six meter shadow.",
         he="תל אביב בקו רוחב 32, צפונית ל-23.44, ולכן השמש לעולם לא בדיוק מעליה. בדצמבר גמא בצהריים 55.5 מעלות: צל של 14.6 מטרים.",
         say="תל אביב בקו רוחב שלושים ושתיים, צפונית לעשרים ושלוש נקודה ארבע ארבע, ולכן השמש לעולם לא בדיוק מעליה. בדצמבר גַּמָּא בצהריים חמישים וחמש נקודה חמש מעלות: צל של ארבעה עשר נקודה שש מטרים.",
         cues=dict(en=["thirty-two", "never", "December", "fourteen"], he=["שלושים", "לעולם", "בדצמבר", "ארבעה"])),
    dict(id="d4", en="The course book says gamma is zero at noon. That holds only between twenty-three point four four north and south. In Tel Aviv, never.",
         he="בספר הקורס כתוב שבצהריים גמא היא אפס. זה נכון רק בין קווי הרוחב 23.44 צפון ודרום. בתל אביב, אף פעם.",
         say="בְּסֵפֶר הקורס כתוב שבצהריים גַּמָּא היא אפס. זה נכון רק בין קווי הרוחב עשרים ושלוש נקודה ארבע ארבע צפון ודרום. בתל אביב, אף פעם.",
         cues=dict(en=["book", "only", "never"], he=["בספר", "רק", "פעם"]), hold=0.4),
    # ---- E · Attitude modes
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Now it all meets: the camera wants the target, the panels want the Sun, and in low orbit, drag punishes every surface facing forward.",
         he="עכשיו הכול נפגש: המצלמה רוצה את המטרה, הפאנלים את השמש, ובמסלול נמוך הגרר מעניש כל משטח שפונה קדימה.",
         say="עכשיו הכול נפגש: המצלמה רוצה את המטרה, הַפָּאנֵלִים את השמש, ובמסלול נמוך הגרר מעניש כל משטח שֶׁפּוֹנֶה קדימה.",
         cues=dict(en=["camera", "panels", "drag"], he=["המצלמה", "הפאנלים", "הגרר"])),
    dict(id="e2", en="At a beta of twenty degrees, in imaging attitude the camera is on the nadir, but power is only twenty-one percent, and drag is maximal.",
         he="בבטא של 20 מעלות, בהכוון צילום המצלמה על הנדיר, אבל החשמל 21% בלבד, והגרר מרבי.",
         say="בְּבֵטָא של עשרים מעלות, בְּהֶכְוֵון צילום המצלמה על הנדיר, אבל החשמל עשרים ואחד אחוז בלבד, והגרר מְרַבִּי.",
         cues=dict(en=["imaging", "twenty-one", "drag"], he=["צילום", "עשרים", "והגרר"])),
    dict(id="e3", en="In maximum-Sun attitude power jumps to sixty-three percent, over three times as much, but the camera looks sideways.",
         he="במקסימום שמש החשמל קופץ ל-63%, יותר מפי שלושה, אבל המצלמה מביטה הצידה.",
         say="במקסימום שמש החשמל קופץ לשישים ושלושה אחוז, יותר מפי שלושה, אבל המצלמה מביטה הצידה.",
         cues=dict(en=["maximum-Sun", "sixty-three", "sideways"], he=["במקסימום", "לשישים", "הצידה"])),
    dict(id="e4", en="In minimum-drag attitude the panels lie along the motion and the camera is back on the nadir, but power drops to twenty-two percent.",
         he="במינימום גרר הפאנלים מקבילים לתנועה והמצלמה חוזרת לנדיר, אבל החשמל יורד ל-22%.",
         say="במינימום גרר הַפָּאנֵלִים מקבילים לתנועה והמצלמה חוזרת לנדיר, אבל החשמל יורד לעשרים ושניים אחוז.",
         cues=dict(en=["minimum-drag", "nadir", "twenty-two"], he=["במינימום", "לנדיר", "לעשרים"])),
    dict(id="e5", en="And in cruise, power matches maximum Sun while drag falls by about a third, because in shadow the panels turn edge-on.",
         he="ובשיוט החשמל כמו במקסימום שמש, והגרר קטן בכשליש, כי בצל הפאנלים מסתובבים לקצה.",
         say="ובשיוט החשמל כמו במקסימום שמש, והגרר קטן בִּכְשְׁלִישׁ, כי בַּצֵּל הַפָּאנֵלִים מסתובבים לקצה.",
         cues=dict(en=["cruise", "third", "edge-on"], he=["ובשיוט", "בכשליש", "לקצה"])),
    dict(id="e6", en="Each mode gains one thing and gives up another. And even alpha alone needs a clock, a frame and an attitude.",
         he="כל מצב משפר דבר אחד ומקריב אחר. ואפילו את אלפא לבדה אי אפשר לחשב בלי שעון, מערכת צירים והכוון.",
         say="כל מצב משפר דבר אחד ומקריב אַחֵר. ואפילו את אַלְפָא לבדה אי אפשר לחשב בלי שעון, מערכת צירים וְהֶכְוֵון.",
         cues=dict(en=["gains", "clock", "frame", "attitude"], he=["משפר", "שעון", "מערכת", "והכוון"]), hold=0.4),
    # ---- F · Three takeaways; the chapter summary
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take. One: beta sets the eclipse, alpha the power, and gamma the light on the target.",
         he="שלושה דברים לקחת. אחד: בטא קובעת את הליקוי, אלפא את החשמל, וגמא את האור במטרה.",
         say="שלושה דברים לקחת. אחד: בֵּטָא קובעת את הליקוי, אַלְפָא את החשמל, וְגַמָּא את האור במטרה.",
         cues=dict(en=["One", "beta", "alpha", "gamma"], he=["אחד", "בטא", "אלפא", "וגמא"])),
    dict(id="f2", en="Two: beta depends only on orbit and date. Alpha depends on attitude, and power follows its cosine.",
         he="שניים: בטא תלויה רק במסלול ובתאריך. אלפא תלויה בהכוון, וההספק יחסי לקוסינוס שלה.",
         say="שניים: בֵּטָא תלויה רק במסלול ובתאריך. אַלְפָא תלויה בְּהֶכְוֵון, וְהַהֶסְפֵּק יחסי לַקּוֹסִינוּס שלה.",
         cues=dict(en=["Two", "Alpha", "cosine"], he=["שניים", "אלפא", "לקוסינוס"])),
    dict(id="f3", en="Three: gamma is smallest at noon, and never zero in Tel Aviv. And attitude modes trade camera, power and drag.",
         he="שלושה: גמא הכי קטנה בצהריים, ובתל אביב אף פעם לא אפס. ומצבי ההכוון הם פשרה בין המצלמה, החשמל והגרר.",
         say="שלושה: גַּמָּא הכי קטנה בצהריים, ובתל אביב אף פעם לא אפס. ומצבי הַהֶכְוֵון הם פְּשָׁרָה בין המצלמה, החשמל והגרר.",
         cues=dict(en=["Three", "noon", "modes"], he=["שלושה", "בצהריים", "ומצבי"]), hold=0.4),
    dict(id="f4", en="In the chapter summary we return to the command and build it from scratch: when, where, and where to look.",
         he="בסיכום הפרק נחזור לפקודה ונבנה אותה מההתחלה: מתי, איפה, ולאן להביט.",
         cues=dict(en=["summary", "when", "where", "look"], he=["בסיכום", "מתי", "איפה", "ולאן"]), hold=0.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1"],
           "B": ["b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "d1", "d2"],
           "D": ["d3", "d4", "e1", "e2", "e3"],
           "E": ["e4", "e5", "e6", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1"],
           "B": ["b2", "b3", "b4", "c1", "c2"],
           "C": ["c3", "c4", "c5", "d1", "d2"],
           "D": ["d3", "d4", "e1", "e2", "e3"],
           "E": ["e4", "e5", "e6", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("a1", "הַאִם", "homograph: ha'im (whether) vs ha-em (the mother)", "ha'im"),
    ("a1", "הַאִם", "homograph: ha'im (whether) vs ha-em (the mother)", "ha'im"),
    ("a1", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("a1", "וְהַאִם", "homograph: ha'im (whether) vs ha-em (the mother)", "ve-ha'im"),
    ("a1", "מוּאֶרֶת", "passive form: mu'eret (lit, feminine)", "mu'eret"),
    ("a2", "בֵּטָא", "name of a Greek letter", "beta"),
    ("a2", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("a2", "לַפָּאנֵלִים", "loanword: panel (a solar panel)", "la-panelim"),
    ("a2", "גַּמָּא", "name of a Greek letter", "gama"),
    ("a2", "לָאֲנָךְ", "rare word: anakh (a vertical line, a perpendicular)", "la-anakh"),
    ("a3", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("a3", "בְּהֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "be-hekhven"),
    ("a3", "בֵּטָא", "name of a Greek letter", "beta"),
    ("a3", "וְגַמָּא", "name of a Greek letter", "ve-gama"),
    ("b1", "בֵּטָא", "name of a Greek letter", "beta"),
    ("b1", "וּבֵטָא", "name of a Greek letter", "u-veta"),
    ("b3", "בַּהֶלְיוֹסִינְכְרוֹנִי", "technical loanword (sun-synchronous)", "ba-helyo-sinkhroni"),
    ("b3", "בֵּטָא", "name of a Greek letter", "beta"),
    ("b4", "בְּהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "be-hakafa"),
    ("c1", "פָּאנֵל", "loanword: panel (a solar panel)", "panel"),
    ("c1", "נוֹטֶה", "gender homograph: note (is tilted, masculine) vs nota", "note"),
    ("c1", "הַמְּרַבִּי", "homograph: merabi (maximal) vs marbe (increases) / ribi (interest)", "ha-merabi"),
    ("c1", "קוֹסִינוּס", "technical loanword (cosine)", "kosinus"),
    ("c1", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("c2", "הַפָּאנֵל", "loanword: panel (a solar panel)", "ha-panel"),
    ("c3", "בְּהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "be-hakafa"),
    ("c3", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("c3", "פָּאנֵל", "loanword: panel (a solar panel)", "panel"),
    ("c3", "שֶׁפּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "she-pone"),
    ("c4", "סִבְסוּב", "technical term: sivsuv (yaw)", "sivsuv"),
    ("c4", "מָאתַיִים", "number word: matayim (two hundred); the bare letters can be read me'atayim", "matayim"),
    ("c4", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("c4", "הַהַקָּפָה", "homograph: hakafa (lap, orbit) vs ha-kafe (the coffee)", "ha-hakafa"),
    ("c5", "בֵּטָא", "name of a Greek letter", "beta"),
    ("c5", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("d1", "גַּמָּא", "name of a Greek letter", "gama"),
    ("d2", "גַּמָּא", "name of a Greek letter", "gama"),
    ("d3", "גַּמָּא", "name of a Greek letter", "gama"),
    ("d4", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("d4", "גַּמָּא", "name of a Greek letter", "gama"),
    ("e1", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("e1", "שֶׁפּוֹנֶה", "gender homograph: pone (faces, masculine) vs pona", "she-pone"),
    ("e2", "בְּבֵטָא", "name of a Greek letter", "be-veta"),
    ("e2", "בְּהֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "be-hekhven"),
    ("e2", "מְרַבִּי", "homograph: merabi (maximal) vs marbe (increases) / ribi (interest)", "merabi"),
    ("e4", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("e5", "בִּכְשְׁלִישׁ", "prefixed form: bi-khe-shlish (by about a third)", "bi-khshlish"),
    ("e5", "הַפָּאנֵלִים", "loanword: panel (a solar panel)", "ha-panelim"),
    ("e6", "אַחֵר", "homograph: acher (another) vs achar (after)", "acher"),
    ("e6", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("e6", "וְהֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ve-hekhven"),
    ("f1", "בֵּטָא", "name of a Greek letter", "beta"),
    ("f1", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("f1", "וְגַמָּא", "name of a Greek letter", "ve-gama"),
    ("f2", "בֵּטָא", "name of a Greek letter", "beta"),
    ("f2", "אַלְפָא", "name of a Greek letter", "alfa"),
    ("f2", "בְּהֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "be-hekhven"),
    ("f2", "לַקּוֹסִינוּס", "technical loanword (cosine)", "la-kosinus"),
    ("f3", "גַּמָּא", "name of a Greek letter", "gama"),
    ("f3", "הַהֶכְוֵון", "homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction)", "ha-hekhven"),
    ("f3", "פְּשָׁרָה", "homograph: pshara (a compromise) vs hafshara (thawing)", "pshara"),
    ("b3", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("e5", "בַּצֵּל", "homograph: tsel (shadow) with a prefix vs batsal (onion)", "ba-tsel"),
    ("c1", "הַהֶסְפֵּק", "homograph: hespek (power) vs ha-sapak (the supplier)", "ha-hespek"),
    ("c1", "לַהֶסְפֵּק", "homograph: hespek (power) vs ha-sapak (the supplier)", "la-hespek"),
    ("f2", "וְהַהֶסְפֵּק", "homograph: hespek (power) vs ha-sapak (the supplier)", "ve-ha-hespek"),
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
