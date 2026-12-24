/* Chapter 4, topic 6: SOHO, 1998. Nothing on board was broken, and still the satellite was lost for six weeks: the loop believed a sensor that was switched off. */
FILM({
  name: 'הלוויין התקין שהלך לאיבוד',
  about: 'בלילה אחד ביוני 1998 נעלם האות של המצפה SOHO, ואף חלק בו לא התקלקל. בדרך לתשובה: איך לולאת בקרה מודדת ומתקנת עשר פעמים בשנייה, למה בלי ריסון היא מתנדנדת בלי סוף, איך עוצרים לוויין שמתהפך, ולמה בתקלה פונים קודם אל השמש.',
  sources: ['NASA/ESA: SOHO Mission Interruption Joint Investigation Board, Final Report, 1998', 'ESA Bulletin 97: SOHO\'s Recovery, an Unprecedented Success Story, 1999', 'NASA Goddard: SOHO at 20 (m12052), PIA18170, PIA03149'],
  rate: '-7%',
  clips: {
    corona: { url: 'https://images-assets.nasa.gov/video/GSFC_20151201_SOHO_m12052_20th/GSFC_20151201_SOHO_m12052_20th~orig.mp4', a: 27.6, d: 16, credit: 'ESA/NASA, SOHO' },
    green: { url: 'https://images-assets.nasa.gov/video/GSFC_20151201_SOHO_m12052_20th/GSFC_20151201_SOHO_m12052_20th~orig.mp4', a: 64.1, d: 2.8, credit: 'ESA/NASA, SOHO' }
  },
  music: [[0, 'wonder'], ['o1.gone-0.3', 'dark'], ['o2.how-0.6', 'title'], ['l1-0.4', 'walk'], ['l3-0.4', 'float'], ['n1-0.4', 'walk'], ['m1-0.4', 'tense'], ['m1.sun-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.4', 'tense'], ['e3-0.4', 'wonder'], ['e4-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['radio', 'o1.two', 'o1.gone'], ['thud', 'o1.gone'], ['thud', 'o2.how+0.3'], ['tick', 'l1.measure'], ['tick', 'l1.compare'], ['tick', 'l1.turn'], ['tick', 'l1.term'], ['whoosh', 'l2.past-0.3', 1.6], ['thud', 'l2.brakes'], ['tick', 'l3.stops'], ['tick', 'l3.term'], ['thud', 'n1.all'],
    ['whoosh', 'm1.tumble-0.3', 2.2], ['tick', 'm1.mag'], ['tick', 'm1.sun'], ['tick', 'm1.stars'], ['tick', 'm1.safe'], ['hiss', 'e1.fired', 'e1.fired+1.8'], ['whoosh', 'e1.spin-0.2', 2], ['tick', 'e2.first'], ['tick', 'e2.second'], ['thud', 'e2.wrong+0.2'], ['thud', 'e3.froze'], ['radio', 'e3.weeks+0.3', 'e3.weeks+2.4'], ['tick', 'e4.bat'], ['tick', 'e4.fuel'], ['tick', 'e4.last'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'This is our Sun, filmed by a telescope that |away| never looks away from it. SOHO stands a million and a half |km| kilometres from us, and for |two| two years it works perfectly. Then, on one night in June, nineteen ninety-eight, its signal is |gone| gone.',
      'זאת השמש שלנו, דרך טלסקופ שלא מוריד ממנה את המבט. SOHO עומד במרחק של מיליון וחצי ק"מ מאיתנו, ובמשך שנתיים הוא עובד מצוין. ואז, בלילה אחד ביוני 1998, האות שלו נעלם.', 2.0],
    ['o2', 'The investigators look for the part that |broke| broke, and they do not find one. Every wheel, every sensor and every computer did |did| exactly what it was told. So |how| how does a healthy satellite get lost?',
      'החוקרים מחפשים את החלק שהתקלקל, ולא מוצאים. כל גלגל, כל חיישן וכל מחשב עשו בדיוק מה שנאמר להם. אז איך לוויין תקין הולך לאיבוד?', 2.6],
    ['l1', 'The answer is hidden in a small circle, and our own satellite has it too. A sensor |measure| measures where the camera is pointing. The computer |compare| compares it with the place where it should point. And the wheels |turn| turn the satellite a little. Then it starts again, ten times every second, and nobody on the ground takes part. This is a |term| control loop.',
      'התשובה מסתתרת במעגל קטן, שיש גם בלוויין שלנו. חיישן מודד לאן המצלמה פונה. המחשב משווה את זה למקום שאליו היא צריכה לפנות. והגלגלים מסובבים את הלוויין קצת. ואז מתחילים מחדש, עשר פעמים בשנייה, ואף אחד בקרקע לא משתתף. זו לולאת בקרה.', 2.1],
    ['l2', 'The first idea is simple: the bigger the |bigger| error, the harder the wheels push. Watch what happens. The camera comes back to the target, and |past| flies right past it. At the target the error is zero, so nobody pushes. But nobody |brakes| brakes either. So it swings from side to side, for ever.',
      'הרעיון הראשון פשוט: ככל שהטעות גדולה יותר, הגלגלים דוחפים חזק יותר. תראו מה קורה. המצלמה חוזרת אל המטרה, ועוברת אותה. במטרה הטעות היא אפס, ולכן אף אחד לא דוחף. אבל גם אף אחד לא בולם. אז היא מתנדנדת מצד לצד, בלי סוף.', 1.9],
    ['l3', 'What is missing is a brake. So the computer adds a second push, |against| against the turning itself. The faster you turn, the more it holds you back. Now the camera arrives, |stops| and stays. This is called |term| damping. It is the arm that closes a heavy door without a bang.',
      'מה שחסר הוא בלם. לכן המחשב מוסיף דחיפה שנייה, נגד הסיבוב עצמו. ככל שמסתובבים מהר יותר, היא מחזיקה חזק יותר. עכשיו המצלמה מגיעה, ונשארת. לזה קוראים ריסון. כמו הזרוע שסוגרת דלת כבדה בלי טריקה.', 2.0],
    ['n1', 'We can even calculate how long it takes. Our satellite resists turning with a hundred and twenty units. The loop |resp| answers with one point one five. |div| Divide them, and you get a hundred and four. The square |root| root is about ten. Times six point two eight, and it is |all| sixty-four seconds. So after every turn, we wait about a minute, and only then take the picture.',
      'אפשר גם לחשב כמה זמן זה לוקח. הלוויין שלנו מתנגד לסיבוב ב-120 יחידות. הלולאה עונה לו ב-1.15. מחלקים, ומקבלים 104. השורש הוא בערך 10. כפול 6.28, ואלה 64 שניות. לכן אחרי כל סיבוב מחכים בערך דקה, ורק אז מצלמים.', 2.3],
    ['m1', 'But a loop has to see something. When a satellite leaves the rocket, it |tumble| tumbles. The stars are smeared, and it does not know where the Sun is. So it begins with the simplest things it has: a |mag| magnetometer, and three magnetic rods. In almost four hours, they stop it. Then it looks for the |sun| Sun. And only when it has power, it turns on the |stars| star cameras. When something goes wrong, it goes back down the same steps, and waits, facing the Sun. This is |safe| safe mode.',
      'אבל לולאה חייבת לראות משהו. כשלוויין נפרד מהמשגר הוא מתהפך. הכוכבים נמרחים, והוא לא יודע איפה השמש. לכן הוא מתחיל בדברים הפשוטים ביותר שיש לו: מגנטומטר ושלושה מוטות מגנטיים. תוך כמעט ארבע שעות הם עוצרים אותו. אחר כך הוא מחפש את השמש. ורק כשיש לו חשמל, הוא מדליק את מצלמות הכוכבים. וכשמשהו משתבש, הוא יורד חזרה באותן מדרגות ומחכה, עם הפנים לשמש. זה מצב בטוח.', 2.3],
    ['e1', 'Now, back to that night. SOHO was on its way out of safe mode. To hold still, its loop listened to one small sensor, a |gyro| gyroscope. But that gyroscope had been switched |off| off, to make it last longer, and nobody noticed. Even switched off, it gave a small |number| number, as if SOHO was turning. The loop believed it, and |fired| fired the thrusters, to stop a turn that did not exist. And so, SOHO really began to |spin| spin.',
      'עכשיו נחזור ללילה ההוא. SOHO היה בדרך החוצה ממצב בטוח. כדי לא לזוז, הלולאה שלו הקשיבה לחיישן קטן אחד, ג\'ירוסקופ. אבל את הג\'ירוסקופ הזה כיבו, כדי שיחזיק יותר שנים, ואף אחד לא שם לב. גם כבוי, הוא נתן מספר קטן, כאילו SOHO מסתובב. הלולאה האמינה לו, והפעילה נחירים כדי לעצור סיבוב שלא קיים. וכך SOHO באמת התחיל להסתובב.', 2.0],
    ['e2', 'For the |first| first gyroscope, everything was fine. But there was a |second| second one, and it said: we are turning, faster and faster. The two did not agree, and on the ground, people had to decide which one to believe. They switched off the |wrong| second one. The one that told the truth.',
      'מבחינת הג\'ירוסקופ הראשון הכול היה בסדר. אבל היה גם שני, והוא אמר: אנחנו מסתובבים, מהר יותר ויותר. השניים לא הסכימו, ובקרקע היו צריכים להחליט למי להאמין. הם כיבו את השני. את זה שאמר אמת.', 2.4],
    ['e3', 'The solar panels turned their |edge| edge to the Sun. No light, no power, and the fuel |froze| froze in its tank. But a spinning body keeps its direction, and SOHO travels around the Sun together with us. So, week after week, a little more |light| light fell on the panels. And after almost six |weeks| weeks, there was a signal.',
      'הלוחות הפנו אל השמש את הצד הדק שלהם. אין אור, אין חשמל, והדלק קפא במכל. אבל גוף שמסתובב שומר על הכיוון שלו, ו-SOHO מקיף את השמש יחד איתנו. לכן, משבוע לשבוע, קצת יותר אור נפל על הלוחות. ואחרי כמעט שישה שבועות נקלט אות.', 2.2],
    ['e4', 'They did not hurry. First, the |bat| battery. Then the fuel: eleven days to |fuel| melt it. And only |last| then, they turned SOHO back to the Sun. One year later, it sent home this |picture| picture. And it went on working for more than twenty-five years.',
      'הם לא מיהרו. קודם הסוללה. אחר כך הדלק: אחד עשר ימים כדי להפשיר אותו. ורק אז סובבו את SOHO בחזרה אל השמש. שנה אחר כך הוא שלח הביתה את התמונה הזאת. והוא המשיך לעבוד יותר מ-25 שנה.', 2.6],
    ['t1', 'Three things to take with you. |one| A loop measures, corrects, and measures again. Without damping, it swings for ever.',
      'שלושה דברים לקחת. לולאה מודדת, מתקנת ומודדת שוב. בלי ריסון היא מתנדנדת בלי סוף.', 0.8],
    ['t2', '|two| It knows only what its sensor tells it. So always ask another one, of a different kind.',
      'היא יודעת רק מה שהחיישן אומר לה. לכן תמיד שואלים עוד אחד, מסוג אחר.', 0.8],
    ['t3', '|three| And when something goes wrong: first the Sun, and then everything else.',
      'וכשמשהו משתבש: קודם השמש, ואחר כך כל השאר.', 1.2],
    ['t4', 'Now the loop is in your hands. Add damping, until the swing disappears.',
      'עכשיו הלולאה בידיים שלכם. הוסיפו ריסון, עד שהתנודה נעלמת.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, GLASS = { open: 1, dim: 1 }, Y = '#ffd36b', B = '#7fd0ff';
    /* SOHO with the Sun far in front of it (toward +x). roll: degrees around the line to the Sun; tip: degrees away from it */
    function soho(roll, tip, o) {
      o = o || {}; var q = S.mul(S.turn([0, 0, 1], tip || 0), S.turn([1, 0, 0], roll));
      F.sat({ sat: null, items: S.move(P.soho(o.fire), [0, 0, 0], q), sun: [1, 0.15, -0.12], sunDisc: [1, 0, 0], sunR: 26, amb: 0.3, shine: 0.6, cam: Object.assign({ yaw: 193, pitch: 11, dist: 12.6, fov: 34, at: [0, 0, 0], shift: [-0.18, 0.04] }, o.cam) });
    }
    /* the roll of that night, in degrees: slow at first, faster and faster (t: seconds of the film since the thrusters fired) */
    function rolled(t) { return t <= 0 ? 0 : 3.2 * t * t; }
    /* the way of SOHO around the Sun, seen from above: its panels are a line that keeps its direction. d: days since that night */
    function year(d, o) {
      var c = F.x, X = 640, Y0 = 470, R = 330, a0 = -20, a = a0 - d * 360 / 365, r = a * Math.PI / 180, r0 = a0 * Math.PI / 180, px = X + R * Math.cos(r), py = Y0 + R * Math.sin(r), dir = [Math.cos(r0), Math.sin(r0)], lit = Math.abs(Math.sin(r - r0)), g = c.createRadialGradient(X, Y0, 20, X, Y0, 190), k, pts = [];
      g.addColorStop(0, 'rgba(255,236,180,1)'); g.addColorStop(0.24, 'rgba(255,200,90,.75)'); g.addColorStop(1, 'rgba(255,170,60,0)'); c.save(); c.fillStyle = g; c.beginPath(); c.arc(X, Y0, 190, 0, 7); c.fill(); c.restore(); F.dot(X, Y0, 46, '#fff4d6');
      for (k = 0; k <= 120; k++) pts.push([X + R * Math.cos(k * Math.PI / 60), Y0 + R * Math.sin(k * Math.PI / 60)]); F.poly(pts, 'rgba(160,195,240,.28)', 3, { dash: [10, 12] });
      pts = []; for (k = 0; k <= 40; k++) { var q = (a0 - d * 360 / 365 * k / 40) * Math.PI / 180; pts.push([X + R * Math.cos(q), Y0 + R * Math.sin(q)]); } if (d > 0.5) F.poly(pts, C.ice, 5);
      /* the light that reaches the panels */
      [-1, 0, 1].forEach(function (i) { var tx = px + dir[0] * 74 * i, ty = py + dir[1] * 74 * i, m = Math.hypot(tx - X, ty - Y0), ux = (tx - X) / m, uy = (ty - Y0) / m; if (lit > 0.06 || i === -1) F.poly([[X + ux * 84, Y0 + uy * 84], [tx - ux * 12, ty - uy * 12]], 'rgba(255,214,120,' + (0.25 + 0.5 * lit) + ')', 4); });
      F.poly([[px - dir[0] * 96, py - dir[1] * 96], [px + dir[0] * 96, py + dir[1] * 96]], 'rgb(' + [[96, 255], [114, 211], [152, 107]].map(function (v) { return Math.round(v[0] + (v[1] - v[0]) * lit); }).join(',') + ')', 13, { glow: 26 * lit }); c.save(); c.translate(px, py); c.rotate(r0); c.fillStyle = '#d7dee9'; c.fillRect(-22, -22, 44, 44); c.restore();
      if (o && o.ring != null && o.ring >= 0) for (k = 0; k < 3; k++) { var u = o.ring - k * 0.4; if (u > 0 && u < 1.8) { c.save(); c.globalAlpha *= 1 - u / 1.8; c.lineWidth = 6; c.strokeStyle = C.mint; c.beginPath(); c.arc(px, py, 50 + 150 * u, 0, 7); c.stroke(); c.restore(); } }
      return { x: px, y: py, lit: lit };
    }
    /* the signal of a satellite: a wave that dies at the moment b */
    function signal(b, y) { var t = F.t - F.at(b), on = t < 0 ? 1 : Math.max(0, 1 - t / 0.25), pts = [], k; for (k = 0; k <= 160; k++) { var X = 1140 + k * 4.2; pts.push([X, y - on * 46 * Math.sin(k * 0.42 - F.t * 9) * (0.6 + 0.4 * Math.sin(k * 0.11 + F.t * 2.3))]); } F.poly(pts, t < 0 ? C.mint : C.coral, 6, { glow: 14 }); }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.clip('green', { from: 0, speed: 0.52, z: 1.06 }); F.shade('r', 0.3); F.say(1.2, 'o1.away+0.9', ['השמש שלנו'], { y: 200, s: 92 }); } },
      { a: 'o1.away+1.1', fi: 0.9, draw: function () { F.photo('film/soho.jpg', { z: [1.0, 1.05], x: 0.1, y: [0.4, 0.46], flat: true, b: 'o1.two' }); F.say('o1.away+1.4', 'o1.km-0.3', ['SOHO'], { y: 330, s: 150 }); F.num('o1.km-0.2', 'o1.two-0.5', '1.5', 'מיליון ק"מ מכדור הארץ', { y: 560, s: 230 }); } },
      { a: 'o1.two-0.4', fi: 0.9, draw: function () { F.clip('corona', { from: 0, speed: 1.7, z: 1.02 }); F.shade('r', 0.45); F.say('o1.two', 'o1.gone-2.2', ['שנתיים', 'של עבודה מצוינת'], { y: 460, s: 84 }); } },
      { a: 'o1.gone-2.6', fi: 0.9, draw: function () { var g = F.io('o1.gone', null, 0.3); F.photo('film/soho.jpg', { z: [1.05, 1.1], x: 0.1, y: 0.46, flat: true, dim: 0.2 + 0.5 * g }); signal('o1.gone', 560); F.say('o1.gone-2', 'o2-0.2', ['25 ביוני 1998'], { y: 370, s: 84, cs: [g > 0.5 ? C.coral : C.ink] }); F.say('o1.gone+0.2', 'o2-0.2', ['אין אות'], { y: 730, s: 64, cs: [C.coral] }); } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { F.photo('film/soho.jpg', { z: [1.1, 1.15], x: 0.1, y: 0.46, flat: true, dim: 0.5 }); F.shade('r', 0.4); F.take('o2.how-0.5', [['o2.broke+0.9', 'הגלגלים תקינים'], ['o2.broke+1.8', 'החיישנים תקינים'], ['o2.did-0.4', 'המחשב תקין']], { y: 330, step: 145 }); F.title('o2.how-0.1', 'l1-0.4', 'החידה', ['איך לוויין תקין', 'הולך לאיבוד?'], { y: 440, s: 116 }); } },
      /* ---- the loop ---- */
      { a: 'l1-0.4', fi: 0.9, open: [700, 460, 40], draw: function () {
        var t = F.t, T2 = F.at('l1.turn+2'), fast = t > T2, ph = fast ? Math.floor((t - T2) * 4.2) % 3 : -1, m = fast ? ph === 0 : t > F.at('l1.measure-0.2') && t < F.at('l1.compare-0.3'), k = fast ? ph === 1 : t > F.at('l1.compare-0.2') && t < F.at('l1.turn-0.3'), w = fast ? ph === 2 : t > F.at('l1.turn-0.2'), g = {}, turn = F.io('l1.turn', null, 1.6), a = 9 * (1 - turn);
        if (m) g.star1 = g.star2 = g.gyro = B; if (k) g.computer = '#ffffff'; if (w) g.w1 = g.w2 = g.w3 = g.w4 = Y; F.space();
        F.sat({ sat: Object.assign({}, GLASS, { spin: [0, 1, 2, 3].map(function () { return -420 * t; }), glow: g }), q: S.turn([0, 0, 1], a), cam: { yaw: 128 + (t - F.at('l1')) * 1.3, pitch: 32, dist: 6.9, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.04] } });
        F.take('l1.term-0.3', [['l1.measure-0.1', 'מודדים', 'חיישנים: לאן המצלמה פונה עכשיו?'], ['l1.compare-0.1', 'משווים', 'המחשב: כמה זה רחוק מהכיוון הנכון?'], ['l1.turn-0.1', 'מתקנים', 'הגלגלים: סיבוב קטן, ושוב מההתחלה.']], { y: 270, step: 200 }); F.term('l1.term-0.1', 'l2-0.3', 'לולאת בקרה', ['מודדים, משווים ומתקנים', '10 פעמים בשנייה.'], { y: 420, s: 100 });
      } },
      { a: 'l2-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t6-loop', { st: function (t) { return { p: 20, d: 0, t: F.clamp((F.t - F.at('l2.past') + 2.6) * 6.4, 0, 120) }; }, a: 'l2-0.4' }); } },
      { a: 'l3-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t6-loop', { k: 'd', st: function (t) { return { p: 20, d: 290, t: F.clamp((F.t - F.at('l3.stops') + 5.4) * 8, 0, 120) }; }, a: 'l3-0.4' }); } },
      { a: 'l3.term-0.5', fi: 0.8, draw: function () {
        var t = F.t - F.at('l3.term+1.2'), a = 78 * (t <= 0 ? 1 : (1 + 1.5 * t) * Math.exp(-1.5 * t)), c, X = 420, Y0 = 170, H0 = 660, W0 = 430, u = Math.cos(a * Math.PI / 180), v = Math.sin(a * Math.PI / 180); F.space(); c = F.x;
        /* a heavy door on its hinge, with the arm that brakes it */
        c.save(); c.fillStyle = 'rgba(150,180,225,.10)'; c.fillRect(X - 26, Y0 - 26, W0 + 52, H0 + 26); c.lineWidth = 10; c.strokeStyle = '#8ea3c2'; c.strokeRect(X - 14, Y0 - 14, W0 + 28, H0 + 14); c.fillStyle = 'rgba(4,8,18,.9)'; c.fillRect(X, Y0, W0, H0);
        var ex = X + W0 * u, dy = 74 * v; c.beginPath(); c.moveTo(X, Y0); c.lineTo(ex, Y0 + dy * -0.4); c.lineTo(ex, Y0 + H0 + dy); c.lineTo(X, Y0 + H0); c.closePath(); var g2 = c.createLinearGradient(X, 0, ex, 0); g2.addColorStop(0, '#39527c'); g2.addColorStop(1, '#5b7cb4'); c.fillStyle = g2; c.fill(); c.lineWidth = 3; c.strokeStyle = '#9db9e6'; c.stroke(); c.restore();
        F.dot(X + (W0 - 52) * u, Y0 + H0 * 0.52 + dy * 0.3, 14, '#ffd36b'); var ax = X + W0 * 0.5 * u, ay = Y0 + 46 - dy * 0.18, bx = X + W0 * 0.62, by = Y0 - 6, mx = (ax + bx) / 2 + 60 * v + 24, my = (ay + by) / 2 - 58 * v - 26; F.poly([[ax, ay], [mx, my], [bx, by]], C.sun, 12); [[ax, ay], [mx, my], [bx, by]].forEach(function (p) { F.dot(p[0], p[1], 11, '#fff'); });
        F.term('l3.term-0.1', 'n1-0.3', 'ריסון', ['דחיפה נגד הסיבוב:', 'מהר יותר, חזק יותר.'], { y: 430, s: 120 });
      } },
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('ground/fields-12km', { z: [1.05, 1.16], flat: true, dim: 0.66 }); F.sum('m1-0.3', [['n1+2.6', 'ההתנגדות של הלוויין לסיבוב', '120', 'ק"ג·מ²'], ['n1.resp', 'התגובה, לכל רדיאן של טעות', '1.15', 'נ·מ'], ['n1.div', '120 חלקי 1.15', '104', ''], ['n1.root', 'השורש של 104', '10.2', ''], ['n1.all-0.6', 'כפול 6.28', '64', 'שניות']], { y: 215, step: 132, wide: 1200 }); } },
      /* ---- what the loop sees ---- */
      { a: 'm1-0.4', fi: 0.9, draw: function () {
        var t = F.t - F.at('m1'), sm = F.io('m1.tumble-0.4', null, 1.2), a = 14 * t + 26 * Math.max(0, F.t - F.at('m1.tumble-0.4')), ax = S.unit([0.75, 0.35, 0.56]), i; F.space();
        /* the stars in its cameras: dots that become lines */
        F.window([1420, 400, 250], function () { var c = F.x, j, sd = 7; function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } F.fill('#050a18'); for (j = 0; j < 46; j++) { var X = 1150 + 540 * rnd(), Y1 = 130 + 540 * rnd(), l = sm * (120 + 60 * rnd()), s = 1.6 + 2.4 * rnd(); X += (F.t * 60 * sm) % 40; F.poly([[X - l, Y1 + l * 0.5], [X + l, Y1 - l * 0.5]], 'rgba(235,243,255,' + (1 - 0.55 * sm) + ')', s * 1.8); if (l < 6) F.dot(X, Y1, s * 1.4, '#fff'); } });
        F.sat({ sat: { wing: 0 }, stars: 0.001, q: S.turn(ax, a), cam: { yaw: 40, pitch: 18, dist: 8.2, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.02] } }); F.say('m1.tumble+0.3', 'm1.mag-0.9', ['מה שהמצלמות שלו רואות'], { y: 730, s: 50, w: 600 });
      } },
      { a: 'm1.mag-0.8', fi: 0.8, draw: function () { F.space(); F.sim('t6-tumble', { st: function (t) { return { w: 5, who: 'mag', u: F.clamp((F.t - F.at('m1.mag+1')) / (F.at('m1.sun-0.9') - F.at('m1.mag+1')), 0.02, 0.84) }; }, a: 'm1.mag-0.8' }); } },
      { a: 'm1.sun-0.6', fi: 0.8, draw: function () { F.space(); F.sim('t6-modes', { st: [['m1.sun-0.6', { m: 'sun' }], ['m1.stars-0.3', { m: 'norm' }], ['m1.stars+2.9', { m: 'safe' }]], a: 'm1.sun-0.6' }); } },
      /* ---- the event, understood ---- */
      { a: 'e1-0.4', fi: 1, open: [700, 460, 40], draw: function () {
        var t = F.t, f = F.at('e1.fired'), hiss = t > f && t < f + 1.9 ? 0.85 + 0.15 * Math.sin(t * 43) : 0; F.space();
        soho(rolled(t - f - 0.2), 0, { fire: hiss });
        F.say('e1+0.6', 'e1.gyro-0.6', ['25 ביוני 1998,', 'לפנות בוקר'], { y: 440, s: 80, cs: [C.sun] }); F.say('e1.gyro-0.1', 'e1.off-0.7', ['חיישן אחד', 'אומר אם מסתובבים'], { y: 440, s: 76 }); F.say('e1.off-0.2', 'e1.number-1', ['והוא כבוי'], { y: 460, s: 100, cs: [C.coral] }); F.say('e1.number-0.5', 'e1.fired-0.9', ['"אנחנו', 'מסתובבים קצת"'], { y: 440, s: 84 }); F.say('e1.fired-0.3', 'e1.spin-0.7', ['מתקנים סיבוב', 'שלא קיים'], { y: 440, s: 84, cs: [C.sun] }); F.say('e1.spin-0.3', 'e2-0.4', ['ועכשיו', 'הוא באמת מסתובב'], { y: 440, s: 76, cs: [null, C.coral] });
      } },
      { a: 'e2-0.4', fi: 0.5, draw: function () {
        var t = F.t, f = F.at('e1.fired'), t2 = F.at('e2'), r = rolled(t2 - f - 0.2) + 6.4 * (t2 - f - 0.2) * (t - t2) + 1.6 * (t - t2) * (t - t2), off = F.io('e2.wrong-0.3', null, 0.4); F.space(); soho(r, 12 * F.io('e2.second', null, 9), {});
        F.take('e3-0.3', [['e2.first-0.1', 'הג\'ירוסקופ הכבוי', '"הכול בסדר."'], ['e2.second-0.1', 'הג\'ירוסקופ השני', '"אנחנו מסתובבים, ומהר."']], { y: 330, step: 220 }); if (off > 0) { F.poly([[1790, 536], [1790 - 480 * off, 536]], C.coral, 9, { al: off }); F.say('e2.wrong', 'e3-0.3', ['כיבו את מי שאמר אמת'], { y: 770, s: 60, cs: [C.coral] }); }
      } },
      { a: 'e3-0.4', fi: 0.9, draw: function () {
        var d = 39 * F.lin('e3.light-1.6', 'e3.weeks+0.2'), q; F.space(); q = year(d, { ring: F.t - F.at('e3.weeks+0.3') });
        F.say('e3+0.4', 'e3.froze-1.6', ['הצד הדק', 'אל השמש'], { y: 430, s: 88 }); F.say('e3.froze-1.3', 'e3.froze+1.6', ['אין אור,', 'והדלק קפא'], { y: 430, s: 88, cs: [null, C.ice] }); F.say('e3.froze+2.2', 'e3.light-1.5', ['הלוחות שומרים', 'על הכיוון שלהם'], { y: 430, s: 76 });
        if (d > 0) F.num('e3.light-1.3', 'e4-0.3', String(Math.max(1, Math.round(d))), 'ימים, ויותר ויותר אור', { y: 540, s: 230 }); F.say('e3.weeks+0.4', 'e4-0.3', ['יש אות!'], { y: 800, s: 72, cs: [C.mint] }); F.text('לא בקנה מידה', 640, 868, { s: 28, w: 500, a: 'center', c: C.dim });
      } },
      { a: 'e4-0.4', fi: 0.9, draw: function () { F.photo('film/soho.jpg', { z: [1.14, 1.02], x: 0.1, y: 0.46, flat: true, dim: 0.15, b: 'e4.picture' }); F.shade('r', 0.4); F.take('e4.picture-2.2', [['e4.bat-0.1', 'קודם הסוללה'], ['e4.fuel-0.8', 'אחר כך הדלק', '275 שעות של חימום עדין.'], ['e4.last-0.1', 'ורק אז השמש']], { y: 290, step: 190 }); } },
      { a: 'e4.picture-2', fi: 1.2, open: [560, 470, 60], draw: function () { F.photo('film/prominence.jpg', { z: [1.36, 1.0], x: [0.86, 0.5], y: [0.1, 0.12], flat: true, b: 'e4.end+1.6' }); F.say('e4.picture+0.4', 'e4.end+0.2', ['1999,', 'שנה אחרי ההצלה'], { side: 'l', y: 200, s: 70 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.9, draw: function () { F.photo('film/prominence.jpg', { z: 1.04, x: 0.5, y: 0.12, flat: true, dim: 0.72 }); F.take('t4-0.2', [['t1.one', 'מודדים, מתקנים, ומודדים שוב', 'בלי ריסון הלולאה מתנדנדת בלי סוף.'], ['t2.two', 'הלולאה מאמינה לחיישן שלה', 'לכן שואלים עוד אחד, מסוג אחר.'], ['t3.three', 'בתקלה: קודם השמש', 'ואחר כך כל השאר.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { F.space(); F.sim('t6-loop', { k: 'z', st: [['t4-0.3', { p: 20, d: 0, t: 120 }], ['t4+1.8', { d: 0, t: 120 }], ['t4+4.6', { d: 290, t: 120 }]], a: 't4-0.3' }); } }
    ];
  }
});
