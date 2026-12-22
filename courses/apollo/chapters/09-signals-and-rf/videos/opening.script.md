# סרטון פתיחה: איך תמונה מהחלל מגיעה למסך? (Chapter 9 opening video)

גרסה 1 (2026-12-22) · גרסה באנגלית: 1:57 (קריינות באנגלית, כתוביות בעברית). הקריינות בעברית תוקלט בהמשך; זמני העברית בטבלאות משוערים לפי מספר המילים.

מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens with the two stories the chapter opens with: a GPS signal that reaches a phone as about a tenth of a millionth of a billionth of a watt, tens of times weaker than the noise the warm receiver makes by itself, yet found within seconds and timed to a few tens of billionths of a second; and an imaging satellite such as Sentinel-2 that sends images to a ground station at hundreds of megabits a second in the few minutes it is above the horizon.
- It follows one pixel along the whole path (light, voltage, number, bits, tiny changes in a radio wave, and all the way back), and names the guiding question: how do you turn information into a radio wave, and back?
- It maps the six topics in order, says what the learner will be able to do (explain both stories, compute a signal-to-noise ratio in decibels, read a spectrum, compare AM, FM and PSK) and which later chapters lean on this one (radar, navigation, the ground station), what it rests on and how long it takes, and invites into topic 1: what moves inside a cable when a signal goes through it?
- Every number is the chapter's own (content/opening.html). The meta outline's "weakened trillions of times" is not in the chapter and is not used.
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| Title | S0 | 0:00 | 0:00 | A navigation satellite with the whole Earth beyond it, at the true size it has from 20,200 km; over them the kicker "Chapter 9 · Signals and RF communication" and the question "How does a picture from space reach the screen?". No title card: the story runs on. |
| S · The hook: a signal weaker than the noise | s1, a1 to a3 | 0:01 | 0:01 | The height line from the satellite to the point under it, "about 20,000 km". At dusk the wave spreads and thins on its way to a phone, and what is left of it is written out zero by zero: 0.0000000000000001 watt. On an oscilloscope the signal, then the view has to widen by more than ten to hold the noise that comes on top of it (true ratio, 18.5 dB); the warm receiver under a magnifier; two bars to scale, "tens of times stronger". The correlation with the real 1,023-chip code, added up period after period, until one peak stands out of the noise "within seconds"; the peak close up, timed to "a few tens of billionths of a second". |
| A · The second story: an image comes down | T1, b1 to b4 | 0:25 | 0:33 | An imaging satellite over the real Earth, "Sentinel-2". From the ground: a dish follows it along its arc across the sky, "a few minutes", and a wave with ones and zeros runs down, "hundreds of megabits a second" (not to scale). Then a real satellite picture down to one pixel, which travels through five cards, all with its true value 164: light, voltage, number, bits, radio wave; at the station the same row is played back from the wave to the pixel in its place in the picture. |
| B · The question and the map of the six topics | T2, c1 to c5 | 0:48 | 1:01 | The satellite, the dish and the wave between them, large, and the guiding question. Six numbered signs. Then each topic with its own picture: electrons in an open cable with charge, field, voltage and current; a wave that turns into samples and numbers; noisy bits, two of them read wrong; a recording and its spectrum, cleaned by a filter; a code that slides along a noisy signal until the sum jumps; an antenna and the wave that carries bits. |
| C · What we will be able to do, what it takes, where we start | T3, d1 to d5, END | 1:16 | 1:34 | The two stories again with check marks; cards of chapters 10 radar, 11 navigation and 13 the ground station. Three skills: the signal climbs a ladder of decibels, a spectrum with one line over the noise, the same bits in AM, FM and PSK. What you need: a school sum on squared paper; from chapter 8 a wave with frequency, wavelength and the speed of light; the six zeros of a million counted to 60 dB. Two deep-dive boxes, Fourier and correlation, "only if you want"; a time bar, about 2 hours of study and 1 hour of practice. Last: a closed cable with a question mark opens, a signal runs through it, "What moves inside a cable?". |

Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); the names RF, AM, FM, PSK and Sentinel-2 and the symbols f, λ and c stay in Latin letters in both, as in the chapter; a unit is a word in Hebrew ('dB' / 'דציבל', 'watt' / 'וואט'). Layouts that follow reading order are mirrored with X(): words beside a picture, the topic signs and their numbers, cards, the sides of the decibel ladder and the time bar. Diagrams are not mirrored: a signal runs from the satellite on the left to the receiver on the right, time and frequency run to the right, and the pixel's path runs left to right on the way out and right to left on the way back in both versions. Every trace, spectrum, correlation and wrong bit is computed (tools/video/ch09_kit.js, K9) with the models of the chapter's simulations. No lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written or the arrow is drawn.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch09_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| s1 | 0:01.2 | 0:01.2 | A GPS satellite is about twenty thousand kilometers above your head. | לוויין GPS נמצא כ-20,000 ק״מ מעל הראש שלך. [לוויין ג׳י פי אס נמצא כעשרים אלף קילומטר מעל הראש שלך.] |
| a1 | 0:05.7 | 0:07.2 | By the time its signal reaches your phone, about a tenth of a millionth of a billionth of a watt is left. | כשהאות שלו מגיע לטלפון, נשארת ממנו בערך עשירית של מיליונית של מיליארדית וואט. [כשהאות שלו מגיע לטלפון, נשארת ממנו בְּעֵרֶךְ עשירית של מיליונית של מיליארדית וואט.] |
| a2 | 0:11.0 | 0:13.9 | So little that the noise the phone's receiver makes by itself, just because it's warm, is tens of times stronger. | כל כך מעט, שהרעש שהמקלט של הטלפון מייצר בעצמו, רק מפני שהוא חם, חזק מהאות פי עשרות. [כל כך מעט, שהרעש שֶׁהַמַּקְלֵט של הטלפון מייצר בעצמו, רק מפני שהוא חַם, חזק מהאות פי עשרות.] |
| a3 | 0:17.3 | 0:22.4 | And yet the phone finds the signal within seconds, and times its arrival to a few tens of billionths of a second. | ובכל זאת הטלפון מוצא את האות בתוך שניות, ומודד את זמן ההגעה שלו בדיוק של כמה עשרות מיליארדיות שנייה. |
| T1 | 0:24.2 | 0:32.4 | (0.6 s without narration) | |
| b1 | 0:24.8 | 0:33.0 | At the same moment, an imaging satellite like Sentinel-2 passes over a ground station. | באותו רגע, לוויין צילום כמו Sentinel-2 חולף מעל תחנת קרקע. [באותו רגע, לוויין צילום כמו סֶנְטִינֶל שתיים חולף מעל תחנת קרקע.] |
| b2 | 0:30.1 | 0:38.7 | In the few minutes it's above the horizon, it pours images down to it at hundreds of megabits a second. | ובדקות הספורות שבהן הוא מעל האופק, הוא שופך אליה תמונות בקצב של מאות מגה-ביט בשנייה. [ובדקות הספורות שבהן הוא מעל הָאוֹפֶק, הוא שופך אליה תמונות בקצב של מאות מֶגָה-ביט בשנייה.] |
| b3 | 0:35.9 | 0:46.3 | Every pixel was once an amount of light on a sensor. It became a voltage, a number, a string of bits, and tiny changes in a radio wave. | כל פיקסל בתמונות היה פעם כמות אור על חיישן. הוא הפך למתח, למספר, לרצף ביטים ולשינויים זעירים בגל רדיו. [כל פיקסל בתמונות היה פעם כמות אור על חיישן. הוא הפך לְמֶתַח, לְמִסְפָּר, לְרֶצֶף ביטים ולשינויים זעירים בגל רדיו.] |
| b4 | 0:44.2 | 0:55.8 | And at the station, it went all the way back. | ובתחנה, הוא עבר את כל הדרך בחזרה. |
| T2 | 0:47.3 | 1:00.1 | (0.6 s without narration) | |
| c1 | 0:47.9 | 1:00.7 | This chapter is the language of that path. One question runs through it: how do you turn information into a radio wave, and back? | הפרק הזה הוא השפה של הדרך הזו. ושאלה אחת עוברת בו: איך הופכים מידע לגל רדיו, ובחזרה? |
| c2 | 0:55.7 | 1:09.8 | Six topics. First, what flows in a cable: charge, field, voltage and current. | שישה נושאים. קודם, מה זורם בכבל: מטען, שדה, מתח וזרם. [שישה נושאים. קודם, מה זורם בְּכֶבֶל: מִטְעָן, שָׂדֶה, מֶתַח וְזֶרֶם.] |
| c3 | 1:02.2 | 1:15.0 | Then how a continuous signal becomes numbers, and what noise does to them. | אחר כך, איך אות רציף הופך למספרים, ומה הרעש עושה להם. [אחר כך, איך אות רָצִיף הופך לְמִסְפָּרִים, ומה הרעש עושה להם.] |
| c4 | 1:06.2 | 1:20.8 | How to look at a signal as a set of frequencies, to clean it. | איך מסתכלים על אות כעל אוסף של תדרים, כדי לנקות אותו. [איך מסתכלים על אות כעל אוסף של תְּדָרִים, כדי לנקות אותו.] |
| c5 | 1:09.6 | 1:26.5 | How to find a known signal that's weaker than the noise. And how to put bits on a radio wave. | איך מוצאים אות מוכר שחלש מהרעש. ואיך שמים ביטים על גל רדיו. |
| T3 | 1:15.2 | 1:33.2 | (0.6 s without narration) | |
| d1 | 1:15.8 | 1:33.8 | By the end we'll be able to explain both stories. And the chapters on radar, navigation and the ground station will lean on what we learn here. | בסוף הפרק נדע להסביר את שני הסיפורים. ופרקי המכ״ם, הניווט ותחנת הקרקע יישענו על מה שנלמד כאן. [בסוף הפרק נדע להסביר את שני הסיפורים. ופרקי הַמַּכָּ״ם, הניווט ותחנת הקרקע יִשָּׁעֲנוּ על מה שנלמד כאן.] |
| d2 | 1:23.7 | 1:42.3 | We'll compute a signal-to-noise ratio in decibels, read a spectrum, and compare AM, FM and PSK. | נחשב יחס אות לרעש בדציבלים, נקרא ספקטרום, ונשווה בין AM, FM ו-PSK. [נחשב יחס אות לרעש בְּדֶצִיבֶּלִים, נקרא סְפֶּקְטְרוּם, ונשווה בין אֵיי אֶם, אֶף אֶם וּפִּי אֶס קֵיי.] |
| d3 | 1:30.6 | 1:50.4 | What you need: school math, and from chapter eight, wave, frequency, wavelength and the speed of light. No logarithms: decibels are counted in zeros. | מה צריך: חשבון של בית ספר, ומפרק 8: גל, תדירות, אורך גל ומהירות האור. לוגריתמים לא צריך: את הדציבלים סופרים באפסים. [מה צריך: חשבון של בית ספר, ומפרק שמונה: גל, תדירות, אורך גל ומהירות האור. לוֹגָרִיתְמִים לא צריך: את הַדֶּצִיבֶּלִים סופרים באפסים.] |
| d4 | 1:40.8 | 2:00.8 | The math of Fourier and of correlation waits in deep-dive boxes, and you can skip it. It takes about two hours, plus about an hour of practice quizzes. | המתמטיקה של פורייה ושל הקורלציה מחכה בתיבות העמקה, ואפשר לדלג עליה. זה כשעתיים, ועוד כשעה למבחני התרגול. [המתמטיקה של פוּרְיֵיה ושל הַקּוֹרֶלַצְיָה מחכה בְּתֵיבוֹת הַעֲמָקָה, ואפשר לדלג עליה. זה כשעתיים, ועוד כשעה למבחני התרגול.] |
| d5 | 1:49.7 | 2:09.3 | We start with a simple question: what moves inside a cable when a signal goes through it? | מתחילים בשאלה פשוטה: מה זז בתוך כבל כשעובר בו אות? [מתחילים בשאלה פשוטה: מה זָז בתוך כֶּבֶל כשעובר בו אות?] |
| END | 1:56.1 | 2:16.2 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | A GPS satellite is about 20,000 km overhead (row s1) | about 20,000 km | Chapter 9, content/opening.html, first paragraph | Topic 5 uses 20,200 km |  |
| f2 | About a tenth of a millionth of a billionth of a watt of its signal is left at the phone (row a1) | about 10⁻¹⁶ W | Chapter 9, opening, same paragraph | Fact log f33 (−158.5 dBW, about 1.4 × 10⁻¹⁶ W) | Replaces the meta outline's "weakened trillions of times", which is not in the chapter. |
| f3 | The noise the phone's receiver makes by itself, only because it is warm, is tens of times stronger than the signal (row a2) | tens of times | Chapter 9, opening, same paragraph | Fact log f34 (17 to 19 dB under the noise in 2 MHz) |  |
| f4 | The phone finds the signal within seconds and measures its arrival time to a few tens of billionths of a second (row a3) | seconds; tens of ns | Chapter 9, opening, same paragraph |  |  |
| f5 | An imaging satellite such as Sentinel-2 passes over a ground station and, in the few minutes it is above the horizon, sends images at hundreds of megabits a second (rows b1, b2) | hundreds of Mb/s (560 Mb/s) | Chapter 9, opening, second paragraph | Fact log f46; source s18 (ESA) | Sentinel-2 is a public civilian mission named in the chapter. |
| f6 | Every pixel was an amount of light on a sensor, then a voltage, a number, a string of bits and tiny changes in a radio wave, and at the station went all the way back (rows b3, b4) | statement | Chapter 9, opening, same paragraph |  |  |
| f7 | The guiding question; the six topics in order (rows c1 to c5) | the chapter's question and topic list | Chapter 9, opening, third paragraph and "הנושאים"; data/00-meta.json |  |  |
| f8 | The radar, navigation and ground station chapters lean on this one; the goals (rows d1, d2) | statement | Chapter 9, opening, third paragraph and "מה תדע לעשות בסוף הפרק" | course-design.md (chapters 10, 11, 13) |  |
| f9 | Prerequisites: school math and, from chapter 8, wave, frequency, wavelength and the speed of light; no logarithms, decibels as counting zeros; Fourier and correlation math in deep-dive boxes (rows d3, d4) | statement | Chapter 9, opening, "מה צריך לדעת לפני" |  |  |
| f10 | About two hours of study, plus about half an hour for the six topic practice quizzes and half an hour for the summary practice test (row d4: "about an hour of practice quizzes") | 2 h + 0.5 h + 0.5 h | Chapter 9, opening, "כמה זמן" |  |  |
| f11 | Topic 1 starts with "what moves inside a cable when a signal goes through it?" (row d5) | statement | Chapter 9, data/00-meta.json (topic 1 guiding question) and content/topic-01.html |  |  |

All checked on 2026-12-22.

## Checks done

- Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.
- Both languages pass build_timeline.py --estimate under 5:00 (English 2:40, Hebrew 2:17 by word count); every row has the same number of cue words in both languages, in the same order.
- For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).

## Production (2026-12-22)

- Output: `courses/apollo/chapters/09-signals-and-rf/videos/opening-en.mp4` (1:57), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `opening-en-poster.jpg` (an imaging satellite at the upper left and a large ground dish at the right under an evening sky, joined by a radio wave that carries ones and zeros, over the question "How do you turn information into a radio wave, and back?", no caption). The chapter page shows it through `videos.opening.versions` in `data/00-meta.json` (one version for now, so no language switch; the Hebrew version is added there when it is recorded).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: not recorded yet (the `say` text, with niqqud on the words in `MARKED`, is ready). One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.
- Timing: `opening/timeline.en.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch09_opening`; `opening/timeline.he.json` is still an estimate from word counts.
- Pictures: drawn in code (`tools/video/vendor/three.min.js`, `tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/hq.js`, `tools/video/space3d.js`, `tools/video/ch09_kit.js`, `tools/video/ch09_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).
