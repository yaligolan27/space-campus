/* Chapter 6, topic 5: the station that waits for a satellite. Four parts, by the steps of the topic: where to put it, how a dish follows a fast point, why the frequency changes, and a relay satellite instead of a station. The same snowy station near the pole runs through the film. */
FILM({
  name: 'התחנה שמחכה ללוויין',
  about: 'לוויין לא עוצר בשבילנו. לכן צריך לדעת איפה לחכות לו, ואיך לעקוב אחריו: למה תחנה ליד הקוטב פוגשת אותו כמעט בכל הקפה, למה הכי קשה לעקוב אחריו כשהוא בדיוק מעל הראש, למה התדר משתנה כשהוא חולף, ומתי עדיף לוויין ממסר. דוגמאות: סבאלברד, הלוויין IMAGE והרובר Curiosity.',
  sources: ['KSAT: Svalbard Satellite Station', 'NASA: Recovery of the IMAGE satellite, 2018', 'NASA: Tracking and Data Relay Satellites', 'NASA/JPL: Curiosity, communications with Earth'],
  clips: {
    relay: { url: 'https://images-assets.nasa.gov/video/GSFC_20140128_GPM_m11431_Data_Downpour/GSFC_20140128_GPM_m11431_Data_Downpour~orig.mp4', a: 41.9, d: 11.2, credit: 'NASA Goddard (הדמיה)' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 5 · חלק 1 מתוך 4', 'איפה מציבים תחנה'], ['a4-0.4', 'נושא 5 · חלק 1 מתוך 4 · דוגמה', 'סבאלברד, תחנה ליד הקוטב'], ['b1-0.4', 'נושא 5 · חלק 2 מתוך 4', 'לעקוב אחרי נקודה מהירה'], ['c1-0.4', 'נושא 5 · חלק 3 מתוך 4', 'למה התדר משתנה כשהלוויין חולף'],
    ['c3-0.4', 'נושא 5 · חלק 3 מתוך 4 · דוגמה', 'IMAGE, לוויין שנמצא לפי התדר שלו'], ['d1-0.4', 'נושא 5 · חלק 4 מתוך 4', 'לוויין ממסר במקום תחנה'], ['d3-0.4', 'נושא 5 · חלק 4 מתוך 4 · דוגמה', 'הרובר Curiosity במאדים'], ['r1-0.4', 'נושא 5 · התחנה שמחכה ללוויין', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic five: the station that waits for a satellite. A satellite never stops for us, and it never turns |back| back. So we have to know |where| where to wait for it, and how to |follow| follow it while it passes.',
      'נושא 5: התחנה שמחכה ללוויין. לוויין לא עוצר בשבילנו, ולא |back| חוזר אחורה. לכן צריך לדעת |where| איפה לחכות לו, ואיך |follow| לעקוב אחריו כשהוא עובר.', 1.0],
    ['s1', 'There are four parts. |one| First, where to put the station. |two| Then, how a dish follows a point that moves fast. |three| After that, why the frequency changes while the satellite passes. |four| And at the end, a relay satellite instead of a station.',
      'בסרטון יש ארבעה חלקים. |one| קודם נבחר איפה להציב את התחנה. |two| אחר כך נראה איך צלחת עוקבת אחרי נקודה מהירה. |three| אחרי זה, למה התדר משתנה כשהלוויין חולף. |four| ובסוף, לוויין ממסר במקום תחנה.', 1.4],
    ['a1', 'A station can talk to a satellite only when it stands high enough above the |horizon| horizon. On a map, this is a |circle| circle around the station, about nineteen hundred kilometres in every direction. When the satellite leaves the circle, the link |ends| ends.',
      'תחנה יכולה לדבר עם לוויין רק כשהוא מספיק גבוה |horizon| מעל האופק. על המפה זה |circle| עיגול סביב התחנה, בערך 1,900 קילומטר לכל כיוון. כשהלוויין יוצא מהעיגול, הקשר |ends| נגמר.', 1.2],
    ['a2', 'Our satellite flies from pole to pole, and under it the Earth |turns| turns. So most of its trips pass over other places. A station at our latitude meets it only |four| four times a day, and together that is |half| half an hour. But our pictures need more than |need| two hours.',
      'הלוויין שלנו טס מקוטב לקוטב, ומתחתיו כדור הארץ |turns| מסתובב. לכן רוב ההקפות עוברות מעל מקומות אחרים. תחנה בקו הרוחב שלנו פוגשת אותו רק |four| ארבע פעמים ביממה, וביחד זה |half| חצי שעה. אבל התמונות שלנו צריכות |need| יותר משעתיים.', 1.4],
    ['a3', 'Near the pole it is different. Almost |every| every trip passes there. One station in the far north gives us |ninety| ninety-seven minutes a day. With a second one, near the south pole, we have a hundred and |seventy| seventy-two. That is |enough| enough for all the pictures.',
      'ליד הקוטב זה אחרת. כמעט |every| כל הקפה עוברת שם. תחנה אחת בצפון הרחוק נותנת לנו |ninety| 97 דקות ביממה. עם תחנה שנייה, ליד הקוטב הדרומי, יש לנו |seventy| 172 דקות. זה |enough| מספיק לכל התמונות.', 1.4],
    ['a4', 'And this is really done. On the islands of |svalbard| Svalbard, north of Norway, more than a |hundred| hundred and sixty antennas stand on one frozen mountain. Satellites from all over the world send their pictures |down| down to them.',
      'וככה באמת עושים. באיי |svalbard| סבאלברד, מצפון לנורווגיה, עומדות יותר |hundred| ממאה ושישים אנטנות על הר קפוא אחד. לוויינים מכל העולם מורידים |down| אליהן את התמונות שלהם.', 3.15,
      'וככה באמת עושים. באיי סבאלברד, מצפון לנורווגיה, עומדות יותר מ-160 אנטנות על הר קפוא אחד. לוויינים מכל העולם מורידים אליהן את התמונות שלהם.'],
    ['b1', 'The beam of a five metre dish is only half a degree |wide| wide, just as wide as the |moon| Moon looks in the sky. So the dish has to keep |turning| turning, and point at the satellite all along the pass. The station knows the orbit in advance, so it knows where to look. This is called |tracking| tracking.',
      'האלומה של צלחת בקוטר 5 מטרים רחבה רק |wide| חצי מעלה, בדיוק כמו הרוחב של |moon| הירח בשמיים. לכן הצלחת צריכה |turning| להסתובב כל הזמן, ולכוון אל הלוויין לאורך כל המעבר. התחנה מכירה את המסלול מראש, ולכן היא יודעת לאן להסתכל. לזה קוראים |tracking| עקיבה.', 2.6],
    ['b2', 'The |best| best pass is also the hardest to follow: when the satellite flies straight over our heads. Think of a |bird| bird that flies above you. When it is exactly over your head, you have to turn |around| around all at once. The |dish| dish has to do the same, but its motor is too slow. For twenty-six |seconds| seconds, the link is lost.',
      'דווקא |best| המעבר הטוב ביותר הוא הקשה ביותר למעקב: כשהלוויין עובר בדיוק מעל הראש. חשבו על |bird| ציפור שעפה מעליכם. כשהיא בדיוק מעל הראש, צריך |around| להסתובב אליה בבת אחת. גם |dish| הצלחת צריכה לעשות את זה, אבל המנוע שלה איטי מדי. למשך 26 |seconds| שניות הקשר נקטע.', 1.2],
    ['b3', 'The solution is one more |axis| axis. Before such a pass, it tilts the whole dish a few |degrees| degrees to the side. Now the satellite no longer passes exactly over the middle, and the dish follows it |calmly| calmly.',
      'הפתרון הוא |axis| ציר נוסף. לפני מעבר כזה הוא מטה את כל הצלחת |degrees| כמה מעלות הצידה. עכשיו הלוויין כבר לא עובר בדיוק מעל המרכז, והצלחת עוקבת אחריו |calmly| בלי למהר.', 5.2],
    ['c1', 'When an |ambulance| ambulance comes closer, its siren sounds higher. When it drives away, the siren sounds |lower| lower. The same happens to radio waves. As the satellite comes |closer| closer, the waves are squeezed, and we receive a higher frequency. As it moves |away| away, they are stretched, and the frequency is lower. This is the |doppler| Doppler effect.',
      'כשאמבולנס |ambulance| מתקרב, הסירנה שלו נשמעת גבוהה יותר. כשהוא מתרחק, היא נשמעת |lower| נמוכה יותר. אותו דבר קורה לגלי רדיו. כשהלוויין |closer| מתקרב, הגלים נדחסים, ואנחנו קולטים תדר גבוה יותר. כשהוא |away| מתרחק, הם נמתחים, והתדר נמוך יותר. לזה קוראים |doppler| אפקט דופלר.', 2.8],
    ['c2', '|start| At the start of a pass, our satellite comes closer at almost seven kilometres a second, and the frequency is a little too high. When it is |closest| closest to us, the frequency is exactly right. After that, it is too |low| low. The receiver has to follow this change all the |time| time, or it loses the signal.',
      '|start| בתחילת המעבר הלוויין שלנו מתקרב כמעט ב-7 קילומטר בשנייה, והתדר קצת גבוה מדי. כשהוא |closest| הכי קרוב אלינו, התדר מדויק. אחר כך הוא |low| נמוך מדי. המקלט צריך לעקוב אחרי השינוי |time| כל הזמן, אחרת הוא מאבד את האות.', 1.4],
    ['c3', 'This change can also |tell| tell us which satellite we hear. In twenty eighteen, a small station at home was looking for one satellite, and picked up |another| another. The change in the frequency fitted the orbit of |image| IMAGE, a NASA satellite that had been silent for |twelve| twelve years. Everybody had given up on it, and it was still |alive| alive.',
      'השינוי הזה גם |tell| מגלה לנו איזה לוויין אנחנו שומעים. ב-2018 חיפשו מתחנה ביתית קטנה לוויין אחד, וקלטו |another| לוויין אחר. השינוי בתדר התאים למסלול של |image| IMAGE, לוויין של נאס"א ששתק |twelve| 12 שנה. כולם כבר ויתרו עליו, והוא עדיין היה |alive| חי.', 4.4],
    ['d1', 'There is also another way: not to wait on the ground at all. A |relay| relay satellite stands thirty-six thousand kilometres above the |equator| equator. A few of these around the Earth see our satellite almost all the |time| time, and pass the signal on to the ground. This is how the space |station| station stays in touch.',
      'יש גם דרך אחרת: בכלל לא לחכות על הקרקע. |relay| לוויין ממסר עומד 36 אלף קילומטר מעל |equator| קו המשווה. כמה כאלה סביב כדור הארץ רואים את הלוויין שלנו כמעט |time| כל הזמן, ומעבירים את האות הלאה, אל הקרקע. כך |station| תחנת החלל שומרת על קשר רצוף.', 1.4],
    ['d2', 'So why not use it for |everything| everything? Because it is |far| far away: forty thousand kilometres, and not two thousand. The signal is hundreds of times |weaker| weaker. Our small dish could only send |slowly| slowly, and half of the pictures would stay in the |memory| satellite. So a relay is good for |urgent| urgent commands, and ground stations are better for pictures.',
      'אז למה לא להעביר דרכו |everything| הכול? כי הוא |far| רחוק: 40 אלף קילומטר, ולא אלפיים. האות חלש |weaker| פי מאות. עם הצלחת הקטנה שלנו אפשר לשדר אליו רק |slowly| לאט, וחצי מהתמונות יישארו |memory| בלוויין. לכן לוויין ממסר טוב |urgent| לפקודות דחופות, ותחנות על הקרקע טובות יותר לתמונות.', 1.6],
    ['d3', 'On Mars it is the other way around. The rover |curiosity| Curiosity has little electricity and a small antenna, and the Earth is hundreds of millions of |kilometres| kilometres away. So it sends almost everything to satellites that pass a few hundred kilometres |above| above it, and they send it on with a big |big| dish.',
      'במאדים זה הפוך. לרובר |curiosity| Curiosity יש מעט חשמל ואנטנה קטנה, וכדור הארץ רחוק ממנו מאות מיליוני |kilometres| קילומטרים. לכן הוא משדר כמעט הכול ללוויינים שעוברים כמה מאות קילומטרים |above| מעליו, והם שולחים את זה הלאה עם |big| צלחת גדולה.', 5.4],
    ['r1', "Let's go over it once more. |one| We wait near the poles, because almost every trip passes there. |two| The dish follows the satellite all along the pass, and straight above is the hardest place. |three| The frequency is higher when it comes closer, and lower when it moves away. |four| And relay satellites are almost always in touch, but slow.",
      'נסכם. |one| מחכים ליד הקטבים, כי כמעט כל הקפה עוברת שם. |two| הצלחת עוקבת אחרי הלוויין לאורך כל המעבר, והכי קשה כשהוא בדיוק מעליה. |three| התדר גבוה יותר כשהוא מתקרב, ונמוך יותר כשהוא מתרחק. |four| ולווייני ממסר נמצאים בקשר כמעט תמיד, אבל הקצב איטי.', 1.8],
    ['r2', "And now it's your |turn| turn. In the first |sim| demonstration, you move one station between the equator and the pole. First, try to |guess| guess. A station at our latitude meets the satellite four times a day. On the |equator| equator, will it be more, or less?",
      'עכשיו |turn| תורכם. בהדגמה |sim| הראשונה אתם מזיזים תחנה אחת בין קו המשווה לקוטב. קודם נסו |guess| לנחש. תחנה בקו הרוחב שלנו פוגשת את הלוויין 4 פעמים ביממה. על |equator| קו המשווה זה יהיה יותר, או פחות?', 3.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, TAU = 2 * Math.PI, SUN = C.sun, GREY = '#a9b8d4', HOME = [20, 32], SVAL = [15.4, 78.2], ANT = [2.5, -72], i;
    function soft(u) { u = F.clamp(u); return u * u * (3 - 2 * u); }
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function key(l, t) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), t == null ? F.t : t).v; }
    function lin(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }, 'lin']; }), F.t).v; }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function sat(x, y, dist, more, o) { F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * F.t) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }

    /* ---- the orbit stands still and the Earth turns inside it ----  U: degrees flown since the satellite crossed the equator over longitude o.w (one day: DAY degrees)
       o: { places: [[lon, lat, colour, alpha]], cam, paint: the ground tracks since this U are painted on the Earth, orbit: 0..1, tail, link, cut: a function that draws over it } */
    var DAY = 86400 * N.W, TRK = []; for (i = 0; i <= DAY; i += 4) TRK.push(N.track(i % 360, -24.65 * Math.floor(i / 360)));
    var ARC = N.arc(10), IN = {}; function inside(p) { var k = p[0] + '/' + p[1]; return IN[k] || (IN[k] = TRK.map(function (g) { return N.far(p, g) < ARC; })); }
    function rgba(c, a) { var h = S.hex(c); return 'rgba(' + h.map(function (v) { return Math.round(v * 255); }).join(',') + ',' + a + ')'; }
    function world(U, o) {
      F.scene3(function (c) {
        var w = o.w || 0, cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: 768, h: 432, yaw: -38, pitch: 18, dist: 4.5, fov: 34, at: [0, 0, 0], upz: 1 }, o.cam)), q = S.turn([0, 0, 1], 24.65 * U / 360), u, inc = 98.2 * D, ring = [], tail = [], up = function (g, r) { return S.apply(q, S.ll(g[0], g[1], r || 1.004)); };
        function on(v) { var a = v * D, x = Math.cos(a), y = Math.sin(a) * Math.cos(inc), k = w * D; return S.scale([x * Math.cos(k) - y * Math.sin(k), x * Math.sin(k) + y * Math.cos(k), Math.sin(a) * Math.sin(inc)], 1.11); }
        if (o.stars !== false) S.stars(c, cam, { a: 0.6 }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, q)], sun: S.ll(o.sun ? o.sun[0] : w - 60, o.sun ? o.sun[1] : 14), shadow: 0, amb: o.amb == null ? 0.3 : o.amb });
        if (o.paint > 0) { var last = Math.min(TRK.length - 1, Math.floor(U / 4)), pts = []; for (u = 0; u <= last; u++) pts.push(up(TRK[u])); c.save(); c.globalAlpha *= o.paint; N.line(c, cam, pts, 'rgba(255,255,255,.55)', 1.3); c.restore(); }
        var sp = on(U), b = cam.at(sp), seen = N.seen(cam, sp);
        (o.places || []).forEach(function (p) {
          var al = p[3] == null ? 1 : p[3]; if (al <= 0) return; var at = up(p, 1), z = cam.at(at), circ = N.circle(p[0], p[1], ARC).map(function (v) { return S.apply(q, v); }), hot = S.dot(S.unit(sp), S.unit(at)) > Math.cos(ARC * D); c.save(); c.globalAlpha *= al;
          if (circ.every(function (v) { return N.seen(cam, v); })) { c.fillStyle = rgba(p[2], hot && o.link !== false ? 0.3 : 0.14); c.beginPath(); circ.forEach(function (v, j) { var g = cam.at(v); c[j ? 'lineTo' : 'moveTo'](g[0], g[1]); }); c.closePath(); c.fill(); }
          N.line(c, cam, circ, p[2], hot ? 3.2 : 2.2);
          if (o.paint > 0) { var flags = inside(p), run = [], end = Math.min(TRK.length - 1, Math.floor(U / 4)); for (u = 0; u <= end + 1; u++) { if (u <= end && flags[u]) run.push(up(TRK[u], 1.006)); else if (run.length) { if (run.length > 1) N.line(c, cam, run, p[2], 3.4); run = []; } } }
          if (z && N.seen(cam, at)) { if (hot && b && seen && o.link !== false) { c.save(); c.setLineDash([6, 5]); c.strokeStyle = SUN; c.lineWidth = 2.6; c.beginPath(); c.moveTo(z[0], z[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); } c.fillStyle = '#fff'; c.beginPath(); c.arc(z[0], z[1], o.dot || 4.4, 0, 7); c.fill(); } c.restore();
        });
        if (o.orbit !== 0) { c.save(); c.globalAlpha *= o.orbit == null ? 1 : o.orbit; for (u = 0; u <= 360; u += 3) ring.push(on(u)); c.save(); c.shadowColor = 'rgba(255,211,107,.7)'; c.shadowBlur = 10; N.line(c, cam, ring, 'rgba(255,226,160,.85)', 2.2, null, 'rgba(255,255,255,0.22)'); c.restore(); for (u = 0; u <= 44; u += 2) tail.push(on(U - u)); N.line(c, cam, tail, SUN, 4, null, 'rgba(255,211,107,0.35)'); if (b && seen) { c.fillStyle = 'rgba(255,211,107,.3)'; c.beginPath(); c.arc(b[0], b[1], 12, 0, 7); c.fill(); c.fillStyle = SUN; c.beginPath(); c.arc(b[0], b[1], 6, 0, 7); c.fill(); } c.restore(); }
        world.at = {}; (o.marks || []).forEach(function (m) { var v = up(m[1], 1), g = cam.at(v); world.at[m[0]] = g && N.seen(cam, v) ? [g[0] * 2.5, g[1] * 2.5] : null; }); if (o.cut) o.cut(c, cam, q);
      });
    }
    /* the day as a line, from hour 0 to hour 24: a mark for every pass that was already flown. rows: [[place, colour, name]] */
    var DAYS = {}; function passes(p) { var k = p[0] + '/' + p[1]; return DAYS[k] || (DAYS[k] = N.day([p], 10, 0)); }
    function strip(rows, U, y, al) {
      var x0 = 110, w = 1180, h = 46; alpha(al, function () {
        rows.forEach(function (r, j) { var yy = y + j * (h + 16); X.fillStyle = 'rgba(255,255,255,.1)'; X.beginPath(); X.roundRect(x0, yy, w, h, 8); X.fill(); passes(r[0]).list[0].forEach(function (p) { if (p.t * N.W > U) return; X.fillStyle = r[1]; X.fillRect(x0 + w * p.t / 86400, yy, Math.max(5, w * p.len / 86400), h); }); if (r[2]) F.text(r[2], x0 + w + 28, yy + 36, { s: 40, w: 700, a: 'left', c: r[1] }); });
        var bot = y + rows.length * (h + 16) - 16; [0, 6, 12, 18, 24].forEach(function (k) { F.text(String(k), x0 + w * k / 24, bot + 44, { s: 34, w: 600, a: 'center', c: GREY, ltr: true }); }); F.text('שעות', x0 + w + 28, bot + 44, { s: 34, w: 600, a: 'left', c: GREY });
        if (U < DAY - 1) { X.fillStyle = '#ffffff'; X.fillRect(x0 + w * U / DAY - 2, y - 10, 4, bot - y + 20); }
      });
    }
    /* minutes of talk a day, to scale: 7 of the screen's units are a minute */
    function minutes(y, v, u, c, name, al, open) { var w = v * 7 * soft(u); alpha(al, function () { X.beginPath(); X.roundRect(110, y, Math.max(4, w), 62, 10); if (open) { X.strokeStyle = c; X.lineWidth = 5; X.setLineDash([16, 12]); X.stroke(); } else { X.fillStyle = c; X.fill(); } F.text(name, 110 + Math.max(4, w) + 24, y + 47, { s: 46, w: 800, a: 'left', c: c, al: F.clamp((u - 0.55) * 3) }); }); }

    /* ---- the station from the side, to scale: 0.28 of the screen's units are a kilometre ---- */
    var KM = 0.28, TOP = [640, 640], RE = 6378 * KM, OR = 7078 * KM, CY = TOP[1] + RE;
    function place(s, o) { var a = s * 360 / 5926 * D, y = o || TOP[1]; return [TOP[0] + OR * Math.sin(a), y + RE - OR * Math.cos(a)]; }
    function ground(y, orbit) {
      var g, cy = y + RE; F.space(); g = X.createRadialGradient(TOP[0], cy, RE - 8, TOP[0], cy, RE + 84); g.addColorStop(0, 'rgba(120,190,255,.6)'); g.addColorStop(0.25, 'rgba(90,160,255,.22)'); g.addColorStop(1, 'rgba(90,160,255,0)'); X.fillStyle = g; X.fillRect(0, y - 220, 1920, 1300 - y);
      g = X.createLinearGradient(0, y, 0, y + 250); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.24, '#143554'); g.addColorStop(1, '#0a1730'); X.fillStyle = g; X.beginPath(); X.arc(TOP[0], cy, RE, 0, 7); X.fill();
      if (orbit !== false) { X.save(); X.strokeStyle = 'rgba(255,255,255,.34)'; X.lineWidth = 3; X.setLineDash([14, 14]); X.beginPath(); X.arc(TOP[0], cy, OR, -Math.PI / 2 - 24 * D, -Math.PI / 2 + 24 * D); X.stroke(); X.restore(); }
    }
    function dish(p, q, c, k) { k = k || 1; var a = Math.atan2(q[1] - (p[1] - 34 * k), q[0] - p[0]); X.save(); X.translate(p[0], p[1] - 34 * k); X.scale(k, k); X.strokeStyle = '#dfe6f2'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.moveTo(-20, 36); X.lineTo(20, 36); X.stroke(); X.rotate(a); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(16, -32); X.quadraticCurveTo(-26, 0, 16, 32); X.quadraticCurveTo(-4, 0, 16, -32); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(-4, 0); X.lineTo(26, 0); X.stroke(); X.restore(); F.dot(p[0] + 27 * k * Math.cos(a), p[1] - 34 * k + 27 * k * Math.sin(a), 6 * k, c); }

    /* ---- the station in the polar night: white domes on the snow, northern lights, and one dish that we see ---- */
    var AU = document.createElement('canvas'); AU.width = 480; AU.height = 270;
    function aurora(t, al, dy) {
      var g = AU.getContext('2d'), i; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 480, 270); g.globalCompositeOperation = 'lighter';
      [[0.5, 1, '96,255,176'], [0.32, 0.6, '90,236,214']].forEach(function (b, k) { for (i = 0; i < 260; i++) {
        var u = i / 259, x = u * 520 - 20 + 16 * Math.sin(u * 9 + t * 0.21 + k * 2), foot = 270 * (b[0] + 0.075 * Math.sin(u * 5.1 + t * 0.13 + k) + 0.03 * Math.sin(u * 12.7 - t * 0.19)), h = 270 * (0.34 + 0.12 * Math.sin(u * 8.3 - t * 0.1 + k)), lit = b[1] * Math.pow(0.5 + 0.5 * Math.sin(u * 7.3 + t * 0.16 + k * 1.7), 1.3) * (0.74 + 0.26 * Math.sin(u * 83 + t * 0.7) * Math.sin(u * 31 - t * 0.4)), gr = g.createLinearGradient(0, foot, 0, foot - h);
        gr.addColorStop(0, 'rgba(' + b[2] + ',0)'); gr.addColorStop(0.08, 'rgba(' + b[2] + ',' + 0.62 * lit + ')'); gr.addColorStop(0.42, 'rgba(70,190,150,' + 0.24 * lit + ')'); gr.addColorStop(1, 'rgba(150,80,220,0)'); g.fillStyle = gr; g.fillRect(x, foot - h, 3.4, h);
      } });
      X.save(); X.setTransform(1, 0, 0, 1, 0, 0); var W = X.canvas.width, H = X.canvas.height; X.globalAlpha *= al == null ? 1 : al; X.globalCompositeOperation = 'lighter'; X.imageSmoothingQuality = 'high'; X.drawImage(AU, 0, (dy || 0) * H, W, H); X.restore();
    }
    var DOMES = [[7, 6.4, 1.5], [11, -5.6, 1.9], [17, 2.6, 1.5], [20, 11, 2], [24, -10, 1.6], [29, 3, 1.9], [34, 13, 1.5], [38, -5, 1.7], [44, 7, 1.6], [50, -15, 1.9], [4, 12.5, 1.2], [58, 1, 1.8], [62, 19, 1.7], [3, -10.5, 1.3]], ROCKS = [[46, 0.8, '#4a6490', '#15233e', 3], [26, 1.7, '#6c8ab4', '#1c2f50', 8]], K = 1.55, HUB = [0, 0, 0.35];
    /* o: { cam, az, el: where the dish looks, turn: a turn of the whole mount, open: 0..1 its dome is glass, dome: false = no dome, domes: false = no others, pan, aur, before, over } */
    function polar(o) {
      F.scene3(function (c) {
        var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: 768, h: 432, yaw: 180, pitch: 4, dist: 15, fov: 42, at: [0, 0, 2.8], upz: 1, shift: [0, 0.17] }, o.cam)), hz = cam.at([5e4, 0, 0]), y = hz ? hz[1] : 300, i, k, g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#040817'); g.addColorStop(0.7, '#0a1930'); g.addColorStop(1, '#17304d'); c.fillStyle = g; c.fillRect(0, 0, 768, 432); S.stars(c, cam, { a: 1 }); if (o.aur !== 0) aurora(F.t, o.aur == null ? 1 : o.aur, y / 432 - 0.66);
        ROCKS.forEach(function (m) { var gm = c.createLinearGradient(0, y - m[0], 0, y + 4); gm.addColorStop(0, m[2]); gm.addColorStop(1, m[3]); c.fillStyle = gm; c.beginPath(); c.moveTo(0, y + 4); for (i = 0; i <= 256; i++) { var u = i / 256 * 6.5 * m[1] + (o.pan || 0) * m[1] + m[4], r = 0, a = 1; for (k = 0; k < 5; k++) { r += a * (1 - Math.abs(Math.sin(u * Math.pow(1.93, k) * 0.7 + m[4] * (k + 1)))); a *= 0.5; } c.lineTo(i * 3, y - m[0] * (0.05 + 0.6 * r)); } c.lineTo(768, y + 4); c.closePath(); c.fill(); });
        var it = [N.land(900, '#3a4c70')], dome = { c: '#a9b9d6', r: 0.75 }, open = o.open || 0; function add(m, p, s, x) { it.push(Object.assign({ m: m, M: S.mat(p, null, s), sz: [1, 1, 1] }, x)); }
        if (o.before) o.before(c, cam); if (o.many) for (i = 0; i < 44; i++) { var dx = 52 + 170 * Math.pow(F.rnd(i, 11), 1.2), dy = (F.rnd(i, 12) - 0.5) * 1.05 * dx, dr = 1.4 + 0.7 * F.rnd(i, 13); add('ball', [dx, dy, dr * 0.8], dr, dome); } if (o.items) it = it.concat(o.items); if (o.domes !== false) DOMES.forEach(function (d, j) { if (o.clear && (j === 1 || j === 13)) return; add('ball', [d[0], d[1], d[2] * 0.8], d[2], dome); add('rod', [d[0], d[1], 0.2], [d[2] * 0.72, d[2] * 0.72, 0.6], { c: '#46536d', r: 0.8 }); });
        if (o.station !== false) add('rod', [0, 0, 0.2], [2.1, 2.1, 0.5], { c: '#46536d', r: 0.8 }); if (o.station === false) o.dome = null; else if (open > 0 || o.dome === false) it = it.concat(S.move(N.station(o.az || 0, o.el == null ? 40 : o.el, K, { c: '#cfdcf2' }), HUB, o.turn || null)); if (o.dome !== false && o.dome !== null) { if (open < 1) add('ball', [0, 0, 2.05], 2.6, open > 0 ? Object.assign({ a: 1 - open, noShadow: true }, dome) : dome); if (open > 0) add('ball', [0, 0, 2.05], 2.6, { c: '#bcd6ff', r: 0.2, k: 6, a: 0.14 * open, noShadow: true }); }
        S.draw(c, { cam: cam, items: it, sun: [-0.35, 0.5, 0.62], shine: 0.1, amb: 0.34 }); if (o.over) o.over(c, cam); polar.cam = cam;
      });
    }

    /* ---- following a pass ----  the same motor as in the demonstration: 5 degrees a second, and the satellite is lost when the dish is a quarter of a degree away from it.
       plan(max, tilt)(z): where the dish looks at second z of the pass, in the axes of its own mount */
    var PLANS = {}, Q90 = S.turn([0, 0, 1], 90), AX = [0, 0, HUB[2] + 1.05 * K];
    function plan(max, tilt) {
      var k = max + '/' + tilt, T = tilt * D, H = 150, dt = 0.25, o = [], az = null, last = null, z; if (PLANS[k]) return PLANS[k];
      for (z = -H; z <= H; z += dt) { var q = N.pass(max, z).p, m = [q[0], q[1] * Math.cos(T) + q[2] * Math.sin(T), -q[1] * Math.sin(T) + q[2] * Math.cos(T)], a = Math.atan2(m[1], m[0]) / D, e = Math.asin(F.clamp(m[2], -1, 1)) / D; if (last != null) { while (a - last > 180) a -= 360; while (a - last < -180) a += 360; } last = a; if (az == null) az = a; else az += Math.max(-5 * dt, Math.min(5 * dt, a - az)); var er = Math.acos(Math.max(-1, Math.min(1, Math.cos((a - az) * D) * Math.pow(Math.cos(e * D), 2) + Math.pow(Math.sin(e * D), 2)))) / D; o.push([az, e, er < 0.25, a]); }
      return PLANS[k] = function (z) { var u = Math.max(0, Math.min(o.length - 1.001, (z + H) / dt)), j = Math.floor(u), f = u - j, A = o[j], B = o[j + 1]; return { az: A[0] + (B[0] - A[0]) * f, el: A[1] + (B[1] - A[1]) * f, ok: A[2], want: A[3] + (B[3] - A[3]) * f }; };
    }
    /* o: { max, tilt, z: the second of the pass, cam, rr: how far the way of the satellite is drawn, hands: 0..1 two hands on the snow, that of the satellite and that of the dish, clock, base } */
    function follow(o) {
      var pl = plan(o.max, o.lean == null ? o.tilt || 0 : o.lean), at = pl(o.z), Q = S.mul(Q90, S.turn([1, 0, 0], o.tilt || 0)), RR = o.rr || 6, dir = S.apply(Q, [Math.cos(at.el * D) * Math.cos(at.az * D), Math.cos(at.el * D) * Math.sin(at.az * D), Math.sin(at.el * D)]), hub = S.add(HUB, S.apply(Q, [0, 0, 1.05 * K])), items = [], h = o.hands || 0;
      function sky(z) { return S.add(AX, S.apply(Q90, N.pass(o.max, z).p), RR); }
      if (h > 0) { items.push({ m: 'ring', M: S.mat([0, 0, 0.06], null, [3.5, 3.5, 0.5]), sz: [1, 1, 1], c: '#dfe8f8', e: '#dfe8f8', ek: 0.35, a: h, noShadow: true }); [[at.want + 90, SUN], [at.az + 90, '#ffffff']].forEach(function (q, j) { var a = q[0] * D, v = [Math.cos(a), Math.sin(a), 0]; items.push({ m: 'box', M: S.mat(S.add([0, 0, 0.1 + 0.06 * j], v, 2.75), S.turn([0, 0, 1], q[0]), [1.7, 0.2, 0.08]), sz: [1, 1, 1], c: q[1], e: q[1], ek: 0.8, a: h, noShadow: true }); }); }
      polar({ cam: Object.assign({ yaw: 184, pitch: 4, dist: 17, at: [0, 0, 3.7], shift: [-0.17, 0.06], fov: 40 }, o.cam), pan: o.pan == null ? 0.7 : o.pan, aur: o.aur == null ? 0.8 : o.aur, dome: false, domes: o.domes, clear: true, items: items, az: at.az, el: at.el, turn: Q, over: function (c, cam) {
        var z, last = null, f = cam.at(S.add(hub, dir, 1.0 * K)), e = cam.at(S.add(hub, dir, RR)), sp = sky(o.z), b = cam.at(sp), al = o.path == null ? 1 : o.path; c.save(); c.globalAlpha *= al; c.lineCap = 'round';
        for (z = -150; z <= 150; z += 2) { var g = cam.at(sky(z)), done = z <= o.z, ok = pl(z).ok; if (last && g) { c.strokeStyle = !done ? 'rgba(255,255,255,.3)' : ok ? C.mint : C.coral; c.lineWidth = done ? 2.6 : 1.4; c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(g[0], g[1]); c.stroke(); } last = g; }
        if (f && e) { c.save(); c.globalAlpha *= at.ok ? 0.85 : 0.6; c.strokeStyle = at.ok ? C.mint : C.coral; c.shadowColor = c.strokeStyle; c.shadowBlur = 10; c.lineWidth = 3.4; if (!at.ok) c.setLineDash([7, 7]); c.beginPath(); c.moveTo(f[0], f[1]); c.lineTo(e[0], e[1]); c.stroke(); c.restore(); }
        if (al > 0.5) S.draw(c, { cam: cam, items: S.move(S.sat({ wing: 15 }), sp, S.turn([0, 1, 0], 180), 0.3), sun: [-0.4, -0.6, 0.62], shine: 0.5, amb: 0.5, shadow: 0 }); c.restore();
        follow.sat = b && [b[0] * 2.5, b[1] * 2.5]; follow.hand = [at.want + 90, at.az + 90].map(function (a) { var g = cam.at([4 * Math.cos(a * D), 4 * Math.sin(a * D), 0.1]), m = cam.at([0, 0, 0.1]); return g && [g[0] * 2.5, g[1] * 2.5, g[0] - m[0]]; }); if (o.over) o.over(c, cam, hub, Q);
      } }); return at;
    }
    /* somebody in a parka who points at a bird with the hand. face: where the body is turned (degrees), to: the place at which the hand points, k: the size */
    function folk(face, to, k, rest) {
      var q = S.turn([0, 0, 1], face), it = [], red = '#b9462f', navy = '#26345a', skin = '#e2b594'; function at(p) { return S.scale(S.apply(q, p), k); }
      function part(m, p, s, c, qq) { it.push({ m: m, M: S.mat(p, qq || q, s.map(function (v) { return v * k; })), sz: [1, 1, 1], c: c, r: 0.9 }); }
      function limb(a, b, r, c) { var d = S.add(b, a, -1); it.push({ m: 'rod', M: S.mat(S.scale(S.add(a, b), 0.5), S.toZ(d), [r * k, r * k, S.len(d)]), sz: [1, 1, 1], c: c, r: 0.9 }); part('ball', a, [r, r, r], c); part('ball', b, [r, r, r], c); }
      [-1, 1].forEach(function (s) { limb(at([0, 0.095 * s, 0.86]), at([0.01, 0.11 * s, 0.12]), 0.078, navy); part('box', at([0.05, 0.11 * s, 0.05]), [0.28, 0.12, 0.1], '#1b2233'); });
      part('ball', at([0, 0, 0.92]), [0.15, 0.2, 0.15], red); part('rod', at([0, 0, 1.12]), [0.155, 0.205, 0.44], red); part('ball', at([0, 0, 1.36]), [0.16, 0.22, 0.17], red); limb(at([0, -0.2, 1.4]), at([0, 0.2, 1.4]), 0.085, red);
      limb(at([0, 0.265, 1.4]), at([0.03, 0.32, 1.12]), 0.058, red); limb(at([0.03, 0.32, 1.12]), at([0.12, 0.29, 0.9]), 0.05, red); part('ball', at([0.14, 0.285, 0.86]), [0.05, 0.05, 0.06], navy);
      var sh = at([0, -0.265, 1.4]), d = S.unit(S.add(to, sh, -1)), hand = S.add(sh, d, 0.62 * k), up = Math.min(62, Math.asin(F.clamp(d[2], -1, 1)) / D), hq = S.mul(q, S.turn([0, 1, 0], -up * 0.75)), hc = at([0, 0, 1.68]); if (rest) { up = 0; hq = q; limb(at([0, -0.265, 1.4]), at([0.03, -0.32, 1.12]), 0.058, red); limb(at([0.03, -0.32, 1.12]), at([0.12, -0.29, 0.9]), 0.05, red); part('ball', at([0.14, -0.285, 0.86]), [0.05, 0.05, 0.06], navy); } else { limb(sh, hand, 0.052, red); part('ball', S.add(hand, d, 0.05 * k), [0.05, 0.05, 0.05], navy); }
      function hd(p) { return S.add(hc, S.scale(S.apply(hq, p), k)); } limb(at([0, 0, 1.45]), at([0, 0, 1.58]), 0.07, red); part('ball', hd([0.02, 0, 0]), [0.115, 0.1, 0.125], skin, hq); part('ball', hd([-0.03, 0, 0.022]), [0.125, 0.122, 0.135], navy, hq); part('ball', hd([0.137, 0, -0.01]), [0.03, 0.02, 0.02], skin, hq);
      return { items: it, hand: S.add(hand, d, 0.1 * k) };
    }
    /* a gull at p that flies toward +y */
    function gull(p, k) {
      var f = Math.sin(F.t * 7.5), it = [], w = '#f4f7fb'; function add(m, a, s, q, c) { it.push({ m: m, M: S.mat(S.add(p, a, k), q || null, s.map(function (v) { return v * k; })), sz: [1, 1, 1], c: c || w, r: 0.9, noShadow: true }); }
      add('ball', [0, 0, 0], [0.085, 0.3, 0.08]); add('ball', [0, 0.27, 0.03], [0.06, 0.09, 0.06]); add('cone', [0, 0.38, 0.02], [0.02, 0.02, 0.09], S.toZ([0, 1, 0]), '#ffb04a'); add('box', [0, -0.34, 0.01], [0.13, 0.18, 0.015]);
      [1, -1].forEach(function (s) { var a = (14 + 24 * f) * D, b = (4 - 26 * f) * D, e = [0.4 * s * Math.cos(a), 0, 0.4 * Math.sin(a)], g = S.add(e, [0.42 * s * Math.cos(b), -0.1, 0.42 * Math.sin(b)]); add('box', S.scale(e, 0.5), [0.42, 0.2, 0.02], S.turn([0, 1, 0], -s * a / D)); add('box', S.scale(S.add(e, g), 0.5), [0.46, 0.14, 0.016], S.mul(S.turn([0, 0, 1], -s * 13), S.turn([0, 1, 0], -s * b / D)), '#dfe5ee'); });
      return it;
    }

    /* ---- waves from something that moves ----  src(t): where it is at the time t, ear: who listens, v: the speed of the waves. In the drawing the squeeze is five thousand times too strong. */
    function sent(src, ear, v, t) { var e = t, j; for (j = 0; j < 14; j++) { var a = src(e); e = t - Math.hypot(a[0] - ear[0], a[1] - ear[1]) / v; } return e; }
    /* the wave as it is heard, at the right under the words: short waves are a high tone */
    function trace(src, ear, v, T, y, name, al) {
      if (al <= 0) return; var x0 = 1200, x1 = 1792, V = 170, last = null, x, w = 46; X.save(); X.globalAlpha *= al; X.lineWidth = 7; X.lineCap = 'round'; X.lineJoin = 'round';
      for (x = x1; x >= x0; x -= 4) { var t = F.t - (x1 - x) / V, e = sent(src, ear, v, t), k = (e - sent(src, ear, v, t - 0.05)) / 0.05, q = [x, y - w * Math.sin(TAU * e / T)]; if (last) { X.strokeStyle = tone(k); X.globalAlpha = al * F.clamp((x - x0) / 160); X.beginPath(); X.moveTo(last[0], last[1]); X.lineTo(q[0], q[1]); X.stroke(); } last = q; }
      X.restore(); F.text(name, 1792, y + w + 66, { s: 40, w: 700, c: GREY, al: al });
    }
    function tone(k) { return k > 1.04 ? C.ice : k < 0.96 ? C.coral : '#ffffff'; }
    /* an ambulance on a road that lies along y. p: its middle on the ground */
    function ambulance(p) {
      var q = S.turn([0, 0, 1], 90), it = [], w = '#eef2f8', on = Math.sin(F.t * 13) > 0; function box(a, s, c, e, k) { it.push({ m: 'box', M: S.mat(S.add(p, S.apply(q, a)), q, s), sz: [1, 1, 1], c: c, r: 0.7, e: e, ek: k }); }
      box([-0.75, 0, 1.36], [3.7, 2.0, 1.95], w); box([1.75, 0, 0.95], [1.5, 1.96, 1.1], w); box([1.3, 0, 1.9], [0.9, 1.9, 0.86], w); box([1.62, 0, 1.8], [0.44, 1.78, 0.62], '#1a2536'); [1, -1].forEach(function (s) { box([1.32, 0.96 * s, 1.86], [0.6, 0.03, 0.5], '#1a2536'); box([-0.75, 1.005 * s, 1.2], [3.7, 0.03, 0.34], '#d8402f'); box([1.75, 0.985 * s, 1.2], [1.5, 0.03, 0.34], '#d8402f'); box([1.05, 0.5 * s, 2.42], [0.34, 0.74, 0.2], '#a02018', '#ff4a30', (on ? s > 0 : s < 0) ? 1 : 0.25); box([2.52, 0.68 * s, 0.92], [0.05, 0.34, 0.24], '#fff3cf', '#fff3cf', 1); });
      box([2.54, 0, 0.55], [0.12, 1.96, 0.3], '#3a4357'); box([-2.62, 0, 0.55], [0.12, 1.96, 0.3], '#3a4357'); [1.6, -1.7].forEach(function (x) { [1, -1].forEach(function (s) { [[0.46, 0.34, '#10141d'], [0.22, 0.36, '#aab4c6']].forEach(function (g) { it.push({ m: 'rod', M: S.mat(S.add(p, S.apply(q, [x, 0.86 * s, 0.46])), S.mul(q, S.turn([1, 0, 0], 90)), [g[0], g[0], g[1]]), sz: [1, 1, 1], c: g[2], r: 0.8 }); }); }); });
      return it;
    }

    /* the change of the frequency along a pass right above, for a satellite h km high: from 1 to -1 of the largest change at 700 km, 10 degrees above the horizon */
    function slope(h, s) { var r = 6378 + h, n = Math.sqrt(398600 / r) / r, a = n * s, d = Math.sqrt(6378 * 6378 + r * r - 2 * 6378 * r * Math.cos(a)); return -6378 * r * n * Math.sin(a) / d / 6.66; }
    function low(h) { var r = 6378 + h, e = 10 * D, n = Math.sqrt(398600 / r) / r; return (Math.acos(6378 * Math.cos(e) / r) - e) / n; }
    function gx(s) { return 640 + s * 0.72; }
    function axes(y0, al) { alpha(al, function () { X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; X.setLineDash([14, 12]); X.beginPath(); X.moveTo(100, y0); X.lineTo(1190, y0); X.stroke(); X.setLineDash([]); F.text('התדר המדויק', 1190, y0 - 20, { s: 36, w: 700, c: '#dfe6f4', sh: true }); F.arrow([110, 880], [1180, 880], 'rgba(255,255,255,.6)', 4); F.text('זמן', 1190, 930, { s: 38, w: 700, c: GREY }); }); }
    function bend(y0, A, h, s, c) { var L = low(h), e, to = Math.min(s, L); if (to <= -L) return; X.save(); X.strokeStyle = c; X.lineWidth = 9; X.lineCap = 'round'; X.lineJoin = 'round'; X.shadowColor = c; X.shadowBlur = 14; X.beginPath(); X.moveTo(gx(-L), y0 - A * slope(h, -L)); for (e = -L; e <= to; e += 6) X.lineTo(gx(e), y0 - A * slope(h, e)); X.stroke(); X.restore(); if (to < L) F.dot(gx(to), y0 - A * slope(h, to), 13, '#ffffff', { glow: 18 }); }
    /* IMAGE: a drum with eight sides covered with solar cells, 2.25 m wide and 1.5 m high, with four wires of 250 m and a rod on both ends */
    function drum() {
      var it = [], j; for (j = 0; j < 8; j++) { var q = S.turn([0, 0, 1], 45 * j), at = function (r, z) { return S.apply(q, [r, 0, z]); }; [0.43, -0.43].forEach(function (z) { it.push({ m: 'box', M: S.mat(at(1.04, z), q, [0.03, 0.845, 0.62]), sz: [0.03, 0.845, 0.62], c: '#26387a', metal: 0.3, r: 0.35, k: 4 }); }); it.push({ m: 'box', M: S.mat(at(1.03, 0), q, [0.04, 0.86, 1.52]), sz: [0.04, 0.86, 1.52], c: '#b98d3e', metal: 0.7, r: 0.4 }); if (j % 2) { it.push({ m: 'rod', M: S.mat(at(31, 0), S.mul(q, S.toZ([1, 0, 0])), [0.008, 0.008, 60]), sz: [1, 1, 1], c: '#e8edf6', e: '#e8edf6', ek: 0.4, r: 0.6 }); it.push({ m: 'rod', M: S.mat(at(1.08, 0), S.mul(q, S.toZ([1, 0, 0])), [0.1, 0.1, 0.1]), sz: [1, 1, 1], c: '#8894aa', metal: 0.6, r: 0.4 }); } }
      [1, -1].forEach(function (z) { it.push({ m: 'rod', M: S.mat([0, 0, 0.75 * z], S.turn([0, 0, 1], 22.5), [1.03, 1.03, 0.04]), sz: [1, 1, 0.04], c: '#c9a24e', metal: 0.7, r: 0.4 }); it.push({ m: 'rod', M: S.mat([0, 0, 2.4 * z], null, [0.014, 0.014, 3.4]), sz: [1, 1, 1], c: '#e8edf6', r: 0.6 }); }); return it;
    }
    /* a picture that fills the circle (x, y, r); ox, oy: which part of it, z: how much larger */
    function fillPic(name, x, y, r, ox, oy, z) { var im = F.img(name); if (!im) return; var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = 2 * r / Math.min(w, h) * (z || 1); X.drawImage(im, x - r - (w * k - 2 * r) * ox, y - r - (h * k - 2 * r) * oy, w * k, h * k); }
    /* the relay satellites, to scale: 42,164 km from the middle of the Earth. o: { near: the one that hears our satellite is named, al } */
    var RELAY = [15, 135, -105], GEO = 42164 / 6371;
    function relays(U, o) {
      relays.at = null; world(U, { places: [], orbit: 1, w: 0, cam: Object.assign({ yaw: 40, pitch: 24, dist: 23, fov: 34, at: [0, 0, 0], shift: [-0.17, 0.02] }, o.cam), sun: [60, 14], amb: 0.45, cut: function (c, cam, q) {
        var ring = [], i, sp = null, a = U * D, inc = 98.2 * D, x = Math.cos(a), y = Math.sin(a) * Math.cos(inc); sp = S.scale([x, y, Math.sin(a) * Math.sin(inc)], 1.11); for (i = 0; i <= 120; i++) ring.push(S.ll(3 * i, 0, GEO)); N.line(c, cam, ring, 'rgba(255,255,255,.6)', 1.8, [5, 5], 'rgba(255,255,255,.25)');
        var best = -2, who = 0; RELAY.forEach(function (l, j) { var p = S.apply(q, S.ll(l, 0, GEO)), v = S.dot(S.unit(S.add(p, sp, -1)), S.unit(sp)); if (v > best) { best = v; who = j; } }); RELAY.forEach(function (l, j) { var p = S.apply(q, S.ll(l, 0, GEO)), g = cam.at(p), b = cam.at(sp), e = cam.at(S.apply(q, S.ll(l, 30))), hot = j === who && o.link !== false; if (!g) return; if (hot && b) { c.save(); c.lineWidth = 2.6; c.strokeStyle = SUN; c.shadowColor = SUN; c.shadowBlur = 8; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(g[0], g[1]); c.stroke(); if (e) { c.strokeStyle = C.mint; c.shadowColor = C.mint; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(g[0], g[1]); c.lineTo(e[0], e[1]); c.stroke(); } c.restore(); } c.fillStyle = hot ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(g[0], g[1], 13, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(g[0], g[1], 6, 0, 7); c.fill(); if (hot) relays.at = [g[0] * 2.5, g[1] * 2.5]; });
      } });
    }
    /* the pictures of today: n of sixteen are on the ground */
    function album(n, al) {
      var im = F.img('ground/fields-12km'), j; if (!im) return; var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, W = 232, Hh = 134; alpha(al, function () {
        for (j = 0; j < 16; j++) { var x = 110 + (j % 4) * (W + 16), y = 296 + Math.floor(j / 4) * (Hh + 16), on = soft(n - j), sw = iw / 4.6, sh = sw * Hh / W, sx = (iw - sw) * F.rnd(j, 101), sy = (ih - sh) * F.rnd(j, 102); X.save(); X.beginPath(); X.roundRect(x, y, W, Hh, 10); X.clip(); X.fillStyle = '#0a1226'; X.fillRect(x, y, W, Hh); X.globalAlpha *= 0.15 + 0.85 * on; X.drawImage(im, sx, sy, sw, sh, x, y, W, Hh); X.restore(); X.save(); X.globalAlpha *= 0.3 + 0.7 * on; X.strokeStyle = on > 0.5 ? C.mint : '#7f8dab'; X.lineWidth = on > 0.5 ? 5 : 2; X.beginPath(); X.roundRect(x, y, W, Hh, 10); X.stroke(); X.restore(); }
      });
    }
    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['איפה', 'לחכות'], ['לעקוב', 'אחריו'], ['התדר', 'משתנה'], ['לוויין', 'ממסר']];
    function parts(n, px, py, r, sh) {
      if (n === 0) world(40 + 8 * (F.t % 60), { w: 120, places: [SVAL.concat([C.mint])], stars: false, dot: 3, cam: { yaw: 14, pitch: 52, dist: 9.4, shift: sh }, sun: [40, 40], amb: 0.5 });
      else if (n === 1) follow({ max: 44, z: -60 + 5 * (F.t % 24), rr: 5, domes: false, aur: 0.9, pan: 1.3, cam: { yaw: 186, dist: 34, pitch: 5, at: [0, 0, 4.0], shift: [sh[0], sh[1] + 0.02] } });
      else if (n === 2) { F.fill('#0b1330'); var x, e = 0, last = null; X.save(); X.lineWidth = 8; X.lineCap = 'round'; for (x = px - r; x <= px + r; x += 2) { var u = (x - px) / r, k = F.lerp(0.20, 0.075, soft((u + 0.7) / 1.4)); e += k * 2; var y = py - 58 * Math.sin(e + F.t * 2); if (last) { X.strokeStyle = u < -0.14 ? C.ice : u > 0.14 ? C.coral : '#ffffff'; X.beginPath(); X.moveTo(last[0], last[1]); X.lineTo(x, y); X.stroke(); } last = [x, y]; } X.restore(); }
      else fillPic('film/relay.jpg', px, py, r, 0.4, 0.5, 1.02);
    }

    return [
      { a: 0, fi: 0.9, draw: function () {
        var s = lin([[0, -330], ['s1-0.4', -40]]), q = N.pass(46, s), p = [-q.p[1] - 0.001, q.p[0], q.p[2]], az = Math.atan2(p[1], p[0]) / D, u = F.lin(0, 's1-0.4');
        polar({ cam: { yaw: 178 - 5 * u, dist: 11.6 - 0.6 * u, pitch: 2, at: [0, 0, 2.4], shift: [-0.17, 0.13] }, pan: 1.2 + 0.2 * u, az: az, el: Math.max(6, q.el), open: 1, over: function (c, cam) { var a = cam.at(S.scale(p, 90)); if (a) { var g = c.createRadialGradient(a[0], a[1], 0, a[0], a[1], 26); g.addColorStop(0, 'rgba(255,244,210,1)'); g.addColorStop(0.16, 'rgba(255,214,120,.9)'); g.addColorStop(1, 'rgba(255,211,107,0)'); c.fillStyle = g; c.fillRect(a[0] - 26, a[1] - 26, 52, 52); } } });
        F.shade('r', 0.74); F.title(0.3, 's0.back-2.4', 'פרק 6 · נושא 5', ['התחנה', 'שמחכה ללוויין'], { y: 430, s: 108 }); F.say('s0.back-2.1', 's0.where-1.5', ['לוויין לא עוצר', 'ולא חוזר אחורה'], { y: 410, s: 88 }); F.say('s0.where-1.3', 999, ['איפה לחכות לו'], { y: 400, s: 88 }); F.say('s0.follow-0.9', 999, ['ואיך לעקוב אחריו'], { y: 540, s: 88, cs: [SUN] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('התחנה שמחכה ללוויין. ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* 1 · where to put the station */
      { a: 'a1-0.4', fi: 0.9, b: 'a1.circle-0.7', draw: function () {
        var s = lin([['a1-0.4', -430], ['a1.horizon', -285], ['a1.circle-0.7', -120]]), q = N.pass(89, s), p = place(s), on = F.io('a1.horizon-0.2', null, 0.5), st = [TOP[0], TOP[1] - 51], L = 1500, e, n = F.io('a1.horizon-2.6', null, 0.7); ground(TOP[1]);
        /* the part of the sky that is high enough: from 10 degrees above the horizon on both sides */
        alpha(n, function () { var g = X.createRadialGradient(st[0], st[1], 0, st[0], st[1], 640); g.addColorStop(0, rgba(C.mint, 0.34)); g.addColorStop(1, rgba(C.mint, 0.08)); X.fillStyle = g; X.beginPath(); X.moveTo(st[0], st[1]); for (e = -286; e <= 286; e += 11) { var z = place(e); X.lineTo(z[0], z[1]); } X.closePath(); X.fill(); X.strokeStyle = C.mint; X.lineWidth = 4; X.beginPath(); [-286, 286].forEach(function (e) { var z = place(e); X.moveTo(st[0], st[1]); X.lineTo(z[0], z[1]); }); X.stroke(); });
        alpha(F.io('a1+0.4', null, 0.7), function () { X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; X.setLineDash([12, 12]); X.beginPath(); X.moveTo(40, st[1]); X.lineTo(1240, st[1]); X.stroke(); F.text('האופק', 1230, st[1] + 52, { s: 42, w: 700, c: '#ffffff', sh: true }); });
        alpha(on, function () { X.strokeStyle = SUN; X.lineWidth = 6; X.lineCap = 'round'; X.shadowColor = SUN; X.shadowBlur = 18; X.beginPath(); X.moveTo(p[0], p[1] + 6); X.lineTo(st[0], st[1] - 8); X.stroke(); }); dish(TOP, q.el > 0 ? p : place(-430), SUN, 1.5); sat(p[0], p[1], 34);
        F.say('a1+0.3', 'a1.horizon-1.2', ['יש קשר', 'רק כשהלוויין'], { y: 420, s: 84 }); F.say('a1.horizon-1.2', 'a1.circle-0.7', ['יש קשר', 'רק כשהלוויין', 'מספיק גבוה'], { y: 420, s: 84, cs: [null, null, C.mint] });
      } },
      { a: 'a1.circle-0.9', fi: 0.9, b: 'a2-0.4', draw: function () {
        var U = lin([['a1.circle-0.9', 6], ['a1.ends-0.2', 50.5], ['a2-0.4', 60]]), e = S.scale(S.ll(HOME[0] + 24.65 * U / 360, HOME[1]), 0.94), r = F.io('a1.circle+0.6', 'a1.ends-0.4', 0.7);
        world(U, { w: 27, places: [HOME.concat([C.mint])], cam: { yaw: HOME[0] - 24, pitch: 30, dist: 1.75, at: e, shift: [-0.17, 0.02] }, sun: [-10, 20], amb: 0.5, dot: 6, marks: [['home', HOME], ['edge', [HOME[0] + ARC / Math.cos(HOME[1] * D), HOME[1] + 1.8]]] });
        F.shade('r', 0.5); var a = world.at.home, b = world.at.edge; if (a && b) { alpha(r, function () { X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); }); F.text('התחנה', a[0] - 22, a[1] + 60, { s: 42, w: 700, al: F.io('a1.circle-0.2', null, 0.6), sh: true }); }
        F.num('a1.circle+1.2', 'a1.ends-1.9', '1,900', 'ק"מ לכל כיוון', { y: 480, s: 170, us: 66, c: C.mint }); F.say('a1.ends-1.6', 999, ['יצא מהעיגול?', 'הקשר נגמר'], { y: 450, s: 88, cs: [null, C.coral] });
      } },
      { a: 'a2-0.4', fi: 0.9, b: 'a3-0.4', draw: function () {
        var U = DAY * F.clamp(F.lin('a2.turns-1.4', 'a2.four+1.4')) + 6 * (F.t - F.at('a2-0.4')) * (1 - F.clamp(F.lin('a2.turns-1.4', 'a2.turns'))), end = F.io('a2.half-0.8', null, 0.7), pt = F.io('a2.turns-1.2', null, 0.8);
        world(Math.min(DAY, U), { places: [HOME.concat([C.mint])], paint: pt, orbit: 1 - 0.75 * F.go('a2.four+0.8', 'a2.four+1.8'), cam: { yaw: -8, pitch: 46, dist: 5.1, shift: [-0.17, -0.09] }, sun: [-40, 30], amb: 0.55 });
        strip([[HOME, C.mint]], Math.min(DAY, U), 820, F.io('a2.turns-0.6', 'a2.half-0.9', 0.6, 0.4)); minutes(790, 30, F.go('a2.half-0.6', 'a2.half+0.5'), C.coral, '30 דקות קשר ביממה', end); minutes(880, 140, F.go('a2.need-1.4', 'a2.need-0.2'), '#ffffff', 'צריך 140', F.io('a2.need-1.5', null, 0.5), true);
        F.say('a2+0.2', 'a2.turns-0.2', ['הלוויין טס', 'מקוטב לקוטב'], { y: 400, s: 84, cs: [null, SUN] }); F.say('a2.turns+0.1', 'a2.four-1.9', ['וכדור הארץ', 'מסתובב מתחתיו'], { y: 400, s: 84 }); F.num('a2.four-0.5', 999, '4', 'מעברים ביממה', { y: 480, s: 230, us: 66, c: C.mint });
      } },
      { a: 'a3-0.4', fi: 0.9, b: 'a4-0.4', draw: function () {
        var g = F.go('a3+0.2', 'a3.every+0.2'), two = F.go('a3.seventy-4.6', 'a3.seventy-3.2'), U = DAY + 22 * (F.t - F.at('a3-0.4')); F.space();
        world(DAY, { stars: false, places: [SVAL.concat([C.mint])], paint: 1, orbit: 0, cam: { yaw: -8 - 40 * F.lin('a3-0.4', 'a4-0.4'), pitch: F.lerp(46, 84, g), dist: F.lerp(5.1, 6, g), shift: [F.lerp(-0.17, -0.31, two), F.lerp(-0.09, -0.11, g)] }, sun: [-40, 60], amb: 0.6 });
        alpha(two, function () { world(DAY, { stars: false, places: [ANT.concat([C.ice])], paint: 1, orbit: 0, cam: { yaw: 20 + 40 * F.lin('a3-0.4', 'a4-0.4'), pitch: -84, dist: 6, shift: [0.03, -0.11] }, sun: [-40, -60], amb: 0.6 }); });
        F.text('מבט על הקוטב הצפוני', F.lerp(634, 365, two), 772, { s: 42, w: 700, a: 'center', c: C.mint, al: F.io('a3.every-0.6', null, 0.6), sh: true }); F.text('מבט על הקוטב הדרומי', 1018, 772, { s: 42, w: 700, a: 'center', c: C.ice, al: F.io('a3.seventy-3.4', null, 0.6), sh: true });
        F.say('a3.every-0.8', 'a3.ninety-2.2', ['כמעט כל הקפה', 'עוברת בעיגול'], { y: 420, s: 84, cs: [null, C.mint] });
        var m = F.go('a3.ninety-1', 'a3.ninety+0.2'), m2 = F.go('a3.seventy-1.2', 'a3.seventy+0.1'); minutes(822, F.lerp(97, 172, m2), m, m2 > 0.5 ? C.ice : C.mint, '', F.io('a3.ninety-1.1', null, 0.5)); alpha(F.io('a3.ninety-0.6', null, 0.6), function () { X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.setLineDash([12, 9]); X.beginPath(); X.moveTo(110 + 980, 806); X.lineTo(110 + 980, 900); X.stroke(); F.text('צריך 140', 110 + 980, 944, { s: 42, w: 700, a: 'center', sh: true }); });
        F.num('a3.ninety-1.6', 'a3.seventy-1.3', '97', 'דקות ביממה', { y: 480, s: 210, us: 66, c: C.mint }); F.num('a3.seventy-1', 999, '172', 'דקות ביממה', { y: 480, s: 210, us: 66, c: C.ice }); F.text('מספיק לכל התמונות', 1792, 680, { s: 56, w: 800, c: '#ffffff', al: F.io('a3.enough-0.3', null, 0.5), sh: true });
      } },
      { a: 'a4-0.4', fi: 0.9, b: 'a4.hundred-0.7', draw: function () {
        var u = F.lin('a4-0.4', 'a4.hundred-0.7'); world(0, { places: [], orbit: 0, cam: { yaw: 14, pitch: 62, dist: F.lerp(2.5, 1.7, F.eio ? F.eio(u) : u), at: S.scale(S.ll(16, 75), F.lerp(0.4, 0.94, u)), shift: [-0.17, 0.07], fov: 34 }, sun: [40, 40], amb: 0.45, marks: [['pole', [0, 90]], ['sval', [16, 78.6]], ['nor', [14, 67.5]]] });
        F.shade('r', 0.45); [['pole', 'הקוטב הצפוני', 'a4+0.4', '#ffffff', [-150, -46]], ['nor', 'נורווגיה', 'a4+1.1', '#ffffff', [-190, 40]], ['sval', 'סבאלברד', 'a4.svalbard-1.6', SUN, [190, -40]]].forEach(function (q) { var p = world.at[q[0]]; if (!p) return; F.tag(q[2], 999, q[1], p, [p[0] + q[4][0], p[1] + q[4][1]], { c: q[3], s: 46, a: q[4][0] > 0 ? 'left' : 'right' }); });
      } },
      { a: 'a4.hundred-0.9', fi: 0.8, b: 'b1-0.4', draw: function () {
        var u = F.lin('a4.hundred-0.9', 'b1-0.4'), fall = F.t - F.at('a4.hundred+2.6'), IM = ['ground/fields-12km', 'ground/delta', 'ch6/cities', 'ground/farm-1km', 'ch6/sea-waves'], T = [[-1, 0, 0], [1, 11, -5.6], [0, 7, 6.4], [3, 20, 11], [2, 17, 2.6]];
        polar({ cam: { yaw: 176 + 6 * u, dist: 17, pitch: 4.5, at: [0, 0, 2.6], shift: [-0.12, 0.2] }, pan: 2.1 + 0.25 * u, many: true, open: F.go('a4.hundred+1.6', 'a4.hundred+2.8'), az: 150, el: 38, over: function (c, cam) {
          T.forEach(function (q, j) { for (var n = 0; n < 4; n++) { var w = (fall - j * 0.7 - n * 3.6) / 2.6; if (w <= 0 || w >= 1) continue; var a = cam.at([q[1], q[2], j ? DOMES[q[0]][2] * 1.3 : 3.2]), im = F.img(IM[(j + n) % 5]); if (!a || !im) continue; var x0 = Math.min(430 - 24 * j, a[0] + 110 - 44 * j + 24 * n), y0 = -40, e = w * w * 0.4 + w * 0.6, x = x0 + (a[0] - x0) * e, y = y0 + (a[1] - y0) * e, k = 86 * (1 - 0.8 * e), iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, sh = Math.min(ih, iw * 0.62), sw = sh / 0.62; c.save(); c.globalAlpha *= Math.min(1, w * 6, (1 - w) * 5); c.strokeStyle = 'rgba(255,226,160,.35)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(a[0], a[1]); c.stroke(); c.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x - k / 2, y - k * 0.31, k, k * 0.62); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.strokeRect(x - k / 2, y - k * 0.31, k, k * 0.62); c.restore(); } });
        } });
        F.shade('r', 0.42); F.num('a4.hundred-0.5', 'a4.down-2.6', '160', 'אנטנות ויותר', { y: 440, s: 190, us: 66, c: '#ffffff' }); F.text('בכל כיפה יש צלחת', 1792, 640, { s: 56, w: 700, c: SUN, al: F.io('a4.hundred+1.5', 'a4.down-2.6', 0.6, 0.3), sh: true }); F.say('a4.down-2.3', 'a4.end+0.4', ['התמונות', 'יורדות לכאן'], { y: 420, s: 92, cs: [null, SUN] });
        F.rule('a4.end+0.6', 999, ['בכל הקפה הלוויין עובר ליד הקטבים.', 'שם כדאי לחכות לו.'], { s: 92, cs: [null, SUN] });
      } },

      /* 2 · to follow a point that moves fast */
      { a: 'b1-0.4', fi: 0.9, b: 'b1.turning-1.7', draw: function () {
        var im = F.img('film/moon-disc.jpg'), R = 262, x = 640, y = 560, u = F.lin('b1-0.4', 'b1.turning-1.7'), k = 1 + 0.03 * u, m = F.io('b1.moon-1.5', null, 0.9), w = F.go('b1+0.6', 'b1.wide-0.6'); F.space();
        alpha(m, function () { if (!im) return; X.save(); X.beginPath(); X.arc(x, y, R * k, 0, 7); X.clip(); X.drawImage(im, x - 1.012 * R * k, y - 1.012 * R * k, 2.024 * R * k, 2.024 * R * k); X.restore(); });
        /* the beam that leaves the dish below, and the round spot that it makes on the sky */
        var a = [x - 250, 1010], rr = R * k + 14; alpha(F.io('b1', null, 0.7), function () { X.save(); X.globalAlpha *= 0.16; X.fillStyle = SUN; X.beginPath(); X.arc(x, y, rr * w, 0, 7); X.fill(); X.restore(); X.strokeStyle = SUN; X.lineWidth = 8; X.shadowColor = SUN; X.shadowBlur = 26; X.beginPath(); X.arc(x, y, rr * w, 0, 7); X.stroke(); });
        alpha(F.io('b1.wide-1.2', null, 0.6), function () { X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.beginPath(); X.moveTo(x - rr, y - rr - 44); X.lineTo(x + rr, y - rr - 44); [-1, 1].forEach(function (s) { X.moveTo(x + s * rr, y - rr - 62); X.lineTo(x + s * rr, y - rr - 26); }); X.stroke(); F.text('חצי מעלה', x, y - rr - 74, { s: 54, w: 800, a: 'center', sh: true }); });
        F.say('b1+0.3', 'b1.moon-1.6', ['האלומה', 'של הצלחת'], { y: 450, s: 92, cs: [null, SUN] }); F.say('b1.moon-1.3', 999, ['רחבה בדיוק', 'כמו הירח', 'בשמיים'], { y: 420, s: 92, cs: [null, SUN] });
      } },
      { a: 'b1.turning-1.9', fi: 0.9, b: 'b2-0.4', draw: function () {
        follow({ max: 44, z: lin([['b1.turning-1.9', -120], ['b2-0.4', 105]]), cam: { yaw: 186, dist: 17 } }); F.shade('r', 0.6);
        F.say('b1.turning-1.4', 'b1.tracking-4.6', ['הצלחת מסתובבת', 'כל הזמן'], { y: 420, s: 84, cs: [null, C.mint] }); F.say('b1.tracking-4.2', 'b1.tracking-0.9', ['היא יודעת מראש', 'לאן להסתכל'], { y: 420, s: 84, cs: [null, C.mint] }); F.term('b1.tracking-0.5', 999, 'עקיבה', ['הצלחת מכוונת אל הלוויין', 'לאורך כל המעבר'], { y: 440, s: 120, ss: 52 });
      } },
      { a: 'b2-0.4', fi: 0.9, b: 'b2.bird-0.7', draw: function () {
        var at = follow({ max: 88, z: lin([['b2-0.4', -110], ['b2.bird-0.7', -9]]), cam: { yaw: 183, dist: 17 }, pan: 1.1 }); F.shade('r', 0.6);
        F.say('b2+0.2', 999, ['המעבר', 'הטוב ביותר:'], { y: 400, s: 88 }); F.say('b2.best+3', 999, ['בדיוק', 'מעל הראש'], { y: 610, s: 88, cs: [SUN, SUN] });
      } },
      { a: 'b2.bird-0.9', fi: 0.8, b: 'b2.dish-0.5', draw: function () {
        /* the same way in the sky, but now somebody follows a bird with the hand */
        var k = 1.95, y = lin([['b2.bird-0.9', -7.4], ['b2.around-0.3', -0.25], ['b2.around+0.3', 0.25], ['b2.dish-0.5', 4.6]]), turn = F.go('b2.around-0.35', 'b2.around+0.35'), p = [0, y, 1.4 * k + 4.0], q = folk(-90 - 180 * turn, p, k), a0 = F.io('b2.around-0.3', null, 0.3);
        polar({ cam: { yaw: 186, dist: 17, pitch: 9, at: [0, 0, 3.4], shift: [-0.17, 0.06], fov: 40 }, station: false, domes: false, pan: 1.1, aur: 0.7, items: q.items.concat(gull(p, 2)), over: function (c, cam) {
          var h = cam.at(q.hand), b = cam.at(S.add(p, [0, 0, -0.2])), i, m; if (h && b) { c.save(); c.strokeStyle = SUN; c.globalAlpha *= 0.75; c.lineWidth = 2.6; c.setLineDash([7, 7]); c.beginPath(); c.moveTo(h[0], h[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); }
          m = [-9, 9].map(function (v) { return cam.at([0, v, p[2]]); }); if (m[0] && m[1]) { c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.6; c.setLineDash([6, 8]); c.beginPath(); c.moveTo(m[0][0], m[0][1]); c.lineTo(m[1][0], m[1][1]); c.stroke(); c.restore(); }
          if (a0 > 0 && turn > 0.02) { var pts = []; for (i = 0; i <= 40; i++) { var e = (-90 - 180 * turn * i / 40) * D; pts.push(cam.at([1.9 * Math.cos(e), 1.9 * Math.sin(e), 0.05])); } c.save(); c.globalAlpha *= a0; c.strokeStyle = SUN; c.fillStyle = SUN; c.lineWidth = 5; c.lineCap = 'round'; c.shadowColor = SUN; c.shadowBlur = 8; c.beginPath(); pts.forEach(function (g, j) { c[j ? 'lineTo' : 'moveTo'](g[0], g[1]); }); c.stroke(); var u = pts[40], v = pts[37], w = Math.atan2(u[1] - v[1], u[0] - v[0]); c.beginPath(); c.moveTo(u[0] + 13 * Math.cos(w), u[1] + 13 * Math.sin(w)); c.lineTo(u[0] + 11 * Math.cos(w + 2.3), u[1] + 11 * Math.sin(w + 2.3)); c.lineTo(u[0] + 11 * Math.cos(w - 2.3), u[1] + 11 * Math.sin(w - 2.3)); c.closePath(); c.fill(); c.restore(); }
        } });
        F.shade('r', 0.6); F.say('b2.bird-0.4', 'b2.around-2', ['ציפור', 'עפה מעליכם'], { y: 430, s: 88 }); F.say('b2.around-1.7', 999, ['צריך להסתובב', 'בבת אחת'], { y: 430, s: 88, cs: [null, SUN] });
      } },
      { a: 'b2.dish-0.7', fi: 0.8, b: 'b3-0.4', draw: function () {
        var z = lin([['b2.dish-0.7', -26], ['b2.seconds-2.2', -1], ['b2.seconds+1.6', 26], ['b3-0.4', 36]]), at = follow({ max: 88, z: z, hands: 1, cam: { yaw: 186, dist: 19, pitch: 13, at: [0, 0, 3.0], shift: [-0.17, 0.02] }, rr: 5, aur: 0.5, pan: 1.1 }), n = 0, q, pl = plan(88, 0); for (q = -40; q <= z; q += 0.25) if (!pl(q).ok) n += 0.25; F.shade('r', 0.6);
        [['לאן הלוויין', SUN], ['לאן הצלחת', '#ffffff']].forEach(function (t, j) { var p = follow.hand[j], d = Math.abs(((at.want - at.az) % 360 + 540) % 360 - 180), near = 1 - F.clamp((d - 14) / 26, 0, 1), sd = p && F.clamp(p[2] / 40, -1, 1); if (p) F.text(['הלוויין', 'הצלחת'][j], p[0] + 26 * sd + (Math.abs(sd) > 0.4 ? 0 : 70), p[1] + 14 + (j ? 34 : -34) * near + 26 * (1 - Math.abs(sd)), { s: 44, w: 800, a: sd > 0.4 ? 'left' : sd < -0.4 ? 'right' : 'center', c: t[1], sh: true, al: F.io('b2.dish', null, 0.5) }); });
        F.say('b2.dish-0.3', 'b2.seconds-1.7', ['חצי סיבוב', 'בבת אחת?', 'המנוע איטי מדי'], { y: 400, s: 80, cs: [null, null, C.coral] }); F.num('b2.seconds-1.4', 999, function () { return String(Math.round(Math.min(26, n))); }, 'שניות בלי קשר', { y: 480, s: 220, us: 66, c: C.coral });
      } },
      { a: 'b3-0.4', fi: 0.9, b: 'c1-0.4', draw: function () {
        /* the camera goes round to the side, where the lean of the whole mount is seen */
        var t = 7 * F.go('b3.degrees-1.8', 'b3.degrees+0.6'), z = lin([['b3-0.4', -142], ['b3.calmly-5.2', -134], ['b3.calmly', 0], ['c1-0.4', 92]]), ax = F.io('b3.axis-0.6', null, 0.7), g = F.go('b3-0.6', 'b3.axis+0.6'), h = g * (1 - F.go('b3.calmly-5.6', 'b3.calmly-3.4')), sky = 1 - h;
        follow({ max: 88, tilt: t, lean: 7, z: z, path: sky, cam: { yaw: F.lerp(186, 250, h), dist: F.lerp(17, 12.5, h), pitch: F.lerp(5, 8, h), at: [0, 0, F.lerp(3.6, 2.6, h)], shift: [-0.17, F.lerp(0.06, 0.0, h)] }, rr: 5.6, aur: 0.7, pan: 1.4, over: function (c, cam, hub, Q) {
          if (ax <= 0) return; function line(a, b, col, w, dash) { a = cam.at(a); b = cam.at(b); if (!a || !b) return; c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
          c.save(); c.globalAlpha *= ax; c.lineCap = 'round'; c.shadowColor = SUN; c.shadowBlur = 8; line([0, -2.9, HUB[2]], [0, 2.9, HUB[2]], SUN, 3.6); c.shadowBlur = 0; var up = S.apply(Q, [0, 0, 1]), n = F.io('b3.axis+0.8', null, 0.6); c.globalAlpha *= h * n; line(HUB, S.add(HUB, [0, 0, 1], 5.6), 'rgba(255,255,255,.85)', 2, [6, 7]); line(HUB, S.add(HUB, up, 5.6), SUN, 3); c.restore();
          var e = cam.at([0, 2.9, HUB[2]]), m = cam.at([0, -2.9, HUB[2]]); follow.axis = e && m && (e[1] > m[1] ? e : m);
        } });
        F.shade('r', 0.86); if (follow.axis) F.text('הציר הנוסף', follow.axis[0] * 2.5 + 30, follow.axis[1] * 2.5 + 20, { s: 46, w: 800, a: 'left', c: SUN, sh: true, al: F.io('b3.axis-0.2', 'b3.calmly-5.8', 0.6, 0.3) });
        F.say('b3.axis-0.5', 'b3.degrees-1.3', ['הפתרון:', 'ציר נוסף'], { y: 430, s: 92, cs: [null, SUN] }); F.say('b3.degrees-1', 'b3.calmly-2.8', ['כל הצלחת', 'נוטה', '7 מעלות הצידה'], { y: 400, s: 84, cs: [null, null, SUN] }); F.say('b3.calmly-2.5', 'b3.end+0.4', ['עכשיו היא', 'מספיקה לעקוב'], { y: 430, s: 88, cs: [null, C.mint] });
        F.rule('b3.end+0.6', 999, ['הכי קשה לעקוב כשהלוויין בדיוק מעל הראש.', 'ציר נוסף פותר את זה.'], { s: 88, cs: [null, C.mint] });
      } },

      /* 3 · why the frequency changes */
      { a: 'c1-0.4', fi: 0.9, b: 'c1.closer-1.6', draw: function () {
        var K0 = 2.7, V = 7.7, T = 0.36, RX = 3.1, tp = F.at('c1.lower') - 2.3, src = function (t) { return [RX, (t - tp) * K0]; }, y = src(F.t)[1], car = ambulance([RX, y, 0]).concat(folk(F.clamp(y * 9, -62, 62), [9, y, 1.5], 1.12, true).items), snow = '#46598a';
        var road = [[[RX, 0, 0.01], [3.4, 420, 0.02], '#1c2742'], [[RX - 1.75, 0, 0.014], [0.1, 420, 0.02], '#8fa2c8'], [[RX + 1.75, 0, 0.014], [0.1, 420, 0.02], '#8fa2c8']].map(function (b) { return { m: 'box', M: S.mat(b[0], null, b[1]), sz: [1, 1, 1], c: b[2], r: 1, noShadow: true }; });
        polar({ cam: { yaw: 180, pitch: 13, dist: 17, at: [0, 0, 1.9], shift: [-0.19, 0.05], fov: 40 }, station: false, domes: false, pan: 3.4, aur: 0.7, items: road.concat(car), over: function (c, cam) {
          var n = Math.floor(F.t / T), j, i; c.save(); c.lineWidth = 2; for (j = n; j > n - 16; j--) { var te = j * T, R = (F.t - te) * V, s = src(te); if (R < 0.3 || te < F.at('c1') - 3) continue; c.strokeStyle = rgba('#ffffff', 0.62 * Math.pow(F.clamp(1 - R / 24), 1.2)); var on = false; c.beginPath(); for (i = 0; i <= 72; i++) { var a = i * 5 * D, w = [s[0] + R * Math.cos(a), s[1] + R * Math.sin(a), 0.05], g = w[0] > -13 ? cam.at(w) : null; if (!g) { on = false; continue; } c[on ? 'lineTo' : 'moveTo'](g[0], g[1]); on = true; } c.stroke(); } c.restore();
          S.draw(c, { cam: cam, items: car, sun: [-0.35, 0.5, 0.62], shine: 0.1, amb: 0.34, shadow: 0 });
        } });
        F.shade('r', 0.9); trace(src, [0, 0], V, T, 700, 'הצליל שמגיע אלינו', F.io('c1.ambulance+1.2', null, 0.7)); F.text('בציור ההבדל מוגזם', 110, 950, { s: 36, w: 600, a: 'left', c: '#dfe6f4', sh: true, al: F.io('c1+0.6', null, 0.6) });
        F.say('c1.ambulance+0.7', 'c1.lower-2.6', ['מתקרב:', 'צליל גבוה'], { y: 400, s: 92, cs: [null, C.ice] }); F.say('c1.lower-2.3', 999, ['מתרחק:', 'צליל נמוך'], { y: 400, s: 92, cs: [null, C.coral] });
      } },
      { a: 'c1.closer-1.8', fi: 0.9, b: 'c2-0.4', draw: function () {
        var t0 = F.at('c1.away') - 1.1, V = 208, T = 0.46, ear = [TOP[0], TOP[1] - 46], src = function (t) { return place((t - t0) * 34); }, p = src(F.t), n = Math.floor(F.t / T), j; ground(TOP[1]);
        X.save(); X.beginPath(); X.rect(0, 0, 1920, 1080); X.arc(TOP[0], CY, RE, 0, 7); X.clip('evenodd');
        for (j = n; j > n - 12; j--) { var te = j * T, R = (F.t - te) * V, s = src(te), al = F.clamp(1 - R / 1150), a = Math.atan2(ear[1] - s[1], ear[0] - s[0]); if (R < 8) continue; X.lineWidth = 3; X.strokeStyle = rgba('#ffffff', 0.2 * al); X.beginPath(); X.arc(s[0], s[1], R, 0, 7); X.stroke(); X.lineWidth = 6; X.lineCap = 'round'; X.strokeStyle = rgba(SUN, 0.95 * al); X.beginPath(); X.arc(s[0], s[1], R, a - 0.3, a + 0.3); X.stroke(); } X.restore();
        dish(TOP, p, SUN, 1.5); sat(p[0], p[1], 30); F.shade('r', 0.6); trace(src, ear, V, T, 720, 'הגל שהתחנה קולטת', F.io('c1.closer-1.2', 'c1.doppler-1.2', 0.7, 0.4)); F.text('בציור ההבדל מוגזם', 110, 950, { s: 36, w: 600, a: 'left', c: '#dfe6f4', al: F.io('c1.closer-1', null, 0.6) });
        F.say('c1.closer-1.2', 'c1.away-1.5', ['הגלים נדחסים:', 'תדר גבוה יותר'], { y: 420, s: 84, cs: [null, C.ice] }); F.say('c1.away-1.1', 'c1.doppler-1.2', ['הגלים נמתחים:', 'תדר נמוך יותר'], { y: 420, s: 84, cs: [null, C.coral] }); F.term('c1.doppler-0.9', 999, 'אפקט דופלר', ['מתקרב: תדר גבוה יותר', 'מתרחק: תדר נמוך יותר'], { y: 450, s: 108, ss: 52 });
      } },
      { a: 'c2-0.4', fi: 0.9, b: 'c3-0.4', draw: function () {
        var Y = 440, G = 716, A = 165, s = lin([['c2-0.4', -286], ['c2.closest', 0], ['c2.low', 120], ['c2.time-1', 262], ['c3-0.4', 286]]), p = place(s, Y), on = F.io('c2+0.2', null, 0.6), fit = F.io('c2.time-2.9', null, 0.7), e, u; ground(Y); function at(e) { return [place(e, Y)[0], G - A * N.pass(89, e).v / 6.66]; } p = place(s, Y); var g = at(s);
        X.strokeStyle = SUN; X.lineWidth = 5; X.shadowColor = SUN; X.shadowBlur = 14; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(TOP[0], Y - 46); X.stroke(); X.shadowBlur = 0; dish([TOP[0], Y], p, SUN, 1.4); sat(p[0], p[1], 36);
        alpha(on, function () {
          X.save(); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 3; X.setLineDash([14, 12]); X.beginPath(); X.moveTo(90, G); X.lineTo(1190, G); X.stroke(); X.strokeStyle = 'rgba(255,211,107,.45)'; X.setLineDash([5, 10]); X.beginPath(); X.moveTo(g[0], p[1] + 40); X.lineTo(g[0], g[1]); X.stroke(); X.restore(); F.text('התדר המדויק', 1190, G - 20, { s: 38, w: 700, c: '#ffffff', sh: true }); F.text('התדר שהתחנה קולטת', 96, G - A - 34, { s: 38, w: 700, a: 'left', c: C.ice, sh: true });
          if (fit > 0) { X.save(); X.globalAlpha *= 0.34 * fit; X.strokeStyle = SUN; X.lineWidth = 58; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); for (e = -286; e <= s; e += 4) { u = at(e); X[e === -286 ? 'moveTo' : 'lineTo'](u[0], u[1]); } X.stroke(); X.restore(); }
          X.lineWidth = 8; X.lineCap = 'round'; X.lineJoin = 'round'; for (e = -286; e < s; e += 4) { var a = at(e), b = at(Math.min(s, e + 4)), v = N.pass(89, e).v / 6.66; X.strokeStyle = v > 0.12 ? C.ice : v < -0.12 ? C.coral : C.mint; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); } F.dot(g[0], g[1], 14, '#ffffff', { glow: 20 });
        });
        F.shade('r', 0.55); F.text('כמעט 7 ק"מ בשנייה', Math.max(250, p[0] + 30), p[1] - 66, { s: 40, w: 800, a: 'center', c: SUN, sh: true, al: F.io('c2+0.8', 'c2.closest-2.4', 0.6) });
        F.say('c2+0.2', 'c2.closest-1.9', ['בתחילת המעבר', 'התדר גבוה מדי'], { y: 430, s: 84, cs: [null, C.ice] }); F.say('c2.closest-1.6', 'c2.low-1.9', ['הכי קרוב:', 'התדר מדויק'], { y: 430, s: 84, cs: [null, C.mint] }); F.say('c2.low-1.6', 'c2.time-3', ['אחר כך', 'הוא נמוך מדי'], { y: 430, s: 84, cs: [null, C.coral] }); F.say('c2.time-2.7', 999, ['המקלט עוקב', 'אחרי השינוי'], { y: 430, s: 84, cs: [null, SUN] });
      } },
      { a: 'c3-0.4', fi: 0.9, b: 'c3.another-6.3', draw: function () {
        /* two orbits, two curves: computed for a satellite that passes right above, 700 and 2,000 km high */
        var s = lin([['c3-0.4', -760], ['c3.another-7.4', 760]]), y0 = 560, A = 215; F.space(); axes(y0, F.io('c3-0.2', null, 0.6));
        [[2000, C.vio, 'מסלול גבוה', 560], [700, SUN, 'מסלול נמוך', 170]].forEach(function (o, j) { bend(y0, A, o[0], s, o[1]); var e = o[3], q = slope(o[0], e); if (s > e) F.text(o[2], gx(e) + 26, y0 - A * q + (j ? 74 : -26), { s: 46, w: 800, a: 'left', c: o[1], sh: true, al: F.clamp((s - e) / 160) }); });
        F.shade('r', 0.5); F.say('c3.tell-1', 999, ['לכל מסלול', 'עקומה משלו'], { y: 430, s: 88, cs: [null, SUN] });
      } },
      { a: 'c3.another-6.5', fi: 0.8, b: 'c3.twelve-1.9', draw: function () {
        var y0 = 560, i, n = 30, seen = n * F.clamp(F.lin('c3.another-3.4', 'c3.another+1.6')), fit = F.go('c3.image-2.0', 'c3.image-0.2'), on = F.io('c3.image-2.4', null, 0.6), no = F.io('c3.another-5.8', 'c3.image-2.6', 0.7, 0.6); F.space(); axes(y0, 1);
        function mine(e) { return y0 + 150 * Math.tanh((e + 60) / 620) - 24; } alpha(no, function () { X.save(); X.setLineDash([16, 14]); X.strokeStyle = '#c3cde2'; X.lineWidth = 5; X.beginPath(); for (i = -700; i <= 700; i += 10) { var y = y0 - 215 * slope(700, i); X[i === -700 ? 'moveTo' : 'lineTo'](gx(i), y); } X.stroke(); X.restore(); F.text('הלוויין שחיפשו', gx(-690), y0 - 215 * slope(700, -300) - 30, { s: 42, w: 700, a: 'left', c: '#c3cde2', sh: true }); });
        alpha(on, function () { X.strokeStyle = C.mint; X.lineWidth = 9; X.lineCap = 'round'; X.shadowColor = C.mint; X.shadowBlur = 16; X.beginPath(); for (i = -700; i <= 700; i += 10) X[i === -700 ? 'moveTo' : 'lineTo'](gx(i), mine(i) - 190 * (1 - fit)); X.stroke(); }); F.text('המסלול של IMAGE', gx(-690), mine(-690) - 190 * (1 - fit) - 34, { s: 46, w: 800, a: 'left', c: C.mint, sh: true, al: on });
        for (i = 0; i < n; i++) { var e = -640 + 1280 * i / (n - 1), a = F.clamp(seen - i); if (a > 0) F.dot(gx(e), mine(e) + 13 * (F.rnd(i, 61) - 0.5), 9, '#ffffff', { al: a, glow: 14 }); } F.text('מה שנקלט', gx(640), mine(640) + 66, { s: 42, w: 700, c: '#ffffff', sh: true, al: F.io('c3.another+1', null, 0.6) }); F.text('שרטוט עקרוני', 110, 950, { s: 36, w: 600, a: 'left', c: GREY });
        F.shade('r', 0.5); F.say('c3.another-5.9', 'c3.another-1.7', ['2018, תחנה', 'ביתית קטנה'], { y: 430, s: 88 }); F.say('c3.another-1.3', 'c3.image-2.3', ['נקלט', 'לוויין אחר'], { y: 430, s: 92, cs: [null, SUN] }); F.say('c3.image-2', 999, ['השינוי מתאים', 'למסלול של', 'IMAGE'], { y: 400, s: 84, cs: [null, null, C.mint] });
      } },
      { a: 'c3.twelve-2.1', fi: 0.9, b: 'd1-0.4', draw: function () {
        var im = F.img('film/image-aurora.jpg'), u = F.lin('c3.twelve-2.1', 'd1-0.4'), R = 300, x = 300, y = 800; F.space(); if (im) { X.save(); X.beginPath(); X.arc(x, y, R, 0, 7); X.clip(); X.drawImage(im, x - R * 1.036, y - R * 1.036, R * 2.077, R * 2.077); X.restore(); }
        F.sat({ sat: null, stars: 0, items: S.move(drum(), [0, 0, 0], S.mul(S.turn([1, 0, 0], 24), S.turn([0, 0, 1], 9 * (F.t - F.at('c3.twelve'))))), cam: { yaw: 130, pitch: 14, dist: 8.6 - 0.7 * u, fov: 32, at: [0, 0, 0], shift: [-0.13, -0.12] }, sun: [0.3, 0.6, -0.7], shine: 0.7, amb: 0.34 });
        F.shade('r', 0.6); F.tag('c3.twelve+0.2', 'c3.end+0.4', 'צילום של IMAGE: הזוהר הדרומי, 2005', [x + 150, y - 40], [x + 340, y + 78], { s: 40, a: 'left' });
        F.num('c3.twelve-0.9', 'c3.alive-2.6', '12', 'שנה בלי קשר', { y: 480, s: 220, us: 66, c: C.coral }); F.say('c3.alive-2.3', 'c3.end+0.4', ['כולם ויתרו.', 'הוא עדיין חי'], { y: 430, s: 92, cs: [null, C.mint] });
        F.rule('c3.end+0.6', 999, ['לפי השינוי בתדר אפשר לחשב', 'באיזה מסלול הלוויין טס.'], { s: 92, cs: [null, SUN] });
      } },

      /* 4 · a relay satellite instead of a station */
      { a: 'd1-0.4', fi: 0.9, b: 'd1.relay-1', draw: function () { F.photo('ch6/silhouette', { z: [1.24, 1.3], x: 1, y: 0.7 }); F.shade('r', 0.9); F.say('d1+0.1', 999, ['דרך אחרת:', 'לא לחכות', 'על הקרקע'], { y: 400, s: 92, cs: [SUN] }); } },
      { a: 'd1.relay-1.2', fi: 0.9, b: 'd1.equator+1.1', draw: function () { F.clip('relay', { speed: 1.1 }); F.shade('r', 0.5); F.term('d1.relay-0.5', 999, 'לוויין ממסר', ['עומד 36,000 ק"מ', 'מעל קו המשווה'], { y: 440, s: 112, ss: 56 }); } },
      { a: 'd1.equator+0.9', fi: 0.9, b: 'd1.station-1', draw: function () {
        relays(150 + 26 * (F.t - F.at('d1.equator')), {}); F.shade('r', 0.45); if (relays.at) F.text('לוויין ממסר', relays.at[0], relays.at[1] - 42, { s: 40, w: 700, a: 'center', sh: true, al: F.io('d1.equator+1.4', null, 0.5) });
        F.say('d1.equator+1.3', 999, ['כמעט תמיד', 'אחד מהם רואה', 'את הלוויין'], { y: 400, s: 80, cs: [SUN] }); F.text('בקנה מידה אמיתי', 110, 950, { s: 36, w: 600, a: 'left', c: GREY, al: F.io('d1.equator+1.4', null, 0.6) });
      } },
      { a: 'd1.station-1.2', fi: 0.9, b: 'd2-0.4', draw: function () { F.space(); F.port('film/iss-far.jpg', [620, 560, 400], { z: 1 + 0.05 * F.lin('d1.station-1.2', 'd2-0.4'), y: 0.35 }); F.say('d1.station-0.6', 999, ['כך תחנת החלל', 'נשארת בקשר'], { y: 430, s: 88, cs: [null, C.mint] }); } },
      { a: 'd2-0.4', fi: 0.9, b: 'd2.far-0.6', draw: function () { relays(420 + 26 * (F.t - F.at('d2')), {}); F.shade('r', 0.45); F.say('d2+0', 999, ['למה לא להעביר', 'דרכו הכול?'], { y: 430, s: 84, cs: [null, SUN] }); } },
      { a: 'd2.far-0.8', fi: 0.9, b: 'd2.slowly-0.7', draw: function () {
        /* the two distances to scale: 0.02 of the screen's units are a kilometre; the beam of our dish is 8.5 degrees wide */
        var k = 0.0215, im = null, Rk = 6371 * k, cx = 110, y = 590, xs = cx + Rk * 1.11, xr = xs + 40000 * k, g, w = F.go('d2.far-0.5', 'd2.far+2.2'), h = 40000 * k * Math.tan(4.25 * D), far = F.io('d2.far+0.2', null, 0.6), weak = F.io('d2.weaker-1.6', null, 0.6); F.space();
        F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20, pitch: 12, dist: 40, fov: 2 * Math.atan(216 / (Rk / 2.5) / 40) / D, at: [0, 0, 0], upz: 1, shift: [(cx - 960) / 1920, (y - 540) / 1080] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, null)], sun: [0.8, 0.5, 0.3], shadow: 0, amb: 0.4 }); });
        g = X.createLinearGradient(xs, 0, xr, 0); g.addColorStop(0, 'rgba(255,211,107,.95)'); g.addColorStop(0.06, 'rgba(255,211,107,.6)'); g.addColorStop(0.4, 'rgba(255,211,107,.2)'); g.addColorStop(1, 'rgba(255,211,107,.1)'); X.fillStyle = g; X.beginPath(); X.moveTo(xs, y); X.lineTo(xs + (xr - xs) * w, y - h * w); X.lineTo(xs + (xr - xs) * w, y + h * w); X.closePath(); X.fill();
        F.dot(xs, y, 13, SUN, { glow: 20 }); F.dot(xr, y, 13, '#ffffff', { glow: 20 }); F.text('הלוויין שלנו', xs - 12, y + 120, { s: 42, w: 700, a: 'left', c: SUN, sh: true }); X.strokeStyle = 'rgba(255,211,107,.7)'; X.lineWidth = 3; X.beginPath(); X.moveTo(xs, y + 26); X.lineTo(xs, y + 74); X.stroke(); F.text('לוויין ממסר', xr, y + 120, { s: 42, w: 700, a: 'center', sh: true });
        alpha(far, function () { X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); X.moveTo(xs, y - 150); X.lineTo(xr, y - 150); [xs, xr].forEach(function (v) { X.moveTo(v, y - 168); X.lineTo(v, y - 132); }); X.stroke(); F.text('40,000 ק"מ', (xs + xr) / 2, y - 180, { s: 56, w: 800, a: 'center', sh: true }); });
        alpha(F.io('d2.far+1.2', null, 0.6), function () { X.strokeStyle = C.mint; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(xs, y); X.lineTo(cx + Rk * Math.cos(16 * D), y - Rk * Math.sin(16 * D)); X.stroke(); F.text('עד התחנה: 2,000 ק"מ', xs + 22, y - 66, { s: 40, w: 700, a: 'left', c: C.mint, sh: true }); });
        F.say('d2.far-0.2', 'd2.weaker-1.8', ['הממסר רחוק', 'פי 20 מהתחנה'], { y: 400, s: 80, cs: [null, SUN] }); F.say('d2.weaker-1.5', 999, ['האות חלש', 'פי מאות'], { y: 400, s: 92, cs: [null, C.coral] }); F.text('בקנה מידה אמיתי', 110, 950, { s: 36, w: 600, a: 'left', c: GREY });
      } },
      { a: 'd2.slowly-0.9', fi: 0.8, b: 'd2.urgent-1.7', draw: function () { F.space(); album(8 * F.clamp(F.lin('d2.slowly-0.6', 'd2.memory-0.6')), F.io('d2.slowly-0.8', null, 0.6)); F.say('d2.slowly-0.8', 'd2.memory-1.5', ['לשדר אליו', 'אפשר רק לאט'], { y: 430, s: 88, cs: [null, C.coral] }); F.say('d2.memory-1.2', 999, ['חצי מהתמונות', 'נשארות בלוויין'], { y: 430, s: 84, cs: [null, C.coral] }); } },
      { a: 'd2.urgent-1.9', fi: 0.8, b: 'd3-0.4', draw: function () { F.space(); F.windows([F.io('d2.urgent-1.4', null, 0.7), F.io('d2.urgent+0.7', null, 0.7)], { wait: 0, y: 470, names: [['לוויין ממסר', 'לפקודות דחופות'], ['תחנה על הקרקע', 'לתמונות']] }, function (n, x, y, r) { if (n) fillPic('ch6/sunset-dish', x, y, r, 0.2, 0.6, 1.1); else fillPic('film/relay.jpg', x, y, r, 0.4, 0.5, 1.02); }); } },
      { a: 'd3-0.4', fi: 0.9, b: 'd3.above-2.6', draw: function () { F.photo('film/curiosity.jpg', { z: [1.24, 1.32], x: 1, y: 0.42 }); F.shade('r', 0.86); F.say('d3+0.2', 'd3.kilometres-2.9', ['הרובר Curiosity:', 'מעט חשמל,', 'אנטנה קטנה'], { y: 400, s: 80, cs: [null, SUN, SUN] }); F.say('d3.kilometres-2.5', 999, ['כדור הארץ רחוק', 'מאות מיליוני', 'קילומטרים'], { y: 400, s: 80, cs: [null, SUN, SUN] }); } },
      { a: 'd3.above-2.8', fi: 0.9, b: 'r1-0.4', draw: function () { F.photo('film/mro.jpg', { z: [1.24, 1.3], x: 1, y: 0.1 }); F.shade('r', 0.82); F.say('d3.above-2.2', 'd3.end+0.4', ['לוויינים מעליו', 'מעבירים הכול', 'הלאה'], { y: 400, s: 84, cs: [null, C.mint, C.mint] }); F.tag('d3.big-0.6', 'd3.end+0.4', 'צלחת גדולה', [505, 330], [380, 470], { s: 50, c: SUN }); F.text('הדמיה', 110, 950, { s: 36, w: 600, a: 'left', c: '#ffffff', sh: true, al: F.io('d3.above-2', 'd3.end+0.4', 0.6, 0.3) }); F.rule('d3.end+0.6', 999, ['לוויין ממסר: קשר כמעט תמיד, אבל לאט.', 'תחנה: מעט זמן, אבל מהר.'], { s: 88, cs: [SUN, C.mint] }); } },

      { a: 'r1-0.4', fi: 0.9, draw: function () { F.space(); F.windows(lamps('r1'), { lit: F.io('r1', null, 0.8), names: NAMES, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.7', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t5-globe', { st: [[0, { lat: 32, two: false }], ['r2.sim+0.4', { lat: 32, two: false }], ['r2.guess-1.4', { lat: 60, two: false }]], box: [200, 90, 1504, 846], al: F.io('r2.sim-0.6', 'r2.guess-0.7', 0.6) });
      } },
      { a: 'r2.guess-0.8', fi: 0.9, draw: function () {
        var go = F.go('r2.equator-1.6', 'r2.equator+0.2'), la = F.lerp(32, 0, go), U = 90 + 14 * (F.t - F.at('r2.guess')); world(U, { w: 40, places: [[20, la, C.mint]], cam: { yaw: 14, pitch: 18, dist: 4.4, shift: [-0.17, 0.0] }, sun: [-20, 14], amb: 0.45 }); F.shade('r', 0.45);
        F.say('r2.guess+0', 'r2.equator-1.9', ['בקו הרוחב שלנו:', '4 מעברים ביממה'], { y: 420, s: 80, cs: [null, C.mint] }); F.say('r2.equator-1.5', 999, ['על קו המשווה:'], { y: 420, s: 84 }); F.say('r2.equator+0.9', 999, ['יותר, או פחות?'], { y: 540, s: 84, cs: [SUN] });
      } },
    ];
  }
});
