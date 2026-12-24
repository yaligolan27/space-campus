/* Chapter 6, topic 4: the link budget. Four parts, by the steps of the topic: what adds and what takes, sending faster when the satellite is close, what rain does, and how many watts we really need. */
FILM({
  name: 'תקציב הקשר',
  about: 'דף אחד שאומר מראש אם האות יישמע: מה מוסיף לאות ומה לוקח ממנו, איך משדרים מהר יותר כשהלוויין קרוב, מה הגשם עושה לכל תדר, ולמה בחרנו 10 ואט. הדוגמה: SDO, הלוויין שמצלם את השמש ומשדר ב-26 ג\'יגה-הרץ.',
  sources: ['ITU-R P.618 and P.838: rain attenuation', 'NASA Goddard: Solar Dynamics Observatory Ground System, 2006', 'W. D. Pesnell, B. J. Thompson, P. C. Chamberlin: The Solar Dynamics Observatory, 2012', 'NASA: Solar Dynamics Observatory Artist Concept, PIA18169', 'NASA Goddard: SDO: Year 5, 2015', 'NASA, Earth in 4K'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    sun5: { url: 'https://images-assets.nasa.gov/video/GSFC_20150211_SDO_m11742_Year5/GSFC_20150211_SDO_m11742_Year5~large.mp4', a: 43, d: 9, credit: 'NASA Goddard, SDO' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 4 · חלק 1 מתוך 4', 'הכנסות והוצאות'], ['b1-0.4', 'נושא 4 · חלק 2 מתוך 4', 'לשדר מהר כשהלוויין קרוב'], ['c1-0.4', 'נושא 4 · חלק 3 מתוך 4', 'הגשם מחליש את האות'],
    ['c3-0.4', 'נושא 4 · חלק 3 מתוך 4 · דוגמה', 'SDO, הלוויין שמצלם את השמש'], ['d1-0.4', 'נושא 4 · חלק 4 מתוך 4', 'כמה ואט באמת צריך?'], ['r1-0.4', 'נושא 4 · תקציב הקשר', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic four: the link budget. After the |launch| launch, nobody can replace an antenna. So we have to know in advance that the signal will be heard: from |far| far away, in the |rain| rain, and even on the day when something |breaks| breaks. In this film we will write one |page| page that tells us that. And at the end, we will use it to choose how many |watts| watts our satellite needs.',
      'נושא 4: תקציב הקשר. אחרי |launch| השיגור אי אפשר להחליף אנטנה. לכן צריך לדעת מראש שהאות יישמע: גם |far| מרחוק, גם |rain| בגשם, וגם ביום שמשהו |breaks| מתקלקל. בסרטון הזה נכתוב |page| דף אחד שאומר לנו את זה. ובסוף נבחר בעזרתו כמה |watts| ואט הלוויין שלנו צריך.', 1.0],
    ['s1', 'There are four parts. |one| First, what adds to the signal, and what takes from it. |two| Then, how to send faster when the satellite is close. |three| After that, what rain does. |four| And finally, how many watts we really need.',
      'בסרטון יש ארבעה חלקים. |one| קודם נראה מה מוסיף לאות, ומה לוקח ממנו. |two| אחר כך, איך משדרים מהר יותר כשהלוויין קרוב. |three| אחרי זה, מה הגשם עושה. |four| ולבסוף, כמה ואט באמת צריך.', 1.2],
    ['a1', 'A budget at |home| home has income, and it has expenses. A link budget does the same with the |signal| signal. And as we saw in topic two, with |decibels| decibels we only add and subtract. So let\'s begin. Our transmitter has ten watts: that is plus |ten| ten. The dish adds |six| twenty-six, because it sends everything in one direction.',
      'בתקציב |home| של בית יש הכנסות, ויש הוצאות. בתקציב הקשר עושים אותו דבר |signal| עם האות. וכמו שראינו בנושא 2, עם דציבלים |decibels| רק מחברים ומחסרים. אז נתחיל. למשדר שלנו יש 10 ואט, וזה פלוס |ten| 10. הצלחת מוסיפה |six| 26, כי היא שולחת הכול לכיוון אחד.', 1.0],
    ['a2', 'Then comes the biggest expense: the |distance| distance. At the start of a pass, the satellite is more than two thousand kilometres away. That takes a hundred and |seven| seventy-seven. Cables and other small |losses| losses take three. And the big dish of the station gives back |back| fifty. What |left| arrives is a third of a billionth of a watt.',
      'אחר כך באה ההוצאה הגדולה ביותר: |distance| המרחק. בתחילת המעבר הלוויין רחוק יותר מאלפיים קילומטר. זה לוקח |seven| 177. הכבלים ועוד הפסדים |losses| קטנים לוקחים 3. והצלחת הגדולה של התחנה מחזירה |back| 50. מה |left| שמגיע הוא שליש מיליארדית הוואט.', 1.2],
    ['a3', 'Is that enough? It depends on the |noise| noise. Every bit stands twenty-seven decibels |above| above it, and our code needs less than |five| five. What is left over is called the link |margin| margin. Ours is |two| twenty-two decibels. Engineers ask for at least |three| three, because there is always something we didn\'t think of.',
      'האם זה מספיק? זה תלוי |noise| ברעש. כל ביט עומד 27 דציבלים |above| מעליו, והקוד שלנו צריך פחות |five| מ-5. מה שנשאר מעבר לזה נקרא |margin| מרווח הקשר. אצלנו הוא |two| 22 דציבלים. מהנדסים דורשים לפחות |three| 3, כי תמיד יש משהו שלא חשבנו עליו.', 3.6],
    ['b1', 'During a pass, the satellite comes |closer| closer: from more than two thousand kilometres, to seven |hundred| hundred. The signal grows nine times |stronger| stronger, and then weak again. If we always send at the |same| same rate, it has to fit the |weakest| weakest moment. For the rest of the pass, the signal is stronger than we need, and the difference is |wasted| wasted.',
      'במהלך המעבר הלוויין |closer| מתקרב: מיותר מאלפיים קילומטר, עד |hundred| 700. האות מתחזק פי |stronger| 9, ואחר כך שוב נחלש. אם משדרים תמיד |same| באותו קצב, הוא חייב להתאים לרגע |weakest| החלש ביותר. בשאר המעבר האות חזק ממה שצריך, וההפרש הולך |wasted| לאיבוד.', 1.2],
    ['b2', 'So some satellites |change| change the rate on the way. When they are |far| far, they send slowly, with many check bits. As they come |near| closer, they send faster and faster. And then they slow |down| down again. The same transmitter brings down more than one and a |half| half times as much.',
      'לכן יש לוויינים |change| שמשנים את הקצב בדרך. כשהם |far| רחוקים, הם משדרים לאט, עם הרבה ביטי בדיקה. כשהם |near| מתקרבים, הם משדרים מהר יותר ויותר. ואז הם שוב |down| מאטים. אותו משדר מוריד כך יותר |half| מפי אחת וחצי מידע.', 1.0],
    ['b3', 'Our satellite will |ours| not do that. With its dish, one constant rate is |enough| enough for all the pictures. And in a |simple| simple system, there are fewer things that can break.',
      'הלוויין שלנו |ours| לא יעשה את זה. עם הצלחת, קצב קבוע אחד |enough| מספיק לכל התמונות. ובמערכת |simple| פשוטה יש פחות דברים שיכולים להתקלקל.', 3.6],
    ['c1', 'Now it |rains| rains on the station. A raindrop is only a few |drop| millimetres wide. A |long| long wave, of fourteen centimetres, hardly notices it. But a |short| short wave, of one centimetre, is scattered by the drops, and |warms| warms them. So what the rain takes depends first of all on the |frequency| frequency.',
      'עכשיו |rains| יורד גשם על התחנה. הרוחב של טיפת גשם הוא רק כמה |drop| מילימטרים. גל |long| ארוך, של 14 סנטימטר, כמעט לא מרגיש אותה. אבל גל |short| קצר, של סנטימטר אחד, מתפזר מהטיפות, וגם |warms| מחמם אותן. לכן מה שהגשם לוקח תלוי קודם כול |frequency| בתדר.', 1.2],
    ['c2', 'Here is the same heavy rain, at three |three| frequencies. At |low| two gigahertz, it takes almost nothing. At |eight| eight, the frequency we chose, it takes five decibels, and the warm drops add noise. A margin of |fourteen| fourteen is left. At |high| twenty-six, it takes almost fifty, and the link is |cut| cut.',
      'הנה אותו גשם כבד, |three| בשלושה תדרים. ב-2.2 |low| ג\'יגה-הרץ הוא לא לוקח כמעט כלום. ב-8.2 |eight| ג\'יגה-הרץ, התדר שבחרנו, הוא לוקח 5 דציבלים, והטיפות החמות מוסיפות רעש. נשאר מרווח של |fourteen| 14. ב-26 |high| ג\'יגה-הרץ הוא לוקח כמעט 50, והקשר |cut| מתנתק.', 1.2],
    ['c3', 'So why do some satellites use twenty-six |anyway| anyway? Because there is much more |room| room there, and they can send faster. One of them is |sdo| SDO, which photographs the Sun around the clock, and sends its pictures without a |stop| break. Its station stands in the |desert| desert of New Mexico, where it seldom rains. And it has |two| two dishes, five kilometres apart. A storm above |one| one of them may never reach the other.',
      'אז למה יש לוויינים שמשתמשים בכל זאת |anyway| ב-26? כי שם יש הרבה יותר |room| מקום, ואפשר לשדר מהר יותר. אחד מהם הוא |sdo| SDO, שמצלם את השמש מסביב לשעון, ומשדר את התמונות בלי |stop| הפסקה. התחנה שלו עומדת |desert| במדבר של ניו מקסיקו, ששם כמעט לא יורד גשם. ויש בה |two| שתי צלחות, במרחק 5 קילומטר זו מזו. סופה שעומדת מעל |one| אחת מהן אולי לא תגיע לשנייה.', 3.6],
    ['d1', 'And now, how many |watts| watts? In chapter three we |guessed| guessed thirty. Let\'s check. With the |dish| dish, thirty watts would leave a margin of twenty-seven decibels: five hundred |times| times what we need. Even |one| one watt would be enough.',
      'ועכשיו, כמה |watts| ואט צריך? בפרק 3 |guessed| ניחשנו 30. בואו נבדוק. עם |dish| הצלחת, 30 ואט היו משאירים מרווח של 27 דציבלים: פי 500 |times| ממה שצריך. אפילו ואט |one| אחד היה מספיק.', 1.2],
    ['d2', 'So why not one? Because of |galileo| Galileo, whose big antenna never opened. Suppose the motors of our dish get |stuck| stuck, and only the |wide| wide antenna is left, the one that needs no pointing. With one |watt| watt, it would bring down only one picture in |sixteen| sixteen. With |ten| ten watts, it brings down |half| half of them, and there is still a margin of more than four decibels.',
      'אז למה לא ואט אחד? בגלל |galileo| Galileo, שהאנטנה הגדולה שלה לא נפתחה. נניח שהמנועים של הצלחת שלנו |stuck| נתקעו, ונשארה רק האנטנה |wide| הרחבה, זו שלא צריך לכוון. עם ואט |watt| אחד היא תוריד רק תמונה אחת מכל |sixteen| 16. עם |ten| 10 ואט היא תוריד |half| חצי מהן, ועדיין יישאר מרווח של יותר מ-4 דציבלים.', 1.2],
    ['d3', 'So this is our |choice| choice: ten watts, the smallest power that still saves the mission when the dish is stuck. And it comes with a |gift| gift. Instead of a hundred and fifty watts of electricity, the transmitter needs |sixty| sixty-three, and makes less than half the |heat| heat. The big |margin| margin of an ordinary day is not a waste. It is kept for the |bad| bad day.',
      'לכן זו |choice| הבחירה שלנו: 10 ואט, ההספק הקטן ביותר שעוד מציל את המשימה כשהצלחת תקועה. והיא באה עם |gift| מתנה. במקום 150 ואט של חשמל, המשדר צריך |sixty| 63, והוא עושה פחות מחצי |heat| מהחום. והמרווח |margin| הגדול של יום רגיל הוא לא בזבוז. הוא שמור |bad| ליום הרע.', 3.6],
    ['r1', "Let's go over it once more. |one| We add what helps the signal, and subtract what takes from it. What is left is the margin. |two| When the satellite is close, it can send faster. |three| Rain hardly touches a long wave, and can cut off a short one. |four| And we choose the power for the bad day, not for the good one.",
      'נסכם. |one| מחברים מה שמוסיף לאות, ומחסרים מה שלוקח ממנו. מה שנשאר הוא המרווח. |two| כשהלוויין קרוב, הוא יכול לשדר מהר יותר. |three| הגשם כמעט לא נוגע בגל ארוך, ויכול לנתק גל קצר. |four| ואת ההספק בוחרים ליום הרע, לא ליום הטוב.', 1.5],
    ['r2', "And now |turn| it's your turn. The first demonstration |sim| shows the whole way of the signal, as columns that add and take. Before you start, try to guess: |guess| at the start of a pass, our margin is twenty-two decibels. When the satellite is |over| overhead, the signal is nine times stronger. What will the |many| margin be then: twenty-five, thirty-three, or two hundred?",
      'ועכשיו |turn| תורכם. ההדגמה הראשונה |sim| מראה את כל הדרך של האות, כעמודות שמוסיפות ולוקחות. לפני שמתחילים, נסו לנחש: |guess| בתחילת המעבר המרווח שלנו הוא 22 דציבלים. כשהלוויין |over| מעל הראש, האות חזק פי 9. כמה יהיה |many| המרווח אז: 25, 33, או 200?', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, TAU = 2 * Math.PI, SUN = '#ffd36b', ICE = '#8fd0ff', GREY = '#bccae6', HOT = '#ffa45c', i;
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }
    function soft(u) { u = F.clamp(u); return u * u * (3 - 2 * u); }
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= al; fn(); X.restore(); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function km(v) { return String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, '$1,'); }

    /* our satellite at a place of the screen */
    function sat(x, y, dist, more, o) { F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * F.t) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }
    /* the station at dusk, with the satellite above it: the picture of the opening film */
    var DISH = [500, 360], SAT = [1240, 330];
    function station() { F.photo('ch6/dusk-dish', { z: [1.03, 1.03], x: 0.3, y: 0.72, move: 0 }); F.shade('r', 0.5); X.save(); X.fillStyle = 'rgba(6,10,26,.28)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    /* a radio wave from p toward q: arcs inside an angle of 2 x open degrees */
    function rays(p, q, open, al, c, w, step) { if (al <= 0) return; step = step || 84; var a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), j, r; X.save(); X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w || 6; for (j = 0; j < L / step + 1; j++) { r = 70 + (j + (F.t * 1.3) % 1) * step; if (r > L - 30) continue; X.globalAlpha = al * Math.min(1, (r - 60) / 60, (L - 20 - r) / 80); X.beginPath(); X.arc(p[0], p[1], r, a - open * D, a + open * D); X.stroke(); } X.restore(); }
    /* rain in front of a picture: streaks inside a box */
    function streaks(x, y, w, h, n, al, slow) { alpha(al, function () { X.strokeStyle = 'rgba(205,222,245,.55)'; X.lineWidth = 2.6; X.lineCap = 'round'; X.beginPath(); for (var j = 0; j < n; j++) { var u = (F.rnd(j, 71) + F.t * (slow || 1.5) * (0.8 + 0.4 * F.rnd(j, 72))) % 1, px = x + w * F.rnd(j, 73), py = y + (h + 60) * u - 60; if (py < y || py + 46 > y + h) continue; X.moveTo(px, py); X.lineTo(px - 9, py + 46); } X.stroke(); }); }

    /* ---- the budget on one page: columns that add and take, from the watts of the transmitter to the wave that arrives, and beside them the noise ----
       u: how many columns stand so far (0 to 5, with parts). o: { noise: 0..1, z: 0..1 closer and closer to the end of the page, quiet: no names and no numbers, al } -> the places of the wave, of the noise and of what the code needs */
    var PX = 236, CW = 114, ST = 162, BASE = 800, KY = 2.2, NB = -121.4, WAVE = -94.7, NEED = 4.5, XN = PX + 5 * ST + 4, WN = 206;
    var LINES = [['המשדר', '', 10], ['הצלחת', '', 25.63], ['המרחק', '', -177.39], ['הפסדים', 'קטנים', -3], ['הצלחת', 'בתחנה', 50.07]];
    function Y(v) { return BASE - (v + 178) * KY; }
    function page(u, o) {
      o = o || {}; var z = soft(o.z || 0), s = F.lerp(1, 4.4, z), fx = XN + WN / 2, fy = Y(-108), tx = F.lerp(fx, 640, z), ty = F.lerp(fy, 545, z), out = {}, lv = 0, j, k; function T(x, y) { return [tx + (x - fx) * s, ty + (y - fy) * s]; }
      out.wave = T(XN, Y(WAVE)); out.noise = T(XN, Y(NB)); out.need = T(XN, Y(NB + NEED)); out.x0 = T(XN, 0)[0]; out.x1 = T(XN + WN, 0)[0];
      alpha(o.al == null ? 1 : o.al, function () {
        /* two quiet lines that say how much this is: one watt, and a billionth of it */
        [[0, 'ואט אחד'], [-90, 'מיליארדית הוואט']].forEach(function (q) { var a = T(40, Y(q[0])), b = T(XN + WN, Y(q[0])); X.save(); X.globalAlpha *= 0.42 * (1 - F.clamp(2 * z)); X.strokeStyle = '#ffffff'; X.lineWidth = 2; X.setLineDash([5, 10]); X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); X.restore(); if (!o.quiet) F.text(q[1], 40, Y(q[0]) - 14, { s: 32, w: 600, a: 'left', c: GREY, al: 1 - F.clamp(3 * z) }); });
        if (o.noise > 0) {
          var yn = out.noise[1], n = Math.round((out.x1 - out.x0) / 7), am = F.lerp(7, 30, z), Tn = F.t * 6, m = Math.floor(Tn), f = soft(Tn - m), g = X.createLinearGradient(0, yn, 0, Math.min(T(0, BASE)[1], 960)); g.addColorStop(0, 'rgba(112,138,182,.86)'); g.addColorStop(1, 'rgba(48,66,108,' + F.lerp(0.72, 0, z) + ')');
          X.save(); X.globalAlpha *= o.noise; X.beginPath(); X.moveTo(out.x0, T(0, BASE)[1]); for (j = 0; j <= n; j++) { k = 0.5 * F.lerp(F.rnd(j, m), F.rnd(j, m + 1), f) + 0.5 * F.lerp(F.rnd(j + 1, m), F.rnd(j + 1, m + 1), f); X.lineTo(out.x0 + (out.x1 - out.x0) * j / n, yn + am * (0.5 - k)); } X.lineTo(out.x1, T(0, BASE)[1]); X.closePath(); X.fillStyle = g; X.fill(); X.strokeStyle = 'rgba(186,206,236,.95)'; X.lineWidth = F.lerp(2, 3, z);
          X.beginPath(); for (j = 0; j <= n; j++) { k = 0.5 * F.lerp(F.rnd(j, m), F.rnd(j, m + 1), f) + 0.5 * F.lerp(F.rnd(j + 1, m), F.rnd(j + 1, m + 1), f); X[j ? 'lineTo' : 'moveTo'](out.x0 + (out.x1 - out.x0) * j / n, yn + am * (0.5 - k)); } X.stroke(); X.restore(); if (!o.quiet) F.text('הרעש', T(XN + WN / 2, 0)[0], T(0, F.lerp(BASE + 52, Y(-133), z))[1], { s: F.lerp(38, 60, z), w: 700, a: 'center', c: GREY, al: o.noise });
        }
        LINES.forEach(function (q, j) {
          var w = F.clamp(u - j), x = PX + j * ST, a = lv, b = lv + q[2] * soft(w), p0 = T(x, Math.min(Y(a), Y(b))), p1 = T(x + CW, Math.max(Y(a), Y(b))), col = j === 0 ? SUN : q[2] > 0 ? C.mint : C.coral, on = F.clamp(w * 3) * (1 - F.clamp(2 * z));
          if (!o.quiet) { var dim = 0.35 + 0.65 * F.clamp(w * 3); F.text(q[0], x + CW / 2, BASE + 52, { s: 38, w: 700, a: 'center', c: '#ffffff', al: dim * (1 - F.clamp(2 * z)) }); if (q[1]) F.text(q[1], x + CW / 2, BASE + 96, { s: 38, w: 700, a: 'center', c: '#ffffff', al: dim * (1 - F.clamp(2 * z)) }); }
          if (w > 0) {
            alpha(1 - F.clamp(2 * z), function () { X.fillStyle = col; X.beginPath(); X.roundRect(p0[0], p0[1], p1[0] - p0[0], Math.max(6, p1[1] - p0[1]), 7); X.fill(); });
            if (!o.quiet) { var big = Math.abs(q[2]) > 100, v = Math.round(Math.abs(q[2]) * soft(w)), ty0 = big ? Y(-70) : p0[1] - 18; F.text((q[2] > 0 ? '+' : '−') + v, x + CW / 2, ty0, { s: big ? 48 : 52, w: 800, a: 'center', c: big ? '#3a0d16' : col, ltr: true, al: big ? F.clamp((w - 0.55) * 4) * (1 - F.clamp(2 * z)) : on, sh: !big }); }
            var e0 = T(x + CW, Y(b)), e1 = T(x + ST, Y(b)); if (j < 4) { alpha(0.7 * F.clamp((w - 0.7) * 3.3) * (1 - F.clamp(2 * z)), function () { X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.beginPath(); X.moveTo(e0[0], e0[1]); X.lineTo(e1[0], e1[1]); X.stroke(); }); }
            if (w < 1 || (j === 4 && z <= 0 && !(o.noise > 0))) F.dot(p0[0] + (p1[0] - p0[0]) / 2, T(0, Y(b))[1], 11, '#ffffff', { glow: 26 });
          }
          lv = b;
        });
        /* the wave that arrived, carried over the noise */
        var go = F.clamp((u - 4.7) * 3.3); if (go > 0) { X.save(); X.strokeStyle = SUN; X.lineWidth = F.lerp(6, 11, z); X.lineCap = 'round'; X.shadowColor = SUN; X.shadowBlur = 24; X.beginPath(); X.moveTo(Math.max(-40, T(PX + 4 * ST + CW, 0)[0]), out.wave[1]); X.lineTo(F.lerp(T(PX + 4 * ST + CW, 0)[0], out.x1, go), out.wave[1]); X.stroke(); X.restore(); }
      }); return out;
    }
    /* an arrow with two heads that measures a height, and its number */
    function span(x, y0, y1, al, c, num, side, s) { alpha(al, function () { X.strokeStyle = X.fillStyle = c; X.lineWidth = 8; X.beginPath(); X.moveTo(x, y0 + 20); X.lineTo(x, y1 - 20); X.stroke(); [[y0, 1], [y1, -1]].forEach(function (q) { X.beginPath(); X.moveTo(x, q[0]); X.lineTo(x - 15, q[0] + q[1] * 26); X.lineTo(x + 15, q[0] + q[1] * 26); X.closePath(); X.fill(); }); if (num) F.text(num, x + (side || 1) * 34, (y0 + y1) / 2 + (s || 110) * 0.35, { s: s || 110, w: 800, a: (side || 1) > 0 ? 'left' : 'right', c: c, ltr: true, sh: true }); }); }

    /* ---- one pass over the station, to scale, and under it, second by second, the rate that the signal allows (with the wide antenna, as in the demonstration) ---- */
    var KM = 0.28, TOP = [640, 520], RE = 6378 * KM, OR = 7078 * KM, CY = TOP[1] + RE, LOW = 905, KR = 0.25, MODES = [[400, 9.9, '#8f7bf0'], [573, 12.4, '#4f9bf5'], [763, 14.6, '#3cc7b0'], [954, 17.3, '#a5dd5b']], HALF = 0;
    function strength(s) { var q = N.pass(88, s); return N.link({ p: 10, el: q.el, d: q.d, g: N.WIDE }).c - N.db(229e6); }
    function allowed(s) { var e = strength(s), j = 0; while (j < 2 && e > MODES[j + 1][1]) j++; var a = MODES[j], b = MODES[j + 1]; return Math.max(400, a[0] + (b[0] - a[0]) * (e - a[1]) / (b[1] - a[1])); }
    function mode(s) { var e = strength(s), j, m = 0; for (j = 0; j < 4; j++) if (e >= MODES[j][1]) m = j; return m; }
    while (HALF < 280 && strength(HALF + 1) >= 9.9) HALF++;
    var CURVE = []; for (i = 0; i <= 120; i++) { var sec = -HALF + 2 * HALF * i / 120; CURVE.push([sec, allowed(sec), mode(sec)]); }
    function place(s) { var a = s * 360 / 5926 * D; return [TOP[0] + OR * Math.sin(a), CY - OR * Math.cos(a)]; }
    function ground() {
      var g; F.space(); g = X.createRadialGradient(TOP[0], CY, RE - 8, TOP[0], CY, RE + 84); g.addColorStop(0, 'rgba(120,190,255,.6)'); g.addColorStop(0.25, 'rgba(90,160,255,.22)'); g.addColorStop(1, 'rgba(90,160,255,0)'); X.fillStyle = g; X.fillRect(0, 300, 1920, 780);
      g = X.createLinearGradient(0, TOP[1], 0, TOP[1] + 250); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.24, '#143554'); g.addColorStop(1, '#0a1730'); X.fillStyle = g; X.beginPath(); X.arc(TOP[0], CY, RE, 0, 7); X.fill();
      X.save(); X.strokeStyle = 'rgba(255,255,255,.34)'; X.lineWidth = 3; X.setLineDash([14, 14]); X.beginPath(); X.arc(TOP[0], CY, OR, -Math.PI / 2 - 17.5 * D, -Math.PI / 2 + 17.5 * D); X.stroke(); X.restore();
    }
    function dish(p, q, c) { var a = Math.atan2(q[1] - (p[1] - 34), q[0] - p[0]); X.save(); X.translate(p[0], p[1] - 34); X.strokeStyle = '#dfe6f2'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.moveTo(-20, 36); X.lineTo(20, 36); X.stroke(); X.rotate(a); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(16, -32); X.quadraticCurveTo(-26, 0, 16, 32); X.quadraticCurveTo(-4, 0, 16, -32); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(-4, 0); X.lineTo(26, 0); X.stroke(); X.restore(); F.dot(p[0] + 27 * Math.cos(a), p[1] - 34 + 27 * Math.sin(a), 6, c); }
    /* the satellite of the pass at second s, and its link to the station; the nearer, the stronger the line */
    function fly(s, c, al) { var p = place(s), q = N.pass(88, s), k = Math.pow(2155 / q.d, 2); alpha(al == null ? 1 : al, function () { X.save(); X.strokeStyle = c || SUN; X.lineCap = 'round'; X.lineWidth = 3 + 1.5 * k; X.shadowColor = c || SUN; X.shadowBlur = 8 + 3 * k; X.beginPath(); X.moveTo(p[0], p[1] + 10); X.lineTo(TOP[0], TOP[1] - 40); X.stroke(); X.restore(); }); dish(TOP, p, c || SUN); sat(p[0], p[1], 30); return q; }
    function X_(s) { return place(s)[0]; }
    /* the graph under it. o: { to: the curve is drawn up to this second, flat: 0..1 the block of one constant rate, waste: 0..1, steps: the coloured steps up to this second } */
    function graph(o) {
      var j, pts = CURVE.filter(function (q) { return q[0] <= o.to; }); X.save(); X.lineJoin = 'round'; X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 2; X.beginPath(); X.moveTo(X_(-HALF), LOW); X.lineTo(X_(HALF), LOW); X.stroke();
      if (o.flat > 0) { X.fillStyle = MODES[0][2]; X.globalAlpha = 0.9; X.beginPath(); X.rect(X_(-HALF), LOW - 400 * KR, (X_(HALF) - X_(-HALF)) * soft(o.flat), 400 * KR); X.fill(); X.globalAlpha = 1; }
      if (o.steps != null) for (j = 0; j < CURVE.length - 1; j++) { if (CURVE[j][0] > o.steps) break; var m = MODES[CURVE[j][2]], xa = X_(CURVE[j][0]), xb = X_(CURVE[j + 1][0]); X.fillStyle = m[2]; X.fillRect(xa, LOW - m[0] * KR, xb - xa + 1, m[0] * KR); }
      if (o.waste > 0) { X.save(); X.globalAlpha *= o.waste; X.beginPath(); CURVE.forEach(function (q, n) { X[n ? 'lineTo' : 'moveTo'](X_(q[0]), LOW - q[1] * KR); }); X.lineTo(X_(HALF), LOW - 400 * KR); X.lineTo(X_(-HALF), LOW - 400 * KR); X.closePath(); X.fillStyle = 'rgba(255,125,140,.22)'; X.fill(); X.clip(); X.strokeStyle = 'rgba(255,140,155,.75)'; X.lineWidth = 4; X.beginPath(); for (j = -10; j < 60; j++) { X.moveTo(100 + j * 28, LOW); X.lineTo(100 + j * 28 + 260, LOW - 260); } X.stroke(); X.restore(); }
      if (pts.length > 1) { X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.shadowColor = '#ffffff'; X.shadowBlur = 12; X.beginPath(); pts.forEach(function (q, n) { X[n ? 'lineTo' : 'moveTo'](X_(q[0]), LOW - q[1] * KR); }); X.stroke(); }
      X.restore();
    }

    /* ---- rain, close up: 60 units are a centimetre, so a drop of 3 millimetres is 18 wide ---- */
    var CM = 60, WL = [14 * CM, 1.1 * CM], LONG = 420, SHORT = 745, EDGE = 1230;
    function drop(x, y, r, al, hot) { alpha(al, function () { var g = X.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); if (hot > 0) { X.save(); X.globalAlpha *= hot; X.shadowColor = HOT; X.shadowBlur = 26; X.fillStyle = HOT; X.beginPath(); X.ellipse(x, y, r * 1.15, r * 1.02, 0, 0, 7); X.fill(); X.restore(); } g.addColorStop(0, hot > 0.5 ? '#fff0d8' : '#eef7ff'); g.addColorStop(0.55, hot > 0.5 ? '#ffb672' : '#9cc6f2'); g.addColorStop(1, hot > 0.5 ? '#e0762c' : '#4f7fb8'); X.fillStyle = g; X.beginPath(); X.ellipse(x, y, r * 1.06, r * 0.94, 0, 0, 7); X.fill(); if (r > 26) { X.save(); X.beginPath(); X.ellipse(x, y, r * 1.06, r * 0.94, 0, 0, 7); X.clip(); g = X.createRadialGradient(x + r * 0.2, y + r * 0.62, 0, x + r * 0.2, y + r * 0.62, r * 0.8); g.addColorStop(0, 'rgba(226,244,255,.75)'); g.addColorStop(1, 'rgba(226,244,255,0)'); X.fillStyle = g; X.fillRect(x - 2 * r, y - 2 * r, 4 * r, 4 * r); X.restore(); X.save(); X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.ellipse(x - r * 0.42, y - r * 0.46, r * 0.2, r * 0.11, -0.7, 0, 7); X.fill(); X.restore(); } }); }
    /* hot: how much the drops that the short wave meets glow */
    function rain(al, hot, big) { for (var j = 0; j < 90; j++) { var x = 40 + 1840 * F.rnd(j, 81), y = -40 + ((F.rnd(j, 82) + F.t * 0.045 * (0.8 + 0.4 * F.rnd(j, 83))) % 1) * 1160, r = 7 + 4 * F.rnd(j, 84), h = 0; if (hot > 0 && x < 860 && Math.abs(y - SHORT) < 64) h = hot * (1 - Math.abs(y - SHORT) / 64) * Math.min(1, 1.5 - x / 640); drop(x, y, r * (big || 1), al * (x > EDGE ? 0.45 : 0.95), F.clamp(h * 1.6)); } }
    /* a wave that runs from the left. die: how fast it is lost along the way, in 1 / units */
    function wave(y, len, amp, u, c, die, speed, lw) {
      if (u <= 0) return; var x1 = EDGE * F.clamp(u), x, st = len > 200 ? 10 : 4, ph = F.t * speed, seg, a; X.save(); X.lineJoin = X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = lw || 9; X.shadowColor = c; X.shadowBlur = 16;
      for (seg = 0; seg < x1; seg += 60) { a = Math.exp(-die * seg) * Math.min(1, (EDGE - seg) / 200); if (a < 0.03) break; X.globalAlpha = Math.min(1, 0.25 + a) * Math.min(1, a * 6); X.beginPath(); for (x = seg; x <= Math.min(x1, seg + 62); x += st) X[x > seg ? 'lineTo' : 'moveTo'](x, y - amp * Math.exp(-die * x) * Math.sin(TAU * (x - ph) / len)); X.stroke(); } X.restore();
    }
    function ruler(x0, x1, y, al, name, c) { alpha(al, function () { X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); X.moveTo(x0, y); X.lineTo(x1, y); X.moveTo(x0, y - 15); X.lineTo(x0, y + 15); X.moveTo(x1, y - 15); X.lineTo(x1, y + 15); X.stroke(); F.text(name, (x0 + x1) / 2, y + 62, { s: 50, w: 800, a: 'center', c: c || '#ffffff', sh: true }); }); }

    /* a plain with two rows of hills, in the 768 x 432 of a drawn scene. hy: the horizon. q: { sky, far, near, ground: pairs or one colour, haze: 'r,g,b' } */
    function land(c, hy, q) {
      var g = c.createLinearGradient(0, 0, 0, hy), j, k, x; g.addColorStop(0, q.sky[0]); g.addColorStop(1, q.sky[1]); c.fillStyle = g; c.fillRect(0, 0, 768, hy + 1);
      [[q.far, 26, 0.0, 0.31], [q.near, 14, 2.1, 0.47]].forEach(function (h) { c.fillStyle = h[0]; c.beginPath(); c.moveTo(0, hy + 1); for (j = 0; j <= 96; j++) { x = j * 8; c.lineTo(x, hy - 3 - h[1] * Math.pow(Math.abs(Math.sin(x * 0.0112 * (1 + h[3]) + h[2]) * Math.sin(x * 0.0041 + 1 + h[2])), 0.8) - 2.2 * Math.abs(Math.sin(x * 0.083 + h[2])) - 1.1 * Math.abs(Math.sin(x * 0.21))); } c.lineTo(768, hy + 1); c.closePath(); c.fill(); });
      g = c.createLinearGradient(0, hy, 0, 432); g.addColorStop(0, q.ground[0]); g.addColorStop(0.3, q.ground[1]); g.addColorStop(1, q.ground[2]); c.fillStyle = g; c.fillRect(0, hy, 768, 432 - hy);
      for (j = 0; j < 150; j++) { k = Math.pow(F.rnd(j, 61), 1.7); c.fillStyle = 'rgba(' + (j % 2 ? q.dark : q.haze) + ',' + (0.05 + 0.07 * F.rnd(j, 62)) + ')'; c.beginPath(); c.ellipse(768 * F.rnd(j, 63), hy + 3 + (432 - hy) * k, 14 + 90 * k * (0.4 + F.rnd(j, 64)), 0.8 + 5 * k, 0, 0, 7); c.fill(); }
      g = c.createLinearGradient(0, hy - 34, 0, hy + 26); g.addColorStop(0, 'rgba(' + q.haze + ',0)'); g.addColorStop(0.55, 'rgba(' + q.haze + ',.42)'); g.addColorStop(1, 'rgba(' + q.haze + ',0)'); c.fillStyle = g; c.fillRect(0, hy - 34, 768, 60);
    }
    /* a beam that comes down to a dish: soft at its edges. top, foot: places; w: half its width; v: how much of it is left at the top, in the middle and at the dish */
    function beam(c, top, foot, w, v) { [[1.5, 0.3], [1.12, 0.45], [0.74, 0.6]].forEach(function (q) { var g = c.createLinearGradient(0, Math.max(0, top[1]), 0, foot[1]), k = w * q[0]; [0, 0.42, 1].forEach(function (t, i) { g.addColorStop(t, 'rgba(255,221,124,' + v[i] * q[1] + ')'); }); c.fillStyle = g; c.beginPath(); c.moveTo(top[0] - k, top[1]); c.lineTo(top[0] + k, top[1]); c.lineTo(foot[0] + k, foot[1]); c.lineTo(foot[0] - k, foot[1]); c.closePath(); c.fill(); }); }

    /* ---- the same rain at three frequencies: three dishes side by side, and the wave that reaches each of them ----  on: 0..1 for each */
    var LOSS = [0.04, 4.6, 49.1], NAMEF = ['2.2 ג\'יגה-הרץ', '8.2 ג\'יגה-הרץ', '26 ג\'יגה-הרץ'], XF = [330, 850, 1370];
    function three(on) {
      F.scene3(function (c) {
        var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 180, pitch: 4, dist: 30, fov: 26, at: [0, 0, 3.3], upz: 1 }), hz = cam.at([-900, 0, 0]) || cam.at([900, 0, 0]), hy = hz ? hz[1] : 300, g, k, j; land(c, hy, { sky: ['#18202c', '#5b6876'], far: '#46525f', near: '#333f49', ground: ['#3b4742', '#27312d', '#121815'], haze: '142,158,176', dark: '8,14,14' });
        for (j = 0; j < 40; j++) { var x = 768 * F.rnd(j, 91), y = 10 + 74 * F.rnd(j, 92), r = 60 + 80 * F.rnd(j, 93); g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(58,68,82,.5)'); g.addColorStop(1, 'rgba(58,68,82,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
        three.px = []; var items = [];
        for (k = 0; k < 3; k++) { var sy = -(XF[k] / 2.5 - 384) / cam.px([0, 0, 0], 1), st = N.station(0, 64, 1, { at: [0, sy, 0] }), f = cam.at(st.focus), up = S.add(st.focus, st.dir, 15), t0 = cam.at(up), w = cam.px(st.focus, 1.0); items = items.concat(st); three.px.push([f[0] * 2.5, f[1] * 2.5]);
          if (on[k] > 0) { c.save(); c.globalAlpha *= on[k]; var e = Math.max(0, 1 - LOSS[k] / 34); beam(c, t0, f, w, [0.95, 0.12 + 0.8 * Math.sqrt(e), 0.95 * e * e]); c.restore(); } }
        S.draw(c, { cam: cam, items: items, sun: [-0.5, -0.4, 0.7], shine: 0.2, amb: 0.55, shadow: 0 });
      });
      streaks(0, 120, 1920, 760, 190, 0.8);
    }

    /* ---- two dishes in the desert, and a storm that stands over one of them ----  w: 0..1 the storm, two: 0..1 the second beam */
    function desert(w, a1, a2) {
      F.scene3(function (c) {
        var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 180, pitch: 5, dist: 34, fov: 28, at: [0, 0, 4.6], upz: 1 }), hz = cam.at([-900, 0, 0]) || cam.at([900, 0, 0]), hy = hz ? hz[1] : 300, g, k, j; land(c, hy, { sky: ['#244d84', '#b9cbdb'], far: '#7d8ba6', near: '#6d7187', ground: ['#c2a67c', '#a98a5e', '#6f5636'], haze: '226,214,194', dark: '92,70,40' });
        desert.px = []; var items = [], x0 = [150, 398];
        for (k = 0; k < 2; k++) { var sy = -(x0[k] - 384) / cam.px([0, 0, 0], 1), st = N.station(0, 58, 1.25, { at: [0, sy, 0] }), f = cam.at(st.focus), t0 = cam.at(S.add(st.focus, st.dir, 15)), r = cam.px(st.focus, 1.1), al = k ? a2 : a1, cut = k ? 0 : w; items = items.concat(st); desert.px.push([f[0] * 2.5, f[1] * 2.5]);
          if (al > 0) { c.save(); c.globalAlpha *= al; beam(c, t0, f, r, [1, 1 - 0.55 * cut, 1 - cut]); c.restore(); } }
        if (w > 0) { c.save(); c.globalAlpha *= w; for (j = 0; j < 46; j++) { var x = -40 + 330 * F.rnd(j, 95) - 60 * (1 - w), y = 78 + 74 * F.rnd(j, 96), rr = 34 + 38 * F.rnd(j, 97); g = c.createRadialGradient(x, y - rr * 0.25, 0, x, y, rr); g.addColorStop(0, y < 112 ? 'rgba(150,158,172,.85)' : 'rgba(72,80,96,.85)'); g.addColorStop(1, 'rgba(72,80,96,0)'); c.fillStyle = g; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); } g = c.createLinearGradient(0, 140, 0, hy); g.addColorStop(0, 'rgba(84,94,112,.62)'); g.addColorStop(1, 'rgba(110,120,136,.3)'); c.fillStyle = g; c.beginPath(); c.moveTo(-10, 140); c.lineTo(262, 140); c.lineTo(238, hy + 4); c.lineTo(-10, hy + 4); c.closePath(); c.fill(); c.restore(); }
        S.draw(c, { cam: cam, items: items, sun: [-0.5, -0.4, 0.7], shine: 0.5, amb: 0.5, shadow: 0 });
      });
      if (w > 0) streaks(0, 350, 600, 430, 70, 0.9 * w);
    }

    /* ---- how much margin is left: a column for every choice, and the line under which nobody goes ----  list: [name under it, decibels, height 0..1, colour, x] */
    var MB = 830, MK = 14;
    function margins(list, line, wide) {
      X.save(); X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 3; X.beginPath(); X.moveTo(110, MB); X.lineTo(1130, MB); X.stroke(); X.restore();
      list.forEach(function (q) { if (q[2] <= 0) return; var h = q[1] * MK * soft(q[2]), w = wide || 210; X.save(); X.fillStyle = q[3]; X.beginPath(); X.roundRect(q[4] - w / 2, MB - h, w, h, [10, 10, 0, 0]); X.fill(); X.restore(); F.text(q[1] % 1 ? (q[1] * soft(q[2])).toFixed(1) : String(Math.round(q[1] * soft(q[2]))), q[4], MB - h - 24, { s: 84, w: 800, a: 'center', c: q[3], ltr: true, al: F.clamp(q[2] * 3) }); F.text(q[0], q[4], MB + 62, { s: 48, w: 700, a: 'center', al: F.clamp(q[2] * 3) }); });
      if (line > 0) { X.save(); X.globalAlpha *= line; X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.setLineDash([14, 12]); X.beginPath(); X.moveTo(110, MB - 3 * MK); X.lineTo(1130, MB - 3 * MK); X.stroke(); X.restore(); F.text('לפחות 3', 1130, MB - 3 * MK - 20, { s: 42, w: 700, al: line, sh: true }); }
    }

    /* sixteen pictures that wait in the satellite. n: how many of them come down (with parts) */
    function album(n, al) {
      var im = F.img('ground/fields-12km'), j; if (!im) return; var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, W = 232, Hh = 134; alpha(al, function () {
        for (j = 0; j < 16; j++) { var x = 110 + (j % 4) * (W + 16), y = 236 + Math.floor(j / 4) * (Hh + 16), on = soft(n - j), sw = iw / 4.6, sh = sw * Hh / W, sx = (iw - sw) * F.rnd(j, 101), sy = (ih - sh) * F.rnd(j, 102); X.save(); X.beginPath(); X.roundRect(x, y, W, Hh, 10); X.clip(); X.fillStyle = '#0a1226'; X.fillRect(x, y, W, Hh); X.globalAlpha *= 0.15 + 0.85 * on; X.drawImage(im, sx, sy, sw, sh, x, y, W, Hh); X.restore(); X.save(); X.globalAlpha *= 0.3 + 0.7 * on; X.strokeStyle = on > 0.5 ? C.mint : '#7f8dab'; X.lineWidth = on > 0.5 ? 5 : 2; X.beginPath(); X.roundRect(x, y, W, Hh, 10); X.stroke(); X.restore(); }
      });
    }
    /* two lines one above the other: what the guess of chapter 3 asked for, and what the choice asks for */
    function gift(y, name, was, now, u, v, c) { var k = 5.6, x1 = 1180; F.text(name, x1, y - 30, { s: 50, w: 700, al: F.clamp(u * 3) }); [[was, 'rgba(255,255,255,.32)', u, 0], [now, c, v, 74]].forEach(function (q) { if (q[2] <= 0) return; var w = q[0] * k * soft(q[2]); X.save(); X.fillStyle = q[1]; X.beginPath(); X.roundRect(x1 - w, y + q[3], w, 58, 10); X.fill(); X.restore(); F.text(q[0] + ' ואט', x1 - w - 22, y + q[3] + 45, { s: 46, w: 800, c: q[3] ? c : '#ffffff', al: F.clamp((q[2] - 0.6) * 3) }); }); }
    function galileo(from) { var u = F.t - F.at(from); F.sat({ sat: null, items: P.galileo({ open: 0.76, stuck: true, lit: 0 }), stars: 1, cam: { yaw: 24 + 1.6 * u, pitch: 18, dist: 7.6, fov: 32, at: [0, 0, -0.4], shift: [-0.19, 0.06] }, sun: [0.5, -0.6, -0.7], shine: 1, amb: 0.3 }); }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['הכנסות', 'והוצאות'], ['קרוב:', 'משדרים מהר'], ['הגשם', 'מחליש'], ['כמה ואט', 'באמת צריך?']];
    function parts(n, px, py, r) {
      var k, x, g; F.fill('#0b1330');
      if (n === 0) { X.save(); X.translate(px, py); X.scale(r / 600, r / 600); X.translate(-(PX + XN + WN) / 2, -570); page(5, { noise: 1, quiet: true }); X.restore(); }
      if (n === 1) { k = [0, 1, 2, 3, 3, 2, 1, 0]; k.forEach(function (m, j) { var w = r * 0.2, hh = r * (0.32 + 0.24 * m); X.fillStyle = MODES[m][2]; X.fillRect(px + (j - 4) * w, py + r * 0.55 - hh, w + 1, hh); }); }
      if (n === 2) { var im = F.img('ch6/day-dish'); if (im) { var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, s = 2.1 * r / ih; X.drawImage(im, px - iw * s * 0.5, py - r * 1.05, iw * s, ih * s); } X.fillStyle = 'rgba(30,40,56,.5)'; X.fillRect(px - r, py - r, 2 * r, 2 * r); streaks(px - r, py - r, 2 * r, 2 * r, 60, 0.9, 1.2); }
      if (n === 3) sat(px, py, 13, { stars: 0.7 });
    }

    return [
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 6 · נושא 4', ['תקציב', 'הקשר'], { y: 470, s: 124 });
      } },
      { a: 's0.launch-0.5', fi: 0.9, draw: function () { F.photo('film/nh-launch.jpg', { flat: true, z: [1.06, 1.14] }); F.shade('r', 0.72); F.say('s0.launch-0.1', 999, ['אחרי השיגור', 'אי אפשר', 'להחליף אנטנה'], { y: 440, s: 92, cs: [null, null, C.sun] }); } },
      { a: 's0.far-1.1', fi: 0.9, draw: function () {
        F.space(); F.text('האם האות יישמע?', 960, 170, { s: 72, w: 800, a: 'center', al: F.io('s0.far-0.9', null, 0.6) });
        F.windows(['far', 'rain', 'breaks'].map(function (n) { return F.io('s0.' + n + '-0.4', null, 0.6); }), { wait: F.io('s0.far-1', null, 0.6), names: [['מרחוק'], ['בגשם'], ['ביום', 'של תקלה']], y: 500 }, function (n, px, py, r) {
          if (n === 0) { F.fill('#070c1c'); var g = X.createRadialGradient(px, py + r * 3.5, r * 2.9, px, py + r * 3.5, r * 3.12); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.35, 'rgba(120,190,255,.6)'); g.addColorStop(1, 'rgba(90,160,255,0)'); X.fillStyle = g; X.fillRect(px - r, py - r, 2 * r, 2 * r); X.fillStyle = '#173f63'; X.beginPath(); X.arc(px, py + r * 3.5, r * 2.92, 0, 7); X.fill(); sat(px, py - r * 0.25, 26, { stars: 0.7 }); }
          if (n === 1) parts(2, px, py, r);
          if (n === 2) { F.fill('#0a0f20'); sat(px, py, 11, { stars: 0.7, q: S.turn([0, 0, 1], 30) }, { dish: [150, 60], wing: 44 }); }
        });
      } },
      { a: 's0.page-1.2', fi: 0.9, draw: function () {
        var u = 5 * F.lin('s0.page-0.5', 's0.page+2.6'); F.space(); page(u, { noise: F.io('s0.page+2.2', null, 0.6) });
        F.say('s0.page-0.9', 's0.watts-1.7', ['דף אחד', 'שאומר לנו', 'מראש'], { y: 430, s: 92, cs: [C.sun] }); F.say('s0.watts-1.4', 999, ['כמה ואט', 'הלוויין צריך?'], { y: 430, s: 80, cs: [null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('תקציב הקשר. ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* ---- 1: what adds and what takes ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        station(); sat(SAT[0], SAT[1], 17); rays(SAT, DISH, 13, F.io('a1.signal-0.8', null, 0.7), SUN, 7);
        F.say('a1.home-0.3', 'a1.signal-1.3', ['תקציב:', 'מה נכנס,', 'ומה יוצא'], { y: 540, s: 92, cs: [null, C.mint, C.coral] }); F.say('a1.signal-1', 999, ['תקציב הקשר:', 'מה מוסיף לאות,', 'ומה לוקח ממנו'], { y: 600, s: 80, cs: [null, C.mint, C.coral] });
      } },
      { a: 'a1.decibels-1.3', fi: 0.9, draw: function () {
        var u = F.go('a1.ten-0.7', 'a1.ten+0.5') + F.go('a1.six-0.8', 'a1.six+0.5') + F.go('a2.distance-0.4', 'a2.seven+0.4') + F.go('a2.losses-0.6', 'a2.losses+0.4') + F.go('a2.back-0.5', 'a2.back+0.9'), z = F.lin('a3.noise+0.7', 'a3.above-0.3'), p, m = F.io('a3.margin-0.9', null, 0.6), n; F.space();
        p = page(u, { noise: F.io('a3.noise-0.5', null, 0.8), z: z });
        F.say('a1.decibels-0.9', 'a1.ten-0.9', ['רק מחברים', 'ומחסרים'], { y: 430, s: 84, cs: [C.mint, C.coral] }); F.say('a1.ten-0.6', 'a1.six-1.2', ['10 ואט:', 'פלוס 10'], { y: 430, s: 92, cs: [null, C.sun] }); F.say('a1.six-0.9', 'a2.distance-0.9', ['הכול לכיוון', 'אחד: פלוס 26'], { y: 430, s: 76, cs: [null, C.mint] });
        F.say('a2.distance-0.6', 'a2.losses-1', ['ההוצאה', 'הגדולה ביותר:', 'המרחק'], { y: 430, s: 76, cs: [null, null, C.coral] }); F.say('a2.losses-0.7', 'a2.back-1.1', ['כבלים והפסדים', 'קטנים: 3'], { y: 430, s: 70, cs: [null, C.coral] }); F.say('a2.back-0.8', 'a2.left-0.5', ['הצלחת הגדולה', 'מחזירה 50'], { y: 430, s: 74, cs: [null, C.mint] });
        F.say('a2.left-0.2', 'a3-0.3', ['מה שמגיע:', 'שליש מיליארדית', 'הוואט'], { y: 430, s: 70, cs: [null, C.sun, C.sun] }); F.say('a3+0.1', 'a3.above-1.6', ['האם זה', 'מספיק?'], { y: 430, s: 92, cs: [null, C.sun] });
        /* closer: how far the wave stands above the noise, what the code needs of it, and what is left over */
        if (z > 0.9) {
          n = F.io('a3.above-0.3', 'a3.margin-0.9', 0.5); F.text('האות', 1130, p.wave[1] - 30, { s: 56, w: 800, c: SUN, al: F.io('a3.above-0.8', null, 0.5), sh: true });
          span(330, p.wave[1] + 8, p.noise[1] - 14, n, '#ffffff', '27', 1); var nd = F.io('a3.five-1.6', null, 0.6); if (nd > 0) { X.save(); X.globalAlpha *= nd; X.strokeStyle = C.coral; X.lineWidth = 5; X.setLineDash([16, 13]); X.beginPath(); X.moveTo(100, p.need[1]); X.lineTo(1180, p.need[1]); X.stroke(); X.restore(); F.text('מה שהקוד צריך', 1130, p.need[1] - 18, { s: 46, w: 700, c: C.coral, al: nd, sh: true }); }
          span(330, p.wave[1] + 8, p.need[1] - 4, m, C.mint, F.t > F.at('a3.two-0.5') ? '22' : '', 1);
        }
        F.say('a3.above-0.3', 'a3.five-1.3', ['27 דציבלים', 'מעל הרעש'], { y: 430, s: 80, cs: [C.sun] }); F.say('a3.five-1', 'a3.margin-1.2', ['הקוד צריך', 'פחות מ-5'], { y: 430, s: 84, cs: [null, C.coral] });
        F.term('a3.margin-0.9', 'a3.three-1.8', 'מרווח הקשר', ['מה שנשאר מעל', 'מה שצריך'], { y: 420, s: 84 }); F.say('a3.three-1.5', 'a3.end+0.4', ['דורשים', 'לפחות 3'], { y: 430, s: 92, cs: [null, C.sun] });
        F.rule('a3.end+0.6', 999, ['מחברים ומחסרים.', 'מה שנשאר הוא המרווח.'], { s: 92, cs: [null, C.mint] });
      } },

      /* ---- 2: faster when the satellite is close ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var s = key([['b1-0.4', -HALF], ['b1.closer-0.6', -HALF], ['b1.stronger+0.4', 0], ['b1.stronger+3.4', HALF]]), q, ring = F.io('b1.weakest-0.7', 'b1.wasted-0.6', 0.5); ground(); graph({ to: s, flat: F.lin('b1.same-0.5', 'b1.same+1.2'), waste: F.io('b1.wasted-1.6', null, 0.8) }); q = fly(s);
        F.text('הקצב שהאות מאפשר', TOP[0], LOW + 48, { s: 40, w: 700, a: 'center', c: '#ffffff', al: F.io('b1.closer+1', null, 0.6) }); F.text('קצב קבוע', TOP[0], LOW - 34, { s: 44, w: 800, a: 'center', al: F.io('b1.same+0.8', null, 0.5) }); F.text('לא מנוצל', TOP[0], LOW - 150, { s: 46, w: 800, a: 'center', c: '#ffd3d9', al: F.io('b1.wasted-0.7', null, 0.5), sh: true });
        [-HALF, HALF].forEach(function (e) { if (ring <= 0) return; X.save(); X.globalAlpha *= ring; X.strokeStyle = SUN; X.lineWidth = 6; X.shadowColor = SUN; X.shadowBlur = 20; X.beginPath(); X.arc(X_(e), LOW - 400 * KR, 30 + 3 * Math.sin(F.t * 5), 0, 7); X.stroke(); X.restore(); });
        F.num('b1.closer-0.6', 'b1.stronger-0.9', function () { return km(5 * Math.round(q.d / 5)); }, 'קילומטר', { y: 480, s: 150, us: 60 }); F.num('b1.stronger-0.6', 'b1.same-0.9', 'פי 9', 'האות חזק יותר', { y: 480, s: 170, us: 60, c: C.sun });
        F.say('b1.same-0.6', 'b1.weakest-1', ['תמיד', 'באותו קצב'], { y: 420, s: 88, cs: [] }); F.say('b1.weakest-0.7', 'b1.wasted-1.9', ['לפי הרגע', 'החלש ביותר'], { y: 420, s: 84, cs: [null, C.sun] }); F.say('b1.wasted-1.6', 999, ['ההפרש', 'הולך לאיבוד'], { y: 420, s: 84, cs: [null, C.coral] });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        var s = key([['b2-0.4', -HALF], ['b2.change-0.4', -HALF], ['b2.far+1.4', -HALF * 0.72], ['b2.near+1.6', HALF * 0.3], ['b2.down+1', HALF]]), m = MODES[mode(s)]; ground(); graph({ to: HALF, steps: s }); fly(s, m[2]);
        F.text('הקצב שהאות מאפשר', TOP[0], LOW + 48, { s: 40, w: 700, a: 'center', c: '#ffffff' }); F.text('לאט', X_(-HALF * 0.87), LOW - 34, { s: 46, w: 800, a: 'center', al: F.io('b2.far+0.6', null, 0.5), sh: true }); F.text('מהר', TOP[0], LOW - 100, { s: 60, w: 800, a: 'center', c: '#10202a', al: F.io('b2.near+1.8', null, 0.5) }); F.text('לאט', X_(HALF * 0.87), LOW - 34, { s: 46, w: 800, a: 'center', al: F.io('b2.down+0.5', null, 0.5), sh: true });
        F.term('b2.change-1.6', 'b2.far-0.6', 'קצב משתנה', ['משנים את הקצב', 'בדרך'], { y: 420, s: 92 }); F.say('b2.far-0.3', 'b2.near-0.9', ['רחוק:', 'לאט, עם הרבה', 'ביטי בדיקה'], { y: 400, s: 76, cs: [C.vio] }); F.say('b2.near-0.6', 'b2.down-1', ['קרוב:', 'מהר יותר ויותר'], { y: 400, s: 76, cs: ['#a5dd5b'] }); F.say('b2.down-0.7', 'b2.half-2.4', ['שוב רחוק:', 'מאטים'], { y: 400, s: 80, cs: [C.vio] });
        F.say('b2.half-2.1', 999, ['יותר מפי', 'אחת וחצי מידע'], { y: 420, s: 80, cs: [null, C.sun] });
      } },
      { a: 'b3-0.4', fi: 0.9, draw: function () {
        F.clip('ocean', { from: 2, speed: 0.4 }); F.shade('r', 0.6); sat(600, 500, 9.4); F.say('b3.ours-0.3', 'b3.simple-1.1', ['אצלנו:', 'קצב אחד, קבוע'], { y: 430, s: 84, cs: [null, C.sun] }); F.say('b3.simple-0.8', 'b3.end+0.4', ['מערכת פשוטה:', 'פחות דברים', 'שמתקלקלים'], { y: 430, s: 84, cs: [C.mint] });
        F.rule('b3.end+0.6', 999, ['כשהלוויין קרוב,', 'אפשר לשדר מהר יותר.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- 3: rain ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.photo('ch6/day-dish', { z: [1.06, 1.12] }); X.fillStyle = 'rgba(28,38,54,.56)'; X.fillRect(0, 0, 1920, 1080); streaks(0, 0, 1920, 1080, 240, F.io('c1-0.3', null, 1)); F.shade('r', 0.6); F.say('c1.rains-0.3', 'c1.drop-2.5', ['יורד גשם', 'על התחנה'], { y: 460, s: 104, cs: [C.ice] }); } },
      { a: 'c1.drop-2.3', fi: 0.7, draw: function () {
        var gone = F.go('c1.long-0.9', 'c1.long+0.5'), close = Math.pow(15, 1 - gone), hot = F.go('c1.warms-1.2', 'c1.warms+0.4'), e = 1 - F.lin('c1.long-0.6', 'c1.long+0.2'); F.fill('#111a2b');
        X.save(); X.translate(620, 520); X.scale(close, close); X.translate(-620, -520); rain(1 - e, hot); X.restore(); X.lineWidth = 1;
        if (e > 0) { drop(620, 520, 9 * close * 1.0, e, 0); ruler(620 - 9 * close * 1.06, 620 + 9 * close * 1.06, 520 + 9 * close + 44, e * F.io('c1.drop-1.2', 'c1.long-0.4', 0.5), '3 מ"מ'); }
        wave(LONG, WL[0], 105, F.lin('c1.long', 'c1.long+1.4'), SUN, 0, 190); ruler(195, 195 + WL[0], LONG + 160, F.io('c1.long+1.1', 'c1.short+0.6', 0.5), '14 ס"מ', SUN); wave(SHORT, WL[1], 42, F.lin('c1.short-0.7', 'c1.short+0.6'), HOT, 0.0031 * F.go('c1.short+0.4', 'c1.short+1.8'), 90, 7); ruler(195, 195 + WL[1], SHORT + 92, F.io('c1.short+0.2', null, 0.5), 'ס"מ אחד', HOT);
        F.say('c1.drop-1.9', 'c1.long-0.6', ['טיפת גשם:', 'כמה מילימטרים'], { y: 460, s: 80, cs: [C.ice] }); F.say('c1.long-0.3', 'c1.short-1', ['גל ארוך', 'כמעט לא', 'מרגיש אותה'], { y: 420, s: 84, cs: [C.sun] }); F.say('c1.short-0.7', 'c1.warms-0.8', ['גל קצר', 'מתפזר', 'מהטיפות'], { y: 420, s: 84, cs: [HOT] }); F.say('c1.warms-0.5', 'c1.frequency-2.4', ['וגם מחמם', 'אותן'], { y: 420, s: 88, cs: [HOT] });
        F.say('c1.frequency-2.1', 999, ['מה שהגשם לוקח', 'תלוי בתדר'], { y: 420, s: 76, cs: [null, C.sun] });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () {
        var on = [F.go('c2.low-0.6', 'c2.low+0.6'), F.go('c2.eight-0.6', 'c2.eight+0.6'), F.go('c2.high-0.6', 'c2.high+0.6')], k; three(on);
        var VERD = [['כמעט כלום', C.mint, 'c2.low+1.2'], ['נשאר מרווח 14', C.mint, 'c2.fourteen-1.2'], ['אין קשר', C.coral, 'c2.cut-0.5']], NUMS = ['0', '−5', '−49'], when = ['c2.low+0.9', 'c2.eight+1.5', 'c2.high+0.9'];
        X.save(); var g = X.createLinearGradient(0, 760, 0, 870); g.addColorStop(0, 'rgba(10,16,24,0)'); g.addColorStop(1, 'rgba(10,16,24,.72)'); X.fillStyle = g; X.fillRect(0, 760, 1920, 320); X.restore();
        for (k = 0; k < 3; k++) { var al = 0.35 + 0.65 * on[k]; F.text(NAMEF[k], XF[k], 856, { s: 50, w: 800, a: 'center', al: al * F.io('c2-0.2', null, 0.6), sh: true }); F.text(VERD[k][0], XF[k], 922, { s: 46, w: 800, a: 'center', c: VERD[k][1], al: F.io(VERD[k][2], null, 0.5), sh: true }); F.text(NUMS[k], XF[k] + 185, 470, { s: 100, w: 800, a: 'left', c: k ? C.coral : C.mint, ltr: true, al: F.io(when[k], null, 0.5), sh: true }); F.text('דציבלים', XF[k] + 187, 524, { s: 38, w: 700, a: 'left', al: F.io(when[k], null, 0.5), sh: true }); }
      } },
      { a: 'c3-0.4', fi: 0.9, draw: function () {
        var u = F.go('c3.room-1.6', 'c3.room+0.2'), j; F.space(); [[470, 375, 'סביב 8 ג\'יגה-הרץ', C.ice, F.io('c3.anyway-0.5', null, 0.6)], [700, 1500, 'סביב 26 ג\'יגה-הרץ', C.sun, F.clamp(u * 3)]].forEach(function (q, k) { var w = q[1] * 0.68 * (k ? Math.max(0.25, u) : 1); alpha(q[4], function () { X.fillStyle = q[3]; X.globalAlpha *= 0.9; X.beginPath(); X.roundRect(110, q[0], w, 92, 14); X.fill(); X.save(); X.beginPath(); X.rect(110, q[0], w, 92); X.clip(); X.fillStyle = 'rgba(8,16,34,.62)'; for (j = 0; j < 40 * (k ? 4 : 1); j++) { var px = 110 + ((j * 97.3 + F.t * 150) % (q[1] * 0.68)), py = q[0] + 16 + (j * 37 % 5) * 15; X.fillRect(px, py, 16, 6); } X.restore(); F.text(q[2], 110, q[0] - 24, { s: 48, w: 700, a: 'left', c: '#ffffff' }); }); });
        F.say('c3.anyway-1.4', 'c3.room-1.3', ['אז למה', 'לשדר ב-26?'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('c3.room-1', 999, ['פי 4 יותר מקום:', 'משדרים מהר יותר'], { y: 440, s: 74, cs: [C.sun] });
      } },
      { a: 'c3.sdo-0.9', fi: 0.9, draw: function () { F.photo('film/sdo.jpg', { flat: true, z: [1.05, 1.13], x: 0.42, y: 0.5 }); F.shade('r', 0.72); F.say('c3.sdo-0.5', 999, ['SDO', 'מצלם את השמש', 'מסביב לשעון'], { y: 440, s: 84, cs: [C.sun] }); } },
      { a: 'c3.stop-2.4', fi: 0.9, draw: function () { F.clip('sun5', { speed: 1, z: 1.24, x: 1 }); F.shade('r', 0.75); F.say('c3.stop-2', 999, ['ומשדר ב-26', 'ג\'יגה-הרץ', 'בלי הפסקה'], { y: 440, s: 84, cs: [null, null, C.sun] }); } },
      { a: 'c3.desert-1.6', fi: 0.9, draw: function () {
        var w = F.go('c3.one-1.7', 'c3.one+0.3'), two = F.io('c3.two-0.6', null, 0.7), p; desert(w, 0.9, 0.9); F.shade('r', 0.62); p = desert.px; if (p) { var yy = 832; alpha(two, function () { X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 12; X.beginPath(); X.moveTo(p[0][0], yy); X.lineTo(p[1][0], yy); X.moveTo(p[0][0], yy - 18); X.lineTo(p[0][0], yy + 18); X.moveTo(p[1][0], yy - 18); X.lineTo(p[1][0], yy + 18); X.stroke(); }); F.text('5 ק"מ', (p[0][0] + p[1][0]) / 2, yy - 24, { s: 58, w: 800, a: 'center', al: two, sh: true }); F.text('לא בקנה מידה', (p[0][0] + p[1][0]) / 2, yy + 52, { s: 32, w: 600, a: 'center', c: '#f1ead9', al: two, sh: true }); }
        F.say('c3.desert-1.1', 'c3.two-1', ['התחנה: במדבר,', 'ששם כמעט', 'לא יורד גשם'], { y: 420, s: 76, cs: [C.sun] }); F.say('c3.two-0.7', 'c3.one-1.9', ['ושתי צלחות'], { y: 440, s: 96, cs: [C.sun] }); F.say('c3.one-1.6', 'c3.end+0.4', ['סופה מעל אחת?', 'השנייה עוד', 'שומעת'], { y: 420, s: 80, cs: [C.coral, null, C.mint] });
        F.rule('c3.end+0.6', 999, ['תדר גבוה: יותר מקום,', 'אבל הגשם לוקח יותר.'], { s: 92, cs: [C.sun, C.coral] });
      } },

      /* ---- 4: how many watts ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); sat(600, 520, 8.2, { stars: 0.6 }, { open: 1, glow: { tx: SUN } }); F.say('d1.watts-0.4', 'd1.guessed-1.1', ['כמה ואט', 'צריך?'], { y: 440, s: 104, cs: [null, C.sun] }); F.say('d1.guessed-0.8', 999, ['בפרק 3', 'ניחשנו 30'], { y: 440, s: 96, cs: [null, C.sun] }); } },
      { a: 'd1.dish-1.1', fi: 0.9, draw: function () {
        F.space(); margins([['30 ואט', 27, F.lin('d1.dish+0.2', 'd1.dish+1.8'), SUN, 380], ['ואט אחד', 12, F.lin('d1.one-1', 'd1.one+0.2'), C.mint, 800]], F.io('d1.dish+1.4', null, 0.7)); F.text('המרווח, בדציבלים', 110, 300, { s: 44, w: 700, a: 'left', c: GREY, al: F.io('d1.dish-0.8', null, 0.6) });
        F.say('d1.dish-0.7', 'd1.times-1.5', ['עם הצלחת,', '30 ואט'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('d1.times-1.2', 'd1.one-1.2', ['פי 500', 'ממה שצריך'], { y: 440, s: 92, cs: [C.sun] }); F.say('d1.one-0.9', 999, ['גם ואט אחד', 'היה מספיק'], { y: 440, s: 88, cs: [C.mint] });
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () { galileo('d2-0.4'); F.say('d2+0.2', 'd2.galileo-0.7', ['אז למה', 'לא ואט אחד?'], { y: 440, s: 92, cs: [null, C.sun] }); F.say('d2.galileo-0.4', 999, ['Galileo:', 'האנטנה הגדולה', 'לא נפתחה'], { y: 420, s: 82, cs: [C.sun] }); } },
      { a: 'd2.stuck-2.2', fi: 0.9, draw: function () {
        /* seen from below: the dish, turned aside and dead, and next to it the small wide antenna that still talks */
        var w = F.io('d2.wide-0.5', null, 0.8), u = F.t - F.at('d2.stuck-2.2'), A = [0.36, 0.34, 0.71], B = S.add([0.33, -0.3, 0.7], S.apply(S.mul(S.turn([0, 0, 1], -120), S.turn([0, 1, 0], 62)), [0, 0, 0.12]));
        F.space(); F.sat({ stars: 0.7, sat: { wing: -60, dish: [-120, 62], glow: w > 0.3 ? { sband: ICE } : {} }, cam: { yaw: 24 + 0.6 * u, pitch: -26, dist: 4.9, fov: 34, at: [0.1, 0, 0.45], shift: [-0.19, -0.05] }, sun: S.unit([0.7, -0.35, 0.5]), shine: 0.9, amb: 0.34, marks: { dish: B, small: A } });
        var q = F.spot && F.spot.small, d = F.spot && F.spot.dish; if (q) rays(q, [q[0] - 30, 1300], 58, w, ICE, 7, 74);
        if (d) F.tag('d2.stuck-0.6', 999, 'תקועה', [d[0] + 34, d[1] - 4], [d[0] + 140, d[1] + 26], { c: C.coral, s: 58 });
        F.say('d2.stuck-1.7', 'd2.wide-1.1', ['נניח שהמנועים', 'של הצלחת נתקעו'], { y: 430, s: 74, cs: [null, C.coral] }); F.say('d2.wide-0.8', 999, ['נשארה רק', 'האנטנה הרחבה'], { y: 430, s: 80, cs: [null, C.ice] });
      } },
      { a: 'd2.watt-1.2', fi: 0.9, draw: function () {
        var n = F.go('d2.sixteen-1.4', 'd2.sixteen-0.3') + 7 * F.go('d2.half-1', 'd2.half+0.9'); F.space(); album(n, F.io('d2.watt-1', null, 0.6)); F.num('d2.watt-0.7', 'd2.ten-0.7', 'ואט אחד', 'תמונה אחת מכל 16', { y: 470, s: 110, us: 66, c: C.coral }); F.num('d2.ten-0.4', 'd2.half+1.6', '10 ואט', 'חצי מהתמונות', { y: 470, s: 130, us: 72, c: C.mint }); F.say('d2.half+1.9', 999, ['והמרווח:', 'יותר מ-4'], { y: 470, s: 100, cs: [null, C.mint] });
      } },
      { a: 'd3-0.4', fi: 0.9, draw: function () { F.clip('ocean', { from: 4, speed: 0.4 }); F.shade('r', 0.6); sat(600, 500, 9.4); F.num('d3.choice-0.5', 999, '10 ואט', ['ההספק הקטן ביותר', 'שעוד מציל את המשימה'], { y: 460, s: 170, us: 60, c: C.sun }); } },
      { a: 'd3.gift-0.9', fi: 0.9, draw: function () { F.space(); gift(380, 'חשמל', 150, 63, F.lin('d3.gift+0.2', 'd3.gift+1.2'), F.lin('d3.sixty-0.8', 'd3.sixty+0.3'), SUN); gift(650, 'חום', 120, 53, F.lin('d3.sixty+0.8', 'd3.sixty+1.6'), F.lin('d3.heat-1', 'd3.heat-0.1'), HOT); F.say('d3.gift-0.5', 999, ['ויש גם מתנה:', 'פחות חשמל,', 'ופחות חום'], { y: 430, s: 76, cs: [null, C.sun, HOT] }); } },
      { a: 'd3.margin-0.4', fi: 0.7, draw: function () {
        F.space(); margins([['יום רגיל', 22, F.lin('d3.margin-0.2', 'd3.margin+1'), C.mint, 380], ['הצלחת תקועה', 4.6, F.lin('d3.bad-1.4', 'd3.bad-0.3'), C.coral, 800]], F.io('d3.margin+0.6', null, 0.7)); F.text('המרווח, בדציבלים', 110, 300, { s: 44, w: 700, a: 'left', c: GREY, al: F.io('d3.margin-0.3', null, 0.6) });
        F.say('d3.margin-0.1', 'd3.bad-1.7', ['המרווח הגדול', 'הוא לא בזבוז'], { y: 440, s: 78, cs: [C.mint] }); F.say('d3.bad-1.4', 'd3.end+0.4', ['הוא שמור', 'ליום הרע'], { y: 440, s: 92, cs: [null, C.coral] });
        F.rule('d3.end+0.6', 999, ['את ההספק בוחרים ליום הרע,', 'לא ליום הטוב.'], { s: 92, cs: [C.sun] });
      } },

      /* ---- once more, and over to the first demonstration ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { F.space(); F.windows(lamps('r1'), { lit: F.io('r1', null, 0.8), names: NAMES, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); F.title('r2.turn-0.4', 'r2.sim-0.9', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t4-ledger', { st: [[0, { p: 10, el: 10, how: 'dish' }], ['r2.sim+4', { p: 10, el: 10, how: 'dish' }]], box: [200, 90, 1504, 846], al: F.io('r2.sim-0.6', 'r2.guess-0.7', 0.6) });
      } },
      { a: 'r2.guess-0.8', fi: 0.9, draw: function () {
        var s = key([['r2.guess-0.8', -HALF], ['r2.over-1', -HALF], ['r2.over+0.9', 0]]), p; ground(); fly(s); p = place(-HALF); p[0] = Math.max(p[0], 200); F.text('22', p[0], p[1] + 150, { s: 110, w: 800, a: 'center', c: C.mint, al: F.io('r2.guess', null, 0.6), sh: true }); F.text('?', TOP[0] + 74, 440, { s: 120, w: 800, a: 'left', c: C.sun, al: F.io('r2.over+0.9', null, 0.6), sh: true });
        F.text('תחילת המעבר', p[0], p[1] + 204, { s: 42, w: 700, a: 'center', al: F.io('r2.guess', null, 0.6), sh: true }); F.text('מעל הראש', TOP[0], 640, { s: 42, w: 700, a: 'center', al: F.io('r2.over+0.9', null, 0.6), sh: true });
        F.say('r2.guess-0.3', 'r2.over-0.6', ['המרווח שלנו:', '22 דציבלים'], { y: 400, s: 84, cs: [null, C.mint] }); F.say('r2.over-0.3', 'r2.many-1', ['האות חזק', 'פי 9'], { y: 400, s: 96, cs: [null, C.sun] }); F.say('r2.many-0.7', 999, ['כמה יהיה', 'המרווח?'], { y: 350, s: 92 }); F.say('r2.many+0.9', 999, ['25?', '33?', '200?'], { y: 640, s: 92, cs: [C.sun, C.sun, C.sun] });
      } }
    ];
  }
});
