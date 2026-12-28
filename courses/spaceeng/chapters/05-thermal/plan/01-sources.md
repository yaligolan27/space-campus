# פרק 5: מקורות ומספרים

כל המקורות פומביים. המספרים הם אלה שמופיעים בפרק.

| מה | המספר | המקור |
|---|---|---|
| קרינת השמש מעל האטמוספרה | 1,361 ואט למ"ר; 1,408 בתחילת ינואר, 1,317 בתחילת יולי | NASA, Total Solar Irradiance; חישוב לפי מרחק כדור הארץ |
| חום ואור שכדור הארץ שולח | מפות חודשיות אמיתיות, ממוצע שנתי 240 ו-99 ואט למ"ר | NASA CERES EBAF (Ed4), דרך NASA GIBS |
| קבוע סטפן-בולצמן, חוק וין | 5.67e-8; 2,898 מיקרומטר-קלווין | קבועים פיזיקליים |
| מוליכות: נחושת, אלומיניום, פלדת אל-חלד, טיטניום, סיבי זכוכית (לאורך הסיבים) | 390, 167, 16, 6.7, 0.8 ואט למטר למעלה | NIST: ‏398, 155, 14.7, 7.0, 0.82 (האלומיניום בטמפרטורת החדר, השאר ב-5 מעלות). עד 28.12 נכתב כאן 0.3 לסיבי הזכוכית. זה קרוב לערך שבניצב לסיבים (0.57), ורגל מעבירה חום לאורכם |
| ציפויים (בליעה/פליטה) | לבן 20/90, שחור 95/87, אריחי מראה 8/80, אלומיניום 15/5, זהב 25/3 | Gilmore, פרק הציפויים |
| הזדקנות של צבע לבן | מ-20% ל-49% בשבע שנים (סדר גודל) | Gilmore; ניסוי LDEF של NASA; NASA Passive Thermal Control Engineering Guidebook (S-13 GLO: 0.2 כשהוא חדש, עד 0.5 בסוף החיים) |
| שמיכה תרמית על לוויין אמיתי | 4 עד 8 ואט למ"ר, פי עשרה מחישוב אידיאלי | Gilmore; NASA State-of-the-Art, Thermal Control |
| מרווח של 5 מעלות, מחמם עד 70% מהזמן | כללי תכן | NASA GSFC-STD-7000B (GEVS), סעיף 2.6, שאליו מפנה GSFC-STD-1000; NASA Passive Thermal Control Engineering Guidebook |
| Skylab | המגן נתלש 63 שניות אחרי ההמראה; בפנים כ-54°; השמשייה נפרשה ב-26.5.1973 | NASA SP-400; nasa.gov/history |
| אפולו 13 | תרמוסטטים ל-28 וולט קיבלו 65; מעל 500° במכל; פיצוץ ב-13.4.1970 | Report of Apollo 13 Review Board |
| מגן השמש של ווב | 5 יריעות, 21 על 14 מטר, עד 110° בצד החם, מינוס 237° בצד הקר. הרווח בין יריעה ליריעה: 2.5 עד 5 ס"מ במרכז, כ-25 ס"מ בקצה. הטלסקופ צריך פחות מ-50 קלווין | NASA, [Webb's Sunshield](https://science.nasa.gov/mission/webb/webbs-sunshield) |
| אלומיניום נמס | ב-660 מעלות (660.3) | סולם הטמפרטורות הבין-לאומי ITS-90, NIST |
| תחנת החלל | עד 70 קילו-ואט, מקרנים של 23.3 מטר, אמוניה (קופאת במינוס 77) | NASA, ISS Active Thermal Control System |
| גשושית פארקר | מגן של 11.5 ס"מ, כ-1,400° מלפנים וכ-30° מאחור | NASA, Parker Solar Probe |
| SOHO, 1998 | הידרזין קפוא, 275 שעות להפשרת המכל | ESA/NASA SOHO recovery |
| רכב הירח | מקרני מראה, שעווה שאוגרת חום, אבק שפגע בקירור; קפיצים דו-מתכתיים לסגירת המכסים, שפעלו לבד פעם אחת (אפולו 15, אחרי הנסיעה הראשונה) | NASA TN, LRV thermal control; R. A. Creel, TFAWS06-1038 (2006) ו-"Coping with Dust for Extraterrestrial Exploration" (2017) |

**המודל של הלוויין שלנו** (`sims/01-heat.js`): גוף אחד, מקרן של 0.6 מ"ר עם פליטה 0.8 שמקבל 50 ואט למ"ר מכדור הארץ, ושמיכה
של 6 מ"ר שדולפת 24 עד 25 ואט ב-20 מעלות (פליטה שקולה 0.02, סביבה של 250 קלווין). קיבול חום 360 קילו-ג'ול למעלה. יום חם 200 ואט,
יום קר 125.

## בדיקה מול המקור, 28.12.2026

כל שורה היא משפט מהקורס שהונח ליד המקור עצמו: דף שנפתח באותו יום, או עמוד בספר שנקרא שוב. "קרוב" פירושו הפרש קטן, והוא מוסבר בשורה. "תוקן" פירושו שהמקור אמר אחרת, והקורס שונה באותו יום.

| איפה | מה כתוב בקורס | מה כתוב במקור | המקור | התוצאה |
|---|---|---|---|---|
| פתיחה | המגן של Skylab נתלש 63 שניות אחרי ההמראה | 63 שניות | [NASA SP-400](https://www.nasa.gov/wp-content/uploads/static/history/SP-400/ch3.htm) | תואם |
| פתיחה | הצוות של Skylab נשאר למטה, ובתוך עשרה ימים הוכנה שמשייה | השיגור נדחה בעשרה ימים | [NASA, ההיסטוריה של Skylab](https://www.nasa.gov/wp-content/uploads/static/history/SP-4208/ch14.htm) | תואם |
| נושא 1 | מוליכות החום של אלומיניום: 167 | 155 לאותה סגסוגת בטמפרטורת החדר | [NIST](https://www.nist.gov/node/1324996) | קרוב. הפרש של 7% |
| נושא 1 | מוליכות החום של נחושת: 390 | כ-398 ב-5° (לפי הנוסחה שבדף) | [NIST, חומרים בקור](https://trc.nist.gov/cryogenics/materials/OFHC%20Copper/OFHC_Copper_rev1.htm) | קרוב. הפרש של 2% |
| נושא 1 | מוליכות החום של טיטניום: 6.7 | כ-7.0 ב-5° (לפי הנוסחה שבדף) | [NIST, חומרים בקור](https://trc.nist.gov/cryogenics/materials/Ti6Al4V/Ti6Al4V_rev.htm) | קרוב. הפרש של 4% |
| נושא 1 | מוליכות החום של פלדת אל-חלד: 16 | כ-14.7 ב-5° (לפי הנוסחה שבדף) | [NIST, חומרים בקור](https://trc.nist.gov/cryogenics/materials/304Stainless/304Stainless_rev.htm) | קרוב. הפרש של 9% |
| נושא 1 | מוליכות החום של רגל מסיבי זכוכית: 0.8 | 0.82 לאורך הסיבים | [NIST, חומרים בקור](https://trc.nist.gov/cryogenics/materials/G-10%20CR%20Fiberglass%20Epoxy/G10CRFiberglassEpoxy_rev.htm) | תוקן. היה: 0.3, קרוב לערך שבניצב לסיבים |
| נושא 1 | כל מקרן של תחנת החלל: 23 מטר | 76.4 רגל, שהם 23.3 מטר | [NASA](https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf) | תואם |
| נושא 1 | בצהריים על הירח הקרקע מגיעה לכ-120 מעלות | 121° ליד קו המשווה, מינוס 133° בלילה | [NASA, מזג האוויר על הירח](https://science.nasa.gov/moon/weather-on-the-moon/) | תוקן. היה: 110 |
| נושא 1 | בסרטון: בלילה האחרון של יולי 2010 נעצרה משאבת קירור בתחנת החלל | 31.7.2010 | [NASA](https://ntrs.nasa.gov/api/citations/20150004079/downloads/20150004079.pdf) | תואם |
| נושא 2 | אור השמש ליד כדור הארץ: 1,361 ואט למטר רבוע | 1,361.0 | [NASA, Earth Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html) | תואם |
| נושא 2 | כדור הארץ מחזיר כשלוש עשיריות מאור השמש | 0.294 | [NASA, Earth Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html) | תואם |
| נושא 2 | כדור הארץ פולט בממוצע כ-240 ואט למטר רבוע | קולט כ-240 ואט למטר רבוע, ובאיזון פולט אותו דבר | [NASA Earth Observatory](https://earthobservatory.nasa.gov/features/EnergyBalance/page4.php) | תואם |
| נושא 2 | בסרטון: בספטמבר 1964 צילם Nimbus 1 סופת הוריקן בלילה | ההוריקן Gladys, ‏18.9.1964 | [NASA](https://earthobservatory.nasa.gov/images/84542/the-legacy-of-nimbus) | תואם |
| נושא 3 | פני השמש: כ-5,500 מעלות | 5,772 קלווין, שהם 5,499 מעלות | [NASA, Sun Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html) | תואם |
| נושא 3 | הקשר בין טמפרטורה לצבע הוסבר מאז 1900, ופתח את הדלת לפיזיקה הקוונטית | מקס פלאנק, 1900 | [פרס נובל](https://www.nobelprize.org/prizes/physics/1918/planck/facts/) | תואם |
| נושא 3 | בסרטון: Parker צילמה מתוך האטמוספרה של השמש ב-25.12.2024 | 25.12.2024 | [NASA](https://svs.gsfc.nasa.gov/14865) | תואם |
| נושא 4 | אריחי מראה: קולטים 8% מאור השמש, פולטים 80% מהחום | 5% עד 8%, 80% | SMAD, עמוד 695 | תואם |
| נושא 4 | צבע לבן: קולט 20%, פולט 90% | 17% עד 20%, 92% | SMAD, עמוד 695 | קרוב. הפרש של שתי נקודות האחוז |
| נושא 4 | צבע שחור: קולט 95%, פולט 87% | 92% עד 98%, 89% | SMAD, עמוד 695 | קרוב. הפרש של שתי נקודות האחוז |
| נושא 4 | אלומיניום חשוף: קולט 15%, פולט 5% | 9% עד 17%, 3% עד 10% | SMAD, עמוד 695 | תואם |
| נושא 4 | זהב: קולט 25%, פולט 3% | 19% עד 30%, 3% | SMAD, עמוד 695 | תואם |
| נושא 4 | הבידוד של טלסקופ האבל נסדק, וקרעים נמצאו ב-1997 | הבידוד נפגע והתגלו קרעים | [NASA](https://asd.gsfc.nasa.gov/archive/sm4/technology/sm4_nobl.html) | תואם |
| נושא 4 | צבע לבן קולט יותר עם השנים: מ-20% לכמעט 50% | הצבע S-13 GLO: ‏0.2 כשהוא חדש, עד 0.5 בסוף החיים | [NASA, מדריך לבקרה תרמית](https://ntrs.nasa.gov/api/citations/20220006584/downloads/NASAPassiveThermalGuidebookv5%201Public.pdf) | תואם |
| נושא 4 | החלליות של אפולו הסתובבו לאט בדרך לירח, כמו צלי על גריל | סיבוב איטי שמפזר את החום והקור | [NASA](https://www.nasa.gov/history/50-years-ago-apollo-8-you-are-go-for-tli/) | תואם |
| נושא 4 | דוד שמש מצופה בחומר שבולע אור ופולט מעט חום | בליעה גבוהה של אור השמש, פליטה נמוכה של חום | [NREL](https://www.osti.gov/biblio/15000706) | תואם |
| נושא 4 | מגן השמש של MESSENGER היה בד לבן | מגן מבד קרמי שמחזיר את האור | [JHUAPL, אתר המשימה](https://messenger.jhuapl.edu/About/Spacecraft-and-Instruments.html) | תואם |
| נושא 4 | בסרטון: כנף הגלגל של אפולו 17 תוקנה בארבע מפות, סרט הדבקה אפור ושני מהדקים | ארבע מפות, סרט אפור, שני מהדקים | [מוזיאון סמית׳סוניאן](https://airandspace.si.edu/stories/editorial/duct-tape-auto-repair-moon) | תואם |
| נושא 5 | אפולו 13: תרמוסטט של 28 וולט חובר ל-65 וולט | 28 וולט, 65 וולט | [NASA NSSDCA](https://nssdc.gsfc.nasa.gov/planetary/lunar/ap13acc.html) | תואם |
| נושא 5 | במעבורת החלל המקרנים היו בצד הפנימי של דלתות תא המטען | המקרנים צמודים לצד הפנימי של הדלתות | [מדריך הטיסה של המעבורת](https://ibiblio.org/apollo/Shuttle/JSC-12770,%20Vol.10C%20-%20Shuttle%20Flight%20Operations%20Manual,%20Payload%20Bay%20Doors,Radiators%20(1979-01-22).pdf) | תואם |
| נושא 5 | מכל ההידרזין והצינורות: 15° עד 40° | 15° עד 40° בעבודה, 5° עד 50° כדי לא להינזק | SMAD, עמוד 686 | תוקן. היה: 5° עד 40° |
| נושא 5 | מצלמות הכוכבים: מינוס 30° עד 30°, ועדיף קר | מינוס 30° עד 60° | [Jena-Optronik, דף נתונים](https://jena-optronik.de/tl_files/pdf/Data%20Sheet%20ASTRO%20APS.pdf) | תוקן. היה: עד 0°. יצרן אחר מציין ירידה בביצועים מעל 30° |
| נושא 5 | המחממים מתוכננים לעבוד לכל היותר 70% מהזמן | 70% | [NASA, תקן GSFC-STD-7000](https://standards.nasa.gov/system/files/tmp/GSFC-STD-7000B_Approved_Admn%20Ext.pdf) | תואם |
| נושא 5 | בסרטון: בטיסה הראשונה של מעבורת החלל, באפריל 1981, פתחו את דלתות תא המטען בשביל המקרנים | 12.4.1981, הדלתות נפתחו כדי שהמקרנים יפעלו | [NASA](https://www.nasa.gov/history/40-years-ago-columbia-takes-flight/) | תואם |
| נושא 6 | מגן השמש של ג'יימס ווב: חמש יריעות | חמש | [NASA](https://science.nasa.gov/mission/webb/webbs-sunshield) | תואם |
| נושא 6 | אלומיניום נמס ב-660° | 933.45 קלווין, שהם 660.3° | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7429905&Mask=4) | תואם |
| נושא 6 | תחנת החלל מפנה עד 70 אלף ואט, באמוניה | 70 קילוואט, אמוניה | [NASA](https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf) | תואם |
| נושא 6 | מגן השמש של ווב: הצד החם 110°, הצד הקר עד מינוס 237° | 383 קלווין ו-36 קלווין | [NASA](https://science.nasa.gov/mission/webb/webbs-sunshield) | תואם |
| נושא 6 | מכשיר אחד של ווב עובד ב-266 מעלות מתחת לאפס | MIRI: ‏7 קלווין, מינוס 266° | [NASA](https://science.nasa.gov/mission/webb/webbs-sunshield) | תואם |
| נושא 6 | המגן של Parker: ‏11.5 ס"מ של קצף פחמן, כ-1,400° מלפנים | 4.5 אינץ', 2,500 מעלות פרנהייט | [NASA](https://www.nasa.gov/solar-system/traveling-to-the-sun-why-wont-parker-solar-probe-melt/) | תואם |
| נושא 6 | אמוניה קופאת רק במינוס 77° | מינוס 107 מעלות פרנהייט, שהן מינוס 77° | [NASA](https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf) | תואם |
| נושא 6 | המכסים של מקרני רכב הירח היו אמורים להיסגר לבד, וזה קרה פעם אחת | המכסים נסגרו לבד פעם אחת. האבק הזיק לקירור | [R. A. Creel, NASA](https://www3.nd.edu/~cneal/Lunar-L/Creel_dap-2017_paper_coping_with_dust.pdf) | תוקן. היה: הקפיצים סגרו את המכסים |
| נושא 6 | תריסים שוקלים כ-4.5 ק"ג למטר רבוע | 2.9 עד 8.6 ק"ג למטר רבוע, רובם 4 עד 5.6 | [ESA/ECSS, מדריך תרמי](https://ecss.nl/wp-content/uploads/handbooks/ecss-e-hb/ECSS-E-HB-31-01_Part12A.pdf) | קרוב. הערך שלנו בתוך הטווח |
| נושא 6 | בסרטון: בקיץ 2017 נבדק טלסקופ ווב בחדר ריק מאוויר, בקור של מינוס 233 מעלות | כ-40 קלווין, מינוס 233°, בזמן ההוריקן Harvey | [NASA](https://www.nasa.gov/universe/nasas-james-webb-space-telescope-completes-final-cryogenic-testing/) | תואם |
| סיכום | סוללת הליתיום-יון: 10° עד 30° | 10° עד 30° | SMAD, עמוד 686 | תואם |
| סיכום | תריס פתוח פולט הרבה יותר חום מתריס סגור | פי שישה. בהדגמה שלנו: פי 5.3 | SMAD, עמוד 698 | קרוב |
