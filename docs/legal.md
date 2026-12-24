# מדיניות פרטיות ותנאי שימוש

| עמוד | כתובת | הטקסט |
|---|---|---|
| מדיניות פרטיות | `/privacy/` | `campus/legal/privacy.html` |
| תנאי שימוש | `/terms/` | `campus/legal/terms.html` |

`tools/build.py` (`build_legal`) בונה אותם. שם המפעיל, המייל לפניות ותאריך העדכון כתובים רק ב-`campus/legal/operator.json`. כל עוד חסר שם או מייל, `tools/test_gate.mjs` נכשל והשינוי לא מתמזג.

- **פתוחים תמיד**, גם בלי חשבון וגם כשהאתר סגור לשיפוצים (`LEGAL` ב-`server/gate.mjs`), וקריאים בלי סקריפטים. Google דורשת את זה.
- **הקישורים אליהם:** סוף עמוד הנחיתה, מסך הכניסה, עמוד החשבון, וההגדרות בקמפוס. בלי תיבת הסכמה (החלטת המשתמשת, 22.12.2026).
- **מתי מעדכנים:** כשנשמר מידע חדש, כשמתווסף ספק חיצוני, כשתפקיד רואה משהו חדש, או כשמשתנה מה שמבקשים מ-Google. מעדכנים גם את הרשימה "מה נשמר עליי" (`PRIVACY` ב-`maslul/app.js`, `privacy()` ב-`campus/account.js`) ואת התאריך.

## מה ממלאים ב-Google (מסך ההסכמה, Branding)

| שדה | ערך |
|---|---|
| Application home page | `https://space-campus.vercel.app/welcome/` |
| Privacy policy link | `https://space-campus.vercel.app/privacy/` |
| Terms of service link | `https://space-campus.vercel.app/terms/` |

הדרישות של Google: [עמוד הבית והמיתוג](https://support.google.com/cloud/answer/15549049), [מדיניות הפרטיות](https://support.google.com/cloud/answer/13806988). עמוד הבית צריך להיות פתוח למבקר, ולכן בודקים מול Google רק אחרי שהאתר נפתח.
