/* Chapter 12 videos (image processing and compression): what they share, over core.js, ch01_kit.js, hq.js and space3d.js, in this order; no other chapter's kit is needed.
   Copy ch12_opening.html for a new page. The end of the page's script must be:
     const VIDEO = makeVideo({ init() { G3.init(); FX12.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }, scenes(t) { .. } });
     VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS12)]); }; window.VIDEO = VIDEO;

   WHAT HOLDS EVERYWHERE
   - Nothing about a picture is drawn by eye. Every picture is an object {key, w, h, g: greys 0..255, R, G, B (or null)}; every new picture is computed from the numbers of another one with the chapter's own code (K12), once, and kept. A
     histogram, an error, a ratio, a block on the screen is counted from the picture that stands beside it. The same key always gives the same picture, so everything is a function of t only.
   - Work on a picture about as large as it is shown (640 x 360 for the whole frame is right for filters and JPEG); never filter a 1280-wide picture inside a frame that changes a parameter with t (every new value is a new picture: use
     a wipe, split12, scan12, or 3 to 6 fixed steps). First use costs 0.1 to 1.3 s, then a frame costs 10 to 100 ms.
   - Pictures of the ground, graphs, histograms, rows of pixels, bits and the scale of greys are never mirrored; before is left and after is right in both languages. The chain, cards and lists follow reading order (chain12 does it by itself).
   - The ground pictures city*, stadium, fields are AERIAL PHOTOGRAPHS with 30 cm pixels (fields: 2.5 m as stored): never call them satellite pictures on screen or let a word suggest it. port alone is a satellite picture (Landsat). 'land' and 'sim'
     are the chapter's drawn landscape: say 'synthetic image'. raw12 (stripes, dead columns), hazy12, noise12 are faults put on a real picture: say 'illustration' where it could be taken for a measurement.
   - Colours: the original numbers C.a, stretched or changed for the eye C.b, kept exactly C.c, lost and error C.d, noise and near infrared C.e, the satellite's bits, memory and link C.flare, look here and the result C.star. Topics: LINK12[k].col.

   NUMBERS AND MODELS: K12 (copied from the chapter's simulations, so the video and the page give the same number)
     Sentinel-2: S2_RAW 1.3e9 bit/s made, S2_COMP 450e6 after its own compression, S2_DOWN 560e6 bit/s to the ground, S2_MEM 2.4e12 bit, S2_IMG 17 minutes of imaging in an orbit (mean), S2_ORBIT 101 minutes
     rng(seed) -> () => 0..1;  gauss(r);  CLS, BANDS;  scene() the landscape 160 x 120 {grey, bands, cls, houses, parcel(x, y), ..};  variant('dark' | 'bright' | 'hazy' | 'gloom') greys;  trueColor(), toByte(r), dn8, classKey
     hist(greys) 256 counts;  distinct(greys);  rmse(a, b);  entropy(counts) bits a pixel;  hmax(counts);  at(g, w, h, x, y)
     stretch(lo, hi) -> f(v);  equalize(counts) -> {T: 256 new values, ..};  addNoise(g, 'gauss' | 'sp', amount, seed);  meanFilter, medianFilter(g, w, h, size);  sharpen(g, w, h, k).b;  soft();  coarse(p, w, h, f);  qv(v, bits)
     dct8, idct8 (64 values), ZZ the zigzag, QT, qtable(q), block(g, w, bx, by) 64 values less 128, blockBits;  jpeg(g, w, h, q) -> {img, ratio, err, zeros, bpp}
     rowOf('image' | 'map', y, x0, n) a row of the chapter's picture;  rle(row) -> [{v, n}, ..];  lz77(row);  diffs(g, w);  classMeans;  WIN, ROW {rle 22, lz 17, x0 98, n 36} the places the chapter's page uses;  SIGMA 20, SALT 0.10, SEED 77

   PICTURES
     src12(name, {x, y, w, h, nx, ny})           real pixels of a file: 'city15' (15 km), 'city4', 'city1', 'city0' (240 m, 800 x 450; the white car, 4.5 m, in the middle), 'stadium' (360 m), 'fields' (3.2 km), 'nir' (the same fields in near
                                                 infrared), 'port' (40 km, Landsat); or 'land' (the chapter's landscape in fine detail, 1280 x 960) and 'sim' (the same, 160 x 120, the picture of the page). x, y, w, h: a part, px of the file; nx, ny: its size as a picture.
                                                 M12[name] = metres for one pixel of the file
     in 'land'                                   zoom12 at n 16: water about 50 at (366, 659), road about 100 at (366, 676), concrete roof 232 to 243 at (880, 144). The village is x 780..1228, y 92..460
     hazy12(a), dark12(a), bright12(a)           the chapter's three bad pictures;   stretch12(a, lo, hi), equal12(a)   repaired;   map12(a, name, f), mapRGB12(a, name, f)   any value -> value
     noise12(a, 'gauss' | 'sp', amount, seed)    grain (levels) or lost pixels (share);   mean12(a, size), median12(a, size), sharpen12(a, k), edges12(a, k), bits12(a, bits)
     raw12(a), fix12(a), fill12(a)               what a line camera gives: every column has its own gain and offset, some are dead; the gains divided out; the dead columns filled from their neighbours. det12(w) -> {gain, off, dead}
     coarse12(a, f), pan12(a, f)                 colour f times coarser; pan-sharpened with the sharp grey band
     jpeg12(a, q), jpegAt12(a, ratio)            compressed for real and rebuilt: the picture, with .ratio, .err (root mean square, levels), .zeros;   diff12(a, b, gain) the error, grey = none
     band12(b), rgb12(r, g, b)                   the landscape in band 0 blue, 1 green, 2 red, 3 near infrared; any three on the lamps (3, 2, 1 = false colour);   greyOf12(a);   tint12(a, col) greys as shades of one colour
     hist12of(a) its counts;   cv12(a, 'grey')   the picture on a canvas;   op12(key, a, fn(a) -> greys) a new operation of your own
     show12(a, x, y, w, h, {grey, r, sx, sy, sw, sh, soft, a, edge, lw, clip: [u0, u1], shadow})      draws it (or its part sx, sy, sw, sh)

   LOOKING AT THE NUMBERS
     zoom12(a, {cx, cy, n, x, y, w, h, grey, grid, num, r, fmt, big}) -> P(i, j) {x, y, s}     n pixels across the box; squares, grid and numbers come by themselves as n falls (numbers from about n 28 on the full frame). One zoom = change n smoothly
     city12(m, {cx, cy, grey, ..})               the real city in one zoom, m metres across, 15,000 down to 3; under 150 m the true 30 cm pixels, then returns P
     mark12(P, i, j, ni, nj, col, p, lw)         a frame round pixels;   cells12(x, y, s, values, per row, {num, p, col(i), dim(i), size, blank, sign})   numbered cells of your own
     ramp12(x, y, w, h, [[value, name, col, p]], {ends, size, bits}) -> X(v)     the scale of greys, 0 to 255, with marks
     hist12(a, x, y, w, h, {p, col, lit: [lo, hi, col], f, u, ramp, max, bg, ends}) -> {X, Y, max}     the histogram; f and u move every bar from v to f(v), so that the picture (stretch12) and its bars change alike
     graph12(x, y, s, f, {p, col, a, b, v, q})   old value to new value;   profile12(x, y, w, h, [[picture, col, width]], {row, x0, x1, p, min, max, step, clip})   the values along a row of pixels
     scan12(a, b, x, x2, y, s, sx, sy, nx, ny, u, {num, k, col, hide}) -> {i, j, vals, out}     the window slides over the numbers of a and writes b;   sort12(vals, x, y, s, x2, y2, u, {noise, s2})   nine values in order, the median
     split12(a, b, x, y, w, h, u, {grey, l, r, ..})   b uncovers a from the left up to u, a gold line between them;   skew12(a, x, y, w, h, u)   crooked lines put straight (geometry)

   COLOUR, CODES, BLOCKS
     stack12(pictures, x, y, {w, h, gap, tilt, p, col(i), a(i)}) -> C(i)      bands as slices one behind the other;   S2B12 the 13 bands of Sentinel-2 [centre nm, width nm, seen by the eye], S2COL12 their colours
     lamps12(x, y, s, r, g, b, {num, sum})       one pixel of a screen: three lamps and the colour they give
     row12(x, y, s, values, {num, runs, p, rp, head, tint(i)}), back12(x, y, s, from, d, len, p, col)      a row of pixels with its runs; an LZ77 pointer over it;   bits12row(x, y, s, v, n, {col, p})   a number in bits
     ruler12(x, y, w, [[ratio, name, col, p, under]], {band, bp})      compression ratios 1 to 20
     dct12(x, y, s, {p, a(k), lit(k)})           the 64 patterns;   block12(a, bx, by, q) -> {src, F, T, Q, out, zeros} one block;   upto12(a, bx, by, n) built from its first n patterns;   blocks12(x, y, w, h, nx, p, col) the net of blocks

   BITS ON THEIR WAY
     stream12(path(u), len, {t, sp, gap, size, col, p, a, from, vals})     zeros and ones (or the numbers vals) along a path;   lineP12(x0, y0, x1, y1) a straight path
     pipe12(x0, y0, x1, y1, w, {open, t, col, sp, p})    the link as a glass pipe;   memory12(x, y, w, h, nx, ny, n, {sent, lost, edge}) -> at(i)    the memory, full of real pictures;   thumb12(i) one of them;   bar12(x, y, w, h, u, col)
     budget12(ratio, link minutes, imaging minutes) -> {raw, comp, down, need, needRaw}     one orbit in gigabits (raw 1,326; 10 minutes of contact take down 336)

   THINGS
     dish12(x, y, s, angle, col), eye12(x, y, r, look), calc12(x, y, s, str, col), file12(x, y, w, h, col, str), sat12(key, x, y, s, {cam, ..}) the 3-D satellite as a picture (cheap; one G3.earth and one G3.sat a frame is the limit)
     strip12(u, {lat, lon, hdg, from, ref, cam, look, fov, p, sat, size, view, sun}) -> {P, sat, L, R, at(u, side)}    Sentinel-2 at 786 km over its 290 km strip, both to scale over the real Earth (the satellite itself is larger: 'not to scale')

   THE CHAIN     LINK12[k] {q: the topic's question, s: short name, col};  link12(k, x, y, r, {t, on, glow}) the round sign of topic k + 1;  chain12(y, x0, x1, {p, on(k), r, t, num}) -> X(k)

   GENERAL       ltr(s);  layer12(key, fn, w, h) -> {cv, r};  once12(key, fn) computed once;  count12(s, full, x, y, size, col, align) a running number that does not jump;  note12(s, x, y, align) the small 26 px note;  pill12(s, x, y, col, {size, max, al, fill, ink});
                 mag12(fx, fy, fr, cx, cy, r, fn, col) a magnifier;  brace12(x1, y1, x2, y2, p, col, {w, tick});  plot12({x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog}) -> {X, Y, XI, frame, curve, tick} */
'use strict';
const ltr = (s) => '\u2066' + s + '\u2069';
Object.assign(DICT, {
  'not to scale': 'לא בקנה מידה', 'illustration': 'איור להמחשה', 'synthetic image': 'תמונה סינתטית', 'aerial photograph, 30 cm pixels': 'צילום מהאוויר, פיקסל של 30 ס״מ', 'aerial photograph': 'צילום מהאוויר', 'satellite picture (Landsat)': 'תמונת לוויין (Landsat)',
  'How does an image become a table of numbers?': 'איך תמונה הופכת לטבלה של מספרים?', 'How do you see detail when every pixel is nearly the same shade?': 'איך רואים פרטים כשכל הפיקסלים כמעט באותו גוון?', 'How do you clean noise without erasing detail?': 'איך מנקים רעש בלי למחוק את הפרטים?',
  'How do you shrink a file and get it back exactly?': 'איך מקטינים קובץ ומחזירים אותו בדיוק?', 'What do you give up to shrink it tenfold, and who decides?': 'על מה מוותרים כדי להקטין פי עשרה, ומי מחליט?',
  'numbers': 'מספרים', 'contrast': 'ניגודיות', 'noise': 'רעש', 'exact': 'בדיוק', 'lossy': 'עם אובדן',
  'pixel': 'פיקסל', 'pixels': 'פיקסלים', 'band': 'ערוץ', 'bands': 'ערוצים', 'bit': 'ביט', 'bits': 'ביטים', 'histogram': 'היסטוגרמה', 'red': 'אדום', 'green': 'ירוק', 'blue': 'כחול', 'near infrared': 'אינפרה-אדום קרוב', 'true color': 'צבע אמיתי', 'false color': 'צבע כוזב',
  'black': 'שחור', 'white': 'לבן', 'original': 'המקור', 'stretched': 'אחרי מתיחה', 'before': 'לפני', 'after': 'אחרי', 'raw': 'גולמי', 'corrected': 'מתוקן', 'noisy': 'רועש', 'mean': 'ממוצע', 'median': 'חציון', 'sharpened': 'מחודד', 'window': 'חלון', 'error': 'שגיאה', 'block': 'בלוק',
  'dead pixels': 'פיקסלים מתים', 'stripes': 'פסים', 'geometry': 'גאומטריה', 'lossless': 'ללא אובדן', 'compressed': 'אחרי דחיסה', 'rebuilt': 'אחרי שחזור', 'ratio': 'יחס דחיסה', 'memory': 'זיכרון', 'contact': 'קשר', 'downlink': 'הורדה לקרקע', 'water': 'מים', 'road': 'כביש', 'roof': 'גג', 'field': 'שדה', 'forest': 'יער', 'soil': 'אדמה'
});
/* ------------------------------------------------------------------ K12: the chapter's numbers and image arithmetic, copied from sims/00-shared.js and sims/topic-01..05.js (same seeds, same order of calls) */
const K12 = (() => {
  var H = {}, K = { clamp: function (x, a, b) { return Math.max(a, Math.min(b, x)); } }, PI = Math.PI;
  /* ---- constants ---- */
  H.W = 160; H.H = 120;            // pixels of the test image (small, so every filter runs in a few milliseconds on a phone)
  H.N = H.W * H.H;
  H.S2_RAW = 1.3e9;                // bit/s, Sentinel-2 MSI before on-board compression [f6]
  H.S2_COMP = 450e6;               // bit/s, after compression [f6]
  H.S2_DOWN = 560e6;               // bit/s, X-band downlink [f8]
  H.S2_MEM = 2.4e12;               // bit, mass memory [f9]
  H.S2_IMG = 17;                   // min, average imaging time per orbit (maximum about 32) [f10]
  H.S2_ORBIT = 101;                // min, orbital period [f12]

  /* ---- random numbers with a seed, so a picture does not jump on every redraw ---- */
  H.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {                                     // mulberry32: uniform in [0, 1)
      a = (a + 0x6D2B79F5) >>> 0; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  H.gauss = function (r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * v); };

  /* ---- the landscape ----
     Surface classes and a typical reflectance in four bands (blue, green, red, near infrared), as fractions.
     Rough textbook values, in the same spirit as chapter 8 (healthy leaves: red about 5%, near infrared about 45%). */
  var CLS = H.CLS = {
    water:  { r: [0.06, 0.05, 0.03, 0.01] },
    crop:   { r: [0.04, 0.08, 0.05, 0.45] },
    dry:    { r: [0.07, 0.10, 0.13, 0.28] },
    soil:   { r: [0.10, 0.14, 0.19, 0.25] },
    forest: { r: [0.03, 0.05, 0.03, 0.30] },
    road:   { r: [0.08, 0.09, 0.10, 0.12] },
    roof:   { r: [0.25, 0.27, 0.28, 0.30] },
    tile:   { r: [0.10, 0.12, 0.25, 0.30] },
    shadow: { r: [0.02, 0.02, 0.02, 0.04] },
    sand:   { r: [0.12, 0.14, 0.16, 0.22] },
    garden: { r: [0.05, 0.09, 0.06, 0.38] }
  };
  var KEYS = Object.keys(CLS);
  H.BANDS = [{ id: 'B' }, { id: 'G' }, { id: 'R' }, { id: 'N' }];

  /* Smooth value noise on a coarse grid, bilinear, for textures inside fields and the wood. */
  function valueNoise(seed, cell) {
    var r = H.rng(seed), gw = Math.ceil(H.W / cell) + 2, gh = Math.ceil(H.H / cell) + 2, g = new Float32Array(gw * gh), k;
    for (k = 0; k < g.length; k++) g[k] = r() * 2 - 1;
    return function (x, y) {
      var fx = x / cell, fy = y / cell, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      var a = g[j * gw + i], b = g[j * gw + i + 1], c = g[(j + 1) * gw + i], d = g[(j + 1) * gw + i + 1];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }

  var scene = null;
  H.scene = function () {
    if (scene) return scene;
    var W = H.W, Hh = H.H, n = H.N, cls = new Uint8Array(n), tex = new Float32Array(n), r = H.rng(12), x, y, k;
    var n1 = valueNoise(5, 9), n2 = valueNoise(9, 4), n3 = valueNoise(21, 14);
    /* fields: a grid of parcels, turned by 8 degrees, each with its own crop; some have plough lines */
    var ang = 8 * PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), PW = 27, PH = 22, crops = {}, rows = {}, gains = {}, houses = [];
    var pick = ['crop', 'dry', 'soil', 'crop', 'dry', 'crop', 'soil', 'crop'];
    function parcel(x, y) {
      var u = x * ca + y * sa + 7, v = -x * sa + y * ca + 31, i = Math.floor(u / PW), j = Math.floor(v / PH), key = i + ',' + j;
      if (!(key in crops)) { crops[key] = pick[Math.floor(r() * pick.length)]; rows[key] = r() < 0.5; gains[key] = 0.16 * (r() - 0.5); }
      var du = u - i * PW, dv = v - j * PH, edge = du < 1 || dv < 1;
      return { c: crops[key], rows: rows[key], u: u, edge: edge, gain: gains[key] };   // gain: each parcel a little brighter or darker (soil, moisture, growth)
    }
    for (y = 0; y < Hh; y++) for (x = 0; x < W; x++) {
      k = y * W + x;
      var p = parcel(x, y), c = p.edge ? 'dry' : p.c, t = 0.05 * n1(x, y) + 0.03 * n2(x, y) + (p.edge ? 0 : p.gain);
      if (p.rows && !p.edge && (c === 'crop' || c === 'soil')) t += (Math.floor(p.u) % 3 === 0 ? -0.09 : 0.02);
      /* the wood, lower right: a blob with a ragged edge */
      var fb = Math.hypot((x - 138) / 30, (y - 104) / 22) + 0.25 * n3(x, y);
      if (fb < 1) { c = 'forest'; t = 0.18 * n2(x, y) + 0.08 * n1(x, y); }
      cls[k] = KEYS.indexOf(c); tex[k] = t;
    }
    /* the river: from the top edge to the bottom, meandering, with sand banks */
    for (y = 0; y < Hh; y++) {
      var xc = 34 + 11 * Math.sin(y / 15) + 0.22 * y, hw = 2.6 + 0.8 * Math.sin(y / 9 + 1);
      for (x = Math.floor(xc - hw - 2); x <= Math.ceil(xc + hw + 2); x++) {
        if (x < 0 || x >= W) continue; k = y * W + x;
        var d = Math.abs(x - xc);
        if (d <= hw) { cls[k] = KEYS.indexOf('water'); tex[k] = 0.04 * n2(x, y); }
        else if (d <= hw + 1.3) { cls[k] = KEYS.indexOf('sand'); tex[k] = 0.04 * n2(x, y); }
      }
    }
    /* the main road: a straight line across, two pixels wide; it crosses the river on a bridge */
    for (x = 0; x < W; x++) {
      var yc = 92 - 0.17 * x;
      for (y = Math.floor(yc - 1); y <= Math.ceil(yc + 1); y++) {
        if (y < 0 || y >= Hh) continue; k = y * W + x;
        if (Math.abs(y - yc) <= 1.05) { cls[k] = KEYS.indexOf('road'); tex[k] = 0.02 * n2(x, y); }
      }
    }
    /* the village, upper right: streets, houses with concrete or tiled roofs, shadows to the lower right, gardens */
    var vx0 = 98, vx1 = 154, vy0 = 12, vy1 = 58;
    for (y = vy0; y < vy1; y++) for (x = vx0; x < vx1; x++) { k = y * W + x; cls[k] = KEYS.indexOf('garden'); tex[k] = 0.06 * n2(x, y); }
    for (y = vy0; y < vy1; y++) for (x = vx0; x < vx1; x++) {
      k = y * W + x;
      if ((x - vx0) % 14 < 2 || (y - vy0) % 12 < 2) { cls[k] = KEYS.indexOf('road'); tex[k] = 0.02 * n2(x, y); }
    }
    for (var by = vy0 + 3; by < vy1 - 4; by += 12) for (var bx = vx0 + 3; bx < vx1 - 4; bx += 14) {
      for (var h = 0; h < 2; h++) {
        var hx = bx + h * 6 + Math.floor(r() * 2), hy = by + Math.floor(r() * 3), hw2 = 4 + Math.floor(r() * 2), hh = 3 + Math.floor(r() * 3);
        var roof = r() < 0.55 ? 'roof' : 'tile'; houses.push([hx, hy, hw2, hh, roof]);
        for (y = hy; y < hy + hh + 1; y++) for (x = hx; x < hx + hw2 + 1; x++) {
          if (x >= vx1 || y >= vy1) continue; k = y * W + x;
          var inside = x < hx + hw2 && y < hy + hh;
          if (inside) { cls[k] = KEYS.indexOf(roof); tex[k] = 0.02 * n2(x, y); }
          else if (cls[k] !== KEYS.indexOf('road')) { cls[k] = KEYS.indexOf('shadow'); tex[k] = 0; }
        }
      }
    }
    /* a farm track from the village down to the road, one pixel wide */
    for (y = vy1; y < 80; y++) { x = 126 + Math.round(2 * Math.sin(y / 6)); k = y * W + x; if (cls[k] !== KEYS.indexOf('forest')) { cls[k] = KEYS.indexOf('soil'); tex[k] = 0.1; } }
    /* reflectance in four bands, with a little sensor noise */
    var bands = [0, 1, 2, 3].map(function () { return new Float32Array(n); });
    for (k = 0; k < n; k++) {
      var rr = CLS[KEYS[cls[k]]].r, g = 1 + tex[k];
      for (var b = 0; b < 4; b++) bands[b][k] = Math.max(0.003, rr[b] * g * (1 + 0.025 * H.gauss(r)));
    }
    /* the grey image: a visible-light panchromatic band (mean of green and red), on a gentle curve to 0..255 */
    var grey = new Uint8Array(n);
    for (k = 0; k < n; k++) grey[k] = H.toByte(0.5 * (bands[1][k] + bands[2][k]));
    scene = { cls: cls, bands: bands, grey: grey, parcel: parcel, houses: houses, noise: valueNoise };
    return scene;
  };
  /* Reflectance to a display byte: 30% reflectance is full white, with a mild curve that lifts the dark end. */
  H.toByte = function (refl) { return Math.round(255 * Math.pow(K.clamp(refl / 0.30, 0, 1), 0.8)); };
  /* Reflectance to an 8-bit measured value, linear, saturating at 50% (what the readouts call "the value in the band"). */
  H.dn8 = function (refl) { return Math.round(255 * K.clamp(refl / 0.5, 0, 1)); };
  H.classKey = function (k) { return KEYS[H.scene().cls[k]]; };

  /* Versions of the grey image, for the histogram topic. */
  var variants = {};
  H.variant = function (name) {
    if (variants[name]) return variants[name];
    var g = H.scene().grey, out = new Uint8Array(H.N), k, v;
    for (k = 0; k < H.N; k++) {
      v = g[k];
      if (name === 'dark') v = 6 + v * 0.30;                       // under-exposed: everything squeezed to the left
      else if (name === 'bright') v = 255 - (255 - v) * 0.32;      // over-exposed
      else if (name === 'hazy') v = 98 + v * 0.27;                 // haze: an offset from scattered light and a loss of contrast
      else if (name === 'gloom') v = 255 * Math.pow(v / 255, 2.2) + 2;   // a dark scene with a bright village: a long tail to the right
      out[k] = K.clamp(Math.round(v), 0, 255);
    }
    return (variants[name] = out);
  };

  /* True colour of the landscape as three byte arrays (cached). */
  var tc = null;
  H.trueColor = function () {
    if (tc) return tc;
    var S = H.scene(), R = new Uint8Array(H.N), G = new Uint8Array(H.N), B = new Uint8Array(H.N), k;
    for (k = 0; k < H.N; k++) { R[k] = H.toByte(S.bands[2][k]); G[k] = H.toByte(S.bands[1][k]); B[k] = H.toByte(S.bands[0][k]); }
    return (tc = { R: R, G: G, B: B });
  };
  /* ---- statistics ---- */
  H.hist = function (a) { var h = new Uint32Array(256), k; for (k = 0; k < a.length; k++) h[a[k]]++; return h; };
  H.distinct = function (a) { var h = H.hist(a), n = 0, k; for (k = 0; k < 256; k++) if (h[k]) n++; return n; };
  H.rmse = function (a, b) { var s = 0, k, d; for (k = 0; k < a.length; k++) { d = a[k] - b[k]; s += d * d; } return Math.sqrt(s / a.length); };
  /* First-order entropy in bits per symbol of an array of integers in [lo, hi]. [f34] */
  H.entropy = function (a, lo, hi) {
    var n = hi - lo + 1, c = new Uint32Array(n), k, e = 0, p;
    for (k = 0; k < a.length; k++) c[a[k] - lo]++;
    for (k = 0; k < n; k++) if (c[k]) { p = c[k] / a.length; e -= p * Math.log(p) / Math.LN2; }
    return e;
  };

  /* ---- noise and filters ---- */
  /* Gaussian noise of spread sigma (grey levels), or salt and pepper on a fraction p of the pixels. Seeded. */
  H.addNoise = function (a, type, amount, seed) {
    var r = H.rng(seed || 77), out = new Uint8Array(a.length), k, v;
    for (k = 0; k < a.length; k++) {
      v = a[k];
      if (type === 'gauss') v = v + amount * H.gauss(r);
      else { var u = r(); if (u < amount / 2) v = 0; else if (u < amount) v = 255; }
      out[k] = K.clamp(Math.round(v), 0, 255);
    }
    return out;
  };
  /* Value at (x, y), with the nearest pixel inside the image used beyond the edge. */
  function at(a, w, h, x, y) { return a[K.clamp(y, 0, h - 1) * w + K.clamp(x, 0, w - 1)]; }
  H.at = at;
  /* Mean (box) filter of size s x s (s odd). [f31] */
  H.meanFilter = function (a, w, h, s) {
    var out = new Uint8Array(w * h), r = (s - 1) / 2, x, y, i, j, sum;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      sum = 0; for (j = -r; j <= r; j++) for (i = -r; i <= r; i++) sum += at(a, w, h, x + i, y + j);
      out[y * w + x] = Math.round(sum / (s * s));
    }
    return out;
  };
  /* Median filter of size s x s: sort the window, take the middle. [f30] */
  H.medianFilter = function (a, w, h, s) {
    var out = new Uint8Array(w * h), r = (s - 1) / 2, buf = new Uint8Array(s * s), x, y, i, j, m;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      m = 0; for (j = -r; j <= r; j++) for (i = -r; i <= r; i++) buf[m++] = at(a, w, h, x + i, y + j);
      buf.sort(); out[y * w + x] = buf[(s * s - 1) / 2];
    }
    return out;
  };
  /* Unsharp masking: g = f + k (f - blur(f)), blur = 3 x 3 mean. [f32] Returns floats (not clipped) and bytes. */
  H.sharpen = function (a, w, h, k) {
    var b = H.meanFilter(a, w, h, 3), f = new Float32Array(w * h), out = new Uint8Array(w * h), i;
    for (i = 0; i < w * h; i++) { f[i] = a[i] + k * (a[i] - b[i]); out[i] = K.clamp(Math.round(f[i]), 0, 255); }
    return { f: f, b: out };
  };
  /* A softened copy (3 x 3 mean), standing in for a slightly blurred camera. */
  var soft = null;
  H.soft = function () { return soft || (soft = H.meanFilter(H.scene().grey, H.W, H.H, 3)); };

  /* ---- the 8 x 8 DCT used by JPEG [f19, f21] ---- */
  var CT = new Float64Array(64), u, x;
  for (u = 0; u < 8; u++) for (x = 0; x < 8; x++) CT[u * 8 + x] = (u === 0 ? Math.SQRT1_2 : 1) * 0.5 * Math.cos((2 * x + 1) * u * PI / 16);
  H.CT = CT;
  /* Forward 2-D DCT of 64 values (row-major, level-shifted by the caller). */
  H.dct8 = function (f) {
    var t = new Float64Array(64), F = new Float64Array(64), i, j, k, s;
    for (i = 0; i < 8; i++) for (u = 0; u < 8; u++) { s = 0; for (k = 0; k < 8; k++) s += CT[u * 8 + k] * f[i * 8 + k]; t[i * 8 + u] = s; }
    for (j = 0; j < 8; j++) for (u = 0; u < 8; u++) { s = 0; for (k = 0; k < 8; k++) s += CT[u * 8 + k] * t[k * 8 + j]; F[u * 8 + j] = s; }
    return F;
  };
  H.idct8 = function (F) {
    var t = new Float64Array(64), f = new Float64Array(64), i, j, k, s;
    for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) { s = 0; for (k = 0; k < 8; k++) s += CT[k * 8 + i] * F[k * 8 + j]; t[i * 8 + j] = s; }
    for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) { s = 0; for (k = 0; k < 8; k++) s += CT[k * 8 + j] * t[i * 8 + k]; f[i * 8 + j] = s; }
    return f;
  };
  /* Zigzag order: ZZ[n] = index (row * 8 + col) of the n-th coefficient. */
  H.ZZ = (function () {
    var z = [], s, i;
    for (s = 0; s < 15; s++) {
      var cells = [];
      for (i = 0; i <= s; i++) { var r = i, c = s - i; if (r < 8 && c < 8) cells.push(r * 8 + c); }
      if (s % 2 === 0) cells.reverse();
      z = z.concat(cells);
    }
    return z;
  })();
  /* Luminance quantisation table of the JPEG standard (T.81, Annex K) and the usual quality scaling. [f35] */
  H.QT = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
  H.qtable = function (q) {
    var s = q < 50 ? 5000 / q : 200 - 2 * q, t = new Float64Array(64), k;
    for (k = 0; k < 64; k++) t[k] = K.clamp(Math.floor((H.QT[k] * s + 50) / 100), 1, 255);
    return t;
  };
  /* The 8 x 8 block of image a (w wide) whose top-left pixel is (bx, by), level-shifted to -128..127. */
  H.block = function (a, w, bx, by) { var f = new Float64Array(64), i, j; for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) f[j * 8 + i] = a[(by + j) * w + bx + i] - 128; return f; };
  /* Bits a JPEG-like coder would spend on one quantised block (an estimate: size category plus a run/size code per non-zero
     coefficient, a DC difference, and an end-of-block code). Good enough to compare quality settings, not a real coder. */
  H.blockBits = function (qz, prevDC) {
    function cat(v) { v = Math.abs(v); var c = 0; while (v) { c++; v >>= 1; } return c; }
    var bits = 0, k, run = 0, z = H.ZZ;
    var dd = qz[0] - (prevDC || 0); bits += 2 + cat(dd) + cat(dd);
    for (k = 1; k < 64; k++) {
      var v = qz[z[k]];
      if (!v) { run++; continue; }
      while (run > 15) { bits += 11; run -= 16; }
      bits += 4 + cat(v) + (run > 3 ? 4 : 2); run = 0;
    }
    if (run) bits += 4;
    return bits;
  };

  /* ---- from the topic simulations ---- */
  H.qv = function (v, n) { var L = 1 << n; return Math.round(Math.floor(v * L / 256) * 255 / (L - 1)); };                 // topic 1: a value kept in n bits
  H.stretch = function (a, b) { return function (v) { return K.clamp(Math.round(255 * (v - a) / (b - a)), 0, 255); }; };     // topic 2: linear stretch
  H.equalize = function (h) {                                                                                               // topic 2: {cdf (counts), T (the table of new values)} from a histogram
    var cdf = new Float64Array(256), T = new Uint8Array(256), s = 0, k, cmin = 0; for (k = 0; k < 256; k++) { s += h[k]; cdf[k] = s; }
    for (k = 0; k < 256; k++) if (h[k]) { cmin = cdf[k]; break; } for (k = 0; k < 256; k++) T[k] = K.clamp(Math.round(255 * (cdf[k] - cmin) / (s - cmin)), 0, 255);
    return { cdf: cdf, T: T, n: s };
  };
  H.classMeans = function () { var S = H.scene(), s = {}, n = {}, k, c, m = {}; for (k = 0; k < H.N; k++) { c = S.cls[k]; s[c] = (s[c] || 0) + S.grey[k]; n[c] = (n[c] || 0) + 1; } for (c in s) m[c] = Math.round(s[c] / n[c]); return m; };
  H.rowOf = function (kind, y, x0, n) { var S = H.scene(), M = H.classMeans(), a = [], x; for (x = x0; x < x0 + n; x++) a.push(kind === 'map' ? M[S.cls[y * H.W + x]] : S.grey[y * H.W + x]); return a; };   // topic 4: 'image' | 'map', row 23 from column 99, 36 values
  H.rle = function (seq) { var r = [], i, t; for (i = 0; i < seq.length; i++) { t = r[r.length - 1]; if (t && t.v === seq[i]) t.n++; else r.push({ v: seq[i], n: 1, s: i }); } return r; };
  H.lz77 = function (seq, win, lmax) {                                                                                      // topic 4: triples {d back, l copy, v next, s start}; 17 bits each
    var t = [], i = 0, n = seq.length; lmax = lmax || 15;
    while (i < n) { var bl = 0, bd = 0, j, L; for (j = Math.max(0, i - win); j < i; j++) { L = 0; while (i + L < n - 1 && L < lmax && seq[j + L] === seq[i + L]) L++; if (L > bl || (L === bl && L > 0 && i - j < bd)) { bl = L; bd = i - j; } } t.push({ d: bl ? bd : 0, l: bl, v: seq[i + bl], s: i }); i += bl + 1; }
    return t;
  };
  H.diffs = function (a, w) { var d = new Int16Array(a.length), k, x; for (k = 0; k < a.length; k++) { x = k % w; d[k] = a[k] - (x ? a[k - 1] : k >= w ? a[k - w] : 128); } return d; };                    // topic 4: each pixel less its left neighbour
  H.jpeg = function (A, w, h, q) {                                                                                          // topic 5: blocks of 8 x 8, transform, quantise, rebuild. {img, bpp, ratio, err, zeros 0..1}
    var T = H.qtable(q), W8 = w >> 3 << 3, H8 = h >> 3 << 3, img = new Uint8Array(A), bits = 0, zeros = 0, prev = 0, bx, by, k, i, j;
    for (by = 0; by < H8; by += 8) for (bx = 0; bx < W8; bx += 8) {
      var F = H.dct8(H.block(A, w, bx, by)), qz = new Int32Array(64), G = new Float64Array(64);
      for (k = 0; k < 64; k++) { qz[k] = Math.round(F[k] / T[k]); if (!qz[k]) zeros++; G[k] = qz[k] * T[k]; }
      bits += H.blockBits(qz, prev); prev = qz[0]; var r = H.idct8(G);
      for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) img[(by + j) * w + bx + i] = K.clamp(Math.round(r[j * 8 + i] + 128), 0, 255);
    }
    return { img: img, bpp: bits / (W8 * H8), ratio: 8 * W8 * H8 / bits, err: H.rmse(img, A), zeros: zeros / (W8 * H8) };
  };
  H.coarse = function (a, w, h, f) {                                                                                        // topic 5: every f x f square replaced by its mean
    var o = new Float32Array(w * h), x, y, i, j; for (y = 0; y < h; y += f) for (x = 0; x < w; x += f) { var s = 0, n = 0; for (j = y; j < Math.min(h, y + f); j++) for (i = x; i < Math.min(w, x + f); i++) { s += a[j * w + i]; n++; } s /= n; for (j = y; j < Math.min(h, y + f); j++) for (i = x; i < Math.min(w, x + f); i++) o[j * w + i] = s; } return o;
  };
  H.hmax = function (h) { var m = 1, k; for (k = 1; k < 255; k++) if (h[k] > m) m = h[k]; return m * 1.08; };                 // the tallest bar, without the two ends
  H.SIGMA = 20; H.SALT = 0.10; H.SEED = 77;                     // topic 3: the noise of the filter comparison, on soft()
  H.WIN = [93, 93, 93, 85, 0, 85, 77, 77, 77];                  // topic 3: the worked window; mean 75.6, median 85
  H.ROW = { rle: 22, lz: 17, x0: 98, n: 36 };                    // topic 4: 36 values of row 22 (runs) and row 17 (LZ77): rowOf('image' | 'map', H.ROW.rle, 98, 36)
  H.TOKEN_BITS = 17;
  return H;
})();

/* ------------------------------------------------------------------ general */
const layers12 = {}, CACHE12 = {};
function layer12(key, fn, w, h) {       // draws fn on a clear sheet (the frame's size, or w x h real pixels with no scale) and gives back {cv, r: what fn returned}
  const c = layers12[key] || (layers12[key] = document.createElement('canvas')), k = w ? 1 : K; w = w || Math.round(W * K); h = h || Math.round(H * K); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const keep = ctx, g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.clearRect(0, 0, w, h); g.setTransform(k, 0, 0, k, 0, 0); ctx = g; let r; try { g.save(); r = fn(); g.restore(); } finally { ctx = keep; } return { cv: c, r: r };
}
const once12 = (key, fn) => CACHE12[key] || (CACHE12[key] = fn());
const count12 = (s, full, x, y, z, col, a) => say(s, a === 'right' ? x : a === 'left' ? x + measure(full, F.SN(z)) : x + measure(full, F.SN(z)) / 2, y, z, col, 'right', { shadow: 24 });
const note12 = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
function pill12(s, x, y, col, o) {
  o = o || {}; const str = T(s), z = o.max ? fitText(str, o.max, o.size || 32) : o.size || 32, w = measure(str, F.SN(z)) + z * 1.3, h = z * 1.8, x0 = o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2; ctx.save(); rrect(x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill || 'rgba(7,12,28,.88)'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = hx(col, 'aa'); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); say(str, x0 + w / 2, y + 1, z, o.ink || col, 'center', { shadow: 0 }); return { x: x0, w: w, h: h };
}
function mag12(fx, fy, fr, cx, cy, r, fn, col) {     // a magnifier: circle of radius r at (cx, cy) with what fn draws, thin lines from the small place (fx, fy, radius fr) it enlarges; fr 0 = no lines
  if (fr) { const a = Math.atan2(cy - fy, cx - fx) + Math.PI / 2; ctx.save(); ctx.strokeStyle = 'rgba(243,240,231,.6)'; ctx.lineWidth = 2.5; [1, -1].forEach((s) => { ctx.beginPath(); ctx.moveTo(fx + s * fr * Math.cos(a), fy + s * fr * Math.sin(a)); ctx.lineTo(cx + s * r * Math.cos(a), cy + s * r * Math.sin(a)); ctx.stroke(); }); ctx.restore(); circle(fx, fy, fr, col || C.text, 3); }
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 30 * K; dot(cx, cy, r, '#0a1228'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); fn(); ctx.restore(); circle(cx, cy, r, col || '#dfe7f6', 6); circle(cx, cy, r - 5, 'rgba(5,10,24,.6)', 3);
}
function brace12(x1, y1, x2, y2, p, col, o) {       // a measure between two points: end ticks and arrows that grow from the middle; o: {w, tick}
  if (p <= 0) return; o = o || {}; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L, k = o.tick === undefined ? 14 : o.tick, q = clamp(p), w = o.w || 5;
  if (L > 90) { glowArrow(mx, my, mx + (x2 - mx) * q, my + (y2 - my) * q, col, w); glowArrow(mx, my, mx + (x1 - mx) * q, my + (y1 - my) * q, col, w); } else glowLine(mx + (x1 - mx) * q, my + (y1 - my) * q, mx + (x2 - mx) * q, my + (y2 - my) * q, col, w);
  if (q > 0.9 && k) [[x1, y1], [x2, y2]].forEach(([x, y]) => line(x - nx * k, y - ny * k, x + nx * k, y + ny * k, col, w * 0.7));
}
function plot12(o) {                    // a graph in a box, as in chapter 8
  const f = (v, a, b, g) => g ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a), X0 = (v) => o.x0 + clamp(f(v, o.xmin, o.xmax, o.xlog)) * (o.x1 - o.x0), Y0 = (v) => o.y1 - clamp(f(v, o.ymin, o.ymax, o.ylog)) * (o.y1 - o.y0), XI = (px) => { const u = (px - o.x0) / (o.x1 - o.x0); return o.xlog ? o.xmin * Math.pow(o.xmax / o.xmin, u) : o.xmin + (o.xmax - o.xmin) * u; };
  return { X: X0, Y: Y0, XI: XI, o: o,
    frame: (g) => { ctx.save(); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(o.x0, o.y0); ctx.lineTo(o.x0, o.y1); ctx.lineTo(o.x1, o.y1); ctx.stroke(); ctx.restore(); (g || []).forEach((v) => line(o.x0, Y0(v), o.x1, Y0(v), 'rgba(190,215,255,.13)', 1.5)); },
    curve: (fn, col, w, q) => { q = q || {}; const n = q.n || 240, a = q.x0 !== undefined ? X0(q.x0) : o.x0, b = q.x1 !== undefined ? X0(q.x1) : o.x1, m = Math.round(n * (q.p === undefined ? 1 : clamp(q.p))); if (m < 1) return; const pts = Array.from({ length: m + 1 }, (_, i) => { const px = a + (b - a) * i / n; return [px, Y0(fn(XI(px)))]; });
      if (q.fill) { const g = ctx.createLinearGradient(0, o.y0, 0, o.y1); g.addColorStop(0, rgba(col, q.fill)); g.addColorStop(1, rgba(col, 0.02)); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], o.y1); pts.forEach((s) => ctx.lineTo(s[0], s[1])); ctx.lineTo(pts[m][0], o.y1); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; if (q.dash) ctx.setLineDash(q.dash); ctx.beginPath(); pts.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.stroke(); ctx.restore(); return pts[m]; },
    tick: (v, s, col) => { const px = X0(v); line(px, o.y1, px, o.y1 + 9, 'rgba(190,215,255,.6)', 3); say(s, px, o.y1 + 30, 26, col || C.ink2, 'center', { w: 600 }); } };
}

/* ------------------------------------------------------------------ pictures as numbers. A picture = {w, h, g: Uint8Array of greys, R, G, B (or null), key} */
const IMGS12 = { city15: 'assets/city-15km.jpg', city4: 'assets/city-4km.jpg', city1: 'assets/city-1km.jpg', city0: 'assets/city-240m.jpg', stadium: 'assets/stadium.jpg', fields: 'assets/fields.jpg', nir: 'assets/fields-nir.jpg', port: 'assets/port.jpg' };
const M12 = { city15: 12, city4: 3, city1: 0.75, city0: 0.3, stadium: 0.3, fields: 2.5, nir: 2.5, port: 15.625, land: 0.375, sim: 3 };      // metres on the ground for one pixel of the file (land, sim: the drawn landscape)
const grey12 = (R, G, B) => { const n = R.length, g = new Uint8Array(n); for (let k = 0; k < n; k++) g[k] = Math.round(0.299 * R[k] + 0.587 * G[k] + 0.114 * B[k]); return g; };
function fromData12(key, d, w, h, two) { const n = w * h, R = new Uint8Array(n), G = new Uint8Array(n), B = new Uint8Array(n); for (let k = 0; k < n; k++) { R[k] = d[4 * k]; G[k] = d[4 * k + 1]; B[k] = d[4 * k + 2]; } let g; if (two) { g = new Uint8Array(n); for (let k = 0; k < n; k++) g[k] = (R[k] + G[k] + 1) >> 1; } else g = grey12(R, G, B); return { key: key, w: w, h: h, g: g, R: R, G: G, B: B }; }
/* src12(name, {x, y, w, h (part of the file, px), nx, ny (its size as a picture)}): real pixels of a file, 'land' (the chapter's landscape, 1280 x 960) or 'sim' (the same, 160 x 120: the picture of the chapter's page) */
function src12(name, o) {
  if (name === 'sim') return once12('src-sim', () => { const T0 = K12.trueColor(); return { key: 'sim', w: 160, h: 120, g: K12.scene().grey, R: T0.R, G: T0.G, B: T0.B }; });
  o = o || {}; const im = name === 'land' ? land12() : IMG[name], q = { x: o.x || 0, y: o.y || 0, w: o.w || im.width, h: o.h || im.height }, nx = o.nx || q.w, ny = o.ny || Math.round(nx * q.h / q.w), key = name + [q.x, q.y, q.w, q.h, nx, ny].join('_');
  return once12('src-' + key, () => { const c = document.createElement('canvas'); c.width = nx; c.height = ny; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, q.x, q.y, q.w, q.h, 0, 0, nx, ny); return fromData12(key, g.getImageData(0, 0, nx, ny).data, nx, ny, name === 'land'); });
}
/* A new picture from one or more others, computed once: make(key, a, fn(a) -> greys) */
const op12 = (key, a, fn) => once12('op-' + a.key + '-' + key, () => ({ key: a.key + '-' + key, w: a.w, h: a.h, g: fn(a), R: null, G: null, B: null }));
const greyOf12 = (a) => once12('grey-' + a.key, () => ({ key: a.key + '-grey', w: a.w, h: a.h, g: a.g, R: null, G: null, B: null }));
const map12 = (a, name, f) => op12('map' + name, a, (p) => { const L = Uint8Array.from({ length: 256 }, (_, v) => f(v)), o = new Uint8Array(p.g.length); for (let k = 0; k < o.length; k++) o[k] = L[p.g[k]]; return o; });
const mapRGB12 = (a, name, f) => once12('rgb-' + a.key + name, () => { const L = Uint8Array.from({ length: 256 }, (_, v) => clamp(f(v), 0, 255)), q = (p) => { const o = new Uint8Array(p.length); for (let k = 0; k < o.length; k++) o[k] = L[p[k]]; return o; }; return { key: a.key + name, w: a.w, h: a.h, g: q(a.g), R: a.R && q(a.R), G: a.G && q(a.G), B: a.B && q(a.B) }; });
const hazy12 = (a) => map12(a, 'hazy', (v) => Math.round(98 + v * 0.27)), dark12 = (a) => map12(a, 'dark', (v) => Math.round(6 + v * 0.30)), bright12 = (a) => map12(a, 'bright', (v) => Math.round(255 - (255 - v) * 0.32));      // the chapter's three bad pictures, on any picture
const stretch12 = (a, lo, hi) => map12(a, 'st' + lo + '_' + hi, K12.stretch(lo, hi));
const equal12 = (a) => { const E = once12('eq-' + a.key, () => K12.equalize(K12.hist(a.g))); return map12(a, 'eq', (v) => E.T[v]); };
const noise12 = (a, type, amount, seed) => op12('n' + type + amount + '_' + (seed || 77), a, (p) => K12.addNoise(p.g, type, amount, seed || 77));       // type 'gauss' (levels) | 'sp' (share of the pixels)
const mean12 = (a, s) => op12('mean' + s, a, (p) => K12.meanFilter(p.g, p.w, p.h, s)), median12 = (a, s) => op12('med' + s, a, (p) => K12.medianFilter(p.g, p.w, p.h, s)), sharpen12 = (a, k) => op12('sh' + k, a, (p) => K12.sharpen(p.g, p.w, p.h, k).b), bits12 = (a, n) => map12(a, 'q' + n, (v) => K12.qv(v, n));
const edges12 = (a, k) => op12('edge' + (k || 1), a, (p) => { const { w, h, g } = p, o = new Uint8Array(w * h), L = (x, y) => K12.at(g, w, h, x, y); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const gx = L(x + 1, y - 1) + 2 * L(x + 1, y) + L(x + 1, y + 1) - L(x - 1, y - 1) - 2 * L(x - 1, y) - L(x - 1, y + 1), gy = L(x - 1, y + 1) + 2 * L(x, y + 1) + L(x + 1, y + 1) - L(x - 1, y - 1) - 2 * L(x, y - 1) - L(x + 1, y - 1); o[y * w + x] = Math.min(255, Math.hypot(gx, gy) * 0.36 * (k || 1)); } return o; });       // Sobel
const jpeg12 = (a, q) => once12('jpg-' + a.key + q, () => { const J = K12.jpeg(a.g, a.w, a.h, q); return Object.assign({ key: a.key + '-j' + q, w: a.w, h: a.h, g: J.img, R: null, G: null, B: null }, { ratio: J.ratio, err: J.err, zeros: J.zeros, bpp: J.bpp }); });
/* quality at which the picture is about `ratio` times smaller */
const jpegAt12 = (a, ratio) => { const q = once12('jq-' + a.key + ratio, () => { let lo = 1, hi = 95; for (let i = 0; i < 7; i++) { const m = (lo + hi) >> 1; jpeg12(a, m).ratio > ratio ? (lo = m) : (hi = m); } return { q: Math.abs(jpeg12(a, lo).ratio - ratio) < Math.abs(jpeg12(a, hi).ratio - ratio) ? lo : hi }; }); return jpeg12(a, q.q); };
const diff12 = (a, b, gain) => op12('d' + b.key + (gain || 4), a, (p) => p.g.map((v, k) => clamp(128 + (gain || 4) * (v - b.g[k]), 0, 255)));       // the error, 128 = none
/* the detector row that swept the picture downwards: every column is one detector with its own gain and offset (stripes), some dead (black columns). fix12 divides them out again */
function det12(w, seed) { return once12('det' + w + '_' + (seed || 5), () => { const r = K12.rng(seed || 5), gain = [], off = [], dead = []; for (let x = 0; x < w; x++) { gain.push(1 + 0.13 * K12.gauss(r) * (0.6 + 0.4 * Math.sin(x * 0.7))); off.push(9 * K12.gauss(r)); dead.push(r() < 2.6 / w); } return { gain: gain, off: off, dead: dead }; }); }
const raw12 = (a, seed) => op12('raw' + (seed || 5), a, (p) => { const D = det12(p.w, seed); return p.g.map((v, k) => { const x = k % p.w; return D.dead[x] ? 0 : clamp(Math.round((v * 0.8 + 14) * D.gain[x] + D.off[x]), 0, 255); }); });
const fix12 = (a, seed) => op12('fix' + (seed || 5), raw12(a, seed), (p) => { const D = det12(p.w, seed); return p.g.map((v, k) => { const x = k % p.w; return D.dead[x] ? 0 : clamp(Math.round(((v - D.off[x]) / D.gain[x] - 14) / 0.8), 0, 255); }); });
const fill12 = (a, seed) => op12('fill' + (seed || 5), fix12(a, seed), (p) => { const D = det12(p.w, seed), o = new Uint8Array(p.g); for (let x = 0; x < p.w; x++) if (D.dead[x]) { let l = x - 1, r = x + 1; while (D.dead[l]) l--; while (D.dead[r]) r++; for (let y = 0; y < p.h; y++) { const q = y * p.w; o[q + x] = Math.round((p.g[q + Math.max(l, 0)] + p.g[q + Math.min(r, p.w - 1)]) / 2); } } return o; });
/* pan-sharpening: colour f times coarser (as measured) and the sharp grey band; pan12(a, f) = every colour pixel scaled so that its grey is the sharp one */
const coarse12 = (a, f) => once12('co-' + a.key + f, () => { const q = (p) => Uint8Array.from(K12.coarse(p, a.w, a.h, f), (v) => Math.round(v)), R = q(a.R), G = q(a.G), B = q(a.B); return { key: a.key + '-co' + f, w: a.w, h: a.h, g: grey12(R, G, B), R: R, G: G, B: B }; });
const pan12 = (a, f) => once12('pan-' + a.key + f, () => { const L = coarse12(a, f), sm = (p) => K12.meanFilter(p, a.w, a.h, f % 2 ? f : f + 1), R0 = sm(L.R), G0 = sm(L.G), B0 = sm(L.B), n = a.w * a.h, R = new Uint8Array(n), G = new Uint8Array(n), B = new Uint8Array(n), S = grey12(a.R, a.G, a.B); for (let k = 0; k < n; k++) { const y = 0.299 * R0[k] + 0.587 * G0[k] + 0.114 * B0[k], z = S[k] / Math.max(y, 1); R[k] = clamp(R0[k] * z, 0, 255); G[k] = clamp(G0[k] * z, 0, 255); B[k] = clamp(B0[k] * z, 0, 255); } return { key: a.key + '-pan' + f, w: a.w, h: a.h, g: S, R: R, G: G, B: B }; });
/* 4 bands of the chapter's landscape (0 blue, 1 green, 2 red, 3 near infrared) as greys, and any three of them on the three lamps: rgb12(3, 2, 1) = false colour */
const band12 = (b) => once12('band' + b, () => { const p = K12.scene().bands[b], g = new Uint8Array(K12.N); for (let k = 0; k < g.length; k++) g[k] = b === 3 ? Math.round(255 * Math.pow(clamp(p[k] / 0.5), 0.8)) : K12.toByte(p[k]); return { key: 'band' + b, w: 160, h: 120, g: g, R: null, G: null, B: null }; });
const rgb12 = (r, g, b) => once12('rgb' + r + g + b, () => { const R = band12(r).g, G = band12(g).g, B = band12(b).g; return { key: 'rgb' + r + g + b, w: 160, h: 120, g: grey12(R, G, B), R: R, G: G, B: B }; });
const hist12of = (a) => once12('h-' + a.key, () => K12.hist(a.g));

function cv12(a, mode) {                // the picture on a canvas of its own size; mode 'grey' = the grey numbers
  const col = a.R && mode !== 'grey'; return once12('cv-' + a.key + (col ? 'c' : 'g'), () => { const c = document.createElement('canvas'); c.width = a.w; c.height = a.h; const g = c.getContext('2d'), im = g.createImageData(a.w, a.h), D = im.data; for (let k = 0, i = 0; k < a.g.length; k++, i += 4) { if (col) { D[i] = a.R[k]; D[i + 1] = a.G[k]; D[i + 2] = a.B[k]; } else D[i] = D[i + 1] = D[i + 2] = a.g[k]; D[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
}
/* a picture in a box. o: {grey, r: round corners, sx, sy, sw, sh: the part shown (px of the picture), soft: 1 = smooth (default: squares when a pixel is larger than 2.2 px), a, edge: colour of a frame, clip: [u0, u1] = only this part of the width} */
function show12(a, x, y, w, h, o) {
  o = o || {}; const sw = o.sw || a.w, sh = o.sh || sw * h / w, sx = o.sx === undefined ? (a.w - sw) / 2 : o.sx, sy = o.sy === undefined ? (a.h - sh) / 2 : o.sy; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; if (o.shadow) { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.75)'; ctx.shadowBlur = 26 * K; ctx.shadowOffsetY = 8 * K; ctx.fillStyle = '#0a1228'; rrect(x, y, w, h, o.r || 0); ctx.fill(); ctx.restore(); }
  ctx.save(); if (o.clip) { ctx.beginPath(); ctx.rect(x + w * o.clip[0], y, w * (o.clip[1] - o.clip[0]), h); ctx.clip(); } if (o.r) rrect(x, y, w, h, o.r); else { ctx.beginPath(); ctx.rect(x, y, w, h); } ctx.clip();
  ctx.imageSmoothingEnabled = o.soft === undefined ? w / sw * K < 2.2 : !!o.soft; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cv12(a, o.grey ? 'grey' : ''), sx, sy, sw, sh, x, y, w, h); ctx.restore();
  if (o.edge) { ctx.strokeStyle = o.edge; ctx.lineWidth = o.lw || 4; rrect(x, y, w, h, o.r || 0); ctx.stroke(); } ctx.restore();
}

/* ------------------------------------------------------------------ the chapter's landscape in fine detail: the same fields, river, road, village and wood as K12.scene(), 8 pixels for each of its pixels (37.5 cm on the ground if a house is 12 m) */
function land12() {
  if (CACHE12.land) return CACHE12.land; const S = K12.scene(), k = 8, w = 160 * k, h = 120 * k, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(w, h), D = im.data;
  const cell = (seed, s, ow, oh) => { const r = K12.rng(seed), nx = Math.ceil((ow || 160) / s) + 3, ny = Math.ceil((oh || 120) / s) + 3, G = new Float32Array(nx * ny); for (let i = 0; i < G.length; i++) G[i] = r() * 2 - 1; return (x, y) => { const X0 = (x + 1) / s, Y0 = (y + 1) / s, i = X0 | 0, j = Y0 | 0; let u = X0 - i, v = Y0 - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = j * nx + i, a = G[q], b = G[q + 1], d = G[q + nx], e = G[q + nx + 1]; return a + (b - a) * u + (d - a) * v + (a - b - d + e) * u * v; }; };
  const nA = cell(5, 9), nB = cell(9, 4), nC = cell(21, 14), n1 = cell(31, 1.7), n2 = cell(32, 0.6), n3 = cell(33, 0.25), LUT = new Float32Array(2001); for (let i = 0; i <= 2000; i++) LUT[i] = 255 * Math.pow(Math.min(1, i / 2000 * 0.6 / 0.30), 0.8);
  const byte = (v) => LUT[Math.max(0, Math.min(2000, (v / 0.6 * 2000) | 0))], CL = K12.CLS, TAU = 6.28318, rn = K12.rng(99), xr = (y) => 34 + 11 * Math.sin(y / 15) + 0.22 * y, hr = (y) => 2.6 + 0.8 * Math.sin(y / 9 + 1), wood = (x, y) => Math.hypot((x - 138) / 30, (y - 104) / 22) + 0.25 * nC(x, y), yroad = (x) => 92 - 0.17 * x, inV = (x, y) => x >= 97.5 && x < 153.5 && y >= 11.5 && y < 57.5;
  const col = (r, t, q, tint) => { D[q] = byte(r[2] * t) * (tint ? tint[0] : 1); D[q + 1] = byte(r[1] * t) * (tint ? tint[1] : 1); D[q + 2] = byte(r[0] * t) * (tint ? tint[2] : 1); D[q + 3] = 255; };
  for (let Y = 0; Y < h; Y++) for (let Xp = 0; Xp < w; Xp++) {
    const x = (Xp + 0.5) / k - 0.5, y = (Y + 0.5) / k - 0.5, q = (Y * w + Xp) * 4, f1 = n1(x, y), f2 = n2(x, y), f3 = n3(x, y), fine = 0.05 * f1 + 0.05 * f2 + 0.06 * f3; const dr = Math.abs(x - xr(y)), hw = hr(y);
    if (inV(x, y)) { const a = (x - 97.5) % 14, b = (y - 11.5) % 12; if (a < 2 || b < 2) { const edge = (a < 2 && (a < 0.16 || a > 1.84) && b >= 2) || (b < 2 && (b < 0.16 || b > 1.84) && a >= 2); col(edge ? CL.sand.r : CL.road.r, 1 + 0.4 * fine, q); } else col(CL.garden.r, 0.98 + 0.10 * nB(x, y) + 1.8 * fine, q); continue; }
    const dy = (y - yroad(x)) * 0.986; if (Math.abs(dy) < 1.05) { const e = Math.abs(dy), dash = e < 0.07 && ((x % 3) + 3) % 3 < 1.5; col(CL.road.r, dash ? 2.1 : e > 0.84 && e < 0.94 ? 1.9 : 1 + 0.4 * fine, q); continue; }
    const wob = 0.35 * f1 + 0.25 * f2; if (dr + wob < hw) { const u = clamp((hw - dr) / 1.4); col(CL.water.r, 1.16 - 0.24 * u + 0.05 * f1 + 0.05 * f3 * (1 + Math.sin(y * 5 + f1 * 3)), q); continue; } if (dr + wob < hw + 1.2) { col(CL.sand.r, 0.94 + 2 * fine, q); continue; }
    if (wood(x, y) < 1) { col(CL.forest.r, 0.8 + 0.2 * f1 + fine, q); continue; }
    if (y > 57 && y < 80 && Math.abs(x - 126 - 2 * Math.sin(y / 6)) < 0.5) { col(CL.soil.r, 1.1 + fine, q); continue; }
    const p = S.parcel(x, y), PWu = ((p.u % 27) + 27) % 27, v0 = -x * 0.139173 + y * 0.990268 + 31, dv = ((v0 % 22) + 22) % 22, ed = Math.min(PWu, dv), rr = CL[p.c].r; let t = 1 + 0.05 * nA(x, y) + 0.03 * nB(x, y) + p.gain;
    if (ed < 1) { const m = Math.abs(ed - 0.5); if (m < 0.27) col(CL.dry.r, 1.12 + 2 * fine, q); else col(CL.crop.r, 1.25 + 3 * fine, q); continue; }
    if (p.c === 'soil') t += 0.075 * Math.sin(p.u * TAU / 0.75 + 0.7 * f1) + 1.2 * fine; else if (p.c === 'crop') { t += 0.05 * Math.sin(p.u * TAU / 0.6) + 2.0 * fine + 0.10 * nB(x * 0.5 + 20, y * 0.5); if (p.rows && ((p.u % 6.75) + 6.75) % 6.75 < 0.55) t -= (((p.u % 6.75) + 6.75) % 0.55) < 0.22 ? 0.20 : 0; } else { t += 2.2 * fine + 0.07 * nB(y * 0.7, x * 0.7) + 0.05 * Math.sin(dv * TAU / 1.7 + 0.8 * f1); }
    col(rr, t, q);
  }
  g.putImageData(im, 0, 0); g.setTransform(k, 0, 0, k, k / 2, k / 2); const T0 = (r, f) => 'rgb(' + [r[2], r[1], r[0]].map((v) => Math.round(clamp(byte(v * (f || 1)), 0, 255))).join(',') + ')';
  const tree = (x, y, r, dark) => { const s = 0.55 * r; g.fillStyle = 'rgba(6,12,14,.50)'; g.beginPath(); g.ellipse(x + s, y + s, r * 1.02, r * 0.95, 0, 0, 7); g.fill(); const f = (dark ? 0.95 : 1.15) * (0.82 + 0.4 * rn()), a = g.createRadialGradient(x - r * 0.35, y - r * 0.38, r * 0.05, x, y, r); a.addColorStop(0, T0([0.045, 0.105, 0.075], f)); a.addColorStop(0.55, T0([0.032, 0.062, 0.038], f)); a.addColorStop(1, T0([0.02, 0.034, 0.02], f)); g.fillStyle = a; g.beginPath(); for (let i = 0; i <= 14; i++) { const z = i / 14 * TAU, d = r * (0.88 + 0.2 * rn()); i ? g.lineTo(x + d * Math.cos(z), y + d * Math.sin(z)) : g.moveTo(x + d * Math.cos(z), y + d * Math.sin(z)); } g.closePath(); g.fill(); };
  for (let y = 78; y < 121; y += 1.45) for (let x = 104; x < 161; x += 1.45) { const a = x + (rn() - 0.5) * 1.3, b = y + (rn() - 0.5) * 1.3; if (wood(a, b) < 0.97 && Math.abs(b - yroad(a)) > 2.2) tree(a, b, 0.85 + 0.65 * rn(), 1); }                              // the wood
  for (let y = -1; y < 121; y += 1.9) [-1, 1].forEach((s) => { const x = xr(y) + s * (hr(y) + 1.9 + rn() * 1.1); if (rn() < 0.55 && Math.abs(y - yroad(x)) > 2.6 && wood(x, y) > 1.02) tree(x, y, 0.55 + 0.6 * rn()); });                                       // along the river
  for (let i = 0; i < 1500; i++) { const x = rn() * 160, y = rn() * 120, p = S.parcel(x, y); if (!p.edge || rn() > 0.32 || inV(x, y) || Math.abs(x - xr(y)) < hr(y) + 2 || Math.abs(y - yroad(x)) < 2 || wood(x, y) < 1) continue; tree(x, y, 0.35 + 0.5 * rn()); }          // hedges
  { const ys = 84.2, xb = xr(ys), L = hr(ys) + 1.6, a = Math.atan(-0.17); g.save(); g.translate(xb, yroad(xb)); g.rotate(a); g.fillStyle = 'rgba(4,8,12,.55)'; g.fillRect(-L + 0.4, 1.1, 2 * L, 0.75); g.fillStyle = T0(CL.sand.r, 1.5); g.fillRect(-L, -1.32, 2 * L, 0.26); g.fillRect(-L, 1.06, 2 * L, 0.26); g.restore(); }                                          // the bridge
  const car = (x, y, a, c2) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(4,6,10,.5)'; g.fillRect(-0.62, -0.18, 1.4, 0.62); g.fillStyle = c2; g.beginPath(); g.roundRect(-0.72, -0.29, 1.44, 0.58, 0.16); g.fill(); g.fillStyle = 'rgba(14,20,30,.85)'; g.fillRect(0.12, -0.23, 0.24, 0.46); g.fillRect(-0.5, -0.21, 0.16, 0.42); g.restore(); };
  const CC = ['#e9ebee', '#c8ccd2', '#33383f', '#9b2e2a', '#2c4a78', '#dfe2e6']; [[20, 1], [72, -1], [88, 1], [131, -1]].forEach(([x, s], i) => car(x, yroad(x) + s * 0.5, Math.atan(-0.17) + (s < 0 ? Math.PI : 0), CC[i])); for (let i = 0; i < 26; i++) { const v = rn() < 0.5, m = Math.floor(rn() * 4); v ? car(97.5 + 14 * m + (rn() < 0.5 ? 0.45 : 1.55), 13 + rn() * 43, Math.PI / 2, CC[i % 6]) : car(99 + rn() * 53, 11.5 + 12 * m + (rn() < 0.5 ? 0.45 : 1.55), 0, CC[i % 6]); }
  S.houses.forEach(([X0, Y0, a, b]) => { const x = X0 - 0.5, y = Y0 - 0.5; g.fillStyle = 'rgba(5,8,14,.78)'; g.beginPath(); g.moveTo(x + a, y); g.lineTo(x + a + 1, y + 1); g.lineTo(x + a + 1, y + b + 1); g.lineTo(x + 1, y + b + 1); g.lineTo(x, y + b); g.closePath(); g.fill(); });
  S.houses.forEach(([X0, Y0, a, b, kind]) => { const x = X0 - 0.5, y = Y0 - 0.5, r = CL[kind].r, lz = a >= b; if (kind === 'tile') { g.fillStyle = T0(r, 1.16); g.fillRect(x, y, a, b); g.fillStyle = T0(r, 0.70); lz ? g.fillRect(x, y + b / 2, a, b / 2) : g.fillRect(x + a / 2, y, a / 2, b); g.strokeStyle = 'rgba(70,20,10,.20)'; g.lineWidth = 0.07; g.beginPath(); for (let i = 0.3; i < (lz ? a : b); i += 0.3) lz ? (g.moveTo(x + i, y), g.lineTo(x + i, y + b)) : (g.moveTo(x, y + i), g.lineTo(x + a, y + i)); g.stroke(); g.fillStyle = T0(r, 1.5); lz ? g.fillRect(x, y + b / 2 - 0.08, a, 0.16) : g.fillRect(x + a / 2 - 0.08, y, 0.16, b); g.fillStyle = '#6d4a3e'; g.fillRect(x + a * 0.72, y + b * 0.2, 0.4, 0.4); }
    else { g.fillStyle = T0(r, 1); g.fillRect(x, y, a, b); g.strokeStyle = T0(r, 1.14); g.lineWidth = 0.22; g.strokeRect(x + 0.11, y + 0.11, a - 0.22, b - 0.22); g.fillStyle = 'rgba(40,50,70,.35)'; g.fillRect(x + a * 0.62, y + b * 0.22, 0.75, 0.5); g.fillStyle = T0(r, 0.9); g.fillRect(x + a * 0.18, y + b * 0.62, 0.45, 0.45); } });
  for (let i = 0; i < 900; i++) { const x = 98 + rn() * 55, y = 12 + rn() * 45, a = (x - 97.5) % 14, b = (y - 11.5) % 12; if (a < 2.5 || b < 2.5 || a > 13.6 || b > 11.6 || rn() > 0.30) continue; if (S.houses.some(([X0, Y0, u, v]) => x > X0 - 1.1 && x < X0 + u + 0.3 && y > Y0 - 1.1 && y < Y0 + v + 0.3)) continue; tree(x, y, 0.35 + 0.4 * rn()); }
  const im2 = g.getImageData(0, 0, w, h), E = im2.data, rg = K12.rng(7); for (let i = 0; i < E.length; i += 4) { const v = 1 + 0.028 * (rg() + rg() - 1); E[i] *= v; E[i + 1] *= v; E[i + 2] *= v; } g.putImageData(im2, 0, 0); return (CACHE12.land = c);
}

/* ------------------------------------------------------------------ looking at the numbers */
/* a window on a picture, any depth: n = pixels of the picture across the box, (cx, cy) its middle in pixels. Squares, grid lines and numbers come by themselves as a pixel grows (o.grid, o.num: 0..1 hold them back). o: {x, y, w, h (the whole frame), grey: 0..1 colour -> grey, r, dim, fmt(v), big}
   Returns P(i, j) -> {x, y, s}: the box of pixel (i, j) in px, and s */
function zoom12(a, o) {
  const x = o.x || 0, y = o.y || 0, w = o.w || W, h = o.h || H, s = w / o.n, m = h / s, sx = o.cx - o.n / 2, sy = o.cy - m / 2, G = o.grey === undefined ? 1 : o.grey, q = { sx: sx, sy: sy, sw: o.n, sh: m, r: o.r }; if (G < 1 && a.R) show12(a, x, y, w, h, q); if (G > 0 || !a.R) show12(a, x, y, w, h, Object.assign({ grey: 1, a: a.R ? G : 1 }, q));
  const P = (i, j) => ({ x: x + (i - sx) * s, y: y + (j - sy) * s, s: s }), ga = clamp((s - 9) / 16) * (o.grid === undefined ? 1 : o.grid), na = clamp((s - 40) / 18) * (o.num === undefined ? 1 : o.num); ctx.save(); if (o.r) rrect(x, y, w, h, o.r); else { ctx.beginPath(); ctx.rect(x, y, w, h); } ctx.clip();
  const i0 = Math.max(0, Math.floor(sx)), i1 = Math.min(a.w, Math.ceil(sx + o.n)), j0 = Math.max(0, Math.floor(sy)), j1 = Math.min(a.h, Math.ceil(sy + m));
  if (ga > 0) { ctx.strokeStyle = 'rgba(8,14,30,' + (0.55 * ga).toFixed(3) + ')'; ctx.lineWidth = clamp(s * 0.04, 1, 3); ctx.beginPath(); for (let i = i0; i <= i1; i++) { const p = P(i, j0); ctx.moveTo(p.x, y); ctx.lineTo(p.x, y + h); } for (let j = j0; j <= j1; j++) { const p = P(i0, j); ctx.moveTo(x, p.y); ctx.lineTo(x + w, p.y); } ctx.stroke(); }
  if (na > 0) grp(na, () => { ctx.font = F.SN(Math.round(s * (o.big || 0.36))); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr'; for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const v = a.g[j * a.w + i], p = P(i, j); ctx.fillStyle = v > 118 ? '#101726' : '#eef2fb'; ctx.fillText(o.fmt ? o.fmt(v) : v, p.x + s / 2, p.y + s / 2 + s * 0.03); } });
  ctx.restore(); return P;
}
/* the real city in one zoom: m metres across, from 15,000 down to 3, one parked car in the middle; under 60 m the picture's own 30 cm pixels show, with their numbers. o as zoom12, cx and cy in metres (east, north). Returns P or null while the picture is far */
const LEVELS12 = [['city15', 15360], ['city4', 3840], ['city1', 960], ['city0', 240]];
function city12(m, o) {
  o = o || {}; const x = o.x || 0, y = o.y || 0, w = o.w || W, h = o.h || H, cx = o.cx || 0, cy = o.cy || 0, s = w / m; if (m > 150) { ctx.save(); if (o.r) rrect(x, y, w, h, o.r); else { ctx.beginPath(); ctx.rect(x, y, w, h); } ctx.clip(); ctx.imageSmoothingQuality = 'high'; if (o.grey) ctx.filter = 'grayscale(' + o.grey + ')';
    LEVELS12.forEach(([k, gm], i) => { const next = LEVELS12[i + 1]; if (next && m * 1.25 < next[1] && !cx && !cy) return; if (i && gm < m * 0.05) return; const im = i ? soft12(k) : IMG[k], gw = gm * s, gh = gw * im.height / im.width; ctx.save(); ctx.globalAlpha *= i ? clamp((gm / m - 0.05) * 6) : 1; ctx.drawImage(im, x + w / 2 - gw / 2 - cx * s, y + h / 2 - gh / 2 + cy * s, gw, gh); ctx.restore(); }); ctx.restore(); return null; }
  return zoom12(src12('city0'), Object.assign({}, o, { n: m / 0.3, cx: 400 + cx / 0.3, cy: 225 - cy / 0.3 }));
}
function soft12(k) { return once12('soft' + k, () => { const im = IMG[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'), e = im.width * 0.09; g.drawImage(im, 0, 0); g.globalCompositeOperation = 'destination-in'; [[0, 0, c.width, 0], [0, 0, 0, c.height]].forEach(([x0, y0, x1, y1]) => { const q = g.createLinearGradient(x0, y0, x1, y1), f = e / (x1 || y1); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(f, '#000'); q.addColorStop(1 - f, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); }); return c; }); }
/* a frame round pixels (i, j) .. +ni x nj of a zoom, P from zoom12; p: 0..1 closes in */
function mark12(P, i, j, ni, nj, col, p, lw) { const a = P(i, j), s = a.s, d = 40 * (1 - eo3(clamp(p === undefined ? 1 : p))); if (p !== undefined && p <= 0) return; ctx.save(); ctx.globalAlpha *= p === undefined ? 1 : clamp(p * 2); ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 14 * K; ctx.strokeStyle = col; ctx.lineWidth = lw || 7; ctx.lineJoin = 'round'; rrect(a.x - d, a.y - d, ni * s + 2 * d, nj * s + 2 * d, Math.min(10, s * 0.12)); ctx.stroke(); ctx.restore(); }
/* cells with their numbers, value -> its grey. vals: a list, per: cells in a row; o: {num: false hides them, p: 0..1 cells arrive one after another, col(i): a frame, dim(i): 0..1, size, blank: no grey under the numbers, sign: signed numbers round 0} */
function cells12(x, y, s, vals, per, o) {
  o = o || {}; vals.forEach((v, i) => { const u = o.p === undefined ? 1 : clamp(o.p * (vals.length + 4) / 4 - i / 4); if (u <= 0) return; const px = x + (i % per) * s, py = y + Math.floor(i / per) * s, g = o.sign ? clamp(128 + v * o.sign, 0, 255) : clamp(v, 0, 255), z = o.blank ? '#14203c' : 'rgb(' + g + ',' + g + ',' + g + ')', d = o.dim ? o.dim(i) : 0; ctx.save(); ctx.globalAlpha *= u * (1 - 0.75 * d); ctx.fillStyle = z; rrect(px + s * 0.03, py + s * 0.03, s * 0.94, s * 0.94, s * 0.08); ctx.fill(); ctx.strokeStyle = 'rgba(170,195,240,.35)'; ctx.lineWidth = Math.max(1, s * 0.02); ctx.stroke(); if (o.num !== false) text(ltr(String(Math.round(v)).replace('-', '\u2212')), px + s / 2, py + s / 2 + s * 0.03, !o.blank && g > 118 ? '#101726' : '#eef2fb', F.SN(Math.round(s * (o.size || 0.38)))); const c = o.col && o.col(i); if (c) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(3, s * 0.07); ctx.shadowColor = c; ctx.shadowBlur = 10 * K; rrect(px + s * 0.04, py + s * 0.04, s * 0.92, s * 0.92, s * 0.1); ctx.stroke(); } ctx.restore(); });
}
/* the scale of greys, 0 black to 255 white; marks: [[value, English name, colour, p 0..1], ..] stand over it. never mirrored. Returns X(v) */
function ramp12(x, y, w, h, marks, o) {
  o = o || {}; const X0 = (v) => x + w * v / 255; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 20 * K; const g = ctx.createLinearGradient(x, 0, x + w, 0); if (o.bits) { const L = 1 << o.bits; for (let i = 0; i < L; i++) { const v = Math.round(i * 255 / (L - 1)), c = 'rgb(' + v + ',' + v + ',' + v + ')'; g.addColorStop(i / L, c); g.addColorStop((i + 1) / L, c); } } else { g.addColorStop(0, '#000'); g.addColorStop(1, '#fff'); } rrect(x, y, w, h, Math.min(10, h / 2)); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(220,232,255,.75)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); if (o.ends !== false) { say('0', x - 14, y + h / 2 + 1, o.size || 30, C.text, 'right'); say('255', x + w + 14, y + h / 2 + 1, o.size || 30, C.text, 'left'); }
  (marks || []).forEach(([v, s, c, p]) => { const u = eo3(clamp(p === undefined ? 1 : p)); if (u <= 0) return; const px = X0(v); grp(u, () => { tri([px, y - 3], [px - 13, y - 25 - 20 * (1 - u)], [px + 13, y - 25 - 20 * (1 - u)], c); line(px, y, px, y + h, c, 4); if (s) say(T(s), px, y - 48 - 20 * (1 - u), o.size || 34, c); }); }); return X0;
}

/* ------------------------------------------------------------------ the histogram, counted from the same pixels, and what is done to it */
/* a: a picture or 256 counts. o: {p: 0..1 it grows, col, lit: [lo, hi, colour], f + u: every bar moves from its value v to f(v) (a stretch that acts on the picture and the bars alike), ramp: the greys under it, max, bg: 0 no card, ends: colour of a full bar at 0 or 255}. never mirrored. Returns {X(v), Y(count), max} */
function hist12(a, x, y, w, h, o) {
  o = o || {}; const H0 = a.g ? hist12of(a) : a, p = o.p === undefined ? 1 : clamp(o.p), u = o.u || 0, mx = o.max || K12.hmax(H0), bw = w / 256, X0 = (v) => x + (v + 0.5) * bw, Y0 = (n) => y + h - h * Math.min(1, n / mx); if (o.bg !== 0) { ctx.save(); ctx.fillStyle = 'rgba(8,14,32,.62)'; rrect(x - 16, y - 16, w + 32, h + (o.ramp === 0 ? 24 : 78), 16); ctx.fill(); ctx.strokeStyle = 'rgba(170,200,255,.28)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  let B = H0; const spread = o.f && u > 0; if (spread) { const N = new Float32Array(256); for (let v = 0; v < 256; v++) if (H0[v]) N[Math.round(mixN(v, o.f(v), u))] += H0[v]; B = N; } const col = o.col || C.a, g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, mix(col, '#ffffff', 0.35)); g.addColorStop(1, mix(col, '#0a1430', 0.25)); ctx.save();
  for (let v = 0; v < 256; v++) { if (!B[v]) continue; const z = eo3(clamp(p * 1.7 - v / 255 * 0.7)), hh = Math.max(1.5, h * Math.min(1, B[v] / mx) * z), L = o.lit && v >= o.lit[0] && v <= o.lit[1], E0 = o.ends && (v === 0 || v === 255) && B[v] > mx * 0.5; ctx.fillStyle = E0 ? o.ends : L ? o.lit[2] || C.star : g; ctx.fillRect(x + v * bw, y + h - hh, Math.max(bw * (spread ? 1 + 0.9 * u : 0.86), 1.2) * (E0 ? 2.2 : 1), hh); } ctx.restore(); line(x, y + h, x + w, y + h, 'rgba(210,225,255,.7)', 3);
  if (o.ramp !== 0) { const q = ctx.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#000'); q.addColorStop(1, '#fff'); ctx.save(); ctx.fillStyle = q; ctx.fillRect(x, y + h + 6, w, 14); ctx.strokeStyle = 'rgba(210,225,255,.5)'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y + h + 6, w, 14); ctx.restore(); say('0', x + 2, y + h + 41, 26, C.text, 'left'); say('255', x + w - 2, y + h + 41, 26, C.text, 'right'); } return { X: X0, Y: Y0, max: mx };
}
/* old value (across) to new value (up), both 0..255, in a square of side s. f: the mapping; o: {p, col, a, b: limits marked on the axis, v: a reader line from v up to the curve and across, q: how far the reader is} */
function graph12(x, y, s, f, o) {
  o = o || {}; const P = plot12({ x0: x, y0: y, x1: x + s, y1: y + s, xmin: 0, xmax: 255, ymin: 0, ymax: 255 }); ctx.save(); ctx.fillStyle = 'rgba(8,14,32,.62)'; ctx.fillRect(x, y, s, s); ctx.restore(); P.frame([64, 128, 192, 255]); [[o.a, 'a'], [o.b, 'b']].forEach(([v, n]) => { if (v === undefined) return; line(P.X(v), y, P.X(v), y + s, hx(C.b, '99'), 3, [9, 8]); say(n, P.X(v), y + s + 26, 34, C.b); }); P.curve(f, o.col || C.b, 7, { p: o.p, n: 255 });
  if (o.v !== undefined) { const q = o.q === undefined ? 1 : clamp(o.q), px = P.X(o.v), py = P.Y(f(o.v)); glowLine(px, y + s, px, py, C.star, 4, clamp(q * 2)); glowLine(px, py, x, py, C.star, 4, clamp(q * 2 - 1)); if (q > 0.5) dot(px, py, 10, C.star); } return P;
}

/* ------------------------------------------------------------------ the window that slides, and what it does */
/* source pixels (sx, sy, nx x ny) of picture a at (x, y) and the new picture b at (x2, y), cells of s px; u 0..1: how far the window has gone, row by row. o: {num, k: 3, col, hide: 1 = nothing written yet}. Returns {i, j: the cell now, vals: its window, out} */
function scan12(a, b, x, x2, y, s, sx, sy, nx, ny, u, o) {
  o = o || {}; const k = o.k || 3, r = (k - 1) / 2, n = nx * ny, c = clamp(u, 0, 0.99999) * n, i = Math.floor(c) % nx, j = Math.floor(c / nx), V = (p, q, w) => K12.at(p.g, p.w, p.h, sx + q, sy + w), num = o.num === undefined ? s >= 40 : o.num, cell = (px, py, v, al) => { ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fillRect(px + 0.8, py + 0.8, s - 1.6, s - 1.6); if (num) text(String(v), px + s / 2, py + s / 2 + 1, v > 118 ? '#101726' : '#eef2fb', F.SN(Math.round(s * 0.36))); ctx.restore(); };
  [x, x2].forEach((X0) => { ctx.save(); ctx.fillStyle = 'rgba(10,18,40,.8)'; ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; ctx.fillRect(X0 - 3, y - 3, nx * s + 6, ny * s + 6); ctx.restore(); }); for (let q = 0; q < ny; q++) for (let p = 0; p < nx; p++) { cell(x + p * s, y + q * s, V(a, p, q), 1); const d = q * nx + p; if (d < Math.floor(c) || u >= 1) cell(x2 + p * s, y + q * s, V(b, p, q), 1); else { ctx.strokeStyle = 'rgba(150,175,225,.22)'; ctx.lineWidth = 1; ctx.strokeRect(x2 + p * s, y + q * s, s, s); } }
  if (u > 0 && u < 1) { const e = eio3(clamp((c - Math.floor(c)) * 2.2)), pi = i === 0 ? 0 : i - 1 + e, wx = x + (pi - r) * s, wy = y + (j - r) * s; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; ctx.strokeStyle = o.col || C.star; ctx.lineWidth = Math.max(4, s * 0.1); ctx.fillStyle = rgba(C.star, 0.12); ctx.beginPath(); ctx.rect(wx, wy, k * s, k * s); ctx.fill(); ctx.stroke(); ctx.restore(); cell(x2 + i * s, y + j * s, V(b, i, j), clamp((c - Math.floor(c)) * 3)); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = Math.max(3, s * 0.07); ctx.strokeRect(x2 + i * s, y + j * s, s, s); ctx.restore(); line(wx + k * s, wy + k * s / 2, x2 + i * s, y + (j + 0.5) * s, rgba(C.star, 0.6), 2.5, [8, 7]); }
  const vals = []; for (let q = -r; q <= r; q++) for (let p = -r; p <= r; p++) vals.push(V(a, i + p, j + q)); return { i: i, j: j, vals: vals, out: V(b, i, j) };
}
/* nine values that leave their 3 x 3 window at (x, y) and stand in a row in order of size at (x2, y2), cells of s px; u 0..1. The fifth is the median (green when u = 1). o: {noise: index of the noise cell, s2} */
function sort12(vals, x, y, s, x2, y2, u, o) {
  o = o || {}; const s2 = o.s2 || s, ord = vals.map((v, i) => i).sort((a, b) => vals[a] - vals[b] || a - b), k = Math.round(Math.sqrt(vals.length)), md = (vals.length - 1) / 2; ord.forEach((i, r) => { const q = eio3(clamp(u * 1.9 - r * 0.9 / vals.length)), px = mixN(x + (i % k) * s, x2 + r * s2, q), py = mixN(y + Math.floor(i / k) * s, y2, q) - 40 * Math.sin(q * Math.PI), z = mixN(s, s2, q), v = vals[i]; cells12(px, py, z, [v], 1, { col: () => (r === md && u > 0.97 ? C.c : i === o.noise ? C.e : null) }); }); return { mean: vals.reduce((a, b) => a + b, 0) / vals.length, median: vals[ord[md]] };
}
/* the values along one row of pixels as a line. L: [[picture or list, colour, width], ..]; o: {row, x0, x1: pixels, p, min, max, step: 1 = stairs, clip: colour of what passes 0 or 255}. Returns the plot */
function profile12(x, y, w, h, L, o) {
  const lo = o.min === undefined ? 0 : o.min, hi = o.max === undefined ? 255 : o.max, P = plot12({ x0: x, y0: y, x1: x + w, y1: y + h, xmin: o.x0, xmax: o.x1, ymin: lo, ymax: hi }); P.frame([0, 128, 255].filter((v) => v > lo && v <= hi)); const p = o.p === undefined ? 1 : clamp(o.p); L.forEach(([a, col, lw]) => { const V = (i) => (a.g ? a.g[o.row * a.w + i] : a[i - (a.length > o.x1 ? 0 : o.x0)]), n = Math.floor((o.x1 - o.x0) * p); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 5; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 8 * K; ctx.beginPath(); for (let i = 0; i <= n; i++) { const X0 = P.X(o.x0 + i), Y0 = P.Y(V(o.x0 + i)); if (!i) ctx.moveTo(X0, Y0); else { if (o.step) ctx.lineTo(X0, P.Y(V(o.x0 + i - 1))); ctx.lineTo(X0, Y0); } } ctx.stroke(); ctx.restore(); }); return P;
}
/* b uncovers a from the left up to u (0..1), a gold line between them */
function split12(a, b, x, y, w, h, u, o) {
  o = o || {}; show12(a, x, y, w, h, Object.assign({}, o, { shadow: 1 })); show12(b, x, y, w, h, Object.assign({}, o, { clip: [0, clamp(u)] })); const px = x + w * clamp(u); if (u > 0.002 && u < 0.998) { glowLine(px, y - 6, px, y + h + 6, C.star, 5); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10 * K; dot(px, y + h / 2, 17, C.star); ctx.restore(); tri([px - 11, y + h / 2], [px - 3, y + h / 2 - 7], [px - 3, y + h / 2 + 7], C.onStar); tri([px + 11, y + h / 2], [px + 3, y + h / 2 - 7], [px + 3, y + h / 2 + 7], C.onStar); }
}
/* the picture as the satellite's line camera writes it: every line shifted by the Earth's turn and a small shake; u 0..1 puts the lines back in place (geometry) */
function skew12(a, x, y, w, h, u, o) { o = o || {}; const n = 90, c = cv12(a, o.grey === 0 ? '' : 'grey'), sh = a.h / n; ctx.save(); ctx.beginPath(); ctx.rect(x - w * 0.25, y, w * 1.5, h); ctx.clip(); ctx.imageSmoothingEnabled = w / a.w * K < 2.2; for (let i = 0; i < n; i++) { const v = i / n, d = (1 - clamp(u)) * w * (0.11 * (0.5 - v) + 0.010 * Math.sin(v * 15) + 0.005 * Math.sin(v * 41)); ctx.drawImage(c, 0, i * sh, a.w, sh, x + d, y + v * h, w, h / n + 0.6); } ctx.restore(); }

/* ------------------------------------------------------------------ colour and bands */
/* pictures as thin slices one behind the other, seen from the side. pics: from front to back; o: {w, h: of a slice, gap: px between them, tilt: 0.42, p: 0..1 they open, col(i): a frame, a(i): alpha, grey}. (x, y) = the middle of the front slice. Returns C(i) -> {x, y} the middle of slice i */
function stack12(pics, x, y, o) {
  o = o || {}; const w = o.w || 260, h = o.h || 195, gap = o.gap || 74, p = o.p === undefined ? 1 : o.p, k = o.tilt || 0.42, at0 = (i) => ({ x: x + i * gap * p, y: y - i * gap * 0.28 * p }); for (let i = pics.length - 1; i >= 0; i--) { const q = at0(i), al = o.a ? o.a(i) : 1; if (al <= 0) continue; ctx.save(); ctx.globalAlpha *= al; ctx.transform(1 - k * 0.55, -k * 0.42, 0, 1, q.x, q.y); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 18 * K; ctx.fillStyle = '#0a1228'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowBlur = 0; if (typeof pics[i] === 'string') { ctx.fillStyle = pics[i]; ctx.fillRect(-w / 2, -h / 2, w, h); } else show12(pics[i], -w / 2, -h / 2, w, h, { soft: w < 400 }); ctx.strokeStyle = (o.col && o.col(i)) || 'rgba(225,236,255,.8)'; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); } return at0;
}
/* one pixel of a screen: three lamps, red, green, blue (0..255 each), and the colour the eye gets from them. o: {num, sum: 0 hides the result} */
function lamps12(x, y, s, r, g, b, o) {
  o = o || {}; glass(x - s * 1.7, y - s * 0.75, s * 3.4, s * 1.5, { a: 0.8 }); [[r, '#ff3b30'], [g, '#34d058'], [b, '#3b82ff']].forEach(([v, c], i) => { const px = x + (i - 1) * s * 1.05, u = v / 255; ctx.save(); const q = ctx.createRadialGradient(px, y, s * 0.05, px, y, s * 0.42); q.addColorStop(0, mix('#0d1424', mix(c, '#ffffff', 0.55), u)); q.addColorStop(1, mix('#111a30', c, u)); if (u > 0.05) { ctx.shadowColor = c; ctx.shadowBlur = 50 * u * K; } rrect(px - s * 0.38, y - s * 0.56, s * 0.76, s * 1.12, s * 0.2); ctx.fillStyle = q; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(220,232,255,.4)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); if (o.num !== 0) say(String(Math.round(v)), px, y + s * 0.98, Math.max(26, s * 0.30), c === '#3b82ff' ? '#7fb0ff' : c); }); if (o.sum !== 0) { ctx.save(); ctx.fillStyle = 'rgb(' + [r, g, b].map(Math.round).join(',') + ')'; rrect(x - s * 0.7, y - s * 1.95, s * 1.4, s * 0.95, s * 0.16); ctx.fill(); ctx.strokeStyle = 'rgba(235,242,255,.85)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
}
const tint12 = (a, col, key) => once12('tint-' + a.key + (key || col), () => { const c = rgb(col), q = (z) => Uint8Array.from(a.g, (v) => (v < 128 ? v / 128 * z : z + (v - 128) / 127 * (255 - z))); return { key: a.key + 'tint' + col, w: a.w, h: a.h, g: a.g, R: q(c[0]), G: q(c[1]), B: q(c[2]) }; });      // greys as shades of one colour, for the slice of a band
/* the 13 bands of Sentinel-2: [centre nm, width nm, 1 = the eye sees it] */
const S2B12 = [[443, 21, 1], [490, 66, 1], [560, 36, 1], [665, 31, 1], [705, 15, 0], [740, 15, 0], [783, 20, 0], [842, 106, 0], [865, 21, 0], [945, 20, 0], [1375, 31, 0], [1610, 91, 0], [2190, 175, 0]];
const S2COL12 = ['#6a5cff', '#2f8bff', '#4fd45a', '#ff4a3d', '#a0405e', '#9a4a78', '#94528e', '#8e5aa4', '#8860b4', '#8066c0', '#786cca', '#7072d2', '#6878da'];       // the four visible ones in their own colour, the others in violet shades that no eye sees

/* ------------------------------------------------------------------ a row of pixels and its codes */
/* o: {num, runs: from K12.rle -> brackets under equal neighbours, p: 0..1, head: the reading place (cell), tint(i): colour over a cell, len}. never mirrored */
function row12(x, y, s, vals, o) {
  o = o || {}; cells12(x, y, s, vals, vals.length, { num: o.num === undefined ? s >= 44 : o.num, p: o.p }); vals.forEach((v, i) => { const c = o.tint && o.tint(i); if (c) { ctx.save(); ctx.fillStyle = rgba(c, 0.45); ctx.fillRect(x + i * s + 1, y + 1, s - 2, s - 2); ctx.restore(); } }); (o.runs || []).forEach((r, k) => { const q = o.rp === undefined ? 1 : clamp(o.rp * o.runs.length - k); if (q <= 0) return; const a = x + r.s * s + 3, b = x + (r.s + r.n) * s - 3, m = r.n > 2 ? C.c : C.d; grp(q, () => { ctx.save(); ctx.strokeStyle = m; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a, y + s + 6); ctx.lineTo(a, y + s + 15); ctx.lineTo(b, y + s + 15); ctx.lineTo(b, y + s + 6); ctx.stroke(); ctx.restore(); if (o.count !== 0 && s * r.n > 20) say(String(r.n), (a + b) / 2, y + s + 36, 28, m); }); });
  if (o.head !== undefined) { const px = x + o.head * s; glowLine(px, y - 16, px, y + s + 16, C.star, 5); tri([px, y - 8], [px - 12, y - 28], [px + 12, y - 28], C.star); }
}
function back12(x, y, s, from, d, len, p, col) {      // an LZ77 pointer over a row: from cell `from` d cells back, len cells copied
  col = col || C.c; if (p <= 0) return; const a = x + (from + len / 2) * s, b = a - d * s, r = Math.abs(a - b) / 2; arcArrow((a + b) / 2, y - 8, r, Math.min(110, r * 0.8), 0, -Math.PI, col, 6, p); [[from, 0.9], [from - d, 0.5]].forEach(([i, al]) => { ctx.save(); ctx.globalAlpha *= clamp(p * 2); ctx.strokeStyle = rgba(col, al); ctx.lineWidth = 5; rrect(x + i * s + 1, y + 1, len * s - 2, s - 2, 6); ctx.stroke(); ctx.restore(); });
}
/* a number in bits: n cells, 1 = lit. o: {col, p, flip: index} */
function bits12row(x, y, s, v, n, o) { o = o || {}; const col = o.col || C.flare; for (let i = 0; i < n; i++) { const b = Math.floor(v / Math.pow(2, n - 1 - i)) % 2, u = o.p === undefined ? 1 : clamp(o.p * n - i); if (u <= 0) continue; grp(u, () => { ctx.save(); rrect(x + i * s + 2, y + 2, s - 4, s - 4, s * 0.16); ctx.fillStyle = b ? col : '#101a34'; if (b) { ctx.shadowColor = col; ctx.shadowBlur = 12 * K; } ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = i === o.flip ? C.d : 'rgba(170,195,240,.5)'; ctx.lineWidth = i === o.flip ? 5 : 2; ctx.stroke(); ctx.restore(); text(String(b), x + (i + 0.5) * s, y + s / 2 + 1, b ? C.onStar : C.ink2, F.SN(Math.round(s * 0.54))); }); } }
/* the ruler of compression ratios, x1 to x20, logarithmic. marks: [[ratio, text, colour, p, 1 = under the line]]; o: {band: [1.5, 3], bp: 0..1}. never mirrored */
function ruler12(x, y, w, marks, o) {
  o = o || {}; const X0 = (r) => x + w * Math.log(r) / Math.log(20); if (o.band) { const a = X0(o.band[0]), b = mixN(a, X0(o.band[1]), clamp(o.bp === undefined ? 1 : o.bp)); ctx.save(); ctx.fillStyle = rgba(C.e, 0.35); rrect(a, y - 24, b - a, 48, 12); ctx.fill(); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } line(x, y, x + w, y, 'rgba(225,235,255,.85)', 6); [1, 2, 3, 5, 10, 20].forEach((r) => { line(X0(r), y - 13, X0(r), y + 13, 'rgba(225,235,255,.85)', 4); say(ltr('\u00d7' + r), X0(r), y + 46, 32, C.text); }); (marks || []).forEach(([r, s, c, p, dn]) => { const u = eo3(clamp(p === undefined ? 1 : p)); if (u <= 0) return; grp(u, () => { const d = dn ? 1 : -1; tri([X0(r), y + d * 10], [X0(r) - 14, y + d * 36], [X0(r) + 14, y + d * 36], c); say(T(s), X0(r), y + d * (dn ? 100 : 62), 32, c); }); }); return X0;
}

/* ------------------------------------------------------------------ blocks, patterns and what is dropped */
function pattern12(k) { return once12('pat' + k, () => { const F0 = new Float64Array(64); F0[k] = 1; const f = K12.idct8(F0), c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d'), im = g.createImageData(8, 8); let m = 0; f.forEach((v) => (m = Math.max(m, Math.abs(v)))); f.forEach((v, i) => { const z = k ? 128 + 118 * v / m : 236; im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = z; im.data[4 * i + 3] = 255; }); g.putImageData(im, 0, 0); return c; }); }
/* the 64 patterns (k = row x 8 + column; the flat one at the top left), s = side of the grid. o: {p: 0..1 they arrive along the zigzag, a(k): brightness 0..1, lit(k): colour of a frame} */
function dct12(x, y, s, o) { o = o || {}; const c = s / 8; ctx.save(); ctx.imageSmoothingEnabled = false; K12.ZZ.forEach((k, n) => { const u = o.p === undefined ? 1 : clamp(o.p * 70 - n); if (u <= 0) return; const px = x + (k % 8) * c, py = y + (k >> 3) * c; ctx.save(); ctx.globalAlpha *= u * (o.a ? 0.12 + 0.88 * o.a(k) : 1); ctx.drawImage(pattern12(k), px + c * 0.06, py + c * 0.06, c * 0.88, c * 0.88); ctx.restore(); const L = o.lit && o.lit(k); if (L) { ctx.strokeStyle = L; ctx.lineWidth = 4; ctx.strokeRect(px + 2, py + 2, c - 4, c - 4); } }); ctx.restore(); }
/* one 8 x 8 block of a picture at quality q: {src: 64 greys, F: its 64 shares, T: the divisors, Q: shares divided and rounded, out: 64 greys rebuilt, zeros} */
const block12 = (a, bx, by, q) => once12('blk' + a.key + bx + '_' + by + '_' + q, () => { const f = K12.block(a.g, a.w, bx, by), F0 = K12.dct8(f), T0 = K12.qtable(q), Q = Array.from(F0, (v, k) => Math.round(v / T0[k]) + 0), r = K12.idct8(Float64Array.from(Q, (v, k) => v * T0[k])); return { src: Array.from(f, (v) => v + 128), F: Array.from(F0, (v) => Math.round(v)), T: Array.from(T0), Q: Q, out: Array.from(r, (v) => clamp(Math.round(v + 128), 0, 255)), zeros: Q.filter((v) => !v).length }; });
/* the block built from its first n patterns only (in zigzag order), greys 0..255 */
const upto12 = (a, bx, by, n) => once12('up' + a.key + bx + '_' + by + '_' + n, () => { const F0 = K12.dct8(K12.block(a.g, a.w, bx, by)), G = new Float64Array(64); K12.ZZ.slice(0, n).forEach((k) => (G[k] = F0[k])); return Array.from(K12.idct8(G), (v) => clamp(Math.round(v + 128), 0, 255)); });
function blocks12(x, y, w, h, nx, p, col) { const s = w / nx; ctx.save(); ctx.strokeStyle = col || 'rgba(244,199,103,.75)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= nx; i++) { if (i / nx > p) break; ctx.moveTo(x + i * s, y); ctx.lineTo(x + i * s, y + h); } for (let j = 0; j * s <= h + 1; j++) { if (j * s / h > p) break; ctx.moveTo(x, y + j * s); ctx.lineTo(x + w, y + j * s); } ctx.stroke(); ctx.restore(); }        // the lines of the 8 x 8 blocks over a picture nx blocks wide

/* ------------------------------------------------------------------ bits on their way */
const bit12 = (i) => (Math.imul(i + 11, 2654435761) >>> 13) & 1;       // the i-th bit of a stream that never changes
/* zeros and ones along a path. path(u) -> [x, y] for u 0..1; len: its length in px; o: {t, sp: px a second, gap: px between bits, size, col, p: how far the stream has come, a, from, vals: a list of numbers that run instead of the bits} */
function stream12(path, len, o) { const gap = o.gap || 30, sh = (o.t * (o.sp || 160)) / gap, n = Math.ceil(len / gap), z = o.size || 30, col = o.col || C.flare; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10 * K; const b0 = Math.floor(sh), f = sh - b0; for (let i = 0; i <= n; i++) { const u = (i + f) * gap / len; if (u < 0 || u > 1 || (o.p !== undefined && u > o.p) || (o.from !== undefined && u < o.from)) continue; const q = path(u), e = Math.min(1, u * 12, (1 - u) * 12), b = bit12(((i - b0) % 4096 + 4096) % 4096); ctx.globalAlpha = (o.a === undefined ? 1 : o.a) * e; text(o.vals ? String(o.vals[((i - b0) % o.vals.length + o.vals.length) % o.vals.length]) : String(b), q[0], q[1], o.vals || b ? mix(col, '#ffffff', 0.45) : col, F.SN(z)); } ctx.restore(); }
const lineP12 = (x0, y0, x1, y1) => (u) => [mixN(x0, x1, u), mixN(y0, y1, u)];
/* the link to the ground: a glass pipe from (x0, y0) to (x1, y1), w px thick, with bits inside; o: {open: 0..1, t, col, sp, p} */
function pipe12(x0, y0, x1, y1, w, o) {
  o = o || {}; const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), op = o.open === undefined ? 1 : o.open, col = o.col || C.flare, p = o.p === undefined ? 1 : clamp(o.p), l = L * p; if (l < 4) return; ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); const g = ctx.createLinearGradient(0, -w / 2, 0, w / 2); g.addColorStop(0, 'rgba(215,232,255,.55)'); g.addColorStop(0.18, 'rgba(120,160,225,.18)'); g.addColorStop(0.8, 'rgba(60,90,150,.20)'); g.addColorStop(1, 'rgba(200,222,255,.42)'); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 18 * K; rrect(0, -w / 2, l, w, w / 2); ctx.fillStyle = 'rgba(8,14,32,.72)'; ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(220,234,255,.75)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.save(); ctx.clip(); const z = Math.min(34, w * 0.62), rows = Math.max(1, Math.floor(w / (z * 1.05)));
  if (op > 0.02) { ctx.globalAlpha *= op; ctx.fillStyle = rgba(col, 0.28); ctx.fillRect(0, -w / 2, l, w); const flip = Math.abs(a) > Math.PI / 2; for (let r = 0; r < rows; r++) { const yy = (r - (rows - 1) / 2) * z * 1.02, gap = z * 0.95, sh = ((o.t || 0) * (o.sp || 190) + r * 13) / gap, b0 = Math.floor(sh), f = sh - b0; for (let i = -1; i <= l / gap + 1; i++) { const b = bit12(((i - b0) % 997 + 997) % 997 + r * 997); ctx.save(); ctx.translate((i + f) * gap, yy); ctx.rotate(-a); text(String(b), 0, 0, b ? '#ffe9dc' : mix(col, '#ffffff', 0.12), F.SN(Math.round(z * 0.86))); ctx.restore(); } } } ctx.restore(); ctx.restore();
}
/* the satellite's memory: a rack of nx x ny pictures. n: how many are in it (a fraction = one is coming); sent: how many of the oldest have left (their places are empty); lost: 0..1 of the ones after them are struck out. Real pictures (crops of the Landsat and field pictures) */
function memory12(x, y, w, h, nx, ny, n, o) {
  o = o || {}; glass(x - 18, y - 18, w + 36, h + 36, { a: 0.82, edge: o.edge }); const g = 9, cw = (w - g * (nx - 1)) / nx, ch = (h - g * (ny - 1)) / ny, at0 = (i) => ({ x: x + (i % nx) * (cw + g), y: y + h - ch - Math.floor(i / nx) * (ch + g), w: cw, h: ch }); for (let i = 0; i < nx * ny; i++) { const px = x + (i % nx) * (cw + g), py = y + h - ch - Math.floor(i / nx) * (ch + g), u = clamp(n - i); ctx.save(); rrect(px, py, cw, ch, 6); ctx.fillStyle = 'rgba(120,150,210,.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,240,.3)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); const gone = clamp((o.sent || 0) - i); if (u <= 0 || gone >= 1) continue; const L = clamp((o.lost || 0) * (nx * ny - (o.sent || 0)) - (i - (o.sent || 0))); ctx.save(); ctx.globalAlpha *= u * (1 - gone); ctx.translate(0, -26 * (1 - eo3(u))); show12(thumb12(i), px, py, cw, ch, { r: 6, soft: 1, a: 1 - 0.86 * L, sw: Math.min(192, 108 * cw / ch), sh: Math.min(108, 192 * ch / cw) }); if (L > 0) { ctx.globalAlpha *= L; ctx.strokeStyle = C.d; ctx.lineWidth = 3.5; rrect(px, py, cw, ch, 6); ctx.stroke(); line(px + cw * 0.3, py + ch * 0.25, px + cw * 0.7, py + ch * 0.75, C.d, 5); line(px + cw * 0.7, py + ch * 0.25, px + cw * 0.3, py + ch * 0.75, C.d, 5); } ctx.restore(); } return at0;
}
const thumb12 = (i) => { const q = [[0, 0], [640, 60], [200, 760], [1100, 300], [40, 420], [760, 640], [420, 300], [1240, 0], [560, 900], [0, 960], [900, 900], [340, 40]][i % 12]; return src12('port', { x: q[0], y: q[1], w: 384, h: 216, nx: 192 }); };
/* one orbit of the satellite in gigabits: 17 minutes of imaging, compressed by `ratio`, against `link` minutes of contact at 560 Mbit/s -> {raw, comp, down, need: minutes, needRaw} */
const budget12 = (ratio, link, min) => { const raw = K12.S2_RAW * 60 * (min || K12.S2_IMG) / 1e9, d = K12.S2_DOWN * 60 / 1e9; return { raw: raw, comp: raw / ratio, down: d * link, need: raw / ratio / d, needRaw: raw / d }; };
function bar12(x, y, w, h, u, col, o) { o = o || {}; const hh = h * clamp(u, 0, 1); ctx.save(); rrect(x, y, w, h, 10); ctx.fillStyle = 'rgba(12,20,42,.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,212,255,.35)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.clip(); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, mix(col, '#ffffff', 0.35)); g.addColorStop(1, mix(col, '#0a1430', 0.2)); ctx.fillStyle = g; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.fillRect(x, y + h - hh, w, hh); ctx.restore(); return y + h - hh; }

/* ------------------------------------------------------------------ things */
function dish12(x, y, s, ang, col) {    // a ground station's dish, base at (x, y), s = its scale (1 = 150 px high), ang = where it looks, degrees from straight up (+ = right)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 18 * K; const m = ctx.createLinearGradient(-30, 0, 30, 0); m.addColorStop(0, '#e6ecf7'); m.addColorStop(1, '#55627f'); ctx.fillStyle = m; ctx.beginPath(); ctx.moveTo(-10, -66); ctx.lineTo(10, -66); ctx.lineTo(26, 0); ctx.lineTo(-26, 0); ctx.closePath(); ctx.fill(); rrect(-40, -8, 80, 14, 5); ctx.fill(); ctx.translate(0, -72); ctx.rotate(ang * D2R); line(0, -14, 0, -72, '#aebbd4', 4); line(-46, -30, 0, -72, '#8c9bb8', 3); line(46, -30, 0, -72, '#8c9bb8', 3);
  const g = ctx.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#b9c6de'); g.addColorStop(1, '#62708f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-72, -40); ctx.quadraticCurveTo(0, 34, 72, -40); ctx.quadraticCurveTo(0, -14, -72, -40); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -40, 72, 11, 0, 0, 7); ctx.fillStyle = 'rgba(28,40,70,.85)'; ctx.fill(); ctx.strokeStyle = '#eef3fc'; ctx.lineWidth = 3; ctx.stroke(); dot(0, -74, 7, col || C.flare); ctx.restore();
}
function eye12(x, y, r, look) {         // an eye from the front; look: [-1..1, -1..1]
  look = look || [0, 0]; ctx.save(); const lid = () => { ctx.beginPath(); ctx.moveTo(x - r * 1.62, y); ctx.quadraticCurveTo(x - r * 0.5, y - r * 1.55, x + r * 0.55, y - r * 0.98); ctx.quadraticCurveTo(x + r * 1.25, y - r * 0.6, x + r * 1.62, y + r * 0.08); ctx.quadraticCurveTo(x + r * 0.55, y + r * 1.2, x - r * 0.35, y + r * 0.9); ctx.quadraticCurveTo(x - r * 1.1, y + r * 0.62, x - r * 1.62, y); ctx.closePath(); }; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 30 * K; lid(); ctx.fillStyle = '#e9e6e2'; ctx.fill(); ctx.restore(); ctx.save(); lid(); ctx.clip(); const ix = x + r * 0.22 * look[0], iy = y + r * 0.12 * look[1], R0 = r * 0.80; let g = ctx.createRadialGradient(ix, iy + R0 * 0.25, R0 * 0.2, ix, iy, R0); g.addColorStop(0, '#8fc4dc'); g.addColorStop(0.55, '#3f83a8'); g.addColorStop(0.9, '#1d4a68'); g.addColorStop(1, '#0c2234'); dot(ix, iy, R0, g); const rn = K12.rng(4); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, r0 = R0 * (0.40 + 0.1 * rn()), r1 = R0 * (0.72 + 0.2 * rn()); line(ix + r0 * Math.cos(a), iy + r0 * Math.sin(a), ix + r1 * Math.cos(a), iy + r1 * Math.sin(a), 'rgba(' + (i % 3 ? '190,230,245' : '12,40,60') + ',.35)', r * 0.02); } dot(ix, iy, R0 * 0.40, '#04070d'); dot(ix - R0 * 0.26, iy - R0 * 0.34, R0 * 0.15, 'rgba(255,255,255,.92)'); g = ctx.createLinearGradient(0, y - r * 1.2, 0, y - r * 0.2); g.addColorStop(0, 'rgba(20,10,14,.75)'); g.addColorStop(1, 'rgba(20,10,14,0)'); ctx.fillStyle = g; ctx.fillRect(x - 2 * r, y - 2 * r, 4 * r, 3 * r); ctx.restore(); lid(); ctx.strokeStyle = '#c9967f'; ctx.lineWidth = r * 0.08; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function calc12(x, y, s, str, col) {    // a calculator: the reader that measures. (x, y) its middle, s = its height, str on its display
  const w = s * 0.72; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 26 * K; let g = ctx.createLinearGradient(0, y - s / 2, 0, y + s / 2); g.addColorStop(0, '#5a6a8c'); g.addColorStop(1, '#27324e'); ctx.fillStyle = g; rrect(x - w / 2, y - s / 2, w, s, s * 0.09); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(225,236,255,.7)'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#0a1424'; rrect(x - w * 0.41, y - s * 0.42, w * 0.82, s * 0.24, s * 0.03); ctx.fill(); ctx.restore(); if (str) text(ltr(str), x + w * 0.36, y - s * 0.295, col || C.c, F.SN(Math.round(Math.min(s * 0.17, w * 0.72 / (str.length * 0.6)))), 'right'); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { ctx.fillStyle = i === 3 ? C.star : '#d5ddee'; rrect(x - w * 0.40 + i * w * 0.21, y - s * 0.12 + j * s * 0.145, w * 0.165, s * 0.105, s * 0.02); ctx.fill(); }
}
function file12(x, y, w, h, col, str) { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 18 * K; const c = Math.min(w, h) * 0.24, x0 = x - w / 2, y0 = y - h / 2, g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#f2f6ff'); g.addColorStop(1, '#b4c1dc'); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w - c, y0); ctx.lineTo(x0 + w, y0 + c); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.beginPath(); ctx.moveTo(x0 + w - c, y0); ctx.lineTo(x0 + w - c, y0 + c); ctx.lineTo(x0 + w, y0 + c); ctx.closePath(); ctx.fillStyle = '#8391b2'; ctx.fill(); ctx.fillStyle = col; ctx.fillRect(x0, y0 + h * 0.80, w, h * 0.20); ctx.restore(); if (str) text(str, x, y + h * 0.02, '#152038', F.SN(Math.round(Math.min(h * 0.26, w * 1.3 / Math.max(str.length, 2))))); }
/* the 3-D satellite drawn once and used as a picture: (x, y) its middle, s = the width of its frame in px. o as G3.sat; key names the view */
function sat12(key, x, y, s, o) { const c = once12('sat' + key + K, () => { const c2 = document.createElement('canvas'); c2.width = Math.round(W * K); c2.height = Math.round(H * K); const keep = ctx; ctx = c2.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); try { G3.sat(Object.assign({ cam: [3.6, 2.4, 6.2], look: [0, 0, 0], fov: 34, sun: [-0.5, 0.75, 0.6] }, o || {})); } finally { ctx = keep; } return { cv: c2 }; }); ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c.cv, x - s / 2, y - s * 9 / 32, s, s * 9 / 16); ctx.restore(); }

/* ------------------------------------------------------------------ the satellite and its strip, on the real Earth */
function track12(lat, lon, hdg, r, u) {
  const a = lat * D2R, b = lon * D2R, h = hdg * D2R, U0 = G3.ll(lat, lon), N = [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], Ea = [-Math.sin(b), 0, -Math.cos(b)], F0 = G3.add(G3.mul(N, Math.cos(h)), Ea, Math.sin(h)), c = Math.cos(u || 0), s = Math.sin(u || 0), U = G3.add(G3.mul(U0, c), F0, s), Fw = G3.add(G3.mul(F0, c), U0, -s), Rr = G3.cross(Fw, U);
  return { S: G3.mul(U, r), U: U, F: Fw, R: Rr, m: (v) => [0, 1, 2].map((i) => Fw[i] * v[0] + U[i] * v[1] + Rr[i] * v[2]) };
}
/* Sentinel-2 at 786 km over a strip 290 km wide, both to scale (the satellite itself is drawn large: 'not to scale'). u: radians flown, from: where the strip starts (radians), o: {lat, lon, hdg, sun, cam: from the ground point, in own axes (forward, up, right), Earth radii, look, fov, p: how much of the width is lit, sat: 0 hides it, size: px of the satellite, earth}.
   Returns {P: projector, sat: {x, y}, L, R: the two ends of the line it takes now, at(u, side -1..1) -> px of a ground point} */
function strip12(u, o) {
  o = o || {}; const r = 1 + 786 / RE, half = 145 / RE, T0 = track12(o.lat, o.lon, o.hdg, 1, (o.ref === undefined ? u : o.ref)), cam = G3.add([0, 0, 0], T0.m(G3.add([0, 1, 0], o.cam || [-0.24, 0.20, 0.20]))), look = T0.m(G3.add([0, 1, 0], o.look || [0.035, 0.052, 0])), sun = T0.m(o.sun || [0.30, 0.75, -0.55]); const P = G3.earth(Object.assign({ cam: cam, look: look, up: T0.U, fov: o.fov || 34, sun: sun, sky: 'still', clouds: 0.35 }, o.earth || {}));
  const gp = (v, sd) => { const q = track12(o.lat, o.lon, o.hdg, 1, v); return G3.mul(G3.add(G3.mul(q.U, Math.cos(half * sd)), q.R, Math.sin(half * sd)), 1.0006); }, w = o.p === undefined ? 1 : o.p, n = 40, a = o.from === undefined ? u - 0.12 : o.from, pts = [], lf = [], rt = []; for (let i = 0; i <= n; i++) { const v = mixN(a, u, i / n); lf.push(P(gp(v, -w))); rt.push(P(gp(v, w))); }
  const poly = lf.concat(rt.slice().reverse()); ctx.save(); ctx.beginPath(); poly.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fillStyle = rgba(C.star, 0.20); ctx.fill(); ctx.restore(); [lf, rt].forEach((q) => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.shadowColor = C.star; ctx.shadowBlur = 12 * K; ctx.beginPath(); q.forEach((z, i) => (i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y))); ctx.stroke(); ctx.restore(); });
  const S0 = P(track12(o.lat, o.lon, o.hdg, r, u).S), L = lf[n], R = rt[n]; if (o.sat !== 0) { ctx.save(); const g = ctx.createLinearGradient(S0.x, S0.y, (L.x + R.x) / 2, (L.y + R.y) / 2); g.addColorStop(0, rgba(C.star, 0.42)); g.addColorStop(1, rgba(C.star, 0.10)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(S0.x, S0.y); ctx.lineTo(L.x, L.y); ctx.lineTo(R.x, R.y); ctx.closePath(); ctx.fill(); ctx.restore(); glowLine(L.x, L.y, R.x, R.y, '#fff3cf', 6); sat12('fly' + (o.view || ''), S0.x, S0.y, o.size || 420, o.satView); } return { P: P, sat: S0, L: L, R: R, at: (v, sd) => P(gp(v, sd)) };
}

/* ------------------------------------------------------------------ the five topics */
const LINK12 = [{ q: 'How does an image become a table of numbers?', s: 'numbers', col: C.a }, { q: 'How do you see detail when every pixel is nearly the same shade?', s: 'contrast', col: C.b }, { q: 'How do you clean noise without erasing detail?', s: 'noise', col: C.e }, { q: 'How do you shrink a file and get it back exactly?', s: 'exact', col: C.c }, { q: 'What do you give up to shrink it tenfold, and who decides?', s: 'give up', col: C.d }];
function link12(k, x, y, r, o) {        // the round sign of topic k + 1: 0 a grid of numbers, 1 a histogram that spreads, 2 noise and the window that cleans it, 3 one file folded and back, 4 a block with its dropped patterns. o: {t, on: false = dim, glow}
  o = o || {}; const t = o.t || 0, col = LINK12[k].col, s = r / 50; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.on === false) ctx.globalAlpha *= 0.5; ctx.save(); ctx.shadowColor = o.glow ? col : 'rgba(0,3,12,.7)'; ctx.shadowBlur = (o.glow ? 30 : 16) * K; const g0 = ctx.createRadialGradient(-14, -18, 4, 0, 0, 54); g0.addColorStop(0, '#1c2a4d'); g0.addColorStop(1, '#080e20'); dot(0, 0, 50, g0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 47, 0, 7); ctx.clip();
  if (k === 0) { [52, 101, 134, 238].forEach((v, i) => { const a = -33 + (i % 2) * 33, b = -33 + (i >> 1) * 33; ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fillRect(a + 0.8, b + 0.8, 31.4, 31.4); text(String(v), a + 16.5, b + 17.5, v > 118 ? '#101726' : '#eef2fb', F.SN(17)); }); }
  if (k === 1) { const u = 0.5 - 0.5 * Math.cos(t * 1.3); for (let i = 0; i < 15; i++) { const h0 = 58 * Math.exp(-Math.pow((i - 7) / 3.4, 2)) * (0.75 + 0.35 * Math.sin(i * 2.3)), px = (i - 7) * mixN(2.5, 5.4, u); ctx.fillStyle = mix(C.b, '#ffffff', i / 22); ctx.fillRect(px - 1.9, 26 - h0, 3.4, h0); } line(-42, 28, 42, 28, C.text, 3); }
  if (k === 2) { const rn = K12.rng(8); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const a = -44 + i * 11, b = -44 + j * 11, z = rn(), v = i + j < 7 ? 96 : 168, n = z < 0.12 ? 0 : z > 0.88 ? 255 : v, cl = i < 4; const g = cl ? v : n; ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(a, b, 10.6, 10.6); } ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.strokeRect(-11, -11, 33, 33); }
  if (k === 3) { [-27, 27].forEach((a) => { ctx.fillStyle = '#e9f0fb'; ctx.beginPath(); ctx.moveTo(a - 11, -27); ctx.lineTo(a + 4, -27); ctx.lineTo(a + 11, -20); ctx.lineTo(a + 11, 8); ctx.lineTo(a - 11, 8); ctx.closePath(); ctx.fill(); [-16, -9, -2].forEach((b, i) => line(a - 6.5, b, a + (i === 2 ? 1 : 6.5), b, '#4a5a80', 2.6)); }); line(-7, -13, 7, -13, C.c, 4.6); line(-7, -4, 7, -4, C.c, 4.6); rrect(-8, 20, 16, 16, 3); ctx.fillStyle = C.c; ctx.fill(); ctx.strokeStyle = 'rgba(226,234,252,.8)'; ctx.lineWidth = 2.6; [-1, 1].forEach((q) => { ctx.beginPath(); ctx.moveTo(q * 27, 13); ctx.quadraticCurveTo(q * 26, 27, q * 13, 28); ctx.stroke(); }); }
  if (k === 4) { const m = 5 + Math.round(3 * Math.sin(t * 1.4)); dct12(-34, -34, 68, { a: (q) => ((q % 8) + (q >> 3) < m ? 1 : 0.05) }); }
  ctx.restore(); circle(0, 0, 49, col, o.glow ? 5 : 3.5); ctx.restore();
}
/* the five signs on one line in reading order; o: {p: how far it is built, on(k): brightness 0..1, r, t, num: 1 = numbers under them}. x0, x1: the centres of the first and the last in reading order. Returns X(k) */
function chain12(y, x0, x1, o) {
  o = o || {}; const r = o.r || 46, p = o.p === undefined ? 1 : clamp(o.p), Xk = (k) => X(mixN(x0, x1, k / 4)), on = o.on || (() => 1); for (let k = 0; k < 4; k++) { const a = Xk(k), b = Xk(k + 1), sg = Math.sign(b - a), u = clamp(p * 5 - k - 0.6); if (u > 0) glowArrow(a + sg * (r + 8), y, a + sg * (r + 8) + (b - a - sg * (2 * r + 16)) * u, y, 'rgba(214,226,250,.85)', Math.max(4, r * 0.1)); } for (let k = 0; k < 5; k++) { const u = eo3(clamp(p * 5 - k)); if (u <= 0) continue; const x = Xk(k), b = on(k); ctx.save(); ctx.translate(x, y); ctx.scale(0.5 + 0.5 * u, 0.5 + 0.5 * u); ctx.translate(-x, -y); ctx.globalAlpha *= u; link12(k, x, y, r, { t: o.t, on: b > 0.3, glow: b > 0.95 }); ctx.restore(); if (o.num) grp(u, () => badge(k + 1, x, y + r + 28, 18, LINK12[k].col, b > 0.3)); } return Xk;
}
const FX12 = { init() { Object.keys(CACHE12).forEach((k) => delete CACHE12[k]); } };      // call it in VIDEO.init, after G3.init()
