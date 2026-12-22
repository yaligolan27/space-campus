"""Apollo chapter 10, topic 4 summary video, "Synthetic aperture radar" (2026-12-22): the narration, one row per change
on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the material can
watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow; the
chapter meta still says 6 minutes for this video, the 5-minute rule wins).

Single source of truth for build_timeline.py (run it with --video ch10_t4; paths in videos.json) and for the script
document. Row format as in ch05_t3_script.py and ch10_t1_script.py; TAKES lists the rows of each narration take; MARKED
lists every vocalized word of say and its reading.
Numbers follow topic 4 of the chapter (content/topic-04.html; fact log plan/01-sources.md): 1951, an engineer at Goodyear:
a short antenna that moves instead of a long one; SAR = synthetic aperture radar ("מפתח" is the antenna, "סינתטי" its
simulated length); Seasat, June 1978, 105 days; dozens of civilian SAR satellites today; ICEYE under 100 kg, one-metre
detail from over 500 km; SAR looks sideways because straight down there are two points at every range; slant range,
ground range, look angle (at the satellite), incidence angle (at the ground, a little larger because the Earth curves);
ground cells stretch near the vertical; Sentinel-1 wide mode 29 to 46 degrees of incidence; Doppler: higher frequency
while the range shrinks, lower while it grows; the shift goes positive, zero, negative, nearly linearly; f_D = 2 v_r /
lambda; Sentinel-1 up to about 600 Hz of 5.4 GHz; the course book's explanations (constant gravity; the satellite moving
during the round trip, only about 43 m) are corrected: the shift is the rate of change of range, geometry; a point stays
in the beam over lambda R / D of orbit: 3.8 km for Sentinel-1 at 850 km, about half a second, hundreds of pulses; the
processor corrects shift and phase: a synthetic aperture 3.8 km long; resolution does not depend on range; a smaller
antenna is sharper; delta_az ~ D / 2: about 6 m for 12.3 m, 5 m stated after processing; a tiny antenna collects too
little echo; Sentinel-1 at 693 km, polar orbit, repeat 12 days, 6 days with 1C and 1D; right-looking: ascending -> east
of the track, descending -> west; SAR does not wait for a clear day (a flood on a rainy night).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four in short: how does a twelve-meter antenna image like one four kilometers long?",
         he="סיכום קצר של הנושא הרביעי: איך אנטנה של 12 מטר מצלמת כמו אנטנה של 4 קילומטרים?",
         say="סיכום קָצָר של הנושא הרביעי: איך אנטנה של שתים עשרה מטר מצלמת כמו אנטנה של ארבעה קילומטרים?",
         cues=dict(en=["twelve-meter", "kilometers"], he=["שתים", "קילומטרים"]), hold=0.3),
    # ---- A · What SAR is
    dict(id="a1", en="In 1951, an engineer at Goodyear proposed a way around the wall: instead of a long antenna, a short one that moves.",
         he="ב-1951 הציע מהנדס ב-Goodyear דרך לעקוף את הקיר: במקום אנטנה ארוכה, אנטנה קצרה שזזה.",
         say="בשנת אלף תשע מאות חמישים ואחת הציע מהנדס בְּגוּדְיִיר דרך לעקוף את הקיר: במקום אנטנה ארוכה, אנטנה קצרה שזזה.",
         cues=dict(en=["1951", "wall", "moves"], he=["בשנת", "הקיר", "שזזה"])),
    dict(id="a2", en="That's synthetic aperture radar, SAR. The aperture is the antenna, and synthetic means its length is simulated, built from the motion.",
         he="זה מכ״ם מפתח סינתטי, SAR. המפתח הוא האנטנה, וסינתטי אומר שהאורך שלה מדומה, בנוי מהתנועה.",
         say="זה מַכָּם מִפְתָּח סִינְתֶּטִי, סָאר. הַמִּפְתָּח הוא האנטנה, וְסִינְתֶּטִי אומר שהאורך שלה מְדוּמֶּה, בנוי מהתנועה.",
         cues=dict(en=["SAR", "aperture", "synthetic", "motion"], he=["סאר", "המפתח", "וסינתטי", "מהתנועה"])),
    dict(id="a3", en="The first civilian SAR in space, Seasat, flew in 1978 for a hundred five days. Today there are dozens, some lighter than a hundred kilograms.",
         he="ה-SAR האזרחי הראשון בחלל, Seasat, טס ב-1978, 105 ימים. היום יש עשרות, חלקם קלים מ-100 ק״ג.",
         say="הַסָּאר האזרחי הראשון בחלל, סִי-סָאט, טס באלף תשע מאות שבעים ושמונה, מאה וחמישה ימים. היום יש עשרות, חלקם קלים ממאה קילוגרם.",
         cues=dict(en=["Seasat", "dozens", "hundred"], he=["סי-סאט", "עשרות", "ממאה"]), hold=0.3),
    # ---- B · Looking sideways
    dict(id="T1", dur=0.6),
    dict(id="b1", en="A camera looks straight down; SAR almost never does. Radar sorts by distance, and straight down there are two points at every distance, one each side of the track, echoing together.",
         he="מצלמה מביטה ישר למטה. SAR כמעט אף פעם לא, כי מכ״ם ממיין לפי מרחק, ובמבט ישר למטה יש שתי נקודות בכל מרחק, אחת מכל צד של העקבה. ההדים שלהן מגיעים יחד.",
         say="מצלמה מביטה ישר למטה. סָאר כמעט אף פעם לא, כי מַכָּם ממיין לפי מרחק, ובמבט ישר למטה יש שתי נקודות בכל מרחק, אחת מכל צד של הָעִקְבָה. ההדים שלהן מגיעים יחד.",
         cues=dict(en=["camera", "sorts", "two", "together"], he=["מצלמה", "ממיין", "שתי", "יחד"])),
    dict(id="b2", en="Looking to one side, every range ring cuts the beam once, and the ground sorts itself by distance.",
         he="במבט לצד, כל טבעת טווח חותכת את האלומה פעם אחת, והקרקע מתמיינת לפי מרחק.",
         say="במבט לצד, כל טבעת טווח חותכת את הָאֲלוּמָּה פעם אחת, והקרקע מתמיינת לפי מרחק.",
         cues=dict(en=["side", "once", "sorts"], he=["לצד", "אחת", "מתמיינת"])),
    dict(id="b3", en="Four terms: slant range, the straight line the radar measures; ground range, along the ground from the track; the look angle, at the satellite; and the incidence angle, at the ground.",
         he="ארבעה מונחים: טווח משופע, הקו הישר שהמכ״ם מודד; טווח קרקע, על הקרקע מהעקבה; זווית המבט, בלוויין; וזווית הפגיעה, בקרקע.",
         say="ארבעה מונחים: טווח משופע, הקו הישר שֶׁהַמַּכָּם מודד; טווח קרקע, על הקרקע מֵהָעִקְבָה; זווית המבט, בלוויין; וזווית הפגיעה, בקרקע.",
         cues=dict(en=["slant", "ground", "look", "incidence"], he=["משופע", "קרקע", "המבט", "הפגיעה"])),
    dict(id="b4", en="Near the vertical, ground cells stretch, so SAR looks well off it: Sentinel-1, at twenty-nine to forty-six degrees of incidence.",
         he="ליד האנך תאי הקרקע נמתחים, ולכן SAR מביט הרחק ממנו: Sentinel-1 בזוויות פגיעה של 29 עד 46 מעלות.",
         say="ליד האנך תאי הקרקע נמתחים, ולכן סָאר מביט הרחק ממנו: סֶנְטִינֶל אחת בזוויות פגיעה של עשרים ותשע עד ארבעים ושש מעלות.",
         cues=dict(en=["stretch", "twenty-nine", "forty-six"], he=["נמתחים", "ותשע", "ושש"]), hold=0.4),
    # ---- C · The Doppler effect
    dict(id="T2", dur=0.6),
    dict(id="c1", en="In range, SAR sorts by echo time; along the track, by the Doppler effect. As the distance shrinks, the echo's frequency rises slightly; as it grows, it falls, like a passing siren.",
         he="בטווח SAR ממיין לפי זמן ההד, ולאורך המסלול לפי אפקט דופלר: כשהמרחק מתקצר התדר של ההד עולה מעט, וכשהוא מתארך הוא יורד, כמו צפירה חולפת.",
         say="בטווח סָאר ממיין לפי זמן ההד, ולאורך המסלול לפי אפקט דּוֹפְּלֶר: כשהמרחק מתקצר הַתֶּדֶר של ההד עוֹלֶה מעט, וכשהוא מתארך הוא יוֹרֵד, כמו צפירה חולפת.",
         cues=dict(en=["track", "Doppler", "rises", "falls", "siren"], he=["המסלול", "דופלר", "עולה", "יורד", "צפירה"])),
    dict(id="c2", en="Ahead of the satellite a point approaches; abeam, its distance briefly holds; behind, it recedes. The shift goes positive, zero, negative, in a nearly straight line.",
         he="נקודה לפני הלוויין מתקרבת, מולו נשארת רגע במרחק קבוע, ומאחוריו מתרחקת. ההיסט עובר מחיובי לאפס ולשלילי, בקו כמעט ישר.",
         say="נקודה לפני הלוויין מתקרבת, מולו נשארת רגע במרחק קבוע, ומאחוריו מתרחקת. הַהֶיסֵּט עובר מחיובי לאפס ולשלילי, בקו כמעט ישר.",
         cues=dict(en=["Ahead", "behind", "positive", "negative", "straight"], he=["לפני", "ומאחוריו", "מחיובי", "ולשלילי", "ישר"])),
    dict(id="c3", en="The shift is twice the rate at which the range changes, over the wavelength. It's tiny: for Sentinel-1, up to about six hundred hertz, out of five point four billion.",
         he="ההיסט הוא פעמיים קצב השינוי של המרחק, חלקי אורך הגל. והוא זעיר: ב-Sentinel-1 עד כ-600 הרץ, מתוך תדר של 5.4 מיליארד הרץ.",
         say="הַהֶיסֵּט הוא פעמיים קצב השינוי של המרחק, חֶלְקֵי אורך הגל. והוא זעיר: בְּסֶנְטִינֶל אחת עד כשש מאות הֶרְץ, מתוך תֶּדֶר של חמש נקודה ארבע מיליארד הֶרְץ.",
         cues=dict(en=["twice", "wavelength", "six", "billion"], he=["פעמיים", "הגל", "כשש", "מיליארד"])),
    dict(id="c4", en="So each point along the track is signed by its own shift, like each moment of a chirp by its frequency.",
         he="לכן כל נקודה לאורך המסלול חתומה בהיסט משלה, כמו כל רגע ב-chirp בתדירות משלו.",
         say="לכן כל נקודה לאורך המסלול חתומה בְּהֶיסֵּט משלה, כמו כל רגע בְּצִ׳ירְפּ בתדירות משלו.",
         cues=dict(en=["signed", "chirp"], he=["חתומה", "בתדירות"]), hold=0.4),
    dict(id="c5", en="The course book blames constant gravity, or the satellite moving while the pulse is out. But it moves only about forty-three meters: the shift is geometry, the rate at which the range changes.",
         he="בספר הקורס ההיסט מוסבר בכבידה קבועה, או בתנועת הלוויין בזמן שהפולס באוויר. אבל הוא זז רק כ-43 מטר: ההיסט הוא גיאומטריה, קצב השינוי של המרחק.",
         say="בְּסֵפֶר הקורס הַהֶיסֵּט מוסבר בכבידה קבועה, או בתנועת הלוויין בזמן שֶׁהַפּוּלְס באוויר. אבל הוא זז רק כארבעים ושלושה מטר: הַהֶיסֵּט הוא גיאומטריה, קצב השינוי של המרחק.",
         cues=dict(en=["book", "gravity", "forty-three", "geometry"], he=["בספר", "בכבידה", "כארבעים", "גיאומטריה"]), hold=0.4),
    # ---- D · The synthetic aperture
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Put it together. A point stays in the beam while the satellite flies a stretch as long as the beam is wide, lambda R over D. For Sentinel-1, three point eight kilometers: about half a second, and hundreds of pulses.",
         he="עכשיו מחברים. נקודה נשארת באלומה כל עוד הלוויין עובר קטע באורך רוחב האלומה, λR/D. ב-Sentinel-1: 3.8 ק״מ, כחצי שנייה, ומאות פולסים.",
         say="עכשיו מחברים. נקודה נשארת בָּאֲלוּמָּה כל עוד הלוויין עובר קטע באורך רוחב הָאֲלוּמָּה, לַמְדָה אָר חֶלְקֵי דִּי. בְּסֶנְטִינֶל אחת: שלוש נקודה שמונה קילומטר, כחצי שנייה, ומאות פּוּלְסִים.",
         cues=dict(en=["together", "lambda", "three", "half", "hundreds"], he=["מחברים", "למדה", "שלוש", "כחצי", "פולסים"])),
    dict(id="d2", en="The processor combines its echoes, correcting each one's shift and phase, as if one antenna three point eight kilometers long had caught them: a synthetic aperture.",
         he="המעבד מצרף את ההדים שלה, ומתקן לכל אחד היסט ופאזה, כאילו קלטה אותם אנטנה אחת באורך 3.8 ק״מ: מפתח סינתטי.",
         say="הַמְּעַבֵּד מצרף את ההדים שלה, ומתקן לכל אחד הֶיסֵּט וּפָאזָה, כאילו קלטה אותם אנטנה אחת באורך שלוש נקודה שמונה קילומטר: מִפְתָּח סִינְתֶּטִי.",
         cues=dict(en=["combines", "phase", "one", "synthetic"], he=["מצרף", "ופאזה", "אחת", "סינתטי"])),
    dict(id="d3", en="First surprise: range doesn't matter. Farther away the beam widens, and the synthetic aperture grows by the same factor.",
         he="הפתעה ראשונה: הטווח לא משנה. רחוק יותר האלומה מתרחבת, והמפתח הסינתטי מתארך באותו יחס.",
         say="הפתעה ראשונה: הטווח לא משנה. רחוק יותר הָאֲלוּמָּה מתרחבת, וְהַמִּפְתָּח הַסִּינְתֶּטִי מתארך באותו יחס.",
         cues=dict(en=["First", "widens", "same"], he=["ראשונה", "מתרחבת", "יחס"])),
    dict(id="d4", en="Second: a smaller antenna is sharper. Its wider beam lights each point longer, and the synthetic aperture grows. Resolution is about half the antenna length.",
         he="השנייה: אנטנה קטנה חדה יותר. האלומה הרחבה שלה מאירה כל נקודה זמן רב יותר, והמפתח הסינתטי גדל. הרזולוציה כחצי אורך האנטנה.",
         say="השנייה: אנטנה קטנה חדה יותר. הָאֲלוּמָּה הרחבה שלה מאירה כל נקודה זמן רב יותר, וְהַמִּפְתָּח הַסִּינְתֶּטִי גדל. הרזולוציה כחצי אורך האנטנה.",
         cues=dict(en=["Second", "wider", "half"], he=["השנייה", "הרחבה", "כחצי"])),
    dict(id="d5", en="For Sentinel-1, that's about six meters; five are stated after processing. Why not a tiny antenna? It collects too little of an echo that's already faint.",
         he="ב-Sentinel-1 זה כ-6 מטרים, ואחרי עיבוד מצהירים על 5. ולמה לא אנטנה זעירה? כי היא אוספת מעט מדי מהד שגם ככה חלש.",
         say="בְּסֶנְטִינֶל אחת זה כשישה מטרים, ואחרי עיבוד מצהירים על חמישה. ולמה לא אנטנה זעירה? כי היא אוספת מעט מדי מהד שגם ככה חלש.",
         cues=dict(en=["six", "five", "tiny", "faint"], he=["כשישה", "חמישה", "זעירה", "חלש"]), hold=0.4),
    # ---- E · The swath from orbit
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Sentinel-1 flies at six hundred ninety-three kilometers, on a polar orbit that repeats every twelve days. With two satellites, every six.",
         he="Sentinel-1 טס בגובה 693 ק״מ, במסלול קוטבי שחוזר כל 12 ימים. ועם שני לוויינים, כל 6.",
         say="סֶנְטִינֶל אחת טס בְּגוֹבַהּ שש מאות תשעים ושלושה קילומטר, במסלול קוטבי שחוזר כל שנים עשר ימים. ועם שני לוויינים, כל שישה.",
         cues=dict(en=["six", "twelve", "two"], he=["שש", "עשר", "שני"])),
    dict(id="e2", en="Its antenna looks right. Heading north, the swath lies east of the track; heading south, west. So each place is seen twice, from the west and from the east.",
         he="האנטנה שלו מביטה ימינה. במעבר עולה, צפונה, הרצועה ממזרח לעקבה; במעבר יורד, דרומה, ממערב. כך כל מקום נראה פעמיים, ממערב וממזרח.",
         say="האנטנה שלו מביטה ימינה. בְּמַעֲבָר עוֹלֶה, צפונה, הרצועה ממזרח לָעִקְבָה; בְּמַעֲבָר יוֹרֵד, דרומה, ממערב. כך כל מקום נִרְאֶה פעמיים, ממערב וממזרח.",
         cues=dict(en=["right", "east", "west", "twice"], he=["ימינה", "ממזרח", "ממערב", "פעמיים"])),
    dict(id="e3", en="And SAR doesn't wait for a clear day: when a river floods on a rainy night, the next satellite overhead images it.",
         he="ו-SAR לא מחכה ליום בהיר: כשנהר עולה על גדותיו בלילה גשום, הלוויין הבא שעובר מעליו מצלם אותו.",
         say="וְסָאר לא מחכה ליום בהיר: כשנהר עוֹלֶה על גדותיו בלילה גשום, הלוויין הבא שעובר מעליו מצלם אותו.",
         cues=dict(en=["clear", "floods", "next"], he=["בהיר", "גדותיו", "הבא"]), hold=0.5),
    # ---- F · Three things to take away; the next topic
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: SAR looks sideways, because straight down there are two points at every distance.",
         he="שלושה דברים לקחת מהנושא. אחד: SAR מביט לצד, כי במבט ישר למטה יש שתי נקודות בכל מרחק.",
         say="שלושה דברים לקחת מהנושא. אחד: סָאר מביט לצד, כי במבט ישר למטה יש שתי נקודות בכל מרחק.",
         cues=dict(en=["One", "sideways"], he=["אחד", "לצד"])),
    dict(id="f2", en="Two: as the satellite passes, each point's echo is Doppler shifted, positive, zero, then negative, and the shift marks its place along the track.",
         he="שניים: כשהלוויין חולף, ההד של כל נקודה מוסט בדופלר, חיובי, אפס ואז שלילי, וההיסט מסמן את מקומה לאורך המסלול.",
         say="שניים: כשהלוויין חולף, ההד של כל נקודה מוסט בְּדוֹפְּלֶר, חיובי, אפס ואז שלילי, וְהַהֶיסֵּט מסמן את מקומה לאורך המסלול.",
         cues=dict(en=["Two", "Doppler", "marks"], he=["שניים", "בדופלר", "מסמן"])),
    dict(id="f3", en="Three: combining the echoes builds an antenna lambda R over D long. Resolution is about half the real antenna, at any range: small antenna, sharp image.",
         he="שלושה: צירוף ההדים בונה אנטנה מדומה באורך λR/D. הרזולוציה כחצי האנטנה האמיתית, בכל מרחק: אנטנה קטנה, תמונה חדה.",
         say="שלושה: צירוף ההדים בונה אנטנה מְדוּמָּה באורך לַמְדָה אָר חֶלְקֵי דִּי. הרזולוציה כחצי האנטנה האמיתית, בכל מרחק: אנטנה קטנה, תמונה חדה.",
         cues=dict(en=["Three", "half", "sharp"], he=["שלושה", "כחצי", "חדה"]), hold=0.5),
    dict(id="f4", en="Next topic: the image looks like a black-and-white photo, but it isn't. Why mountains lean toward the radar, why calm water is black, and why cities shine.",
         he="בנושא הבא: התמונה נראית כמו צילום בשחור-לבן, אבל היא לא. למה הרים נוטים אל המכ״ם, למה מים שקטים שחורים, ולמה עיר בוהקת.",
         say="בנושא הבא: התמונה נִרְאֵית כמו צילום בשחור-לבן, אבל היא לא. למה הרים נוטים אֶל הַמַּכָּם, למה מים שקטים שחורים, ולמה עיר בוהקת.",
         cues=dict(en=["photo", "mountains", "water", "cities"], he=["צילום", "הרים", "מים", "עיר"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "d1", "d2", "d3"],
           "D": ["d4", "d5", "e1", "e2", "e3"],
           "E": ["f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "b1", "b2"],
           "B": ["b3", "b4", "c1", "c2", "c3"],
           "C": ["c4", "c5", "d1", "d2", "d3"],
           "D": ["d4", "d5", "e1", "e2", "e3"],
           "E": ["f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("a1", "בְּגוּדְיִיר", "foreign name: Goodyear", "be-gudyir"),
    ("a2", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("a2", "מִפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "miftach"),
    ("a2", "סִינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "sinteti"),
    ("a2", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("a2", "הַמִּפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "ha-miftach"),
    ("a2", "וְסִינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "ve-sinteti"),
    ("a2", "מְדוּמֶּה", "homograph: medume (simulated) vs medame (mimics)", "medume"),
    ("a3", "הַסָּאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "ha-sar"),
    ("a3", "סִי-סָאט", "foreign name: Seasat", "si-sat"),
    ("b1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("b1", "מַכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "makam"),
    ("b1", "הָעִקְבָה", "technical term: ikva (the ground track); the bare word can be read akeva", "ha-ikva"),
    ("b2", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("b3", "שֶׁהַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "she-ha-makam"),
    ("b3", "מֵהָעִקְבָה", "technical term: ikva (the ground track); the bare word can be read akeva", "me-ha-ikva"),
    ("b4", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("b4", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("c1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("c1", "דּוֹפְּלֶר", "foreign name: Doppler", "dopler"),
    ("c1", "הַתֶּדֶר", "homograph: teder (a frequency) vs tadir (frequent)", "ha-teder"),
    ("c1", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("c1", "יוֹרֵד", "homograph: yored (descending) vs yarad (went down)", "yored"),
    ("c2", "הַהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "ha-heset"),
    ("c3", "הַהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "ha-heset"),
    ("c3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("c3", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("c3", "הֶרְץ", "loanword unit: herts (hertz)", "herts"),
    ("c3", "תֶּדֶר", "homograph: teder (a frequency) vs tadir (frequent)", "teder"),
    ("c3", "הֶרְץ", "loanword unit: herts (hertz)", "herts"),
    ("c4", "בְּהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "be-heset"),
    ("c4", "בְּצִ׳ירְפּ", "loanword: chirp (a pulse whose frequency rises along it)", "be-chirp"),
    ("c5", "בְּסֵפֶר", "homograph: sefer (a book) vs sapar (a barber) / safar (counted)", "be-sefer"),
    ("c5", "הַהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "ha-heset"),
    ("c5", "שֶׁהַפּוּלְס", "loanword: puls (a pulse); unvocalized it can be read fuls or pals", "she-ha-puls"),
    ("c5", "הַהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "ha-heset"),
    ("d1", "בָּאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ba-aluma"),
    ("d1", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d1", "לַמְדָה", "the Greek letter lambda (wavelength): lamda", "lamda"),
    ("d1", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("d1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("d1", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("d1", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("d1", "פּוּלְסִים", "loanword plural: pulsim (pulses)", "pulsim"),
    ("d2", "הַמְּעַבֵּד", "homograph: me'abed (a processor) vs ma'bada (a lab)", "ha-me'abed"),
    ("d2", "הֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "heset"),
    ("d2", "וּפָאזָה", "loanword: faza (phase), with f; unvocalized it can be read paza", "u-faza"),
    ("d2", "מִפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "miftach"),
    ("d2", "סִינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "sinteti"),
    ("d3", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d3", "וְהַמִּפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "ve-ha-miftach"),
    ("d3", "הַסִּינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "ha-sinteti"),
    ("d4", "הָאֲלוּמָּה", "technical term: aluma (a beam); stress and vowels of a word the voice rarely meets", "ha-aluma"),
    ("d4", "וְהַמִּפְתָּח", "technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key)", "ve-ha-miftach"),
    ("d4", "הַסִּינְתֶּטִי", "loanword: sinteti (synthetic); pointed so the voice does not read sintati", "ha-sinteti"),
    ("d5", "בְּסֶנְטִינֶל", "foreign name: Sentinel", "be-sentinel"),
    ("e1", "סֶנְטִינֶל", "foreign name: Sentinel", "sentinel"),
    ("e1", "בְּגוֹבַהּ", "homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha", "be-govah"),
    ("e2", "בְּמַעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "be-ma'avar"),
    ("e2", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("e2", "לָעִקְבָה", "technical term: ikva (the ground track); the bare word can be read akeva", "la-ikva"),
    ("e2", "בְּמַעֲבָר", "homograph: ma'avar (a pass) vs me'avar / ma'abar", "be-ma'avar"),
    ("e2", "יוֹרֵד", "homograph: yored (descending) vs yarad (went down)", "yored"),
    ("e2", "נִרְאֶה", "homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see)", "nir'e"),
    ("e3", "וְסָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "ve-sar"),
    ("e3", "עוֹלֶה", "gender homograph: ole (costs, rises; masculine) vs ola", "ole"),
    ("f1", "סָאר", "acronym read as a word: sar (SAR, synthetic aperture radar)", "sar"),
    ("f2", "בְּדוֹפְּלֶר", "foreign name: Doppler", "be-dopler"),
    ("f2", "וְהַהֶיסֵּט", "technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited)", "ve-ha-heset"),
    ("f3", "מְדוּמָּה", "homograph: meduma (simulated, f.) vs medama (mimics, f.)", "meduma"),
    ("f3", "לַמְדָה", "the Greek letter lambda (wavelength): lamda", "lamda"),
    ("f3", "אָר", "an English letter name inside an acronym read letter by letter (R): ar", "ar"),
    ("f3", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("f3", "דִּי", "an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough)", "di"),
    ("f4", "נִרְאֵית", "homograph: nir'et (looks, f.) vs nir'it", "nir'et"),
    ("f4", "אֶל", "homograph: el (to, toward; also the letter L, the band) vs al (do not)", "el"),
    ("f4", "הַמַּכָּם", "acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out", "ha-makam"),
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
