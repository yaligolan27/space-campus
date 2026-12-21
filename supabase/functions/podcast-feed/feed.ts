// הפיד הציבורי של פודקאסט הקורס (RSS), בשביל ספוטיפיי ושאר אפליקציות הפודקאסטים. כל הלוגיקה כאן, בלי רשת ובלי Deno,
// כדי שאפשר יהיה לבדוק אותה ב-Node (tools/test_podcast_feed.mjs). index.ts רק מחבר אותה לבסיס הנתונים ולמאגר הקבצים.
//
// מה יוצא החוצה, ולמה: המשתמשת החליטה (2026-12-21) שהפודקאסט של הקורס יהיה גם בספוטיפיי, פתוח לכולם. כל שאר חומרי
// הקורס נשארים סגורים. לכן הפיד מוציא רק את הפודקאסטים של קורס שרשום ב-SHOWS, ורק מה שמנהל העלה במסך הניהול
// (/admin/media.html). הקבצים עצמם נשארים במאגר הפרטי: קישור של פרק בפיד מפנה לקישור חתום וזמני לקובץ.
//
// כתובות (הכול GET או HEAD):
//   /podcast-feed/<course>/feed.xml           הפיד
//   /podcast-feed/<course>/<chapter>.<ext>    הקובץ של פרק: הפניה (302) לקישור חתום לשש שעות

export type Show = {
  title: string; author: string; description: string; image: string; link: string; category: string; language: string;
};

/* הקורסים שיש להם פיד. קורס שלא כאן מקבל 404. תמונת העטיפה: tools/podcast_cover.mjs. */
export const SHOWS: Record<string, Show> = {
  apollo: {
    title: 'אפולו · התהליך המבצעי',
    author: 'קמפוס חלל',
    description: 'הפודקאסט של הקורס הדיגיטלי אפולו בקמפוס חלל: פרק האזנה לכל פרק בקורס, ממכניקה מסלולית ועד תחנת הקרקע ' +
      'ושרשרת המשימה. כל פרק נבנה מחומרי הלימוד של אותו פרק בלבד. קולות המגישים נוצרו בבינה מלאכותית (NotebookLM של Google). ' +
      'הקורס המלא, עם השיעורים, הסימולציות והתרגול: https://space-campus.vercel.app/',
    image: 'https://space-campus.vercel.app/assets/img/podcast-apollo.jpg',
    link: 'https://space-campus.vercel.app/',
    category: 'Education',
    language: 'he',
  },
};

export const TYPES: Record<string, string> = { m4a: 'audio/mp4', mp4: 'audio/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', aac: 'audio/aac', ogg: 'audio/ogg', webm: 'audio/webm' };
export const SIGN_SECONDS = 6 * 3600;

export type Unit = { unit_id: string; number: number | null; title: string };
export type Row = { chapter_id: string; data: Record<string, unknown> | null; updated_at?: string };
export type Topic = { t: number; n: string };
export type Episode = { chapter: string; number: number; title: string; path: string; ext: string; type: string; bytes: number; seconds: number; topics: Topic[]; date: Date };
export type Route = { course: string; kind: 'feed' } | { course: string; kind: 'file'; chapter: string; ext: string };

/* The path after the function's name. Supabase hands the function "/podcast-feed/..."; a local run may hand "/...". */
export function route(pathname: string): Route | null {
  const parts = pathname.split('/').filter(Boolean);
  const at = parts.indexOf('podcast-feed');
  const p = at >= 0 ? parts.slice(at + 1) : parts;
  if (p.length !== 2 || !/^[a-z0-9][a-z0-9_-]{0,39}$/.test(p[0]) || !SHOWS[p[0]]) return null;
  if (p[1] === 'feed.xml') return { course: p[0], kind: 'feed' };
  const m = /^([a-z0-9][a-z0-9_-]{0,59})\.([a-z0-9]{2,4})$/.exec(p[1]);
  if (!m || !TYPES[m[2]] || !m[1].startsWith(p[0] + '-')) return null;
  return { course: p[0], kind: 'file', chapter: m[1], ext: m[2] };
}

const txt = (v: unknown, max = 300) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

/* "<course>/<chapter>/podcast-20261221104900.m4a": the time of the upload is in the name (UTC). */
export function uploadedAt(path: string, fallback?: string): Date {
  const m = /-(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\.[a-z0-9]+$/.exec(path);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
  const d = fallback ? new Date(fallback) : new Date(NaN);
  return isNaN(+d) ? new Date(Date.UTC(2026, 11, 21)) : d;
}

/* The podcasts of a course that can go out: uploaded to the store (a path, not a link elsewhere), of a chapter the
   course has, in the order of the course. */
export function episodes(course: string, rows: Row[], units: Unit[]): Episode[] {
  const unit = new Map(units.map((u) => [u.unit_id, u]));
  const out: Episode[] = [];
  for (const r of rows) {
    const d = (r && r.data) || {}, u = unit.get(r.chapter_id);
    const path = txt(d.path, 400), ext = (/\.([a-z0-9]{2,4})$/.exec(path) || [])[1] || '';
    if (!u || !path.startsWith(course + '/' + r.chapter_id + '/') || !TYPES[ext]) continue;
    const topics = (Array.isArray(d.topics) ? d.topics : [])
      .map((x: { t?: unknown; n?: unknown }) => ({ t: Number(x && x.t), n: txt(x && x.n, 200) }))
      .filter((x: Topic) => Number.isFinite(x.t) && x.t >= 0 && x.n)
      .sort((a: Topic, b: Topic) => a.t - b.t);
    out.push({
      chapter: r.chapter_id, number: u.number || 0, title: txt(u.title), path, ext, type: TYPES[ext],
      bytes: Math.max(0, Math.floor(Number(d.bytes) || 0)), seconds: Math.max(0, Math.round(Number(d.seconds) || 0)),
      topics, date: uploadedAt(path, r.updated_at),
    });
  }
  return out.sort((a, b) => a.number - b.number || (a.chapter < b.chapter ? -1 : 1));
}

export function clock(sec: number): string {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60, p = (n: number) => String(n).padStart(2, '0');
  return (h ? h + ':' + p(m) : String(m)) + ':' + p(s);
}
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdata = (s: string) => '<![CDATA[' + s.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';

export function episodeTitle(e: Episode): string { return (e.number ? 'פרק ' + e.number + ' · ' : '') + e.title; }

/* The notes of an episode: what the chapter is, its topics with the minute each starts (podcast apps turn them into
   jumps), and where the full chapter is. */
export function episodeNotes(show: Show, e: Episode): string {
  const parts = ['<p>' + esc(episodeTitle(e)) + '. האזנה לכל הפרק, מתוך חומרי הלימוד שלו בקורס.</p>'];
  if (e.topics.length) parts.push('<p>' + e.topics.map((t) => esc(clock(t.t) + ' ' + t.n)).join('<br>') + '</p>');
  parts.push('<p>הפרק המלא, עם השיעורים, הסימולציות והתרגול: <a href="' + esc(show.link) + '">' + esc(show.link) + '</a></p>');
  parts.push('<p>קולות המגישים נוצרו בבינה מלאכותית (NotebookLM של Google).</p>');
  return parts.join('');
}

/* RSS 2.0 with the iTunes tags Spotify and Apple read. email: the owner address that Spotify sends its code to
   when the show is claimed; it is public, so it comes from a secret and is left out once the claim is done. */
export function feedXml(course: string, show: Show, eps: Episode[], base: string, email = ''): string {
  const self = base + '/' + course + '/feed.xml', i = '    ';
  const items = eps.slice().reverse().map((e) => {
    const file = base + '/' + course + '/' + e.chapter + '.' + e.ext;
    return [
      '  <item>',
      i + '<title>' + esc(episodeTitle(e)) + '</title>',
      i + '<description>' + cdata(episodeNotes(show, e)) + '</description>',
      i + '<enclosure url="' + esc(file) + '" length="' + e.bytes + '" type="' + e.type + '"/>',
      i + '<guid isPermaLink="false">' + esc(e.path) + '</guid>',
      i + '<pubDate>' + e.date.toUTCString() + '</pubDate>',
      e.seconds ? i + '<itunes:duration>' + e.seconds + '</itunes:duration>' : '',
      e.number ? i + '<itunes:episode>' + e.number + '</itunes:episode>' : '',
      i + '<itunes:episodeType>full</itunes:episodeType>',
      i + '<itunes:explicit>false</itunes:explicit>',
      '  </item>',
    ].filter(Boolean).join('\n');
  });
  const mail = /^[^\s@<>"&]+@[^\s@<>"&]+\.[a-z]{2,}$/i.test(email) ? email : '';
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '  <title>' + esc(show.title) + '</title>',
    '  <link>' + esc(show.link) + '</link>',
    '  <atom:link href="' + esc(self) + '" rel="self" type="application/rss+xml"/>',
    '  <language>' + show.language + '</language>',
    '  <description>' + cdata(show.description) + '</description>',
    '  <itunes:author>' + esc(show.author) + '</itunes:author>',
    '  <itunes:summary>' + esc(show.description) + '</itunes:summary>',
    '  <itunes:type>serial</itunes:type>',
    '  <itunes:explicit>false</itunes:explicit>',
    '  <itunes:category text="' + esc(show.category) + '"/>',
    '  <itunes:image href="' + esc(show.image) + '"/>',
    '  <image><url>' + esc(show.image) + '</url><title>' + esc(show.title) + '</title><link>' + esc(show.link) + '</link></image>',
    mail ? '  <itunes:owner><itunes:name>' + esc(show.author) + '</itunes:name><itunes:email>' + esc(mail) + '</itunes:email></itunes:owner>' : '',
    ...items,
    '</channel>',
    '</rss>',
    '',
  ].filter((l) => l !== '').join('\n');
}

export type Deps = {
  rows: (course: string) => Promise<Row[]>;        // the podcast rows of campus.course_media
  units: (course: string) => Promise<Unit[]>;      // campus.course_units of the course
  sign: (path: string) => Promise<string>;          // a signed link to a file of the store, '' when it is missing
  email?: string;
  base: string;                                     // https://<project>.supabase.co/functions/v1/podcast-feed
};

const H = { 'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff' };

export async function handle(req: Request, deps: Deps): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...H, 'access-control-allow-methods': 'GET, HEAD' } });
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('method not allowed', { status: 405, headers: { ...H, allow: 'GET, HEAD' } });
  const r = route(new URL(req.url).pathname);
  if (!r) return new Response('not found', { status: 404, headers: H });
  const [rows, units] = await Promise.all([deps.rows(r.course), deps.units(r.course)]);
  const eps = episodes(r.course, rows, units);
  if (r.kind === 'feed') {
    const body = feedXml(r.course, SHOWS[r.course], eps, deps.base, deps.email || '');
    return new Response(req.method === 'HEAD' ? null : body, { status: 200, headers: { ...H, 'content-type': 'application/rss+xml; charset=utf-8', 'cache-control': 'public, max-age=600' } });
  }
  const e = eps.find((x) => x.chapter === r.chapter && x.ext === r.ext);
  if (!e) return new Response('not found', { status: 404, headers: H });
  const to = await deps.sign(e.path);
  if (!to) return new Response('not found', { status: 404, headers: H });
  return new Response(null, { status: 302, headers: { ...H, location: to, 'cache-control': 'public, max-age=300' } });
}
