// הפיד הציבורי של פודקאסט הקורס (Supabase Edge Function). הלוגיקה כולה ב-feed.ts; כאן רק החיבור לבסיס הנתונים
// ולמאגר הקבצים, דרך ה-API של הפרויקט עם מפתח השירות (שנשאר בשרת).
//
// פתוח לכל אחד, בלי כניסה: הפריסה עם verify_jwt=false. מה שיוצא: רק הפודקאסטים של קורס שרשום ב-SHOWS (feed.ts).
//
// סודות (Supabase > Edge Functions > Secrets):
//   PODCAST_EMAIL   לא חובה. כתובת הבעלים בפיד (<itunes:email>). ספוטיפיי שולח אליה קוד כשמחברים את התוכנית.
//                   הכתובת גלויה לכל מי שפותח את הפיד, ולכן מוחקים את הסוד מיד אחרי החיבור.
// SUPABASE_URL ו-SUPABASE_SERVICE_ROLE_KEY מוגדרים אוטומטית בכל פרויקט Supabase.
//
// פריסה: docs/media.md (חלק "הפודקאסט בספוטיפיי").

import { handle, SIGN_SECONDS, type Row, type Unit } from './feed.ts';

const env = (k: string) => (Deno.env.get(k) ?? '').trim();
const SB = env('SUPABASE_URL').replace(/\/+$/, '');
const KEY = env('SUPABASE_SERVICE_ROLE_KEY');
/* A secret key of the new kind (sb_secret_...) goes only in apikey; the old service_role key is a JWT and goes in both. */
const AUTH: Record<string, string> = KEY.startsWith('sb_') ? { apikey: KEY } : { apikey: KEY, authorization: 'Bearer ' + KEY };

async function rest<T>(table: string, query: string): Promise<T[]> {
  const r = await fetch(SB + '/rest/v1/' + table + '?' + query, { headers: { ...AUTH, 'accept-profile': 'campus', accept: 'application/json' } });
  if (!r.ok) throw new Error(table + ' ' + r.status);
  return await r.json();
}

Deno.serve((req) => handle(req, {
  base: SB + '/functions/v1/podcast-feed',
  email: env('PODCAST_EMAIL'),
  rows: (course) => rest<Row>('course_media', 'select=chapter_id,data,updated_at&kind=eq.podcast&course_id=eq.' + encodeURIComponent(course)),
  units: (course) => rest<Unit>('course_units', 'select=unit_id,number,title&retired_at=is.null&course_id=eq.' + encodeURIComponent(course)),
  sign: async (path) => {
    const r = await fetch(SB + '/storage/v1/object/sign/course-media/' + path.split('/').map(encodeURIComponent).join('/'), {
      method: 'POST', headers: { ...AUTH, 'content-type': 'application/json' }, body: JSON.stringify({ expiresIn: SIGN_SECONDS }),
    });
    if (!r.ok) return '';
    const j = await r.json().catch(() => null) as { signedURL?: string } | null;
    return j && j.signedURL ? SB + '/storage/v1' + j.signedURL : '';
  },
}).catch((e) => {
  console.error('podcast-feed', e && e.message);
  return new Response('unavailable', { status: 503, headers: { 'retry-after': '60' } });
}));
