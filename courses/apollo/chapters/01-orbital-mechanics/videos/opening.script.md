# סרטון פתיחה לפרק 1: למה לוויין לא נופל? (Chapter 1 opening video)

גרסה 1 (2026-12-08) · שתי גרסאות: אנגלית 3:25 (קריינות באנגלית, כתוביות בעברית) ועברית 3:04 (קריינות וכתוביות בעברית)

מצב: הסרטון הראשון מבין שישה שתוכננו לפרק 1 (פתיחה, סיכום לכל אחד מארבעת הנושאים וסיכום הפרק). המשתמש אישר להפיק את החמישה האחרים, והם עולים לעמוד הפרק אחד אחרי השני (סיכום נושא 1: `t1.script.md`; סיכום נושא 2: `t2.script.md`; סיכום נושא 3: `t3.script.md`; סיכום נושא 4: `t4.script.md`; סיכום הפרק: `summary.script.md`). ב-2026-12-09 תוקנה ההגייה של המילה "הקפה" בקריינות העברית (פירוט תחת Checks done).

## What the video does

- It opens the chapter with its guiding question, "Why doesn't a satellite fall?", for new soldiers with no physics background. It answers it the way the chapter does: an orbit is a fall that keeps missing the Earth (Newton's cannon, with the 4.9 m / 7.9 km numbers), and the space station is the cannonball.
- It kills the common wrong answer first ("there is no gravity in space": gravity at the station is 88% of the ground's), then lists the four steps of the chapter (topics 1 to 4) and ends with what the learner will be able to do.
- Every number is a course constant or computed from them (R = 6,371 km, μ = 398,600.4418 km³/s², the station at 420 km, GEO at 35,786 km). The fact log below has the sources.
- The system is the standalone Apollo course system: the video names no campus, no unit, branch or base. The site and the repository are public.

## Structure

| scene | rows | English | Hebrew | on screen |
|---|---|---|---|---|
| A · Everything falls, and yet the station stays up | A0, a1 to a7 | 0:01 | 0:01 | A key falls; a stone, an apple and a plane with its engines off fall too. The station passes overhead as a moving dot, then grows into a top view of the real station (109 m end to end) over a football pitch drawn to the same scale ("more than 400 t"). Two crossed badges: no engine, no support. The Earth with the station's orbit at true height ("since 1998", "1 lap: 92.8 min"). Title card: "Chapter 1 · Orbital mechanics", "Why doesn't a satellite fall?" |
| B · "No gravity in space" is wrong | T1, b1 to b6 | 0:33 | 0:31 | Three people and the bubble "No gravity in space", struck out with a red cross. The Earth becomes a basketball (12 cm radius) with the station less than 1 cm above it. Gravity arrows on a person on the ground (100%) and on the station at 420 km (88%). A big question mark. |
| C · Newton's cannon | T2, c1 to c10 | 0:59 | 0:54 | A mountain above the air on the Earth (tagged "mountain not to scale") and a cannon. Shots 1 to 3 land farther and farther. Shot 4 stops at 42 degrees and an inset explains one second of its flight: the line it would follow without gravity, a fall of 4.9 m, the ground curving away by 4.9 m along 7.9 km, "same height". The ball goes all the way around and comes back to the mountain. "ORBIT: a fall that keeps missing". The orbit shrinks to the station's height ("since 1998", "420 km · 7.66 km/s"). |
| D · The chapter in four steps | T3, d0 to d7 | 2:02 | 1:52 | Four step cards (vectors and motion, forces and Newton's laws, gravity and free fall, circular motion); the current step lights up. Step 1: r, v and a on a circle, "speed 7.66 km/s · constant". Step 2: the force switched off ("no force") and the station flying off along a straight line. Step 3: an astronaut on the Moon drops a hammer and a feather that land together ("Apollo 15 · 1971"); an astronaut floating in a falling cabin, the same g on both ("falling together"). Step 4: two orbits to scale: 420 km (one lap 92.8 min, 7.66 km/s) and 35,786 km (one lap 23 h 56 min, 3.07 km/s); a mark on the Earth and the far satellite turn together ("same spot", "1 lap = 1 turn of the Earth"). |
| E · Invitation and end card | T4, e1 to e3, END | 3:07 | 2:48 | School maths symbols and four stairs with a satellite on the top one. End card: "Chapter 1", "Orbital mechanics", "Forces, gravity and motion in orbit", with two check marks: explain why a satellite doesn't fall, work out how fast it must fly. |

Hebrew version: every word on screen is in Hebrew. Layouts that follow reading order (the step cards, the stairs, the chips beside a picture) are mirrored, and the station of step 2 flies away from the cards; diagrams (the cannon, the inset, the orbits) are not mirrored.

## Narration and captions (both versions)

The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; where the voice read numbers as words, the words it read are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/ch01_opening_script.py`.

| id | en | he | English narration | עברית: קריינות וכתובית |
|---|---|---|---|---|
| A0 | 0:00.0 | 0:00.0 | (1.2 s without narration) | |
| a1 | 0:01.2 | 0:01.2 | Let go of a key, and it falls. | שחררו מפתח מהיד, והוא נופל. |
| a2 | 0:03.7 | 0:03.7 | A stone, an apple, a plane with its engines off: anything that isn't held up falls down. | אבן, תפוח, מטוס שהמנועים שלו כבו: כל מה שלא מחזיקים אותו נופל למטה. |
| a3 | 0:10.4 | 0:09.5 | And yet, right now, a space station is flying over our heads. | ובכל זאת, ממש עכשיו, תחנת חלל טסה מעל הראש שלנו. |
| a4 | 0:15.1 | 0:13.7 | More than four hundred tons of metal, the size of a football field. | יותר מ-400 טון של מתכת, בגודל של מגרש כדורגל. [יותר מארבע מאות טון של מתכת, בגודל של מגרש כדורגל.] |
| a5 | 0:19.6 | 0:17.9 | No engine holds it up, and nothing supports it from below. | שום מנוע לא מחזיק אותה למעלה, ושום דבר לא תומך בה מלמטה. |
| a6 | 0:23.4 | 0:21.9 | It has been up there since 1998, circling the whole Earth about every hour and a half. | היא שם מאז 1998, ומקיפה את כל כדור הארץ בערך בכל שעה וחצי. [היא שם מאז אלף תשע מאות תשעים ושמונה, ומקיפה את כל כדור הארץ בערך בכל שעה וחצי.] |
| a7 | 0:29.3 | 0:27.8 | So why doesn't it fall? | אז למה היא לא נופלת? |
| T1 | 0:32.9 | 0:30.9 | (0.6 s without narration) | |
| b1 | 0:33.5 | 0:31.5 | Most people would say: because there's no gravity in space. | רוב האנשים יענו: כי בחלל אין כבידה. |
| b2 | 0:37.4 | 0:34.7 | That's wrong. | זאת טעות. |
| b3 | 0:39.1 | 0:36.2 | The station flies about four hundred kilometers up. | התחנה טסה בגובה של כ-400 קילומטר. [התחנה טסה בגובה של כארבע מאות קילומטר.] |
| b4 | 0:42.5 | 0:39.1 | If the Earth were a basketball, that would be less than a centimeter above it. | אם כדור הארץ היה כדורסל, זה פחות מסנטימטר מעליו. |
| b5 | 0:46.9 | 0:42.9 | So close that gravity up there is still almost ninety percent of what you feel right now. | כל כך קרוב, שהכבידה שם היא עדיין כמעט 90 אחוז ממה שאתם מרגישים עכשיו. [כל כך קרוב, שהכבידה שם היא עדיין כמעט תשעים אחוז ממה שאתם מרגישים עכשיו.] |
| b6 | 0:52.5 | 0:48.0 | Gravity is pulling the station down all the time. So why doesn't it come down? | הכבידה מושכת את התחנה למטה כל הזמן. אז למה היא לא יורדת? |
| T2 | 0:58.8 | 0:53.7 | (0.6 s without narration) | |
| c1 | 0:59.4 | 0:54.3 | More than three hundred years ago, Isaac Newton imagined a cannon on top of a very high mountain, above the air. | לפני יותר מ-300 שנה, אייזק ניוטון דמיין תותח על הר גבוה מאוד, מעל האוויר. [לפני יותר משלוש מאות שנה, אייזק ניוטון דמיין תותח על הר גבוה מאוד, מעל האוויר.] |
| c2 | 1:07.1 | 1:00.2 | Fire it gently, and the ball curves down and hits the ground near the mountain. | יורים חלש, והכדור מתעקם למטה ופוגע בקרקע ליד ההר. |
| c3 | 1:12.0 | 1:05.0 | Fire it faster, and it lands farther away, because while it falls, the ground curves away beneath it. | יורים מהר יותר, והוא נוחת רחוק יותר, כי בזמן שהוא נופל, הקרקע מתעקלת ומתרחקת ממנו. |
| c4 | 1:18.7 | 1:11.5 | Fire it fast enough, and the ground curves away exactly as fast as the ball falls. | יורים מהר מספיק, והקרקע מתעקלת בדיוק בקצב שבו הכדור נופל. |
| c5 | 1:24.2 | 1:16.8 | Near the ground, anything falls almost five meters in its first second. | ליד הקרקע, כל גוף נופל כמעט חמישה מטרים בשנייה הראשונה. |
| c6 | 1:29.2 | 1:21.5 | And over almost eight kilometers, the curved Earth drops away by the same five meters. | ולאורך כמעט שמונה קילומטרים, פני כדור הארץ מתעקלים ויורדים באותם חמישה מטרים. |
| c7 | 1:35.5 | 1:27.5 | So a ball flying sideways at almost eight kilometers per second keeps falling, and never gets any closer to the ground. | לכן כדור שטס הצידה בכמעט שמונה קילומטרים בשנייה נופל כל הזמן, ואף פעם לא מתקרב לקרקע. |
| c8 | 1:43.6 | 1:34.3 | It goes all the way around the Earth, and comes back to the mountain from the other side. | הוא מקיף את כל כדור הארץ, וחוזר אל ההר מהצד השני. |
| c9 | 1:48.7 | 1:38.1 | That's an orbit: a fall that keeps missing the Earth. | זה מסלול: נפילה שמחטיאה את כדור הארץ, שוב ושוב. |
| c10 | 1:53.4 | 1:43.7 | And the space station is Newton's cannonball. It has been falling since 1998, and it keeps on missing. | ותחנת החלל היא כדור התותח של ניוטון. היא נופלת מאז 1998, וממשיכה להחטיא. [ותחנת החלל היא כדור התותח של ניוטון. היא נופלת מאז אלף תשע מאות תשעים ושמונה, וממשיכה להחטיא.] |
| T3 | 2:01.6 | 1:51.6 | (0.7 s without narration) | |
| d0 | 2:02.3 | 1:52.3 | This answer opens new questions, and this chapter answers them in four steps. | התשובה הזאת פותחת שאלות חדשות, והפרק עונה עליהן בארבעה צעדים. |
| d1 | 2:07.9 | 1:56.9 | First, a language for motion: vectors, velocity and acceleration, and why the station accelerates all the time, even when its speed stays the same. | הראשון: שפה לתיאור תנועה. וקטורים, מהירות ותאוצה, ולמה התחנה מאיצה כל הזמן, גם כשגודל המהירות שלה קבוע. |
| d2 | 2:18.6 | 2:05.7 | Second, what changes motion: Newton's three laws. Without a force, the station would fly off in a straight line, and never come back. | השני: מה משנה תנועה. שלושת חוקי ניוטון. בלי כוח, התחנה הייתה ממשיכה בקו ישר, ולא חוזרת לעולם. |
| d3 | 2:28.2 | 2:13.9 | Third, gravity: why a hammer and a feather, dropped on the Moon by an Apollo astronaut, hit the ground together. | השלישי: כבידה. למה פטיש ונוצה, שהפיל אסטרונאוט של אפולו על הירח, פגעו בקרקע יחד. |
| d4 | 2:35.6 | 2:20.6 | And why astronauts float, although gravity up there is almost full: they're falling together with their station. | ולמה אסטרונאוטים מרחפים, אף שהכבידה שם כמעט מלאה: הם נופלים יחד עם התחנה. |
| d5 | 2:42.7 | 2:26.3 | Fourth, circular motion: how fast a satellite must fly at every height, and how long one lap takes. | הרביעי: תנועה מעגלית. באיזו מהירות לוויין חייב לטוס בכל גובה, וכמה זמן נמשכת הקפה. [הרביעי: תנועה מעגלית. באיזו מהירות לוויין חייב לטוס בכל גובה, וכמה זמן נמשכת הַקָּפָה.] |
| d6 | 2:50.8 | 2:34.2 | The higher the satellite, the slower it moves. | ככל שהלוויין גבוה יותר, הוא נע לאט יותר. |
| d7 | 2:54.1 | 2:37.2 | At 35,786 kilometers above the equator, one lap takes exactly as long as one turn of the Earth, so the satellite stays above the same spot. | בגובה 35,786 קילומטר מעל קו המשווה, הקפה נמשכת בדיוק כמו סיבוב של כדור הארץ, והלוויין נשאר מעל אותה נקודה. [בגובה שלושים וחמישה אלף שבע מאות שמונים ושישה קילומטר מעל קו המשווה, הַקָּפָה נמשכת בדיוק כמו סיבוב של כדור הארץ, והלוויין נשאר מעל אותה נקודה.] |
| T4 | 3:06.5 | 2:47.8 | (0.6 s without narration) | |
| e1 | 3:07.1 | 2:48.4 | All you need is school math. Everything else, we'll build here, step by step. | כל מה שצריך זה חשבון של בית ספר. את כל השאר נבנה כאן, צעד אחר צעד. |
| e2 | 3:12.6 | 2:53.8 | By the end of this chapter, you'll be able to explain to anyone why a satellite doesn't fall, and work out how fast it has to fly. | בסוף הפרק תוכלו להסביר לכל אחד למה לוויין לא נופל, ולחשב באיזו מהירות הוא חייב לטוס. |
| e3 | 3:21.2 | 3:00.5 | Let's begin. | בואו נתחיל. |
| END | 3:24.0 | 3:03.2 | (0.8 s without narration) | |

## Fact log

| id | claim in the video | value used | source 1 | source 2 | notes |
|---|---|---|---|---|---|
| f1 | The station is more than 400 tons (row a4) | 419,725 kg | NASA, Space Station Facts and Figures ("Mass: 925,335 pounds (419,725 kilograms)"). nasa.gov/international-space-station/space-station-facts-and-figures |  | The mass changes a little as modules and cargo come and go; "more than 400 t" stays true. |
| f2 | The size of a football field; on screen 109 m end to end over a 105 x 68 m pitch (row a4) | 109 m; pitch 105 x 68 m | NASA, Space Station Facts and Figures ("356 feet (109 meters) end-to-end, one yard shy of the full length of an American football field") | IFAB, Laws of the Game, Law 1: international pitches 100 to 110 m by 64 to 75 m; 105 x 68 m is the usual size | The station is drawn from above in metres: 109 m truss, modules about 73 m. |
| f3 | Up there since 1998 (rows a6, c10) | 1998 | NASA, Zarya module page: the first module was launched on 20 November 1998. nasa.gov/international-space-station/zarya-module | ESA, launch of the first element of the International Space Station on 20 November 1998. sci.esa.int | Crewed without a break since November 2000 (NASA facts page). |
| f4 | It circles the Earth about every hour and a half; on screen 1 lap: 92.8 min (rows a6, d5) | 92.8 min | Computed: T = 2π √(r³/μ), r = 6,371 + 420 km, μ = 398,600.4418 km³/s² (course constants) | NASA facts page: "orbiting Earth about every 90 minutes", 16 orbits in 24 hours |  |
| f5 | The station flies about 400 km up; on screen 420 km (rows b3, c10, d5) | 420 km | Chapter 1 text and simulations use 420 km | The real height drifts between about 400 and 420 km between reboosts | The narration says "about four hundred"; the screen uses the chapter's 420 km. |
| f6 | If the Earth were a basketball, the station would be less than 1 cm above it (row b4) | 12 cm radius; 0.79 cm | Computed: 420 / 6,371 x 12 cm = 0.79 cm | FIBA, Official Basketball Rules, equipment: size 7 ball, circumference 749 to 780 mm, so a radius of about 12 cm |  |
| f7 | Gravity up there is almost 90% of the ground's; on screen 88% (row b5) | 88.0% | Computed: (6,371 / 6,791)² = 0.880 | Chapter 1, topic 3 (gravity and free fall) uses the same value |  |
| f8 | More than 300 years ago, Newton imagined a cannon on a very high mountain (row c1) | 1680s | Newton, A Treatise of the System of the World (written in the 1680s, published 1728): the figure of a projectile fired from a mountain | Newton, Principia (1687), book 3 |  |
| f9 | Near the ground, anything falls almost 5 m in its first second (row c5) | 4.9 m | Computed: ½ g t², g = 9.81 m/s², t = 1 s | Chapter 1, topic 3 | Without air; the cannon stands above the air. |
| f10 | Over almost 8 km the Earth's surface drops away by the same 5 m (row c6) | 7.9 km, 4.9 m | Computed: h ≈ s² / (2R) = 7.9² / (2 x 6,371) km = 4.9 m | Chapter 1, topic 4 (circular motion) |  |
| f11 | A ball fired sideways at almost 8 km/s never gets closer to the ground (row c7) | 7.9 km/s | Computed: v = √(μ/R) = 7.91 km/s at the surface | Chapter 1, topic 4 | An ideal Earth without air or mountains. |
| f12 | The station flies at 7.66 km/s, and its speed stays the same while it accelerates all the time (rows c10, d1) | 7.66 km/s; a = 8.6 m/s² | Computed: v = √(μ/r), r = 6,791 km; a = v²/r = 8.6 m/s², which is g at 420 km | NASA facts page: "a speed of five miles per second" (8 km/s) |  |
| f13 | Without a force the station would fly off in a straight line (row d2) | Newton's first law | Chapter 1, topic 2 (Newton's laws) |  |  |
| f14 | A hammer and a feather dropped on the Moon by an Apollo astronaut hit the ground together; on screen "Apollo 15 · 1971" (row d3) | Apollo 15, 1971 | NASA NSSDC, Apollo 15 Hammer-Feather Drop: Commander David Scott, at the end of the last moonwalk. nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html | Britannica, Apollo 15 gravitation experiment (video of David Scott's drop, 2 August 1971). britannica.com/video/148908 |  |
| f15 | Astronauts float although gravity up there is almost full: they fall together with their station (row d4) | 88% | Chapter 1, topic 3 | Same value as f7 |  |
| f16 | The higher the satellite, the slower it moves (row d6) | v = √(μ/r) | Computed: 7.66 km/s at 420 km, 3.07 km/s at 35,786 km | Chapter 1, topic 4 |  |
| f17 | At 35,786 km above the equator, one lap takes as long as one turn of the Earth; on screen 23 h 56 min and 3.07 km/s (row d7) | 35,786 km; r = 42,164 km; 23 h 56 min; 3.07 km/s | Course convention (`courses/apollo/plan/conventions.md` section 12): GEO is always 35,786 km with r = 42,164 km | Computed: T = 2π √(r³/μ) = 86,164 s = 23 h 56 min (one turn of the Earth relative to the stars); v = √(μ/r) = 3.07 km/s | Chapter 4 treats this orbit in full. |

All checked on 2026-12-08.

## Checks done

- Every narration take was transcribed with speech-to-text (ElevenLabs Scribe) and compared word by word with this script; the timeline builder refuses a take that does not match. All 14 takes matched. The transcript wrote five spoken words differently, and the script accepts exactly these (`STT_SAME`): "300" for "three hundred", "thirty-five thousand seven hundred eighty-six" for "35,786", "מ-400" for "מארבע מאות", "מ-300" for "משלוש מאות" and "לווין" for "לוויין".
- Hebrew numbers are sent to the voice as words (the `say` field) so that they agree in gender.
- Pronunciation fix (2026-12-09): the Hebrew voice read the bare word הקפה as "ha-kafe" (the coffee) instead of "hakafa" (a lap), in rows d5 and d7. Speech-to-text cannot catch it, since both readings are spelled the same, so the last vowel of each הקפה was measured in the audio (formants F1 and F2 against words of the same voice that end in /a/ and in /e/). Take D2 (rows d5 to d7) was recorded again as D2b, with niqqud in say (הַקָּפָה): the last vowel moved from /e/ (F1 373 Hz, F2 1873 Hz in d5) to /a/ (F1 699 Hz, F2 1222 Hz), and the transcript matched.
- Every frame was drawn at 0.1 s steps in both languages without an error, and contact sheets of every row were checked against the real narration timing. Every Hebrew caption fits in two lines.
- No unit, branch or base names, and no "Space Campus", anywhere in the video or in this file.

## Production (2026-12-08)

- Output: `courses/apollo/chapters/01-orbital-mechanics/videos/opening-en.mp4` (3:25) and `opening-he.mp4` (3:04), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; posters `opening-en-poster.jpg` and `opening-he-poster.jpg` (the title card, no caption). The chapter page shows a language switch (English first, Hebrew second) through `videos.opening.versions` in `data/00-meta.json`; the choice is shared with the course page (`campus:course:apollo:videoLang`).
- English narration: ElevenLabs eleven_v4, voice "Magellan, Deep Documentary Narrator" (CJlEMfhTiz6ruIfdcWB8). Hebrew narration: ElevenLabs eleven_v4, voice "Itamar, Israeli Hebrew Narrator" (l7Q9rbdCC6j3J5dNlOOg). Seven takes per language, one generation each.
- Timing: `opening/timeline.en.json` and `opening/timeline.he.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video ch01_opening`.
- Pictures: drawn in code (`tools/video/ch01_opening.js` on the shared core `tools/video/core.js`); the timeline's language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.
- Cost: 4,922 ElevenLabs credits for the narration and 2,008 for the transcription checks (about 6,900 in all). The pronunciation fix of 2026-12-09 cost 384 more (271 for the narration, 113 for the transcription).
