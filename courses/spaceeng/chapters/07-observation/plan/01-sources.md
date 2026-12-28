# פרק 7: מקורות ומספרים

כל המקורות פתוחים לציבור. המספרים של הלוויין שלנו הם בחירה שלנו בתוך טווחים של לווייני תצפית אזרחיים, ומחושבים יחד ב-`sims/01-eye.js`.

| עובדה | מקור |
|---|---|
| האי לנדסאט, שגילתה Betty Fleming משירות המיפוי של קנדה: כ-25 על 45 מטר, 20 ק"מ מחוף לברדור, מופה ב-1976 מתמונה עם פיקסל של 80 מטר, והוסיף לקנדה 68 קמ"ר של ים | The Canadian Encyclopedia; NASA Earth Observatory |
| Landsat 1: מראה שמתנדנדת, שש שורות בכל תנודה, פיקסל של 80 מטר, פס של 185 ק"מ | NASA Science, "The Multispectral Scanner System" |
| Landsat 8: 11 פסים, 12 ביטים, 185 ק"מ, מחזור של 16 ימים, 705 ק"מ | USGS, Landsat 8 |
| Sentinel-2: 290 ק"מ, 10 מטר, 13 פסים, השעה 10:30 נבחרה כפשרה בין אור לעננים, 5 ימים עם שני לוויינים | ESA, SentiWiki S2 Mission |
| WorldView-3: 617 ק"מ, 31 ס"מ בשחור-לבן ו-1.24 מטר בצבע, פס של 13.1 ק"מ, מראה של 110 ס"מ, 2,812 ק"ג | European Space Imaging; eoPortal |
| Planet: יותר ממאה לוויינים, 3 עד 4 מטר, כמעט כל היבשה כמעט כל יום | Planet documentation; ESA Third Party Missions |
| עננים מכסים בממוצע 67% מכדור הארץ, 55% מהיבשה ו-72% מהים | King ואחרים, 2013 (MODIS) |
| שריפת Dixie: 13 ביולי עד 25 באוקטובר 2021, 963,309 אקרים. תת-אדום קצר עובר דרך עשן | CAL FIRE; NASA Earth Observatory |
| התראות אש עם פיקסל של 375 מטר | NASA, VIIRS Active Fire |
| Sentinel-1: 693 ק"מ, 5.405 ג'יגה-הרץ (5.55 ס"מ), אנטנה של 12.3 מטר, 250 ק"מ | ESA, SentiWiki S1 Mission |
| Biomass: מכ"ם בגל של כ-70 ס"מ שעובר דרך כתר היער | ESA |
| ההצפה בפורטו אלגרה: גשם מ-27 באפריל 2024, שדה התעופה נסגר, יותר מ-160,000 מפונים | NASA Earth Observatory, "Floods Engulf Porto Alegre" |
| מגדלים: 172.9 מטר (סן חסינטו), 169.0 מטר (וושינגטון) | אתרי האנדרטאות; NOAA National Geodetic Survey |
| שלד של לוויין: 20% מהמסה היבשה בתקציב של SMAD, 27% בשיטת התכנון של NANOSTAR | [University of Hawaii, EPET 302](https://pressbooks-dev.oer.hawaii.edu/epet302/chapter/4-4-general-arrangement-and-design-drivers/); [NANOSTAR, מצוטט אצל Research Viewer](https://research-viewer.pages.dev/orbital-ai-datacenters-3/pages/structural-overhead/) |
| לוחות קשיחים שנפרסים: 54 עד 85 ואט לכל ק"ג, כלומר כ-4 ק"ג למטר רבוע של תאים חדשים | [NASA, Small Spacecraft Technology State of the Art: Power](https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems) |
| גבול העקיפה 1.22, חוק ריילי, חוק וין, מפתח סינתטי (חצי מהאנטנה) | Wertz ואחרים, "The New SMAD"; Rees, "Physical Principles of Remote Sensing" |

**תמונות שההדגמות מודדות באמת** (`campus/assets/ground/see-*.webp`, המקורות והרישיונות ב-`credits.json` שם): Sentinel-2 של חוות בעמק
המרכזי בקליפורניה, האי לנדסאט, השריפה, יוסמיטי וההצפה; Sentinel-1 של ההצפה; NAIP של נמל ושל שני מגדלים; 30 ימים של MODIS בארבעה מקומות.

**חישובים של הלוויין שלנו:** 700 ק"מ; פיקסל 5 מטר, 12,000 בשורה, 60 ק"מ; ארבעה פסים; 12 ביטים; פתח 20 ס"מ (כתם של 2.8 מטר באדום ו-3.6
בתת-אדום); מוקד 0.91 מטר; תא של 6.5 מיקרון; 0.74 אלפיות שנייה לשורה; 32 שורות; מריחה של 0.6 פיקסל; אור פי 85 מהרעש במשטח כהה; 778
מגה-ביט בשנייה לפני דחיסה; 46 ימים ישר למטה, 3.1 ימים עם הטיה של 30 מעלות.

**הלוויין כולו** (`sims/summary-whole.js`, בדף הסיום): מה גדל בגלל בקשה אחת של הלקוח. המספרים של כל חלק באים מהפרק שלו: הטלסקופ מכאן,
החשמל והבלאי מפרק 3, הגלגלים מפרק 4, המקרן מפרק 5, הביטים מפרק 6 והדלק מפרקים 1 ו-2. שלוש הערכות נוספו: לוח של 4 ק"ג למטר רבוע, סוללה של
130 ואט-שעה לק"ג, ושלד שהוא רבע מהמסה היבשה. 233.8 ק"ג לא תלויים באף בקשה, והם נקבעו כך שהלוויין של היום שוקל 400 ק"ג ועוד 37 ק"ג דלק. הגבול
של המשגר, 500 ק"ג, הוא נתון של הסיפור. הגבול של הקשר, פי 4.9: 16 מצבים (פי 2), דחיסה כפולה (פי 2) וכל 172 הדקות במקום 140.

## בדיקה מול המקור, 28.12.2026

כל שורה היא משפט מהקורס שהונח ליד המקור עצמו: דף שנפתח באותו יום, או עמוד בספר שנקרא שוב. "קרוב" פירושו הפרש קטן, והוא מוסבר בשורה. "תוקן" פירושו שהמקור אמר אחרת, והקורס שונה באותו יום.

| איפה | מה כתוב בקורס | מה כתוב במקור | המקור | התוצאה |
|---|---|---|---|---|
| פתיחה | האי לנדסאט: 25 על 45 מטר, הוסיף לקנדה 68 קמ"ר | 25 על 45 מטר, 68 קמ"ר | [NASA](https://landsat.gsfc.nasa.gov/article/landsat-island/) | תואם |
| פתיחה | האי התגלה בתמונות של Landsat 1, בסקר שבו השתתפה Betty Fleming | הסקר של 1976, בהשתתפות Elizabeth A. Fleming | [NASA](https://landsat.gsfc.nasa.gov/article/landsat-island/) | תואם |
| פתיחה | Landsat 1: הלוויין הראשון שנבנה כדי לצלם את היבשות | הראשון שנועד לחקור את היבשות | [NASA](https://landsat.gsfc.nasa.gov/satellites/landsat-1/) | תואם |
| פתיחה | הפיקסל של Landsat 1: כ-80 מטר | 80 מטר | [NASA](https://landsat.gsfc.nasa.gov/satellites/landsat-1/) | תואם |
| נושא 1 | את מדד הצמחייה מחשבים היום לכל העולם, שבוע אחרי שבוע | מפות עולמיות שבועיות | [NOAA](https://www.star.nesdis.noaa.gov/smcd/emb/vci/VH/npp_weeklyComposite_NDVI_from_EDR.php) | תואם |
| נושא 2 | הפרט הקטן ביותר: 1.22 כפול אורך הגל, חלקי קוטר הפתח | אותה נוסחה (Rayleigh) | SMAD, עמוד 502 | תואם |
| נושא 2 | WorldView-3: מראה של 1.1 מטר, גובה 617 ק"מ, פיקסל של 31 ס"מ | 110 ס"מ, 617 ק"מ, 31 ס"מ | [eoPortal](https://www.eoportal.org/satellite-missions/worldview-3) | תואם |
| נושא 2 | המראה של ווב: 6.5 מטר, הגדולה ביותר ששוגרה | 6.5 מטר, הגדולה ביותר ששוגרה לחלל | [NASA](https://science.nasa.gov/mission/webb/webbs-mirrors/) | תואם |
| נושא 2 | המראה של טלסקופ האבל: 2.4 מטר | 2.4 מטר | [NASA](https://science.nasa.gov/mission/hubble/observatory/design/optics/) | תואם |
| נושא 2 | WorldView-3: ‏29 פסים, 11 ביטים | 29 פסים, 11 ביטים | [eoPortal](https://www.eoportal.org/satellite-missions/worldview-3) | תואם |
| נושא 3 | Sentinel-2: 13 פסי צבע, פיקסל של 10 מטר | 13 פסים, 10 מטר בארבעה מהם | [Copernicus](https://sentiwiki.copernicus.eu/web/s2-mission) | תואם |
| נושא 3 | Landsat 8: ‏11 פסים, 12 ביטים | 11 פסים, 12 ביטים | [USGS](https://www.usgs.gov/landsat-missions/landsat-8) | תואם |
| נושא 3 | MODIS: ‏36 פסים, 250 מטר, 12 ביטים | 36 פסים, 250 מטר, 12 ביטים | [eoPortal](https://www.eoportal.org/satellite-missions/terra) | תואם |
| נושא 4 | עננים מכסים שני שלישים מכדור הארץ ויותר מחצי מהיבשה | 67% מכדור הארץ, 55% מהיבשה | [King ואחרים, 2013 (NASA)](https://ntrs.nasa.gov/api/citations/20120010368/downloads/20120010368.pdf) | תואם |
| נושא 4 | אנדרטת סן חסינטו: 172.9 מטר | 567.31 רגל, שהן 172.9 מטר | [אתר האנדרטה](https://www.sanjacinto-museum.org/monument/) | תואם |
| נושא 4 | אנדרטת וושינגטון: 169 מטר | 555 רגל ו-5 אינץ', שהם 169.3 מטר | [שירות הפארקים של ארה"ב](https://www.nps.gov/wamo/faqs.htm) | תואם |
| נושא 5 | Sentinel-2: פס של 290 ק"מ, חזרה כל חמישה ימים | 290 ק"מ, 5 ימים בקו המשווה | [Copernicus](https://sentiwiki.copernicus.eu/web/s2-mission) | תואם |
| נושא 5 | Landsat 8 משלים 233 הקפות ב-16 ימים | 233 הקפות, 16 ימים | [eoPortal](https://www.eoportal.org/satellite-missions/landsat-8) | תואם |
| נושא 5 | הפס של Landsat 8: ‏185 ק"מ | 185 ק"מ | [USGS](https://www.usgs.gov/landsat-missions/landsat-8) | תואם |
| נושא 5 | יותר ממאה לוויינים קטנים מצלמים כמעט את כל היבשה, כמעט בכל יום | כמעט כל היבשה בכל יום, 3 עד 4 מטר | [ESA](https://earth.esa.int/eogateway/missions/planetscope) | תואם |
| נושא 6 | גלאי השריפות VIIRS: פיקסל של 375 מטר | 375 מטר | [NASA](https://viirsland.gsfc.nasa.gov/Products/NASA/FireESDR.html) | תואם |
| נושא 6 | המכ"ם של Sentinel-1: גל של 5.5 ס"מ | כ-5.55 ס"מ | [Copernicus](https://sentiwiki.copernicus.eu/web/s1-mission) | תואם |
| נושא 6 | המכ"ם של Biomass: גל של 70 ס"מ | כ-70 ס"מ | [ESA](https://www.esa.int/ESA_Multimedia/Images/2025/02/Seeing_the_wood_through_the_trees) | תואם |
| נושא 6 | פורטו אלגרה, 2024: יותר מ-300 מ"מ גשם בפחות משבוע, יותר מ-160 אלף מפונים | 300 מ"מ, 160 אלף | [NASA Earth Observatory](https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/) | תואם |
| נושא 6 | Sentinel-1: ‏2,300 ק"ג, 5,900 ואט | 2,300 ק"ג, 5,900 ואט | [Copernicus](https://sentiwiki.copernicus.eu/web/s1-mission) | תואם |
| נושא 6 | האנטנה של Sentinel-1: ‏12.3 מטר, 880 ק"ג | 12.3 מטר, 880 ק"ג | [eoPortal](https://www.eoportal.org/satellite-missions/copernicus-sentinel-1) | תואם |
| נושא 6 | שריפת דיקסי בקליפורניה, קיץ 2021 | 13.7 עד 26.10.2021 | [שירות הפארקים של ארה"ב](https://www.nps.gov/lavo/learn/nature/dixie-fire.htm) | תואם |
| נושא 6 | במכ"ם שמחבר הדים, הפרט הקטן ביותר הוא חצי מאורך האנטנה, כשהאלומה קבועה. אלומה שמכוונים אל מקום אחד רואה פרטים קטנים יותר | במצב Spotlight מכוונים את האלומה אל נקודה קבועה, והפרט קטן יותר | [DLR, מדריך למכ"ם](https://elib.dlr.de/82313/1/SAR-Tutorial-March-2013.pdf) | תוקן. היה בלי התנאי |
| סיכום | השלד הוא רבע מהמסה היבשה של הלוויין | 20% עד 27%, לפי סוג המשימה | SMAD, עמוד 422 | תואם |
