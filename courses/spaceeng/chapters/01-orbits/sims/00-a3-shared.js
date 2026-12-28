/* Chapter 3, shared helpers for every topic file of this chapter (loaded first: the build concatenates sims/*.js in file-name order).
   Holds: the course constants, a schematic coastline, orbit and visibility geometry, and the flat-map and globe drawing code.
   Everything hangs on window.ApolloCh3; nothing here registers a simulation. */
(function () {
  'use strict';
  var K = window.ApolloCh3 = {};

  /* ---- shared course constants (plan/conventions.md section 7; fact log: plan/01-sources.md) ---- */
  K.MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  K.RE = 6371;                 // km, mean radius
  K.RE_EQ = 6378.137;          // km, equatorial radius (used only in the J2 formula)
  K.T_SID = 86164.0905;        // s, sidereal day
  K.T_SOL = 86400;             // s, mean solar day
  K.H_GEO = 35786;             // km, geostationary altitude
  K.J2 = 1.08263e-3;           // Earth's oblateness coefficient
  K.YEAR = 365.2422;           // mean solar days in a tropical year
  K.C_LIGHT = 299792.458;      // km/s
  K.ROT = 360 / K.T_SID;       // deg/s, Earth's rotation rate
  var D2R = K.D2R = Math.PI / 180, R2D = K.R2D = 180 / Math.PI;

  /* ---- example satellites (civil, public figures; see the fact log) ---- */
  K.SATS = {
    iss: { name: 'תחנת החלל', h: 420, inc: 51.6 },
    s2: { name: 'Sentinel-2', h: 786, inc: 98.62, T: 100.6 * 60 },          // period as published by ESA
    gps: { name: 'GPS', h: 20200, inc: 55, T: K.T_SID / 2 },      // two revolutions per sidereal day by design
    geo: { name: 'גאוסטציונרי', h: 35786, inc: 0, T: K.T_SID }
  };

  /* ---- orbit and visibility geometry (circular orbit, spherical Earth) ---- */
  K.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  K.wrap = function (l) { return ((l + 180) % 360 + 360) % 360 - 180; };
  /* Orbit radius (km) for an altitude above the mean radius. The geostationary altitude is quoted as 35,786 km (above the equatorial radius),
     so at that altitude the radius is the standard 42,164 km and the period comes out as one sidereal day (conventions, section 7). */
  K.R_GEO = 42164;
  K.rad = function (h) { return h === K.H_GEO ? K.R_GEO : K.RE + h; };
  K.period = function (h) { var a = K.rad(h); return 2 * Math.PI * Math.sqrt(a * a * a / K.MU); };      // s
  K.satT = function (s) { return s.T || K.period(s.h); };
  /* Sub-satellite point [lat, lon] in degrees, t seconds after an ascending equator crossing at longitude o.lon0.
     o: { T (s), inc (deg), lon0 (deg), rot (deg/s, Earth's rotation; default sidereal), node (deg/s, drift of the node; default 0) } */
  K.sub = function (o, t) {
    var u = 2 * Math.PI * t / o.T, i = o.inc * D2R, su = Math.sin(u), cu = Math.cos(u);
    var lat = Math.asin(K.clamp(Math.sin(i) * su, -1, 1));
    var lon = o.lon0 + Math.atan2(Math.cos(i) * su, cu) * R2D - (o.rot == null ? K.ROT : o.rot) * t + (o.node || 0) * t;
    return [lat * R2D, K.wrap(lon)];
  };
  /* Earth central angle (rad) from the sub-satellite point to the edge of coverage, for a minimum elevation in degrees. */
  K.lam = function (h, elDeg) { var e = (elDeg || 0) * D2R; return Math.acos(K.RE / K.rad(h) * Math.cos(e)) - e; };
  /* Elevation (deg) and slant range (km) of a satellite at altitude h, seen from a point at Earth central angle g (rad) from its sub-satellite point. */
  K.elev = function (h, g) { return Math.atan2(Math.cos(g) - K.RE / K.rad(h), Math.sin(g)) * R2D; };
  K.range = function (h, g) { var r = K.rad(h); return Math.sqrt(K.RE * K.RE + r * r - 2 * K.RE * r * Math.cos(g)); };
  K.central = function (la1, lo1, la2, lo2) {
    var a = la1 * D2R, b = la2 * D2R;
    return Math.acos(K.clamp(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos((lo1 - lo2) * D2R), -1, 1));
  };
  /* Points [lat, lon] of the circle on the globe at Earth central angle lam (rad) around lat0, lon0 (deg). */
  K.capPts = function (lat0, lon0, lam, stepDeg) {
    var s0 = Math.sin(lat0 * D2R), c0 = Math.cos(lat0 * D2R), cl = Math.cos(lam), sl = Math.sin(lam), pts = [], th, lat;
    for (th = 0; th <= 360; th += stepDeg || 3) {
      lat = Math.asin(K.clamp(s0 * cl + c0 * sl * Math.cos(th * D2R), -1, 1));
      pts.push([lat * R2D, K.wrap(lon0 + Math.atan2(Math.sin(th * D2R) * sl * c0, cl - s0 * Math.sin(lat)) * R2D)]);
    }
    return pts;
  };
  /* All the passes over a station in [0, tEnd] seconds: [{ t0, t1, c }] with c = cosine of the smallest Earth central angle reached.
     o is an orbit as in K.sub; lam (rad) is the radius of the station's communication range; dt (s) is the time step of the search. */
  K.scan = function (o, lat, lon, lam, tEnd, dt) {
    var sl = Math.sin(lat * D2R), cl = Math.cos(lat * D2R), cosL = Math.cos(lam), list = [], cur = null, t, p, c;
    for (t = 0; t <= tEnd; t += dt) {
      p = K.sub(o, t);
      c = Math.sin(p[0] * D2R) * sl + Math.cos(p[0] * D2R) * cl * Math.cos((p[1] - lon) * D2R);
      if (c >= cosL) { if (!cur) cur = { t0: t, t1: t, c: c }; cur.t1 = t; if (c > cur.c) cur.c = c; }
      else if (cur) { list.push(cur); cur = null; }
    }
    if (cur) list.push(cur);
    return list;
  };
  /* Drift of the orbit plane (deg/s) caused by Earth's oblateness. Chapter 5 explains it; here it is used as a given fact. */
  K.nodeRate = function (h, incDeg) {
    var a = K.RE + h, n = Math.sqrt(K.MU / (a * a * a));
    return -1.5 * n * K.J2 * Math.pow(K.RE_EQ / a, 2) * Math.cos(incDeg * D2R) * R2D;
  };
  /* Fraction of a circular orbit spent in Earth's shadow (cylindrical shadow), for the angle beta (deg) between the Sun and the orbit plane. */
  K.eclipse = function (h, betaDeg) {
    var r = K.rad(h), x = Math.sqrt(r * r - K.RE * K.RE) / (r * Math.cos((betaDeg || 0) * D2R));
    return x >= 1 ? 0 : Math.acos(x) / Math.PI;
  };

  /* ---- small drawing helpers ---- */
  K.fmt = function (n, d) { return Campus.number(n, d); };
  /* Duration in words, for readouts: minutes up to three hours, hours and minutes above. */
  K.dur = function (sec) {
    if (sec < 3 * 3600) return K.fmt(sec / 60, 1) + ' דקות';
    var m = Math.round(sec / 60), hh = Math.floor(m / 60);
    return hh + ' שעות' + (m % 60 ? ' ו-' + (m % 60) + ' דקות' : '');
  };
  K.hm = function (hours) { var m = Math.round(((hours % 24) + 24) % 24 * 60) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); };
  K.text = function (ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  };
  /* Canvas fonts (same families as api.fonts, plus a small label size for crowded figures). */
  K.F = {
    lab: '600 14px "Noto Sans Hebrew", sans-serif', sm: '600 12px "Noto Sans Hebrew", sans-serif',
    num: '700 16px "Handjet", monospace', sym: 'italic 600 18px "STIX Two Text", "STIX Two Math", serif'
  };
  /* A Hebrew label on a dark plate, so it stays readable over a map or a line. align is physical: 'left' starts at x, 'right' ends at x.
     W (optional) is the canvas width: the label is pushed back inside if it would leave the canvas. */
  K.tag = function (ctx, s, x, y, color, align, W, font) {
    ctx.save(); ctx.font = font || K.F.sm; ctx.direction = /[֐-׿]/.test(s) ? 'rtl' : 'ltr'; ctx.textBaseline = 'middle';
    var tw = ctx.measureText(s).width, x0 = align === 'left' ? x : align === 'right' ? x - tw : x - tw / 2;
    if (W) x0 = K.clamp(x0, 6, W - tw - 6);
    ctx.fillStyle = 'rgba(8,11,22,0.74)';
    ctx.beginPath(); ctx.rect(x0 - 4, y - 10, tw + 8, 20); ctx.fill();
    ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.fillText(s, x0, y + 0.5); ctx.restore();
  };
  K.dot = function (ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); };
  K.ring =function (ctx, x, y, r, color, w) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); };
  K.line = function (ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  };
  K.arrow = function (ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (len < 1) { ctx.restore(); return; }
    if (dash) ctx.setLineDash(dash);
    var ux = dx / len, uy = dy / len, head = Math.min(11, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  /* A bare arrowhead at (x, y) pointing along the canvas angle ang: marks the direction of travel on a track. */
  K.head = function (ctx, x, y, ang, color, size) {
    var s = size || 7;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.8, s * 0.7); ctx.lineTo(-s * 0.8, -s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* The satellite: a gold dot with a soft halo (C.you is "the thing the learner follows"). */
  K.sat = function (ctx, x, y, C, dim) {
    K.dot(ctx, x, y, 10, C.you + (dim ? '18' : '30')); K.dot(ctx, x, y, 5, dim ? C.you + '77' : C.you);
  };
  /* House-style Earth: a filled circle with a soft radial gradient. */
  K.earthDisc = function (ctx, cx, cy, R, C, view) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R, view)) return true;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  };
  /* Logarithmic altitude slider (200 to 36,000 km by default). Returns { h (getter), set(h) }. */
  K.altSlider = function (api, o) {
    o = o || {};
    var lo = o.min || 200, hi = o.max || 36000, h = o.value || 420, pending = null;
    function toV(x) { return 100 * Math.log(x / lo) / Math.log(hi / lo); }
    function toH(v) { var x = lo * Math.pow(hi / lo, v / 100); return x < 1000 ? Math.round(x) : x < 10000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100; }
    function cur(v) { return pending != null ? pending : toH(v); }
    var s = api.slider({ label: o.label || 'גובה המסלול', min: 0, max: 100, step: 0.01, value: toV(h), unit: 'ק"מ',
      format: function (v) { return K.fmt(pending != null ? pending : (Math.abs(toV(h) - v) < 0.006 ? h : toH(v))); },
      onInput: function (v) { h = cur(v); if (o.onInput) o.onInput(h); } });
    var me = { get h() { return h; }, set: function (x) { pending = x; h = x; s.set(toV(x)); pending = null; }, el: s.el };
    api.keeps(function () { return h; }, me.set); return me;
  };
  /* Advances a slider smoothly from an animation loop. rate is in slider steps per second; unit is the size of one step (default 1). */
  K.stepper = function (slider, rate, wrapAt, unit) {
    var acc = 0, u = unit || 1;
    return function (dt) {
      if (!dt) return slider.set(slider.value);      /* asked whether it moves, and given no time (rec.moves in engine/campus.js) */
      acc += dt * rate; if (acc < 1) return;
      var n = Math.floor(acc); acc -= n;
      var v = slider.value + n * u, lo = +slider.el.min, hi = wrapAt != null ? wrapAt : +slider.el.max;
      if (v > hi + 1e-9) v = lo;
      slider.set(Math.round(v / u) * u);
    };
  };

  /* ---- schematic coastline: Natural Earth 1:110m land (public domain), simplified to whole degrees. Flat [lon, lat, lon, lat, ...] rings. ---- */
  var LAND = [
    [107,77,114,76,109,74,127,74,131,71,132,72,140,71,139,72,140,73,170,69,171,69,170,70,176,70,180,69,180,65,177,65,179,62,174,62,170,60,164,60,162,58,163,58,162,55,157,51,156,57,164,63,160,61,159,62,157,61,154,60,155,59,142,59,135,55,140,54,141,52,138,46,128,40,129,37,129,35,126,34,127,37,125,38,125,40,121,39,122,41,118,39,119,37,122,37,119,35,122,32,122,28,116,23,111,21,110,20,109,22,106,20,109,13,109,12,105,9,105,10,100,13,99,9,103,6,104,1,101,3,100,6,98,8,99,11,97,17,94,16,94,18,91,23,87,21,80,16,80,10,78,8,74,16,73,21,70,21,66,25,57,26,56,27,55,26,52,28,50,30,48,30,52,24,54,24,56,26,57,24,60,22,55,17,43,13,43,17,35,28,35,30,34,28,32,30,37,22,37,19,43,12,45,10,51,12,51,11,48,4,39,-5,41,-15,35,-20,36,-24,33,-26,32,-29,26,-34,18,-34,12,-18,14,-11,12,-5,9,-1,9,4,9,5,6,4,4,6,-2,5,-9,5,-17,12,-18,15,-16,18,-17,22,-6,36,-2,35,10,37,11,37,10,34,19,30,22,33,29,31,34,31,36,37,28,37,26,39,34,42,38,41,42,42,37,45,39,47,35,46,36,45,34,44,32,45,33,46,31,47,28,43,29,41,23,40,24,38,22,36,19,40,20,42,13,46,13,44,18,40,17,40,16,38,15,40,9,44,3,43,-2,37,-5,36,-9,37,-9,43,-1,44,-1,46,-5,49,-2,49,-2,50,1,50,5,53,8,54,9,57,11,58,10,55,11,54,20,54,21,55,22,57,24,57,23,59,29,60,21,61,22,63,25,65,22,66,18,63,17,61,19,60,16,56,13,55,10,59,6,59,5,62,15,68,25,71,28,71,41,67,38,66,33,67,37,64,37,65,40,65,42,66,44,66,43,69,46,68,46,67,54,69,60,68,61,69,61,70,69,68,69,69,67,69,67,71,69,73,73,73,72,71,74,68,71,66,72,66,75,68,73,71,75,73,76,71,76,72,78,72,82,72,81,74,87,74,86,74,87,75,104,78,107,77],
    [-91,69,-91,68,-89,69,-87,67,-86,70,-83,70,-81,69,-81,68,-86,67,-93,62,-95,59,-92,57,-82,55,-82,53,-80,51,-79,53,-80,55,-77,57,-79,59,-77,60,-78,62,-74,62,-70,61,-69,59,-68,58,-65,60,-62,56,-57,55,-56,52,-60,50,-66,50,-71,47,-65,49,-64,46,-62,46,-61,47,-60,46,-65,44,-66,44,-64,45,-67,45,-71,43,-70,42,-76,39,-76,37,-76,39,-76,36,-81,31,-80,25,-84,30,-94,30,-97,28,-98,22,-96,19,-94,18,-92,19,-90,21,-87,22,-89,16,-83,15,-84,11,-81,9,-80,10,-77,9,-75,11,-72,12,-72,9,-70,12,-68,11,-62,11,-62,10,-57,6,-51,4,-50,0,-45,-2,-45,-3,-40,-3,-36,-5,-35,-7,-39,-13,-41,-22,-48,-25,-49,-29,-54,-34,-58,-34,-57,-37,-59,-39,-62,-39,-63,-41,-65,-41,-63,-43,-67,-46,-66,-48,-69,-51,-68,-52,-71,-54,-75,-52,-76,-49,-74,-47,-76,-47,-73,-42,-74,-43,-74,-37,-71,-32,-70,-20,-71,-17,-76,-15,-81,-6,-80,-3,-81,-1,-77,4,-78,8,-80,9,-81,7,-86,10,-87,13,-104,18,-105,20,-106,23,-115,32,-109,23,-112,25,-115,28,-114,29,-117,33,-121,35,-124,40,-125,48,-123,47,-123,49,-127,51,-134,58,-147,61,-152,59,-151,61,-158,56,-165,54,-158,58,-157,59,-162,59,-162,60,-166,62,-165,63,-161,64,-161,65,-165,64,-168,66,-162,66,-167,68,-157,71,-137,69,-128,70,-109,67,-108,69,-106,69,-101,68,-98,69,-96,67,-94,69,-96,70,-95,72,-91,69],
    [-59,-64,-62,-65,-62,-66,-66,-68,-62,-71,-61,-74,-71,-77,-77,-77,-74,-78,-78,-79,-58,-83,-29,-80,-30,-79,-36,-79,-36,-78,-18,-75,-16,-74,-15,-73,-7,-71,0,-72,8,-70,11,-71,13,-70,27,-70,34,-69,39,-70,55,-66,61,-68,69,-68,70,-69,68,-70,69,-71,68,-72,70,-72,74,-70,88,-66,96,-67,100,-67,103,-66,106,-67,114,-66,120,-67,135,-66,135,-65,137,-67,145,-67,149,-68,171,-72,164,-76,165,-78,167,-79,162,-79,160,-81,169,-84,180,-85,180,-90,-180,-90,-180,-85,-179,-84,-143,-85,-154,-84,-153,-82,-157,-81,-146,-80,-155,-79,-158,-77,-151,-77,-146,-76,-146,-75,-135,-74,-114,-74,-108,-75,-100,-75,-104,-73,-75,-74,-67,-72,-69,-70,-68,-67,-63,-65,-57,-64,-59,-64],
    [-27,84,-21,83,-32,82,-12,81,-20,80,-18,80,-20,79,-18,77,-22,77,-20,76,-21,75,-19,74,-24,73,-22,72,-25,72,-22,71,-26,71,-26,70,-22,70,-40,65,-43,63,-43,60,-48,61,-52,64,-54,67,-51,70,-55,70,-54,71,-51,71,-56,72,-55,73,-59,76,-69,76,-71,77,-67,77,-73,78,-66,79,-68,80,-63,82,-45,82,-47,83,-27,84],
    [144,-14,145,-15,146,-19,153,-26,153,-32,150,-37,146,-39,145,-38,144,-39,141,-38,138,-34,137,-35,138,-33,136,-35,134,-33,131,-31,118,-35,115,-34,116,-32,113,-26,114,-26,113,-24,114,-22,121,-20,126,-14,130,-15,132,-11,136,-12,136,-15,140,-18,143,-11,144,-14],
    [-87,73,-82,74,-81,72,-78,73,-72,72,-67,69,-69,69,-62,67,-64,65,-68,66,-65,63,-69,64,-66,62,-75,65,-78,64,-78,65,-74,65,-73,68,-79,70,-90,71,-89,73,-86,74,-87,73],
    [134,-1,135,-3,138,-2,145,-4,151,-11,148,-10,145,-8,143,-9,138,-8,139,-7,138,-5,133,-4,132,-3,134,-2,131,-1,134,-1],
    [141,37,140,35,136,33,135,35,131,34,132,33,130,31,129,33,133,35,136,36,137,37,139,38,140,41,141,41,141,37],
    [-3,59,-4,58,-2,58,-3,56,2,53,1,51,-5,50,-3,51,-5,52,-4,52,-5,53,-3,54,-6,57,-5,59,-3,59],
    [-68,83,-62,83,-77,79,-75,79,-81,76,-89,76,-88,77,-88,78,-85,78,-88,78,-85,79,-87,80,-82,80,-92,82,-68,83],
    [125,1,120,0,121,-1,123,-1,122,-2,123,-5,121,-5,121,-3,120,-6,119,-5,119,-3,120,1,125,1],
    [118,2,119,1,118,1,116,-4,110,-3,109,0,110,2,113,3,117,7,119,5,117,3,118,2],
    [-114,73,-110,73,-108,72,-108,73,-107,73,-101,70,-113,69,-117,70,-112,70,-119,72,-114,73],
    [50,-14,50,-16,47,-25,44,-25,43,-22,44,-16,48,-15,49,-12,50,-14],
    [-56,51,-57,50,-53,49,-53,47,-54,48,-55,47,-59,48,-55,52,-56,51],
    [-15,66,-14,65,-19,63,-23,64,-22,64,-24,65,-22,65,-24,66,-15,66],
    [175,-36,177,-38,179,-38,175,-42,174,-40,175,-37,173,-35,175,-36],
    [106,-6,103,-4,95,5,97,5,104,0,103,-1,106,-3,106,-6],
    [-175,67,-170,66,-173,65,-173,64,-179,66,-180,65,-180,69,-175,67],
    [-108,76,-106,75,-112,74,-114,75,-112,75,-118,75,-115,76,-108,76],
    [-68,-71,-69,-72,-71,-73,-75,-72,-72,-71,-70,-69,-68,-71],
    [-68,-54,-65,-55,-69,-55,-75,-53,-71,-54,-69,-53,-68,-54],
    [58,71,51,72,56,75,69,77,58,74,55,72,58,71],
    [173,-41,174,-41,173,-44,169,-47,167,-46,173,-41],
    [-120,71,-126,72,-124,74,-125,74,-116,73,-120,71],
    [-87,80,-86,79,-91,78,-97,80,-92,81,-87,80],
    [-45,-78,-43,-80,-54,-81,-49,-78,-45,-78],
    [-95,77,-80,75,-90,75,-97,77,-95,77],
    [18,80,22,79,16,77,10,80,18,80],
    [100,79,91,80,96,81,100,80,100,79]
    ];
  K.LAND = LAND;
  var COAST = [], GRAT = [], i, j;
  (function () {
    for (i = 0; i < LAND.length; i++) {
      var g = LAND[i], n = g.length / 2, seg = [];
      for (j = 0; j <= n; j++) {
        var a = (j % n) * 2, b = ((j + n - 1) % n) * 2;
        var seam = j > 0 && ((Math.abs(g[a]) >= 179.5 && Math.abs(g[b]) >= 179.5) || (g[a + 1] <= -89.5 && g[b + 1] <= -89.5));
        if (seam) { if (seg.length > 1) COAST.push(seg); seg = []; }
        seg.push([g[a + 1], g[a]]);
      }
      if (seg.length > 1) COAST.push(seg);
    }
    var la, lo, p;
    for (la = -60; la <= 60; la += 30) { p = []; for (lo = -180; lo <= 180; lo += 6) p.push([la, lo]); GRAT.push(p); }
    for (lo = -180; lo < 180; lo += 30) { p = []; for (la = -84; la <= 84; la += 6) p.push([la, lo]); GRAT.push(p); }
  })();

  /* ---- flat map: equirectangular (longitude and latitude as plain x and y), the whole world in a 2:1 rectangle ---- */
  K.map = function (ctx, x, y, w, h, C, o) {
    o = o || {};
    var M = { x: x, y: y, w: w, h: h }, r, k, g, v;
    M.X = function (lon) { return x + (lon + 180) / 360 * w; };
    M.Y = function (lat) { return y + (90 - lat) / 180 * h; };
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    var photo = window.Campus && Campus.earthMap && Campus.earthMap(ctx, x, y, w, h);      /* the photograph, in a lesson */
    if (!photo) { ctx.fillStyle = C.a + '10'; ctx.fillRect(x, y, w, h); }
    ctx.fillStyle = C.a + '2c'; ctx.strokeStyle = C.a + '6a'; ctx.lineWidth = 1; ctx.lineJoin = 'round';
    if (photo) ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    for (r = 0; r < LAND.length; r++) {
      g = LAND[r]; ctx.beginPath();
      for (k = 0; k < g.length; k += 2) { if (k) ctx.lineTo(M.X(g[k]), M.Y(g[k + 1])); else ctx.moveTo(M.X(g[k]), M.Y(g[k + 1])); }
      ctx.closePath(); if (!photo) ctx.fill(); ctx.stroke();
    }
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.beginPath();
    for (v = -150; v <= 150; v += 30) { ctx.moveTo(Math.round(M.X(v)) + 0.5, y); ctx.lineTo(Math.round(M.X(v)) + 0.5, y + h); }
    for (v = -60; v <= 60; v += 30) if (v) { ctx.moveTo(x, Math.round(M.Y(v)) + 0.5); ctx.lineTo(x + w, Math.round(M.Y(v)) + 0.5); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(x, Math.round(M.Y(0)) + 0.5); ctx.lineTo(x + w, Math.round(M.Y(0)) + 0.5); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.restore();
    if (!o.plain && w > 300) {
      for (v = -60; v <= 60; v += 30) if (!(o.under && o.under(x + 5, M.Y(v) - 8))) K.text(ctx, Math.abs(v) + '°', x + 5, M.Y(v) - 8, C.muted, '600 11px "Handjet", monospace', 'left');
    }
    /* A line through [lat, lon] points. Crossing the map's left or right edge continues on the other side. */
    M.track = function (pts, color, width, dash) {
      if (pts.length < 2) return;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(M.X(pts[0][1]), M.Y(pts[0][0]));
      for (var q = 1; q < pts.length; q++) {
        var A = pts[q - 1], B = pts[q], d = B[1] - A[1];
        if (d > 180) d -= 360; else if (d < -180) d += 360;
        if (Math.abs(d) > 100) { ctx.moveTo(M.X(B[1]), M.Y(B[0])); continue; }                 // a jump across a pole: do not connect
        var end = A[1] + d;
        if (end > 180 || end < -180) {                                                         // crosses the edge of the map
          var edge = end > 180 ? 180 : -180, f = (edge - A[1]) / d, latE = A[0] + (B[0] - A[0]) * f;
          ctx.lineTo(M.X(edge), M.Y(latE)); ctx.moveTo(M.X(-edge), M.Y(latE));
        }
        ctx.lineTo(M.X(B[1]), M.Y(B[0]));
      }
      ctx.stroke(); ctx.restore();
    };
    /* A circle on the globe (all points within Earth central angle lam of lat0, lon0), as it appears on the flat map. */
    M.cap = function (lat0, lon0, lam, fill, stroke, lw, dash) {
      var s0 = Math.sin(lat0 * D2R), c0 = Math.cos(lat0 * D2R), cl = Math.cos(lam), row, la, c, d, a, b;
      if (fill) {
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = fill;
        for (row = 0; row < h; row += 2) {
          la = (90 - (row + 1) / h * 180) * D2R;
          c = (cl - Math.sin(la) * s0) / (Math.cos(la) * c0 + 1e-9);
          if (c >= 1) continue;
          if (c <= -1) { ctx.fillRect(x, y + row, w, 2); continue; }
          d = Math.acos(c) * R2D; a = lon0 - d; b = lon0 + d;
          if (a < -180) { ctx.fillRect(M.X(a + 360), y + row, x + w - M.X(a + 360), 2); a = -180; }
          if (b > 180) { ctx.fillRect(x, y + row, M.X(b - 360) - x, 2); b = 180; }
          ctx.fillRect(M.X(a), y + row, M.X(b) - M.X(a), 2);
        }
        ctx.restore();
      }
      if (stroke) {
        var pts = [], th, lat;
        for (th = 0; th <= 360; th += 3) {
          lat = Math.asin(K.clamp(s0 * cl + c0 * Math.sin(lam) * Math.cos(th * D2R), -1, 1));
          pts.push([lat * R2D, K.wrap(lon0 + Math.atan2(Math.sin(th * D2R) * Math.sin(lam) * c0, cl - s0 * Math.sin(lat)) * R2D)]);
        }
        M.track(pts, stroke, lw || 2, dash);
      }
    };
    M.dot = function (lat, lon, r, color) { K.dot(ctx, M.X(lon), M.Y(lat), r, color); };
    return M;
  };

  /* ---- globe: orthographic view of the sphere, centred on v.lat0, v.lon0 (degrees) ---- */
  K.globe = function (ctx, cx, cy, R, C, v, o) {
    o = o || {};
    var la0 = (v.lat0 || 0) * D2R, s0 = Math.sin(la0), c0 = Math.cos(la0), lon0 = v.lon0 || 0;
    var G = { cx: cx, cy: cy, R: R };
    /* rho is the distance from Earth's centre in Earth radii (1 = on the surface). hid = behind the planet. */
    G.P = function (lat, lon, rho) {
      var la = lat * D2R, dl = (lon - lon0) * D2R, cl = Math.cos(la), sl = Math.sin(la), k = rho || 1;
      var X = cl * Math.sin(dl) * k, Y = (c0 * sl - s0 * cl * Math.cos(dl)) * k, Z = (s0 * sl + c0 * cl * Math.cos(dl)) * k;
      return { x: cx + R * X, y: cy - R * Y, z: Z, hid: Z < 0 && X * X + Y * Y < 1 };
    };
    /* Draws a line through [lat, lon] points. q: { rho, dash, back } where back is the colour for the far side (omit to skip it). */
    G.path = function (pts, color, width, q) {
      q = q || {};
      var rho = q.rho || 1, P = [], n, pen, pass, a, b, front;
      for (n = 0; n < pts.length; n++) P.push(G.P(pts[n][0], pts[n][1], rho));
      for (pass = 0; pass < 2; pass++) {
        if (pass === 0 && !q.back) continue;
        ctx.save(); ctx.strokeStyle = pass ? color : q.back; ctx.lineWidth = width || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        if (q.dash) ctx.setLineDash(q.dash);
        ctx.beginPath(); pen = false;
        for (n = 1; n < P.length; n++) {
          a = P[n - 1]; b = P[n]; front = a.z >= 0 && b.z >= 0;
          if ((pass ? front : (!front && !a.hid && !b.hid))) { if (!pen) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); pen = true; } else pen = false;
        }
        ctx.stroke(); ctx.restore();
      }
    };
    if (!o.bare) {
      var photo = K.earthDisc(ctx, cx, cy, R, C, { lat0: v.lat0 || 0, lon0: lon0 });
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      var n;
      for (n = 0; n < GRAT.length; n++) G.path(GRAT[n], 'rgba(255,255,255,0.10)', 1);
      if (!photo) for (n = 0; n < COAST.length; n++) G.path(COAST[n], 'rgba(255,255,255,0.42)', 1.2);
      ctx.restore();
    }
    return G;
  };

  /* The same figures in 3D (window.ApolloView switch on): the map goes away and the globe fills the canvas, ready to be turned. */
  K.duoV = function (cv, V) {
    if (!V || !V.is3d) return K.duo(cv);
    return { full: true, mx: 0, my: 0, mw: 0, mh: 0, gx: cv.w / 2, gy: cv.h / 2, gr: Math.max(20, Math.min(cv.w, cv.h) / 2 - 6) };
  };
  /* Layout shared by the "globe beside flat map" figures: globe on the left, 2:1 map on the right.
     On a phone the two do not fit side by side (the globe would be a button and the map a stamp), so the figure asks for a
     tall canvas (K.duoAspect) and the layout stacks: the globe on top, the map under it across the whole width (stack: true). */
  K.duoAspect = function () { return !Campus.flat() && (window.innerWidth || 1000) < 560 ? 1.04 : 0.42; };
  K.duo = function (cv) {
    var w = cv.w, h = cv.h, mw, mh, my, left;
    if (h > w * 0.8) {
      mw = w - 4; mh = mw / 2; my = h - mh - 4;
      var gr = Math.max(20, Math.min(w / 2 - 16, (my - 48) / 2));
      return { stack: true, mx: 2, my: my, mw: mw, mh: mh, gx: w / 2, gy: 22 + gr, gr: gr };
    }
    mw = Math.min(w * 0.68, (h - 12) * 2); mh = mw / 2; left = w - mw - 6;
    /* a low place (a phone): the 2D/3D switch takes the corner above the globe, so the globe moves down and its name stands under it */
    if (cv.low) { var r = Math.max(20, Math.min(left / 2 - 12, (h - 84) / 2)); return { low: true, mx: left, my: (h - mh) / 2, mw: mw, mh: mh, gx: left / 2, gy: h - 26 - r, gr: r }; }
    /* title: the row of the two names. The switch takes the corner here as well, so where the map leaves room for it the names stand lower than the switch does */
    my = (h - mh) / 2;
    return { mx: left, my: my, mw: mw, mh: mh, title: Math.max(my / 2 + 1, Math.min(my - 20, 46 * cv.z)), gx: left / 2, gy: h / 2, gr: Math.max(20, Math.min(left / 2 - 12, h / 2 - 10)) };
  };
  /* Titles of the two halves. Side by side: centred above each half. Stacked (a phone): each in its own right corner. */
  K.duoTitles = function (ctx, d, C, globe, map) {
    if (d.full) return;
    if (d.stack) {
      K.text(ctx, globe, d.mx + d.mw - 4, 13, C.muted, K.F.sm, 'right', true);
      K.text(ctx, map, d.mx + d.mw - 4, d.my - 11, C.muted, K.F.sm, 'right', true);
      return;
    }
    if (d.my < 20) return;
    K.text(ctx, globe, d.gx, d.low ? d.gy + d.gr + 14 : d.title, C.muted, K.F.sm, 'center', true);
    K.text(ctx, map, d.mx + d.mw / 2, d.low ? d.my / 2 + 1 : d.title, C.muted, K.F.sm, 'center', true);
  };
})();
