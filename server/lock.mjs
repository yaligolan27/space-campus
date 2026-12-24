/* The site is closed for renovations: whoever comes sees one page that says so, and only the campus admins get in.

   TO OPEN THE SITE AGAIN: change LOCKED below to false and merge to main. Nothing else has to change.
   (Without a merge: the variable CAMPUS_LOCK=off in the Vercel project settings, then redeploy. "on" closes it.)

   The decision is taken in server/gate.mjs (`locked`), in front of everything else it decides. How it works, and how an
   admin gets in: docs/access.md. No page of the site is changed by the lock, so work on the pages goes on as usual. */
export const LOCKED = false;

/* A browser that pressed "כניסת מנהלים" carries this cookie, and with it the sign-in page opens. It opens nothing else:
   whoever signs in there and is not an admin is back on the page below. */
export const MANAGER = 'campus_manager';
export const MANAGER_DOOR = '/account/?manager=1';

export function lockOn(env = {}) {
  const v = String(env.CAMPUS_LOCK || '').toLowerCase();
  return v === 'off' ? false : v === 'on' ? true : LOCKED;
}

/* the same drawing as engine/logo-word.svg (tools/test_gate.mjs compares them) */
export const LOGO = `<svg class="logo logo-word" viewBox="0 -94 565.4 118" role="img" aria-label="קמפוס חלל"><path d="M172.5 0L172.5 -32.1Q172.5 -38 171.1 -41.55Q169.7 -45.1 166.45 -46.65Q163.2 -48.2 157.5 -48.2L129.8 -48.2L129.8 -61.2L157.5 -61.2Q168 -61.2 174.5 -57.7Q181 -54.2 183.95 -47.7Q186.9 -41.2 186.9 -32L186.9 0ZM128.8 0L128.8 -61.2L143.2 -61.2L143.2 0ZM82.5 0L99.9 -48.2L65.4 -48.2L65.4 -79L79.8 -79L79.8 -61.2L115 -61.2L115 -48.2L97.8 0ZM22.1 0L39.5 -48.2L5 -48.2L5 -79L19.4 -79L19.4 -61.2L54.6 -61.2L54.6 -48.2L37.4 0Z" fill="var(--lg-a)"/><g transform="translate(213.5 -82.25)"><g class="logo-t1"><path d="M81.62,27.86A38.6 38.6 0 1 1 73.76,19.58" fill="none" stroke="var(--lg-a)" stroke-width="4.4"/><circle cx="73.76" cy="19.58" r="6.2" fill="var(--lg-b)"/></g><g class="logo-t2"><path d="M70.01,74.71A31.8 31.8 0 1 1 77.54,65.9" fill="none" stroke="var(--lg-a)" stroke-width="4.4"/><circle cx="77.54" cy="65.9" r="6.2" fill="var(--lg-b)"/></g><g class="logo-t3"><path d="M25.08,51.96A25 25 0 1 1 28.35,62.5" fill="none" stroke="var(--lg-a)" stroke-width="4.4"/><circle cx="28.35" cy="62.5" r="6.2" fill="var(--lg-b)"/></g></g><path transform="translate(315 0)" d="M213.3 0L230.8 -48.2L187.2 -48.2L187.2 -61.2L245.8 -61.2L245.8 -48.2L228.6 0ZM187.2 21.6L187.2 -33.5L201.6 -33.5L201.6 21.6ZM144.2 1.1Q141.7 1.1 139.3 0.6Q136.9 0.1 134.8 -0.6L134.8 -12.9Q136.8 -12.2 139 -11.75Q141.2 -11.3 143.7 -11.3Q148.9 -11.3 152.65 -13.4Q156.4 -15.5 158.45 -19.9Q160.5 -24.3 160.5 -31.2Q160.5 -38.4 158.15 -42.45Q155.8 -46.5 152.1 -48.2Q148.4 -49.9 144.5 -49.9Q139.6 -49.9 135.9 -47.8Q132.2 -45.7 129.55 -41Q126.9 -36.3 125.1 -28.5L118.5 0L103.6 0L111.4 -35.4L103.1 -61.2L117.5 -61.2L121.7 -48.1L122.5 -48.1Q124.6 -52.6 127.55 -55.9Q130.5 -59.2 134.95 -61Q139.4 -62.8 146 -62.8Q151.5 -62.8 156.65 -60.9Q161.8 -59 165.9 -55.1Q170 -51.2 172.45 -45.25Q174.9 -39.3 174.9 -31.2Q174.9 -22.4 171.25 -15.05Q167.6 -7.7 160.75 -3.3Q153.9 1.1 144.2 1.1ZM41.3 0L41.3 -13L60.7 -13Q67.5 -13 71.65 -15.4Q75.8 -17.8 77.75 -22.1Q79.7 -26.4 79.7 -32Q79.7 -37.8 77.4 -41.85Q75.1 -45.9 71.2 -48Q67.3 -50.1 62.4 -50.1Q59 -50.1 56.55 -49.45Q54.1 -48.8 52.6 -47.7Q51.1 -46.6 50.4 -45.1Q49.7 -43.6 49.7 -41.8Q49.7 -38.5 51.9 -36.55Q54.1 -34.6 58.5 -34.6L61.4 -34.6L61.4 -22.9L58.1 -22.9Q50.4 -22.9 45.45 -25.4Q40.5 -27.9 38.15 -32.15Q35.8 -36.4 35.8 -41.8Q35.8 -46.8 37.85 -50.75Q39.9 -54.7 43.5 -57.4Q47.1 -60.1 51.95 -61.55Q56.8 -63 62.4 -63Q71.5 -63 78.55 -59Q85.6 -55 89.65 -48.05Q93.7 -41.1 93.7 -32Q93.7 -23 89.95 -15.75Q86.2 -8.5 78.85 -4.25Q71.5 0 60.7 0ZM8 0L8 -61.2L22.4 -61.2L22.4 0Z" fill="var(--lg-a)"/></svg>`;

/* In the look of the entrance (campus/landing.css): white words over the same photograph of the whole Earth. It stands alone: it needs only the font and the photograph,
   which are frame files that stay open, and reads well without them. */
const PAGE = `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>קמפוס חלל · האתר עובר שיפוצים</title>
<meta name="description" content="קמפוס חלל סגור זמנית לרגל שיפוצים רציניים.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#02040B">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/campus-logo-192.png">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>
*{box-sizing:border-box}
html{background:#02040B}
body{margin:0;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding:max(22px,env(safe-area-inset-top)) clamp(22px,6.4vw,124px) max(22px,env(safe-area-inset-bottom));background:#02040B url(/assets/entry/whole.webp) center/cover no-repeat;color:#FFFFFF;font-family:Rubik,Arial,sans-serif;--lg-a:#FFFFFF;--lg-b:#FFB21A}
.logo{display:block;height:44px;width:auto}
main{flex:1;display:flex;flex-direction:column;justify-content:center;max-width:min(560px,42vw);padding:32px 0}
h1{margin:0;font-size:clamp(38px,4.7vw,84px);font-weight:700;line-height:1.08;letter-spacing:-.022em;text-wrap:balance}
p{margin:22px 0 0;max-width:23em;font-size:19px;line-height:1.6;color:#DDE6FF;text-wrap:pretty}
footer a{display:inline-flex;align-items:center;min-height:44px;color:#DDE6FF;font-size:16px;text-underline-offset:4px}
a:focus-visible{outline:3px solid #FFB81C;outline-offset:4px;border-radius:8px}
@media (max-width:760px){body{background-image:url(/assets/entry/whole-m.webp)}main{max-width:none;justify-content:flex-start;padding-top:9vh}}
</style>
</head>
<body data-locked>
<header>${LOGO}</header>
<main>
<h1>האתר עובר שיפוצים רציניים</h1>
<p>קמפוס חלל סגור זמנית, ונחזור כשהכול יהיה מוכן. ההתקדמות של מי שכבר למד כאן שמורה.</p>
</main>
<footer><a href="${MANAGER_DOOR}" target="_top" rel="nofollow">כניסת מנהלים</a></footer>
</body>
</html>`;

/* 503 + Retry-After: "closed for now", so nothing keeps this answer in place of the real page */
export function lockPage() {
  return new Response(PAGE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '3600', 'X-Campus-Gate': 'locked', 'X-Robots-Tag': 'noindex, nofollow' } });
}
