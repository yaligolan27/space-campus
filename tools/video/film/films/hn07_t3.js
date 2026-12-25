/* Chapter 7, topic 3: a good picture, not only a sharp one. Four parts, by the steps of the topic: an island smaller than a pixel, counting photons, the same field 32 times, the number of shades. */
FILM({
  name: 'תמונה טובה, לא רק חדה',
  about: 'למה חדות לא מספיקה. איך מגלים אי שקטן מפיקסל אחד, למה תמונה יוצאת מגורענת, איך מצלמים את אותו שדה 32 פעמים בטיסה אחת, וכמה גוונים כדאי לשמור. הדוגמאות: האי לנדסאט, שדות בקנזס ועמק יוסמיטי בחורף.',
  sources: ['Copernicus Sentinel-2B (Landsat Island, 28.7.2022; Yosemite valley, 25.2.2024)', 'USDA NAIP (Kansas)', 'Canadian Space Agency / Government of Canada: Landsat Island', 'NASA/USGS: Landsat 1'],
  clips: { isles73: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1033.4, d: 6.6, crop: 'iw*0.78:ih*0.78:iw*0.22:ih*0.22', credit: 'NASA' } },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 3 · חלק 1 מתוך 4', 'אי שקטן מפיקסל אחד'], ['a2-0.4', 'נושא 3 · חלק 1 מתוך 4 · דוגמה', 'האי לנדסאט'], ['a3-0.4', 'נושא 3 · חלק 1 מתוך 4', 'אי שקטן מפיקסל אחד'],
    ['b1-0.4', 'נושא 3 · חלק 2 מתוך 4', 'לספור פוטונים בפחות מאלפית שנייה'],
    ['c1-0.4', 'נושא 3 · חלק 3 מתוך 4', 'אותו שדה, 32 פעמים'], ['c3-0.4', 'נושא 3 · חלק 3 מתוך 4 · דוגמה', 'שדות בקנזס'], ['c4-0.4', 'נושא 3 · חלק 3 מתוך 4', 'אותו שדה, 32 פעמים'],
    ['d1-0.4', 'נושא 3 · חלק 4 מתוך 4', 'כמה גוונים שומרים'], ['d2-0.4', 'נושא 3 · חלק 4 מתוך 4 · דוגמה', 'עמק יוסמיטי בחורף'], ['d3-0.4', 'נושא 3 · חלק 4 מתוך 4', 'כמה גוונים שומרים'],
    ['r1-0.4', 'נושא 3 · תמונה טובה, לא רק חדה', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic three: a good picture, not only a sharp one. Here are |two| two pictures of the same field, taken by the same telescope, with the same pixel. One is |clean| clean. The other is full of |grain| grain, and the dark places are lost. So sharp is |sharp| not enough. What else does a good picture need?',
      'נושא 3: תמונה טובה, לא רק חדה. לפנינו |two| שתי תמונות של אותו שדה, מאותו טלסקופ ובאותו פיקסל. אחת |clean| נקייה. השנייה |grain| מגורענת, ובמקומות הכהים כבר לא רואים כלום. אז חדות |sharp| לא מספיקה. מה עוד צריך בשביל תמונה טובה?', 1.0],
    ['s1', 'There are four parts. |one| One: an island smaller than a pixel. |two| Two: counting photons. |three| Three: the same field, thirty-two times. |four| Four: how many shades to keep.',
      'יש ארבעה חלקים. |one| הראשון: אי שקטן מפיקסל אחד. |two| השני: לספור פוטונים. |three| השלישי: אותו שדה, 32 פעמים. |four| הרביעי: כמה גוונים שומרים.', 1.2],
    ['a1', 'Can we find something that is smaller than one pixel? Look at a single |pixel| pixel. One |rock| seventh of it is bright rock, and all the rest is dark sea. The pixel |mixes| mixes them into one number. So we will not see an island. We will see one number that is |higher| higher than its neighbours.',
      'אפשר לגלות משהו שקטן מפיקסל אחד? הסתכלו על |pixel| פיקסל בודד. |rock| שביעית ממנו היא סלע בהיר, וכל השאר ים כהה. הפיקסל |mixes| מערבב אותם למספר אחד. לכן לא נראה כאן אי. נראה מספר אחד, |higher| גבוה יותר מהמספרים שלידו.', 1.6],
    ['a2', 'This is how the island from the opening of the chapter was found. Here it |is| is, measured by a modern satellite. Now we make the pixels as big as they were |then| then: eighty metres. The island is lost inside one of them. But the sea around it is very dark, so this pixel |stands| stands out: twenty-seven times more than the |noise| noise of the picture. Nobody can miss it.',
      'כך גילו את האי מהפתיחה של הפרק. הנה |is| הוא, במדידה של לוויין חדיש. עכשיו נגדיל את הפיקסלים לגודל |then| שהיה אז: 80 מטרים. האי נבלע בתוך אחד מהם. אבל הים שסביבו כהה מאוד, ולכן הפיקסל הזה |stands| בולט: פי 27 |noise| מהרעש של התמונה. אי אפשר לפספס אותו.', 1.4],
    ['a3', 'And still, we do not know what it is. A |long| long rock, a |round| round one, or |several| several small ones: they all give the same pixel. To |find| find something is one task. To know what it is, is |another| another. For that, they had to send people there.',
      'ועדיין אנחנו לא יודעים מה זה. סלע |long| ארוך, סלע |round| עגול, או |several| כמה סלעים קטנים: כולם נותנים אותו פיקסל. |find| לגלות משהו זו משימה אחת. לדעת מה הוא, זו משימה |another| אחרת. בשביל זה היו צריכים לשלוח לשם אנשים.', 4.0],
    ['b1', 'So what is this noise? Light comes in tiny portions, called |photons| photons, and the camera counts them. It is like |rain| rain. Put ten equal cups outside, for one minute. They will not collect the same number of drops: one gets a few |cups| more, another a few less. It is the same with light: equal fields, and a slightly |different| different number in every pixel. This is called photon noise.',
      'אז מה זה הרעש הזה? האור מגיע במנות זעירות, |photons| פוטונים, והמצלמה סופרת אותם. זה כמו |rain| גשם. מניחים בחוץ עשר כוסות זהות, למשך דקה אחת. הן לא יאספו אותו מספר של טיפות: באחת יהיו קצת |cups| יותר, באחרת קצת פחות. כך גם באור: השדות זהים, ובכל פיקסל יוצא מספר |different| קצת אחר. לזה קוראים רעש פוטונים.', 2.4],
    ['b2', 'And we have almost no |time| time to count. The ground runs below us at almost seven kilometres a second, so one pixel passes in less than a |thousandth| thousandth of a second. A bright |field| field still gives enough light: thirty-nine times the noise. But a |dark| dark place gives ten times less light, and the detector adds some noise of its own. There, the light is only |five| five times the noise.',
      'ואין לנו כמעט |time| זמן לספור. הקרקע חולפת מתחתינו במהירות של כמעט 7 קילומטר בשנייה, ולכן פיקסל אחד עובר |thousandth| בפחות מאלפית השנייה. גם אז, |field| שדה בהיר מחזיר מספיק אור: פי 39 מהרעש. אבל מקום |dark| כהה מחזיר פי עשרה פחות, וגם הגלאי מוסיף קצת רעש משלו. שם האור גדול רק |five| פי 5 מהרעש.', 1.6],
    ['b3', 'Now ask for a smaller pixel: half as |wide| wide, and half as |long| long. That leaves a quarter of the light. And we also pass over it in half the |time| time. So it gets only one |eighth| eighth of the light.',
      'עכשיו נבקש פיקסל קטן יותר: חצי |wide| מהרוחב, וחצי |long| מהאורך. נשאר רבע מהאור. ובנוסף אנחנו חולפים מעליו בחצי |time| מהזמן. לכן הוא מקבל רק |eighth| שמינית מהאור.', 4.0],
    ['c1', 'How do we get the light back? We could |longer| collect it for longer: thirty-two times longer. But the ground does not |wait| wait. In this time it moves a hundred and sixty |metres| metres, and the whole picture is smeared.',
      'איך מחזירים את האור? אפשר |longer| לאסוף אותו זמן רב יותר, פי 32. אבל הקרקע לא |wait| מחכה. בזמן הזה היא זזה 160 |metres| מטרים, וכל התמונה נמרחת.', 1.4],
    ['c2', 'So engineers found a smarter |way| way. Instead of one row of cells, there are thirty-two |rows| rows, one after the other. The first row collects the light of one strip of |strip| ground. A moment later, the same strip is in front of the |second| second row, and then the third. What was collected moves along with it, and |grows| grows. Only at the end, we |read| read it, once.',
      'אז מהנדסים מצאו |way| דרך חכמה יותר. במקום שורה אחת של תאים שמים 32 |rows| שורות, זו אחרי זו. השורה הראשונה אוספת את האור |strip| מפס אחד של קרקע. רגע אחר כך אותו פס נמצא מול השורה |second| השנייה, ואז מול השלישית. מה שנאסף עובר יחד איתו, |grows| וגדל. רק בסוף |read| קוראים אותו, פעם אחת.', 2.4],
    ['c3', 'Here are the fields, with |one| one row. And now, with |many| thirty-two. In the dark places, the light was five times the noise. Now it is |eighty| eighty-five times. The same telescope, and the same pixel.',
      'הנה השדות, עם שורה |one| אחת. ועכשיו, עם |many| 32. במקומות הכהים האור היה פי 5 מהרעש. עכשיו הוא |eighty| פי 85. אותו טלסקופ, ואותו פיקסל.', 1.4],
    ['c4', 'There is one |condition| condition: the satellite must hold still. If it |turns| turns a little while the light is collected, every row sees another place, and the picture is |smeared| smeared again. That is why the wheels of chapter four must be so |quiet| quiet.',
      'יש |condition| תנאי אחד: הלוויין חייב להיות יציב. אם הוא |turns| מסתובב מעט בזמן האיסוף, כל שורה רואה מקום אחר, והתמונה שוב |smeared| נמרחת. בגלל זה הגלגלים של פרק 4 חייבים להיות |quiet| שקטים כל כך.', 4.4],
    ['d1', 'Now the light has to become a |number| number. How many shades can we write? With |five| five bits: thirty-two shades. With |eight| eight bits: two hundred and fifty-six. With |twelve| twelve bits: more than four thousand.',
      'עכשיו האור צריך להפוך |number| למספר. כמה גוונים אפשר לרשום? |five| ב-5 ביטים: 32 גוונים. |eight| ב-8 ביטים: 256. |twelve| ב-12 ביטים: יותר מ-4,000.', 1.4],
    ['d2', 'This is the |valley| Yosemite valley in California, in winter. The snow shines in the sun, but |this| this slope is in deep shade, and it looks black. The camera kept twelve bits, so there are four |hundred| hundred shades inside the black. We |stretch| stretch them, and the slope appears. With |few| five bits, all this shade has only three. There is |nothing| nothing to stretch.',
      'זה |valley| עמק יוסמיטי בקליפורניה, בחורף. השלג נוצץ בשמש, אבל |this| המדרון הזה שרוי בצל עמוק, ונראה שחור. המצלמה שמרה 12 ביטים, ולכן יש |hundred| 400 גוונים בתוך השחור. |stretch| מותחים אותם, והמדרון מופיע. |few| ב-5 ביטים יש לכל הצל הזה רק שלושה גוונים. אין |nothing| מה למתוח.', 1.6],
    ['d3', 'Then why not keep even more? Because every bit has to be |sent| sent down to Earth. And because of the |noise| noise. When the step between two shades is |smaller| smaller than the noise, the extra bits only record chance.',
      'אז למה לא לשמור עוד יותר? כי כל ביט צריך |sent| לשדר לכדור הארץ. וגם בגלל |noise| הרעש. כשההבדל בין שני גוונים |smaller| קטן מהרעש, הביטים הנוספים רושמים רק ספרות מקריות.', 4.2],
    ['r1', 'Let us go over it once more. |one| One: we can find something smaller than a pixel, if it is different enough from its surroundings. |two| Two: a smaller pixel gets much less light. |three| Three: more rows bring the light back, if the satellite holds still. |four| Four: we keep shades down to the size of the noise.',
      'נסכם. |one| הראשון: אפשר לגלות דבר שקטן מפיקסל, אם הוא שונה מספיק ממה שסביבו. |two| השני: פיקסל קטן יותר מקבל הרבה פחות אור. |three| השלישי: עוד שורות מחזירות את האור, אם הלוויין יציב. |four| הרביעי: שומרים גוונים עד גודל הרעש.', 1.2],
    ['r2', 'And now it is your |turn| turn. In the first |sim| demonstration, you see the island in three colours: blue, red, and near infrared. But first, |guess| guess: in which of them does the island stand out |most| most?',
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה רואים את האי בשלושה צבעים: כחול, אדום ותת-אדום קרוב. אבל קודם |guess| נחשו: באיזה מהם האי בולט |most| הכי הרבה?', 2.6]
  ],

  scenes: function (F) {
    var S = window.Sat3, E = window.Eye, C = F.C, X = F.x, D = Math.PI / 180, RED = '#ff7a6a', GOLD = '#ffd166', W = 240, H = 160;
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function frame(b, col, w, al) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.strokeRect(b[0], b[1], b[2], b[3]); }); }
    function name(a, b, text, from, y, o) { o = o || {}; var z = o.s || 54; F.tag(a, b, text, from, [1792 - F.wide(text, z, 600), y], { c: o.c, s: z, a: 'left' }); }
    function clear(b, r) { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r || 0); X.clip(); }
    /* a sheet of pixels in the box b; part: the piece of the sheet that is shown */
    function put(c, b, al, part) { if (!c) return; alpha(al == null ? 1 : al, function () { part = part || [0, 0, c.width, c.height]; X.imageSmoothingEnabled = false; X.drawImage(c, part[0], part[1], part[2], part[3], b[0], b[1], b[2], b[3]); }); }

    /* ---- fields in Kansas, as the camera of our satellite measures them: 240 by 160 pixels of 5 metres ---- */
    var land = null, shots = {};
    function ground() {
      if (land) return land; var r = E.read('fields-3km'), c, x, d, i, v; if (!r) return null; c = document.createElement('canvas'); c.width = W; c.height = H; x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(r.im, r.w * 0.33, r.h * 0.33, r.w / 3, r.w / 3 * H / W, 0, 0, W, H);
      d = x.getImageData(0, 0, W, H).data; land = new Float32Array(W * H); for (i = 0; i < W * H; i++) { v = (0.5 * d[4 * i] + 0.5 * d[4 * i + 1]) / 255; land[i] = 0.004 + 0.2 * Math.pow(v, 2.1); } return land;
    }
    /* open: the opening in metres, n: rows that are added, slip: pixels that the ground slides meanwhile */
    function camera(open, n, slip) {
      slip = Math.round((slip || 0) * 4) / 4; var k = [open, n, slip].join('/'), a = ground(), g, z, b; if (!a) return null; if (shots[k]) return shots[k]; g = E.electrons(1, open, 5) * n; z = slip ? E.smear(a, W, H, slip) : a; b = E.bell();
      return shots[k] = E.fill(E.sheet(W, H), function (i, q) { var e = z[i] * g, v = (e + Math.sqrt(e + E.READ * E.READ) * b[(i * 11 + 5) & 65535]) / g; q[0] = q[1] = q[2] = E.tone(v, 0.17, 0.6); }).c;
    }
    var LEFT = [96, 176, 1110, 740], BRIGHT = [62, 118], DARK = [206, 96];
    function spot(b, p) { return [b[0] + p[0] / W * b[2], b[1] + p[1] / H * b[3]]; }

    /* ---- Landsat Island, measured by Sentinel-2B: 120 by 88 places of 10 metres, the island in the middle of a pixel of 80; p: the side of a pixel in metres ---- */
    var isles = {}, NOISE = 0.0011, IW = 120, IH = 88, IS = [60.3, 43.9];
    function isle(p) {
      var o = E.island(), c, a, bell, i, s, sea, top, cut; if (!o) return null; if (isles[p]) return isles[p]; cut = new Float32Array(IW * IH); for (i = 0; i < IW * IH; i++) cut[i] = o.nir[(Math.floor(i / IW) + 5) * 132 + i % IW + 7];
      c = E.coarse(cut, IW, IH, p / 10); a = c.a; bell = E.bell(); for (i = 0; i < a.length; i++) a[i] += NOISE * bell[(i * 7 + 13) & 65535];
      s = Array.prototype.slice.call(a).sort(function (x, y) { return x - y; }); sea = s[s.length >> 1]; top = s[s.length - 1]; return isles[p] = { a: a, w: c.w, h: c.h, sea: sea, top: top, c: E.fill(E.sheet(c.w, c.h), function (i, q) { q[0] = q[1] = q[2] = Math.pow(F.clamp((a[i] - sea + 5 * NOISE) / (top - sea + 5 * NOISE), 0, 1), 0.8); }).c };
    }
    /* the picture around the island in the box b, k: pixels of the frame for one place of 10 metres. Gives the place of the island in the frame */
    function sea(p, b, k, al) { var o = isle(p), x = b[0] + b[2] / 2 - IS[0] * k, y = b[1] + b[3] / 2 - IS[1] * k; if (o) alpha(al == null ? 1 : al, function () { clear(b, 0); X.imageSmoothingEnabled = false; X.drawImage(o.c, x, y, o.w * p / 10 * k, o.h * p / 10 * k); }); return { x: x, y: y, o: o }; }

    /* ---- rain that falls into ten equal cups ---- */
    var DROPS = [103, 96, 109, 99, 92, 105, 101, 88, 98, 107];      /* a count of about a hundred, more or less ten: the root of a hundred */
    function cups(q, al, o) {      /* q: 0 to 1, how much of the minute has passed */
      o = o || {}; var n = 10, w = 112, gap = 172, y0 = 420, h = 300, i, k; alpha(al, function () {
        for (i = 0; i < n; i++) {
          var cx = 1746 - i * gap - w / 2 + 12, lv = q * DROPS[i] / 125 * h, t = 9, g; X.save(); X.beginPath(); X.moveTo(cx - w / 2, y0); X.lineTo(cx - w / 2 + t, y0 + h); X.lineTo(cx + w / 2 - t, y0 + h); X.lineTo(cx + w / 2, y0); X.closePath(); X.save(); X.clip(); X.fillStyle = 'rgba(150,190,240,.07)'; X.fillRect(cx - w, y0, 2 * w, h);
          g = X.createLinearGradient(0, y0 + h - lv, 0, y0 + h); g.addColorStop(0, '#8fd0ff'); g.addColorStop(1, '#2f7fd0'); X.fillStyle = g; X.fillRect(cx - w, y0 + h - lv, 2 * w, lv + 4); X.restore(); X.lineWidth = 4; X.lineJoin = 'round'; X.strokeStyle = 'rgba(225,238,255,.85)'; X.beginPath(); X.moveTo(cx - w / 2, y0); X.lineTo(cx - w / 2 + t, y0 + h); X.lineTo(cx + w / 2 - t, y0 + h); X.lineTo(cx + w / 2, y0); X.stroke(); X.restore();
        }
        if (o.rain > 0) alpha(o.rain, function () { X.lineWidth = 3; X.strokeStyle = 'rgba(170,215,255,.75)'; X.beginPath(); for (k = 0; k < 150; k++) { var x = 40 + 1840 * F.rnd(k, 1), v = 1500 + 500 * F.rnd(k, 2), y = 296 + (F.rnd(k, 3) * 640 + F.t * v) % 640, lim = y0 + h - 40, inside = false; for (i = 0; i < n; i++) if (Math.abs(x - (1746 - i * gap - w / 2 + 12)) < w / 2 - 8) inside = true; if (y > (inside ? lim - q * 200 : 760)) continue; X.moveTo(x, y); X.lineTo(x, y + 34); } X.stroke(); });
      });
      return function (i) { return 1746 - i * gap - w / 2 + 12; };
    }
    /* portions of light that land on one pixel. b: the pixel, n: how many have landed */
    function rainOf(b, n, al) {
      alpha(al, function () { for (var i = 0; i < n; i++) { var p = F.clamp(n - i, 0, 1), x = b[0] + 14 + (b[2] - 28) * F.rnd(i, 5), y = b[1] + 14 + (b[3] - 28) * F.rnd(i, 6), Y = y - (1 - p) * 520; F.dot(x, Y, 6, GOLD, { al: 0.35 + 0.65 * p, glow: p < 1 }); } });
    }
    /* light as a box: two sides of the pixel and the time over it; on: which of the eight parts are still there. cut: [x, y, t] 0 to 1, how far each half has gone */
    var EDGE = null; function light(cut, yaw) {
      F.scene3(function (c, w, h) {
        var cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, yaw: yaw, pitch: 24, dist: 9.4, fov: 26, at: [0, 0, 0], upz: 1, shift: [-0.17, 0.0] }), it = [], i, j, k; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) {
          var gone = Math.max(i ? cut[0] : 0, j ? cut[1] : 0, k ? cut[2] : 0), a = 1 - gone, s = 0.93 - 0.25 * gone; if (a < 0.02) continue; it.push({ m: 'box', M: S.mat([i - 0.5, j - 0.5, k - 0.5], null, [s, s, s]), sz: [s, s, s], c: '#ffcf5e', r: 0.55, a: a < 0.99 ? a * 0.8 : 1, e: '#ffb52e', ek: 0.3, noShadow: true }); }
        S.draw(c, { cam: cam, items: it, sun: [-0.5, -0.6, 0.75], shine: 1, amb: 0.42, shadow: 0 }); EDGE = {}; [['wide', [1, 1, -1], [-1, 1, -1]], ['long', [1, -1, -1], [1, 1, -1]], ['time', [-1, 1, -1], [-1, 1, 1]]].forEach(function (e) { var a = cam.at(e[1]), b = cam.at(e[2]); EDGE[e[0]] = [[a[0] * 2.5, a[1] * 2.5], [b[0] * 2.5, b[1] * 2.5]]; });
        c.save(); c.setLineDash([6, 6]); c.lineWidth = 1.4; c.strokeStyle = 'rgba(255,255,255,.45)'; [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (q) { [[[-1, q[0], q[1]], [1, q[0], q[1]]], [[q[0], -1, q[1]], [q[0], 1, q[1]]], [[q[0], q[1], -1], [q[0], q[1], 1]]].forEach(function (l) { var a = cam.at(l[0]), b = cam.at(l[1]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }); }); c.restore();
      });
    }

    /* ---- rows of detectors, one after the other, and one strip of ground that passes below them. u: where the strip stands (0 = below the first row) ---- */
    var ROWS = 8, RX = function (i) { return 1560 - i * 172; }, RT = 300, RH = 190;
    function rows(u, al, o) {
      o = o || {}; var im = F.img('ground/farm-1km'), i, x = RX(u), at = Math.round(u), on = at >= 0 && at < ROWS ? F.clamp(1 - Math.abs(u - at) * 4, 0, 1) : 0; alpha(al, function () {
        /* the ground */
        if (im) { X.save(); clear([0, 740, 1920, 200], 0); X.imageSmoothingQuality = 'high'; var k = 1.15, off = x - 760 * k; X.drawImage(im, off, 740 - 430 * k, im.naturalWidth * k, im.naturalHeight * k); if (off > 0) { X.save(); X.translate(off, 0); X.scale(-1, 1); X.drawImage(im, 0, 740 - 430 * k, im.naturalWidth * k, im.naturalHeight * k); X.restore(); } if (off + im.naturalWidth * k < 1920) { X.save(); X.translate(off + 2 * im.naturalWidth * k, 0); X.scale(-1, 1); X.drawImage(im, 0, 740 - 430 * k, im.naturalWidth * k, im.naturalHeight * k); X.restore(); } F.fill('#040814', 0.28); X.restore(); }
        box([x - 62, 740, 124, 200], 0, 'rgba(255,209,102,.4)'); frame([x - 62, 740, 124, 200], C.sun, 6);
        /* light on its way up */
        if (on > 0) { var g = X.createLinearGradient(0, 740, 0, RT + RH); g.addColorStop(0, 'rgba(255,209,102,.55)'); g.addColorStop(1, 'rgba(255,209,102,.16)'); alpha(on, function () { X.fillStyle = g; X.beginPath(); X.moveTo(x - 62, 740); X.lineTo(x + 62, 740); X.lineTo(RX(at) + 58, RT + RH); X.lineTo(RX(at) - 58, RT + RH); X.fill(); }); }
        for (i = 0; i < ROWS; i++) { var b = [RX(i) - 66, RT, 132, RH], here = i === at && u >= -0.4 && !o.done; if (i >= (o.many == null ? ROWS : o.many)) continue; box(b, 14, '#101c33'); frameR(b, here ? C.sun : 'rgba(190,210,240,.5)', here ? 6 : 3); if (here || (o.done && i === ROWS - 1)) { var f = (i + 1) / ROWS * (RH - 20); box([b[0] + 10, b[1] + RH - 10 - f, 112, f], 8, '#ffcf5e'); } }
      });
    }
    function frameR(b, col, w, al) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 14); X.stroke(); }); }

    /* ---- the valley of Yosemite in winter: numbers of 12 bits. b: how many bits are kept, top: the number that is shown as white ---- */
    var valley = null, dales = {}; function dale(b, top) {
      var r, i, k = b + '/' + Math.round(top), st = 4096 / Math.pow(2, b); if (dales[k]) return dales[k]; if (!valley) { r = E.read('see-valley'); if (!r) return null; valley = new Uint16Array(480 * 320); for (i = 0; i < 480 * 320; i++) valley[i] = r.d[4 * i] * 16 + (r.d[4 * i + 1] >> 4); }
      return dales[k] = E.fill(E.sheet(480, 320), function (i, q) { var x = (Math.floor(valley[i] / st) + (st > 1 ? 0.5 : 0)) * st; q[0] = q[1] = q[2] = Math.pow(F.clamp(x / top, 0, 1), 0.85); }).c;
    }

    var NAMES = [['אי שקטן', 'מפיקסל אחד'], ['לספור', 'פוטונים'], ['אותו שדה,', '32 פעמים'], ['כמה גוונים', 'שומרים']];
    function parts(n, px, py, r) {
      var b = [px - r, py - r, 2 * r, 2 * r], i; if (n === 0) sea(80, b, r / 13); if (n === 1) { F.fill('#0b1528'); for (i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) { var v = 62 + 42 * F.rnd(i + 9, j + 4); box([px + (i - 0.5) * r * 0.42, py + (j - 0.5) * r * 0.42, r * 0.4, r * 0.4], 4, 'rgb(' + [v * 1.5, v * 1.25, v * 0.7].map(Math.round).join(',') + ')'); } for (i = 0; i < 26; i++) F.dot(px - r + 2 * r * F.rnd(i, 1), py - r + (2 * r * F.rnd(i, 2) + F.t * 150) % (2 * r), 5, GOLD); }
      if (n === 2) { var a = [66, 40, 80, 80]; put(camera(0.1, 1), b, 1, a); X.save(); X.beginPath(); X.rect(px - r, py - r, r, 2 * r); X.clip(); put(camera(0.2, 32), b, 1, a); X.restore(); F.poly([[px, py - r], [px, py + r]], '#ffffff', 5); }
      if (n === 3) { put(dale(12, 420), b, 1, [292, 236, 84, 84]); X.save(); X.beginPath(); X.rect(px, py - r, r, 2 * r); X.clip(); put(dale(5, 420), b, 1, [292, 236, 84, 84]); X.restore(); F.poly([[px, py - r], [px, py + r]], '#ffffff', 5); }
    }

    /* ---- one pixel of 80 metres with rocks in a dark sea: 0 one rock, 1 a long one, 2 several. In all three the rock is a seventh of the square ---- */
    function pixel(b, kind, mix, al) {      /* mix: 0 the sea with its rock, 1 one colour for all */
      var im = F.img('film/rocks.jpg'); alpha(al == null ? 1 : al, function () { X.save(); clear(b, 0); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 660 * kind + 1, 1, 658, 658, b[0], b[1], b[2], b[3]); } if (mix > 0) alpha(mix, function () { X.fillStyle = MIX; X.fillRect(b[0], b[1], b[2], b[3]); }); X.restore(); });
    }
    var MIX = '#59636f', SEA = ['#0e2b4a', '#0c2743', '#10304f', '#0d2946', '#0f2d4b', '#0b2540', '#0e2c49', '#102e4e'], SHARE = ['0.2', '0.1', '0.3', '0.2', '0.2', '0.3', '0.1', '0.2'];

    return [
      { a: 0, draw: function () {
        F.clip('isles73', { from: 0, speed: 0.75, z: 1.04 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 7 · נושא 3', ['תמונה טובה,', 'לא רק חדה'], { y: 470, s: 108 });
      } },
      { a: 's0.two-1.4', draw: function () {
        F.space(0.5); var P = [60, 24, 176, 124], a = [998, 236, 832, 586], b = [90, 236, 832, 586]; put(camera(0.2, 32), a, 1, P); put(camera(0.1, 1), b, F.io('s0.two-0.7', null, 0.6), P); F.text('אותו טלסקופ, אותו פיקסל', 960, 160, { s: 64, w: 700, a: 'center', al: F.io('s0.two-0.6', 's0.sharp-0.9', 0.5, 0.4) }); F.text('חדות לא מספיקה', 960, 164, { s: 84, w: 800, a: 'center', c: C.sun, al: F.io('s0.sharp-0.5', null, 0.5) });
        F.text('נקייה', a[0] + 416, 906, { s: 64, w: 800, a: 'center', c: C.mint, al: F.io('s0.clean-0.2', null, 0.5) }); F.text('מגורענת', b[0] + 416, 906, { s: 64, w: 800, a: 'center', c: RED, al: F.io('s0.grain-0.2', null, 0.5) });
        var p = F.io('s0.grain+0.8', null, 0.5); [a, b].forEach(function (q) { frame([q[0] + (170 - P[0]) / P[2] * q[2], q[1] + 60, 296, 460], C.sun, 6, p); });
      } },
      { a: 's1-0.4', draw: function () { F.space(); F.text('תמונה טובה: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* one: a pixel, a rock and the sea, and one number */
      { a: 'a1-0.4', draw: function () {
        F.space(0.5); var g = F.go('a1.higher-2.4', 'a1.higher-0.9'), s = F.lerp(680, 200, g), x = F.lerp(470, 600, g), y = 556, q = s * 1.06, i, j, n = 0, m = F.go('a1.mixes-0.1', 'a1.mixes+1.0'), p = F.io('a1.pixel-0.5', null, 0.6);
        for (j = -1; j <= 1; j++) for (i = -2; i <= 2; i++) { if (!i && !j) continue; var b = [x + i * q - s / 2, y + j * q - s / 2, s, s], z = n++ % 8; if (g <= 0 && p >= 1 && s > 500) continue; box(b, 0, SEA[z], g); F.text(SHARE[z] + '%', b[0] + s / 2, b[1] + s / 2 + 18, { s: 52, w: 600, a: 'center', c: C.dim, al: F.io('a1.higher-1.1', null, 0.5), ltr: true }); }
        pixel([x - s / 2, y - s / 2, s, s], 0, m, p); frame([x - s / 2, y - s / 2, s, s], C.sun, 7, p); F.text('3.2%', x, y + 24, { s: 74, w: 800, a: 'center', c: C.sun, al: F.io('a1.higher-1.1', null, 0.5), ltr: true });
        F.say('a1-0.1', 'a1.pixel-1.1', ['אפשר לגלות משהו', 'שקטן מפיקסל?'], { side: 'c', y: 520, s: 96, cs: [null, C.sun] }); F.say('a1.pixel-0.8', 'a1.rock-0.4', ['פיקסל', 'אחד'], { y: 480, s: 110, cs: [null, C.sun] });
        F.say('a1.rock-0.1', 'a1.mixes-0.5', ['סלע: שביעית', 'ים: כל השאר'], { y: 480, s: 88, cs: ['#e6dfcf', '#8fc4ff'] }); F.say('a1.mixes-0.2', 'a1.higher-1.9', ['מתערבבים', 'למספר אחד'], { y: 480, s: 92, cs: [null, C.sun] }); F.say('a1.higher-1.5', null, ['לא רואים אי.', 'רואים מספר', 'גבוה יותר'], { y: 430, s: 80, cs: [null, null, C.sun] });
      } },
      { a: 'a2-0.4', draw: function () {
        F.space(0.5); var b = [90, 190, 1000, 720], k = 15, st = F.at('a2.then-0.2'), p = F.t < st ? 10 : F.t < st + 0.6 ? 20 : F.t < st + 1.2 ? 40 : 80, q = sea(p, b, k, F.io('a2-0.2', null, 0.6)), at = [b[0] + b[2] / 2, b[1] + b[3] / 2]; if (!q.o) return;
        ring(at, 74, F.io('a2.is-0.1', 'a2.then-0.3', 0.5, 0.3)); var s = 8 * k, i = 7, j = 5; frame([q.x + i * s - 6, q.y + j * s - 6, s + 12, s + 12], C.sun, 9, F.io('a2.stands-0.3', null, 0.4));
        F.say('a2.is-0.6', 'a2.then-1.2', ['אי של 25', 'על 45 מטרים'], { y: 480, s: 84, cs: [C.sun, C.sun] }); F.num('a2.then+1.1', 'a2.stands-1.9', '80', ['מטרים,', 'פיקסל אחד'], { y: 560, s: 230, us: 60 }); F.say('a2.stands-1.5', 999, ['הים כהה מאוד,', 'והפיקסל בולט'], { y: 480, s: 84, cs: ['#8fc4ff', C.sun] });
      } },
      /* the same line of pixels as a graph: the noise, and one pixel far above it */
      { a: 'a2.noise-2.3', draw: function () {
        F.space(0.5); var n = 13, w = 84, x0 = 92, y0 = 730, u = 17, i, o = isle(80), g = F.go('a2.noise-2.0', 'a2.noise-0.7'), p = F.io('a2.noise-0.4', null, 0.5); if (!o) return;
        box([x0 - 20, y0 - 2 * u, n * w + 30, 4 * u], 0, 'rgba(255,122,106,.2)', p); F.poly([[x0 - 20, y0], [x0 + n * w + 10, y0]], 'rgba(190,210,240,.6)', 3);
        for (i = 0; i < n; i++) { var v = i === 7 ? 27 : 1.5 * (F.rnd(i, 41) * 2 - 1) + 0.6, h = v * u * (i === 7 ? g : 1), c = i === 7 ? 236 : Math.round(38 + 13 * v); box([x0 + i * w + 12, h > 0 ? y0 - h : y0, w - 24, Math.max(3, Math.abs(h))], 3, i === 7 ? C.sun : '#8fa6c8'); X.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')'; X.fillRect(x0 + i * w, 800, w, w); }
        frame([x0 + 7 * w, 800, w, w], C.sun, 7); F.text('הרעש', x0 - 10, y0 - 62, { s: 58, w: 800, a: 'left', c: RED, al: p }); F.text('האי', x0 + 7.5 * w, y0 - 27 * u - 26, { s: 60, w: 800, a: 'center', c: C.sun, al: g }); F.num('a2.noise-1.7', null, '27', ['פעמים', 'יותר מהרעש'], { y: 540, s: 250, us: 62, c: C.sun });
      } },
      { a: 'a3-0.4', draw: function () {
        F.space(0.5); var w = 330, un = F.io('a3-0.1', 'a3.long-0.5', 0.5, 0.35); box([760, 340, 400, 400], 0, MIX, un); frame([760, 340, 400, 400], C.sun, 7, un); F.text('?', 960, 640, { s: 280, w: 800, a: 'center', al: un, ltr: true }); [[1, 1500, 'סלע ארוך', 'a3.long-0.3'], [0, 960, 'סלע עגול', 'a3.round-0.3'], [2, 420, 'כמה סלעים קטנים', 'a3.several-0.3']].forEach(function (q) {
          var p = F.io(q[3], null, 0.5), z = F.io('a3.several+0.9', null, 0.6), y = 200; pixel([q[1] - w / 2, y, w, w], q[0], 0, p); frame([q[1] - w / 2, y, w, w], 'rgba(255,255,255,.7)', 4, p); F.text(q[2], q[1], y + w + 66, { s: 54, w: 700, a: 'center', al: p }); F.arrow([q[1], y + w + 92], [q[1], y + w + 166], C.sun, 6, { al: z }); box([q[1] - 84, y + w + 184, 168, 168], 0, MIX, z); frame([q[1] - 84, y + w + 184, 168, 168], C.sun, 5, z);
        });
        F.text('אותו פיקסל', 1190 + 40, 800, { s: 56, w: 800, a: 'center', c: C.sun, al: F.io('a3.several+1.5', 'a3.end+0.4', 0.5, 0.3) }); F.rule('a3.end+0.6', 999, ['לגלות משהו', 'זה עוד לא לזהות אותו'], { s: 104, cs: [null, C.sun] });
      } },

      /* two: light comes in portions */
      { a: 'b1-0.4', draw: function () {
        F.space(0.5); var b = LEFT, z = F.go('b1.photons-2.4', 'b1.photons-0.6'), w = W * Math.pow(12 / W, z), f = (W - w) / (W - 12), Q = [f * 188.5, f * 78.5, w, w * H / W]; put(camera(0.1, 1), b, F.io('b1-0.2', null, 0.6), Q);
        var s = b[2] / Q[2], at = [b[0] + (194 - Q[0]) * s, b[1] + (82 - Q[1]) * s, s, s], p = F.io('b1.photons-0.7', null, 0.4), n = F.lin('b1.photons-0.4', 'b1.rain-1.1') * 24; if (p > 0) { box(at, 0, '#14100a', p); rainOf(at, n, p); frame(at, C.sun, 7, p); box([at[0] + s + 16, at[1] + 6, 116, s - 12], 10, 'rgba(8,14,28,.9)', p); F.text(String(Math.floor(n)), at[0] + s + 74, at[1] + s / 2 + 22, { s: 64, w: 800, a: 'center', c: GOLD, al: p, ltr: true }); }
        F.say('b1-0.1', 'b1.photons-1.5', ['מאיפה', 'בא הרעש?'], { y: 480, s: 96, cs: [null, RED] }); F.say('b1.photons-0.9', 999, ['האור מגיע', 'במנות:', 'פוטונים'], { y: 420, s: 88, cs: [null, null, GOLD] });
      } },
      { a: 'b1.rain-0.9', draw: function () {
        F.space(0.5); var q = F.lin('b1.rain-0.2', 'b1.cups-0.8'), rain = F.io('b1.rain-0.7', 'b1.cups-0.8', 0.5, 0.5), up = F.go('b1.different-3.0', 'b1.different-1.9'), at = cups(q, 1 - up, { rain: rain }), i; F.text('10 כוסות זהות, דקה אחת', 960, 250, { s: 66, w: 700, a: 'center', al: F.io('b1.rain+0.3', 'b1.cups-1.0', 0.5, 0.4) });
        for (i = 0; i < 10; i++) { F.text(String(DROPS[i]), at(i), 800, { s: 58, w: 800, a: 'center', c: '#8fd0ff', al: F.io('b1.cups-0.7', null, 0.5) * (1 - up), ltr: true }); var v = 104 + (DROPS[i] - 100) * 3.4; box([at(i) - 66, 470, 132, 200], 4, 'rgb(' + [v * 1.25, v * 1.12, v * 0.72].map(Math.round).join(',') + ')', up); }
        F.text('בכל כוס יצא מספר קצת אחר', 960, 250, { s: 66, w: 700, a: 'center', al: F.io('b1.cups-0.5', 'b1.different-3.3', 0.5, 0.4) }); F.text('10 פיקסלים של אותו שדה', 960, 330, { s: 66, w: 700, a: 'center', al: F.io('b1.different-2.0', 'b1.end-1.2', 0.5, 0.4) });
        F.text('רעש פוטונים', 960, 330, { s: 108, w: 800, a: 'center', c: C.sun, al: F.io('b1.end-0.9', null, 0.5) }); F.text('המספר משתנה, גם כשהאור זהה', 960, 780, { s: 60, w: 600, a: 'center', al: F.io('b1.end-0.4', null, 0.5) });
      } },
      { a: 'b2-0.4', draw: function () {
        F.space(0.5); var b = LEFT, p = F.io('b2-0.2', null, 0.6), go = F.t - F.at('b2-0.4'), im = F.img('ground/fields-12km'), end = F.at('b2.field-0.9'); if (F.t < end + 0.5) alpha(p, function () { X.save(); clear(b, 0); if (im) { var k = 1.6, y = -((go * 46) % 300); X.imageSmoothingQuality = 'high'; X.drawImage(im, b[0] - 260, b[1] + y - 60, im.naturalWidth * k, im.naturalHeight * k); } var g = X.createLinearGradient(0, b[1] + 350, 0, b[1] + 390); g.addColorStop(0, 'rgba(255,209,102,0)'); g.addColorStop(0.5, 'rgba(255,209,102,.9)'); g.addColorStop(1, 'rgba(255,209,102,0)'); X.fillStyle = g; X.fillRect(b[0], b[1] + 350, b[2], 40); X.restore(); });
        put(camera(0.2, 1), b, F.io('b2.field-1.1', null, 0.7)); var q = spot(b, BRIGHT), d = spot(b, DARK); ring(q, 92, F.io('b2.field-0.2', 'b2.dark-0.5', 0.4, 0.4), C.mint, 9); ring(d, 92, F.io('b2.dark-0.2', null, 0.4), RED, 9);
        F.num('b2.time-1.4', 'b2.thousandth-1.8', '7', ['ק"מ בשנייה,', 'מהירות הקרקע'], { y: 560, s: 250, us: 60 }); F.say('b2.thousandth-1.4', 'b2.field-0.8', ['פיקסל עובר', 'בפחות מאלפית', 'השנייה'], { y: 440, s: 78, cs: [null, C.sun, C.sun] });
        F.num('b2.field+0.3', 'b2.dark-0.6', '×39', ['שדה בהיר:', 'האור מול הרעש'], { y: 560, s: 210, us: 58, c: C.mint }); F.num('b2.five-1.6', null, '×5', ['מקום כהה:', 'האור מול הרעש'], { y: 560, s: 230, us: 58, c: RED }); F.say('b2.dark-0.2', 'b2.five-1.9', ['מקום כהה:', 'פי 10 פחות אור'], { y: 480, s: 78, cs: [RED] });
      } },
      { a: 'b3-0.4', draw: function () {
        F.space(0.5); var cut = [F.go('b3.wide-0.1', 'b3.wide+0.8'), F.go('b3.long-0.1', 'b3.long+0.8'), F.go('b3.time-0.1', 'b3.time+0.8')]; light(cut, 32 + 5 * F.lin('b3-0.4', 'b3.end'));
        if (EDGE) [['wide', 'רוחב', 'b3.wide-0.9', [84, 64]], ['long', 'אורך', 'b3.long-0.9', [-70, 74]], ['time', 'זמן', 'b3.time-0.9', [84, 16]]].forEach(function (e) { var a = EDGE[e[0]], m = [(a[0][0] + a[1][0]) / 2 + e[3][0], (a[0][1] + a[1][1]) / 2 + e[3][1]]; F.text(e[1], m[0], m[1], { s: 56, w: 800, a: 'center', c: C.w, al: F.io(e[2], 'b3.end+0.3', 0.5, 0.3), sh: true }); });
        F.say('b3-0.1', 'b3.long+0.3', ['פיקסל קטן יותר:', 'חצי ועוד חצי'], { y: 470, s: 80, cs: [null, C.sun] }); F.say('b3.long+0.7', 'b3.time-1.3', ['נשאר', 'רבע מהאור'], { y: 470, s: 88, cs: [null, C.sun] }); F.say('b3.time-0.9', 'b3.eighth-1.3', ['וחצי', 'מהזמן'], { y: 470, s: 96, cs: [null, C.sun] }); F.num('b3.eighth-1.0', 'b3.end+0.5', '1/8', 'מהאור', { y: 560, s: 250, us: 72 });
        F.rule('b3.end+0.6', 999, ['פיקסל קטן פי שניים:', 'שמינית מהאור'], { s: 104, cs: [null, C.sun] });
      } },

      /* three: the same field, 32 times */
      { a: 'c1-0.4', draw: function () {
        F.space(0.5); var b = LEFT, w = F.lin('c1.wait-0.8', 'c1.metres+1.2'), long = F.t > F.at('c1.longer-0.3'); put(camera(0.2, 1), b, F.io('c1-0.2', null, 0.6)); if (long) put(camera(0.2, 32, 32 * w), b, F.io('c1.longer-0.3', null, 0.8)); frame(b, 'rgba(255,255,255,.35)', 3, 1);
        F.say('c1-0.1', 'c1.longer-0.9', ['איך מחזירים', 'את האור?'], { y: 480, s: 88, cs: [null, GOLD] }); F.say('c1.longer-0.5', 'c1.wait-0.6', ['לאסוף אור', 'פי 32 זמן?'], { y: 480, s: 88, cs: [null, GOLD] }); F.num('c1.metres-2.0', null, '160', ['מטרים זזה הקרקע', 'בזמן הזה'], { y: 560, s: 220, us: 56, c: RED });
      } },
      { a: 'c2-0.4', draw: function () {
        F.space(0.5); var A = F.at('c2.strip-0.5'), B = F.at('c2.second-0.3'), T = F.at('c2.grows-0.4'), Z = F.at('c2.read-0.7'), t = F.t, st = function (x) { var i = Math.floor(x), f = x - i; return i + F.eio(F.clamp((f - 0.45) / 0.55, 0, 1)); };
        var u = t < A ? -0.45 + 0.45 * F.go('c2.strip-1.4', 'c2.strip-0.5') : t < B ? 0 : t < T ? st(2 * (t - B) / (T - B) + 0.4) : 2 + st(5 * F.clamp((t - T) / (Z - T), 0, 0.9999) + 0.0); u = Math.min(ROWS - 1, u); var done = t > F.at('c2.read-0.3');
        rows(u, F.io('c2-0.2', null, 0.6), { done: done, many: t < F.at('c2.rows-0.9') ? 1 : 1 + Math.floor(F.lin('c2.rows-0.9', 'c2.rows+0.3') * (ROWS - 1) + 0.001) });
        F.text('שורה אחת של תאים', 960, 250, { s: 66, w: 700, a: 'center', al: F.io('c2.way-0.3', 'c2.rows-1.1', 0.5, 0.4) }); F.text('32 שורות (בציור 8)', 960, 250, { s: 66, w: 700, a: 'center', al: F.io('c2.rows-0.5', 'c2.strip-0.9', 0.5, 0.4) }); F.text('אותו פס קרקע, שורה אחר שורה', 960, 250, { s: 66, w: 700, a: 'center', c: C.sun, al: F.io('c2.second-0.9', 'c2.read-0.9', 0.5, 0.4) });
        F.text('הלוויין טס', 150, 700, { s: 50, w: 700, a: 'left', c: C.dim, al: F.io('c2.strip-0.3', 'c2.read-0.8', 0.5, 0.4) }); F.arrow([400, 684], [560, 684], C.dim, 5, { al: F.io('c2.strip-0.3', 'c2.read-0.8', 0.5, 0.4) });
        var q = F.io('c2.read-0.1', null, 0.6); if (q > 0) { F.fill('#070c18', 0.82 * q); F.text('חיבור שורות', 960, 500, { s: 150, w: 800, a: 'center', c: C.sun, al: q }); F.text('TDI: כל השורות אוספות אור מאותו פס קרקע', 960, 640, { s: 62, w: 600, a: 'center', al: q }); }
      } },
      { a: 'c3-0.4', draw: function () {
        F.space(0.5); var b = LEFT, P = [104, 46, 120, 80], g = F.go('c3.many-0.5', 'c3.many+1.3'), x = b[0] + b[2] * g, d = [b[0] + (DARK[0] - P[0]) / P[2] * b[2], b[1] + (DARK[1] - P[1]) / P[3] * b[3]]; put(camera(0.2, 1), b, F.io('c3-0.2', null, 0.6), P);
        if (g > 0) { X.save(); X.beginPath(); X.rect(b[0], b[1], b[2] * g, b[3]); X.clip(); put(camera(0.2, 32), b, 1, P); X.restore(); if (g < 1) F.poly([[x, b[1]], [x, b[1] + b[3]]], '#ffffff', 7); } ring(d, 104, F.io('c3.many+1.9', null, 0.5), C.mint, 9);
        F.say('c3.one-1.0', 'c3.many-0.8', ['שורה', 'אחת'], { y: 480, s: 110, cs: [null, C.sun] }); F.say('c3.many-0.4', 'c3.eighty-1.9', ['32', 'שורות'], { y: 480, s: 110, cs: [C.sun, null] }); F.num('c3.eighty-1.6', null, '×85', ['מקום כהה: האור', 'מול הרעש (היה ×5)'], { y: 560, s: 230, us: 54, c: C.mint });
      } },
      { a: 'c4-0.4', draw: function () {
        var t = F.t - F.at('c4.turns-0.6'), a = t > 0 ? 5 * Math.sin(t * 1.7) : 0, foot; F.sat({ under: [-98, 38, 20, 700], sat: { wing: 44 }, q: S.turn([1, 0, 0], a), cam: { yaw: 118, pitch: 10, dist: 8.6, fov: 32, at: [0, 0, 0.2], shift: [-0.2, -0.12] }, sun: [0.3, 0.6, -0.8], shine: 1, amb: 0.25, over: function (c, cam) {
          var from = S.apply(S.turn([1, 0, 0], a), [0, 0, 1.0]), to = S.apply(S.turn([1, 0, 0], a), [0, 0, 3.6]), p = cam.at(from), q = cam.at(to), g = c.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, 'rgba(255,209,102,.75)'); g.addColorStop(1, 'rgba(255,209,102,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(p[0] - 3, p[1]); c.lineTo(q[0] - 26, q[1]); c.lineTo(q[0] + 26, q[1]); c.lineTo(p[0] + 3, p[1]); c.fill(); foot = q; } }); F.shade('r', 0.6);
        F.say('c4.condition-0.8', 'c4.turns-1.0', ['תנאי אחד:', 'הלוויין יציב'], { y: 480, s: 92, cs: [null, C.mint] }); F.say('c4.turns-0.6', 'c4.smeared-2.2', ['הסתובב מעט:', 'כל שורה רואה', 'מקום אחר'], { y: 430, s: 80, cs: [RED] });
      } },
      { a: 'c4.smeared-2.0', draw: function () { F.space(0.5); var b = LEFT; put(camera(0.2, 32, 7 * F.go('c4.smeared-1.6', 'c4.smeared+0.6')), b, F.io('c4.smeared-1.9', null, 0.4)); frame(b, 'rgba(255,255,255,.35)', 3); F.say('c4.smeared-1.0', null, ['התמונה', 'נמרחת'], { y: 480, s: 104, cs: [null, RED] }); } },
      { a: 'c4.quiet-2.6', draw: function () {
        F.space(); F.sat({ stars: 0, sat: { open: 1, wing: 44, spin: [F.t * 900, F.t * 760, F.t * 820, F.t * 680], glow: { w1: C.mint, w2: C.mint, w3: C.mint, w4: C.mint }, dim: 0.5 }, cam: { yaw: 130, pitch: 18, dist: 5.6, fov: 32, at: [0, 0, 0], shift: [-0.2, 0] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.4 }); F.shade('r', 0.5);
        F.say('c4.quiet-2.6', 'c4.end+0.5', ['הגלגלים', 'של פרק 4:', 'שקטים מאוד'], { y: 430, s: 88, cs: [null, null, C.mint] }); F.rule('c4.end+0.6', 999, ['עוד שורות, עוד אור,', 'כל עוד הלוויין יציב'], { s: 104, cs: [null, C.mint] });
      } },

      /* four: the number of shades */
      { a: 'd1-0.4', draw: function () {
        F.space(0.5); F.say('d1.number-1.6', 'd1.five-0.5', ['כמה גוונים', 'אפשר לרשום?'], { side: 'c', y: 520, s: 110, cs: [null, C.sun] });
        [[32, '5 ביטים', '32 גוונים', 'd1.five-0.3'], [256, '8 ביטים', '256 גוונים', 'd1.eight-0.3'], [4096, '12 ביטים', '4,096 גוונים', 'd1.twelve-0.3']].forEach(function (q, i) {
          var y = 330 + i * 200, p = F.io(q[3], null, 0.6), n = Math.min(q[0], 256), k; alpha(p, function () { for (k = 0; k < n; k++) { var v = Math.round(255 * Math.pow(k / (n - 1), 0.85)); X.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; X.fillRect(96 + 940 * k / n, y - 60, 940 / n + 1, 130); } }); frame([96, y - 60, 940, 130], 'rgba(255,255,255,.55)', 3, p); F.text(q[1], 1792, y + 28, { s: 70, w: 800, al: p }); F.text(q[2], 1440, y + 28, { s: 70, w: 800, c: C.sun, al: p });
        });
      } },
      { a: 'd2-0.4', draw: function () {
        F.space(0.5); var b = LEFT, R = [290, 213, 160, 160 / 1.5], z = F.go('d2.this+1.1', 'd2.this+2.5'), Q = [R[0] * z, R[1] * z, F.lerp(480, R[2], z), F.lerp(320, R[3], z)], g = F.go('d2.stretch-0.2', 'd2.stretch+1.8'), top = Math.round(Math.exp(F.lerp(Math.log(3400), Math.log(420), g)) / 5) * 5, k = b[2] / Q[2]; put(dale(12, top), b, F.io('d2-0.2', null, 0.6), Q); put(dale(5, 420), b, F.io('d2.few-0.2', null, 0.7), Q); frame(b, 'rgba(255,255,255,.35)', 3);
        frame([b[0] + (R[0] - Q[0]) * k, b[1] + (R[1] - Q[1]) * k, R[2] * k, R[3] * k], C.sun, 7, F.io('d2.this-0.3', 'd2.this+2.3', 0.4, 0.4));
        F.say('d2.valley-0.4', 'd2.this-1.0', ['עמק יוסמיטי,', 'בחורף'], { y: 480, s: 88, cs: [null, C.ice] }); F.say('d2.this-0.6', 'd2.hundred-1.8', ['מדרון בצל:', 'נראה שחור'], { y: 480, s: 88, cs: [null, C.dim] }); F.num('d2.hundred-1.5', 'd2.stretch-0.9', '400', ['גוונים', 'בתוך השחור'], { y: 560, s: 240, us: 64 }); F.say('d2.stretch-0.5', 'd2.few-0.6', ['מותחים אותם,', 'והמדרון מופיע'], { y: 480, s: 84, cs: [null, C.mint] }); F.num('d2.few-0.2', null, '3', ['גוונים בלבד', 'עם 5 ביטים'], { y: 560, s: 260, us: 64, c: RED });
      } },
      { a: 'd3-0.4', draw: function () {
        F.sat({ under: [10, 44, 0, 700], sat: { wing: 44, dish: [200, 40] }, cam: { yaw: 130, pitch: 14, dist: 9.2, fov: 32, at: [0, 0, 0], shift: [-0.24, -0.16] }, sun: [0.3, 0.6, -0.8], shine: 1, amb: 0.25 }); F.shade('r', 0.6); var p = F.io('d3.sent-1.2', null, 0.6), i; for (i = 0; i < 26; i++) { var u = ((i / 26) + F.t * 0.16) % 1, x = F.lerp(560, 760, u), y = F.lerp(500, 1010, u); F.text(F.rnd(i, 71) > 0.5 ? '1' : '0', x + 26 * (F.rnd(i, 72) - 0.5), y, { s: 50, w: 800, a: 'center', c: GOLD, al: p * Math.sin(Math.PI * F.clamp(u * 1.1, 0, 1)), ltr: true }); }
        F.say('d3-0.1', 'd3.sent-1.4', ['ולמה לא', 'עוד יותר?'], { y: 480, s: 96, cs: [null, C.sun] }); F.say('d3.sent-1.0', null, ['כל ביט', 'צריך לשדר'], { y: 480, s: 96, cs: [null, GOLD] });
      } },
      { a: 'd3.noise-0.9', draw: function () {
        F.space(0.5); var b = [96, 230, 1040, 660], m = b[1] + b[3] / 2, A = 74, g = F.go('d3.smaller-0.9', 'd3.smaller+1.3'), d = F.lerp(230, 26, g), p = F.io('d3.noise-0.7', null, 0.5), n = 88, i, pts = [], y, off = Math.floor(F.t * 14); X.save(); clear(b, 0); F.fill('rgba(120,150,200,.06)');
        for (i = -14; i <= 14; i++) { y = m + (i + 0.5) * d; F.poly([[b[0], y], [b[0] + b[2], y]], 'rgba(150,185,240,.75)', d < 60 ? 2 : 4, { al: p }); } for (i = 0; i < n; i++) pts.push([b[0] + i * 12, m + A * (F.rnd(i + off, 81) + F.rnd(i + off, 82) - 1)]); F.poly(pts, GOLD, 5, { al: p }); X.restore();
        F.say('d3.noise-0.9', 'd3.smaller-1.0', ['הרעש קטן', 'מהמדרגה:', 'הגוון ברור'], { y: 430, s: 80, cs: [GOLD, null, C.mint] }); F.say('d3.smaller-0.6', 'd3.end+0.5', ['מדרגה קטנה', 'מהרעש:', 'הגוון מקרי'], { y: 430, s: 80, cs: [null, GOLD, RED] }); F.rule('d3.end+0.6', 999, ['שומרים גוונים', 'עד גודל הרעש'], { s: 110, cs: [null, C.sun] });
      } },

      { a: 'r1-0.4', draw: function () { F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.5), y: 500, names: [['שונה מהרקע?', 'אפשר לגלות'], ['פיקסל קטן:', 'פחות אור'], ['עוד שורות,', 'אם יציבים'], ['גוונים:', 'עד גודל הרעש']], lit: F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3 }, parts); } },
      { a: 'r2-0.4', draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.8', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t3-island', { w: 690, h: 388, a: 'r2.sim-0.9', st: [[0, { p: 40, b: 'red' }]], box: [200, 90, 1504, 846], al: F.io('r2.sim-0.8', 'r2.guess-0.7', 0.6, 0.5) });
        F.text('באיזה צבע האי בולט הכי הרבה?', 960, 330, { s: 84, w: 800, a: 'center', c: C.sun, al: F.io('r2.guess-0.4', null, 0.6) }); [['כחול', '#6ea0ff', 1440], ['אדום', '#ff6f66', 960], ['תת-אדום קרוב', '#c39bff', 480]].forEach(function (q, i) { var p = F.io(F.at('r2.guess+0.2') + 0.35 * i, null, 0.5); alpha(p, function () { X.fillStyle = q[1]; X.beginPath(); X.arc(q[2], 590, 104, 0, 7); X.fill(); }); F.text(q[0], q[2], 790, { s: 62, w: 800, a: 'center', al: p }); });
      } }
    ];
  }
});
