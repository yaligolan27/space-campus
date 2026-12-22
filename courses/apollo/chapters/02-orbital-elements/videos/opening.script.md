# סרטון פתיחה: שישה מספרים (Chapter 2, opening video)

גרסה 1 (2026-12-09) · שתי גרסאות: אנגלית 2:56 (קריינות באנגלית, כתוביות בעברית) ועברית 3:09 (קריינות וכתוביות בעברית)

מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens chapter 2 before the learner has read anything: a hook and a promise, not a summary. It shows one line of six numbers from a real file (the weather satellite NOAA 14), says what a trained reader sees in it, and asks the guiding question of the chapter: how do you describe a whole orbit in six numbers?
- It then walks the road of the chapter as questions only, with no answers: from the circle of chapter 1 to a satellite that moves a little too fast; how the satellite moves along its orbit (Kepler, and a riddle about two orbits of the same length); how the orbit lies in space around a turning Earth; and how a real file is read and why a forecast ages. It ends with the promise that every number in the line becomes a picture, and with the first question of topic 1.
- Every number is from the chapter text or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s², the station at 420 km). The fact log below has the sources.
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| A · A line of six numbers | S0, s1, a1 to a5 | 0:01 | 0:01 | Dark sky. One line of monospaced digits types itself in the middle of the screen, left to right: 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747, with a small tag "NOAA 14 · weather satellite". Six thin brackets count the groups. Under the line a faint orbit around a small Earth is rebuilt five times, one feature per cue: it grows and shrinks (how big), flattens and rounds (how round), tilts (how tilted), swings around the Earth's axis (where it faces), and a gold dot appears on it (where the satellite was). Then the line multiplies into a scrolling wall of such lines, with three small icons (an active satellite, a dead one, fragments) and the counter "tens of thousands of objects". The wall folds back into the one line, and the question is set under it as the title card (the poster). |
| B · From the circle to the first question | T1, b1 to b7 | 0:39 | 0:43 | The Earth on the right with the circular orbit of chapter 1 (not to scale) and a gold satellite going around. One readout "height 420 km" feeds two more: "7.66 km/s" and "one lap ≈ 1.5 h". The circle gets a "exactly this speed, exactly this direction" tag and a slightly wobbly real orbit is drawn over it. A short orange flame behind the satellite: "a little too fast?". Three ghost answers appear as dashed sketches with question marks: a higher circle, an outward spiral, and an empty frame with "?". None is confirmed. Two empty slots light up in the six-slot strip at the bottom: "size", "shape". |
| C · How it moves: Kepler, and a riddle | T2, c1 to c5 | 1:18 | 1:26 | A satellite on a faint closed curve with three question chips: "fast where?", "slow where?", "how long is a lap?". A date card "Johannes Kepler · 1609, 1619" and a small Sun with planets on their orbits; the planets dissolve into one satellite around the Earth, same curve. Then the riddle: a circle and a long narrow ellipse of the same end-to-end length, drawn one above the other with a double arrow "same length"; two gold satellites wait at the start marks, a stopwatch at 0, and "who is first?". They do not start. |
| D · Off the page, into space | T3, d1 to d5 | 1:48 | 1:57 | The flat drawing becomes a sheet of paper that lifts off the table and turns into a tilted ring around a 3D Earth that rotates (meridians moving). Two more slots light: "tilt", "direction". A few stars and a ground marker: an arrow to the stars with "?" and an arrow to the ground with "?". The ellipse turns inside its plane and a gold dot runs on it: the last two slots light, "where the ellipse points", "where the satellite is". All six slots pulse: 2 + 2 + 2 = 6. |
| E · The file, the promise, the invitation | T4, e1 to e5, END | 2:16 | 2:27 | A two-line file card (a TLE, shown only as a card with the first line dimmed) opens, and a highlight walks along the second line number by number. A calendar leaf flips to "tomorrow" and a predicted dot on an orbit drifts away from a faded real one. Then: the capstone card "your turn: an identity card for another orbit"; three small "what you need" chips (chapter 1, school arithmetic, angles in degrees) and "few formulas". The opening line returns, each group of digits linked to a small picture placeholder. Last, the first question of topic 1 on a card, with the circular orbit and the orange push arrow waiting. |

Hebrew only: every word on screen is in Hebrew, except the digits of the line, the name NOAA 14 and the letters a, e, i, Ω, ω, ν, M on the six slots. Layouts that follow reading order are mirrored (the picture on the right and the readouts and cards on its left, the six-slot strip filled from right to left, the title card right-aligned). The line of digits itself, the orbits, the Earth and the 3D scene are not mirrored: the digits run left to right, and east stays to the right.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch02_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| s1 | 0:01.2 | 0:01.2 | Here's one line, from a file describing a weather satellite. | הנה שורה אחת, מתוך קובץ שמתאר לוויין מזג אוויר. |
| a1 | 0:04.7 | 0:04.9 | Six numbers, without one word of explanation. | שישה מספרים, בלי מילה אחת של הסבר. |
| a1b | 0:07.9 | 0:08.4 | To an untrained eye, it's just a row of digits. | בעין לא מאומנת, זו סתם שורה של ספרות. [בעין לא מאומנת, זו סתם שורה של סְפָרוֹת.] |
| a2 | 0:10.6 | 0:11.4 | Whoever can read them sees a whole orbit: how big it is, how round, how tilted, which way it faces in space, and where the satellite was when the line was written. | מי שיודע לקרוא אותם רואה מסלול שלם: כמה הוא גדול, כמה הוא עגול, איך הוא נטוי, לאן הוא פונה בחלל, ואיפה היה הלוויין ברגע שהשורה נכתבה. [מי שיודע לקרוא אותם רואה מסלול שָׁלֵם: כמה הוא גדול, כמה הוא עגול, איך הוא נטוי, לאן הוא פּוֹנֶה בחלל, ואיפה היה הלוויין ברגע שהשורה נכתבה.] |
| a3 | 0:20.0 | 0:22.5 | Lines like this are published every day, for tens of thousands of objects orbiting the Earth: active satellites, dead satellites, and debris. | שורות כאלה מתפרסמות כל יום, לעשרות אלפי עצמים שמקיפים את כדור הארץ: לוויינים פעילים, לוויינים שסיימו את חייהם, ושברים. [שורות כאלה מתפרסמות כל יום, לעשרות אלפי עֲצָמִים שמקיפים את כדור הארץ: לוויינים פעילים, לוויינים שסיימו את חייהם, ושברים.] |
| a4 | 0:28.1 | 0:31.8 | Every tracking program starts from them, and this is the language professionals use to describe an orbit. | כל תוכנת מעקב מתחילה מהן, וזו השפה שבה מתארים מסלול בשיחה מקצועית. [כל תּוֹכְנַת מעקב מתחילה מהן, וזו השפה שֶׁבָּהּ מתארים מסלול בשיחה מקצועית.] |
| a5 | 0:33.5 | 0:37.7 | So how do you describe a whole orbit in six numbers? | אז איך מתארים מסלול שלם בשישה מספרים? [אז איך מתארים מסלול שָׁלֵם בשישה מספרים?] |
| T1 | 0:38.0 | 0:42.3 | (0.6 s without narration) | |
| b1 | 0:38.6 | 0:42.9 | Last chapter, we reached the simplest orbit: a circle. | בפרק הקודם הגענו למסלול הפשוט ביותר: מעגל. |
| b2 | 0:42.4 | 0:47.3 | One number, the height, determined everything: the speed, and the time of one lap. | מספר אחד, הגובה, קבע בו הכול: את המהירות, ואת הזמן של הקפה אחת. [מספר אחד, הגובה, קָבַע בו הכול: את המהירות, ואת הזמן של הַקָּפָה אחת.] |
| b3 | 0:47.8 | 0:53.6 | At four hundred twenty kilometers, for example: seven point six six kilometers per second, and a lap in about an hour and a half. | בגובה 420 ק״מ, למשל: 7.66 ק״מ בשנייה, והקפה בכשעה וחצי. [בגובה ארבע מאות ועשרים קילומטר, למשל: שבע נקודה שישים ושש קילומטר בשנייה, וְהַקָּפָה בכשעה וחצי.] |
| b4 | 0:55.9 | 1:01.6 | But a circle needs an exact speed, in an exact direction. A real orbit is never a perfect circle. | אבל מעגל דורש מהירות מדויקת, בכיוון מדויק. מסלול אמיתי אף פעם אינו מעגל מושלם. |
| b5 | 1:02.2 | 1:08.3 | So what happens to a satellite moving a little too fast? | אז מה קורה ללוויין שנע קצת מהר מדי? [אז מה קורה ללוויין שנע קצת מהר מִדַּי?] |
| b6 | 1:05.4 | 1:11.4 | Does it move to a higher circle? Spiral away? Or something else? | הוא עובר למעגל גבוה יותר? מתרחק בספירלה? או משהו אחר? [הוא עובר למעגל גבוה יותר? מתרחק בִּסְפִּירָלָה? או משהו אַחֵר?] |
| b7 | 1:10.1 | 1:16.8 | That's the chapter's first question. Its answer gives us two numbers: one for the orbit's size, and one for its shape. | זו השאלה הראשונה של הפרק. מהתשובה נקבל שני מספרים: אחד לגודל של המסלול, ואחד לצורה שלו. |
| T2 | 1:17.3 | 1:25.4 | (0.6 s without narration) | |
| c1 | 1:17.9 | 1:26.0 | Then we'll ask how the satellite moves along its orbit: where it's fast, where it's slow, and how long a lap takes. | אחר כך נשאל איך הלוויין נע לאורך המסלול: איפה הוא מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה. [אחר כך נשאל איך הלוויין נע לאורך המסלול: איפה הוא מהיר, איפה הוא איטי, וכמה זמן נמשכת הַקָּפָה.] |
| c2 | 1:24.7 | 1:33.3 | The answers were found by Johannes Kepler, more than four hundred years ago. | את התשובות מצא יוהנס קפלר, לפני יותר מ-400 שנה. [את התשובות מצא יוֹהָנֶס קֶפְּלֶר, לפני יותר מארבע מאות שנה.] |
| c3 | 1:29.0 | 1:37.1 | He studied planets, not satellites. But exactly the same laws describe every satellite that orbits the Earth. | הוא חקר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ. [הוא חָקַר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ.] |
| c4 | 1:36.2 | 1:44.3 | Along the way, a riddle. Two orbits of the same length, end to end: one round, one long and narrow. | ובדרך נפגוש חידה. שני מסלולים באותו אורך מקצה לקצה: אחד עגול, ואחד מוארך וצר. |
| c5 | 1:43.0 | 1:52.0 | Two satellites set off together. Which one finishes its lap first? | שני לוויינים יוצאים יחד. מי מהם ישלים הקפה ראשון? [שני לוויינים יוצאים יחד. מי מהם ישלים הַקָּפָה ראשון?] |
| T3 | 1:47.9 | 1:56.8 | (0.6 s without narration) | |
| d1 | 1:48.5 | 1:57.4 | Then we'll leave the page. An orbit isn't drawn on paper: it lies in space, around a turning ball. | ואז נצא מהדף. מסלול לא מצויר על נייר: הוא מונח במרחב, סביב כדור שמסתובב. |
| d2 | 1:54.7 | 2:04.4 | Two more numbers will say how its plane is tilted, and which way it faces. | שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פונה. [שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פּוֹנֶה.] |
| d3 | 1:59.0 | 2:08.7 | And we'll find out why this direction is measured against the stars, not the ground. | ונגלה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע. [וּנְגַלֶּה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע.] |
| d4 | 2:03.4 | 2:14.0 | And two last numbers will say where the orbit points within its plane, and where the satellite is. | ושני מספרים אחרונים יגידו לאן המסלול פונה בתוך המישור, ואיפה עליו נמצא הלוויין. [ושני מספרים אחרונים יגידו לאן המסלול פּוֹנֶה בתוך המישור, ואיפה עליו נמצא הלוויין.] |
| d5 | 2:09.2 | 2:20.0 | Two for size and shape, two for the plane, two for position. Together: six. | שניים לגודל ולצורה, שניים למישור, שניים למקום. יחד: שישה. |
| T4 | 2:15.5 | 2:26.5 | (0.6 s without narration) | |
| e1 | 2:16.1 | 2:27.1 | Finally, we'll open a real file, the kind published every day, and read it number by number. | בסוף נפתח קובץ אמיתי, כזה שמתפרסם כל יום, ונקרא אותו מספר אחרי מספר. |
| e2 | 2:21.9 | 2:32.8 | We'll see how to compute where the satellite will be tomorrow, and why that prediction goes out of date. | נראה איך מחשבים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת. [נִרְאֶה איך מְחַשְּׁבִים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת.] |
| e2b | 2:27.1 | 2:38.5 | And in the final exercise you'll get another satellite's line, and write its identity card: its orbit, from the numbers alone. | ובתרגיל המסכם תקבלו שורה של לוויין אחר, ותכתבו לו תעודת זהות: המסלול שלו, מהמספרים בלבד. [ובתרגיל המסכם תקבלו שורה של לוויין אַחֵר, ותכתבו לו תעודת זהות: המסלול שלו, מהמספרים בלבד.] |
| e3 | 2:34.6 | 2:46.0 | All you need is the previous chapter, school math, and angles in degrees. | כל מה שצריך זה הפרק הקודם, חשבון של בית ספר, וזוויות במעלות. |
| e3b | 2:39.1 | 2:50.9 | There are a few formulas, but you can understand it all without them. | יש בפרק מעט נוסחאות, ואפשר להבין את כולו גם בלעדיהן. |
| e4 | 2:42.7 | 2:55.3 | By the end of the chapter, you'll return to this line, and each number will become a picture. | בסוף הפרק תחזרו אל השורה הזאת, וכל מספר בה יהפוך לתמונה. |
| e5 | 2:48.1 | 3:00.9 | We start with the first question: what happens when the speed isn't exactly the circular speed? | מתחילים מהשאלה הראשונה: מה קורה כשהמהירות אינה בדיוק המהירות המעגלית? |
| END | 2:54.7 | 3:08.3 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | The line is one line of a real file that describes a weather satellite (rows s1, a1) | 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747: line 2 of the TLE of NOAA 14, epoch 97320.90946019 | CelesTrak, "NORAD Two-Line Element Set Format" (the example of the documentation) | Chapter 2, opening and topic 5; chapter fact log f38 | The name NOAA 14 is on screen only. |
| f2 | Such lines are published every day for tens of thousands of objects: active satellites, satellites that ended their life, and fragments (row a3) | tens of thousands | Chapter 2, topic 5 and opening (the public catalogue, distributed by CelesTrak) | CelesTrak, "A New Way to Obtain GP Data": catalogue numbers passed 69,999 in July 2026 (chapter fact log f45) | The chapter also lists rocket stages; left out for length. |
| f3 | In the circle of chapter 1 one number, the height, set everything; at 420 km: 7.66 km/s and a lap in about an hour and a half (rows b2, b3) | 7.661 km/s; 92.8 min | Computed: v = √(μ/r), T = 2π√(r³/μ), r = 6,371 + 420 = 6,791 km, μ = 398,600.4418 km³/s² | Chapter fact log f1, f13 (the station: 7.67 km/s, 92.9 min) |  |
| f4 | Kepler found the answers more than 400 years ago (row c2) | 1609 (first and second law), 1619 (third law): 417 and 407 years before 2026 | NASA Science, "Orbits and Kepler's Laws" | Chapter 2, opening ("לפני יותר מארבע מאות שנה"); chapter fact log f22 |  |
| f5 | He studied planets, not satellites, and the same laws describe any satellite around the Earth (row c3) | Newton, 1687: the three laws follow from gravity | Chapter 2, topic 2 | Chapter fact log f24 |  |
| f6 | The riddle: two orbits of the same length end to end, one round and one elongated; which satellite completes a lap first? (rows c4, c5) | Not answered in the video. The answer of topic 2: together, the period depends on the semi-major axis only | Chapter 2, topic 2 (sim t2-same-a) | Chapter fact log f27 | On screen the two orbits must have exactly the same major axis. |
| f7 | Six numbers: two for size and shape, two for the plane, two for the place (row d5) | a and e; i and Ω; ω and ν | Chapter 2, topic 4 and the chapter summary |  |  |
| f8 | What is needed: the previous chapter, school arithmetic and angles in degrees; the chapter has few formulas and can be understood without them (rows e3, e3b) |  | Chapter 2, opening ("מה צריך לדעת לפני") |  |  |
| f9 | In the final exercise the learner gets a line of another satellite and writes an identity card for its orbit (row e2b) |  | Chapter 2, summary (the capstone task) |  |  |

All checked on 2026-12-09.

## Checks done

- Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript's own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).
- Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.
- For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).

## Production (2026-12-09)

- Output: `courses/apollo/chapters/02-orbital-elements/videos/opening-en.mp4` (2:56) and `opening-he.mp4` (3:09), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; posters `opening-en-poster.jpg` and `opening-he-poster.jpg` (the line of six numbers above the question "How do you describe a whole orbit in six numbers?", no caption). The chapter page shows a language switch (English first, Hebrew second) through `videos.opening.versions` in `data/00-meta.json`; the choice is shared with the other videos of the course (`campus:course:apollo:videoLang`).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg). 5 English takes, one request each.
- Timing: `opening/timeline.en.json` and `opening/timeline.he.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch02_opening`.
- Pictures: drawn in code (`tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/ch02_kit.js`, `tools/video/ch02_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.
