/* Chapter 4, the opening film: a telescope that corrected itself to pieces, and the question of the chapter. */
FILM({
  name: 'הטלסקופ שתיקן את עצמו לגזרים',
  about: 'במרץ 2016 טלסקופ החלל Hitomi עמד במקום, היה בטוח שהוא מסתובב, ותיקן את עצמו עד שהתפרק. משם יוצאת שאלת הפרק: איך דבר שמרחף יודע לאן הוא פונה, ואיך הוא מסתובב בלי משהו לדחוף ממנו?',
  sources: ['JAXA: Hitomi Experience Report (2016)', 'National Geographic, 28.3.2016: צילום של Hitomi המהבהב מהקרקע', 'NASA STEMonstrations: Gyroscopic Stabilization (תחנת החלל)', 'NASA: Hubble Pointing Control', 'NASA Goddard: הדמיה של שחרור טלסקופ החלל האבל'],
  rate: '-7%',
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' },
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' },
    float: { url: 'https://images-assets.nasa.gov/video/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social~large.mp4', a: 6.2, d: 7.4, credit: 'NASA' },
    handle: { url: 'https://images-assets.nasa.gov/video/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social~large.mp4', a: 158.2, d: 6.2, credit: 'NASA' },
    hubble: { url: 'https://images-assets.nasa.gov/video/GSFC_20080822_HST_m10235_Release_Aperture_BTY_005/GSFC_20080822_HST_m10235_Release_Aperture_BTY_005~large.mp4', a: 0.4, d: 13.6, credit: 'NASA' },
    cities: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2897.5, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'dark'], ['o2-0.3', 'wonder'], ['o3-0.3', 'tense'], ['q1-0.4', 'title'], ['g1-0.4', 'float'], ['w1-0.4', 'drive'], ['h1-0.4', 'wonder'], ['k1-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.4', 'end']],
  fx: [['tick', 'o1.light+0.2'], ['tick', 'o1.light+2.8'], ['whoosh', 'o2', 2.2], ['rumble', 'o4.tore-0.2', 'o4.end+1.4', 0.7], ['thud', 'q1.facing-0.2'], ['room', 'g1-0.4', 'w1-0.5'], ['whoosh', 'w1-0.2', 2], ['thud', 'w1.twelve'], ['whoosh', 'h1-0.2', 2.2], ['tick', 'h2.a'], ['tick', 'h2.b'], ['tick', 'h2.c'],
    ['tick', 'k1.m1'], ['tick', 'k1.m2'], ['tick', 'k1.m3'], ['tick', 'k2.m4'], ['tick', 'k2.m5'], ['tick', 'k2.m6']],
  rows: [
    ['o1', 'In the last days of March, twenty sixteen, people pointed their cameras at the night sky, and saw a |light| light that flashed. On, and off. On, and off.',
      'בימים האחרונים של מרץ 2016 אנשים כיוונו מצלמות אל שמי הלילה, וראו אור מהבהב. נדלק וכבה. נדלק וכבה.', 1.2],
    ['o2', 'It was a space telescope, called |name| Hitomi. Five weeks earlier it had left the Earth, new and whole. Now it was turning over once every |five| five seconds, and about ten |pieces| pieces were flying beside it.',
      'זה היה טלסקופ חלל בשם Hitomi. חמישה שבועות קודם הוא עזב את כדור הארץ, חדש ושלם. עכשיו הוא התהפך פעם בחמש שניות, וכעשרה חלקים עפו לידו.', 1.1],
    ['o3', '|hit| Nothing had hit it, and nothing in it was broken. The telescope had been standing |still| still. But it was |sure| sure that it was turning. So it did exactly what it was built to do. It |fix| corrected.',
      'שום דבר לא פגע בו, ושום דבר בו לא היה מקולקל. הטלסקופ עמד במקום. אבל הוא היה בטוח שהוא מסתובב. אז הוא עשה בדיוק את מה שבנו אותו לעשות: הוא תיקן.', 0.9],
    ['o4', 'And it went on correcting, until it |tore| tore itself apart.',
      'והוא המשיך לתקן, עד שקרע את עצמו לגזרים.', 1.9],
    ['q1', 'How does a thing that floats know where it is |facing| facing? And how does it |turn| turn, with nothing to push against? That is the question of this chapter.',
      'איך דבר שמרחף יודע לאן הוא פונה? ואיך הוא מסתובב, בלי משהו לדחוף ממנו? זו השאלה של הפרק הזה.', 2.1],
    ['g1', 'On the ground, we never ask. To turn, your feet push the floor. To stop, they push it again. But this |man| man is in space. |floor| There is no floor. There is no up, and no down.',
      'על הקרקע אנחנו לא שואלים. כדי להסתובב, הרגליים דוחפות את הרצפה. כדי לעצור, הן דוחפות שוב. אבל האיש הזה נמצא בחלל. אין רצפה. אין למעלה ואין למטה.', 1.0],
    ['g2', 'And nothing |stop| stops you here. One small touch, and a thing turns, and goes on turning, until somebody catches it.',
      'וכאן שום דבר לא עוצר. נגיעה קטנה אחת, והדבר מסתובב, וממשיך להסתובב, עד שמישהו תופס אותו.', 1.2],
    ['w1', 'Now put a camera on it. |ours| Our satellite flies seven hundred kilometres up, and it has to photograph one field. If it faces just |one| one degree to the side, the picture lands |twelve| twelve kilometres away, on someone else’s land.',
      'ועכשיו שימו עליו מצלמה. הלוויין שלנו טס בגובה 700 ק"מ, וצריך לצלם שדה אחד. אם הוא פונה רק מעלה אחת הצידה, התמונה נוחתת במרחק 12 ק"מ, על אדמה של מישהו אחר.', 1.4],
    ['w2', 'And in that very moment, its |wings| wings have to face the Sun. No Sun, no electricity. No electricity, no satellite. So facing the right way is not a detail. It is the difference between a satellite, and a |metal| piece of metal in the sky.',
      'ובאותו רגע ממש, הכנפיים שלו צריכות לפנות אל השמש. בלי שמש אין חשמל. בלי חשמל אין לוויין. לכן הכיוון הוא לא פרט קטן. הוא ההבדל בין לוויין לבין גוש מתכת בשמיים.', 1.7],
    ['h1', 'It can be done, and beautifully. The |hubble| Hubble telescope weighs eleven tons. And it holds its direction so well, that it could keep a beam of light on one small |coin| coin, three hundred and twenty kilometres away.',
      'אפשר לעשות את זה, ואפילו נפלא. טלסקופ החלל האבל שוקל 11 טון. והוא מחזיק את הכיוון שלו כל כך טוב, שהוא יכול להשאיר קרן אור על מטבע קטן אחד, במרחק 320 ק"מ.', 1.5],
    ['h2', 'And you live with this every day. |a| The dish on the roof. |b| The map on your phone. |c| The forecast for tomorrow. Behind each of them |sat| stands a satellite that has to face the right way, every second, for years.',
      'ואתם חיים עם זה כל יום. הצלחת על הגג. המפה בטלפון. התחזית למחר. מאחורי כל אחת מהן עומד לוויין שחייב לפנות לכיוון הנכון, כל שנייה, במשך שנים.', 1.6],
    ['k1', 'We will get there in six steps. |m1| First: where does it have to face, and how exactly? |m2| Second: how do you turn a thing that floats? |m3| Third: how does it know where it is facing?',
      'נגיע לשם בשישה צעדים. ראשון: לאן הוא צריך לפנות, וכמה מדויק? שני: איך מסובבים דבר שמרחף? שלישי: איך הוא יודע לאן הוא פונה?', 0.8],
    ['k2', '|m4| Fourth: the wheels, hidden inside, that turn the whole body. |m5| Fifth: what do you do, when those wheels are full? |m6| And sixth: the loop that measures, decides and pushes, ten times every second, for seven years.',
      'רביעי: הגלגלים שמוסתרים בפנים ומסובבים את כל הגוף. חמישי: מה עושים כשהגלגלים האלה מתמלאים? ושישי: הלולאה שמודדת, מחליטה ודוחפת, עשר פעמים בשנייה, במשך שבע שנים.', 1.7],
    ['e1', 'That loop is also the place where satellites are lost. So at the end, we will come |back| back to Hitomi. You will be able to explain, step by step, how fixing a turn that never happened broke a telescope. And which |one| one small question could have saved it.',
      'הלולאה הזאת היא גם המקום שבו לוויינים אובדים. לכן בסוף נחזור אל Hitomi. תדעו להסביר, צעד אחרי צעד, איך תיקון של סיבוב שלא היה שבר טלסקופ. ואיזו שאלה קטנה אחת הייתה יכולה להציל אותו.', 1.4],
    ['e2', 'Let us begin.', 'בואו נתחיל.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, SUN = [0.55, 0.45, -0.7];
    function hito(o, q, cam, more) { F.sat(Object.assign({ sat: null, stars: 0, items: S.move(P.hitomi(o), [0, 0, 0], q), cam: Object.assign({ yaw: 40, pitch: 20, dist: 15, fov: 32, at: [0, 0, 0], shift: [-0.15, -0.05] }, cam), sun: SUN }, more)); }
    /* the light that flashes: once in 2.6 seconds, it turns over in 5.2 and shows two bright sides */
    function light(t) { var u = ((t % 2.6) + 2.6) % 2.6; return Math.exp(-Math.pow((u - 0.35) / 0.16, 2)) + 0.05; }
    var MAP = [['ch4/pivots', 'לאן לפנות,', 'וכמה מדויק?', 'k1.m1'], ['ch4/spin-test', 'איך מסובבים', 'דבר שמרחף?', 'k1.m2'], ['ch4/stars', 'איך יודעים', 'לאן פונים?', 'k1.m3'], ['ch4/wheels', 'הגלגלים', 'שבפנים', 'k2.m4'], ['ch4/aurora', 'ומה כשהם', 'מתמלאים?', 'k2.m5'], ['ch4/cargo', 'הלולאה', 'שמחזיקה את הכול', 'k2.m6']];

    return [
      { a: 0, fi: 0.9, draw: function () {
        F.photo('ch4/stars', { z: [1.02, 1.1], dim: 0.25, move: [0.5, 0.1] }); var t = F.t - F.at('o1.light'), u = (F.t + 1) / (F.at('o2') + 1.5), X = 260 + 1300 * u, Y = 640 - 380 * u + 60 * u * u, b = light(t);
        F.dot(X, Y, 4 + 7 * b, '#fff4dc', { al: 0.25 + 0.75 * b, glow: 60 * b }); if (b > 0.4) { F.poly([[X - 46 * b, Y], [X + 46 * b, Y]], '#fff4dc', 2, { al: b * 0.7 }); F.poly([[X, Y - 46 * b], [X, Y + 46 * b]], '#fff4dc', 2, { al: b * 0.7 }); }
        F.say(0.8, 'o1.light-0.3', ['מרץ 2016'], { y: 300, s: 92 });
      } },
      { a: 'o2-0.5', fi: 0.9, draw: function () {
        var u = F.t - F.at('o2'), g = 1.2 + u * 0.32; P.night(F, 0); hito({ gone: g }, S.mul(S.turn([0.2, 1, 0.1], u * 72), S.turn([1, 0, 0], 60)), { dist: 21 - u * 0.12, yaw: 40 + u, shift: [-0.2, -0.05] });
        F.shade('r', 0.6); F.say('o2.name-0.1', 'o2.five-0.6', ['Hitomi', 'טלסקופ חלל, יפן'], { y: 420, s: 92 }); F.say('o2.five-0.3', 'o3-0.3', ['התהפכות', 'בכל 5 שניות'], { y: 420, s: 88 });
      } },
      { a: 'o3-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('o3.sure'), gh = F.io('o3.sure-0.3', 'o3.fix', 0.6, 0.5), f = Math.max(0, F.t - F.at('o3.fix')), q = S.mul(S.turn([0, 0, 1], 0), S.turn([1, 0, 0], 62)), real = S.mul(S.turn([0.15, 1, 0], -6 * f * f), q); P.night(F, 5);
        hito({}, real, { dist: 17 }, { items: S.move(P.hitomi({}), [0, 0, 0], real).concat(gh > 0.02 ? S.move(P.hitomi({ ghost: gh }), [0, 0, 0], S.mul(S.turn([0.15, 1, 0], Math.max(0, u) * 22), q)) : []) });
        F.shade('r', 0.6); F.say('o3.still-0.2', 'o3.sure-0.2', ['עמד במקום'], { y: 460, s: 92 }); F.say('o3.sure', 'o3.fix-0.2', ['היה בטוח', 'שהוא מסתובב'], { y: 420, s: 92, cs: [null, C.ice] }); F.say('o3.fix', 'o4+0.2', ['אז הוא תיקן'], { y: 460, s: 92, c: C.sun });
      } },
      { a: 'o4-0.3', fi: 0.6, draw: function () {
        var u = F.t - F.at('o4'), t = F.t - F.at('o4.tore'), a = u < 0 ? 0 : 16 * u + 26 * u * u; P.night(F, 7.5); hito({ gone: t > 0 ? 0.15 + t * 1.6 : 0 }, S.mul(S.turn([0.15, 1, 0.1], -40 - a), S.turn([1, 0, 0], 62)), { dist: 17 + Math.max(0, t) * 1.1 }); F.shade('r', 0.45);
      } },
      { a: 'q1-0.5', fi: 1.1, draw: function () {
        F.photo('ch4/star-trails', { z: [1.04, 1.13], dim: 0.28, shade: 'r', deep: 0.6 }); F.title('q1', 'g1-0.3', 'פרק 4: בקרת כיוון', ['איך דבר שמרחף', 'יודע לאן הוא פונה?'], { y: 400, s: 104 }); F.say('q1.turn-0.1', 'g1-0.3', ['ואיך הוא מסתובב,', 'בלי משהו לדחוף ממנו?'], { y: 690, s: 62, w: 600, c: C.ink });
      } },
      { a: 'g1-0.5', fi: 0.9, open: [960, 470, 40], draw: function () { F.clip('float', { speed: 0.46, z: 1.26, x: 1, y: 0.35, a: 'g1.man-6' }); F.shade('r', 0.55); F.say('g1.floor', 'g2-0.2', ['אין רצפה.', 'אין למעלה,', 'אין למטה.'], { y: 330, s: 84 }); } },
      { a: 'g2-0.3', fi: 0.5, draw: function () { F.clip('handle', { speed: 0.7, z: 1.1 }); F.shade('r', 0.7); F.say('g2.stop-0.1', 'w1-0.3', ['ושום דבר', 'לא עוצר.'], { y: 430, s: 92 }); } },
      { a: 'w1-0.5', fi: 1, open: [660, 470, 40], draw: function () {
        var u = F.t - F.at('w1'); F.clip('ocean', { speed: 0.5, y: 0.05 }); F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], -20), S.turn([1, 0, 0], 4)), cam: { yaw: 118 - u * 1.4, pitch: 16, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.15, -0.06] }, sun: [0.3, 0.5, -0.8] });
        F.shade('r', 0.6); F.say('w1.ours', 'w1.one-0.8', ['הלוויין שלנו', '700 ק"מ מעל השדה'], { y: 430, s: 84, cs: [null, C.ink] });
      } },
      { a: 'w1.one-1.1', fi: 0.8, draw: function () {
        /* one real picture, 60 km wide; the frame is the 12 km picture of our camera's first look, and it slides one degree: 12.2 km */
        var m = F.go('w1.one-0.1', 'w1.twelve+0.1'), k = 1920 / 26, D = 12.2 * k * m, X = 560, Y = 470, s = 3.4 * k; F.photo('ground/fields-60km', { z: [2.31, 2.31], x: 0.45, y: 0.5, flat: true, dim: 0.12 });
        F.poly([[X - s / 2, Y - s / 2], [X + s / 2, Y - s / 2], [X + s / 2, Y + s / 2], [X - s / 2, Y + s / 2]], C.mint, 5, { close: true, fill: 'rgba(127,240,207,.12)' }); F.text('מה שביקשנו', X, Y - s / 2 - 24, { s: 44, w: 600, a: 'center', c: C.mint });
        F.poly([[X + D - s / 2, Y - s / 2], [X + D + s / 2, Y - s / 2], [X + D + s / 2, Y + s / 2], [X + D - s / 2, Y + s / 2]], C.sun, 5, { close: true }); var p = F.io('w1.twelve-0.2', 'w2', 0.5, 0.4);
        if (p > 0) { F.arrow([X, Y + s / 2 + 60], [X + D, Y + s / 2 + 60], C.sun, 6, { al: p }); F.text('12 ק"מ', X + D / 2, Y + s / 2 + 150, { s: 84, w: 800, a: 'center', c: C.sun, al: p }); F.text('מה שצולם', X + D, Y - s / 2 - 24, { s: 44, w: 600, a: 'center', c: C.sun, al: p }); }
        F.text('מעלה אחת הצידה', 960, 130, { s: 58, w: 700, a: 'center', al: F.io('w1.one', 'w2', 0.5, 0.4) });
      } },
      { a: 'w2-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('w2'), dead = F.go('w2.metal-1.2', 'w2.metal+0.6'); F.photo('ch4/sun-limb', { z: [1.05, 1.12], dim: 0.1 + 0.35 * dead, flat: true });
        F.sat({ stars: 0, sat: { wing: F.key([['w2', { w: -70 }], ['w2.wings-0.2', { w: -70 }], ['w2.wings+1.8', { w: 0 }]]).w }, q: S.turn([1, 0, 0.2], dead * 40 + Math.max(0, F.t - F.at('w2.metal')) * 7), cam: { yaw: 150 - u, pitch: 22, dist: 8.4, fov: 32, at: [0, 0, 0], shift: [-0.17, 0.02] }, sun: [-0.2, 0.25, -0.95], shine: 0.6 * (1 - dead), amb: 0.2 - 0.08 * dead });
        F.shade('r', 0.6); F.say('w2.wings', 'w2.metal-1.4', ['הכנפיים:', 'אל השמש'], { y: 430, s: 88, cs: [null, C.sun] }); F.say('w2.metal-1', 'k1-0.3', ['לוויין,', 'או גוש מתכת'], { y: 430, s: 88 });
      } },
      { a: 'h1-0.5', fi: 1, draw: function () {
        F.clip('hubble', { speed: 0.78, z: 1.04 }); F.shade('r', 0.62); F.say('h1.hubble', 'h1.coin-1.6', ['טלסקופ האבל', '11 טון'], { y: 420, s: 88, cs: [null, C.ink] }); F.say('h1.coin-1.2', 'h2-0.3', ['קרן אור על מטבע', 'ממרחק 320 ק"מ'], { y: 420, s: 84, cs: [null, C.sun] });
      } },
      { a: 'h2-0.5', fi: 1, draw: function () {
        F.clip('cities', { speed: 0.6, y: 0.06 }); F.shade('r', 0.62); [['h2.a', 'הצלחת על הגג', 300], ['h2.b', 'המפה בטלפון', 420], ['h2.c', 'התחזית למחר', 540]].forEach(function (m) { F.say(m[0] + '-0.1', 'h2.sat-0.1', [m[1]], { y: m[2], s: 84 }); }); F.say('h2.sat+0.2', 'k1-0.3', ['לוויין', 'שפונה לכיוון הנכון'], { y: 420, s: 84 });
      } },
      { a: 'k1-0.4', fi: 0.9, draw: function () {
        F.space(); F.text('שישה צעדים', 960, 480, { s: 130, w: 800, a: 'center', al: F.io('k1', 'k1.m1-0.3', 0.5, 0.35) }); MAP.forEach(function (m, i) {
          var c = i % 3, r = Math.floor(i / 3), X = 1560 - c * 600, Y = 215 + r * 425, p = F.io(m[3] + '-0.15', null, 0.6), here = F.t >= F.at(m[3]) - 0.15 && (i === 5 || F.t < F.at(MAP[i + 1][3]) - 0.15); if (p <= 0) return; var R = 150 * (0.86 + 0.14 * F.eo(p));
          F.x.save(); F.x.globalAlpha *= p * (here || F.after('k2.end+0.4') ? 1 : 0.72); F.port(m[0], [X, Y, R], { c: here ? C.sun : 'rgba(255,255,255,.7)' }); F.x.restore(); F.text(String(i + 1), X + R + 46, Y - R + 60, { s: 58, w: 800, a: 'center', c: here ? C.sun : C.dim, al: p });
          F.text(m[1], X, Y + R + 50, { s: 40, w: 600, a: 'center', al: p }); F.text(m[2], X, Y + R + 94, { s: 40, w: 600, a: 'center', al: p });
        });
      } },
      { a: 'e1-0.5', fi: 1.1, open: [360, 640, 150], draw: function () {
        var u = F.t - F.at('e1'); P.night(F, 2, { speed: 0.36 }); hito({}, S.mul(S.turn([0.15, 1, 0], u * 1.2), S.turn([1, 0, 0], 62)), { dist: 17.5 - u * 0.15, yaw: 40 + u * 0.8 });
        F.shade('r', 0.62); F.say('e1.back', 'e1.one-0.3', ['בסוף הפרק', 'נחזור אליו'], { y: 430, s: 92 }); F.say('e1.one', 999, ['איזו שאלה אחת', 'הייתה מצילה אותו?'], { y: 430, s: 88, cs: [null, C.sun] });
      } }
    ];
  }
});
