/* Chapter 4, topic 3: Apollo 13 with no computer and no stars. How a thing that floats knows which way it faces. */
FILM({
  name: 'כדור הארץ בחלון, השמש בטלסקופ',
  about: 'אפולו 13 חוזרת מהירח בלי מחשב ובלי כוכבים, וצריכה לדעת לאן היא פונה. חיישן שמש, למה כיוון אחד לא מספיק, מצלמת כוכבים, ג׳ירוסקופ ומה שהוא סוחף: 0.15 מעלות בשעה שנעשות 611 מטר.',
  sources: ['Apollo Flight Journal: Apollo 13, Day 5, The Manual Course Correction', 'NASA SP-350: Apollo Expeditions to the Moon, chapter 13', 'NASA: צילומים AS13-59-8500, AS13-59-8562, S70-35651, S70-35652'],
  rate: '-7%',
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'dark'], ['o2-0.4', 'tense'], ['o3-0.4', 'title'], ['g1-0.4', 'walk'], ['s1-0.4', 'float'], ['s3-0.4', 'walk'], ['c1-0.4', 'wonder'], ['g2-0.4', 'float'], ['n1-0.4', 'tense'], ['f1-0.4', 'drive'], ['e1-0.4', 'dark'], ['e3-0.4', 'wonder'], ['t1-0.4', 'end']],
  fx: [['rumble', 'o1.torn-0.2', 2], ['tick', 'o2.burn'], ['thud', 'o3.what-0.1'], ['whoosh', 'g1-0.3', 1.6], ['tick', 'g1.same'], ['tick', 's1.place'], ['whoosh', 's2.line-0.2', 2.4], ['thud', 's3.both'], ['tick', 'c1.shape'], ['whoosh', 'c2.fast', 1.6], ['whoosh', 'g2.frame-0.2', 2.2], ['tick', 'g3.drift'],
    ['thud', 'n1.six'], ['tick', 'f1.jump'], ['thud', 'f1.learn'], ['tick', 'e1.earth+2.6'], ['tick', 'e1.sun+1.8'], ['rumble', 'e3-0.1', 3], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'April, nineteen seventy. Three people are on their way home from the Moon, in a ship that was |torn| torn open by an explosion. And their course is wrong. If they do |nothing| nothing, they will pass just above the air of the Earth, and fly on.',
      'אפריל 1970. שלושה אנשים בדרך הביתה מהירח, בחללית שפיצוץ קרע בה חור. והמסלול שלהם שגוי. אם לא יעשו כלום, הם יחלפו קצת מעל האוויר של כדור הארץ, וימשיכו הלאה.', 1.7],
    ['o2', 'They have to run the engine by hand, for |burn| fourteen seconds. But which way are they |where| facing? The computer is off, to save power. And the stars are no help: |bits| pieces of their own ship float all around them, and every piece shines like a star.',
      'הם צריכים להפעיל את המנוע ביד, ל-14 שניות. אבל לאן הם פונים? המחשב כבוי, כדי לחסוך בחשמל. וגם הכוכבים לא עוזרים: שברים של החללית מרחפים מסביב, וכל שבר נוצץ כמו כוכב.', 1.8],
    ['o3', 'So |what| what did they look at?', 'אז על מה הם הסתכלו?', 2.4],
    ['g1', 'Our satellite has the same problem, every second of its life. And one answer comes up at once: it has a GPS receiver. So let us |turn| turn the satellite around. The receiver gives exactly the |same| same answer. It says where the satellite is, to a metre and a half. It says |nothing| nothing about where it faces.',
      'ללוויין שלנו יש אותה בעיה, בכל שנייה מחייו. ותשובה אחת עולה מיד: יש לו מקלט GPS. אז בואו נסובב את הלוויין. המקלט נותן בדיוק אותה תשובה. הוא אומר איפה הלוויין, עד 1.5 מטר. הוא לא אומר דבר על הכיוון.', 2.0],
    ['s1', 'So do what you would do in a dark room: look for something, that you know where it is. The brightest thing is the Sun. Its |light| light comes through a slit, and falls on a row of cells. The |place| place where it falls, gives the angle. This is a sun sensor.',
      'אז עושים מה שהייתם עושים בחדר חשוך: מחפשים משהו שיודעים איפה הוא. הדבר הבהיר ביותר הוא השמש. האור שלה נכנס בחריץ, ונופל על שורה של תאים. המקום שבו הוא נופל נותן את הזווית. זה חיישן שמש.', 1.8],
    ['s2', 'Now we know where the Sun is. Is that enough? Turn the satellite around the |line| line to the Sun. The sensor feels nothing. The Sun has not moved. And the camera has swept across the whole |sky| sky.',
      'עכשיו אנחנו יודעים איפה השמש. זה מספיק? סובבו את הלוויין סביב הקו אל השמש. החיישן לא מרגיש דבר. השמש לא זזה. והמצלמה עברה על פני כל השמיים.', 1.7],
    ['s3', 'So add a |second| second direction, down to the centre of the Earth. Now only one attitude fits |both| both. That is the rule: two directions that we know, and they must be different.',
      'אז מוסיפים כיוון שני, אל מרכז כדור הארץ. עכשיו רק מצב אחד מתאים לשניהם. זה הכלל: שני כיוונים ידועים, ושיהיו שונים זה מזה.', 2.0],
    ['c1', 'The best directions of all are the stars. A star camera photographs a piece of the sky, and measures the distances between the bright ones. |shape| This shape is found in only one place in the whole sky. So one picture is enough. Many stars are many directions.',
      'הכיוונים הטובים מכולם הם הכוכבים. מצלמת כוכבים מצלמת קטע של שמיים, ומודדת את המרחקים בין הבהירים. הצורה הזאת נמצאת רק במקום אחד בכל השמיים. לכן די בתמונה אחת. הרבה כוכבים הם הרבה כיוונים.', 1.7],
    ['c2', 'It is fifty times more accurate than the sun sensor. But it is spoiled. When the satellite turns |fast| fast, every star becomes a line, and the faint ones disappear. Then only the |simple| simple sensors still work: a sun sensor, and a magnetometer, which is a compass.',
      'היא מדויקת פי 50 מחיישן השמש. אבל היא מפונקת. כשהלוויין מסתובב מהר, כל כוכב הופך לקו, והחלשים נעלמים. ואז עובדים רק החיישנים הפשוטים: חיישן שמש, ומגנטומטר, שהוא מצפן.', 1.9],
    ['g2', 'And who keeps the direction, between one look and the next? A gyroscope. The first ones were a spinning wheel. The |frame| frame is fixed to the satellite, and turns with it. But the |wheel| wheel keeps its own direction, whatever the frame does.',
      'ומי שומר על הכיוון בין מבט למבט? ג\'ירוסקופ. הראשונים היו גלגל מסתחרר. המסגרת מחוברת ללוויין, ומסתובבת איתו. אבל הגלגל שומר על הכיוון שלו, לא משנה מה המסגרת עושה.', 1.8],
    ['g3', 'So a gyroscope feels how fast we turn, and the computer adds it up, second after second. And that is its weakness. A tiny error, added up, grows and |grows| grows. This is called |drift| drift.',
      'אז ג\'ירוסקופ מרגיש כמה מהר מסתובבים, והמחשב סוכם, שנייה אחרי שנייה. וזאת החולשה שלו. טעות זעירה שסוכמים אותה הולכת וגדלה. לזה קוראים סחיפה.', 1.9],
    ['n1', 'How much is it? Ours drifts by |rate| fifteen hundredths of a degree in an hour. |time| Twenty minutes without a star is a third of an hour. That makes |deg| five hundredths of a degree. And this number you already know: from seven hundred kilometres, it is |six| six hundred and eleven metres.',
      'כמה זה? שלנו נסחף 0.15 מעלות בשעה. 20 דקות בלי כוכב הן שליש שעה. יוצא 0.05 מעלות. ואת המספר הזה אתם כבר מכירים: מגובה 700 ק"מ אלה 611 מטר.', 2.4],
    ['f1', 'So they work together. Every look at the stars |jump| pulls the error back down. And the computer also |learn| learns. It sees by how much the gyroscope was wrong, and corrects it from then on. The same gyroscope, ten times better.',
      'לכן הם עובדים יחד. כל מבט לכוכבים מוריד את הטעות בחזרה. והמחשב גם לומד. הוא רואה בכמה הג\'ירוסקופ טעה, ומתקן אותו מאז והלאה. אותו ג\'ירוסקופ, טוב פי עשרה.', 2.2],
    ['e1', 'Now, back to the ship. With no stars, they took the two things that no piece of metal can hide. In the window, the |earth| Earth: both tips of its crescent, exactly on the line. And in the telescope, the |sun| Sun.',
      'ועכשיו בחזרה לחללית. בלי כוכבים, הם לקחו את שני הדברים ששום שבר לא יכול להסתיר. בחלון, כדור הארץ: שני הקצוות של הסהר שלו בדיוק על הקו. ובטלסקופ, השמש.', 1.6],
    ['e2', 'Fred Haise explained it on the radio. We can align the |yaw| yaw and roll pretty well, but it’s the |pitch| Sun, that has to get us pitch. One direction was not enough. Two were.',
      'פרד הייז הסביר את זה בקשר: את הסבסוב והגלגול אנחנו מצליחים ליישר די טוב, אבל את העלרוד השמש צריכה לתת לנו. כיוון אחד לא הספיק. שניים הספיקו.', 1.8],
    ['e3', 'Fourteen seconds. And a day and a half |home| later, they were home.', '14 שניות. ויום וחצי אחר כך הם היו בבית.', 2.4],
    ['t1', 'Three things to take with you. |one| One known direction is not enough. It takes two, and they must be different.',
      'שלושה דברים לקחת. כיוון ידוע אחד לא מספיק. צריך שניים, ושיהיו שונים זה מזה.', 0.7],
    ['t2', '|two| The stars are the most accurate, and the most spoiled. In a fast turn, only the simple sensors work.',
      'הכוכבים הכי מדויקים, והכי מפונקים. בסיבוב מהיר עובדים רק החיישנים הפשוטים.', 0.7],
    ['t3', '|three| And a gyroscope fills the gaps, but it drifts. The stars correct it.',
      'והג\'ירוסקופ ממלא את החורים, אבל נסחף. הכוכבים מתקנים אותו.', 1.1],
    ['t4', 'Now turn the satellite around the line to the Sun, and see what its sensor feels.',
      'עכשיו סובבו את הלוויין סביב הקו אל השמש, וראו מה החיישן שלו מרגיש.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, R2 = Math.PI / 180;
    /* pieces of the ship around it: bright, slow, tumbling, and just like stars */
    var bits = Array.from({ length: 74 }, function (_, i) { function r(k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); } return { x: r(1), y: r(2), vx: (r(3) - 0.5) * 26, vy: (r(4) - 0.5) * 18, s: 1.6 + 4.2 * Math.pow(r(5), 3), w: 1.2 + 3 * r(6), p: r(7) * 6.28 }; });
    function debris(al, t0) { var x = F.x, t = F.t - t0; bits.forEach(function (b) { var X = b.x * 2000 - 40 + b.vx * t, Y = b.y * 860 - 10 + b.vy * t, f = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(b.w * t + b.p)), 3); F.dot(X, Y, b.s * (0.8 + 0.5 * f), '#fff', { al: al * f, glow: 10 * f }); if (b.s > 4 && f > 0.8) { F.poly([[X - 16 * f, Y], [X + 16 * f, Y]], '#fff', 1.5, { al: al * f * 0.7 }); F.poly([[X, Y - 16 * f], [X, Y + 16 * f]], '#fff', 1.5, { al: al * f * 0.7 }); } }); x.globalAlpha = x.globalAlpha; }
    /* the Earth as a crescent in the sight of the window; off: how far it is from its place, 1 to 0 */
    function earth(X, Y, R, off) {
      F.window([X, Y, R], function () {
        F.fill('#010207'); F.x.save(); F.x.translate(X, Y); F.x.rotate(off * 0.6); F.x.translate(-X + off * R * 0.42, -Y - off * R * 0.34);
        F.scene3(function (c) { var cam = S.orbitCam({ x: (X - R) / 2.5, y: (Y - R) / 2.5, w: 2 * R / 2.5, h: 2 * R / 2.5, yaw: 0, pitch: 0, dist: 9.2, fov: 32, at: [0, 0, 0], shift: [0, 0] }), eye = S.unit(cam.eye); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1.02, S.turn([0, 0, 1], F.t * 0.8 + 40))], sun: S.unit(S.add([0, 0, -0.8], eye, 0.75)), amb: 0.1, shine: 0.3, shadow: 0 }); });
        /* its night side: below the line that joins the two tips, and up to the edge of the crescent */
        var x = F.x, r = R * 0.3895; x.beginPath(); x.arc(X, Y, r + 2, 0, 7); x.clip(); x.shadowColor = '#010207'; x.shadowBlur = 14; x.fillStyle = 'rgba(1,2,7,.985)'; x.beginPath(); x.ellipse(X, Y, r + 1, r * 0.36, 0, Math.PI, 2 * Math.PI); x.lineTo(X + r + 20, Y + r + 20); x.lineTo(X - r - 20, Y + r + 20); x.closePath(); x.fill();
        F.x.restore(); reticle(X, Y, R);
      });
    }
    function reticle(X, Y, R) { var c = 'rgba(255,255,255,.75)', k; F.poly([[X - R, Y], [X + R, Y]], c, 2.5); F.poly([[X, Y - R], [X, Y + R]], c, 2.5); for (k = -4; k <= 4; k++) if (k) { F.poly([[X + k * R / 5, Y - 9], [X + k * R / 5, Y + 9]], c, 2.5); F.poly([[X - 9, Y + k * R / 5], [X + 9, Y + k * R / 5]], c, 2.5); } }
    function sunIn(X, Y, R, off) {
      F.window([X, Y, R], function () {
        F.fill('#010207'); var x = F.x, sx = X - off * R * 0.5, sy = Y - R * 0.45 + off * R * 0.7, g = x.createRadialGradient(sx, sy, 0, sx, sy, R * 0.75); g.addColorStop(0, 'rgba(255,250,235,1)'); g.addColorStop(0.09, 'rgba(255,248,225,1)'); g.addColorStop(0.13, 'rgba(255,222,140,.5)'); g.addColorStop(0.4, 'rgba(255,196,96,.14)'); g.addColorStop(1, 'rgba(255,190,80,0)'); x.fillStyle = g; x.fillRect(X - R, Y - R, 2 * R, 2 * R);
        reticle(X, Y, R); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2.5; x.beginPath(); x.arc(X, Y, R * 0.45, 0, 7); x.stroke();
      });
    }
    var X1 = 1330, X2 = 590, YY = 400, RR = 300;
    function sights() { earth(X1, YY, RR, 1 - F.io('e1.earth-0.2', null, 2.8)); if (F.after('e1.sun-0.6')) { F.x.save(); F.x.globalAlpha *= F.io('e1.sun-0.6', null, 0.7); sunIn(X2, YY, RR, 1 - F.io('e1.sun-0.2', null, 2)); F.x.restore(); } }
    /* a gyroscope in its rings: q turns the frame, the wheel keeps the direction ax */
    function gyro(q, ax, spin) { return window.Parts.gimbal(q, ax, spin); }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.photo('film/apollo13.jpg', { z: [1.02, 1.12], x: [0.6, 0.5], y: [0.5, 0.42], flat: true, dim: 0.06, b: 'o1.nothing' }); F.shade('r', 0.6); F.say(0.9, 'o1.nothing-0.8', ['אפריל 1970', 'אפולו 13'], { y: 430, s: 92, cs: [null, C.ink] }); } },
      { a: 'o1.nothing-0.7', fi: 0.9, draw: function () {
        F.space(); var X = 700, Y = 520, R = 250, u = F.lin('o1.nothing-0.4', 'o2-0.2'), k = 1.12, pts = []; function P(a) { var r = 2 * k * R / (1 + Math.cos(a)); return [X + r * Math.sin(a), Y - r * Math.cos(a)]; } for (var a = -2.0; a <= 1.9; a += 0.03) pts.push(P(a));
        F.scene3(function (c) { var cam = S.orbitCam({ x: (X - 2 * R) / 2.5, y: (Y - 2 * R) / 2.5, w: 4 * R / 2.5, h: 4 * R / 2.5, yaw: 30, pitch: 8, dist: 7.1, fov: 32, at: [0, 0, 0], shift: [0, 0] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], F.t * 1.2))], sun: [0.5, -0.7, 0.4], amb: 0.06, shine: 0.3, shadow: 0 }); });
        F.poly(pts, C.coral, 4, { dash: [16, 14], al: 0.85 }); var p = P(-1.75 + 3.5 * F.eio(u)); F.dot(p[0], p[1], 11, '#fff', { glow: 26 }); F.say('o1.nothing', 'o2-0.2', ['בלי תיקון', 'חולפים וממשיכים'], { y: 430, s: 84, cs: [null, C.coral] });
      } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { F.photo('film/aquarius.jpg', { z: [1.24, 1.3], x: 1, y: 0.4, flat: true, dim: 0.12, b: 'o2.bits' }); F.shade('r', 0.85); F.say('o2.burn-0.1', 'o2.where-0.6', ['14 שניות', 'ביד'], { y: 430, s: 96, cs: [C.sun] }); F.say('o2.where-0.3', 'o2.bits-0.5', ['לאן הם פונים?'], { y: 430, s: 92 }); F.say('o2.where+1.3', 'o2.bits-0.5', ['המחשב כבוי'], { y: 540, s: 60, w: 500, c: C.ink }); } },
      { a: 'o2.bits-0.6', fi: 1, draw: function () { F.photo('ch4/stars', { z: [1.05, 1.1], y: 0.2, dim: 0.42 }); debris(1, F.at('o2.bits-0.6')); F.say('o2.bits+1.2', 'o3-0.2', ['כוכב, או שבר?'], { y: 430, s: 92 }); F.title('o3.what-0.1', 'g1-0.4', 'החידה', ['על מה', 'הם הסתכלו?'], { y: 440, s: 112 }); } },
      /* ---- the wrong idea ---- */
      { a: 'g1-0.4', fi: 0.9, open: [700, 460, 40], draw: function () {
        var u = F.io('g1.turn', null, 5.5); F.clip('ocean', { speed: 0.55, y: 0.05 }); F.sat({ stars: 0, q: S.mul(S.turn([0, 0, 1], u * 210), S.turn([1, 0.3, 0], u * 150)), cam: { yaw: 112, pitch: 18, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.05] }, sun: [0.3, 0.5, -0.8] }); F.shade('r', 0.6);
        F.say('g1.turn-1.4', 's1-0.2', ['איפה הוא?'], { y: 330, s: 62, w: 500, c: C.ink }); F.say('g1.turn-1.1', 's1-0.2', ['ידוע עד 1.5 מטר'], { y: 420, s: 76, c: C.mint }); F.say('g1.nothing-0.5', 's1-0.2', ['לאן הוא פונה?'], { y: 570, s: 62, w: 500, c: C.ink }); F.say('g1.nothing-0.1', 's1-0.2', ['ה-GPS לא יודע'], { y: 660, s: 76, c: C.coral });
      } },
      /* ---- one direction ---- */
      { a: 's1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t3-slit', { st: [['s1-0.4', { a: 0, h: 5 }], ['s1.light-0.4', { a: 0 }], ['s1.light+2.2', { a: -30 }], ['s1.place-0.2', { a: -30 }], ['s1.place+2.4', { a: 34 }], ['s1.end+0.6', { a: 20 }]] }); } },
      { a: 's2-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t3-one', { st: function (t) { var u = 400 * F.eio((t - F.at('s2.line-0.3')) / (F.at('s2.end+0.2') - F.at('s2.line-0.3'))); return { a: ((u + 180) % 360) - 180, two: false }; } }); } },
      { a: 's3-0.4', fi: 0.7, draw: function () { F.space(); F.sim('t3-one', { k: 'b', st: [['s3-0.4', { a: 40, two: false }], ['s3.second', { a: 40, two: true }], ['s3.second+0.9', { a: 40 }], ['s3.both+0.3', { a: 0 }]] }); } },
      /* ---- the stars ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-stars', { st: [['c1-0.4', { v: 40, w: 0, mark: false }], ['c1+1', { v: 40 }], ['c1.shape-0.5', { v: 84 }], ['c1.shape', { mark: true }]] }); } },
      { a: 'c2-0.4', fi: 0.6, draw: function () { F.space(); F.sim('t3-stars', { k: 'b', st: [['c2-0.4', { v: 84, w: 0, mark: true }], ['c2.fast-0.3', { w: 0 }], ['c2.fast+3', { w: 4 }]] }); } },
      { a: 'c2.simple-0.4', fi: 0.7, draw: function () { F.space(); F.sim('t3-ruler', { st: [['c2.simple-0.4', { p: 'sun', w: 'spin' }], ['c2.simple+2.4', { p: 'mag' }]] }); } },
      /* ---- between one look and the next ---- */
      { a: 'g2-0.4', fi: 0.9, open: [700, 460, 40], draw: function () {
        var a0 = F.at('g2.frame-0.2'), t = Math.max(0, F.t - a0), k = 1 - Math.exp(-t * 0.8), q = S.mul(S.turn([0, 0, 1], 28 * t * k), S.turn([0, 1, 0], 34 * Math.sin(t * 0.9) * k)), ax = S.unit([0.3, -0.24, -0.92]); F.space();
        F.sat({ sat: null, items: gyro(q, ax, F.t * 900), cam: { yaw: 58, pitch: 20, dist: 6.8, fov: 32, at: [0, 0, 0], shift: [-0.16, 0.02] }, sun: [0.6, 0.35, -0.55], amb: 0.28, over: function (c, cam) { S.arrow(c, cam, S.scale(ax, 0.8), S.scale(ax, 1.75), C.mint, 3); var p = cam.at(S.scale(ax, 1.75)); if (p) S.tag(c, 'הכיוון של הגלגל', p[0], p[1] - 15, C.mint); } });
        F.term('g2+1.8', 'g3-0.2', 'ג\'ירוסקופ', ['שומר על הכיוון', 'בין מבט למבט.'], { y: 420, s: 100 });
      } },
      { a: 'g3-0.4', fi: 0.8, draw: function () {
        var d = 26 * F.lin('g3.grows-3.2', 'n1'), tr = S.turn([1, 0, 0], d), gh = S.move(S.sat({}), [0, 0, 0], tr).map(function (i) { return Object.assign({}, i, { c: '#ffc15a', a: 0.2 * F.io('g3.grows-3.2', null, 0.8), k: 0, metal: 0, r: 0.6, noShadow: true }); }); F.space();
        F.sat({ cam: { yaw: 14, pitch: 6, dist: 11, fov: 32, at: [0, 0, 1.1], shift: [-0.17, -0.02] }, items: gh, sun: [0.7, 0.35, -0.6], over: function (c, cam) { var b = [0, 0, 3.0], g = S.apply(tr, b), p = cam.at(b), q = cam.at(g), k = p && q && q[0] < p[0] ? 1 : -1; S.arrow(c, cam, [0, 0, 1.05], b, C.mint, 3.5); if (p) S.tag(c, 'לאן הוא באמת מביט', p[0] + 62 * k, p[1] - 4, C.mint); if (d > 2) { S.arrow(c, cam, S.apply(tr, [0, 0, 1.05]), g, C.sun, 3.5); if (q) S.tag(c, 'לאן הוא חושב', q[0] - 48 * k, q[1] - 4, C.sun); } } });
        F.term('g3.drift-0.2', 'n1-0.2', 'סחיפה', ['טעות זעירה בקצב', 'שהולכת ונערמת.'], { y: 420, s: 104 });
      } },
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('ch4/gyros', { z: [1.05, 1.13], dim: 0.68 }); F.sum('f1-0.3', [['n1.rate', 'סחיפה בשעה', '0.15', 'מעלות'], ['n1.time', 'כפול 20 דקות', '1/3', 'שעה'], ['n1.deg', 'הטעות בכיוון', '0.05', 'מעלות'], ['n1.six-0.2', 'על הקרקע', '611', 'מטר']], { y: 270, step: 145, wide: 1060 }); } },
      { a: 'f1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t3-fuse', { st: [['f1-0.4', { g: 60, d: 0.15, learn: false }], ['f1.jump-0.3', { g: 60 }], ['f1.jump+1.4', { g: 20 }], ['f1.learn+0.6', { learn: true }]] }); } },
      /* ---- the event, understood ---- */
      { a: 'e1-0.5', fi: 1, draw: function () { F.photo('film/aquarius.jpg', { z: [1.02, 1.08], x: 0.9, y: 0.42, flat: true, dim: 0.1 }); } },
      { a: 'e1.earth-1.2', fi: 0.9, open: [X1, YY, 40], draw: function () {
        F.space(); sights(); F.text('בחלון: כדור הארץ', X1, 780, { s: 54, w: 700, a: 'center', al: F.io('e1.earth-0.3', 'e2.yaw-0.3', 0.6) }); F.text('בטלסקופ: השמש', X2, 780, { s: 54, w: 700, a: 'center', al: F.io('e1.sun-0.3', 'e2.yaw-0.3', 0.6) });
        F.text('סבסוב וגלגול', X1, 780, { s: 62, w: 700, a: 'center', c: C.mint, al: F.io('e2.yaw', 'e3-0.2', 0.6) }); F.text('עלרוד', X2, 780, { s: 62, w: 700, a: 'center', c: C.sun, al: F.io('e2.pitch', 'e3-0.2', 0.6) });
      } },
      { a: 'e3-0.4', fi: 0.5, draw: function () { F.photo('film/aquarius.jpg', { z: [1.1, 1.2], x: 0.9, y: 0.42, flat: true, dim: 0.35, b: 'e3.home' }); F.shade('r', 0.4); var n = Math.max(1, Math.min(14, Math.ceil(14 * (F.t - F.at('e3')) / 1.7))); F.num(-1, 'e3.home-0.4', String(n), 'שניות', { y: 520 }); } },
      { a: 'e3.home-0.5', fi: 0.8, draw: function () { F.photo('film/parachutes.jpg', { z: [1.12, 1.2], x: 0.45, y: 0.72, flat: true, b: 'e3.home+1.4' }); } },
      { a: 'e3.home+0.9', fi: 1, draw: function () { F.photo('film/splash.jpg', { z: [1.02, 1.08], x: 0.4, y: 0.8, flat: true }); F.shade('r', 0.35); F.say('e3.home+1.3', 't1-0.3', ['בבית'], { y: 430, s: 120 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch4/stars', { z: [1.05, 1.12], y: 0.2, dim: 0.5 }); F.take('t4-0.2', [['t1.one', 'כיוון אחד לא מספיק', 'צריך שניים, ושיהיו שונים זה מזה.'], ['t2.two', 'הכוכבים: הכי מדויק, והכי מפונק', 'בסיבוב מהיר עובדים רק החיישנים הפשוטים.'], ['t3.three', 'ג\'ירוסקופ ממלא את החורים, ונסחף', 'הכוכבים מתקנים אותו.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { var u = Math.max(0, F.t - F.at('t4')), sd = S.unit([0.45, 0.4, -0.8]); F.space(); F.sat({ q: S.turn(sd, u * 26), cam: { yaw: 100, pitch: 34, dist: 8.8, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.02] }, sun: sd, over: function (c, cam) { S.arrow(c, cam, S.scale(sd, 1.0), S.scale(sd, 2.1), '#ffd27a', 3); var p = cam.at(S.scale(sd, 2.1)); if (p) S.tag(c, 'אל השמש', p[0], p[1] - 14, '#ffd27a'); } }); F.say('t4', 999, ['סובבו אותו', 'סביב השמש'], { y: 440, s: 96 }); } }
    ];
  }
});
