/* Chapter 5, topic 5: the first flight of the Space Shuttle. Why it opened two doors before anything else, and what a bath, a bad day and one stuck switch have to do with it. */
FILM({
  name: 'למה דלת סגורה מסיימת טיסה לחלל?',
  about: 'אפריל 1981, הטיסה הראשונה של מעבורת החלל. שעתיים אחרי השיגור פותחים דלתות ענקיות, אף שאין מה לשחרר. אם הן לא נפתחות, חוזרים הביתה באותו יום. בדרך לתשובה: מאזן החום, היום החם והיום הקר, ומתג אחד שנתקע.',
  sources: ['NASA: Space Shuttle Mission STS-1 Press Kit, April 1981', 'NASA: 40 Years Ago: STS-1, the First Flight of the Space Shuttle', 'NASA: STS-1 File Footage for 40th Anniversary (KSC, 2021)', 'Report of the Apollo 13 Review Board, NASA, June 1970'],
  rate: '-7%',
  clips: {
    fire: { url: 'https://images-assets.nasa.gov/video/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary~orig.mp4', a: 33, d: 4.6, crop: '900:506:190:110', credit: 'NASA' },
    rise: { url: 'https://images-assets.nasa.gov/video/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary~orig.mp4', a: 42.6, d: 7.6, crop: '900:506:190:190', credit: 'NASA' },
    cabin: { url: 'https://images-assets.nasa.gov/video/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary~orig.mp4', a: 90.2, d: 6, crop: '980:551:140:90', credit: 'NASA' },
    land: { url: 'https://images-assets.nasa.gov/video/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary/KSC-20210325-MH-JRS01_0001-STS-1_File_Footage_for_40th_Anniversary~orig.mp4', a: 108.2, d: 5.4, crop: '900:506:190:130', credit: 'NASA' }
  },
  music: [[0, 'drive'], ['o2-0.4', 'float'], ['o3-0.4', 'title'], ['a1-0.4', 'tense'], ['b1-0.4', 'walk'], ['c1-0.4', 'dark'], ['c2-0.4', 'walk'], ['d1-0.4', 'float'], ['e1-0.4', 'tense'], ['f1-0.4', 'wonder'], ['f2-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['rumble', 0.2, 'o1.crew-0.4'], ['room', 'o1.crew-0.4', 'o1.young-0.6'], ['tick', 'o2.job'], ['tick', 'o2.metres'], ['thud', 'o2.home'], ['thud', 'o3.why+0.2'], ['thud', 'a1.heat'], ['tick', 'a1.out'], ['thud', 'a1.trapped'], ['hiss', 'b1.bath-0.4', 'b1.stops'], ['thud', 'b1.stops'], ['tick', 'b1.temperature'],
    ['tick', 'b2.tap'], ['tick', 'b2.hole'], ['thud', 'b2.balance'], ['whoosh', 'b2.more-0.4', 2], ['thud', 'c1.breaks'], ['whoosh', 'c1.know', 2.4], ['thud', 'c1.two'], ['tick', 'c2.hot'], ['tick', 'c2.cold'], ['tick', 'c2.heaters'], ['tick', 'n1.radiator'], ['tick', 'n1.blanket'], ['tick', 'n1.sum'], ['tick', 'n1.inside'], ['thud', 'n1.missing'], ['tick', 'n1.fifty'],
    ['whoosh', 'd1.shadow-0.6', 2.4], ['tick', 'd1.half'], ['tick', 'e1.switch'], ['thud', 'e1.stuck'], ['hiss', 'e1.hours', 'e1.burned+0.8'], ['rumble', 'e1.exploded-0.3', 2.6], ['tick', 'e1.pair'], ['whoosh', 'g1.open-0.8', 3], ['rumble', 'g2.landed-1.4', 2.6], ['thud', 'f2.because'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'April, nineteen eighty-one. For the first time, a ship with |wings| wings goes into orbit. It has never been in space before, not even |empty| empty. And there are two |crew| people inside. The commander is John |young| Young, who already drove a |drove| car on the Moon.',
      'אפריל 1981. בפעם הראשונה, ספינה עם כנפיים עולה למסלול. היא עוד לא הייתה בחלל אף פעם, גם לא ריקה. ובפנים יש שני אנשים. המפקד הוא ג\'ון יאנג, שכבר נהג במכונית על הירח.', 1.6],
    ['o2', 'Less than two hours after launch comes the first big |job| job. To open the two doors of the cargo bay, eighteen |metres| metres long. There is no |satellite| satellite to release. Nobody is going outside. And still, the plan is |plan| clear. If the doors do not open, the crew comes |home| home, the same day.',
      'פחות משעתיים אחרי השיגור מגיעה המשימה הגדולה הראשונה. לפתוח את שתי הדלתות של תא המטען, באורך 18 מטר. אין לוויין לשחרר. אף אחד לא יוצא החוצה. ובכל זאת, התוכנית ברורה. אם הדלתות לא נפתחות, הצוות חוזר הביתה, באותו יום.', 1.6],
    ['o3', 'So |why| why does a closed door end a flight to space?',
      'אז למה דלת סגורה מסיימת טיסה לחלל?', 2.6],
    ['a1', 'It is easy to think that space is |cold| cold, so a ship in space cools down by itself. But look |inside| inside. Computers, motors, two people. Every watt they use ends as |heat| heat. There is no air outside to carry it away. And the whole ship is wrapped in tiles, built to keep the fire of the return |out| out. So they also keep the heat |trapped| in.',
      'קל לחשוב שבחלל קר, ולכן ספינה בחלל מתקררת לבד. אבל הביטו פנימה. מחשבים, מנועים, שני אנשים. כל ואט שהם צורכים נגמר כחום. בחוץ אין אוויר שייקח אותו. וכל הספינה עטופה באריחים, שנבנו כדי להשאיר את האש של החזרה בחוץ. אז הם גם משאירים את החום בפנים.', 2.0],
    ['b1', 'Think of a |bath| bath, with an open tap, and a hole at the bottom. The water |rises| rises. The higher it is, the |harder| harder it pushes through the hole. Until what goes out is exactly what comes in. And there it |stops| stops. In a spacecraft, the height of the water is the |temperature| temperature. It always finds a balance. The engineers only choose |where| where.',
      'חשבו על אמבטיה, עם ברז פתוח וחור בתחתית. המים עולים. ככל שהם גבוהים יותר, הם נדחפים חזק יותר דרך החור. עד שיוצא בדיוק מה שנכנס. ושם הם נעצרים. בחללית, גובה המים הוא הטמפרטורה. היא תמיד מוצאת איזון. המהנדסים רק בוחרים איפה.', 2.2],
    ['b2', 'On our satellite, the |tap| tap is two hundred watts from inside, and thirty more from the Earth. The |hole| hole is the radiator, a part of the wall that we left without a blanket. The balance is at twenty-one |balance| degrees. Add another hundred |more| watts, and it climbs to forty-seven.',
      'בלוויין שלנו הברז הוא 200 ואט מבפנים, ועוד 30 מכדור הארץ. החור הוא המקרן, חלק מהדופן שהשארנו בלי שמיכה. האיזון הוא ב-21 מעלות. הוסיפו עוד 100 ואט, והוא עולה ל-47.', 2.0],
    ['c1', 'Twenty-one degrees, every day. It sounds |safe| safe. Until a bad day. Something |breaks| breaks, and the computer turns off almost everything. A hundred and twenty-five |left| watts are left. The radiator does not |know| know. It goes on shining, and our satellite falls to minus |minus| three. And already at plus |two| two, the fuel in its tank turns to ice.',
      '21 מעלות, בכל יום. נשמע בטוח. עד שמגיע יום רע. משהו מתקלקל, והמחשב מכבה כמעט הכול. נשארים 125 ואט. המקרן לא יודע. הוא ממשיך לפלוט, והלוויין שלנו יורד למינוס 3. וכבר ב-2 מעלות מעל האפס, הדלק במכל שלו קופא.', 1.8],
    ['c2', 'That is why engineers never design one satellite. They design |pair| two. The |hot| hot day, when everything works. And the |cold| cold day, when almost nothing does. The radiator is for the hot one. The |heaters| heaters are for the cold one.',
      'לכן מהנדסים אף פעם לא מתכננים לוויין אחד. הם מתכננים שניים. היום החם, כשהכול עובד. והיום הקר, כשכמעט כלום לא עובד. המקרן הוא ליום החם. המחממים הם ליום הקר.', 2.0],
    ['n1', 'Let us count the heating for the cold day. The battery needs at least |ten| ten degrees. At ten, the radiator sends out a hundred and forty-five |radiator| watts. Seventeen more leak through the |blanket| blanket. Together, a hundred and |sum| sixty-two. Inside, we make only a hundred and twenty-|inside| five. Thirty-seven are |missing| missing. So we install |fifty| fifty, and sleep well.',
      'בואו נספור את החימום של היום הקר. הסוללה צריכה לפחות 10 מעלות. ב-10 מעלות המקרן שולח החוצה 145 ואט. עוד 17 דולפים דרך השמיכה. ביחד, 162. בפנים נוצרים רק 125. חסרים 37. אז מתקינים 50, וישנים בשקט.', 2.2],
    ['d1', 'And we have one more friend. |mass| Mass. In every orbit there are thirty-five minutes of |shadow| shadow. The wings, thin as cardboard, fall from forty-nine degrees to minus ninety-|wings| seven. The heavy body moves by about |half| half a degree. If the heaters ever fail, this mass gives us almost a |day| day to repair.',
      'ויש לנו עוד חבר אחד. המסה. בכל הקפה יש 35 דקות של צל. הכנפיים, דקות כמו קרטון, יורדות מ-49 מעלות למינוס 97. הגוף הכבד זז בערך בחצי מעלה. אם המחממים לא נדלקים, המסה הזאת נותנת לנו כמעט יממה לתקן.', 2.0],
    ['e1', 'A heater is the simplest part on board. A thin |wire| wire, and a |switch| switch that opens when it is warm enough. But in nineteen seventy, one such switch got |stuck| stuck. A tank was heated for eight |hours| hours, and the cover of its wires |burned| burned. Nobody noticed. Weeks later, on the way to the Moon, that tank |exploded| exploded. This was Apollo thirteen. So today there are always two |pair| switches, one after the other.',
      'מחמם הוא החלק הפשוט ביותר בלוויין. חוט דק, ומתג שנפתח כשכבר חם מספיק. אבל ב-1970 מתג כזה נתקע. מכל אחד חומם שמונה שעות, והציפוי של החוטים שלו נשרף. אף אחד לא שם לב. שבועות אחר כך, בדרך לירח, המכל הזה התפוצץ. זו הייתה אפולו 13. לכן היום יש תמיד שני מתגים, אחד אחרי השני.', 2.2],
    ['f1', 'And now, back to |columbia| Columbia. Behind the tiles the tap is open, thousands of watts. And the hole is on the |inner| inner side of the doors. There it can look at space, and on the way home, hide from the fire. With the doors |closed| closed, there is only water that boils and is thrown away, until it runs out.',
      'ועכשיו, בחזרה לקולומביה. מאחורי האריחים הברז פתוח, אלפי ואטים. והחור נמצא בצד הפנימי של הדלתות. שם הוא יכול להביט בחלל, ובדרך הביתה להתחבא מהאש. כשהדלתות סגורות יש רק מים שמרתיחים וזורקים החוצה, עד שהם נגמרים.', 1.2],
    ['g1', 'That day, the doors |open| opened. And the heat went |went| out.',
      'באותו יום הדלתות נפתחו. והחום יצא.', 2.4],
    ['g2', 'The two stayed for two |days| days, and landed on |landed| wheels.',
      'השניים נשארו יומיים, ונחתו על גלגלים.', 1.4],
    ['f2', 'A closed door ends the flight, |because| because the door is the |radiator| radiator.',
      'דלת סגורה מסיימת את הטיסה, כי הדלת היא המקרן.', 2.4],
    ['t1', 'Three things to take with you. |one| The temperature stops where what goes out is what comes in.',
      'שלושה דברים לקחת. הטמפרטורה נעצרת במקום שבו יוצא מה שנכנס.', 0.8],
    ['t2', '|two| We design for two days. A radiator for the hot one, heaters for the cold one.',
      'מתכננים לשני ימים. מקרן ליום החם, מחממים ליום הקר.', 0.8],
    ['t3', '|three| And mass buys |time| time.',
      'והמסה קונה זמן.', 1.2],
    ['t4', 'Now cut the radiator of our satellite in half, and see where the balance |goes| goes.',
      'עכשיו חתכו את המקרן של הלוויין שלנו לחצי, ותראו לאן זז האיזון.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, H = window.Heat, X = F.x, HOT = '#ff8a4c';

    /* the Shuttle over the Earth. o: the doors (open 0..1, glass 0..1), trap: how much heat runs about inside, out: how much leaves the radiators, boil: steam at the tail */
    function ship(o) {
      var mid = null; F.sat({ sat: null, items: P.shuttle({ open: o.open, glass: o.glass, heat: o.heat, rad: o.out ? S.mixHex('#cfd9e6', HOT, 0.6 * o.out) : null, glow: o.out || 0 }), under: [-40, 16, 62, 476], clouds: 0.7,
        cam: { yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: 30, at: o.at || [0, 0, -0.1], shift: o.shift || [-0.17, -0.02] }, sun: S.unit([0.5, -0.62, -0.6]), shine: 0.5, amb: 0.14, shadow: 6, over: function (c, cam) {
          var i, k, a, b;
          if (o.trap > 0) for (i = 0; i < 7; i++) { k = F.clamp(o.trap * 7 - i); if (k <= 0) continue; c.globalAlpha = k; var x = 1.95 - 0.62 * i, s = i % 2 ? 1 : -1, f = [x, -0.3 * s, 0.42], g = [x - 0.16, 0.26 * s, -0.6], e = [x - 0.32, 0.58 * s, 0.12]; H.ray3(c, cam, f, g, HOT, 2.6, F.t * 1.5 + i * 0.3, { amp: 3.4, len: 13 }); H.ray3(c, cam, g, e, HOT, 2.6, F.t * 1.5 + i * 0.3, { amp: 3.4, len: 13 }); c.globalAlpha = 1; }
          if (o.out > 0) { c.globalAlpha = o.out; for (i = 0; i < 6; i++) [1, -1].forEach(function (s) { var x = 1.9 - 0.74 * i, L = 0.5 + 0.75 * o.out; H.ray3(c, cam, [x, 0.93 * s, 0.42], [x, (0.93 + L * 0.72) * s, 0.42 - L * 0.72], HOT, 3, F.t * 1.5 + i * 0.2, { amp: 4, len: 15 }); }); c.globalAlpha = 1; }
          if (o.boil > 0) for (i = 0; i < 46; i++) { var r = Math.sin(i * 12.9898) * 43758.5453, r2 = Math.sin(i * 78.233) * 24634.6345; r -= Math.floor(r); r2 -= Math.floor(r2); var q = (F.t * 0.55 + r) % 1, p = cam.at([-3.1 - 0.5 * q * (r2 - 0.3), -0.78 - 2.1 * q, -0.1 + 0.55 * q * (r - 0.5)]); if (p) { c.fillStyle = 'rgba(235,244,255,' + (0.42 * o.boil * (1 - q)).toFixed(3) + ')'; c.beginPath(); c.arc(p[0], p[1], 1.5 + 8 * q, 0, 7); c.fill(); } }
          if (o.ruler > 0) { a = cam.at([2.29, -0.7, -1.02]); b = cam.at([-2.27, -0.7, -1.02]); if (a && b) { var n = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(n[0], n[1]), u = [-n[1] / l * 7, n[0] / l * 7], e2 = [a[0] + n[0] * o.ruler, a[1] + n[1] * o.ruler]; c.strokeStyle = '#ffc861'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0] - u[0], a[1] - u[1]); c.lineTo(a[0] + u[0], a[1] + u[1]); c.moveTo(a[0], a[1]); c.lineTo(e2[0], e2[1]); c.moveTo(e2[0] - u[0], e2[1] - u[1]); c.lineTo(e2[0] + u[0], e2[1] + u[1]); c.stroke(); mid = [(a[0] + b[0]) * 1.25, (a[1] + b[1]) * 1.25]; } }
        } }); return mid;
    }

    /* a bath: the tap gives the same all the time, and the higher the water, the more goes out below. u: the height of the water, 1 = the balance; hole: how large, 1 = as at the start */
    function bath(u, hole) {
      var L = 230, R = 1010, T = 330, B = 742, q = 96, lev = B - 10 - 262 * u, tx = 366, hx = 800, w = 9 + 17 * hole, i, g, x;
      function wall() { X.beginPath(); X.moveTo(L, T); X.lineTo(L, B - q); X.quadraticCurveTo(L, B, L + q, B); X.lineTo(R - q, B); X.quadraticCurveTo(R, B, R, B - q); X.lineTo(R, T); }
      X.save(); g = X.createLinearGradient(0, 230, 0, lev + 6); g.addColorStop(0, 'rgba(205,238,255,.95)'); g.addColorStop(1, 'rgba(140,205,255,.8)'); X.fillStyle = g; X.fillRect(tx - 14, 226, 28, lev - 220);
      X.save(); wall(); X.closePath(); X.fillStyle = 'rgba(255,255,255,.05)'; X.fill(); X.clip(); g = X.createLinearGradient(0, lev, 0, B); g.addColorStop(0, 'rgba(120,200,255,.9)'); g.addColorStop(1, 'rgba(36,92,190,.8)'); X.fillStyle = g; X.beginPath(); X.moveTo(L, B);
      for (i = 0; i <= 90; i++) { x = L + (R - L) * i / 90; X.lineTo(x, lev + 4 * Math.sin(i * 0.42 + F.t * 2.6) + 9 * Math.exp(-Math.pow((x - tx) / 74, 2)) * Math.sin(F.t * 11 + i * 0.9)); } X.lineTo(R, B); X.closePath(); X.fill();
      for (i = 0; i < 9; i++) { var z = (F.t * 0.8 + i / 9) % 1; F.dot(tx + 40 * Math.sin(i * 2.4) * z, Math.min(B - 20, lev + 18 + 90 * z), 5 * (1 - z) + 1.5, '#e8f7ff', { al: 0.5 * (1 - z) }); } X.restore();
      /* what goes out: the wider and the faster, the more */
      var v = Math.sqrt(Math.max(0, u)); g = X.createLinearGradient(0, B, 0, B + 134); g.addColorStop(0, 'rgba(90,160,240,' + (0.35 + 0.6 * v) + ')'); g.addColorStop(1, 'rgba(120,195,255,0)'); X.fillStyle = g; X.fillRect(hx - w * (0.35 + 0.65 * v), B - 4, 2 * w * (0.35 + 0.65 * v), 138);
      X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 10; X.strokeStyle = 'rgba(255,255,255,.94)'; X.beginPath(); X.moveTo(L - 26, T); X.lineTo(L, T); X.lineTo(L, B - q); X.quadraticCurveTo(L, B, L + q, B); X.lineTo(hx - w - 7, B); X.stroke(); X.beginPath(); X.moveTo(hx + w + 7, B); X.lineTo(R - q, B); X.quadraticCurveTo(R, B, R, B - q); X.lineTo(R, T); X.lineTo(R + 26, T); X.stroke();
      /* the tap */
      X.lineWidth = 38; X.strokeStyle = '#aeb8c8'; X.beginPath(); X.moveTo(120, 150); X.lineTo(tx - 46, 150); X.quadraticCurveTo(tx, 150, tx, 196); X.lineTo(tx, 214); X.stroke(); X.lineWidth = 10; X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.moveTo(120, 141); X.lineTo(tx - 46, 141); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#aeb8c8'; X.beginPath(); X.moveTo(236, 132); X.lineTo(236, 98); X.moveTo(198, 92); X.lineTo(274, 92); X.stroke(); X.restore(); return lev;
    }
    /* in and out, as two bars that grow from the right */
    function bars(v, al, done) { [['נכנס', 1, C.sun, 290], ['יוצא', v, done > 0.5 ? C.mint : C.coral, 480]].forEach(function (r) { F.text(r[0], 1790, r[3], { s: 72, w: 700, a: 'right', c: r[2], al: al }); X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.13)'; X.fillRect(1790 - 480, r[3] + 30, 480, 30); X.fillStyle = r[2]; X.fillRect(1790 - 480 * r[1], r[3] + 30, 480 * r[1], 30); X.restore(); }); }

    /* our satellite in a glass box, the color of its temperature, and its radiator that shines. T: degrees, w: how much is on */
    function mine(T, o) {
      var col = H.col(T); F.sat({ sat: null, items: S.sat({ open: 1, wing: 0, rad: 0.6, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : col; } }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, 0.75]), c: col, e: col, ek: 0.4, r: 0.6 }]),
        cam: { yaw: o.yaw, pitch: 14, dist: 5, fov: 34, at: [0, -0.15, 0], shift: [-0.19, 0.01] }, sun: [0.3, 0.8, -0.6], shine: 0.35 - 0.25 * o.off, amb: 0.3 - 0.12 * o.off, stars: 1,
        over: function (c, cam) { var i, j, k = Math.pow((T + 273) / 294, 4); for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) H.ray3(c, cam, [i * 0.27, -0.56, j * 0.26], [i * 0.36, -0.7 - 0.85 * k, j * 0.36], HOT, 3 * k, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); } });
    }

    /* a heater with its switches: a wire loop around a tank. sw: how open each switch is (0 closed, 1 open), bad: which one is stuck, T: degrees of the tank, on: 0..1 */
    function loop(o) {
      var L = 230, R = 1010, T = 250, B = 780, n = o.sw.length, i, x, col = o.burn ? S.mixHex('#ffffff', '#5b4a44', o.burn) : null, wire = col ? 'rgb(' + col.map(function (z) { return Math.round(z * 255); }).join(',') + ')' : 'rgba(255,255,255,.9)', at = n === 1 ? [620] : [440, 800];
      X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 9; X.strokeStyle = wire;
      X.beginPath(); X.moveTo(at[0] - 80, T); X.lineTo(L, T); X.lineTo(L, B); X.lineTo(330, B); X.stroke(); X.beginPath(); X.moveTo(at[n - 1] + 80, T); X.lineTo(R, T); X.lineTo(R, B); X.lineTo(910, B); X.stroke(); if (n > 1) { X.beginPath(); X.moveTo(at[0] + 80, T); X.lineTo(at[1] - 80, T); X.stroke(); }
      /* the heater under the tank */
      X.beginPath(); X.moveTo(330, B); for (i = 0; i < 12; i++) X.lineTo(330 + 48.3 * (i + 0.5), B + (i % 2 ? 26 : -26)); X.lineTo(910, B); X.strokeStyle = o.on > 0.02 ? 'rgba(255,' + Math.round(200 - 70 * o.on) + ',' + Math.round(150 - 90 * o.on) + ',1)' : 'rgba(255,255,255,.5)'; if (o.on > 0.02) { X.shadowColor = HOT; X.shadowBlur = 46 * o.on; } X.lineWidth = 11; X.stroke(); X.shadowBlur = 0;
      /* the tank */
      var g = X.createLinearGradient(330, 0, 910, 0), a = H.css(o.T, 0.95), b = H.css(o.T, 0.45); g.addColorStop(0, b); g.addColorStop(0.35, a); g.addColorStop(1, b); X.fillStyle = g; X.beginPath(); X.moveTo(430, 400); X.lineTo(810, 400); X.quadraticCurveTo(920, 400, 920, 510); X.lineTo(920, 600); X.quadraticCurveTo(920, 710, 810, 710); X.lineTo(430, 710); X.quadraticCurveTo(320, 710, 320, 600); X.lineTo(320, 510); X.quadraticCurveTo(320, 400, 430, 400); X.closePath(); X.fill(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.65)'; X.stroke();
      if (o.on > 0.02) for (i = 0; i < 5; i++) H.ray(X, 400 + i * 110, B - 34, 400 + i * 110, 640, HOT, 6 * o.on, F.t * 1.4 + i * 0.3, { amp: 9, len: 34 });
      at.forEach(function (x, k) { var bad = o.bad === k, an = -0.62 * o.sw[k], c = bad ? C.coral : C.mint; X.lineWidth = 13; X.strokeStyle = c; X.beginPath(); X.moveTo(x - 80, T); X.lineTo(x - 80 + 160 * Math.cos(an), T + 160 * Math.sin(an)); X.stroke(); F.dot(x - 80, T, 17, '#ffffff'); F.dot(x + 80, T, 17, bad ? C.coral : '#ffffff', { glow: bad ? 30 : 0 }); });
      X.restore();
    }

    return [
      /* ---- the event: the first flight ---- */
      { a: 0, fi: 1, draw: function () { F.clip('fire', { speed: 0.82, z: 1.03 }); F.shade('r', 0.45); F.say(0.9, 'o1.wings-1.4', ['12 באפריל 1981'], { y: 470, s: 96, cs: [C.sun] }); } },
      { a: 'o1.wings-1.2', fi: 0.6, draw: function () { F.clip('rise', { speed: 0.86 }); F.shade('r', 0.45); F.say('o1.wings-0.2', 'o1.empty-1.6', ['הספינה הראשונה', 'עם כנפיים במסלול'], { y: 440, s: 82 }); F.say('o1.empty-1.1', 'o1.crew-0.9', ['היא עוד לא', 'הייתה בחלל'], { y: 440, s: 92, cs: [null, C.sun] }); } },
      { a: 'o1.crew-0.7', fi: 0.7, draw: function () { F.clip('cabin', { speed: 0.7 }); F.shade('r', 0.5); F.say('o1.crew-0.2', 'o1.young-1.1', ['ובפנים', 'שני אנשים'], { y: 440, s: 96 }); } },
      { a: 'o1.young-0.9', fi: 0.8, draw: function () { F.photo('film/sts1-crew.jpg', { z: [1.72, 1.84], x: 0.04, y: 0.12, flat: true, dim: 0.08 }); F.shade('r', 0.62); F.say('o1.young-0.4', 'o2-0.4', ['ג\'ון יאנג', 'כבר נהג על הירח'], { y: 250, s: 80, cs: [C.sun] }); var k = F.go('o1.drove-0.9', 'o1.drove+0.1'); F.port('film/young-moon.jpg', [1500, 640, 210 * k], { z: 1.35, x: 0.55, y: 0.3 }); } },
      /* ---- the doors ---- */
      { a: 'o2-0.4', fi: 0.9, draw: function () {
        var u = F.lin('o2-0.4', 'o3'), k = F.go('o2.metres-1.2', 'o2.metres+0.2') * (1 - F.go('o2.satellite-0.6', 'o2.satellite')), m = ship({ open: 0, yaw: -62 + 26 * u, pitch: 30 - 4 * u, dist: 15.5, ruler: k }); if (m && k > 0.5) F.text('18 מטר', m[0] - 130, m[1] - 70, { s: 66, w: 800, a: 'center', c: C.sun, al: F.clamp(k * 3 - 2) });
        F.shade('r', 0.35); F.say('o2.job-0.3', 'o2.metres-1.3', ['המשימה הראשונה:', 'לפתוח דלתות'], { y: 230, s: 80, cs: [null, C.sun] }); F.say('o2.satellite-0.3', 'o2.plan-0.5', ['אין לוויין לשחרר', 'אף אחד לא יוצא'], { y: 230, s: 80 }); F.say('o2.plan-0.1', 'o3-0.4', ['לא נפתחות?', 'הביתה, באותו יום'].map(function (l, i) { return i ? l : 'הדלתות לא נפתחות:'; }), { y: 230, s: 80, cs: [null, C.coral] });
      } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { F.photo('film/shuttle-dawn.jpg', { z: [1.02, 1.12], y: 0.5, flat: true, b: 'a1-0.4' }); F.shade('r', 0.4); F.title('o3.why-0.4', 'a1-0.4', 'החידה', ['למה דלת סגורה', 'מסיימת טיסה לחלל?'], { y: 300, s: 100 }); } },
      /* ---- the wrong idea: it will cool down by itself ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var u = F.lin('a1-0.4', 'b1'), g = F.go('a1.inside-0.5', 'a1.inside+0.9'), h = F.go('a1.inside+1', 'a1.heat+0.6'), tr = F.go('a1.heat-1.2', 'a1.trapped'); ship({ open: 0, glass: g, heat: 0.75 * h, trap: tr, yaw: -52 + 10 * u, pitch: 38, dist: 15.5 - 2.4 * F.go('a1.inside-1', 'a1.heat') }); F.shade('r', 0.35);
        var al = F.io('a1.cold-0.6', 'a1.heat-1.2', 0.5); if (al > 0) { F.text('בחלל קר,', 1790, 250, { s: 84, w: 700, a: 'right', al: al }); F.text('אז הכול מתקרר', 1790, 356, { s: 84, w: 700, a: 'right', al: al }); var k = F.go('a1.inside-0.7', 'a1.inside-0.1'); if (k > 0) { X.save(); X.globalAlpha *= al; X.strokeStyle = C.coral; X.lineWidth = 10; X.lineCap = 'round'; X.beginPath(); X.moveTo(1800, 330); X.lineTo(1800 - 570 * k, 330); X.stroke(); X.restore(); } }
        F.say('a1.heat-0.5', 'a1.out-3.2', ['כל ואט', 'נגמר כחום'], { y: 250, s: 92, cs: [null, C.coral] }); F.say('a1.out-2.6', 'b1-0.4', ['האש נשארת בחוץ'], { y: 250, s: 80 }); F.say('a1.trapped-0.7', 'b1-0.4', ['והחום נשאר בפנים'], { y: 356, s: 80, cs: [C.coral] });
      } },
      /* ---- the bath ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        F.space(); var s = F.lin('b1.bath+0.4', 'b1.stops'), rise = 0.12 + 0.88 * (1 - Math.exp(-3.4 * s * s * (1.6 - 0.6 * s))) / (1 - Math.exp(-3.4)), big = F.go('b1.where-0.5', 'b1.where+1.4'), hole = 1 + 0.75 * big, u = rise * (1 - 0.43 * big), al = F.io('b1.rises-0.4', 'b1.temperature-1.5', 0.6), done = F.go('b1.stops-0.5', 'b1.stops'), lev = bath(u, hole);
        bars(Math.min(1, rise), al, done); F.say('b1.stops-0.1', 'b1.temperature-1.5', ['איזון'], { y: 730, s: 130, cs: [C.mint] });
        var k = F.go('b1.temperature-1', 'b1.temperature'); if (k > 0) { P.thermo(F, 1112, 292, 380, 21 * u, { lo: 0, hi: 40, al: k }); F.say('b1.temperature-0.8', 'b1.where-1.9', ['גובה המים הוא', 'הטמפרטורה'], { y: 410, s: 84, cs: [null, C.sun] }); F.term('b1.where-1.6', 'b2-0.4', 'מאזן חום', ['הוא תמיד מוצא איזון.', 'אנחנו בוחרים איפה.'], { y: 420, s: 108 }); }
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t5-balance', { st: [['b2-0.4', { q: 200, a: 0.6, now: 1 }], ['b2.more-0.5', { q: 200, a: 0.6, now: 1 }], ['b2.more+1.8', { q: 300, a: 0.6, now: 1 }]], a: 'b2-0.4', box: [215, 6, 1490, 838] }); } },
      /* ---- the bad day ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        var u = F.lin('c1-0.4', 'c2'), off = F.go('c1.breaks-0.2', 'c1.left-0.4'), T = 21 - 24 * F.go('c1.know-0.4', 'c1.minus+0.1'), al = F.io('c1.left-1.6', null, 0.6); mine(T, { yaw: -58 + 14 * u, off: off }); F.shade('r', 0.4);
        F.say('c1-0.1', 'c1.breaks-1.2', ['21 מעלות.', 'נשמע בטוח'], { y: 220, s: 88, cs: [C.mint] }); F.say('c1.breaks-0.4', 'c1.left-1.9', ['תקלה.', 'כמעט הכול כבה'], { y: 220, s: 88, cs: [C.coral] }); F.say('c1.left-1.5', 'c1.know-0.6', ['נשארו', '125 ואט'], { y: 220, s: 88, cs: [null, C.sun] }); F.say('c1.know-0.3', 'c1.two-1.3', ['המקרן', 'לא יודע'], { y: 220, s: 88 }); F.say('c1.two-0.9', 'c2-0.4', ['ב-2 מעלות', 'הדלק קופא'], { y: 220, s: 88, cs: [null, C.ice] });
        P.thermo(F, 1450, 420, 320, T, { lo: -20, hi: 40, ok: [10, 30], al: al, s: 76 });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t5-cases', { st: [['c2-0.4', { a: 0.6, h: 0 }], ['c2.heaters-0.6', { a: 0.6, h: 0 }], ['c2.heaters+1.4', { a: 0.6, h: 50 }]], a: 'c2-0.4', box: [215, 6, 1490, 838] }); } },
      /* ---- one number, step by step ---- */
      { a: 'n1-0.4', fi: 0.9, draw: function () {
        F.photo('ch5/station', { z: [1.04, 1.12], dim: 0.74 }); F.say('n1+0.2', 'n1.radiator-3', ['כמה חימום', 'צריך ביום הקר'], { y: 420, s: 96 });
        F.sum('d1-0.4', [['n1.radiator-1.4', 'המקרן שולח', '145', 'ואט'], ['n1.blanket-0.6', 'דרך השמיכה', '17', 'ואט'], ['n1.sum-0.6', 'ביחד יוצאים', '162', 'ואט'], ['n1.inside-0.9', 'נוצרים בפנים', '125', 'ואט'], ['n1.missing-0.5', 'חסרים', '37', 'ואט']], { y: 236, step: 114, wide: 900 }); F.text('מתקינים 50', 1790, 832, { s: 78, w: 800, a: 'right', c: C.mint, al: F.io('n1.fifty-0.3', 'd1-0.4', 0.5) });
      } },
      /* ---- mass buys time ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.photo('ch5/sunset', { z: [1.04, 1.12], b: 'd1.shadow' }); F.shade('r', 0.5); F.say('d1.mass-0.2', 'd1.shadow-2.3', ['המסה'], { y: 470, s: 150, cs: [C.sun] }); F.num('d1.shadow-1.8', 'd1.shadow+0.6', '35', 'דקות של צל בכל הקפה', { y: 520, s: 230 }); } },
      { a: 'd1.shadow+0.5', fi: 0.9, draw: function () { F.space(); F.sim('t5-orbit', { st: [['d1.shadow+0.5', { w: 96, at: 'day' }], ['d1.shadow+1.4', { w: 110 }], ['d1.wings+0.2', { w: 240, ease: 'lin' }], ['d1.half+2', { w: 240 }]], a: 'd1.shadow+0.5', box: [195, 6, 1530, 861] }); } },
      { a: 'd1.half+1.7', fi: 0.9, draw: function () { F.photo('ch6/night-dish', { z: [1.04, 1.1], dim: 0.2 }); F.shade('r', 0.6); F.say('d1.day-1.4', 'e1-0.4', ['כמעט יממה', 'לתקן'], { y: 430, s: 116, cs: [C.mint] }); } },
      /* ---- a heater, a switch, and Apollo 13 ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () {
        F.space(); var k = F.lin('e1.switch-0.6', 'e1.stuck-2.4'), open = F.go('e1.switch-0.1', 'e1.switch+0.5'), st = F.t > F.at('e1.stuck-1.6'), hot = F.go('e1.stuck-0.6', 'e1.burned'), burn = F.go('e1.hours+0.2', 'e1.burned+0.6'), T = st ? 12 + 110 * hot : 9 + 7 * F.go('e1.wire-0.4', 'e1.switch+0.2'), on = st ? 1 : F.go('e1.wire-0.8', 'e1.wire') * (1 - open); loop({ sw: [st ? 0 : open], bad: st ? 0 : -1, T: T, on: on, burn: burn });
        F.say('e1+0.1', 'e1.switch-0.6', ['מחמם:', 'חוט דק'], { y: 330, s: 88, cs: [C.sun] }); F.say('e1.switch-0.5', 'e1.stuck-2.5', ['ומתג שנפתח', 'כשחם מספיק'], { y: 330, s: 84, cs: [C.mint] }); F.say('e1.stuck-2', 'e1.hours-1.7', ['1970', 'המתג נתקע'], { y: 330, s: 100, cs: [null, C.coral] }); F.say('e1.hours-1.3', 'e1.exploded-3.6', ['8 שעות חימום', 'החוטים נשרפו'], { y: 330, s: 84, cs: [C.coral, C.ink] });
      } },
      { a: 'e1.exploded-3.4', fi: 0.9, draw: function () { F.photo('film/apollo13.jpg', { z: [1.02, 1.12], y: 0.62, flat: true, b: 'e1.pair-2.6' }); F.shade('r', 0.6); F.say('e1.exploded-0.4', 'e1.pair-2.6', ['המכל התפוצץ', 'אפולו 13'], { y: 430, s: 92, cs: [C.coral] }); } },
      { a: 'e1.pair-2.4', fi: 0.8, draw: function () { F.space(); var o = F.go('e1.pair+0.1', 'e1.pair+0.8'); loop({ sw: [0, o], bad: 0, T: 15, on: 1 - o, burn: 0 }); F.say('e1.pair-0.6', 'f1-0.4', ['שני מתגים', 'אחד אחרי השני'], { y: 330, s: 88, cs: [C.mint] }); } },
      /* ---- back to the doors ---- */
      { a: 'f1-0.4', fi: 0.9, draw: function () {
        var u = F.lin('f1-0.4', 'g2'), op = F.go('g1.open-1.3', 'g1.open+1.5'), out = F.go('g1.open+0.7', 'g1.went+1.1'), boil = F.io('f1.closed+0.2', 'g1.open-0.9', 0.7), peek = F.go('f1.inner-0.9', 'f1.inner+0.3') * (1 - F.go('f1.closed-1.1', 'f1.closed-0.1')), g = F.io('f1-0.4', 'g1.open-1.3', 0.7) * (1 - peek);
        ship({ open: Math.max(op, 0.6 * peek), glass: g, heat: 0.75 * (1 - 0.85 * out), trap: (1 - op) * (1 - peek), out: out, boil: boil, yaw: -56 + 20 * u, pitch: 36 + 10 * F.go('f1.inner-1.2', 'f1.inner+0.4'), dist: 14.6 }); F.shade('r', 0.4);
        F.say('f1.columbia', 'f1.inner-1.3', ['אלפי ואטים', 'בפנים'], { y: 220, s: 84, cs: [C.coral] }); F.say('f1.inner-0.6', 'f1.closed-1', ['המקרנים בצד הפנימי', 'של הדלתות'], { y: 220, s: 74, cs: [C.sun] }); F.say('f1.closed-0.4', 'g1-0.4', ['דלתות סגורות:', 'רק מים שרותחים'], { y: 220, s: 74, cs: [C.coral] }); F.say('g1.went-0.5', 'g2-0.4', ['החום', 'יוצא לחלל'], { y: 220, s: 92, cs: [C.mint] });
      } },
      { a: 'g2-0.4', fi: 0.8, draw: function () { F.clip('land', { speed: 0.8 }); F.shade('r', 0.4); F.say('g2.days-0.2', 'f2-0.4', ['יומיים במסלול', 'ונחיתה על גלגלים'], { y: 230, s: 80 }); } },
      /* ---- the answer ---- */
      { a: 'f2-0.4', fi: 0.9, draw: function () { F.photo('film/shuttle-top.jpg', { z: [1.02, 1.14], y: 0.5, flat: true }); F.shade('r', 0.5); F.title('f2-0.1', 't1-0.4', 'למה דלת סגורה מסיימת טיסה?', ['כי הדלת', 'היא המקרן'], { y: 420, s: 120 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('film/columbia-bay.jpg', { z: [1.02, 1.08], flat: true, dim: 0.72 }); F.take('t4-0.2', [['t1.one', 'יוצא מה שנכנס', 'שם הטמפרטורה נעצרת.'], ['t2.two', 'מתכננים לשני ימים', 'מקרן ליום החם, מחממים ליום הקר.'], ['t3.three', 'המסה קונה זמן', 'הגוף הכבד כמעט לא מרגיש הקפה אחת.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [560, 420, 60], draw: function () { F.space(); F.sim('t5-balance', { k: 'z', st: [['t4-0.3', { q: 200, a: 0.6, now: 1 }], ['t4+2.6', { q: 200, a: 0.6, now: 1 }], ['t4+4', { q: 200, a: 0.5, now: 1 }]], a: 't4-0.3', box: [215, 6, 1490, 838] }); } }
    ];
  }
});
