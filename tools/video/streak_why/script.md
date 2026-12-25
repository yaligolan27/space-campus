# "למה חמש דקות ביום?" · סרטון ההסבר של התרגול היומי

נוצר 2026-12-21. עברית בלבד, 1:54. מוצג בפעם הראשונה שנכנסים לסטריק (`#/practice`) או לתרגול היומי של הקורס הפרונטלי
(`#/sys/practice`), ואחר כך בתוך "איך הסטריק עובד" / "איך התרגול עובד" (`whyCard()` / `whyHow()` ב-`maslul/app.js`).
הקובץ באתר: `maslul/media/streak-why.mp4` + `streak-why-poster.jpg`. המילים שלו, לטלפון, ב-`streak-why.vtt` (מ-`python3 tools/film_words.py --write`, אחרי כל שינוי בסרטון).

- שורות הקריינות והמילים שמזיזות את התמונה: `tools/video/streak_why_script.py`. הציור: `streak_why.js` על `core.js`.
- קול: ElevenLabs eleven_v4, איתמר. ארבע הקלטות (A-D), כל אחת נבדקה בדיבור-לטקסט אמיתי (Scribe) לפני הבנייה.
- לבנות מחדש: הקלטות ב-`<takes>/he/{A,B,C,D}.mp3` + `.json`, ואז
  `python3 tools/video/build_timeline.py he <takes> --video streak_why` ו-`node tools/video/render_video.js he <takes>/he 1.5 4 --video streak_why`.

## העובדות והמקורות
- אבינגהאוס, 1885: הברות חסרות משמעות; "חיסכון" של 58% אחרי 20 דקות, 44% אחרי שעה, 34% אחרי יום, 25% אחרי 6 ימים,
  21% אחרי 31 ימים (העקומה בסרטון עוברת בנקודות האלה). Murre & Dros, PLoS One 2015, טבלה 3:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928/
- Karpicke & Roediger, Science 2008: מילים בסווהילית; אחרי שבוע כ-80% למי שהמשיך לשלוף, 36% ו-33% למי שלא:
  https://www.purdue.edu/uns/x/2008a/080214KarpickeTest.html , https://pubmed.ncbi.nlm.nih.gov/18276894/
- Roediger & Karpicke 2006: שליפה מנצחת קריאה חוזרת במבחן מאוחר (יומיים, שבוע): https://pubmed.ncbi.nlm.nih.gov/16507066/
- Cepeda ועמיתים, Psychological Bulletin 2006: 317 ניסויים, למידה מפוזרת מנצחת למידה מרוכזת: https://pubmed.ncbi.nlm.nih.gov/16719566/
- הסולם 3, 7, 14, 30 ימים הוא הסולם של התרגול בקורס (ראו `campus/review.js`); העקומות בפרק C הן המחשה, לא נתוני ניסוי.
