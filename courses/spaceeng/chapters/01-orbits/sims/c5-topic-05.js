/* Topic 5: what a high orbit costs, on a real aerial photograph (campus/assets/ground/, sources in credits.json there). Uses Sat3, Lab and Real. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, f = K.fmt;

  /* =====================================================================================
     What altitude costs: the same camera and the same transmitter, from farther away. The picture is an airport, cut into the pixels that the camera would have from that height.
     ===================================================================================== */
  Campus.sim('t5-cost', function (host, api) {
    var C = api.colors, cv = api.canvas(0.58), H0 = 500, G0 = 0.5, WM = 270, HM = 180, PLANE = [113, 49.5], EDGE = 45, mip = null, small = document.createElement('canvas');      /* km and m: the example camera sees half a metre from 500 km; the photograph is 270 by 180 m, PLANE is the middle of one of its aeroplanes */
    var alt = K.altSlider(api, { min: 300, max: 40000, value: 500, label: 'גובה הלוויין' }), say = L.say(api);
    api.note('מצלמה לדוגמה: מבחינה בפרט של חצי מטר מגובה 500 ק"מ, במבט ישר למטה. הצילום אמיתי: נמל התעופה פיניקס, ארצות הברית, צולם ממטוס ב-2023. הפיקסלים שעליו חושבו לפי הגובה שבחרתם. ההשהיה היא זמן המעוף של האות בלבד, לכיוון אחד.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    S.onPhotos(function () { api.redraw(); });
    /* The photograph with its edges turned outward by EDGE metres, and smaller and smaller copies of it: every copy is the exact average of the one before. */
    function copies(im) {
      var p = 2.4, w = Math.round((WM + 2 * EDGE) * p), h = Math.round((HM + 2 * EDGE) * p), c = document.createElement('canvas'), x = c.getContext('2d'), i, j, a; c.width = w; c.height = h;
      for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) { x.save(); x.translate((EDGE + (i ? (i > 0 ? 2 * WM : 0) : 0)) * p, (EDGE + (j ? (j > 0 ? 2 * HM : 0) : 0)) * p); x.scale(i ? -1 : 1, j ? -1 : 1); x.drawImage(im, 0, 0, WM * p, HM * p); x.restore(); }
      mip = [{ c: c, p: p }]; while (mip[mip.length - 1].c.width > 24) { a = mip[mip.length - 1]; c = document.createElement('canvas'); c.width = Math.ceil(a.c.width / 2); c.height = Math.ceil(a.c.height / 2); x = c.getContext('2d'); x.drawImage(a.c, 0, 0, a.c.width / 2, a.c.height / 2); mip.push({ c: c, p: a.p / 2 }); }
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, hs = alt.h, g = G0 * hs / H0, ms = hs / K.C_LIGHT * 1000, loss = Math.pow(hs / H0, 2), im = S.shot('cost-airport', function () { api.redraw(); }), dpr = cv.el.width / w;
      var top = 56, k = Math.max(w / K.clamp(w / 2.3, 150, 262), h / (HM - 4)), q = { w: WM * k, h: HM * k }; q.x = K.clamp(w * 0.5 - PLANE[0] * k, w - q.w, 0); q.y = K.clamp(top + (h - top) * 0.36 - PLANE[1] * k, h - q.h, 0);
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#8d9096'; ctx.fillRect(0, 0, w, h);
      if (im) {
        ctx.imageSmoothingQuality = 'high'; if (g * k * dpr < 1.6) ctx.drawImage(im, q.x, q.y, q.w, q.h);
        else {
          if (!mip) copies(im);
          /* the pixels are counted from the middle of the aeroplane, so that it stays in the middle of one of them */
          var i0 = Math.floor(((0 - q.x) / k - PLANE[0]) / g + 0.5), i1 = Math.ceil(((w - q.x) / k - PLANE[0]) / g + 0.5), j0 = Math.floor(((0 - q.y) / k - PLANE[1]) / g + 0.5), j1 = Math.ceil(((h - q.y) / k - PLANE[1]) / g + 0.5), nx = i1 - i0, ny = j1 - j0, X = PLANE[0] + (i0 - 0.5) * g, Y = PLANE[1] + (j0 - 0.5) * g, m = 0;
          while (m < mip.length - 1 && mip[m + 1].p * g >= 1) m++;
          small.width = nx; small.height = ny; var x = small.getContext('2d'), p = mip[m].p; x.imageSmoothingEnabled = true; x.drawImage(mip[m].c, (X + EDGE) * p, (Y + EDGE) * p, nx * g * p, ny * g * p, 0, 0, nx, ny);
          ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(small, q.x + X * k, q.y + Y * k, nx * g * k, ny * g * k); ctx.restore();
        }
      }
      /* one pixel, once it is large enough to be seen, and the length of the aeroplane */
      var px = q.x + PLANE[0] * k, py = q.y + PLANE[1] * k, b = g * k, by = py + Math.max(24 * k, b / 2 + 12);
      if (b > 9) { ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(8,12,20,0.7)'; ctx.strokeRect(px - b / 2, py - b / 2, b, b); ctx.lineWidth = 2; ctx.strokeStyle = C.a; ctx.strokeRect(px - b / 2, py - b / 2, b, b); ctx.restore(); var tx = px + Math.max(b / 2 + 10, 19.5 * k + 12); if (tx > px + b / 2 + 11) K.line(ctx, px + b / 2 + 2, py, tx, py, C.a, 1.5); L.pill(ctx, 'פיקסל אחד', tx, py, C.a, { align: 'left' }); }
      var x0 = px - 19.5 * k, x1 = px + 19.5 * k; [[5, 'rgba(8,12,20,0.75)'], [2, C.text]].forEach(function (s) { K.line(ctx, x0, by, x1, by, s[1], s[0]); K.line(ctx, x0, by - 5, x0, by + 5, s[1], s[0]); K.line(ctx, x1, by - 5, x1, by + 5, s[1], s[0]); }); L.pill(ctx, 'אורך המטוס: 39 מ\'', px, by + 19, C.text, { 'in': { x: 0, y: 0, w: w, h: h } });
      /* the three prices */
      var sh = ctx.createLinearGradient(0, 0, 0, top + 14); sh.addColorStop(0, 'rgba(6,8,14,0.9)'); sh.addColorStop(0.75, 'rgba(6,8,14,0.8)'); sh.addColorStop(1, 'rgba(6,8,14,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, w, top + 14);
      var sig = hs > H0 * 1.004 ? 'חלש פי ' + f(loss, loss < 10 ? 1 : 0) : hs < H0 * 0.996 ? 'חזק פי ' + f(1 / loss, 1) : 'נקודת ההשוואה', gap = 14, cw = (w - 28 - 2 * gap) / 3;
      [['הפרט הקטן ביותר', f(g, g < 10 ? 1 : 0) + " מ'", C.a, Math.log(g / 0.3) / Math.log(40 / 0.3)], ['השהיה לכיוון אחד', f(ms, 1) + ' אלפיות שנייה', C.b, Math.log(ms) / Math.log(134)], ['עוצמת האות', sig, C.d, Math.log(loss / 0.36) / Math.log(6400 / 0.36)]].forEach(function (r, i) {
        var rx = w - 14 - i * (cw + gap), u = K.clamp(r[3], 0.02, 1), n = w < 520 ? 14 : 17, F = function (s) { return '700 ' + s + 'px "Noto Sans Hebrew", sans-serif'; };
        ctx.save(); ctx.font = F(n); n = Math.min(n, Math.floor(n * cw / ctx.measureText(r[1]).width)); ctx.restore();
        K.text(ctx, r[0], rx, 13, C.muted, K.SMALL, 'right', true); K.text(ctx, r[1], rx, 32, r[2], F(n), 'right', true); L.round(ctx, rx - cw, 45, cw, 5, 2.5, 'rgba(255,255,255,0.14)'); L.round(ctx, rx - cw * u, 45, Math.max(5, cw * u), 5, 2.5, r[2]);
      });
      var t = hs / H0;
      say('מגובה <b>' + f(hs) + ' ק"מ</b>' + (t >= 1.5 ? ' (פי ' + f(t, t < 10 ? 1 : 0) + ' מ-500 ק"מ)' : '') + ' אותה מצלמה מבחינה בפרטים של <b>' + f(g, g < 10 ? 1 : 0) + " מ'</b> ומעלה, " +
        (hs > H0 * 1.004 ? 'האות מגיע חלש <b>פי ' + f(loss, loss < 10 ? 1 : 0) + '</b>' : hs < H0 * 0.996 ? 'האות מגיע חזק <b>פי ' + f(1 / loss, 1) + '</b>' : 'האות מגיע בעוצמת ההשוואה') + ', וכל כיוון של הקשר מתעכב <b>' + f(ms, 1) + ' אלפיות שנייה</b>.');
    });
  });
})();
