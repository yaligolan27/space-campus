/* Chapter 1, topic 3: gravity and free fall. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var G = 6.674e-11;              // N m^2/kg^2, gravitational constant
  var MU = 398600.4418;           // km^3/s^2, G times the mass of the Earth
  var R_E = 6371;                 // km, mean radius of the Earth
  var H_ISS = 420, H_GPS = 20200, H_GEO = 35786;   // km, altitudes above the ground
  var R_GEO = 42164;              // km, geostationary radius: 35,786 km is quoted above the equatorial radius (conventions, section 7)
  var W_GROUND = 785;             // N, weight of an 80 kg person on the ground (as in topic 2)
  var V_MAX = 8;                  // km/s, fastest shot of Newton's cannon in this simulation
  var R0 = R_E + H_ISS;           // km, the cannon's distance from the centre of the Earth
  var VC = Math.sqrt(MU / R0);    // km/s, circular speed at the cannon's height (7.66)

  /* ---- drawing helpers ---- */
  function arrow(ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1.5) { ctx.restore(); return; }
    var ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function fmt(n, d) { return Campus.number(n, d); }
  function rOf(hKm) { return hKm === H_GEO ? R_GEO : R_E + hKm; }        // km from the centre of the Earth
  function gAt(hKm) { return MU / (rOf(hKm) * rOf(hKm)) * 1000; }      // m/s^2 at an altitude in km

  /* =====================================================================================
     3. How strong is gravity at the height of a satellite? The case of 80 kg and its scale (t1-weight) stand on the top of a mast that rises from the
     South Pole: there the turning of the Earth takes nothing off the scale, at any height. The view is worked out from the height; beside it the whole way
     to scale, and how much of the weight is left at every height.
     ===================================================================================== */
  Campus.sim('t1-g-altitude', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, K = window.ApolloKit, C = api.colors, D = L.D, cv = L.canvas(api, K.narrow() ? 1.04 : 0.6), HMAX = 40000, PRE = [0, H_ISS, H_GPS, H_GEO], AT = ['בקוטב הדרומי', 'כאן טסה תחנת החלל', 'כאן טסים לווייני GPS', 'כאן טסים לווייני תקשורת'];
    /* the picture of the mast (tools/figures3d/mast.py): its camera looks 52 degrees down, and everything in it is counted in tangents from the axis of that camera */
    var AXIS = 52, NADIR = Math.tan((90 - AXIS) * D), BOX = { l: -0.40, r: 0.40, t: 0.46, b: -0.80 }, ICE = { l: -0.92, r: 0.92, t: 0.80, b: -0.72 }, GLASS = [0, -0.029, 0.344, 0.095], SUN = S.unit([-0.72, -0.45, 0.367]), TURN = S.mul(S.turn([0, 0, 1], 262), S.turn([1, 0, 0], 180)), now = null, goal = 0;
    function hOf(s) {
      var raw = HMAX * s * s, i;
      for (i = 0; i < PRE.length; i++) if (Math.abs(raw - PRE[i]) <= Math.max(6, PRE[i] * 0.004)) return PRE[i];
      return raw < 2000 ? Math.round(raw / 10) * 10 : Math.round(raw / 100) * 100;
    }
    function sOf(hKm) { return Math.sqrt(Math.max(0, Math.min(HMAX, hKm)) / HMAX); }
    var pulled = false, sl = api.slider({ label: 'גובה', min: 0, max: 1, value: sOf(H_ISS), unit: 'ק"מ', format: function (v) { return fmt(hOf(v)); } });
    [['על הקרקע', 0], ['תחנת החלל', H_ISS], ['לווייני GPS', H_GPS], ['לווייני תקשורת', H_GEO]].forEach(function (b) { api.button(b[0], function () { sl.set(sOf(b[1])); }); });
    var out = api.readout();
    api.note('הארגז, המאזניים והמגדל הם הדמיה, וכדור הארץ מצויר כמו שהוא נראה מכל גובה. המגדל עומד בקוטב הדרומי, כי שם סיבוב כדור הארץ לא משפיע על המאזניים. החישוב מניח כדור אחיד, ולכן על הקרקע מתקבל 9.82 ולא 9.81 מ\'/ש².');
    api.onState(function (s) { if (s.h != null) sl.set(sOf(s.h)); });
    S.onPhotos(function () { api.redraw(); });

    /* the two parts of the figure: the whole way to scale, and the view from the top */
    function plan() {
      var w = cv.w, h = cv.h, a = Math.round(K.clamp(w * 0.34, 128, 250)), A = { x: 0, y: 0, w: a, h: h }, B = { x: a + 8, y: 0, w: w - a - 8, h: h }, yc = h - 8, top = 30, k = (yc - top) / (R_E + 41500), r = R_E * k;
      return { A: A, B: B, yc: yc, k: k, r: r, x0: r + 5, x1: a - 9, top: top };
    }
    function yOf(p, hKm) { return p.yc - rOf(hKm) * p.k; }
    api.grab(cv, [{ r: 22, at: function () { var p = plan(); return [p.x0, yOf(p, hOf(sl.value))]; }, set: function (x, y) { var p = plan(); pulled = true; sl.set(sOf((p.yc - y) / p.k - R_E)); }, end: function () { pulled = false; } }], { hint: 'גררו את הארגז למעלה' });

    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, p = plan(), km = hOf(sl.value), go = sl.value; ctx.clearRect(0, 0, w, h); cv.el.waits = false;
      if (now === null || pulled || L.STILL) now = go; goal = go;
      var hh = Math.abs(now - go) < 0.002 ? km : HMAX * now * now, frac = gAt(hh) / gAt(0);
      view(ctx, p.B, hh, frac); way(ctx, p, hh, frac);
      frac = gAt(km) / gAt(0);
      out.set((km ? 'בגובה <b>' + fmt(km) + ' ק"מ</b>' : 'על הקרקע') + ' המרחק ממרכז כדור הארץ הוא <b>' + fmt(rOf(km)) + ' ק"מ</b>, ותאוצת הכובד היא <b>' + gAt(km).toFixed(2) + ' מ\'/ש²</b>. ארגז של 80 ק"ג שוקל שם <b>' + R.lr(fmt(W_GROUND * frac) + ' N</b>') + ', שהם <b>' +
        (frac * 100).toFixed(frac < 0.1 ? 1 : 0) + '%</b> מהמשקל שלו על הקרקע.');
    });
    /* a button of a height is a ride in a lift; a hand has the case at once */
    L.alive(api, function (dt) { if (now === null || Math.abs(now - goal) < 0.002) return false; now = goal + (now - goal) * Math.exp(-dt / 0.42); });

    /* the case, seen by somebody who stands before the platform and looks down, along the mast */
    function view(ctx, b, km, frac) {
      var u = soft((km - 1200) / 7000), k0 = Math.min(b.w / 0.86, b.h / 1.02), k1 = Math.min(b.w / 0.86, b.h / 1.32), k = k0 + (k1 - k0) * u, t0 = 0.68, t1 = 0.43 + Math.max(0, b.h / k1 - 1.32) / 2, ya = b.y + (t0 + (t1 - t0) * u) * k, xa = b.x + b.w / 2, d = 1 + km / R_E, ice = 1 - soft((km - 4) / 90);
      Campus.scene(ctx, b.x, b.y, b.w, b.h); ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.fillStyle = '#04060c'; ctx.fillRect(b.x, b.y, b.w, b.h); S.onBox(ctx, b.x, b.y, b.w, b.h); ctx.imageSmoothingQuality = 'high';
      /* Near the ground the Earth is seen by the same camera as the mast. Far from it the camera turns to look straight down, or the whole Earth, at the edge of a wide picture, would come out as an egg; the point under the mast stays where it is. */
      if (ice < 1) {
        var q = soft((km - 1500) / 9000), al = (AXIS + (90 - AXIS) * q) * D, kk = k * (1 + 0.36 * q), at = ya + NADIR * k - Math.tan(90 * D - al) * kk;
        var cam = S.camera({ x: b.x, y: b.y, w: b.w, h: b.h, eye: [0, 0, d], at: [0, Math.cos(al), d - Math.sin(al)], up: [0, Math.sin(al), Math.cos(al)], fov: 2 * Math.atan(b.h / kk / 2) / D, fit: b.w / b.h, shift: [0, (at - b.y) / b.h - 0.5], near: Math.max(0.0004, Math.min(0.4, (d - 1) * 0.4)), far: d + 1.5 });
        if (!S.ready) cv.el.waits = true;
        S.stars(ctx, cam, { a: 0.8 });
        S.draw(ctx, { cam: cam, items: [Object.assign(S.earthBall([0, 0, 0], 1, TURN), km < 160 ? { air: 0 } : {})], sun: SUN, amb: 0.1, shine: 0, shadow: 0, cover: 0.55, night: 0.4 });
        /* from low down only ice is seen, in full light: a little of the light is taken away, so that the case and the mast stand before it */
        var dim = 1 - soft((km - 700) / 2600); if (dim > 0) { ctx.save(); ctx.globalAlpha = dim; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#b4c4de'; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.restore(); }
        lay(ctx, 'mast-top', BOX, xa, ya, k, 1);
      }
      if (ice > 0) lay(ctx, 'mast-snow', ICE, xa, ya, k, ice);
      /* what the scale shows is the force that it feels */
      var fs = GLASS[3] * k * 0.72; ctx.save(); ctx.shadowColor = C.you; ctx.shadowBlur = fs * 0.35; K.text(ctx, fmt(W_GROUND * frac) + ' N', xa + GLASS[0] * k, ya - GLASS[1] * k + fs * 0.03, C.you, '700 ' + fs.toFixed(1) + 'px "Noto Sans Hebrew", sans-serif', 'center'); ctx.restore();
      var i = PRE.indexOf(hOf(goal)), s1 = km < 5 ? 'על הקרקע' : 'גובה ' + fmt(hOf(now)) + ' ק"מ', s2 = Math.abs(now - goal) < 0.004 && i >= 0 ? AT[i] : '', sh = ctx.createLinearGradient(0, b.y + b.h - 58, 0, b.y + b.h);
      sh.addColorStop(0, 'rgba(4,8,16,0)'); sh.addColorStop(1, 'rgba(4,8,16,0.72)'); ctx.fillStyle = sh; ctx.fillRect(b.x, b.y + b.h - 58, b.w, 58);
      R.word(ctx, s1, b.x + b.w - 12, b.y + b.h - (s2 ? 34 : 17), C.text, K.LABEL, true, 'right'); if (s2) R.word(ctx, s2, b.x + b.w - 12, b.y + b.h - 15, C.text, K.SMALL, true, 'right');
      ctx.restore();
    }
    function soft(u) { u = K.clamp(u, 0, 1); return u * u * (3 - 2 * u); }
    function lay(ctx, name, q, xa, ya, k, a) {
      var im = S.shot(name, function () { api.redraw(); }); if (!im) { cv.el.waits = true; return; }
      ctx.save(); ctx.globalAlpha = a; ctx.drawImage(im, xa + q.l * k, ya - q.t * k, (q.r - q.l) * k, (q.t - q.b) * k); ctx.restore();
    }

    /* the whole way, to scale: the Earth from its middle, the mast, and beside every height the part of the weight that is left there */
    function way(ctx, p, km, frac) {
      var x0 = p.x0, x1 = p.x1, W = x1 - x0, y0 = yOf(p, 0), y = yOf(p, km), i, yy, r, g, near = Math.abs(now - goal) < 0.004, e = C.e.slice(0, 7);
      K.text(ctx, 'כמה מהמשקל נשאר', p.A.w - 4, 9, C.e, K.SMALL, 'right', true);
      [0.5, 1].forEach(function (q) { K.line(ctx, x0 + q * W, yOf(p, R_E * (1 / Math.sqrt(q) - 1)), x0 + q * W, y0 + 4, C.muted, 1); if (q === 1 || W > 100) K.text(ctx, q * 100 + '%', x0 + q * W, y0 + 14, C.muted, K.NUMS, q === 1 ? 'right' : 'center'); }); K.line(ctx, x0, y0, x1, y0, C.line, 1);
      /* the part that is left: a filled place between the mast and the curve */
      ctx.save(); g = ctx.createLinearGradient(0, y0, 0, p.top); g.addColorStop(0, e + '70'); g.addColorStop(0.2, e + '40'); g.addColorStop(1, e + '18'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0);
      for (i = 0; i <= 120; i++) { r = R_E + 41000 * Math.pow(i / 120, 1.8); ctx.lineTo(x0 + W * R_E * R_E / (r * r), p.yc - r * p.k); } ctx.lineTo(x0, p.yc - r * p.k); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.e; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); for (i = 0; i <= 120; i++) { r = R_E + 41000 * Math.pow(i / 120, 1.8); ctx[i ? 'lineTo' : 'moveTo'](x0 + W * R_E * R_E / (r * r), p.yc - r * p.k); } ctx.stroke(); ctx.restore();
      /* the Earth, with the South Pole at the top */
      ctx.save(); ctx.translate(x0, p.yc); ctx.rotate(Math.PI); S.globe(ctx, 0, 0, p.r, { api: api, lon: 20, lat: 0, sun: [0.55, -0.45, 0.7] }); ctx.restore();
      K.line(ctx, x0, y0, x0, p.top - 2, C.muted, 1.5);
      K.line(ctx, x0, p.yc, x0, y, C.you, 2.5); K.dot(ctx, x0, p.yc, 3, C.you);      /* from the middle of the Earth to the case: the distance that counts */
      for (i = 2; i < 4; i++) { yy = yOf(p, PRE[i]); if (Math.abs(yy - y) < 20) continue; K.line(ctx, x0 - 5, yy, x0 + 5, yy, C.muted, 1.5); K.text(ctx, i === 2 ? (W > 104 ? 'לווייני GPS' : 'GPS') : (W > 104 ? 'לווייני תקשורת' : 'תקשורת'), x0 + 14 + W * gAt(PRE[i]) / gAt(0), yy, C.muted, K.SMALL, 'left', i === 3 || W > 104); }
      /* where the case is now */
      yy = x0 + W * frac; K.line(ctx, x0, y, yy, y, C.e, 4); K.dot(ctx, yy, y, 4.5, C.e);
      ctx.save(); ctx.fillStyle = C.you; ctx.beginPath(); ctx.arc(x0, y, 6.5, 0, 7); ctx.fill(); ctx.restore(); K.ring(ctx, x0, y, 12, C.you, 1.5);
      var s = (frac * 100).toFixed(frac < 0.1 ? 1 : 0) + '%', tw = L.wide(ctx, s, K.LABEL), tx = Math.min(yy + 9, p.A.w - tw - 2), ty = y - (yy + 9 > p.A.w - tw - 2 ? 15 : 0); L.pill(ctx, s, tx + tw / 2, ty, C.e, { 'in': p.A, h: 18, bg: C.bg, line: false });
    }
  });

  /* =====================================================================================
     5. Newton's cannon: a fall that misses the Earth. Drawn to scale, no air.
     ===================================================================================== */
  Campus.sim('t2-newton-cannon', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.8), t = 0, shot = null, marks = [], marked = false, DT = 2, WAIT = 1.3;
    var R_FAR = R0 * (V_MAX * V_MAX / (VC * VC)) / (2 - V_MAX * V_MAX / (VC * VC));   // farthest point of the fastest shot
    function speed() { return Math.abs(sl.value - VC) < 0.025 ? VC : sl.value; }
    /* with less motion the ball stands where it lands, or a third of the way round, and the way to there is drawn */
    function begin() { return !window.Lab.STILL ? 0 : shot.hit ? shot.dur + WAIT : shot.dur * 0.32; }
    /* integrate the flight with a fixed step (RK4) until it hits the ground or closes one lap */
    function fire() {
      var v = speed(), x = 0, y = R0, vx = v, vy = 0, tt = 0, P = [[0, R0]], ang = 0, prev = 0, a, da, r, hit = null, p, rp, f;
      function acc(px, py) { var rr = Math.sqrt(px * px + py * py), c = -MU / (rr * rr * rr); return [c * px, c * py]; }
      while (tt < 9000) {
        var a1 = acc(x, y), a2 = acc(x + vx * DT / 2, y + vy * DT / 2);
        var k2x = vx + a1[0] * DT / 2, k2y = vy + a1[1] * DT / 2, a3 = acc(x + k2x * DT / 2, y + k2y * DT / 2);
        var k3x = vx + a2[0] * DT / 2, k3y = vy + a2[1] * DT / 2, a4 = acc(x + k3x * DT, y + k3y * DT);
        var k4x = vx + a3[0] * DT, k4y = vy + a3[1] * DT;
        x += DT / 6 * (vx + 2 * k2x + 2 * k3x + k4x); y += DT / 6 * (vy + 2 * k2y + 2 * k3y + k4y);
        vx += DT / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]); vy += DT / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
        tt += DT; r = Math.sqrt(x * x + y * y);
        a = Math.atan2(x, y); da = a - prev; if (da < -Math.PI) da += 2 * Math.PI; if (da > Math.PI) da -= 2 * Math.PI; ang += da; prev = a;
        if (r <= R_E) {
          p = P[P.length - 1]; rp = Math.sqrt(p[0] * p[0] + p[1] * p[1]); f = (rp - R_E) / (rp - r);
          x = p[0] + (x - p[0]) * f; y = p[1] + (y - p[1]) * f; tt = tt - DT + DT * f; ang -= da * (1 - f);
          P.push([x, y]); hit = { t: tt, ang: ang }; break;
        }
        P.push([x, y]);
        if (ang >= 2 * Math.PI) break;
      }
      var q = v * v / (VC * VC), rOther = q < 2 ? R0 * q / (2 - q) : R0, aa = (R0 + rOther) / 2;
      shot = { v: v, P: P, hit: hit, T: hit ? hit.t : 2 * Math.PI * Math.sqrt(aa * aa * aa / MU), rOther: rOther, dur: 0 };
      shot.dur = Math.max(2.5, Math.min(9, shot.T / 600)); t = begin(); marked = false;
    }
    var sl = api.slider({ label: 'מהירות הירי', min: 0, max: V_MAX, step: 0.01, value: 5, unit: 'ק"מ/ש\'', digits: 2, onInput: fire });
    api.button('מהירות מעגלית', function () { sl.set(7.66); });
    api.button('ירו שוב', function () { t = begin(); });
    var out = api.readout();
    api.note('קנה המידה אמיתי: ההר בגובה 420 ק"מ, כגובה תחנת החלל. אין הר כזה במציאות, ובסימולציה אין אוויר. הנקודות על הקרקע מסמנות נחיתות קודמות.');
    api.onState(function (s) { if (s.v != null) sl.set(s.v); });
    function muzzle() { var w = cv.w, h = cv.h, k = Math.min((h - 44) / (R0 + R_FAR), (w - 24) / (2 * R_FAR)); return { x: w / 2, y: 28, L: R_E * k * 0.07 }; }   // L: pixels per km/s
    var hand = api.grab(cv, [{ color: C.b, at: function () { var m = muzzle(); return [m.x + sl.value * m.L, m.y]; }, set: function (x) { var m = muzzle(), v = Math.max(0, Math.min(V_MAX, (x - m.x) / m.L)); sl.set(Math.abs(v - 7.66) < 0.06 ? 7.66 : Math.round(v * 20) / 20); } }], { hint: 'גררו את חץ המהירות שעל ההר' });
    fire();
    function at(frac) {
      var P = shot.P, u = Math.max(0, Math.min(1, frac)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), f = u - i;
      return { x: P[i][0] + (P[i + 1][0] - P[i][0]) * f, y: P[i][1] + (P[i + 1][1] - P[i][1]) * f, dx: P[i + 1][0] - P[i][0], dy: P[i + 1][1] - P[i][1], n: u };
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = Math.min((h - 44) / (R0 + R_FAR), (w - 24) / (2 * R_FAR)), xc = w / 2, yc = 28 + R0 * k, Rp = R_E * k, i, P = shot.P;
      function X(p) { return xc + p[0] * k; } function Y(p) { return yc - p[1] * k; }
      ctx.clearRect(0, 0, w, h);
      earth(ctx, xc, yc, Rp, C);
      /* the mountain and its height */
      ctx.save(); ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(xc, yc - R0 * k); ctx.lineTo(xc - Rp * 0.045, yc - Rp * 0.995); ctx.lineTo(xc + Rp * 0.045, yc - Rp * 0.995); ctx.closePath(); ctx.fill(); ctx.restore();
      text(ctx, '420 ק"מ', xc - Rp * 0.07, yc - R0 * k - 9, C.muted, F.label, 'right', true);
      for (i = 0; i < marks.length; i++) dot(ctx, xc + Math.sin(marks[i]) * Rp, yc - Math.cos(marks[i]) * Rp, 3.5, C.you + '88');
      var mz = muzzle(); if (sl.value > 0.05) arrow(ctx, mz.x, mz.y, mz.x + sl.value * mz.L, mz.y, C.b, 3); hand.paint(ctx);
      /* the whole path, faint, and the part already flown */
      var frac = shot.hit ? Math.min(1, t / shot.dur) : (t / shot.dur) % 1, b = at(frac);
      ctx.save(); ctx.strokeStyle = C.you + '55'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
      for (i = 0; i < P.length; i++) { if (i) ctx.lineTo(X(P[i]), Y(P[i])); else ctx.moveTo(X(P[i]), Y(P[i])); }
      ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= Math.floor(b.n); i++) { if (i) ctx.lineTo(X(P[i]), Y(P[i])); else ctx.moveTo(X(P[i]), Y(P[i])); }
      ctx.lineTo(xc + b.x * k, yc - b.y * k); ctx.stroke(); ctx.restore();
      var bx = xc + b.x * k, by = yc - b.y * k, r = Math.sqrt(b.x * b.x + b.y * b.y), flying = !(shot.hit && frac >= 1);
      if (flying) {
        var gl = 34 * (R_E * R_E) / (r * r);
        arrow(ctx, bx, by, bx - b.x / r * gl, by + b.y / r * gl, C.d, 3.5);
        var sp = Math.sqrt(b.dx * b.dx + b.dy * b.dy) / DT, dl = Math.sqrt(b.dx * b.dx + b.dy * b.dy) || 1;
        if (sp > 0.05) arrow(ctx, bx, by, bx + b.dx / dl * sp * 6, by - b.dy / dl * sp * 6, C.b, 3);
      }
      dot(ctx, bx, by, 5.5, C.you);
      var v = shot.v, vs = '<b>' + v.toFixed(2) + ' ק"מ/ש\'</b>';
      if (v < 0.005) out.set('בלי מהירות אופקית הכדור נופל ישר למטה ופוגע בקרקע אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>.');
      else if (shot.hit) out.set('במהירות ' + vs + ' הכדור נופל בקשת ופוגע בקרקע אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>, במרחק <b>' + fmt(shot.hit.ang * R_E < 100 ? Math.round(shot.hit.ang * R_E) : Math.round(shot.hit.ang * R_E / 10) * 10) + ' ק"מ</b> מההר, לאורך פני השטח.');
      else if (v === VC) out.set('במהירות ' + vs + ' הכדור עדיין נופל כל הזמן, אבל הקרקע מתעקלת מתחתיו באותו קצב. הגובה נשאר <b>420 ק"מ</b>, והקפה שלמה נמשכת <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>. אלה המספרים של תחנת החלל.');
      else if (v < VC) out.set('במהירות ' + vs + ' הכדור כבר מחטיא את כדור הארץ. המסלול סגור אבל לא מעגלי: בצד השני הוא יורד עד גובה <b>' + fmt(shot.rOther - R_E) + ' ק"מ</b>, וחוזר להר אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>.');
      else out.set('במהירות ' + vs + ' הכדור מהיר מדי למעגל. הוא מתרחק עד גובה <b>' + fmt(shot.rOther - R_E) + ' ק"מ</b> בצד השני, מאט שם, וחוזר להר אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>. צורת המסלול הזה היא נושא הפרק הבא.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      t += dt;
      if (shot.hit) {
        if (t >= shot.dur && !marked) {
          marked = true;
          if (!marks.some(function (m) { return Math.abs(m - shot.hit.ang) < 0.01; })) { marks.push(shot.hit.ang); if (marks.length > 10) marks.shift(); }
        }
        if (t > shot.dur + WAIT) { t = 0; marked = false; }
      }
      draw();
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-inverse-square', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, d = 1.5 + 0.5 * Math.sin(t * 0.9), half = d * w * 0.18, L = w * 0.16 / (d * d);
      ctx.clearRect(0, 0, w, h);
      line(ctx, w / 2 - half, y, w / 2 + half, y, C.line, 1.5, [4, 5]);
      dot(ctx, w / 2 - half, y, 11, C.a); dot(ctx, w / 2 + half, y, 11, C.you);
      arrow(ctx, w / 2 - half, y - 20, w / 2 - half + L, y - 20, C.e, 3.5); arrow(ctx, w / 2 + half, y + 20, w / 2 + half - L, y + 20, C.e, 3.5);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-free-fall', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, yT = 18, yG = h - 14, T = 1.2, tc = Math.min(t % 2, T), i, y;
      ctx.clearRect(0, 0, w, h);
      line(ctx, w * 0.2, yG, w * 0.8, yG, C.muted, 1.5);
      for (i = 0; i * 0.2 <= tc + 1e-6; i++) dot(ctx, w / 2, yT + (yG - yT - 9) * Math.pow(i * 0.2 / T, 2), 3, C.you + '66');
      y = yT + (yG - yT - 9) * Math.pow(tc / T, 2);
      if (tc < T) arrow(ctx, w / 2 + 22, y, w / 2 + 22, y + 30, C.d, 3);
      dot(ctx, w / 2, y, 8, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
