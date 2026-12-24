/* Chapter 4, topic 2: how to turn a thing that floats. The riddle: who flipped Explorer 1? */
FILM({
  name: 'מי הפך את אקספלורר 1?',
  about: 'הלוויין האמריקאי הראשון התהפך בלי שאיש נגע בו. בדרך לתשובה: פעימה ובלימה, תנע זוויתי שלא משתנה מבפנים, גלגל שמסובב לוויין, ולמה דיסק יציב ומוט לא.',
  sources: ['NASA: Explorer 1 (הסחרור סביב הציר הארוך, האנטנות הגמישות והמעבר לסיבוב מקצה לקצה)', 'NASA: TIROS-1 (1960)', 'NASA STEMonstrations: Moment of Inertia (תחנת החלל)'],
  rate: '-7%',
  clips: {
    lab: { url: 'https://images-assets.nasa.gov/video/GSFC_20180129_Explorer1_m12837_60yrs1/GSFC_20180129_Explorer1_m12837_60yrs1~large.mp4', a: 11.1, d: 2.6, crop: '960:540:160:90', credit: 'NASA' },
    listen: { url: 'https://images-assets.nasa.gov/video/GSFC_20180129_Explorer1_m12837_60yrs1/GSFC_20180129_Explorer1_m12837_60yrs1~large.mp4', a: 17.0, d: 2.8, crop: '960:540:160:90', credit: 'NASA' },
    launch: { url: 'https://images-assets.nasa.gov/video/GSFC_20180129_Explorer1_m12837_60yrs1/GSFC_20180129_Explorer1_m12837_60yrs1~large.mp4', a: 20.1, d: 5.2, crop: '820:461:230:40', credit: 'NASA' },
    arms: { url: 'https://images-assets.nasa.gov/video/jsc2021m000264-STEMonstrations_Moment_of_Inertia/jsc2021m000264-STEMonstrations_Moment_of_Inertia~large.mp4', a: 137.6, d: 14.4, credit: 'NASA' },
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' },
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'dark'], ['o2-0.3', 'wonder'], ['o3-0.2', 'tense'], ['o3.who-0.15', 'title'], ['a1-0.4', 'walk'], ['n1-0.4', 'count'], ['m1-0.4', 'float'], ['w1-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.2', 'tense'], ['e3-0.2', 'answer'], ['t1-0.3', 'calm'], ['t4-0.2', 'end']],
  fx: [['rumble', 'o1.night+1.8', 'o2+0.2', 0.8], ['radio', 'o3+0.2', 'o3.tumble', 1, 0.8], ['thud', 'o3.who-0.15'], ['whoosh', 'a1-0.1', 2.2], ['hiss', 'a1.fire', 'a1.fire+1.35'], ['room', 'm1-0.4', 'm2-0.3'], ['whoosh', 'w1', 2],
    ['hum', 'w1.wheel+0.9', 'w2.stop+0.5', 1, 50, 190], ['bell', 'n3.time+0.4'], ['whoosh', 'e4', 1.8], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', '|night| The last night of January, nineteen fifty-eight. America sends its first satellite into orbit.',
      'הלילה האחרון של ינואר 1958. ארצות הברית שולחת למסלול את הלוויין הראשון שלה.', 0.7],
    ['o2', 'Explorer One was a |rod| rod: two metres long, and only fifteen centimetres thick. It was built to |spin| spin around its long axis, like a spinning top, so that it would always point the same way.',
      'אקספלורר 1 היה מוט: שני מטרים אורך, ורק 15 סנטימטרים עובי. הוא תוכנן להסתחרר סביב הציר הארוך שלו, כמו סביבון, כדי לפנות תמיד לאותו כיוון.', 0.7],
    ['o3', 'But soon after, the radio signal told a strange story. The rod was |tumble| turning end over end, like a propeller. No one had touched it. Nothing had hit it. So |who| who flipped Explorer One?',
      'אבל זמן קצר אחר כך אות הרדיו סיפר סיפור מוזר. המוט התגלגל מקצה לקצה, כמו מדחף. איש לא נגע בו, ושום דבר לא פגע בו. אז מי הפך את אקספלורר 1?', 1.6],
    ['a1', 'Let us start with our own satellite. It floats, and we want to turn it by |thirty| thirty degrees. On its sides there are small thrusters. |fire| Two of them push for four seconds, and the satellite begins to turn.',
      'נתחיל בלוויין שלנו. הוא מרחף, ואנחנו רוצים לסובב אותו ב-30 מעלות. בצדדים שלו יש נחירים קטנים. שניים מהם דוחפים ארבע שניות, והלוויין מתחיל להסתובב.', 0.6],
    ['a2', 'On the ground that would be enough. When you let go of an office chair, friction stops it. Here there is no floor, and no air. |past| Thirty degrees go by. |sixty| Sixty. |ninety| Ninety. It will |never| never stop by itself.',
      'על הקרקע זה היה מספיק. כשעוזבים כיסא משרדי, החיכוך עוצר אותו. כאן אין רצפה ואין אוויר. עוברות 30 מעלות, 60, 90. הוא לעולם לא ייעצר לבד.', 0.7],
    ['a3', 'In space, a push does not buy an |angle| angle. It buys a |rate| rate. So every turn takes |two| two pushes: one that starts it, and an equal one, the opposite way, that |stop| stops it.',
      'בחלל, דחיפה לא קונה זווית. היא קונה קצב. לכן כל סיבוב בנוי משתי דחיפות: אחת שמתחילה, ועוד אחת, שווה והפוכה, שעוצרת.', 1.0],
    ['n1', 'Here is the arithmetic of our turn. Each thruster pushes with one newton, thirty-eight centimetres from the centre. Together that is a |torque| torque of zero point seven six.',
      'הנה החשבון של הסיבוב שלנו. כל נחיר דוחף בניוטון אחד, 38 סנטימטר מהמרכז. יחד זה מומנט של 0.76 ניוטון-מטר.', 0.5],
    ['n2', 'What resists is the mass, and even more, how far it sits from the axis. That is the |inertia| moment of inertia: one hundred and twenty.',
      'מי שמתנגד הוא המסה, ועוד יותר המרחק שלה מהציר. זה ההתמד הסיבובי: 120.', 0.5],
    ['n3', 'Divide the two, and four seconds of thrust give almost |rate| one and a half degrees a second. So thirty degrees take |time| twenty-five seconds, braking included.',
      'מחלקים, וארבע שניות של דחיפה נותנות כמעט מעלה וחצי בשנייה. לכן 30 מעלות לוקחות 25 שניות, כולל הבלימה.', 1.1],
    ['m1', 'Now watch an astronaut, floating in the space station. |in| Arms in, she turns fast. |out| Arms out, she slows down. |again| And in again, faster. Nobody is pushing her.',
      'עכשיו הביטו באסטרונאוטית שמרחפת בתחנת החלל. ידיים אסופות, והיא מסתובבת מהר. ידיים פרושות, והיא מאטה. ושוב אסופות, ושוב מהר. איש לא דוחף אותה.', 0.6],
    ['m2', 'What stays the same is the inertia, times the |h| rate. It is called angular momentum. |inside| Nothing that happens inside a body can change it. Only a push from |outside| outside can.',
      'מה שנשאר זהה הוא ההתמד כפול הקצב. קוראים לו תנע זוויתי. שום דבר שקורה בתוך הגוף לא יכול לשנות אותו. רק דחיפה מבחוץ.', 0.8],
    ['m3', 'Our satellite does the same. It leaves the launcher at three turns a minute. |open| Then its wings open, the inertia doubles, and it slows to |half| one and a half.',
      'גם הלוויין שלנו עושה את זה. הוא נפרד מהמשגר בשלושה סיבובים בדקה. ואז הכנפיים נפתחות, ההתמד גדל פי שניים, והוא מאט לאחד וחצי.', 1.0],
    ['w1', 'Now the trick that most satellites live by. |wheel| Put a wheel inside, and spin it one way. The total has to stay zero, so the body turns the |other| other way.',
      'ועכשיו הטריק שרוב הלוויינים חיים ממנו. שמים בפנים גלגל, ומסובבים אותו לכיוון אחד. הסכום חייב להישאר אפס, ולכן הגוף מסתובב לכיוון השני.', 1.6],
    ['w2', '|stop| Stop the wheel, and the body stops with it, at a new angle. No fuel, and nothing to lean on. Only electricity from the Sun.',
      'עוצרים את הגלגל, וגם הגוף נעצר, בזווית חדשה. בלי דלק ובלי משענת. רק חשמל מהשמש.', 1.1],
    ['e1', 'So, back to Explorer One. Its angular momentum could not change, because nobody touched it from outside. But its |energy| energy could. Four long, thin antennas stuck out of its sides. |bend| With every turn they bent a little, and bending turns motion into |heat| heat.',
      'ובחזרה לאקספלורר 1. התנע הזוויתי שלו לא יכול היה להשתנות, כי איש לא נגע בו מבחוץ. אבל האנרגיה שלו יכלה. ארבע אנטנות ארוכות ודקות בלטו מצדיו. בכל סיבוב הן התכופפו מעט, וכיפוף הופך תנועה לחום.', 0.7],
    ['e2', 'With the same angular momentum, but less and less energy, a body has only one way to go: to turn around the axis with the |largest| largest inertia. In a rod, that means |end| end over end.',
      'כשהתנע הזוויתי נשאר והאנרגיה הולכת ויורדת, לגוף יש רק לאן ללכת: לסיבוב סביב הציר שההתמד סביבו הכי גדול. במוט, זה סיבוב מקצה לקצה.', 0.9],
    ['e3', 'So |no| no one flipped Explorer One. Its own antennas did it, one small bend after another.',
      'אז איש לא הפך את אקספלורר 1. האנטנות שלו עשו את זה, כיפוף קטן אחרי כיפוף קטן.', 1.2],
    ['e4', 'Two years later, TIROS, the first weather satellite, was built as a flat |disc| disc. A disc already spins around its largest axis. It has nowhere to run, and it |stayed| stayed.',
      'שנתיים אחר כך נבנה TIROS, לוויין מזג האוויר הראשון, בצורת דיסק שטוח. דיסק כבר מסתובב סביב הציר עם ההתמד הגדול. אין לו לאן לברוח, והוא נשאר יציב.', 1.1],
    ['t1', 'Three things to take with you. |one| A push changes the rate, so every turn needs a start and a stop.',
      'שלושה דברים לקחת. דחיפה משנה את הקצב, ולכן כל סיבוב צריך התחלה ועצירה.', 0.6],
    ['t2', '|two| Angular momentum does not change from inside. A wheel only passes it on to the body.',
      'תנע זוויתי לא משתנה מבפנים. גלגל רק מעביר אותו לגוף.', 0.6],
    ['t3', '|three| And a body that loses energy ends up turning around the axis with the largest inertia.',
      'וגוף שמאבד אנרגיה מסיים בסיבוב סביב הציר עם ההתמד הגדול.', 1.0],
    ['t4', 'Now the satellite is in your hands. Stop it at exactly thirty degrees.',
      'עכשיו הלוויין בידיים שלכם. עצרו אותו ב-30 מעלות בדיוק.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, D = Math.PI / 180;

    /* Explorer 1: a rod with four whip antennas; z is its long axis. bend: how far the tips of the antennas are pulled along the rod */
    function rod(bend, glow) {
      var it = [], k, j; function part(M, o) { it.push(Object.assign({ M: M, sz: [1, 1, 1] }, o)); }
      part(S.mat([0, 0, 0], null, [0.15, 0.15, 1.9]), { m: 'rod', c: '#e9edf2', r: 0.4, metal: 0.3 }); part(S.mat([0, 0, 0.96], null, [0.15, 0.15, 0.01]), { m: 'rod', c: '#9aa3b0' });
      part(S.mat([0, 0, 1.45], S.turn([1, 0, 0], 180), [0.15, 0.15, 0.5]), { m: 'cone', c: '#d8dde4', r: 0.4, metal: 0.4 });
      [-0.55, 0.1, 0.62].forEach(function (z) { part(S.mat([0, 0, z], null, [0.153, 0.153, 0.12]), { m: 'rod', k: 5, rep: [4, 1], c: '#2d3440' }); });
      for (k = 0; k < 4; k++) { var a = S.turn([0, 0, 1], k * 90), P = []; for (j = 0; j <= 8; j++) { var u = j / 8; P.push(S.apply(a, [0.15 + 1.0 * u, 0, 0.2 + (bend || 0) * (k % 2 ? 1 : -1) * u * u])); }
        for (j = 0; j < 8; j++) { var d = S.add(P[j + 1], P[j], -1), l = S.len(d); part(S.mat(S.add(P[j], d, 0.5), S.toZ(d), [0.011, 0.011, l * 1.08]), { m: 'rod', c: glow ? '#ffb27a' : '#dfe5ee', metal: 0.8, r: 0.3 }); } }
      return it;
    }
    /* TIROS 1: a drum with solar cells around it and four antennas under it */
    function drum() {
      var it = [], k; function part(M, o) { it.push(Object.assign({ M: M, sz: [1, 1, 1] }, o)); }
      part(S.mat([0, 0, 0], null, [1.05, 1.05, 0.95]), { m: 'rod', c: '#dfe4ea', r: 0.4, metal: 0.4 }); part(S.mat([0, 0, 0.02], null, [1.057, 1.057, 0.84]), { m: 'rod', k: 5, rep: [18, 5], c: '#2c4a80', metal: 0.4, r: 0.25 }); part(S.mat([0, 0, -0.478], null, [1.0, 1.0, 0.012]), { m: 'rod', k: 5, rep: [18, 1], c: '#2c4a80', metal: 0.4, r: 0.25 });
      part(S.mat([0.35, 0, 0.55], null, [0.1, 0.1, 0.18]), { m: 'rod', c: '#23262d' }); part(S.mat([-0.35, 0, 0.53], null, [0.07, 0.07, 0.14]), { m: 'rod', c: '#23262d' }); part(S.mat([0, 0, -0.75], null, [0.02, 0.02, 0.55]), { m: 'rod', c: '#cfd5de', metal: 0.8, r: 0.3 });
      for (k = 0; k < 4; k++) { var a = S.turn([0, 0, 1], 45 + k * 90), d = S.apply(a, [0.75, 0, 0.62]); part(S.mat(S.add(S.apply(a, [0.95, 0, 0.45]), d, 0.4), S.toZ(d), [0.012, 0.012, 0.8]), { m: 'rod', c: '#dfe5ee', metal: 0.8, r: 0.3 }); }
      return it;
    }
    /* a body whose axis is tilted by th degrees from its angular momentum (up), gone around it by ph and spun by ps */
    function pose(th, ph, ps) { return S.mul(S.turn([0, 0, -1], ph), S.mul(S.turn([0, 1, 0], 180 - th), S.turn([0, 0, 1], ps))); }
    /* the real Earth on a moonlit night, filmed from the space station; a part of the station in the dark sky is covered */
    function night(from, o) { F.clip('night', Object.assign({ from: from, speed: 0.42, y: 0.1, patch: [['#060304', [-0.02, 0.17], [0.14, 0.185], [0.32, 0.235], [0.32, 0.285], [0.14, 0.255], [-0.02, 0.245]]] }, o)); }
    /* the wings pushed in to a share u of their length: window.Lab has it */
    function wings(u) { return function (it) { return window.Lab.wings(it, u); }; }

    /* our satellite turning by a degrees about the line to the ground; plumes while it is pushed */
    function turning(a, f1, f2, o) {
      o = o || {}; var ex = []; [1, -1].forEach(function (z) { [1, -1].forEach(function (y) {
        ex.push({ id: 'thr', m: 'bell', M: S.mat([0.53, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.045, 0.045, 0.1]), c: '#8d7f74', metal: 0.85, r: 0.35 });
        if (f1 && y < 0 || f2 && y > 0) ex.push({ id: 'plume', m: 'cone', M: S.mat([0.62, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.17, 0.17, 0.95 + 0.06 * Math.sin(F.t * 40)]), k: 7, c: '#7fb6ff', a: 0.6 });
      }); });
      F.sat(Object.assign({ cam: { yaw: 100, pitch: 58, dist: 9, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] }, q: S.turn([0, 0, 1], -a), map: function (it) { return it.concat(ex); }, sun: [0.25, 0.5, -0.85],
        over: function (c, cam) {
          S.path(c, cam, [[0, 0, -0.62], [2.0, 0, -0.62]], 'rgba(200,218,245,0.6)', 1.4, [4, 4]); var arc = [], k; for (k = 0; k <= 50; k++) { var t = -Math.min(a, 360) * k / 50 * D; arc.push([1.75 * Math.cos(t), 1.75 * Math.sin(t), -0.62]); }
          S.path(c, cam, arc, C.sun, 3); S.path(c, cam, [[0, 0, -0.62], S.apply(S.turn([0, 0, 1], -a), [2.0, 0, -0.62])], C.sun, 2.4);
        } }, o));
    }
    /* seconds from the first push: the film runs three times faster than life */
    var RATE = 1.45, FAST = 3; function angle(s) { return s <= 0 ? 0 : s < 4 ? RATE * s * s / 8 : RATE * (s - 2); }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 0.9, draw: function () { F.clip('lab', { z: 1.02, dim: 0.12 }); } },
      { a: 'o1.night+1.9', fi: 0.25, draw: function () { F.clip('launch', { speed: 0.92, z: 1.05, dim: 0.05 }); F.say('o1.night+2.1', 'o2-0.2', ['31 בינואר 1958'], { y: 210, s: 74, side: 'r' }); } },
      { a: 'o2-0.4', fi: 0.8, draw: function () {
        var u = F.t - F.at('o2'); night(0); F.sat({ sat: null, stars: 0, items: S.move(rod(0), [0, 0, 0], pose(0, 0, u * 300)), cam: { yaw: 30 + u * 1.6, pitch: 25, dist: 6.9, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.05] }, sun: [0.55, 0.45, -0.7],
          over: function (c, cam) { var p = F.io('o2.spin-0.2', 'o3', 0.6, 0.3); if (p > 0) { c.save(); c.globalAlpha *= p; S.path(c, cam, [[0, 0, -2.0], [0, 0, 1.6]], 'rgba(255,200,87,.75)', 1.6, [5, 4]); window.Lab.ring3(c, cam, [0, 0, -1.32], [0, 0, -1], 0.5, 20, 300, C.sun, 3, true); c.restore(); } } });
        F.shade('r', 0.55); F.say('o2.rod', 'o2.spin-0.3', ['אקספלורר 1', '2 מטרים על 15 סנטימטר'], { y: 420, s: 84 }); F.say('o2.spin', 'o3', ['סחרור סביב', 'הציר הארוך'], { y: 420, s: 84 });
      } },
      { a: 'o3-0.3', fi: 0.3, draw: function () { F.clip('listen', { z: 1.04, speed: 0.8, dim: 0.15 }); } },
      { a: 'o3.tumble-0.35', fi: 0.6, draw: function () {
        var u = F.t - F.at('o3.tumble'), th = 90; night(6); F.sat({ sat: null, stars: 0, items: S.move(rod(0), [0, 0, 0], pose(th, 40 + u * 105, 20)), cam: { yaw: 52 + u * 1.2, pitch: 34, dist: 6.4 - u * 0.05, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.03] }, sun: [0.55, 0.45, -0.7] });
        F.shade('r', 0.6); F.title('o3.who-0.1', 'a1', 'החידה', ['מי הפך את', 'אקספלורר 1?'], { y: 470, s: 118 });
      } },
      /* ---- the wrong idea ---- */
      { a: 'a1-0.5', fi: 1.1, open: [1180, 480, 30], draw: function () {
        var s = (F.t - F.at('a1.fire')) * FAST, a = angle(s); F.space(); turning(a, s > 0 && s < 4, false, { cam: { yaw: 100, pitch: 58, dist: F.key([['a1', { d: 8 }], ['a1.fire', { d: 8.8 }], ['a3', { d: 9.4 }]]).d, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.09] } });
        F.shade('r', 0.4); F.say('a1.thirty', 'a1.fire-0.2', ['לסובב', 'ב-30 מעלות'], { y: 420 }); F.say('a1.fire', 'a2-0.1', ['דחיפה של', '4 שניות'], { y: 420 });
        F.num('a2-0.1', 'a3-0.2', function () { return Math.round(a) + '°'; }, 'הלוויין הסתובב', { y: 480 }); F.say('a2.never', 'a3-0.2', ['ואין מי שיעצור'], { y: 720, s: 60, c: C.sun });
        F.say('a3+0.2', 'a3.two-0.4', ['דחיפה', 'לא קונה זווית.'], { y: 360, s: 88 }); F.say('a3.rate-0.3', 'a3.two-0.4', ['היא קונה קצב.'], { y: 600, s: 88, c: C.sun });
      } },
      { a: 'a3.two-0.4', fi: 0.6, draw: function () { F.space(); F.sim('t2-turn', { st: { p: 4, b: 21, w: 'open', go: 1 } }); } },
      /* ---- one number ---- */
      { a: 'n1-0.4', fi: 0.7, draw: function () {
        F.photo('ch4/thrusters', { z: [1.05, 1.14], dim: 0.1, shade: 'l', deep: 0.8, move: [0.9, 0.2] });
        F.sum('m1-0.5', [['n1.torque-0.2', 'מומנט: 2 × 1 ניוטון × 0.38 מטר', '0.76', 'נ·מ'], ['n2.inertia', 'התמד סיבובי', '120', 'ק"ג·מ²'], ['n3.rate-0.3', 'הקצב אחרי 4 שניות', '1.45°', 'בשנייה'], ['n3.time', '30 מעלות, כולל הבלימה', '25', 'שניות']], { y: 300, step: 136, wide: 960, px: 1080 });
      } },
      /* ---- what stays ---- */
      { a: 'm1-0.4', fi: 0.8, draw: function () { F.clip('arms', { from: 6.5, a: 'm1.out' }); F.shade('l', 0.72); F.say('m1.in-0.1', 'm1.out-0.1', ['ידיים אסופות:', 'מהר'], { side: 'l', y: 250, s: 76 }); F.say('m1.out', 'm1.again-0.1', ['ידיים פרושות:', 'לאט'], { side: 'l', y: 250, s: 76 }); F.say('m1.again', 'm2-0.2', ['ידיים אסופות:', 'מהר'], { side: 'l', y: 250, s: 76 }); } },
      { a: 'm2-0.3', fi: 0.6, draw: function () {
        F.space(); var x = F.x, I = F.key([['m2-0.3', { i: 300 }], ['m2+0.9', { i: 300 }], ['m2.h-0.2', { i: 640 }], ['m2.h+1.4', { i: 640 }], ['m2.inside', { i: 320 }], ['m2.outside-1.6', { i: 600 }], ['m2.outside-0.1', { i: 460 }]]).i, A = 165000 * (1 + 0.45 * F.go('m2.outside', 'm2.outside+0.8')), h = A / I, X = 620, Y = 470, al = F.io('m2-0.1', 'm3-0.3', 0.7, 0.4), push = F.io('m2.outside-0.3', 'm3-0.3', 0.4, 0.4);
        x.save(); x.globalAlpha *= al; x.fillStyle = 'rgba(127,240,207,.2)'; x.strokeStyle = C.mint; x.lineWidth = 5; x.beginPath(); x.rect(X - I / 2, Y - h / 2, I, h); x.fill(); x.stroke(); x.restore();
        F.arrow([X, Y + h / 2 + 36], [X - I / 2, Y + h / 2 + 36], C.ice, 5, { al: al }); F.arrow([X, Y + h / 2 + 36], [X + I / 2, Y + h / 2 + 36], C.ice, 5, { al: al }); F.text('התמד', X, Y + h / 2 + 92, { s: 46, w: 600, a: 'center', c: C.ice, al: al });
        F.arrow([X - I / 2 - 36, Y], [X - I / 2 - 36, Y - h / 2], C.sun, 5, { al: al }); F.arrow([X - I / 2 - 36, Y], [X - I / 2 - 36, Y + h / 2], C.sun, 5, { al: al }); F.text('קצב', X - I / 2 - 62, Y + 14, { s: 46, w: 600, a: 'right', c: C.sun, al: al });
        F.arrow([X + I / 2 + 190, Y - 20], [X + I / 2 + 24, Y - 20], C.coral, 10, { al: push }); F.term('m2.h+0.5', 'm3-0.3', 'תנע זוויתי', ['הצורה משתנה,', 'השטח נשאר.'], { y: 400, s: 104 }); F.say('m2.outside-0.1', 'm3-0.3', ['רק דחיפה מבחוץ', 'משנה אותו.'], { y: 700, s: 54, c: C.coral });
      } },
      { a: 'm3-0.4', fi: 0.6, draw: function () { F.space(); F.sim('t2-skater', { st: [['m3', { u: 0 }], ['m3.open', { u: 0 }], ['m3.half', { u: 100 }]] }); } },
      /* ---- the wheel ---- */
      { a: 'w1-0.4', fi: 0.7, open: [960, 460, 40], draw: function () { F.space(); F.sim('t2-wheel', { st: [['w1-0.4', { w: 0, z: 1 }], ['w1.wheel+0.8', { w: 0, z: 0 }], ['w1.wheel+2.4', { w: 6000, z: 0 }], ['w2.stop-0.1', { w: 6000, z: 0 }], ['w2.stop+0.9', { w: 0, z: 0 }]] }); } },
      /* ---- the event, understood ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('e1'), near = F.key([['e1', { d: 6.6, p: 24, s: -0.16 }], ['e1.energy', { d: 6.6, p: 24, s: -0.16 }], ['e1.bend', { d: 4.5, p: 30, s: -0.12 }]]), sp = u * 220, b = F.io('e1.bend-0.3', 'e2', 0.8, 0.5), th = 3 + 7 * F.go('e1.bend', 'e2');
        night(1.5, { speed: 0.5 }); F.sat({ sat: null, stars: 0, items: S.move(rod(0.34 * b * Math.sin(u * 7.2), b > 0.3 && F.after('e1.heat')), [0, 0, 0], pose(th, u * 130, sp)), cam: { yaw: 30 + u * 1.1, pitch: near.p, dist: near.d, fov: 32, at: [0, 0, -0.1], shift: [near.s, -0.03] }, sun: [0.55, 0.45, -0.7] });
        F.shade('r', 0.6); F.say('e1+0.5', 'e1.energy-0.2', ['התנע הזוויתי:', 'לא השתנה'], { y: 420 }); F.say('e1.energy', 'e1.bend-0.2', ['האנרגיה:', 'יכולה לרדת'], { y: 420 }); F.say('e1.bend+0.4', 'e2-0.1', ['כל כיפוף', 'הופך תנועה לחום'], { y: 420, cs: [null, C.sun] }); F.text('הכיפוף בציור מוגזם', 90, 110, { s: 34, w: 400, a: 'left', c: C.dim, al: F.io('e1.bend+0.4', 'e2-0.3') });
      } },
      { a: 'e2-0.2', fi: 0.7, draw: function () { F.space(); F.sim('t2-spin', { st: [['e2-0.2', { k: 'rod', t: 4, ease: 'lin' }], ['e2.end+0.6', { t: 78, ease: 'lin' }], ['e3+0.2', { t: 90, ease: 'lin' }]] }); } },
      { a: 'e3-0.3', fi: 0.7, draw: function () {
        var u = F.t - F.at('e3'); night(8.5); F.sat({ sat: null, stars: 0, items: S.move(rod(0.1 * Math.sin(u * 5)), [0, 0, 0], pose(90, 10 + u * 95, 20)), cam: { yaw: 52 + u, pitch: 34, dist: 6.2, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.03] }, sun: [0.55, 0.45, -0.7] });
        F.shade('r', 0.6); F.say('e3.no-0.1', 'e4-0.3', ['איש לא הפך אותו.', 'האנטנות שלו', 'עשו את זה.'], { y: 380, cs: [null, C.sun, C.sun] });
      } },
      { a: 'e4-0.3', fi: 0.8, open: [700, 460, 30], draw: function () {
        var u = F.t - F.at('e4'), th = 24 * Math.exp(-Math.max(0, u - 0.5) * 0.32); F.clip('ocean', { speed: 0.55, y: 0.05 }); F.sat({ sat: null, stars: 0, items: S.move(drum(), [0, 0, 0], pose(th, u * 75, u * 60)), cam: { yaw: 40, pitch: 16, dist: 5.6, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.03] }, sun: [0.55, 0.45, -0.7],
          over: function (c, cam) { S.path(c, cam, [[0, 0, -1.7], [0, 0, 1.4]], 'rgba(127,240,207,.8)', 1.6, [5, 4]); } });
        F.shade('r', 0.6); F.say('e4+0.8', 't1-0.3', ['TIROS-1, 1960', 'דיסק נשאר במקום'], { y: 440, s: 80 });
      } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.7, draw: function () { F.photo('ch4/stars', { z: [1.04, 1.12], dim: 0.45 }); F.take('t4-0.2', [['t1.one', 'כל סיבוב: דחיפה ובלימה', 'דחיפה משנה קצב, ואין מה שיעצור.'], ['t2.two', 'תנע זוויתי לא משתנה מבפנים', 'גלגל רק מעביר אותו לגוף.'], ['t3.three', 'מי שמאבד אנרגיה עובר לציר הגדול', 'מוט מתהפך, דיסק נשאר.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { F.space(); turning(30 * F.go('t4', 't4.end'), false, false, { cam: { yaw: 100, pitch: 58, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] } }); F.say('t4', 999, ['הלוויין', 'בידיים שלכם'], { y: 440, s: 100 }); } }
    ];
  }
});
