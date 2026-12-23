"""Apollo chapter 7, topic 4 summary video, "The Sun and the Earth's magnetic field" (2026-12-22): the narration, one
row per change on screen.

The video opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and
go straight to the topic quiz (user rule, 2026-12-21: every sub-topic in the topic's order, the key numbers, the
formulas, a worked example, the misconception, the takeaways; never over 5:00 in either language).

Single source of truth for build_timeline.py (run it with --video ch07_t4; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/t4.script.md). Row format as in ch05_t3_script.py:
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
Numbers follow topic 4 of the chapter (content/topic-04.html; fact log plan/01-sources.md f42 to f56 and f70 to f75):
sunlight takes 8.3 minutes over 150 million km; the solar wind blows at about 400 km/s; a flare, energetic particles and a coronal
mass ejection (250 to 3,000 km/s); one eruption arrives in three waves: X-rays after 8.3 minutes, energetic particles
within an hour, the plasma cloud after half a day to four days (2,000 km/s: 21 hours; 450 km/s: about 4 days); warning
only for the cloud; sunspots and the solar cycle of about 11 years; cycle 25 peaked at 161 in October 2024, 67 in
November 2026, minimum around 2030; visible light changes by less than a tenth of a percent, ultraviolet severalfold,
X-rays hundreds of times; space weather; storms also off the peak (October-November 2003, two years after the peak of
cycle 23); the magnetic force on a moving charge is perpendicular to the velocity and to the field, right-hand rule
for a positive charge, reversed for a negative one (the chapter's note on the course book); a circle at constant speed,
r = m v_perp / (q B), T = 2 pi m / (q B); a proton at 400 km/s in 50 nT: an 84 km circle every 1.3 s; a helix along
the field line; the Earth's field: a dynamo in the outer core about 2,900 km down, a dipole tilted about 9 degrees,
falling as the cube of the distance (GEO is 6.6 times farther from the center, 6.6^3 = about 290, about 100 nT);
the magnetosphere: boundary about 10 Earth radii from the center in a normal wind, pushed to 5.7 radii by a fast dense
cloud (inside GEO at 6.6); a geomagnetic storm; a shield but not a wall (light and X-rays pass, particles slide in near
the poles, the aurora).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="Topic four in short: who sends the particles, and what stands in their way?",
         he="סיכום הנושא הרביעי: מי שולח את החלקיקים, ומה עומד בדרכם?",
         hold=0.3),
    # ---- A · The Sun: light, wind and eruptions
    dict(id="a1", en="The Sun is a ball of plasma: a hot gas of charged particles. It sends out three things.",
         he="השמש היא כדור של פלזמה: גז חם של חלקיקים טעונים. היא שולחת לחלל שלושה דברים.",
         say="השמש היא כדור של פְּלַזְמָה: גז חם של חלקיקים טעונים. היא שולחת לחלל שלושה דברים.",
         cues=dict(en=["plasma", "three"], he=["פלזמה", "שלושה"])),
    dict(id="a2", en="Light, arriving in eight point three minutes. And the solar wind: a steady stream of particles at about four hundred kilometers per second.",
         he="אור, שמגיע בתוך 8.3 דקות. ורוח השמש: זרם קבוע של חלקיקים, בכ-400 ק״מ בשנייה.",
         say="אור, שמגיע בתוך שמונה נקודה שלוש דקות. ורוח השמש: זרם קבוע של חלקיקים, בכארבע מאות קילומטר בשנייה.",
         cues=dict(en=["Light", "wind", "four"], he=["אור", "ורוח", "בכארבע"])),
    dict(id="a3", en="And eruptions: a flare of X-rays, energetic particles, and a huge plasma cloud, a coronal mass ejection.",
         he="והתפרצויות: התלקחות שמבזיקה בקרני X, חלקיקים אנרגטיים, וענן ענק של פלזמה: פליטת מסה כלילית.",
         say="והתפרצויות: התלקחות שמבזיקה בקרני איקס, חלקיקים אנרגטיים, וענן ענק של פְּלַזְמָה: פְּלִיטַת מסה כְּלִילִית.",
         cues=dict(en=["flare", "energetic", "cloud"], he=["התלקחות", "אנרגטיים", "וענן"])),
    dict(id="a4", en="So one eruption arrives in three waves: X-rays after eight point three minutes, particles within an hour, and the cloud after half a day to four days.",
         he="לכן התפרצות אחת מגיעה בשלושה גלים: קרני ה-X אחרי 8.3 דקות, החלקיקים בתוך שעה, והענן אחרי חצי יום עד ארבעה ימים.",
         say="לכן התפרצות אחת מגיעה בשלושה גלים: קרני האיקס אחרי שמונה נקודה שלוש דקות, החלקיקים בתוך שעה, והענן אחרי חצי יום עד ארבעה ימים.",
         cues=dict(en=["X-rays", "particles", "cloud"], he=["קרני", "החלקיקים", "והענן"])),
    dict(id="a5", en="For example: a cloud at two thousand kilometers per second crosses the hundred fifty million kilometers in twenty-one hours. At four hundred fifty, about four days.",
         he="דוגמה: ענן של 2,000 ק״מ בשנייה עובר את 150 מיליון הקילומטרים בתוך 21 שעות. ענן של 450: כארבעה ימים.",
         say="דוגמה: ענן של אלפיים קילומטר בשנייה עובר את מאה וחמישים מיליון הקילומטרים בתוך עשרים ואחת שעות. ענן של ארבע מאות וחמישים: כארבעה ימים.",
         cues=dict(en=["twenty-one", "four"], he=["עשרים", "ארבע"])),
    dict(id="a6", en="The gap in time is the gap in warning: none against the X-rays, half a day or more against the cloud.",
         he="ההבדל בזמנים הוא ההבדל באזהרה: מפני קרני ה-X אין אזהרה, ומפני הענן יש חצי יום ויותר.",
         say="ההבדל בזמנים הוא ההבדל באזהרה: מפני קרני האיקס אין אזהרה, ומפני הענן יש חצי יום ויותר.",
         cues=dict(en=["none", "half"], he=["אין", "חצי"]), hold=0.4),
    # ---- B · Sunspots and the solar cycle
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Solar activity is counted in sunspots: dark regions of strong magnetic field. Their number rises and falls in a cycle of about eleven years.",
         he="את פעילות השמש מודדים בכתמי שמש: אזורים של שדה מגנטי חזק, שנראים כהים. המספר שלהם עולה ויורד במחזור של כ-11 שנים.",
         say="את פעילות השמש מודדים בְּכִתְמֵי שמש: אזורים של שדה מגנטי חזק, שנראים כהים. הַמִּסְפָּר שלהם עוֹלֶה ויורד במחזור של כאחת עשרה שנים.",
         cues=dict(en=["sunspots", "eleven"], he=["בכתמי", "כאחת"])),
    dict(id="b2", en="Cycle twenty-five peaked at a hundred sixty-one in October twenty twenty-four. By November twenty twenty-six the count had fallen to sixty-seven.",
         he="מחזור 25 הגיע לשיא של 161 באוקטובר 2024. בנובמבר 2026 נספרו רק 67 כתמים: המחזור בירידה.",
         say="מחזור עשרים וחמש הגיע לשיא של מאה שישים ואחד באוקטובר אלפיים עשרים וארבע. בנובמבר אלפיים עשרים ושש נספרו רק שישים ושבעה כְּתָמִים: המחזור בירידה.",
         cues=dict(en=["peaked", "sixty-seven"], he=["לשיא", "שישים"])),
    dict(id="b3", en="From minimum to peak, visible light hardly changes, but ultraviolet changes severalfold and X-rays hundreds of times. This is space weather.",
         he="בין מינימום לשיא האור הנראה כמעט אינו משתנה. אבל האולטרה-סגול משתנה פי כמה, וקרני ה-X פי מאות. זה מזג האוויר בחלל.",
         say="בין מינימום לשיא האור הַנִּרְאֶה כמעט אינו מִשְׁתַּנֶּה. אבל האולטרה-סגול מִשְׁתַּנֶּה פי כמה, וקרני האיקס פי מאות. זה מזג האוויר בחלל.",
         cues=dict(en=["visible", "ultraviolet", "weather"], he=["האור", "האולטרה-סגול", "מזג"])),
    dict(id="b4", en="A common mistake: storms come only at the peak. Not so: the great storms of two thousand three came two years after it.",
         he="טעות נפוצה: סערות קורות רק בשנת השיא. לא נכון. הסערות הגדולות של 2003 הגיעו שנתיים אחרי השיא.",
         say="טעות נפוצה: סערות קורות רק בשנת השיא. לא נכון. הסערות הגדולות של אלפיים ושלוש הגיעו שנתיים אחרי השיא.",
         cues=dict(en=["mistake", "two"], he=["טעות", "אלפיים"]), hold=0.4),
    # ---- C · Magnetism: the force on a moving charge
    dict(id="T2", dur=0.6),
    dict(id="c1", en="Charged particles feel a magnetic field. A charge at rest feels nothing. A moving charge feels a force, at right angles to both its velocity and the field.",
         he="חלקיקים טעונים מרגישים שדה מגנטי. על מטען שעומד השדה אינו פועל. על מטען שנע פועל כוח, שניצב גם למהירות וגם לשדה.",
         say="חלקיקים טעונים מרגישים שדה מגנטי. על מטען שעומד השדה אינו פועל. על מטען שנע פועל כּוֹחַ, שניצב גם למהירות וגם לשדה.",
         cues=dict(en=["rest", "moving", "angles"], he=["שעומד", "שנע", "שניצב"])),
    dict(id="c2", en="The right-hand rule gives its direction for a positive charge. For a negative one, like an electron, it is reversed.",
         he="את הכיוון נותן כלל יד ימין, למטען חיובי. על מטען שלילי, כמו אלקטרון, הכוח הפוך.",
         say="את הכיוון נותן כְּלַל יד ימין, למטען חיובי. על מטען שלילי, כמו אלקטרון, הַכּוֹחַ הפוך.",
         cues=dict(en=["right-hand", "negative"], he=["כלל", "שלילי"])),
    dict(id="c3", en="Such a force neither speeds the charge up nor slows it down. It only turns it. The result: a circle, at constant speed.",
         he="כוח כזה אינו מאיץ את המטען ואינו בולם אותו. הוא רק מסובב אותו. התוצאה: מעגל, במהירות קבועה.",
         say="כּוֹחַ כזה אינו מאיץ את המטען ואינו בולם אותו. הוא רק מסובב אותו. התוצאה: מעגל, במהירות קבועה.",
         cues=dict(en=["turns", "circle"], he=["מסובב", "מעגל"])),
    dict(id="c4", en="The radius of the circle: mass times the speed across the field, over charge times field strength. Twice the field, half the circle.",
         he="רדיוס המעגל: המסה כפול המהירות שניצבת לשדה, חלקי המטען כפול עוצמת השדה. שדה חזק פי שניים, מעגל קטן פי שניים.",
         say="רדיוס המעגל: הַמַּסָּה כפול המהירות שניצבת לשדה, חלקי המטען כפול עוצמת השדה. שדה חזק פי שניים, מעגל קטן פי שניים.",
         cues=dict(en=["mass", "charge", "Twice"], he=["המסה", "המטען", "חזק"])),
    dict(id="c5", en="For example: a solar-wind proton, at four hundred kilometers per second in a field of fifty nanotesla, turns in a circle of radius eighty-four kilometers, once every one point three seconds.",
         he="דוגמה: פרוטון של רוח השמש, ב-400 ק״מ בשנייה ובשדה של 50 ננו-טסלה, מסתובב במעגל שרדיוסו 84 ק״מ, פעם ב-1.3 שניות.",
         say="דוגמה: פְּרוֹטוֹן של רוח השמש, בארבע מאות קילומטר בשנייה ובשדה של חמישים נָנוֹ-טֶסְלָה, מסתובב במעגל שרדיוסו שמונים וארבעה קילומטר, פעם באחת נקודה שלוש שניות.",
         cues=dict(en=["proton", "eighty-four", "once"], he=["פרוטון", "שמונים", "פעם"])),
    dict(id="c6", en="At a slant, the circle opens into a helix around the field line. So a charged particle does not cross field lines easily: it moves along them.",
         he="ואם המטען נע באלכסון, המעגל נפתח לסליל סביב קו השדה. כלומר, חלקיק טעון אינו חוצה קווי שדה בקלות: הוא נע לאורכם.",
         say="וְאִם המטען נָע באלכסון, המעגל נפתח לִסְלִיל סביב קו השדה. כלומר, חלקיק טעון אינו חוֹצֶה קווי שדה בקלות: הוא נָע לאורכם.",
         cues=dict(en=["helix", "along"], he=["לסליל", "לאורכם"]), hold=0.4),
    # ---- D · The Earth's field and the magnetosphere
    dict(id="T3", dur=0.6),
    dict(id="d1", en="The Earth has its own field, made in the outer core, about two thousand nine hundred kilometers down: liquid iron that flows and drives currents. This is the dynamo.",
         he="לכדור הארץ יש שדה משלו. הוא נוצר בגלעין החיצוני, כ-2,900 ק״מ מתחת לרגליים: ברזל נוזלי שזורם ויוצר זרמים. זה הדינמו.",
         say="לכדור הארץ יש שדה משלו. הוא נוצר בגלעין החיצוני, כאלפיים ותשע מאות קילומטר מתחת לרגליים: ברזל נוזלי שזורם ויוצר זרמים. זה הַדִּינָמוֹ.",
         cues=dict(en=["core", "dynamo"], he=["בגלעין", "הדינמו"])),
    dict(id="d2", en="From afar it looks like the field of a bar magnet, a dipole, tilted about nine degrees from the spin axis.",
         he="מרחוק הוא דומה לשדה של מגנט מוט, דיפול, שנוטה כ-9 מעלות מציר הסיבוב.",
         say="מרחוק הוא דומה לשדה של מגנט מוֹט, דִּיפּוֹל, שֶׁנּוֹטֶה כתשע מעלות מציר הסיבוב.",
         cues=dict(en=["dipole", "nine"], he=["דיפול", "כתשע"])),
    dict(id="d3", en="A dipole field weakens as the cube of the distance from the center. Geostationary orbit is six point six times farther, so the field there is about two hundred ninety times weaker.",
         he="שדה של דיפול נחלש כמו החזקה השלישית של המרחק מהמרכז. המסלול הגאוסטציונרי רחוק פי 6.6, ולכן השדה שם חלש פי 290 בערך.",
         say="שדה של דִּיפּוֹל נחלש כמו החזקה השלישית של המרחק מהמרכז. המסלול הַגֵּאוֹסְטַצְיוֹנָרִי רחוק פי שש נקודה שש, ולכן השדה שָׁם חלש פי מאתיים ותשעים בערך.",
         cues=dict(en=["cube", "six", "two"], he=["השלישית", "שש", "מאתיים"])),
    dict(id="d4", en="This field deflects the solar wind, making a bubble around the Earth: the magnetosphere. Its sunward edge is about ten Earth radii from the center.",
         he="השדה הזה מסיט את רוח השמש, ויוצר סביב כדור הארץ בועה: המגנטוספרה. בצד השמש הגבול שלה כ-10 רדיוסים של כדור הארץ מהמרכז.",
         say="השדה הזה מסיט את רוח השמש, ויוצר סביב כדור הארץ בועה: הַמַּגְנֶטוֹסְפֵרָה. בצד השמש הגבול שלה כעשרה רדיוסים של כדור הארץ מהמרכז.",
         cues=dict(en=["deflects", "magnetosphere", "ten"], he=["מסיט", "המגנטוספרה", "כעשרה"])),
    dict(id="d5", en="A fast, dense plasma cloud pushes that edge in to five point seven radii. Geostationary orbit, at six point six, is left outside. So begins a geomagnetic storm.",
         he="ענן פלזמה מהיר וצפוף דוחף את הגבול עד 5.7 רדיוסים. המסלול הגאוסטציונרי, ב-6.6, נשאר בחוץ. כך מתחילה סערה גאומגנטית.",
         say="ענן פְּלַזְמָה מהיר וצפוף דוחף את הגבול עד חמש נקודה שבע רדיוסים. המסלול הַגֵּאוֹסְטַצְיוֹנָרִי, בשש נקודה שש, נשאר בחוץ. כך מתחילה סערה גֵּאוֹמַגְנֶטִית.",
         cues=dict(en=["five", "outside", "storm"], he=["חמש", "בחוץ", "סערה"])),
    dict(id="d6", en="The magnetosphere is a shield, not a wall. Light and X-rays pass: they carry no charge. Near the poles, particles slide in along the field lines and the sky glows: the aurora.",
         he="המגנטוספרה היא מגן, אבל לא קיר. אור וקרני X עוברים, כי אין להם מטען. וליד הקטבים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הזוהר הצפוני.",
         say="הַמַּגְנֶטוֹסְפֵרָה היא מָגֵן, אבל לא קיר. אור וקרני איקס עוברים, כי אין להם מטען. וליד הַקְּטָבִים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הַזּוֹהַר הצפוני.",
         cues=dict(en=["shield", "Light", "poles", "aurora"], he=["מגן", "אור", "הקטבים", "הזוהר"]), hold=0.5),
    # ---- E · Three things to take away; the next topic
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: an eruption arrives in three waves, minutes to days apart. Only the plasma cloud gives real warning.",
         he="שלושה דברים לקחת מהנושא. אחד: התפרצות מגיעה בשלושה גלים, בהפרש של דקות עד ימים. רק מפני ענן הפלזמה יש אזהרה של ממש.",
         say="שלושה דברים לקחת מהנושא. אחד: התפרצות מגיעה בשלושה גלים, בהפרש של דקות עד ימים. רק מפני ענן הַפְּלַזְמָה יש אזהרה של ממש.",
         cues=dict(en=["One", "Only"], he=["אחד", "רק"])),
    dict(id="e2", en="Two: solar activity rises and falls in a cycle of about eleven years, but strong storms also come on the way down.",
         he="שניים: פעילות השמש עולה ויורדת במחזור של כ-11 שנים, אבל סערות חזקות קורות גם בירידה.",
         say="שניים: פעילות השמש עוֹלָה ויורדת במחזור של כאחת עשרה שנים, אבל סערות חזקות קורות גם בירידה.",
         cues=dict(en=["Two", "storms"], he=["שניים", "סערות"])),
    dict(id="e3", en="Three: a charge in a magnetic field spirals around the field line. The Earth's field, a tilted dipole, makes the magnetosphere, which deflects the solar wind.",
         he="שלושה: מטען בשדה מגנטי נע בסליל סביב קו השדה. השדה של כדור הארץ, דיפול נטוי, יוצר את המגנטוספרה, שמסיטה את רוח השמש.",
         say="שלושה: מטען בשדה מגנטי נע בִּסְלִיל סביב קו השדה. השדה של כדור הארץ, דִּיפּוֹל נטוי, יוצר את הַמַּגְנֶטוֹסְפֵרָה, שמסיטה את רוח השמש.",
         cues=dict(en=["Three", "magnetosphere"], he=["שלושה", "המגנטוספרה"]), hold=0.5),
    dict(id="e4", en="But some particles are not turned away. They are trapped inside. Next topic: radiation in space.",
         he="אבל חלק מהחלקיקים אינו מוסט החוצה. הוא נלכד בפנים. בנושא הבא: קרינה בחלל.",
         say="אבל חֵלֶק מהחלקיקים אינו מוּסָט החוצה. הוא נלכד בפנים. בנושא הבא: קרינה בחלל.",
         cues=dict(en=["trapped", "Next"], he=["נלכד", "הבא"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5", "d6"],
           "E": ["e1", "e2", "e3", "e4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("c6", "נָע", "read right", "na (moves)"),
    ("c4", "הַמַּסָּה", "read right", "ha-masa (the mass), not hamasa"),
    ("a1", "פְּלַזְמָה", "loanword (plasma)", "plazma"),
    ("a3", "פְּלַזְמָה", "loanword (plasma)", "plazma"),
    ("a3", "פְּלִיטַת", "homograph: plitat (emission of, construct) vs pletat (refugee of)", "plitat"),
    ("a3", "כְּלִילִית", "technical term: klilit (coronal)", "klilit"),
    ("b1", "בְּכִתְמֵי", "construct plural: kitmei (spots of)", "be-kitmei"),
    ("b1", "הַמִּסְפָּר", "homograph: mispar (number) vs mesaper (tells)", "ha-mispar"),
    ("b1", "עוֹלֶה", "gender homograph: ole (rises, masculine) vs ola", "ole"),
    ("b2", "כְּתָמִים", "plural: ktamim (spots)", "ktamim"),
    ("b3", "הַנִּרְאֶה", "homograph: nir'e (visible) vs nir'a (was seen)", "ha-nir'e"),
    ("b3", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("b3", "מִשְׁתַּנֶּה", "gender homograph: mishtane (it changes, masculine) vs mishtana", "mishtane"),
    ("c1", "כּוֹחַ", "homograph: koach (a force) vs kavach / ko'ach spellings; pointed so the final patach is read", "koach"),
    ("c2", "כְּלַל", "homograph: klal (the rule of, construct) vs kalal (included)", "klal"),
    ("c2", "הַכּוֹחַ", "homograph: koach (a force) vs kavach / ko'ach spellings; pointed so the final patach is read", "ha-koach"),
    ("c3", "כּוֹחַ", "homograph: koach (a force) vs kavach / ko'ach spellings; pointed so the final patach is read", "koach"),
    ("c5", "פְּרוֹטוֹן", "loanword (proton)", "proton"),
    ("c5", "נָנוֹ-טֶסְלָה", "unit name (nanotesla)", "nano-tesla"),
    ("c6", "וְאִם", "homograph: im (if) vs em (a mother)", "ve-im"),
    ("c6", "לִסְלִיל", "homograph: slil (a helix, a coil) vs salil (paved)", "li-slil"),
    ("c6", "חוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "chotse"),
    ("d1", "הַדִּינָמוֹ", "loanword (dynamo)", "ha-dinamo"),
    ("d2", "מוֹט", "homograph: mot (a bar, a rod) vs mut", "mot"),
    ("d2", "דִּיפּוֹל", "loanword (dipole)", "dipol"),
    ("d2", "שֶׁנּוֹטֶה", "gender homograph: note (tilts, masculine) vs nota", "she-note"),
    ("d3", "דִּיפּוֹל", "loanword (dipole)", "dipol"),
    ("d3", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'ostatsyonari"),
    ("d3", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d4", "הַמַּגְנֶטוֹסְפֵרָה", "technical term (magnetosphere)", "ha-magnetosfera"),
    ("d5", "פְּלַזְמָה", "loanword (plasma)", "plazma"),
    ("d5", "הַגֵּאוֹסְטַצְיוֹנָרִי", "technical loanword (geostationary)", "ha-ge'ostatsyonari"),
    ("d5", "גֵּאוֹמַגְנֶטִית", "technical term (geomagnetic, feminine)", "ge'omagnetit"),
    ("d6", "הַמַּגְנֶטוֹסְפֵרָה", "technical term (magnetosphere)", "ha-magnetosfera"),
    ("d6", "מָגֵן", "homograph: magen (a shield) vs megen (protects)", "magen"),
    ("d6", "הַקְּטָבִים", "plural: ktavim (poles); the bare word can be read ha-kotvim", "ha-ktavim"),
    ("d6", "הַזּוֹהַר", "homograph: zohar (glow, aurora) vs zoher (glows)", "ha-zohar"),
    ("e1", "הַפְּלַזְמָה", "loanword (plasma)", "ha-plazma"),
    ("e2", "עוֹלָה", "gender homograph: ola (rises, feminine) vs ole", "ola"),
    ("e3", "בִּסְלִיל", "homograph: slil (a helix, a coil) vs salil (paved)", "bi-slil"),
    ("e3", "דִּיפּוֹל", "loanword (dipole)", "dipol"),
    ("e3", "הַמַּגְנֶטוֹסְפֵרָה", "technical term (magnetosphere)", "ha-magnetosfera"),
    ("e4", "חֵלֶק", "homograph: chelek (a part) vs chalak (smooth)", "chelek"),
    ("e4", "מוּסָט", "homograph: musat (deflected) vs mi-set", "musat"),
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
