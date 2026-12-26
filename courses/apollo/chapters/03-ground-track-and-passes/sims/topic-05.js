/* Chapter 3, topic 5: satellite day and night, eclipses, and the drift of the pass hour. Uses 00-shared.js (window.ApolloCh3). */
(function () {
  'use strict';
  var K = window.ApolloCh3, D2R = K.D2R, R2D = K.R2D, F = K.F;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_ISS = 420, INC_ISS = 51.6;      // km, deg: the International Space Station
  var MASK = 5;                         // deg, the working minimum elevation of the chapter (topic 3)
  var STATION_LAT = 32;                 // deg north, a generic mid-latitude ground station
  var DAY_START = 6, DAY_END = 18;      // local hours: the simplified "daylight on the ground" of the last figure
  var DAYS = 60;                        // days shown in the last figure
  var WHITE = 'rgba(255,255,255,0.6)', WHITE_DIM = 'rgba(255,255,255,0.22)';
  var SUN = 'rgba(255,236,170,0.8)', SUN_DIM = 'rgba(255,236,170,0.3)';      // sunlight
  var NIGHT = 'rgba(5,7,18,0.62)';                                            // veil over the night half of the Earth
  var MONO = '600 12px "Handjet", monospace';

  function nightHalf(ctx, cx, cy, R) { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = NIGHT; ctx.fill(); ctx.restore(); }
  /* Local hours of every pass over the station during DAYS days, for a 420 km orbit of the given inclination, grouped into series.
     The orbit plane drifts at the rate set by Earth's oblateness (K.nodeRate). Local time 00:00 of day 0 is t = 0.
     The course book defines the three periods by the passes of a series (book section 2.3.2): all of them in the dark (dark period),
     at least one in daylight (light period), all of them in daylight (peak light). So each series gets a kind, not each day.
     A series is a run of passes less than 1.6 revolutions apart. Each series is marked northbound and/or southbound by its passes,
     so the figure can draw the two daily series in two rows (at low inclinations the two merge into one series that fills both rows). */
  var lightMemo = {};
  function lightDays(incDeg) {
    var key = String(incDeg); if (lightMemo[key]) return lightMemo[key];
    var node = K.nodeRate(H_ISS, incDeg), o = { T: K.period(H_ISS), inc: incDeg, lon0: 0, node: node };
    var list = K.scan(o, STATION_LAT, 0, K.lam(H_ISS, MASK), DAYS * K.T_SOL, 30), series = [], pts = [];
    list.forEach(function (p) {
      var tm = (p.t0 + p.t1) / 2, lt = (tm % K.T_SOL) / 3600, lit = lt >= DAY_START && lt < DAY_END, q, last;
      if (tm >= DAYS * K.T_SOL) return;
      q = { d: tm / K.T_SOL, lt: lt, lit: lit, north: K.sub(o, tm + 30)[0] > K.sub(o, tm - 30)[0] };
      pts.push(q);
      last = series[series.length - 1];
      if (last && p.t0 - last.end < 1.6 * o.T) { last.p.push(q); last.end = p.t1; } else series.push({ p: [q], end: p.t1 });
    });
    var cnt = { dark: 0, light: 0, peak: 0 };
    series.forEach(function (s) {
      var nl = 0, nn = 0;
      s.p.forEach(function (q) { if (q.lit) nl++; if (q.north) nn++; });
      s.kind = !nl ? 'dark' : nl === s.p.length ? 'peak' : 'light';
      s.d0 = s.p[0].d; s.north = nn > 0; s.south = nn < s.p.length; cnt[s.kind]++;
    });
    /* minutes of local time per day by which the passes move: the plane's drift measured against the Sun, at 4 minutes per degree */
    lightMemo[key] = { pts: pts, series: series, cnt: cnt, rate: (node * K.T_SOL - 360 / K.YEAR) * 4 };
    return lightMemo[key];
  }
  /* Draws the series as cells in two rows (northbound on top), from day d0 until the next series of the same row (at most 1.1 days). */
  function seriesRows(ctx, C, m, X, y, rh, xEnd) {
    ['north', 'south'].forEach(function (dir, row) {
      var ss = m.series.filter(function (s) { return s[dir]; }), n, x0, x1;
      for (n = 0; n < ss.length; n++) {
        x0 = X(ss[n].d0); x1 = Math.min(X(n + 1 < ss.length ? ss[n + 1].d0 : DAYS), X(ss[n].d0 + 1.1), xEnd);
        ctx.fillStyle = kindColor(C, ss[n].kind); ctx.fillRect(x0 + 0.5, y + row * (rh + 2), Math.max(1, x1 - x0 - 1), rh);
      }
    });
  }
  function kindColor(C, kind) { return kind === 'dark' ? C.e : kind === 'peak' ? C.b : kind === 'light' ? C.b + '55' : 'rgba(255,255,255,0.06)'; }

  /* =====================================================================================
     1. Satellite day and night: one revolution with the Sun in the orbit plane, to scale
     ===================================================================================== */
  Campus.sim('t5-shadow', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), run = true, th = 3.9;      // rad on the canvas; 0 points straight away from the Sun
    var alt = K.altSlider(api, { value: H_ISS });
    var tg = api.toggle({ label: 'הלוויין נע', value: true, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('בקנה מידה, ולכן כדור הארץ מתכווץ בציור כשהגובה עולה. השמש נמצאת במישור המסלול: זה המצב שבו הלילה הלווייני ארוך ביותר. הצל מצויר כגליל ישר, בלי חצי-צל.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.run != null) tg.set(s.run); if (s.th != null) th = s.th * D2R; });
    api.loop(function (dt) { if (run) { th = (th + dt * 2 * Math.PI / 14) % (2 * Math.PI); api.redraw(); } });
    function og() { return { cx: cv.w * 0.47, cy: cv.h / 2, rk: Math.min(cv.h / 2 - 24, cv.w * 0.3) }; }
    var hand = api.grab(cv, [{ r: 22, at: function () { var g = og(); return [g.cx + g.rk * Math.cos(th), g.cy + g.rk * Math.sin(th)]; }, start: function () { if (run) tg.set(false); },
      set: function (x, y) { var g = og(); th = (Math.atan2(y - g.cy, x - g.cx) + 2 * Math.PI) % (2 * Math.PI); } }], { hint: 'גררו את הלוויין אל הצל ומחוצה לו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, H = alt.h, r = K.rad(H), T = K.period(H), a = Math.asin(K.RE / r), f = a / Math.PI;
      var rk = Math.min(h / 2 - 24, w * 0.3), Rk = rk * K.RE / r, cx = w * 0.47, cy = h / 2, sgn, n, y, x1;
      var px = cx + rk * Math.cos(th), py = cy + rk * Math.sin(th), dark = Math.cos(th) > 0 && Math.abs(rk * Math.sin(th)) < Rk;
      ctx.clearRect(0, 0, w, h);
      /* Earth's shadow: a straight band as wide as the Earth, pointing away from the Sun */
      ctx.fillStyle = C.e + '2e'; ctx.fillRect(cx, cy - Rk, w - cx, 2 * Rk);
      for (sgn = -1; sgn <= 1; sgn += 2) {
        K.line(ctx, 8, cy + sgn * Rk, cx, cy + sgn * Rk, SUN_DIM, 1, [2, 5]);          // the two rays that graze the Earth
        K.line(ctx, cx, cy + sgn * Rk, w, cy + sgn * Rk, C.e + '99', 1.3, [5, 4]);
      }
      for (n = -2; n <= 2; n++) {
        y = cy + n * rk * 0.5; x1 = cx - rk * Math.sqrt(1 - n * n * 0.25) - 14;
        if (x1 > 30) K.arrow(ctx, 8, y, x1, y, SUN, 1.6);
      }
      K.tag(ctx, 'אור השמש', 10, cy + rk * 0.75, SUN, 'left', w);
      K.earthDisc(ctx, cx, cy, Rk, C); nightHalf(ctx, cx, cy, Rk);
      /* the orbit: lit part and shadowed part */
      ctx.save(); ctx.lineCap = 'butt';
      ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, rk, a, 2 * Math.PI - a); ctx.stroke();
      ctx.strokeStyle = C.e; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, rk, -a, a); ctx.stroke();
      ctx.restore();
      for (sgn = -1; sgn <= 1; sgn += 2) K.line(ctx, cx, cy, cx + rk * Math.cos(a), cy + sgn * rk * Math.sin(a), C.e + '88', 1.2, [4, 4]);
      K.tag(ctx, K.fmt(2 * a * R2D) + '°', cx + rk * 0.5, cy, C.e, 'center', w, F.num);
      K.tag(ctx, 'יום לווייני', cx - rk * 0.661 - 10, cy - rk * 0.75, C.b, 'right', w);
      K.tag(ctx, 'לילה לווייני', cx + rk + 12, cy, C.e, 'left', w);
      K.tag(ctx, 'צל כדור הארץ', w - 8, Rk > 44 ? cy + Rk - 16 : cy + Rk + 15, C.e, 'right', w);
      K.sat(ctx, px, py, C, dark); hand.paint(ctx);
      out.set('זמן מחזור <b>' + K.dur(T) + '</b> · <span class="c-e">לילה לווייני</span> <b>' + K.fmt(T * f / 60, 1) + ' דקות</b>, <b>' + K.fmt(100 * f, 1) +
        '%</b> מההקפה · <span class="c-b">יום לווייני</span> <b>' + K.dur(T * (1 - f)) + '</b>');
    });
  });

  /* =====================================================================================
     2. The same orbit as the Sun sees it: tilt the plane towards the Sun and the night shrinks
     ===================================================================================== */
  Campus.sim('t5-beta', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), run = true, th = 0.5;
    var beta = api.slider({ label: 'זווית β', min: 0, max: 90, step: 0.5, value: 25, unit: '°', digits: 1 });
    var alt = K.altSlider(api, { value: H_ISS });
    var tg = api.toggle({ label: 'הלוויין נע', value: true, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('מבט מכיוון השמש, בקנה מידה. β היא הזווית בין כיוון השמש למישור המסלול. כל מה שכדור הארץ מסתיר מהשמש נמצא בצל. הצל מחושב כגליל ישר, בלי חצי-צל.');
    api.onState(function (s) { if (s.beta != null) beta.set(s.beta); if (s.h != null) alt.set(s.h); if (s.run != null) tg.set(s.run); });
    api.loop(function (dt) { if (run) { th = (th + dt * 2 * Math.PI / 14) % (2 * Math.PI); api.redraw(); } });
    function bg() { return { cx: cv.w / 2, cy: cv.h / 2, rk: Math.min(cv.h / 2 - 20, cv.w * 0.44) }; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var g = bg(); return [g.cx, g.cy - g.rk * Math.sin(beta.value * D2R)]; },
      set: function (x, y) { var g = bg(); beta.set(Math.round(Math.asin(K.clamp((g.cy - y) / g.rk, 0, 1)) * R2D * 2) / 2); } }], { hint: 'גררו את קצה המסלול למעלה או למטה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, H = alt.h, r = K.rad(H), T = K.period(H), b = beta.value * D2R, sb = Math.sin(b), cb = Math.cos(b);
      var f = K.eclipse(H, beta.value), q = K.RE / r, rk = Math.min(h / 2 - 20, w * 0.44), Rk = rk * q, cx = w / 2, cy = h / 2, N = 240;
      /* a point of the orbit as the Sun sees it. far: on the half that lies beyond the Earth; hid: behind the Earth's disc, so in its shadow */
      function P(t) {
        var X = Math.cos(t), s = Math.sin(t), Y = s * sb, far = s * cb < -1e-9;
        return { x: cx + rk * X, y: cy - rk * Y, far: far, hid: far && X * X + Y * Y < q * q };
      }
      function part(kind, color, width, dash) {        // kind 0: far and visible, 1: hidden behind the Earth, 2: near side
        var pen = false, n, m, p;
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        for (n = 0; n < N; n++) {
          m = P((n + 0.5) / N * 2 * Math.PI);
          if ((m.hid ? 1 : m.far ? 0 : 2) !== kind) { pen = false; continue; }
          if (!pen) { p = P(n / N * 2 * Math.PI); ctx.moveTo(p.x, p.y); pen = true; }
          p = P((n + 1) / N * 2 * Math.PI); ctx.lineTo(p.x, p.y);
        }
        ctx.stroke(); ctx.restore();
      }
      ctx.clearRect(0, 0, w, h);
      part(0, C.b + '99', 2);
      K.earthDisc(ctx, cx, cy, Rk, C);
      part(1, C.e, 3, [3, 6]);
      part(2, C.b, 3);
      var p = P(th);
      K.sat(ctx, p.x, p.y, C, p.hid); hand.paint(ctx);
      K.tag(ctx, 'מבט מכיוון השמש', 10, 16, C.muted, 'left', w);
      K.tag(ctx, 'יום לווייני', w - 10, 16, C.b, 'right', w);
      K.tag(ctx, 'לילה לווייני', w - 10, 39, C.e, 'right', w);
      out.set('זווית β <b>' + K.fmt(beta.value, 1) + '°</b> · ' +
        (f > 0 ? '<span class="c-e">לילה לווייני</span> <b>' + K.fmt(T * f / 60, 1) + ' דקות</b>, <b>' + K.fmt(100 * f, 1) + '%</b> מההקפה'
          : '<span class="c-b">אין לילה לווייני</span>: הלוויין מואר לאורך כל ההקפה') +
        ' · בגובה הזה הלילה נעלם מעל <b>' + K.fmt(Math.asin(q) * R2D, 1) + '°</b>');
    });
  });

  /* =====================================================================================
     3. Two different lights: is the ground under the satellite lit, and is the satellite itself lit?
     ===================================================================================== */
  Campus.sim('t5-twilight', function (host, api) {
    var C = api.colors, cv = api.canvas(0.52), run = false;
    var H_MAX = 1500;                       // km, top of the altitude slider (sets the scale of the left view)
    var LENS_KM = 1150, LENS_UP = 650;      // km: radius of the magnified patch, and how far above the observer its centre sits
    var tm = api.slider({ label: 'שעה מקומית', min: 0, max: 1440, step: 5, value: 19 * 60, format: function (v) { return K.hm(v / 60); } });
    var alt = api.slider({ label: 'גובה המסלול', min: 200, max: H_MAX, step: 10, value: H_ISS, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var tg = api.toggle({ label: 'הריצו', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, בקנה מידה. העולם המפושט: יום השוויון, צופה על קו המשווה, והלוויין בדיוק מעליו. החץ הלבן מראה את כיוון הסיבוב של כדור הארץ. הצל מצויר כגליל ישר.');
    api.onState(function (s) { if (s.t != null) tm.set(Math.round(s.t * 12) * 5); if (s.h != null) alt.set(s.h); if (s.run != null) tg.set(s.run); });
    var step = K.stepper(tm, 9, null, 5);       // 45 minutes of local time per second
    api.loop(function (dt) { if (run) step(dt); });
    function tw() { var LW = cv.w * 0.55, rr = Math.max(30, Math.min(cv.h / 2 - 34, LW / 2 - 54)), k = rr / (K.RE + H_MAX); return { cx: LW * 0.56, cy: cv.h / 2 + 2, rk: (K.RE + alt.value) * k }; }
    var hand = api.grab(cv, [{ at: function () { var g = tw(), al = (180 + (tm.value / 60 - 12) * 15) * D2R; return [g.cx + g.rk * Math.cos(al), g.cy - g.rk * Math.sin(al)]; },
      start: function () { if (run) tg.set(false); },
      set: function (x, y) { var g = tw(), al = Math.atan2(g.cy - y, x - g.cx) * R2D, lt = ((al - 180) / 15 + 12 + 48) % 24; tm.set(Math.round(lt * 12) * 5 % 1440); } }],
      { hint: 'גררו את הלוויין סביב כדור הארץ כדי לשנות את השעה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = K.RE, H = alt.value, r = R + H, LT = tm.value / 60;
      /* the observer's place on the equator: noon faces the Sun (left), and the Earth turns anticlockwise seen from the north */
      var al = (180 + (LT - 12) * 15) * D2R, ca = Math.cos(al), sa = Math.sin(al);
      var lit = ca < 1e-9, dark = !lit && Math.abs(r * sa) < R, sh = lit ? 0 : R / Math.max(1e-6, Math.abs(sa)) - R;
      ctx.clearRect(0, 0, w, h);

      /* ---- left: the whole picture ---- */
      var LW = w * 0.55, rr = Math.max(30, Math.min(h / 2 - 34, LW / 2 - 54)), k = rr / (R + H_MAX), Rk = R * k, rk = r * k;
      var cx = LW * 0.56, cy = h / 2 + 2, a = Math.asin(R / r), xEnd = w * 0.575;
      ctx.fillStyle = C.e + '2e'; ctx.fillRect(cx, cy - Rk, xEnd - cx, 2 * Rk);
      K.line(ctx, cx, cy - Rk, xEnd, cy - Rk, C.e + '99', 1.2, [5, 4]); K.line(ctx, cx, cy + Rk, xEnd, cy + Rk, C.e + '99', 1.2, [5, 4]);
      [-0.85, -0.35, 0.35, 0.85].forEach(function (q) {
        var x1 = cx - rr * Math.sqrt(1 - q * q) - 12;
        if (x1 > 24) K.arrow(ctx, 5, cy + q * rr, x1, cy + q * rr, SUN, 1.5);
      });
      K.earthDisc(ctx, cx, cy, Rk, C); nightHalf(ctx, cx, cy, Rk);
      K.line(ctx, cx, cy - Rk, cx, cy + Rk, WHITE, 1.2, [3, 3]);
      /* direction of Earth's rotation */
      ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, Rk * 0.62, 165 * D2R, 118 * D2R, true); ctx.stroke(); ctx.restore();
      K.head(ctx, cx + Rk * 0.62 * Math.cos(115 * D2R), cy + Rk * 0.62 * Math.sin(115 * D2R), 25 * D2R, WHITE, 5);
      if (Rk >= 70) {
        K.text(ctx, 'יום', cx - Rk * 0.55, cy - Rk * 0.08, WHITE, F.sm, 'center', true);
        K.text(ctx, 'לילה', cx + Rk * 0.55, cy - Rk * 0.08, WHITE, F.sm, 'center', true);
        K.tag(ctx, 'קו הדמדומים', cx, cy - Rk * 0.5, WHITE, 'center', w);
      }
      ctx.save(); ctx.lineCap = 'butt';
      ctx.strokeStyle = C.b + 'bb'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, rk, a, 2 * Math.PI - a); ctx.stroke();
      ctx.strokeStyle = C.e; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx, cy, rk, -a, a); ctx.stroke();
      ctx.restore();
      K.text(ctx, '12:00', cx - rr - 13, cy, C.muted, MONO, 'right'); K.text(ctx, '00:00', cx + rr + 13, cy, C.muted, MONO, 'left');
      K.text(ctx, '06:00', cx, cy - rr - 17, C.muted, MONO, 'center'); K.text(ctx, '18:00', cx, cy + rr + 17, C.muted, MONO, 'center');
      var gx = cx + (R + LENS_UP) * k * ca, gy = cy - (R + LENS_UP) * k * sa, gr = LENS_KM * k;
      K.dot(ctx, cx + Rk * ca, cy - Rk * sa, 3.5, C.c);
      K.dot(ctx, cx + rk * ca, cy - rk * sa, 3.5, dark ? C.you + '77' : C.you); hand.paint(ctx);

      /* ---- right: the patch around the observer, magnified (same orientation) ---- */
      var lr = Math.max(24, Math.min((w * 0.4 - 16) / 2, h / 2 - 26)), lx = w * 0.6 + (w * 0.4 - 8) / 2, ly = h / 2 + 10, k2 = lr / LENS_KM;
      var wx = (R + LENS_UP) * ca, wy = (R + LENS_UP) * sa, s, y, e, n;
      function LX(x) { return lx + (x - wx) * k2; }
      function LY(v) { return ly - (v - wy) * k2; }
      function sunlit(x, v) { return !(x > 0 && Math.abs(v) < R) && x * x + v * v > R * R; }
      var dx = lx - gx, dy = ly - gy, dl = Math.sqrt(dx * dx + dy * dy);
      K.ring(ctx, gx, gy, gr, WHITE, 1.2);
      if (dl > gr + lr + 4) K.line(ctx, gx + dx / dl * gr, gy + dy / dl * gr, lx - dx / dl * lr, ly - dy / dl * lr, WHITE_DIM, 1, [2, 4]);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 2 * Math.PI); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(lx - lr, ly - lr, 2 * lr, 2 * lr);
      if (LX(0) < lx + lr) { ctx.fillStyle = C.e + '36'; ctx.fillRect(LX(0), LY(R), lx + lr - LX(0) + 1, LY(-R) - LY(R)); }
      /* sunlight: parallel rays from the left, stopped by the Earth */
      for (y = Math.ceil((wy - LENS_KM) / 250) * 250, n = 0; y <= wy + LENS_KM; y += 250, n++) {
        e = Math.abs(y) < R ? LX(-Math.sqrt(R * R - y * y)) : lx + lr;
        if (e > lx - lr) K.line(ctx, lx - lr, LY(y), e, LY(y), SUN_DIM, 1);
        s = wx + (n % 2 ? -0.15 : -0.6) * LENS_KM;
        if (sunlit(s, y) && sunlit(s - 60, y)) K.head(ctx, LX(s), LY(y), 0, SUN, 4);
      }
      ctx.beginPath(); ctx.arc(LX(0), LY(0), R * k2, 0, 2 * Math.PI); ctx.fillStyle = C.a + '70'; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.rect(LX(0), ly - lr, 1e5, 2 * lr); ctx.clip();
      ctx.beginPath(); ctx.arc(LX(0), LY(0), R * k2, 0, 2 * Math.PI); ctx.fillStyle = NIGHT; ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(LX(0), LY(0), R * k2, 0, 2 * Math.PI); ctx.strokeStyle = C.a + 'cc'; ctx.lineWidth = 1.5; ctx.stroke();
      for (s = -1; s <= 1; s += 2) if (LX(0) < lx + lr) K.line(ctx, Math.max(LX(0), lx - lr), LY(s * R), lx + lr, LY(s * R), C.e, 1.5, [5, 4]);
      var ox = LX(R * ca), oy = LY(R * sa), sx = LX(r * ca), sy = LY(r * sa);
      K.line(ctx, ox, oy, sx, sy, C.c + 'aa', 1.3, [4, 4]);
      ctx.restore();
      K.ring(ctx, lx, ly, lr, WHITE_DIM, 1.5);
      /* label the edge of the shadow where it crosses the patch */
      for (s = -1; s <= 1; s += 2) {
        var ty = LY(s * R) + s * 13, half = Math.sqrt(Math.max(0, lr * lr - (ty - ly) * (ty - ly)));
        if (!lit && Math.abs(LY(s * R) - ly) < lr - 16 && half > 62 && LX(0) < lx + half * 0.8 - 90) K.tag(ctx, 'צל כדור הארץ', lx + half * 0.8, ty, C.e, 'right', w);
      }
      K.dot(ctx, ox, oy, 5, C.c); K.sat(ctx, sx, sy, C, dark);
      K.tag(ctx, 'צופה', ox - ca * 20, oy + sa * 20, C.c, 'center', w);
      /* beside the dot, on the side of the Sun: the line to the observer goes the other way. In a small circle the two names would meet there, and this one goes to the other side of its dot */
      var nx = Math.abs(sa) * 32, ny = ca * 20, side = Math.abs(sx - nx - ox + ny) < 44 && Math.abs(sy - ny - oy - sa * 20) < 20 ? -1 : 1;
      K.tag(ctx, 'לוויין', sx - nx * side, sy - ny * side, dark ? C.muted : C.you, 'center', w);
      K.text(ctx, 'מבט מקרוב', lx, ly - lr - 12, C.muted, F.sm, 'center', true);
      out.set('הקרקע <b>' + (lit ? 'מוארת' : 'חשוכה') + '</b> · הלוויין <b>' + (dark ? 'בצל' : 'מואר') + '</b>' +
        (lit ? '' : ' · <span class="c-e">הצל</span> מגיע עד גובה <b>' + (sh > 20000 ? 'יותר מ-20,000' : K.fmt(sh)) + ' ק"מ</b>') +
        ' · חלון הדמדומים בגובה הזה <b>' + K.fmt(Math.acos(R / r) * R2D * 4) + ' דקות</b>');
    });
  });

  /* =====================================================================================
     4. Sixty days of passes over one station: the local hour of the passes drifts
     ===================================================================================== */
  Campus.sim('t5-periods', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    var inc = api.slider({ label: 'נטיית המסלול', min: 30, max: 110, step: 0.2, value: INC_ISS, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('תחנה בקו רוחב 32° צפון, מסלול מעגלי בגובה 420 ק"מ, הגבהה מינימלית של 5°. "יום" כאן הוא מ-06:00 עד 18:00 בכל ימות השנה. כל סדרה צבועה לפי החליפות שבה: השורה העליונה לסדרות שהלוויין עובר בהן בדרכו צפונה, והתחתונה לסדרות בדרכו דרומה. נדידת מישור המסלול נתונה כאן כעובדה: ההסבר בפרק 5.');
    api.onState(function (s) { if (s.i != null) inc.set(s.i); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = lightDays(inc.value), x0 = 50, x1 = w - 40, y0 = 12, yb = h - 74, v, n;
      function X(d) { return x0 + d / DAYS * (x1 - x0); }
      function Y(hr) { return yb - hr / 24 * (yb - y0); }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.e + '26'; ctx.fillRect(x0, Y(24), x1 - x0, Y(DAY_END) - Y(24)); ctx.fillRect(x0, Y(DAY_START), x1 - x0, Y(0) - Y(DAY_START));
      ctx.fillStyle = C.b + '16'; ctx.fillRect(x0, Y(DAY_END), x1 - x0, Y(DAY_START) - Y(DAY_END));
      ctx.save(); ctx.strokeStyle = WHITE_DIM; ctx.lineWidth = 1; ctx.beginPath();
      for (v = 0; v <= 24; v += 6) { ctx.moveTo(x0, Math.round(Y(v)) + 0.5); ctx.lineTo(x1, Math.round(Y(v)) + 0.5); }
      for (v = 0; v <= DAYS; v += 10) { ctx.moveTo(Math.round(X(v)) + 0.5, y0); ctx.lineTo(Math.round(X(v)) + 0.5, yb + 4); }
      ctx.stroke(); ctx.restore();
      for (v = 0; v <= 24; v += 6) K.text(ctx, ('0' + v).slice(-2) + ':00', x0 - 6, Y(v), C.muted, MONO, 'right');
      for (v = 0; v <= DAYS; v += 10) K.text(ctx, String(v), X(v), yb + 14, C.muted, MONO, 'center');
      K.text(ctx, 'ימים', x0 - 6, yb + 14, C.muted, F.sm, 'right', true);
      m.pts.forEach(function (p) { K.dot(ctx, X(p.d), Y(p.lt), w < 480 ? 1.8 : 2.6, p.lit ? C.b : C.e); });
      K.text(ctx, 'לילה', x1 + 6, Y(21), C.e, F.sm, 'left', true); K.text(ctx, 'יום', x1 + 6, Y(12), C.b, F.sm, 'left', true); K.text(ctx, 'לילה', x1 + 6, Y(3), C.e, F.sm, 'left', true);
      /* one cell per series, in two rows: the series met on the way north, and the series met on the way south */
      var sy = yb + 25;
      seriesRows(ctx, C, m, X, sy, 7, x1);
      K.text(ctx, 'צפונה', x0 - 6, sy + 3, C.muted, F.sm, 'right', true);
      K.text(ctx, 'דרומה', x0 - 6, sy + 13, C.muted, F.sm, 'right', true);
      var items = [['dark', 'תקופת חושך'], ['light', 'תקופת אור'], ['peak', 'תקופת שיא אור']], lxp = x1, lyp = h - 14;
      ctx.save(); ctx.font = F.sm;
      items.forEach(function (it) {
        var tw = ctx.measureText(it[1]).width;
        ctx.fillStyle = kindColor(C, it[0]); ctx.fillRect(lxp - 11, lyp - 6, 11, 11);
        K.text(ctx, it[1], lxp - 16, lyp, C.text, F.sm, 'right', true);
        lxp -= tw + 16 + (w < 480 ? 10 : 22);
      });
      ctx.restore();
      var rate = m.rate, ar = Math.abs(rate), cyc = ar > 0 ? 1440 / ar : Infinity, head;
      if (ar < 0.5) head = 'שעת החליפות <b>כמעט לא נודדת</b>';
      else head = 'החליפות <b>' + (rate < 0 ? 'מקדימות' : 'מאחרות') + ' ב-' + K.fmt(ar, 1) + ' דקות</b> בכל יום · מחזור מלא: <b>' + (cyc > 730 ? 'יותר משנתיים' : K.fmt(cyc, cyc < 100 ? 1 : 0) + ' ימים') + '</b>';
      out.set(head + ' · באיור: <b>' + m.series.length + '</b> סדרות, מהן <b>' + m.cnt.dark + '</b> ב<span class="c-e">חושך</span> ו-<b>' + m.cnt.peak + '</b> ב<span class="c-b">שיא אור</span>');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-eclipse', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 0, H = 1200, A = Math.asin(K.RE / (K.RE + H));       // altitude raised so the ring is clear of the globe
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, rk = Math.min(h / 2 - 12, w * 0.34), Rk = rk * K.RE / (K.RE + H), cx = w * 0.5, cy = h / 2, n;
      var th = (t * 0.7) % (2 * Math.PI), dark = Math.cos(th) > 0 && Math.abs(rk * Math.sin(th)) < Rk;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.e + '2e'; ctx.fillRect(cx, cy - Rk, w - cx, 2 * Rk);
      for (n = -1; n <= 1; n++) K.arrow(ctx, 4, cy + n * rk * 0.6, cx - rk - 8, cy + n * rk * 0.6, SUN, 1.4);
      K.earthDisc(ctx, cx, cy, Rk, C); nightHalf(ctx, cx, cy, Rk);
      ctx.save(); ctx.lineCap = 'butt';
      ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, rk, A, 2 * Math.PI - A); ctx.stroke();
      ctx.strokeStyle = C.e; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(cx, cy, rk, -A, A); ctx.stroke(); ctx.restore();
      K.sat(ctx, cx + rk * Math.cos(th), cy + rk * Math.sin(th), C, dark);
      K.text(ctx, 'יום', cx - Rk * 0.5, cy, WHITE, F.sm, 'center', true);
      K.text(ctx, 'לילה', cx + Rk * 0.5, cy, WHITE, F.sm, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  /* The visible part of a hemisphere of a sphere drawn at (cx, cy) with radius R. c: unit vector of the hemisphere's centre in the
     view frame (X right, Y up, Z towards the viewer). Used for the night half of the Earth in the 3D picture of the beta angle. */
  function hemiView(ctx, cx, cy, R, c, fill) {
    var n = 96, k, a, B = [], vis = 0, TAU = 2 * Math.PI, EPS = 1e-9;
    var ref = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    var e1 = [c[1] * ref[2] - c[2] * ref[1], c[2] * ref[0] - c[0] * ref[2], c[0] * ref[1] - c[1] * ref[0]];
    var l1 = Math.sqrt(e1[0] * e1[0] + e1[1] * e1[1] + e1[2] * e1[2]); e1 = [e1[0] / l1, e1[1] / l1, e1[2] / l1];
    var e2 = [c[1] * e1[2] - c[2] * e1[1], c[2] * e1[0] - c[0] * e1[2], c[0] * e1[1] - c[1] * e1[0]];
    function seen(p) { return p[2] >= -EPS; }
    for (k = 0; k < n; k++) { a = TAU * k / n; B.push([e1[0] * Math.cos(a) + e2[0] * Math.sin(a), e1[1] * Math.cos(a) + e2[1] * Math.sin(a), e1[2] * Math.cos(a) + e2[2] * Math.sin(a)]); if (seen(B[k])) vis++; }
    function sx(p) { return cx + R * p[0]; } function sy(p) { return cy - R * p[1]; }
    function limb(p, q) { var f = p[2] / (p[2] - q[2]), X = p[0] + (q[0] - p[0]) * f, Y = p[1] + (q[1] - p[1]) * f, l = Math.sqrt(X * X + Y * Y) || 1; return [X / l, Y / l, 0]; }
    ctx.save(); ctx.fillStyle = fill;
    if (vis === n) {                                   // seen straight on: the boundary is the rim itself
      if (c[2] > 0) { ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); }
    } else if (vis > 0) {
      var s0 = 0; while (!(seen(B[s0]) && !seen(B[(s0 + n - 1) % n]))) s0++;
      var run = [limb(B[(s0 + n - 1) % n], B[s0])], j = s0;
      while (seen(B[j % n]) && j < s0 + n) { run.push(B[j % n]); j++; }
      run.push(limb(B[(j - 1) % n], B[j % n]));
      var p0 = run[0], p1 = run[run.length - 1], a0 = Math.atan2(p0[1], p0[0]), a1 = Math.atan2(p1[1], p1[0]);
      var d = ((a0 - a1) % TAU + TAU) % TAU, mid = a1 + d / 2;
      if (Math.cos(mid) * c[0] + Math.sin(mid) * c[1] < 0) d -= TAU;
      ctx.beginPath(); for (k = 0; k < run.length; k++) { if (k) ctx.lineTo(sx(run[k]), sy(run[k])); else ctx.moveTo(sx(run[k]), sy(run[k])); }
      for (k = 1; k <= 48; k++) { a = a1 + d * k / 48; ctx.lineTo(cx + R * Math.cos(a), cy - R * Math.sin(a)); }
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  /* Beta angle in 3D. Scene frame: Z points to the Sun, X to the right, and the orbit plane is tilted by beta out of the Sun line.
     The learner can turn the picture (api.orbit); it starts a little off the Sun line so the depth reads. Shadow: a cylinder behind the Earth. */
  Campus.gloss('g-beta', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0, H = 1200, Q = K.RE / (K.RE + H), YAW0 = 34, PITCH0 = 16;
    var rot = api.orbit(cv, { min: -88 - PITCH0, max: 88 - PITCH0 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, rk = Math.min(w, h) / 2 - 30, Rk = rk * Q, cx = w / 2, cy = h / 2 - 4, N = 120, n, kind, m, a, c;
      var b = (40 - 40 * Math.cos(t * 0.45)) * D2R, sb = Math.sin(b), cb = Math.cos(b), th = t * 0.9;
      var Y = (YAW0 + rot.yaw) * D2R, P = (PITCH0 + rot.pitch) * D2R, cY = Math.cos(Y), sY = Math.sin(Y), cP = Math.cos(P), sP = Math.sin(P);
      function V(p) { var x1 = p[0] * cY + p[2] * sY, z1 = -p[0] * sY + p[2] * cY; return [x1, p[1] * cP - z1 * sP, z1 * cP + p[1] * sP]; }
      function O(u) {
        var s = Math.sin(u), q = [Math.cos(u), s * sb, s * cb], v = V(q), far = v[2] < 0;
        return { x: cx + rk * v[0], y: cy - rk * v[1], far: far, hid: far && v[0] * v[0] + v[1] * v[1] < Q * Q, shade: q[2] < 0 && q[0] * q[0] + q[1] * q[1] < Q * Q };
      }
      var sv = V([0, 0, 1]), sl = Math.hypot(sv[0], sv[1]), ux = sl > 1e-6 ? sv[0] / sl : 0, uy = sl > 1e-6 ? sv[1] / sl : 0;
      ctx.clearRect(0, 0, w, h);
      /* the Sun's direction: rays come in from the Sun side; the shadow cylinder runs out the other way */
      /* The Sun is far away: its glyph sits just outside the orbit, along the on-screen direction of the sunlight, with a ray towards the Earth. */
      var gd = rk + 22, sunAt = { x: Math.max(14, Math.min(w - 14, cx + gd * ux)), y: Math.max(14, Math.min(h - 30, cy - gd * uy)) };
      function sunGlyph() {
        if (sl < 0.25) { K.text(ctx, sv[2] > 0 ? 'השמש: מאחורי הצופה' : 'השמש: מאחורי כדור הארץ', w - 8, 14, SUN, F.sm, 'right', true); return; }
        K.arrow(ctx, sunAt.x - ux * 14, sunAt.y + uy * 14, sunAt.x - ux * 36, sunAt.y + uy * 36, SUN_DIM, 1.6);
        K.dot(ctx, sunAt.x, sunAt.y, 11, SUN_DIM); K.dot(ctx, sunAt.x, sunAt.y, 5, SUN);
        K.text(ctx, 'שמש', sunAt.x, sunAt.y + (uy > 0.5 ? 18 : -17), SUN, F.sm, 'center', true);
      }
      if (sl > 0.02) {
        var L = rk * 1.25 * sl;
        ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath();
        ctx.moveTo(cx - uy * Rk, cy - ux * Rk); ctx.lineTo(cx - uy * Rk - ux * L, cy - ux * Rk + uy * L);
        ctx.lineTo(cx + uy * Rk - ux * L, cy + ux * Rk + uy * L); ctx.lineTo(cx + uy * Rk, cy + ux * Rk); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      for (kind = 0; kind < 3; kind++) {
        if (kind === 1) { K.earthDisc(ctx, cx, cy, Rk, C); hemiView(ctx, cx, cy, Rk, V([0, 0, -1]), NIGHT); }
        for (n = 0; n < N; n++) {
          m = O((n + 0.5) / N * 2 * Math.PI); c = m.hid ? 1 : m.far ? 0 : 2;
          if (c !== kind || (kind === 1 && n % 2)) continue;
          a = O(n / N * 2 * Math.PI); var e = O((n + 1) / N * 2 * Math.PI), col = m.shade ? C.e : C.b;
          K.line(ctx, a.x, a.y, e.x, e.y, kind === 0 ? col + '99' : kind === 1 ? col + '77' : col, kind === 2 ? 2.6 : 1.8);
        }
      }
      sunGlyph();
      m = O(th); K.sat(ctx, m.x, m.y, C, m.hid || m.shade);
      K.text(ctx, 'β = ' + Math.round(b * R2D) + '°', cx, h - 10, C.muted, MONO, 'center');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-twilight', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w * 0.3, h / 2 - 22), cx = w * 0.56, cy = h / 2, n, al = Math.PI - t * 0.5;
      ctx.clearRect(0, 0, w, h);
      for (n = -1; n <= 1; n++) K.arrow(ctx, 4, cy + n * R * 0.7, cx - R - 10, cy + n * R * 0.7, SUN, 1.4);
      K.earthDisc(ctx, cx, cy, R, C); nightHalf(ctx, cx, cy, R);
      K.line(ctx, cx, cy - R - 8, cx, cy + R + 8, C.text, 2);
      K.text(ctx, 'יום', cx - R * 0.5, cy, WHITE, F.sm, 'center', true); K.text(ctx, 'לילה', cx + R * 0.5, cy, WHITE, F.sm, 'center', true);
      K.text(ctx, 'קו הדמדומים', cx, cy + R + 18, C.text, F.sm, 'center', true);
      K.dot(ctx, cx + R * Math.cos(al), cy + R * Math.sin(al), 4, C.c);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-periods', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = lightDays(INC_ISS), x0 = 8, x1 = w - 8, y0 = 8, yb = h - 34, n, now = (t * 5) % DAYS;
      function X(d) { return x0 + d / DAYS * (x1 - x0); }
      function Y(hr) { return yb - hr / 24 * (yb - y0); }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.e + '26'; ctx.fillRect(x0, Y(24), x1 - x0, Y(DAY_END) - Y(24)); ctx.fillRect(x0, Y(DAY_START), x1 - x0, Y(0) - Y(DAY_START));
      ctx.fillStyle = C.b + '16'; ctx.fillRect(x0, Y(DAY_END), x1 - x0, Y(DAY_START) - Y(DAY_END));
      m.pts.forEach(function (p) { K.dot(ctx, X(p.d), Y(p.lt), 1.6, p.lit ? C.b : C.e); });
      seriesRows(ctx, C, m, X, yb + 5, 5, x1);
      K.line(ctx, X(now), y0, X(now), yb + 15, C.you, 1.5);
      K.text(ctx, DAYS + ' ימים', w / 2, h - 9, C.muted, F.sm, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
