/* Chapter 6, topic 2: a transmitter as weak as a small lamp, and six hundred million people who watched it live (Apollo 11, July 1969). An antenna gathers, it does not shout. */
FILM({
  name: 'איך שומעים נורה קטנה מהירח?',
  about: 'יולי 1969. התמונה הראשונה מהירח יוצאת ממשדר של 19 ואט, ומגיעה לבתים של 600 מיליון איש. בדרך לתשובה: גל שנמרח על כדור שהולך וגדל, המראה שמאחורי הנורה בפנס, צלחת קטנה על שני מנועים, ודרך של מהנדסים להכפיל מספרים ענקיים בלי מחשבון.',
  sources: ['NASA TN D-6974: Apollo Experience Report, Lunar Module Communications System, 1972', 'CSIRO: Parkes radio telescope and the Apollo 11 Moon landing', 'Sky & Telescope: How Earth Saw Apollo 11’s First Steps', 'NASA: Apollo 11 restored moonwalk video, 2009'],
  rate: '-7%',
  clips: {
    step: { url: 'https://images-assets.nasa.gov/video/Apollo_11_moonwalk_montage_720p/Apollo_11_moonwalk_montage_720p~medium.mp4', a: 43, d: 14.6, crop: '1050:590:115:110', credit: 'NASA' },
    flag: { url: 'https://images-assets.nasa.gov/video/Apollo_11_moonwalk_montage_720p/Apollo_11_moonwalk_montage_720p~medium.mp4', a: 105.4, d: 13, crop: '1050:590:115:70', credit: 'NASA' }
  },
  music: [[0, 'wonder'], ['o2-0.4', 'walk'], ['o3-0.4', 'tense'], ['q1-0.4', 'title'], ['a1-0.4', 'dark'], ['b1-0.4', 'walk'], ['b2.watts-0.8', 'float'], ['c1-0.4', 'walk'], ['d1-0.4', 'float'], ['e1-0.4', 'drive'], ['e2-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['radio', 0.2, 'o2-0.6', 0.3], ['tick', 'o1.steps'], ['whoosh', 'o1.people-0.9', 2], ['thud', 'o1.people'], ['whoosh', 'o2.dish-0.9', 1.8], ['tick', 'o2.wide'], ['tick', 'o2.watts'], ['tick', 'o2.lamp'], ['hiss', 'o3-0.4', 'q1-0.4', 0.6], ['rumble', 'o3.kilometres-0.4', 'o3.on-0.6'], ['tick', 'o3.on'], ['thud', 'o3.moon'], ['radio', 'o3.moon+0.2', 'q1-0.6', 0.4], ['whoosh', 'q1-0.3', 3], ['thud', 'q1.how'],
    ['whoosh', 'a1.shout-0.3', 1.6], ['tick', 'a1.watts'], ['tick', 'a1.far'], ['tick', 'a1.nine'], ['whoosh', 'a1.moon-1', 2], ['thud', 'a1.moon+0.6'], ['thud', 'a2.billion'], ['thud', 'a2.stations-0.7'], ['thud', 'a2.stations-0.2'], ['thud', 'a2.stations+0.3'], ['tick', 'b1.wasted'], ['whoosh', 'b1.mirror-0.7', 1.2], ['thud', 'b1.mirror+0.2'], ['whoosh', 'b1.turns-0.3', 2], ['whoosh', 'b2.radio-0.5', 1.2], ['tick', 'b2.watts'], ['tick', 'b2.centimetres'], ['thud', 'b2.hundred'], ['tick', 'b2.gain'], ['whoosh', 'b3.more-0.8', 1.6], ['tick', 'b3.aimed'],
    ['tick', 'c1.hears'], ['whoosh', 'c1.motors-0.2', 1.2], ['tick', 'c1.minutes'], ['tick', 'd1.times'], ['tick', 'd1.hundred'], ['tick', 'd1.add'], ['tick', 'd1.fifty'], ['thud', 'd1.forty'], ['tick', 'e1.twenty'], ['tick', 'e1.wide'], ['thud', 'e1.million'], ['thud', 'e1.billion'], ['hiss', 'e2-0.4', 'e2.hours-0.8', 0.6], ['radio', 'e2.hours-0.6', 'e2.shout-0.8', 0.3], ['whoosh', 'e2.mirror-1.6', 1.8], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'July, nineteen sixty-nine. A man climbs down a |ladder| ladder, and |steps| steps on the Moon. And six hundred million |people| people are watching it |live| live, at home.',
      'יולי 1969. אדם יורד בסולם, ודורך על הירח. ו-600 מיליון איש רואים את זה בשידור חי, בבית.', 1.8],
    ['o2', 'The picture leaves the Moon through this |dish| dish, on the lunar module. It is sixty-six centimetres |wide| wide. And the transmitter behind it has nineteen |watts| watts. About as much as a small |lamp| lamp.',
      'התמונה יוצאת מהירח דרך הצלחת הזאת, שעל רכב הנחיתה. רוחבה 66 סנטימטר. ולמשדר שמאחוריה יש 19 ואט. בערך כמו נורה קטנה.', 1.8],
    ['o3', 'In |australia| Australia, a giant dish is waiting for the Moon to rise. The wind is blowing at a hundred and ten |kilometres| kilometres an hour, and the whole tower is |shaking| shaking. The camera is switched |on| on, and at that very moment, the |moon| Moon comes into view.',
      'באוסטרליה, צלחת ענק מחכה שהירח יזרח. הרוח נושבת במהירות של 110 קילומטר בשעה, וכל המגדל רועד. המצלמה נדלקת, ובדיוק באותו רגע הירח נכנס לטווח הראייה.', 1.8],
    ['q1', 'The Moon is almost four hundred |thousand| thousand kilometres away. So |how| how do you hear a small lamp from the Moon?',
      'הירח נמצא במרחק של כמעט 400 אלף קילומטר. אז איך שומעים נורה קטנה מהירח?', 2.6],
    ['a1', 'The first idea is to |shout| shout. More |watts| watts. But |look| look at what the distance does. The wave spreads over a ball that keeps |growing| growing. Twice as |far| far, and the same power covers four times the area. Three times as far, |nine| nine times. And at the distance of the |moon| Moon, three hundred |thousand| thousand times.',
      'הרעיון הראשון הוא לצעוק. עוד ואטים. אבל הסתכלו מה עושה המרחק. הגל נמרח על כדור שהולך וגדל. במרחק כפול, אותו הספק מכסה שטח גדול פי ארבעה. במרחק פי שלושה, פי תשעה. ובמרחק של הירח, פי 300 אלף.', 1.6],
    ['a2', 'To |shout| shout from there without any dish, you would need almost three |billion| billion watts. Three big power |stations| stations, standing on the Moon.',
      'כדי לצעוק משם, בלי שום צלחת, היו צריכים כמעט שלושה מיליארד ואט. שלוש תחנות כוח גדולות, על הירח.', 2],
    ['b1', 'There is a better way, and it is inside every |torch| torch. A small bulb shines in all directions, and most of its light is |wasted| wasted. Put a |mirror| mirror behind it. The mirror adds no light. It only |turns| turns it, until all of it goes one |way| way.',
      'יש דרך טובה יותר, והיא נמצאת בכל פנס. נורה קטנה מאירה לכל הכיוונים, ורוב האור מתבזבז. שימו מאחוריה מראה. המראה לא מוסיפה אור. היא רק מפנה אותו, עד שכולו הולך לכיוון אחד.', 1.6],
    ['b2', 'A dish does the same to |radio| radio. Our satellite has ten |watts| watts, and a dish of thirty |centimetres| centimetres. Whoever stands in the beam hears it like three thousand six |hundred| hundred watts. Engineers call this |gain| gain.',
      'צלחת עושה אותו דבר לגלי רדיו. ללוויין שלנו יש 10 ואט, וצלחת של 30 סנטימטר. מי שעומד בתוך האלומה שומע אותו כאילו היו 3,600 ואט. המהנדסים קוראים לזה הגבר.', 1.8],
    ['b3', 'A bigger dish gathers |more| more. But look at the |spot| spot on the ground. The stronger the beam, the |narrower| narrower it is. And a narrow beam must be |aimed| aimed.',
      'צלחת גדולה יותר מרכזת יותר. אבל הסתכלו על הכתם שעל הקרקע. ככל שהאלומה חזקה יותר, היא צרה יותר. ואלומה צרה חייבים לכוון.', 1.5],
    ['c1', 'Our camera looks straight |down| down. If the dish looks there too, the beam passes beside the station, and nobody |hears| hears anything. So we put it on two small |motors| motors. The camera keeps looking at the fields, and the dish follows the station by itself. More than nine |minutes| minutes of contact.',
      'המצלמה שלנו מביטה ישר למטה. אם גם הצלחת תביט לשם, האלומה תעבור ליד התחנה, ואף אחד לא ישמע כלום. לכן שמים אותה על שני מנועים קטנים. המצלמה ממשיכה להביט בשדות, והצלחת עוקבת לבדה אחרי התחנה. יותר מתשע דקות של קשר.', 2],
    ['d1', 'And on the ground there is another dish, much |bigger| bigger, to catch the wave. Now we have to multiply big numbers, so engineers use a |trick| trick. They count in |decibels| decibels. Ten is ten |times| times. Twenty is a |hundred| hundred. And instead of multiplying, you |add| add. Our dish is twenty-six. The dish on the ground is |fifty| fifty. Together, seventy-six: |forty| forty million times.',
      'ועל הקרקע מחכה צלחת נוספת, גדולה הרבה יותר, כדי לתפוס את הגל. עכשיו צריך להכפיל מספרים גדולים, ולמהנדסים יש טריק. הם סופרים בדציבלים. 10 הם פי 10. 20 הם פי 100. ובמקום להכפיל, מחברים. הצלחת שלנו היא 26. הצלחת על הקרקע היא 50. יחד 76: פי 40 מיליון.', 2.4],
    ['e1', 'And now, back to |july| July nineteen sixty-nine. The small dish on the Moon gives |twenty| twenty decibels. The giant on Earth, sixty-four metres |wide| wide, gives more than sixty. Together, a hundred and forty |million| million times. And nineteen watts do the work of three |billion| billion.',
      'ועכשיו, בחזרה ליולי 1969. הצלחת הקטנה על הירח נותנת 20 דציבלים. הענקית שעל כדור הארץ, ברוחב 64 מטר, נותנת יותר מ-60. יחד, פי 140 מיליון. ו-19 ואט עושים עבודה של שלושה מיליארד.', 2],
    ['e2', 'The giant dish stood in the |wind| wind. And for more than two |hours| hours, the whole world watched the Moon through it. Nobody had to |shout| shout. One mirror |sent| sent the wave, and another |mirror| mirror caught it.',
      'צלחת הענק עמדה ברוח. ובמשך יותר משעתיים, העולם כולו ראה דרכה את הירח. אף אחד לא היה צריך לצעוק. מראה אחת שלחה את הגל, ומראה אחרת תפסה אותו.', 2.2],
    ['t1', 'Three things to take with you. |one| A wave spreads over a growing ball. Twice as far, a quarter of the power.',
      'שלושה דברים לקחת. הגל נמרח על כדור שהולך וגדל. במרחק כפול מגיע רבע.', 0.8],
    ['t2', '|two| A dish adds no energy. It gathers it, into one direction.',
      'צלחת לא מוסיפה אנרגיה. היא מרכזת אותה לכיוון אחד.', 0.8],
    ['t3', '|three| A strong beam is a narrow one. So it has to be aimed.',
      'אלומה חזקה היא אלומה צרה. לכן חייבים לכוון אותה.', 1.2],
    ['t4', 'Now double the distance, and count the |squares| squares.',
      'עכשיו הכפילו את המרחק, וספרו את המשבצות.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, ln = Math.log, tv = null, moonC = null, blobs = null;

    /* a photograph seen by a camera of its own: q = { x, y: the point in the middle, in pixels of the picture, k: the logarithm of the enlargement } -> a point of the picture on the screen */
    function fly(name, q) { var im = F.img(name), k = Math.exp(q.k); if (im) { X.save(); X.imageSmoothingQuality = 'high'; X.drawImage(im, 960 - q.x * k, 540 - q.y * k, im.naturalWidth * k, im.naturalHeight * k); X.restore(); } return function (x, y) { return [960 + (x - q.x) * k, 540 + (y - q.y) * k]; }; }
    var LM = [['o2-0.4', { x: 1500, y: 1010, k: ln(0.68) }], ['o2.dish-1.2', { x: 1490, y: 1040, k: ln(0.72) }], ['o2.dish+0.9', { x: 1236, y: 1640, k: ln(3.05) }], ['o3', { x: 1236, y: 1640, k: ln(3.3), ease: 'lin' }]],
      UP = [['q1-0.4', { x: 1236, y: 1560, k: ln(2.2) }], ['q1+0.3', { x: 1236, y: 1560, k: ln(2.1) }], ['q1.thousand+0.9', { x: 1650, y: 600, k: ln(1.06) }], ['a1', { x: 1650, y: 600, k: ln(1.12), ease: 'lin' }]],
      CAMP = [['a2-0.4', { x: 1200, y: 675, k: ln(0.8) }], ['b1', { x: 1180, y: 690, k: ln(0.86), ease: 'lin' }]];

    /* a wall of television sets, all of them with the picture of this moment. s: how much of the frame one set takes */
    function sets(s) {
      if (!X.canvas) return; if (!tv) { tv = document.createElement('canvas'); tv.width = 1280; tv.height = 720; } tv.getContext('2d').drawImage(X.canvas, 0, 0, X.canvas.width, X.canvas.height, 0, 0, 1280, 720); F.fill('#0a0d14', 1);
      var i, j, w = 1920 * s, h = 1080 * s, px = w * 1.2, py = h * 1.3, n = Math.min(4, Math.ceil(1300 / px)), m = Math.min(4, Math.ceil(800 / py)), B = ['#3a2a1f', '#2b3038', '#46341f', '#33302c']; X.save(); X.imageSmoothingQuality = 'high';
      for (j = -m; j <= m; j++) for (i = -n; i <= n; i++) {
        var x = 960 + i * px - w / 2, y = 500 + 40 * s + j * py - h / 2, b = w * 0.055, r = F.rnd(i + 9 * j + 60, 3); if (x > 1920 || x + w < 0 || y > 1080 || y + h < 0) continue;
        X.fillStyle = B[Math.floor(r * 4)]; X.beginPath(); X.roundRect(x - b, y - b, w + 2 * b, h + 2 * b, b); X.fill(); X.save(); X.beginPath(); X.roundRect(x, y, w, h, w * 0.05); X.clip(); X.drawImage(tv, x, y, w, h); X.fillStyle = 'rgba(150,185,255,' + (0.05 + 0.05 * Math.sin(F.t * (7 + 5 * r) + 40 * r)) + ')'; X.fillRect(x, y, w, h); X.restore();
      } X.restore();
    }

    /* the Moon of that afternoon: less than half of it lit, on its upper left side. Made once */
    function half() {
      if (moonC) return moonC; var im = F.img('film/moon-disc.jpg'); if (!im) return null; var c = document.createElement('canvas'), m = document.createElement('canvas'), g; [c, m].forEach(function (q) { q.width = q.height = 520; });
      g = m.getContext('2d'); g.translate(260, 260); g.rotate(38 * D); g.filter = 'blur(7px)'; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 262, Math.PI / 2, Math.PI * 1.5); g.ellipse(0, 0, 36, 262, 0, Math.PI * 1.5, Math.PI / 2, true); g.closePath(); g.fill();
      g = c.getContext('2d'); g.drawImage(im, 0, 0, 520, 520); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#fff'; g.globalCompositeOperation = 'destination-in'; g.drawImage(m, 0, 0); g.beginPath(); g.arc(260, 260, 254, 0, 7); g.fill(); return (moonC = c);
    }

    /* the giant dish in the wind. o: { yaw, pitch, dist, fov, el, wind 0..1, up: how far the Moon rose 0..1 (null: no Moon), far: where it ends, in pixels from the dish, shift, wave 0..1 } */
    function giant(o) {
      var t = F.t, w = o.wind || 0, sh = o.shake || 0, el = (o.el || 30) + sh * 0.5 * Math.sin(t * 17), i, foot, eye, mid; X.save(); X.translate(sh * (3.4 * Math.sin(t * 43) + 2 * Math.sin(t * 71)), sh * (2.6 * Math.sin(t * 53) + 1.4 * Math.sin(t * 89)));
      var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: o.fov, at: [0, 0, 1.02], upz: 1, shift: o.shift || [-0.2, 0.17] }), hz = cam.at([S.unit([-cam.eye[0], -cam.eye[1], 0])[0] * 900, S.unit([-cam.eye[0], -cam.eye[1], 0])[1] * 900, cam.eye[2]]), Y = hz ? hz[1] * 2.5 : 720;
      var g = X.createLinearGradient(0, 0, 0, Y); g.addColorStop(0, '#1d2b45'); g.addColorStop(0.55, '#4d6684'); g.addColorStop(1, '#a5b5c4'); X.fillStyle = g; X.fillRect(-20, -20, 1960, 1120);
      if (!blobs) { blobs = []; for (i = 0; i < 46; i++) blobs.push([F.rnd(i, 1), F.rnd(i, 2), 170 + 330 * F.rnd(i, 3), F.rnd(i, 4)]); }
      X.save(); X.beginPath(); X.rect(-20, -20, 1960, Y + 20); X.clip();
      var it = P.giant(o.az || 0, el, 1), c0 = cam.at(it.focus), c1 = cam.at(S.add(it.focus, it.dir, 2.2)); if (c0 && c1) { var ux = c1[0] - c0[0], uy = c1[1] - c0[1], ul = Math.hypot(ux, uy); ux /= ul; uy /= ul; foot = [c0[0] * 2.5, c0[1] * 2.5]; mid = [foot[0] + ux * (o.far || 800), foot[1] + uy * (o.far || 800)]; }
      if (o.up != null && mid) { var im = half(), u = o.up, mx = mid[0] + 90 * (1 - u), my = mid[1] + (Y + 110 - mid[1]) * (1 - u), r = o.r || 92; if (im) { X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha *= 0.94; X.imageSmoothingQuality = 'high'; X.drawImage(im, mx - r, my - r, 2 * r, 2 * r); X.restore(); } mid = [mx, my]; }
      blobs.forEach(function (b, k) { var x = ((b[0] * 2700 + t * (90 + 190 * w) * (0.5 + b[1])) % 2700) - 390, y = b[1] * Y * 0.86, q = b[2], d = k % 3 === 0; X.save(); X.translate(x, y); X.scale(1, 0.24); var G = X.createRadialGradient(0, 0, 0, 0, 0, q), cl = d ? '22,32,50' : '226,233,241'; G.addColorStop(0, 'rgba(' + cl + ',' + (d ? 0.3 : 0.2) + ')'); G.addColorStop(1, 'rgba(' + cl + ',0)'); X.fillStyle = G; X.fillRect(-q, -q, 2 * q, 2 * q); X.restore(); });
      /* a line of trees, far away */
      X.fillStyle = '#4a5648'; X.beginPath(); X.moveTo(-20, Y + 4); for (i = 0; i <= 120; i++) X.lineTo(-20 + i * 16.4, Y - 5 - 13 * F.rnd(i, 7) - 9 * F.rnd(Math.floor(i / 7), 8)); X.lineTo(1960, Y + 4); X.closePath(); X.fill(); X.restore();
      F.scene3(function (c) { S.draw(c, { cam: cam, items: [N.land(300, '#60663f')].concat(it), sun: [-0.45, -0.5, 0.66], shine: 0.22, amb: 0.42 }); });
      if (w > 0) for (i = 0; i < 46; i++) { var v = 1900 + 1500 * F.rnd(i, 5), x = ((F.rnd(i, 6) * 2500 + t * v) % 2500) - 300, y = 40 + 860 * F.rnd(i, 9), l = 150 + 260 * F.rnd(i, 10); F.poly([[x, y], [x + l, y - l * 0.03]], '#ffffff', 2.2, { al: w * (0.1 + 0.2 * F.rnd(i, 11)) }); }
      if (o.wave > 0 && mid) [-84, 0, 84].forEach(function (s) { var a = [mid[0] - ux * 110 - uy * s * 0.4, mid[1] - uy * 110 + ux * s * 0.4], b = [foot[0] - ux * 210 - uy * s * 1.7, foot[1] - uy * 210 + ux * s * 1.7]; X.save(); X.shadowColor = C.ice; X.shadowBlur = 16; N.ripple(X, a[0], a[1], a[0] + (b[0] - a[0]) * o.wave, a[1] + (b[1] - a[1]) * o.wave, C.ice, { len: 62, amp: 13, ph: t * 1.7, w: 5 }); X.restore(); });
      if (o.wave > 0.96) F.dot(foot[0], foot[1], 13 + 4 * Math.sin(t * 7), C.ice, { glow: 60 }); X.restore();
    }

    /* a bulb in the point (x, y) and its rays. m: 0 no mirror .. 1 the mirror behind it (on its right) sends them all to the left. n: how far the rays go. radio: 0 light .. 1 waves */
    var MF = 74, MH = 292;      /* the mirror: from the bulb to its deepest point, and half its height */
    function bulb(x, y, m, n, o) {
      o = o || {}; var i, a, k = 34, rd = o.radio || 0, al = o.al == null ? 1 : o.al, sun = '#ffd977'; X.save(); X.globalAlpha *= al;
      for (i = 0; i < k; i++) {
        a = (i + 0.5) * 2 * Math.PI / k; var c = Math.cos(a), s = Math.sin(a), far = n; X.save(); X.setLineDash([46, 22]); X.lineDashOffset = -F.t * 230; X.lineCap = 'butt'; X.lineWidth = 5; X.strokeStyle = sun;
        /* where a ray meets the mirror  X = MF - Y^2 / (4 MF) */
        var q = s * s / (4 * MF), hit = null; if (Math.abs(s) < 1e-6) hit = c > 0 ? MF : null; else { var ds = c * c + 4 * q * MF; hit = (-c + Math.sqrt(ds)) / (2 * q); } if (hit != null && Math.abs(hit * s) > MH) hit = null;
        if (m < 1) { X.globalAlpha = al * (1 - m) * (1 - rd) * 0.85; X.beginPath(); X.moveTo(x + 46 * c, y + 46 * s); X.lineTo(x + (46 + far) * c, y + (46 + far) * s); X.stroke(); }
        if (m > 0) { if (hit != null) { var hx = x + hit * c, hy = y + hit * s; X.globalAlpha = al * m * (1 - rd) * 0.9; X.beginPath(); if (hit > 50) { X.moveTo(x + 46 * c, y + 46 * s); X.lineTo(hx, hy); } else X.moveTo(hx, hy); X.lineTo(hx - (o.beam == null ? 1500 : o.beam), hy); X.stroke(); } else { X.globalAlpha = al * m * (1 - rd) * 0.22; X.beginPath(); X.moveTo(x + 46 * c, y + 46 * s); X.lineTo(x + 560 * c, y + 560 * s); X.stroke(); } } X.restore();
      }
      if (rd > 0) [-232, -116, 0, 116, 232].forEach(function (s) { X.save(); X.globalAlpha = al * rd; X.shadowColor = C.ice; X.shadowBlur = 16; var hx = x + MF - s * s / (4 * MF) - (Math.abs(s) < 1 ? 130 : 8); N.ripple(X, hx, y + s, hx - 1400, y + s, C.ice, { len: 128, amp: 22, ph: F.t * 1.4 + (x - hx) / 128, w: 6 }); X.restore(); });
      if (m > 0) { var pts = [], j, dx = (1 - m) * 420; for (j = -20; j <= 20; j++) { var Yj = MH * j / 20; pts.push([x + MF + 9 - Yj * Yj / (4 * MF) + dx, y + Yj]); } F.poly(pts, rd > 0.5 ? '#e8edf4' : '#dfe6ee', 20, { al: Math.min(1, m * 1.6), glow: 10 }); F.poly(pts.map(function (p) { return [p[0] + 9, p[1]]; }), '#7d8796', 6, { al: Math.min(1, m * 1.6) }); }
      if (rd < 1) { F.dot(x, y, 30, '#fff3c4', { glow: 90, al: 1 - rd }); F.dot(x, y, 19, '#ffffff', { al: 1 - rd }); } if (rd > 0) { X.save(); X.globalAlpha = al * rd; X.fillStyle = '#c9d2de'; X.beginPath(); X.roundRect(x - 24, y - 24, 48, 48, 10); X.fill(); X.restore(); F.dot(x, y, 11, C.ice, { glow: 40, al: rd }); } X.restore();
    }

    /* soft light around a point */
    function glow(x, y, r, al) { var g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,233,168,' + al + ')'); g.addColorStop(0.4, 'rgba(255,217,119,' + al * 0.35 + ')'); g.addColorStop(1, 'rgba(255,217,119,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

    /* three cooling towers on the horizon of the Moon. at: a point of the picture on the screen, p: how much of each one stands there */
    function towers(at, p) {
      [590, 790, 990].forEach(function (cx, n) {
        var u = p[n], hh = 330 * u, k, L = [], R = []; if (u <= 0.01) return; for (k = 0; k <= 16; k++) { var h = k / 16, w = 92 * Math.sqrt(0.42 + 1.05 * Math.pow(h - 0.76, 2)) / 0.99; L.push(at(cx - w, 820 - hh * h)); R.push(at(cx + w, 820 - hh * h)); }
        var a = at(cx - 96, 0)[0], b = at(cx + 96, 0)[0], g = X.createLinearGradient(a, 0, b, 0); g.addColorStop(0, '#0d0f13'); g.addColorStop(0.45, '#3f4247'); g.addColorStop(0.85, '#a9abad'); g.addColorStop(1, '#8b8d90'); X.save(); X.fillStyle = g; X.beginPath(); L.concat(R.slice().reverse()).forEach(function (q, i) { X[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); X.closePath(); X.fill();
        var t0 = L[16], t1 = R[16]; X.fillStyle = '#17191d'; X.beginPath(); X.ellipse((t0[0] + t1[0]) / 2, t0[1], (t1[0] - t0[0]) / 2, 9, 0, 0, 7); X.fill();
        if (u > 0.9) for (k = 0; k < 9; k++) { var s = ((F.t * 0.16 + k / 9 + n * 0.37) % 1), sx = (t0[0] + t1[0]) / 2 - 70 * s * s, sy = t0[1] - 8 - 150 * s, r = 26 + 74 * s, G = X.createRadialGradient(sx, sy, 0, sx, sy, r), f = 0.3 * (1 - s) * Math.min(1, s * 6) * (u - 0.9) * 10; G.addColorStop(0, 'rgba(228,232,238,' + f + ')'); G.addColorStop(1, 'rgba(228,232,238,0)'); X.fillStyle = G; X.fillRect(sx - r, sy - r, 2 * r, 2 * r); } X.restore();
      });
    }

    /* our satellite with its dish, close by, and the beam that leaves it to the left. p: how far the beam came */
    function ours(p) {
      var u = F.t - F.at('b2.watts-0.8'), q = S.mul(S.turn([0, 1, 0], 60 + u * 0.5), S.turn([0, 0, 1], 0)), a = S.apply(q, [0.33, -0.3, 0.9]), d = S.apply(q, [0, 0, 1]);
      F.sat({ stars: 0.8, sat: { wing: -66, dish: [0, 0] }, q: q, cam: { yaw: -70 - u * 0.6, pitch: 14, dist: 6.4, fov: 34, at: S.apply(q, [0.1, 0, 0.5]), shift: [-0.275, -0.03] }, sun: [-0.3, -0.75, -0.55], shine: 0.9, amb: 0.26, shadow: 1.6, over: function (c, cam) {
        if (p <= 0) return; var e = S.unit(S.cross(d, [0, 1, 0])), f = S.cross(d, e), ring = [], k, L = 3.4 * p, r = Math.tan(4.25 * D) * L; for (k = 0; k < 24; k++) ring.push(cam.at(S.add(S.add(S.add(a, d, L), e, r * Math.cos(k * 15 * D)), f, r * Math.sin(k * 15 * D)))); var A = cam.at(a); if (A) N.cone(c, A, ring, '143,208,255', 1.1);
      } });
    }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 0.9, draw: function () {
        var u = F.go('o1.people-0.9', 'o1.people+1.5'); F.clip('step', { speed: 1 }); if (u > 0) { sets(Math.exp(ln(0.96) + (ln(0.17) - ln(0.96)) * u)); F.shade('r', 0.95 * F.go('o1.people-0.4', 'o1.people+0.4')); }
        F.say(0.7, 'o1.people-1', ['יולי 1969', 'על הירח'], { y: 300, s: 104, cs: [null, C.sun] }); F.num('o1.people-0.1', 'o2-0.3', '600', 'מיליון צופים', { y: 480, s: 230 });
      } },
      { a: 'o2-0.4', fi: 0.9, draw: function () {
        var at = fly('film/eagle-dish.jpg', F.key(LM)), c = at(1076, 1653), k = Math.exp(F.key(LM).k), p = F.go('o2.dish+0.5', 'o2.dish+1.3'); F.shade('r', 0.9 * F.go('o2.dish-0.2', 'o2.dish+0.8')); if (p > 0) { X.save(); X.globalAlpha = p; X.strokeStyle = C.sun; X.lineWidth = 6; X.shadowColor = C.sun; X.shadowBlur = 24; X.beginPath(); X.arc(c[0], c[1], 66 * k, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * p); X.stroke(); X.restore(); }
        F.say('o2.dish+0.6', 'o2.wide-1.1', ['הצלחת', 'ששידרה מהירח'], { y: 420, s: 88, cs: [C.sun] }); F.num('o2.wide-0.7', 'o2.watts-1.1', '66', 'סנטימטר', { y: 480, s: 230 }); F.num('o2.watts-0.7', 'o3-0.4', '19', 'ואט', { y: 410, s: 230 }); F.say('o2.lamp-0.4', 'o3-0.4', ['כמו נורה קטנה'], { y: 690, s: 80, cs: [C.sun] });
      } },
      { a: 'o3-0.4', fi: 1, draw: function () {
        var u = F.lin('o3-0.4', 'q1'), sh = F.io('o3.kilometres-0.6', 'o3.on-0.3', 0.8, 0.8); giant({ yaw: -80 + 8 * u, pitch: 2, dist: 5.5 - 0.3 * u, fov: 34, wind: 0.75 + 0.25 * sh, shake: sh, up: F.go('o3.on-0.9', 'o3.moon+0.1'), far: 860, wave: F.go('o3.moon+0.2', 'o3.moon+1.3') });
        F.say('o3.australia-0.3', 'o3.kilometres-2.2', ['אוסטרליה'], { y: 330, s: 110 }); F.num('o3.kilometres-1.4', 'o3.on-1.1', '110', 'קמ"ש', { y: 420, s: 230 });
      } },
      { a: 'q1-0.4', fi: 1, draw: function () {
        var at = fly('film/eagle-dish.jpg', F.key(UP)), a = at(1076, 1640), b = at(1318, 360), w = F.go('q1-0.2', 'q1.thousand+0.7'); F.shade('r', 0.9); X.save(); X.shadowColor = C.ice; X.shadowBlur = 18; N.ripple(X, a[0], a[1], a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, C.ice, { len: 84, amp: 17, ph: F.t * 1.6, w: 6 }); X.restore();
        F.num('q1.thousand-1.1', 'q1.how-0.7', '400', 'אלף קילומטר', { y: 500, s: 230 }); F.title('q1.how-0.2', 'a1-0.4', 'החידה', ['איך שומעים', 'נורה קטנה', 'מהירח?'], { y: 380, s: 122 });
      } },
      /* ---- to shout ---- */
      { a: 'a1-0.4', fi: 1, draw: function () {
        var u = F.go('a1.shout-0.6', 'a1.look-0.5'), w = Math.round(Math.exp(ln(19) + (ln(10000) - ln(19)) * u) / 1) ; F.space(); bulb(600, 470, 0, 130 + 420 * u, { al: 1 }); glow(600, 470, 120 + 420 * u, 0.2 + 0.3 * u);
        F.num('a1.shout-0.5', 'a1.look-0.3', (w < 1000 ? w : Math.round(w / 100) * 100).toLocaleString('en-US'), 'ואט', { y: 500, s: 190 });
      } },
      { a: 'a1.look-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t2-spread', { a: 'a1.look-0.4', w: 680, h: 382, st: [['a1.look-0.4', { d: 700 }], ['a1.far-0.7', { d: 700 }], ['a1.far+0.5', { d: 1400 }], ['a1.nine-1.5', { d: 1400 }], ['a1.nine-0.3', { d: 2100 }], ['a1.moon-1.1', { d: 2100 }], ['a1.moon-0.7', { d: 6000 }], ['a1.moon-0.2', { d: 40000 }], ['a1.moon+0.6', { d: 390000 }]] }); } },
      { a: 'a2-0.4', fi: 1, draw: function () {
        var at = fly('film/moon-camp.jpg', F.key(CAMP)), t = F.at('a2.stations'), p = [0, 1, 2].map(function (i) { return F.eo(F.clamp((F.t - (t - 0.9 + i * 0.5)) / 0.7)); }); towers(at, p); F.say('a2-0.1', 'a2.billion-1.2', ['לצעוק מהירח,', 'בלי צלחת'], { side: 'c', y: 170, s: 88 }); F.num('a2.billion-0.8', 'b1-0.4', '3', 'מיליארד ואט', { side: 'c', y: 232, s: 200 });
      } },
      /* ---- the mirror behind the bulb ---- */
      { a: 'b1-0.4', fi: 1, draw: function () {
        var m = F.go('b1.mirror-0.5', 'b1.mirror+0.7'), g = 130 + 430 * F.go('b1.torch-0.2', 'b1.wasted'), bm = 1500 * F.go('b1.turns-0.7', 'b1.way'); F.space(); bulb(1010, 560, m, g, { beam: bm });
        F.say('b1.torch-0.4', 'b1.wasted-3.3', ['הנורה שבפנס'], { y: 200, s: 88 }); F.say('b1.wasted-2.1', 'b1.mirror+0.2', ['רוב האור', 'מתבזבז'], { y: 200, s: 88, cs: [null, C.coral] }); F.say('b1.mirror+0.8', 'b1.turns-0.9', ['המראה לא', 'מוסיפה אור'], { y: 200, s: 88 }); F.say('b1.turns-0.4', 'b2-0.3', ['היא מפנה אותו', 'לכיוון אחד'], { y: 200, s: 88, cs: [null, C.sun] });
      } },
      { a: 'b2-0.4', fi: 0.4, draw: function () { var r = F.go('b2.radio-0.7', 'b2.radio+0.5'); F.space(); bulb(1010, 560, 1, 500, { radio: r }); F.say('b2.radio-0.3', 'b2.watts-0.9', ['אותו דבר,', 'בגלי רדיו'], { y: 200, s: 88, cs: [null, C.ice] }); } },
      { a: 'b2.watts-0.9', fi: 0.9, draw: function () {
        F.space(); ours(F.go('b2.hundred-2.6', 'b2.hundred-1')); F.sum('b2.gain-0.7', [['b2.watts-0.6', 'המשדר', '10', 'ואט'], ['b2.centimetres-0.8', 'הצלחת', '30', 'ס"מ'], ['b2.hundred-1.5', 'בתוך האלומה שומעים', '3,600', 'ואט']], { y: 330, step: 150, wide: 780 }); F.term('b2.gain-0.4', 'b3-0.4', 'הגבר', ['פי כמה חזק יותר,', 'בכיוון של האלומה'], { y: 400, s: 116 });
      } },
      { a: 'b3-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t2-dish', { a: 'b3-0.4', st: [['b3-0.4', { m: 0.3, f: '8.2' }], ['b3.more-1.2', { m: 0.3, f: '8.2' }], ['b3.more+0.8', { m: 0.6, f: '8.2' }], ['b3.spot+0.8', { m: 0.6, f: '8.2' }], ['b3.narrower+0.5', { m: 1.2, f: '8.2' }]] }); } },
      /* ---- the camera looks at the fields, the dish at the station ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t2-point', { a: 'c1-0.4', st: function (t) { var m = F.at('c1.motors-0.7'); return t < m ? { how: 'fix', at: Math.round(-240 + 190 * F.clamp((t - F.at('c1-0.4')) / (m - F.at('c1-0.4')))) } : { how: 'turn', at: Math.round(-50 + 280 * F.clamp((t - m - 1) / (F.at('d1-0.6') - m - 1))) }; } }); } },
      /* ---- decibels ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.photo('ch6/mesh-dish', { z: [1.04, 1.14], b: 'd1.decibels' }); F.shade('r', 0.75); F.say('d1.bigger-0.4', 'd1.trick-1.6', ['צלחת נוספת,', 'כדי לתפוס'], { y: 420, s: 96, cs: [null, C.mint] }); F.say('d1.trick-1.2', 'd1.decibels-0.6', ['להכפיל', 'מספרים ענקיים'], { y: 420, s: 96 }); } },
      { a: 'd1.decibels-0.6', fi: 0.8, draw: function () { F.space(); F.sim('t2-db', { a: 'd1.decibels-0.6', w: 680, h: 382, st: [['d1.decibels-0.6', { a: 0, b: 0 }], ['d1.times-1.1', { a: 0, b: 0 }], ['d1.times-0.1', { a: 10, b: 0 }], ['d1.hundred-1.3', { a: 10, b: 0 }], ['d1.hundred-0.2', { a: 20, b: 0 }], ['d1.fifty-3', { a: 20, b: 0 }], ['d1.fifty-2.3', { a: 26, b: 0 }], ['d1.fifty-1', { a: 26, b: 0 }], ['d1.fifty+0.3', { a: 26, b: 50 }]] }); } },
      /* ---- back to the giant ---- */
      { a: 'e1-0.4', fi: 1, draw: function () {
        var u = F.lin('e1-0.4', 'e2'); giant({ yaw: -62 - 9 * u, pitch: 2.5, dist: 6.1, fov: 34, wind: 0.6, shake: 0, up: null, shift: [-0.26, 0.17] }); F.shade('r', 0.96); F.fill('#040814', 0.18);
        F.say('e1.july-0.6', 'e1.twenty-2.2', ['בחזרה', 'ליולי 1969'], { y: 420, s: 104 }); F.sum('e2-0.4', [['e1.twenty-0.8', 'הצלחת על הירח', '20', 'דציבלים'], ['e1.wide-1', 'הצלחת על הקרקע', '61', 'דציבלים'], ['e1.million-1.2', 'יחד, פי', '140', 'מיליון'], ['e1.billion-1.9', '19 ואט עושים עבודה של', '3', 'מיליארד']], { y: 260, step: 150, wide: 860 });
      } },
      { a: 'e2-0.4', fi: 1, draw: function () { var u = F.lin('e2-0.4', 'e2.hours'); giant({ yaw: -112 + 7 * u, pitch: 2, dist: 5.2, fov: 34, wind: 1, shake: 0.7, up: 1, far: 830, wave: 1, shift: [-0.17, 0.17] }); } },
      { a: 'e2.hours-1', fi: 0.8, draw: function () { F.clip('flag', { speed: 1 }); F.shade('r', 0.35); F.shade('t', 0.5); F.say('e2.hours-0.6', 'e2.shout-0.9', ['יותר משעתיים', 'בשידור חי'], { y: 170, s: 88, cs: [null, C.sun] }); } },
      { a: 'e2.shout-0.8', fi: 0.9, draw: function () {
        var a = F.go('e2.shout-0.7', 'e2.shout+0.3'), w = F.go('e2.sent-0.3', 'e2.mirror-0.1'), b = F.go('e2.mirror-1.4', 'e2.mirror-0.3'); F.space(); if (a > 0) F.window([430, 500, 270 * a], function () { fly('film/eagle-dish.jpg', { x: 1086 + 960 * 0 + 530 / 3.4, y: 1653 + 40 / 3.4, k: ln(3.4 + 0.02 * (F.t - F.at('e2.shout'))) }); });
        if (b > 0) F.window([1490, 500, 270 * b], function () { X.save(); X.translate(800, 0); giant({ yaw: -122, az: 180, pitch: 2, dist: 5.4, fov: 34, wind: 0.8, shake: 0, up: null, shift: [-0.18, 0.14] }); X.restore(); });
        if (w > 0) { X.save(); X.shadowColor = C.ice; X.shadowBlur = 18; N.ripple(X, 706, 560, 706 + 508 * w, 560, C.ice, { len: 92, amp: 24, ph: F.t * 1.5, w: 7 }); X.restore(); }
        F.say('e2.shout-0.4', 't1-0.4', ['לא צועקים.'], { side: 'c', y: 300, s: 88 }); F.say('e2.sent-0.2', 't1-0.4', ['מרכזים.'], { side: 'c', y: 410, s: 104, cs: [C.sun] });
      } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch6/sunset-dish', { z: [1.02, 1.08], dim: 0.66 }); F.take('t4-0.2', [['t1.one', 'הגל נמרח על כדור שגדל', 'במרחק כפול מגיע רבע.'], ['t2.two', 'צלחת לא מוסיפה אנרגיה', 'היא מרכזת אותה לכיוון אחד.'], ['t3.three', 'אלומה חזקה היא אלומה צרה', 'לכן חייבים לכוון אותה.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [560, 420, 60], draw: function () { F.space(); F.sim('t2-spread', { k: 'z', a: 't4-0.3', w: 680, h: 382, st: [['t4-0.3', { d: 700 }], ['t4+0.7', { d: 700 }], ['t4+2', { d: 1400 }]] }); } }
    ];
  }
});
