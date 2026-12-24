/* Chapter 4, the closing film: the two questions of the opening get their answers, one after the other, then the loop that connects them. Only then
   Hitomi again, as a chain of causes, each link with the topic that explains it, and the one simple check that would have stopped the chain.
   Voice alone: no music and no effects under words. */
FILM({
  name: 'hn04_sum',
  about: 'סיום פרק 4: איך לוויין יודע לאן הוא פונה, איך הוא מסתובב כשאין מה לדחוף, הלולאה שמחברת ביניהם, מה בדיוק השתבש ב-Hitomi, ואיזו בדיקה פשוטה הייתה מצילה אותו',
  sources: ['JAXA: Hitomi Experience Report, Investigation of Anomalies, 2016', 'NASA, Earth in 4K (jsc2023m000111)'],
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'סיום פרק 4 · השאלה הראשונה', 'איך יודעים לאן פונים'], ['a2-0.4', 'סיום פרק 4 · השאלה השנייה', 'איך מסתובבים כשאין מה לדחוף'], ['a3-0.4', 'סיום פרק 4', 'הלולאה שמחברת ביניהם'], ['b1-0.4', 'סיום פרק 4 · דוגמה', 'מה קרה ל-Hitomi'],
    ['b4-0.4', 'סיום פרק 4 · דוגמה', 'הבדיקה שהייתה מצילה אותו'], ['r1-0.4', 'סיום פרק 4', 'מה מחכה בפרק הבא'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'This is the end of chapter four. At the beginning we asked two questions: |q1| how does a satellite know which way it is facing, |q2| and how does it turn, when there is nothing to push against? Now we can put the answers together. Then we will go back to |hitomi| Hitomi, the telescope that tore itself apart, and see exactly what went wrong.',
     'הגענו לסוף פרק ארבע. בתחילת הפרק שאלנו שתי שאלות: |q1| איך לוויין יודע לאן הוא פונה{poneh}, |q2| ואיך הוא מסתובב, כשאין מה לדחוף? עכשיו אפשר לחבר את התשובות. ואחר כך נחזור אל |hitomi| היטומי{Hitomi}, הטלסקופ שהתפרק בחלל, ונראה בדיוק מה השתבש.', 1.0,
     'הגענו לסוף פרק 4. בתחילת הפרק שאלנו שתי שאלות: איך לוויין יודע לאן הוא פונה, ואיך הוא מסתובב, כשאין מה לדחוף? עכשיו אפשר לחבר את התשובות. ואחר כך נחזור אל Hitomi, הטלסקופ שהתפרק בחלל, ונראה בדיוק מה השתבש.'],
    ['a1', "Let's start with how it knows. |look| It looks outside. One direction is not enough. If the satellite only knows where the Sun is, |round| it can turn around that line, and nothing will seem to change. That is why it compares |two| at least two directions. The most precise ones are the |stars| stars. And between one look at the stars and the next, a |gyro| gyroscope measures every rotation.",
     'נתחיל בשאלה איך הוא יודע. |look| הוא מסתכל החוצה. כיוון אחד לא מספיק. אם הלוויין יודע רק איפה השמש, |round| הוא יכול להסתובב סביב הקו שמחבר ביניהם, ושום דבר לא ייראה לו שונה. לכן הוא משווה |two| לפחות שני כיוונים. הכי מדויקים הם |stars| הכוכבים. ובין מבט אחד בכוכבים למבט הבא, |gyro| ג\'ירוסקופ מודד כל סיבוב.', 1.6],
    ['a2', "And how does it turn? |wheel| It spins a small wheel inside its body. The wheel turns one way, and the whole satellite turns |other| the other way. This takes no fuel, only electricity. But small pushes from outside |fill| slowly fill the wheels, until they can't spin any faster. So once a day, |mag| magnets push against the magnetic field of the Earth, and empty them.",
     'ואיך הוא מסתובב? |wheel| הוא מסובב גלגל קטן בתוך הגוף שלו. הגלגל מסתובב לצד אחד, והלוויין כולו מסתובב |other| לצד השני. בשביל זה לא צריך דלק, רק חשמל. אבל דחיפות קטנות מבחוץ |fill| ממלאות לאט את הגלגלים, עד שהם לא יכולים להסתובב מהר יותר. לכן, פעם ביום, |mag| מגנטים נשענים על השדה המגנטי של כדור הארץ, ומרוקנים אותם.', 1.6],
    ['a3', 'What connects the two is |loop| the loop. The satellite measures, |comp| compares, |corr| and corrects, ten times every second. It pushes according to the error, and brakes according to the speed of the turn. |stop| That is how it stops exactly in the right place.',
     'מה שמחבר בין השתיים הוא |loop| הלולאה. הלוויין מודד, |comp| משווה{mashve}, |corr| ומתקן, עשר פעמים בשנייה. הוא דוחף לפי הטעות, ובולם לפי מהירות הסיבוב. |stop| ככה הוא נעצר בדיוק במקום.', 3.4,
     'מה שמחבר בין השתיים הוא הלולאה. הלוויין מודד, משווה, ומתקן, 10 פעמים בשנייה. הוא דוחף לפי הטעות, ובולם לפי מהירות הסיבוב. ככה הוא נעצר בדיוק במקום.'],
    ['b1', 'And now we can explain what happened to Hitomi. In March twenty sixteen it turned to a new target, |still| and stopped. It was standing still. But its star camera |lost| gave no answer for a while, and the computer was left with only one measurement. And that measurement |wrong| was wrong. It said that the telescope was turning.',
     'ועכשיו אפשר להסביר מה קרה לטלסקופ היטומי{Hitomi}. במרץ אלפיים ושש עשרה הוא הסתובב אל מטרה חדשה, |still| ונעצר. הוא עמד במקום. אבל מצלמת הכוכבים שלו |lost| לא ענתה במשך כמה זמן, והמחשב נשאר עם מדידה אחת בלבד. והמדידה הזאת |wrong| הייתה שגויה. היא אמרה שהטלסקופ מסתובב.', 0.9,
     'ועכשיו אפשר להסביר מה קרה לטלסקופ Hitomi. במרץ 2016 הוא הסתובב אל מטרה חדשה, ונעצר. הוא עמד במקום. אבל מצלמת הכוכבים שלו לא ענתה במשך כמה זמן, והמחשב נשאר עם מדידה אחת בלבד. והמדידה הזאת הייתה שגויה. היא אמרה שהטלסקופ מסתובב.'],
    ['b2', 'The loop did what it always does: |turn| it turned the telescope the other way. Now the telescope really was turning, and slowly it moved away from the right direction. The small pushes from outside |fill| filled its wheels. The magnets were supposed to empty them, but |mags| their commands were written for another direction, so they did not help.',
     'הלולאה עשתה מה שהיא תמיד עושה: |turn| היא סובבה את הטלסקופ לצד השני. עכשיו הוא באמת הסתובב, ולאט לאט התרחק מהכיוון הנכון. הדחיפות הקטנות מבחוץ |fill| מילאו את הגלגלים שלו. המגנטים היו אמורים לרוקן אותם, אבל |mags| הפקודות שלהם נכתבו לכיוון אחר, והם לא עזרו.', 0.9],
    ['b3', 'So the telescope went into |safe| safe mode, and fired its thrusters to stop the rotation. But a month earlier, a |boom| six-meter boom had opened behind it, and a longer body is harder to turn. Because of that, the settings of the thrusters had been changed, |bad| and the change was wrong. Every push that was meant to stop the telescope made it turn |faster| faster, until its solar panels |tore| were torn off.',
     'אז הטלסקופ עבר |safe| למצב בטוח, והפעיל נחירים כדי לעצור את הסיבוב. אבל חודש קודם נפתח מאחוריו |boom| מוט של שישה מטרים, וגוף ארוך יותר קשה יותר לסובב. בגלל זה שינו את ההגדרות של הנחירים, |bad| והשינוי היה שגוי. כל דחיפה שהייתה צריכה לעצור את הטלסקופ סובבה אותו |faster| מהר יותר, עד שהלוחות הסולאריים שלו |tore| נתלשו.', 1.8,
     'אז הטלסקופ עבר למצב בטוח, והפעיל נחירים כדי לעצור את הסיבוב. אבל חודש קודם נפתח מאחוריו מוט של 6 מטרים, וגוף ארוך יותר קשה יותר לסובב. בגלל זה שינו את ההגדרות של הנחירים, והשינוי היה שגוי. כל דחיפה שהייתה צריכה לעצור את הטלסקופ סובבה אותו מהר יותר, עד שהלוחות הסולאריים שלו נתלשו.'],
    ['b4', 'Which check would have saved it? |ask| One simple question, to another sensor: where is the Sun? A Sun sensor is not very precise, but it knows when the light is coming from the |side| wrong side. On our satellite, this check raises the |alarm| alarm after twenty-eight minutes. Hitomi had |hours| hours.',
     'איזו בדיקה הייתה מצילה אותו? |ask| שאלה אחת פשוטה, לחיישן אחר: איפה השמש? חיישן שמש הוא לא מדויק במיוחד, אבל הוא יודע מתי האור מגיע |side| מהצד הלא נכון. בלוויין שלנו, הבדיקה הזאת |alarm| מזהירה אחרי עשרים ושמונה דקות. לטלסקופ היטומי{Hitomi} היו |hours| שעות.', 3.6,
     'איזו בדיקה הייתה מצילה אותו? שאלה אחת פשוטה, לחיישן אחר: איפה השמש? חיישן שמש הוא לא מדויק במיוחד, אבל הוא יודע מתי האור מגיע מהצד הלא נכון. בלוויין שלנו, הבדיקה הזאת מזהירה אחרי 28 דקות. לטלסקופ Hitomi היו שעות.'],
    ['r1', 'So now our satellite can hold its direction. But that creates a new problem. One side of it |hot| always faces the Sun, and heats up. The other side |cold| always faces the cold, dark sky. How do you keep a satellite |both| from getting too hot on one side, and too cold on the other? That is the next chapter.',
     'אז עכשיו הלוויין שלנו יודע לשמור על כיוון. אבל זה יוצר בעיה חדשה. צד אחד שלו |hot| פונה{poneh} תמיד אל השמש, ומתחמם. הצד השני |cold| פונה{poneh} תמיד אל השמיים הקרים והחשוכים. איך שומרים על לוויין |both| שלא יתחמם מדי בצד אחד, ולא יקפא בצד השני? על זה נלמד בפרק הבא.', 1.5],
    ['r2', "But before that, |you| it's your turn. First, connect the |map| concept map of this chapter. Then help a customer, who wants to photograph |three| three fields in one pass, instead of two.",
     'אבל לפני זה, |you| תורכם. קודם חברו את |map| מפת המושגים של הפרק. ואחר כך עזרו ללקוח, שרוצה לצלם |three| שלושה שדות במעבר אחד, במקום שניים.', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, P = window.Parts, L = window.Lab, D = Math.PI / 180, SUN = S.unit([0.35, 0.55, -0.75]), SKY = [0.55, 0.45, -0.7], UP = S.turn([1, 0, 0], 62), Y = '#ffd36b', B = '#7fd0ff';
    function sum(a, fn) { var A = 0, t; for (t = F.at(a); t < F.t; t += 1 / 30) A += fn(t) / 30; return A; }
    function eye(yaw, pitch) { return S.unit(S.orbitCam({ yaw: yaw, pitch: pitch, dist: 9, fov: 32, at: [0, 0, 0] }, 768, 432).eye); }
    /* the satellite and the line to the Sun; ring: how clearly everything the camera may look at is seen; star: a second direction, 0..1 */
    function look(v) { return S.apply(S.turn(SUN, v), [0, 0, 1]); }
    function sunline(v, ring, star) {
      var st = S.unit([-0.75, -0.35, -0.55]), e; F.sat({ stars: 0.5, sat: { wing: 0, glow: { suns: Y } }, q: S.turn(SUN, v), cam: { yaw: 118, pitch: 14, dist: 10.4, fov: 34, at: [0, 0, 0.1], shift: [-0.2, 0.09] }, sun: SUN, shine: 0.5, amb: 0.22, over: function (c, cam) {
        var R = [], k; S.arrow(c, cam, S.scale(SUN, 1.0), S.scale(SUN, 2.5), C.sun, 4); e = [cam.at(S.scale(SUN, 2.5)), cam.at(S.scale(st, 2.95))]; c.save(); c.globalAlpha *= ring; for (k = 0; k <= 60; k++) R.push(S.scale(look(k * 6), 2.1)); S.path(c, cam, R, C.ice, 2.4); S.arrow(c, cam, S.scale(look(v), 0.75), S.scale(look(v), 2.1), C.ice, 4); c.restore(); if (star > 0) { c.save(); c.globalAlpha *= star; S.arrow(c, cam, S.scale(st, 1.0), S.scale(st, 2.7), C.mint, 4); c.restore(); } } });
      if (e) { F.text('השמש', e[0][0] * 2.5 - 40, e[0][1] * 2.5 + 26, { s: 46, w: 700, a: 'right', c: C.sun }); if (star > 0) F.text('כוכב', e[1][0] * 2.5, e[1][1] * 2.5 + 10, { s: 46, w: 700, a: 'center', c: C.mint, al: star }); }
    }
    /* our satellite as glass. o: { spin: how far the wheels have turned, body, w, m, full, see, think: 0..1 how brightly the wheels, the magnets, full wheels, the sensors and the computer shine, a1, a2: the arrows of the wheel and of the body, field, cam } */
    function glass(o) {
      var g = {}, k = function (c, u) { return S.mixHex('#000000', c, u); }, w = o.full > 0.02 ? S.mixHex(Y, '#ff7a4d', o.full) : k(Y, o.w || 0); if (o.w > 0.02 || o.full > 0.02) g.w1 = g.w2 = g.w3 = g.w4 = w; if (o.m > 0.02) g.rodx = g.rody = g.rodz = k(Y, o.m); if (o.see > 0.02) g.star1 = g.star2 = g.gyro = k(B, o.see); if (o.think > 0.02) g.computer = k('#ffffff', o.think);
      F.sat({ stars: 0.5, sat: { wing: 0, open: 1, dim: 1, spin: [o.spin, o.spin, o.spin, o.spin], glow: g }, q: S.turn([0, 0, 1], -(o.body || 0)), cam: Object.assign({ yaw: 52, pitch: 36, dist: 7.6, fov: 32, at: [0, 0, -0.1], shift: [-0.19, 0] }, o.cam), sun: SUN, shine: 0.6, amb: 0.26,
        before: function (c, cam) { if (!(o.field > 0)) return; var b = S.unit([0.5, 0.1, 0.86]), u = S.unit(S.cross(b, [0, 1, 0])), k; c.save(); c.globalAlpha *= o.field; for (k = -2; k <= 2; k++) [-1.3, 1.3].forEach(function (y) { var p = S.add(S.scale(u, k * 0.95), [0, y, 0]); S.path(c, cam, [S.add(p, S.scale(b, -5)), S.add(p, S.scale(b, 5))], 'rgba(120,185,250,.5)', 1.6); }); c.restore(); },
        over: function (c, cam) {
          if (o.a1 > 0) { c.save(); c.globalAlpha *= o.a1; L.ring3(c, cam, [0, 0, -0.42], [0, 0, 1], 0.5, 20, 290, C.sun, 5, true); c.restore(); }
          if (o.a2 > 0) { c.save(); c.globalAlpha *= o.a2; L.ring3(c, cam, [0, 0, 1.0], [0, 0, -1], 1.15, 200, 330, C.ice, 5, true); c.restore(); } } });
    }
    function hito(o, q, cam, more) { F.sat(Object.assign({ sat: null, stars: 0, items: S.move(P.hitomi(o), [0, 0, 0], q), cam: Object.assign({ yaw: 40, pitch: 20, dist: 19, fov: 32, at: [0, 0, 0], shift: [-0.21, 0.02] }, cam), sun: SKY }, more)); }
    /* what led to what: a chain that grows from the top down, under each link the topic that explains it. The newest link shines */
    var LINKS = [['b1.wrong-0.1', 'המדידה שגויה', 'נושא 3'], ['b2.turn-0.1', 'הלולאה מתקנת סיבוב שלא קיים', 'נושא 6'], ['b2.fill-0.1', 'הגלגלים מתמלאים', 'נושאים 4 ו-5'], ['b3.bad-0.1', 'הנחירים מסובבים אותו מהר יותר', 'נושא 2'], ['b3.tore-0.2', 'הלוחות נתלשים', '']];
    function chain() {
      var x0 = 1800, y0 = 330, st = 132, now = -1; LINKS.forEach(function (l, i) { if (F.t >= F.at(l[0])) now = i; });
      LINKS.forEach(function (l, i) {
        var p = F.io(l[0], null, 0.6), y = y0 + i * st, on = i === now, last = i === LINKS.length - 1; if (p <= 0) return; if (i) F.poly([[x0, y - st + 22], [x0, y - st + 22 + (st - 44) * F.eo(p)]], 'rgba(255,255,255,.45)', 5);
        F.dot(x0, y, on ? 17 : 12, last ? C.coral : on ? C.sun : '#fff', { al: p, glow: on ? 18 : 0 }); F.text(l[1], x0 - 52, y + 16, { s: 54, w: 700, a: 'right', c: last ? C.coral : on ? C.sun : C.w, al: p }); if (l[2]) F.text(l[2], x0 - 52, y + 62, { s: 34, w: 500, a: 'right', c: C.ink, al: p });
      });
    }
    /* how far the telescope has turned away, in degrees: slowly at first, and wildly at the end */
    function drift() { var t = Math.max(0, F.t - F.at('b2.turn')); return 2.6 * t + 0.05 * t * t; }
    function wild() { var t = Math.max(0, F.t - F.at('b3.bad+0.8')); return 4.4 * t * t; }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () { F.photo('ch4/star-trails', { z: [1.04, 1.1], dim: 0.25 }); F.shade('r', 0.7); F.title(0.3, 's0.q1-0.7', 'סיום פרק 4', ['מערכות', 'לבקרת מצב'], { y: 470, s: 120 }); } },
      { a: 's0.q1-0.6', fi: 0.9, draw: function () { var u = F.t - F.at('s0.q1-0.6'); F.space(); F.sat({ stars: 0.5, sat: { wing: 48 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 1.6), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 16, dist: 9.4, fov: 32, at: [0, 0, 0], shift: [-0.21, 0] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.say('s0.q1-0.1', 's0.hitomi-0.7', ['איך יודעים', 'לאן פונים?'], { y: 330, s: 84, cs: [B, B] }); F.say('s0.q2-0.1', 's0.hitomi-0.7', ['איך מסתובבים', 'כשאין מה לדחוף?'], { y: 640, s: 84, cs: [Y, Y] }); } },
      { a: 's0.hitomi-0.7', fi: 0.9, draw: function () { var g = F.t - F.at('s0.hitomi+1.2'), u = F.t - F.at('s0.hitomi-0.7'); P.night(F, 0); hito({ gone: g > 0 ? 0.12 + g * 0.5 : 0 }, S.mul(S.turn([0.15, 1, 0.1], -30 - 40 * u), UP), { dist: 19 + Math.max(0, g) * 0.6 }); F.shade('r', 0.6); F.say('s0.hitomi', 999, ['Hitomi', 'מה בדיוק', 'השתבש?'], { y: 400, s: 96, cs: [null, C.sun, C.sun] }); } },

      /* ---- the first question ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { var v = sum('a1.round-0.4', function () { return 46; }), r = F.io('a1.round-0.9', null, 0.8); F.space(); sunline(v, r, 0); F.say('a1.look-0.1', 'a1.round-0.6', ['מסתכלים החוצה'], { y: 480, s: 84 }); F.say('a1.round-0.1', 999, ['כיוון אחד:', 'אפשר להסתובב', 'בלי להרגיש'], { y: 400, s: 80, cs: [C.sun] }); } },
      { a: 'a1.two-0.5', fi: 0.8, draw: function () { F.space(); sunline(sum('a1.round-0.4', function (t) { return t < F.at('a1.two-0.5') ? 46 : 0; }), 0, F.io('a1.two-0.1', null, 0.7)); F.say('a1.two', 999, ['לפחות', 'שני כיוונים'], { y: 440, s: 92, cs: [null, C.mint] }); } },
      { a: 'a1.stars-0.7', fi: 0.8, draw: function () {
        var g = F.io('a1.gyro-0.8', null, 0.8), pts = [[330, 418], [442, 354], [556, 452], [498, 570], [375, 602], [330, 418]], p = F.io('a1.stars+0.4', null, 1.1); F.space(); F.window([442, 490, 240], function () { F.photo('ch4/stars', { z: [1.1, 1.16], move: [0.2, 0.1] }); F.poly(pts.slice(0, 2 + Math.round(4 * p)), C.mint, 4, { al: p }); pts.forEach(function (q) { F.dot(q[0], q[1], 8, C.mint, { al: p }); }); }); F.text('מצלמת כוכבים', 442, 830, { s: 50, w: 600, a: 'center' });
        if (g > 0) { X.save(); X.globalAlpha *= g; F.sat({ sat: null, stars: 0, items: P.gimbal(S.turn([0, 0, 1], 24 * Math.sin(F.t * 0.7)), [0.2, 0.25, -1], F.t * 620), cam: { yaw: 52, pitch: 24, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [0.02, -0.02] } }); X.restore(); F.text('ג\'ירוסקופ', 1000, 830, { s: 50, w: 600, a: 'center', al: g }); }
        F.say('a1.stars', 999, ['הכי מדויקים'], { y: 420, s: 76, cs: [C.mint] }); F.say('a1.gyro', 999, ['בין מבט למבט'], { y: 560, s: 76, cs: [C.sun] });
      } },

      /* ---- the second question ---- */
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        var w = F.io('a2.wheel-0.2', null, 0.6), a1 = F.io('a2.wheel+0.4', 'a2.fill-0.6', 0.6, 0.4), a2 = F.io('a2.other-0.4', 'a2.fill-0.6', 0.6, 0.4), sp = sum('a2.wheel', function (t) { return 760 * F.eio(F.clamp((t - F.at('a2.wheel')) / 1.2)); }), bd = sum('a2.other-0.8', function (t) { return 15 * F.eio(F.clamp((t - F.at('a2.other-0.8')) / 1)) * (1 - F.eio(F.clamp((t - F.at('a2.fill-1.4')) / 1))); }); F.space();
        glass({ spin: sp, body: bd, w: w, a1: a1, a2: a2 }); F.say('a2.wheel', 'a2.fill-0.6', ['הגלגל לצד אחד,'], { y: 440, s: 76, c: Y }); F.say('a2.other-0.1', 'a2.fill-0.6', ['והלוויין לצד השני'], { y: 552, s: 76, c: C.ice });
        F.say('a2.fill-0.1', 999, ['הגלגלים מתמלאים'], { y: 440, s: 76, c: C.coral });
      } },
      { a: 'a2.fill-0.5', fi: 0.7, draw: function () {
        var u = F.lin('a2.fill', 'a2.mag-0.6'), v = F.go('a2.mag+0.6', 'a2.end+0.6'), f = u * (1 - 0.9 * v), m = F.io('a2.mag-0.1', null, 0.7), bx = 1790, w = 620; F.space(); glass({ spin: sum('a2.fill-0.5', function () { return 1100; }), full: f, m: m, field: m });
        F.text(m > 0.5 ? 'המגנטים מרוקנים אותם' : 'הגלגלים מתמלאים', bx, 440, { s: 66, w: 700, a: 'right', c: m > 0.5 ? C.sun : C.w }); X.fillStyle = 'rgba(255,255,255,.16)'; X.fillRect(bx - w, 500, w, 30); X.fillStyle = f > 0.7 ? C.coral : C.sun; X.fillRect(bx - w * f, 500, w * f, 30); F.text(Math.round(100 * f) + '%', bx, 610, { s: 66, w: 800, a: 'right', c: f > 0.7 ? C.coral : C.sun });
      } },

      /* ---- the loop ---- */
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var t = F.t, T2 = F.at('a3.corr+1.4'), fast = t > T2, ph = fast ? Math.floor((t - T2) * 3.2) % 3 : -1, one = fast ? +(ph === 0) : F.io('a3.loop-0.2', 'a3.comp-0.2', 0.3, 0.2), two = fast ? +(ph === 1) : F.io('a3.comp-0.1', 'a3.corr-0.2', 0.3, 0.2), three = fast ? +(ph === 2) : F.io('a3.corr-0.1', null, 0.3);
        F.space(); glass({ spin: 420 * t, see: one, think: two, w: three, body: -12 * (1 - F.go('a3.corr', 'a3.stop')) }); F.take('a3.end+0.6', [['a3.loop-0.1', 'מודדים', 'לאן הלוויין פונה עכשיו?'], ['a3.comp-0.1', 'משווים', 'כמה זה רחוק מהכיוון שרצינו?'], ['a3.corr-0.1', 'מתקנים', 'דוחפים, בולמים, ושוב מההתחלה.']], { y: 340, step: 195 }); F.rule('a3.end+0.5', 999, ['מודדים, משווים ומתקנים:', 'ככה לוויין שומר על הכיוון שלו.'], { cs: [null, C.sun] });
      } },

      /* ---- Hitomi, link after link ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var s = F.go('b1+0.6', 'b1.still+0.2'); P.night(F, 1); hito({}, S.mul(S.turn([0.15, 1, 0], -60 * (1 - s)), UP)); F.shade('r', 0.66);
        F.say('b1.still-0.1', 'b1.lost-0.6', ['עומד במקום'], { y: 480, s: 92, c: C.mint }); F.say('b1.lost', 'b1.wrong-0.5', ['מצלמת הכוכבים', 'לא עונה'], { y: 440, s: 80, cs: [null, C.coral] }); chain();
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () { var gh = F.io('b2.turn', 'b2.fill-0.6', 0.8, 0.5), q = S.mul(S.turn([0.15, 1, 0], -drift()), UP), gl = F.io('b2.fill-0.5', 'b3-0.5', 0.8, 0.5), f = F.lin('b2.fill', 'b2.end+0.4'), it = S.move(P.hitomi({ glass: gl, spin: 1500 * F.t, full: 0.9 * f }), [0, 0, 0], q); P.night(F, 4); hito({}, q, { dist: 19 - 3 * gl }, { items: gh > 0.02 ? it.concat(S.move(P.hitomi({ ghost: gh }), [0, 0, 0], UP)) : it }); F.shade('r', 0.66); chain(); } },
      { a: 'b3-0.4', fi: 0.9, draw: function () {
        var t = F.t, f1 = t > F.at('b3.safe+0.8') && t < F.at('b3.boom-1.0'), f2 = t > F.at('b3.bad+0.8') && t < F.at('b3.tore-0.4'), g = t - F.at('b3.tore'), a = drift() + wild(), tip = null, q = S.mul(S.turn([0.15, 1, 0], -a), UP); P.night(F, 7); hito({ fire: f1 || f2 ? 0.85 + 0.15 * Math.sin(t * 41) : 0, gone: g > 0 ? 0.12 + 0.9 * g : 0 }, q, { dist: 19 + Math.max(0, g) * 0.8 }, { over: function (c, cam) { tip = cam.at(S.apply(q, [0, 0, -3])); } }); F.shade('r', 0.66);
        if (tip) F.tag('b3.boom', 'b3.bad-0.5', 'מוט של 6 מטרים', [tip[0] * 2.5, tip[1] * 2.5], [Math.min(760, tip[0] * 2.5 + 60), tip[1] * 2.5 + 150], { c: C.sun, s: 48 }); chain();
      } },

      /* ---- the check that was missing ---- */
      { a: 'b4-0.4', fi: 0.9, draw: function () { F.photo('ch4/sun-limb', { z: [1.5, 1.6], x: 0.98, dim: 0.05 }); F.shade('r', 0.4); F.say('b4+0.6', 'b4.ask-0.6', ['איזו בדיקה', 'הייתה מצילה אותו?'], { y: 440, s: 88 }); F.say('b4.ask+0.2', 999, ['איפה', 'השמש?'], { y: 430, s: 140, cs: [null, C.sun] }); } },
      { a: 'b4.side-3.4', fi: 0.9, draw: function () {
        var u = F.lin('b4.side-1.0', 'b4.alarm'), al = u >= 1, sun = eye(90, 34), q = S.mul(S.turn(eye(34, 18), -10.1 * u), S.toZ(S.scale(sun, -1))), no = S.apply(q, [0, 0, -1]), e1, e2, on = F.io('b4.side-3.0', null, 0.7), bx = 1790, p = F.io('b4.side-0.7', null, 0.6); F.space();
        F.sat({ stars: 0.5, sat: { wing: 0, glow: { suns: al ? '#ff7a66' : '#ffe9a8' } }, q: q, cam: { yaw: 34, pitch: 18, dist: 10.2, fov: 34, at: [0, 0, 0], shift: [-0.1, 0.08] }, sun: sun, shine: 0.5, amb: 0.14, over: function (c, cam) { S.arrow(c, cam, S.scale(sun, 1.7), S.scale(sun, 3.1), Y, 4); if (u > 0.03) S.arrow(c, cam, S.scale(no, 1.7), S.scale(no, 3.1), al ? '#ff7a66' : B, 4); e1 = cam.at(S.scale(sun, 3.2)); e2 = cam.at(S.scale(no, 3.2)); } });
        if (e1) F.text('השמש', e1[0] * 2.5 - 24, e1[1] * 2.5 + 14, { s: 46, w: 700, a: 'right', c: C.sun, al: on }); if (e2 && u > 0.3) F.text('לאן הוא פונה', e2[0] * 2.5 - 10, e2[1] * 2.5 - 34, { s: 46, w: 700, a: 'left', c: al ? C.coral : C.ice, al: F.clamp((u - 0.3) * 6) });
        if (p > 0) { F.text(String(Math.round(28 * u)), bx, 520, { s: 200, w: 800, a: 'right', c: al ? C.coral : C.ink, al: p }); F.text(al ? 'דקות, ואזעקה' : 'דקות', bx, 610, { s: 60, w: 600, a: 'right', c: al ? C.coral : C.ink, al: p }); } F.say('b4.hours-0.7', 'b4.end+0.7', ['ל-Hitomi היו שעות'], { y: 760, s: 62 });
        F.rule('b4.end+0.5', 999, ['גם לולאה מושלמת לא תעזור,', 'אם המדידה שגויה.'], { cs: [null, C.sun] });
      } },

      /* ---- what comes next ---- */
      { a: 'r1-0.4', fi: 1, draw: function () { var u = F.t - F.at('r1'); F.photo('ch5/sun-star', { z: [1.04, 1.12], dim: 0.25 }); F.sat({ stars: 0, sat: { wing: 0 }, cam: { yaw: 150 - u * 1.2, pitch: 20, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.19, 0.03] }, sun: eye(150 - u * 1.2 + 118, 8), shine: 0.8, amb: 0.04 }); F.shade('r', 0.6); F.say('r1.hot-0.2', 'r1.both-0.6', ['צד אחד: השמש'], { y: 430, s: 80, c: C.sun }); F.say('r1.cold-0.2', 'r1.both-0.6', ['צד שני: קור וחושך'], { y: 550, s: 80, c: C.ice }); F.say('r1.both-0.1', 999, ['לא חם מדי,', 'ולא קר מדי'], { y: 440, s: 92, cs: [C.sun, C.ice] }); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        /* the real map of the chapter, only its windows and the lines between them */
        var N = { need: ['horizon', 91, 13], sens: ['stars', 91, 50], gyro: ['gyros', 91, 87], loop: [null, 64, 50], chk: ['star-trails', 64, 87], whl: ['wheels', 37, 50], rods: ['aurora', 37, 87], dist: ['sun-limb', 9, 13], body: [null, 9, 50], thr: ['thrusters', 9, 87] }, E = [['need', 'loop'], ['sens', 'loop'], ['gyro', 'loop'], ['chk', 'loop'], ['loop', 'whl'], ['whl', 'body'], ['rods', 'whl'], ['dist', 'body'], ['thr', 'body']], at = function (n) { return [140 + 9.5 * n[1], 190 + 7.3 * n[2]]; }, ks = Object.keys(N), t0 = F.at('r2.you-0.5'); F.space();
        E.forEach(function (e, i) { var p = F.eio(F.clamp((F.t - t0 - 0.5 - i * 0.16) / 0.5)), a = at(N[e[0]]), b = at(N[e[1]]); if (p > 0) F.poly([a, [F.lerp(a[0], b[0], p), F.lerp(a[1], b[1], p)]], 'rgba(170,205,255,.6)', 5); });
        ks.forEach(function (k, i) { var p = F.eo(F.clamp((F.t - t0 - i * 0.08) / 0.5)), c = at(N[k]), r = (k === 'loop' ? 96 : 76) * p; if (r < 2) return; if (N[k][0]) F.port('ch4/' + N[k][0], [c[0], c[1], r], { c: 'rgba(255,255,255,.85)' }); else { F.window([c[0], c[1], r], function () { F.fill('#101f42'); }); F.text(k === 'loop' ? 'הלולאה' : 'הגוף', c[0], c[1] + 14, { s: 42, w: 700, a: 'center', al: p }); } });
        F.say('r2.you-0.1', 'r2.map-0.4', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.map', 999, ['מפת', 'המושגים'], { y: 440, s: 92 });
      } },
      { a: 'r2.three-1.6', fi: 0.9, draw: function () { F.photo('ground/fields-60km', { z: [1.1, 1.16], flat: true, dim: 0.35 }); F.shade('r', 0.6); [[330, 330], [620, 560], [330, 780]].forEach(function (c, i) { var p = F.eo(F.clamp((F.t - F.at('r2.three-0.4') - i * 0.35) / 0.4)); if (p <= 0) return; X.save(); X.globalAlpha *= p; X.lineWidth = 7; X.strokeStyle = i === 2 ? C.sun : C.mint; X.strokeRect(c[0] - 120, c[1] - 84, 240, 168); X.restore(); F.text(String(i + 1), c[0], c[1] + 24, { s: 72, w: 800, a: 'center', c: i === 2 ? C.sun : C.mint, al: p }); }); F.say('r2.three-0.2', 999, ['שלושה שדות', 'במעבר אחד'], { y: 440, s: 92, cs: [C.sun] }); } }
    ];
  }
});
