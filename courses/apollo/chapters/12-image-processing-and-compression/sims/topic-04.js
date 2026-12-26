/* Chapter 12, topic 4: lossless compression. Run-length coding (RLE), LZ77 with its window, and prediction, whose limit is the noise.
   The rows come from the village of the test image: a "drawn map" of the same row (every pixel the mean grey of its land-cover class,
   so repeats are exact) and the satellite row itself (every value a measurement, so repeats are only almost exact). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH12, fmt = H.fmt;
  var X0 = 98, LEN = 36;                  // a 36-pixel stretch of a row, starting at column 99
  var ROW_RLE = 22, ROW_LZ = 17;          // row 23: gardens and streets; row 18: houses, shadows, gardens and streets
  var BOOK = 'AABBBBCCCDDDDDEE'.split('');                  // the example of the course book [f27]
  var TOKEN_BITS = 17;                    // an LZ77 triple here: distance 5 bits (up to 31 back), length 4 bits (up to 15), next value 8 bits
  var SMALLNUM = '600 10px "Noto Sans Hebrew", sans-serif';

  var means = null;
  function classMeans() {
    if (means) return means;
    var S = H.scene(), s = {}, n = {}, k, c;
    for (k = 0; k < H.N; k++) { c = S.cls[k]; s[c] = (s[c] || 0) + S.grey[k]; n[c] = (n[c] || 0) + 1; }
    means = {}; for (c in s) means[c] = Math.round(s[c] / n[c]);
    return means;
  }
  /* kind 'map': the mean grey of each pixel's class; kind 'image': the measured grey value */
  function rowOf(kind, y, x0, n) {
    var S = H.scene(), M = classMeans(), a = [], x;
    for (x = x0; x < x0 + n; x++) a.push(kind === 'map' ? M[S.cls[y * H.W + x]] : S.grey[y * H.W + x]);
    return a;
  }
  function rle(seq) { var r = [], i, t; for (i = 0; i < seq.length; i++) { t = r[r.length - 1]; if (t && t.v === seq[i]) t.n++; else r.push({ v: seq[i], n: 1, s: i }); } return r; }
  /* LZ77, greedy: at each step the longest match that starts inside the window (the nearest one on a tie); the match may run on
     into the part being coded, which is how a run of one value becomes a single triple. Every triple ends with one plain value. */
  function lz77(seq, win, lmax) {
    var t = [], i = 0, n = seq.length;
    while (i < n) {
      var bl = 0, bd = 0, j, L;
      for (j = Math.max(0, i - win); j < i; j++) {
        L = 0; while (i + L < n - 1 && L < lmax && seq[j + L] === seq[i + L]) L++;
        if (L > bl || (L === bl && L > 0 && i - j < bd)) { bl = L; bd = i - j; }
      }
      t.push({ d: bl ? bd : 0, l: bl, v: seq[i + bl], s: i });
      i += bl + 1;
    }
    return t;
  }

  /* A legend in one row, read from the right: a colour square and its label for each item. */
  function keyRow(ctx, items, xr, y, C) {
    ctx.save(); ctx.font = K.SMALL;
    items.forEach(function (it) { ctx.fillStyle = it[0]; ctx.fillRect(xr - 10, y - 5, 10, 10); K.text(ctx, it[1], xr - 15, y, C.muted, K.SMALL, 'right', true); xr -= ctx.measureText(it[1]).width + 32; });
    ctx.restore();
  }
  /* Square cells in rows of `per`, left to right as in the image. */
  function cellGrid(x, y, w, per, n, c) {
    var rows = Math.max(1, Math.ceil(n / per)), x0 = x + (w - per * c) / 2;
    return { c: c, x0: x0, y0: y, rows: rows, per: per, n: n, h: rows * c,
      xy: function (i) { return [x0 + (i % per) * c, y + Math.floor(i / per) * c]; },
      /* the boundary nearest to a point: 0 is before the first cell, n after the last */
      edge: function (px, py) {
        var row = K.clamp(Math.floor((py - y) / c), 0, rows - 1), col = K.clamp(Math.round((px - x0) / c), 0, per);
        return K.clamp(row * per + col, 0, n);
      },
      /* the point on a boundary: after cell i - 1 (on its row), or before cell 0 */
      edgeXY: function (i) { if (i <= 0) return [x0, y + c / 2]; var p = [x0 + ((i - 1) % per) * c, y + Math.floor((i - 1) / per) * c]; return [p[0] + c, p[1] + c / 2]; },
      cell: function (px, py) { var row = Math.floor((py - y) / c), col = Math.floor((px - x0) / c); if (row < 0 || row >= rows || col < 0 || col >= per) return -1; var i = row * per + col; return i < n ? i : -1; }
    };
  }
  /* One cell: a grey value (drawn in its grey, the number written in it) or a letter on a plain cell. */
  function cell(ctx, G, i, v, C, o) {
    var p = G.xy(i), c = G.c; o = o || {};
    var isNum = typeof v === 'number' && !o.count;
    ctx.save();
    if (o.count) { ctx.strokeStyle = C.you; ctx.lineWidth = 1.5; ctx.strokeRect(p[0] + 2, p[1] + 2, c - 4, c - 4); }
    else { ctx.fillStyle = isNum ? 'rgb(' + v + ',' + v + ',' + v + ')' : C.line; ctx.fillRect(p[0] + 1, p[1] + 1, c - 2, c - 2); }
    ctx.restore();
    var col = o.count ? C.you : isNum ? (v > 120 ? '#111111' : '#f2f2f2') : C.text;
    if (c >= 17) K.text(ctx, String(v), p[0] + c / 2, p[1] + c / 2 + 1, col, c >= 27 ? K.NUMS : SMALLNUM);
    if (o.dim) { ctx.save(); ctx.fillStyle = 'rgba(5,9,20,0.66)'; ctx.fillRect(p[0], p[1], c, c); ctx.restore(); }
  }
  /* A frame around cells a .. b - 1, one rectangle per row they cover. */
  function span(ctx, G, a, b, color, w, dash) {
    var i = a;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; if (dash) ctx.setLineDash(dash);
    while (i < b) {
      var rowEnd = Math.min(b, (Math.floor(i / G.per) + 1) * G.per), p = G.xy(i);
      ctx.strokeRect(p[0] + 0.5, p[1] + 0.5, (rowEnd - i) * G.c - 1, G.c - 1);
      i = rowEnd;
    }
    ctx.restore();
  }
  function tint(ctx, G, a, b, color) {
    var i;
    ctx.save(); ctx.fillStyle = color;
    for (i = a; i < b; i++) { var p = G.xy(i); ctx.fillRect(p[0], p[1], G.c, G.c); }
    ctx.restore();
  }

  /* =====================================================================================
     1. Run-length coding: a value and how many times it repeats.
     ===================================================================================== */
  Campus.sim('t4-rle', function (host, api) {
    var C = api.colors, N = K.narrow(), PER = N ? 12 : 18, cv = api.canvas(N ? 1.02 : 0.47), head = LEN;
    function seq() { return kind.value === 'book' ? BOOK : rowOf(kind.value, ROW_RLE, X0, LEN); }
    var kind = api.choice({ label: 'מה מקודדים', options: [{ value: 'image', label: 'שורה מתמונת הלוויין' }, { value: 'map', label: 'אותה שורה במפה מצוירת' }, { value: 'book', label: 'האותיות מהספר' }], value: 'image',
      onChange: function () { head = seq().length; } });
    var out = api.readout();
    api.note('שורה 23 בתמונה, עמודות 99 עד 134, ליד הבתים של הכפר: חצרות ושבילים. במפה המצוירת כל פיקסל מקבל את הגוון הממוצע של הסוג שלו, ולכן שכנים מאותו סוג שווים בדיוק. כל ערך וכל מונה: 8 ביט. באותיות מהספר: 6 ביט לאות, ו-7 ביט לכל אות או מספר בפלט, כמו בספר.');
    api.onState(function (s) { if (s.kind) kind.set(s.kind); head = s.head != null ? s.head : seq().length; });
    api.keeps(function () { return head; }, function (v) { head = v; });
    function lay() {
      var w = cv.w, h = cv.h, n = seq().length, inRows = Math.ceil(LEN / PER), outRows = Math.ceil(2 * LEN / PER);
      var c = Math.min((w - 16) / PER, (h - 66) / (inRows + outRows), 34);
      var A = cellGrid(8, 24, w - 16, PER, n, c), B = cellGrid(8, 24 + A.h + 34, w - 16, PER, 2 * n, c);
      return { w: w, h: h, A: A, B: B, n: n };
    }
    var hand = api.grab(cv, [{ color: C.you, r: 18,
      at: function () { var g = lay(), p = g.A.edgeXY(Math.min(head, g.n)); return [p[0], p[1] + g.A.c / 2 + 4]; },
      set: function (x, y) { var g = lay(); head = g.A.edge(x, y - g.A.c / 2 - 4); } }], { hint: 'גררו את ראש הקריאה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), A = g.A, B = g.B, s = seq(), n = s.length, book = kind.value === 'book', runs = rle(s), i, o = 0;
      head = K.clamp(head, 0, n);
      ctx.clearRect(0, 0, g.w, g.h);
      var bIn = book ? 6 : 8, bOut = book ? 7 : 8;
      K.text(ctx, 'הקלט: ' + n + (book ? ' אותיות' : ' ערכים') + ', ' + fmt(n * bIn) + ' ביט', A.x0 + A.per * A.c, A.y0 - 11, C.muted, K.SMALL, 'right', true);
      for (i = 0; i < n; i++) cell(ctx, A, i, s[i], C, { dim: i >= head });
      /* the runs read so far: a frame around each, and in the output its value and its count */
      var done = 0, cur = null;
      runs.forEach(function (r) {
        if (r.s >= head) return;
        var m = Math.min(r.n, head - r.s), last = r.s + m >= head;
        span(ctx, A, r.s, r.s + m, last ? C.you : C.c + 'aa', last ? 2.5 : 1.5);
        cell(ctx, B, o, r.v, C); cell(ctx, B, o + 1, m, C, { count: true });
        if (last) { span(ctx, B, o, o + 2, C.you, 2.5); cur = { v: r.v, m: m, full: m === r.n }; }
        o += 2; done++;
      });
      K.text(ctx, 'הפלט: ' + (book ? 'אות ומספר' : 'ערך ומונה') + ' לכל רצף, ' + fmt(o * bOut) + ' ביט', B.x0 + B.per * B.c, B.y0 - 11, C.muted, K.SMALL, 'right', true);
      /* the reading head */
      var hp = A.edgeXY(head);
      K.line(ctx, hp[0], hp[1] - A.c / 2 - 2, hp[0], hp[1] + A.c / 2 + 2, C.you, 2.5);
      hand.paint(ctx);
      var total = runs.length * 2 * bOut, raw = n * bIn, txt;
      if (!head) txt = 'הראש בתחילת השורה: עוד לא נקרא שום ' + (book ? 'אות' : 'ערך') + '. גררו אותו ימינה.';
      else txt = 'נקראו <b>' + head + '</b> ' + (book ? 'אותיות' : 'ערכים') + ' (' + fmt(head * bIn) + ' ביט), ונכתבו <b>' + done + '</b> זוגות (' + fmt(o * bOut) + ' ביט). ' +
        (cur ? 'הרצף הנוכחי: ' + H.ltr(String(cur.v)) + ', ' + (cur.full ? '' : 'עד כאן ') + (cur.m === 1 ? 'פעם אחת' : cur.m + ' פעמים') + '. ' : '');
      if (head === n) {
        txt = (book ? 'השורה <b>' + H.ltr('AABBBBCCCDDDDDEE') + '</b> נכתבת <b>' + H.ltr('A2B4C3D5E2') + '</b>: ' : 'כל הקטע: ') +
          (book ? '' : '<b>' + n + '</b> ערכים, <b>' + runs.length + '</b> רצפים. ') + fmt(raw) + ' ביט ' + (total < raw ? 'הפכו ל-' : 'גדלו ל-') + '<b>' + fmt(total) + '</b> ביט, ' +
          (total < raw ? 'קטן פי <b>' + H.sig(raw / total, 2) + '</b>.' : 'גדול פי <b>' + H.sig(total / raw, 2) + '</b>.');
        if (!book) {
          var full = rle(rowOf(kind.value, ROW_RLE, 0, H.W)).length;
          txt += ' ובכל השורה, 160 פיקסלים: <b>' + full + '</b> רצפים, ' + fmt(full * 16) + ' ביט במקום 1,280. ' +
            (kind.value === 'image' ? 'כמעט כל ערך שונה מהשכן שלו, ולכן כמעט כל רצף הוא באורך 1, ועולה פי 2.' : 'רצפים ארוכים: כאן RLE מצוין.');
        }
      }
      out.set(txt);
    });
  });

  /* =====================================================================================
     2. LZ77: a repeat of something already read becomes a pointer back into the window.
     ===================================================================================== */
  Campus.sim('t4-lz77', function (host, api) {
    var C = api.colors, N = K.narrow(), PER = N ? 12 : 18, cv = api.canvas(N ? 1.05 : 0.46), win = 16, ti = -1;
    var kind = api.choice({ label: 'מה מקודדים', options: [{ value: 'map', label: 'המפה המצוירת' }, { value: 'image', label: 'תמונת הלוויין' }], value: 'map', onChange: function () { ti = -1; } });
    var out = api.readout();
    api.note('שורה 18 בתמונה, עמודות 99 עד 134: בתים, צללים, חצרות ושבילים. כל שלישייה: כמה צעדים אחורה, כמה ערכים להעתיק, והערך הבא. בהדמיה היא תופסת 17 ביט: 5 למרחק, 4 לאורך ו-8 לערך. החלון הירוק: עד כמה אחורה מחפשים.');
    api.onState(function (s) { if (s.kind) kind.set(s.kind); if (s.win != null) win = s.win; ti = s.t != null ? s.t : -1; });
    api.keeps(function () { return [win, ti]; }, function (v) { win = v[0]; ti = v[1]; });
    function seq() { return rowOf(kind.value, ROW_LZ, X0, LEN); }
    function toks() { return lz77(seq(), win, 15); }
    function curT() { var T = toks(); return ti < 0 || ti >= T.length ? T.length - 1 : ti; }
    function lay() {
      var w = cv.w, h = cv.h, rows = Math.ceil(LEN / PER), c = Math.min((w - 16) / PER, N ? 27 : 32);
      var A = cellGrid(8, 30, w - 16, PER, LEN, c);
      return { w: w, h: h, A: A, chipsY: A.y0 + A.h + 42 };
    }
    var hand = api.grab(cv, [
      { color: C.you, r: 18,
        at: function () { var g = lay(), T = toks(), t = T[curT()], p = g.A.edgeXY(t.s + t.l + 1); return [p[0], p[1] + g.A.c / 2 + 6]; },
        set: function (x, y) { var g = lay(), e = g.A.edge(x, y - g.A.c / 2 - 6), T = toks(), k; for (k = 0; k < T.length; k++) if (T[k].s < e) ti = k; if (e === 0) ti = 0; } },
      { color: C.c, r: 18,
        off: function () { return toks()[curT()].s === 0; },
        at: function () { var g = lay(), t = toks()[curT()], a = Math.max(0, t.s - win), p = g.A.xy(a); return [p[0], p[1] - 6]; },
        set: function (x, y) { var g = lay(), t = toks()[curT()], e = g.A.edge(x, y + 6 + g.A.c / 2); var keep = t.s; win = K.clamp(keep - e, 1, 31); var T = toks(), k; ti = 0; for (k = 0; k < T.length; k++) if (T[k].s <= keep) ti = k; } }
    ], { hint: 'גררו את ראש הקריאה ואת קצה החלון' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), A = g.A, s = seq(), T = toks(), k = curT(), t = T[k], i;
      ctx.clearRect(0, 0, g.w, g.h);
      var end = t.s + t.l + 1, a = Math.max(0, t.s - win);
      K.text(ctx, 'הקלט: 36 ערכים, 288 ביט', A.x0 + A.per * A.c, A.y0 - 17, C.muted, K.SMALL, 'right', true);
      for (i = 0; i < LEN; i++) cell(ctx, A, i, s[i], C, { dim: i >= end });
      /* the window, the match in it, and the part coded by this triple */
      if (t.s > 0) { tint(ctx, A, a, t.s, C.c + '30'); span(ctx, A, a, t.s, C.c, 1.5, [4, 3]); }
      if (t.l) span(ctx, A, t.s - t.d, t.s - t.d + t.l, C.c, 3);
      span(ctx, A, t.s, end, C.you, 3);
      if (t.l) {
        var p1 = A.xy(t.s), p0 = A.xy(t.s - t.d), x1 = p1[0] + A.c * 0.3, x0 = p0[0] + A.c * 0.3, y1 = p1[1] + 2, y0 = p0[1] + 2, lift = Math.min(26, 8 + Math.abs(x1 - x0) * 0.15);
        ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1);
        var cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - lift; ctx.quadraticCurveTo(cx, cy, x0, y0); ctx.stroke();
        var ang = Math.atan2(y0 - cy, x0 - cx); ctx.fillStyle = C.you; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 - 8 * Math.cos(ang - 0.45), y0 - 8 * Math.sin(ang - 0.45)); ctx.lineTo(x0 - 8 * Math.cos(ang + 0.45), y0 - 8 * Math.sin(ang + 0.45)); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      var hp = A.edgeXY(end);
      K.line(ctx, hp[0], hp[1] - A.c / 2 - 2, hp[0], hp[1] + A.c / 2 + 2, C.you, 2.5);
      /* the triples written so far, as chips, left to right */
      var x = A.x0, row = 0, right = A.x0 + A.per * A.c, bits = (k + 1) * TOKEN_BITS;
      K.text(ctx, 'הפלט: ' + (k + 1) + ' שלישיות, ' + fmt(bits) + ' ביט', right, g.chipsY - 16, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.font = K.NUMS;
      var chips = T.map(function (q) {
        var s1 = '(' + q.d + ',' + q.l + ',' + q.v + ')', tw = ctx.measureText(s1).width + 12;
        if (x + tw > right) { x = A.x0; row++; }
        x += tw + 6; return { q: q, s: s1, x: x - tw - 6, row: row, w: tw };
      }), step = K.clamp(Math.min(g.h - g.chipsY - 2, 7 * 28) / (row + 1), 18, 28), ch = Math.min(22, step - 3);      // more than seven rows of chips stand closer, and take no more place
      chips.slice(0, k + 1).forEach(function (p, i) {
        var y = g.chipsY + p.row * step;
        ctx.strokeStyle = i === k ? C.you : (p.q.l ? C.c : C.line); ctx.lineWidth = i === k ? 2 : 1.2; ctx.strokeRect(p.x + 0.5, y + 0.5, p.w - 1, ch - 1);
        K.text(ctx, p.s, p.x + p.w / 2, y + ch / 2 + 1, i === k ? C.you : p.q.l ? C.text : C.muted, K.NUMS);
      });
      ctx.restore();
      hand.paint(ctx);
      var all = T.length * TOKEN_BITS, msg;
      msg = t.l ? 'השלישייה <b>' + H.ltr('(' + t.d + ', ' + t.l + ', ' + t.v + ')') + '</b>: חזור ' + (t.d === 1 ? '<b>צעד אחד</b>' : '<b>' + t.d + '</b> צעדים') + ' אחורה, העתק משם ' + (t.l === 1 ? '<b>ערך אחד</b>' : '<b>' + t.l + '</b> ערכים') + ', והוסף את הערך ' + H.ltr(String(t.v)) + '. ' :
        'השלישייה <b>' + H.ltr('(0, 0, ' + t.v + ')') + '</b>: ' + (t.s ? 'בחלון אין התאמה, ולכן כותבים את הערך עצמו. ' : 'ההתחלה: עוד אין חלון, ולכן כותבים את הערך עצמו. ');
      msg += 'החלון: ' + win + ' ערכים אחורה. כל השורה: <b>' + T.length + '</b> שלישיות, ' + fmt(all) + ' ביט במקום 288' + (all < 288 ? ', קטן פי <b>' + H.sig(288 / all, 2) + '</b>.' : ', <b>יותר</b> מהמקור.');
      if (kind.value === 'image') msg += ' בתמונה כמעט אין שני ערכים שווים בדיוק, ולכן כמעט אין למה להצביע.';
      else if (win < 8) msg += ' החלון קצר: הבתים הקודמים כבר מחוץ לו.';
      out.set(msg);
    });
  });

  /* =====================================================================================
     3. Prediction: code the difference from the left neighbour. Its histogram is narrow; noise widens it.
     ===================================================================================== */
  var pcache = {};
  function imgN(sig) { return pcache['i' + sig] || (pcache['i' + sig] = sig ? H.addNoise(H.scene().grey, 'gauss', sig, 41) : H.scene().grey); }
  /* the difference from the prediction: the pixel to the left (in the first column, the pixel above) */
  function diffs(sig) {
    if (pcache['d' + sig]) return pcache['d' + sig];
    var a = imgN(sig), d = new Int16Array(H.N), x, y, k;
    for (y = 0; y < H.H; y++) for (x = 0; x < H.W; x++) { k = y * H.W + x; d[k] = a[k] - (x ? a[k - 1] : y ? a[k - H.W] : 128); }
    return (pcache['d' + sig] = d);
  }
  function ent(sig) {
    var key = 'e' + sig;
    if (!pcache[key]) pcache[key] = { v: H.entropy(imgN(sig), 0, 255), d: H.entropy(diffs(sig), -255, 255) };
    return pcache[key];
  }
  Campus.sim('t4-predict', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.5 : 0.62), row = 60;
    var view = api.choice({ label: 'מה רואים', options: [{ value: 'v', label: 'ערכים' }, { value: 'd', label: 'הפרשים' }], value: 'd' });
    var noise = api.slider({ label: 'רעש נוסף', min: 0, max: 20, step: 1, value: 0, digits: 0, format: function (v) { return 'σ ' + v; } });
    var out = api.readout();
    api.note('החיזוי: הפיקסל שמשמאל. ההפרש הוא הערך פחות החיזוי. בתמונת ההפרשים אפור בינוני הוא 0, והבדלים קטנים מוגדלים פי 4 כדי שייראו. הביטים לפיקסל הם האנטרופיה: הערכה לכמה ביטים צריך, בממוצע, כדי לכתוב כל מספר בנפרד.');
    api.onState(function (s) { if (s.view) view.set(s.view); if (s.noise != null) noise.set(s.noise); if (s.row != null) row = s.row; });
    api.keeps(function () { return row; }, function (v) { row = v; });
    function lay() {
      var w = cv.w, h = cv.h, I, Ph, Pp;
      if (N) {
        I = H.fit(8, 6, w - 16, h * 0.4);
        var y1 = I.y + I.h + 30, hh = (h - y1 - 50) / 2;
        Ph = { x0: 36, y0: y1, x1: w - 12, y1: y1 + hh }; Pp = { x0: 36, y0: y1 + hh + 40, x1: w - 12, y1: h - 22 };
      } else {
        I = H.fit(w * 0.5 + 4, 8, w * 0.5 - 12, h - 16);
        var hh2 = (h - 100) / 2;
        Ph = { x0: 44, y0: 24, x1: w * 0.5 - 16, y1: 24 + hh2 }; Pp = { x0: 44, y0: 24 + hh2 + 52, x1: w * 0.5 - 16, y1: h - 24 };
      }
      return { w: w, h: h, I: I, Ph: Ph, Pp: Pp };
    }
    var hand = api.grab(cv, [{ color: C.you, r: 16,
      at: function () { var I = lay().I; return [I.x + I.w * 0.5, I.y + (row + 0.5) * I.s]; },
      hit: function (x, y) { var I = lay().I; return x >= I.x - 10 && x <= I.x + I.w + 10 ? Math.abs(y - (I.y + (row + 0.5) * I.s)) : 1e9; },
      set: function (x, y) { var I = lay().I; row = K.clamp(Math.floor((y - I.y) / I.s), 0, H.H - 1); } }], { hint: 'גררו את קו השורה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, sig = noise.value, a = imgN(sig), d = diffs(sig), E = ent(sig), dv = view.value === 'd', x, k;
      ctx.clearRect(0, 0, g.w, g.h);
      if (dv) H.drawGrey(ctx, d, H.W, H.H, I.x, I.y, I.w, I.h, function (v) { return K.clamp(128 + 4 * v, 0, 255); });
      else H.drawGrey(ctx, a, H.W, H.H, I.x, I.y, I.w, I.h);
      H.frameImg(ctx, I, C);
      var ry = I.y + (row + 0.5) * I.s;
      K.line(ctx, I.x, ry, I.x + I.w, ry, C.you, 1.5);
      /* the histogram of what is shown: values 0..255, or differences -128..127 (index + 128) */
      var hist = new Float64Array(256);
      if (dv) for (k = 0; k < H.N; k++) hist[K.clamp(d[k] + 128, 0, 255)]++; else for (k = 0; k < H.N; k++) hist[a[k]]++;
      var hm = 0; for (k = 0; k < 256; k++) if (hist[k] > hm) hm = hist[k];
      var Ph = H.axes(g.Ph, [0, 256], [0, hm * 1.08]);
      H.frame(ctx, Ph, C);
      H.bars(ctx, Ph, hist, dv ? C.you : C.a);
      var labs = dv ? [[0, '−128'], [128, '0'], [255, '+127']] : [[0, '0'], [128, '128'], [255, '255']];
      labs.forEach(function (l) { K.text(ctx, l[1], Ph.X(l[0] + 0.5), Ph.b.y1 + 11, C.muted, K.NUMS); });
      K.text(ctx, (dv ? 'כמה פיקסלים בכל הפרש' : 'כמה פיקסלים בכל ערך') + ': ' + H.sig(dv ? E.d : E.v, 3) + ' ביט לפיקסל', Ph.b.x1, Ph.b.y0 - 11, dv ? C.you : C.a, K.SMALL, 'right', true);
      /* the profile along the row: values (blue) and differences (gold) on one axis */
      var Pp = H.axes(g.Pp, [0, H.W], [-90, 255]);
      H.frame(ctx, Pp, C);
      K.line(ctx, Pp.b.x0, Pp.Y(0), Pp.b.x1, Pp.Y(0), C.line, 1, [3, 3]);
      [0, 255].forEach(function (v) { K.text(ctx, String(v), Pp.b.x0 - 6, Pp.Y(v), C.muted, K.NUMS, 'right'); });
      function line(get, col, wd) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); for (x = 0; x < H.W; x++) { var px = Pp.X(x + 0.5), py = Pp.Y(get(x)); if (x) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
      line(function (x) { return a[row * H.W + x]; }, C.a, 1.5);
      line(function (x) { return d[row * H.W + x]; }, C.you, 1.5);
      keyRow(ctx, [[C.a, 'ערך'], [C.you, 'הפרש']], Pp.b.x1, Pp.b.y0 - 12, C);
      K.text(ctx, 'לאורך השורה', Pp.b.x0, Pp.b.y0 - 11, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var r = 8 / E.d;
      out.set('שורה <b>' + (row + 1) + '</b>. הערכים עצמם: <b>' + H.sig(E.v, 3) + '</b> ביט לפיקסל. ההפרשים מהשכן: <b>' + H.sig(E.d, 3) + '</b> ביט לפיקסל, ולכן הערכה ליחס הדחיסה היא פי <b>' + H.sig(r, 3) + '</b>. ' +
        (sig ? 'הרעש הוסיף לכל פיקסל סטייה אקראית, ואת האקראיות אי אפשר לחזות: הגבעה של ההפרשים התרחבה.' : 'רוב ההפרשים קרובים ל-0, כי שכנים דומים: מספרים קטנים ושכיחים דורשים פחות ביטים.'));
    });
  });

  /* ---- glossary visuals ---- */
  /* The glossary panel is narrow (about 250 px), so these visuals use rows of 8 cells. */
  Campus.gloss('g-rle', function (host, api) {
    var cv = api.canvas(0.78);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, c = Math.min((w - 24) / 8, 30, (h - 64) / 4), A = cellGrid(12, 22, w - 24, 8, 16, c), B = cellGrid(12, 22 + 2 * c + 30, w - 24, 8, 10, c), i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 16; i++) cell(ctx, A, i, BOOK[i], C);
      rle(BOOK).forEach(function (q, j) { span(ctx, A, q.s, q.s + q.n, C.c + 'aa', 1.5); cell(ctx, B, 2 * j, q.v, C); cell(ctx, B, 2 * j + 1, q.n, C, { count: true }); });
      K.text(ctx, '16 אותיות × 6 ביט = 96 ביט', A.x0 + 8 * c, A.y0 - 11, C.muted, K.SMALL, 'right', true);
      K.text(ctx, '10 סמלים × 7 ביט = 70 ביט', A.x0 + 8 * c, B.y0 - 11, C.you, K.SMALL, 'right', true);
    });
  });
  Campus.gloss('g-lz77', function (host, api) {
    var cv = api.canvas(0.44);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, v = 'ABBCABBCABBD'.split(''), c = Math.min((w - 24) / 12, 34), A = cellGrid(12, 44, w - 24, 12, 12, c), i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 12; i++) cell(ctx, A, i, v[i], C);
      span(ctx, A, 0, 7, C.c, 2.5); span(ctx, A, 4, 12, C.you, 3);
      var x1 = A.xy(4)[0] + c * 0.3, x0 = A.xy(0)[0] + c * 0.3, y = A.y0 + 1, cy = A.y0 - 22;
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo((x0 + x1) / 2, cy, x0, y); ctx.stroke(); ctx.restore();
      K.dot(ctx, x0, y, 3.5, C.you);
      K.text(ctx, '(4, 7, D)', (x0 + x1) / 2, 12, C.you, K.NUMS);
      K.text(ctx, 'חזור 4 אחורה, העתק 7, הוסף D', w / 2, A.y0 + c + 16, C.muted, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-ratio', function (host, api) {
    var cv = api.canvas(0.55);
    var r = api.slider({ label: 'ביטים לפיקסל אחרי הדחיסה', min: 1, max: 8, step: 0.5, value: 4, digits: 1 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, x0 = 12, x1 = w - 96, bh = 20, v = r.value;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(x0, 10, x1 - x0, bh); ctx.fillStyle = C.c; ctx.fillRect(x0, 44, (x1 - x0) * v / 8, bh); ctx.restore();
      K.text(ctx, 'לפני: 8 ביט', w - 10, 10 + bh / 2, C.a, K.SMALL, 'right', true);
      K.text(ctx, 'אחרי: ' + v + ' ביט', w - 10, 44 + bh / 2, C.c, K.SMALL, 'right', true);
      K.text(ctx, 'יחס הדחיסה: פי ' + H.sig(8 / v, 3), w / 2, h - 36, C.you, K.LABEL, 'center', true);
      K.text(ctx, '8 / ' + v + ' = ' + H.sig(8 / v, 3), w / 2, h - 14, C.muted, K.NUMS, 'center');
    });
  });
})();
