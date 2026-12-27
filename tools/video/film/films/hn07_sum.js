/* Chapter 7, the closing film, which is also the end of the course. The two questions of the opening get their answers: light that came back, and four things that compete. Then Landsat Island again, and the idea
   behind it: first how a thing is different, only then how big it is. After that the whole satellite of the course, as one chain of causes, and seven questions for every satellite.
   Voice alone: no music and no effects under words. */
FILM({
  name: 'סיום הפרק והקורס: מה קובע כמה רואים, ואיך הכול מתחבר',
  about: 'סיום פרק 7, וסיום הקורס: מה לוויין רואה מהחלל, מה קובע כמה פרטים הוא רואה, איך מגלים אי שקטן מפיקסל אחד, ואיך כל החלטה בלוויין שלנו נשענת על אחרת',
  sources: ['NASA Earth Observatory: Landsat Island', 'Copernicus Sentinel-1, Sentinel-2', 'NASA, Earth in 4K (jsc2023m000111)', 'NASA GIBS: Terra MODIS, 7.2023', 'USDA NAIP / USGS'],
  clips: {
    city7s: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2539.4, d: 11.5, vf: 'hflip,vflip', credit: 'NASA' },
    dawn7s: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 3001.5, d: 13.4, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'סיום פרק 7 · השאלה הראשונה', 'מה לוויין רואה מהחלל'], ['a2-0.4', 'סיום פרק 7 · השאלה השנייה', 'מה קובע כמה פרטים רואים'],
    ['b1-0.4', 'סיום פרק 7 · דוגמה', 'האי שהתגלה מהחלל'], ['b2-0.4', 'סיום פרק 7', 'אותו רעיון, גם באש ובמים'], ['b3-0.4', 'סיום פרק 7', 'מה שלא תלוי בנו'],
    ['c1-0.4', 'סיום הקורס', 'הלוויין השלם'], ['c3-0.4', 'סיום הקורס', 'שבע שאלות לכל לוויין'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew (the captions), quiet seconds after] */
  rows: [
    ['s0', 'This is the end of chapter seven, and of the whole course. At the beginning of the chapter we asked two questions. |q1| What does a satellite see from space? |q2| And what decides how small a thing it can see? Now we can put the answers together. Then we will go back to the |isle| island that was found from space. And at the end, we will look once more at the |whole| satellite we have built.',
      'הגענו לסוף פרק 7, ולסוף הקורס. בתחילת הפרק שאלנו שתי שאלות. |q1| מה לוויין רואה מהחלל? |q2| ומה קובע כמה פרטים הוא יכול לראות? עכשיו אפשר לחבר את התשובות. אחר כך נחזור אל |isle| האי שהתגלה מהחלל. ובסוף נסתכל עוד פעם אחת על |whole| הלוויין שבנינו.', 1.0],
    ['a1', "Let's start with the first question. A satellite sees light that came back from the |ground| ground. Its camera divides the ground into |pixels| pixels, and the light into |colors| colours. Every material sends the colours back in its own way, and much of the difference is in a colour that our |eyes| eyes cannot see. So a pond and a field look |alike| the same to us, but not to the |sat| satellite.",
      'נתחיל בשאלה הראשונה. לוויין רואה אור שחזר |ground| מהקרקע. המצלמה שלו מחלקת את הקרקע |pixels| לפיקסלים, ואת האור |colors| לצבעים. כל חומר מחזיר את הצבעים בדרך משלו, וחלק גדול מההבדל נמצא בצבע |eyes| שהעין לא רואה. לכן בריכה ושדה נראים לנו |alike| אותו דבר, אבל לא |sat| ללוויין.', 1.4],
    ['a2', 'And how small a thing can it see? Four things compete. The mirror is small, so it |smear| smears the light. The pixel |mix| mixes everything that is inside it. The noise |hide| hides small differences. And when the satellite turns a little, it |drag| drags the picture sideways. The |weak| weakest of the four decides. So if we improve one of the other three, we pay a lot, and gain almost nothing.',
      'וכמה פרטים הוא רואה? ארבעה דברים מתחרים על התשובה. המראה קטנה, ולכן היא |smear| מורחת את האור. הפיקסל |mix| מערבב את כל מה שבתוכו. הרעש |hide| מסתיר הבדלים קטנים. וכשהלוויין מסתובב קצת, |drag| התמונה נמרחת הצידה. |weak| החלש מבין הארבעה קובע. לכן מי שמשפר אחד מהשלושה האחרים משלם הרבה, וכמעט לא מרוויח.', 4.8],
    ['b1', "Now back to Betty Fleming's |isle| island. One pixel of that picture was |eighty| eighty metres wide, and the |rock| rock was only twenty-five by forty-five. So how was it found? Not because it was big, but because it was |diff| different: a bright rock, in an almost black |sea| sea.",
      'עכשיו נחזור |isle| לאי של Betty Fleming. רוחבו של פיקסל אחד בתמונה ההיא היה |eighty| 80 מטרים, |rock| והסלע היה רק 25 על 45. אז איך הוא התגלה? לא כי היה גדול, אלא כי היה |diff| שונה: סלע בהיר, בתוך |sea| ים כמעט שחור.', 1.4],
    ['b2', 'The same idea finds a fire under |smoke| smoke, and water under |clouds| clouds. First we ask how a thing is |ask| different from everything around it. Only then do we ask how |big| big it is.',
      'אותו רעיון מגלה אש מתחת |smoke| לעשן, ומים מתחת |clouds| לעננים. קודם שואלים במה הדבר |ask| שונה מכל מה שסביבו. ורק אחר כך שואלים כמה הוא |big| גדול.', 5.6],
    ['b3', 'And some things are not up to us. The air adds light of its |air| own, so we take it away. Clouds cover the ground, so we |wait| come back again and again. And at night we have to bring our own |night| wave. But that is already another satellite.',
      'ויש דברים שלא תלויים בנו. האוויר מוסיף אור |air| משלו, ולכן מחסירים אותו. עננים מכסים את הקרקע, ולכן |wait| חוזרים שוב ושוב. ובלילה צריך להביא |night| גל משלנו. אבל זה כבר לוויין אחר.', 1.6],
    ['c1', 'Seven chapters ago, all we had was a |customer| customer with fields. Today we have a whole |sat| satellite, and every choice in it leans on another. The |height| height of the orbit decided the size of a pixel. The |pixel| pixel decided how many bits there are in a picture. The |bits| bits decided how strong the transmitter must be. And the |tx| transmitter decided how much heat has to get out.',
      'לפני שבעה פרקים היה לנו רק |customer| לקוח עם שדות. היום יש לנו |sat| לוויין שלם, וכל החלטה בו נשענת על אחרת. |height| גובה המסלול קבע מה גודל הפיקסל. |pixel| הפיקסל קבע כמה ביטים יש בתמונה. |bits| הביטים קבעו כמה חזק המשדר צריך להיות. |tx| והמשדר קבע כמה חום צריך להוציא.', 1.4],
    ['c2', 'This is space |eng| engineering. You do not choose the best of every |part| part. You build a whole that |works| works.',
      'זו |eng| הנדסת חלל. לא בוחרים |part| בכל מקום את החלק הטוב ביותר. בונים מערכת שלמה |works| שעובדת.', 5.0],
    ['c3', 'So take any satellite you read about, and ask it |ask| seven questions. Where does it |q1| fly? What |q2| pushes it? Where does its |q3| electricity come from? Which way does it |q4| face? How |q5| hot is it? How does it |q6| talk? And what does it |q7| see? Now you will understand the |end| answers.',
      'קחו כל לוויין שתקראו עליו, ושאלו אותו |ask| שבע שאלות. איפה הוא |q1| טס? מה |q2| דוחף אותו? מאיפה |q3| החשמל שלו? לאן הוא |q4| פונה? כמה |q5| חם לו? איך הוא |q6| מדבר? ומה הוא |q7| רואה? עכשיו תבינו גם את |end| התשובות.', 1.8],
    ['r2', 'And now it is |you| your turn. First, connect the concept |map| map of the chapter. Then our customer has a new |want| request: a picture that is twice as sharp, to see the |trees| rows of trees in an orchard. What will you have to |give| give up for it?',
      'ועכשיו |you| תורכם. קודם חברו את |map| מפת המושגים של הפרק. אחר כך |want| ללקוח שלנו יש בקשה חדשה: תמונה חדה פי שניים, כדי לראות |trees| שורות של עצים בפרדס. על מה תצטרכו |give| לוותר בשבילה?', 2.2]
  ],
  scenes: function (F) {
    var S = window.Sat3, E = window.Eye, C = F.C, X = F.x, D = Math.PI / 180, RED = '#ff7a6a', LEFT = [96, 190, 1110, 740], AT = { field: [345, 183], pond: [440, 170] };      /* two places in the picture of the farms: the same as in the first demonstration */
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function frame(b, col, w, al) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.strokeRect(b[0], b[1], b[2], b[3]); }); }
    function plate(text, x, y, s, col, al, a) { var w = F.wide(text, s, 700); a = a || 'center'; box([a === 'center' ? x - w / 2 - 18 : a === 'left' ? x - 18 : x - w - 18, y - s * 0.92, w + 36, s * 1.3], 16, 'rgba(4,8,20,.7)', al); F.text(text, x, y, { s: s, w: 700, a: a, c: col, al: al }); }
    function clipped(b, r, al, fn) { alpha(al, function () { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.clip(); fn(); }); }
    /* a canvas, or a piece of it (in its own pixels), in the box b; hard: every pixel stays a square */
    function put(c, b, al, part, hard, round) { if (!c) return; clipped(b, round == null ? 20 : round, al == null ? 1 : al, function () { part = part || [0, 0, c.width, c.height]; X.imageSmoothingEnabled = !hard; X.imageSmoothingQuality = 'high'; X.drawImage(c, part[0], part[1], part[2], part[3], b[0], b[1], b[2], b[3]); }); }
    /* a picture by its name, or a piece of it as shares of its width and height */
    function pic(name, b, al, part, round) { var im = F.img(name), p = part || [0, 0, 1, 1]; if (im) put(im, b, al, [p[0] * im.naturalWidth, p[1] * im.naturalHeight, p[2] * im.naturalWidth, p[3] * im.naturalHeight], false, round); }
    /* the first picture gives place to the second from right to left */
    function wipe(b, u, first, second) { first(); if (u <= 0) return; X.save(); X.beginPath(); X.rect(b[0] + b[2] * (1 - u), b[1] - 4, b[2] * u + 4, b[3] + 8); X.clip(); second(); X.restore(); if (u < 1) F.poly([[b[0] + b[2] * (1 - u), b[1]], [b[0] + b[2] * (1 - u), b[1] + b[3]]], '#ffffff', 6, { al: 0.95 }); }
    /* our satellite, its middle at x, y of the frame */
    function sat(x, y, dist, o, al) { alpha(al == null ? 1 : al, function () { F.sat(Object.assign({ stars: 0, sat: { wing: 44 }, q: S.turn([1, 0.3, 0], 4), cam: { yaw: 130, pitch: 12, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, o)); }); }

    /* ---- the farms, 5.6 by 3.5 km, as Sentinel-2 measured them ---- */
    var made = {}, HI = { red: 0.28, green: 0.28, blue: 0.28, nir: 0.7 }, INK = { blue: [0.42, 0.62, 1], green: [0.42, 0.95, 0.56], red: [1, 0.5, 0.45], nir: [0.8, 0.66, 1] };
    function farms(k) {      /* 'eye': as we see them, or one band in its own colour */
      if (made[k]) return made[k]; var o = E.farm(); if (!o) return null;
      return made[k] = E.fill(E.sheet(o.w, o.h), function (i, q) { if (k === 'eye') { q[0] = E.tone(o.red[i], 0.28); q[1] = E.tone(o.green[i], 0.28); q[2] = E.tone(o.blue[i], 0.28); } else { var v = E.tone(o[k][i], HI[k], k === 'nir' ? 0.85 : 0.6), c = INK[k]; q[0] = v * c[0]; q[1] = v * c[1]; q[2] = v * c[2]; } }).c;
    }
    /* a piece of the farms in a round window: p its middle, half: how many pixels from the middle to the edge */
    function lens(k, p, half, w) { var c = farms(k), z = w[2] / half; if (c) { X.imageSmoothingQuality = 'high'; X.drawImage(c, w[0] - p[0] * z, w[1] - p[1] * z, c.width * z, c.height * z); } }
    /* the same farms through the air: 'haze' as they arrive, 'clean' after the light of the air was taken away */
    var RAY = { blue: 0.155, green: 0.09, red: 0.045 }, DARK = [162, 21];
    function veiled(k) {
      if (made[k]) return made[k]; var o = E.farm(), a; if (!o) return null;
      a = ['red', 'green', 'blue'].map(function (b) { var m = E.band(b)[1] / 550, ta = 0.5 * Math.pow(m, -1.2), add = 0.381 * RAY[b] + 0.065 * ta, pass = Math.exp(-(0.5 * RAY[b] + 0.16 * ta) * 2.22); return [o[b], pass, add - (k === 'clean' ? add + (E.at(o, b, DARK[0], DARK[1], 2) - 0.01) * pass : 0)]; });
      return made[k] = E.fill(E.sheet(o.w, o.h), function (i, q) { a.forEach(function (b, j) { q[j] = E.tone(b[0][i] * b[1] + b[2], 0.28); }); }).c;
    }

    /* ---- the same fields in Kansas, spoiled in one of four ways: 240 by 160 pixels of 5 metres ---- */
    var W = 240, H = 160, land = null;
    function ground() {
      if (land) return land; var r = E.read('fields-3km'), c, x, d, i, v; if (!r) return null; c = document.createElement('canvas'); c.width = W; c.height = H; x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(r.im, r.w * 0.33, r.h * 0.33, r.w / 3, r.w / 3 * H / W, 0, 0, W, H);
      d = x.getImageData(0, 0, W, H).data; land = new Float32Array(W * H); for (i = 0; i < W * H; i++) { v = (0.5 * d[4 * i] + 0.5 * d[4 * i + 1]) / 255; land[i] = 0.004 + 0.2 * Math.pow(v, 2.1); } return land;
    }
    function spoiled(k) {
      if (made['s' + k]) return made['s' + k]; var a = ground(), w = W, h = H, b = E.bell(), g = E.electrons(1, 0.08, 5), c; if (!a) return null;
      if (k === 'smear') a = E.soft(a, W, H, 3); if (k === 'drag') a = E.smear(a, W, H, 15); if (k === 'mix') { c = E.coarse(a, W, H, 8); a = c.a; w = c.w; h = c.h; }
      return made['s' + k] = E.fill(E.sheet(w, h), function (i, q) { var v = a[i], e; if (k === 'hide') { e = v * g; v = (e + Math.sqrt(e + E.READ * E.READ) * b[(i * 11 + 5) & 65535]) / g; } q[0] = q[1] = q[2] = E.tone(v, 0.17, 0.6); }).c;
    }
    /* the harbour town through a mirror that smears by s metres, with pixels of p metres */
    function harbour(s, p) {
      var key = 'h' + [s, p].join('/'), r, n, ch, i, j, a, c, out; if (made[key]) return made[key]; r = E.read('see-harbor'); if (!r) return null; n = r.w * r.h; out = [];
      for (j = 0; j < 3; j++) { a = new Float32Array(n); for (i = 0; i < n; i++) a[i] = Math.pow(r.d[4 * i + j] / 255, 2.2); a = E.soft(a, r.w, r.h, s / 0.4583); c = E.coarse(a, r.w, r.h, p / 0.4583); out.push(c.a); }
      return made[key] = E.fill(E.sheet(c.w, c.h), function (i, q) { for (var j = 0; j < 3; j++) q[j] = Math.pow(out[j][i], 1 / 2.2); }).c;
    }

    /* ---- Landsat Island, measured by Sentinel-2B: 120 by 88 places of 10 metres, the island in the middle of a pixel of 80 ---- */
    var NOISE = 0.0011, IW = 120, IH = 88, IS = [60.3, 43.9], MIX = '#59636f';
    function isle(p) {
      var o = E.island(), c, a, bell, i, s, dark, top, cut, key = 'i' + p; if (!o) return null; if (made[key]) return made[key]; cut = new Float32Array(IW * IH); for (i = 0; i < IW * IH; i++) cut[i] = o.nir[(Math.floor(i / IW) + 5) * 132 + i % IW + 7];
      c = E.coarse(cut, IW, IH, p / 10); a = c.a; bell = E.bell(); for (i = 0; i < a.length; i++) a[i] += NOISE * bell[(i * 7 + 13) & 65535];
      s = Array.prototype.slice.call(a).sort(function (x, y) { return x - y; }); dark = s[s.length >> 1]; top = s[s.length - 1]; return made[key] = { w: c.w, h: c.h, c: E.fill(E.sheet(c.w, c.h), function (i, q) { q[0] = q[1] = q[2] = Math.pow(F.clamp((a[i] - dark + 5 * NOISE) / (top - dark + 5 * NOISE), 0, 1), 0.8); }).c };
    }
    /* the sea around the island in the box b, k: pixels of the frame for one place of 10 metres. Gives the square of the pixel with the island */
    function sea(b, k, al) { var o = isle(80), x = b[0] + b[2] / 2 - IS[0] * k, y = b[1] + b[3] / 2 - IS[1] * k; if (o) alpha(al == null ? 1 : al, function () { X.beginPath(); X.rect(b[0], b[1], b[2], b[3]); X.clip(); X.imageSmoothingEnabled = false; X.drawImage(o.c, x, y, o.w * 8 * k, o.h * 8 * k); }); return [x + 56 * k, y + 40 * k, 8 * k, 8 * k]; }
    /* one pixel of 80 metres with its rock. mix: 0 the sea with the rock, 1 one colour for all */
    function pixel(b, mix, al) { var im = F.img('film/rocks.jpg'); alpha(al == null ? 1 : al, function () { X.beginPath(); X.rect(b[0], b[1], b[2], b[3]); X.clip(); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 1, 1, 658, 658, b[0], b[1], b[2], b[3]); } alpha(mix, function () { X.fillStyle = MIX; X.fillRect(b[0], b[1], b[2], b[3]); }); }); }

    /* ---- fire under smoke, and water under clouds: the pictures of topic 6 ---- */
    var EYE = [0.03, 0.01, 0.9375, 0.48], HOT = [0.03, 0.51, 0.9375, 0.48], CLOUDS = [0, 0.519, 0.5, 0.4625];
    function flood() {
      if (made.flood) return made.flood; var r = E.read('see-radar'), w = 480, h = 346, n = w * h, lim = 15 / 35; if (!r) return null;
      return made.flood = E.fill(E.sheet(w, h), function (i, q) { var a = r.d[4 * i] / 255 < lim, v = r.d[4 * (n + i)] / 255, b = v < lim, g = Math.pow(F.clamp((v - 0.2) / 0.72), 1.25) * 0.62 + 0.06; if (b && !a) { q[0] = 0.2; q[1] = 0.68; q[2] = 1; } else if (b) { q[0] = 0.05; q[1] = 0.17; q[2] = 0.42; } else { q[0] = q[1] = q[2] = g; } }).c;
    }

    /* ---- a real month over Kansas, July 2023: one picture a day from Terra, and the share of cloud over its middle. The first day is at the top right ---- */
    var MONTH = [0, 1, 0, 1, 99, 100, 100, 88, 2, 40, 3, 1, 99, 7, 0, 1, 1, 6, 44, 58, 100, 0, 0, 1, 39, 13, 1, 56, 1, 0];
    function days(q) {      /* q: how much of the month has come, 0 to 1 */
      var im = F.img('ground/see-days'), w = 185, h = 146, i; if (!im) return; X.imageSmoothingQuality = 'high';
      for (i = 0; i < 30; i++) { var al = F.clamp(q * 34 - i, 0, 1), x = LEFT[0] + LEFT[2] - (i % 6 + 1) * w, y = 190 + Math.floor(i / 6) * h, b = [x + 4, y + 4, w - 8, h - 8], clean = MONTH[i] <= 20; if (al <= 0) continue; alpha(al * (clean ? 1 : 0.45), function () { X.save(); X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 12); X.clip(); X.drawImage(im, i % 10 * 80 + 1, 180 + Math.floor(i / 10) * 60 + 1, 78, 58, b[0], b[1], b[2], b[3]); X.restore(); if (clean) { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 12); X.lineWidth = 6; X.strokeStyle = C.mint; X.stroke(); } }); }
    }

    /* ---- a radar satellite, true to the size of Sentinel-1, and the waves that it sends and gets back ---- */
    function radar() {
      var o = [], tilt = S.turn([1, 0, 0], -35), i; function part(m, at, turn, size, x) { o.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
      part('box', [0, 0, 0], null, [3.4, 1.5, 1.7], { c: '#c8a04a', k: 1, metal: 0.85, r: 0.3, rep: [3, 2] }); part('box', [0, 0, -1.0], null, [2.2, 1.0, 0.3], { c: '#d5d9e0', metal: 0.4, r: 0.4 });
      for (i = -2; i <= 2; i++) { var n = S.move([{ M: S.mat([i * 2.46, 0, 1.35], null, [1, 1, 1]) }], [0, 0, 0], tilt)[0].M; o.push({ m: 'box', M: S.mat([n[12], n[13], n[14]], tilt, [2.38, 1.0, 0.1]), sz: [1, 1, 1], c: '#e9ecf1', r: 0.55, metal: 0.1 }); o.push({ m: 'box', M: S.mat([n[12], n[13], n[14] - 0.12], tilt, [2.3, 0.7, 0.08]), sz: [1, 1, 1], c: '#6b7383', r: 0.6, metal: 0.3 }); }
      [1, -1].forEach(function (s) { var q = S.turn([0, 1, 0], -58), k; part('box', [0, s * 1.2, -0.3], null, [0.12, 0.9, 0.12], { c: '#aab2c0', metal: 0.7, r: 0.35 }); for (k = 0; k < 5; k++) { part('box', [0, s * (2.55 + k * 1.78), -0.3], q, [2.35, 1.7, 0.05], { c: '#c9ccd2', r: 0.6 }); part('plate', [-0.031, s * (2.55 + k * 1.78), -0.32], q, [2.28, 1.64, 1], { k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, 7] }); } });
      return o;
    }
    function craft(x, y, dist) { F.sat({ stars: 0, sat: null, items: radar(), cam: { yaw: 140, pitch: 20, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.6, -0.75], shine: 1, amb: 0.3 }); }
    function pulses(p, q, col, al, back) {
      var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + (back ? Math.PI : 0), i;
      for (i = 0; i < 3; i++) { var u = (F.t * 0.4 + i / 3) % 1, c = back ? q : p, r = u * L, fade = Math.min(1, u * 6, (1 - u) * 6); alpha(al * fade, function () { X.beginPath(); X.arc(c[0], c[1], r, a - 0.2, a + 0.2); X.lineWidth = 7; X.strokeStyle = col; X.shadowColor = col; X.shadowBlur = 14; X.stroke(); }); }
    }

    /* a chain of causes at the right, from top to bottom: [moment, words, where it was learned] */
    function chain(l, c) {
      var x0 = 1800, y0 = 330, st = 132, now = -1; l.forEach(function (k, i) { if (F.t >= F.at(k[0])) now = i; });
      l.forEach(function (k, i) {
        var p = F.io(k[0], null, 0.6), y = y0 + i * st, on = i === now, last = i === l.length - 1; if (p <= 0) return; if (i) F.poly([[x0, y - st + 22], [x0, y - st + 22 + (st - 44) * F.eo(p)]], 'rgba(255,255,255,.45)', 5);
        F.dot(x0, y, on ? 17 : 12, last ? c : on ? C.sun : '#fff', { al: p, glow: on ? 18 : 0 }); F.text(k[1], x0 - 52, y + 16, { s: 56, w: 700, a: 'right', c: last ? c : on ? C.sun : C.w, al: p }); if (k[2]) F.text(k[2], x0 - 52, y + 62, { s: 35, w: 500, a: 'right', c: C.ink, al: p });
      });
    }
    /* the orchard with pixels of p metres; the photograph is 240 by 160 metres */
    /* rows of trees, 240 by 160 metres, as our satellite would bring them: first the smear of the mirror (s metres), then the pixel (p metres) */
    function orchard(p, s) {
      var key = 'o' + p, im = F.img('film/orchard.jpg'), w = 900, h = 600, m = 240 / 900, g, d, c, out = []; if (made[key]) return made[key]; if (!im) return null; g = document.createElement('canvas'); g.width = w; g.height = h; g = g.getContext('2d'); g.drawImage(im, 0, 0, w, h); d = g.getImageData(0, 0, w, h).data;
      for (var j = 0; j < 3; j++) { var a = new Float32Array(w * h); for (var i = 0; i < w * h; i++) a[i] = Math.pow(d[4 * i + j] / 255, 2.2); a = E.soft(a, w, h, s / m); c = E.coarse(a, w, h, p / m); out.push(c.a); }
      return made[key] = E.fill(E.sheet(c.w, c.h), function (k, q) { for (var j = 0; j < 3; j++) q[j] = F.clamp((Math.pow(out[j][k], 1 / 2.2) - 0.16) / 0.52); }).c;
    }

    /* ---- the edge of the air, photographed from the space station: a beam from the Sun to the field, and up to our camera ---- */
    function beam(down, up) {
      var P = [900, 830], Q = [1150, -60], I = [382, 352], a = [F.lerp(Q[0], P[0], down), F.lerp(Q[1], P[1], down)], b = [F.lerp(P[0], I[0], up), F.lerp(P[1], I[1], up)];
      F.photo('ch7/blue-air', { z: 1.06, y: 1, move: [0, 0] }); F.poly([Q, a], '#ffd166', 11, { al: 0.95, glow: 26 }); if (up > 0) F.poly([P, b], C.mint, 9, { al: 0.95, glow: 22 }); if (down >= 1) F.dot(P[0], P[1], 15, C.mint, { glow: 18 }); sat(356, 282, 17, { sun: [-0.5, 0.5, -0.6], shine: 0.9, amb: 0.34 });
    }
    var BAND = [['blue', 'כחול', '#8fb6ff', 1, 0], ['green', 'ירוק', '#7fe39c', 0, 0], ['red', 'אדום', '#ff8d84', 1, 1], ['nir', 'תת-אדום קרוב', '#d2b6ff', 0, 1]];
    var KINDS = ['smear', 'mix', 'hide', 'drag'], FLAWS = [['המראה', 'מורחת'], ['הפיקסל', 'מערבב'], ['הרעש', 'מסתיר'], ['הסיבוב', 'מושך הצידה']];

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () { F.clip('city7s', { speed: 1 }); F.shade('r', 0.6); F.title(0.3, 's0.q1-0.8', 'סיום פרק 7, וסיום הקורס', ['לווייני תצפית', 'וחישה מרחוק'], { y: 470, s: 108 }); } },
      { a: 's0.q1-0.6', fi: 0.9, draw: function () { var u = F.t - F.at('s0.q1-0.6'); F.space(); F.sat({ stars: 0.5, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + u * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.21, -0.01] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.say('s0.q1-0.1', 's0.isle-1.4', ['מה לוויין רואה', 'מהחלל?'], { y: 330, s: 84, cs: [C.sun, C.sun] }); F.say('s0.q2-0.1', 's0.isle-1.4', ['ומה קובע', 'כמה פרטים רואים?'], { y: 640, s: 76, cs: [C.mint, C.mint] }); } },
      { a: 's0.isle-1.2', fi: 0.9, draw: function () { var k = F.lerp(22.8, 24.6, F.lin('s0.isle-1.2', 's0.whole-2')), b = sea([-800, 0, 2720, 1080], k); F.shade('r', 0.75); ring([b[0] + b[2] / 2, b[1] + b[3] / 2], 152, F.io('s0.isle-0.3', null, 0.6), C.sun, 8); F.say('s0.isle-0.8', 's0.whole-2.9', ['האי שהתגלה', 'מהחלל'], { y: 470, s: 96, cs: [C.sun] }); } },
      { a: 's0.whole-2.7', fi: 0.9, draw: function () { var u = F.t - F.at('s0.whole-2.7'); F.sat({ under: [16, 30, 205, 700], clouds: 0.6, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.8), S.turn([1, 0.3, 0], 4)), cam: { yaw: 146, pitch: 10, dist: 8.4, fov: 34, at: [0, 0, 0], shift: [-0.2, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.26 }); F.shade('r', 0.6); F.say('s0.whole-2', 's0.end+0.8', ['הלוויין', 'שבנינו'], { y: 450, s: 112, cs: [null, C.sun] }); } },

      /* ---- the first question: light that came back, in squares and in colours ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { beam(F.go('a1.ground-3.9', 'a1.ground-2.2'), F.go('a1.ground-1.6', 'a1.ground+0.2')); F.shade('r', 0.66); F.say('a1.ground-2.6', 'a1.pixels-1.7', ['אור שחזר', 'מהקרקע'], { y: 470, s: 104, cs: [null, C.mint] }); } },
      { a: 'a1.pixels-1.5', fi: 0.8, draw: function () {
        var z = F.go('a1.pixels-1.2', 'a1.pixels+0.5'), w = 525 * Math.pow(120 / 525, z), f = (525 - w) / (525 - 120), P = [F.lerp(8, 332, f), F.lerp(0, 136, f), w, w * 2 / 3], cut = F.io('a1.colors-0.3', null, 0.7), big = F.go('a1.eyes-1.9', 'a1.eyes-0.6'), on = F.io('a1.colors+1.9', null, 0.7), N = [332, 136, 120, 80];
        F.space(0.95); if (cut < 1) put(farms('eye'), LEFT, 1 - cut, P, true);
        if (cut > 0) BAND.forEach(function (b, i) {
          var last = i === 3, x = LEFT[0] + b[3] * 565, y = LEFT[1] + b[4] * 380, w = 545, h = 363, al = cut * (last ? 1 : 1 - big), B; if (last) { x = F.lerp(x, LEFT[0], big); y = F.lerp(y, LEFT[1], big); w = F.lerp(w, LEFT[2], big); h = F.lerp(h, LEFT[3], big); } B = [x, y, w, h]; put(farms(b[0]), B, al, N, true, 16);
          [['field', C.mint], ['pond', C.ice]].forEach(function (q) { var p = AT[q[0]]; ring([x + (p[0] - N[0]) / N[2] * w, y + (p[1] - N[1]) / N[3] * h], F.lerp(38, 70, last ? big : 0), al * on, q[1], 7); });
          plate(b[1], x + w - 26, y + h - 26, 44, b[2], al, 'right'); if (last && big > 0) [['field', 'שדה', C.mint], ['pond', 'בריכה', C.ice]].forEach(function (q) { var p = AT[q[0]]; plate(q[1], Math.min(x + w - 130, Math.max(x + 110, x + (p[0] - N[0]) / N[2] * w)), y + (p[1] - N[1]) / N[3] * h - 96, 48, q[2], big); });
        });
        F.say('a1.pixels-0.8', 'a1.colors-0.5', ['המצלמה מחלקת', 'לפיקסלים'], { y: 480, s: 76, cs: [null, C.sun] }); F.say('a1.colors-0.2', 'a1.colors+2.2', ['ולצבעים'], { y: 480, s: 104, cs: [C.sun] }); F.say('a1.colors+2.5', 'a1.eyes-2', ['כל חומר מחזיר', 'אותם', 'בדרך משלו'], { y: 430, s: 80, cs: [null, null, C.sun] }); F.say('a1.eyes-1.7', 'a1.alike-2.3', ['צבע', 'שהעין', 'לא רואה'], { y: 420, s: 100, cs: ['#d2b6ff'] });
      } },
      { a: 'a1.alike-2.1', fi: 0.8, draw: function () {
        F.space(0.95); [['eye', 362, F.io('a1.alike-1.9', null, 0.6)], ['nir', 762, F.io('a1.sat-1.1', null, 0.6)]].forEach(function (r) { [['field', 420], ['pond', 900]].forEach(function (q) { alpha(r[2], function () { F.window([q[1], r[1], 152], function (x, y) { lens(r[0], AT[q[0]], 34, [q[1], r[1], 152]); }); }); }); });
        [['שדה', 420, C.mint], ['בריכה', 900, C.ice]].forEach(function (q) { F.text(q[0], q[1], 580, { s: 54, w: 800, a: 'center', c: q[2], al: F.io('a1.alike-1.7', null, 0.6) }); });
        F.say('a1.alike-1.7', 'a1.end+1.2', ['לעין:', 'אותו ירוק'], { y: 340, s: 84, cs: [C.dim] }); F.say('a1.sat-0.9', 'a1.end+1.2', ['ללוויין:', 'שונים מאוד'], { y: 720, s: 84, cs: ['#d2b6ff'] });
      } },

      /* ---- the second question: four things compete ---- */
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        var on = KINDS.map(function (k) { return F.io('a2.' + k + '-0.4', null, 0.6); }), P = [66, 40, 80, 80]; F.space();
        F.text('ארבעה דברים מתחרים', 960, 262, { s: 68, w: 800, a: 'center', al: F.io('a2.smear-5.2', null, 0.6) });
        KINDS.forEach(function (k, i) { var x = 1590 - 420 * i, y = 510, r = 156; alpha(F.io('a2.smear-4.8', null, 0.7), function () { F.window([x, y, r], function () { var b = [x - r, y - r, 2 * r, 2 * r]; put(spoiled('clean'), b, 1, P, true, 0); if (on[i] > 0) put(spoiled(k), b, on[i], k === 'mix' ? P.map(function (v) { return v / 8; }) : P, true, 0); }); }); ring([x, y], r, on[i], C.sun, 6); FLAWS[i].forEach(function (t, j) { F.text(t, x, y + r + 76 + 60 * j, { s: 50, w: j ? 700 : 800, a: 'center', c: j ? RED : C.w, al: on[i] }); }); });
        F.text('החלש מבין הארבעה קובע', 960, 916, { s: 66, w: 800, a: 'center', c: C.sun, al: F.io('a2.weak-0.2', null, 0.5) });
      } },
      { a: 'a2.weak+2.9', fi: 0.8, draw: function () {
        var g = F.go('a2.weak+4.2', 'a2.weak+5.4'), r = F.lerp(56, 112, g), p = [1500, 770], q; F.space(0.95); wipe(LEFT, g, function () { put(harbour(1.2, 5), LEFT, 1, null, true); }, function () { put(harbour(0.6, 5), LEFT, 1, null, true); });
        q = X.createLinearGradient(p[0] - r, p[1] - r * 0.7, p[0] + r, p[1] + r * 0.7); [[0, '#33425e'], [0.34, '#8fa6cb'], [0.47, '#f4f8ff'], [0.56, '#a9bfe0'], [0.8, '#4c6189'], [1, '#7c93ba']].forEach(function (c) { q.addColorStop(c[0], c[1]); }); X.fillStyle = q; X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.fill(); ring(p, r, 1, 'rgba(255,255,255,.8)', 5); F.text('המראה', p[0], p[1] + 172, { s: 46, w: 700, a: 'center', c: C.ink });
        F.say('a2.weak+3.4', 'a2.end+1', ['מראה גדולה פי 2,', 'אותם ריבועים'], { y: 400, s: 72, cs: [null, C.sun] }); F.rule('a2.end+1.3', 999, ['החלש מבין הארבעה', 'קובע כמה רואים.'], { s: 104, cs: [C.sun] });
      } },

      /* ---- the island again: smaller than a pixel, and still nobody could miss it ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var A = [96, 230, 560, 560], B = [760, 300, 400, 400], p, z = F.io('b1.eighty-1.4', null, 0.7), one = F.io('b1.diff-0.4', null, 0.9); F.space(0.95); p = sea(A, 10, 1); frame(A, 'rgba(255,255,255,.35)', 3);
        if (z > 0) { F.poly([[p[0] + p[2], p[1]], [B[0], B[1]]], C.sun, 3, { al: 0.8 * z, dash: [10, 10] }); F.poly([[p[0] + p[2], p[1] + p[3]], [B[0], B[1] + B[3]]], C.sun, 3, { al: 0.8 * z, dash: [10, 10] }); pixel(B, one, z); frame(B, C.sun, 7, z); F.arrow([B[0] + 200, B[1] + 446], [B[0] + 4, B[1] + 446], C.sun, 5, { al: z }); F.arrow([B[0] + 200, B[1] + 446], [B[0] + 396, B[1] + 446], C.sun, 5, { al: z }); F.text('80 מטר', B[0] + 200, B[1] + 512, { s: 54, w: 800, a: 'center', c: C.sun, al: F.io('b1.eighty-0.5', null, 0.5) }); F.text('סלע של 25 על 45 מטר', B[0] + 200, B[1] - 34, { s: 46, w: 700, a: 'center', al: F.io('b1.rock-0.2', null, 0.5) }); }
        frame(p, C.sun, 7, F.io('b1.isle-0.2', null, 0.5));
        F.say('b1.isle-0.9', 'b1.rock+1.4', ['האי', 'לנדסאט'], { y: 470, s: 104, cs: [null, C.sun] }); F.say('b1.rock+1.7', 'b1.diff-3.3', ['איך', 'גילו אותו?'], { y: 470, s: 100 }); F.say('b1.diff-3', 'b1.end+1.2', ['לא כי הוא', 'גדול'], { y: 380, s: 88, cs: [null, C.dim] }); F.say('b1.diff-0.4', 'b1.end+1.2', ['כי הוא שונה', 'מהים'], { y: 640, s: 88, cs: [C.sun, C.sun] });
      } },
      /* ---- the same idea twice more ---- */
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.space(0.95); wipe(LEFT, F.go('b2.smoke-1.6', 'b2.smoke-0.2'), function () { pic('ground/see-fire', LEFT, 1, EYE); }, function () { pic('ground/see-fire', LEFT, 1, HOT); }); F.say('b2.smoke-1.9', 'b2.clouds-0.9', ['אש', 'מתחת לעשן'], { y: 470, s: 104, cs: ['#ff9d5c'] }); } },
      { a: 'b2.clouds-0.9', fi: 0.6, draw: function () { F.space(0.95); wipe(LEFT, F.go('b2.clouds-0.1', 'b2.clouds+1.2'), function () { pic('ground/see-flood', LEFT, 1, CLOUDS); }, function () { put(flood(), LEFT, 1, [0, 13, 480, 320]); }); F.say('b2.clouds-0.6', 'b2.ask-1.4', ['מים', 'מתחת לעננים'], { y: 470, s: 96, cs: ['#6cc6ff'] }); } },
      { a: 'b2.ask-1.2', fi: 0.8, draw: function () {
        F.space(); F.text('כל אחד שונה ממה שסביבו', 960, 262, { s: 68, w: 800, a: 'center', al: F.io('b2.ask-0.7', 'b2.end+1', 0.6) });
        F.windows([F.io('b2.ask-0.5', 'b2.end+1.5', 0.6, 0.6), F.io('b2.ask+0.7', 'b2.end+1.5', 0.6, 0.6), F.io('b2.ask+1.9', 'b2.end+1.5', 0.6, 0.6)], { wait: 0, y: 520, names: [['האי', 'בהיר מהים'], ['האש', 'חמה מהיער'], ['המים', 'חלקים מהשדות']] }, function (i, x, y, r) { var b = [x - r * 1.5, y - r, 3 * r, 2 * r]; if (i === 0) sea([x - r, y - r, 2 * r, 2 * r], r / 13); if (i === 1) pic('ground/see-fire', b, 1, [0.55, 0.6, 0.34, 0.1813], 0); if (i === 2) put(flood(), b, 1, [150, 110, 240, 160], false, 0); });
        F.rule('b2.end+1.3', 999, ['קודם: במה זה שונה מהרקע?', 'רק אחר כך: כמה זה גדול?'], { s: 88, cs: [C.sun] });
      } },
      /* ---- what is not up to us ---- */
      { a: 'b3-0.4', fi: 0.9, draw: function () { var P = [8, 0, 525, 350]; F.space(0.95); wipe(LEFT, F.go('b3.air+0.7', 'b3.air+2.2'), function () { put(veiled('haze'), LEFT, 1, P); }, function () { put(veiled('clean'), LEFT, 1, P); }); F.say('b3.air-3', 'b3.air+0.3', ['האוויר מוסיף', 'אור משלו'], { y: 470, s: 84, cs: [null, C.ice] }); F.say('b3.air+0.6', 'b3.wait-2.5', ['מחסירים', 'אותו'], { y: 470, s: 100, cs: [C.mint] }); } },
      { a: 'b3.wait-2.3', fi: 0.8, draw: function () { F.space(0.95); days(F.lin('b3.wait-2.2', 'b3.wait+0.4')); F.say('b3.wait-1.9', 'b3.night-3', ['עננים:', 'חוזרים', 'שוב ושוב'], { y: 420, s: 96, cs: [C.dim, null, C.mint] }); } },
      { a: 'b3.night-2.8', fi: 0.9, draw: function () { var a = [470, 330], g = [840, 800]; F.photo('ch7/nile-night', { z: [1.1, 1.16], x: 0.3, y: 0.6, dim: 0.2 }); F.shade('r', 0.84); craft(a[0] - 40, a[1] - 60, 50); pulses(a, g, C.sun, F.io('b3.night-1.2', null, 0.7)); pulses(a, g, C.ice, 0.75 * F.io('b3.night+0.3', null, 0.7), true); F.say('b3.night-2.2', 'b3.night+1.1', ['בלילה:', 'גל משלנו'], { y: 470, s: 96, cs: [null, C.sun] }); F.say('b3.night+1.4', 'b3.end+1.1', ['זה כבר', 'לוויין אחר'], { y: 470, s: 96 }); } },

      /* ---- the whole satellite: every choice leans on another ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.photo('ground/fields-3km', { z: [1.05, 1.16], x: 0.3, y: 0.5 }); F.shade('r', 0.84); F.say('c1.customer-2.7', 'c1.sat-2.1', ['לפני 7 פרקים:', 'לקוח עם שדות'], { y: 470, s: 84, cs: [C.dim, null] }); } },
      { a: 'c1.sat-1.9', fi: 0.9, draw: function () {
        var u = F.t - F.at('c1.sat-1.9'), on = F.io('c1.height-0.8', null, 0.8), last = F.at('c1.tx') + 2.3, G = {}, now = F.t < F.at('c1.height+0.2') ? 0 : F.t < F.at('c1.pixel+0.2') ? 1 : F.t < F.at('c1.bits+0.2') ? 2 : F.t < last ? 3 : 4; if (now === 1) G.camera = C.sun; if (now === 2) G.computer = C.sun; if (now === 3) { G.tx = C.sun; G.dish = C.sun; } if (now === 4) G.rad = '#ff8a5c';
        F.space(); F.sat({ stars: 0.8, sat: { wing: 44, dim: 0.45 * on, glow: G }, q: S.turn([0, 0, 1], -10 + u * 0.7), cam: { yaw: 130, pitch: 16, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.2, -0.02] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.28 });
        F.say('c1.sat-1.4', 'c1.height-1.2', ['היום:', 'לוויין שלם'], { y: 470, s: 104, cs: [C.dim, C.sun] });
        chain([['c1.height-0.6', 'גובה המסלול', 'פרק 1'], ['c1.pixel-0.9', 'גודל הפיקסל', 'פרק 7'], ['c1.bits-0.9', 'כמה ביטים בתמונה', 'פרק 6'], ['c1.tx-0.7', 'כמה חזק המשדר', 'פרק 6'], [last, 'כמה חום להוציא', 'פרק 5']], '#ff9d6b');
      } },
      { a: 'c2-0.4', fi: 1.2, draw: function () {
        var u = F.t - F.at('c2-0.4'); F.clip('dawn7s', { speed: 1, z: 1.3, x: 1, y: 0.3 }); F.shade('r', 0.55);
        F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -26 + u * 1.1), S.turn([1, 0.3, 0], 6)), cam: { yaw: 134, pitch: 10, dist: 9.6, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.03] }, sun: [-0.35, -0.75, 0.2], shine: 1.2, amb: 0.34 });
        F.say('c2.eng-1', 'c2.end+0.9', ['זו', 'הנדסת חלל'], { y: 440, s: 120, cs: [null, C.sun] }); F.rule('c2.end+1.3', 999, ['לא החלק הטוב ביותר בכל מקום,', 'אלא מערכת שלמה שעובדת.'], { s: 96, cs: [null, C.sun] });
      } },
      /* ---- seven questions, one from every chapter ---- */
      { a: 'c3-0.4', fi: 0.9, draw: function () {
        var Q = ['איפה הוא טס?', 'מה דוחף אותו?', 'מאיפה החשמל?', 'לאן הוא פונה?', 'כמה חם לו?', 'איך הוא מדבר?', 'מה הוא רואה?'], now = -1; F.space(); Q.forEach(function (q, i) { if (F.t >= F.at('c3.q' + (i + 1)) - 0.4) now = i; });
        Q.forEach(function (q, i) {
          var row = i < 4 ? 0 : 1, x = 1632 - 448 * (row ? i - 4 : i), y = row ? 690 : 318, r = 128, seen = F.io('c3.ask-' + (3.2 - 0.12 * i).toFixed(2), null, 0.7), p = F.io('c3.q' + (i + 1) + '-0.4', null, 0.5); if (seen <= 0) return;
          alpha(seen * F.lerp(0.42, 1, p), function () { F.port('chapters/hn0' + (i + 1), [x, y, r], { c: i === now ? C.sun : 'rgba(255,255,255,.85)' }); }); F.text(q, x, y + r + 66, { s: 48, w: 700, a: 'center', c: i === now ? C.sun : C.w, al: p });
        });
        F.text('עכשיו תבינו', 288, 676, { s: 56, w: 700, a: 'center', al: F.io('c3.end-1.6', null, 0.6) }); F.text('את התשובות', 288, 750, { s: 56, w: 800, a: 'center', c: C.mint, al: F.io('c3.end-1.2', null, 0.6) });
      } },
      /* ---- over to the learner: the map of the chapter, and the last request of the customer ---- */
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        /* the real map of the chapter, only its windows and the lines between them */
        var M = { sun: ['low-sun', 91, 13], field: ['red-fields', 91, 50], radar: ['', 91, 87], air: ['blue-air', 64, 13], open: ['', 64, 50, 'הפתח', '20 ס"מ'], pix: ['', 37, 50, 'הפיקסל', '5 מטר'], light: ['nile-night', 64, 87], still: ['moon-edge', 37, 87], strip: ['', 37, 13, 'הפס', '60 ק"מ'], days: ['glacier', 9, 31], map: ['river-plume', 9, 69] }, T = [['sun', 'field'], ['field', 'open'], ['air', 'open'], ['open', 'pix'], ['open', 'light'], ['pix', 'light'], ['still', 'light'], ['pix', 'strip'], ['strip', 'days'], ['pix', 'map'], ['radar', 'light']], at = function (n) { return [140 + 9.5 * n[1], 190 + 7.3 * n[2]]; }, t0 = F.at('r2.you-0.5'); F.space();
        T.forEach(function (e, i) { var p = F.eio(F.clamp((F.t - t0 - 0.5 - i * 0.16) / 0.5)), a = at(M[e[0]]), b = at(M[e[1]]); if (p > 0) F.poly([a, [F.lerp(a[0], b[0], p), F.lerp(a[1], b[1], p)]], 'rgba(170,205,255,.6)', 5); });
        Object.keys(M).forEach(function (k, i) { var p = F.eo(F.clamp((F.t - t0 - i * 0.08) / 0.5)), c = at(M[k]), r = 78 * p, m = M[k]; if (r < 2) return; if (m[0]) F.port('ch7/' + m[0], [c[0], c[1], r], { c: 'rgba(255,255,255,.85)' }); else F.window([c[0], c[1], r], function () { F.fill('#101f42'); if (k === 'radar') put(flood(), [c[0] - 1.5 * r, c[1] - r, 3 * r, 2 * r], 1, [150, 110, 240, 160], false, 0); }); if (m[3]) { F.text(m[3], c[0], c[1] - 6, { s: 34, w: 600, a: 'center', al: p }); F.text(m[4], c[0], c[1] + 36, { s: 36, w: 800, a: 'center', c: C.sun, al: p }); } });
        F.say('r2.you-0.1', 'r2.map-0.8', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.map-0.4', 'r2.want-2.1', ['מפת', 'המושגים'], { y: 440, s: 92 });
      } },
      { a: 'r2.want-1.9', fi: 0.9, draw: function () {
        var u = F.go('r2.trees-0.7', 'r2.trees+0.8'); F.space(0.95); wipe(LEFT, u, function () { put(orchard(5, 1.2), LEFT, 1, null, true); }, function () { put(orchard(2.5, 0.8), LEFT, 1, null, true); });
        plate('פיקסל של 5 מטר', LEFT[0] + LEFT[2] / 2, LEFT[1] + LEFT[3] - 34, 48, C.ink, F.io('r2.want-1.4', 'r2.trees-0.8', 0.5)); plate('פיקסל של 2.5 מטר', LEFT[0] + LEFT[2] / 2, LEFT[1] + LEFT[3] - 34, 48, C.sun, F.io('r2.trees+0.6', null, 0.5));
        F.say('r2.want-0.9', 'r2.trees-0.9', ['בקשה חדשה:', 'תמונה חדה', 'פי 2'], { y: 420, s: 88, cs: [C.dim, null, C.sun] }); F.say('r2.trees-0.5', 'r2.give-1.8', ['לראות', 'שורות עצים'], { y: 460, s: 88, cs: [null, C.mint] }); F.say('r2.give-1.5', 999, ['על מה', 'תוותרו?'], { y: 460, s: 112, cs: [null, C.sun] });
      } }
    ];
  }
});
