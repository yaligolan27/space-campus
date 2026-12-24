/* Chapter 4, topic 1: three times around the Moon, and nobody saw the Earth rise. Where a thing is, and where it faces. */
FILM({
  name: 'אותו מקום, תמונה אחרת',
  about: 'שלוש פעמים כדור הארץ זרח מעל הירח, ואף אחד באפולו 8 לא ראה. למה? ההבדל בין המקום לכיוון, שלושת הצירים, איך חמש מאיות המעלה נעשות 611 מטר, ושלוש הדרישות: לכוון, לדעת ולא לזוז.',
  sources: ['NASA Earth Observatory: Earthrise Revisited', 'NASA Apollo Flight Journal: Apollo 8, Day 4', 'NASA: צילומים AS08-14-2383 ו-AS08-12-2193'],
  rate: '-7%',
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'dark'], ['o2.earth-0.4', 'wonder'], ['a1-0.4', 'walk'], ['m1-0.4', 'float'], ['x1-0.4', 'walk'], ['n1-0.4', 'tense'], ['n3-0.4', 'drive'], ['b1-0.4', 'float'], ['e1-0.4', 'dark'], ['e2-0.4', 'wonder'], ['t1-0.4', 'end']],
  fx: [['whoosh', 'o2.earth-0.5', 2.4], ['thud', 'o3.what-0.1'], ['whoosh', 'a1-0.2', 1.8], ['thud', 'm1.mid'], ['thud', 'm1.side'], ['thud', 'm1.pair'], ['tick', 'x1.roll'], ['tick', 'x2.pitch'], ['tick', 'x2.yaw'], ['thud', 'n2.six'],
    ['tick', 'n3.dem'], ['tick', 'k1.twelve'], ['tick', 's1.sharp'], ['whoosh', 'e1.rolled-0.1', 2], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'The twenty-fourth of December, nineteen sixty-eight. For the first time, people are flying around the |moon| Moon. There are three of them, in Apollo Eight.',
      '24 בדצמבר 1968. בפעם הראשונה בני אדם מקיפים את הירח. הם שלושה, באפולו 8.', 0.9],
    ['o2', 'Three times they go around. Three times, the Earth rises over the edge of the Moon. And |no| none of them sees it. The fourth time, |earth| it comes into the window.',
      'הם מקיפים אותו שלוש פעמים. שלוש פעמים כדור הארץ זורח מעל שפת הירח, ואף אחד מהם לא רואה. בפעם הרביעית הוא נכנס לחלון.', 1.6],
    ['o3', 'The same ship, the same orbit, the same height. So |what| what was different, the fourth time?',
      'אותה חללית, אותו מסלול, אותו גובה. אז מה היה שונה בפעם הרביעית?', 1.9],
    ['a1', 'Keep that question, and come to our own satellite. It is seven hundred kilometres up, exactly on its orbit, and it has to photograph one |oasis| oasis in the desert. The picture comes back, and there is only |sand| sand. Nothing is wrong with where it is. What is wrong, is where it |faces| faces.',
      'שמרו את השאלה, ובואו ללוויין שלנו. הוא בגובה 700 ק"מ, בדיוק על המסלול, וצריך לצלם נווה מדבר אחד. התמונה חוזרת, ויש בה רק חול. המקום שלו בסדר גמור. מה שלא בסדר הוא לאן הוא פונה.', 1.1],
    ['m1', 'There are two things you can do to a body that floats. Push it |mid| through its centre of mass, and it moves, without turning. Push it on the |side| side, and it moves just as far, but it turns as well. And two equal pushes, |pair| one on each side, opposite ways: it turns, and goes nowhere.',
      'לגוף שמרחף אפשר לעשות שני דברים. דוחפים אותו דרך מרכז המסה, והוא זז בלי להסתובב. דוחפים אותו מהצד, והוא זז בדיוק אותו מרחק, אבל גם מסתובב. ושתי דחיפות שוות והפוכות, אחת מכל צד: הוא מסתובב, ולא הולך לשום מקום.', 1.0],
    ['m2', 'So where it is, and where it faces, are two separate things. The second one is called its |att| attitude.',
      'אז המקום והכיוון הם שני דברים נפרדים. לכיוון קוראים מצב הלוויין.', 1.3],
    ['x1', 'Three numbers describe it, and we took their names from aeroplanes. |roll| Roll: one wing goes up, the other goes down, and the camera looks to the side.',
      'שלושה מספרים מתארים אותו, ואת השמות לקחנו מהמטוסים. גלגול: כנף אחת עולה, השנייה יורדת, והמצלמה מביטה הצידה.', 0.7],
    ['x2', '|pitch| Pitch: the camera looks ahead, or back. |yaw| And yaw, a turn around the line to the ground: the centre of the picture stays, and the picture turns around it.',
      'עלרוד: המצלמה מביטה קדימה או אחורה. וסבסוב, סיבוב סביב הקו אל הקרקע: מרכז התמונה נשאר, והתמונה מסתובבת סביבו.', 1.4],
    ['n1', 'Now, how exactly does it have to face? Suppose we miss by |five| five hundredths of a degree. Look at the two lines on the left. You cannot even see the angle between them.',
      'עכשיו, כמה מדויק הוא צריך לפנות? נניח שטעינו בחמש מאיות המעלה. הביטו בשני הקווים שמשמאל. אי אפשר אפילו לראות את הזווית ביניהם.', 0.9],
    ['n2', 'But this line is seven hundred kilometres long. |rad| Divide the angle by fifty-seven point three, |mult| multiply by that length, and at the far end the camera looks |six| six hundred and eleven metres away from where we wanted.',
      'אבל הקו הזה הוא באורך 700 ק"מ. מחלקים את הזווית ב-57.3, כופלים באורך הזה, ובקצה השני המצלמה מביטה 611 מטר ממה שרצינו.', 1.5],
    ['n3', 'That is good enough. The picture is sixty kilometres |wide| wide, so the field is still in it, only not in the middle. This is the first demand: |dem| to point.',
      'זה מספיק טוב. רוחב התמונה 60 ק"מ, ולכן השדה עדיין בתוכה, רק לא באמצע. זו הדרישה הראשונה: לכוון.', 0.9],
    ['k1', 'The second is fifty times harder: to |know| know where it really looked. Not six hundred metres, but |twelve| twelve. A farmer will forgive a field that is not in the middle of the picture. He will not forgive a map that waters his neighbour’s field.',
      'השנייה קשה פי חמישים: לדעת לאן הוא באמת הביט. לא 600 מטר, אלא 12. החקלאי יסלח על שדה שלא באמצע התמונה. הוא לא יסלח על מפה שמשקה את השדה של השכן.', 1.1],
    ['s1', 'And the third: not to move, while the picture is taken. This is a tenth of a degree a |slow| second, a turn so slow that it needs an hour to go around. And the farm is gone. At one |sharp| hundredth, it comes back.',
      'והשלישית: לא לזוז בזמן הצילום. זו עשירית המעלה בשנייה, סיבוב איטי כל כך שלוקח לו שעה להשלים הקפה. והחווה נעלמה. במאית המעלה היא חוזרת.', 1.4],
    ['b1', 'And all this time, the satellite is going around the Earth. If nobody turns it, it keeps looking the same way, toward the same stars. A |quarter| quarter of an orbit later, the camera looks past the Earth, into the |dark| dark.',
      'וכל הזמן הזה הלוויין מקיף את כדור הארץ. אם איש לא מסובב אותו, הוא ממשיך להביט לאותו כיוון, אל אותם כוכבים. רבע הקפה אחר כך המצלמה מביטה מעבר לכדור הארץ, אל החושך.', 1.0],
    ['b2', 'So the body turns once in every orbit, to keep the camera on the |down| ground. And the wings turn |back| back, at the same pace, to stay on the Sun. One body, two directions, for seven years.',
      'לכן הגוף מסתובב פעם אחת בכל הקפה, כדי שהמצלמה תישאר על הקרקע. והכנפיים מסתובבות בחזרה, באותו קצב, כדי להישאר על השמש. גוף אחד, שני כיוונים, במשך שבע שנים.', 1.5],
    ['e1', 'Now, back to the Moon. Three times the Earth rose, and no |window| window was looking that way. The fourth time, the commander |rolled| rolled the ship half a turn. He did not change its orbit by a single metre. Only where it |faced| faced.',
      'ועכשיו בחזרה לירח. שלוש פעמים כדור הארץ זרח, ואף חלון לא הביט לשם. בפעם הרביעית המפקד גלגל את החללית חצי סיבוב. הוא לא שינה את המסלול אפילו במטר אחד. רק את הכיוון.', 0.9],
    ['e2', 'The same place. Another picture.', 'אותו מקום. תמונה אחרת.', 2.2],
    ['t1', 'Three things to take with you. |one| Where a satellite is, and where it faces, are two separate things.',
      'שלושה דברים לקחת. המקום של הלוויין והכיוון שלו הם שני דברים נפרדים.', 0.7],
    ['t2', '|two| A small angle, on a long line, is a big mistake. From seven hundred kilometres, one degree is twelve kilometres.',
      'זווית קטנה על קו ארוך היא טעות גדולה. מגובה 700 ק"מ, מעלה אחת היא 12 ק"מ.', 0.7],
    ['t3', '|three| And there are three demands: to point, to know, and not to move.',
      'ויש שלוש דרישות: לכוון, לדעת, ולא לזוז.', 1.1],
    ['t4', 'Now push it yourself. First through the centre, and then from the side.',
      'עכשיו דחפו אותו בעצמכם. קודם דרך המרכז, ואז מהצד.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C;
    function earthrise(o) { F.photo('film/earthrise.jpg', Object.assign({ z: [1.2, 1.12], x: 1, y: 0.735, flat: true }, o)); }
    /* what is seen through the round window of the ship: the Moon below, and after half a turn, the Earth */
    function pane(X, Y, R, p) {
      F.window([X, Y, R], function () {
        var x = F.x, moon = F.img('film/moon.jpg'), er = F.img('film/earthrise.jpg'); if (!moon || !er) return; x.save(); x.translate(X, Y); x.imageSmoothingQuality = 'high';
        x.save(); x.rotate(-Math.PI * 0.55 * p); var s = R * 3.1, d = (F.t * 9) % 200; x.drawImage(moon, -s / 2 - d * 0.6, -s / 2 - d * 0.2, s, s); x.restore();
        if (p > 0.25) { var q = F.eio((p - 0.25) / 0.45); x.save(); x.globalAlpha *= q; x.rotate(Math.PI * 0.5 * (1 - p)); s = R * 3.6; x.drawImage(er, -s * 0.565, -s * 0.565, s, s); x.restore(); }
        x.restore();
      });
    }
    function push(at, a, b) { return function () { F.space(); F.sim('t1-push', { k: at, st: [[a, { at: at, t: 0 }], [b, { at: at, t: 60, ease: 'lin' }]] }); }; }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.photo('film/moon.jpg', { z: [1.05, 1.2], x: [0.3, 0.7], y: [0.75, 0.35], flat: true, dim: 0.12, b: 'o2.earth' }); F.shade('r', 0.55); F.say(1, 'o1.moon+2.4', ['24 בדצמבר 1968', 'אפולו 8'], { y: 430, s: 88, cs: [null, C.ink] }); F.say('o2+0.4', 'o2.no-0.3', ['שלוש זריחות'], { y: 460, s: 92 }); F.say('o2.no', 'o2.earth-0.5', ['ואיש לא ראה'], { y: 460, s: 92, c: C.sun }); } },
      { a: 'o2.earth-0.6', fi: 1.2, open: [900, 420, 40], draw: function () { earthrise({ b: 'a1' }); F.shade('r', F.after('o3-0.6') ? 0.5 * F.io('o3-0.6', null, 0.8) : 0); F.title('o3.what-0.1', 'a1-0.3', 'החידה', ['מה היה שונה', 'בפעם הרביעית?'], { y: 620, s: 100 }); } },
      /* ---- right place, wrong picture ---- */
      { a: 'a1-0.4', fi: 1, draw: function () { F.space(); F.sim('t1-axes', { st: [['a1-0.4', { r: 5, p: 10, y: 0 }], ['a1.sand-1.6', { r: 5, p: 10, y: 0 }], ['a1.sand-0.2', { r: -4, p: 1, y: 0 }]] }); } },
      { a: 'm1-0.4', fi: 0.7, draw: function () { F.space(); F.sim('t1-push', { k: 'mid', st: [['m1-0.4', { at: 'mid', t: 0 }], ['m1.mid', { at: 'mid', t: 0 }], ['m1.side-0.5', { at: 'mid', t: 60, ease: 'lin' }]] }); } },
      { a: 'm1.side-0.4', fi: 0.5, draw: function () { F.space(); F.sim('t1-push', { k: 'side', st: [['m1.side-0.1', { at: 'side', t: 0 }], ['m1.pair-0.6', { at: 'side', t: 60, ease: 'lin' }]] }); } },
      { a: 'm1.pair-0.4', fi: 0.5, draw: function () { F.space(); F.sim('t1-push', { k: 'pair', st: [['m1.pair', { at: 'pair', t: 0 }], ['m2-0.2', { at: 'pair', t: 60, ease: 'lin' }]] }); } },
      { a: 'm2-0.3', fi: 0.9, draw: function () {
        var u = F.t - F.at('m2'); F.clip('ocean', { speed: 0.5, y: 0.05 }); F.sat({ stars: 0, q: S.mul(S.turn([0, 0, 1], u * 7), S.turn([1, 0, 0], 10 * Math.sin(u * 0.9))), cam: { yaw: 112, pitch: 18, dist: 8.4, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.05] }, sun: [0.3, 0.5, -0.8] });
        F.shade('r', 0.62); F.term('m2.att-0.2', 'x1-0.2', 'מצב הלוויין', ['לאן הוא פונה,', 'ולא איפה הוא.'], { y: 420, s: 100 });
      } },
      /* ---- three axes ---- */
      { a: 'x1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t1-axes', { st: [['x1-0.4', { r: 0, p: 0, y: 0 }], ['x1.roll', { r: 0, p: 0, y: 0, hot: 'r' }], ['x1.roll+2.4', { r: 14 }], ['x1.end-0.6', { r: -10 }], ['x2-0.4', { r: 0 }], ['x2.pitch', { hot: 'p', p: 0 }], ['x2.pitch+1.4', { p: 12 }], ['x2.yaw-0.4', { p: 0 }], ['x2.yaw', { hot: 'y', y: 0 }], ['x2.end+0.4', { y: 75 }]] }); } },
      /* ---- one number ---- */
      { a: 'n1-0.5', fi: 0.8, draw: function () { F.space(); F.sim('t1-error', { st: [['n1-0.5', { a: 0.3, h: 'low' }], ['n1.five-0.6', { a: 0.3 }], ['n1.five+0.8', { a: 0.05 }]] }); } },
      { a: 'n2+0.4', fi: 0.9, draw: function () {
        F.photo('ground/fields-60km', { z: [1.02, 1.1], flat: true, dim: 0.62 }); F.sum('n3-0.2', [['n2.rad', '0.05 מעלות, חלקי 57.3', '0.00087', 'רדיאן'], ['n2.mult', 'כפול קו הראייה', '700,000', 'מטר'], ['n2.six-0.2', 'על הקרקע', '611', 'מטר']], { y: 330, step: 150, wide: 1060 });
      } },
      { a: 'n3-0.4', fi: 0.8, draw: function () {
        F.photo('ground/fields-60km', { z: [1, 1], flat: true, dim: 0.08 }); var k = 32, X = 760, Y = 470, p = F.io('n3+0.4', null, 0.6), q = F.io('n3.wide-0.3', null, 0.6); F.poly([[X - 34, Y], [X + 34, Y]], C.mint, 5, { al: p }); F.poly([[X, Y - 34], [X, Y + 34]], C.mint, 5, { al: p }); F.text('מה שרצינו', X, Y - 54, { s: 44, w: 600, a: 'center', c: C.mint, al: p });
        F.poly([[X + 0.611 * k - 22, Y + 30], [X + 0.611 * k + 22, Y + 30]], C.sun, 0.1, { al: 0 }); F.dot(X + 0.611 * k, Y, 9, C.sun, { al: p, glow: 20 }); F.text('לאן המצלמה הביטה', X + 0.611 * k, Y + 86, { s: 44, w: 600, a: 'center', c: C.sun, al: p });
        F.arrow([960, 130], [40, 130], '#fff', 4, { al: q }); F.arrow([960, 130], [1880, 130], '#fff', 4, { al: q }); F.text('60 ק"מ', 960, 100, { s: 56, w: 700, a: 'center', al: q }); F.shade('r', 0.5 * F.io('n3.dem-0.4', null, 0.6)); F.say('n3.dem', 'k1-0.2', ['1. לכוון', '611 מטר'], { y: 470, s: 92, cs: [C.sun] });
      } },
      { a: 'k1-0.4', fi: 0.9, draw: function () {
        F.photo('ground/farm-1km', { z: [1.03, 1.03], flat: true, dim: 0.06 }); var X = 640, Y = 480, k = 1977, p = F.io('k1.twelve-0.2', null, 0.7), a = F.io('k1.know', null, 0.8), R = 0.611 * k; F.poly(Array.from({ length: 60 }, function (_, i) { var t = -0.62 + i * 0.021; return [X + R * Math.cos(t), Y + R * Math.sin(t)]; }), C.sun, 5, { al: a * 0.9, dash: [18, 14] });
        F.x.save(); F.x.globalAlpha *= p; F.x.lineWidth = 6; F.x.strokeStyle = C.mint; F.x.beginPath(); F.x.arc(X, Y, 0.012 * k, 0, 7); F.x.stroke(); F.x.restore(); F.dot(X, Y, 5, C.mint, { al: p }); F.shade('r', 0.6); F.say('k1.know', 's1-0.3', ['2. לדעת'], { y: 400, s: 92, c: C.mint }); F.say('k1.twelve-0.1', 's1-0.3', ['12 מטר'], { y: 520, s: 92 });
      } },
      { a: 's1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t1-smear', { st: [['s1-0.4', { w: 0.01, ms: 24 }], ['s1.slow-1.4', { w: 0.01 }], ['s1.slow+0.4', { w: 0.1 }], ['s1.sharp-0.6', { w: 0.1 }], ['s1.sharp+0.6', { w: 0.01 }]] }); F.text('3. לא לזוז', 150, 1080 - 210, { s: 64, w: 700, a: 'left', c: C.ice, al: F.io('s1+0.6', 'b1-0.4', 0.6) * 0 }); } },
      /* ---- two directions at once ---- */
      { a: 'b1-0.5', fi: 0.9, draw: function () { F.space(); F.sim('t1-orbit', { st: [['b1-0.5', { m: 'none', t: 0 }], ['b1+3', { t: 0 }], ['b1.dark', { t: 25, ease: 'lin' }], ['b2-0.5', { t: 30, ease: 'lin' }]] }); } },
      { a: 'b2-0.4', fi: 0.7, draw: function () { F.space(); F.sim('t1-orbit', { k: 'b', st: [['b2-0.4', { m: 'both', t: 0 }], ['b2.end+1.4', { t: 88, ease: 'lin' }]] }); } },
      /* ---- the event, understood ---- */
      { a: 'e1-0.5', fi: 1, draw: function () {
        F.photo('film/moon.jpg', { z: [1.4, 1.5], x: 0.6, y: 0.4, flat: true, dim: 0.72 }); pane(620, 470, 370, F.go('e1.rolled-0.1', 'e1.rolled+3.4')); F.say('e1.window-0.2', 'e1.rolled-0.4', ['אף חלון', 'לא הביט לשם'], { y: 430, s: 84 }); F.say('e1.rolled+0.2', 'e1.faced-0.4', ['חצי סיבוב'], { y: 430, s: 92, c: C.sun }); F.say('e1.rolled+1.4', 'e1.faced-0.4', ['המסלול לא השתנה'], { y: 540, s: 58, w: 500, c: C.ink }); F.say('e1.faced', 'e2-0.1', ['רק הכיוון'], { y: 460, s: 92, c: C.sun });
      } },
      { a: 'e2-0.4', fi: 1.4, open: [620, 470, 370], draw: function () { earthrise({ z: [1.14, 1.2] }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('film/moon.jpg', { z: [1.1, 1.18], x: 0.4, y: 0.5, flat: true, dim: 0.66 }); F.take('t4-0.2', [['t1.one', 'המקום לחוד, הכיוון לחוד', 'דחיפה דרך המרכז מזיזה. זוג דחיפות מסובב.'], ['t2.two', 'זווית קטנה, טעות גדולה', 'מגובה 700 ק"מ, מעלה אחת היא 12 ק"מ.'], ['t3.three', 'לכוון, לדעת, ולא לזוז', '611 מטר, 12 מטר, ופחות מפיקסל אחד.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { var u = Math.max(0, F.t - F.at('t4.end') + 1.6); F.space(); F.sat({ q: S.turn([0, 0, 1], -u * 5), cam: { yaw: 100, pitch: 40, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] } }); F.say('t4', 999, ['דחפו אותו', 'בעצמכם'], { y: 440, s: 100 }); } }
    ];
  }
});
