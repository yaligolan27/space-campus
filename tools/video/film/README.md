# הסרטונים של הנדסת חלל (מפרק 4 והלאה)

כל סרטון הוא קובץ אחד ב-`films/`. המנוע (`film.js`) מצייר כל תמונה לפי הזמן בלבד, ולכן אפשר לצייר אותה במחשב אחד או בעשרה.

## איך בנוי סרטון

מ-24.12.2026, אחרי שהגרסה הראשונה (חידה, מוזיקה ואפקטים) נדחתה: היא נראתה טוב ולא לימדה. סרטון מלמד, והצופה יודע בכל רגע מה רואים ולמה.

1. **מיד בפתיחה:** איזה פרק, איזה נושא, ומה נדע בסוף.
2. **כותרת קבועה למעלה** אומרת באיזה חלק אנחנו (`parts`). בסרטון של נושא החלקים נקראים בשמות הצעדים שבאים אחריו בנושא.
3. **קודם הרעיון, אחר כך הדוגמה.** טענה אחת בכל חלק, והמשפטים מחוברים: "כי", "ולכן".
4. **מה שמזכירים מסומן בתמונה** באותו רגע, עם אותן מילים. אותו לוויין לאורך כל הסרטון, ומעט חיתוכים.
5. **משפט המפתח של כל חלק** נשאר על המסך בשקט, כ-3 שניות (`rule`).
6. **בסוף:** חזרה קצרה על כל החלקים, ומשפט שמעביר לצעד הראשון של הנושא.

רק קול: בלי מוזיקה ובלי אפקטים. לכל היותר עצירה אחת של "נסו לנחש". 3 עד 6 דקות. סרטון פתיחה של פרק: למה זה חשוב, שתי השאלות של הפרק, התשובה בציור אחד, ומה לומדים בכל נושא. סרטון סיום עונה עליהן ומחבר.

כל שורה של הקריינות כתובה בשתי השפות, עם אותם סימונים ובאותו סדר: `[מזהה, אנגלית, עברית, שניות של שקט אחריה, עברית כתובה אם היא שונה מהמדוברת]`. כך אותו סרטון מוקלט באנגלית או בעברית בלי לצייר אחרת. `מילה{sound}` אומר לקול העברי איך להגות מילה שהוא טועה בה, גם כשהיא כתובה באותיות לועזיות (`Skylab{…}`). כשהקריינות באנגלית, העברית היא הכתוביות: שורה אחת גדולה, ולכן מתחת ל-`y = 975` הסצנה לא שמה דבר.

## איך מכינים

| שלב | פקודה |
|---|---|
| כותבים את `films/<שם>.js` ושורה ב-`../videos.json` | |
| מקליטים ב-GitHub: סרטון, שפה וקריין ב-`../voice-queue.json`, דוחפים, ומורידים את כל קובצי ה-`voice-…` לתיקיית עבודה אחת | |
| או מקליטים כאן (כ-3.5 שניות עבודה לכל שנייה של קול, ו-7 ג'יגה זיכרון) | `python3 tools/video/film/speak.py <שם> <תיקיית עבודה> --lang en --voice tools/video/film/voices/man.wav` |
| בונים את הקול השלם, את לוח הזמנים ואת הכתוביות | אותה פקודה, עם `--only-clock` |
| חותכים את קטעי הסרט של נאס"א, ישר מהשרת | `python3 tools/video/film/footage.py <שם>` |
| מסתכלים: תמונה כל 5 שניות, או ברגעים מסוימים | `node tools/video/film/stills.js <שם> <תיקייה> 5s --sheet 6` |
| מציירים ב-GitHub: השם ב-`../render-queue.json`, ודוחפים | |
| מוסיפים את הקול לסרט שחזר | `tools/video/add_sound.sh <תיקיית הסרט> <תיקיית עבודה> <out> en` |
| שמים בפרק: סרט, תמונת פתיחה, תסריט, אורך | `python3 tools/video/film/publish.py <שם> <תיקיית עבודה>` |

הקול הוא של VoxCPM2 (OpenBMB), מודל פתוח ברישיון Apache-2.0, ולכן הוא בלי עלות. התקנה: הפקודות שב-`.github/workflows/record-voice.yml`. הקריינים ב-`voices/` נוצרו באותו מודל מתיאור במילים, ולא מאדם אמיתי. קובץ `.txt` ליד הקלטה הוא המילים שלה: הקריין ממשיך ממנה, באותו קצב. `voice.py` ו-`sound.py` (קול של Edge, מוזיקה ואפקטים) שייכים לסרטונים הקודמים.

אחרי `publish.py`: `tools/assemble.py`, `tools/build.py` ו-`tools/build_web.sh` כרגיל.

## מה יש למנוע

ההסבר המלא עומד ליד כל פונקציה ב-`film.js`. בקיצור, `F` נותן:

- **רגעים:** `'row'`, `'row.cue'` (המילה שאחרי `|cue|` בטקסט), `'row.end'`, עם `+1.2` או `-0.4`.
- **תמונות:** `photo` (צילום של הפרק עם עומק, או `film/…` מתוך `pics/`), `clip` (סרט אמיתי), `port` ו-`window` (החלון העגול של הקמפוס).
- **הלוויין:** `sat` מצייר את `Sat3` של הפרקים. דגמים נוספים, כמו טלסקופ החלל Hitomi, ב-`parts.js`. שם נמצאת גם `bath`, האמבטיה של פרק 5: גובה המים, החור, הברז, ואם רוצים, גם כמה יוצא.
- **הדגמות:** `sim(id, { st: … })` מפעיל הדגמה של הפרק לפי הקריינות, עם אותם מצבים (`data-state`) שהטקסט משתמש בהם. כש-`st` הוא פונקציה, היא מחשבת את המצב מהזמן שהיא מקבלת (`function (t) {…}`), ולא מ-`F.t`: המנוע מריץ אותה גם על רגעים שלפני התמונה. `crop` מראה רק חלק מההדגמה, ו-`fade: [שמאל, ימין, למעלה, למטה]` ממיס את השוליים שלו אל הרקע, כדי שלא יהיה קצה חד.
- **מילים:** `say`, `term`, `num`, `sum`, `tag`, `title`, `take` (רשימה של חזרה; `plain` כשאין לדברים סדר), ו-`rule` (משפט המפתח, לבד על המסך: כל שאר הטקסט נגמר כשהוא מתחיל).
- **החלונות של הנושא:** `windows` מצייר 2 עד 6 חלונות עגולים בשורה, אחד לכל חלק: פעם אחת בפתיחה ("מה נדע בסוף") ופעם בסיום ("כל החלקים יחד").

הצילומים ב-`pics/` הם של נאס"א (רשות הכלל): `mocr-night` S70-34902 ו-`mocr-group` S70-35014 (חדר הבקרה ביוסטון באפריל 1970), `viking-lander` PIA09703 (דגם של הנחתת, NASA/JPL-Caltech/University of Arizona), `curiosity` PIA22207 (NASA/JPL-Caltech/MSSS), `mro` PIA04916 (הדמיה, NASA/JPL), `image-aurora` GSFC_20171208_Archive_e001871, `relay` תמונה מתוך GSFC_20140128_GPM_m11431_Data_Downpour (הדמיה, NASA Goddard), `earthrise` AS08-14-2383, `moon` AS08-12-2193, `apollo13` AS13-59-8500, `kepler` PIA20698, `soho` PIA18170, `aquarius` AS13-59-8562, `parachutes` S70-35652, `splash` S70-35651, `ldef-arm` 41C-36-1618, `ldef-free` 8898994, `ldef-window` STS32-541-008, `columbia` 9001337, `prominence` PIA03149, ומתחנת החלל Skylab ב-1973: `sky-launch` S73-26912, `sky-bare` SL2-04-248, `sky-sew` S73-26047, `sky-cloth` S73-26046, `sky-hatch` SL2-01-111, `sky-shade` SL4-143-4707. מתחנת החלל הבינלאומית: `iss-far` iss056e201248, `iss-near` iss056e201388, `iss-arm` s135e007515, `iss-walk` s135e007655. מהירח: `rover-dust` AS17-147-22526, `rover-maps` AS17-137-20979, `rover-cernan` AS17-134-20476, `rover-lander` AS17-147-22527, `cernan-suit` AS17-145-22224, `houston-maps` S72-55170, `young-moon` AS16-113-18339. ממעבורת החלל: `sts1-launch` S81-30463, `sts1-crew` 79PC0271, `sts1-tiles` STS001-008-0289, `sts1-landing` S81-30734, `columbia-bay` 61C-39-002, `shuttle-top` ISS022-E-060672, `shuttle-dawn` ISS022-E-062672. מטלסקופ ווב: `webb-launch` NHQ202112250010, `webb-lake` NHQ202112250009, `webb-deep` webb_first_deep_field, `webb-carina` carina_nebula (נאס"א, ESA, CSA, STScI), `webb-book` GSFC_20171208_Archive_e000964, `webb-shield` GSFC_20171208_Archive_e001023, `webb-chamber` GSFC_20171208_Archive_e000032, `webb-harvey` GSFC_20171208_Archive_e000004. מהמסעות לכוכבי הלכת: `gal-climb` S34-S-026, `gal-bay` S34-71-00R, `io` PIA02309, `europa` PIA19048, `jupiter` PIA04866, `mars-chalk` PIA14033 (Dan Goods), `planet-jupiter` PIA22946, `planet-saturn` PIA11141, `planet-uranus` PIA18182, `planet-neptune` PIA01492, `planet-pluto` PIA19952 (נאס"א/JPL-Caltech, SwRI, MSSS, SSI, JHUAPL). מאפולו 11: `eagle-dish` AS11-44-6642, `moon-camp` AS11-40-5948, והירח המלא `moon-disc` GSFC_20171208_Archive_e001861. מהמסע של New Horizons: `pluto` PIA19952, `pluto-haze` PIA21590 (נאס"א, JHUAPL, SwRI), `nh-launch` KSC-06pd0082 (Ken Thornsley), `nh-room` KSC-05pd2313. כדור הארץ בלילה, כפי שצילם אותו Suomi NPP באפריל ובאוקטובר 2012: `night-york` GSFC_20171208_Archive_e001587, `night-earth` ו-`night-north` e001591, `night-tokyo` e001592 (NASA Earth Observatory, NOAA NGDC). ותמונת הסופה `gladys` היא של הלוויין Nimbus 1, 18.9.1964 (NSIDC/CIRES, Nimbus Data Rescue Project). לפרקים 4 ו-5 נוספו: `apollo13-sm` (קטע מתוך AS13-59-8500), `apollo17-csm` AS17-145-22254, `hubble-first` STS061-79-072, `glow-ball` 0004411 (מרכז מרשל של נאס"א, Electrostatic Levitator) ו-`planet-mercury` PIA15162 (נאס"א, Johns Hopkins APL, Carnegie Institution of Washington). לפתיחה של פרק 6: `crowd`, רצועה מתוך NHQ20261024_admin_0007 (נאס"א, Jillian Gutierrez): הקהל באצטדיון, בלי מה שמעליו. לנושא 1 של פרק 6: `cloud`, ענן אחד שנחתך מתוך `gal-climb`, ו-`squeeze-1`, `squeeze-3`, `squeeze-12`: אותו שדה בקנזס מצילומי האוויר של NAIP (משרד החקלאות של ארצות הברית, רשות הכלל), במקור, אחרי דחיסה פי 3 ואחרי דחיסה פי 12, באותה שיטה שבהדגמה של הנושא. לנושא 4 של פרק 6: `sdo` PIA18169 (NASA/GSFC), הדמיה של הלוויין SDO. לפתיחה של פרק 7: `cows` jsc2000-04815 (פרות מול משגר Saturn V ביוסטון) ו-`car` KSC-2014-1046 (NASA/Kim Shiflett). לנושא 1 של פרק 7: `leaf` ISS006-E-44985 (עלה עם טיפת מים בתחנת החלל, 2003), `lettuce` ISS050-E-013231 (קטיף חסה בתחנת החלל, 2016) ו-`landsat-bay` ARC-1972-AC78-1116 (הדפסה מקורית של תמונה מ-Landsat 1, אזור סן פרנסיסקו, 6.10.1972). לנושא 2 של פרק 7: `webb-people` GSFC_20171208_Archive_e000162 (NASA/Goddard: המראה של טלסקופ ווב ושני טכנאים לידה) ו-`levant`, מזרח הים התיכון ב-15.7.2023 (NASA Worldview, הלוויין Terra, MODIS). לנושא 3 של פרק 7: `rocks`, הרכבה להסבר משני צילומי אוויר (USDA NAIP, שירות המפות של USGS): סלע ליד Pebble Beach בתוך ים כהה ליד איי Farallon. בכל אחד משלושת הריבועים הסלע תופס שביעית מהשטח. לנושא 4 של פרק 7: `kansas-cloudy` ו-`kansas-clear`, אותם שדות בדרום-מערב קנזס ב-3.8.2023 וב-29.7.2023 (NASA GIBS, שכבת HLS מהלוויין Sentinel-2), ו-`kansas-marks`: סימון העננים והצללים, שחושב מההשוואה בין שתי התמונות. לנושא 5 של פרק 7: `equator` ו-`plains`, מפת כדור הארץ בלי עננים (NASA GIBS, שכבת Blue Marble, הובהרה); `goes-day`, 24 תמונות של כדור הארץ מהלוויין GOES-East ב-20.12.2026, אחת לכל עשר דקות (NOAA, דרך NASA GIBS, שכבת GeoColor; המפה השטוחה הוחזרה לעיגול שהלוויין רואה); `doves-earth` ו-`doves-near`, שני לוויינים קטנים של Planet שיוצאים מתחנת החלל באוגוסט 2014 (NASA, ISS040-E-103545 ו-ISS040-E-102425). לנושא 6 של פרק 7: `idaho-night`, שריפות באיידהו ובמונטנה בלילה, 29.8.2012 (NASA Earth Observatory, GSFC_20171208_Archive_e001621, הלוויין Suomi NPP, VIIRS); `fire-line`, שריפת יער ליד Castleberry שבאלבמה בתת-אדום, 19.3.2025 (NASA/JPL-Caltech, PIA26497, AVIRIS-3 ממטוס); `storms`, ארבע תמונות של הסערה מעל דרום ברזיל, מ-29.4 עד 2.5.2024 (NASA GIBS, VIIRS); `alegre`, פורטו אלגרה ב-2.3.2024 (NASA GIBS, שכבת HLS, מבוסס על נתוני Copernicus Sentinel-2); `two-boats`, הרכבה להסבר: שתי סירות מצילום אוויר של נמל סנטה קרוז (USDA NAIP) במרחק 24 מטרים זו מזו, על ים מחושב. `orchard`, מטע בעמק המרכזי של קליפורניה, צילום אוויר ברוחב 240 מטרים (USDA NAIP, דרך USGS; מרכז 36.6106 צפון, 119.4288 מערב), ובסרט הוא מחושב מחדש לפיקסלים של 5 ושל 2.5 מטרים. תמונות המכ"ם וההצפה באות מ-`campus/assets/ground/` (מבוסס על נתוני Copernicus Sentinel-1 ו-Sentinel-2).
