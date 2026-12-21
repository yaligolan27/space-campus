# סרטון פתיחה לפרק 2 של הנדסת חלל: איך רקטה זזה בריק? (Chapter 2 opening video)

גרסה 1 (2026-12-21) · עברית בלבד · 2:36 · קריינות: ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)

## What the video does

Space engineering course, chapter 2 "הנעה רקטית": the chapter opening video (2026-12-21). Hebrew only.

Single source of truth for build_timeline.py (run it with --video hn02_opening; paths in videos.json). Row format as in
streak_why_script.py: rows have `he` (the caption) and, where the voice needs it, `say` (numbers as words, niqqud on homographs).

Facts, all from the chapter text (sources in courses/spaceeng/chapters/02-propulsion/plan/01-sources.md):
  - The New York Times editorial of 13 January 1920 mocked Robert Goddard ("does not know the relation of action to
    reaction"); the correction "A Correction" ran on 17 July 1969, the day after Apollo 11 launched (16 July 1969).
  - Topic 1: a launcher engine throws about 300 kg of gas a second at about 3 km/s (close to a million newtons).
  - Topic 2: the same engine pushes harder in a vacuum (the pressure term).
  - Opening text: more than 90 % of a launcher's lift-off mass is propellant; in a communications satellite the propellant
    can be about half of its launch mass.

## Structure

| scene | rows | starts | on screen |
|---|---|---|---|
| S · title | S0, s1 | 0:00 | "הנעה רקטית" and a rocket that rises. |
| A · 1920 and 1969 | T1, a1 to a6 | 0:05 | The 1920 editorial as a newspaper clipping, Goddard and the Moon, the chip "בחלל אין אוויר" crossed out; a time line 1920 to 1969, Apollo 11 lifting off, the 1969 correction clipping. |
| B · the astronaut and the balls | T2, b1 to b6 | 0:43 | An astronaut with a net bag throws balls; equal and opposite force arrows; "אוויר" and "קיר" crossed out; her speed grows one step per ball. A rocket on its side with its exhaust: about 300 kg of gas a second at about 3 km/s; the same engine pushes harder in a vacuum. Tagged "איור להמחשה", "המהירויות לא בקנה מידה". |
| C · the price: propellant | T3, c1 to c4 | 1:26 | A launcher filling with propellant beside a mass bar (more than 90 %); a satellite with a tank window and a bar (about half). |
| D · where Δv comes from | T4, d1, d2 | 1:53 | The Earth, two orbits and a transfer arc with Δv coins (tagged "לא בקנה מידה"); "מאיפה הוא בא?", "כמה דלק הוא עולה?". |
| E · six steps | T5, e1 to e5 | 2:06 | Six stations, one per topic, light up in order; the first rings and the 1920 question returns. |

Every string on screen is Hebrew. Layouts that follow reading order run from the right; graphs and diagrams are not mirrored.

## Narration and captions

The caption is the `he` text; where the voice needed it, the text it read (numbers as words, niqqud) is in the third column. Source of truth: `tools/video/hn02_opening_script.py`.

| id | start | caption | read as |
|---|---|---|---|
| s1 | 0:01 | הנדסת חלל, פרק 2: הנעה רקטית. | הנדסת חלל, פרק שתיים: הֲנָעָה רָקֶטִית. |
| a1 | 0:05 | בינואר 1920, מאמר מערכת בעיתון הניו יורק טיימס לעג לפיזיקאי אמריקאי בשם רוברט גודארד. | בְּיָנוּאָר אלף תשע מאות ועשרים, מאמר מערכת בעיתון הניו יורק טיימס לָעַג לפיזיקאי אמריקאי בשם רוברט גּוֹדַארְד. |
| a2 | 0:13 | גודארד הציע שיום אחד רקטה תגיע עד הירח. | גּוֹדַארְד הציע שיום אחד רקטה תגיע עד הירח. |
| a3 | 0:17 | העיתון קבע שזה בלתי אפשרי: בחלל אין אוויר, ולרקטה אין במה להישען. |  |
| a4 | 0:22 | מי שחושב אחרת, כתבו שם, לא מכיר את היחס בין פעולה לתגובה. |  |
| a5 | 0:28 | ארבעים ותשע שנים אחר כך, ביולי 1969, אפולו 11 יצאה לדרכה אל הירח. | ארבעים ותשע שנים אחר כך, בְּיוּלִי אלף תשע מאות שישים ותשע, אפולו אחת עשרה יצאה לדרכה אל הירח. |
| a6 | 0:35 | למחרת פרסם העיתון תיקון קצר: עכשיו ברור שרקטה יכולה לפעול בריק. הטיימס מצטער על הטעות. | לְמָחֳרָת פרסם העיתון תיקון קצר: עכשיו ברור שרקטה יכולה לפעול בָּרִיק. הטיימס מצטער על הטעות. |
| b1 | 0:43 | אז על מה רקטה נשענת בריק? דמיינו אסטרונאוטית שמרחפת בחלל, ובידיה שק של כדורים. | אז על מה רקטה נשענת בָּרִיק? דמיינו אסטרונאוטית שמרחפת בחלל, ובידיה שַׂק של כדורים. |
| b2 | 0:50 | היא זורקת כדור אחד לאחור, ומתחילה לנוע קדימה. |  |
| b3 | 0:54 | היא לא נשענה על אוויר, ולא על קיר. היא נשענה על הכדור עצמו: הכדור דחף אותה, בדיוק כמו שהיא דחפה אותו. |  |
| b4 | 1:03 | עוד כדור, ועוד דחיפה. כל זריקה מוסיפה לה עוד קצת מהירות. |  |
| b5 | 1:08 | רקטה עושה את אותו הדבר, רק עם גז. מנוע של משגר זורק לאחור כ-300 קילוגרם של גז חם בכל שנייה, במהירות של כ-3 קילומטרים בשנייה. | רקטה עושה את אותו הדבר, רק עם גז. מנוע של מְשַׁגֵּר זורק לאחור כשלוש מאות קילוגרם של גז חם בכל שנייה, במהירות של כשלושה קילומטרים בשנייה. |
| b6 | 1:18 | והאוויר? הוא לא עוזר לה בכלל, רק מפריע. בריק, אותו מנוע דוחף אפילו חזק יותר. | והאוויר? הוא לא עוזר לה בכלל, רק מפריע. בָּרִיק, אותו מנוע דוחף אפילו חזק יותר. |
| c1 | 1:26 | אבל לזרוק מסה לאחור עולה ביוקר. כל קילוגרם של גז היה קודם חלק מהרקטה, והיא הייתה צריכה לסחוב ולהאיץ גם אותו. | אבל לזרוק מסה לאחור עולה בְּיוֹקֶר. כל קילוגרם של גז היה קודם חלק מהרקטה, והיא הייתה צריכה לסחוב ולהאיץ גם אותו. |
| c2 | 1:35 | במשגר שמגיע למסלול, יותר מ-90 אחוזים מהמסה בהמראה הם דלק. | בִּמְשַׁגֵּר שמגיע למסלול, יותר מתשעים אחוזים מהמסה בהמראה הם דלק. |
| c3 | 1:40 | וגם הלוויין עצמו נושא דלק. בלוויין תקשורת, הדלק יכול להיות כמחצית מהמסה שלו בשיגור. |  |
| c4 | 1:47 | כמות הדלק הזאת קובעת כמה זמן הלוויין יחיה, ומה הוא יוכל לעשות במסלול. | כמות הדלק הזאת קובעת כמה זמן הלוויין יִחְיֶה, ומה הוא יוכל לעשות במסלול. |
| d1 | 1:53 | בפרק הקודם, כל שינוי מסלול קיבל מספר אחד: Δv, שינוי המהירות שהוא דורש. | בפרק הקודם, כל שינוי מסלול קיבל מספר אחד: דֶּלְתָּא וִי, שינוי המהירות שהוא דורש. |
| d2 | 2:00 | בפרק הזה נשאל מאיפה ה-Δv בא, ומה המחיר שלו בדלק. | בפרק הזה נשאל מאיפה הַדֶּלְתָּא וִי בא, ומה המחיר שלו בדלק. |
| e1 | 2:06 | נעשה את זה בשישה צעדים. |  |
| e2 | 2:08 | קודם נבין איך מנוע דוחף. אחר כך נכיר את המספר שמשווה בין מנועים, הדחף הסגולי. | קודם נבין איך מנוע דוחף. אחר כך נכיר את המספר שמשווה בין מנועים, הַדַּחַף הַסְּגוּלִי. |
| e3 | 2:15 | נציץ לתוך תא השריפה והנחיר, ונגזור את משוואת הרקטה, שמסבירה למה הדלק גדל כל כך מהר. | נציץ לתוך תא הַשְּׂרֵיפָה וְהַנְּחִיר, ונגזור את משוואת הרקטה, שמסבירה למה הדלק גדל כל כך מהר. |
| e4 | 2:22 | נראה איך משגר מגיע למסלול בשלבים, ובסוף נבחר את המנוע המתאים לכל משימה. | נראה איך מְשַׁגֵּר מגיע למסלול בשלבים, ובסוף נבחר את המנוע המתאים לכל משימה. |
| e5 | 2:28 | ונתחיל בשאלה של 1920: על מה רקטה נשענת, כשאין סביבה כלום? | ונתחיל בשאלה של אלף תשע מאות ועשרים: על מה רקטה נשענת, כשאין סביבה כלום? |

## Checks done

- Four narration takes recorded with ElevenLabs (eleven_v4, voice Itamar) and transcribed with ElevenLabs Scribe; every word of the transcript matched the script (differences only in digits, the name Goddard, and "Δv" read as "דלתא וי"; STT_SAME in the script).
- Stills of every scene checked on contact sheets before recording, and again from the rendered MP4 (layout, Hebrew text, no overlaps).
- Facts only from the chapter text and its fact log (plan/01-sources.md); unclassified public sources only.
