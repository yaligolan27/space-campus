/* Apollo course: the 2D / 3D switch for every figure that shows the Earth as a flat map (ground tracks, footprints, coverage).
   The learner flips the figure between the flat map and a globe they can turn with the mouse, a finger or the arrow keys.
   Hangs on window.ApolloView and draws the globe with window.ApolloKit (10-kit.js), so it works for any chapter,
   including chapters that keep their own kit (3 and 4): the build adds courses/apollo/shared/*.js to a chapter whose
   sims mention "ApolloView" or "ApolloKit".

   Use inside a simulation:
     var V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 30 });     // adds the 2D | 3D buttons on the figure
     ...in the draw function:
     var M = V.map(K, ctx, x, y, w, h, C, o);         // K = the chapter's kit; in 2D this is K.map(...), in 3D a globe in the same box
     M.track(pts, color, width, dash); M.cap(lat, lon, lamRad, fill, stroke, lw, dash); M.dot(lat, lon, r, color);
     var p = M.xy(lat, lon);  if (p.vis) ...p.x, p.y                     // instead of M.X(lon), M.Y(lat)
     M.band(lat1, lat2, fill); M.parallel(lat, color, w, dash); M.meridian(lon, color, w, dash); M.cell(la1, lo1, la2, lo2, fill) then M.flush()
     M.sat(lat, lon, altKm, draw)   // 3D: lifts the satellite above the ground with a thin line down to its ground point
     V.view({ lat0, lon0 })          // the globe view with the learner's turn added (for figures that already draw a globe)
   The switch finds its own place by the box of the map: nothing is written in the top left corner of a map.
   In 3D, M.X and M.Y do not exist: every point goes through M.xy. */
(function () {
  'use strict';
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;
  function AK() { return window.ApolloKit; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* Height of a satellite above the globe, in Earth radii: squeezed (logarithmic) so low and geostationary orbits both fit. */
  function lift(altKm) { return 0.04 + 0.2 * Math.log(1 + Math.max(0, altKm) / 6371) / Math.log(1 + 35786 / 6371); }
  /* ---- shared helpers added to both kinds of map ---- */
  function extras(M, ctx) {
    M.parallel = function (lat, color, w, dash) { var p = [], lo; for (lo = -180; lo <= 180; lo += 3) p.push([lat, lo]); M.track(p, color, w, dash); };
    M.meridian = function (lon, color, w, dash) { var p = [], la; for (la = -90; la <= 90; la += 3) p.push([la, lon]); M.track(p, color, w, dash); };
    /* A satellite at altKm above (lat, lon). draw(x, y, behind) paints the marker; behind = on the far side of the planet. */
    M.sat = function (lat, lon, altKm, draw) {
      if (!M.is3d) { draw(M.X(lon), M.Y(lat), false); return; }
      var rho = 1 + lift(altKm || 500), p = M.G.P(lat, lon, rho), g = M.G.P(lat, lon, 1);
      if (p.hid) return;
      if (g.z >= 0) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.restore(); }
      draw(p.x, p.y, p.z < 0);
    };
    return M;
  }

  /* ---- 2D: the chapter's own flat map, plus the shared helpers ---- */
  function flat(M, ctx) {
    M.is3d = false;
    M.xy = function (lat, lon) { return { x: M.X(lon), y: M.Y(lat), z: 1, vis: true, hid: false }; };
    M.band = function (la1, la2, fill) { ctx.save(); ctx.fillStyle = fill; ctx.fillRect(M.x, M.Y(la2), M.w, M.Y(la1) - M.Y(la2)); ctx.restore(); };
    M.cell = function (la1, lo1, la2, lo2, fill) { ctx.fillStyle = fill; ctx.fillRect(M.X(lo1), M.Y(la2), M.X(lo2) - M.X(lo1) + 0.5, M.Y(la1) - M.Y(la2) + 0.5); };
    M.flush = function () {};
    M.dot = M.dot || function (lat, lon, r, color) { AK().dot(ctx, M.X(lon), M.Y(lat), r, color); };
    M.end = M.end || function () {};
    return extras(M, ctx);
  }

  /* ---- 3D: a globe that fills the same box, with the same drawing calls ---- */
  function round(ctx, cx, cy, R, C, view, o) {
    o = o || {};
    var G = AK().globe(ctx, cx, cy, R, C, view, { faint: !!o.dim }), M = { is3d: true, G: G, cx: cx, cy: cy, R: R };
    M.xy = function (lat, lon, rho) { var p = G.P(lat, lon, rho || 1); p.vis = p.z >= 0; return p; };
    M.track = function (pts, color, width, dash) { if (pts.length > 1) G.path(pts, color, width || 2, { dash: dash }); };
    M.cap = function (lat, lon, lam, fill, stroke, lw, dash) {
      ctx.save(); if (dash) ctx.setLineDash(dash); G.cap(lat, lon, lam * R2D, fill, stroke, lw); ctx.restore();
    };
    M.dot = function (lat, lon, r, color) { var p = G.P(lat, lon, 1); if (p.z >= 0) AK().dot(ctx, p.x, p.y, r, color); };
    M.band = function (la1, la2, fill) { G.band(la1, la2, fill); };
    /* Cells of one colour are gathered into one path and filled together in flush(), so neighbours meet without hairline seams. */
    var cells = {};
    M.cell = function (la1, lo1, la2, lo2, fill) {
      var a = G.P(la1, lo1), b = G.P(la1, lo2), c = G.P(la2, lo2), d = G.P(la2, lo1), q;
      if (a.z < 0 || b.z < 0 || c.z < 0 || d.z < 0) return;
      q = cells[fill] || (cells[fill] = new Path2D());
      q.moveTo(a.x, a.y); q.lineTo(b.x, b.y); q.lineTo(c.x, c.y); q.lineTo(d.x, d.y); q.closePath();
    };
    M.flush = function () { for (var f in cells) { ctx.fillStyle = f; ctx.fill(cells[f], 'nonzero'); } cells = {}; };
    M.end = function () {};
    return extras(M, ctx);
  }

  /* ---- the switch on one figure ---- */
  function add(api, cv, base) {
    base = base || {};
    var stage = cv.el.parentNode, s = { is3d: false, yaw: 0, pitch: 0, touched: false };
    var bar = el('div', 'view-toggle'), b2 = el('button', 'view-btn', '2D'), b3 = el('button', 'view-btn', '3D');
    var hint = el('div', 'orbit-hint view-hint', '↻ גררו לסיבוב הכדור');
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'תצוגה: מפה שטוחה או כדור תלת־ממדי');
    b2.type = b3.type = 'button';
    b2.title = 'מפה שטוחה'; b3.title = 'כדור תלת־ממדי שאפשר לסובב';
    bar.appendChild(b2); bar.appendChild(b3);
    stage.classList.add('view-stage'); stage.appendChild(bar); stage.appendChild(hint);
    function paint() {
      b2.setAttribute('aria-pressed', String(!s.is3d)); b3.setAttribute('aria-pressed', String(s.is3d));
      stage.classList.toggle('orbit-stage', s.is3d); stage.classList.toggle('view-3d', s.is3d);
      stage.classList.toggle('orbit-used', s.touched);
      if (s.is3d) { cv.el.setAttribute('tabindex', '0'); cv.el.setAttribute('aria-label', 'כדור הארץ בתלת־ממד. גררו או השתמשו בחיצים כדי לסובב, לחיצה כפולה מחזירה למבט ההתחלתי'); }
      else { cv.el.removeAttribute('tabindex'); cv.el.removeAttribute('aria-label'); }
    }
    function set3d(v) { if (s.is3d === v) return; s.is3d = v; paint(); api.redraw(); }
    if (api.rec) api.rec.turns.push({ s: s, paint: paint });      // built again in another form, it comes back as the learner had turned it (Campus.stage)
    b2.addEventListener('click', function () { set3d(false); });
    b3.addEventListener('click', function () { set3d(true); });
    /* Turning the globe. Listens on the stage in the capture phase, so in 3D the figure's own drag (a point on the map) does not fire. */
    var held = null;
    function turn(dx, dy) { s.yaw = ((s.yaw + dx * 0.5 + 180) % 360 + 360) % 360 - 180; s.pitch = clamp(s.pitch + dy * 0.5, -80, 80); s.touched = true; paint(); api.redraw(); }
    /* A finger: the page still scrolls up and down over the globe (the canvas is touch-action: pan-y), so the globe starts to
       turn only once the finger has moved sideways; from then on it turns and tilts freely. Same rule as the engine's drags. */
    function take(e) { held.wait = false; try { cv.el.setPointerCapture(e.pointerId); } catch (err) {} stage.classList.add('orbit-held'); }
    stage.addEventListener('pointerdown', function (e) {
      if (!s.is3d || e.target !== cv.el) return;
      e.stopPropagation(); held = { id: e.pointerId, x: e.clientX, y: e.clientY, wait: e.pointerType === 'touch' };
      if (!held.wait) take(e);
    }, true);
    stage.addEventListener('pointermove', function (e) {
      if (!s.is3d || e.target !== cv.el) return;
      e.stopPropagation();
      if (!held || held.id !== e.pointerId) return;
      var dx = e.clientX - held.x, dy = e.clientY - held.y;
      if (held.wait) {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        if (Math.abs(dy) > Math.abs(dx)) { held = null; return; }     // up or down: the page scrolls
        take(e);
      }
      held.x = e.clientX; held.y = e.clientY;
      if (dx || dy) turn(dx, dy);
    }, true);
    ['pointerup', 'pointercancel'].forEach(function (t) {
      stage.addEventListener(t, function (e) { if (!s.is3d || e.target !== cv.el) return; e.stopPropagation(); held = null; stage.classList.remove('orbit-held'); }, true);
    });
    cv.el.addEventListener('dblclick', function (e) { if (!s.is3d) return; e.stopPropagation(); s.yaw = 0; s.pitch = 0; s.touched = false; paint(); api.redraw(); }, true);
    cv.el.addEventListener('keydown', function (e) {
      if (!s.is3d) return;
      var d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
      if (!d) return; e.preventDefault(); turn(d[0], d[1]);
    });
    paint();

    /* Where the switch stands: over the flat map or beside it, where the drawing leaves room for it, and else wholly on the map, as far from its top as from its side. Never half on it.
       The globe keeps the place that the map gave, so the switch stays under the hand that pressed it. spot: the box of the map; on: the part of it that the switch covers;
       over: the empty rows that the place has above the sheet (beside a text that is read, where stand() in engine/campus.js brings a drawing down to its controls) */
    var GAP = 6, spot = null, on = null, over = 0, sheet = '';
    function stands() {
      var c = cv.el, q = c.offsetWidth / cv.w, W = bar.offsetWidth, H = bar.offsetHeight, l = 8, t = GAP, x, y, free;
      if (!q || !W) return;
      on = null;
      if (spot) {
        x = c.offsetLeft + spot[0] * q; y = spot[1] * q; free = y + over - H;
        if (free >= 4) t = Math.min(t, y - H - Math.min(8, free - 1));
        else if (x >= W + 8) l = Math.min(l, x - W - 4);
        else { l = x + GAP; t = y + GAP; on = [spot[0] + GAP / q, spot[1] + GAP / q, W / q, H / q]; }
      }
      bar.style.left = Math.round(l) + 'px'; bar.style.top = Math.round(c.offsetTop + t) + 'px';
    }
    function again() { var was = String(on); stands(); if (String(on) !== was) api.redraw(); }      /* a number that it covered can be seen now, or the other way */
    bar._over = function (n) { if (n !== over) { over = n; again(); } };
    if (window.ResizeObserver) new ResizeObserver(again).observe(stage);
    /* the map is about to be drawn in this box. A globe is asked only on a sheet of a new size, where no map was drawn yet */
    function takes(x, y, w, h) {
      var now = [cv.w, cv.el.style.width, cv.el.style.height].join(), was = spot;
      if (now === sheet && (s.is3d || was && was[0] === x && was[1] === y && was[2] === w && was[3] === h)) return;
      sheet = now; spot = [x, y, w, h]; stands();
    }
    /* for the map of a chapter: a number of a latitude, written from (x, y) to the right, would come under the switch */
    function under(x, y) { return !!on && x < on[0] + on[2] && x + 24 > on[0] && y - 8 < on[1] + on[3] && y + 8 > on[1]; }

    var V = {
      get is3d() { return s.is3d; },
      set: set3d,
      state: s,
      /* The globe view: the figure's own centre (or the one given to add) plus the learner's turn. */
      view: function (v) {
        v = v || base;
        return { lat0: clamp((v.lat0 || 0) + s.pitch, -89.9, 89.9), lon0: (v.lon0 || 0) - s.yaw };
      },
      /* The world map in the box (x, y, w, h): flat in 2D, a globe filling the box in 3D. center: optional { lat0, lon0 } for this frame. */
      map: function (K, ctx, x, y, w, h, C, o, center) {
        takes(x, y, w, h);
        if (!s.is3d) return flat(K.map(ctx, x, y, w, h, C, Object.assign({ under: under }, o)), ctx);
        var R = Math.max(20, (Math.min(w, h) / 2 - 3) * 0.82);                      // room above the ground for M.sat
        return round(ctx, x + w / 2, y + h / 2, R, C, V.view(center), o);
      },
      /* A regional window of the flat map (K.region); in 3D the globe fills the box. Call M.end() when done, in both modes. */
      region: function (K, ctx, x, y, w, h, C, v, center) {
        takes(x, y, w, h);
        if (!s.is3d) return flat(K.region(ctx, x, y, w, h, C, v), ctx);
        var R = Math.max(20, (Math.min(w, h) / 2 - 3) * 0.82);
        return round(ctx, x + w / 2, y + h / 2, R, C, V.view(center || { lat0: v.lat0, lon0: v.lon0 }));
      },
      /* A globe at (cx, cy) with radius R, for figures that place the globe themselves. */
      globe: function (ctx, cx, cy, R, C, center, o) { return round(ctx, cx, cy, R, C, V.view(center), o); }
    };
    return V;
  }

  window.ApolloView = { add: add };
})();
