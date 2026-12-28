# פרק 6: מקורות ומספרים

כל המקורות פתוחים לציבור. המספרים של הלוויין שלנו הם בחירה שלנו בתוך טווחים של רכיבים אמיתיים, ומחושבים יחד ב-`sims/01-link.js`.

| עובדה | מקור |
|---|---|
| Galileo: האנטנה הגדולה לא נפתחה ב-1991. האנטנה הקטנה נתנה 10 ביטים בשנייה, ואחרי דחיסה, קודים חדשים וחיבור של צלחות כמה מאות עד אלף ביטים בשנייה | NASA Science, Galileo; JPL DESCANSO, "Galileo Telecommunications" |
| תחום 8,025 עד 8,400 מגה-הרץ ללווייני תצפית | ITU Radio Regulations; NASA State-of-the-Art, Communications |
| ספיגה של האטמוספרה: חמצן סביב 60 ג'יגה-הרץ, אדי מים סביב 22 | ITU-R P.676 |
| דעיכת גשם לפי תדר ועוצמה | ITU-R P.838, P.618 |
| הפסד המרחק, הגבר של צלחת, רעש תרמי, גבול שאנון | Wertz ואחרים, "Space Mission Engineering: The New SMAD"; Maral ו-Bousquet |
| שגיאות לפי אנרגיה לביט, BPSK / QPSK / 8PSK / 16 מצבים | נוסחאות סגורות; נבדקו מול טבלאות מקובלות |
| Voyager 1: משדר של כ-22 ואט ([NASA](https://science.nasa.gov/photojournal/voyager-signal-spotted-by-earth-radio-telescopes/)), צלחת של 70 מטר, 160 ביטים בשנייה, כ-26 מיליארד ק"מ | NASA Voyager Mission Status |
| סבאלברד: קו רוחב 78, יותר מ-160 אנטנות (אוגוסט 2024), רואה לוויינים קוטביים בכל הקפה | [ESA](https://www.esa.int/ESA_Multimedia/Images/2024/08/KSAT_ground_station_in_Svalbard); Kongsberg Satellite Services; NASA |
| Sputnik 1: Guier ו-Weiffenbach חישבו את המסלול מעקומת הדופלר, ומשם נולד הניווט בלוויינים | Johns Hopkins APL Technical Digest |
| IMAGE השתתק בדצמבר 2005, ונמצא בינואר 2018 בידי חובב | NASA |
| Viking 1: תוכנה לסוללה שנשלחה ב-11 בנובמבר 1982 מחקה את נתוני הכיוון של האנטנה | NASA |
| הרובר Curiosity מעביר את רוב הנתונים דרך לוויינים סביב מאדים | NASA Mars Exploration |
| הצילום של החווה בהדגמת הדחיסה | USDA NAIP / USGS, נחלת הכלל |
| שמונה הצילומים של "כמה ואט באמת צריך": גרינלנד, צפון ברזיל, המפגש של Negro ו-Branco, הנהר Mamoré, המלחה Uyuni, המלחה Antofalla, אגם General Carrera, פטגוניה. כל אחד 60 על 160 ק"מ, עד 175 ק"מ ממסלול אחד של הלוויין שלנו | Landsat 8 ו-9 ו-Sentinel-2 (HLS), דרך NASA GIBS; הימים ב-`tools/figures3d/photos.py strips` |
| הצילומים בפרק | NASA, כל אחד עם הקישור שלו ב-`img/credits.json` |

**חישובים של הלוויין שלנו:** מרחק 2,155 ק"מ ב-10 מעלות מעל האופק; הפסד 177.4 דציבלים; צלחת 30 ס"מ 25.6; תחנה 5 מטר 50.1; רעש 131 קלווין;
אנרגיה לביט 26.7; מרווח 22.2 (גשם של 25 מ"מ בשעה: 14.0; אנטנה רחבה ב-200 מגה-ביט: 4.6). יממה של מעברים מחושבת בצעדים של 10 שניות:
סבאלברד 97 דקות, שני קטבים 172, קו רוחב 32 כ-30.
