/* Chapter 3, topic 4, with real bodies: inside a lithium-ion cell. The bodies stand still and are painted once; the ions and the electrons move over them. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };

  /* =====================================================================================
     1. Inside a lithium-ion cell: the ions cross inside, the electrons go round outside. Every ion that crosses has an electron of its own.
     The layers of each electrode lie one above the other, and the ions stand between them.
     ===================================================================================== */
  var N = 20, G = 4, STEP = 0.37, ZT = 2.72, WAY = 0.16, LOW = 0.05;
  function z(g) { return 0.34 + g * STEP; }
  function smooth(u) { return u * u * (3 - 2 * u); }
  Campus.sim('t4-cell', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.86 : 0.54), soc = 0.9, mode = 'dis', t = 0, still = H.still(cv, C);
    var mc = api.choice({ label: 'מה קורה', options: [{ value: 'dis', label: 'פריקה, בצל' }, { value: 'chg', label: 'טעינה, באור' }], value: 'dis', onChange: function (v) { mode = v; } });
    var out = { set: H.say(api.readout()) };
    api.note('תא ליתיום-יון פתוח. שכבות כהות: האלקטרודה השלילית, מגרפיט. שכבות ורודות: האלקטרודה החיובית. היונים (בזהב) עוברים בתוך התא, והאלקטרונים (בכחול) מקיפים דרך המעגל. מספר החלקיקים והגודל שלהם להמחשה בלבד.');
    api.onState(function (s) { if (s.mode) { mode = s.mode; mc.set(s.mode); } if (s.soc != null) soc = s.soc; });
    H.alive(api, function (dt) { t += dt; soc = K.clamp(soc + (mode === 'dis' ? -1 : 1) * dt / 9, LOW, 1); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, dis = mode === 'dis', moving = dis ? soc > LOW + 0.001 : soc < 0.999, k, foot = 26;
      var q0 = { x: 0, y: 4, w: w, h: h - foot - 4 }, cam = H.eye(q0, [0, -9, 3.4], [0, 0, 1.3], [[-2.35, -0.65, -0.12], [2.35, -0.65, -0.12], [-2.3, 0, ZT + 0.1], [2.3, 0, ZT + 0.1], [0, 0, ZT + 0.42]], 0.02), dev = [0, 0, ZT + 0.02], work = dis && moving;
      ctx.clearRect(0, 0, w, h);
      still([dis, work, moving].join(), function (g) {
        var it = [];
        function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
        /* the open case, and a copper and an aluminium sheet that carry the electrons out */
        put('box', [0, 0, -0.06], [4.66, 1.3, 0.12], { c: '#2a303b', metal: 0.4, r: 0.5 }); put('box', [0, 0.62, 0.86], [4.66, 0.05, 1.8], { c: '#2a303b', metal: 0.3, r: 0.6 });
        [[-1, '#c47a3e'], [1, '#c6ccd6']].forEach(function (s) {
          put('box', [s[0] * 2.2, 0, 0.88], [0.07, 1.06, 1.76], { c: s[1], metal: 0.85, r: 0.32 }); put('box', [s[0] * 2.2, 0, 1.92], [0.07, 0.24, 0.36], { c: s[1], metal: 0.85, r: 0.32 });
          put('rod', [s[0] * 2.2, 0, (2.05 + ZT) / 2], [0.03, 0.03, ZT - 2.05], { c: '#c98a4b', metal: 0.85, r: 0.3 }); put('ball', [s[0] * 2.2, 0, ZT], [0.03, 0.03, 0.03], { c: '#c98a4b', metal: 0.85, r: 0.3 });
          put('rod', [s[0] * 1.3, 0, ZT], [0.03, 0.03, 1.8], { q: S.turn([0, 1, 0], 90), c: '#c98a4b', metal: 0.85, r: 0.3 });
          for (k = 0; k <= G; k++) put('box', [s[0] * 1.38, 0, z(k) - STEP / 2], [1.56, 1.0, 0.06], s[0] < 0 ? { c: '#4a515e', metal: 0.55, r: 0.34 } : { c: '#b9689f', metal: 0.15, r: 0.45 });
        });
        /* the separator: a thin white sheet full of holes, wet with electrolyte */
        put('box', [0, 0, 0.88], [0.09, 1.12, 1.76], { c: '#eef3f8', r: 0.8, metal: 0 });
        put('box', [0, 0, 0.84], [1.1, 1.0, 1.66], { c: '#7fc4f2', a: 0.16, r: 0.2, metal: 0, noShadow: true });
        /* outside: a device in the shadow, a panel in the light */
        if (dis) { put('box', dev, [0.92, 0.5, 0.44], { c: '#4a5568', metal: 0.45, r: 0.4 }); put('box', S.add(dev, [0, -0.255, 0]), [0.76, 0.01, 0.28], { c: '#141a24', r: 0.6 }); for (k = 0; k < 6; k++) put('box', S.add(dev, [(k - 2.5) * 0.15, 0, 0.27]), [0.05, 0.48, 0.12], { c: '#8d97a6', metal: 0.7, r: 0.35 }); for (k = 0; k < 4; k++) put('box', S.add(dev, [(k - 1.5) * 0.17, -0.265, 0.03]), [0.09, 0.01, 0.09], work ? { c: '#57d8a4', e: '#57d8a4', ek: 0.8 } : { c: '#2b3340' }); }
        else it = it.concat(H.flat(dev, 1.52, 0.6, S.turn([1, 0, 0], 50), { cell: 0.19, glow: moving ? 0.4 : 0 }));
        S.draw(g, { cam: cam, items: it, sun: [0.35, -0.55, 0.75], shine: 0.25, amb: 0.3, shadow: 2.9, around: [0, 0, 1.3] });
      });
      /* where every ion is: it follows from the charge alone, so it goes back the same way */
      var path = [[-2.2, 0, 1.76], [-2.2, 0, ZT], [2.2, 0, ZT], [2.2, 0, 1.76]].map(cam.at), along = H.along(path), r = cam.px([0, -0.4, 0.9], 0.098), e = [];
      for (k = N - 1; k >= 0; k--) {
        var from = 1 - (1 - WAY - LOW) * k / (N - 1), p = K.clamp((from - soc) / WAY, 0, 1), col = Math.floor(k / G), x0 = -0.8 - col * 0.29, x1 = 1.97 - col * 0.29, x = x0 + (x1 - x0) * smooth(p), v = cam.at([x, -0.4 + 0.12 * (k % 2), z(k % G)]), inside = Math.abs(x) < 0.12;
        R.ball(ctx, v[0], v[1], inside ? r * 0.8 : r, '#f2b63c', inside ? 0.5 : 1); if (p > 0 && p < 1) e.push(p);
      }
      e.forEach(function (p) { var v = along(smooth(p)); if (Math.abs(v[0] - w / 2) > cam.px(dev, dis ? 0.5 : 0.76)) { K.dot(ctx, v[0], v[1], r * 1.15, C.a + '33'); R.ball(ctx, v[0], v[1], r * 0.62, C.a); } });
      if (!dis && moving) for (k = 0; k < 6; k++) { var u = (t * 0.8 + Math.abs(Math.sin(k * 12.9898) * 43758.5) % 1) % 1, f = S.add(dev, [(k % 3 - 1) * 0.42, (k % 2 - 0.5) * 0.22, 0.02]), sd = [0.35, -0.3, 0.75], o = cam.at(S.add(f, sd, 0.55 * (1 - u))), o2 = cam.at(S.add(f, sd, 0.55 * (1 - u) + 0.16)); ctx.save(); ctx.globalAlpha = Math.min(1, 5 * u, 5 * (1 - u)); K.line(ctx, o[0], o[1], o2[0], o2[1], C.you, 2.2); ctx.restore(); }

      /* names */
      var a = cam.at([-1.38, -0.65, -0.12]), y = Math.min(h - 9, a[1] + 16), b = cam.at([1.38, -0.65, -0.12]), c0 = cam.at([0, -0.65, -0.12]), nx = cam.at([-1.35, 0, ZT]);
      K.text(ctx, 'אלקטרודה שלילית', a[0], y, C.text, K.SMALL, 'center', true); K.text(ctx, 'אלקטרודה חיובית', b[0], y, C.d, K.SMALL, 'center', true); K.text(ctx, 'אלקטרוליט', c0[0], y, C.muted, K.SMALL, 'center', true); K.text(ctx, 'יונים', w / 2, cam.at([0, 0.62, 1.76])[1] - 11, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'אלקטרונים', nx[0], nx[1] + 17, C.a, K.SMALL, 'center', true); K.text(ctx, dis ? 'מכשיר' : 'לוח סולרי', w / 2, cam.at([0, -0.25, ZT - (dis ? 0.24 : 0.23)])[1] + 10, C.muted, K.SMALL, 'center', true);

      var V = 3.0 + 1.1 * soc - 0.35 * Math.pow(1 - soc, 6);
      out.set('התא טעון ל-<b>' + K.fmt(soc * 100) + '%</b> ונותן ' + K.fmt(V, 1) + ' וולט. ' + (moving ? (dis ? 'היונים עוברים לצד החיובי, והאלקטרונים מפעילים בדרך את המכשיר.' : 'הלוח דוחף את האלקטרונים ואת היונים חזרה לצד השלילי.') : dis ? 'המתח נמוך מדי, ופריקה נוספת תפגע בתא. כאן מנתקים.' : 'התא מלא. טעינה נוספת תפגע בו, ולכן מפסיקים.'));
    });
  });
})();
