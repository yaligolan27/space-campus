/* Chapter 7, topic 6: to see without the Sun. Four parts, by the steps of the topic: fire that shines by itself, radar that brings its own wave, the map of a real flood under the clouds, and an antenna that is built by flying. */
FILM({
  name: 'לראות בלי שמש',
  about: 'איך לוויין רואה בלילה ודרך עננים. למה תת-אדום קצר מגלה את האש שמתחת לעשן, איך מכ"ם מביא גל משלו ומבחין בין חלק למחוספס, איך מוצאים מים חדשים בשתי תמונות, ואיך הטיסה עצמה בונה אנטנה של קילומטרים. הדוגמאות: שריפת דיקסי בקליפורניה, וההצפה של 2024 בפורטו אלגרה שבברזיל.',
  sources: ['Copernicus Sentinel-1, Sentinel-2', 'NASA Earth Observatory: VIIRS', 'NASA GIBS: VIIRS, HLS', 'NASA/JPL-Caltech: AVIRIS-3, NISAR', 'NASA FireSense', 'NASA: צילומים מתחנת החלל', 'USDA NAIP'],
  clips: {
    night76: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 790.5, d: 11, vf: 'hflip,vflip', credit: 'NASA' },
    day76: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' },
    flame76: { url: 'https://images-assets.nasa.gov/video/NASAFIRESENSE_3840x2160_23.976fps_AAC_48kHz_Stereo_Progressive/NASAFIRESENSE_3840x2160_23.976fps_AAC_48kHz_Stereo_Progressive~large.mp4', a: 114.2, d: 9.2, crop: 'iw*0.6:ih*0.6:iw*0.4:ih*0.4', credit: 'NASA FireSense' },
    dish76: { url: 'https://images-assets.nasa.gov/video/JPL-20250410-NISARf-0001-NISAR_Media_Reel/JPL-20250410-NISARf-0001-NISAR_Media_Reel~large.mp4', a: 383.6, d: 18, credit: 'NASA/JPL-Caltech' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 6 · חלק 1 מתוך 4 · דוגמה', 'שריפת דיקסי, קליפורניה'], ['a1.grain-0.4', 'נושא 6 · חלק 1 מתוך 4', 'אש מאירה לבד'],
    ['b1-0.4', 'נושא 6 · חלק 2 מתוך 4', 'להביא את האור איתנו'], ['b4-0.4', 'נושא 6 · חלק 2 מתוך 4 · דוגמה', 'פורטו אלגרה, ברזיל'],
    ['c1-0.4', 'נושא 6 · חלק 3 מתוך 4', 'לראות מתחת לעננים'],
    ['d1-0.4', 'נושא 6 · חלק 4 מתוך 4', 'אנטנה של קילומטרים'],
    ['r1-0.4', 'נושא 6 · לראות בלי שמש', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic six: seeing without the Sun. Until now, our camera needed |sun| sunlight and a clear sky. But fires |fires| burn at night too, and floods |floods| come with clouds. So how |how| can a satellite photograph a flooded city through clouds, at night?',
      'נושא 6: לראות בלי שמש. עד עכשיו המצלמה שלנו הייתה צריכה |sun| אור שמש ושמיים נקיים. אבל שריפות |fires| בוערות גם בלילה, והצפות |floods| באות עם עננים. אז איך |how| לוויין יכול לצלם עיר מוצפת דרך עננים, בלילה?', 1.2],
    ['s1', 'There are four parts. |one| First, fire, which shines by itself. |two| Then radar, a satellite that brings its own light. |three| Then a map of a real flood, under the clouds. |four| And last, how a satellite gets an antenna kilometers long.',
      'בסרטון ארבעה חלקים. |one| הראשון: אש, שמאירה לבד. |two| השני: מכ"ם, לוויין שמביא איתו את האור שלו. |three| השלישי: מפה של הצפה אמיתית, מתחת לעננים. |four| והאחרון: איך ללוויין יש אנטנה באורך של קילומטרים.', 1],

    ['a1', 'This is a forest fire in California, |photo| photographed from space. Our eyes see only smoke. A grain of smoke |grain| is about the size of a wave of visible light. So the light |bounce| bounces off the grains in every direction, and the smoke |wall| hides everything.',
      'זו שריפת יער בקליפורניה, |photo| בצילום מהחלל. העין רואה רק עשן. גרגר של עשן |grain| קטן בערך כמו גל של אור שהעין רואה. לכן האור |bounce| ניתז מהגרגרים לכל הכיוונים, והעשן |wall| מסתיר הכול.', 0.9],
    ['a2', 'Short-wave infrared, from topic one, has waves several times |longer| longer than a grain of smoke. They |pass| pass almost as if the smoke were not there. This is the |same| same fire, at the same moment, in short-wave infrared. And now we see where it is |line| burning.',
      'לתת-אדום הקצר, שהכרנו בנושא 1, יש גלים ארוכים |longer| פי כמה מגרגר של עשן. הם עוברים |pass| כמעט כאילו העשן לא שם. זו אותה |same| שריפה, באותו רגע, בתת-אדום קצר. ועכשיו רואים |line| איפה היא בוערת.', 1.6],
    ['a3', 'Fire has another advantage: it does not |need| need the Sun. In chapter five we saw that everything warm |warm| shines, and the hotter it is, the shorter its waves. A flame |flame| shines strongly right there, in short-wave infrared. So even a fire much smaller than one |pixel| pixel stands out, day and night.',
      'לאש יש עוד יתרון: היא לא |need| צריכה שמש. בפרק 5 ראינו שכל דבר חם |warm| זורח, וככל שהוא חם יותר, הגלים שלו קצרים יותר. להבה |flame| זורחת חזק בדיוק שם, בתת-אדום הקצר. לכן גם אש קטנה בהרבה |pixel| מפיקסל אחד בולטת, ביום ובלילה.', 4.8],

    ['b1', 'But a thick |cloud| cloud stops this light too. So for a flooded city, we need |radar| radar. A camera waits for light from the |sun| Sun. A radar satellite brings its |own| own: it sends a short pulse of radio waves, and listens for the |echo| echo. This is called an active |name| sensor. It works at midnight just as it does at noon.',
      'אבל ענן עבה |cloud| עוצר גם את האור הזה. לכן בשביל עיר מוצפת צריך |radar| מכ"ם. מצלמה מחכה לאור |sun| מהשמש. לוויין מכ"ם מביא אור |own| משלו: הוא שולח פולס קצר של גלי רדיו, ומקשיב |echo| להד. זה נקרא חיישן |name| פעיל. הוא עובד בחצות בדיוק כמו בצהריים.', 1.4],
    ['b2', 'Clouds do not |clouds| stop it. Its wave is five and a half |wave| centimeters long, thousands of times larger than a |drop| drop in a cloud. But such a wave cannot tell green from red. It tells us |shape| whether the ground is smooth or rough.',
      'עננים לא |clouds| עוצרים אותו. הגל שלו באורך 5.5 |wave| סנטימטרים, גדול פי אלפים |drop| מטיפה של ענן. אבל גל כזה לא מבחין בין ירוק לאדום. הוא מגלה |shape| אם השטח חלק או מחוספס.', 1.2],
    ['b3', 'Calm water |water| is smooth, like a mirror. The pulse comes at an angle, and jumps |away| away. Almost nothing comes back, so water looks black. A ploughed |field| field is rough: it scatters the wave, and part of it comes back. And the ground with a wall makes a |corner| corner: the wave bounces twice, and returns straight to the satellite.',
      'מים שקטים |water| חלקים כמו מראה. הפולס מגיע באלכסון, וקופץ |away| הלאה. כמעט שום דבר לא חוזר, ולכן מים נראים שחורים. שדה חרוש |field| מחוספס: הוא מפזר את הגל, וחלק ממנו חוזר. והקרקע עם קיר של בית הן |corner| פינה: הגל קופץ פעמיים, וחוזר ישר אל הלוויין.', 1.4],
    ['b4', 'This is |city| Porto Alegre, a city in the south of Brazil, in a radar picture. The river is |river| black, and the houses beside it |houses| shine.',
      'זו |city| פורטו אלגרה, עיר בדרום ברזיל, בתמונת מכ"ם. הנהר |river| שחור, והבתים שלידו |houses| בוהקים.', 5.2],

    ['c1', 'At the end of |april| April twenty twenty-four, storms stood over this region for days. The river |river| rose over its banks, the airport was |closed| closed, and more than a hundred and sixty thousand |people| people had to leave their homes.',
      'בסוף |april| אפריל 2024 עמדו מעל האזור הזה סערות, במשך ימים. הנהר |river| עלה על גדותיו, שדה התעופה |closed| נסגר, ויותר מ-160 אלף |people| אנשים נאלצו לעזוב את הבית.', 1.2],
    ['c2', 'The rescue teams needed one map: where is the |where| water? On the eleventh of |may| May, a satellite with an excellent camera passed above the city, and |saw| this is what it saw. On the same day Sentinel One passed too, the European |radar| radar satellite. It saw everything.',
      'צוותי החילוץ היו צריכים מפה אחת: איפה |where| המים? ב-11 |may| במאי עבר מעל העיר לוויין עם מצלמה מצוינת, |saw| וזה מה שהוא ראה. באותו יום עבר גם Sentinel-1, לוויין |radar| המכ"ם האירופי. הוא ראה הכול.', 1.6],
    ['c3', 'To find the |new| new water, we compare two radar pictures: an ordinary |before| day, and the day of the |after| flood. What was bright and turned |dark| dark is new water. Here it is, in |blue| blue: a hundred and forty-six square |km| kilometers, more than the whole city of Paris.',
      'כדי למצוא את המים |new| החדשים, משווים שתי תמונות מכ"ם: יום |before| רגיל, ויום |after| ההצפה. מה שהיה בהיר ונעשה |dark| כהה הוא מים חדשים. הנה הם, |blue| בכחול: 146 |km| קילומטרים רבועים, יותר מכל העיר פריז.', 4.6],
    ['c4', 'The map is not |not| perfect. A runway is as smooth as |runway| water, so it is black too. And a flooded street |street| between houses shines, because water and a wall make a corner. So a |person| person checks the final map.',
      'המפה לא |not| מושלמת. מסלול המראה חלק כמו |runway| מים, ולכן גם הוא שחור. ורחוב מוצף |street| בין בתים דווקא בוהק, כי מים וקיר הם פינה. לכן |person| אדם בודק את המפה הסופית.', 1.4],

    ['d1', 'One question is still |open| open. In topic two we saw that a longer wave needs a wider |wider| opening. The radar wave is a hundred thousand times longer than |green| green light. So to see details of five meters, we would need an antenna almost ten |ten| kilometers long.',
      'נשארה שאלה |open| אחת. בנושא 2 ראינו שגל ארוך יותר צריך פתח |wider| רחב יותר. הגל של המכ"ם ארוך פי 100 אלף |green| מאור ירוק. לכן, כדי לראות פרטים של 5 מטרים, היינו צריכים אנטנה באורך של כמעט |ten| 10 קילומטרים.', 1.6],
    ['d2', 'So the satellite builds it by |along| flying. On the way it sends thousands of |pulses| pulses, and keeps every echo exactly. Then a computer joins |join| them all, as if one giant antenna had heard them together. This is called synthetic |name| aperture radar.',
      'לכן הלוויין בונה אותה |along| תוך כדי טיסה. בדרך הוא שולח אלפי |pulses| פולסים, ושומר כל הד במדויק. אחר כך מחשב |join| מחבר את כולם, כאילו אנטנה ענקית אחת שמעה אותם יחד. זה נקרא מכ"ם מפתח |name| סינתטי.', 2.6],
    ['d3', 'Here are two small |ships| ships, twenty-four meters apart. From one point, they are one |blur| blur. After one kilometer of flight, they |apart| begin to separate. After almost four kilometers, we see details of six |six| meters.',
      'הנה שתי |ships| ספינות קטנות, במרחק 24 מטרים זו מזו. מנקודה אחת הן |blur| כתם אחד. אחרי קילומטר אחד של טיסה הן |apart| מתחילות להיפרד. ואחרי כמעט 4 קילומטרים רואים פרטים של |six| 6 מטרים.', 5.2],
    ['d4', 'Our satellite has no |none| radar. Sentinel One is five |five| times heavier, and uses twelve times the |power| power. And the question of our customer, is the field healthy, needs |color| color.',
      'ללוויין שלנו אין |none| מכ"ם. הלוויין Sentinel-1 כבד ממנו |five| פי 5, וצורך פי 12 |power| חשמל. והשאלה של הלקוח שלנו, האם השדה בריא, צריכה |color| צבע.', 1.6],

    ['r1', 'Let us go over it once more. |one| One: what is hot shines by itself, and short infrared passes through smoke. |two| Two: radar brings its own wave, and sees through clouds, at night. |three| Three: what was bright and turned dark is new water. |four| Four: the flight itself builds a giant antenna.',
      'נסכם. |one| הראשון: מה שחם זורח לבד, ותת-אדום קצר עובר דרך עשן. |two| השני: מכ"ם מביא גל משלו, ורואה דרך עננים, בלילה. |three| השלישי: מה שהיה בהיר ונעשה כהה הוא מים חדשים. |four| הרביעי: הטיסה עצמה בונה אנטנה ענקית.', 1.4],
    ['r2', 'And now it is your |turn| turn. In the first |sim| demonstration, you find the fire under the smoke. But first, |guess| guess. One pixel is twenty by twenty meters. How much of it must burn to |double| double its light: a third of a square meter, ten, or a hundred?',
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה מגלים את האש שמתחת לעשן. אבל קודם |guess| נחשו. פיקסל אחד הוא 20 על 20 מטרים. כמה ממנו צריך לבעור כדי |double| להכפיל את האור שלו: שליש מטר רבוע, עשרה או מאה?', 2.8]
  ],
  scenes: function (F) {
    var S = window.Sat3, E = window.Eye, C = F.C, X = F.x, D = Math.PI / 180, GOLD = '#ffd166', HOT = '#ff9a5c', LEFT = [96, 190, 1110, 740];
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function clipped(b, r, al, fn) { alpha(al, function () { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.clip(); fn(); }); }
    function plate(text, x, y, s, col, al, a) { var w = F.wide(text, s, 700); a = a || 'center'; box([a === 'center' ? x - w / 2 - 18 : a === 'left' ? x - 18 : x - w - 18, y - s * 0.92, w + 36, s * 1.3], 16, 'rgba(4,8,20,.7)', al); F.text(text, x, y, { s: s, w: 700, a: a, c: col, al: al == null ? 1 : al }); }
    /* a picture, or a part of it [x, y, w, h] in shares, inside the box b */
    function put(name, b, al, part, round) { var im = F.img(name); if (!im || al <= 0) return; alpha(al == null ? 1 : al, function () { var w = im.naturalWidth, h = im.naturalHeight, p = part || [0, 0, 1, 1]; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], round == null ? 20 : round); X.clip(); X.imageSmoothingQuality = 'high'; X.drawImage(im, p[0] * w, p[1] * h, p[2] * w, p[3] * h, b[0], b[1], b[2], b[3]); }); }
    /* the second of two pictures of one place comes in from the right, u: 0 to 1 */
    function wipe(b, u, first, second) { first(); if (u <= 0) return; X.save(); X.beginPath(); X.rect(b[0] + b[2] * (1 - u), b[1] - 4, b[2] * u + 4, b[3] + 8); X.clip(); second(); X.restore(); if (u < 1) F.poly([[b[0] + b[2] * (1 - u), b[1]], [b[0] + b[2] * (1 - u), b[1] + b[3]]], '#ffffff', 6, { al: 0.95 }); }
    /* a wave along a line with corners: lam its length, amp its height, u how much of the line it has passed */
    function wiggle(pts, lam, amp, u, col, w, al, still) {
      if (u <= 0) return; var L = [0], i, s, o = [], T; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); T = L[L.length - 1] * Math.min(1, u);
      for (s = 0, i = 1; s <= T; s += Math.max(2, lam / 24)) { while (i < pts.length - 1 && s > L[i]) i++; var a = pts[i - 1], b = pts[i], d = L[i] - L[i - 1], q = (s - L[i - 1]) / d, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, near = Math.min(s - L[i - 1] + (i === 1 ? 999 : 0), L[i] - s + (i === pts.length - 1 ? 999 : 0), T - s), e = amp * F.clamp(near / Math.min(60, lam * 0.4)) * Math.sin((s / lam - (still ? 0 : F.t * 0.9)) * 2 * Math.PI); o.push([a[0] + (b[0] - a[0]) * q + nx * e, a[1] + (b[1] - a[1]) * q + ny * e]); }
      F.poly(o, col, w, { al: al == null ? 1 : al, glow: 10 });
    }

    /* ---- grains of smoke and light, to one scale: a thousandth of a millimetre is 130 pixels ---- */
    var GR = [[0.2, 0.25], [0.34, 0.6], [0.45, 0.3], [0.53, 0.8], [0.66, 0.52], [0.74, 0.2], [0.84, 0.74], [0.93, 0.4], [0.1, 0.82], [0.06, 0.48]], haze = null;
    function spot(i) { return [LEFT[0] + LEFT[2] * GR[i][0] + 7 * Math.sin(F.t * 0.35 + i * 2), LEFT[1] + LEFT[3] * GR[i][1] + 7 * Math.cos(F.t * 0.3 + i)]; }
    function smoke(al) {
      var im = F.img('ground/see-fire'); if (!haze && im) { haze = document.createElement('canvas'); haze.width = 370; haze.height = 247; var g = haze.getContext('2d'); g.filter = 'blur(14px) brightness(.42)'; g.drawImage(im, 160, 40, 240, 160, -20, -20, 410, 287); }
      clipped(LEFT, 20, al, function () { X.fillStyle = '#161b26'; X.fillRect(LEFT[0], LEFT[1], LEFT[2], LEFT[3]); if (haze) X.drawImage(haze, LEFT[0], LEFT[1], LEFT[2], LEFT[3]); });
    }
    function grains(al) {
      clipped(LEFT, 20, al, function () { GR.forEach(function (g, i) { var p = spot(i), k; for (k = 0; k < 6; k++) { var a = k * 2.4 + i, d = k ? 11 + 4 * F.rnd(i, k) : 0, r = 17 + 6 * F.rnd(k, i + 5), x = p[0] + d * Math.cos(a), y = p[1] + d * Math.sin(a), q = X.createRadialGradient(x - r * 0.4, y - r * 0.4, 1, x, y, r); q.addColorStop(0, '#d9d2c8'); q.addColorStop(0.5, '#8d857b'); q.addColorStop(1, '#4a453f'); X.fillStyle = q; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); } }); });
    }
    /* light that the eye sees: every ray is thrown from grain to grain. go: 0 to 1 up to the first grain, on: 0 to 1 after it */
    function thrown(go, on, al) {
      clipped(LEFT, 20, al, function () {
        var x = LEFT[0], y = LEFT[1], w = LEFT[2], h = LEFT[3];
        [[9, [2, 0], [0.3, -0.1], '#7fb4ff'], [1, [8], [-0.1, 1.05], '#6fe0a0'], [4, [5, 7], [0.82, -0.1], '#ff8d84'], [3, [4, 2], [0.58, -0.1], '#7fb4ff'], [0, [8], [-0.1, 0.94], '#ff8d84']].forEach(function (r, i) {
          var a = spot(r[0]), pts = [[x - 20, a[1] + (i % 2 ? 26 : -22)], a].concat(r[1].map(spot), [[x + r[2][0] * w, y + r[2][1] * h]]), L = 0, first = 0, k, d; for (k = 1; k < pts.length; k++) { d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); if (k === 1) first = d; L += d; }
          wiggle(pts, 72, 17, F.lerp(first / L * F.clamp(go), 1, F.clamp(on - i * 0.06)), r[3], 5, 0.95);
        });
      });
    }
    /* the long wave of short infrared goes through */
    function through(u, al) { clipped(LEFT, 20, al, function () { [0.17, 0.47, 0.78].forEach(function (q, i) { var y = LEFT[1] + LEFT[3] * q; wiggle([[LEFT[0] - 40, y], [LEFT[0] + LEFT[2] + 60, y]], 286, 44, F.clamp(u * 1.15 - i * 0.07), HOT, 8, 0.95); }); }); }
    var EYE = [0.03, 0.01, 0.9375, 0.48], NIR = [0.03, 0.51, 0.9375, 0.48];
    function dixie(part, z, al) { var c = z || 0, p = [part[0] + part[2] * 0.42 * c, part[1] + part[3] * 0.17 * c, part[2] * (1 - 0.5 * c), part[3] * (1 - 0.5 * c)]; put('ground/see-fire', LEFT, al == null ? 1 : al, p); }

    /* ---- a warm thing and the wave that it sends, to one scale: a thousandth of a millimetre is 40 pixels ---- */
    function warm(i, al, name, temp, um, col, pic) {
      if (al <= 0) return; var y = [388, 610, 832][i]; alpha(al, function () { F.window([1690, y, 92], function () { pic(1690, y, 92); }, { c: 'rgba(255,255,255,.85)' }); F.text(name, 1560, y - 10, { s: 60, w: 700 }); F.text(temp, 1560, y + 62, { s: 60, w: 700, c: col }); }); wiggle([[1180, y], [110, y]], um * 40, 46, 1, col, 8, al);
    }

    /* ---- the ground at night in pixels of 20 metres, with one small fire. eye: 0 what is there, 1 what the satellite measures ---- */
    var NX = 12, NY = 8, FP = [7, 3];
    function dark(al, fire, eye) {
      var w = LEFT[2] / NX, h = LEFT[3] / NY, i, x = LEFT[0] + (FP[0] + 0.55) * w, y = LEFT[1] + (FP[1] + 0.45) * h, f = 0.85 + 0.15 * Math.sin(F.t * 11) * Math.sin(F.t * 7.3); put('ground/farm-1km', LEFT, al, [0.42, 0.2, 0.24, 0.24]);
      clipped(LEFT, 20, al, function () {
        X.globalCompositeOperation = 'multiply'; X.fillStyle = '#55699a'; X.fillRect(LEFT[0], LEFT[1], LEFT[2], LEFT[3]); X.globalCompositeOperation = 'source-over';
        if (eye > 0) alpha(eye, function () { for (i = 0; i < NX * NY; i++) { var a = i % NX, b = Math.floor(i / NX), v = 14 + 10 * F.rnd(a, b), on = a === FP[0] && b === FP[1]; X.fillStyle = on ? '#ff9a4a' : 'rgb(' + v + ',' + (v + 4) + ',' + (v + 14) + ')'; X.fillRect(LEFT[0] + a * w, LEFT[1] + b * h, w + 0.5, h + 0.5); } });
        X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 2; X.beginPath(); for (i = 1; i < NX; i++) { X.moveTo(LEFT[0] + i * w, LEFT[1]); X.lineTo(LEFT[0] + i * w, LEFT[1] + LEFT[3]); } for (i = 1; i < NY; i++) { X.moveTo(LEFT[0], LEFT[1] + i * h); X.lineTo(LEFT[0] + LEFT[2], LEFT[1] + i * h); } X.stroke();
        alpha(fire * (1 - eye), function () { var g = X.createRadialGradient(x, y, 2, x, y, 74); g.addColorStop(0, 'rgba(255,190,90,' + 0.95 * f + ')'); g.addColorStop(0.16, 'rgba(255,120,40,.75)'); g.addColorStop(1, 'rgba(255,90,20,0)'); X.fillStyle = g; X.fillRect(x - 80, y - 80, 160, 160); X.fillStyle = '#fff1c4'; X.beginPath(); X.arc(x, y, 6 * f + 2, 0, 7); X.fill(); });
      });
    }

    /* ---- a radar satellite, after Sentinel-1: a box, a flat antenna of 12.3 metres along the flight that looks to the side, two wings. One unit is one metre ---- */
    function radar() {
      var o = [], tilt = S.turn([1, 0, 0], -35), i, s; function part(m, at, turn, size, x) { o.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
      part('box', [0, 0, 0], null, [3.4, 1.5, 1.7], { c: '#c8a04a', k: 1, metal: 0.85, r: 0.3, rep: [3, 2] }); part('box', [0, 0, -1.0], null, [2.2, 1.0, 0.3], { c: '#d5d9e0', metal: 0.4, r: 0.4 });
      for (i = -2; i <= 2; i++) { var p = S.apply ? null : null, n = S.move([{ M: S.mat([i * 2.46, 0, 1.35], null, [1, 1, 1]) }], [0, 0, 0], tilt)[0].M; o.push({ m: 'box', M: S.mat([n[12], n[13], n[14]], tilt, [2.38, 1.0, 0.1]), sz: [1, 1, 1], c: '#e9ecf1', r: 0.55, metal: 0.1 }); o.push({ m: 'box', M: S.mat([n[12], n[13], n[14] - 0.12], tilt, [2.3, 0.7, 0.08]), sz: [1, 1, 1], c: '#6b7383', r: 0.6, metal: 0.3 }); }
      [1, -1].forEach(function (s) { var q = S.turn([0, 1, 0], -58), k; part('box', [0, s * 1.2, -0.3], null, [0.12, 0.9, 0.12], { c: '#aab2c0', metal: 0.7, r: 0.35 }); for (k = 0; k < 5; k++) { part('box', [0, s * (2.55 + k * 1.78), -0.3], q, [2.35, 1.7, 0.05], { c: '#c9ccd2', r: 0.6 }); part('plate', [-0.031, s * (2.55 + k * 1.78), -0.3 - 0.02], q, [2.28, 1.64, 1], { k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, 7] }); } });
      return o;
    }
    function craft(x, y, dist, al, o) { alpha(al == null ? 1 : al, function () { F.sat(Object.assign({ stars: 0, sat: null, items: radar(), cam: { yaw: 140, pitch: 20, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.6, -0.75], shine: 1, amb: 0.3 }, o)); }); }
    function mine(x, y, dist, al) { alpha(al == null ? 1 : al, function () { F.sat({ stars: 0, sat: { wing: 44 }, q: S.turn([1, 0.3, 0], 4), cam: { yaw: 130, pitch: 12, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }); }); }
    /* pulses that run from p to q as short arcs. phase: seconds; col; back: they come back */
    function pulses(p, q, col, al, back, o) {
      o = o || {}; var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), n = o.n || 3, i; if (back) a += Math.PI;
      for (i = 0; i < n; i++) { var u = ((F.t * (o.v || 0.45) + i / n) % 1), s = back ? 1 - u : u, r = back ? (1 - s) * L : s * L, c = back ? q : p, w = o.w || 0.2, fade = Math.min(1, u * 6, (1 - u) * 6); alpha(al * fade, function () { X.beginPath(); X.arc(c[0], c[1], r, a - w, a + w); X.lineWidth = o.lw || 7; X.strokeStyle = col; X.shadowColor = col; X.shadowBlur = 14; X.stroke(); }); }
    }

    /* ---- the flood: what was bright and turned dark, from the two radar pictures of the site ---- */
    var sheets = null;
    function flood() {
      if (sheets) return sheets; var r = E.read('see-radar', function () { }); if (!r) return null; var W = 480, H = 346, N = W * H, lim = 15 / 35, a = E.sheet(W, H), b = E.sheet(W, H), c = E.sheet(W, H);
      function lift(v) { return Math.pow(F.clamp((v - 0.2) / 0.72), 1.25); }
      E.fill(a, function (i, q) { q[0] = q[1] = q[2] = lift(r.d[4 * i] / 255); }); E.fill(b, function (i, q) { q[0] = q[1] = q[2] = lift(r.d[4 * (N + i)] / 255); });
      E.fill(c, function (i, q) { var x = r.d[4 * i] / 255 < lim, y = r.d[4 * (N + i)] / 255 < lim, g = lift(r.d[4 * (N + i)] / 255) * 0.62 + 0.06; if (y && !x) { q[0] = 0.2; q[1] = 0.68; q[2] = 1; } else if (y) { q[0] = 0.05; q[1] = 0.17; q[2] = 0.42; } else { q[0] = q[1] = q[2] = g; } });
      return (sheets = { before: a.c, after: b.c, fresh: c.c });
    }
    function chart(name, b, al, part, round) { var f = flood(), p = part || [0, 0.0376, 1, 0.925]; if (!f || al <= 0) return; clipped(b, round == null ? 20 : round, al == null ? 1 : al, function () { X.imageSmoothingQuality = 'high'; X.drawImage(f[name], p[0] * 480, p[1] * 346, p[2] * 480, p[3] * 346, b[0], b[1], b[2], b[3]); }); }

    /* two small ships 24 metres apart, as the radar draws them when the echoes of n metres of flight are joined. One pixel is one metre */
    var ech = {}, sea = null;
    function echoes(n) {
      var key = Math.round(Math.log(n) * 40); if (ech[key]) return ech[key]; var W = 240, H = 160, s = E.sheet(W, H), res = Math.max(6.15, 0.0555 * 834700 / 2 / Math.exp(key / 40)), i, col = new Float32Array(W); function line(d, r) { var q = Math.PI * d / r; return Math.abs(q) < 1e-4 ? 1 : Math.pow(Math.sin(q) / q, 2); }
      if (!sea) { sea = new Float32Array(W * H); for (i = 0; i < W * H; i++) sea[i] = 0.05 - 0.035 * Math.log(1e-3 + F.rnd(i % W, Math.floor(i / W) + 7)); }
      for (i = 0; i < W; i++) col[i] = line(i - 108, res) + line(i - 132, res); E.fill(s, function (i, q) { var x = i % W, y = Math.floor(i / W), v = 0.95 * Math.pow(Math.min(1.1, col[x] * line(y - 80, 7.5) * Math.min(1, 0.45 + 20 / res)), 0.55) + 0.55 * sea[i]; q[0] = v; q[1] = v; q[2] = v * 1.02 + 0.015; }); return (ech[key] = s.c);
    }

    /* the four parts as round windows */
    function parts(n, x, y, r) {
      var i; if (n === 0) put('film/fire-line.jpg', [x - r, y - r, 2 * r, 2 * r], 1, [0.12, 0.03, 0.58, 0.85], 0);
      if (n === 1) { put('ch6/cities', [x - 1.6 * r, y - r, 3.2 * r, 2 * r], 1, [0.1, 0.12, 0.8, 0.8], 0); pulses([x - r * 0.35, y - r * 0.3], [x + r * 0.5, y + r * 0.85], GOLD, 1, false, { n: 3, lw: 6, w: 0.24 }); craft(x - r * 0.35, y - r * 0.42, 74, 1); }
      if (n === 2) chart('fresh', [x - 1.4 * r, y - r, 2.8 * r, 2 * r], 1, null, 0);
      if (n === 3) { put('film/night-north.jpg', [x - 1.8 * r, y - r, 3.6 * r, 2 * r], 1, null, 0); for (i = 0; i < 9; i++) { var q = i / 8 - 0.5, px = x + q * 1.5 * r, py = y - r * 0.42 + q * q * r * 0.35; F.poly([[px, py], [x + r * 0.1, y + r * 0.72]], GOLD, 2.5, { al: 0.6 }); F.dot(px, py, 9, GOLD, { glow: 14 }); } }
    }
    var NAMES = [['אש'], ['מכ"ם'], ['הצפה'], ['אנטנה', 'ענקית']];

    return [
      { a: 0, draw: function () {
        F.clip('night76', { from: 0, speed: 0.6, z: 1.04 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 0.8, amb: 0.22 });
        F.title(0.3, 's0.sun-0.9', 'פרק 7 · נושא 6', ['לראות', 'בלי שמש'], { y: 470, s: 124 }); F.say('s0.sun-0.5', 999, ['עד עכשיו:', 'אור שמש', 'ושמיים נקיים'], { y: 420, s: 92, cs: [C.dim] });
      } },
      { a: 's0.fires-0.7', draw: function () { F.photo('film/idaho-night.jpg', { z: [1.12, 1.24], x: 0.1, y: 0.5 }); F.shade('r', 0.75); F.say('s0.fires-0.4', 999, ['שריפות,', 'גם בלילה'], { y: 470, s: 104, cs: [C.sun] }); F.text('שריפות ועשן באיידהו, 29.8.2012, בלילה', 90, 930, { s: 36, w: 500, a: 'left', c: C.ink, al: F.io('s0.fires-0.2', null, 0.6) }); } },
      { a: 's0.floods-0.6', draw: function () {
        var u = F.go('s0.how-0.2', 's0.how+0.8'); put('film/storms.jpg', [-60, -140, 2040, 1360], 1, [0, 0.75, 1, 0.25], 0); F.fill('#050914', 0.12 + 0.5 * u); F.shade('r', 0.8);
        F.say('s0.floods-0.4', 's0.how-0.1', ['הצפות,', 'מתחת לעננים'], { y: 470, s: 104, cs: [C.sun] }); F.text('סערה מעל דרום ברזיל, 2.5.2024', 90, 930, { s: 36, w: 500, a: 'left', c: C.ink, al: F.io('s0.floods', 's0.how-0.1', 0.6) }); F.say('s0.how+0.3', 999, ['לצלם עיר מוצפת,', 'דרך עננים,', 'בלילה?'], { y: 420, s: 100, cs: [null, null, C.sun] });
      } },
      { a: 's1-0.4', draw: function () { F.space(); F.text('לראות בלי שמש: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* one: fire shines by itself */
      { a: 'a1-0.4', draw: function () {
        F.space(); dixie(EYE, 0.1 * F.lin('a1', 'a1.grain')); F.say('a1.photo-1.6', 'a1.grain-0.6', ['העין רואה', 'רק עשן'], { y: 480, s: 96, cs: [null, C.sun] }); plate('Sentinel-2, 23.7.2021', LEFT[0] + 232, LEFT[1] + LEFT[3] - 30, 40, C.ink, F.io('a1.photo-1', 'a1.grain-0.6', 0.6));
      } },
      { a: 'a1.grain-0.6', draw: function () {
        var back = F.io('a1.wall-0.5', null, 0.8); F.space(); smoke(1); thrown(F.lin('a1.grain+0.2', 'a1.bounce-0.1'), F.lin('a1.bounce-0.1', 'a1.bounce+3.2'), F.io('a1.grain+0.1', null, 0.3)); grains(F.io('a1.grain-0.4', null, 0.5));
        plate('גרגר של עשן', spot(4)[0] + 40, spot(4)[1] + 92, 46, C.ink, F.io('a1.grain-0.1', 'a1.bounce-0.3', 0.5)); F.say('a1.grain+0.2', 'a1.bounce-0.4', ['גרגר עשן וגל אור:', 'כמעט אותו גודל'], { y: 480, s: 66 }); F.say('a1.bounce-0.1', 'a1.wall-0.3', ['האור ניתז', 'לכל הכיוונים'], { y: 480, s: 80 });
        dixie(EYE, 0.1, back); F.say('a1.wall', 999, ['והעשן', 'מסתיר הכול'], { y: 480, s: 90, cs: [null, C.sun] });
      } },
      { a: 'a2-0.4', draw: function () {
        F.space(); smoke(1); through(F.lin('a2.longer-1.2', 'a2.pass+1.2'), F.io('a2.longer-1.4', null, 0.4)); grains(1); plate('גרגר של עשן', spot(4)[0] + 40, spot(4)[1] + 92, 46, C.ink, F.io('a2-0.2', 'a2.same-0.6', 0.5));
        F.say('a2-0.1', 'a2.pass-0.4', ['תת-אדום קצר:', 'גל ארוך פי כמה', 'מגרגר עשן'], { y: 420, s: 72, cs: [HOT] }); F.say('a2.pass-0.1', 999, ['הוא עובר,', 'כאילו', 'העשן לא שם'], { y: 420, s: 80, cs: [C.sun] });
      } },
      { a: 'a2.same-0.5', draw: function () {
        var z = F.go('a2.line-1.2', 'a2.line+1.2'); F.space(); wipe(LEFT, F.go('a2.same+0.5', 'a2.same+2.4'), function () { dixie(EYE, 0.1); }, function () { dixie(NIR, 0.1 + 0.9 * z); });
        F.say('a2.same-0.2', 'a2.line-0.6', ['אותה שריפה,', 'באותו רגע'], { y: 480, s: 84 }); plate('תת-אדום קצר', 116 + 150, 900, 42, HOT, F.io('a2.same+2.2', null, 0.5)); F.say('a2.line-0.2', 999, ['כאן', 'היא בוערת'], { y: 480, s: 96, cs: [null, HOT] });
      } },
      { a: 'a3-0.4', draw: function () { F.clip('flame76', { from: 0, speed: 0.8, z: 1.04 }); F.shade('r', 0.8); F.say('a3.need-1.4', 999, ['אש לא צריכה', 'שמש'], { y: 480, s: 100, cs: [null, C.sun] }); F.text('NASA FireSense, יוטה, 2023', 90, 930, { s: 36, w: 500, a: 'left', c: C.ink, al: F.io('a3', null, 0.6) }); } },
      { a: 'a3.warm-2.6', draw: function () {
        var on = F.io('a3.flame-0.3', null, 0.6), d = 1 - 0.72 * on; F.space();
        warm(0, d * F.io('a3.warm-2.3', null, 0.6), 'הקרקע', '\u206620°\u2069', 9.9, C.ice, function (x, y, r) { put('ground/fields-3km', [x - r, y - r, 2 * r, 2 * r], 1, [0.2, 0.1, 0.53, 0.8], 0); });
        warm(1, F.io('a3.warm+0.9', null, 0.6), 'להבה', '\u2066700°\u2069', 3, HOT, function (x, y, r) { window.Parts.reel(F, 'flame76', [x, y, r], { from: 0, speed: 0.5, x: 1, z: 1.3 }); });
        warm(2, d * F.io('a3.warm+2.6', null, 0.6), 'השמש', '\u20665,500°\u2069', 0.5, C.sun, function (x, y, r) { put('film/glow-ball.jpg', [x - r, y - r, 2 * r, 2 * r], 0, null, 0); var g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, '#fffdf0'); g.addColorStop(0.45, '#ffe9a6'); g.addColorStop(1, '#ff9d2e'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); });
        F.text('חם יותר: גל קצר יותר', 640, 250, { s: 62, w: 700, a: 'center', al: F.io('a3.warm+2.0', 'a3.flame-0.4', 0.6) }); plate('תת-אדום קצר', 640, 505, 54, HOT, on);
      } },
      { a: 'a3.pixel-2.2', draw: function () {
        var eye = F.io('a3.pixel+1.2', null, 0.9), w = LEFT[2] / NX, x = LEFT[0] + FP[0] * w; F.space(); dark(1, F.io('a3.pixel-2', null, 0.5), eye); F.say('a3.pixel-2.0', 'a3.pixel+1.0', ['אש קטנה', 'בתוך פיקסל אחד'], { y: 480, s: 70, cs: [HOT] }); F.say('a3.pixel+1.3', 'a3.end+1.3', ['והפיקסל', 'כולו בולט'], { y: 480, s: 84, cs: [null, HOT] });
        plate('פיקסל אחד: 20 מטרים', x + w / 2, LEFT[1] + (FP[1] + 2) * LEFT[3] / NY, 44, C.ink, F.io('a3.pixel-0.6', 'a3.end+1.2', 0.5)); F.rule('a3.end+1.5', 999, ['מה שחם מאיר לבד,', 'גם בלילה.'], { s: 100, cs: [C.sun] });
      } },

      /* two: radar brings its own wave */
      { a: 'b1-0.4', draw: function () { F.photo('ch6/anvil', { z: [1.1, 1.2], x: 0.3, y: 0.4 }); F.shade('r', 0.88); F.say('b1.cloud-1.2', 'b1.radar-0.9', ['ענן עבה', 'עוצר גם', 'את האור הזה'], { y: 420, s: 92, cs: [C.sun] }); F.title('b1.radar-0.5', 999, '', ['מכ"ם'], { y: 520, s: 190 }); } },
      { a: 'b1.sun-1.2', draw: function () {
        var A = [984 - 444 * (1 - F.go('b1.own-1.0', 'b1.own-0.1')), 190, 840, 740], B = [96, 190, 840, 740], own = F.io('b1.own-0.7', null, 0.6), term = F.io('b1.name-0.9', null, 0.6), day = F.io('b1.sun-1.1', null, 0.6) * (1 - term), echo = F.io('b1.echo-0.3', null, 0.4); F.space();
        clipped(A, 20, day, function () {
          var g = X.createLinearGradient(0, A[1], 0, A[1] + A[3]); g.addColorStop(0, '#0d2c54'); g.addColorStop(1, '#5e9ad2'); X.fillStyle = g; X.fillRect(A[0], A[1], A[2], A[3]); put('ground/fields-3km', [A[0], A[1] + 560, A[2], 180], 1, [0, 0.2, 1, 0.32], 0);
          F.dot(A[0] + 690, A[1] + 110, 52, '#fff3c4', { glow: 70 }); var u = F.lin('b1.sun-0.5', 'b1.sun+0.7'), v = F.lin('b1.sun+0.7', 'b1.sun+1.9'), s = [A[0] + 670, A[1] + 150], p = [A[0] + 430, A[1] + 610], q = [A[0] + 200, A[1] + 230]; F.poly([s, [F.lerp(s[0], p[0], u), F.lerp(s[1], p[1], u)]], C.sun, 9, { al: 0.95, glow: 14 }); if (v > 0) F.poly([p, [F.lerp(p[0], q[0], v), F.lerp(p[1], q[1], v)]], C.mint, 9, { al: 0.95, glow: 14 }); mine(A[0] + 170, A[1] + 180, 26, 1);
        });
        plate('מצלמה: מחכה לשמש', A[0] + A[2] / 2, A[1] + 700, 58, C.ink, F.io('b1.sun-0.4', 'b1.name-0.9', 0.5));
        clipped(B, 20, own, function () {
          X.fillStyle = '#060a16'; X.fillRect(B[0], B[1], B[2], B[3]); for (var i = 0; i < 60; i++) F.dot(B[0] + F.rnd(i, 1) * B[2], B[1] + F.rnd(i, 2) * 500, 1.8, '#cfdcff', { al: 0.4 + 0.4 * F.rnd(i, 3) }); put('ground/fields-3km', [B[0], B[1] + 560, B[2], 180], 1, [0, 0.2, 1, 0.32], 0); X.fillStyle = 'rgba(6,10,24,.66)'; X.fillRect(B[0], B[1] + 560, B[2], 180);
          var a = [B[0] + 250, B[1] + 215], g = [B[0] + 560, B[1] + 610]; pulses(a, g, GOLD, F.io('b1.own+0.6', null, 0.5), false, { n: 3 }); if (echo > 0) pulses(a, g, C.mint, echo, true, { n: 2, w: 0.13 }); craft(B[0] + 230, B[1] + 170, 62, 1);
        });
        plate('מכ"ם: מביא אור משלו', B[0] + B[2] / 2, B[1] + 700, 58, GOLD, F.io('b1.own-0.2', null, 0.5)); plate('פולס', B[0] + 560, B[1] + 330, 46, GOLD, F.io('b1.own+1.4', 'b1.echo-0.5', 0.4)); plate('הד', B[0] + 560, B[1] + 330, 52, C.mint, F.io('b1.echo', null, 0.4)); F.term('b1.name-0.4', 999, 'חיישן פעיל', ['מביא את האור', 'איתו'], { y: 480, s: 118, ss: 62 });
      } },
      { a: 'b2-0.4', draw: function () {
        var z = F.go('b2.wave-1.0', 'b2.wave+0.6'); F.space(); put('ch6/anvil', LEFT, 1 - z, [0.05, 0.02, 0.86, 0.92]); clipped(LEFT, 20, 1 - z, function () { [[560, 0], [760, 0.33], [960, 0.66]].forEach(function (p) { pulses([p[0], 120], [p[0] + 40, 960], GOLD, 0.95, false, { n: 4, v: 0.3, w: 0.13, lw: 11 }); }); });
        if (z > 0) clipped(LEFT, 20, z, function () {
          var g = X.createLinearGradient(0, LEFT[1], 0, LEFT[1] + LEFT[3]); g.addColorStop(0, '#33415c'); g.addColorStop(1, '#1a2338'); X.fillStyle = g; X.fillRect(LEFT[0], LEFT[1], LEFT[2], LEFT[3]); for (var i = 0; i < 700; i++) F.dot(LEFT[0] + ((F.rnd(i, 1) * LEFT[2] + F.t * (3 + 4 * F.rnd(i, 4))) % LEFT[2]), LEFT[1] + F.rnd(i, 2) * LEFT[3], 1.7, '#ffffff', { al: 0.25 + 0.3 * F.rnd(i, 3) });
          wiggle([[LEFT[0] - 60, 450], [LEFT[0] + LEFT[2] + 60, 450]], 640, 140, 1, GOLD, 12, 0.95, true);
          var d = F.io('b2.wave-0.1', 'b2.shape-0.6', 0.5), x = 196; F.poly([[x, 720], [x + 640, 720]], C.ink, 6, { al: d }); [x, x + 640].forEach(function (q) { F.poly([[q, 604], [q, 744]], C.ink, 4, { al: d * 0.8, dash: [10, 12] }); }); F.text('5.5 ס"מ', x + 320, 810, { s: 76, w: 700, a: 'center', al: d, c: GOLD });
          var m = F.io('b2.drop-0.3', 'b2.shape-0.6', 0.5); alpha(m, function () { F.window([1046, 780, 104], function () { X.fillStyle = '#22304c'; X.fillRect(930, 660, 240, 240); [[1016, 752, 29], [1086, 790, 23], [1030, 826, 16]].forEach(function (p) { var g = X.createRadialGradient(p[0] - p[2] * 0.35, p[1] - p[2] * 0.4, 1, p[0], p[1], p[2]); g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#b5d3f7'); g.addColorStop(1, '#5b83bd'); X.fillStyle = g; X.beginPath(); X.arc(p[0], p[1], p[2], 0, 7); X.fill(); }); }, { c: C.ice }); plate('טיפות, מוגדלות', 1046, 916, 36, C.ice, 1); });
        });
        F.say('b2-0.1', 'b2.wave-0.9', ['עובר דרך', 'עננים'], { y: 480, s: 104, cs: [null, C.sun] }); F.say('b2.wave-0.2', 'b2.shape-0.8', ['גל שגדול', 'פי אלפים', 'מטיפה בענן'], { y: 440, s: 84, cs: [null, GOLD] }); F.say('b2.shape-0.3', 999, ['מה הוא מגלה:', 'חלק או', 'מחוספס'], { y: 430, s: 88, cs: [C.dim, C.sun, C.sun] });
      } },
      { a: 'b3-0.4', draw: function () {
        F.space(); F.sim('t6-echo', { k: 'e76', w: 576, h: 324, st: function (t) { return t < F.at('b3.field-0.5') ? { g: 1, w: '5.5', house: false, night: true } : t < F.at('b3.corner-1.9') ? { g: 20, w: '5.5', house: false, night: true } : { g: 2, w: '5.5', house: true, night: true }; }, crop: [0, 0, 424, 276], box: [96, 190, 1110, 722], a: 'b3.water-1.5' }); if (F.t >= F.at('b3.corner-1.9')) { X.fillStyle = '#434954'; X.fillRect(96, 784, 1110, 128); F.text('שתי קפיצות, וישר בחזרה אל הלוויין', 651, 866, { s: 46, w: 700, a: 'center' }); }
        F.say('b3.water-1.5', 'b3.field-0.8', ['מים שקטים:', 'שחור'], { y: 470, s: 96, cs: [C.ice, null] }); F.say('b3.field-0.4', 'b3.corner-2.2', ['שדה חרוש:', 'אפור'], { y: 470, s: 96, cs: [C.sun, null] }); F.say('b3.corner-1.8', 999, ['קרקע וקיר:', 'בוהק'], { y: 470, s: 96, cs: [C.sun, '#ffffff'] });
      } },
      { a: 'b4-0.4', draw: function () {
        F.space(); chart('before', LEFT, 1); var s = LEFT[2] / 480; F.tag('b4.river-0.9', 'b4.end+1.0', 'הנהר', [LEFT[0] + 190 * s, LEFT[1] + 196 * s], [LEFT[0] + 90 * s, LEFT[1] + 268 * s], { c: C.ice, s: 58 }); F.tag('b4.houses-0.9', 'b4.end+1.0', 'הבתים', [LEFT[0] + 372 * s, LEFT[1] + 190 * s], [LEFT[0] + 395 * s, LEFT[1] + 280 * s], { c: C.sun, s: 58 });
        F.say('b4.city-1.2', 'b4.end+1.0', ['פורטו אלגרה', 'בעיני המכ"ם'], { y: 470, s: 80, cs: [C.sun] }); F.rule('b4.end+1.3', 999, ['מים חלקים: שחורים.', 'בתים: בוהקים.'], { s: 96, cs: [C.ice, C.sun] });
      } },

      /* three: the map of a real flood under the clouds */
      { a: 'c1-0.4', draw: function () {
        var riv = F.io('c1.river-0.7', null, 0.7), t0 = F.at('c1.april-2.2'), i, day = ['29.4.2024', '30.4.2024', '1.5.2024', '2.5.2024']; F.space();
        for (i = 0; i < 4; i++) put('film/storms.jpg', LEFT, i ? F.io(t0 + i * 1.55, null, 0.5) : 1, [0, i / 4, 1, 0.25]);
        ring([LEFT[0] + LEFT[2] / 2, LEFT[1] + LEFT[3] / 2], 26, F.io('c1-0.2', 'c1.river-0.8', 0.5), C.sun, 7); plate('פורטו אלגרה', LEFT[0] + LEFT[2] / 2, LEFT[1] + LEFT[3] / 2 + 92, 46, C.sun, F.io('c1-0.1', 'c1.river-0.8', 0.5)); i = F.clamp(Math.floor((F.t - t0) / 1.55), 0, 3); plate(day[i], LEFT[0] + 150, LEFT[1] + LEFT[3] - 34, 46, C.ink, F.io('c1-0.1', 'c1.river-0.8', 0.5));
        if (riv > 0) alpha(riv, function () { var u = F.go('c1.river+0.1', 'c1.river+1.7'); wipe(LEFT, u, function () { put('ground/see-flood', LEFT, 1, [0, 0.0188, 0.5, 0.4625]); }, function () { put('ground/see-flood', LEFT, 1, [0.5, 0.0188, 0.5, 0.4625]); }); });
        var A = [LEFT[0] + 351 * 2.3125, LEFT[1] + 217 * 2.3125], on = F.io('c1.closed-0.5', 'c1.people-0.6', 0.5); ring(A, 62, on, '#ffffff', 7); plate('שדה התעופה', A[0], A[1] + 128, 46, C.ink, on);
        F.say('c1.april-0.9', 'c1.river-0.9', ['סוף אפריל 2024:', 'ימים של סערות'], { y: 470, s: 70, cs: [C.sun] }); F.say('c1.river-0.4', 'c1.people-0.9', ['הנהר עלה', 'על גדותיו'], { y: 470, s: 96, cs: [null, C.sun] }); F.num('c1.people-1.6', 999, '160,000', ['אנשים עזבו', 'את הבית'], { y: 500, s: 148, us: 72 });
      } },
      { a: 'c2-0.4', draw: function () {
        var may = F.io('c2.may-1.2', null, 0.6), d = F.lin('c2.may-0.2', 'c2.saw+0.8'), y = LEFT[1] + LEFT[3] * d; F.space();
        clipped([0, 0, 1920, 1080], 0, 1 - may, function () { put('ground/see-flood', [-60, -160, 2040, 1400], 1, [0.5, 0.0188, 0.5, 0.4625], 0); F.fill('#050914', 0.68); }); F.text('איפה המים?', 960, 590, { s: 190, w: 800, a: 'center', al: F.io('c2.where-2.8', 'c2.may-1.0', 0.5) });
        if (may > 0) alpha(may, function () {
          box(LEFT, 20, '#0b1428'); var v = F.go('c2.radar-0.6', 'c2.radar+1.2'); wipe(LEFT, v, function () { clipped([LEFT[0], LEFT[1], LEFT[2], Math.max(1, LEFT[3] * d)], 0, 1, function () { put('ground/see-flood', LEFT, 1, [0, 0.5188, 0.5, 0.4625]); }); if (d > 0 && d < 1) F.poly([[LEFT[0], y], [LEFT[0] + LEFT[2], y]], C.sun, 7, { al: 1, glow: 16 }); }, function () { chart('after', LEFT, 1); });
          plate('מצלמה, 11.5.2024', LEFT[0] + 230, LEFT[1] + LEFT[3] - 34, 46, C.ink, F.io('c2.may-0.6', 'c2.radar-0.4', 0.4)); plate('מכ"ם, 11.5.2024', LEFT[0] + 210, LEFT[1] + LEFT[3] - 34, 46, GOLD, F.io('c2.radar+0.9', null, 0.4));
        });
        F.say('c2.may-0.9', 'c2.saw-0.5', ['לוויין עם', 'מצלמה מצוינת'], { y: 470, s: 82, cs: [C.dim, null] }); F.say('c2.saw-0.1', 'c2.radar-0.8', ['המצלמה:', 'רק עננים'], { y: 470, s: 100, cs: [C.dim, C.sun] }); F.say('c2.radar-0.4', 999, ['המכ"ם:', 'רואה הכול'], { y: 470, s: 100, cs: [GOLD, null] });
      } },
      { a: 'c3-0.4', draw: function () {
        var A = [984, 236, 840, 606], B = [96, 236, 840, 606], s = 840 / 480, P = [92, 78], q = F.io('c3.dark-1.2', null, 0.5), blue = F.io('c3.blue-0.8', null, 0.8), two = 1 - blue; F.space();
        alpha(two, function () {
          alpha(F.io('c3-0.2', null, 0.5), function () { chart('before', A, 1, [0, 0, 1, 1]); }); alpha(F.io('c3.after-0.7', null, 0.6), function () { chart('after', B, 1, [0, 0, 1, 1]); }); F.text('יום רגיל', A[0] + A[2] / 2, 930, { s: 66, w: 700, a: 'center', al: F.io('c3.before-0.6', null, 0.5) }); F.text('יום ההצפה', B[0] + B[2] / 2, 930, { s: 66, w: 700, a: 'center', c: C.ice, al: F.io('c3.after-0.4', null, 0.5) });
          [A, B].forEach(function (b, i) { ring([b[0] + P[0] * s, b[1] + P[1] * s], 92, q, i ? C.ice : C.sun, 8); }); plate('בהיר', A[0] + P[0] * s, A[1] + P[1] * s + 158, 54, C.sun, q); plate('כהה', B[0] + P[0] * s, B[1] + P[1] * s + 158, 54, C.ice, F.io('c3.dark-0.3', null, 0.4));
        });
        if (blue > 0) { chart('after', LEFT, blue); chart('fresh', LEFT, F.io('c3.blue-0.3', null, 1.0)); F.num('c3.km-1.6', 'c3.end+0.3', '146', ['קמ"ר של מים חדשים,', 'יותר מכל העיר פריז'], { y: 500, s: 230, us: 50, c: '#4db8ff' }); }
        F.rule('c3.end+0.6', 999, ['היה בהיר ונעשה כהה:', 'שם יש מים חדשים.'], { s: 96, cs: [C.sun, '#6cc6ff'] });
      } },
      { a: 'c4-0.4', draw: function () {
        var A = [984, 236, 840, 606], B = [96, 236, 840, 606], st = F.io('c4.street-1.6', null, 0.6), who = F.io('c4.person-0.8', null, 0.6), run = (1 - st), c = [351, 230], hw = 48, hh = hw * 606 / 840; F.space();
        alpha(run, function () {
          put('film/alegre.jpg', A, F.io('c4-0.3', null, 0.5), [0.713 - 0.12285, 0.323 - 0.111, 0.2457, 0.222]); alpha(F.io('c4.runway-0.9', null, 0.5), function () { chart('before', B, 1, [(c[0] - hw) / 480, (c[1] - hh) / 346, 2 * hw / 480, 2 * hh / 346]); }); F.text('מסלול המראה, בצבע', A[0] + A[2] / 2, 930, { s: 62, w: 700, a: 'center', al: F.io('c4-0.2', null, 0.5) }); F.text('במכ"ם: שחור, כמו מים', B[0] + B[2] / 2, 930, { s: 62, w: 700, a: 'center', c: C.sun, al: F.io('c4.runway-0.6', null, 0.5) });
        });
        alpha(st * (1 - who), function () { F.sim('t6-echo', { k: 'f76', w: 576, h: 324, st: { g: 1, w: '5.5', house: true, night: false }, crop: [0, 0, 424, 276], box: [96, 190, 1110, 722], a: 'c4.street-1.6' }); var y = 783; clipped([LEFT[0], y, LEFT[2], 912 - y], 0, 1, function () { X.fillStyle = '#1f5f96'; X.fillRect(LEFT[0], y, LEFT[2], 400); }); F.text('מים', LEFT[0] + 230, y + 74, { s: 54, w: 700, a: 'center', c: C.ice }); });
        F.say('c4.street-1.2', 'c4.person-1.0', ['רחוב מוצף', 'דווקא בוהק:', 'מים וקיר'], { y: 430, s: 84, cs: [C.ice, null, C.sun] });
        if (who > 0) { chart('fresh', LEFT, who); var p = [LEFT[0] + c[0] * 2.3125, LEFT[1] + (c[1] - 13) * 2.3125]; ring(p, 70, F.io('c4.person-0.2', null, 0.4), C.sun, 8); plate('מסלול, לא מים', p[0], p[1] + 142, 48, C.sun, F.io('c4.person+0.1', null, 0.4)); F.say('c4.person-0.6', 999, ['אדם בודק', 'את המפה', 'הסופית'], { y: 430, s: 92, cs: [C.sun] }); }
      } },

      /* four: the antenna that is built by flying */
      { a: 'd1-0.4', draw: function () { F.clip('dish76', { from: 1.5, speed: 1.1, z: 1.04 }); F.fill('#050914', 0.2); F.shade('r', 0.94); F.shade('t', 0.5); F.say('d1.open-0.9', 'd1.wider-1.6', ['נשארה', 'שאלה אחת'], { y: 480, s: 104, cs: [null, C.sun] }); F.say('d1.wider-1.2', 'd1.green-1.7', ['גל ארוך יותר:', 'פתח רחב יותר'], { y: 470, s: 80, cs: [GOLD, null] }); F.num('d1.green-1.2', 999, 'פי 100,000', ['ארוך מאור ירוק:', 'הגל של המכ"ם'], { y: 500, s: 120, us: 62, c: GOLD }); plate('אנטנה של לוויין מכ"ם נפתחת: 12 מטרים', 90, 916, 40, C.ink, F.io('d1', null, 0.6), 'left'); } },
      { a: 'd1.ten-2.8', draw: function () {
        var u = F.go('d1.ten-1.6', 'd1.ten+0.8'), y = LEFT[1] + 400, x0 = LEFT[0] + 105, x1 = x0 + 900 * u; F.space(); put('film/alegre.jpg', LEFT, 1, [0.2, 0.2, 0.5002, 0.4168]); clipped(LEFT, 20, 1, function () { X.fillStyle = 'rgba(4,8,20,.12)'; X.fillRect(LEFT[0], LEFT[1], LEFT[2], LEFT[3]); });
        F.poly([[x0, y], [x1, y]], GOLD, 20, { al: 1, glow: 22 }); [x0, x1].forEach(function (x) { F.poly([[x, y - 34], [x, y + 34]], GOLD, 8, { al: u > 0 ? 1 : 0 }); }); plate('פורטו אלגרה מהחלל', LEFT[0] + 40, LEFT[1] + LEFT[3] - 32, 40, C.ink, F.io('d1.ten-2.4', null, 0.5), 'left'); F.num('d1.ten-1.8', 999, '10', ['קילומטרים:', 'האנטנה שצריך', 'לפרטים של 5 מטרים'], { y: 480, s: 230, us: 52, c: GOLD });
      } },
      { a: 'd2-0.4', draw: function () {
        var go = F.lin('d2-0.4', 'd2.join-0.6'), join = F.io('d2.join-0.4', null, 0.9), n = 15, G = [960, 900], i, p, q; function at(k) { return [230 + 1460 * k, 330 - 60 * (1 - Math.pow(2 * k - 1, 2)) + 60]; }
        F.photo('film/night-north.jpg', { z: [1.1, 1.16], x: 0.5, y: 0.7, dim: 0.62 }); F.shade('b', 0.75); q = at(go * 0.98);
        for (i = 0; i < n; i++) { p = at((i + 0.5) / n); var on = F.clamp((go * 0.98 - (i + 0.5) / n) * 30) * F.io('d2.pulses-1.4', null, 0.4); if (on > 0) { F.poly([p, G], GOLD, 3, { al: (0.35 + 0.4 * join) * on }); F.dot(p[0], p[1], 13, GOLD, { al: on, glow: 18 }); } }
        if (join > 0) { var pts = []; for (i = 0; i <= 40; i++) pts.push(at(i / 40)); F.poly(pts, GOLD, 30, { al: join, glow: 26 }); } F.dot(G[0], G[1], 11, '#ffffff', { glow: 16 }); alpha(1 - join, function () { if (F.t > F.at('d2.pulses-1.4')) pulses(q, G, GOLD, 0.9, false, { n: 3, w: 0.08, lw: 7, v: 0.6 }); craft(q[0], q[1] - 6, 60, 1); });
        ['הטיסה עצמה', 'בונה אנטנה'].forEach(function (l, i) { F.text(l, 380, 780 + 88 * i, { s: 70, w: 700, a: 'center', c: i ? GOLD : C.ink, al: F.io('d2.along-1.6', 'd2.join-0.8', 0.5) }); }); plate('מקום אחד על הקרקע', 1200, 870, 46, C.ink, F.io('d2.along-0.8', 'd2.pulses+0.2', 0.5)); plate('כל הד נשמר', 1240, 870, 52, C.mint, F.io('d2.pulses+0.7', 'd2.join-0.8', 0.5)); plate('אנטנה ענקית אחת', 960, 250, 62, GOLD, F.io('d2.join-0.1', 'd2.name-1.0', 0.5));
        if (F.t > F.at('d2.name-1.1')) F.fill('#050914', 0.72 * F.io('d2.name-1.0', null, 0.6)); F.term('d2.name-0.7', 999, 'מכ"ם מפתח סינתטי', ['אנטנה קטנה שטסה', 'עובדת כמו אנטנה ענקית'], { y: 450, s: 130, ss: 60, side: 'c' });
      } },
      { a: 'd3-0.4', draw: function () {
        var B = [96, 300, 1050, 630], n = F.key([['d3-0.4', { l: Math.log(40) }], ['d3.apart-2.6', { l: Math.log(40) }], ['d3.apart+0.3', { l: Math.log(1000) }], ['d3.six-3.4', { l: Math.log(1000) }], ['d3.six-0.4', { l: Math.log(3766) }]]).l, m = Math.exp(n), rad = F.io('d3.blur-0.9', null, 0.7), full = 1010 / 3766; F.space(); n = m;
        put('film/two-boats.jpg', B, 1, [0, 0.05, 1, 0.9]); if (rad > 0) alpha(rad, function () { clipped(B, 20, 1, function () { X.imageSmoothingQuality = 'high'; X.drawImage(echoes(n), 0, 8, 240, 144, B[0], B[1], B[2], B[3]); }); });
        var k = 1050 / 240, x = B[0] + B[2] / 2, sh = F.io('d3.ships-0.2', 'd3.blur-1.0', 0.5); F.poly([[x - 12 * k, B[1] + 430], [x + 12 * k, B[1] + 430]], '#ffffff', 5, { al: sh }); plate('24 מטרים', x, B[1] + 512, 50, C.ink, sh);
        alpha(rad, function () { F.poly([[x - full * 1883, 236], [x + full * 1883, 236]], 'rgba(255,255,255,.35)', 4, { al: 1 }); F.poly([[x - n * full / 2, 236], [x + n * full / 2, 236]], GOLD, 18, { al: 1, glow: 16 }); });
        F.say('d3-0.1', 'd3.blur-1.2', ['שתי ספינות', 'קטנות'], { y: 480, s: 88 }); F.say('d3.blur-0.8', 'd3.apart-1.2', ['מנקודה אחת:', 'כתם אחד'], { y: 480, s: 84, cs: [GOLD, null] }); F.say('d3.apart-0.8', 'd3.six-2.7', ['אחרי קילומטר:', 'מתחילות להיפרד'], { y: 480, s: 72, cs: [GOLD, null] }); F.say('d3.six-2.3', 'd3.end+1.0', ['אחרי 4 ק"מ:', 'פרטים של', '6 מטרים'], { y: 430, s: 84, cs: [GOLD, null, C.sun] });
        F.rule('d3.end+1.3', 999, ['לא בונים אנטנה ענקית.', 'טסים לאורכה.'], { s: 100, cs: [C.dim, C.sun] });
      } },
      { a: 'd4-0.4', draw: function () {
        var u = F.io('d4-0.2', 'd4.color-1.3', 0.5); F.space(); alpha(u, function () {
          craft(600, 400, 44, F.io('d4.none+0.2', null, 0.6)); mine(1500, 400, 44, 1); F.text('הלוויין שלנו', 1500, 690, { s: 62, w: 700, a: 'center' }); F.text('Sentinel-1', 600, 690, { s: 62, w: 700, a: 'center', c: GOLD, al: F.io('d4.none+0.4', null, 0.5) });
          var a = F.io('d4.five-1.0', null, 0.5), b = F.io('d4.power-1.0', null, 0.5); F.text('437 ק"ג', 1500, 800, { s: 70, w: 700, a: 'center', al: a }); F.text('2,300 ק"ג', 600, 800, { s: 70, w: 700, a: 'center', c: GOLD, al: a }); F.text('487 ואט', 1500, 900, { s: 70, w: 700, a: 'center', al: b }); F.text('5,900 ואט', 600, 900, { s: 70, w: 700, a: 'center', c: GOLD, al: b });
        });
        var c = F.io('d4.color-1.2', null, 0.7); if (c > 0) { alpha(c, function () { F.photo('ground/farm-1km', { z: [1.1, 1.18], x: 0.2, y: 0.5, move: [0, 0] }); F.shade('r', 0.8); }); F.say('d4.color-0.8', 999, ['הלקוח שלנו', 'צריך צבע'], { y: 480, s: 104, cs: [null, C.mint] }); }
      } },

      { a: 'r1-0.4', draw: function () { F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.2', null, 0.5), y: 480, lit: F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3, names: [['מה שחם', 'מאיר לבד'], ['מכ"ם מביא', 'גל משלו'], ['היה בהיר, ונעשה', 'כהה: מים חדשים'], ['הטיסה בונה', 'אנטנה ענקית']] }, parts); } },
      { a: 'r2-0.4', draw: function () { F.space(); F.title('r2-0.2', 'r2.sim-0.2', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t6-fire', { a: 'r2.sim-0.1', st: function (t) { return { x: F.lerp(0.98, 0.35, F.eo(F.clamp((t - F.at('r2.sim+0.2')) / 2.6))) }; }, crop: [0, 0, 316, 324], box: [560, 100, 790, 810], al: F.io('r2.sim', 'r2.guess-0.7', 0.6, 0.5) });
        var g = F.io('r2.guess-0.4', null, 0.6), Q = [330, 180, 360, 360]; alpha(g, function () { put('ground/farm-1km', Q, 1, [0.56, 0.3, 0.0213, 0.032], 0); X.fillStyle = 'rgba(8,14,34,.72)'; X.fillRect(Q[0], Q[1], Q[2], Q[3]); X.lineWidth = 6; X.strokeStyle = '#ffffff'; X.strokeRect(Q[0], Q[1], Q[2], Q[3]); var f = 0.8 + 0.2 * Math.sin(F.t * 9) * Math.sin(F.t * 6.1), r = X.createRadialGradient(510, 372, 6, 510, 372, 150); r.addColorStop(0, 'rgba(255,196,96,' + 0.8 * f + ')'); r.addColorStop(1, 'rgba(255,90,20,0)'); X.fillStyle = r; X.fillRect(Q[0], Q[1], Q[2], Q[3]); F.text('?', 510, 430, { s: 190, w: 800, a: 'center' }); F.text('20 מטרים', 510, 610, { s: 54, w: 700, a: 'center', c: C.dim }); }); F.text('פיקסל אחד:', 1660, 270, { s: 84, w: 700, c: C.dim, al: g }); F.text('כמה ממנו צריך לבעור', 1660, 400, { s: 84, w: 700, al: F.io('r2.double-2.6', null, 0.6) }); F.text('כדי להכפיל את האור?', 1660, 510, { s: 84, w: 700, al: F.io('r2.double-1.4', null, 0.6) }); [['r2.double+0.9', 'שליש מ"ר', 1480], ['r2.double+2.2', '10 מ"ר', 960], ['r2.double+3.0', '100 מ"ר', 440]].forEach(function (q) { F.text(q[1], q[2], 800, { s: 112, w: 800, a: 'center', c: C.sun, al: F.io(q[0], null, 0.5) }); });
      } }
    ];
  }
});
