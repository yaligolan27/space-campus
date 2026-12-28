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

## בדיקה מול המקור, 28.12.2026

כל שורה היא משפט מהקורס שהונח ליד המקור עצמו: דף שנפתח באותו יום, או עמוד בספר שנקרא שוב. "קרוב" פירושו הפרש קטן, והוא מוסבר בשורה. "תוקן" פירושו שהמקור אמר אחרת, והקורס שונה באותו יום.

| איפה | מה כתוב בקורס | מה כתוב במקור | המקור | התוצאה |
|---|---|---|---|---|
| פתיחה | האנטנה הגדולה של Galileo לא נפתחה באפריל 1991 | אפריל 1991 | [NASA](https://science.nasa.gov/mission/galileo/) | תואם |
| פתיחה | לאנטנה של Galileo 18 צלעות, וקוטר של כמעט חמישה מטרים | 18 צלעות. 4.8 מטר לפי דף המשימה | [JPL DESCANSO](https://descanso.jpl.nasa.gov/DPSummary/Descanso5--Galileo_new.pdf) | תואם |
| פתיחה | Galileo תוכננה לשדר 134 אלף ביטים בשנייה, ונשארו כעשרה | 134.4 אלף באנטנה הגדולה, 10 בקטנה | [NASA JPL](https://descanso.jpl.nasa.gov/DPSummary/Descanso5--Galileo_new.pdf) | תואם |
| נושא 1 | לווייני תצפית משדרים בין 8,025 ל-8,400 מגה-הרץ | 8,025 עד 8,400 | [ITU, המלצה SA.1810](https://www.itu.int/dms_pubrec/itu-r/rec/sa/R-REC-SA.1810-1-201707-I!!PDF-E.pdf) | תואם |
| נושא 1 | ארגון של האו"ם, ITU, מחלק את התדרים בין המדינות | הסוכנות של האו"ם לתקשורת, מחלקת את תחומי התדר בעולם | [ITU](https://www.itu.int/en/about/Pages/default.aspx) | תואם |
| נושא 1 | בסרטון: Mariner 4 שלחה כל תמונה בקצב של שמונה ביטים בשנייה, במשך יותר משמונה שעות | 8⅓ ביטים בשנייה, כ-10 שעות לתמונה | [NASA](https://www.nasa.gov/history/55-years-ago-mariner-4-first-to-explore-mars/) | קרוב. שמונה שעות הן החישוב לתמונה עצמה |
| נושא 1 | בסרטון: את תמונת מאדים הראשונה צבעו ביד, מספר אחרי מספר, בגירי פסטל | רצועות נייר על הקיר, צבועות ביד | [NASA](https://mars.nasa.gov/resources/7324/pastels-used-for-the-first-tv-image/) | תואם |
| נושא 2 | בסרטון: כ-600 מיליון איש ראו את הנחיתה על הירח | כ-650 מיליון | [NASA](https://www.nasa.gov/history/apollo-11-mission-overview/) | קרוב |
| נושא 3 | המשדר של Voyager 1: כ-22 ואט | כ-22 ואט | [NASA](https://science.nasa.gov/?p=970789) | תוקן. היה כתוב 23 |
| נושא 3 | Voyager 1 משדרת 160 ביטים בשנייה | 160 ביטים בשנייה | [JPL DESCANSO](https://descanso.jpl.nasa.gov/DPSummary/Descanso4--Voyager_new.pdf) | תואם |
| נושא 3 | Voyager 1 צילמה את כדור הארץ מ-6 מיליארד ק"מ | 14.2.1990, ‏6 מיליארד ק"מ | [NASA](https://science.nasa.gov/mission/voyager/voyager-1s-pale-blue-dot/) | תואם |
| נושא 3 | קלוד שאנון הוכיח ב-1948 שלכל ערוץ יש קצב מרבי | יולי ואוקטובר 1948 | [המאמר של שאנון](https://www.uvm.edu/~cvincen1/files/teaching/spring2018-math382/shannon.pdf) | תואם |
| נושא 3 | קודים של היום עובדים קרוב לגבול של שאנון | קוד שעובד 0.33 דציבל מהגבול | [JPL](https://tda.jpl.nasa.gov/progress_report/42-159/159K.pdf) | תואם |
| נושא 4 | הפסד המרחק של הלוויין שלנו: 177.4 דציבלים | אותה נוסחה. חישוב חוזר: 177.4 | SMAD, עמוד 476 | תואם |
| נושא 5 | בסבאלברד עומדות יותר מ-160 אנטנות | יותר מ-160 | [ESA](https://www.esa.int/ESA_Multimedia/Images/2024/08/KSAT_ground_station_in_Svalbard) | תוקן. היה כתוב כמאה |
| נושא 5 | הלוויין IMAGE השתתק ב-2005 ונמצא ב-2018 בידי חובב | 18.12.2005, 20.1.2018 | [NASA](https://www.nasa.gov/solar-system/a-detailed-timeline-of-the-image-mission-recovery/) | תואם |
| נושא 5 | Curiosity מעביר כמעט הכול דרך לוויינים סביב מאדים | דרך הלוויינים מהר יותר ובכמות גדולה יותר | [NASA](https://science.nasa.gov/resource/curiosity-speaks-volumes/) | קרוב. העמוד לא נותן את החלק המדויק |
| נושא 5 | הניווט בלוויינים נולד מהמעקב אחרי ספוטניק | מאמר של שני החוקרים שעקבו | [Johns Hopkins APL](https://secwww.jhuapl.edu/techdigest/Content/techdigest/pdf/V18-N02/18-02-Guier.pdf) | תואם |
| נושא 5 | ממסר במסלול הגאוסטציונרי רואה את הלוויין שלנו כ-70% מהזמן, ושלושה רואים אותו כמעט תמיד | צי של ממסרים נותן קשר כמעט רצוף. ה-70% הם חישוב שלנו | [NASA](https://www.nasa.gov/mission/tracking-and-data-relay-satellites/) | תוקן. היה: ממסר אחד רואה אותו כמעט תמיד |
| נושא 5 | רובר על מאדים משדר ללוויינים שחולפים 300 עד 400 ק"מ מעליו | MRO: ‏255 עד 320 ק"מ, TGO: ‏400 ק"מ | [NASA, Mars Relay Network](https://science.nasa.gov/mars/mars-relay-network/) | תוקן. היה: 300 ק"מ |
| נושא 5 | הצליל של ספוטניק ירד מ-1,500 הרץ ל-500 בזמן המעבר | מכ-1,500 הרץ לכ-500 | [JHUAPL Technical Digest](https://secwww.jhuapl.edu/techdigest/Content/techdigest/pdf/V19-N01/19-01-Guier.pdf) | תואם |
| נושא 6 | עדכון תוכנה לסוללה של Viking 1 מחק את נתוני האנטנה, נובמבר 1982 | רצף הטעינה החדש נכתב על נתוני הכיוון של האנטנה, נובמבר 1982 | [JPL, דוח ההצלה](https://ntrs.nasa.gov/api/citations/19830017477/downloads/19830017477.pdf) | תואם |
| נושא 6 | Viking 1 שלחה את הצילום הראשון מפני מאדים דקות אחרי הנחיתה | דקות אחרי הנחיתה, 20.7.1976 | [NASA](https://science.nasa.gov/photojournal/first-photograph-taken-on-mars-surface/) | תואם |
