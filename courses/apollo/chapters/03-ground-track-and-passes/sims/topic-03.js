/* Chapter 3, topic 3: footprint, elevation angle and the communication range of a ground station. Uses 00-shared.js (window.ApolloCh3). */
(function () {
  'use strict';
  var K = window.ApolloCh3, D2R = K.D2R, R2D = K.R2D, F = K.F;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_ISS = 420, INC_ISS = 51.6;      // km, deg: the International Space Station
  var MASK_DEFAULT = 5;                 // deg, the minimum elevation used wherever the figure does not let the learner change it
  var STATION = { lat: 32, lon: 35 };   // a generic mid-latitude ground station
  var WHITE = 'rgba(255,255,255,0.6)', WHITE_DIM = 'rgba(255,255,255,0.22)';

  function ns(v) { return v === 0 ? '0°' : K.fmt(Math.abs(v), 0) + '° ' + (v > 0 ? 'צפון' : 'דרום'); }
  function pct(x) { return x < 0.1 ? K.fmt(x * 100, 1) : K.fmt(x * 100, 0); }
  /* Share of the whole sphere inside a cap of Earth central angle lam. */
  function capShare(lam) { return (1 - Math.cos(lam)) / 2; }
  /* Preset buttons for the example satellites; returns { key }. The pressed button is outlined by the engine's own style. */
  function satButtons(api, keys, first, onPick) {
    var st = { key: first }, btn = {};
    st.pick = function (k) { if (!btn[k]) return; st.key = k; for (var n in btn) btn[n].setAttribute('aria-pressed', String(n === k)); if (onPick) onPick(k); };
    keys.forEach(function (k) { btn[k] = api.button(K.SATS[k].name, function () { st.pick(k); }); });
    st.pick(first); api.keeps(function () { return st.key; }, st.pick);
    return st;
  }

  /* =====================================================================================
     1. How much of the Earth does a satellite see? A to-scale side view
     ===================================================================================== */
  Campus.sim('t3-horizon', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var alt = K.altSlider(api, { value: H_ISS });
    var out = api.readout();
    api.note('החתך בקנה מידה, ולכן כדור הארץ מתכווץ בציור כשהגובה עולה. האופק מחושב לכדור חלק, בלי הרים ובלי אטמוספרה.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, H = alt.h, lam = K.lam(H, 0), sgn;
      var top = 36, f = K.clamp(1.25 + 0.75 * (H - 2000) / 8000, 1.25, 2);
      var k = Math.min((h - top - 14) / (H + f * K.RE), (w - 30) / (2 * K.RE));      // px per km
      var cx = w / 2, sy = top, Rk = K.RE * k, ey = sy + (K.RE + H) * k, hx = Rk * Math.sin(lam), hy = ey - Rk * Math.cos(lam);
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, ey, Rk, C);
      /* the cap the satellite can see */
      ctx.save(); ctx.beginPath(); ctx.arc(cx, ey, Rk, -Math.PI / 2 - lam, -Math.PI / 2 + lam); ctx.closePath(); ctx.fillStyle = C.you + '4a'; ctx.fill();
      ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, ey, Rk, -Math.PI / 2 - lam, -Math.PI / 2 + lam); ctx.stroke(); ctx.restore();
      /* lines of sight that graze the surface: the satellite's horizon */
      var len = Math.sqrt(hx * hx + (hy - sy) * (hy - sy)), ext = Math.min(90, len * 0.6);
      for (sgn = -1; sgn <= 1; sgn += 2) {
        K.line(ctx, cx, sy, cx + sgn * hx, hy, C.b, 2);
        K.line(ctx, cx + sgn * hx, hy, cx + sgn * hx * (1 + ext / len), hy + (hy - sy) * ext / len, C.b + '88', 1.5, [4, 5]);
      }
      /* the angle at Earth's centre between the sub-satellite point and the horizon */
      K.line(ctx, cx, ey, cx, ey - Rk, WHITE, 1.2, [4, 4]);
      K.line(ctx, cx, ey, cx + hx, hy, WHITE, 1.2, [4, 4]);
      var ar = Math.min(46, Rk * 0.36);
      ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, ey, ar, -Math.PI / 2, -Math.PI / 2 + lam); ctx.stroke(); ctx.restore();
      if (ey < h + 20) K.text(ctx, K.fmt(lam * R2D, 1) + '°', cx + (ar + 24) * Math.sin(lam / 2), ey - (ar + 24) * Math.cos(lam / 2) + 2, C.text, F.num);
      K.dot(ctx, cx, ey - Rk, 4, C.you);
      K.sat(ctx, cx, sy, C);
      K.tag(ctx, 'הלוויין', cx, sy - 22, C.you, 'center', w);
      K.tag(ctx, 'האופק של הלוויין', cx + hx + 12, hy - 2, C.b, 'left', w);
      K.tag(ctx, 'תחום הכיסוי', cx - hx - 12, hy - 2, C.you, 'right', w);
      out.set('גובה <b>' + K.fmt(H) + ' ק"מ</b> · רדיוס <span class="c-you">תחום הכיסוי</span> על הקרקע <b>' + K.fmt(lam * K.RE) + ' ק"מ</b> (<b>' + K.fmt(lam * R2D, 1) +
        '°</b> ממרכז כדור הארץ) · הלוויין רואה <b>' + pct(capShare(lam)) + '%</b> מפני כדור הארץ');
    });
  });

  /* =====================================================================================
     2. Elevation angle and slant range, seen from the observer (to scale, 420 km orbit)
     ===================================================================================== */
  Campus.sim('t3-elevation', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), H = H_ISS;
    var dist = api.slider({ label: 'מרחק על הקרקע', min: 0, max: 2600, step: 10, value: 800, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var out = api.readout();
    api.note('בקנה מידה, לגובה מסלול של 420 ק"מ. המרחק נמדד על הקרקע, מהצופה עד נקודת תת-הלוויין. קו הראייה ישר, בלי שבירה באטמוספרה.');
    api.onState(function (s) { if (s.d != null) dist.set(s.d); });
    function eg() { var k = cv.w * 0.84 / 2800; return { k: k, ox: cv.w * 0.09, ey: cv.h * 0.47 + K.RE * k, rk: (K.RE + H) * k }; }
    var hand = api.grab(cv, [{ r: 22, at: function () { var e = eg(), g = dist.value / K.RE; return [e.ox + e.rk * Math.sin(g), e.ey - e.rk * Math.cos(g)]; },
      set: function (x, y) { var e = eg(), g = Math.atan2(x - e.ox, e.ey - y); dist.set(K.clamp(Math.round(g * K.RE / 10) * 10, 0, 2600)); } }], { hint: 'גררו את הלוויין לאורך המסלול' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = w * 0.84 / 2800, ox = w * 0.09, oy = h * 0.47, Rk = K.RE * k, rk = (K.RE + H) * k, ey = oy + Rk;
      var g = dist.value / K.RE, el = K.elev(H, g), rng = K.range(H, g), vis = el >= 0, col = vis ? C.b : C.d;
      var sx = ox + rk * Math.sin(g), sy = ey - rk * Math.cos(g), px = ox + Rk * Math.sin(g), py = ey - Rk * Math.cos(g);
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.arc(ox, ey, Rk, 0, 7); ctx.fillStyle = C.a + '2e'; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = WHITE_DIM; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(ox, ey, rk, -Math.PI / 2 - 0.1, -Math.PI / 2 + 0.5); ctx.stroke(); ctx.restore();
      /* the observer's horizon plane and zenith */
      K.line(ctx, 0, oy, w, oy, C.c + 'aa', 1.5, [7, 5]);
      K.arrow(ctx, ox, oy, ox, oy - h * 0.36, C.c, 3);
      /* ground distance, nadir, line of sight */
      ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ox, ey, Rk, -Math.PI / 2, -Math.PI / 2 + g); ctx.stroke(); ctx.restore();
      K.line(ctx, sx, sy, px, py, C.a, 1.5, [3, 4]);
      K.line(ctx, ox, oy, sx, sy, col, 2.5, vis ? null : [7, 5]);
      var a = Math.atan2(sy - oy, sx - ox);
      if (dist.value > 0) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 62, Math.min(a, 0), Math.max(a, 0)); ctx.stroke(); ctx.restore();
      }
      var word = vis ? 'טווח ' + K.fmt(rng) + ' ק"מ' : 'מתחת לאופק: כדור הארץ מסתיר', x = ox + (sx - ox) * 0.62;
      ctx.save(); ctx.font = F.sm; if (!vis) x = Math.max(x, ox + 120 + ctx.measureText(word).width / 2); ctx.restore();      // below the horizon the number of the angle stands on the same side of the line
      K.text(ctx, K.fmt(el, 1) + '°', ox + 92 * Math.cos(a / 2), oy + 92 * Math.sin(a / 2) + (vis ? -2 : 13), col, F.num);
      K.tag(ctx, 'האופק של הצופה', w - 10, oy - 13, C.c, 'right', w);
      K.tag(ctx, 'זניט', ox + 9, oy - h * 0.36 + 8, C.c, 'left', w);
      K.tag(ctx, 'צופה', ox, oy + 17, C.c, 'center', w);
      if (dist.value >= 300) K.tag(ctx, word, x, oy + (sy - oy) * 0.62 + (vis ? -15 : 16), col, 'center', w);
      K.dot(ctx, px, py, 4, C.you);
      K.sat(ctx, sx, sy, C, !vis); hand.paint(ctx);
      K.dot(ctx, ox, oy, 5, C.c);
      out.set('מרחק על הקרקע <b>' + K.fmt(dist.value) + ' ק"מ</b> · ' + (vis
        ? '<span class="c-b">זווית הגבהה</span> <b>' + K.fmt(el, 1) + '°</b> · טווח <b>' + K.fmt(rng) + ' ק"מ</b>, פי <b>' + K.fmt(rng / H, 1) + '</b> מהגובה'
        : '<span class="c-d">הלוויין מתחת לאופק</span>, ואין אליו קו ראייה'));
    });
  });

  /* =====================================================================================
     3. Minimum elevation: how much of the visible circle is actually usable (view from above the station)
     ===================================================================================== */
  Campus.sim('t3-mask', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var mask = api.slider({ label: 'הגבהה מינימלית', min: 0, max: 30, step: 1, value: 10, unit: '°', digits: 0 });
    var sat = satButtons(api, ['iss', 's2', 'gps'], 'iss');
    var out = api.readout();
    api.note('מבט מלמעלה על תחנה בקו רוחב 32° צפון; קנה המידה משתנה עם הלוויין. אופק חלק, בלי הרים ובלי שבירה באטמוספרה.');
    api.onState(function (s) { if (s.sat) sat.pick(s.sat); if (s.el != null) mask.set(s.el); });
    function rOf(m) { var S = K.SATS[sat.key], l0 = K.lam(S.h, 0); return Math.min(cv.w, cv.h) * 0.42 / Math.sin(l0) * Math.sin(K.lam(S.h, m)); }
    var hand = api.grab(cv, [{ color: C.c, at: function () { var r = rOf(mask.value); return [cv.w / 2 + r * 0.7071, cv.h / 2 - r * 0.7071]; },
      hit: function (x, y) { return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - rOf(mask.value)); },
      set: function (x, y) { var d = Math.hypot(x - cv.w / 2, y - cv.h / 2); mask.set(Math.round(api.nearest(function (m) { return [cv.w / 2 + rOf(m), 0]; }, 0, 30, 60, cv.w / 2 + d, 0))); } }],
      { hint: 'גררו את העיגול הירוק פנימה או החוצה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, S = K.SATS[sat.key], l0 = K.lam(S.h, 0), lm = K.lam(S.h, mask.value), cx = w / 2, cy = h / 2;
      var R = Math.min(w, h) * 0.42 / Math.sin(l0), r0 = R * Math.sin(l0), rm = R * Math.sin(lm);
      ctx.clearRect(0, 0, w, h);
      K.globe(ctx, cx, cy, R, C, { lat0: STATION.lat, lon0: STATION.lon });
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r0, 0, 2 * Math.PI); ctx.moveTo(cx + rm, cy); ctx.arc(cx, cy, rm, 0, 2 * Math.PI, true); ctx.fillStyle = C.d + '38'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 7); ctx.fillStyle = C.c + '30'; ctx.fill(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r0, 0, 7); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke();
      ctx.restore();
      K.dot(ctx, cx, cy, 5, C.c); hand.paint(ctx, C.c);
      K.tag(ctx, 'תחנת קרקע', cx, cy + 18, C.c, 'center', w);
      K.tag(ctx, 'האופק: 0°', cx, cy - r0 - 13, C.d, 'center', w);
      if (mask.value > 0 && r0 - rm > 26) K.tag(ctx, 'הגבהה ' + mask.value + '°', cx, cy - rm + 14, C.c, 'center', w);
      out.set('<b>' + S.name + '</b>, גובה <b>' + K.fmt(S.h) + ' ק"מ</b> · רדיוס <span class="c-c">תחום התקשורת</span> <b>' + K.fmt(lm * K.RE) + ' ק"מ</b>, לעומת <b>' + K.fmt(l0 * K.RE) +
        ' ק"מ</b> עד <span class="c-d">האופק</span> · נשארו <b>' + K.fmt(capShare(lm) / capShare(l0) * 100) + '%</b> מהשטח');
    });
  });

  /* =====================================================================================
     4. The same circle on the globe and on the flat map
     ===================================================================================== */
  Campus.sim('t3-map-circle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.duoAspect()), LON = 20;
    var lat = api.slider({ label: 'קו רוחב התחנה', min: 0, max: 85, step: 1, value: 32, format: ns });
    var sat = satButtons(api, ['iss', 's2', 'gps'], 'iss');
    var out = api.readout();
    api.note('התחום מחושב להגבהה מינימלית של 5°. על הכדור, המבט הוא מנקודה שנמצאת בדיוק מעל התחנה. ב-3D אפשר לסובב את הכדור ולראות את העיגול מכל צד.');
    var V = window.ApolloView.add(api, cv);
    api.onState(function (s) { if (s.sat) sat.pick(s.sat); if (s.lat != null) lat.set(s.lat); });
    var hand = api.grab(cv, [{ color: C.c, off: function () { return V.is3d || K.duoV(cv, V).full; },
      at: function () { var d = K.duoV(cv, V); return [d.mx + (LON + 180) / 360 * d.mw, d.my + (90 - lat.value) / 180 * d.mh]; },
      set: function (x, y) { var d = K.duoV(cv, V); lat.set(K.clamp(Math.round(90 - (y - d.my) / d.mh * 180), 0, 85)); } }], { hint: 'גררו את התחנה במפה צפונה או דרומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = K.duoV(cv, V), S = K.SATS[sat.key], lam = K.lam(S.h, MASK_DEFAULT), la = lat.value;
      ctx.clearRect(0, 0, w, h);
      if (d.full) {
        var G3 = V.globe(ctx, d.gx, d.gy, d.gr, C, { lat0: la, lon0: LON });
        G3.cap(la, LON, lam, C.c + '3c', C.c, 2.5); G3.dot(la, LON, 4.5, C.c);
      } else {
      K.duoTitles(ctx, d, C, 'על הכדור: עיגול', 'על מפה שטוחה');
      var M = K.map(ctx, d.mx, d.my, d.mw, d.mh, C);
      M.cap(la, LON, lam, C.c + '3c', C.c, 2.5);
      M.dot(la, LON, 4.5, C.c); hand.paint(ctx, C.c);
      var G = K.globe(ctx, d.gx, d.gy, d.gr, C, { lat0: la, lon0: LON }), r = d.gr * Math.sin(lam);
      ctx.save(); ctx.beginPath(); ctx.arc(d.gx, d.gy, r, 0, 7); ctx.fillStyle = C.c + '3c'; ctx.fill(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      K.dot(ctx, G.cx, G.cy, 4.5, C.c);
      }
      var x = Math.sin(lam) / Math.cos(la * D2R), ew = x < 1 ? 2 * Math.asin(x) * R2D : 360, nsSpan = Math.min(90, la + lam * R2D) - Math.max(-90, la - lam * R2D);
      out.set('<b>' + S.name + '</b> · התחנה בקו רוחב <b>' + ns(la) + '</b> · רדיוס <span class="c-c">תחום התקשורת</span> <b>' + K.fmt(lam * K.RE) + ' ק"מ</b> לכל כיוון · על המפה הוא נפרש על ' +
        (ew < 360 ? '<b>' + K.fmt(ew) + '°</b> של קו אורך' : 'כל קווי האורך, כי הקוטב נמצא בתוכו,') + ' ועל <b>' + K.fmt(nsSpan) + '°</b> של קו רוחב');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-footprint', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86), t = 0, o = { T: 360, inc: INC_ISS, lon0: -40, rot: 0 }, LAM = K.lam(786, 0), rot = api.orbit(cv, { min: -115, max: 65 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, u = 20 + 50 * (1 + Math.sin(t * 0.45)), s = K.sub(o, u);
      ctx.clearRect(0, 0, w, h);
      var G = K.globe(ctx, w / 2, h * 0.54, Math.min(w, h) * 0.38, C, { lat0: 25 + rot.pitch, lon0: 15 - rot.yaw }), cap = K.capPts(s[0], s[1], LAM, 6), n;
      ctx.save(); ctx.beginPath();
      for (n = 0; n < cap.length; n++) { var p = G.P(cap[n][0], cap[n][1]); if (n) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
      ctx.closePath(); ctx.fillStyle = C.you + '40'; ctx.fill(); ctx.restore();
      G.path(cap, C.you, 2);
      var P = G.P(s[0], s[1], 1.14), Q = G.P(s[0], s[1], 1);
      K.line(ctx, P.x, P.y, Q.x, Q.y, C.a, 1.5); K.dot(ctx, Q.x, Q.y, 3, C.you); K.sat(ctx, P.x, P.y, C);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-elevation', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ox = w * 0.16, oy = h * 0.8, L = Math.min(w * 0.7, h * 0.72), el = 42 + 34 * Math.sin(t * 0.6), a = -el * D2R;
      var sx = ox + L * Math.cos(a), sy = oy + L * Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 6, oy, w - 6, oy, C.c + 'aa', 1.5, [6, 5]);
      K.arrow(ctx, ox, oy, ox, oy - L * 0.9, C.c, 2.5);
      K.line(ctx, ox, oy, sx, sy, C.b, 2.5);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 38, a, 0); ctx.stroke(); ctx.restore();
      K.text(ctx, Math.round(el) + '°', ox + 62 * Math.cos(a / 2), oy + 62 * Math.sin(a / 2), C.b, F.num);
      K.sat(ctx, sx, sy, C); K.dot(ctx, ox, oy, 5, C.c);
      K.text(ctx, 'אופק', w - 28, oy + 13, C.c, F.sm, 'center', true);
      K.text(ctx, 'זניט', ox + 22, oy - L * 0.9 + 4, C.c, F.sm, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
