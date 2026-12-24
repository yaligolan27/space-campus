/* Chapter 5, the closing film: why a cloth as thin as a hair cooled a space station (Skylab, 1973), worked out with the tools of the chapter, and the answer to the question of the chapter. */
FILM({
  name: 'למה חתיכת הבד עבדה',
  about: 'חוזרים אל Skylab, הפעם עם כל הכלים של הפרק: איך חום יוצא בלי אוויר, שני המספרים של הזהב, האיזון שעוצר את ההתחממות, והחזקה הרביעית. מחשבים כמה חום הבד עצר, ועונים על שאלת הפרק עם הלוויין שלנו.',
  sources: ['NASA SP-4208: Living and Working in Space, A History of Skylab, chapter 14', 'NASA SP-400: Skylab, Our First Space Station', 'NASA, Earth in 4K (jsc2023m000111)'],
  rate: '-7%',
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' },
    cities: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2897.5, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'wonder'], ['s2.why-0.4', 'title'], ['w1-0.4', 'walk'], ['w3-0.4', 'tense'], ['w4-0.4', 'float'], ['n1-0.4', 'walk'], ['f1-0.4', 'float'], ['a1-0.4', 'title'], ['a2-0.4', 'walk'], ['b1-0.4', 'wonder'], ['b2-0.4', 'end']],
  fx: [['room', 's1', 's1.cloth-0.3'], ['whoosh', 's1.cloth+1.6', 2.4], ['tick', 's1.colder'], ['thud', 's2.why'], ['tick', 'w1.shine'], ['tick', 'w1.inside'], ['rumble', 'w2.gold-1', 'w2.gold+0.4', 0.7], ['whoosh', 'w2.gold-0.9', 1.6], ['tick', 'w2.takes'], ['tick', 'w2.nothing'], ['thud', 'w3.fifty'], ['thud', 'w3.oven'], ['whoosh', 'w4.shade-0.6', 2.2], ['hiss', 'w4.gap-0.2', 'w4.gap+1.6'], ['tick', 'n1.kelvin+0.6'], ['tick', 'n1.kelvin+2.6'], ['tick', 'n1.less'], ['thud', 'n1.three'], ['tick', 'f1.smaller'], ['thud', 'f1.balance'], ['tick', 'a1.in'], ['tick', 'a1.out'], ['tick', 'a2.blanket'], ['tick', 'a2.radiator'], ['tick', 'a3.hot'], ['tick', 'a3.cold'], ['tick', 'b1.minutes'], ['tick', 'b2.map'], ['tick', 'b2.pictures']],
  rows: [
    ['s1', 'On the twenty-sixth of May, nineteen seventy-three, astronauts push a folded |cloth| cloth out of their station, through a hole the size of a small window. It is as thin as a |hair| hair. By the next morning, the wall under it is fifty-five degrees |colder| colder.',
      'ב-26 במאי 1973 אסטרונאוטים דוחפים בד מקופל אל מחוץ לתחנה שלהם, דרך פתח בגודל של חלון קטן. הוא דק כמו שערה. עד הבוקר שלמחרת, הדופן שמתחתיו קרה יותר ב-55 מעלות.', 2.0],
    ['s2', 'At the beginning of this chapter we promised that you would be able to work this out. So |why| how does a thin cloth cool a whole space station?',
      'בתחילת הפרק הבטחנו שתדעו לחשב את זה. אז איך בד דק מקרר תחנת חלל שלמה?', 2.6],
    ['w1', 'Start with the wall. Out there, there is no |air| air to carry its heat away. The only way out is to |shine| shine. And the other way leads |inside| inside, through the metal, into the rooms.',
      'נתחיל בדופן. בחוץ אין אוויר שייקח ממנה את החום. הדרך היחידה החוצה היא לזרוח. והדרך השנייה מובילה פנימה, דרך המתכת, אל החדרים.', 2.0],
    ['w2', 'Next, the two numbers of its surface. The shield that was torn off was painted |white| black and white, in a pattern that took in exactly the right amount of heat. Under it, there was |gold| gold. And gold, you remember, |takes| takes in only a quarter of the sunlight. But it gives out almost |nothing| nothing.',
      'עכשיו, שני המספרים של פני השטח. המגן שנתלש היה צבוע בשחור ולבן, בדוגמה שקלטה בדיוק את כמות החום הנכונה. מתחתיו היה זהב. והזהב, אתם זוכרים, קולט רק רבע מאור השמש. אבל הוא פולט כמעט כלום.', 2.0],
    ['w3', 'So the wall does what every body does. It gets |warmer| warmer, until what goes out is exactly what comes in. For this wall, that was at about a hundred and |fifty| fifty degrees. And the rooms behind it turned into an |oven| oven.',
      'אז הדופן עושה מה שכל גוף עושה. היא מתחממת, עד שמה שיוצא שווה בדיוק למה שנכנס. אצל הדופן הזאת זה קרה בערך ב-150 מעלות. והחדרים שמאחוריה הפכו לתנור.', 2.4],
    ['w4', 'And then comes the |shade| cloth. It takes the Sun, instead of the wall. Most of the heat, it sends straight |back| back to space. And between it and the wall there is an open |gap| gap, so a part of the rest can leave from the sides.',
      'ואז מגיע הבד. הוא מקבל את השמש, במקום הדופן. את רוב החום הוא שולח ישר בחזרה, אל החלל. ובינו לבין הדופן יש רווח פתוח, אז חלק ממה שנשאר יוצא מהצדדים.', 2.1],
    ['n1', 'The wall itself tells us how much it stopped. In |kelvin| kelvin, it fell from about four hundred and twenty-three, to three hundred and sixty-eight. That is only thirteen percent |less| less. But heat goes with the |fourth| fourth power. Thirteen percent less, four times over. So the heat that came in fell by forty-|three| three percent.',
      'הדופן עצמה מספרת כמה הוא עצר. בקלווין היא ירדה מ-423 בערך ל-368. זה רק 13 אחוז פחות. אבל החום הולך לפי החזקה הרביעית. 13 אחוז פחות, ארבע פעמים. אז החום שנכנס ירד ב-43 אחוז.', 2.7],
    ['f1', 'So the cloth did not |cool| cool the station. It only made what comes in |smaller| smaller. The |balance| balance did the rest.',
      'אז הבד לא קירר את התחנה. הוא רק הקטין את מה שנכנס. המאזן עשה את השאר.', 2.6],
    ['a1', 'And this is also the answer to the question of the chapter. A satellite that is not too hot, and not too cold, is a satellite that somebody |in| chose for it what comes in, and what goes |out| out.',
      'וזו גם התשובה לשאלה של הפרק. לוויין לא חם מדי ולא קר מדי הוא לוויין שבחרו לו מה נכנס, ומה יוצא.', 2.0],
    ['a2', 'On our own satellite, almost every wall wears a |blanket| blanket, so the Sun and the Earth hardly matter. One wall, the one that the Sun never |sees| sees, stays open. That is the |radiator| radiator. Sixty centimetres by one metre, covered with mirror tiles.',
      'אצל הלוויין שלנו כמעט כל דופן לובשת שמיכה, ולכן השמש וכדור הארץ כמעט לא משפיעים. דופן אחת, זו שהשמש אף פעם לא רואה, נשארת פתוחה. זה המקרן. 60 סנטימטר על מטר, מצופה באריחי מראה.', 1.9],
    ['a3', 'And it has to pass two days. The |hot| hot one, when everything works: twenty-one degrees. And the |cold| cold one, when almost everything is off. There, the heaters hold it at |ten| ten.',
      'והוא צריך לעמוד בשני ימים. היום החם, כשהכול עובד: 21 מעלות. והיום הקר, כשכמעט הכול כבוי. שם המחממים מחזיקים אותו ב-10.', 2.0],
    ['b1', 'So our satellite is alive. It has power. It can hold still. Its battery sits at the temperature of a |room| room. But on the ground, nobody has seen even one |picture| picture. They are all still up there, passing at seven and a half kilometres every |second| second. And it has ten |minutes| minutes to send them down. That is the next chapter.',
      'אז הלוויין שלנו חי. יש לו חשמל. הוא יודע לעמוד בלי לזוז. הסוללה שלו יושבת בטמפרטורה של חדר. אבל על הקרקע אף אחד עוד לא ראה תמונה אחת. כולן עדיין שם למעלה, ועוברות 7.5 קילומטרים בכל שנייה. ויש לו עשר דקות להוריד אותן. זה הפרק הבא.', 2.2],
    ['b2', 'But first, it is your turn. Connect the |map| map of this chapter. And then, help a customer who wants twice as many |pictures| pictures, and ask the cold day what it thinks.',
      'אבל קודם, תורכם. חברו את המפה של הפרק. ואחר כך עזרו ללקוח שרוצה פי שניים תמונות, ותשאלו את היום הקר מה דעתו.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, H = window.Heat, X = F.x, HOT = '#ff8a4c', L = 120, R = 1120, Y = 560, MID = (L + R) / 2, CY = 318;
    function css(a) { return 'rgb(' + a.map(function (z) { return Math.round(z * 255); }).join(',') + ')'; }
    function sky(o, cam, more) { F.sat(Object.assign({ sat: null, stars: 0, items: P.skylab(o), cam: Object.assign({ yaw: 130, pitch: 24, dist: 13, fov: 30, at: [0.5, 0, -0.35], shift: [-0.16, 0] }, cam), sun: S.unit([-0.25, 0.55, -0.8]), amb: 0.2 }, more)); }
    /* the topic this step belongs to: its round window in the corner */
    function topic(a, b, n, name, photo) { var p = F.io(a, b, 0.6, 0.4); if (p <= 0) return; X.save(); X.globalAlpha *= p; F.port(photo, [1706, 170, 84 * (0.86 + 0.14 * F.eo(p))], { c: 'rgba(255,255,255,.85)' }); X.restore(); F.text('נושא ' + n, 1590, 156, { s: 38, w: 600, a: 'right', c: C.sun, al: p }); F.text(name, 1590, 206, { s: 38, w: 400, a: 'right', c: C.ink, al: p }); }

    /* the wall of the station from the side: space above it, a room below. Each 0 to 1: sun (its light arrives), T (how hot the wall is), room (how hot the room is), shield (is still there),
       cloth (has come out and opened), bounce (the light that is thrown back), up and down (the heat that leaves the wall), back (what the cloth sends to space), gap (what leaves from the sides) */
    function side(o) {
      var i, x, g, w = 545 * F.clamp(((o.cloth || 0) - 0.3) / 0.7), n = 8, f = F.t * 1.5; F.space();
      X.save(); g = X.createLinearGradient(0, Y, 0, 880); g.addColorStop(0, css(S.mixHex('#2a3d66', '#d2582e', o.room || 0))); g.addColorStop(1, css(S.mixHex('#15203a', '#5e2418', o.room || 0))); X.fillStyle = g; X.beginPath(); X.roundRect(L, Y + 20, R - L, 284, [0, 0, 42, 42]); X.fill();
      X.strokeStyle = 'rgba(255,255,255,.17)'; X.lineWidth = 4; for (i = 0; i < 5; i++) { x = L + 72 + i * 178; X.beginPath(); X.roundRect(x, Y + 156, 146, 112, 12); X.stroke(); X.beginPath(); X.moveTo(x + 52, Y + 212); X.lineTo(x + 94, Y + 212); X.stroke(); }
      X.strokeStyle = 'rgba(255,255,255,.42)'; X.lineWidth = 8; X.beginPath(); X.roundRect(L, Y + 20, R - L, 284, [0, 0, 42, 42]); X.stroke();
      X.shadowColor = '#ff6a2c'; X.shadowBlur = 80 * (o.T || 0); X.fillStyle = css(S.mixHex('#e2b04f', '#ff5a2c', o.T || 0)); X.fillRect(L - 14, Y - 22, R - L + 28, 46); X.shadowBlur = 0; X.fillStyle = 'rgba(255,255,255,.38)'; X.fillRect(L - 14, Y - 22, R - L + 28, 7); X.restore();
      if (o.shield > 0) { var s = 1 - o.shield, q = (R - L + 28) / 20; X.save(); X.globalAlpha *= F.clamp(o.shield * 1.8); X.translate(MID - 1100 * s, Y - 66 - 460 * s); X.rotate(-0.7 * s); for (i = 0; i < 20; i++) { X.fillStyle = i % 2 ? '#0d1119' : '#f3f6fa'; X.fillRect(-10 * q + i * q, -14, q + 1, 28); } X.strokeStyle = 'rgba(255,255,255,.65)'; X.lineWidth = 3; X.strokeRect(-10 * q, -14, 20 * q, 28); X.restore(); }
      if (o.cloth > 0) {
        X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(230,235,245,.85)'; X.lineWidth = 7; X.beginPath(); X.moveTo(MID, Y - 22); X.lineTo(MID, Y - 22 - (Y - 22 - CY) * F.clamp(o.cloth * 3.2)); X.stroke();
        if (w > 4) { X.lineWidth = 16; X.lineJoin = 'round'; X.strokeStyle = '#f2b27a'; X.shadowColor = 'rgba(255,170,90,.75)'; X.shadowBlur = 24; X.beginPath(); for (i = 0; i <= 80; i++) { var u = i / 40 - 1; X[i ? 'lineTo' : 'moveTo'](MID + u * w, CY + 11 * Math.sin(u * 17) + 7 * Math.sin(u * 31 + 1) + 22 * u * u); } X.stroke(); } X.restore();
      }
      if (o.sun > 0) for (i = 0; i < n; i++) {
        x = L + 74 + i * (R - L - 148) / (n - 1); var y = Math.abs(x - MID) < w ? CY - 16 + 22 * Math.pow((x - MID) / 545, 2) : o.shield > 0.95 ? Y - 88 : Y - 30, e = 56 + (y - 56) * F.clamp(o.sun * 1.6 - i * 0.07); if (e > 70) F.arrow([x, 56], [x, e], C.sun, 8, { al: 0.95 });
        if (o.bounce > 0 && i % 4 !== 1) F.arrow([x + 14, y - 6], [x + 14 + 44 * o.bounce, y - 6 - 176 * o.bounce], C.sun, 5, { al: 0.62 * o.bounce });
      }
      if (o.up > 0) for (i = 0; i < 7; i++) { x = L + 143 + i * (R - L - 286) / 6; H.ray(X, x, Y - 34, x, Y - 34 - (40 + 176 * o.up) * (w > 300 ? 0.62 : 1), HOT, 2.5 + 6 * o.up, f + i * 0.3, { amp: 9, len: 34 }); }
      if (o.down > 0) for (i = 0; i < 5; i++) { x = L + 145 + i * 178; H.ray(X, x, Y + 34, x, Y + 34 + 100 * o.down, HOT, 2 + 5 * o.down, f + i * 0.4, { amp: 8, len: 30 }); }
      if (o.back > 0) for (i = 0; i < 7; i++) { x = L + 143 + i * (R - L - 286) / 6; H.ray(X, x, CY - 26, x, CY - 26 - 190 * o.back, '#ffb27a', 6 * o.back, f + i * 0.3, { amp: 9, len: 34 }); }
      if (o.gap > 0) [1, -1].forEach(function (k) { [410, 472].forEach(function (y, j) { x = MID + k * (R - L) * 0.44; H.ray(X, x, y, x + k * 170 * o.gap, y, HOT, 6 * o.gap, f + j * 0.4, { amp: 9, len: 34 }); }); });
    }
    /* two bars from the right: what comes in and what goes out */
    function bars(rows, al) { rows.forEach(function (r) { F.text(r[0], 1790, r[3], { s: 66, w: 700, a: 'right', c: r[2], al: al * r[4] }); if (r[5]) F.text(r[5], 1310, r[3] + 4, { s: 84, w: 800, a: 'left', c: r[2], al: al * r[4] }); X.save(); X.globalAlpha *= al * r[4]; X.fillStyle = 'rgba(255,255,255,.13)'; X.fillRect(1310, r[3] + 30, 480, 28); X.fillStyle = r[2]; X.fillRect(1790 - 480 * r[1], r[3] + 30, 480 * r[1], 28); X.restore(); }); }
    var hot3 = function () { return F.lin('w3+0.6', 'w3.fifty-0.2'); }, cool = function () { return F.go('w4.shade+1.4', 'w4.gap+1.4'); };

    return [
      /* ---- the morning after ---- */
      { a: 0, fi: 1, draw: function () { F.photo('film/sky-hatch.jpg', { z: [1.05, 1.24], x: 0.72, y: 0.44, flat: true, b: 's1.cloth+0.6' }); F.shade('r', 0.5); F.say(0.8, 's1.cloth-0.9', ['26 במאי 1973', 'Skylab'], { y: 420, s: 82, cs: [null, C.sun] }); } },
      { a: 's1.cloth-0.7', fi: 0.9, draw: function () {
        var u = F.t - F.at('s1.cloth-0.7'), c = F.go('s1.hair+0.8', 's1.colder+1'); F.clip('ocean', { speed: 0.4, y: 0.1, dim: 0.12 }); sky({ shade: F.lin('s1.cloth-0.3', 's1.hair+0.9'), heat: 0.9 - 0.7 * c }, { yaw: 128 + u * 0.9, dist: 13.4 - u * 0.12 });
        F.shade('r', 0.5); F.say('s1.hair-0.5', 's1.colder-2.8', ['דק', 'כמו שערה'], { y: 440, s: 96, cs: [null, C.sun] }); F.num('s1.colder-2.4', 's2-0.4', '\u2066\u221255°\u2069', 'עד הבוקר', { y: 480, s: 210, c: C.ice });
      } },
      { a: 's2-0.4', fi: 0.9, draw: function () { F.photo('film/sky-shade.jpg', { z: [1.06, 1.2], x: 0.5, y: 0.2, flat: true, dim: 0.16, shade: 'r', deep: 0.6 }); F.title('s2.why-0.6', 'w1-0.4', 'סיום פרק 5', ['איך בד דק', 'קירר תחנת חלל?'], { y: 440, s: 116 }); } },

      /* ---- the wall, step by step ---- */
      { a: 'w1-0.4', fi: 0.9, open: [620, 540, 60], draw: function () {
        side({ sun: F.lin('w1', 'w1+1.6'), T: 0.4, room: 0.15 + 0.2 * F.go('w1.inside', 'w1.inside+2'), up: 0.55 * F.go('w1.shine-0.3', 'w1.shine+0.7'), down: 0.8 * F.go('w1.inside-0.3', 'w1.inside+0.7') }); topic('w1+0.3', 'w2-0.6', 1, 'איך חום זז בלי אוויר', 'ch5/truss');
        F.say('w1.air-0.3', 'w1.shine-0.9', ['אין אוויר', 'שיקרר'], { y: 480, s: 88, cs: [null, C.ice] }); F.say('w1.shine-0.4', 'w2-0.4', ['החוצה: לזרוח'], { y: 460, s: 76, cs: [C.sun] }); F.say('w1.inside-0.3', 'w2-0.4', ['פנימה: אל החדרים'], { y: 590, s: 76, cs: [HOT] });
      } },
      { a: 'w2-0.4', fi: 0.8, draw: function () {
        var g = F.go('w2.gold-0.9', 'w2.gold+0.5'); side({ sun: 1, T: 0.08, room: 0.05, shield: 1 - g, bounce: F.go('w2.takes-0.4', 'w2.takes+0.5'), up: 0.16 * F.go('w2.nothing-0.3', 'w2.nothing+0.4') }); topic('w2+0.2', 'w3-0.6', 4, 'צבע שעושה קור', 'ch5/hubble-foil');
        F.say('w2.white-1.4', 'w2.gold-1.1', ['המגן:', 'שחור ולבן'], { y: 460, s: 88 }); F.say('w2.gold-0.3', 'w2.takes-0.8', ['ומתחתיו', 'זהב'], { y: 460, s: 96, cs: [null, C.sun] });
        bars([['קולט', 0.25 * F.go('w2.takes-0.2', 'w2.takes+0.6'), C.sun, 440, F.go('w2.takes-0.5', 'w2.takes'), '25%'], ['פולט', 0.03 * F.go('w2.nothing-0.2', 'w2.nothing+0.5'), C.coral, 640, F.go('w2.nothing-0.6', 'w2.nothing-0.1'), '3%']], F.io('w2.takes-0.6', 'w3-0.4', 0.4, 0.4));
      } },
      { a: 'w3-0.4', fi: 0.8, draw: function () {
        var u = hot3(), v = Math.pow(0.55 + 0.45 * u, 4), eq = F.after('w3.fifty-0.3'), o = F.go('w3.oven-1.6', 'w3.oven+0.8'); side({ sun: 1, T: u, room: 0.1 + 0.25 * u + 0.65 * o, up: 0.1 + 0.9 * v, down: 0.3 * u + 0.6 * o }); topic('w3+0.2', 'w4-0.6', 3, 'הטמפרטורה שהוא בוחר', 'ch5/sun-star');
        bars([['נכנס', 1, C.sun, 370, 1], ['יוצא', v, eq ? C.mint : C.coral, 530, 1]], F.io('w3+0.2', 'w4-0.4', 0.5, 0.4)); F.text('הדופן', 1790, 740, { s: 60, w: 600, a: 'right', al: F.io('w3.fifty-0.6', 'w4-0.4', 0.4, 0.4) }); F.text('150°', 1310, 748, { s: 110, w: 800, a: 'left', c: C.coral, al: F.io('w3.fifty-0.3', 'w4-0.4', 0.4, 0.4) });
        F.text('החדרים', 1790, 866, { s: 60, w: 600, a: 'right', al: F.io('w3.oven-0.9', 'w4-0.4', 0.4, 0.4) }); F.text('54°', 1310, 874, { s: 110, w: 800, a: 'left', c: C.sun, al: F.io('w3.oven-0.6', 'w4-0.4', 0.4, 0.4) });
      } },
      { a: 'w4-0.4', fi: 0.8, draw: function () {
        var k = cool(); side({ sun: 1, T: 1 - 0.62 * k, room: 1 - 0.55 * k, cloth: F.lin('w4-0.1', 'w4.shade+1.1'), bounce: 0.9 * F.go('w4.back-1', 'w4.back'), up: 1 - 0.62 * k, down: 0.9 - 0.62 * k, back: 0.9 * F.go('w4.back-0.6', 'w4.back+0.5'), gap: F.go('w4.gap-0.4', 'w4.gap+0.6') }); topic('w4+0.2', 'n1-0.6', 6, 'ארגז הכלים, והמבחן', 'ch5/webb-shield');
        F.say('w4.shade+0.4', 'w4.back-1.4', ['הבד מקבל', 'את השמש'], { y: 470, s: 88, cs: [null, C.sun] }); F.say('w4.back-0.8', 'n1-0.4', ['רוב החום', 'חוזר לחלל'], { y: 440, s: 76, cs: [null, C.sun] }); F.say('w4.gap-0.3', 'n1-0.4', ['והרווח', 'נותן לו לצאת'], { y: 660, s: 76, cs: [HOT] });
      } },

      /* ---- the number ---- */
      { a: 'n1-0.4', fi: 0.8, draw: function () {
        F.space(); var a = F.at('n1.fourth'), b = F.at('n1.three') - 0.5, k = F.clamp((F.t - a - 0.4) / (b - a - 0.4)) * 4, st = Math.floor(k), fr = F.eo(F.clamp((k - st) * 1.8)), v = Math.pow(0.87, Math.min(4, st + (st < 4 ? fr : 0))), al = F.io('n1+0.4', null, 0.6), top = 150, h = 690, i;
        X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.roundRect(330, top, 300, h, 30); X.fill(); X.save(); X.beginPath(); X.roundRect(330, top, 300, h, 30); X.clip(); var g = X.createLinearGradient(0, top, 0, top + h); g.addColorStop(0, '#ff6a3a'); g.addColorStop(1, '#ffc46a'); X.fillStyle = g; X.fillRect(330, top + h * (1 - v), 300, h * v); X.restore();
        for (i = 1; i <= 4; i++) if (k >= i - 0.6) F.poly([[318, top + h * (1 - Math.pow(0.87, i))], [642, top + h * (1 - Math.pow(0.87, i))]], C.w, 3, { al: 0.4, dash: [12, 10] }); X.restore();
        F.text(Math.round(100 * v) + '%', 690, top + h * (1 - v) + 30, { s: 84, w: 800, a: 'left', al: al }); F.text('החום שנכנס', 480, 900, { s: 48, w: 600, a: 'center', al: al });
        F.sum('f1-0.4', [['n1.kelvin+0.4', 'הדופן, לפני הבד', '423', 'קלווין'], ['n1.kelvin+2.4', 'הדופן, עם הבד', '368', 'קלווין'], ['n1.less-0.5', 'הטמפרטורה ירדה', '13%', '']], { y: 210, step: 118, wide: 780 });
        var q = F.io('n1.fourth-0.3', null, 0.5); for (i = 0; i < 4; i++) F.text('0.87' + (i < 3 ? ' ×' : ''), 960 + i * 216, 640, { s: 66, w: 700, a: 'left', ltr: true, c: k >= i + 0.2 ? C.sun : C.dim, al: q });
        F.text('ארבע פעמים', 1790, 556, { s: 48, w: 500, a: 'right', al: q }); F.text('החום ירד', 1790, 800, { s: 70, w: 700, a: 'right', al: F.io('n1.three-1.4', null, 0.5) }); F.text('43%', 960, 812, { s: 150, w: 800, a: 'left', c: C.mint, al: F.io('n1.three-0.4', null, 0.4) });
      } },
      { a: 'f1-0.4', fi: 0.9, open: [480, 460, 60], draw: function () {
        F.space(); var tp = 1 - 0.43 * F.go('f1.smaller-0.6', 'f1.smaller+0.5'), u = 1 - 0.45 * F.go('f1.smaller', 'f1.balance+1.8'); P.bath(F, u, 1, tp);
        F.say('f1.cool-0.6', 'f1.smaller-1.2', ['הבד', 'לא קירר'], { y: 420, s: 100, cs: [null, C.coral] }); F.say('f1.smaller-0.5', 'a1-0.4', ['הוא סגר קצת', 'את הברז'], { y: 340, s: 88, cs: [null, C.sun] }); F.say('f1.balance-0.4', 'a1-0.4', ['המאזן עשה', 'את השאר'], { y: 620, s: 88, cs: [null, C.mint] });
      } },

      /* ---- the answer of the chapter ---- */
      { a: 'a1-0.4', fi: 0.9, open: [640, 470, 50], draw: function () {
        var u = F.t - F.at('a1'), a = F.go('a1.in-0.4', 'a1.in+0.5'), b = F.go('a1.out-0.4', 'a1.out+0.5'), i, j; F.sat({ sat: { open: 0, wing: 0, rad: 0.6 }, cam: { yaw: -62 + u * 0.9, pitch: 18, dist: 6.6, fov: 32, at: [0, -0.1, 0], shift: [-0.18, 0.01] }, sun: [0.55, 0.62, -0.56], stars: 1, amb: 0.2, over: function (c, cam) {
          if (a > 0) for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j += 2) { c.globalAlpha = a; S.arrow(c, cam, [1.9 + 0.1 * j, 0.5 + 0.34 * i, -1.6 + 0.3 * j], [1.9 + 0.1 * j - 1.3 * a, 0.5 + 0.34 * i - 0.4 * a, -1.6 + 0.3 * j + 1.25 * a], C.sun, 3.4); c.globalAlpha = 1; }
          if (b > 0) for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) { c.globalAlpha = b; H.ray3(c, cam, [i * 0.27, -0.56, j * 0.26], [i * 0.36, -0.7 - 0.85 * b, j * 0.36], HOT, 3, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); c.globalAlpha = 1; }
        } }); F.shade('r', 0.4); F.say('a1+0.8', 'a1.in-1.4', ['לא חם מדי,', 'לא קר מדי'], { y: 430, s: 92 }); F.say('a1.in-0.6', 'a2-0.4', ['בוחרים', 'מה נכנס'], { y: 370, s: 92, cs: [null, C.sun] }); F.say('a1.out-0.8', 'a2-0.4', ['ובוחרים', 'מה יוצא'], { y: 620, s: 92, cs: [null, HOT] });
      } },
      { a: 'a2-0.4', fi: 0.8, draw: function () {
        var u = F.t - F.at('a2'), v = F.go('a2.blanket+1.6', 'a2.sees+1.2'), b = F.go('a2.radiator-0.3', 'a2.radiator+0.7'); F.sat({ sat: { open: 0, wing: 0, rad: 0.6 }, cam: { yaw: 42 - 118 * v + u * 0.8, pitch: 20 - 6 * v, dist: 5.4, fov: 32, at: [0, -0.05, 0], shift: [-0.18, 0.01] }, sun: [0.55, 0.62, -0.56], stars: 1, amb: 0.24, over: function (c, cam) {
          if (b > 0) for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) { c.globalAlpha = b; H.ray3(c, cam, [i * 0.27, -0.56, j * 0.26], [i * 0.36, -0.7 - 0.85 * b, j * 0.36], HOT, 3, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); c.globalAlpha = 1; }
        } }); F.shade('r', 0.4); F.say('a2.blanket-0.4', 'a2.sees-1.8', ['שמיכה', 'כמעט על כל דופן'], { y: 440, s: 84, cs: [C.sun] }); F.say('a2.sees-1.2', 'a2.radiator-0.8', ['הצד שהשמש', 'לא רואה'], { y: 440, s: 84, cs: [null, C.ice] }); F.num('a2.radiator-0.3', 'a3-0.4', '0.6 מ"ר', 'של אריחי מראה', { y: 480, s: 170, c: C.ice });
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () { F.space(); F.sim('sum-card', { st: { q: 200, a: 0.6, h: 40, lv: false }, a: 'a3-0.4', box: [215, 6, 1490, 838] }); } },

      /* ---- the next chapter ---- */
      { a: 'b1-0.4', fi: 1, draw: function () {
        var u = F.t - F.at('b1'), d = F.at('b2') - F.at('b1'); F.clip('cities', { speed: 0.42, dim: 0.1 }); F.sat({ stars: 0, sat: { wing: 0 }, cam: { yaw: 150 - u * 0.9, pitch: 16, dist: 9.6, fov: 32, at: [0, 0, 0], shift: [-0.24 + 0.1 * u / d, -0.1] }, sun: S.unit([0.4, 0.5, -0.7]), shine: 0.6, amb: 0.16 });
        F.shade('r', 0.55); F.say('b1+0.6', 'b1.room-0.2', ['הלוויין שלנו', 'חי'], { y: 430, s: 96, cs: [null, C.mint] }); F.say('b1.picture-1.6', 'b1.second-3', ['אף אחד עוד', 'לא ראה תמונה'], { y: 430, s: 88, cs: [null, C.coral] }); F.num('b1.second-2.4', 'b1.minutes-1.4', '7.5', 'ק"מ בכל שנייה', { y: 470, s: 200 }); F.num('b1.minutes-0.9', 'b2-0.4', '10', 'דקות להוריד הכול', { y: 470, s: 220, c: C.sun });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.photo('film/sky-shade.jpg', { z: [1.12, 1.2], x: 0.5, y: 0.2, flat: true, dim: 0.42 }); F.shade('r', 0.5); F.say('b2.map-0.3', 'b2.pictures-2.2', ['לחבר את המפה'], { y: 470, s: 96 }); } },
      { a: 'b2.pictures-2', fi: 0.8, open: [960, 420, 60], draw: function () { F.space(); F.sim('sum-card', { k: 'z', st: [['b2.pictures-2', { q: 200, a: 0.6, h: 40, lv: false }], ['b2.pictures-0.4', { q: 200 }], ['b2.pictures+1.2', { q: 250 }]], a: 'b2.pictures-2', box: [215, 6, 1490, 838] }); } }
    ];
  }
});
