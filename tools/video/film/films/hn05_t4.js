/* Chapter 5, topic 4: a broken fender on the Moon, and why a little dust was an emergency. Every surface has two numbers, a mirror tile is the coldest of all, and a layer of dark dust turns it into a heater. */
FILM({
  name: 'קצת אבק על הירח. למה זה מקרה חירום?',
  about: 'דצמבר 1972. פטיש תלש חצי כנף ממכונית שנסעה על הירח, ובזמן שהצוות ישן בנו ביוסטון כנף חדשה מארבע מפות. בדרך לתשובה: לכל משטח יש שני מספרים, זהב מתחמם בשמש ולבן מתקרר, ושכבה דקה של אבק הופכת מראה שמקררת למראה שמחממת.',
  sources: ['NASA: Duct Tape Saves the Day! (Apollo 17)', 'Smithsonian National Air and Space Museum: Duct Tape Auto Repair on the Moon', 'Ronald A. Creel: Coping with Dust for Extraterrestrial Exploration, 2017 (the mirrors of the rover on Apollo 15, 16 and 17)', 'LROC, Arizona State University: Lunokhod 2 Revisited', 'NASA Science: Moonlight'],
  rate: '-7%',
  clips: {
    drive: { url: 'https://images-assets.nasa.gov/video/jsc2023m000179_Lunar_Dust_is_Difficult_230928/jsc2023m000179_Lunar_Dust_is_Difficult_230928~orig.mp4', a: 45.95, d: 3.55, credit: 'NASA Johnson' },
    brush: { url: 'https://images-assets.nasa.gov/video/jsc2023m000179_Lunar_Dust_is_Difficult_230928/jsc2023m000179_Lunar_Dust_is_Difficult_230928~orig.mp4', a: 0.1, d: 4.6, crop: '1584:891:168:20', credit: 'NASA Johnson' },
    glove: { url: 'https://images-assets.nasa.gov/video/jsc2023m000179_Lunar_Dust_is_Difficult_230928/jsc2023m000179_Lunar_Dust_is_Difficult_230928~orig.mp4', a: 56.6, d: 2.5, crop: '1570:883:172:180', credit: 'NASA Johnson' }
  },
  music: [[0, 'float'], ['o2.hammer-0.4', 'tense'], ['o3.why-0.6', 'title'], ['a1-0.4', 'wonder'], ['a2-0.4', 'walk'], ['b1-0.4', 'float'], ['c1-0.4', 'walk'], ['c2-0.4', 'tense'], ['d1-0.4', 'dark'], ['e1-0.4', 'walk'], ['f1-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['rumble', 'o1', 'o1.fender'], ['thud', 'o2.hammer+0.1'], ['tick', 'o3.maps'], ['thud', 'o3.why+0.2'], ['tick', 'a1.gold'], ['thud', 'a1.hundred'], ['tick', 'a1.white'], ['tick', 'a2.takes'], ['tick', 'a2.gives'], ['tick', 'a2.names'], ['tick', 'b1.short'], ['tick', 'b1.longer'], ['tick', 'b2.silver'], ['tick', 'b2.glass'], ['thud', 'b2.seventeen'],
    ['tick', 'c1.sun'], ['tick', 'c1.in'], ['tick', 'c1.out'], ['tick', 'c1.room'], ['hiss', 'c2.dark+2.4', 'c2.five+0.6'], ['thud', 'c2.heats'], ['tick', 'd1.young'], ['thud', 'd2.wall'], ['whoosh', 'd2.closed-0.8', 1.6], ['whoosh', 'd2.opened-0.8', 1.6], ['tick', 'e1.half'], ['whoosh', 'e2.turn-0.6', 2.4], ['thud', 'f1.is'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'This is a |car| car, driving on the Moon, in nineteen seventy-two. There is no air here, so nothing stops the |dust| dust. Every wheel throws it up, and it rains back down. That is why, above each wheel, there is a |fender| fender, like on any car.',
      'זו מכונית שנוסעת על הירח, ב-1972. אין כאן אוויר, ולכן שום דבר לא עוצר את האבק. כל גלגל זורק אותו למעלה, והוא יורד כמו גשם. בגלל זה, מעל כל גלגל יש כנף, כמו בכל מכונית.', 1.4],
    ['o2', 'In December, on Apollo 17, a |hammer| hammer in Gene Cernan\'s pocket caught one of them, and tore half of it off. Now the dust came down on |everything| everything. He tried tape. But with dust on every surface, the |tape| tape did not hold.',
      'בדצמבר, באפולו 17, פטיש בכיס של ג\'ין סרנן נתפס באחת הכנפיים, ותלש חצי ממנה. עכשיו האבק ירד על הכול. הוא ניסה סרט הדבקה. אבל עם אבק על כל משטח, הסרט לא החזיק.', 1.6],
    ['o3', 'So while the crew slept, a team in |houston| Houston built a new fender, out of what was already on the Moon. Four |maps| maps, grey tape, and two clamps. So |why| why was a little dust such an emergency?',
      'אז בזמן שהצוות ישן, ביוסטון בנו כנף חדשה, ממה שכבר היה על הירח. ארבע מפות, סרט הדבקה אפור ושני מהדקים. אז למה קצת אבק היה מקרה חירום?', 2.6],
    ['a1', 'Start with a surprise. On the Moon, as in orbit, there is no air to cool you. Only your |surface| surface decides how hot the Sun makes you. You would think that something shiny stays cool. So here is a ball of polished |gold| gold, in full Sun. Two |hundred| hundred degrees. And a ball painted |white| white. Minus eighty-two.',
      'נתחיל בהפתעה. על הירח, כמו במסלול, אין אוויר שיקרר. רק פני השטח קובעים כמה השמש תחמם אתכם. נראה הגיוני שמשהו מבריק יישאר קריר. אז הנה כדור של זהב מבריק, מול השמש. 200 מעלות. וכדור צבוע בלבן. מינוס 82.', 2.4],
    ['a2', 'Every surface has |two| two numbers. How much sunlight it |takes| takes in. And how much heat it |gives| gives out. Gold takes in only a quarter. But it gives out almost |nothing| nothing, so what comes in, stays. White paint takes in a |fifth| fifth, and gives out ninety percent. Engineers call these numbers |names| absorptivity and emissivity.',
      'לכל משטח יש שני מספרים. כמה אור שמש הוא קולט. וכמה חום הוא פולט. הזהב קולט רק רבע. אבל הוא פולט כמעט כלום, אז מה שנכנס נשאר. צבע לבן קולט חמישית, ופולט תשעים אחוז. למספרים האלה קוראים מקדם בליעה ומקדם פליטה.', 2.0],
    ['b1', 'And the two can be so different, because these are two different |lights| lights. Sunlight comes in |short| short waves. The heat of a plate leaves in waves twenty times |longer| longer. In sunlight, white paint is |white| white. In its own heat, it is almost |black| black.',
      'והשניים יכולים להיות כל כך שונים, כי אלה שני סוגים של אור. אור השמש מגיע בגלים קצרים. החום של לוח יוצא בגלים ארוכים פי עשרים. באור השמש, צבע לבן הוא לבן. בחום של עצמו, הוא כמעט שחור.', 2.0],
    ['b2', 'The coldest of all is a |tile| mirror tile. A thin glass, and |silver| silver behind it. The silver throws the sunlight back. The |glass| glass gives out the heat. Eight percent in. |eighty| Eighty out. In full Sun, it stops at minus a hundred and |seventeen| seventeen. And mirrors like these cooled the |batteries| batteries of the car on the Moon.',
      'הקר מכולם הוא אריח מראה. זכוכית דקה, ומאחוריה כסף. הכסף מחזיר את אור השמש. הזכוכית פולטת את החום. שמונה אחוזים נכנסים. שמונים יוצאים. מול השמש הוא נעצר על מינוס 117. ומראות כאלה קיררו את הסוללות של המכונית על הירח.', 2.0],
    ['c1', 'Let us put numbers on it. One square metre of mirror, facing the Sun. Thirteen hundred and sixty-one |sun| watts arrive. Eight percent go |in| in: a hundred and nine. At twenty degrees, it sends |out| out three hundred and thirty-four. So there is |room| room for two hundred and twenty-five more, from the batteries.',
      'נשים על זה מספרים. מטר רבוע אחד של מראה, מול השמש. מגיעים 1,361 ואט. שמונה אחוזים נכנסים: 109. ב-20 מעלות יוצאים ממנה 334. אז נשאר מקום לעוד 225, מהסוללות.', 2.0],
    ['c2', 'Now, the |dust| dust. The Moon looks bright, but only against a black sky. Its dust is as |dark| dark as an old road. On the first mission with a car, dusty mirrors like these took in not eight percent, but forty-|five| five. Six hundred and twelve watts. Still, only three hundred and thirty-four go |still| out. The rest |stays| stays inside. The mirror does not cool the batteries any more. It |heats| heats them.',
      'ועכשיו, האבק. הירח נראה בהיר, אבל רק על רקע שמיים שחורים. האבק שלו כהה כמו כביש ישן. במשימה הראשונה עם מכונית, מראות מאובקות כאלה קלטו לא שמונה אחוזים, אלא 45. 612 ואט. ועדיין יוצאים רק 334. השאר נשאר בפנים. המראה כבר לא מקררת את הסוללות. היא מחממת אותן.', 2.2],
    ['d1', 'In Houston they |knew| knew. One of the team, John |young| Young, had driven on the Moon eight months before, and lost the |same| same fender. The crew brushed the dust off the mirrors. It did not |help| help. The batteries stayed hot.',
      'ביוסטון ידעו את זה. אחד מהצוות, ג\'ון יאנג, נהג על הירח שמונה חודשים קודם, ואיבד את אותה כנף. האסטרונאוטים הברישו את האבק מהמראות. זה לא עזר. הסוללות נשארו חמות.', 1.8],
    ['d2', 'And five months later, a Soviet rover touched the |wall| wall of a crater with its open lid. When the lid |closed| closed, the dust fell on the radiator. When it |opened| opened again, to the Sun, the rover overheated. That was the |end| end of it.',
      'וחמישה חודשים אחר כך, רכב סובייטי נגע בדופן של מכתש עם המכסה הפתוח שלו. כשהמכסה נסגר, האבק נפל על המקרן. כשהוא נפתח שוב, מול השמש, הרכב התחמם יותר מדי. זה היה הסוף שלו.', 2.2],
    ['e1', 'In orbit there is no dust. But |colours| colours change there too. Ultraviolet light, and vapours from the satellite itself, slowly darken them. White paint that took in a fifth takes in almost |half| half after seven years, and a satellite that was at nine degrees is now at thirty-|one| one. So you choose a colour by its |last| last day.',
      'במסלול אין אבק. אבל גם שם הצבעים משתנים. אור על-סגול, ואדים שיוצאים מהלוויין עצמו, מכהים אותם לאט. צבע לבן שקלט חמישית קולט אחרי שבע שנים כמעט חצי, ולוויין שהיה ב-9 מעלות נמצא עכשיו ב-31. לכן בוחרים צבע לפי היום האחרון שלו.', 2.0],
    ['e2', 'And when one side is always in the Sun, you can |turn| turn. On the way to the Moon, Apollo rolled slowly, like meat over a |fire| fire.',
      'וכשצד אחד תמיד בשמש, אפשר להסתובב. בדרך לירח אפולו הסתובבה לאט, כמו בשר על האש.', 2.2],
    ['f1', 'So a little dust was an emergency, because in space, colour |is| is the cooling. The fender of four maps |held| held to the end. The maps came back |home| home, and today they are in a museum.',
      'אז קצת אבק היה מקרה חירום, כי בחלל הצבע הוא הקירור. הכנף מארבע מפות החזיקה עד הסוף. המפות חזרו הביתה, והיום הן במוזיאון.', 2.2],
    ['t1', 'Three things to take with you. |one| Every surface has two numbers: how much sunlight it takes in, and how much heat it gives out.',
      'שלושה דברים לקחת. לכל משטח שני מספרים: כמה אור שמש הוא קולט, וכמה חום הוא פולט.', 0.8],
    ['t2', '|two| Sunlight and heat are two different lights. A surface can be white for one, and black for the other.',
      'אור השמש והחום הם שני סוגים של אור. משטח יכול להיות לבן לאחד, ושחור לאחר.', 0.8],
    ['t3', '|three| And colours age. Choose them by their last day.',
      'וצבעים מזדקנים. בוחרים אותם לפי היום האחרון.', 1.2],
    ['t4', 'Now take the point on the map of |coatings| coatings, and look for the coldest corner.',
      'עכשיו קחו את הנקודה במפת הציפויים, וחפשו את הפינה הקרה ביותר.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, X = F.x, BALL = [365, 4, 190, 190];
    function neg(v) { return '\u2066' + (v < 0 ? '\u2212' : '') + Math.abs(v) + '°\u2069'; }
    /* the ball of the topic's first demo, alone in a round window */
    function ball(c, m, a, al) { F.window(c, function () { X.save(); X.globalAlpha *= al == null ? 1 : al; F.sim('t4-map', { k: m, st: { m: m }, a: a, crop: BALL, box: [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]] }); X.restore(); }, { al: al }); }
    /* the two numbers of a surface: a ball, its temperature, and two bars. x: the right end of the panel */
    function two(x, m, name, T, a, e, col, p, pa, pe, nm) {
      if (p <= 0) return; X.save(); X.globalAlpha *= p; ball([x - 130, 250, 130], m, 'a2-0.4'); F.text(name, x - 300, 235, { s: 64, w: 700 }); F.text(neg(T), x - 300, 322, { s: 76, w: 800, c: col });
      [['קולט', 'מקדם בליעה', a, C.sun, 520, pa], ['פולט', 'מקדם פליטה', e, C.coral, 710, pe]].forEach(function (r) {
        if (r[5] <= 0) return; X.save(); X.globalAlpha *= F.clamp(r[5] * 2); var w = F.text(r[0], x, r[4], { s: 58, w: 700 }); F.text(r[1], x - 175, r[4], { s: 44, w: 500, c: C.mint, al: nm }); F.text('\u2066' + Math.round(r[2] * F.eo(r[5])) + '%\u2069', x - 750, r[4] + 4, { s: 92, w: 800, a: 'left', c: r[3] });
        X.fillStyle = 'rgba(255,255,255,.10)'; X.fillRect(x - 750, r[4] + 34, 750, 30); X.fillStyle = r[3]; var L = 750 * r[2] / 100 * F.eo(r[5]); X.fillRect(x - L, r[4] + 34, L, 30); X.restore();
      }); X.restore();
    }
    /* a band of light or heat between two points: its width tells how much of it there is */
    function band(a, b, w, col, al, head) {
      if (w < 0.5 || al <= 0) return; var d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], n = [-u[1] * w / 2, u[0] * w / 2], h = head ? Math.max(30, w * 0.62) : 0, e = [b[0] - u[0] * h, b[1] - u[1] * h];
      X.save(); X.globalAlpha *= al; var g = X.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, head ? col : 'rgba(0,0,0,0)'); g.addColorStop(0.35, col); g.addColorStop(1, col); X.fillStyle = g;
      X.beginPath(); X.moveTo(a[0] + n[0], a[1] + n[1]); X.lineTo(e[0] + n[0], e[1] + n[1]); X.lineTo(e[0] - n[0], e[1] - n[1]); X.lineTo(a[0] - n[0], a[1] - n[1]); X.fill();
      if (head) { var m = Math.max(1.5, (w + 36) / w); X.beginPath(); X.moveTo(e[0] + n[0] * m, e[1] + n[1] * m); X.lineTo(b[0], b[1]); X.lineTo(e[0] - n[0] * m, e[1] - n[1] * m); X.fill(); }
      X.restore();
    }
    /* one square metre of mirror from its side. sun, out: how much of each is seen (0 to 1); a: the share it takes in; dust: 0 to 1; net: watts to the battery's credit */
    function bench(o) {
      var Y = 640, W = 150 / 1361, x0 = 120, x1 = 860, i, warm = o.warm || 0;
      band([452, 96], [640, Y], 1361 * W, C.sun, 0.92 * o.sun); if (o.bounce > 0) band([640, Y], [640 + 188 * o.bounce, Y - 544 * o.bounce], 1361 * W * (1 - o.a), C.sun, 0.5 * o.bounce, true);
      if (o.out > 0) band([250, Y - 6], [250, Y - 6 - 330 * o.out], 334 * W, C.coral, o.out, true);
      X.save(); var g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#b9c8da'); g.addColorStop(0.3, '#f4f9ff'); g.addColorStop(0.62, '#a9bace'); g.addColorStop(1, '#dfe9f4'); X.fillStyle = g; X.fillRect(x0, Y, x1 - x0, 34); X.fillStyle = 'rgba(8,16,32,.55)'; for (i = 1; i < 10; i++) X.fillRect(x0 + i * 74 - 1.5, Y, 3, 34);
      if (warm > 0) { X.globalAlpha = 0.75 * warm; X.fillStyle = C.coral; X.fillRect(x0, Y, x1 - x0, 34); } X.restore();
      if (o.dust > 0) for (i = 0; i < 420; i++) { var s = Math.sin(i * 91.7) * 43758.5453, r = s - Math.floor(s), s2 = Math.sin(i * 37.3) * 24634.6345, r2 = s2 - Math.floor(s2), u = F.clamp(o.dust * 1.5 - r2 * 0.5), px = x0 + 6 + r * (x1 - x0 - 12), py = Y - 3 - r2 * 13 - (1 - u) * (1 - u) * 620; if (u > 0) F.dot(px, py, 4 + 5 * r2, i % 3 ? '#6b645d' : '#4d4843', { al: Math.min(1, u * 3) }); }
      /* the battery under it, and the heat that goes up, or comes down */
      X.save(); X.globalAlpha *= o.bat == null ? 1 : o.bat; X.fillStyle = '#26324c'; X.strokeStyle = warm > 0.3 ? C.coral : 'rgba(255,255,255,.7)'; X.lineWidth = 4; X.beginPath(); X.roundRect(330, 772, 320, 96, 14); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.7)'; X.fillRect(650, 802, 14, 36); F.text('הסוללות', 490, 838, { s: 48, w: 700, a: 'center' }); X.restore();
      if (o.net) { var up = o.net > 0, k = Math.abs(o.net) * W; if (up) band([490, 768], [490, 684], k, C.mint, o.netAl, true); else band([490, 684], [490, 768], k, C.coral, o.netAl, true); }
    }
    /* the Moon under the rover, the wall of a crater behind it, small craters and far hills */
    function moon() {
      var g = { c: '#6f6a64', r: 1, metal: 0 }, out = [], i; function put(m, at, turn, size, c) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, g, c ? { c: c } : {})); }
      put('rod', [0, 0, 0.1], null, [70, 70, 0.2]); put('ball', [-5.5, -0.4, 1.5], null, [3.4, 6.2, 5.0]); put('ball', [-9.6, -9, 1.6], null, [5.5, 8, 5.2], '#67625c'); put('ball', [-9, 9.5, 1.2], null, [5, 7, 4.2], '#67625c');
      for (i = 0; i < 9; i++) { var b = -0.4 + i * 0.36; put('ball', [-58 * Math.cos(b), -58 * Math.sin(b), 2.5], S.turn([0, 0, 1], i * 23), [16 + 5 * Math.sin(i * 5.1), 13, 6.5 + 2.4 * Math.sin(i * 3.3)], '#5d5852'); }
      for (i = 0; i < 60; i++) { var a = i * 2.39996, R = 2.1 + 0.36 * i, z = 0.04 + 0.12 * Math.abs(Math.sin(i * 7.7)); put('ball', [R * Math.cos(a), R * Math.sin(a), 0], S.turn([0, 0, 1], i * 40), [z * 1.4, z, z * 0.8], i % 2 ? '#625d58' : '#7d7771'); }
      [[2.6, 2.7, 0.6], [4.6, -1.8, 0.9], [0.4, 4.4, 0.45], [7.5, 3.2, 1.5], [-0.8, -3.2, 0.5], [3.4, -5.4, 1.2], [10, -3, 1.9], [6, 7.5, 1.6]].forEach(function (k) { put('ring', [k[0], k[1], 0.02], null, [k[2], k[2], k[2] * 0.9]); put('rod', [k[0], k[1], -0.005], null, [k[2] * 0.9, k[2] * 0.9, 0.012], '#4b4742'); });
      return out;
    }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.clip('drive', { speed: 0.3, z: 1.12, x: 0.35, y: 0.6 }); F.shade('t', 0.2); F.say(0.8, 'o1.dust-1', ['הירח, 1972'], { y: 200, s: 100 }); F.say('o1.dust', 'o1.dust+4.4', ['בלי אוויר,', 'האבק עף גבוה'], { y: 170, s: 84, cs: [null, C.sun] }); } },
      { a: 'o1.dust+4.6', fi: 0.9, draw: function () { F.photo('film/rover-dust.jpg', { z: [1.5, 1.66], x: [0.16, 0.13], y: [0.44, 0.47], flat: true }); F.shade('r', 0.45); F.say('o1.fender-0.3', 'o2-0.3', ['כנף', 'שומרת מהאבק'], { y: 450, s: 100, cs: [C.sun] }); } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { F.photo('film/rover-cernan.jpg', { z: [1.02, 1.12], x: 0.5, y: [0.62, 0.7], flat: true, b: 'o2.everything' }); F.shade('l', 0.62); F.say('o2+0.6', 'o2.hammer-0.8', ['דצמבר 1972', 'אפולו 17'], { px: 760, y: 200, s: 88 }); F.say('o2.hammer-0.2', 'o2.everything-1.2', ['פטיש בכיס', 'תלש חצי כנף'], { px: 760, y: 200, s: 88, cs: [null, C.coral] }); } },
      { a: 'o2.everything-1.6', fi: 0.9, draw: function () { F.photo('film/cernan-suit.jpg', { z: [1.05, 1.16], y: [0.55, 0.62], flat: true }); F.shade('l', 0.6); F.say('o2.everything-0.4', 'o2.tape-1.4', ['אבק על הכול'], { px: 640, y: 560, s: 88, cs: [C.sun] }); F.say('o2.tape-0.6', 'o3-0.4', ['וסרט ההדבקה', 'לא מחזיק'], { px: 640, y: 520, s: 84 }); } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { F.photo('film/houston-maps.jpg', { z: [1.02, 1.1], y: [0.3, 0.26], flat: true, b: 'o3.maps' }); F.shade('l', 0.5); F.say('o3.houston-0.2', 'o3.maps-1.6', ['יוסטון, אותו לילה'], { px: 780, y: 820, s: 72 }); } },
      { a: 'o3.maps-1.4', fi: 0.9, draw: function () { F.photo('film/rover-maps.jpg', { z: [1.06, 1.18], x: 0.7, y: [0.5, 0.46], flat: true, b: 'a1' }); F.shade('l', 0.78); F.say('o3.maps-0.6', 'o3.why-1.3', ['ארבע מפות,', 'סרט הדבקה', 'ושני מהדקים'], { px: 720, y: 330, s: 80, cs: [C.sun] }); F.title('o3.why-0.5', 'a1-0.4', 'החידה', ['למה קצת אבק', 'הוא מקרה חירום?'], { px: 830, y: 400, s: 92 }); } },
      /* ---- a surprise: gold is hot, white is cold ---- */
      { a: 'a1-0.4', fi: 0.9, open: [1240, 560, 60], draw: function () { F.photo('ch5/footpad', { z: [1.04, 1.14], b: 'a1.gold' }); F.shade('r', 0.55); F.say('a1+2.2', 'a1.surface-1.4', ['אין אוויר', 'שיקרר'], { y: 440, s: 96, cs: [null, C.ice] }); F.say('a1.surface-0.6', 'a1.gold-2', ['רק פני השטח', 'קובעים'], { y: 440, s: 96, cs: [C.sun] }); } },
      { a: 'a1.gold-1.4', fi: 0.9, open: [1350, 420, 70], draw: function () {
        F.space(); ball([1350, 420, 270], 'gold', 'a1.gold-1.4'); F.text('זהב מבריק', 1350, 770, { s: 60, w: 700, a: 'center' }); F.text(neg(200), 1350, 875, { s: 120, w: 800, a: 'center', c: C.coral, al: F.io('a1.hundred-0.5', null, 0.5) });
        var p = F.io('a1.white-0.7', null, 0.7); if (p > 0) { X.save(); X.globalAlpha *= p; ball([570, 420, 270], 'white', 'a1.gold-1.4'); F.text('צבע לבן', 570, 770, { s: 60, w: 700, a: 'center' }); F.text(neg(-82), 570, 875, { s: 120, w: 800, a: 'center', c: C.ice, al: F.io('a1.white+0.5', null, 0.5) }); X.restore(); }
      } },
      /* ---- two numbers ---- */
      { a: 'a2-0.4', fi: 0.8, draw: function () {
        F.space(); var nm = F.io('a2.names-0.2', null, 0.6), q = F.io('a2.fifth-1.6', null, 0.7); two(1790, 'gold', 'זהב מבריק', 200, 25, 3, C.coral, 1, F.lin('a2.takes-0.3', 'a2.takes+0.7'), F.lin('a2.gives-0.3', 'a2.gives+0.7'), nm);
        two(880, 'white', 'צבע לבן', -82, 20, 90, C.ice, q, F.lin('a2.fifth-0.4', 'a2.fifth+0.5'), F.lin('a2.fifth+1.3', 'a2.fifth+2.4'), nm);
      } },
      /* ---- two different lights ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        F.space(); function wave(y, L, amp, col, al, v) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.strokeStyle = col; X.lineWidth = 9; X.lineJoin = 'round'; X.shadowColor = col; X.shadowBlur = 24; X.beginPath(); for (var i = 0; i <= 600; i++) { var x = 130 + i * 1.75; X[i ? 'lineTo' : 'moveTo'](x, y + amp * Math.sin(2 * Math.PI * (x / L - F.t * v))); } X.stroke(); X.restore(); }
        var a = F.io('b1.short-1', null, 0.7), b = F.io('b1.longer-2.6', null, 0.7), up = F.io('b1.short-1.2', null, 0.7); wave(330, 44, 58, C.sun, F.io('b1+0.1', null, 0.7), 0.8); wave(650, 880, 96, C.coral, F.io('b1+0.9', null, 0.7) * (1 - 0.6 * up * (1 - b)), 0.16); F.say('b1+0.9', 'b1.short-1.1', ['שני סוגים', 'של אור'], { y: 450, s: 100, cs: [null, C.sun] });
        F.text('אור השמש', 1790, 315, { s: 76, w: 800, c: C.sun, al: a }); F.text('גלים קצרים', 1790, 385, { s: 50, w: 500, c: C.ink, al: a }); F.text('החום של הלוח', 1790, 635, { s: 76, w: 800, c: C.coral, al: b }); F.text('גלים ארוכים פי 20', 1790, 705, { s: 50, w: 500, c: C.ink, al: F.io('b1.longer-0.4', null, 0.6) });
      } },
      { a: 'b1.white-1.6', fi: 0.9, draw: function () { F.space(); F.sim('t4-two', { st: { m: 'white', T: 20 }, a: 'b1.white-1.6', crop: [0, 0, 576, 233], box: [100, 130, 1720, 696] }); F.tag('b1.white-0.2', 'b2-0.4', 'כאן הוא לבן', [540, 520], [620, 370], { c: C.w }); F.tag('b1.black-0.4', 'b2-0.4', 'כאן הוא כמעט שחור', [1330, 262], [1460, 420], { c: C.w }); } },
      /* ---- the mirror tile ---- */
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        F.space(); var gl = F.io('b2.tile-0.4', null, 0.7), si = F.io('b2.silver-0.4', null, 0.6), sun = F.io('b2.silver+0.9', null, 0.8), b = F.go('b2.silver+1.5', 'b2.silver+2.4'), h = F.io('b2.glass-0.2', null, 0.8), i;
        band([330, 60], [620, 640], 130, C.sun, 0.9 * sun); band([620, 640], [620 + 270 * b, 640 - 540 * b], 120, C.sun, 0.55 * b, true);
        X.save(); X.globalAlpha *= gl; var g = X.createLinearGradient(0, 480, 0, 640); g.addColorStop(0, 'rgba(190,226,255,.46)'); g.addColorStop(1, 'rgba(120,180,240,.20)'); X.fillStyle = g; X.fillRect(140, 480, 940, 160); X.fillStyle = 'rgba(255,255,255,.8)'; X.fillRect(140, 480, 940, 4); X.restore();
        X.save(); X.globalAlpha *= si; g = X.createLinearGradient(140, 0, 1080, 0); g.addColorStop(0, '#8f9bab'); g.addColorStop(0.3, '#f7fbff'); g.addColorStop(0.55, '#aab6c6'); g.addColorStop(0.8, '#ffffff'); g.addColorStop(1, '#98a5b6'); X.fillStyle = g; X.fillRect(140, 640, 940, 52); X.restore();
        for (i = 0; i < 6; i++) { var x = [165, 232, 299, 925, 992, 1059][i], n, y0 = 470; if (h <= 0) continue; X.save(); X.globalAlpha *= h; X.strokeStyle = X.fillStyle = C.coral; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); for (n = 0; n <= 60; n++) { var yy = y0 - n * 3.6 * h; X[n ? 'lineTo' : 'moveTo'](x + 13 * Math.sin(n / 5 - F.t * 5), yy); } X.stroke(); yy = y0 - 216 * h - 34; X.beginPath(); X.moveTo(x, yy); X.lineTo(x - 22, yy + 36); X.lineTo(x + 22, yy + 36); X.fill(); X.restore(); }
        F.text('זכוכית', 1130, 580, { s: 58, w: 700, a: 'left', c: C.ice, al: gl }); F.text('כסף', 1130, 690, { s: 58, w: 700, a: 'left', al: si });
        F.num('b2.eighty-2.2', 'b2.seventeen-2.6', '8%', 'נכנסים', { y: 280, s: 170, c: C.sun }); if (F.t < F.at('b2.seventeen-2.6')) F.num('b2.eighty-0.2', 'b2.seventeen-2.6', '80%', 'יוצאים', { px: 1400, y: 280, s: 170, c: C.coral });
      } },
      { a: 'b2.seventeen-2.6', fi: 0.8, open: [640, 450, 60], draw: function () { F.space(); ball([640, 450, 330], 'osr', 'b2.seventeen-2.6'); F.num('b2.seventeen-1', 'b2.batteries-3.6', neg(-117), 'מול השמש', { y: 540, s: 230, c: C.ice }); } },
      { a: 'b2.batteries-3.6', fi: 0.9, draw: function () { F.photo('film/rover-cernan.jpg', { z: [1.2, 1.3], x: 0.55, y: [0.9, 0.96], flat: true }); F.shade('t', 0.55); F.say('b2.batteries-1.6', 'c1-0.4', ['מראות כאלה', 'קיררו את הסוללות'], { y: 190, s: 84, cs: [C.ice] }); } },
      /* ---- the numbers ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        F.space(); var b = F.go('c1.sun+0.2', 'c1.sun+1.1'); bench({ sun: F.io('c1.sun-0.6', null, 0.7), bounce: b, a: 0.08, out: F.go('c1.out-0.3', 'c1.out+0.6'), dust: 0, bat: F.io('c1.room-0.8', null, 0.6), net: 225, netAl: F.io('c1.room-0.1', null, 0.6) });
        F.sum('c2-0.3', [['c1.sun-0.4', 'מגיעים מהשמש', '1,361', 'ואט'], ['c1.in-0.2', 'נכנסים, 8%', '109', 'ואט'], ['c1.out-0.2', 'יוצאים, ב-20 מעלות', '334', 'ואט'], ['c1.room-0.2', 'מקום לסוללות', '225', 'ואט']], { y: 290, step: 140, wide: 800 });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () { F.photo('film/rover-dust.jpg', { z: [1.02, 1.12], y: [0.75, 0.82], flat: true }); F.shade('r', 0.4); F.say('c2.dark-0.4', 'c2.five-4.6', ['כהה', 'כמו כביש ישן'], { y: 480, s: 96, cs: [C.sun] }); } },
      { a: 'c2.five-4.8', fi: 0.9, draw: function () {
        F.space(); var d = F.lin('c2.five-4', 'c2.five'), w = F.go('c2.five-2.2', 'c2.five+0.4'), st = F.go('c2.stays-0.4', 'c2.stays+0.6'); bench({ sun: 1, bounce: 1, a: 0.08 + 0.37 * w, out: 1, dust: d, warm: F.go('c2.stays', 'c2.heats+0.4'), net: st > 0 ? -278 * st : 225, netAl: st > 0 ? 1 : 1 - F.go('c2.five-1', 'c2.five') });
        F.sum('d1-0.3', [['c2.five-0.4', 'נכנסים, 45%', '612', 'ואט'], ['c2.still-1.4', 'יוצאים, כמו קודם', '334', 'ואט'], ['c2.stays-0.3', 'נשארים בפנים', '278', 'ואט']], { y: 290, step: 140, wide: 800 }); F.text('המראה מחממת', 1790, 790, { s: 80, w: 800, c: C.coral, al: F.io('c2.heats-0.4', 'd1-0.4', 0.5) });
      } },
      /* ---- they knew ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.photo('film/young-moon.jpg', { z: [1.12, 1.24], x: 0.55, y: [0.26, 0.24], flat: true, b: 'd1.help' }); F.shade('r', 0.45); F.say('d1.young-0.2', 'd1.same-0.6', ['ג\'ון יאנג', 'אפולו 16', 'אפריל 1972'], { y: 180, s: 76, cs: [C.sun, C.ink, C.ink] }); F.say('d1.same-0.2', 'd1.same+1.6', ['אותה כנף', 'נתלשה'], { y: 180, s: 84 }); } },
      { a: 'd1.same+1.5', fi: 0.9, draw: function () { F.clip('glove', { speed: 0.42, z: 1.05 }); F.shade('r', 0.5); F.say('d1.help-0.3', 'd2-0.4', ['המברשת', 'לא עזרה'], { y: 470, s: 100, cs: [null, C.coral] }); } },
      /* ---- the Soviet rover ---- */
      { a: 'd2-0.4', fi: 0.9, draw: function () {
        var back = F.go('d2-0.2', 'd2.wall'), shut = F.go('d2.closed-1', 'd2.closed+0.1'), fall = F.go('d2.closed+0.1', 'd2.closed+1'), open = F.go('d2.opened-0.9', 'd2.opened+0.5'), hot = F.go('d2.opened+0.8', 'd2.end+0.2'), soil = F.io('d2.wall-0.2', null, 0.5), lid = open > 0 ? open : 1 - 0.8 * shut - 0.2 * F.go('d2.closed+0.9', 'd2.closed+1.7'), dx = 2.6 - 2.6 * back + 0.9 * F.go('d2.wall+0.6', 'd2.closed-0.6');
        F.sat({ sat: null, items: moon().concat(S.move(P.lunokhod({ lid: lid, soil: soil * (1 - 0.75 * fall), dirty: fall, hot: hot }), [dx, 0, 0], [1, 0, 0, 0])), cam: { yaw: 58, pitch: 13, dist: 11.5, fov: 30, at: [-0.5, 0, -1.35], shift: [-0.14, 0.03] }, sun: S.unit([0.72, 0.5, -0.36]), amb: 0.13, stars: 1,
          over: function (c, cam) { if (fall > 0 && fall < 1) for (var i = 0; i < 90; i++) { var s = Math.sin(i * 12.9898) * 43758.5453, r = s - Math.floor(s), s2 = Math.sin(i * 78.233) * 24634.6345, r2 = s2 - Math.floor(s2), a = i * 2.4, R = 0.8 * Math.sqrt(r), z = -2.0 + 0.7 * F.clamp(fall * 1.4 - r2 * 0.4), p = cam.at([dx + 0.1 + R * Math.cos(a), R * Math.sin(a), z]); if (p) { c.fillStyle = '#8d857c'; c.beginPath(); c.arc(p[0], p[1], 1.5, 0, 7); c.fill(); } } } });
        F.shade('r', 0.4); F.say('d2+0.5', 'd2.wall-0.4', ['מאי 1973', 'רכב סובייטי על הירח'], { y: 210, s: 80, cs: [null, C.ink] }); F.say('d2.wall', 'd2.closed-1', ['אבק על המכסה'], { y: 210, s: 84, cs: [C.sun] }); F.say('d2.closed+0.1', 'd2.opened-0.9', ['ומהמכסה,', 'אל המקרן'], { y: 210, s: 84, cs: [null, C.sun] }); F.say('d2.opened+0.8', 'e1-0.4', ['מתחמם,', 'ולא נוסע יותר'], { y: 210, s: 84, cs: [C.coral] });
      } },
      /* ---- in orbit, colours age ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () { F.photo('ch5/hubble-foil', { z: [1.04, 1.13], b: 'e1.half-3' }); F.shade('r', 0.5); F.say('e1.colours-0.2', 'e1.half-4.4', ['גם במסלול', 'הצבע מזדקן'], { y: 460, s: 92, cs: [null, C.sun] }); } },
      { a: 'e1.half-4.2', fi: 0.9, draw: function () { F.space(); F.sim('t4-age', { st: [['e1.half-4.2', { m: 'white', y: 0, g: 20 }], ['e1.half-2.6', { y: 0 }], ['e1.half+0.8', { y: 7 }]], a: 'e1.half-4.2' }); } },
      { a: 'e2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t4-roll', { st: function (t) { return { n: t < F.at('e2.turn-0.4') ? 0 : 3 }; }, a: 'e2-0.4' }); } },
      /* ---- the answer ---- */
      { a: 'f1-0.4', fi: 0.9, draw: function () { F.photo('film/rover-maps.jpg', { z: [1.1, 1.02], x: 0.7, y: 0.5, flat: true, b: 'f1.held' }); F.shade('l', 0.8); F.title('f1.is-0.9', 'f1.held-1.2', 'למה קצת אבק הוא מקרה חירום?', ['כי בחלל', 'הצבע הוא הקירור'], { px: 880, y: 420, s: 96 }); F.say('f1.held-0.4', 'f1.home-0.8', ['ארבע מפות', 'החזיקו עד הסוף'], { px: 760, y: 440, s: 84, cs: [C.sun] }); } },
      { a: 'f1.home-1', fi: 0.9, draw: function () { F.photo('film/rover-lander.jpg', { z: [1.04, 1.14], y: [0.86, 0.8], flat: true }); F.shade('l', 0.5); F.say('f1.home-0.2', 't1-0.4', ['המפות', 'חזרו הביתה'], { px: 700, y: 210, s: 84 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch5/footpad', { z: [1.05, 1.12], dim: 0.7 }); F.take('t4-0.2', [['t1.one', 'לכל משטח שני מספרים', 'כמה אור הוא קולט, וכמה חום הוא פולט.'], ['t2.two', 'אור וחום הם גלים שונים', 'לבן לשמש, שחור לחום.'], ['t3.three', 'צבעים מזדקנים', 'בוחרים אותם לפי היום האחרון.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [560, 420, 60], draw: function () { F.space(); F.sim('t4-map', { k: 'z', st: [['t4-0.3', { a: 0.2, e: 0.9 }], ['t4+1.6', { a: 0.2, e: 0.9 }], ['t4+3.6', { a: 0.55, e: 0.6 }], ['t4+5.4', { a: 0.08, e: 0.8 }]], a: 't4-0.3' }); } }
    ];
  }
});
