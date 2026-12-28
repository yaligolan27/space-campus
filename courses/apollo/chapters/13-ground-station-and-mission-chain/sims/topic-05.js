/* Chapter 13, topic 5: ground stations and networks. Contact by latitude, a network of stations, a relay in geostationary orbit. Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* ---- one day of a sun-synchronous satellite like Sentinel-2 [f1, f2] ---- */
  var ALT = H.S2.h, ORB = { a: K.RE + ALT, inc: H.S2.inc, node: -40, nodeRate: K.SUN_RATE / 86400 };
  var STEP = 15, NS = 86400 / STEP;                   // s per sample, samples per day
  var LAM = K.lam(ALT, H.MASK);                       // rad, the station's circle at 5 deg minimum elevation
  var GEO_R = K.RE + 35786, GRAZE = K.RE + 100;       // km; a relay link must clear the atmosphere by 100 km (an illustration)
  var TR = null;
  function track() {                                   // [lat, lon] every STEP seconds over 24 h, and positions in an Earth-fixed frame
    if (TR) return TR;
    TR = { ll: [], xyz: [] };
    for (var k = 0; k <= NS; k++) {
      var p = K.sub(ORB, k * STEP), la = p[0] * D2R, lo = p[1] * D2R, r = ORB.a;
      TR.ll.push([p[0], p[1]]); TR.xyz.push([r * Math.cos(la) * Math.cos(lo), r * Math.cos(la) * Math.sin(lo), r * Math.sin(la)]);
    }
    return TR;
  }
  /* Which samples of the day the station at (lat, lon) sees. */
  function seen(lat, lon) {
    var T = track().ll, cl = Math.cos(LAM), s0 = Math.sin(lat * D2R), c0 = Math.cos(lat * D2R), f = new Uint8Array(NS + 1), k, p;
    for (k = 0; k <= NS; k++) { p = T[k]; f[k] = Math.sin(p[0] * D2R) * s0 + Math.cos(p[0] * D2R) * c0 * Math.cos((p[1] - lon) * D2R) >= cl ? 1 : 0; }
    return f;
  }
  /* Runs of 1 in a flag array: [[k0, k1], ...]. */
  function runs(f) { var out = [], k, s = -1; for (k = 0; k <= NS; k++) { if (f[k] && s < 0) s = k; if (!f[k] && s >= 0) { out.push([s, k - 1]); s = -1; } } if (s >= 0) out.push([s, NS]); return out; }
  /* The longest stretch without contact, in samples (the day wraps around). */
  function longestGap(f) {
    var k, best = 0, cur = 0, first = -1;
    for (k = 0; k <= NS; k++) { if (f[k]) { if (first < 0) first = k; cur = 0; } else { cur++; if (cur > best) best = cur; } }
    if (first < 0) return NS;
    var tail = 0; for (k = NS; k >= 0 && !f[k]; k--) tail++;
    return Math.max(best, first + tail);
  }
  /* Segments of the day's track where flag is (or is not) set, for drawing. */
  function pieces(f, want) {
    var T = track().ll, out = [], cur = [], k;
    for (k = 0; k <= NS; k++) { if (!!f[k] === want) cur.push(T[k]); else if (cur.length) { out.push(cur); cur = []; } }
    if (cur.length) out.push(cur);
    return out;
  }
  function hm(hours) { var h = Math.floor(hours), m = Math.round((hours - h) * 60); if (m === 60) { h++; m = 0; } return h + ':' + (m < 10 ? '0' : '') + m; }

  /* =====================================================================================
     1. One station: how many passes a day, by latitude
     ===================================================================================== */
  Campus.sim('t5-latitude', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.3 : 0.5);
    var la = api.slider({ label: 'קו רוחב', min: -85, max: 85, step: 1, value: 0, unit: '°', digits: 0 });
    var lo = api.slider({ label: 'קו אורך', min: -180, max: 180, step: 1, value: 20, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('לוויין בגובה 786 ק"מ במסלול מסונכרן שמש, כמו Sentinel-2, וזווית הגבהה מינימלית של 5°. על המפה: יממה אחת של עקבה, ובירוק הקטעים שהתחנה רואה. המספרים בגרף הם ממוצע של 20 יממות ושש תחנות על כל קו רוחב.');
    api.onState(function (s) { if (s.lat != null) la.set(s.lat); if (s.lon != null) lo.set(s.lon); });
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: 10 });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      var sw = 36 * cv.z;      /* what the 2D/3D switch needs over the map */
      if (nar) { var mw = w - 16, my = Math.max(38, sw); return { mx: 8, my: my, mw: mw, mh: mw / 2, cx: 44, cy: my + mw / 2 + 42, cw: w - 60, ch: h - my - mw / 2 - 88, nar: true }; }
      var mw2 = Math.min(w * 0.64, (h - 16) * 2);
      return { mx: 8, my: Math.max((h - mw2 / 2) / 2, Math.min(h - mw2 / 2 - 4, sw)), mw: mw2, mh: mw2 / 2, cx: mw2 + 58, cy: 34, cw: w - mw2 - 74, ch: h - 104, nar: false };
    }
    function chX(L, a) { return L.cx + Math.abs(a) / 90 * L.cw; }
    function chY(L, m) { return L.cy + L.ch - m / 180 * L.ch; }
    var hand = api.grab(cv, [
      { r: 20, color: C.you, off: function () { return V.is3d; }, at: function () { var L = lay(); return [L.mx + (lo.value + 180) / 360 * L.mw, L.my + (90 - la.value) / 180 * L.mh]; },
        set: function (x, y) { var L = lay(); lo.set(Math.round(K.clamp((x - L.mx) / L.mw * 360 - 180, -180, 180))); la.set(Math.round(K.clamp(90 - (y - L.my) / L.mh * 180, -85, 85))); } },
      { r: 20, color: C.c, at: function () { var L = lay(); return [chX(L, la.value), chY(L, H.latLook(H.LAT_M, la.value))]; },
        set: function (x) { var L = lay(), a = Math.round(K.clamp((x - L.cx) / L.cw * 90, 0, 85)); la.set(la.value < 0 ? -a : a); } }
    ], { hint: 'גררו את התחנה על המפה, או את הנקודה בגרף' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), f = seen(la.value, lo.value), k;
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, L.mx, L.my, L.mw, L.mh, C, {}, { lat0: K.clamp(la.value, -60, 60), lon0: lo.value });
      M.cap(la.value, lo.value, LAM, C.c + '22', C.c, 1.5);
      pieces(f, false).forEach(function (p) { M.track(p, C.b + '66', 1.2); });
      pieces(f, true).forEach(function (p) { M.track(p, C.c, 3); });
      M.dot(la.value, lo.value, 6, C.you);
      if (M.end) M.end();
      /* contact minutes per day against latitude */
      var A = H.chart(ctx, L.cx, L.cy, L.cw, L.ch, C, { x0: 0, x1: 90, y0: 0, y1: 180, xt: [0, 30, 60, 90], yt: [0, 60, 120, 180], fx: function (v) { return v + '°'; } });
      var pts = []; for (k = 0; k <= 90; k++) pts.push([A.X(k), A.Y(H.latLook(H.LAT_M, k))]);
      H.curve(ctx, pts, C.c, 2.2);
      K.text(ctx, 'דקות קשר ביממה', L.cx + L.cw, L.cy - 12, C.c, K.SMALL, 'right', true);
      K.text(ctx, L.cw < 150 ? 'קו רוחב, צפון או דרום' : 'קו הרוחב של התחנה (צפון או דרום)', L.cx + L.cw / 2, L.cy + L.ch + 26, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var P = H.latLook(H.LAT_P, la.value), Mi = H.latLook(H.LAT_M, la.value), today = runs(f).length;
      out.set((la.value === 0 ? 'תחנה <b>בקו המשווה</b>' : 'תחנה ב-<b>' + fmt(Math.abs(la.value), 0) + '° ' + (la.value > 0 ? 'צפון' : 'דרום') + '</b>') + ' · בממוצע <b>' + fmt(P, 1) + '</b> חליפות ו-<b>' + fmt(Mi, 0) + '</b> דקות קשר ביממה, <b>' + fmt(Mi / 60 / 24 * 100, 1) + '%</b> מהזמן · ביממה שעל המפה: <b>' + today + '</b> חליפות');
    });
  });

  /* =====================================================================================
     2. A network: which stations see the satellite, and the longest gap
     ===================================================================================== */
  var NET = [   // public locations of civil stations [f5, f10, f11, s-esa-estrack]
    { id: 'sv', he: 'סבאלברד', lat: 78.2, lon: 15.4, on: true },
    { id: 'ki', he: 'קירונה', lat: 67.9, lon: 21.1, on: false },
    { id: 'ak', he: 'אלסקה', lat: 64.8, lon: -147.7, on: false },
    { id: 'mt', he: 'מאטרה', lat: 40.6, lon: 16.7, on: true },
    { id: 'mp', he: 'מספלומס', lat: 27.8, lon: -15.6, on: true },
    { id: 'tr', he: 'טרול', lat: -72.0, lon: 2.5, on: false }
  ];
  Campus.sim('t5-network', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.7), t = 6, COL = [C.c, C.a, C.e, C.b, C.d, C.you];
    var on = {}, F = {};
    NET.forEach(function (s) { on[s.id] = s.on; });
    var tg = NET.map(function (s) { return api.toggle({ label: s.he, value: s.on, onChange: function (v) { on[s.id] = v; } }); });
    var ts = api.slider({ label: 'שעה ביממה', min: 0, max: 24, step: 0.25, value: 6, digits: 2, format: function (v) { return hm(v); }, onInput: function (v) { t = v; } });
    var out = api.readout();
    api.note('אותו לוויין, יממה אחת, זווית הגבהה מינימלית של 5°. התחנות הן אתרים אזרחיים מוכרים: Sentinel-2 מוריד את הצילומים במאטרה, במספלומס ובסבאלברד; קירונה היא תחנת הפיקוד שלו בתחום S. הנפח מחושב בקצב של 560 מגה-ביט בשנייה, כאילו כל דקת קשר מנוצלת.');
    api.onState(function (s) {
      if (s.on) NET.forEach(function (x, i) { tg[i].set(s.on.indexOf(x.id) >= 0); });
      if (s.t != null) { t = s.t; ts.set(s.t); }
    });
    var V = window.ApolloView.add(api, cv, { lat0: 40, lon0: 0 });
    function flags(id) { var s = NET.filter(function (x) { return x.id === id; })[0]; if (!F[id]) F[id] = seen(s.lat, s.lon); return F[id]; }
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520, rh = nar ? 15 : 16, top = nar ? 38 : 6, mw = Math.min(w - 16, (h - top - 26 - 7 * rh - 52) * 2), mh = mw / 2;
      if (cv.low) return { mx: 4, my: V.is3d ? 58 : 76, mw: 204, mh: V.is3d ? h - 62 : 102, tx: 224, ty: 10, tw: w - 224 - 74, rh: 24, nar: false };
      return { mx: (w - mw) / 2, my: top, mw: mw, mh: mh, tx: 12, ty: top + mh + 22, tw: w - (nar ? 86 : 110), rh: rh, nar: nar };
    }
    function TX(L, hr) { return L.tx + hr / 24 * L.tw; }
    var hand = api.grab(cv, [{ r: 20, at: function () { var L = lay(); return [TX(L, t), L.ty + 7 * L.rh + 4]; },
      set: function (x) { var L = lay(); t = Math.round(K.clamp((x - L.tx) / L.tw * 24, 0, 24) * 4) / 4; ts.set(t); } }], { hint: 'גררו את סמן הזמן לאורך היממה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), U = new Uint8Array(NS + 1), k, i, n = 0;
      ctx.clearRect(0, 0, w, h);
      NET.forEach(function (s) { if (!on[s.id]) return; n++; var f = flags(s.id); for (k = 0; k <= NS; k++) if (f[k]) U[k] = 1; });
      var kt = Math.round(t * 3600 / STEP), T = track().ll;
      var M = V.map(K, ctx, L.mx, L.my, L.mw, L.mh, C, {}, { lat0: 45, lon0: 0 });
      NET.forEach(function (s, i) { if (on[s.id]) M.cap(s.lat, s.lon, LAM, COL[i] + '1e', COL[i], 1.2); });
      pieces(U, false).forEach(function (p) { M.track(p, 'rgba(255,255,255,0.18)', 1); });
      pieces(U, true).forEach(function (p) { M.track(p, C.c, 2.6); });
      NET.forEach(function (s, i) { M.dot(s.lat, s.lon, on[s.id] ? 5 : 3, on[s.id] ? COL[i] : C.muted); });
      /* the satellite now, and its last 15 minutes */
      M.track(T.slice(Math.max(0, kt - 60), kt + 1), C.you, 2);
      M.sat(T[kt][0], T[kt][1], ALT, function (x, y, behind) { if (!behind) K.sat(ctx, x, y, C, U[kt] ? C.c : C.you, 6); });
      if (M.end) M.end();
      /* the timeline: one row per station, then all of them together */
      var y0 = L.ty;
      for (i = 0; i < NET.length; i++) {
        var s = NET[i], yy = y0 + i * L.rh;
        H.box(ctx, L.tx, yy, L.tw, L.rh - 4, 'rgba(255,255,255,0.03)', null);
        if (on[s.id]) runs(flags(s.id)).forEach(function (r) { H.box(ctx, TX(L, r[0] * STEP / 3600), yy, Math.max(1.5, (r[1] - r[0] + 1) * STEP / 3600 / 24 * L.tw), L.rh - 4, COL[i], null); });
        K.text(ctx, s.he, w - 6, yy + (L.rh - 4) / 2, on[s.id] ? COL[i] : C.muted, K.SMALL, 'right', true);
      }
      var yu = y0 + NET.length * L.rh + 2;
      H.box(ctx, L.tx, yu, L.tw, L.rh - 2, 'rgba(255,255,255,0.05)', C.line);
      runs(U).forEach(function (r) { H.box(ctx, TX(L, r[0] * STEP / 3600), yu, Math.max(1.5, (r[1] - r[0] + 1) * STEP / 3600 / 24 * L.tw), L.rh - 2, C.c, null); });
      K.text(ctx, 'קשר', w - 6, yu + (L.rh - 2) / 2, C.text, K.SMALL, 'right', true);
      /* the longest gap, marked under the row */
      var gap = longestGap(U), best = -1, bs = 0, cur = 0, cs = 0;
      for (k = 0; k <= NS; k++) { if (!U[k]) { if (!cur) cs = k; cur++; if (cur > best) { best = cur; bs = cs; } } else cur = 0; }
      if (best > 0 && best <= NS) {
        var gy = yu + L.rh + 4;
        K.line(ctx, TX(L, bs * STEP / 3600), gy, TX(L, (bs + best) * STEP / 3600), gy, C.d, 2);
      }
      for (k = 0; k <= 24; k += 6) K.text(ctx, k + ':00', TX(L, k), yu + L.rh + 16, C.muted, K.NUMS, 'center');
      K.line(ctx, TX(L, t), y0 - 4, TX(L, t), yu + L.rh, C.text, 1.4);
      hand.paint(ctx);
      var mins = 0; for (k = 0; k <= NS; k++) mins += U[k]; mins = mins * STEP / 60;
      var nowSt = NET.filter(function (s) { return on[s.id] && flags(s.id)[kt]; }).map(function (s) { return s.he; });
      out.set('<b>' + n + '</b> תחנות · <b>' + runs(U).length + '</b> חלונות קשר, <b>' + fmt(mins, 0) + '</b> דקות ביממה · הפער הארוך ביותר: <b class="c-d">' + fmt(gap * STEP / 3600, 1) + ' שעות</b> · נפח: <b>' + H.bits(mins * 60 * H.S2.xRate) + '</b> ביממה · בשעה ' + hm(t) + ': ' + (nowSt.length ? '<span class="c-c">בקשר עם ' + nowSt.join(' ו') + '</span>' : 'אין קשר'));
    });
  });

  /* =====================================================================================
     3. Relays in geostationary orbit: how much of the day the low satellite can reach one
     ===================================================================================== */
  Campus.sim('t5-relay', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.56), n = 1;
    var nb = api.choice({ label: 'לווייני ממסר', value: 1, options: [{ value: 0, label: 'אין' }, { value: 1, label: 'אחד' }, { value: 2, label: 'שניים' }, { value: 3, label: 'שלושה' }], onChange: function (v) { n = v; } });
    var lg = api.slider({ label: 'קו אורך הממסר', min: -180, max: 180, step: 1, value: 10, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('הממסרים עומדים מעל קו המשווה, 120° זה מזה. קו בין הלוויין לממסר נחשב פתוח כשהוא עובר לפחות 100 ק"מ מעל פני כדור הארץ. בלי ממסר, הלוויין מוריד רק כשהוא מעל תחנה, כמו בהדגמה הקודמת.');
    api.onState(function (s) { if (s.n != null) nb.set(s.n); if (s.lon != null) lg.set(s.lon); });
    var V = window.ApolloView.add(api, cv, { lat0: 20, lon0: 10 });
    function relays() { var r = [], k; for (k = 0; k < n; k++) r.push(K.wrap(lg.value + k * 120)); return r; }
    function link() {
      var X = track().xyz, f = new Uint8Array(NS + 1), R = relays().map(function (lo) { return [GEO_R * Math.cos(lo * D2R), GEO_R * Math.sin(lo * D2R), 0]; }), k, j;
      for (k = 0; k <= NS; k++) {
        var p = X[k];
        for (j = 0; j < R.length; j++) {
          var g = R[j], d = [p[0] - g[0], p[1] - g[1], p[2] - g[2]], dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
          var u = K.clamp(-(g[0] * d[0] + g[1] * d[1] + g[2] * d[2]) / dd, 0, 1), q = [g[0] + u * d[0], g[1] + u * d[1], g[2] + u * d[2]];
          if (q[0] * q[0] + q[1] * q[1] + q[2] * q[2] > GRAZE * GRAZE) { f[k] = 1; break; }
        }
      }
      return f;
    }
    function lay() { var w = cv.w, h = cv.h, nar = w < 520, top = nar ? 38 : 8, mw = Math.min(w - 16, (h - top - 58 - (nar ? 6 : 30)) * 2); return { mx: (w - mw) / 2, my: top, mw: mw, mh: mw / 2 }; }
    var hand = api.grab(cv, [{ r: 20, color: C.e, off: function () { return V.is3d || n < 1; }, at: function () { var L = lay(); return [L.mx + (lg.value + 180) / 360 * L.mw, L.my + L.mh / 2]; },
      set: function (x) { var L = lay(); lg.set(Math.round(K.clamp((x - L.mx) / L.mw * 360 - 180, -180, 180))); } }], { hint: 'גררו את הממסר לאורך קו המשווה' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), f = link(), k, on = 0;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var M = V.map(K, ctx, L.mx, L.my, L.mw, L.mh, C, {}, { lat0: 15, lon0: lg.value });
      pieces(f, false).forEach(function (p) { M.track(p, 'rgba(255,255,255,0.22)', 1.2); });
      pieces(f, true).forEach(function (p) { M.track(p, C.d, 2); });
      relays().forEach(function (lo, i) {
        M.sat(0, lo, 35786, function (x, y, behind) { if (!behind) { K.sat(ctx, x, y, C, C.e, 7); if (!V.is3d) K.tag(ctx, 'ממסר ' + (i + 1), x, y - 28, C.e, K.SMALL, 'center', true); } });
      });
      if (M.end) M.end();
      /* the day as a strip: pink while the relay can hear the satellite */
      var sy = L.my + L.mh + 18, sx = L.mx, sw = L.mw, sh = 12;
      H.box(ctx, sx, sy, sw, sh, 'rgba(255,255,255,0.06)', C.line);
      runs(f).forEach(function (r) { ctx.fillStyle = C.d; ctx.fillRect(sx + r[0] / NS * sw, sy + 1, Math.max(1, (r[1] - r[0] + 1) / NS * sw), sh - 2); });
      [0, 6, 12, 18, 24].forEach(function (hh) { K.text(ctx, hh + ':00', sx + hh / 24 * sw, sy + sh + 11, C.muted, K.NUMS, hh === 0 ? 'left' : hh === 24 ? 'right' : 'center'); });
      K.text(ctx, 'יממה אחת: בורוד, קשר דרך ממסר', sx + sw, sy - 8, C.text, K.SMALL, 'right', true);
      if (!V.is3d) hand.paint(ctx);
      for (k = 0; k <= NS; k++) on += f[k];
      var frac = on / (NS + 1), gap = longestGap(f) * STEP / 60;
      out.set(n ? '<b>' + n + '</b> ' + (n > 1 ? 'ממסרים' : 'ממסר') + ' · הלוויין יכול לשלוח דרכם <b class="c-d">' + fmt(frac * 100, 0) + '%</b> מהיממה, <b>' + fmt(frac * 24, 1) + '</b> שעות · הפער הארוך ביותר: <b>' + fmt(gap, 0) + ' דקות</b>' : 'בלי ממסר: קשר רק מעל תחנות קרקע.');
    });
  });

  /* =====================================================================================
     Glossary visual
     ===================================================================================== */
  /* Polar station: seen from above the North Pole, every orbit of a sun-synchronous satellite passes through the circle of a station at 78 degrees. */
  Campus.gloss('g-polar', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.46, T = track().ll, k, cur = [];
      function P(la, lo) { var r = (90 - la) / 60 * R; return [cx + r * Math.sin(lo * D2R), cy + r * Math.cos(lo * D2R)]; }
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, R, C.line, 1); K.ring(ctx, cx, cy, R / 2, 'rgba(255,255,255,0.08)', 1);
      /* the station's circle at 78 N, 15 E */
      var st = P(78.2, 15.4), lamDeg = LAM * R2D, pts = [];
      for (k = 0; k <= 72; k++) {
        var b = k * 5 * D2R, la1 = Math.asin(Math.sin(78.2 * D2R) * Math.cos(lamDeg * D2R) + Math.cos(78.2 * D2R) * Math.sin(lamDeg * D2R) * Math.cos(b)) * R2D;
        var lo1 = 15.4 + Math.atan2(Math.sin(b) * Math.sin(lamDeg * D2R) * Math.cos(78.2 * D2R), Math.cos(lamDeg * D2R) - Math.sin(78.2 * D2R) * Math.sin(la1 * D2R)) * R2D;
        pts.push(P(la1, lo1));
      }
      H.fill(ctx, pts, C.c + '22'); H.curve(ctx, pts.concat([pts[0]]), C.c, 1.4);
      /* one day of track, north of 30 degrees */
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      for (k = 0; k <= NS; k += 4) {
        if (T[k][0] > 30) cur.push(P(T[k][0], T[k][1]));
        else if (cur.length) { H.curve(ctx, cur, C.b + 'aa', 1); cur = []; }
      }
      if (cur.length) H.curve(ctx, cur, C.b + 'aa', 1);
      ctx.restore();
      K.line(ctx, cx - 4, cy, cx + 4, cy, C.text, 1.2); K.line(ctx, cx, cy - 4, cx, cy + 4, C.text, 1.2);
      K.dot(ctx, st[0], st[1], 4, C.you);
      K.text(ctx, 'תחנה ב-78°', w - 6, h - 10, C.c, K.SMALL, 'right', true);
      K.text(ctx, 'הקוטב במרכז', 6, h - 10, C.muted, K.SMALL, 'left', true);
    });
  });
})();
