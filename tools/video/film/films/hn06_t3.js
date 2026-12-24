/* Chapter 6, topic 3: Voyager 1 speaks again after five months (April 2024). A whisper is not understood by turning up the volume, but by standing above the noise: less noise, slow bits, check bits. */
FILM({
  name: 'איך מבינים לחישה בתוך רעש?',
  about: 'אפריל 2024. אחרי חמישה חודשים של ג\'יבריש, Voyager 1 שוב שולחת מספרים ברורים, ממרחק של 24 מיליארד קילומטר ועם משדר של 23 ואט. בדרך לתשובה: למה מגבר לא עוזר, מאיפה בא הרעש, למה מי שמדבר לאט נשמע חזק, ואיך מתקנים ביט הפוך בלי לשאול שוב.',
  sources: ['NASA/JPL: Voyager 1 Resumes Sending Engineering Updates to Earth, April 2024', 'NASA/JPL: Voyager Telecommunications, DESCANSO Design and Performance Summary Series, 2002', 'NASA: Voyager 1, What Is a Light-Day, 2026', 'R. W. Hamming: Error Detecting and Error Correcting Codes, 1950'],
  rate: '-7%',
  clips: {
    cheer: { url: 'https://images-assets.nasa.gov/video/JPL-20240425-VOYAGEf-0001-Voyager 1 Team Reacts to Receiving Engineering Data From Spacecraft/JPL-20240425-VOYAGEf-0001-Voyager 1 Team Reacts to Receiving Engineering Data From Spacecraft~large.mp4', a: 0, d: 20, credit: 'NASA/JPL-Caltech' },
    away: { url: 'https://images-assets.nasa.gov/video/jsc2026m000957_From_the_International_Space_Station_to_Interstellar_Space_A_Message_for_Voyager_1_261119/jsc2026m000957_From_the_International_Space_Station_to_Interstellar_Space_A_Message_for_Voyager_1_261119~large.mp4', a: 48.7, d: 5.1, crop: '1520:855:370:60', credit: 'NASA/JPL-Caltech' }
  },
  music: [[0, 'tense'], ['o1.numbers-0.3', 'wonder'], ['o2-0.4', 'float'], ['q1-0.4', 'title'], ['a1-0.4', 'dark'], ['b1-0.4', 'walk'], ['c1-0.4', 'float'], ['d1-0.4', 'walk'], ['e1-0.4', 'drive'], ['e2-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['room', 0, 'o2-0.6', 0.5], ['radio', 'o1.months-0.4', 'o1.sense-0.2', 0.5], ['tick', 'o1.months'], ['tick', 'o1.sense-0.1'], ['tick', 'o1.sense+0.15'], ['tick', 'o1.sense+0.4'], ['thud', 'o1.sense+0.6'], ['whoosh', 'o2-0.3', 2.6], ['tick', 'o2.seven'], ['thud', 'o2.billion'], ['tick', 'o3.watts'], ['whoosh', 'o3.metres-0.9', 1.6], ['tick', 'o3.billionth-1'], ['tick', 'o3.billionth-0.6'], ['tick', 'o3.billionth-0.2'], ['thud', 'o3.billionth+0.4'],
    ['hiss', 'q1.noise-0.7', 'a1.amplify-0.2', 0.7], ['thud', 'q1.how'], ['tick', 'a1.signal'], ['hiss', 'a1.amplify-0.2', 'a2.above-0.7', 1.7], ['tick', 'a1.grew'], ['thud', 'a1.too'], ['whoosh', 'a2.above-0.8', 1.4], ['thud', 'a2.above+0.4'], ['hiss', 'b1-0.2', 'b1.up-0.4', 0.7], ['whoosh', 'b1.up-0.5', 1.6], ['hiss', 'b1.up', 'b1.cooled', 0.4], ['tick', 'b1.cooled'], ['thud', 'b1.zero'],
    ['tick', 'c1.slowly'], ['hiss', 'c1.fast-0.4', 'c1.down', 0.8], ['whoosh', 'c1.down-0.3', 2], ['hiss', 'c1.down', 'c1.out-0.4', 0.4], ['thud', 'c1.out'], ['tick', 'c2.power'], ['tick', 'c2.longer'], ['thud', 'c2.energy'], ['tick', 'c2.rate'], ['tick', 'd1.flip'], ['whoosh', 'd1.days-2.6', 1.4], ['whoosh', 'd1.days-1.1', 1.4], ['thud', 'd1.days+0.3'],
    ['tick', 'd2.checking'], ['tick', 'd2.circle'], ['thud', 'd2.flips'], ['tick', 'd2.complain'], ['tick', 'd2.there'], ['thud', 'd2.fixes'], ['hiss', 'e1.april-0.4', 'e1.frozen', 0.8], ['hiss', 'e1.frozen', 'e1.slow+0.6', 0.4], ['tick', 'e1.dish'], ['tick', 'e1.frozen'], ['whoosh', 'e1.slow-0.2', 1.6], ['tick', 'e1.slow'], ['thud', 'e1.rest+0.5'], ['radio', 'e2.slowly-0.5', 'e2.earth-0.8', 0.35], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three'], ['whoosh', 't4-0.4', 1.6]],
  rows: [
    ['o1', 'April, twenty twenty-four. A team of engineers is |waiting| waiting. For five |months| months, a broken chip has turned the words of their spacecraft into |nonsense| nonsense. And now, on the screen, the |numbers| numbers make |sense| sense.',
      'אפריל 2024. צוות של מהנדסים מחכה. כבר חמישה חודשים, שבב תקול הופך את המילים של החללית שלהם לג\'יבריש. ועכשיו, על המסך, המספרים שוב הגיוניים.', 2.6],
    ['o2', 'This is |voyager| Voyager One. It was launched in nineteen seventy-|seven| seven, and nothing we ever built has gone |farther| farther. On that day it was twenty-four |billion| billion kilometres away.',
      'זאת Voyager 1. היא שוגרה ב-1977, ושום דבר שבנינו לא הגיע רחוק ממנה. באותו יום היא הייתה במרחק של 24 מיליארד קילומטר.', 2],
    ['o3', 'Its transmitter has twenty-three |watts| watts. And after all that way, a dish of seventy |metres| metres collects less than a billionth of a |billionth| billionth of a watt.',
      'למשדר שלה יש 23 ואט. ואחרי כל הדרך הזאת, צלחת של 70 מטר אוספת פחות ממיליארדית של מיליארדית ואט.', 2.4],
    ['q1', 'It is a |whisper| whisper. And everything around it makes |noise| noise. So |how| how do you understand a whisper, inside the noise?',
      'זאת לחישה. וכל מה שמסביב לה עושה רעש. אז איך מבינים לחישה בתוך רעש?', 2.8],
    ['a1', 'The first idea is to turn up the |volume| volume. This is what the receiver |hears| hears. And here, |signal| inside it, is the whisper. Now |amplify| amplify it, four times. The whisper |grew| grew. And so did the |too| noise.',
      'הרעיון הראשון הוא להגביר. זה מה שהמקלט שומע. וכאן, בפנים, מסתתרת הלחישה. עכשיו נגביר פי ארבעה. הלחישה גדלה. וגם הרעש.', 1.8],
    ['a2', 'An |amplifier| amplifier cannot tell them apart. So engineers do not ask how |strong| strong a wave is. They ask how far it stands |above| above the noise.',
      'מגבר לא יודע להבדיל ביניהם. לכן מהנדסים לא שואלים כמה הגל חזק. הם שואלים כמה הוא מעל הרעש.', 2.4],
    ['b1', 'So first, make |less| less noise. Noise comes from |heat| heat. Everything warm sends out a little radio: the |ground| ground, the air, and the receiver itself. So the dish looks |up| up, away from the warm ground. And the first amplifier is |cooled| cooled with helium, almost to absolute |zero| zero.',
      'אז קודם כול, פחות רעש. רעש בא מחום. כל דבר חם משדר קצת גלי רדיו: הקרקע, האוויר, והמקלט עצמו. לכן הצלחת מביטה למעלה, רחוק מהקרקע החמה. ואת המגבר הראשון מקררים בהליום, כמעט עד האפס המוחלט.', 2],
    ['c1', 'The second trick costs |nothing| nothing. Speak |slowly| slowly. At five thousand |fast| bits a second, every bit |drowns| drowns. Now slow |down| down, to a hundred and sixty. The noise jumps up and down, and |cancels| cancels itself out. The bit keeps pushing the same way, until it stands |out| out.',
      'הטריק השני לא עולה כלום. לדבר לאט. ב-5,000 ביטים בשנייה, כל ביט טובע. עכשיו מאטים, ל-160. הרעש קופץ למעלה ולמטה, ומבטל את עצמו. הביט דוחף תמיד לאותו כיוון, עד שהוא בולט.', 2],
    ['c2', 'It is the same |power| power. But every bit lasts thirty-one times |longer| longer, so it carries thirty-one times the |energy| energy. Engineers call it energy per |bit| bit. The power, divided by the |rate| rate.',
      'זה אותו הספק. אבל כל ביט נמשך פי 31, ולכן יש בו פי 31 אנרגיה. המהנדסים קוראים לזה אנרגיה לביט. ההספק חלקי הקצב.', 2.4],
    ['d1', 'And still, here and there, a bit will |flip| flip. To ask Voyager to |repeat| repeat it would take almost two |days| days.',
      'ועדיין, פה ושם, ביט יתהפך. לבקש מ-Voyager לחזור עליו ייקח כמעט יומיים.', 2],
    ['d2', 'So it sends extra bits, for |checking| checking. Here is the idea. In every |circle| circle, the number of ones must be even. Now one bit |flips| flips. Two circles |complain| complain. The third does |third| not. Only one bit sits exactly |there| there. So the receiver |fixes| fixes it, alone.',
      'אז היא שולחת מראש ביטים נוספים, לבדיקה. הנה הרעיון. בכל עיגול, מספר האחדות חייב להיות זוגי. עכשיו ביט אחד מתהפך. שני עיגולים מתלוננים. השלישי לא. רק ביט אחד נמצא בדיוק שם. והמקלט מתקן אותו, לבד.', 2],
    ['e1', 'And now, back to |april| April twenty twenty-four. A |dish| dish of seventy metres gathers the wave. A |frozen| frozen amplifier adds almost no noise. |slow| Slow bits rise above it. And the check bits repair the |rest| rest.',
      'ועכשיו, בחזרה לאפריל 2024. צלחת של 70 מטר אוספת את הגל. מגבר קפוא כמעט לא מוסיף רעש. ביטים איטיים עולים מעליו. וביטי הבדיקה מתקנים את השאר.', 2.4],
    ['e2', 'Nobody turned up the |volume| volume. Far away, a spacecraft spoke |slowly| slowly. And here, on |earth| Earth, somebody made |silence| silence, and listened.',
      'אף אחד לא הגביר. רחוק משם, חללית דיברה לאט. וכאן, על כדור הארץ, מישהו עשה שקט, והקשיב.', 2.6],
    ['t1', 'Three things to take with you. |one| Everything warm makes noise. What counts is how far the wave stands above it.',
      'שלושה דברים לקחת. כל דבר חם עושה רעש. מה שקובע הוא כמה הגל מעליו.', 0.8],
    ['t2', '|two| Speak slowly, and every bit gets more energy.',
      'מדברים לאט, וכל ביט מקבל יותר אנרגיה.', 0.8],
    ['t3', '|three| Check bits let the receiver fix a mistake by itself.',
      'ביטי בדיקה מאפשרים למקלט לתקן טעות לבד.', 1.2],
    ['t4', 'Now lower the dish to the |horizon| horizon, and find the part that grows.',
      'עכשיו הורידו את הצלחת לאופק, ומצאו איזה חלק גדל.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, ln = Math.log;

    /* ---- the whisper and the noise around it, as a receiver draws them ----
       A strip that moves to the left. The whisper is a row of bits, up for 1 and down for 0; the noise is the same in every scene of the film.
       o: { x0, x1: from where to where, y: the middle, s: the height of the whisper, n: the height of the noise, avg: 0 the raw wave .. 1 every bit gathered into one level,
            show: 0..1 how much of the whisper itself is seen, lim: the most it can rise, bad: a bit that came upside down, fix: 0..1 how far it was repaired, al } */
    var BITS = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1], BW = 210, ST = 5, V = 84, MEAN = {};
    function bit(b) { return BITS[((b % 12) + 12) % 12] ? 1 : -1; }
    function rough(j) { return (F.rnd(j, 21) + F.rnd(j, 22) + F.rnd(j, 23) - 1.5) * 1.2; }
    function mean(b) { if (MEAN[b] == null) { var j, s = 0, k = 0; for (j = Math.ceil(b * BW / ST); j * ST < (b + 1) * BW; j++) { s += rough(j); k++; } MEAN[b] = s / k; } return MEAN[b]; }
    function strip(o) {
      var off = F.t * V, j, j0 = Math.floor((o.x0 + off) / ST), j1 = Math.ceil((o.x1 + off) / ST), A = [], B = [], lim = o.lim || 330, q = o.avg || 0, g, al = o.al == null ? 1 : o.al;
      for (j = j0; j <= j1; j++) {
        var u = j * ST, b = Math.floor(u / BW), v = bit(b), w = v, z = rough(j); if (o.bad === b) w = v * (2 * (o.fix || 0) - 1); z = z * (1 - q) + mean(b) * q;
        A.push([u - off, o.y - Math.max(-lim, Math.min(lim, o.s * (w * q + v * (1 - q)) + o.n * z))]); B.push([u - off, o.y - Math.max(-lim, Math.min(lim, o.s * v))]);
      }
      function line(p, col, wd, a, glow) { if (a <= 0.01) return; g = X.createLinearGradient(o.x0, 0, o.x1, 0); g.addColorStop(0, 'rgba(' + col + ',0)'); g.addColorStop(0.09, 'rgba(' + col + ',1)'); g.addColorStop(0.91, 'rgba(' + col + ',1)'); g.addColorStop(1, 'rgba(' + col + ',0)'); X.save(); X.globalAlpha *= a * al; X.strokeStyle = g; X.lineWidth = wd; X.lineJoin = 'round'; if (glow) { X.shadowColor = 'rgba(' + col + ',.9)'; X.shadowBlur = glow; } X.beginPath(); p.forEach(function (c, i) { X[i ? 'lineTo' : 'moveTo'](c[0], c[1]); }); X.stroke(); X.restore(); }
      line(A, '143,208,255', 2.6 + 3.4 * q, 1, 8 + 14 * q); line(B, '255,206,107', 6, o.show || 0, 22);
      return { at: function (b) { return [(b + 0.5) * BW - off, o.y]; }, first: Math.floor((o.x0 + off) / BW), last: Math.floor((o.x1 + off) / BW) };
    }

    /* the screen in the room: rows of signs that mean nothing, until they are numbers again. u: 0 nonsense .. 1 numbers */
    function screen(x, y, u, al) {
      var i, j, G = '#%&?@!=+*<>/$~', k = Math.floor(F.t * 7); X.save(); X.globalAlpha *= al; X.font = '700 62px ui-monospace, "DejaVu Sans Mono", monospace'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr';
      for (j = 0; j < 6; j++) for (i = 0; i < 9; i++) { var ok = u * 7.4 - j > 0.3 + 0.7 * F.rnd(i + 9 * j, 3), r = F.rnd(i * 7 + j * 31 + (ok ? 0 : Math.floor(k / (1 + (i + j) % 3))) * 13, 5); X.fillStyle = ok ? C.mint : 'rgba(255,140,120,' + (0.45 + 0.5 * F.rnd(i + 3 * j + k, 9)) + ')'; X.fillText(ok ? (r > 0.52 ? '1' : '0') : (r < 0.35 ? String(Math.floor(r * 28)) : G[Math.floor(r * 13.9)]), x + i * 58, y + j * 78); }
      X.restore();
    }

    /* Voyager in the dark, with the wave that leaves its antenna. o: { yaw, pitch, dist, shift, len: how long one wave is, wave: 0..1, amb } */
    function craft(o) {
      F.sat({ stars: 0.9, sat: null, items: P.voyager({ boom: 1, lit: 0.12 }), q: null, cam: { yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: 34, at: [0, 0, 0], shift: o.shift }, sun: o.sun || [0.35, 0.7, -0.62], shine: 0.95, amb: o.amb || 0.17, over: function (c, cam) { o.over && o.over(c, cam); } });
    }
    /* rings of a wave that leaves the antenna: they grow and fade. every: the time between two of them, in shares of the way */
    function rings(cam, c, every, al, col) { var t = F.t * 0.2, k, n = Math.ceil(1 / every); for (k = 0; k < n; k++) { var u = ((t + k * every) % 1), z = -1.1 - 5.2 * u, r = 0.32 + 1.5 * u, q = [], i, ok = true; for (i = 0; i <= 36; i++) { var p = cam.at([r * Math.cos(i * 10 * D), r * Math.sin(i * 10 * D), z]); if (!p) { ok = false; break; } q.push(p); } if (!ok) continue; c.save(); c.globalAlpha *= al * Math.min(1, u * 8) * (1 - u); c.strokeStyle = col || C.ice; c.lineWidth = 2.4; c.shadowColor = col || C.ice; c.shadowBlur = 10; c.beginPath(); q.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); c.stroke(); c.restore(); } }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 0.8, draw: function () {
        var k = 1 - 0.2 * F.go('o1.waiting-0.9', 'o1.waiting+0.9'), s = F.at('o1.sense'), g; F.fill('#060a15', 1); X.save(); X.scale(k, k); F.clip('cheer', { from: Math.max(0, 14.1 - s - 0.35), z: 1 }); X.restore();
        if (k < 1) { g = X.createLinearGradient(1920 * k - 560, 0, 1920 * k + 2, 0); g.addColorStop(0, 'rgba(6,10,21,0)'); g.addColorStop(1, 'rgba(6,10,21,1)'); X.fillStyle = g; X.fillRect(1920 * k - 560, 0, 566, 1080); g = X.createLinearGradient(0, 1080 * k - 210, 0, 1080 * k + 2); g.addColorStop(0, 'rgba(6,10,21,0)'); g.addColorStop(1, 'rgba(6,10,21,1)'); X.fillStyle = g; X.fillRect(0, 1080 * k - 210, 1920, 216); }
        F.say('o1.waiting-0.6', 'o1.months-0.7', ['אפריל 2024'], { y: 300, s: 104 }); var m = F.io('o1.months-0.2', 'o2-0.5', 0.6, 0.4); F.say('o1.months-0.2', 'o1.numbers-0.3', ['5 חודשים', 'של ג\'יבריש'], { y: 170, s: 76, cs: [null, C.coral] }); F.say('o1.numbers+0.1', 'o2-0.5', ['עכשיו זה', 'מובן'], { y: 170, s: 76, cs: [null, C.mint] });
        if (m > 0) screen(1318, 372, F.clamp((F.t - F.at('o1.sense-0.7')) / 1.5), m);
      } },
      { a: 'o2-0.4', fi: 0.9, draw: function () {
        F.clip('away', { speed: 0.46, z: 1.04 }); F.shade('r', 0.6); F.say('o2.voyager-0.2', 'o2.seven-0.9', ['Voyager 1'], { y: 430, s: 130 }); F.say('o2.seven-0.5', 'o2.billion-1.5', ['שוגרה ב-1977,', 'והכי רחוקה', 'שיש'], { y: 330, s: 96, cs: [null, C.sun, C.sun] }); F.num('o2.billion-0.9', 'o3-0.4', '24', 'מיליארד קילומטר', { y: 480, s: 240 });
      } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { var u = F.t - F.at('o3-0.4'); F.space(); craft({ yaw: 52 + 1.6 * u, pitch: 16, dist: 7.2, shift: [-0.17, 0.1], over: function (c, cam) { rings(cam, c, 0.2, F.go('o3-0.2', 'o3.watts')); } }); F.num('o3.watts-0.6', 'o3.metres-1.4', '23', 'ואט', { y: 480, s: 240 }); } },
      { a: 'o3.metres-1.3', fi: 0.9, draw: function () {
        var b = F.at('o3.billionth'), n = Math.round(17 * F.clamp((F.t - (b - 1.7)) / 1.9)), a = F.io('o3.billionth-1.8', 'q1-0.4', 0.4, 0.4), i, s = '0.'; F.photo('ch6/sunset-dish', { z: [1.02, 1.12], x: 0.1 }); F.shade('r', 0.6); F.num('o3.metres-0.7', 'o3.billionth-2.1', '70', 'מטר', { y: 440, s: 230 });
        if (a > 0) { F.fill('#040814', 0.62 * a); for (i = 0; i < 17; i++) s += i < n ? '0' : ''; if (n >= 17) s += '1'; F.text('פחות מ-', 1700, 330, { s: 74, w: 600, a: 'right', al: a }); F.text(s, 222, 500, { s: 128, w: 800, a: 'left', al: a, ltr: 1, c: n >= 17 ? C.sun : C.ink }); F.text('ואט', 222, 640, { s: 90, w: 700, a: 'left', al: a * F.go('o3.billionth+0.1', 'o3.billionth+0.5') }); }
      } },
      { a: 'q1-0.4', fi: 0.9, draw: function () {
        var u = F.go('q1.noise-0.9', 'q1.noise+0.5'), d = 1 - 0.72 * F.go('q1.how-0.7', 'q1.how-0.1'); F.space(); strip({ x0: -40, x1: 1960, y: 500, s: 17, n: 52 * u, show: 1 - u * 0.94, al: d }); F.say('q1.whisper-0.3', 'q1.noise-1', ['לחישה'], { side: 'c', y: 300, s: 110, c: C.sun }); F.say('q1.noise-0.5', 'q1.how-0.6', ['והרעש שמסביב'], { side: 'c', y: 240, s: 110, c: C.ice });
        F.title('q1.how-0.2', 'a1-0.4', 'החידה', ['איך מבינים', 'לחישה', 'בתוך רעש?'], { y: 380, s: 122 });
      } },
      /* ---- to amplify ---- */
      { a: 'a1-0.4', fi: 0.7, draw: function () {
        var g = Math.exp(ln(4) * F.go('a1.amplify-0.3', 'a1.grew-0.2')), sh = F.go('a1.signal-0.3', 'a1.signal+0.7'), low = F.go('a2.above-0.9', 'a2.above+0.3'), n = 50 * g * (1 - 0.9 * low), top = 16 * g * (1 + 1.7 * low), band = 38, st, b, k; F.space();
        if (low > 0) { X.save(); X.globalAlpha *= 0.2 * low; X.fillStyle = C.ice; X.fillRect(80, 480 - band, 1040, 2 * band); X.restore(); }
        st = strip({ x0: 30, x1: 1170, y: 480, s: top, n: n, show: sh * (1 - 0.35 * low), lim: 350 });
        /* from the top of the noise to the top of the whisper: on a bit that is a 1, near the middle */
        if (low > 0.5) { var p = (low - 0.5) * 2, want = Math.floor((860 + (F.at('a2.above') + 0.6) * V) / BW); for (k = 0; k < 4 && bit(want) < 0; k++) want--; b = st.at(want); F.arrow([b[0], 480 - band], [b[0], 480 - band - (top - band - 6) * p], C.sun, 9, { al: p }); }
        F.say('a1.volume-0.6', 'a1.hears-0.9', ['להגביר'], { y: 440, s: 120 }); F.say('a1.hears-0.5', 'a1.signal-0.6', ['מה שהמקלט', 'שומע'], { y: 400, s: 92, cs: [C.ice, C.ice] }); F.say('a1.signal-0.2', 'a1.amplify-0.8', ['הלחישה', 'מסתתרת כאן'], { y: 400, s: 92, cs: [C.sun] });
        F.say('a1.amplify-0.4', 'a1.grew-0.6', ['פי 4'], { y: 470, s: 190 }); F.say('a1.grew-0.2', 'a2.strong-1.1', ['הלחישה פי 4'], { y: 400, s: 88, c: C.sun }); F.say('a1.too-0.2', 'a2.strong-1.1', ['וגם הרעש פי 4'], { y: 530, s: 88, c: C.ice });
        F.say('a2.strong-0.7', 'a2.above-1.2', ['לא כמה', 'הגל חזק'], { y: 400, s: 100 }); F.say('a2.above-0.4', 'b1-0.4', ['כמה הוא', 'מעל הרעש'], { y: 400, s: 112, cs: [null, C.sun] });
      } },
      /* ---- less noise ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-noise', { a: 'b1-0.4', st: [['b1-0.4', { el: 10, own: 'good' }], ['b1.up-0.4', { el: 10, own: 'good' }], ['b1.up+1.3', { el: 60, own: 'good' }], ['b1.cooled+0.2', { el: 60, own: 'cold' }]] }); } },
      /* ---- slow bits ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { var u = F.t - F.at('c1-0.4'); F.space(); craft({ yaw: -38 + 1.4 * u, pitch: 20, dist: 6.6, shift: [-0.17, 0.09], over: function (c, cam) { rings(cam, c, 0.32, F.go('c1.slowly-0.4', 'c1.slowly+0.4')); } }); F.say('c1.nothing-0.5', 'c1.slowly-0.7', ['לא עולה כלום'], { y: 460, s: 100 }); F.say('c1.slowly-0.3', 'c1.fast-1.4', ['לדבר לאט'], { y: 460, s: 128, c: C.sun }); } },
      { a: 'c1.fast-1.3', fi: 0.8, draw: function () { F.space(); F.sim('t3-slow', { a: 'c1.fast-1.3', w: 680, h: 382, st: function () { var u = F.go('c1.down-0.2', 'c1.cancels'); return { who: 'voy', b: Math.round(Math.exp(ln(5000) + (ln(160) - ln(5000)) * u)) }; } }); } },
      { a: 'c2-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('c2-0.4'); F.space(); craft({ yaw: -20 + 1.3 * u, pitch: 18, dist: 6.8, shift: [-0.23, 0.09], over: function (c, cam) { rings(cam, c, 0.32, 1); } });
        F.sum('c2.bit-0.7', [['c2.power-0.5', 'המשדר', '23', 'ואט'], ['c2.longer-1.2', 'זמן לכל ביט, פי', '31', ''], ['c2.energy-0.9', 'אנרגיה לכל ביט, פי', '31', '']], { y: 330, step: 150, wide: 760 }); F.term('c2.bit-0.4', 'd1-0.4', 'אנרגיה לביט', ['ההספק', 'חלקי הקצב'], { y: 400 });
      } },
      /* ---- check bits ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () {
        var t0 = F.at('d1.repeat-0.4'), t1 = F.at('d1.days+0.4'), u = F.clamp((F.t - t0) / (t1 - t0)), w = 2 * u < 1 ? 2 * u : 2 - 2 * u, a = F.go('d1.repeat-0.8', 'd1.repeat-0.2'), x0 = 300, x1 = 1620, y = 640, h = Math.round(45 * u), i, st = strip; F.space();
        /* the bit that flips */ var f = 1 - a; if (f > 0) { X.save(); X.globalAlpha *= f; [1, 0, 1, 1, 0, 1, 0].forEach(function (b, i) { var v = i === 3 ? F.go('d1.flip-0.3', 'd1.flip+0.3') : 0, bb = i === 3 && v > 0.5 ? 0 : b, c = i === 3 && v > 0 ? C.coral : C.ink, sx = Math.abs(1 - 2 * v); X.save(); X.translate(960 + (3 - i) * -190, 470); X.scale(1, i === 3 && v > 0 && v < 1 ? Math.max(0.05, sx) : 1); F.text(String(bb), 0, 70, { s: 210, w: 800, a: 'center', c: c }); X.restore(); }); X.restore(); }
        if (a > 0) { X.save(); X.globalAlpha *= a; F.poly([[x0, y], [x1, y]], '#ffffff', 3, { al: 0.28, dash: [10, 12] }); F.dot(x1, y, 30, '#6fb4ff', { glow: 50 }); F.dot(x0, y, 13, '#ffffff', { glow: 30 }); F.text('כדור הארץ', x1, y + 104, { s: 50, w: 600, a: 'center' }); F.text('Voyager 1', x0, y + 104, { s: 50, w: 600, a: 'center' }); if (u > 0 && u < 1) F.dot(x1 + (x0 - x1) * w, y, 17, C.sun, { glow: 60 }); F.text(h + ' שעות', 960, 400, { s: 190, w: 800, a: 'center', c: u >= 1 ? C.sun : C.ink }); F.text('הלוך ושוב', 960, 500, { s: 64, w: 600, a: 'center', c: C.dim }); X.restore(); }
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-code', { a: 'd2-0.4', st: [['d2-0.4', { flip: [], fix: false }], ['d2.flips', { flip: [1], fix: false }], ['d2.fixes', { flip: [], fix: true }]] }); } },
      /* ---- back to April ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () {
        var d = F.go('e1.dish-0.3', 'e1.dish+1'), c = F.go('e1.frozen-0.3', 'e1.frozen+1'), q = F.go('e1.slow-0.2', 'e1.slow+1.5'), r = F.go('e1.rest-0.1', 'e1.rest+0.6'), bad = Math.floor((720 + F.at('e1.rest') * V) / BW), up = 1 + 2.1 * q, st, b, p; F.space();
        st = strip({ x0: 30, x1: 1190, y: 430, s: (9 + 30 * d) * up, n: (150 - 78 * c) * up, avg: q, show: 0.0, lim: 330, bad: bad, fix: r });
        if (q > 0.7) for (b = st.first; b <= st.last; b++) { p = st.at(b); if (p[0] < 90 || p[0] > 1140) continue; var w = b === bad, one = BITS[((b % 12) + 12) % 12]; if (w && r < 0.5) one = 1 - one; F.text(String(one), p[0], 800, { s: 96, w: 800, a: 'center', c: w ? (r < 0.5 ? C.coral : C.mint) : C.ink, al: F.clamp((q - 0.7) / 0.3) * F.clamp((p[0] - 90) / 90) * F.clamp((1140 - p[0]) / 90) }); }
        F.say('e1.april-0.4', 'e1.dish-0.6', ['בחזרה', 'לאפריל 2024'], { y: 380, s: 96 });
        [['e1.dish-0.2', 'צלחת של 70 מטר', 'אוספת את הגל'], ['e1.frozen-0.2', 'מגבר קפוא', 'כמעט בלי רעש'], ['e1.slow-0.2', 'ביטים איטיים', 'עולים מעליו'], ['e1.rest-0.6', 'ביטי בדיקה', 'מתקנים את השאר']].forEach(function (l, i) { var a = F.io(l[0], 'e2-0.4', 0.5, 0.4); if (a <= 0) return; F.text(l[1], 1790, 250 + i * 160, { s: 68, w: 800, a: 'right', al: a }); F.text(l[2], 1790, 312 + i * 160, { s: 48, w: 500, a: 'right', al: a, c: C.dim }); });
      } },
      { a: 'e2-0.4', fi: 1, draw: function () { var u = F.t - F.at('e2-0.4'); F.space(); craft({ yaw: 12 + 1.3 * u, pitch: -9, dist: 7.0 + 0.5 * u, shift: [-0.15, 0.06], sun: [0.75, 0.3, -0.35], over: function (c, cam) { rings(cam, c, 0.32, F.go('e2.slowly-0.8', 'e2.slowly')); } }); F.say('e2.volume-0.8', 'e2.slowly-1.6', ['אף אחד', 'לא הגביר'], { y: 400, s: 110 }); F.say('e2.slowly-0.8', 'e2.earth-0.9', ['חללית', 'דיברה לאט'], { y: 400, s: 110, cs: [null, C.sun] }); } },
      { a: 'e2.earth-0.8', fi: 1, draw: function () { F.photo('ch6/night-dish', { z: [1.0, 1.08], x: 0.3 }); F.shade('r', 0.8); F.say('e2.silence-0.7', 't1-0.4', ['ומישהו עשה', 'שקט, והקשיב'], { y: 400, s: 104, cs: [null, C.sun] }); } },
      /* ---- to take ---- */
      { a: 't1-0.4', fi: 1, b: 't4-0.4', draw: function () { F.photo('ch6/dusk-dish', { z: [1.02, 1.1], a: 't1-0.4', b: 't4' }); F.shade('r', 0.86); F.take('t4-0.4', [['t1.one', 'כל דבר חם עושה רעש', 'מה שקובע: כמה הגל מעליו.'], ['t2.two', 'מדברים לאט', 'וכל ביט מקבל יותר אנרגיה.'], ['t3.three', 'ביטי בדיקה', 'המקלט מתקן טעות לבד.']], {}); } },
      { a: 't4-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-noise', { a: 't4-0.4', k: 'end', st: [['t4-0.4', { el: 60, own: 'good' }], ['t4.horizon-0.8', { el: 60, own: 'good' }], ['t4.horizon+1.2', { el: 6, own: 'good' }]] }); } }
    ];
  }
});
