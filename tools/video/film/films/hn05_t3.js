/* Chapter 5, topic 3: a spacecraft in a gas of a million degrees that did not melt. Everything shines, a little hotter is much more light, and a body in the Sun stops where what goes out is what comes in. */
FILM({
  name: 'מיליון מעלות. למה היא לא נמסה?',
  about: 'תמונות אמיתיות מתוך האטמוספרה של השמש, 25 בדצמבר 2024. מסביב גז של מיליון מעלות, והחללית לא נמסה. בדרך לתשובה: כל דבר חם זוהר, קצת יותר חם הוא הרבה יותר אור, וכל גוף בשמש נעצר על הטמפרטורה שבה יוצא ממנו בדיוק מה שנכנס.',
  sources: ['NASA SVS 14865: The Closest Images Ever Taken of the Sun\'s Atmosphere (NASA, Johns Hopkins APL, Naval Research Lab)', 'NASA: Parker Solar Probe Reports Successful Closest Approach to Sun, 27.12.2024', 'NASA: Traveling to the Sun: Why Won\'t Parker Solar Probe Melt?', 'Johns Hopkins APL: Parker Solar Probe Makes History With Closest Pass to the Sun'],
  rate: '-7%',
  clips: {
    wispr: { url: 'https://svs.gsfc.nasa.gov/vis/a010000/a014800/a014865/14865_WISPR_12252025.mp4', a: 0, d: 5.6, crop: '960:540:0:330', credit: 'NASA/Johns Hopkins APL/Naval Research Lab' },
    way: { url: 'https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~orig.mp4', a: 21.6, d: 5.6, credit: 'NASA Goddard' },
    face: { url: 'https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~orig.mp4', a: 28.2, d: 4.4, credit: 'NASA Goddard' },
    back: { url: 'https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~large.mp4', a: 43.3, d: 3.4, credit: 'NASA Goddard' },
    loops: { url: 'https://images-assets.nasa.gov/video/GSFC_20180725_Parker_m12903_CoronalHeating_Short/GSFC_20180725_Parker_m12903_CoronalHeating_Short~orig.mp4', a: 95.6, d: 8, credit: 'NASA Goddard' },
    torch: { url: 'https://images-assets.nasa.gov/video/GSFC_20180719_Parker_m12866_torchtest/GSFC_20180719_Parker_m12866_torchtest~orig.mp4', a: 63.9, d: 6.4, credit: 'NASA Goddard' },
    glow: { url: 'https://images-assets.nasa.gov/video/GSFC_20180719_Parker_m12866_torchtest/GSFC_20180719_Parker_m12866_torchtest~orig.mp4', a: 70.65, d: 2.1, credit: 'NASA Goddard' },
    hand: { url: 'https://images-assets.nasa.gov/video/GSFC_20180719_Parker_m12866_torchtest/GSFC_20180719_Parker_m12866_torchtest~orig.mp4', a: 82.45, d: 2.9, credit: 'NASA Goddard' }
  },
  music: [[0, 'dark'], ['o3-0.4', 'title'], ['a1-0.4', 'walk'], ['b1-0.4', 'float'], ['c1-0.4', 'wonder'], ['n1-0.4', 'tense'], ['d1-0.4', 'walk'], ['e1-0.4', 'drive'], ['e2-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['rumble', 'o1', 'o1.end+0.6'], ['thud', 'o1.million'], ['whoosh', 'o2.parker-0.6', 2.4], ['radio', 'o2.signal-0.3', 'o2.signal+2'], ['thud', 'o3.why+0.2'], ['tick', 'a1.red'], ['tick', 'a1.shorter'], ['tick', 'a2.infrared'], ['whoosh', 'b1.sixty-1', 2], ['tick', 'b1.more'], ['tick', 'b1.fourth'],
    ['thud', 'c1.stops'], ['tick', 'c1.five'], ['whoosh', 'c1.mercury-0.8', 2], ['tick', 'c2.mass'], ['tick', 'n1.light+2.4'], ['tick', 'n1.black'], ['thud', 'n1.thousand'], ['tick', 'd1.oven'], ['tick', 'd1.water'], ['hiss', 'e1.glows-1', 'e1.foam'], ['tick', 'e1.hand'], ['thud', 'e2.because'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'This is real. These |pictures| pictures were taken on the twenty-fifth of December, twenty twenty-four, from |inside| inside the atmosphere of the Sun. The gas in these clouds is at about a |million| million degrees.',
      'זה אמיתי. התמונות האלה צולמו ב-25 בדצמבר 2024, מתוך האטמוספרה של השמש. הגז בעננים האלה חם בערך מיליון מעלות.', 1.5],
    ['o2', 'The camera is on a small spacecraft, |parker| Parker Solar Probe. A day earlier it flew six million kilometres from the face of the Sun, closer than anything we ever built. |silence| Then came two days of silence. And then, one short |signal| signal. All is well.',
      'המצלמה נמצאת על חללית קטנה, Parker Solar Probe. יום קודם היא עברה 6 מיליון ק"מ מפני השמש, קרוב יותר מכל דבר שבנינו. אחר כך באו יומיים של שקט. ואז, אות קצר אחד. הכול בסדר.', 1.8],
    ['o3', 'Iron melts at about fifteen hundred degrees. Here, the gas all around is at a million. So |why| why did it not melt?',
      'ברזל נמס בערך ב-1,500 מעלות. כאן הגז מסביב חם מיליון מעלות. אז למה היא לא נמסה?', 2.6],
    ['a1', 'Let us start with something simple. Everything that is warm |shines| shines. Heat a piece of iron. At six hundred degrees it is dark |red| red. Hotter, orange. Then yellow. The hotter a body is, the |shorter| shorter the waves of its light.',
      'נתחיל במשהו פשוט. כל דבר חם זוהר. חממו חתיכת ברזל. ב-600 מעלות היא אדומה כהה. חם יותר, כתומה. ואז צהובה. ככל שגוף חם יותר, הגלים של האור שלו קצרים יותר.', 1.9],
    ['a2', 'And you shine |you| too, right now. At thirty-seven degrees, these waves are too long for the eye. This light is called |infrared| infrared.',
      'וגם אתם זוהרים, ממש עכשיו. ב-37 מעלות הגלים ארוכים מדי בשביל העין. לאור הזה קוראים תת-אדום.', 2.0],
    ['b1', 'Now, how much of it goes out. Take a radiator from twenty degrees to |sixty| sixty. Counted from the real |zero| zero, the coldest that anything can be, this is only fourteen percent hotter. But the heat that goes out grows by sixty-|more| seven percent. It follows the |fourth| fourth power of the temperature. A little hotter, much more light.',
      'עכשיו, כמה ממנו יוצא. קחו מקרן מ-20 מעלות ל-60. כשסופרים מהאפס האמיתי, הקור הגדול ביותר שיש, זה רק 14 אחוז יותר חם. אבל החום שיוצא גדל ב-67 אחוז. הוא הולך לפי הטמפרטורה בחזקת ארבע. קצת יותר חם, הרבה יותר אור.', 2.2],
    ['c1', 'And here is the heart of it. Put a black ball in the |sun| sunlight. It warms up. And the warmer it is, the |out| more it sends out. Until, at one moment, what goes out is exactly what comes in. And there it |stops| stops. Near the Earth, at |five| five degrees. Near the planet |mercury| Mercury, at a hundred and seventy-three.',
      'וזה לב העניין. שימו כדור שחור באור השמש. הוא מתחמם. וככל שהוא חם יותר, הוא שולח יותר החוצה. עד שברגע מסוים יוצא בדיוק מה שנכנס. ושם הוא נעצר. ליד כדור הארץ, על 5 מעלות. ליד כוכב חמה, על 173.', 2.2],
    ['c2', 'How fast it gets there depends on its |mass| mass. A thin plate follows every sunset. A |heavy| heavy one hardly feels it.',
      'כמה מהר הוא מגיע לשם, תלוי במסה. לוח דק מרגיש כל שקיעה. לוח כבד כמעט לא שם לב.', 2.0],
    ['n1', 'With this rule, we can fly to the Sun. Where Parker flies, the sunlight is almost five hundred times |light| stronger than here. Six hundred and fifty thousand watts on every square metre. A |black| black plate would stop at almost sixteen hundred degrees. The shield is painted |white| white, and throws much of this light back. So it stops at about a |thousand| thousand.',
      'עם הכלל הזה אפשר לטוס לשמש. במקום שבו Parker עוברת, האור חזק כמעט פי 500 מאשר כאן. 650,000 ואט על כל מטר רבוע. לוח שחור היה נעצר על כמעט 1,600 מעלות. המגן צבוע בלבן, ומחזיר הרבה מהאור הזה. לכן הוא נעצר בערך על אלף.', 2.3],
    ['d1', 'And the gas of a |million| million degrees? That is only how fast its particles move, and there are almost none of them. Think of an |oven| oven, at two hundred degrees. You can put your hand inside, for a moment. Into |water| water at one hundred, never. The air is hotter, but so |little| little of it touches you. And around Parker, there is almost nothing.',
      'והגז של מיליון המעלות? זו רק המהירות של החלקיקים שלו, וכמעט אין שם חלקיקים. חשבו על תנור של 200 מעלות. אפשר להכניס אליו יד, לרגע. למים של 100, אף פעם. האוויר חם יותר, אבל כל כך מעט ממנו נוגע בכם. ומסביב ל-Parker אין כמעט כלום.', 2.2],
    ['e1', 'So the light is the only enemy. The shield takes it, and |glows| glows. It sends it all back to space. Inside it there are eleven centimetres of carbon |foam| foam. A flame on one side. A |hand| hand on the other. Behind the shield, the instruments stay at thirty |thirty| degrees.',
      'אז האור הוא האויב היחיד. המגן סופג אותו, וזוהר. הוא שולח את הכול בחזרה לחלל. בתוכו יש 11 סנטימטרים של קצף פחמן. להבה בצד אחד. יד בצד השני. מאחורי המגן, המכשירים נשארים על 30 מעלות.', 2.0],
    ['e2', 'It did not melt, |because| because it shines. All that comes in, goes out again, as |light| light.',
      'היא לא נמסה, כי היא זוהרת. כל מה שנכנס יוצא שוב, כאור.', 2.2],
    ['t1', 'Three things to take with you. |one| Everything shines. And the hotter it is, the shorter its waves.',
      'שלושה דברים לקחת. הכול זוהר. וככל שהוא חם יותר, הגלים שלו קצרים יותר.', 0.8],
    ['t2', '|two| A little hotter means much more heat going out. The fourth power.',
      'קצת יותר חם, והרבה יותר חום יוצא. חזקת ארבע.', 0.8],
    ['t3', '|three| And in the Sun, a body warms up until what goes out is what comes in.',
      'ובשמש, גוף מתחמם עד שיוצא ממנו מה שנכנס.', 1.2],
    ['t4', 'Now start from the heat of the Sun, go down to the heat of your own body, and watch where the light |goes| goes.',
      'עכשיו התחילו מהחום של השמש, רדו עד החום של הגוף שלכם, ותראו לאן האור הולך.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, X = F.x;
    var BALL = [1, 16, 240, 220];
    /* the glowing ball of the topic's first demo, alone in a round window */
    function ball(c, st, a, k) { F.window(c, function () { F.sim('t3-glow', { k: k, st: st, a: a, crop: BALL, box: [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2] * BALL[3] / BALL[2]] }); }); }
    /* particles in a window: n of them, how fast, how large. A plate stands in the middle, and every hit leaves a small light on it */
    function gas(c, n, v, r, col, seed) {
      F.window(c, function () {
        X.fillStyle = '#0a1226'; X.fillRect(c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]); var L = 2 * c[2], i;
        function rnd(q) { var s = Math.sin(q * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); }
        function fold(q) { q = ((q % 2) + 2) % 2; return q > 1 ? 2 - q : q; }
        for (i = 0; i < n; i++) { var w = 0.6 + 0.8 * rnd(i + 900), an = rnd(i + 500) * 6.283, x = fold(rnd(i) + F.t * v * w * Math.cos(an)), y = fold(rnd(i + 300) + F.t * v * w * Math.sin(an)); F.dot(c[0] - c[2] + x * L, c[1] - c[2] + y * L, r, col, { glow: v > 0.5 ? 14 : 0 }); }
      });
    }
    /* a black ball that warms up in the Sun: the same light comes in all the time, and more and more goes out. u: 0..1 on the way to the balance */
    function warm(u) { var T = 278 * Math.pow((1 - Math.exp(-4 * Math.pow(0.18 + 1.15 * u, 1.6))) / (1 - Math.exp(-4 * Math.pow(1.33, 1.6))), 0.55); return Math.min(278.2, T); }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.clip('wispr', { speed: 0.36, z: 1.02 }); F.shade('r', 0.5); F.say('o1.pictures-0.2', 'o1.inside-1', ['צילום אמיתי', '25.12.2024'], { y: 430, s: 92, cs: [null, C.sun] }); F.say('o1.inside-0.3', 'o1.million-1.2', ['מתוך האטמוספרה', 'של השמש'], { y: 430, s: 92 }); F.num('o1.million-0.7', 'o2-0.3', '1,000,000°', 'בערך, חום הגז בעננים האלה', { y: 500, s: 170 }); } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { F.clip('way', { speed: 0.62 }); F.shade('r', 0.5); F.say('o2.parker-0.2', 'o2.silence-3.6', ['Parker Solar Probe'], { y: 480, s: 84 }); F.say('o2.silence-3.1', 'o2.silence-0.5', ['6 מיליון ק"מ', 'מפני השמש'], { y: 440, s: 88, cs: [C.sun] }); } },
      { a: 'o2.silence-0.6', fi: 0.9, draw: function () { F.clip('back', { speed: 0.42, dim: 0.5 }); F.shade('r', 0.72); F.say('o2.silence', 'o2.signal-0.9', ['יומיים של שקט'], { y: 480, s: 92, cs: [C.ice] }); F.say('o2.signal', 'o3-0.3', ['הכול בסדר'], { y: 480, s: 116, cs: [C.mint] }); } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { F.clip('face', { speed: 0.36 }); F.shade('r', 0.62); F.title('o3.why-0.4', 'a1-0.4', 'החידה', ['מיליון מעלות מסביב.', 'למה היא לא נמסה?'], { y: 420, s: 96 }); } },
      /* ---- everything shines ---- */
      { a: 'a1-0.4', fi: 0.9, open: [700, 520, 60], draw: function () { F.photo('ch5/arcjet', { z: [1.04, 1.14], b: 'a1.red' }); F.shade('r', 0.5); F.say('a1.shines-0.3', 'a1.red-2.4', ['כל דבר חם זוהר'], { y: 480, s: 88, cs: [C.sun] }); } },
      { a: 'a1.red-2.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-glow', { st: [['a1.red-2.4', { T: 700 }], ['a1.red-0.2', { T: 900 }], ['a1.red+1', { T: 900 }], ['a1.shorter-0.4', { T: 2600 }], ['a1.shorter+1.6', { T: 5772 }]], a: 'a1.red-2.4' }); } },
      { a: 'a2-0.4', fi: 0.9, open: [500, 400, 200], draw: function () { F.space(); ball([560, 470, 380], [['a2-0.4', { T: 310 }]], 'a2-0.4', 'me'); F.num('a2.you-0.2', 'a2.infrared-0.9', '37°', 'וגם אתם זוהרים', { y: 540, s: 230 }); F.term('a2.infrared-0.2', 'b1-0.4', 'תת-אדום', ['אור שהעין לא רואה,', 'והעור מרגיש כחום.'], { y: 420, s: 116 }); } },
      /* ---- a little hotter, much more ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-four', { st: [['b1-0.4', { T: 20, A: 0.6 }], ['b1.sixty-0.9', { T: 20 }], ['b1.sixty+0.8', { T: 60 }]], a: 'b1-0.4' }); } },
      { a: 'b1.zero-0.5', fi: 0.8, draw: function () { F.photo('ch5/shuttle-rad', { z: [1.05, 1.13], dim: 0.4 }); F.shade('r', 0.55); F.num('b1.zero+1.6', 'b1.more-1.2', '14%', 'יותר חם, מהאפס האמיתי', { y: 520, s: 230 }); F.num('b1.more-0.8', 'b1.fourth-0.7', '67%', 'יותר חום יוצא', { y: 520, s: 260 }); F.term('b1.fourth-0.2', 'c1-0.4', 'חזקת ארבע', ['קצת יותר חם,', 'הרבה יותר אור.'], { y: 420, s: 116 }); } },
      /* ---- where it stops ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        F.space(); var u = F.lin('c1.sun+0.4', 'c1.stops-0.3'), T = warm(u), q = Math.pow(T / 278.2, 4), al = F.io('c1.sun-0.6', null, 0.8), c = [700, 430], r = 165, i, col = S.mixHex(u < 0.5 ? '#16203c' : '#2f6f8a', u < 0.5 ? '#2f6f8a' : '#8ff5d6', u < 0.5 ? u * 2 : u * 2 - 1), rgb = 'rgb(' + col.map(function (z) { return Math.round(z * 255); }).join(',') + ')';
        var g = X.createRadialGradient(-60, 430, 20, -60, 430, 420); g.addColorStop(0, 'rgba(255,238,190,1)'); g.addColorStop(0.45, 'rgba(255,190,90,.75)'); g.addColorStop(1, 'rgba(255,170,60,0)'); X.fillStyle = g; X.fillRect(0, 0, 500, 900);
        for (i = -3; i <= 3; i++) { var x1 = c[0] - Math.sqrt(r * r - (i * 44) * (i * 44)) - 14; F.arrow([250, c[1] + i * 44], [x1, c[1] + i * 44], C.sun, 6, { al: al }); }
        for (i = 0; i < 12; i++) { var a = i * Math.PI / 6 + 0.26, L = 30 + 130 * q; if (Math.abs(Math.cos(a) + 1) < 0.25) continue; F.arrow([c[0] + (r + 18) * Math.cos(a), c[1] + (r + 18) * Math.sin(a)], [c[0] + (r + 18 + L) * Math.cos(a), c[1] + (r + 18 + L) * Math.sin(a)], C.coral, 3 + 4 * q, { al: al * F.clamp(q * 3) }); }
        X.save(); var s = X.createRadialGradient(c[0] - 60, c[1] - 60, 20, c[0], c[1], r); s.addColorStop(0, rgb); s.addColorStop(1, 'rgb(' + col.map(function (z) { return Math.round(z * 150); }).join(',') + ')'); X.fillStyle = s; X.beginPath(); X.arc(c[0], c[1], r, 0, 7); X.fill(); X.strokeStyle = 'rgba(190,210,255,.45)'; X.lineWidth = 4; X.stroke(); X.restore(); F.say('c1', 'c1.sun-0.8', ['כדור שחור', 'מול השמש'], { y: 400, s: 92, cs: [null, C.sun] });
        var deg = Math.round(T - 273), stop = F.go('c1.stops-0.3', 'c1.stops+0.3'); F.text('\u2066' + (deg < 0 ? '\u2212' : '') + Math.abs(deg) + '°\u2069', c[0], c[1] + 26, { s: 76, w: 800, a: 'center', c: u > 0.6 ? '#06202a' : '#ffffff', sh: u > 0.6 ? 0 : 0.8, al: al });
        [['נכנס', 1, C.sun, 330], ['יוצא', q, C.coral, 500]].forEach(function (b) { F.text(b[0], 1790, b[3], { s: 62, w: 700, al: al }); X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.10)'; X.fillRect(1100, b[3] + 26, 690, 34); X.fillStyle = b[2]; X.fillRect(1790 - 690 * b[1], b[3] + 26, 690 * b[1], 34); X.restore(); });
        if (stop > 0) { F.poly([[1100, 300], [1100, 610]], C.mint, 5, { al: stop, dash: [16, 12] }); F.text('נעצר', 1790, 720, { s: 92, w: 800, c: C.mint, al: stop }); }
      } },
      { a: 'c1.five-0.8', fi: 0.9, draw: function () { F.space(); F.sim('t3-ball', { st: [['c1.five-0.8', { r: 1, kind: 'ball' }], ['c1.mercury-0.9', { r: 1 }], ['c1.mercury+1', { r: 0.39 }]], a: 'c1.five-0.8' }); } },
      { a: 'c2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t3-mass', { st: [['c2-0.4', { d: 1, w: 60 }], ['c2.heavy-0.6', { d: 1, w: 262, ease: 'lin' }], ['c2.heavy', { d: 50, w: 268 }], ['n1-0.4', { d: 50, w: 350, ease: 'lin' }]], a: 'c2-0.4' }); } },
      /* ---- the number ---- */
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('film/prominence.jpg', { z: [1.04, 1.12], flat: true, dim: 0.12 + 0.6 * F.go('n1.light-1.4', 'n1.light-0.3'), b: 'd1' }); F.shade('r', 0.5 * (1 - F.go('n1.light-1.4', 'n1.light-0.3'))); F.say('n1+0.6', 'n1.light-1', ['עם הכלל הזה', 'טסים לשמש'], { y: 430, s: 100, cs: [null, C.sun] }); F.sum('d1-0.4', [['n1.light-0.2', 'האור שם, לעומת כאן', '×475', ''], ['n1.light+2.2', 'על כל מטר רבוע', '650,000', 'ואט'], ['n1.black+0.6', 'לוח שחור היה נעצר על', '1,570°', ''], ['n1.white+0.2', 'המגן הלבן נעצר בערך על', '1,000°', '']], { y: 270, step: 145, wide: 1240 }); } },
      /* ---- hot is not the same as much heat ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.clip('loops', { speed: 0.8 }); F.shade('r', 0.55); F.num('d1.million-0.4', 'd1.oven-2', '1,000,000°', 'חלקיקים מהירים מאוד, וכמעט אין כאלה', { y: 500, s: 160 }); } },
      { a: 'd1.oven-1.7', fi: 0.9, draw: function () {
        F.space(); var a1 = F.io('d1.oven-1', null, 0.7), a2 = F.io('d1.water-1.4', null, 0.7); if (a2 > 0) { X.save(); X.globalAlpha *= a2; gas([590, 390, 270], 330, 0.10, 11, '#6fb4ff', 7); X.restore(); F.text('מים, 100°', 590, 770, { s: 62, w: 800, a: 'center', al: a2 }); F.text('צפוף. אף פעם', 590, 850, { s: 50, w: 600, a: 'center', c: C.ice, al: a2 }); }
        X.save(); X.globalAlpha *= a1; gas([1330, 390, 270], 15, 0.62, 11, '#ffb25a', 3); X.restore(); F.text('אוויר בתנור, 200°', 1330, 770, { s: 62, w: 800, a: 'center', al: a1 }); F.text('דליל. לרגע, אפשר', 1330, 850, { s: 50, w: 600, a: 'center', c: C.sun, al: a1 });
      } },
      /* ---- the shield, in the laboratory ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () { F.clip('torch', { speed: 0.6, x: 0.8, z: 1.05 }); F.shade('l', 0.3); } },
      { a: 'e1.glows-0.7', fi: 0.7, draw: function () { F.clip('glow', { speed: 0.2, z: 1.04 }); F.shade('l', 0.78); F.say('e1.glows-0.2', 'e1.foam-1.8', ['המגן זוהר,', 'והאור חוזר לחלל'], { px: 700, y: 330, s: 76, cs: [C.sun] }); F.num('e1.foam-1.4', 'e1.hand-0.7', '11 ס"מ', 'של קצף פחמן', { px: 620, y: 340, s: 160 }); } },
      { a: 'e1.hand-1.1', fi: 0.6, draw: function () { F.clip('hand', { speed: 0.36 }); F.shade('l', 0.35); F.num('e1.thirty-0.9', 'e2-0.4', '30°', 'מאחורי המגן', { px: 620, y: 700, s: 200 }); } },
      { a: 'e2-0.4', fi: 0.9, draw: function () { F.clip('face', { speed: 0.4, from: 0.6 }); F.fill('#050306', 0.35); F.shade('r', 0.5); F.title('e2.because-0.3', 't1-0.4', 'למה היא לא נמסה?', ['כי היא זוהרת'], { y: 450, s: 120 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch5/arcjet', { z: [1.05, 1.12], dim: 0.68 }); F.take('t4-0.2', [['t1.one', 'הכול זוהר', 'וככל שחם יותר, הגלים קצרים יותר.'], ['t2.two', 'קצת יותר חם, הרבה יותר אור', 'הטמפרטורה בחזקת ארבע.'], ['t3.three', 'בשמש, גוף נעצר באיזון', 'כשיוצא ממנו בדיוק מה שנכנס.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [560, 420, 60], draw: function () { F.space(); F.sim('t3-glow', { k: 'z', st: [['t4-0.3', { T: 5772 }], ['t4+1', { T: 5772 }], ['t4+6', { T: 310 }]], a: 't4-0.3' }); } }
    ];
  }
});
