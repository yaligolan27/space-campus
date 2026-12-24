# הסרטונים של הנדסת חלל (מפרק 4 והלאה)

כל סרטון הוא קובץ אחד ב-`films/`. המנוע (`film.js`) מצייר כל תמונה לפי הזמן בלבד, ולכן אפשר לצייר אותה במחשב אחד או בעשרה.

## איך בנוי סרטון

חידה אחת, שאלה אחת, 3 עד 5 דקות:

1. **אירוע אמיתי** (15 עד 30 שניות), בצילום או בסרט אמיתי. נגמר בשאלה של הסרטון, שורה אחת בעברית.
2. **הרעיון השגוי הנפוץ**, ורואים אותו נכשל.
3. **שלוש או ארבע סצנות**, רעיון אחד בכל אחת: קודם רואים, אחר כך השם, ורק אז המספר. על אותו לוויין תלת-ממדי ועל אותן הדגמות שהלומד יזיז מיד אחר כך.
4. **מספר אחד** שמחשבים שורה אחרי שורה.
5. **חוזרים לאירוע**, ועכשיו מבינים אותו.
6. **שלושה דברים לקחת**, ומשפט שמעביר לניחוש הראשון של הנושא.

מסך מלא וכהה, מעט מילים גדולות. כל מה שכתוב על המסך בעברית, הקריינות באנגלית. ענבר הוא רק "כאן". הקצב: 140 עד 150 מילים בדקה, עם הפסקה אחרי כל רעיון. לא שואלים את הצופה שאלה אחרי שאלה.

סרטון פתיחה של פרק: האירוע, השאלה של הפרק, למה זה חשוב, ומפת הנושאים. סרטון סיום: עונה עליה ומחבר את הנושאים.

## איך מכינים

| שלב | פקודה |
|---|---|
| כותבים את `films/<שם>.js` ושורה ב-`../videos.json` | |
| מקליטים (שירות הקול מנתק לפעמים: מריצים שוב, מה שהוקלט נשמר) | `python3 tools/video/film/voice.py <שם> <תיקיית עבודה>` |
| חותכים את קטעי הסרט של נאס"א, ישר מהשרת | `python3 tools/video/film/footage.py <שם>` |
| מסתכלים: תמונה כל 5 שניות, או ברגעים מסוימים | `node tools/video/film/stills.js <שם> <תיקייה> 5s --sheet 6` |
| מערבבים קול, מוזיקה ואפקטים (אחרי כל שינוי בקריינות) | `python3 tools/video/film/sound.py <שם> <תיקיית עבודה>` |
| מציירים ב-GitHub: השם ב-`../render-queue.json`, ודוחפים | |
| מוסיפים את הקול לסרט שחזר | `tools/video/add_sound.sh <תיקיית הסרט> <תיקיית עבודה> <out> en` |
| שמים בפרק: סרט, תמונת פתיחה, תסריט, אורך | `python3 tools/video/film/publish.py <שם> <תיקיית עבודה>` |

אחרי `publish.py`: `tools/assemble.py`, `tools/build.py` ו-`tools/build_web.sh` כרגיל.

## מה יש למנוע

ההסבר המלא עומד ליד כל פונקציה ב-`film.js`. בקיצור, `F` נותן:

- **רגעים:** `'row'`, `'row.cue'` (המילה שאחרי `|cue|` בטקסט), `'row.end'`, עם `+1.2` או `-0.4`.
- **תמונות:** `photo` (צילום של הפרק עם עומק, או `film/…` מתוך `pics/`), `clip` (סרט אמיתי), `port` ו-`window` (החלון העגול של הקמפוס).
- **הלוויין:** `sat` מצייר את `Sat3` של הפרקים. דגמים נוספים, כמו טלסקופ החלל Hitomi, ב-`parts.js`.
- **הדגמות:** `sim(id, { st: … })` מפעיל הדגמה של הפרק לפי הקריינות, עם אותם מצבים (`data-state`) שהטקסט משתמש בהם.
- **מילים:** `say`, `term`, `num`, `sum`, `tag`, `title`, `take`.

הצילומים ב-`pics/` הם של נאס"א (רשות הכלל): `earthrise` AS08-14-2383, `moon` AS08-12-2193, `apollo13` AS13-59-8500, `kepler` PIA20698, `soho` PIA18170, `aquarius` AS13-59-8562, `parachutes` S70-35652, `splash` S70-35651, `ldef-arm` 41C-36-1618, `ldef-free` 8898994, `ldef-window` STS32-541-008, `columbia` 9001337, `prominence` PIA03149, ומתחנת החלל Skylab ב-1973: `sky-launch` S73-26912, `sky-bare` SL2-04-248, `sky-sew` S73-26047, `sky-cloth` S73-26046, `sky-hatch` SL2-01-111, `sky-shade` SL4-143-4707. מתחנת החלל הבינלאומית: `iss-far` iss056e201248, `iss-near` iss056e201388, `iss-arm` s135e007515, `iss-walk` s135e007655. מהירח: `rover-dust` AS17-147-22526, `rover-maps` AS17-137-20979, `rover-cernan` AS17-134-20476, `rover-lander` AS17-147-22527, `cernan-suit` AS17-145-22224, `houston-maps` S72-55170, `young-moon` AS16-113-18339. ממעבורת החלל: `sts1-launch` S81-30463, `sts1-crew` 79PC0271, `sts1-tiles` STS001-008-0289, `sts1-landing` S81-30734, `columbia-bay` 61C-39-002, `shuttle-top` ISS022-E-060672, `shuttle-dawn` ISS022-E-062672. מטלסקופ ווב: `webb-launch` NHQ202112250010, `webb-lake` NHQ202112250009, `webb-deep` webb_first_deep_field, `webb-carina` carina_nebula (נאס"א, ESA, CSA, STScI), `webb-book` GSFC_20171208_Archive_e000964, `webb-shield` GSFC_20171208_Archive_e001023, `webb-chamber` GSFC_20171208_Archive_e000032, `webb-harvey` GSFC_20171208_Archive_e000004. מהמסעות לכוכבי הלכת: `gal-climb` S34-S-026, `gal-bay` S34-71-00R, `io` PIA02309, `europa` PIA19048, `jupiter` PIA04866, `mars-chalk` PIA14033 (Dan Goods), `planet-jupiter` PIA22946, `planet-saturn` PIA11141, `planet-uranus` PIA18182, `planet-neptune` PIA01492, `planet-pluto` PIA19952 (נאס"א/JPL-Caltech, SwRI, MSSS, SSI, JHUAPL). מאפולו 11: `eagle-dish` AS11-44-6642, `moon-camp` AS11-40-5948, והירח המלא `moon-disc` GSFC_20171208_Archive_e001861. מהמסע של New Horizons: `pluto` PIA19952, `pluto-haze` PIA21590 (נאס"א, JHUAPL, SwRI), `nh-launch` KSC-06pd0082 (Ken Thornsley), `nh-room` KSC-05pd2313. כדור הארץ בלילה, כפי שצילם אותו Suomi NPP באפריל ובאוקטובר 2012: `night-york` GSFC_20171208_Archive_e001587, `night-earth` ו-`night-north` e001591, `night-tokyo` e001592 (NASA Earth Observatory, NOAA NGDC). ותמונת הסופה `gladys` היא של הלוויין Nimbus 1, 18.9.1964 (NSIDC/CIRES, Nimbus Data Rescue Project).
