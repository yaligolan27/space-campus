/* Course media [core: shared by every course, digital or in-person]
   The learning outputs of a chapter that are made outside the site (today in NotebookLM): a podcast, a slide deck, and a
   link to a shared notebook. An admin uploads them on /admin/media.html; this file brings them to a page.

   Where things live: the details of each output are a row in campus.course_media (read with campus.course_media(course)),
   and the files are in the closed file store "course-media". A browser gets a file only through a link that the server
   signs for a signed-in, active account, and that stops working after a few hours. A visitor who never signed in causes
   no network call here at all.

   Published as assets/campus-media.js. Needs assets/campus-auth.js (window.CampusAuth) on the same page. */
(function () {
  'use strict';
  if (window.CampusMedia) return;

  var BUCKET = 'course-media';
  var SIGN_SECONDS = 6 * 3600;          /* how long a signed link to a file works */
  var SIGN_REUSE = 30 * 60 * 1000;      /* a link with less than this left is asked for again */
  var LIST_FRESH = 5 * 60 * 1000;       /* the list of outputs is asked from the server at most this often */
  var LIST_KEY = 'campus-media:', URL_KEY = 'campus-media-urls';
  var lists = {}, known = {};

  function auth() { return window.CampusAuth || null; }
  function ssGet(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ssSet(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function fail(e) {
    var x = new Error((e && e.message) || 'error');
    x.code = (e && (e.code || e.statusCode || e.status)) || '';
    x.text = explain(x);
    return x;
  }
  function explain(e) {
    var m = String((e && e.message) || ''), code = String((e && e.code) || '');
    if (code === 'PGRST202' || code === 'PGRST106' || /Bucket not found/i.test(m)) return 'האחסון של תוצרי הפרקים עוד לא הותקן בבסיס הנתונים.';
    if (/exceeded the maximum allowed size|Payload too large|413/i.test(m + code)) return 'הקובץ גדול מדי. אפשר להעלות עד 50MB לקובץ.';
    if (/mime type .* is not supported|invalid_mime_type|415/i.test(m + code)) return 'סוג הקובץ הזה לא מתקבל. מתאימים: שמע (m4a, mp3, wav), PDF או תמונות.';
    if (/row-level security|admin only|not allowed|Unauthorized|403/i.test(m + code)) return 'אין לך הרשאה לפעולה הזו. העלאה פתוחה למנהלים בלבד.';
    if (/a file or a link/.test(m)) return 'צריך קובץ או קישור, אחד מהם.';
    if (/invalid media link/.test(m)) return 'הקישור לא תקין. צריך כתובת מלאה שמתחילה ב-https, ולמחברת: כתובת של Google.';
    if (/invalid media topics/.test(m)) return 'זמני הנושאים לא תקינים: לכל נושא צריך שם וזמן, והזמנים בסדר עולה.';
    if (/invalid media/.test(m)) return 'הפרטים של התוצר לא תקינים.';
    if (/not active/.test(m)) return 'החשבון עוד לא פעיל.';
    if (/Failed to fetch|NetworkError|Load failed|network/i.test(m)) return 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.';
    return 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.';
  }
  function client() {
    var a = auth();
    return a ? a.client() : Promise.reject(new Error('no account module'));
  }
  function byChapter(rows) {
    var out = {};
    (rows || []).forEach(function (r) {
      if (!r || !r.chapter || !r.kind) return;
      (out[r.chapter] = out[r.chapter] || {})[r.kind] = Object.assign({}, r.data || {}, { updated_at: r.updated_at || '' });
    });
    return out;
  }
  function announce(course) {
    try { document.dispatchEvent(new CustomEvent('campus:media', { detail: { course: course } })); } catch (e) { /* old browser */ }
  }

  /* Every output of a course, as { chapterId: { podcast: {...}, slides: {...}, notebook: {...} } }.
     Never rejects: a visitor, an account that is not active yet, or a backend without this feature all give {}. */
  function list(course, force) {
    course = course || 'apollo';
    var a = auth();
    if (!a || !a.wanted()) return Promise.resolve({});
    if (!force) {
      if (lists[course]) return lists[course];
      var c = ssGet(LIST_KEY + course);
      if (c && Date.now() - c.at < LIST_FRESH) { known[course] = byChapter(c.rows); return (lists[course] = Promise.resolve(known[course])); }
    }
    lists[course] = a.session().then(function (s) {
      if (!s) return {};
      return client().then(function (c2) { return c2.schema('campus').rpc('course_media', { p_course: course }); }).then(function (r) {
        if (r.error) return known[course] || {};
        ssSet(LIST_KEY + course, { at: Date.now(), rows: r.data || [] });
        known[course] = byChapter(r.data);
        announce(course);
        return known[course];
      });
    }).catch(function () { return known[course] || {}; });
    return lists[course];
  }
  /* what the last list() learned, without waiting (null before the first answer) */
  function peek(course) { return known[course || 'apollo'] || null; }
  function forget(course) { delete lists[course]; ssSet(LIST_KEY + course, null); }

  /* Signed links for files in the store: { path: url }. A path the account may not read is simply missing from the answer. */
  function urls(paths) {
    paths = (paths || []).filter(Boolean);
    var cache = ssGet(URL_KEY) || {}, out = {}, need = [], now = Date.now();
    paths.forEach(function (p) {
      if (cache[p] && cache[p][1] - now > SIGN_REUSE) out[p] = cache[p][0]; else if (need.indexOf(p) < 0) need.push(p);
    });
    if (!need.length) return Promise.resolve(out);
    return client().then(function (c) { return c.storage.from(BUCKET).createSignedUrls(need, SIGN_SECONDS); }).then(function (r) {
      if (r.error) throw fail(r.error);
      (r.data || []).forEach(function (x) {
        if (!x || x.error || !x.signedUrl || !x.path) return;
        out[x.path] = x.signedUrl;
        cache[x.path] = [x.signedUrl, now + SIGN_SECONDS * 1000];
      });
      Object.keys(cache).forEach(function (p) { if (cache[p][1] < now) delete cache[p]; });
      ssSet(URL_KEY, cache);
      return out;
    });
  }
  function url(path) { return urls([path]).then(function (m) { if (!m[path]) throw fail({ message: 'file not found' }); return m[path]; }); }

  function clock(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  /* "12:34" or "1:02:03" or plain seconds -> seconds, NaN when it is not a time */
  function seconds(text) {
    var t = String(text == null ? '' : text).trim();
    if (/^\d+(\.\d+)?$/.test(t)) return +t;
    var m = /^(?:(\d+):)?(\d{1,3}):([0-5]?\d(?:\.\d+)?)$/.exec(t);
    return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) : NaN;
  }

  /* One output, ready for a page: the stored paths become links that work now.
       podcast  -> { file, seconds, length, topics: [{t, n, id}], name }
       slides   -> { pages: [url, ...], pdf: url|'' }   or   { link }   (a deck kept somewhere else)
       notebook -> { link } */
  function resolve(kind, data) {
    data = data || {};
    if (kind === 'notebook') return Promise.resolve({ link: data.url || '' });
    if (kind === 'podcast') {
      var meta = { seconds: data.seconds || 0, length: data.seconds ? clock(data.seconds) : '', topics: data.topics || [], name: data.name || '' };
      if (data.url) return Promise.resolve(Object.assign({ file: data.url }, meta));
      return url(data.path).then(function (u) { return Object.assign({ file: u }, meta); });
    }
    if (kind === 'slides') {
      if (data.url) return Promise.resolve({ link: data.url });
      var all = (data.pages || []).concat(data.pdf ? [data.pdf] : []);
      return urls(all).then(function (m) {
        var pages = (data.pages || []).map(function (p) { return m[p]; }).filter(Boolean);
        if (!pages.length) throw fail({ message: 'file not found' });
        return { pages: pages, pdf: (data.pdf && m[data.pdf]) || '' };
      });
    }
    return Promise.reject(fail({ message: 'invalid media kind' }));
  }

  /* ---------- for the admin screen ---------- */
  function rpc(fn, args) {
    return client().then(function (c) { return c.schema('campus').rpc(fn, args); }).then(function (r) {
      if (r.error) throw fail(r.error);
      return r.data;
    }, function (e) { throw fail(e); });
  }
  /* The same list as list(), asked from the server now, and with the reason when it fails (the admin screen shows it). */
  function load(course) {
    return rpc('course_media', { p_course: course }).then(function (rows) {
      ssSet(LIST_KEY + course, { at: Date.now(), rows: rows || [] });
      known[course] = byChapter(rows);
      lists[course] = Promise.resolve(known[course]);
      return known[course];
    });
  }
  /* every file an output points to */
  function filesOf(data) {
    data = data || {};
    return [data.path, data.pdf].concat(data.pages || []).filter(Boolean);
  }
  function removeFiles(paths) {
    paths = (paths || []).filter(Boolean);
    if (!paths.length) return Promise.resolve();
    return client().then(function (c) { return c.storage.from(BUCKET).remove(paths); }).then(function () { /* a leftover file harms nothing */ }, function () {});
  }
  /* Saves an output, then removes from the store the files the previous version pointed to and the new one does not. */
  function save(course, chapter, kind, data) {
    return rpc('admin_set_course_media', { p_course: course, p_chapter: chapter, p_kind: kind, p_data: data }).then(function (r) {
      forget(course);
      var keep = filesOf(r.data), old = filesOf(r.previous).filter(function (p) { return keep.indexOf(p) < 0; });
      return removeFiles(old).then(function () { return r.data; });
    });
  }
  function remove(course, chapter, kind) {
    return rpc('admin_delete_course_media', { p_course: course, p_chapter: chapter, p_kind: kind }).then(function (r) {
      forget(course);
      return removeFiles(filesOf(r.previous));
    });
  }
  /* A new, never reused name in the store: <course>/<chapter>/<what>-<time>[/<file>]. A new name per upload means a replaced
     file is never served from an old copy kept by a browser. */
  function stamp() { return new Date().toISOString().replace(/\D/g, '').slice(0, 14); }
  function pathFor(course, chapter, what, file) { return course + '/' + chapter + '/' + what + '-' + stamp() + (file ? '/' + file : ''); }

  /* Uploads one file. onProgress gets a number from 0 to 1. Resolves with the path. */
  function upload(path, blob, opts) {
    opts = opts || {};
    return client().then(function (c) {
      return c.auth.getSession().then(function (r) {
        var s = r && r.data && r.data.session;
        if (!s) throw fail({ message: 'not signed in' });
        var base = String(c.supabaseUrl || '').replace(/\/$/, '');
        return new Promise(function (res, rej) {
          var x = new XMLHttpRequest();
          x.open('POST', base + '/storage/v1/object/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'));
          x.setRequestHeader('authorization', 'Bearer ' + s.access_token);
          if (c.supabaseKey) x.setRequestHeader('apikey', c.supabaseKey);
          x.setRequestHeader('x-upsert', 'false');
          x.setRequestHeader('cache-control', 'max-age=31536000');
          x.setRequestHeader('content-type', opts.type || blob.type || 'application/octet-stream');
          if (x.upload && opts.onProgress) x.upload.onprogress = function (e) { if (e.lengthComputable) opts.onProgress(e.loaded / e.total); };
          x.onload = function () {
            if (x.status >= 200 && x.status < 300) return res(path);
            var b = {};
            try { b = JSON.parse(x.responseText || '{}'); } catch (e) { /* not JSON */ }
            rej(fail({ message: (b.message || b.error || 'upload failed') + ' ' + x.status, code: b.statusCode || x.status }));
          };
          x.onerror = function () { rej(fail({ message: 'Failed to fetch' })); };
          x.send(blob);
        });
      });
    });
  }

  window.CampusMedia = {
    bucket: BUCKET, list: list, peek: peek, urls: urls, url: url, resolve: resolve, clock: clock, seconds: seconds, explain: explain,
    load: load, save: save, remove: remove, upload: upload, removeFiles: removeFiles, filesOf: filesOf, pathFor: pathFor
  };
})();
