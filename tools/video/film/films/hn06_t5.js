/* Chapter 6, topic 5: Svalbard. The night picture of the whole Earth came down, trip after trip, on one frozen mountain near the pole. The orbit stands still and the Earth turns inside it: only the poles are not carried away. */
FILM({
  name: 'למה תמונות של כל העולם יורדות על הר קפוא?',
  about: 'לוויין אחד צילם את כל האורות של כדור הארץ, ב-312 הקפות, והתמונות ירדו על הר קפוא בסבאלברד. בדרך לתשובה: למה צלחת ליד הבית שומעת לוויין קוטבי רק 30 דקות ביום, מה נשאר במקום כשכדור הארץ מסתובב, למה המעבר הטוב ביותר הוא הקשה ביותר, ומה צליל שיורד מספר על המסלול.',
  sources: ['NASA Earth Observatory: Black Marble, 2012', 'eoPortal: Suomi NPP', 'ESA: Svalbard Satellite Station', 'Visit Svalbard: The Polar Night', 'W. H. Guier, G. C. Weiffenbach: Genesis of Satellite Navigation, Johns Hopkins APL Technical Digest 18, 1997'],
  rate: '-7%',
  clips: {
    peaks: { url: 'https://images-assets.nasa.gov/video/GSFC_20170517_Zigzag_m12608_East/GSFC_20170517_Zigzag_m12608_East~orig.mp4', a: 34.6, d: 10.6, credit: 'NASA/Goddard, Operation IceBridge, 2017' },
    sunrise: { url: 'https://images-assets.nasa.gov/video/jsc2022m000172_Earth_in_4K_Expedition_65_Edition/jsc2022m000172_Earth_in_4K_Expedition_65_Edition~large.mp4', a: 2668, d: 14, credit: 'NASA' }
  },
  music: [[0, 'wonder'], ['o2-0.4', 'walk'], ['o3-0.2', 'dark'], ['o4-0.4', 'wonder'], ['o5-0.4', 'dark'], ['q1-0.4', 'title'], ['a1-0.4', 'walk'], ['a3-0.4', 'dark'], ['b1-0.4', 'float'], ['b3-0.4', 'wonder'], ['b4-0.4', 'walk'], ['c1-0.4', 'drive'], ['c2.half-0.6', 'tense'], ['c3-0.4', 'walk'], ['d1-0.4', 'quiet'], ['d2-0.4', 'wonder'], ['e1-0.4', 'float'], ['e2-0.4', 'walk'], ['f1-0.4', 'dark'], ['f2-0.4', 'title'], ['t1-0.4', 'calm'], ['t4-0.4', 'end']],
  fx: [['whoosh', 0.4, 3], ['whoosh', 'o2.strip-0.4', 1.6], ['tick', 'o2.trips'], ['whoosh', 'y1-0.2', 1], ['tick', 'y1+0.1'], ['whoosh', 'y2-0.2', 1], ['tick', 'y2+0.1'], ['thud', 'y3+0.1'], ['whoosh', 'o4-0.1', 1.8], ['wind', 'o4-0.6', 'o5-0.2', 1], ['tick', 'o4.km-0.2'], ['wind', 'o5-0.4', 'a1-0.4', 0.6], ['tick', 'o5.dark'], ['thud', 'o5.dishes'], ['thud', 'q1.frozen'],
    ['tick', 'a1.home'], ['tick', 'a1.engineers'], ['tick', 'a1.road'], ['tick', 'a1.weather'], ['whoosh', 'a2-0.2', 1.4], ['tick', 'a2.four'], ['thud', 'a2.thirty'], ['tick', 'a3.gap'], ['thud', 'a3.need'], ['whoosh', 'b1-0.2', 1.8], ['tick', 'b2.town'], ['thud', 'b2.carried'], ['whoosh', 'b3-0.2', 2.2], ['bell', 'b3.poles'], ['tick', 'b4.twelve'], ['tick', 'b4.second'], ['bell', 'b4.enough'],
    ['tick', 'c1.beam'], ['whoosh', 'c1.moon-0.6', 1.2], ['tick', 'c2.best'], ['whoosh', 'c2.half-0.4', 1.2], ['hum', 'c2.half-0.3', 'c2.half+3.4', 1, 70, 260], ['thud', 'c2.lost'], ['hum', 'c3.tilt-0.3', 'c3.tilt+2.4', 0.8, 60, 120], ['bell', 'c3.way'], ['pass', 'd1.end+0.5', 'd1.end+5.6', 1], ['tick', 'd2.sputnik'], ['tick', 'd2.curve'], ['bell', 'd2.orbit'],
    ['whoosh', 'e1-0.2', 1.6], ['tick', 'e1.three'], ['thud', 'e1.half'], ['whoosh', 'e2-0.2', 1.6], ['bell', 'e2.ground'], ['wind', 'f1-0.6', 'f2-0.4', 0.7], ['hum', 'f1.turning-0.4', 'f1.end+0.6', 0.5, 60, 90], ['whoosh', 'f2-0.2', 1.8], ['thud', 'f2.stays'], ['tick', 't1.poles'], ['tick', 't2.over'], ['tick', 't3.fall'], ['whoosh', 't4-0.3', 1.6]],
  rows: [
    ['o1', 'This is the Earth at night. The |lights| lights are our cities, our towns, our roads.',
      'זה כדור הארץ בלילה. האורות הם הערים, העיירות והכבישים שלנו.', 1.1],
    ['o2', 'One satellite photographed all of it, |strip| strip after strip, in |trips| three hundred and twelve trips around the world.',
      'לוויין אחד צילם את כל זה, רצועה אחרי רצועה, ב-312 הקפות סביב העולם.', 1.8],
    ['o3', 'And from every trip, the pictures came down to |same| the same place.',
      'ומכל הקפה, התמונות ירדו לאותו מקום.', 0.9],
    ['y1', 'Not to New York.', 'לא לניו יורק.', 1.1],
    ['y2', 'Not to Tokyo.', 'לא לטוקיו.', 1.1],
    ['y3', 'To here.', 'לכאן.', 1.7],
    ['o4', 'A frozen mountain in |svalbard| Svalbard, about |km| thirteen hundred kilometres from the North Pole.',
      'הר קפוא בסבאלברד, כ-1,300 קילומטר מהקוטב הצפוני.', 1.7],
    ['o5', 'In winter, the Sun does not rise here for almost |dark| four months. And in that long night stand more than |dishes| a hundred dishes, listening.',
      'בחורף השמש לא זורחת כאן כמעט ארבעה חודשים. ובלילה הארוך הזה עומדות יותר ממאה צלחות, ומקשיבות.', 1.8],
    ['q1', 'So why do pictures of the whole world come down on a |frozen| frozen mountain?',
      'אז למה תמונות של כל העולם יורדות על הר קפוא?', 2.6],
    ['a1', 'The natural place for a dish is close to |home| home. Near the |engineers| engineers, near the |road| road, in good |weather| weather.',
      'המקום הטבעי לצלחת הוא קרוב לבית. ליד המהנדסים, ליד הכביש, במזג אוויר נוח.', 1.3],
    ['a2', 'Our satellite goes around the Earth more than |orbits| fourteen times a day. But over a dish at home it passes only |four| four times. |thirty| Thirty minutes in all.',
      'הלוויין שלנו מקיף את כדור הארץ יותר מ-14 פעמים ביום. אבל מעל צלחת ליד הבית הוא עובר רק ארבע פעמים. 30 דקות בסך הכול.', 1.5],
    ['a3', 'Then come |gap| more than ten hours of silence. And to send down all its pictures, it needs |need| a hundred and forty minutes a day.',
      'אחר כך באות יותר מעשר שעות של שקט. וכדי להוריד את כל התמונות שלו, הוא צריך 140 דקות ביום.', 1.8],
    ['b1', 'Look at it from outside. The path of the satellite |ring| stands still, like a hoop. And inside the hoop, the |turns| Earth turns.',
      'נביט על זה מבחוץ. המסלול של הלוויין עומד במקום, כמו חישוק. ובתוך החישוק, כדור הארץ מסתובב.', 1.6],
    ['b2', 'A |town| town stands under the hoop, and the satellite passes over it. By the time it comes around again, the Earth has |carried| carried the town away.',
      'עיר עומדת מתחת לחישוק, והלוויין עובר מעליה. עד שהוא חוזר, כדור הארץ כבר נשא את העיר הלאה.', 1.9],
    ['b3', 'Only |two| two places are never carried away: the |poles| poles. The Earth turns around them. And the satellite passes close to both, on |every| every single trip.',
      'רק שני מקומות לא נישאים הלאה: הקטבים. כדור הארץ מסתובב סביבם, והלוויין עובר ליד שניהם, בכל הקפה והקפה.', 1.9],
    ['b4', 'So from Svalbard, our satellite is seen |twelve| twelve times a day, for |ninety| ninety-seven minutes. With a |second| second dish, in Antarctica, for a hundred and |total| seventy-two. And that is |enough| enough.',
      'לכן מסבאלברד רואים את הלוויין שלנו 12 פעמים ביום, במשך 97 דקות. עם צלחת שנייה, באנטארקטיקה: 172 דקות. וזה מספיק.', 1.8],
    ['c1', 'Every one of those minutes is hard work. The dish must |follow| follow the satellite across the sky, and its |beam| beam is only half a degree wide. That is the width of the full |moon| Moon.',
      'כל דקה כזאת היא עבודה קשה. הצלחת חייבת לעקוב אחרי הלוויין בשמיים, והאלומה שלה ברוחב חצי מעלה בלבד. זה הרוחב של הירח המלא.', 1.6],
    ['c2', 'The |best| best pass also looks like the easiest: straight overhead. But there, at the top, the dish must swing |half| half a turn, almost at once. It needs almost |eighteen| eighteen degrees a second. The motor gives five. For twenty-six seconds, the link is |lost| lost.',
      'המעבר הטוב ביותר נראה גם הקל ביותר: בדיוק מעל הראש. אבל שם, בשיא, הצלחת צריכה להסתובב חצי סיבוב, כמעט בבת אחת. דרושות כמעט 18 מעלות בשנייה. המנוע נותן 5. ל-26 שניות, הקשר אובד.', 1.8],
    ['c3', 'So before the pass begins, the whole tower is |tilt| tilted seven degrees to the side. And the dish holds the satellite all the |way| way.',
      'לכן, לפני שהמעבר מתחיל, מטים את כל המגדל 7 מעלות הצידה. והצלחת מחזיקה בלוויין לאורך כל הדרך.', 1.7],
    ['d1', 'There is also the |tone| tone. A satellite that comes |closer| closer squeezes its waves together, and the tone is higher. As it flies |away| away, the waves spread out, and the tone falls. Listen.',
      'ויש גם הצליל. לוויין שמתקרב דוחס את הגלים שלו, והצליל גבוה יותר. כשהוא מתרחק, הגלים מתרווחים והצליל יורד. הקשיבו.', 6.2],
    ['d2', 'In nineteen fifty-seven, two young physicists listened like this to |sputnik| Sputnik, the first satellite. From that falling |curve| curve alone, they worked out its whole |orbit| orbit.',
      'בשנת 1957 שני פיזיקאים צעירים האזינו כך ל-Sputnik, הלוויין הראשון. רק מהעקומה היורדת הזאת, הם חישבו את כל המסלול שלו.', 2],
    ['e1', 'There is another way to listen: from far |above| above. |three| Three relay satellites over the equator see ours almost all day long. But they are so far away that only |half| half of the pictures can come down.',
      'יש עוד דרך להקשיב: מלמעלה, מרחוק. שלושה לווייני ממסר מעל קו המשווה רואים את הלוויין שלנו כמעט כל היום. אבל הם כל כך רחוקים, שרק חצי מהתמונות מצליחות לרדת.', 1.6],
    ['e2', 'So our satellite speaks to the |ground| ground: one dish near each pole.',
      'לכן הלוויין שלנו מדבר עם הקרקע: צלחת אחת ליד כל קוטב.', 1.8],
    ['f1', 'And now, back to the mountain. |fourteen| Fourteen times a day, the satellite that photographed our lights flies past the pole. And each time, in the dark, a dish is already |turning| turning toward it.',
      'ועכשיו בחזרה להר. 14 פעמים ביום, הלוויין שצילם את האורות שלנו חולף ליד הקוטב. ובכל פעם, בחושך, צלחת אחת כבר פונה אליו.', 1.6],
    ['f2', 'The whole world is carried around. The pole |stays| stays.',
      'כל העולם נישא סביב. הקוטב נשאר.', 2.2],
    ['t1', 'Take three things with you. A satellite that flies over the |poles| poles passes them on every trip, so that is where its dishes stand.',
      'שלושה דברים לקחת. לוויין שטס מעל הקטבים חולף לידם בכל הקפה, ולכן שם עומדות הצלחות שלו.', 1.2],
    ['t2', 'The hardest moment for a dish is when the satellite is right |over| overhead.',
      'הרגע הקשה ביותר לצלחת הוא כשהלוויין בדיוק מעליה.', 1.2],
    ['t3', 'And a |fall| falling tone tells how a satellite moves.',
      'וצליל שיורד מספר איך הלוויין נע.', 1.6],
    ['t4', 'Now it is your turn. Here is the Earth, and one dish, on the equator. |move| Move it toward the pole, and see where the minutes are enough.',
      'עכשיו תורכם. הנה כדור הארץ, וצלחת אחת, על קו המשווה. הזיזו אותה לכיוון הקוטב, וראו איפה הדקות מספיקות.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, SVAL = [15.4, 78.2], ANT = [2.5, -72], TOWN = [20, 32];
    function mix(a, b, u) { return a + (b - a) * u; }

    /* the night picture as it was made: a strip of the disc for every trip. n: trips so far; at: [x, y, r] of the disc; base: how much is seen of what was not photographed yet */
    var STRIP = 180 / 8, TILT = 0.16;
    function edge(R, q, y) { return R * 1.03 * Math.sin((90 - q * STRIP) * D) * Math.sqrt(Math.max(0, 1 - y * y / (R * R * 1.0609))); }
    function strips(n, at, base) {
      var im = F.img('film/night-earth.jpg'), R = at[2], k = R / 877, w = 1800 * k, x0 = at[0] - 902 * k, y0 = at[1] - 900 * k, i, j; if (!im) return; X.save(); X.imageSmoothingQuality = 'high';
      X.save(); X.globalAlpha *= base == null ? 0.14 : base; X.drawImage(im, x0, y0, w, w); X.restore();
      if (n >= 8) X.drawImage(im, x0, y0, w, w); else for (i = 0; i < Math.ceil(n); i++) {
        var d = Math.min(1, n - i), y1 = R * 1.03 * (2 * d - 1), pts = [], y; for (j = 0; j <= 30; j++) { y = -R * 1.03 + (y1 + R * 1.03) * j / 30; pts.push([edge(R, i, y), y]); } for (j = 30; j >= 0; j--) { y = -R * 1.03 + (y1 + R * 1.03) * j / 30; pts.push([edge(R, i + 1, y), y]); }
        X.save(); X.translate(at[0], at[1]); X.rotate(TILT); X.beginPath(); pts.forEach(function (p, q) { X[q ? 'lineTo' : 'moveTo'](p[0], p[1]); }); X.closePath(); X.clip(); X.rotate(-TILT); X.translate(-at[0], -at[1]); X.drawImage(im, x0, y0, w, w); X.restore();
        if (d < 1) { X.save(); X.translate(at[0], at[1]); X.rotate(TILT); F.poly([[edge(R, i, y1), y1], [edge(R, i + 1, y1), y1]], C.sun, 4, { glow: 26, al: 0.9 }); F.dot((edge(R, i, y1) + edge(R, i + 1, y1)) / 2, y1 - 30, 11, C.sun, { glow: 40 }); X.restore(); }
      }
      X.restore();
    }
    /* the ways of the satellite over that disc: they all meet near its top. u: 0..1 how many are drawn */
    function ways(at, u, al) { var i, j; X.save(); X.translate(at[0], at[1]); X.rotate(TILT); for (i = 0; i < 8; i++) { var v = F.clamp(u * 8 - i), pts = [], R = at[2]; if (v <= 0) continue; for (j = 0; j <= 40; j++) { var y = R * 1.03 * (1 - 2 * (1 - v) - 2 * v * j / 40); pts.push([edge(R, i + 0.5, y), y]); } F.poly(pts, C.sun, 3, { al: al, glow: 14 }); } X.restore(); }

    /* the orbit as a hoop that stands still, and the Earth that turns inside it. U: degrees the satellite has flown since it crossed the equator over longitude o.w; o.places: [[lon, lat, colour, name], ...] */
    function hoop(U, o) {
      F.scene3(function (c) {
        var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: 768, h: 432, yaw: -38, pitch: 18, dist: 4.5, fov: 34, at: [0, 0, 0], upz: 1 }, o.cam)), w = o.w || 0, q = S.turn([0, 0, 1], 24.65 * U / 360), ring = [], tail = [], u, i = 98.2 * D, back = 'rgba(255,255,255,0.26)';
        function on(u) { var a = u * D, x = Math.cos(a), y = Math.sin(a) * Math.cos(i), k = w * D; return S.scale([x * Math.cos(k) - y * Math.sin(k), x * Math.sin(k) + y * Math.cos(k), Math.sin(a) * Math.sin(i)], 1.11); }
        S.stars(c, cam, { a: 0.6 }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, q)], sun: S.ll(o.sun == null ? w + 158 : o.sun, 8), shadow: 0, amb: o.amb == null ? 0.26 : o.amb }); if (o.before) o.before(c, cam, q);
        for (u = 0; u <= 360; u += 3) ring.push(on(u)); c.save(); c.shadowColor = 'rgba(255,255,255,.8)'; c.shadowBlur = 14; N.line(c, cam, ring, 'rgba(255,255,255,' + 0.9 * (o.ring == null ? 1 : o.ring) + ')', 2.6, null, back); c.restore();
        var sat = on(U), b = cam.at(sat), seen = N.seen(cam, sat);
        (o.places || []).forEach(function (p) {
          var al = p[4] == null ? 1 : p[4]; if (al <= 0) return; var at = S.apply(q, S.ll(p[0], p[1])), circ = N.circle(p[0], p[1], N.arc(10)).map(function (v) { return S.apply(q, v); }), hot = S.dot(S.unit(sat), at) > Math.cos(N.arc(10) * D), z = cam.at(at); c.save(); c.globalAlpha *= al;
          N.line(c, cam, circ, hot ? p[2] : 'rgba(255,255,255,0.6)', hot ? 3 : 1.6); if (z && N.seen(cam, at)) { if (hot && b && seen) { c.save(); c.setLineDash([6, 5]); c.strokeStyle = p[2]; c.lineWidth = 2.4; c.beginPath(); c.moveTo(z[0], z[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); } c.fillStyle = '#fff'; c.beginPath(); c.arc(z[0], z[1], 4.4, 0, 7); c.fill(); } c.restore();
        });
        for (u = 0; u <= 44; u += 2) tail.push(on(U - u)); N.line(c, cam, tail, C.sun, 3.4, null, 'rgba(255,211,107,0.35)');
        if (b && seen) { c.fillStyle = 'rgba(255,211,107,.3)'; c.beginPath(); c.arc(b[0], b[1], 12, 0, 7); c.fill(); c.fillStyle = C.sun; c.beginPath(); c.arc(b[0], b[1], 6, 0, 7); c.fill(); } if (o.over) o.over(c, cam, q);
      });
    }

    /* northern lights: thin upright strokes on a small canvas, enlarged softly */
    var AU = document.createElement('canvas'); AU.width = 480; AU.height = 270;
    function aurora(t, al, dy) {
      var g = AU.getContext('2d'), i; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 480, 270); g.globalCompositeOperation = 'lighter';
      [[0.5, 1, '96,255,176'], [0.32, 0.6, '90,236,214']].forEach(function (b, k) { for (i = 0; i < 260; i++) {
        var u = i / 259, x = u * 520 - 20 + 16 * Math.sin(u * 9 + t * 0.21 + k * 2), foot = 270 * (b[0] + 0.075 * Math.sin(u * 5.1 + t * 0.13 + k) + 0.03 * Math.sin(u * 12.7 - t * 0.19)), h = 270 * (0.34 + 0.12 * Math.sin(u * 8.3 - t * 0.1 + k)), lit = b[1] * Math.pow(0.5 + 0.5 * Math.sin(u * 7.3 + t * 0.16 + k * 1.7), 1.3) * (0.74 + 0.26 * Math.sin(u * 83 + t * 0.7) * Math.sin(u * 31 - t * 0.4)), gr = g.createLinearGradient(0, foot, 0, foot - h);
        gr.addColorStop(0, 'rgba(' + b[2] + ',0)'); gr.addColorStop(0.08, 'rgba(' + b[2] + ',' + 0.62 * lit + ')'); gr.addColorStop(0.42, 'rgba(70,190,150,' + 0.24 * lit + ')'); gr.addColorStop(1, 'rgba(150,80,220,0)'); g.fillStyle = gr; g.fillRect(x, foot - h, 3.4, h);
      } });
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); var W = X.canvas.width, H = X.canvas.height; X.globalAlpha *= al == null ? 1 : al; X.globalCompositeOperation = 'lighter'; X.imageSmoothingQuality = 'high'; X.drawImage(AU, 0, (dy || 0) * H, W, H); X.restore();
    }
    /* the mountain in the polar night: white domes on the snow, and one of them open, with its dish. o: { cam, az, el: where that dish looks, open: 0..1, pan, sat: a light in the sky, over } */
    var DOMES = [[7, 6.4, 1.5], [11, -5.6, 1.9], [17, 2.6, 1.5], [20, 11, 2], [24, -10, 1.6], [29, 3, 1.9], [34, 13, 1.5], [38, -5, 1.7], [44, 7, 1.6], [50, -15, 1.9], [4, 12.5, 1.2], [58, 1, 1.8], [62, 19, 1.7], [3, -10.5, 1.3]], ROCKS = [[46, 0.8, '#4a6490', '#15233e', 3], [26, 1.7, '#6c8ab4', '#1c2f50', 8]];
    function polar(o) {
      F.scene3(function (c) {
        var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: 768, h: 432, yaw: 180, pitch: 4, dist: 15, fov: 42, at: [0, 0, 2.8], upz: 1, shift: [0, 0.17] }, o.cam)), hz = cam.at([5e4, 0, 0]), y = hz ? hz[1] : 300, i, k, g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#040817'); g.addColorStop(0.7, '#0a1930'); g.addColorStop(1, '#17304d'); c.fillStyle = g; c.fillRect(0, 0, 768, 432); S.stars(c, cam, { a: 1 }); aurora(F.t, o.aur == null ? 1 : o.aur, y / 432 - 0.66);
        ROCKS.forEach(function (m) { var gm = c.createLinearGradient(0, y - m[0], 0, y + 4); gm.addColorStop(0, m[2]); gm.addColorStop(1, m[3]); c.fillStyle = gm; c.beginPath(); c.moveTo(0, y + 4); for (i = 0; i <= 256; i++) { var u = i / 256 * 6.5 * m[1] + (o.pan || 0) * m[1] + m[4], r = 0, a = 1; for (k = 0; k < 5; k++) { r += a * (1 - Math.abs(Math.sin(u * Math.pow(1.93, k) * 0.7 + m[4] * (k + 1)))); a *= 0.5; } c.lineTo(i * 3, y - m[0] * (0.05 + 0.6 * r)); } c.lineTo(768, y + 4); c.closePath(); c.fill(); });
        var it = [N.land(900, '#3a4c70')], dome = { c: '#a9b9d6', r: 0.75 }, open = o.open || 0; function add(m, p, s, x) { it.push(Object.assign({ m: m, M: S.mat(p, null, s), sz: [1, 1, 1] }, x)); }
        DOMES.forEach(function (d) { add('ball', [d[0], d[1], d[2] * 0.8], d[2], dome); add('rod', [d[0], d[1], 0.2], [d[2] * 0.72, d[2] * 0.72, 0.6], { c: '#46536d', r: 0.8 }); });
        add('rod', [0, 0, 0.2], [2.1, 2.1, 0.5], { c: '#46536d', r: 0.8 }); if (open > 0) it = it.concat(N.station(o.az || 0, o.el == null ? 40 : o.el, 1.55, { at: [0, 0, 0.35], c: '#cfdcf2' })); if (open < 1) add('ball', [0, 0, 2.05], 2.6, open > 0 ? Object.assign({ a: 1 - open, noShadow: true }, dome) : dome); if (open > 0) add('ball', [0, 0, 2.05], 2.6, { c: '#bcd6ff', r: 0.2, k: 6, a: 0.14 * open, noShadow: true });
        S.draw(c, { cam: cam, items: it, sun: [-0.35, 0.5, 0.62], shine: 0.1, amb: 0.34 }); if (o.over) o.over(c, cam);
      });
    }
    /* where the satellite stands in the sky of that dish: s seconds from the top of a pass */
    function look(s) { var q = N.pass(52, s); return { az: q.az, el: q.el, p: S.scale(q.p, 60) }; }
    function ring(x, y, r, a, b, col) { var p = F.io(a, b, 0.6, 0.4); if (p > 0) F.poly(Array.from({ length: 49 }, function (_, i) { return [x + r * (2 - p) * Math.cos(i * 7.5 * D), y + r * (2 - p) * Math.sin(i * 7.5 * D)]; }), col || '#fff', 5, { al: p, glow: 24 }); }

    var DISC = [680, 500, 440], TRIPS = [['o2-0.3', 0], ['o2.strip+0.6', 1], ['o2.strip+1.5', 2], ['o2.trips+0.2', 3.4], ['o2.trips+2', 8]], TW = [['b1-0.4', -52], ['b1.end+1', 330], ['b2.town-0.3', 372], ['b2.town+2.6', 420], ['b2.carried+0.8', 760], ['b2.end+1.8', 810]];
    var C1 = [['c1-0.4', { max: 60, ax: 'two', at: -70 }], ['c1.end+1.4', { max: 60, ax: 'two', at: 60 }]], C2 = [['c2-0.4', { max: 88, ax: 'two', at: -58 }], ['c2.half', { max: 88, ax: 'two', at: -3 }], ['c2.half+3.4', { max: 88, ax: 'two', at: 4 }], ['c2.lost+0.4', { max: 88, ax: 'two', at: 19 }], ['c2.end+1.5', { max: 88, ax: 'two', at: 32 }]], C3 = [['c3-0.4', { max: 88, ax: 'three', at: -50 }], ['c3.tilt+1', { max: 88, ax: 'three', at: -24 }], ['c3.way+1', { max: 88, ax: 'three', at: 30 }], ['c3.end+1.6', { max: 88, ax: 'three', at: 44 }]];
    var D1 = [['d1-0.4', { max: 60, at: -290 }], ['d1.closer', { max: 60, at: -230 }], ['d1.away-0.6', { max: 60, at: -60 }], ['d1.away+1.2', { max: 60, at: 60 }], ['d1.end-0.2', { max: 60, at: 240 }], ['d1.end+0.4', { max: 60, at: -300 }], ['d1.end+5.6', { max: 60, at: 300 }]], E1 = [['e1-0.4', { way: 'geo', t: 2 }], ['e1.end+1.4', { way: 'geo', t: 5.6 }]], T4 = [['t4-0.4', { lat: 0 }], ['t4.move', { lat: 0 }], ['t4.end+0.6', { lat: 76 }], ['t4.end+1.2', { lat: 78 }]];
    return [
      { a: 0, draw: function () { F.fill('#000'); var u = F.go(0, 'o2'); strips(8, [mix(900, DISC[0], u), mix(560, DISC[1], u), mix(640, DISC[2], u)]); F.say('o1.lights-0.1', 'o2-0.3', ['הערים', 'העיירות', 'הכבישים שלנו'], { y: 400, s: 82 }); } },
      { a: 'o2-0.3', fi: 0.8, draw: function () { F.fill('#000'); strips(F.key(TRIPS), DISC); F.say('o2.strip-0.1', 'o2.trips-0.3', ['רצועה', 'אחרי רצועה'], { y: 460, s: 82 }); F.num('o2.trips', 'o3-0.3', function () { return String(Math.round(312 * F.go('o2.trips-0.1', 'o2.trips+1.7'))); }, 'הקפות סביב העולם', { y: 520, s: 230 }); } },
      { a: 'o3-0.3', fi: 0.6, b: 'y1-0.2', draw: function () { F.fill('#000'); strips(8, DISC, 1); ways(DISC, F.go('o3-0.1', 'o3.same+0.3'), 0.8); F.say('o3.same-0.1', 'y1-0.2', ['מכל הקפה,', 'לאותו מקום'], { y: 460, s: 82 }); } },
      { a: 'y1-0.2', fi: 0.35, b: 'y2-0.2', draw: function () { F.photo('film/night-york.jpg', { flat: true, z: [1.02, 1.1], x: 0.5, y: 0.55 }); ring(968, 606, 74, 'y1', 'y2-0.2'); F.say('y1', 'y2-0.2', 'לא לניו יורק', { y: 440, s: 92 }); } },
      { a: 'y2-0.2', fi: 0.35, b: 'y3-0.2', draw: function () { F.photo('film/night-tokyo.jpg', { flat: true, z: [1.02, 1.1], x: 0.5, y: 0.55 }); ring(966, 556, 66, 'y2', 'y3-0.2'); F.say('y2', 'y3-0.2', 'לא לטוקיו', { y: 440, s: 92 }); } },
      { a: 'y3-0.2', fi: 0.35, b: 'o4+1.2', draw: function () { F.photo('film/night-north.jpg', { flat: true, z: [1, 1.05], x: 0.6, y: 0.3, a: 'y3-0.2', b: 'o4+1.2' }); ring(1146, 353, 92, 'y3', 'o4+1.2', C.sun); F.say('y3', 'o4', 'לכאן', { side: 'l', px: 560, y: 400, s: 120, c: C.sun }); } },
      { a: 'o4-0.1', open: [1146, 353, 92], b: 'o5-0.2', draw: function () { F.clip('peaks', { a: 'o4-0.1', speed: 1, z: 1.14, x: 0.9, y: 0.6, shade: 'r', deep: 0.7 }); F.say('o4.svalbard-0.1', 'o4.km-0.3', 'סבאלברד', { y: 420, s: 110 }); F.num('o4.km', 'o5-0.4', '1,300', 'קילומטר מהקוטב הצפוני', { y: 460, s: 210 }); } },
      { a: 'o5-0.3', fi: 1, b: 'a1-0.4', draw: function () {
        var u = F.lin('o5-0.3', 'a1-0.4'); polar({ cam: { yaw: 172 + 13 * u, dist: 17 - 3 * u, pitch: 4 }, pan: u * 0.35 }); F.shade('r', 0.5 + 0.2 * F.go('q1-0.4', 'q1+0.4')); F.say('o5.dark-0.2', 'o5.dishes-0.4', ['כמעט 4 חודשים', 'בלי זריחה'], { y: 330, s: 84 }); F.say('o5.dishes', 'q1-0.3', ['יותר מ-100', 'צלחות'], { y: 330, s: 96 }); F.title('q1.frozen-1.6', 'a1-0.4', 'החידה', ['למה תמונות של כל העולם', 'יורדות על הר קפוא?'], { y: 330, s: 92 }); } },
      /* ---- close to home ---- */
      { a: 'a1-0.4', fi: 0.9, b: 'a2-0.3', draw: function () { F.photo('ch6/day-dish', { z: [1.02, 1.1], shade: 'r' }); [['a1.home', 'קרוב לבית', 92, C.w], ['a1.engineers', 'ליד המהנדסים', 62, C.ink], ['a1.road', 'ליד הכביש', 62, C.ink], ['a1.weather', 'במזג אוויר נוח', 62, C.ink]].forEach(function (l, i) { F.say(l[0], 'a2-0.3', l[1], { y: 340 + (i ? 30 + i * 96 : 0), s: l[2], c: l[3], w: i ? 500 : 800 }); }); } },
      { a: 'a2-0.3', fi: 0.8, b: 'a2.four-0.4', draw: function () { F.space(); F.sim('t5-globe', { st: { lat: 32, two: false }, k: 'home', box: [215, 6, 1490, 838] }); } },
      { a: 'a2.four-0.4', fi: 0.6, b: 'b1-0.4', draw: function () { F.space(); F.sim('t5-globe', { st: { lat: 32, two: false }, k: 'home2', crop: [316, 14, 256, 192], box: [330, 30, 1200, 900] }); } },
      /* ---- the hoop ---- */
      { a: 'b1-0.4', fi: 1, b: 'b3-0.3', draw: function () {
        var U = F.key(TW), z = F.go('b1-0.4', 'b1+3'), y = F.go('b2-0.6', 'b2.town+0.6'); hoop(U, { w: -8, places: [TOWN.concat([C.mint, '', F.io('b2.town-0.3', 'b3-0.2', 0.6, 0.3)])], cam: { yaw: mix(-58, -30, y), pitch: mix(20, 16, y), dist: mix(6.6, 4.4, z) - 0.3 * y, shift: [-0.17, -0.02] } });
        F.say('b1.ring', 'b1.turns-0.3', ['המסלול', 'עומד במקום'], { y: 440, s: 84 }); F.say('b1.turns', 'b2-0.2', ['כדור הארץ', 'מסתובב בתוכו'], { y: 440, s: 84 }); F.say('b2.town+0.4', 'b2.carried-1.1', ['הלוויין', 'מעל העיר'], { y: 440, s: 84, c: C.mint }); F.say('b2.carried', 'b3-0.3', ['העיר', 'כבר לא שם'], { y: 440, s: 84 }); } },
      { a: 'b3-0.3', fi: 0.9, b: 'b4-0.3', draw: function () {
        var U = 820 + 108 * (F.t - F.at('b3-0.3')), u = F.go('b3+0.2', 'b3.poles+0.8'); hoop(U, { w: -8, places: [SVAL.concat([C.mint, '', F.io('b3.poles', 'b4-0.2', 0.7, 0.3)])], cam: { yaw: mix(-30, -54, u), pitch: mix(16, 62, u), dist: 4.2, shift: [-0.17, -0.02] } });
        F.say('b3.two-0.1', 'b3.every-0.5', ['שני מקומות', 'נשארים'], { y: 440, s: 84 }); F.say('b3.every-0.1', 'b4-0.3', ['קרוב לקוטב', 'בכל הקפה'], { y: 440, s: 84, c: C.mint }); } },
      { a: 'b4-0.3', fi: 0.8, b: 'c1-0.4', draw: function () { F.space(); F.sim('t5-globe', { st: function (t) { return { lat: 78, two: t > F.at('b4.second-0.2') }; }, k: 'pole', box: [215, 6, 1490, 838] }); } },
      /* ---- following ---- */
      { a: 'c1-0.4', fi: 0.9, b: 'c2-0.3', draw: function () {
        F.space(); F.sim('t5-follow', { st: C1, k: 'c1', crop: [0, 0, 300, 310], box: [130, 10, 860, 889] }); var p = F.io('c1.beam-0.1', 'c2-0.3', 0.6, 0.4), m = F.io('c1.moon-0.5', 'c2-0.3', 0.7, 0.4), cx = 1420, cy = 560, r = 190; if (p > 0) { X.save(); X.globalAlpha *= p; F.poly(Array.from({ length: 61 }, function (_, i) { return [cx + r * Math.cos(i * 6 * D), cy + r * Math.sin(i * 6 * D)]; }), C.mint, 6, { glow: 26 }); X.restore(); }
        if (m > 0) { X.save(); X.globalAlpha *= m; F.port('film/moon-disc.jpg', [cx, cy, r - 8], { c: 'rgba(0,0,0,0)', z: 1.0 }); X.restore(); } F.say('c1.beam', 'c2-0.3', 'רוחב האלומה: חצי מעלה', { side: 'r', px: 1740, y: 250, s: 62 }); F.say('c1.moon', 'c2-0.3', 'כמו הירח המלא', { side: 'r', px: 1610, y: 850, s: 52, c: C.ink, w: 500 }); } },
      { a: 'c2-0.3', fi: 0.8, b: 'c3-0.3', draw: function () { F.space(); F.sim('t5-follow', { st: C2, k: 'c2', box: [215, 6, 1490, 838] }); } },
      { a: 'c3-0.3', fi: 0.8, b: 'd1-0.4', draw: function () { F.space(); F.sim('t5-follow', { st: C3, k: 'c3', box: [215, 6, 1490, 838] }); } },
      /* ---- the tone ---- */
      { a: 'd1-0.4', fi: 0.9, b: 'd2-0.4', draw: function () { F.space(); F.sim('t5-doppler', { st: D1, k: 'd1', box: [215, 6, 1490, 838] }); } },
      { a: 'd2-0.4', fi: 0.9, b: 'e1-0.4', draw: function () {
        F.clip('sunrise', { speed: 0.7, shade: 'r', deep: 0.8 }); var u = F.t - F.at('d2-0.4'); F.sat({ stars: 0, sat: null, items: S.move(P.sputnik(), [0, 0, 0], S.mul(S.turn([0, 1, 0], 64), S.turn([0, 0, 1], u * 12))), cam: { yaw: 26 + u, pitch: 12, dist: 17, fov: 34, at: [0, 0, 0], shift: [-0.2, -0.06] }, sun: [0.3, 0.7, -0.5], shine: 0.8, amb: 0.3 });
        F.say('d2-0.1', 'd2.curve-0.5', '1957', { y: 300, s: 120 }); F.say('d2.sputnik-0.1', 'd2.curve-0.5', 'Sputnik 1, הלוויין הראשון', { y: 390, s: 52, w: 500, c: C.ink });
        var g = F.io('d2.curve-0.4', 'e1-0.4', 0.5, 0.4), v = F.go('d2.curve-0.3', 'd2.orbit+0.2'), pts = [], i, x0 = 1130, x1 = 1780, y0 = 430; if (g > 0) { X.save(); X.globalAlpha *= g; F.poly([[x0, y0], [x1, y0]], '#fff', 2, { al: 0.3 }); for (i = 0; i <= 80 * v; i++) { var s = -300 + 600 * i / 80; pts.push([mix(x0, x1, i / 80), y0 - 170 * N.pass(70, s).v / 7]); } F.poly(pts, C.ice, 7, { glow: 24 }); if (pts.length) F.dot(pts[pts.length - 1][0], pts[pts.length - 1][1], 13, C.sun, { glow: 34 }); X.restore(); }
        F.say('d2.orbit', 'e1-0.4', ['כל המסלול,', 'מצליל אחד שיורד'], { y: 690, s: 70 }); } },
      /* ---- another way ---- */
      { a: 'e1-0.4', fi: 0.9, b: 'e2-0.3', draw: function () { F.space(); F.sim('t5-relay', { st: E1, k: 'geo', box: [215, 6, 1490, 838] }); } },
      { a: 'e2-0.3', fi: 0.8, b: 'f1-0.4', draw: function () { var u = F.t - F.at('e2-0.3'); hoop(20 + 82 * u, { w: 22, sun: -60, places: [SVAL.concat([C.mint]), ANT.concat([C.ice])], cam: { yaw: -16, pitch: 3, dist: 4.5, shift: [-0.17, -0.03] } }); F.say('e2.ground-0.2', 'f1-0.4', ['צלחת אחת', 'ליד כל קוטב'], { y: 460, s: 84 }); } },
      /* ---- back to the mountain ---- */
      { a: 'f1-0.4', fi: 1, b: 'f2-0.3', draw: function () {
        var u = F.lin('f1-0.4', 'f2-0.3'), s = mix(-190, 110, u), q = look(s); polar({ cam: { yaw: 176 - 8 * u, dist: 13.5, pitch: 3, at: [0, 0, 3.1], shift: [-0.12, 0.19] }, pan: 1.2 + u * 0.2, open: F.go('f1.fourteen-0.4', 'f1.fourteen+1.4'), az: q.az, el: q.el, over: function (c, cam) { var b = cam.at(q.p); if (b && u > 0.04) { var g = c.createRadialGradient(b[0], b[1], 0, b[0], b[1], 16); g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(0.2, 'rgba(255,211,107,.75)'); g.addColorStop(1, 'rgba(255,211,107,0)'); c.fillStyle = g; c.beginPath(); c.arc(b[0], b[1], 16, 0, 7); c.fill(); } } });
        F.say('f1.fourteen-0.1', 'f1.turning-0.6', ['14 פעמים', 'ביום'], { y: 330, s: 92 }); F.say('f1.turning', 'f2-0.3', ['צלחת אחת', 'כבר פונה אליו'], { y: 330, s: 84 }); } },
      { a: 'f2-0.3', fi: 0.9, b: 't1-0.4', draw: function () { var u = F.t - F.at('f2-0.3'); hoop(70 + 100 * u, { w: -8, places: [SVAL.concat([C.mint])], cam: { yaw: -60, pitch: 74, dist: 4.1 + 0.05 * u, shift: [-0.17, -0.02] }, sun: 60, amb: 0.16 }); F.say('f2-0.1', 'f2.stays-0.3', ['כל העולם', 'נישא סביב'], { y: 440, s: 84 }); F.say('f2.stays', 't1-0.4', ['הקוטב', 'נשאר'], { y: 440, s: 100, c: C.mint }); } },
      /* ---- to take ---- */
      { a: 't1-0.4', fi: 1, b: 't4-0.4', draw: function () { var u = F.lin('t1-0.4', 't4-0.4'); polar({ cam: { yaw: 186 - 9 * u, dist: 15, pitch: 4 }, pan: 0.6 + u * 0.3 }); F.shade('r', 0.9); F.take('t4-0.4', [['t1.poles', 'הצלחות עומדות ליד הקטבים', 'שם הלוויין חולף בכל הקפה.'], ['t2.over', 'הרגע הקשה: בדיוק מעל הראש', 'הצלחת חייבת להסתובב כמעט בבת אחת.'], ['t3.fall', 'צליל שיורד מספר איך הלוויין נע', 'גבוה כשהוא מתקרב, נמוך כשהוא מתרחק.']], { y: 270, step: 200 }); } },
      { a: 't4-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t5-globe', { a: 't4-0.4', k: 'end', st: T4, box: [215, 6, 1490, 838] }); } }
    ];
  }
});
