/* Chapter 4, topic 4: Kepler lost two of its four wheels, and leaned on the sunlight. What a reaction wheel does, how it fills, and why there are four. */
FILM({
  name: 'הטלסקופ שנשען על אור השמש',
  about: 'הטלסקופ Kepler איבד שניים מארבעת הגלגלים שלו, ועבד עוד יותר מארבע שנים. מה גלגל תגובה עושה, סיבוב של 30 מעלות ב-50 שניות, איך הגלגלים מתמלאים בתשעה ימים, ולמה לוקחים ארבעה ומטים אותם.',
  sources: ['NASA: Kepler and K2 mission overview', 'NASA Ames: K2, Kepler\'s Second Light, 2013', 'NASA: הדמיה PIA20698'],
  rate: '-7%',
  clips: {},
  music: [[0, 'wonder'], ['o2-0.4', 'dark'], ['o3-0.4', 'title'], ['w1-0.4', 'walk'], ['w2-0.4', 'float'], ['n1-0.4', 'walk'], ['f1-0.4', 'tense'], ['r1-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.4', 'wonder'], ['t1-0.4', 'end']],
  fx: [['tick', 'o1.dim+1.2'], ['thud', 'o2.one'], ['thud', 'o2.second'], ['thud', 'o3.more+1'], ['whoosh', 'w1.push-0.1', 2.2], ['tick', 'w1.term'], ['tick', 'w2.brake'], ['tick', 'w2.zero'], ['thud', 'n1.whole+2.2'], ['tick', 'f2.limit'], ['thud', 'f2.sat'], ['thud', 'r1.dies'], ['tick', 'r2.tilt'], ['thud', 'r2.die'],
    ['thud', 'e1.first'], ['thud', 'e1.second'], ['whoosh', 'e1.around-0.6', 2], ['tick', 'e2.equal+1.5'], ['thud', 'e2.third'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'In two thousand and nine, a telescope called Kepler begins to stare at one patch of sky. It is waiting for a star to become just a little |dim| darker, because a planet is passing in front of it. That is how it found thousands of other worlds.',
      'בשנת 2009 טלסקופ בשם Kepler מתחיל לבהות בקטע אחד של שמיים. הוא מחכה שכוכב ייחלש קצת, כי כוכב לכת עובר לפניו. כך הוא מצא אלפי עולמות אחרים.', 1.6],
    ['o2', 'For this, it has to stand completely still, and it has four wheels that hold it. In July, twenty twelve, |one| one of them stops. The telescope goes on, as if nothing happened. In May, twenty thirteen, |second| another one stops. And now, it cannot hold its direction any more.',
      'בשביל זה הוא צריך לעמוד בלי לזוז בכלל, ויש לו ארבעה גלגלים שמחזיקים אותו. ביולי 2012 אחד מהם נעצר. הטלסקופ ממשיך, כאילו כלום. במאי 2013 נעצר עוד אחד. ועכשיו הוא כבר לא מצליח להחזיק כיוון.', 1.7],
    ['o3', 'Nobody can fly there and repair it. And still, Kepler worked for |more| more than four more years. How?',
      'אי אפשר לטוס לשם ולתקן. ובכל זאת Kepler עבד עוד יותר מארבע שנים. איך?', 2.4],
    ['w1', 'First, what do wheels do in there? Here is our own satellite, with walls made of glass. A motor |push| pushes a wheel one way, and so it pushes the satellite the other way. Four kilograms turn four hundred. This is a |term| reaction wheel.',
      'קודם כול, מה גלגלים עושים שם בפנים? זה הלוויין שלנו, עם קירות מזכוכית. מנוע דוחף גלגל לצד אחד, וכך הוא דוחף את הלוויין לצד השני. ארבעה ק"ג מסובבים 400. זה גלגל תגובה.', 1.9],
    ['w2', 'Now there are two fields to photograph in one pass, thirty degrees apart. For half of the way, the wheels speed |up| up. For the other half, they |brake| brake. The satellite stops at the second field, and the wheels are |zero| back where they started. A turn like this costs them nothing.',
      'עכשיו יש שני שדות לצלם במעבר אחד, 30 מעלות ביניהם. חצי מהדרך הגלגלים מאיצים. בחצי השני הם בולמים. הלוויין נעצר בשדה השני, והגלגלים חזרו למה שהיו. סיבוב כזה לא עולה להם כלום.', 1.8],
    ['n1', 'How long does it take? The wheels push with a tenth of a newton metre. |acc| Divide by the inertia of the satellite, a hundred and twenty: that is how fast the turn builds up. |half| Twenty-five seconds to the middle. |whole| Twenty-five more, to stop. |all| Thirty degrees, in fifty seconds.',
      'כמה זמן זה לוקח? הגלגלים דוחפים בעשירית ניוטון-מטר. מחלקים בהתמד של הלוויין, 120: זה הקצב שבו הסיבוב נבנה. 25 שניות עד האמצע. עוד 25 כדי לעצור. 30 מעלות ב-50 שניות.', 2.3],
    ['f1', 'But one thing never comes back. The air, the sunlight, and the pull of the Earth all push a little, always to the same |side| side. The wheels swallow it. And every day, they have to turn a little |faster| faster.',
      'אבל דבר אחד לא חוזר. האוויר, אור השמש והמשיכה של כדור הארץ דוחפים קצת, תמיד לאותו צד. הגלגלים בולעים את זה. ובכל יום הם צריכים להסתובב קצת יותר מהר.', 1.2],
    ['f2', 'After nine days they reach their |limit| limit, six thousand turns a minute. They can take no more, and the satellite begins to turn by itself. This is |sat| saturation. And you cannot simply stop a wheel. Everything it took, would go |back| back into the satellite. Somebody has to empty it, and that is our next topic.',
      'אחרי תשעה ימים הם מגיעים לגבול, 6,000 סיבובים בדקה. הם לא יכולים לקחת עוד, והלוויין מתחיל להסתובב לבד. זו רוויה. ואי אפשר פשוט לעצור גלגל. כל מה שהוא לקח יחזור ללוויין. מישהו צריך לרוקן אותו, וזה הנושא הבא.', 2.0],
    ['r1', 'Now, how many wheels? There are three axes, so three wheels should be enough. This body of glass is everything they can do together, in every direction. And then |dies| one wheel dies, and the body becomes a flat page. Around one axis, there is |none| nothing left.',
      'ועכשיו, כמה גלגלים? יש שלושה צירים, אז שלושה גלגלים אמורים להספיק. גוף הזכוכית הזה הוא כל מה שהם יכולים לעשות יחד, לכל כיוון. ואז גלגל אחד מת, והגוף נעשה דף שטוח. סביב ציר אחד לא נשאר כלום.', 1.7],
    ['r2', 'So we take four, and |tilt| tilt them. No wheel belongs to one axis. Each of them helps a little with all three. Now one can |die| die, it does not matter which, and something is still left in every direction.',
      'אז לוקחים ארבעה, ומטים אותם. אף גלגל לא שייך לציר אחד. כל אחד עוזר קצת לשלושתם. עכשיו אחד יכול למות, לא משנה איזה, ועדיין נשאר משהו בכל כיוון.', 2.0],
    ['e1', 'And now you understand Kepler. The |first| first wheel died, and nothing happened. The |second| second one died, and one axis was left with nobody to hold it. And the sunlight, which always pushes a little, began to turn the telescope |around| around.',
      'ועכשיו אתם מבינים את Kepler. הגלגל הראשון מת, ולא קרה כלום. השני מת, וציר אחד נשאר בלי אף אחד שיחזיק אותו. ואור השמש, שתמיד דוחף קצת, התחיל לסובב את הטלסקופ.', 1.6],
    ['e2', 'So the engineers asked the enemy for help. They turned the telescope, until the light pressed on both sides of its panels |equal| equally, like a pencil balanced on a finger. The |third| third wheel, was the light of the Sun.',
      'אז המהנדסים ביקשו עזרה מהאויב. הם סובבו את הטלסקופ עד שהאור לחץ על שני צידי הלוחות שלו באותה מידה, כמו עיפרון שמאוזן על אצבע. הגלגל השלישי היה אור השמש.', 1.9],
    ['e3', 'Every few hours, a short puff of gas put it back in its place. And so it went on, for more than four years, and found |new| hundreds of new worlds.',
      'כל כמה שעות, נשיפה קצרה של גז החזירה אותו למקום. וכך הוא המשיך עוד יותר מארבע שנים, ומצא מאות עולמות חדשים.', 2.0],
    ['t1', 'Three things to take with you. |one| A turn from target to target is speeding up, and braking. It costs the wheels nothing.',
      'שלושה דברים לקחת. סיבוב ממטרה למטרה הוא האצה ובלימה. הוא לא עולה לגלגלים כלום.', 0.7],
    ['t2', '|two| The small pushes fill the wheels, day after day, until somebody empties them.',
      'הדחיפות הקטנות ממלאות את הגלגלים, יום אחרי יום, עד שמישהו מרוקן אותם.', 0.7],
    ['t3', '|three| And four tilted wheels can lose any one of them. But not two.',
      'וארבעה גלגלים מוטים יכולים לאבד כל אחד מהם. אבל לא שניים.', 1.1],
    ['t4', 'Now turn the satellite yourself. And before you do, guess: with twice the force, will it take half the time?',
      'עכשיו סובבו את הלוויין בעצמכם. ולפני כן נחשו: עם כוח כפול, זה ייקח חצי מהזמן?', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C;
    /* how far a wheel has turned: a steady spin that dies out at the moment stop (seconds) */
    function angle(w, stop) { var t = F.t, tau = 0.9; return stop == null || t < stop ? w * t : w * stop + w * tau * (1 - Math.exp(-(t - stop) / tau)); }
    /* four tilted wheels in a pyramid; stops: the moment each one dies, or null */
    function wheels(stops) {
      var out = []; S.WHEELS.forEach(function (a, i) {
        var dead = stops[i] != null && F.t > stops[i], u = dead ? F.eo((F.t - stops[i]) / 1.2) : 0, c = [a[0] * 1.25, a[1] * 1.25, 0], q = S.mul(S.toZ(a), S.turn([0, 0, 1], angle(620, stops[i]))), col = S.mixHex('#dfe5ee', '#b4483c', u * 0.85);
        out.push({ m: 'rod', M: S.mat(c, q, [0.62, 0.62, 0.2]), sz: [1, 1, 1], k: 5, rep: [8, 1], c: col, metal: 0.7 * (1 - u * 0.5), r: 0.32 }, { m: 'ring', M: S.mat(c, q, [0.62, 0.62, 1.6]), sz: [1, 1, 1], c: S.mixHex('#c3cad5', '#d8604f', u), metal: 0.8 * (1 - u * 0.5), r: 0.3 }, { m: 'rod', M: S.mat(S.add(c, a, 0), q, [0.07, 0.07, 0.7]), sz: [1, 1, 1], c: '#9aa5b5', metal: 0.8, r: 0.3 });
      }); return out;
    }
    function four(stops, o) { F.space(); F.sat(Object.assign({ sat: null, items: wheels(stops), cam: { yaw: 40 + F.t * 1.6, pitch: 34, dist: 7.4, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.05] }, sun: [0.4, 0.5, -0.8], amb: 0.26 }, o)); }
    /* a star, and a planet that passes in front of it; the line under it is how bright the star is */
    function transit(a) {
      var x = F.x, X = 640, Y = 330, R = 190, u = (F.t - F.at(a)) / 5.2, px = X + (u * 2 - 1) * 330, g = x.createRadialGradient(X, Y, 0, X, Y, R * 1.9); g.addColorStop(0, 'rgba(255,247,225,1)'); g.addColorStop(0.42, 'rgba(255,214,130,1)'); g.addColorStop(0.525, 'rgba(255,176,72,.95)'); g.addColorStop(0.56, 'rgba(255,160,60,.28)'); g.addColorStop(1, 'rgba(255,150,50,0)'); x.fillStyle = g; x.fillRect(X - R * 2, Y - R * 2, R * 4, R * 4);
      function dip(v) { var d = Math.abs(v * 2 - 1) * 330; return F.clamp((R + 24 - d) / 48); }
      x.save(); x.beginPath(); x.arc(X, Y, R * 1.02, 0, 7); x.clip(); F.dot(px, Y + 34, 27, '#1a0d05'); x.restore(); var p = [], i; for (i = 0; i <= 120; i++) { var v = i / 120; if (v > u) break; p.push([X - 330 + 660 * v, 700 + 62 * dip(v)]); }
      F.poly([[X - 330, 700], [X + 330, 700]], 'rgba(255,255,255,.25)', 2, { dash: [6, 10] }); F.poly(p, C.sun, 6); if (p.length) F.dot(p[p.length - 1][0], p[p.length - 1][1], 10, C.sun, { glow: 22 }); F.text('בהירות הכוכב', X + 330, 660, { s: 40, w: 500, a: 'right', c: C.ink });
    }
    /* Kepler from the front: a tube, and four panels over its back that face the Sun, which is up. roll: degrees */
    function kepler(roll) { return S.move(window.Parts.kepler(), [0, 0, 0], S.turn([1, 0, 0], roll)); }
    function light(c, cam, roll, al) {
      c.save(); c.globalAlpha *= al; for (var k = -2; k <= 2; k++) S.arrow(c, cam, [0.6, k * 0.5, -2.5], [0.6, k * 0.5, -1.62 + 0.12 * Math.sin(F.t * 3 + k)], '#ffd27a', 2.2);
      [1, -1].forEach(function (s) { var th = 45 * s + roll, L = Math.max(0.08, Math.cos(th * Math.PI / 180)), n = [0, Math.sin(th * Math.PI / 180), -Math.cos(th * Math.PI / 180)], a = S.scale(n, 1.05 + 1.15 * L * L * 1.6), b = S.scale(n, 1.02); S.arrow(c, cam, S.add([0.9, 0, 0], a), S.add([0.9, 0, 0], b), Math.abs(roll) < 3 ? C.mint : C.coral, 5); }); c.restore();
    }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.photo('film/kepler.jpg', { z: [1.02, 1.1], x: [0.1, 0.25], y: 0.4, flat: true, b: 'o1.dim' }); F.shade('r', 0.45); F.say(1.2, 'o1.dim-0.7', ['Kepler', 'טלסקופ חלל, 2009'], { y: 560, s: 96, cs: [null, C.ink] }); } },
      { a: 'o1.dim-0.5', fi: 0.9, draw: function () { F.space(); transit('o1.dim-0.3'); F.say('o1.dim+1.6', 'o2-0.2', ['כוכב נחלש:', 'כוכב לכת עובר'], { y: 430, s: 80, cs: [null, C.sun] }); } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { four([F.at('o2.one'), null, F.at('o2.second'), null]); F.say('o2+1.6', 'o2.one-0.5', ['ארבעה גלגלים'], { y: 440, s: 88 }); F.say('o2.one', 'o2.second-0.6', ['יולי 2012', 'נשארו שלושה'], { y: 420, s: 80, cs: [C.ink] }); F.say('o2.second', 'o3-0.2', ['מאי 2013', 'נשארו שניים'], { y: 420, s: 80, cs: [C.ink, C.coral] }); } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { F.photo('film/kepler.jpg', { z: [1.0, 1.07], x: 0.4, y: 0.35, flat: true, dim: 0.3 }); F.shade('r', 0.5); F.title('o3.more+1', 'w1-0.4', 'החידה', ['איך עובדים', 'עם שני גלגלים?'], { y: 440, s: 104 }); } },
      /* ---- what a wheel does ---- */
      { a: 'w1-0.4', fi: 0.9, open: [700, 460, 40], draw: function () {
        var t = Math.max(0, F.t - F.at('w1.push')), k = 1 - Math.exp(-t * 0.7), body = 13 * t * k; F.space();
        F.sat({ sat: { open: 1, spin: [0, 1, 2, 3].map(function () { return -360 * 1.4 * t * k; }) }, q: S.turn([0, 0, 1], body), cam: { yaw: 60, pitch: 40, dist: 7.2, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.04] } }); F.say('w1.push+0.4', 'w1.term-0.5', ['הגלגלים לצד אחד,', 'הלוויין לצד השני'], { y: 430, s: 72, cs: [C.sun, C.mint] }); F.term('w1.term-0.2', 'w2-0.2', 'גלגל תגובה', ['4 ק"ג מסובבים', '400 ק"ג.'], { y: 420, s: 100 });
      } },
      { a: 'w2-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t4-slew', { st: [['w2-0.4', { q: 0.1, u: 0 }], ['w2.up-1.6', { u: 0 }], ['w2.brake-0.3', { u: 0.5, ease: 'lin' }], ['w2.zero-0.2', { u: 1, ease: 'lin' }]] }); } },
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('ch4/wheels', { z: [1.05, 1.13], dim: 0.68 }); F.sum('f1-0.3', [['n1.acc', '0.1 ניוטון-מטר, חלקי 120', '0.00083', 'רדיאן לשנייה²'], ['n1.half', 'להאיץ עד האמצע', '25', 'שניות'], ['n1.whole', 'ולבלום', '25', 'שניות'], ['n1.all', '30 מעלות', '50', 'שניות']], { y: 270, step: 145, wide: 1180 }); } },
      /* ---- the wheel that fills ---- */
      { a: 'f1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t4-fill', { st: [['f1-0.4', { t: 0, a: 1, dump: false }], ['f1.side', { t: 0 }], ['f1.end', { t: 5, ease: 'lin' }], ['f2.limit', { t: 9.2, ease: 'lin' }], ['f2.sat-0.4', { t: 9.2 }], ['f2.back-1', { t: 11 }]] }); } },
      { a: 'f2.back-0.8', fi: 0.8, draw: function () { var t = Math.max(0, F.t - F.at('f2.back-0.3')); F.space(); F.sat({ sat: { open: 1, spin: [0, 1, 2, 3].map(function () { return 900 * (1 - Math.exp(-t * 1.4)); }) }, q: S.turn([0.1, 0.05, 1], 30 * t - 18 * (1 - Math.exp(-t))), cam: { yaw: 60, pitch: 40, dist: 7.2, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.04] } }); F.say('f2.back', 'r1-0.2', ['עוצרים את הגלגל,', 'והכול חוזר לגוף'], { y: 430, s: 72, cs: [null, C.coral] }); } },
      /* ---- why four ---- */
      { a: 'r1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t4-four', { st: [['r1-0.4', { k: 'three', b: 0 }], ['r1.dies', { b: 1 }]], rot: [['r1-0.4', { yaw: 0.2, pitch: 0.35 }], ['r1.dies+0.5', { yaw: 0.9, pitch: 0.42 }], ['r1.end+1', { yaw: 1.3, pitch: 0.3 }]] }); } },
      { a: 'r2-0.4', fi: 0.7, draw: function () { F.space(); F.sim('t4-four', { k: 'b', st: [['r2-0.4', { k: 'four', b: 0 }], ['r2.die', { b: 1 }]], rot: [['r2-0.4', { yaw: 0.2, pitch: 0.4 }], ['r2.end+1.4', { yaw: 1.5, pitch: 0.4 }]] }); } },
      /* ---- the event, understood ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () { four([F.at('e1.first'), null, F.at('e1.second'), null]); F.say('e1.first', 'e1.second-0.5', ['נשארו שלושה:', 'יש כוח לכל כיוון'], { y: 420, s: 72, cs: [null, C.mint] }); F.say('e1.second', 'e1.around-1.7', ['נשארו שניים:', 'ציר אחד לבד'], { y: 420, s: 72, cs: [null, C.coral] }); } },
      { a: 'e1.around-1.5', fi: 0.8, draw: function () { var t = Math.max(0, F.t - F.at('e1.around-1.2')), roll = Math.min(70, 9 + 1.6 * t * t * 2.4); F.space(); F.sat({ sat: null, items: kepler(roll), cam: { yaw: 18, pitch: 12, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.02] }, sun: [0.25, 0, -1], amb: 0.24, over: function (c, cam) { light(c, cam, roll, 1); } }); F.say('e1.around-0.3', 'e2-0.2', ['האור מסובב אותו'], { y: 440, s: 76, c: C.coral }); } },
      { a: 'e2-0.4', fi: 0.8, draw: function () { var k = F.io('e2.equal-2.6', null, 3), roll = 34 * (1 - k) + 1.4 * Math.sin(F.t * 1.3) * k; F.space(); F.sat({ sat: null, items: kepler(roll), cam: { yaw: 18, pitch: 12, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.02] }, sun: [0.25, 0, -1], amb: 0.24, over: function (c, cam) { light(c, cam, roll, 1); } }); F.say('e2.equal+0.4', 'e2.third-0.4', ['שני הצדדים', 'נדחפים אותו דבר'], { y: 420, s: 72, c: C.mint }); F.title('e2.third-0.1', 'e3-0.2', 'הגלגל השלישי', ['אור השמש'], { y: 440, s: 112 }); } },
      { a: 'e3-0.4', fi: 1.2, open: [700, 430, 220], draw: function () { F.photo('film/kepler.jpg', { z: [1.12, 1.0], x: [0.3, 0.5], y: 0.4, flat: true }); F.say('e3.new-0.2', 't1-0.3', ['מאות', 'עולמות חדשים'], { y: 610, s: 88 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch4/wheels', { z: [1.05, 1.12], dim: 0.7 }); F.take('t4-0.2', [['t1.one', 'ממטרה למטרה: מאיצים ובולמים', 'לגלגלים זה לא עולה כלום.'], ['t2.two', 'הדחיפות הקטנות ממלאות אותם', 'אחרי תשעה ימים זו רוויה, וצריך לרוקן.'], ['t3.three', 'ארבעה גלגלים מוטים', 'כל אחד מהם יכול למות. לא שניים.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { var u = F.io('t4+0.5', null, 4.5); F.space(); F.sat({ sat: { open: 0.85, spin: [0, 1, 2, 3].map(function () { return -1400 * u; }) }, q: S.turn([0, 0, 1], 60 * u), cam: { yaw: 80, pitch: 38, dist: 7.8, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.04] } }); F.say('t4+2.6', 999, ['כוח כפול,', 'חצי מהזמן?'], { y: 440, s: 100 }); } }
    ];
  }
});
