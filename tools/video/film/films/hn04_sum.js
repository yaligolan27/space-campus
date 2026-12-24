/* Chapter 4, the closing film: the last day of Hitomi, step by step through the six topics, the one question that could have saved it, and the answer to the question of the chapter. */
FILM({
  name: 'השאלה הקטנה שהייתה מצילה את הטלסקופ',
  about: 'היום האחרון של Hitomi, צעד אחרי צעד, עם כל מה שלמדנו בפרק: גלגלים, כוכבים וג\'ירוסקופ, לולאה, מוטות מגנטיים והתמד. בסוף: השאלה הקטנה שאף אחד לא שאל, והתשובה לשאלת הפרק.',
  sources: ['JAXA: Hitomi Experience Report (2016)', 'NASA, Earth in 4K (jsc2023m000111)'],
  rate: '-7%',
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' },
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'dark'], ['s1.day-0.6', 'title'], ['s2-0.4', 'walk'], ['s3-0.4', 'float'], ['s3.drops-0.3', 'tense'], ['s5-0.4', 'dark'], ['s6-0.4', 'tense'], ['s8-0.4', 'dark'], ['s8.question-0.5', 'wonder'], ['a1-0.4', 'walk'], ['b1-0.4', 'title'], ['b2-0.4', 'end']],
  fx: [['rumble', 's1.pieces-0.3', 's1.pieces+1.8', 0.6], ['thud', 's1.day'], ['whoosh', 's2.target-0.3', 2.2], ['tick', 's2.stops'], ['tick', 's3.stars'], ['tick', 's3.gyro'], ['thud', 's3.drops'], ['thud', 's3.number+0.4'], ['whoosh', 's4.really-0.2', 2.2], ['tick', 's4.zero'], ['tick', 's5.fill'], ['thud', 's5.rods+0.5'], ['hiss', 's6.safe+0.6', 's6.safe+2.4'], ['tick', 's6.boom'], ['thud', 's6.wrong'], ['hiss', 's6.wrong+0.9', 's6.faster+0.6'],
    ['rumble', 's7.panels-0.4', 's7.end+1.6', 0.8], ['thud', 's8.sun'], ['tick', 's9.alarm'], ['tick', 'a1.facing-0.4'], ['tick', 'a2.wheel-1.4'], ['tick', 'a3.loop'], ['whoosh', 'b1.problem-0.2', 2], ['tick', 'b2.map'], ['tick', 'b2.fields']],
  rows: [
    ['s1', 'At the beginning of this chapter, a space telescope corrected itself, until it came to |pieces| pieces. Nothing had hit it, and nothing in it was broken. Now you know everything you need, to explain it. So let us go through that |day| day together, step by step.',
      'בתחילת הפרק טלסקופ חלל תיקן את עצמו, עד שהתפרק. שום דבר לא פגע בו, ושום דבר בו לא היה מקולקל. עכשיו אתם יודעים כל מה שצריך כדי להסביר את זה. אז בואו נעבור על היום ההוא יחד, צעד אחרי צעד.', 2.2],
    ['s2', 'Hitomi turns to a new |target| target. It pushes nothing outside. Its |wheels| wheels turn one way, so the telescope turns the other. Then the wheels slow down, and the telescope |stops| stops. It is standing exactly where it should.',
      'Hitomi פונה אל מטרה חדשה. הוא לא דוחף שום דבר בחוץ. הגלגלים שלו מסתובבים לצד אחד, ולכן הטלסקופ מסתובב לצד השני. אחר כך הגלגלים מאטים, והטלסקופ נעצר. הוא עומד בדיוק איפה שצריך.', 1.8],
    ['s3', 'To know where it is facing, it has two helpers. The star |stars| camera is exact, but it needs quiet, and it needs time. The |gyro| gyroscope never rests, but it slowly drifts. Each of them covers for the other. But at that moment, the star camera |drops| drops out. And the computer stays alone, with a wrong |number| number. Twenty-one point seven degrees an hour.',
      'כדי לדעת לאן הוא פונה יש לו שני עוזרים. מצלמת הכוכבים מדויקת, אבל היא צריכה שקט, וצריכה זמן. הג\'ירוסקופ לא נח אף פעם, אבל הוא נסחף לאט. כל אחד מהם מכסה על השני. אבל באותו רגע מצלמת הכוכבים מפסיקה לענות. והמחשב נשאר לבד, עם מספר שגוי: 21.7 מעלות בשעה.', 2.1],
    ['s4', 'The number says: you are turning. So the loop does what a loop does. It |push| pushes back. And now, the telescope |really| really turns. But the loop is calm. In its own numbers, the error is |zero| zero.',
      'המספר אומר: אתה מסתובב. אז הלולאה עושה מה שלולאה עושה. היא דוחפת נגד. ועכשיו הטלסקופ באמת מסתובב. אבל הלולאה רגועה. במספרים שלה, הטעות היא אפס.', 2.0],
    ['s5', 'Hours go by. The telescope is facing the wrong way, so the pull of the Earth |twist| twists it a little, all the time. The wheels swallow every small push, and they |fill| fill up. The magnetic |rods| rods should empty them. But their orders were written for another direction, and they do not help.',
      'עוברות שעות. הטלסקופ פונה לכיוון הלא נכון, ולכן המשיכה של כדור הארץ מסובבת אותו קצת, כל הזמן. הגלגלים בולעים כל דחיפה קטנה, ומתמלאים. המוטות המגנטיים היו אמורים לרוקן אותם. אבל הפקודות שלהם נכתבו לכיוון אחר, והם לא עוזרים.', 1.9],
    ['s6', 'So the telescope goes into |safe| safe mode, and fires its thrusters, to stop. But a month earlier, a |boom| boom of six metres was opened behind it. A longer body is harder to turn, so the settings had to be changed. And the new ones were |wrong| wrong. Every push that should have stopped it made it turn |faster| faster.',
      'אז הטלסקופ עובר למצב בטוח, ומפעיל נחירים כדי לעצור. אבל חודש קודם נפתח מאחוריו מוט של שישה מטרים. גוף ארוך יותר קשה יותר לסובב, ולכן היה צריך לשנות את ההגדרות. וההגדרות החדשות היו שגויות. כל דחיפה שהייתה צריכה לעצור אותו סובבה אותו מהר יותר.', 1.7],
    ['s7', 'When a body spins, everything in it pulls |out| outward. The long, thin parts go first. The |panels| solar panels, and the boom.',
      'כשגוף מסתובב, כל מה שבו נמשך החוצה. החלקים הארוכים והדקים הולכים ראשונים. הלוחות הסולאריים, והמוט.', 2.4],
    ['s8', 'No part had |failed| failed. Each one simply believed the one before it. And nobody asked one small |question| question. Where is the |sun| Sun?',
      'אף חלק לא התקלקל. כל אחד פשוט האמין לזה שלפניו. ואף אחד לא שאל שאלה אחת קטנה: איפה השמש?', 2.6],
    ['s9', 'A simple sun sensor does not know much. But it does know, when the light comes from the wrong |side| side. On our own satellite, this one check raises an |alarm| alarm after twenty-eight minutes. Hitomi had |hours| hours.',
      'חיישן שמש פשוט לא יודע הרבה. אבל הוא יודע מתי האור מגיע מהצד הלא נכון. אצל הלוויין שלנו הבדיקה הזאת מעלה אזעקה אחרי 28 דקות. ל-Hitomi היו שעות.', 2.2],
    ['a1', 'And now we can answer the question of this chapter. How does a thing that floats know where it is |facing| facing? It looks outside, at two directions at least. And between one look and the next, a gyroscope keeps count.',
      'ועכשיו אפשר לענות על השאלה של הפרק. איך דבר שמרחף יודע לאן הוא פונה? הוא מסתכל החוצה, על שני כיוונים לפחות. ובין מבט למבט, ג\'ירוסקופ ממשיך לספור.', 1.3],
    ['a2', 'How does it turn, with nothing to push against? It turns a |wheel| wheel inside, and the body turns the other way. Then it leans on the magnetic field of the Earth, to empty that wheel.',
      'איך הוא מסתובב, בלי משהו לדחוף ממנו? הוא מסובב גלגל בפנים, והגוף מסתובב לצד השני. אחר כך הוא נשען על השדה המגנטי של כדור הארץ, כדי לרוקן את הגלגל.', 1.3],
    ['a3', 'And between knowing and turning there is a |loop| loop. It works ten times every second, for years. And it must never believe only one |one| witness.',
      'ובין לדעת לבין להסתובב יש לולאה. היא עובדת עשר פעמים בשנייה, במשך שנים. ואסור לה להאמין לעד אחד בלבד.', 2.3],
    ['b1', 'So our satellite can hold still. And that opens a new |problem| problem. One side of it is always looking at the |hot| Sun. The other side is always looking at the |cold| cold, dark sky. The same small box has to live with both. That is the next chapter.',
      'אז הלוויין שלנו יודע לעמוד בלי לזוז. וזה פותח בעיה חדשה. צד אחד שלו מביט תמיד אל השמש. הצד השני מביט תמיד אל השמיים הקרים והחשוכים. ואותה קופסה קטנה צריכה לחיות עם שניהם. זה הפרק הבא.', 1.8],
    ['b2', 'But first, it is your turn. Connect the |map| map of this chapter. And then, help a customer who wants three |fields| fields, in the time of two.',
      'אבל קודם, תורכם. חברו את המפה של הפרק. ואחר כך עזרו ללקוח שרוצה שלושה שדות, בזמן של שניים.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, SUN = [0.55, 0.45, -0.7], UP = S.turn([1, 0, 0], 62), B = '#7fd0ff', Y = '#ffd36b', EYE = function (yaw, pitch) { return S.unit(S.orbitCam({ yaw: yaw, pitch: pitch, dist: 9, fov: 32, at: [0, 0, 0] }, 768, 432).eye); };
    function hito(o, q, cam, more) { F.sat(Object.assign({ sat: null, stars: 0, items: S.move(P.hitomi(o), [0, 0, 0], q), cam: Object.assign({ yaw: 40, pitch: 20, dist: 17, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.04] }, cam), sun: SUN }, more)); }
    /* the topic this step belongs to: its round window in the corner */
    function topic(a, b, n, name, photo) { var p = F.io(a, b, 0.6, 0.4); if (p <= 0) return; F.x.save(); F.x.globalAlpha *= p; F.port(photo, [1706, 170, 84 * (0.86 + 0.14 * F.eo(p))], { c: 'rgba(255,255,255,.85)' }); F.x.restore(); F.text('נושא ' + n, 1590, 156, { s: 38, w: 600, a: 'right', c: C.sun, al: p }); F.text(name, 1590, 206, { s: 38, w: 400, a: 'right', c: C.ink, al: p }); }
    /* the turn that Hitomi never noticed, in degrees */
    function drift() { var t = Math.max(0, F.t - F.at('s4.push')); return 2.3 * t + 0.10 * t * t; }
    function spin6() { var t = Math.max(0, F.t - F.at('s6.wrong+0.9')); return 5 * t * t; }
    var S5 = function () { return 2.2 * (F.t - F.at('s5')); };

    return [
      /* ---- what happened ---- */
      { a: 0, fi: 1, draw: function () { var u = F.t, g = F.t - F.at('s1.pieces-0.2'); P.night(F, 0); hito({ gone: g > 0 ? 0.15 + g * 1.3 : 0 }, S.mul(S.turn([0.15, 1, 0.1], -30 - 34 * u), UP), { dist: 18 + Math.max(0, g) * 0.9 }); F.shade('r', 0.5); F.say(1, 's1.pieces-0.4', ['Hitomi', 'מרץ 2016'], { y: 420, s: 96, cs: [null, C.sun] }); } },
      { a: 's1.pieces+3.4', fi: 1, draw: function () { F.photo('ch4/star-trails', { z: [1.04, 1.13], dim: 0.34, shade: 'r', deep: 0.6 }); F.title('s1.day-1', 's2-0.4', 'סיום פרק 4', ['היום האחרון', 'של Hitomi'], { y: 440, s: 124 }); } },
      /* ---- the turn ---- */
      { a: 's2-0.4', fi: 1, open: [660, 470, 40], draw: function () {
        var u = F.go('s2.target-0.4', 's2.stops+0.1'), gl = F.io('s2.wheels-1.2', null, 0.9); F.clip('ocean', { speed: 0.42, y: 0.05 });
        hito({ glass: gl, spin: 1500 * u }, S.mul(S.turn([0.15, 1, 0], -52 * (1 - u)), UP), { dist: 17 - 3 * gl }); F.shade('r', 0.6); topic('s2.wheels-0.2', 's3-0.5', 4, 'הגלגלים', 'ch4/wheels');
        F.say('s2.target', 's2.wheels-0.6', ['אל מטרה חדשה'], { y: 480, s: 84 }); F.say('s2.wheels', 's2.stops-0.7', ['גלגלים לצד אחד,', 'טלסקופ לצד השני'], { y: 440, s: 76, cs: [null, C.sun] }); F.say('s2.stops-0.1', 's3-0.5', ['עצר.', 'בדיוק במקום'], { y: 440, s: 88, cs: [C.mint] });
      } },
      /* ---- two helpers ---- */
      { a: 's3-0.4', fi: 0.9, draw: function () {
        var off = F.go('s3.drops-0.1', 's3.drops+0.7'), g = F.io('s3.gyro-0.7', null, 0.8), r = 240 * (1 - off), pts = [[270, 348], [382, 284], [496, 382], [438, 500], [315, 532], [270, 348]]; F.space();
        if (r > 2) F.window([382, 420, r], function () { F.photo('ch4/stars', { z: [1.1, 1.16], move: [0.2, 0.1], b: 's4' }); var p = F.io('s3.stars+0.3', null, 0.9); F.poly(pts.slice(0, 2 + Math.round(4 * p)), C.mint, 3, { al: p }); pts.forEach(function (q) { F.dot(q[0], q[1], 7, C.mint, { al: p }); }); }); if (off > 0) { F.x.save(); F.x.globalAlpha *= off; F.x.beginPath(); F.x.arc(382, 420, 240, 0, 7); F.x.lineWidth = 3; F.x.setLineDash([14, 14]); F.x.strokeStyle = C.coral; F.x.stroke(); F.x.restore(); }
        F.text(off > 0.6 ? 'לא עונה' : 'מצלמת כוכבים', 382, 750, { s: 46, w: 600, a: 'center', c: off > 0.6 ? C.coral : C.ink });
        if (g > 0) { F.x.save(); F.x.globalAlpha *= g; F.sat({ sat: null, stars: 0, items: P.gimbal(S.turn([0, 0, 1], 24 * Math.sin(F.t * 0.7)), [0.2, 0.25, -1], F.t * 620), cam: { yaw: 52, pitch: 24, dist: 9.6, fov: 32, at: [0, 0, 0], shift: [0, -0.11] } }); F.x.restore(); F.text('ג\'ירוסקופ', 960, 750, { s: 46, w: 600, a: 'center', c: C.ink, al: g }); }
        topic('s3.stars-0.2', 's4-0.5', 3, 'לדעת לאן פונים', 'ch4/stars'); F.say('s3.stars+0.4', 's3.gyro-0.5', ['מדויקת,', 'וצריכה שקט'], { y: 480, s: 68, cs: [C.mint] }); F.say('s3.gyro+0.2', 's3.drops-0.4', ['לא נח,', 'אבל נסחף'], { y: 480, s: 68, cs: [null, C.sun] }); F.num('s3.number+0.3', 's4-0.4', '21.7°', 'בשעה. סיבוב שלא קיים', { y: 540, s: 150, c: C.coral, us: 42 });
      } },
      /* ---- the loop ---- */
      { a: 's4-0.4', fi: 0.9, draw: function () {
        var gh = F.io('s4.push', null, 1), q = S.mul(S.turn([0.15, 1, 0], -drift()), UP); P.night(F, 1); hito({}, q, { dist: 17.5 }, { items: S.move(P.hitomi({}), [0, 0, 0], q).concat(S.move(P.hitomi({ ghost: gh }), [0, 0, 0], UP)) }); F.shade('r', 0.62); topic('s4+0.4', 's5-0.5', 6, 'הלולאה', 'ch4/cargo');
        F.say('s4+0.8', 's4.push-0.4', ['"אתה מסתובב"'], { y: 480, s: 84, cs: [C.coral] }); F.say('s4.push', 's4.really-0.5', ['דוחפים נגד'], { y: 480, s: 88, cs: [C.sun] }); F.say('s4.really', 's5-0.4', ['מה שקורה: מסתובב'], { y: 440, s: 64 }); F.say('s4.zero-1.4', 's5-0.4', ['מה שהלולאה רואה:', 'טעות אפס'], { y: 560, s: 64, cs: [C.ice, C.ice] });
      } },
      /* ---- the wheels fill ---- */
      { a: 's5-0.4', fi: 0.9, draw: function () {
        var f = F.lin('s5.twist-0.6', 's5.end'), X = 1790, w = 560, q = S.mul(S.turn([0.15, 1, 0], 6 - S5()), UP); P.night(F, 5); hito({ glass: 1, spin: 1700 * F.t * (0.15 + 0.85 * f), full: f * 0.9 }, q, { dist: 14 }); F.shade('r', 0.62); topic('s5.twist-0.6', 's6-0.5', 5, 'לרוקן גלגל', 'ch4/aurora');
        F.say('s5+0.3', 's5.twist-0.7', ['עוברות שעות'], { y: 480, s: 92 }); var p = F.io('s5.twist-0.2', 's6-0.4', 0.6, 0.4); if (p > 0) { F.text('הגלגלים', X, 440, { s: 58, w: 700, a: 'right', al: p }); F.text(Math.round(100 * f * 0.95) + '%', X - w, 440, { s: 58, w: 800, a: 'left', c: f > 0.7 ? C.coral : C.sun, al: p }); F.poly([[X, 484], [X - w, 484]], 'rgba(255,255,255,.16)', 18, { al: p }); if (f > 0.02) F.poly([[X, 484], [X - w * f * 0.95, 484]], f > 0.7 ? C.coral : C.sun, 18, { al: p }); }
        F.say('s5.rods-0.1', 's6-0.4', ['המוטות המגנטיים:', 'לא לכיוון הזה'], { y: 640, s: 62, cs: [null, C.coral] });
      } },
      /* ---- safe mode and the boom ---- */
      { a: 's6-0.4', fi: 0.9, draw: function () {
        var t = F.t, f1 = t > F.at('s6.safe+0.6') && t < F.at('s6.safe+2.4'), f2 = t > F.at('s6.wrong+0.9') && t < F.at('s6.faster+0.6'), q = S.mul(S.turn([0.15, 1, 0], 14 - 1.6 * (t - F.at('s6')) - spin6()), UP), tip = null; P.night(F, 7);
        hito({ fire: f1 || f2 ? 0.85 + 0.15 * Math.sin(t * 41) : 0 }, q, { dist: 16 }, { over: function (c, cam) { tip = cam.at(S.apply(q, [0, 0, -3])); } }); F.shade('r', 0.62); topic('s6.boom-0.4', 's7-0.5', 2, 'קשה יותר לסובב', 'ch4/spin-test');
        F.say('s6.safe-0.2', 's6.boom-0.7', ['מצב בטוח:', 'נחירים'], { y: 440, s: 88, cs: [null, C.ice] }); if (tip) F.tag('s6.boom', 's6.wrong-0.9', 'מוט של 6 מטרים', [tip[0] * 2.5, tip[1] * 2.5], [tip[0] * 2.5 - 6, tip[1] * 2.5 - 150], { c: C.sun, s: 48 });
        F.say('s6.wrong-0.2', 's6.faster-0.5', ['הגדרות שגויות'], { y: 480, s: 80, cs: [C.coral] }); F.say('s6.faster-0.2', 's7-0.4', ['כל דחיפה', 'מאיצה אותו'], { y: 440, s: 88, cs: [null, C.coral] });
      } },
      { a: 's7-0.4', fi: 0.6, draw: function () { var t = F.t, t0 = F.at('s7'), g = t - F.at('s7.panels'), a = 90 * (t - t0) + 5 * (t - t0) * (t - t0); P.night(F, 9.5, { speed: 0.36 }); hito({ gone: g > 0 ? 0.12 + 1.5 * g : 0 }, S.mul(S.turn([0.15, 1, 0], -90 - a), UP), { dist: 17.5 + Math.max(0, g) * 1.0 }); F.shade('r', 0.5); F.say('s7.out-0.2', 's7.panels-0.3', ['הכול נמשך', 'החוצה'], { y: 440, s: 92 }); } },
      /* ---- the question ---- */
      { a: 's8-0.4', fi: 1, draw: function () { F.photo('ch4/star-trails', { z: [1.1, 1.16], dim: 0.55, b: 's8.question+0.6' }); F.say('s8.failed-0.2', 's8.question-0.5', ['שום חלק', 'לא התקלקל'], { y: 460, s: 96 }); } },
      { a: 's8.question+0.5', fi: 1, open: [960, 470, 20], draw: function () { F.photo('ch4/sun-limb', { z: [1.5, 1.62], x: 0.98, dim: 0.05 }); F.shade('r', 0.35); F.title('s8.sun-0.4', 's9-0.4', 'השאלה שאף אחד לא שאל', ['איפה השמש?'], { y: 520, s: 150 }); } },
      { a: 's9-0.4', fi: 0.9, draw: function () {
        var u = F.lin('s9.side-1', 's9.alarm'), al = u >= 1, sun = EYE(90, 34), q = S.mul(S.turn(EYE(34, 18), -10.1 * u), S.toZ(S.scale(sun, -1))), no = S.apply(q, [0, 0, -1]), e1, e2, on = F.io('s9+0.4', null, 0.7), X = 1790; F.space();
        F.sat({ sat: { wing: 0, glow: { suns: al ? '#ff7a66' : '#ffe9a8' } }, q: q, cam: { yaw: 34, pitch: 18, dist: 9.4, fov: 34, at: [0, 0, 0], shift: [-0.1, 0.05] }, sun: sun, shine: 0.5, amb: 0.12, over: function (c, cam) { S.arrow(c, cam, S.scale(sun, 1.7), S.scale(sun, 3.1), '#ffd36b', 4); if (u > 0.03) S.arrow(c, cam, S.scale(no, 1.7), S.scale(no, 3.1), al ? '#ff7a66' : '#7fd0ff', 4); e1 = cam.at(S.scale(sun, 3.2)); e2 = cam.at(S.scale(no, 3.2)); } });
        if (e1) F.text('השמש', e1[0] * 2.5 - 24, e1[1] * 2.5 + 14, { s: 46, w: 700, a: 'right', c: C.sun, al: on }); if (e2 && u > 0.3) F.text('לאן הוא פונה', e2[0] * 2.5 - 10, e2[1] * 2.5 - 34, { s: 46, w: 700, a: 'left', c: al ? C.coral : C.ice, al: F.clamp((u - 0.3) * 6) });
        F.say('s9+0.6', 's9.side-0.9', ['חיישן שמש'], { y: 480, s: 88, cs: [C.sun] }); var p = F.io('s9.side-0.5', null, 0.6); if (p > 0) { F.text(String(Math.round(28 * u)), X, 470, { s: 190, w: 800, a: 'right', c: al ? C.coral : C.ink, al: p }); F.text(al ? 'דקות, ואזעקה' : 'דקות', X, 550, { s: 58, w: 600, a: 'right', c: al ? C.coral : C.ink, al: p }); }
        F.say('s9.hours-0.6', 999, ['ל-Hitomi היו שעות'], { y: 720, s: 62 });
      } },
      /* ---- the answer of the chapter ---- */
      { a: 'a1-0.4', fi: 0.9, open: [700, 460, 40], draw: function () {
        var t = F.t, k = F.io('a1.facing-0.6', 'a2-0.3', 0.4, 0.3), w = F.io('a2.wheel-0.6', 'a3-0.3', 0.4, 0.3), l = F.after('a3.loop-0.2') ? Math.floor((t - F.at('a3.loop')) * 4.2) % 3 : -1, g = {}, u = F.go('a2.wheel-0.4', 'a2.wheel+3.4'), mg = F.after('a2.wheel+4');
        if (k > 0.2 || l === 0) g.star1 = g.star2 = g.gyro = g.suns = B; if (l === 1) g.computer = '#ffffff'; if ((w > 0.2 && !mg) || l === 2) g.w1 = g.w2 = g.w3 = g.w4 = Y; if (w > 0.2 && mg) g.rodx = g.rody = g.rodz = Y; F.space();
        F.sat({ sat: { open: 1, dim: 1, spin: [0, 1, 2, 3].map(function () { return -300 * t - 1600 * u; }), glow: g }, q: S.turn([0, 0, 1], -26 + 52 * u), cam: { yaw: 128 + (t - F.at('a1')) * 0.7, pitch: 32, dist: 6.9, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.04] } });
        F.take('b1-0.3', [['a1.facing-0.2', 'הוא יודע', 'שני כיוונים בחוץ, וג\'ירוסקופ ביניהם.'], ['a2.wheel-0.8', 'הוא מסתובב', 'גלגל בפנים, ומגנטים שמרוקנים אותו.'], ['a3.loop-0.2', 'והלולאה מחברת', 'ולא מאמינה לעד אחד.']], { y: 280, step: 200 });
      } },
      /* ---- the next chapter ---- */
      { a: 'b1-0.4', fi: 1, draw: function () {
        var u = F.t - F.at('b1'); F.photo('ch5/sun-star', { z: [1.04, 1.12], dim: 0.25 }); F.sat({ stars: 0, sat: { wing: 0 }, cam: { yaw: 150 - u * 1.2, pitch: 20, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.14, 0.02] }, sun: EYE(150 - u * 1.2 + 118, 8), shine: 0.8, amb: 0.04 });
        F.shade('r', 0.6); F.say('b1.problem-0.2', 'b1.hot-1.6', ['בעיה חדשה'], { y: 480, s: 96 }); F.say('b1.hot-0.6', 'b2-0.4', ['צד אחד: השמש'], { y: 430, s: 76, cs: [C.sun] }); F.say('b1.cold-0.6', 'b2-0.4', ['צד שני: קור וחושך'], { y: 540, s: 76, cs: [C.ice] });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.photo('ground/fields-60km', { z: [1.1, 1.2], flat: true, dim: 0.35 }); F.shade('r', 0.55); F.say('b2.map-0.2', 999, ['לחבר את המפה'], { y: 420, s: 88 }); F.say('b2.fields-1.4', 999, ['שלושה שדות', 'בזמן של שניים'], { y: 570, s: 88, cs: [C.sun, C.sun] }); } }
    ];
  }
});
