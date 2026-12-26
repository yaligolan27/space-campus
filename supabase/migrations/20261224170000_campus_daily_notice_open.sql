-- ההתראה היומית נפתחת לכל חשבון פעיל, אחרי ניסיון באייפון אמיתי (אושר ב-24.12.2026).
-- באותו שינוי עולות שתי השורות החדשות במדיניות הפרטיות (campus/legal/privacy.html). סגירה חוזרת: '"admins"' או '"off"'.
update campus.settings set value = '"all"', updated_at = now() where key = 'daily_notice';
