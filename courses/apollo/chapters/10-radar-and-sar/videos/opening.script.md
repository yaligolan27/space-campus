# סרטון פתיחה: איך רואים בלילה ודרך עננים? (Chapter 10 opening video)

גרסה 1 (2026-12-22) · גרסה באנגלית: 2:12 (קריינות באנגלית, כתוביות בעברית). הקריינות בעברית תוקלט בהמשך; זמני העברית בטבלאות משוערים לפי מספר המילים.

מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens with the chapter's story: a river floods at night in a storm under days of cloud; an imaging satellite sees only the cloud top (and at night not even that), yet by morning the rescue teams have a flood map taken in the dark, through the cloud, at a few metres.
- It names the answer the chapter builds: a radar satellite brings its own light, a short radio wave that crosses clouds; it recalls chapter 8 (a camera needs sun and clear skies; about two thirds of the Earth is usually under cloud), and states the twist: radar does not photograph, it measures time.
- It maps the six topics in order, one row each, says what the learner will be able to do (range from echo time, resolution from the beam, reading a SAR image), what to bring from chapters 8 and 9, and invites into topic 1.
- Every fact is the chapter's own (content/opening.html and the topic list). The meta outline speaks of "700 km"; the opening says "hundreds of kilometres", and the video follows the opening.
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| S · Title | S0, s1 | 0:01 | 0:01 | The real Earth from orbit, the title "Radar and SAR" and the question. On "night" the night falls and the cities light up; on "clouds" a cloud cover closes over them. |
| A · A flood nobody can photograph | a1 to a3 | 0:20 | 0:24 | Real fields from above with a drawn river: it leaves its banks in the rain (illustration), a deck of cloud slides over, three day cards. An imaging satellite over the cloud: a magnifier shows what it sees, the top of the cloud, and at night nothing. Next morning: the radar map of the same fields (computed), the flooded area tinted and outlined, the checks "in the dark" and "through the cloud", and a magnifier with pixels of a few metres. |
| B · A satellite with its own light | b1 to b3 | 0:28 | 0:34 | A radar satellite flies away over a night cloud deck: its pulses go down through the cloud, the echoes come back in their right order, and the real radar picture of a port stays where the beam passed (height not to scale). The same port by a camera: night and cloud take it away; the real globe, 2/3 under cloud; then a beam crosses the port and leaves the radar picture. "A picture?" is struck out: one row of the real picture is written as an echo against time, then the rows pile up to the image. |
| C · The six topics | T1, c1 to c6 | 1:01 | 1:12 | A chain of six signs from an echo on a trace to the finished picture. 1 a dish, a plane and an echo: range from the time, direction from the beam. 2 the trace over the same distances: pulses, blind zone, a far plane that turns into a ghost, then 1/R⁴ as three bars. 3 two points 1 m apart under a growing antenna, then the 15 km antenna to scale on the real port. 4 a satellite flies along its track and the real picture gets sharp. 5 a computed picture: the mountains lean to the satellite, the lake is black. 6 coloured fringes over a swelling volcano, "millimeters". |
| D · What you will be able to do; into topic 1 | T2, d1 to d3, END | 1:45 | 1:58 | Two cards (R = c·t/2; a longer antenna, a narrower beam), then the computed SAR picture with shadow, foreshortening, layover and brightness pointed at. Two cards for chapters 8 and 9 with a small moving picture for each term. A clock at 2 hours and a test sheet. The dish of topic 1 sends a pulse and gets its echo back. |

Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels. The ground is real (assets/README.md): fields in Nebraska and one port, by camera and by Sentinel-1 radar; the flood, its radar look and the mountains are computed and say so on screen.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch10_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.0 s without narration) | |
| s1 | 0:01.0 | 0:01.0 | Chapter ten: radar and SAR. How do you see at night, and through clouds? | פרק 10: מכ״ם ו-SAR. איך רואים בלילה, ודרך עננים? [פרק עשר: מַכָּם וְסָאר. איך רואים בלילה, ודרך עננים?] |
| a1 | 0:06.8 | 0:06.3 | A river overflows at night, in a storm. Heavy cloud covers the whole area, and will for days. | נהר עולה על גדותיו בלילה, בסערה. ענן כבד מכסה את כל האזור, ויכסה אותו עוד כמה ימים. [נהר עוֹלֶה על גדותיו בלילה, בסערה. ענן כבד מכסה את כל האזור, ויכסה אותו עוד כמה ימים.] |
| a2 | 0:12.8 | 0:14.8 | An imaging satellite passing overhead sees one thing: the top of the cloud. And at night, not even that. | לוויין צילום שחולף מעל רואה דבר אחד: את החלק העליון של הענן. ובלילה, אפילו לא את זה. |
| a3 | 0:19.6 | 0:23.8 | Yet by the next morning, rescue teams hold a map of the flooded area, taken in the dark and through the cloud, at a resolution of a few meters. | ובכל זאת, למחרת בבוקר יש בידי צוותי ההצלה מפה של השטח המוצף, שצולמה בחושך ודרך הענן, ברזולוציה של מטרים בודדים. |
| b1 | 0:28.3 | 0:34.2 | That map came from a radar satellite. It doesn't wait for sunlight: it brings its own light, a short radio wave that passes through clouds as if they weren't there, hits the ground and comes back. | המפה הזאת הגיעה מלוויין מכ״ם. הוא לא מחכה לשמש: הוא מביא אור משלו, גל רדיו קצר שעובר דרך העננים כאילו אינם, פוגע בקרקע וחוזר. [המפה הזאת הגיעה מלוויין מַכָּם. הוא לא מחכה לשמש: הוא מביא אור משלו, גל רדיו קָצָר שעובר דרך העננים כאילו אינם, פוגע בקרקע וחוזר.] |
| b2 | 0:39.7 | 0:46.0 | In chapter eight we saw that a camera needs sunlight and clear skies, and that about two-thirds of the Earth is usually under cloud. A sensor that brings its own light solves both at once. | בפרק 8 ראינו שמצלמה צריכה שמש ושמיים נקיים, ושבדרך כלל כשני שלישים מכדור הארץ מכוסים בעננים. חיישן שמביא אור משלו פותר את שתי הבעיות בבת אחת. [בפרק שמונה ראינו שמצלמה צריכה שמש ושמיים נקיים, ושבדרך כלל כִּשְׁנֵי שלישים מכדור הארץ מכוסים בעננים. חיישן שמביא אור משלו פותר את שתי הבעיות בבת אחת.] |
| b3 | 0:50.0 | 0:58.8 | But radar doesn't take pictures. It measures time: how long the echo took to return. This chapter builds, step by step, the road from an echo's time to an image. | אבל מכ״ם לא מצלם. הוא מודד זמן: כמה זמן לקח להד לחזור. בפרק הזה נבנה, צעד אחרי צעד, את הדרך מזמן של הד לתמונה. [אבל מַכָּם לא מצלם. הוא מודד זמן: כמה זמן לקח להד לחזור. בפרק הזה נבנה, צעד אחרי צעד, את הדרך מזמן של הד לתמונה.] |
| T1 | 1:00.3 | 1:11.1 | (0.6 s without narration) | |
| c1 | 1:00.9 | 1:11.7 | Six topics. One: the simplest radar, which says only: something is there, this far away. Range from the echo's time, and direction from the beam. | שישה נושאים. אחד: המכ״ם הפשוט ביותר, שאומר רק ״יש שם משהו, במרחק כזה״. טווח מזמן ההד, וכיוון מהאלומה. [שישה נושאים. אחד: הַמַּכָּם הפשוט ביותר, שאומר רק יש שָׁם משהו, במרחק כזה. טווח מזמן ההד, וכיוון מֵהָאֲלוּמָּה.] |
| c2 | 1:10.6 | 1:20.8 | Two: why a radar transmits in pulses, and what that costs: a blind zone up close, ghosts from far away, and an echo that fades with distance to the fourth power. | שניים: למה מכ״ם משדר בפולסים, ומה זה עולה: אזור עיוור מקרוב, ״רוחות״ מרחוק, והד שנחלש עם המרחק בחזקה רביעית. [שניים: למה מַכָּם משדר בְּפּוּלְסִים, ומה זה עוֹלֶה: אזור עיוור מקרוב, רוחות מרחוק, והד שנחלש עם המרחק בְּחֶזְקָה רביעית.] |
| c3 | 1:20.7 | 1:30.2 | Three: resolution. To image one meter from hundreds of kilometers up, you'd need an antenna fifteen kilometers long. | שלושה: רזולוציה. כדי לצלם מטר אחד מגובה של מאות קילומטרים, צריך אנטנה באורך 15 קילומטרים. [שלושה: רזולוציה. כדי לצלם מטר אחד מִגּוֹבַהּ של מאות קילומטרים, צריך אנטנה באורך חמישה עשר קילומטרים.] |
| c4 | 1:28.0 | 1:38.3 | Four: how SAR satellites build such an antenna from their own motion. | ארבעה: איך לווייני SAR בונים אנטנה כזאת מהתנועה שלהם. [ארבעה: איך לווייני סָאר בונים אנטנה כזאת מהתנועה שלהם.] |
| c5 | 1:32.0 | 1:43.1 | Five: reading the strange image that results, where mountains lean toward the satellite and calm water looks black. | חמישה: לקרוא את התמונה המוזרה שמתקבלת, שבה הרים נוטים אל הלוויין ומים שקטים נראים שחורים. [חמישה: לקרוא את התמונה המוזרה שמתקבלת, שבה הרים נוטים אֶל הלוויין ומים שקטים נראים שחורים.] |
| c6 | 1:38.4 | 1:50.7 | And six: what more the returning wave can tell, down to ground movements of millimeters. | ושישה: מה עוד מספר הגל שחוזר, עד תזוזות של מילימטרים בקרקע. |
| T2 | 1:44.1 | 1:56.9 | (0.6 s without narration) | |
| d1 | 1:44.7 | 1:57.5 | By the end, you'll calculate range from an echo's time and resolution from the beam, and read a SAR image: shadow, foreshortening, layover and brightness. | בסוף הפרק תחשבו מרחק מזמן ההד ורזולוציה מהאלומה, ותפענחו תמונת SAR: צל, קיצור חזיתי, הטלה ובהירות. [בסוף הפרק תחשבו מרחק מזמן ההד ורזולוציה מֵהָאֲלוּמָּה, ותפענחו תמונת סָאר: צל, קיצור חזיתי, הֲטָלָה ובהירות.] |
| d2 | 1:54.5 | 2:05.6 | You'll need wavelength and active sensors from chapter eight, and bandwidth, correlation and phase from chapter nine. Each gets a one-line reminder. | תצטרכו אורך גל וחיישן אקטיבי מפרק 8, ורוחב סרט, קורלציה ופאזה מפרק 9. כל מושג מהם יקבל כאן שורת תזכורת. [תצטרכו אורך גל וחיישן אקטיבי מפרק שמונה, ורוחב סרט, קורלציה וּפָאזָה מפרק תשע. כל מושג מהם יקבל כאן שורת תזכורת.] |
| d3 | 2:02.6 | 2:15.5 | About two hours of reading and demos, plus practice tests. Let's start with the simplest radar of all: an echo. | כשעתיים של טקסט והדגמות, ועוד מבחני תרגול. נתחיל במכ״ם הפשוט ביותר: הד. [כשעתיים של טקסט והדגמות, ועוד מבחני תרגול. נתחיל בְּמַכָּם הפשוט ביותר: הד.] |
| END | 2:11.4 | 2:23.3 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | A river floods at night in a storm; heavy cloud covers the area for days; an imaging satellite sees only the top of the cloud, and nothing at night (rows a1, a2) | the chapter's scenario | Chapter 10, opening |  | No place, agency or product is named; the chapter does not name one either. |
| f2 | By the next morning the rescue teams have a flood map taken in the dark and through the cloud, at a resolution of a few metres (row a3) | a few metres | Chapter 10, opening | Sentinel-1 IW: 5 × 20 m (fact log f29) |  |
| f3 | A radar satellite brings its own light: a short radio wave that crosses clouds, hits the ground and returns (row b1) | centimetre waves | Chapter 10, opening; topic 1 | Fact log f3 |  |
| f4 | A camera needs sun and clear skies; about two thirds of the Earth is usually under cloud (row b2) | about two thirds | Chapter 10, opening (citing chapter 8) |  |  |
| f5 | Radar measures time, not a picture (row b3) |  | Chapter 10, opening |  |  |
| f6 | The six topics in order (rows c1 to c6): range and direction; pulses with blind zone, ghosts and R⁴; resolution and the 15 km antenna; SAR from motion; reading the image; polarization and phase (millimetres) | 15 km; R⁴; millimetres | Chapter 10, opening (topic list) and topics 1 to 6 | Fact log f25 (15 km) | The opening says "from hundreds of kilometres"; the meta outline's "700 km" is not used. |
| f7 | Skills and prerequisites (rows d1, d2): the brief's skills; chapter 8 wavelength and active sensor, chapter 9 bandwidth, correlation and phase, each with a one-line reminder |  | Chapter 10, opening ("מה תדע לעשות", "מה צריך לדעת לפני") |  |  |
| f8 | About two hours of text and demos, plus practice tests (row d3) | about 2 hours | Chapter 10, opening ("כמה זמן") |  |  |

All checked on 2026-12-22.

## Checks done

- Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.
- Both languages pass build_timeline.py --estimate under 5:00 (English 2:48, Hebrew 2:24 by word count; 273 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.
- For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).

## Production (2026-12-22)

- Output: `courses/apollo/chapters/10-radar-and-sar/videos/opening-en.mp4` (2:12), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `opening-en-poster.jpg` (a dark night over a deck of cloud: a radar satellite on the upper left, its flat antenna under it, sends a blue beam to the right and down through the cloud; blue wave fronts go down, orange ones come back, and where the beam has passed a bright radar picture of a real port shows through the cloud, with the words "radar satellite", "its own light" and "through the cloud", no caption). The chapter page shows it through `videos.opening.versions` in `data/00-meta.json` (one version for now, so no language switch; the Hebrew version is added there when it is recorded).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: not recorded yet (the `say` text, with niqqud on the words in `MARKED`, is ready). One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.
- Timing: `opening/timeline.en.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch10_opening`; `opening/timeline.he.json` is still an estimate from word counts.
- Pictures: drawn in code (`tools/video/vendor/three.min.js`, `tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/hq.js`, `tools/video/space3d.js`, `tools/video/ch10_kit.js`, `tools/video/ch10_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).
