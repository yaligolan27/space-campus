// כתובת הבאקאנד והמפתח הציבורי של Supabase.
// המפתח הזה מיועד לדפדפן ומותר שיהיה גלוי: כל ההרשאות נאכפות בבסיס הנתונים עצמו.
// אם האתר כבר הגדיר window.CAMPUS_BACKEND (בקובץ campus/config.js), משתמשים בו.
window.CAMPUS_BACKEND = window.CAMPUS_BACKEND || {
  url: 'https://blaeobghxnefgienrvgw.supabase.co',
  key: 'sb_publishable_6ljLG3UGzg2kwRi16kScWQ_LqT11eWX'
};
// מזהה הפרויקט, לקישורים ללוח הבקרה של Supabase
window.CAMPUS_BACKEND.ref = window.CAMPUS_BACKEND.ref ||
  (window.CAMPUS_BACKEND.url.match(/^https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1] || '';
