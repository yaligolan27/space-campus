// דיווח תקלות מהאתר ללוח הבקרה.
// רכיב הכניסה המשותף (campus/auth.js) טוען את הקובץ הזה ומפעיל אותו ברגע שנוצר לקוח Supabase,
// כלומר בכל דף שבו יש משתמש מחובר. אין צורך לטעון אותו ידנית בדפים.
//   CampusErrors.start(supabaseClient, { version: '0.4.1' });
// מכאן כל שגיאת קוד שלא נתפסה נרשמת ביומן campus.client_errors (רק למשתמש מחובר).
// לדיווח יזום, למשל כשסנכרון נכשל:
//   CampusErrors.report('סנכרון נכשל: ' + err.message, { source: 'sync', context: { queued: 12 } });
// לא שולחים פרטים אישיים: רק את נוסח התקלה, הדף שבו קרתה ומקום בקוד.
window.CampusErrors = window.CampusErrors || (function () {
  'use strict';
  var client = null, version = null, sent = 0, seen = {}, listening = false;
  var MAX_PER_PAGE = 20;      // דף אחד לא שולח יותר מזה, כדי שלולאת שגיאות לא תציף את היומן

  // הדף שבו קרתה התקלה. את מה שאחרי # שומרים רק כשהוא שם של מסך (למשל #course, או #/lesson/hn04/L2 במסכים
  // של היום), ולא כשיש בו מזהה של אדם או אסימון כניסה שחזר מ-Google. כתובת במסכי הניהול יכולה לשאת מזהה כזה,
  // ולכן שם נשאר רק שם המסך.
  function where() {
    var hash = location.hash || '', staff = /^#\/(manage|sys\/staff|sys\/admin)(?=\/|$)/.exec(hash);
    if (staff) hash = staff[0];
    else if (!/^#(\/|(\/[a-z0-9-]{1,20}){1,5}|[a-z][a-z0-9_-]{0,30})$/i.test(hash)) hash = hash.indexOf('#t/') === 0 ? '#t' : '';
    return location.pathname + hash;
  }

  function report(message, opt) {
    opt = opt || {};
    message = String(message || '').slice(0, 1000);
    if (!client || !message || sent >= MAX_PER_PAGE) return;
    var key = (opt.source || 'page') + '|' + message;
    if (seen[key]) return;                       // אותה תקלה נשלחת פעם אחת לכל טעינת דף
    seen[key] = 1; sent++;
    try {
      client.schema('campus').rpc('log_client_error', {
        p_message: message,
        p_source: opt.source || 'page',
        p_page: where(),
        p_stack: opt.stack ? String(opt.stack).slice(0, 6000) : null,
        p_context: opt.context || null,
        p_level: opt.level === 'warn' ? 'warn' : 'error',
        p_app_version: version
      }).then(function () {}, function () {});   // דיווח שנכשל לא אמור להפריע ללומד
    } catch (e) { /* מתעלמים */ }
  }

  function start(supabaseClient, opt) {
    client = supabaseClient;
    version = (opt && opt.version) || version;
    if (listening) return;                       // הפעלה שנייה רק מחליפה את הלקוח, בלי להאזין פעמיים
    listening = true;
    window.addEventListener('error', function (e) {
      if (!e.message) return;                    // כשל בטעינת תמונה או קובץ, לא שגיאת קוד
      report(e.message, { stack: e.error && e.error.stack, context: { file: e.filename, line: e.lineno } });
    });
    window.addEventListener('unhandledrejection', function (e) {
      var r = e.reason || {};
      report(r.message || String(r), { stack: r.stack, source: 'promise' });
    });
  }

  return { start: start, report: report };
})();
