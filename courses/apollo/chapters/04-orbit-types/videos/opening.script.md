# סרטון פתיחה: איך בוחרים מסלול למשימה? (Chapter 4, opening video)

גרסה 1 (2026-12-09) · שתי גרסאות: אנגלית 2:47 (קריינות באנגלית, כתוביות בעברית) ועברית 2:60 (קריינות וכתוביות בעברית)

מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens chapter 4 before the learner has read anything. The hook is the chapter's own: a dish that has pointed at one spot in the sky for ten years, an imaging satellite that crosses the sky in under ten minutes, and navigation signals from fifty times the station's altitude. Three satellites under the same laws, on completely different orbits. Why?
- It answers only with the chapter's idea, not with its content: the orbit is the first decision of a mission, and every orbit is a deal (it gives something and takes something else). Two swaps show it in motion: raise the imaging satellite and the details vanish; lower the broadcast satellite and the dish loses it.
- It promises the chapter's shape (a ladder: each orbit solves a problem and creates the next), asks the six topic questions without answering them, shows the line the learner will be able to read at the end (786 km, sun-synchronous, 10:30, 10-day cycle), and ends by walking into topic 1: the altitude.
- Every number is the chapter's or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s², the station at 420 km, GEO 35,786 km). The fact log below has the sources.
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| Title beat and hook | S0, s1 | 0:01 | 0:01 | A rooftop at dusk, a dish bolted to the wall, a dashed gold sight line to one fixed point in the sky; a counter runs to ten years while the stars drift and the point stays. |
| A · Three satellites | a1 to a7 | 0:08 | 0:08 | The Earth from above the pole, distances to scale: the geostationary ring (35,786 km) turning rigidly with the house; back on the roof an imaging satellite crosses the sky in under ten minutes; its thin ring hugging the Earth (786 km, about 100 minutes a lap); a phone receiving four navigation signals from the 20,200 km ring, "about 50 times the station"; all three rings together and a question mark. |
| B · Every orbit is a deal | T1, b1 to b7 | 0:52 | 0:55 | A mission card whose first line is "orbit"; four chips (what it sees, in what detail, how often, in what light). Then the swap: the imaging satellite climbs, its footprint grows and its picture coarsens; the broadcast satellite drops, the signal bars grow and the dish loses it. A balance with "gives" and "takes", and the sentence "every orbit is a deal". |
| C · The ladder and six questions | T2, c1 to c9 | 1:31 | 1:36 | A list of six orbit silhouettes turns into six ascending steps: a gap on each step, a check and an arrow to the next. Then the six topic questions, one per row, each with a large unlabelled silhouette (altitude ruler, a satellite turning with the Earth, a long ellipse over the north, a globe turning under a polar ring with the Sun, a retraced ground track, a small constellation). |
| D · The payoff and topic 1 | T3, d1 to d6, END | 2:11 | 2:20 | A satellite identity line typed field by field: 786 km · sun-synchronous · 10:30 · 10-day cycle; two chips (what does it give, what was given up); the arrow flips: from a mission card to an orbit; three reminder tiles (chapters 1 to 3); the altitude ruler grows from the Earth and "the first topic: classifying orbits by altitude". |

Hebrew screen: every word on screen is in Hebrew (LEO, GEO, GPS and satellite names stay in Latin letters, as in the chapter). Layouts that follow reading order are mirrored with X(): the chips, the mission card and its lines, the ladder (it climbs in reading order), the question list, the identity line and the reminder tiles. Diagrams are not mirrored: the Earth and its rings, the rooftop sky (the satellite rises on the left as drawn), the altitude ruler (the Earth on the left, altitude growing to the right, as in the chapter's simulation).

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch04_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| s1 | 0:01.2 | 0:01.2 | A satellite dish on the neighbors' roof has been aimed at the same point in the sky for ten years, and nobody touches it. | צלחת לוויין על הגג של השכנים מכוונת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה. [צַלַּחַת לוויין על הגג של השכנים מְכֻוֶּנֶת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה.] |
| a1 | 0:08.1 | 0:08.2 | It has no motor, and it isn't tracking anything. And yet, the broadcast never stops. | אין לה מנוע, והיא לא עוקבת אחרי שום דבר. ובכל זאת, השידור לא נפסק. |
| a2 | 0:13.6 | 0:13.5 | Its satellite is almost thirty-six thousand kilometers above the equator, and seems to hang in place. | הלוויין שלה נמצא כמעט 36,000 ק״מ מעל קו המשווה, ונראה תלוי במקום. [הלוויין שלה נמצא כמעט שלושים ושישה אלף קילומטר מעל קו המשווה, וְנִרְאֶה תלוי במקום.] |
| a3 | 0:19.5 | 0:20.2 | An imaging satellite, though, doesn't stay for a moment: it crosses the sky in under ten minutes, and it's gone. | לוויין צילום, לעומת זאת, לא נשאר לרגע: הוא חוצה את השמיים בפחות מעשר דקות, ונעלם. [לוויין צילום, לעומת זאת, לא נשאר לרגע: הוא חוֹצֶה את השמיים בפחות מעשר דקות, ונעלם.] |
| a4 | 0:26.0 | 0:26.6 | It flies only a few hundred kilometers above the ground, and circles the Earth about once every hour and a half. | הוא טס כמה מאות קילומטרים בלבד מעל הקרקע, ומקיף את כדור הארץ בערך בכל שעה וחצי. |
| a5 | 0:32.4 | 0:32.9 | And right now your phone is receiving signals from navigation satellites, fifty times farther than the space station. | ולטלפון שלכם מגיעים ברגע זה אותות מלווייני ניווט, רחוקים פי חמישים מתחנת החלל. |
| a6 | 0:38.6 | 0:39.8 | All three are satellites. All three orbit the same Earth, and obey the same laws you learned in earlier chapters. | שלושתם לוויינים. שלושתם מקיפים את אותו כדור הארץ, ומצייתים לאותם חוקים שלמדתם בפרקים הקודמים. |
| a7 | 0:45.4 | 0:46.6 | And yet their orbits are completely different: in altitude, shape and direction. Why? | ובכל זאת, המסלולים שלהם שונים לגמרי: בגובה, בצורה ובכיוון. למה? |
| T1 | 0:51.9 | 0:54.4 | (0.6 s without narration) | |
| b1 | 0:52.5 | 0:55.0 | Because an orbit is never chosen by chance. It's the first decision in planning any space mission. | כי מסלול לא בוחרים במקרה. הוא ההחלטה הראשונה בתכנון של כל משימת חלל. |
| b2 | 0:58.2 | 1:00.7 | It decides what the satellite sees, in how much detail, how often, and in what light. | הוא קובע מה הלוויין רואה, באיזה פירוט, כל כמה זמן, ובאיזה אור. [הוא קובע מה הלוויין רוֹאֶה, באיזה פירוט, כל כמה זמן, ובאיזה אור.] |
| b3 | 1:03.6 | 1:05.5 | It also decides how many satellites you need, and what it all costs. | והוא קובע גם כמה לוויינים צריך, וכמה כל זה יעלה. [והוא קובע גם כמה לוויינים צריך, וכמה כל זה יַעֲלֶה.] |
| b4 | 1:07.7 | 1:09.6 | And no single orbit is good for everything. To see why, let's try swapping them. | ואין מסלול אחד שטוב לכול. כדי לראות למה, ננסה להחליף ביניהם. |
| b5 | 1:12.4 | 1:14.9 | Raise the imaging satellite up high, so it sees more. It really does see more, but the details are lost. | נעלה את לוויין הצילום גבוה, כדי שיראה יותר. הוא באמת רואה יותר, אבל הפרטים נעלמים. [נַעֲלֶה את לוויין הצילום גבוה, כדי שיראה יותר. הוא באמת רוֹאֶה יותר, אבל הפרטים נעלמים.] |
| b6 | 1:18.8 | 1:21.5 | Bring the TV satellite down close, for a strong signal. Now it passes in minutes, and the dish loses it. | נוריד את לוויין הטלוויזיה קרוב, כדי שהאות יהיה חזק. עכשיו הוא חולף בדקות, והצלחת מאבדת אותו. [נוריד את לוויין הטלוויזיה קרוב, כדי שהאות יהיה חזק. עכשיו הוא חולף בדקות, וְהַצַּלַּחַת מאבדת אותו.] |
| b7 | 1:25.2 | 1:29.1 | Every orbit gives something, and takes something else. Every orbit is a deal. | כל מסלול נותן משהו, ולוקח משהו אחר. כל מסלול הוא עסקה. [כל מסלול נותן משהו, ולוקח משהו אַחֵר. כל מסלול הוא עִסְקָה.] |
| T2 | 1:30.4 | 1:35.0 | (0.6 s without narration) | |
| c1 | 1:31.0 | 1:35.6 | This chapter walks through the catalog of orbits, from the lowest to the farthest, but not as a list. | בפרק הזה נעבור על קטלוג המסלולים, מהנמוך ביותר ועד הרחוק ביותר, אבל לא כרשימה. |
| c2 | 1:36.6 | 1:42.3 | We start with one low satellite, like those of the earlier chapters. It's close, so its view is sharp. But it sees little, and only briefly. | נתחיל מלוויין נמוך אחד, כמו אלה שפגשתם בפרקים הקודמים. הוא קרוב, ולכן רואה חד. אבל הוא רואה מעט, ולזמן קצר. [נתחיל מלוויין נמוך אחד, כמו אלה שפגשתם בפרקים הקודמים. הוא קרוב, ולכן רוֹאֶה חד. אבל הוא רוֹאֶה מעט, ולזמן קצר.] |
| c3 | 1:45.1 | 1:51.1 | We'll find an orbit that solves this. The solution creates a new problem, which leads to the next orbit. | נחפש מסלול שפותר את הבעיה. הפתרון ייצור בעיה חדשה, והיא תוביל למסלול הבא. |
| c4 | 1:50.9 | 1:58.0 | On the way, we'll ask six questions. First: what does altitude buy, and what does it cost? | בדרך נשאל שש שאלות. הראשונה: מה קונים בגובה, ומה משלמים עליו? |
| c5 | 1:56.5 | 2:04.1 | How do you make a satellite stand still in the sky? | איך גורמים ללוויין לעמוד במקום בשמיים? |
| c6 | 1:59.2 | 2:07.2 | How do you serve the far north? | איך משרתים את הצפון הרחוק? |
| c7 | 2:00.9 | 2:09.3 | How do you see the whole Earth up close, and always in the same light? | איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור? |
| c8 | 2:04.7 | 2:13.6 | How do you return to exactly the same point? | איך חוזרים בדיוק לאותה נקודה? |
| c9 | 2:07.3 | 2:16.1 | And what do you do when one satellite isn't enough? | ומה עושים כשלוויין אחד לא מספיק? |
| T3 | 2:10.5 | 2:19.4 | (0.6 s without narration) | |
| d1 | 2:11.1 | 2:20.0 | By the end, you'll be able to read a line like this: seven hundred eighty-six kilometers, sun-synchronous, ten thirty, a cycle of ten days. | בסוף הדרך תדעו לקרוא שורה כזאת: 786 ק״מ, הליוסינכרוני, 10:30, מחזור של 10 ימים. [בסוף הדרך תדעו לקרוא שורה כזאת: שבע מאות שמונים ושישה קילומטר, הֶלְיוֹסִינְכְרוֹנִי, עשר וחצי, מחזור של עשרה ימים.] |
| d2 | 2:19.9 | 2:28.9 | And to tell from it what this satellite is built to do, and what its designers gave up to get there. | ולהבין ממנה מה הלוויין הזה נועד לעשות, ועל מה המתכננים שלו ויתרו כדי להשיג את זה. |
| d3 | 2:24.8 | 2:34.7 | And you'll go the other way too: take a mission, and choose its orbit. The chapter ends with an orbit proposal of your own. | ותדעו גם ללכת בכיוון ההפוך: לקחת משימה, ולבחור לה מסלול. בסוף הפרק תכתבו הצעת מסלול משלכם. [ותדעו גם ללכת בכיוון ההפוך: לקחת משימה, ולבחור לה מסלול. בסוף הפרק תכתבו הַצָּעַת מסלול משלכם.] |
| d4 | 2:31.6 | 2:43.1 | It all rests on what you already know: speed and period, the ellipse, and the ground track. | הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אליפסה, ועקבת קרקע. [הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אליפסה, וְעִקְבַת קרקע.] |
| d5 | 2:37.0 | 2:49.1 | All you need is simple arithmetic. The formulas wait on the side, if you want them. | כל מה שצריך זה חשבון פשוט. הנוסחאות מחכות בצד, למי שרוצה. |
| d6 | 2:41.8 | 2:54.0 | We start with the first decision: altitude. | מתחילים מההחלטה הראשונה: הגובה. [מתחילים מההחלטה הראשונה: הַגּוֹבַהּ.] |
| END | 2:46.2 | 2:58.7 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | The dish's satellite is almost 36,000 km above the equator and seems to hang in place (row a2) | 35,786 km | Chapter 4, topic 2 (course constant: GEO altitude 35,786 km, r = 42,164 km) | Computed: r = (μ T² / 4π²)^(1/3) with T = 86,164 s gives 42,164 km; minus the equatorial radius 6,378 km = 35,786 km | On screen the exact 35,786 km; the narration says "almost 36,000". |
| f2 | An imaging satellite crosses the sky in under ten minutes (row a3) | under 10 min | Chapter 4, opening page and topic 1 ("a low satellite passes over a site within about ten minutes at most") | Chapter 3 (pass duration of a low satellite) | The timer on screen stops at 9:30; it is an illustration of "under ten". |
| f3 | It flies a few hundred kilometres up and laps the Earth about every hour and a half (row a3) | 786 km: 100.4 min; 420 km: 92.8 min | Computed: T = 2π√(r³/μ), r = 6,371 + 786 km gives 100.4 min; r = 6,791 km gives 92.8 min | Chapter 4, topic 1 (93 minutes at 420 km) and topic 4 (about 100 minutes) | On screen: 786 km, "about 100 minutes". |
| f4 | Navigation satellites are about fifty times farther than the space station (row a5) | 20,200 / 420 = 48 | Computed from the altitudes: 20,200 km (GPS) and 420 km (the station) | GPS.gov, Space Segment: "GPS satellites fly in medium Earth orbit (MEO) at an altitude of approximately 20,200 km" (checked 2026-12-09); chapter 4, opening page ("fifty times") | On screen "×48 ≈ 50". |
| f5 | A phone receives signals from navigation satellites (row a5); four signal lines on screen | at least 4 in view | GPS.gov, Space Segment: "This 24-slot arrangement ensures users can view at least four satellites from virtually any point on the planet" (checked 2026-12-09) | Chapter 4, topic 6 | The number four is only drawn, not said; topic 6 and chapter 11 explain it. |
| f6 | The orbit decides what the satellite sees, in what detail, how often and in what light, and also how many satellites are needed and what it all costs (rows b2, b3) | four mission questions; number of satellites; cost | Chapter 4, opening page and topic 1 (the mission requirements) | Chapter 4, plan/00-brief.md (why it matters) |  |
| f7 | Raised, the imaging satellite sees more but loses detail (row b5) | footprint 5.5 % at 786 km, 42.4 % at GEO; detail coarser in proportion to distance | Computed: visible fraction (1 − R/(R+h))/2 | Chapter 4, topic 1 (ten times the distance: ten times coarser detail) | Shown qualitatively; the numbers come in topic 1. |
| f8 | Lowered, the broadcast satellite gives a strong signal but passes in minutes and the fixed dish loses it (row b6) | signal ∝ 1/d²; a low pass lasts minutes | Chapter 4, topic 1 (signal a hundred times weaker at ten times the distance; a low satellite passes within about ten minutes) | Chapter 4, topic 2 (a fixed dish needs a satellite that stays at one point of the sky) |  |
| f9 | The line to read at the end: 786 km, sun-synchronous, 10:30, a 10-day repeat cycle (row d1) | Sentinel-2 | Copernicus SentiWiki, S2 Mission: "sun-synchronous orbit at a mean altitude of 786 km", "10:30 (am) Mean Local Solar Time at the descending node", "10-days cycle", 143 orbits (checked 2026-12-09) | Chapter 4, opening page and topics 4 and 5 | The satellite is not named in the opening; topic 5 names it. |

All checked on 2026-12-09.

## Checks done

- Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript's own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).
- Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.
- For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).

## Production (2026-12-09)

- Output: `courses/apollo/chapters/04-orbit-types/videos/opening-en.mp4` (2:47) and `opening-he.mp4` (2:60), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; posters `opening-en-poster.jpg` and `opening-he-poster.jpg` (the three orbits to scale around the Earth (low, navigation, geostationary), each with its chip, and the question mark, no caption). The chapter page shows a language switch (English first, Hebrew second) through `videos.opening.versions` in `data/00-meta.json`; the choice is shared with the other videos of the course (`campus:course:apollo:videoLang`).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg). 5 English takes, one request each.
- Timing: `opening/timeline.en.json` and `opening/timeline.he.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch04_opening`.
- Pictures: drawn in code (`tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/../../courses/apollo/chapters/04-orbit-types/sims/00-land.js`, `tools/video/ch04_kit.js`, `tools/video/ch04_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.
