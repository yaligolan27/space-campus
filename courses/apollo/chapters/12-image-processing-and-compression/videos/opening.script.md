# סרטון פתיחה: מה לוויין באמת שולח? (Chapter 12, opening video)

גרסה 1 (2026-12-22) · גרסה באנגלית: 2:05 (קריינות באנגלית, כתוביות בעברית). הקריינות בעברית תוקלט בהמשך; זמני העברית בטבלאות משוערים לפי מספר המילים.

מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens the chapter with the picture of the opening page: a landscape seen from above (fields, a river, a road, a small village) that breaks into squares as we zoom in, and every square holds a number. What reaches the ground station is a stream of numbers, not a picture.
- It gives the problem in the numbers of a real satellite: Sentinel-2 images a 290 km strip in 13 bands, about 1.3 billion bits are born every second, the downlink carries less than half of that and only during contact, and yet more than 1.5 TB come down every day: someone decided what may be given up.
- It asks the chapter's guiding question, lists the five topic questions in order, and ends on the first one: what is actually written inside one pixel?
- Difference from the outline in data/00-meta.json: the outline says "more than a billion numbers a second"; the chapter (opening page, fact log f6) says about 1.3 billion bits a second, which is about 108 million 12-bit values, so the video says bits.
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| Title | S0 | 0:00 | 0:00 | Over the landscape: kicker "Chapter 12 · Image processing and compression", the title "What does a satellite really send?" |
| A · Zooming in | s1 to a2 | 0:01 | 0:01 | The chapter's own synthetic landscape, drawn in fine detail (fields, river, road, village; note 'synthetic image'), seen from above with four tags. One unbroken zoom to the river bank: the picture breaks into squares, the colour turns to grey, a number appears in every square. The water is framed (about 50), the view glides to the road (about 100), then jumps to a concrete roof in the village (above 230). A scale of greys from 0 to 255 over the picture collects the three marks. All numbers are read from the picture shown. |
| A · Not a picture | a3 | 0:24 | 0:23 | A satellite and a ground-station dish at night. The picture that leaves the satellite is crossed out; numbers of the same landscape run to the dish instead, then turn into zeros and ones, with one number written in 8 bits (52 = 00110100). |
| B · The strip and its 13 colours | T1, b1 | 0:31 | 0:31 | Sentinel-2 over the real Earth, height (786 km) and strip (290 km) to scale, the satellite itself larger (said on screen). Then the 13 bands as 13 slices of one real field picture; nine of them are marked: the eye cannot see these. |
| B · One second | b2 | 0:39 | 0:40 | The imaging line crosses a real 40 km satellite picture (Landsat) at its true speed over the ground, 6.7 km a second; one second of it is framed while a counter runs to 1,300,000,000 bits. Note: 'part of the strip'. |
| B · The link | b3 | 0:44 | 0:45 | A pass over a ground station. The pipe of the link (560 million bits a second) stands inside the width of what is made (1.3 billion), both to scale: less than half. A green cone shows the part of the pass with contact; when the satellite leaves it, the link shuts. |
| B · The memory | b4 | 0:51 | 0:54 | The memory of the satellite as 24 real pictures, one orbit sent as it is: 10 minutes of contact take down 6 of them (336 of 1,326 gigabits), the other 18 are struck out: erased. |
| B · Every day | b5 | 0:57 | 1:03 | The globe with the two satellites on opposite sides of one orbit, pictures coming down: more than 1.5 TB every day. Then real fields in near infrared with numbers read from them, and a climate record (illustration). |
| B · Close enough | b6 | 1:06 | 1:14 | The same 24 pixels of a real satellite picture (Landsat) before and after a real compression by 3: most numbers changed a little (framed). Both views pull back to the whole picture and look the same: close enough. Who decided? |
| C · The question | T2, c1 | 1:15 | 1:24 | The guiding question in two lines. A picture turns into numbers behind a moving line, then shrinks and is whole again. |
| C · The five steps | c2 to c6 | 1:20 | 1:32 | The chain of the five topics. Then each topic with its question and its own picture: a parked car as a table of numbers; a street in haze and its histogram, stretched together; lost pixels cleaned by a sliding 3 x 3 window; a row of pixels written as runs and rebuilt, the same bit for bit; a picture made 2.5, 5 and 10 times smaller for real, and "Who decides?". |
| D · Where we are going | T3, d1 to d3, END | 1:44 | 1:60 | The satellite again, with a card still to be worked out: collected, compressed, downloaded, a question mark on each. Squared paper with 1.3 x 60 = 78 billion bits in one minute. Reminders of chapter 8 (pixels, bands) and chapter 9 (bits, noise). Last, a zoom into the parked car down to one real pixel, framed, with a question mark inside. |

Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values and the name Sentinel-2 stay in Latin letters and digits in both, as in the chapter; a unit is a word in each language ('km' / 'ק״מ', 'TB' / 'טרה-בייט'). What follows reading order is mirrored: the chain of topics and its rail (topic 1 first in reading order), the words beside a picture, the cards of chapters 8 and 9 and the rows of the calculation card. Never mirrored: the landscape and all other pictures of the ground, the scale of greys, the histogram, rows of pixels, tables of numbers, bits and the way they run from the satellite to the dish; 'measured' stands left of 'received' in both. No lone degree sign, comparison sign or arrow character stands next to Hebrew text. The aerial photographs (30 cm pixels) are never called satellite pictures; the pictures in scenes b2, b4 and b6 are from a real satellite (Landsat); the landscape of scene A carries the note 'synthetic image'.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch12_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| s1 | 0:01.2 | 0:01.2 | Here is a landscape seen from above: fields, a river, a road and a small village. Let's zoom in. | הנה נוף שצולם מלמעלה: שדות, נהר, כביש וכפר קטן. בואו נתקרב אליו. |
| a1 | 0:08.3 | 0:07.7 | Up close it breaks into squares, each one a single shade. Closer still, and every square holds a number. | מקרוב הנוף מתפרק לריבועים, ובכל ריבוע גוון אחד. עוד קצת, ובכל ריבוע מופיע מספר. [מקרוב הנוף מתפרק לריבועים, ובכל ריבוע גוון אחד. עוד קצת, ובכל ריבוע מופיע מִסְפָּר.] |
| a2 | 0:14.6 | 0:14.8 | The water is dark, around fifty. The road is brighter, around a hundred. A concrete roof in the village is almost white, above two hundred thirty. | המים כהים, סביב 50. הכביש בהיר יותר, סביב 100. וגג בטון בכפר כמעט לבן, מעל 230. [המים כהים, סביב חמישים. הכביש בהיר יותר, סביב מאה. וגג בטון בכפר כמעט לבן, מעל מאתיים ושלושים.] |
| a3 | 0:23.8 | 0:23.4 | What reaches the ground station is not a picture. It's a long stream of numbers, written in zeros and ones. | לתחנת הקרקע לא מגיעה תמונה. מגיע רצף ארוך של מספרים, כתובים באפסים ובאחדות. [לתחנת הקרקע לא מגיעה תמונה. מגיע רצף ארוך של מִסְפָּרִים, כתובים באפסים ובאחדות.] |
| T1 | 0:30.6 | 0:30.6 | (0.6 s without narration) | |
| b1 | 0:31.2 | 0:31.2 | The Sentinel two satellite images a strip two hundred ninety kilometers wide, in thirteen colors, some of them colors the eye can't see. | הלוויין Sentinel-2 מצלם רצועה ברוחב 290 קילומטר, ב-13 צבעים, וחלקם צבעים שהעין לא רואה. [הלוויין סֶנְטִינֶל שתיים מצלם רצועה ברוחב מאתיים ותשעים קילומטר, בשלושה עשר צבעים, וחלקם צבעים שהעין לא רואה.] |
| b2 | 0:39.3 | 0:39.8 | Every second of imaging, about one point three billion bits are born on board. | בכל שנייה של צילום נולדים אצלו כ-1.3 מיליארד ביטים. [בכל שנייה של צילום נולדים אצלו כאחת נקודה שלוש מיליארד ביטים.] |
| b3 | 0:43.8 | 0:45.5 | But the radio link that brings them down carries less than half of that, and only in the minutes when the satellite is in contact with the ground. | אבל ערוץ הרדיו שמוריד אותם לקרקע מעביר פחות מחצי מזה, ורק בדקות שבהן יש ללוויין קשר עם הקרקע. [אבל ערוץ הרדיו שמוריד אותם לקרקע מעביר פחות מחצי מזה, ורק בדקות שבהן יש ללוויין קֶשֶׁר עם הקרקע.] |
| b4 | 0:51.0 | 0:54.5 | If it sent every bit as it is, most of the images would stay in its memory and be erased. | אילו הלוויין היה שולח את כל הביטים כמו שהם, רוב התמונות היו נשארות בזיכרון שלו ונמחקות. |
| b5 | 0:56.6 | 1:03.1 | And yet every day more than one and a half terabytes of images come down from the two satellites, and farmers and climate researchers measure from them without a second thought. | ובכל זאת, בכל יום יורדים לקרקע יותר מטרה-בייט וחצי של תמונות משני הלוויינים, וחקלאים וחוקרי אקלים מודדים מהן בלי לחשוב פעמיים. [ובכל זאת, בכל יום יורדים לקרקע יותר מִטֶּרָה בייט וחצי של תמונות מִשְּׁנֵי הלוויינים, וחקלאים וחוקרי אקלים מודדים מהן בלי לחשוב פעמיים.] |
| b6 | 1:06.2 | 1:14.0 | The numbers they get aren't exactly the ones the sensor measured, but they're close enough. Someone decided what may be given up. | המספרים שהם מקבלים אינם בדיוק המספרים שהחיישן מדד, אבל הם קרובים מספיק. מישהו החליט על מה מותר לוותר. [הַמִּסְפָּרִים שהם מקבלים אינם בדיוק הַמִּסְפָּרִים שהחיישן מדד, אבל הם קרובים מספיק. מישהו החליט על מה מותר לוותר.] |
| T2 | 1:14.0 | 1:23.8 | (0.6 s without narration) | |
| c1 | 1:14.6 | 1:24.4 | That's the chapter's question: how does an image become numbers, and how do you shrink it without losing it? | זו השאלה של הפרק: איך תמונה הופכת למספרים, ואיך מקטינים אותה בלי לאבד אותה? [זו השאלה של הפרק: איך תמונה הופכת לְמִסְפָּרִים, ואיך מקטינים אותה בלי לאבד אותה?] |
| c2 | 1:20.4 | 1:31.9 | We'll answer it in five steps. First: how does an image become a table of numbers? | נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מספרים? [נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מִסְפָּרִים?] |
| c3 | 1:25.4 | 1:37.6 | Second: how do you see detail in an image where every pixel is nearly the same shade? | השני: איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון? |
| c4 | 1:30.2 | 1:43.3 | Third: how do you clean noise out of an image without erasing its detail? | השלישי: איך מנקים תמונה מרעש בלי למחוק את הפרטים? |
| c5 | 1:34.6 | 1:48.1 | Fourth: how do you shrink a file and get it back exactly, bit for bit? | הרביעי: איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט? |
| c6 | 1:39.0 | 1:53.4 | And fifth: what do you give up to shrink it tenfold, and who decides? | והחמישי: על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט? |
| T3 | 1:43.8 | 1:59.2 | (0.6 s without narration) | |
| d1 | 1:44.4 | 1:59.8 | At the end we'll come back to the satellite, and work out ourselves how much it must compress to bring down what it imaged. | בסוף נחזור ללוויין, ונחשב בעצמנו כמה הוא חייב לדחוס כדי להוריד את מה שצילם. |
| d2 | 1:50.6 | 2:06.9 | All it takes is school arithmetic, plus a reminder from chapters eight and nine: pixels, bands, bits and noise. | צריך רק חשבון של בית ספר, ותזכורת מפרקים 8 ו-9: פיקסלים, ערוצים, ביטים ורעש. [צריך רק חשבון של בית סֵפֶר, ותזכורת מפרקים שמונה ותשע: פיקסלים, ערוצים, ביטים ורעש.] |
| d3 | 1:58.1 | 2:14.1 | We start with the simplest question: what is actually written inside one pixel? | מתחילים מהשאלה הפשוטה ביותר: מה בעצם כתוב בתוך פיקסל אחד? |
| END | 2:04.2 | 2:20.9 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | Zoomed in, the landscape breaks into squares of one shade, and every square holds a number (rows s1, a1) | statement | Chapter 12, opening page; topic 1 (simulation t1-zoom) |  |  |
| f2 | Water is dark, about 50; the road about 100; a concrete roof above 230 (row a2) | about 50, about 100, above 230 | Chapter 12, opening page | sims/00-shared.js (H.scene, the synthetic landscape) | Values of the chapter's synthetic image, not of a real sensor. |
| f3 | What reaches the ground station is a stream of numbers written in zeros and ones (row a3) | statement | Chapter 12, opening page |  |  |
| f4 | Sentinel-2 images a 290 km strip in 13 bands, some outside the visible range (row b1) | 290 km; 13 bands | Chapter 12, opening page and topic 1; fact log f5 |  |  |
| f5 | About 1.3 billion bits are made every second of imaging (row b2) | about 1.3 Gbit/s | Chapter 12, opening page; fact log f6 |  | The outline in data/00-meta.json says "more than a billion numbers"; with 12 bits per value 1.3 Gbit/s is about 108 million values, so the video says bits. |
| f6 | The downlink carries less than half of that, and only during contact (row b3) | 560 Mbit/s (X band) | Chapter 12, opening page and topic 5; fact log f8 | Computed: 560 / 1,300 = 0.43 | The number 560 appears on screen only. |
| f7 | Sent as it is, most images would stay in memory and be erased (row b4) | memory 2.4 Tbit | Chapter 12, opening page; fact log f9 |  |  |
| f8 | More than 1.5 TB of images come down every day from the two satellites (row b5) | about 1.6 TB a day, compressed | Chapter 12, opening page and topic 5; fact log f11 |  |  |
| f9 | The chapter's guiding question and the five topic questions (rows c1 to c6) | statement | Chapter 12, data/00-meta.json (question) and the first lines of content/topic-01.html to topic-05.html |  | Topic 5 says "להקטין פי עשרה"; the English says "tenfold". |
| f10 | At the end the learner works out how much the satellite must compress (row d1) | statement | Chapter 12, summary page (the product task and its sandbox) |  |  |
| f11 | Reminders from chapters 8 and 9: pixels, bands, bits and noise (row d2) | statement | Chapter 12, opening page |  |  |

All checked on 2026-12-22.

## Checks done

- Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.
- Both languages pass build_timeline.py --estimate under 5:00 (English 2:53, Hebrew 2:22 by word count; 261 Hebrew words); every row has the same number of cue words in both languages, in the same order.
- For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).

## Production (2026-12-22)

- Output: `courses/apollo/chapters/12-image-processing-and-compression/videos/opening-en.mp4` (2:05), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `opening-en-poster.jpg` (the landscape zoomed in until every pixel is a square with its number, on the edge of a white concrete roof (232 to 255) and its black shadow (22), the tag "concrete roof, above 230", and over it the scale of greys from 0 to 255 with the marks water, road and roof, no caption). The chapter page shows it through `videos.opening.versions` in `data/00-meta.json` (one version for now, so no language switch; the Hebrew version is added there when it is recorded).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: not recorded yet (the `say` text, with niqqud on the words in `MARKED`, is ready). One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.
- Timing: `opening/timeline.en.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch12_opening`; `opening/timeline.he.json` is still an estimate from word counts.
- Pictures: drawn in code (`tools/video/vendor/three.min.js`, `tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/hq.js`, `tools/video/space3d.js`, `tools/video/ch12_kit.js`, `tools/video/ch12_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).
