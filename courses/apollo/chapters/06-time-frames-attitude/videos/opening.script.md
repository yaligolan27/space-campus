# סרטון פתיחה: מה השעה, איפה אני ולאן אני מסתכל? (Chapter 6 opening video)

גרסה 1 (2026-12-22) · גרסה באנגלית: 2:10 (קריינות באנגלית, כתוביות בעברית). הקריינות בעברית תוקלט בהמשך; זמני העברית בטבלאות משוערים לפי מספר המילים.

מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.

## What the video does

- It opens the chapter with the command the whole chapter is built around: a ground station tells an imaging satellite at 500 km "at 10:30:00 tilt the camera 20 degrees right and shoot", and the satellite has to carry it out alone.
- It finds the three questions hidden in the command: by which clock (one second of clock error is 7 km on the ground), right relative to what (in space there is no floor, no north and no horizon), and how to turn in a vacuum with nothing to push against.
- It lays out the five topics as answers to those questions (clocks; the Earth's rotation and a fixed direction; four sets of axes; attitude; the Sun angles), the skills the viewer will have, and what the chapter rests on from chapters 1 to 4.
- It promises the product of the chapter, a command file for the same command (when exactly, in which axes, which rotation), and hands over to topic 1 with "What time is it?".
- The video names no unit, branch or base and no product name. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| Title and the command | S0, s1, a1, a2 | 0:01 | 0:01 | The real Earth from orbit under the chapter title. A ground station on the coast sends a beam of dots to a three-dimensional satellite, and the command is typed on a card: "10:30:00 · tilt the camera 20° right · shoot". Then the satellite over the limb with its altitude drawn to scale (500 km) and an arrow of almost 8 km/s; the camera draws back until the satellite is a dot above the whole Earth: "alone". The command card returns with three question marks. |
| B · Three hidden questions | T1, b1 to b5 | 0:28 | 0:32 | Question 1: a large clock at 10:30:00, four other clocks that show another second; on a real satellite picture of a port the camera footprint lands 7 km past the target. Question 2: the satellite turns slowly in black space, "right?" turns with it, and floor, north and horizon are struck out; then the satellite and the planners turn their own axes until they agree with one shared set at the centre of the Earth. Question 3: the satellite with an arrow it cannot follow, a push on a wall that is not there, and the three question cards. |
| C · The map of the chapter | T2, c1 to c7 | 0:57 | 1:05 | A dot on an orbit named "a point", struck out as the camera flies in until it is a whole satellite. Beside it a clock, a set of axes and a beam to the ground. Five numbered topics, a picture each: the Earth as a clock seen from above the pole next to UT1, TAI and UTC; the turning Earth with an arrow to a fixed star; four sets of axes; the stars and then an opened satellite whose wheel turns one way and body the other; three cards for the Sun: the orbit, the panels, the target. |
| D · What you will be able to do; into topic 1 | T3, d1 to d6, END | 1:59 | 2:16 | Two clocks two hours apart and the moment as one number, MJD 61,746.3542. The satellite rolls, pitches and yaws with its axes while the three names light up. Sunlight on the panels, a battery that fills, a target that lights up. Four cards of what the chapter rests on. The command card with an empty command file under it: "When exactly? · In which axes? · Which rotation?". The clock and the title of topic 1, "What time is it?". |

Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); the names UT1, TAI, UTC, GPS, MJD, JD, ECI, ECEF, LVLH and the symbols of the formulas (β, α, γ, θ, φ, δ, X, Y, Z, L, I, ω, P) stay in Latin or Greek letters in both, as in the chapter; outside a formula a unit is a word ('km' / 'ק״מ', 's' / 'שניות'). Layouts that follow reading order are mirrored with X(): the title card, the command card, the question cards, chips and readouts, the five topic cards, the skill chips and the next-topic card. Diagrams are never mirrored: the Earth and its orbit (north up, the satellite flying left to right along the limb), the ground track, the clock face. No lone degree sign, comparison sign or arrow character is set next to Hebrew text: '20°' sits only inside a number chip written per language, and arrows are drawn.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch06_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| S0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| s1 | 0:01.2 | 0:01.2 | A ground station sends an imaging satellite a short command: at ten thirty and zero seconds, tilt the camera twenty degrees right, and shoot. | תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה 10:30:00 הטה את המצלמה 20 מעלות ימינה, וצלם. [תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה עשר שלושים ואפס שניות הַטֵּה את המצלמה עשרים מעלות ימינה, וְצַלֵּם.] |
| a1 | 0:09.9 | 0:11.0 | The satellite is five hundred kilometers up, flying at almost eight kilometers a second, with nobody on board. It must carry out the command alone. | הלוויין טס בגובה 500 ק״מ, בכמעט 8 ק״מ בשנייה, ואין איתו אף אחד. את הפקודה הוא צריך לבצע לבד. [הלוויין טס בגובה חמש מאות קילומטר, בכמעט שמונה קילומטרים בשנייה, ואין איתו אף אחד. את הפקודה הוא צריך לבצע לבד.] |
| a2 | 0:18.9 | 0:20.9 | It sounds simple. But three questions hide inside this command. | זה נשמע פשוט. אבל בתוך הפקודה הזאת מסתתרות שלוש שאלות. |
| T1 | 0:23.4 | 0:26.6 | (0.6 s without narration) | |
| b1 | 0:24.0 | 0:27.2 | The first question: ten thirty and zero seconds, by which clock? | השאלה הראשונה: 10:30:00 לפי איזה שעון? [השאלה הראשונה: עשר שלושים ואפס שניות, לפי איזה שעון?] |
| b2 | 0:28.4 | 0:32.0 | A clock one second off moves the picture seven kilometers. The target is out of the frame. | שעון שטועה בשנייה אחת מזיז את התמונה 7 ק״מ. המטרה כבר לא בתמונה. [שעון שֶׁטּוֹעֶה בשנייה אחת מזיז את התמונה שבעה קילומטרים. המטרה כבר לא בתמונה.] |
| b3 | 0:33.6 | 0:38.6 | The second question: right relative to what? In space there is no floor, no north and no horizon. | השאלה השנייה: ימינה ביחס למה? בחלל אין רצפה, אין צפון ואין אופק. |
| b4 | 0:40.0 | 0:44.8 | Right must be defined by something both the satellite and the planners agree on. | ימינה צריך להיות מוגדר לפי משהו שגם הלוויין וגם המתכננים מסכימים עליו. |
| b5 | 0:44.3 | 0:51.0 | And the third: how do you turn at all in a vacuum, with nothing to hold and nothing to push against? | והשאלה השלישית: איך בכלל מסתובבים בריק, כשאין במה להיאחז ואין במה לדחוף? [והשאלה השלישית: איך בכלל מסתובבים בָּרִיק, כשאין במה להיאחז ואין במה לדחוף?] |
| T2 | 0:50.2 | 0:57.6 | (0.6 s without narration) | |
| c1 | 0:50.8 | 0:58.2 | Until now the satellite was a point moving along an orbit. In this chapter it stops being a point. | בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה הוא מפסיק להיות נקודה. |
| c2 | 0:56.7 | 1:04.8 | We will build it a clock, and sets of axes for measuring place and direction. And we will see how it measures where it points, and how it changes that. | נבנה לו שעון. נבנה מערכות צירים, שלפיהן מודדים מקום וכיוון. ונראה איך הוא מודד לאן הוא פונה, ואיך הוא משנה את זה. [נבנה לו שעון. נבנה מערכות צירים, שלפיהן מודדים מקום וכיוון. וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה.] |
| c3 | 1:05.1 | 1:15.7 | Topic one: which clock sets the time, when the Earth itself is not exact? | בנושא הראשון: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק? |
| c4 | 1:09.7 | 1:21.9 | Topic two: what does the Earth turn relative to, and where in the sky is a direction that does not move? | בנושא השני: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז? |
| c5 | 1:15.5 | 1:28.6 | Topic three: where is the satellite? That depends on what you measure from. We will meet four sets of axes. | בנושא השלישי: איפה הלוויין? תלוי ביחס למה מודדים. נכיר ארבע מערכות צירים. |
| c6 | 1:22.0 | 1:34.8 | Topic four: how does the satellite know where it points, and how does it turn with nothing to hold? | בנושא הרביעי: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי להיאחז בדבר? [בנושא הרביעי: איך הלוויין יודע לאן הוא פּוֹנֶה, ואיך הוא מסתובב בלי להיאחז בדבר?] |
| c7 | 1:27.5 | 1:41.9 | And topic five: where does the Sun shine from, on the orbit, the panels and the target? | ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הפאנלים ועל המטרה? [ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הַפָּאנֵלִים ועל המטרה?] |
| T3 | 1:33.6 | 1:48.0 | (0.6 s without narration) | |
| d1 | 1:34.2 | 1:48.6 | By the end you will convert a time from one clock to another, and write one moment as a single number. | בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כמספר אחד. [בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כְּמִסְפָּר אחד.] |
| d2 | 1:39.5 | 1:54.8 | You will choose axes for each job, and describe an attitude with three angles: roll, pitch and yaw. | תדעו לבחור מערכת צירים לכל עבודה, ולתאר הכוון בשלוש זוויות: גלגול, עלרוד וסבסוב. [תדעו לבחור מערכת צירים לכל עבודה, ולתאר הֶכְוֵון בשלוש זוויות: גלגול, עִלְרוּד וְסִבְסוּב.] |
| d3 | 1:45.7 | 2:01.5 | And from three Sun angles you will tell whether the satellite has power and whether the target is lit. | ותדעו לומר, לפי שלוש זוויות שמש, אם יש ללוויין חשמל ואם המטרה מוארת. [ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת.] |
| d4 | 1:50.8 | 2:08.1 | The chapter rests on what you know: speed and period, the orbital plane, the ground track and the eclipse, and the sun-synchronous orbit. | הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עקבת הקרקע והליקוי, והמסלול ההליוסינכרוני. [הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עִקְבַת הקרקע והליקוי, והמסלול הַהֶלְיוֹסִינְכְרוֹנִי.] |
| d5 | 1:58.8 | 2:16.2 | At the end we return to this command, and you will write its command file: when exactly, in which axes, and which rotation. | בסוף נחזור לפקודה הזאת, ותכתבו לה תיק פקודה: מתי בדיוק, לפי אילו צירים, ואיזה סיבוב. |
| d6 | 2:06.0 | 2:23.8 | We start with the first question. What time is it? | מתחילים בשאלה הראשונה. מה השעה? |
| END | 2:09.7 | 2:27.3 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | The command: at 10:30:00 tilt the camera 20 degrees right and shoot (rows s1, b1, d5) | statement | Chapter 6, opening (content/opening.html); the chapter summary returns to it | Fact log f65 | The meta outline says "photograph this harbour, at this moment"; the video follows the chapter page, which uses this exact command. |
| f2 | The satellite flies at 500 km at almost 8 km/s with nobody on board (row a1) | 7.62 km/s | Computed: sqrt(398,600.4418 / 6,871) = 7.617 km/s | Chapter 6, opening; constants of the course (R = 6,371 km) | "Almost eight" is said; 7.6 km/s may be shown. |
| f3 | A clock one second off moves the picture 7 km (row b2) | 7 km | Computed: ground-track speed at 500 km = 7.617 x 6,371 / 6,871 = 7.06 km/s | Chapter 6, opening and topic 1; fact log f60 |  |
| f4 | In space there is no floor, no north and no horizon; "right" needs an agreed reference (rows b3, b4) | statement | Chapter 6, opening |  |  |
| f5 | Turning in a vacuum with nothing to push against (row b5) | statement | Chapter 6, opening; answered in topic 4 (reaction wheels) |  |  |
| f6 | The five topics and their questions (rows c3 to c7) | statement | Chapter 6, opening (the chapter map) and plan/02-design.md (topics and subtopics) |  | The questions are the ones each topic video repeats in its row s1. |
| f7 | The skills: convert between clocks and write a moment as one number; choose axes and describe attitude with roll, pitch and yaw; read the three Sun angles (rows d1 to d3) | statement | Chapter 6, opening (the learning goals) and data/00-meta.json |  |  |
| f8 | What the chapter rests on: speed and period, the orbit plane, the ground track and the eclipse, the sun-synchronous orbit (row d4) | statement | Chapter 6, opening (prerequisites: chapters 1 to 4) |  |  |
| f9 | The product: a command file for the same command (row d5) | statement | Chapter 6, summary (content/summary.html, "התוצר שלך: תיק פקודה") | Fact log f65 |  |

All checked on 2026-12-22.

## Checks done

- Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.
- Both languages pass build_timeline.py --estimate under 5:00 (English 3:01, Hebrew 2:28 by word count); every row has the same number of cue words in both languages, in the same order.
- For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).

## Production (2026-12-22)

- Output: `courses/apollo/chapters/06-time-frames-attitude/videos/opening-en.mp4` (2:10), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `opening-en-poster.jpg` (the satellite with a turning arrow and a question mark, "nothing to push against" beside it, and the three question cards under it: "By which clock?", "Right of what?", "How do you turn?", no caption). The chapter page shows it through `videos.opening.versions` in `data/00-meta.json` (one version for now, so no language switch; the Hebrew version is added there when it is recorded).
- English narration: Microsoft neural voice en-US-AndrewNeural (Edge read-aloud). Hebrew narration: not recorded yet (the `say` text, with niqqud on the words in `MARKED`, is ready). One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.
- Timing: `opening/timeline.en.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch06_opening`; `opening/timeline.he.json` is still an estimate from word counts.
- Pictures: drawn in code (`tools/video/vendor/three.min.js`, `tools/video/core.js`, `tools/video/ch01_kit.js`, `tools/video/hq.js`, `tools/video/space3d.js`, `tools/video/ch06_kit.js`, `tools/video/ch06_opening.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).
