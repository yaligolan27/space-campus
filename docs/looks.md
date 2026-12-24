# "עיצוב המערכת": רקע, צבעים וגופן

כל האפשרויות נמצאות במסך אחד, `#/settings/look` (`lookScreen()` ב-`maslul/app.js`), ובהגדרות יש רק שורה אחת שמובילה אליו (`lookRow()`). לחיצה נראית מיד במסך עצמו. הבחירה נשמרת כערך אחד, `campus:look = {c, b, f}` (צבעים, רקע, גופן), עוברת עם החשבון בין מכשירים, ומוחלת על `<html>` (`data-look`, `data-sky`, `data-font`) עוד לפני הציור הראשון. הלוגו אחד לכולם. עמוד הכניסה, מסך ההתחברות ועמוד החשבון תמיד בעיצוב הרגיל.

**הכלל:** כל אפשרות משנה משהו שרואים בקמפוס, גם בטלפון. אפשרות שלא משנה כלום, או שנראית כמו אפשרות אחרת, יורדת (בקשה מ-24.12). סעיף 8b של `tools/e2e_maslul.mjs` לוחץ על כל רקע, צבע וגופן ובודק שהם באמת הופיעו.

| מה | איפה מוסיפים | מה נבדק |
|---|---|---|
| ערכת צבעים | שורה ב-`looks` ב-`engine/looks.json`: מזהה, שם, ו-35 הצבעים של `set` | הבנייה נופלת אם טקסט לא קריא (4.5:1) או צורה לא נראית (3:1) |
| רקע | שורה ב-`skies` ב-`engine/looks.json`: מזהה `id`, שם `n`, והצבעים שבאים איתו `c`; ושלושה קבצים ב-`maslul/media/sky/` | הבנייה נופלת אם חסר קובץ או שהצבעים לא קיימים |
| גופן | שורה ב-`FONTS` ב-`maslul/app.js`, `[data-font]` ב-`maslul/app.css`, והקבצים ב-`campus/assets/fonts/` | סעיף 8b נופל אם הוא לא נטען, או שהמילים יוצאות בו באותו רוחב כמו בגופן אחר |

הצבעים של `set` הם אותם תפקידים שב-`maslul/maslul-tokens.css` (`bg`, `sf`, `ink`, `pri`, `sun`…). `tools/build_looks.py` כותב מהם את `looks.css`, ובמסכים לא כותבים צבע במספר אלא רק במשתנה. שני תפקידים שומרים על המשמעות שלהם בכל ערכה: `pri` הוא הכפתור הראשי ומה שהושלם, ו-`sun` הוא רק "אתם כאן" ומה שמחכה לכם.

## רקע

רקע הוא צילום אמיתי אחד: בלי אנשים, ובנושא שרואים במבט ראשון. בחירה ברקע מביאה איתה את הצבעים שלו (`c`), ומי שרוצה בוחר אחר כך צבעים אחרים.

- `<id>.webp`, רחב, 2400×1500. מה שמעניין בו עומד משמאל, כי המילים עומדות מימין.
- `<id>-t.webp`, גבוה, לטלפון, 1080×2200. מה שמעניין בו עומד למעלה.
- `<id>-s.webp`, הדוגמה העגולה במסך.
- מפת עומק לשני הראשונים: `python3 tools/photo_depth.py maslul/media/sky/<id>.webp maslul/media/sky/<id>-t.webp`. תמיד עם שמות: בלי שמות הכלי בונה מחדש גם מפות אחרות.

הרקע ממלא את דף הבית, את ההגדרות, את הקורסים הפרונטליים, את יצירת הקשר וכל מסך עם תפריט שאין לו צילום משלו: `backdrop()` ו-`beside()` ב-`maslul/app.js`. קורס, נושא, מבחן והתרגול היומי שומרים על הצילום שלהם, וגם ב"ההתקדמות שלי" עומדים השמיים של הלומד. מסך חדש שמציג צילום כללי קורא ל-`backdrop()`, ולא ל-`photo()`. מעל הצילום עומד הצל של המסך (`#bg`), והוא מה שמשאיר כל מילה קריאה. לבדיקה של כל המסכים וכל החשבונות עם רקע: `node tools/e2e_crawl.mjs --quick --look '{"b":"earth"}'`.

## השמיים של הלומד

במסך "ההתקדמות שלי" לא עומד הרקע שנבחר, אלא השמיים של הלומד (`maslul/sky.js`): כל נושא שהושלם מדליק כוכב אמיתי, וקבוצות כוכבים נשלמות אחת אחרי השנייה, אוריון ראשון. כוכב שנדלק מאז הביקור הקודם נדלק מול העיניים, פעם אחת (`campus:sky`, לפי חשבון). הנתונים (`mine.json`, `mine-haze.webp`) נוצרים ב-`tools/sky_chart.py`, ושם גם הסדר של הקבוצות. `tools/test_sky.mjs` נופל כשיש בקמפוס יותר נושאים מכוכבים, ואז מוסיפים קבוצה בסוף הסדר. התנועה נבדקת ב-`node tools/e2e_fx.mjs --only 11`.

## מקורות

| קובץ | מקור |
|---|---|
| `mars` | חצי הכדור של מאדים, Viking: NASA/JPL/USGS, PIA00407 |
| `moon` | ארטמיס 1, ‏art001e002164: NASA |
| `jupiter` | Cassini: NASA/JPL/Space Science Institute, PIA04866 |
| `saturn` | Cassini: NASA/JPL/Space Science Institute, PIA11667 |
| `sun` | Solar Dynamics Observatory: NASA/GSFC, ‏GSFC_20171208_Archive_e001505 |
| `nebula` | Webb, ערפילית קארינה: NASA, ESA, CSA, STScI |
| `bubble` | Hubble, ערפילית הבועה: NASA, ESA, Hubble Heritage, ‏GSFC_20171208_Archive_e000383 |
| `galaxy` | Hubble, ‏M51: NASA, ESA, ‏GSFC_20171208_Archive_e001925 |
| `milky` | ESO/S. Brunier, ‏eso0932a, רישיון CC BY 4.0 |
| `aurora` | תחנת החלל, ‏iss030e119777: NASA |
| `earth` | הנילוס וישראל בלילה, תחנת החלל, ‏iss040e073872: NASA |
| `trails` | תחנת החלל, ‏54054828189: NASA |
| `stars`, `stars-nw`, `mine` | מיקום, בהירות וצבע אמיתיים של כוכבים וקווי הקבוצות: d3-celestial, © 2015 Olaf Frohn, רישיון BSD 3-Clause (`maslul/media/sky/LICENSE-d3-celestial.txt`) |
| `mine-haze` | NASA/Goddard Scientific Visualization Studio, Deep Star Maps 2020 |
| הגופנים | Rubik, ‏Frank Ruhl Libre, ‏IBM Plex Sans Hebrew, ‏Fredoka, ‏Playpen Sans Hebrew: רישיון SIL OFL |
