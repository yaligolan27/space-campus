/* Chapter 7, topic 2: how small can we see. Four parts, by the steps of the topic: one pixel, the light that bends at the opening, choosing a pixel and a width, a number plate from space. */
FILM({
  name: 'כמה קטן אפשר לראות',
  about: 'למה אי אפשר לקרוא לוחית רישוי מהחלל. מה נכנס לפיקסל אחד, מה הפתח של הטלסקופ עושה לאור, איך בוחרים יחד מראה, פיקסל ורוחב, ואיזו מראה הייתה מספיקה לאותיות של 7 ס"מ. הדוגמאות: נמל קטן בקליפורניה, Sentinel-2 מול WorldView-3, והמראה של טלסקופ ווב.',
  sources: ['USDA NAIP / USGS The National Map (Santa Cruz harbor; Winthrop, Massachusetts)', 'NASA Worldview, MODIS Terra, 15.7.2023', 'NASA/Goddard: James Webb Space Telescope mirrors, GSFC_20171208_Archive_e000162', 'eoPortal: WorldView-3', 'ESA: Sentinel-2'],
  clips: { coast72: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1432, d: 8, credit: 'NASA' },
    wings72: { url: 'https://images-assets.nasa.gov/video/1511201_JWST_L-D_Apvd_Final/1511201_JWST_L-D_Apvd_Final~orig.mp4', a: 533, d: 9.4, crop: 'iw*0.72:ih*0.72:iw*0.2:ih*0.12', credit: 'NASA (הדמיה)' } },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 2 · חלק 1 מתוך 4', 'מכונית אחת, פיקסל אחד'], ['a2-0.4', 'נושא 2 · חלק 1 מתוך 4 · דוגמה', 'נמל קטן בקליפורניה'], ['a3-0.4', 'נושא 2 · חלק 1 מתוך 4', 'מכונית אחת, פיקסל אחד'],
    ['b1-0.4', 'נושא 2 · חלק 2 מתוך 4', 'האור מתכופף בפתח'], ['b3-0.4', 'נושא 2 · חלק 2 מתוך 4 · דוגמה', 'שתי מנורות על הרציף'],
    ['c1-0.4', 'נושא 2 · חלק 3 מתוך 4', 'לבחור פיקסל, לבחור רוחב'], ['c4-0.4', 'נושא 2 · חלק 3 מתוך 4 · דוגמה', 'שני לוויינים, שתי בחירות'],
    ['d1-0.4', 'נושא 2 · חלק 4 מתוך 4', 'לוחית רישוי מהחלל?'], ['d2-0.4', 'נושא 2 · חלק 4 מתוך 4 · דוגמה', 'המראה של טלסקופ ווב'], ['d3-0.4', 'נושא 2 · חלק 4 מתוך 4', 'לוחית רישוי מהחלל?'],
    ['r1-0.4', 'נושא 2 · כמה קטן אפשר לראות', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic two: how small can we see? In films, somebody says |enlarge| enlarge, and a picture from space gets sharper and sharper, until we can read the |plate| number plate of a car. In real life, we only get |squares| bigger squares. The limit is not in the computer. It is in the |light| light itself. Let us see |why| why.',
      'נושא 2: כמה קטן אפשר לראות. בסרטים מישהו אומר |enlarge| להגדיל, והתמונה מהחלל מתחדדת עוד ועוד, עד שאפשר לקרוא |plate| לוחית רישוי של מכונית. במציאות מקבלים רק |squares| ריבועים גדולים יותר. הגבול לא נמצא במחשב. הוא נמצא |light| באור עצמו. בואו נראה |why| למה.', 1.0],
    ['s1', 'There are four parts. |one| One: one car, one pixel. |two| Two: light bends at the opening. |three| Three: choosing a pixel, choosing a width. |four| Four: a number plate from space?',
      'יש ארבעה חלקים. |one| הראשון: מכונית אחת, פיקסל אחד. |two| השני: האור מתכופף בפתח. |three| השלישי: לבחור פיקסל, לבחור רוחב. |four| הרביעי: לוחית רישוי מהחלל?', 1.2],
    ['a1', 'A picture from space is a |table| table of numbers. Every number is the light that came from one |square| square on the ground. A car, the road around it, a shadow: everything inside is |mixed| mixed into one colour, and nobody can take it |apart| apart later. The side of this square is called the ground pixel.',
      'תמונה מהחלל היא |table| טבלה של מספרים. כל מספר הוא האור שהגיע |square| מריבוע אחד על הקרקע. מכונית, הכביש שסביבה, צל: כל מה שבפנים |mixed| מתערבב לצבע אחד, ואף אחד לא יוכל |apart| להפריד אותו אחר כך. לאורך הצלע של הריבוע הזה קוראים פיקסל על הקרקע.', 2.4],
    ['a2', 'This is a small |harbour| harbour in California. When each square is half a metre, the |car| car is easy to see. At |two| two metres, it is only a smudge. And at |five| five metres, like on our satellite, the whole car is smaller than one square. Something is standing there, but we cannot say |what| what.',
      'זה |harbour| נמל קטן בקליפורניה. כשכל ריבוע הוא חצי מטר, קל לראות את |car| המכונית. |two| ב-2 מטרים היא כבר רק כתם. ועם ריבועים |five| של 5 מטרים, כמו בלוויין שלנו, המכונית כולה קטנה מריבוע אחד. משהו עומד שם, אבל אי אפשר לומר |what| מה.', 1.4],
    ['a3', 'So there is a simple rule. |one| One pixel: something is there. |five| Five: we see a shape. |ten| Ten: we begin to know what it is. Our satellite does not look for cars. It photographs |fields| fields, and one field is three thousand six hundred pixels.',
      'לכן יש כלל פשוט. |one| פיקסל אחד: יש שם משהו. |five| חמישה: רואים צורה. |ten| עשרה: מתחילים לזהות מה זה. הלוויין שלנו לא מחפש מכוניות. הוא מצלם |fields| שדות, ושדה אחד הוא 3,600 פיקסלים.', 1.8],
    ['b1', 'Then why not simply make the pixels |smaller| smaller? Because there is another limit, and it comes |before| before the pixel. Light is a |wave| wave. Look at waves in the sea, when they pass through a |gap| gap in a harbour wall. They do not only go straight on. They |spread| spread to the sides.',
      'אז למה לא פשוט |smaller| להקטין את הפיקסלים? כי יש עוד גבול, והוא בא |before| לפני הפיקסל. אור הוא |wave| גל. הסתכלו על גלי ים שעוברים |gap| בפתח שבקיר של נמל. הם לא ממשיכים רק ישר. הם |spread| נפרשים לצדדים.', 1.2],
    ['b2', 'And the |narrow| narrower the gap, the more they spread. This is called diffraction. It also happens to light, when it enters a |telescope| telescope. So a |point| point of light on the ground does not look like a point in the picture. It becomes a |spot| spot, with rings around it.',
      'וככל שהפתח |narrow| צר יותר, הם נפרשים יותר. לתופעה הזאת קוראים עקיפה. היא קורית גם לאור, כשהוא נכנס |telescope| לטלסקופ. לכן |point| נקודה של אור על הקרקע לא נראית בתמונה כמו נקודה. היא הופכת |spot| לכתם, עם טבעות סביבו.', 1.8],
    ['b3', 'It is night, and |lamps| two red lamps are shining on the pier, five metres apart. We look from seven hundred kilometres, through an opening of |ten| ten centimetres. The two spots run together, and we see |one| one lamp. Now an opening of |twenty| twenty centimetres. The spots are half as big, and there are |two| two lamps again.',
      'לילה, ועל הרציף דולקות |lamps| שתי מנורות אדומות, במרחק 5 מטרים זו מזו. אנחנו מסתכלים מ-700 קילומטר, דרך פתח |ten| של 10 סנטימטרים. שני הכתמים מתחברים, ורואים |one| מנורה אחת. עכשיו פתח |twenty| של 20 סנטימטרים. הכתמים קטנים פי שניים, ושוב רואים |two| שתי מנורות.', 4.2],
    ['c1', 'Now let us build the |camera| camera of our satellite. Light comes up from the Earth, hits the |first| first mirror, jumps to the |second| second, and lands on a row of |row| detectors: twelve thousand tiny cells that count light. How much ground does one cell see? Let us |far| draw a simple camera that sees exactly the same, in one straight line. What matters is the distance from the opening to the cells. This is the focal length.',
      'עכשיו נבנה את |camera| המצלמה של הלוויין שלנו. האור מגיע מכדור הארץ, פוגע |first| במראה הראשונה, קופץ |second| לשנייה, ונופל על שורה של |row| גלאים: 12,000 תאים זעירים שסופרים אור. כמה קרקע רואה תא אחד? |far| נצייר מצלמה פשוטה שרואה בדיוק אותו דבר, בקו ישר אחד. מה שקובע הוא המרחק מהפתח אל התאים. קוראים לו אורך המוקד.', 2.2],
    ['c2', 'Ours is ninety-one centimetres. So each cell sees |five| five metres, and the whole row sees |sixty| sixty kilometres. Let us move the row |longer| farther away: three metres. Now each cell sees only a metre and a |half| half. But the whole row sees |narrow| less too: eighteen kilometres, instead of sixty.',
      'אצלנו הוא 91 סנטימטרים. לכן כל תא רואה |five| 5 מטרים, וכל השורה יחד רואה |sixty| 60 קילומטר. עכשיו |longer| נרחיק את השורה: 3 מטרים. כל תא רואה רק |half| מטר וחצי. אבל גם השורה כולה רואה |narrow| פחות: 18 קילומטר, במקום 60.', 1.6],
    ['c3', 'And do we now see details of a metre and a |half| half? No. The |mirror| mirror still spreads every point, almost three metres to each side. So |several| several small pixels photograph the same spot, and tell us the same thing. That is why we choose |both| both together: the mirror and the pixel.',
      'ועכשיו רואים פרטים של |half| מטר וחצי? לא. |mirror| המראה עדיין מורחת כל נקודה, כמעט 3 מטרים לכל צד. לכן |several| כמה פיקסלים קטנים מצלמים את אותו כתם, ומספרים לנו אותו דבר. בגלל זה בוחרים את |both| שניהם יחד: את המראה ואת הפיקסל.', 4.2],
    ['c4', 'Every satellite chooses in its own way. |sentinel| Sentinel 2 sees a strip of two hundred and ninety kilometres, with pixels of ten metres. |worldview| WorldView 3 has pixels of thirty-one centimetres, but its strip is only |thirteen| thirteen kilometres wide.',
      'כל לוויין בוחר אחרת. |sentinel| Sentinel-2 מצלם פס של 290 קילומטר, עם פיקסלים של 10 מטרים. |worldview| ל-WorldView-3 יש פיקסלים של 31 סנטימטרים, אבל הפס שלו |thirteen| ברוחב 13 קילומטר בלבד.', 1.8],
    ['d1', 'Now back to the |film| film. How big must the mirror be, from seven hundred kilometres? For a detail of one metre, |half| half a metre. But a letter on a |plate| number plate is only seven centimetres high. To read it, we must separate |three| three centimetres. And for that, we need a mirror almost |sixteen| sixteen metres wide.',
      'עכשיו נחזור |film| לסרט. איזו מראה צריך, מגובה 700 קילומטר? לפרט של מטר אחד מספיק |half| חצי מטר. אבל אות |plate| בלוחית רישוי גבוהה רק 7 סנטימטרים. כדי לקרוא אותה צריך להפריד |three| 3 סנטימטרים. ובשביל זה צריך מראה ברוחב של כמעט |sixteen| 16 מטרים.', 1.6],
    ['d2', 'This is the |webb| mirror of the Webb telescope, the biggest that was ever sent to space. Look at the |people| people below it. It is six and a half metres wide, and it was launched |folded| folded. Our mirror would have to be more than |twice| twice as wide.',
      'זאת |webb| המראה של טלסקופ ווב, הגדולה ביותר שנשלחה אי פעם לחלל. הסתכלו על |people| האנשים שמתחתיה. הרוחב שלה 6.5 מטרים, ושיגרו אותה |folded| מקופלת. המראה שלנו הייתה צריכה להיות רחבה |twice| יותר מפי שניים.', 1.6],
    ['d3', 'And even then, the |air| air on the way would blur the letters. And there is one more reason, the simplest of all. A number plate stands |upright| upright. From |above| above, we see only its thin |edge| edge.',
      'וגם אז, |air| האוויר שבדרך היה מטשטש את האותיות. ויש עוד סיבה, הפשוטה מכולן. לוחית רישוי עומדת |upright| זקופה. |above| מלמעלה רואים רק את |edge| הקצה הדק שלה.', 5.4],
    ['r1', 'Let us go over it once more. |one| One: everything inside a pixel becomes one colour. |two| Two: the opening spreads the light. A wider opening, a smaller spot. |three| Three: we choose the mirror, the pixel and the width together. |four| Four: to read a number plate, we would need a mirror of sixteen metres.',
      'נסכם. |one| הראשון: כל מה שבתוך פיקסל הופך לצבע אחד. |two| השני: הפתח מורח את האור. פתח רחב יותר, כתם קטן יותר. |three| השלישי: בוחרים יחד את המראה, את הפיקסל ואת הרוחב. |four| הרביעי: כדי לקרוא לוחית רישוי היינו צריכים מראה של 16 מטרים.', 1.2],
    ['r2', 'And now it is your |turn| turn. In the first |sim| demonstration, you make the pixel bigger, over the same harbour. But first, |guess| guess: at what size can you no longer say what is tied to the |pier| pier? One metre? Three? |ten| Ten?',
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה אתם מגדילים את הפיקסל, מעל אותו נמל. אבל קודם |guess| נחשו: באיזה גודל כבר אי אפשר לומר מה עוגן |pier| ברציף? מטר אחד? שלושה? |ten| עשרה?', 2.6]
  ],

  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, D = Math.PI / 180, GREY = '#b9c9e2', RED = '#ff7a6a', GOLD = '#ffd166', NEED = 15.7;
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function frame(b, col, w, al) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.strokeRect(b[0], b[1], b[2], b[3]); }); }
    /* a measure from a to b with its number beside it */
    function measure(a, b, s, at, al, o) { o = o || {}; var c = o.c || C.sun, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l * 14, (b[0] - a[0]) / l * 14]; F.poly([a, b], c, 5, { al: al }); [a, b].forEach(function (p) { F.poly([[p[0] - n[0], p[1] - n[1]], [p[0] + n[0], p[1] + n[1]]], c, 5, { al: al }); }); F.text(s, at[0], at[1], { s: o.s || 52, w: 800, a: o.a || 'center', c: c, al: al }); }

    /* ---- the harbour: a photograph from an aeroplane, 330 by 220 m, its own pixel is 0.46 m ---- */
    var HB = 330 / 720, CAR = [421.5, 281], PIER = [528, 160], sums = null, cells = {}, order = [];
    function sum() {
      if (sums) return sums; var im = F.img('ground/see-harbor'); if (!im || !im.naturalWidth) return null; var c = document.createElement('canvas'), w = c.width = im.naturalWidth, h = c.height = im.naturalHeight, g = c.getContext('2d'), d, s = [0, 1, 2].map(function () { return new Float64Array((w + 1) * (h + 1)); }), x, y, k, n = w + 1;
      g.drawImage(im, 0, 0); d = g.getImageData(0, 0, w, h).data; for (y = 0; y < h; y++) for (x = 0; x < w; x++) for (k = 0; k < 3; k++) s[k][(y + 1) * n + x + 1] = d[4 * (y * w + x) + k] + s[k][y * n + x + 1] + s[k][(y + 1) * n + x] - s[k][y * n + x]; return sums = { w: w, h: h, s: s, im: im };
    }
    /* the light of a rectangle of the photograph, mixed into one colour */
    function mean(t, x0, y0, x1, y1) {
      x0 = F.clamp(x0, 0, t.w); x1 = F.clamp(x1, 0, t.w); y0 = F.clamp(y0, 0, t.h); y1 = F.clamp(y1, 0, t.h); var a = (x1 - x0) * (y1 - y0), n = t.w + 1; if (a < 1e-6) return null;
      function up(s, x, y) { var i = Math.min(t.w - 1, Math.floor(x)), j = Math.min(t.h - 1, Math.floor(y)), u = x - i, v = y - j, q = j * n + i; return (1 - v) * ((1 - u) * s[q] + u * s[q + 1]) + v * ((1 - u) * s[q + n] + u * s[q + n + 1]); }
      return t.s.map(function (s) { return (up(s, x1, y1) - up(s, x0, y1) - up(s, x1, y0) + up(s, x0, y0)) / a; });
    }
    /* the whole photograph in squares of p metres; one square stands right on the car */
    function grid(p) {
      var k = p.toFixed(2), t = sum(), s = p / HB; if (!t) return null; if (cells[k]) return cells[k]; var i0 = -Math.ceil(CAR[0] / s), j0 = -Math.ceil(CAR[1] / s), nx = Math.ceil((t.w - CAR[0]) / s) - i0 + 1, ny = Math.ceil((t.h - CAR[1]) / s) - j0 + 1, c = document.createElement('canvas'), g, im, i, j, m, q;
      c.width = nx; c.height = ny; g = c.getContext('2d'); im = g.createImageData(nx, ny); for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { m = mean(t, CAR[0] + (i + i0 - 0.5) * s, CAR[1] + (j + j0 - 0.5) * s, CAR[0] + (i + i0 + 0.5) * s, CAR[1] + (j + j0 + 0.5) * s); q = 4 * (j * nx + i); if (m) { im.data[q] = m[0]; im.data[q + 1] = m[1]; im.data[q + 2] = m[2]; im.data[q + 3] = 255; } }
      g.putImageData(im, 0, 0); order.push(k); if (order.length > 6) delete cells[order.shift()]; return cells[k] = { c: c, i0: i0, j0: j0, s: s };
    }
    /* mid: the place of the photograph that stands at the point at of the frame, z: pixels of the frame for a metre, p: the side of a square in metres (0: the photograph itself) */
    function harbour(mid, z, p, o) {
      o = o || {}; var t = sum(), at = o.at || [960, 540], q = z * HB, g; if (!t) return;
      alpha(o.al == null ? 1 : o.al, function () {
        if (o.box) { X.beginPath(); X.rect(o.box[0], o.box[1], o.box[2], o.box[3]); X.clip(); }
        if (p < 0.6) { X.imageSmoothingEnabled = p === 0; X.imageSmoothingQuality = 'high'; X.drawImage(t.im, at[0] - mid[0] * q, at[1] - mid[1] * q, t.w * q, t.h * q); }
        else { g = grid(p); X.imageSmoothingEnabled = false; X.drawImage(g.c, at[0] + (CAR[0] + (g.i0 - 0.5) * g.s - mid[0]) * q, at[1] + (CAR[1] + (g.j0 - 0.5) * g.s - mid[1]) * q, g.c.width * g.s * q, g.c.height * g.s * q); }
      });
    }

    /* ---- a number plate: 52 by 11.5 cm, letters of 7 cm ---- */
    function plate(x, y, w, al, o) {
      o = o || {}; var h = w * 11.5 / 52, G = o.ctx || X; if (al <= 0) return; G.save(); G.globalAlpha *= Math.min(1, al); if (o.turn) G.transform.apply(G, o.turn); else G.translate(x, y); G.shadowColor = 'rgba(0,0,0,.45)'; G.shadowBlur = o.flat ? 0 : 0.12 * h; G.fillStyle = '#f7c81e'; G.beginPath(); G.roundRect(-w / 2, -h / 2, w, h, 0.09 * h); G.fill(); G.shadowBlur = 0; G.lineWidth = 0.035 * h; G.strokeStyle = '#15120a'; G.beginPath(); G.roundRect(-w / 2 + 0.05 * h, -h / 2 + 0.05 * h, w - 0.1 * h, h - 0.1 * h, 0.06 * h); G.stroke();
      G.fillStyle = '#15120a'; G.font = '700 ' + 0.85 * h + 'px "Noto Sans Hebrew", Arial, sans-serif'; G.textAlign = 'center'; G.textBaseline = 'alphabetic'; G.direction = 'ltr'; G.fillText('12-345-67', 0, 0.305 * h); G.restore();
    }
    /* the plate through moving air: every line of the picture is pushed a little to the side, and all is smeared */
    var air = null;
    function shimmer(x, y, w, k) {
      if (!air) { air = document.createElement('canvas'); air.width = 1040; air.height = 260; plate(520, 130, 980, 1, { ctx: air.getContext('2d'), flat: true }); } var z = w / 980, r, st = 2; X.save(); X.filter = 'blur(' + (0.2 + 11 * k).toFixed(1) + 'px)';
      for (r = 0; r < 260; r += st) { var d = k * (13 * Math.sin(r * 0.06 + F.t * 3.4) + 9 * Math.sin(r * 0.15 - F.t * 5.1) + 5 * Math.sin(r * 0.31 + F.t * 7.7)); X.drawImage(air, 0, r, 1040, st, x - 520 * z + d * z, y + (r - 130) * z, 1040 * z, st * z + 0.8); } X.restore();
    }
    /* the plate stands on the road and the camera climbs from the front to straight above. el: how high the camera is, in degrees */
    function stand(el) {
      var cam = S.orbitCam({ x: 0, y: 0, w: 1920, h: 1080, yaw: 0, pitch: el, dist: 2.3, fov: 20, at: [0, 0, 0.03], upz: 1, shift: [0, -0.04] }), at = function (p) { var q = cam.at(p); return [q[0], q[1]]; }, w = 0.52, h = 0.115, s = at([0, w / 2, 0])[0] > at([0, -w / 2, 0])[0] ? 1 : -1, i, L = -0.0575;
      for (i = -8; i <= 8; i++) { F.poly([at([-1.6, i * 0.2, L]), at([1.2, i * 0.2, L])], '#7f93b8', 2, { al: 0.28 }); F.poly([at([i * 0.17, -1.6, L]), at([i * 0.17, 1.6, L])], '#7f93b8', 2, { al: 0.28 }); }
      var a = at([0, -s * w / 2, h / 2]), b = at([0, s * w / 2, h / 2]), c = at([0, -s * w / 2, -h / 2]), W0 = 1000, H0 = W0 * 11.5 / 52, m = [(b[0] - a[0]) / W0, (b[1] - a[1]) / W0, (c[0] - a[0]) / H0, (c[1] - a[1]) / H0]; plate(0, 0, W0, 1, { flat: true, turn: [m[0], m[1], m[2], m[3], (b[0] + c[0]) / 2, (b[1] + c[1]) / 2] });
      var e = at([-0.004, -s * w / 2, h / 2]), f = at([-0.004, s * w / 2, h / 2]); F.poly([a, b, f, e], '#ffe27a', 3, { fill: '#ffe27a', close: true }); return [a, b];
    }
    var BAR = [234, 542];      /* in the large 5: from its top line down to the next one, 3 cm */
    /* a picture that is higher than wide, at the left. Gives a function: a place in the picture (0 to 1) -> its place in the frame */
    function tall(name, x, w) {
      var im = F.img(name), k, h; if (!im) return function () { return [0, 0]; }; k = w / im.naturalWidth; h = im.naturalHeight * k; var y = 962 - 0.985 * h; X.save(); X.imageSmoothingQuality = 'high'; X.beginPath(); X.rect(0, 0, 1920, 975); X.clip(); X.drawImage(im, x, y, w, h); X.restore(); var g = X.createLinearGradient(x + w - 90, 0, x + w, 0); g.addColorStop(0, 'rgba(7,12,24,0)'); g.addColorStop(1, 'rgba(7,12,24,1)'); X.fillStyle = g; X.fillRect(x + w - 90, 0, 92, 1080); g = X.createLinearGradient(x, 0, x + 90, 0); g.addColorStop(0, 'rgba(7,12,24,1)'); g.addColorStop(1, 'rgba(7,12,24,0)'); X.fillStyle = g; X.fillRect(x - 2, 0, 92, 1080); return function (u, v) { return [x + u * w, y + v * h]; };
    }
    /* the outline of Webb's mirror: eighteen hexagons without the middle one */
    function hexes(x, y, R) { var a = R / 4.36, q, r, i; for (q = -2; q <= 2; q++) for (r = -2; r <= 2; r++) { if (Math.abs(q + r) > 2 || !q && !r) continue; var cx = x + a * 1.5 * q, cy = y + a * Math.sqrt(3) * (r + q / 2); for (i = 0; i <= 6; i++) { var t = i * 60 * D; X[i ? 'lineTo' : 'moveTo'](cx + 0.985 * a * Math.cos(t), cy + 0.985 * a * Math.sin(t)); } } }

    /* ---- the simple camera: a row of cells above, an opening in the middle, the ground below. f: from the opening to the row, in metres ---- */
    var OP = [640, 486], GY = 806, RW = 213;
    function pin(f, o) {
      var d = 64 * f / 0.91, h = RW / 2, W = h * (GY - OP[1]) / d, im = F.img('ground/fields-60km'), y = OP[1] - d, x = OP[0], full = h * (GY - OP[1]) / 64, i, al = o.all; alpha(al, function () {
        if (im) { X.save(); X.translate(x, GY); X.transform(1, 0, 0, 0.34, 0, 0); X.imageSmoothingQuality = 'high'; X.drawImage(im, -full, -full * 2 / 3, 2 * full, full * 4 / 3); X.restore(); } X.fillStyle = 'rgba(4,8,20,.34)'; X.fillRect(x - full, GY - full * 0.2267, 2 * full, full * 0.4534);
        X.save(); X.translate(x, GY); X.transform(1, 0, 0, 0.34, 0, 0); X.beginPath(); X.rect(-W, -full * 2 / 3, 2 * W, full * 2 / 3); X.clip(); if (im) X.drawImage(im, -full, -full * 2 / 3, 2 * full, full * 4 / 3); X.restore();
        F.poly([[x - h, y], [x, OP[1]], [x + h, y]], 'rgba(255,209,102,0)', 1, { fill: 'rgba(255,209,102,.22)', close: true }); F.poly([[x - W, GY], [x, OP[1]], [x + W, GY]], 'rgba(255,209,102,0)', 1, { fill: 'rgba(255,209,102,.16)', close: true }); F.poly([[x - h, y], [x + W, GY]], GOLD, 3, { al: 0.8 }); F.poly([[x + h, y], [x - W, GY]], GOLD, 3, { al: 0.8 }); F.poly([[x - W, GY], [x + W, GY]], GOLD, 9, { glow: 14 });
        box([x - h, y - 22, RW, 22], 4, '#33415a'); for (i = 0; i < 24; i++) box([x - h + 2 + i * (RW - 2) / 24, y - 19, (RW - 2) / 24 - 2, 16], 2, GOLD, i === 12 ? 1 : 0.55); [[-190, 172], [18, 172]].forEach(function (b) { box([x + b[0], OP[1] - 9, b[1], 18], 8, '#aab6c8'); });
      });
      if (o.one) { F.poly([[x + 4, y - 11], [x, OP[1]], [x - 2, GY]], '#ffffff', 3, { al: o.one }); F.dot(x - 2, GY, 9, '#ffffff', { al: o.one, glow: 16 }); box([x - h + 2 + 12 * (RW - 2) / 24, y - 21, (RW - 2) / 24 - 2, 20], 2, '#ffffff', o.one); }
      F.text('שורת התאים', x - h - 40, y - 2, { s: 46, w: 600, a: 'right', al: o.name }); F.text('הפתח', x - 210, OP[1] + 15, { s: 46, w: 600, a: 'right', al: o.name }); var s = f < 0.95 ? '91 ס"מ' : f > 2.95 ? '3 מטרים' : ''; measure([x + h + 46, y], [x + h + 46, OP[1] - 12], s, [x + h + 76, (y + OP[1]) / 2 + 12], o.name, { a: 'left', s: 50, c: C.sun });
    }

    /* a name at the right of the frame with a line to the thing it names */
    function name(a, b, text, from, y, o) { o = o || {}; var z = o.s || 54; F.tag(a, b, text, from, [1792 - F.wide(text, z, 600), y], { c: o.c, s: z, a: 'left' }); }
    /* the car from the front, turned so that the words have the right side; its plate is ours. Gives nothing: the plate stands at PLATE and is 250 wide */
    var PLATE = [527, 855]; function front(al, m, big) {
      if (al <= 0) return; m = m || 0; X.save(); X.translate(1920, 0); X.scale(-1, 1); F.photo('film/car.jpg', { flat: true, z: 1.1, x: 0.5, y: 0.7, al: al }); X.restore(); if (big) F.fill('#040814', 0.6 * big); plate(0, 0, F.lerp(250, 1360, m), al, { turn: [1, F.lerp(0.095, 0, m), 0, 1, F.lerp(PLATE[0], 960, m), F.lerp(PLATE[1], 540, m)] });
    }

    /* ---- a point of light behind an opening: a spot with rings. s: how far the first dark ring stands from the middle ---- */
    function bessel(v) { var i, a, q = 0; for (i = 0; i < 40; i++) { a = Math.PI * (i + 0.5) / 40; q += Math.cos(a - v * Math.sin(a)); } return q / 40; }
    var FAR = 3.3, AIRY = []; (function () { for (var i = 0; i <= 120; i++) { var v = 3.8317 * FAR * i / 120; AIRY.push(v < 1e-3 ? 1 : Math.pow(2 * bessel(v) / v, 2)); } })();
    function glow(v, al) { var a = Math.pow(v, 0.5) * al, w = Math.pow(v, 1.7) * al * 0.8; return [255, 96, 74].map(function (c) { return Math.min(255, c * a + 255 * w); }); }
    /* the light of all the points p ([x, y] on the frame) is added up; s: from the middle of a spot to its first dark ring */
    var lampC = null; function spots(p, s, al) {
      if (al <= 0) return; if (!lampC) { lampC = document.createElement('canvas'); lampC.width = 480; lampC.height = 270; } var g = lampC.getContext('2d'), im = g.createImageData(480, 270), d = im.data, x, y, i = 0, top = 0;
      function at(px, py) { var v = 0; p.forEach(function (q) { var r = Math.hypot(px - q[0], py - q[1]) / s / FAR * 120, j = Math.floor(r); if (j < 120) v += (AIRY[j] + (AIRY[j + 1] - AIRY[j]) * (r - j)) * (j > 104 ? (120 - r) / 16 : 1); }); return v; }
      p.forEach(function (q) { top = Math.max(top, at(q[0], q[1])); }); for (y = 0; y < 270; y++) for (x = 0; x < 480; x++, i += 4) { var c = glow(Math.min(1, at(4 * x + 2, 4 * y + 2) / top), al); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      g.putImageData(im, 0, 0); X.save(); X.globalCompositeOperation = 'lighter'; X.imageSmoothingEnabled = true; X.imageSmoothingQuality = 'high'; X.drawImage(lampC, 0, 0, 1920, 1080); X.restore();
    }
    function spot(x, y, s, al) {
      if (al <= 0) return; var g = X.createRadialGradient(x, y, 0, x, y, FAR * s); AIRY.forEach(function (v, i) { g.addColorStop(i / 120, 'rgb(' + glow(v, al * (i < 104 ? 1 : (120 - i) / 16)).map(Math.round).join(',') + ')'); });
      X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(x - FAR * s, y - FAR * s, 2 * FAR * s, 2 * FAR * s); X.restore();
    }

    /* ---- the telescope of our satellite, as in the demonstration of the topic: a mirror of 20 cm, a small one that sends the light back, a row of detectors behind it. z grows toward the Earth ---- */
    var F1 = 0.3, R1 = 0.1, B = 0.09, DZ = (0.91 - B) / (1 + 0.91 / F1), R2 = R1 * (F1 - DZ) / F1, SEE = {};
    function scope(o) {
      F.scene3(function (c, w, h) {
        var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: w, h: h, yaw: 62, pitch: -13, dist: 1.12, fov: 34, at: [0, 0, 0.09] }, o.cam)), it = [], k, j, dim = o.dim || 0;
        function add(m, p, s, z) { it.push(Object.assign({ m: m, M: S.mat(p, z && z.q, s), sz: s }, z)); }
        add('dish', [0, 0, -0.004], [R1 * 1.02, R1 * 1.02, R1 * 0.34], { c: '#dbe6f2', metal: 0.85, r: 0.12 }); add('rod', [0, 0, -0.022], [0.112, 0.112, 0.016], { c: '#55637a', r: 0.6 }); add('rod', [0, 0, DZ + 0.012], [R2 + 0.006, R2 + 0.006, 0.01], { c: '#55637a', r: 0.6 }); add('dish', [0, 0, DZ + 0.004], [R2, R2, R2 * 0.3], { q: S.turn([1, 0, 0], 180), c: '#dbe6f2', metal: 0.85, r: 0.12 });
        for (k = 0; k < 4; k++) { var a = (45 + 90 * k) * D, p = [0.114 * Math.cos(a), 0.114 * Math.sin(a), -0.02], q = [(R2 + 0.01) * Math.cos(a), (R2 + 0.01) * Math.sin(a), DZ + 0.012], v = S.add(q, p, -1); add('rod', S.scale(S.add(p, q), 0.5), [0.007, 0.007, S.len(v)], { q: S.toZ(v), c: '#8a95a5', metal: 0.5, r: 0.4 }); }
        add('box', [0, 0, -B - 0.012], [0.03, 0.13, 0.016], { c: '#1a2230', r: 0.5 }); add('box', [0, 0, -B - 0.002], [0.005, 0.11, 0.005], { c: GOLD, e: GOLD, ek: 0.85 }); if (o.stars !== 0) S.stars(c, cam, { a: 0.4 }); S.draw(c, { cam: cam, items: it, sun: [0.55, 0.3, 0.6], shine: 0.7, amb: 0.42 });
        /* the light: up from the Earth to the first mirror, back to the second, up to the cells. on: how far it has come, 0 to 3 */
        var on = o.on == null ? 3 : o.on; for (k = 0; k < 10; k++) {
          var th = k * 36 * D, x = R1 * 0.94 * Math.cos(th), y = R1 * 0.94 * Math.sin(th), u = R2 / R1 * 0.94, P = [[x, y, 0.42], [x, y, x * x / 4 / F1 + y * y / 4 / F1 - 0.004], [x * u, y * u, DZ], [0, 0, -B]], L = [], tot = 0, path = [P[0]];
          for (j = 0; j < 3; j++) { L.push(S.len(S.add(P[j + 1], P[j], -1))); tot += L[j]; if (on > j) path.push(on >= j + 1 ? P[j + 1] : S.add(S.scale(P[j], 1 - (on - j)), P[j + 1], on - j)); } if (path.length > 1) S.path(c, cam, path, 'rgba(255,209,102,' + 0.55 * (1 - dim) + ')', 1.6);
          if (on >= 3) { var g = ((F.t * 0.35 + k * 0.1) % 1) * tot; for (j = 0; j < 3; j++) { if (g <= L[j]) { var q3 = cam.at(S.add(S.scale(P[j], 1 - g / L[j]), P[j + 1], g / L[j])); if (q3) { c.fillStyle = 'rgba(255,236,190,' + (1 - dim) + ')'; c.beginPath(); c.arc(q3[0], q3[1], 2.6, 0, 7); c.fill(); } break; } g -= L[j]; } }
        }
        [['first', [0, R1 * 0.98, 0]], ['second', [0, R2, DZ]], ['row', [0, 0.05, -B]], ['mid', [0, 0, 0.1]]].forEach(function (m) { var p = cam.at(m[1]); SEE[m[0]] = p ? [p[0] * 2.5, p[1] * 2.5] : [0, 0]; });
      });
    }
    /* a mirror seen from the front, r in pixels of the frame */
    function disc(x, y, r, al) { alpha(al, function () { var g = X.createLinearGradient(x - 0.8 * r, y - 0.9 * r, x + 0.8 * r, y + 0.9 * r); [[0, '#8fa3bd'], [0.3, '#e9f1fb'], [0.42, '#b5c5d9'], [0.62, '#7f94b0'], [0.78, '#c3d1e2'], [1, '#5d718d']].forEach(function (c) { g.addColorStop(c[0], c[1]); }); X.fillStyle = g; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.lineWidth = Math.max(5, 0.05 * r); X.strokeStyle = '#2f3c52'; X.stroke(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.arc(x, y, r + Math.max(3, 0.025 * r), 0, 7); X.stroke(); }); }

    /* ---- waves that come from the left and meet a wall with an opening. Every point of the opening sends out a round wave (Huygens) and the picture is their sum. A third of the size of the frame ---- */
    var NX = 640, NY = 360, WX = 205, WY = 187, LM = 22, WIDE = 3.4, SLIM = 1.1, STEPS = 12, GX = 3 * WX, wave = null, sheet = null, grain = null, walls = null;
    function field() {
      if (wave) return wave; var k = 2 * Math.PI / LM, out = [], last = null, s, x, y, j, q;
      for (s = 0; s <= STEPS; s++) {
        var h0 = s ? F.lerp(SLIM, WIDE, (s - 1) / STEPS) * LM / 2 : 0, h1 = F.lerp(SLIM, WIDE, s / STEPS) * LM / 2, n = Math.max(1, Math.round((h1 - h0) / (LM / 10))), dy = (h1 - h0) / n, re = new Float32Array(NX * NY), im = new Float32Array(NX * NY);
        for (y = 0; y < NY; y++) for (x = WX + 1; x < NX; x++) { var i = y * NX + x, a = 0, b = 0, u = x - WX; for (j = 0; j < n; j++) for (q = -1; q <= 1; q += 2) { var v = y - WY - q * (h0 + (j + 0.5) * dy), r = Math.sqrt(u * u + v * v), A = dy * u / r / Math.sqrt(r * LM), f = k * r - Math.PI / 4; a += A * Math.cos(f); b += A * Math.sin(f); } re[i] = a + (last ? last[0][i] : 0); im[i] = b + (last ? last[1][i] : 0); }
        out.push(last = [re, im]);
      }
      return wave = out;
    }
    function noise() {
      if (grain) return grain; var n = 512, a = new Float32Array(n * n), b, i, k, x, y; for (i = 0; i < n * n; i++) a[i] = F.rnd(i, 7); for (k = 0; k < 3; k++) { b = new Float32Array(n * n); for (y = 0; y < n; y++) for (x = 0; x < n; x++) b[y * n + x] = (a[y * n + x] * 2 + a[y * n + (x + 1 & 511)] + a[y * n + (x + 2 & 511)] + a[(y + 1 & 511) * n + x] * 1.4 + a[(y + 2 & 511) * n + (x + 1 & 511)]) / 6.4; a = b; }
      for (i = 0; i < n * n; i++) a[i] = F.clamp(0.5 + (a[i] - 0.5) * 4.2); return grain = a;
    }
    /* the stones of the harbour wall, seen from above: one pile that ends at the bottom, one that ends at the top */
    function stones() {
      if (walls) return walls; var full = true, out = [1000, 80].map(function (end, side) {
        var c = document.createElement('canvas'); c.width = 1920; c.height = 1080; var g = c.getContext('2d'); g.scale(2.5, 2.5); var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 0, pitch: 89, dist: 80, fov: 12, at: [0, 0, 0], upz: 1 }), o = cam.at([0, 0, 0]), a = cam.at([1, 0, 0]), b = cam.at([0, 1, 0]), A = [a[0] - o[0], a[1] - o[1]], B2 = [b[0] - o[0], b[1] - o[1]], det = A[0] * B2[1] - A[1] * B2[0], it = [], y, j, k = 0;
        function at(px, py) { var u = px / 2.5 - o[0], v = py / 2.5 - o[1]; return [(u * B2[1] - v * B2[0]) / det, (A[0] * v - A[1] * u) / det]; }
        function rock(x, y2, z, s) { var p = at(x, y2), n = 31 * side + k++, r = function (i) { return F.rnd(n, 40 + i); }; it.push({ m: 'box', M: S.mat([p[0], p[1], z], S.mul(S.turn([0, 0, 1], 360 * r(1)), S.turn([1, r(2) - 0.5, 0], 60 * (r(3) - 0.5))), [s * (0.7 + 0.6 * r(4)), s * (0.6 + 0.5 * r(5)), s * (0.6 + 0.4 * r(6))]), sz: [1, 1, 1], c: ['#8f887b', '#a39c8e', '#7b766d', '#b4ad9f', '#99907f'][Math.floor(5 * r(7))], r: 0.95 }); }
        for (y = 0; y < 1000; y += 33) { var q = side ? end + 26 + y : end - 26 - y; if (q < -40 || q > 1120) continue; for (j = -1; j <= 1; j++) rock(GX + 40 * j + 14 * (F.rnd(k, 3) - 0.5), q + 16 * (F.rnd(k, 4) - 0.5) + (j ? (side ? 14 : -14) : 0), 0, 0.82); if (y) rock(GX + 24 * (F.rnd(k, 5) - 0.5), q, 0.42, 0.74); }
        S.draw(g, { cam: cam, items: it, sun: at(-900, -500).concat([14]), shine: 0, amb: 0.34, shadow: 9 }); full = full && g.getImageData(GX, end + (side ? 60 : -60), 1, 1).data[3] > 0; return { c: c, end: end };
      }); if (full) walls = out; return out;      /* in the first, dry pass of the film nothing is drawn */
    }
    /* open: 1 a wide opening, 0 a narrow one. light: 0 the sea, 1 waves of light at the opening of a telescope. Gives the two edges of the opening on the frame */
    function sea(open, light) {
      var u = field(), n = noise(), s = F.clamp(open) * STEPS, j = Math.min(STEPS - 1, Math.floor(s)), f = s - j, P = u[j], Q = u[j + 1], k = 2 * Math.PI / LM, w = F.t * 4.0, cw = Math.cos(w), sw = Math.sin(w), H = sea.h || (sea.h = new Float32Array(NX * NY)), M = sea.m || (sea.m = new Float32Array(NX * NY)), x, y, i, o = [], half = F.lerp(SLIM, WIDE, F.clamp(open)) * LM * 1.5, top = 3 * WY - half, bot = 3 * WY + half, dx = Math.floor(F.t * 7), dy = Math.floor(F.t * 3);
      if (!sheet) { sheet = document.createElement('canvas'); sheet.width = NX; sheet.height = NY; } var g = sheet.getContext('2d'), im = sea.im || (sea.im = g.createImageData(NX, NY)), d = im.data; for (x = 0; x <= WX; x++) o.push(Math.cos(k * (x - WX) - w));
      for (y = 0; y < NY; y++) for (x = 0; x < NX; x++) { i = y * NX + x; if (x <= WX || x < WX + 4 && Math.abs(y - WY) < half / 3 - 1) { H[i] = x <= WX ? o[x] : Math.cos(k * (x - WX) - w); M[i] = 1; continue; } var a = P[0][i] + (Q[0][i] - P[0][i]) * f, b = P[1][i] + (Q[1][i] - P[1][i]) * f, m = Math.sqrt(a * a + b * b), q = Math.pow(m + 1e-4, -0.4); H[i] = (a * cw + b * sw) * q; M[i] = Math.min(1, m * q); }
      for (y = 0; y < NY; y++) for (x = 0; x < NX; x++) {
        i = y * NX + x; var z = n[(y + dy & 511) * 512 + (x + dx & 511)], z2 = n[(y * 2 + 90 - dx & 511) * 512 + (x * 2 + dy & 511)], h = H[i], r, gg, bb;
        if (light) { var v = Math.pow(F.clamp(0.5 + 0.5 * h), 1.7) * M[i]; r = 6 + 249 * v; gg = 10 + 180 * v; bb = 22 + 78 * v * v; }
        else { var sl = h - H[Math.max(0, i - 2 - (y ? NX : 0))], c = F.clamp(0.36 + 0.15 * h + 0.34 * sl * (0.6 + 0.8 * z) + 0.16 * (z - 0.5) + 0.12 * (z2 - 0.5)); if (c < 0.42) { c /= 0.42; r = 5 + 17 * c; gg = 38 + 52 * c; bb = 56 + 52 * c; } else { c = (c - 0.42) / 0.58; r = 22 + 176 * c; gg = 90 + 140 * c; bb = 108 + 118 * c; } }
        i *= 4; d[i] = r; d[i + 1] = gg; d[i + 2] = bb; d[i + 3] = 255;
      }
      g.putImageData(im, 0, 0); X.save(); X.imageSmoothingEnabled = true; X.imageSmoothingQuality = 'high'; X.drawImage(sheet, 0, 0, 1920, 1080);
      if (light) [[-40, top + 40], [bot, 1120 - bot]].forEach(function (e) { var l = X.createLinearGradient(GX - 26, 0, GX + 26, 0); l.addColorStop(0, '#2c3645'); l.addColorStop(0.4, '#b9c6d8'); l.addColorStop(1, '#202836'); X.fillStyle = l; X.beginPath(); X.roundRect(GX - 24, e[0], 48, e[1], 16); X.fill(); });
      else stones().forEach(function (t, e) { X.save(); X.shadowColor = 'rgba(0,18,28,.75)'; X.shadowBlur = 26; X.drawImage(t.c, 0, (e ? bot - 16 : top + 16) - t.end); X.restore(); });
      X.restore(); return [top, bot];
    }
    /* how far to the sides the waves go behind the opening */
    function fan(g, open, al) { if (al <= 0) return; var a = Math.asin(Math.min(0.97, 1 / F.lerp(SLIM, WIDE, F.clamp(open)))), L = 430; [[g[0], -1], [g[1], 1]].forEach(function (e) { F.poly([[GX + 30, e[0]], [GX + 30 + L, e[0]]], 'rgba(255,255,255,.75)', 4, { al: al, dash: [16, 14] }); F.arrow([GX + 30, e[0]], [GX + 30 + L * Math.cos(a), e[0] + e[1] * L * Math.sin(a)], C.sun, 9, { al: al, glow: 8 }); }); }

    var NAMES = [['מכונית אחת,', 'פיקסל אחד'], ['האור מתכופף', 'בפתח'], ['לבחור פיקסל,', 'לבחור רוחב'], ['לוחית רישוי', 'מהחלל?']];
    function parts(n, px, py, r, shift) {
      if (n === 0) { var z = r / 9.5; harbour(CAR, z, 5, { at: [px, py] }); harbour(CAR, z, 0, { at: [px, py], box: [px - 2.5 * z, py - 2.5 * z, 5 * z, 5 * z] }); frame([px - 2.5 * z, py - 2.5 * z, 5 * z, 5 * z], C.sun, 6); }
      if (n === 1) { X.fillStyle = '#030611'; X.fillRect(px - r, py - r, 2 * r, 2 * r); spot(px, py, 0.42 * r, 1); }
      if (n === 2) scope({ stars: 0, cam: { dist: 2.35, shift: shift } });
      if (n === 3) plate(px, py, 1.72 * r, 1);
    }

    return [
      { a: 0, draw: function () { F.clip('coast72', { z: 1.05, dim: 0.12 }); F.shade('r', 0.72); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.title(0.3, 999, 'פרק 7 · נושא 2', ['כמה קטן', 'אפשר לראות'], { y: 470, s: 108 }); } },
      /* in the cinema: every step is sharp, up to the plate */
      { a: 's0.enlarge-1.1', draw: function () {
        var q = F.go('s0.enlarge+0.5', 's0.enlarge+0.9') + F.go('s0.enlarge+1.9', 's0.enlarge+2.3'), z = 6.2 * Math.pow(2.7, q), car = F.io('s0.plate-1.9', null, 0.35), big = F.io('s0.plate-0.25', null, 0.35), side = F.lerp(330, 210, F.go('s0.enlarge-0.6', 's0.enlarge+0.1')), e = 's0.enlarge';
        harbour([F.lerp(360, CAR[0], Math.min(1, q)), F.lerp(240, CAR[1], Math.min(1, q))], z, 0); var k = z * HB, c = [960 + (CAR[0] - F.lerp(360, CAR[0], Math.min(1, q))) * k, 540 + (CAR[1] - F.lerp(240, CAR[1], Math.min(1, q))) * k];
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { var x = c[0] + s[0] * side, y = c[1] + s[1] * side * 0.62; F.poly([[x - s[0] * 54, y], [x, y], [x, y - s[1] * 54]], C.sun, 9, { al: F.io(e + '-0.7', null, 0.3) }); });
        front(car, F.go('s0.plate-0.3', 's0.plate+0.35'), big);
        box([0, 0, 1920, 112], 0, '#000'); box([0, 968, 1920, 112], 0, '#000'); F.text('בסרט', 1790, 80, { s: 56, w: 700, a: 'right', c: GREY }); F.text('להגדיל', 130, 80, { s: 56, w: 700, a: 'left', c: C.sun, al: Math.max(F.io(e + '-0.2', e + '+1.5', 0.15, 0.2), F.io(e + '+1.7', 's0.plate-1.0', 0.15, 0.2)) });
      } },
      /* the same place in the squares of our satellite */
      { a: 's0.squares-1.3', draw: function () { var z = 7 * Math.pow(9, F.go('s0.squares-0.3', 's0.squares+2.0')); harbour(CAR, z, 5, { at: [760, 560] }); F.shade('r', 0.86); F.say('s0.squares-1.1', null, ['במציאות:', 'רק ריבועים', 'גדולים יותר'], { y: 420, s: 88, cs: [GREY] }); } },
      { a: 's0.light-1.5', open: [760, 560, 0], draw: function () { X.fillStyle = '#030611'; X.fillRect(0, 0, 1920, 1080); spot(690, 530, F.lerp(6, 170, F.go('s0.light-1.0', 's0.light+0.9')), 1); F.say('s0.light-1.3', null, ['הגבול לא במחשב.', 'הוא באור עצמו'], { y: 490, s: 88, cs: [null, C.sun] }); } },
      { a: 's1-0.3', draw: function () { F.space(); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); F.text('כמה קטן אפשר לראות: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); } },

      /* one: a table of numbers */
      { a: 'a1-0.4', draw: function () {
        var z = F.lerp(56, 66, F.lin('a1', 'a1.end+1')), at = [720, 560], h = 2.5 * z, sq = [at[0] - h, at[1] - h, 2 * h, 2 * h], tab = F.io('a1-0.4', 'a1.square-0.2', 0.1, 0.6), num = F.io('a1.table-0.4', 'a1.square-0.2', 0.6, 0.6), one = F.io('a1.square-0.4', null, 0.6), mix = F.go('a1.mixed-0.5', 'a1.mixed+0.7'), t = sum(), i, j;
        harbour(CAR, z, 0, { at: at }); harbour(CAR, z, 5, { at: at, al: tab }); F.fill('#040814', 0.62 * one); if (one > 0) { harbour(CAR, z, 0, { at: at, box: sq, al: one }); harbour(CAR, z, 5, { at: at, box: sq, al: mix }); frame(sq, C.sun, 8, one); }
        if (t) for (j = -2; j <= 2; j++) for (i = -3; i <= 3; i++) { var s = 5 / HB, m = mean(t, CAR[0] + (i - 0.5) * s, CAR[1] + (j - 0.5) * s, CAR[0] + (i + 0.5) * s, CAR[1] + (j + 0.5) * s); if (!m) continue; var v = Math.round((m[0] + m[1] + m[2]) / 3), mid = !i && !j; F.text(String(v), at[0] + i * 2 * h, at[1] + j * 2 * h + 28, { s: 78, w: 700, a: 'center', ltr: true, al: mid ? Math.max(num, F.io('a1.mixed+0.4', null, 0.5)) : num }); }
        F.shade('r', 0.8 * one); F.say('a1.square-0.1', 'a1.mixed-0.5', ['מכונית,', 'כביש, צל'], { y: 480, s: 84 }); F.say('a1.mixed-0.1', 'a1.apart+1.6', ['הכול הפך', 'לצבע אחד'], { y: 480, s: 88, cs: [null, C.sun] });
        F.term('a1.end-2.6', null, 'פיקסל על הקרקע', ['הצלע של ריבוע אחד.', 'בלוויין שלנו: 5 מטרים'], { y: 430, s: 86 }); measure([sq[0], sq[1] + sq[3] + 46], [sq[0] + sq[2], sq[1] + sq[3] + 46], '5 מטרים', [at[0], sq[1] + sq[3] + 116], F.io('a1.end-1.9', null, 0.5));
      } },
      /* a car in the harbour: 0.5, 2 and 5 metres */
      { a: 'a2-0.4', draw: function () {
        var q = F.go('a2.car-1.5', 'a2.car+0.3'), z = 6.1 * Math.pow(9.2, q), mid = [F.lerp(350, CAR[0], q), F.lerp(236, CAR[1], q)], at = [F.lerp(960, 680, q), F.lerp(540, 560, q)], p = F.t > F.at('a2.five-0.15') ? 5 : F.t > F.at('a2.two-0.15') ? 2 : q > 0.4 ? 0.5 : 0;
        harbour(mid, z, p, { at: at }); F.shade('r', 0.88 * q); ring(at, 2.9 * z, F.io('a2.car', 'a2.five-0.3', 0.4, 0.3), C.sun, 8); frame([at[0] - 2.5 * z, at[1] - 2.5 * z, 5 * z, 5 * z], C.sun, 8, F.io('a2.five+0.2', null, 0.4));
        [['a2.car-0.4', 'a2.two-0.3', '0.5', ['מטר לכל ריבוע'], 'רואים מכונית', C.mint], ['a2.two-0.1', 'a2.five-0.3', '2', ['מטרים לכל ריבוע'], 'רק כתם', C.sun], ['a2.five-0.1', null, '5', ['מטרים לכל ריבוע'], 0, C.w]].forEach(function (l) { F.num(l[0], l[1], l[2], l[3], { y: 500, s: 230, us: 54 }); if (l[4]) F.say(l[0], l[1], l[4], { y: 760, s: 74, c: l[5] }); });
        F.say('a2.five+0.6', 'a2.what-1.7', 'כמו בלוויין שלנו', { y: 760, s: 74, c: C.ice }); F.say('a2.what-1.4', null, 'משהו עומד שם. מה?', { y: 760, s: 74, c: C.coral });
      } },
      { a: 'a3-0.4', draw: function () {
        F.space(); F.text('כמה פיקסלים יש לאורך המכונית?', 960, 300, { s: 62, w: 700, a: 'center', al: F.io('a3-0.1', null, 0.6) });
        F.windows(['one', 'five', 'ten'].map(function (n) { return F.io('a3.' + n + '-0.3', null, 0.5); }), { y: 570, wait: F.io('a3', null, 0.6), names: [['פיקסל אחד:', 'יש שם משהו'], ['5 פיקסלים:', 'רואים צורה'], ['10 פיקסלים:', 'מתחילים לזהות']] }, function (n, x, y, r) { harbour(CAR, 2 * r / 9.2, [4.6, 0.92, 0.46][n], { at: [x, y] }); });
      } },
      /* a field of 300 by 300 metres on the photograph of a farm that is one kilometre wide */
      { a: 'a3.fields-1.5', draw: function () {
        F.photo('ground/farm-1km', { flat: true, z: [1.0, 1.05], x: 0.4, y: 0.6 }); F.shade('r', 0.86); var w = 576, x = 330, y = 300, g = F.io('a3.fields+0.1', null, 0.7), i;
        frame([x, y, w, w], C.sun, 8, F.io('a3.fields-0.6', null, 0.5)); alpha(0.42 * g, function () { X.strokeStyle = '#fff'; X.lineWidth = 1; X.beginPath(); for (i = 1; i < 60; i++) { X.moveTo(x + i * w / 60, y); X.lineTo(x + i * w / 60, y + w); X.moveTo(x, y + i * w / 60); X.lineTo(x + w, y + i * w / 60); } X.stroke(); });
        F.num('a3.fields+0.3', null, '3,600', ['פיקסלים בשדה אחד', 'של 300 על 300 מטר'], { y: 520, s: 200, us: 56 });
      } },

      /* two: the light that bends at the opening */
      { a: 'b1-0.4', draw: function () {
        var a = F.at('b1.smaller'), p = F.t < a - 0.9 ? 5 : F.t < a - 0.2 ? 2.5 : F.t < a + 0.5 ? 1.25 : 0.6; harbour(CAR, 62, p, { at: [680, 560] }); F.shade('r', 0.88); F.say('b1-0.1', null, ['להקטין', 'את הפיקסל?'], { y: 450, s: 92, cs: [null, C.sun] });
        F.num('b1.smaller-1.0', null, function () { return p === 0.6 ? '0.6' : String(p); }, 'מטר לכל ריבוע', { y: 760, s: 130, us: 50 });
      } },
      { a: 'b1.before-1.9', draw: function () {
        scope({ on: F.lerp(0.9, 3, F.go('b1.before-1.7', 'b1.before+0.6')), cam: { shift: [-0.13, 0.02] } }); F.shade('r', 0.4);
        name('b1.before-1.0', null, 'קודם: הפתח', SEE.first, 640, { c: C.sun, s: 64 }); name('b1.before+0.3', null, 'אחר כך: הפיקסל', SEE.row, 400, { s: 64 });
      } },
      { a: 'b1.wave-0.5', draw: function () {
        var p = 1 - F.go('b2.narrow-0.2', 'b2.narrow+2.0'), g = sea(p, 0), io = F.io('b1.gap-0.2', null, 0.5); F.shade('r', 0.8);
        F.tag('b1.gap+0.5', 'b2.telescope-3.9', 'קיר הנמל', [GX, 300], [GX - 130, 330], { s: 52, a: 'right' }); measure([GX - 96, g[0]], [GX - 96, g[1]], 'פתח', [GX - 122, (g[0] + g[1]) / 2 + 18], io, { a: 'right', s: 56 });
        fan(g, p, F.io('b1.spread-0.4', null, 0.7));
        F.say('b1.wave-0.3', 'b1.spread-2.0', ['אור הוא גל,', 'כמו גלי הים'], { y: 480, s: 92, cs: [C.sun] }); F.say('b1.spread-1.7', 'b2.narrow-0.5', ['לא רק ישר:', 'גם לצדדים'], { y: 480, s: 92, cs: [null, C.sun] });
        F.say('b2.narrow-0.3', 'b2.telescope-3.9', ['פתח צר יותר:', 'נפרשים יותר'], { y: 480, s: 92, cs: [null, C.sun] }); F.term('b2.telescope-3.7', null, 'עקיפה', ['גל שעובר בפתח', 'נפרש לצדדים'], { y: 440, s: 130, ss: 54 });
      } },
      /* the same with light, at the opening of a telescope */
      { a: 'b2.telescope-2.5', draw: function () { var g = sea(0.25, 1); F.shade('r', 0.8); F.term(0, null, 'עקיפה', ['גל שעובר בפתח', 'נפרש לצדדים'], { y: 440, s: 130, ss: 54 }); fan(g, 0.25, F.io('b2.telescope-0.6', null, 0.6)); [['b2.telescope-2.3', 210, 'גלים של אור'], ['b2.telescope-1.2', 330, 'פתח הטלסקופ']].forEach(function (l) { var q = F.io(l[0], null, 0.5); box([150, l[1] - 62, 372, 88], 14, 'rgba(4,8,20,.86)', q); F.text(l[2], 504, l[1], { s: 56, w: 700, a: 'right', c: l[1] < 300 ? GOLD : C.w, al: q }); }); F.poly([[522, 312], [GX, g[0] - 20]], '#ffffff', 3, { al: F.io('b2.telescope-1.0', null, 0.5) }); F.dot(GX, g[0] - 20, 8, '#ffffff', { al: F.io('b2.telescope-1.0', null, 0.5) }); } },
      { a: 'b2.point-0.5', draw: function () {
        F.space(); F.text('נקודה אחת של אור', 960, 240, { s: 62, w: 700, a: 'center', al: F.io('b2.point-0.2', null, 0.6) });
        F.windows([F.io('b2.point-0.3', null, 0.5), F.io('b2.spot-0.4', null, 0.7)], { y: 560, wait: F.io('b2.point-0.3', null, 0.6), names: [['על הקרקע'], ['בתמונה']] }, function (n, x, y, r) { X.fillStyle = '#030611'; X.fillRect(x - r, y - r, 2 * r, 2 * r); spot(x, y, n ? 0.4 * r * F.lerp(0.15, 1, F.go('b2.spot-0.3', 'b2.spot+0.8')) : 9, 1); });
      } },
      /* two red lamps, five metres apart, 700 km below us */
      { a: 'b3-0.4', draw: function () {
        var z = 40, at = [650, 560], see = F.go('b3.ten-0.5', 'b3.ten+0.9'), D0 = F.lerp(10, 20, F.go('b3.twenty-0.4', 'b3.twenty+1.0')), s = F.lerp(15, 0.057 / (D0 / 100) * 10 * z, see), on = F.io('b3.lamps-0.4', null, 0.5), y = at[1];
        harbour(PIER, z, 0, { at: at }); F.fill('#04081a', F.lerp(0.60, 0.93, see)); spots([[at[0] - 2.5 * z, y], [at[0] + 2.5 * z, y]], s, on);
        measure([at[0] - 2.5 * z, y + 88], [at[0] + 2.5 * z, y + 88], '5 מטרים', [at[0], y + 158], F.io('b3.lamps+0.6', 'b3.ten-0.5', 0.5, 0.4), { c: C.w }); F.shade('r', 0.9);
        var q = F.io('b3.ten-0.4', null, 0.6); disc(1610, 410, 8.4 * D0, q); F.text(D0 < 15 ? 'פתח של 10 ס"מ' : 'פתח של 20 ס"מ', 1792, 680, { s: 64, w: 700, a: 'right', c: C.ink, al: q });
        F.say('b3.one-0.7', 'b3.twenty-0.5', 'רואים מנורה אחת', { y: 800, s: 84, c: C.coral }); F.say('b3.two-0.7', null, 'רואים שתי מנורות', { y: 800, s: 84, c: C.mint }); F.rule('b3.end+0.3', 999, ['פתח רחב פי שניים,', 'כתם קטן פי שניים'], { cs: [C.sun, C.mint] });
      } },

      /* three: the camera. The light goes up to the first mirror, back to the second, and up again to the row of cells */
      { a: 'c1-0.4', draw: function () {
        scope({ on: F.go('c1.camera+0.3', 'c1.first') + F.go('c1.second-0.5', 'c1.second+0.3') + F.go('c1.row-0.6', 'c1.row+0.3'), cam: { yaw: 56 + 10 * F.lin('c1', 'c1.far'), shift: [-0.17, 0.03], dist: 1.06 } }); F.shade('r', 0.5);
        name('c1.row-0.2', null, 'שורה של 12,000 תאים', SEE.row, 390, { c: C.sun }); name('c1.first-0.2', null, 'המראה הראשונה', SEE.first, 610); name('c1.second-0.2', null, 'המראה השנייה', SEE.second, 830);
        F.text('אור מכדור הארץ', 130, 900, { s: 46, w: 600, a: 'left', c: GOLD, al: F.io('c1.camera+0.2', null, 0.6) });
      } },
      { a: 'c1.far-0.5', draw: function () { F.space(0.6); pin(0.91, { name: F.io('c1.far+1.2', null, 0.5), all: F.io('c1.far-0.4', null, 0.6) }); F.say('c1.far-0.2', 'c1.end-3.9', ['מצלמה פשוטה', 'שרואה אותו דבר'], { y: 470, s: 84, cs: [null, C.sun] }); F.term('c1.end-3.7', null, 'אורך המוקד', ['המרחק מהפתח', 'אל התאים'], { y: 430, s: 112, ss: 54 }); } },
      { a: 'c2-0.3', fi: 0.3, draw: function () {
        F.space(0.6); pin(F.lerp(0.91, 3, F.go('c2.longer-0.1', 'c2.longer+2.6')), { name: 1, all: 1, one: F.io('c2.five-0.5', null, 0.5) });
        [[400, 'תא אחד רואה', [['c2.five-0.5', '5 מטרים'], ['c2.half-1.1', 'מטר וחצי']]], [690, 'כל השורה רואה', [['c2.sixty-0.8', '60 ק"מ'], ['c2.narrow-0.4', '18 ק"מ']]]].forEach(function (v) { var i = F.t >= F.at(v[2][1][0]) ? 1 : 0, p = F.io(v[2][0][0], null, 0.5); if (p <= 0) return; F.text(v[1], 1792, v[0], { s: 56, w: 500, a: 'right', c: C.ink, al: p }); F.text(v[2][i][1], 1792, v[0] + 118, { s: 124, w: 800, a: 'right', c: i ? C.sun : C.w, al: F.io(v[2][i][0], null, 0.5) }); });
      } },
      { a: 'c3-0.4', draw: function () { harbour(CAR, 62, 1.5, { at: [680, 560] }); F.shade('r', 0.88); F.say('c3-0.1', null, ['אז רואים פרטים', 'של מטר וחצי?'], { y: 490, s: 88, cs: [null, C.sun] }); } },
      { a: 'c3.mirror-0.6', draw: function () {
        X.fillStyle = '#030611'; X.fillRect(0, 0, 1920, 1080); var z = 72, x = 680, y = 540, s = 2.8 * z, c = 1.5 * z, q = F.go('c3.several-0.5', 'c3.several+0.9'), i, j; spot(x, y, s * F.lerp(0.2, 1, F.go('c3.mirror-0.5', 'c3.mirror+0.7')), 1 - q);
        if (q > 0) for (i = -5; i < 5; i++) for (j = -4; j < 4; j++) { var r = Math.hypot((i + 0.5) * c, (j + 0.5) * c) / s, v = r > FAR ? 0 : AIRY[Math.round(120 * r / FAR)], a = Math.pow(v, 0.46), w = Math.pow(v, 1.6) * 0.75; box([x + i * c + 2, y + j * c + 2, c - 4, c - 4], 4, 'rgb(' + [255, 96, 74].map(function (k) { return Math.round(Math.min(255, 14 + k * a + 255 * w)); }).join(',') + ')', q); }
        ring([x, y], s, F.io('c3.mirror+0.8', null, 0.6), '#ffffff', 4); measure([x, y], [x + s, y], '2.8 מטר', [x + s + 26, y + 18], F.io('c3.mirror+1.0', null, 0.5), { c: C.w, a: 'left', s: 56 }); F.shade('r', 0.75);
        F.say('c3.mirror-0.2', 'c3.several-0.6', ['המראה עדיין', 'מורחת כל נקודה'], { y: 330, s: 80, cs: [null, C.coral] }); F.say('c3.several-0.3', null, ['כמה פיקסלים,', 'אותו כתם'], { y: 330, s: 88, cs: [null, C.sun] });
      } },
      { a: 'c3.both-1.9', draw: function () {
        F.space(); var a = F.io('c3.both-1.6', null, 0.6), b = F.io('c3.both-0.9', null, 0.6), i; F.text('בוחרים אותם יחד', 960, 270, { s: 78, w: 800, a: 'center', c: C.sun, al: a }); disc(1270, 560, 190, a); F.text('המראה', 1270, 850, { s: 64, w: 700, a: 'center', al: a });
        alpha(b, function () { X.fillStyle = 'rgba(255,255,255,.08)'; X.fillRect(460, 370, 380, 380); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); for (i = 0; i <= 4; i++) { X.moveTo(460 + 95 * i, 370); X.lineTo(460 + 95 * i, 750); X.moveTo(460, 370 + 95 * i); X.lineTo(840, 370 + 95 * i); } X.stroke(); X.fillStyle = C.sun; X.fillRect(557, 467, 91, 91); }); F.text('הפיקסל', 650, 850, { s: 64, w: 700, a: 'center', al: b }); F.poly([[1060, 560], [860, 560]], C.sun, 8, { al: b });
        F.rule('c3.end+0.3', 999, ['פיקסל קטן מהכתם', 'כמעט לא מוסיף פרטים'], { cs: [C.sun, C.mint] });
      } },
      /* two satellites over the eastern Mediterranean: the whole width of the frame is 948 km */
      { a: 'c4-0.4', draw: function () {
        F.photo('film/levant.jpg', { flat: true, z: 1, x: 0, y: 0.5 }); F.shade('r', 0.9); var K = 1920 / 948;
        function strip(x, km, col, p, al) { var w = km * K / 2, y = 1080 * p, t = function (v) { return x + 90 - v / 6; }; alpha(al, function () { X.beginPath(); X.moveTo(t(0) - w, 0); X.lineTo(t(0) + w, 0); X.lineTo(t(y) + w, y); X.lineTo(t(y) - w, y); X.closePath(); X.fillStyle = col; X.globalAlpha *= 0.3; X.fill(); X.globalAlpha /= 0.3; X.lineWidth = 5; X.strokeStyle = col; X.beginPath(); X.moveTo(t(0) - w, 0); X.lineTo(t(y) - w, y); X.moveTo(t(0) + w, 0); X.lineTo(t(y) + w, y); X.stroke(); }); }
        var a = F.io('c4.sentinel-0.3', null, 0.4), b = F.io('c4.worldview-0.3', null, 0.4), w = 145 * K; strip(360, 290, '#8fd3ff', F.go('c4.sentinel-0.3', 'c4.sentinel+2.4'), a); strip(800, 13.1, C.sun, F.go('c4.worldview-0.3', 'c4.worldview+2.4'), b);
        measure([398 - w, 400], [398 + w, 400], '290 ק"מ', [398, 480], F.io('c4.sentinel+1.2', null, 0.5), { c: C.w, s: 64 }); F.tag('c4.thirteen-0.4', null, '13 ק"מ', [840, 300], [880, 390], { c: C.sun, s: 64 });
        [['c4.sentinel-0.1', 380, 'Sentinel-2', 'פיקסל של 10 מטרים', '#8fd3ff'], ['c4.worldview-0.1', 690, 'WorldView-3', 'פיקסל של 31 ס"מ', C.sun]].forEach(function (q) { var p = F.io(q[0], null, 0.5); F.text(q[2], 1792, q[1], { s: 84, w: 800, a: 'right', c: q[4], al: p }); F.text(q[3], 1792, q[1] + 88, { s: 56, w: 600, a: 'right', al: p }); });
      } },

      /* four: the plate again */
      { a: 'd1-0.4', draw: function () { front(1, 1, 1); box([0, 0, 1920, 112], 0, '#000'); box([0, 968, 1920, 112], 0, '#000'); F.text('בסרט', 130, 84, { s: 56, w: 700, a: 'left', c: GREY }); } },
      { a: 'd1.half-3.7', draw: function () {
        front(1); F.shade('r', 0.86); F.say('d1.half-3.1', null, ['כדי לראות פרט', 'של מטר אחד:'], { y: 380, s: 72, c: C.ink }); var p = F.io('d1.half-0.9', null, 0.6), x = PLATE[0], y = 560, r = 121; disc(x, y, r, p);
        [-1, 1].forEach(function (k) { F.poly([[x + k * (r + 4), y], [x + k * (r + 4), PLATE[1] - 30]], C.sun, 4, { al: p, dash: [12, 10] }); }); F.num('d1.half-0.8', null, 'חצי מטר', ['רוחב המראה,', 'כמו הלוחית עצמה'], { y: 640, s: 130, us: 56, c: C.sun });
      } },
      { a: 'd1.plate-1.6', draw: function () {
        F.space(0.5); var g = F.go('d1.three-1.4', 'd1.three-0.2'), w = 1240 * Math.pow(4.3, g), q = w / 52, y = 540, x = F.lerp(960, 620 - 0.1034 * w, g), a = F.io('d1.plate+0.3', 'd1.three-1.4', 0.5, 0.3), b = F.io('d1.three-0.2', null, 0.5); plate(x, y, w, 1);
        measure([286, y - 3.45 * q], [286, y + 3.45 * q], '7 ס"מ', [254, y + 26], a, { a: 'right', s: 76 }); F.shade('t', 0.5 * g); F.shade('r', 0.9 * g); measure([936, BAR[0]], [936, BAR[1]], '', [0, 0], b, { c: '#15120a' }); box([1000, 308, 404, 160], 18, 'rgba(4,8,20,.9)', b); F.text('3 ס"מ', 1202, 428, { s: 120, w: 800, a: 'center', c: C.sun, al: b });
      } },
      /* the mirror to scale, on the car park of the same harbour */
      { a: 'd1.sixteen-2.6', draw: function () { var z = 25, at = [640, 560], g = F.go('d1.sixteen-2.2', 'd1.sixteen+0.3'), r = F.lerp(0.5, NEED, g) / 2 * z; harbour([436, 262], z, 0, { at: at }); F.fill('#040814', 0.3); disc(at[0], at[1], r, 0.94); ring(at, r + 8, 1, C.sun, 6); F.tag('d1.sixteen+0.1', null, 'מכונית', [452, 790], [330, 880], { s: 48, a: 'right' }); F.shade('r', 0.86); F.num('d1.sixteen-0.5', null, '16', ['מטרים,', 'רוחב המראה'], { y: 560, s: 250, us: 60, c: C.sun }); } },
      { a: 'd2-0.4', draw: function () {
        F.space(0.4); var v = tall('film/webb-people.jpg', 90, 700); F.say('d2.webb+0.2', 'd2.people-0.4', ['המראה הגדולה', 'ביותר בחלל'], { y: 480, s: 88, cs: [null, C.sun] });
        ring(v(0.515, 0.9), 108, F.io('d2.people-0.2', null, 0.5), C.sun, 7); (function (q) { F.tag('d2.people-0.1', null, 'אנשים', [q[0] + 112, q[1]], [900, q[1] + 16], { c: C.sun, s: 64, a: 'left' }); })(v(0.515, 0.9));
        var a = v(0.165, 0.385), b = v(0.815, 0.385); measure([a[0], a[1]], [b[0], b[1]], '', [0, 0], F.io('d2.people+1.6', null, 0.6), { c: '#ffffff' }); F.num('d2.people+1.8', null, '6.5', 'מטרים', { y: 560, s: 230, us: 64 });
      } },
      { a: 'd2.folded-1.3', draw: function () { F.clip('wings72', { from: 0, z: 1.0 }); F.shade('b', 0.5); F.shade('r', 0.7); F.say('d2.folded-1.0', null, ['שוגרה', 'מקופלת'], { y: 480, s: 110, cs: [null, C.sun] }); } },
      { a: 'd2.twice-2.0', draw: function () {
        F.space(0.6); var x = 650, y = 540, R = 400, r = R * 6.5 / NEED, im = F.img('film/webb-people.jpg'), p = F.io('d2.twice-0.7', null, 0.6), s = 2 * r / (0.70 * 1300); if (im) alpha(1, function () { X.beginPath(); hexes(x, y, r); X.clip(); X.drawImage(im, x - 0.488 * 1300 * s, y - 0.385 * 1949 * s, 1300 * s, 1949 * s); });
        disc(x, y, R, 0.16 * p); ring([x, y], R, p, C.sun, 9); F.text('6.5 מטרים', x, y + r + 66, { s: 50, w: 700, a: 'center', c: GOLD }); F.text('16 מטרים', x, y - R + 96, { s: 64, w: 800, a: 'center', c: C.sun, al: p }); F.say('d2.twice-0.6', null, ['רחבה יותר', 'מפי שניים'], { y: 500, s: 100, cs: [null, C.sun] });
      } },
      { a: 'd3-0.4', draw: function () { F.space(0.6); shimmer(960, 500, 1300, F.go('d3-0.2', 'd3.air+1.2')); F.text('גם האוויר מטשטש', 960, 850, { s: 84, w: 800, a: 'center', al: F.io('d3.air-0.4', null, 0.5) }); } },
      { a: 'd3.upright-3.0', draw: function () {
        F.space(0.6); var el = F.lerp(8, 89.2, F.go('d3.above-0.5', 'd3.above+1.2')); alpha(1 - F.io('d3.end+0.7', null, 0.5), function () { stand(el); }); F.say('d3.above-0.5', 'd3.end+1.1', 'מלמעלה רואים רק קצה דק', { y: 850, s: 84, side: 'c', c: C.sun });
        F.rule('d3.end+1.1', 999, ['הפרט הקטן ביותר נקבע במראה,', 'לא במחשב'], { cs: [null, C.sun] });
      } },

      { a: 'r1-0.4', draw: function () { F.space(); F.windows(lamps('r1'), { lit: F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3, names: [['בתוך פיקסל:', 'צבע אחד'], ['פתח רחב יותר,', 'כתם קטן יותר'], ['מראה, פיקסל', 'ורוחב: יחד'], ['לוחית רישוי:', 'מראה של 16 מטר']], y: 500 }, parts); } },
      { a: 'r2-0.4', draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.2', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t2-pixel', { w: 690, h: 388, a: 'r2.sim-0.1', st: [[0, { p: 0.5 }], ['r2.sim+0.8', { p: 0.5 }], ['r2.sim+3.4', { p: 1.2 }]], box: [200, 90, 1504, 846], al: F.io('r2.sim', 'r2.guess-0.7', 0.6, 0.5) });
        F.say('r2.guess-0.3', 999, ['באיזה גודל כבר אי אפשר', 'לומר מה עוגן ברציף?'], { side: 'c', y: 330, s: 88, cs: [null, C.sun] });
        [['r2.pier+0.4', '1', 'מטר', 1500], ['r2.ten-1.0', '3', 'מטרים', 960], ['r2.ten-0.2', '10', 'מטרים', 420]].forEach(function (q) { var p = F.io(q[0], null, 0.5); F.text(q[1], q[3], 740, { s: 190, w: 800, a: 'center', al: p, ltr: true }); F.text(q[2], q[3], 830, { s: 56, w: 500, a: 'center', c: C.ink, al: p }); });
      } }
    ];
  }
});
