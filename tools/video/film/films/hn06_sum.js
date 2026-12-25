/* Chapter 6, the closing film: the two questions of the opening get their answers, one after the other: a wave that is gathered in one direction and stands out above the noise, and then an
   area, the rate times the time. Only then Galileo again, as two chains of causes: what the stuck antenna did, and what put it right, each link with the topic that explains it.
   Voice alone: no music and no effects under words. */
FILM({
  name: 'סיום הפרק: התשובות, ואיך הצילו את Galileo',
  about: 'סיום פרק 6: איך מדברים עם לוויין רחוק, מה קובע כמה מידע עובר, ואיך הצילו את החללית Galileo בלי לתקן את האנטנה שלה',
  sources: ['Taylor, Cheung, Seo: Galileo Telecommunications (JPL DESCANSO, 2002)', 'NASA/JPL: The Galileo Mission to Jupiter', 'NASA, Earth in 4K (jsc2023m000111)', 'USDA NAIP / USGS, 2022 (the harbour town)', 'NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team, PIA23955 (the fields in infrared)'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'סיום פרק 6 · השאלה הראשונה', 'איך מדברים עם לוויין רחוק'], ['a2-0.4', 'סיום פרק 6 · השאלה הראשונה', 'למה אות חלש מספיק'], ['a3-0.4', 'סיום פרק 6 · השאלה השנייה', 'מה קובע כמה מידע עובר'], ['b1-0.4', 'סיום פרק 6 · דוגמה', 'מה קרה ל-Galileo'],
    ['b3-0.4', 'סיום פרק 6 · דוגמה', 'איך הצילו את המשימה'], ['r1-0.4', 'סיום פרק 6', 'מה מחכה בפרק הבא'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew (the captions), quiet seconds after] */
  rows: [
    ['s0', 'This is the end of chapter six. At the beginning we asked two questions: |q1| how do you talk to a satellite that is so far away? |q2| And what decides how much information gets through? Now we can put the answers together. Then we will go back to |gal| Galileo, and see how it was saved, although nobody could repair its antenna.',
      'הגענו לסוף פרק 6. בתחילת הפרק שאלנו שתי שאלות: |q1| איך מדברים עם לוויין כל כך רחוק? |q2| ומה קובע כמה מידע עובר? עכשיו אפשר לחבר את התשובות. ואחר כך נחזור אל |gal| Galileo, ונבין איך הצילו את המשימה, אף שאי אפשר היה לתקן את האנטנה.', 1.0],
    ['a1', "Let's start with the first question. Between us and the satellite there is nothing but a |wave| wave. We change it again and again, and every change carries a few |bits| bits. But on the way the wave |spreads| spreads out, until almost nothing of it is left. So we don't shout. The satellite sends the wave in |one| one direction only, with a small dish. And on the ground, a very |big| big dish catches as much of it as it can.",
      'נתחיל בשאלה הראשונה. בינינו לבין הלוויין יש רק |wave| גל. משנים אותו שוב ושוב, וכל שינוי נושא |bits| כמה ביטים. אבל בדרך הגל |spreads| מתפזר, עד שכמעט לא נשאר ממנו כלום. לכן לא צועקים. הלוויין שולח את הגל |one| רק לכיוון אחד, עם צלחת קטנה. ועל הקרקע, צלחת |big| גדולה מאוד אוספת ממנו כמה שאפשר.', 1.2],
    ['a2', "What finally reaches the station is about a |billionth| billionth of a watt. And that is enough. Because it doesn't matter how |strong| strong the signal is. What matters is how far it stands |above| above the noise. Think of the |stadium| stadium again: your friend doesn't need you to be loud. Your friend only needs to hear you |over| over the crowd.",
      'בסוף מגיעה לתחנה בערך |billionth| מיליארדית הוואט. וזה מספיק. כי לא חשוב כמה האות |strong| חזק. חשוב כמה הוא בולט |above| מעל הרעש. נחזור לרגע אל |stadium| האצטדיון: החבר לא צריך שתדברו בקול רם. הוא רק צריך לשמוע אתכם |over| מעל הקהל.', 4.8],
    ['a3', 'This also answers the second question. The amount of information depends on two things: the |rate| rate, and the |time| time. The rate is how fast we can send. The further the signal stands above the noise, the |faster| faster we can send, and still understand every bit. The time is how many minutes a day a |station| station can see the satellite. And that depends on |where| where the stations stand.',
      'מכאן באה גם התשובה לשאלה השנייה. כמות המידע תלויה בשני דברים: |rate| בקצב |time| ובזמן. הקצב הוא כמה מהר אפשר לשדר. ככל שהאות בולט יותר מעל הרעש, אפשר לשדר |faster| מהר יותר ועדיין להבין כל ביט. והזמן הוא כמה דקות ביממה |station| תחנה רואה את הלוויין. זה תלוי |where| במקום שבו התחנות עומדות.', 4.4],
    ['b1', 'And now we can explain what happened to |gal| Galileo. Its big antenna got |stuck| stuck, half closed. So it could no longer gather the wave in |one| one direction. The transmitter had not changed, and neither had the distance. But |thousand| ten thousand times less energy reached the Earth.',
      'עכשיו אפשר להסביר מה קרה |gal| ל-Galileo. האנטנה הגדולה שלה |stuck| נתקעה חצי סגורה. לכן היא כבר לא יכלה לרכז את הגל |one| לכיוון אחד. המשדר לא השתנה, וגם המרחק לא. אבל לכדור הארץ הגיעה |thousand| פי 10,000 פחות אנרגיה.', 1.0],
    ['b2', 'There was only one way left to stand out above the noise: to send |slowly| slowly, so that every bit gets more energy. Ten bits a second. At that rate, a single |picture| picture takes six days.',
      'נשארה רק דרך אחת לבלוט מעל הרעש: לשדר |slowly| לאט, כדי שכל ביט יקבל יותר אנרגיה. 10 ביטים בשנייה. בקצב כזה, תמונה |picture| אחת יורדת במשך 6 ימים.', 1.8],
    ['b3', 'Nobody could reach the antenna. So the team improved everything |else| else. First, |fewer| fewer bits: a new program on board compressed every picture before sending it. Then, a better |code| code: with extra check bits, the ground could correct more mistakes by itself, so each bit needed less energy. And finally, a bigger |ear| ear: several giant dishes on the ground, listening together. These gains |multiply| multiply. Together, they brought down a |hundred| hundred times more information.',
      'אל האנטנה אי אפשר היה להגיע. לכן הצוות שיפר את כל |else| השאר. קודם, |fewer| פחות ביטים: תוכנה חדשה בחללית דחסה כל תמונה לפני השידור. אחר כך, |code| קוד טוב יותר: בעזרת ביטי בדיקה נוספים, על הקרקע תיקנו יותר טעויות, ולכן הספיקה פחות אנרגיה לכל ביט. ולבסוף, |ear| אוזן גדולה יותר: כמה צלחות ענק על הקרקע, שמקשיבות יחד. השיפורים |multiply| מכפילים זה את זה. ביחד ירד |hundred| פי 100 יותר מידע.', 1.8],
    ['b4', "The antenna itself stayed half |closed| closed until the end of the mission. But in a link budget it doesn't matter where the help comes |from| from. What you |lose| lose in one place, you can win back in others.",
      'האנטנה עצמה נשארה חצי |closed| סגורה עד סוף המשימה. אבל בתקציב הקשר לא משנה |from| מאיפה באה העזרה. מה |lose| שמפסידים במקום אחד, אפשר להשלים במקומות אחרים.', 4.4],
    ['r1', 'So now the pictures reach the ground: four hundred million bits every |second| second, for almost three |hours| hours a day. But what can we really |see| see in them, from seven hundred kilometres up? A |car| car? A |tree| tree? A field that is |sick| sick, before the farmer notices? That is the next chapter, and the |last| last one.',
      'אז עכשיו התמונות מגיעות אל הקרקע: 400 מיליון ביטים |second| בכל שנייה, כמעט 3 |hours| שעות ביממה. אבל מה באמת אפשר |see| לראות בהן, מגובה של 700 ק"מ? |car| מכונית? |tree| עץ? או שדה |sick| חולה, עוד לפני שהחקלאי שם לב? על זה הפרק הבא, |last| והאחרון.', 1.2],
    ['r2', "But before that, it's |you| your turn. First, connect the concept |map| map of this chapter. Then the dish of our own satellite gets |stuck| stuck, just like Galileo's, and only the |wide| small antenna is left. Can you still bring down |all| all the pictures?",
      'אבל לפני זה, |you| תורכם. קודם חברו את |map| מפת המושגים של הפרק. ואז הצלחת של הלוויין שלנו |stuck| נתקעת, בדיוק כמו ב-Galileo, ונשארת רק |wide| האנטנה הקטנה. האם תצליחו להוריד |all| את כל התמונות בכל זאת?', 1.6]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, NIGHT = '#0a1024', GREY = '#b9c9e2';
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }
    function soft(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= al; fn(); X.restore(); }
    function size(im) { return [im.naturalWidth || im.width, im.naturalHeight || im.height]; }
    function ring(p, r, al, c, w) { soft(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function sat(x, y, dist, more, o) { var u = F.t; F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * u) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }
    /* a radio wave (or a voice) that leaves p toward q: arcs inside an angle of 2 x open degrees */
    function voice(p, q, open, al, c, w, step, top) { if (al <= 0) return; var a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), i, r; step = step || 92; X.save(); if (top) { X.beginPath(); X.rect(0, top, 1920, 1080); X.clip(); } X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w || 6; for (i = 0; i < L / step + 1; i++) { r = 60 + (i + (F.t * 1.5) % 1) * step; if (r > L - 40) continue; X.globalAlpha = al * Math.min(1, (r - 50) / 60, (L - 30 - r) / 90) * (1 - 0.55 * r / L); X.beginPath(); X.arc(p[0], p[1], r, a - open * D, a + open * D); X.stroke(); } X.restore(); }

    /* a narrow beam in the plane of the screen: from p along the angle a, l long */
    function wedge(p, a, l, half, col, al) { if (al <= 0) return; var g = X.createLinearGradient(p[0], p[1], p[0] + l * Math.cos(a), p[1] + l * Math.sin(a)); g.addColorStop(0, col + '.85)'); g.addColorStop(1, col + '.25)'); soft(al, function () { X.fillStyle = g; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(p[0] + l * Math.cos(a - half), p[1] + l * Math.sin(a - half)); X.lineTo(p[0] + l * Math.cos(a + half), p[1] + l * Math.sin(a + half)); X.closePath(); X.fill(); }); }

    /* ---- the same places as in the opening film: the station at dusk with our satellite above it, and the stadium ---- */
    var DISH = [500, 360], SAT = [1000, 268], FEED = [SAT[0] - 40, SAT[1] + 44];
    function station() { F.photo('ch6/dusk-dish', { z: [1.03, 1.03], x: 0.3, y: 0.72, move: 0 }); F.shade('r', 0.5); X.save(); X.fillStyle = 'rgba(6,10,26,.28)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    function crowd() {
      var im = F.img('film/crowd.jpg'), k = 0.71, h = 612 * k, y = 824 - 300 * k, g; F.fill(NIGHT); g = X.createRadialGradient(960, 800, 80, 960, 800, 1200); g.addColorStop(0, 'rgba(110,146,220,.42)'); g.addColorStop(1, 'rgba(110,146,220,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
      if (im) X.drawImage(im, 960 - 1580 * k, y, 3160 * k, h); X.fillStyle = 'rgba(10,16,38,.3)'; X.fillRect(0, y, 1920, h); g = X.createLinearGradient(0, y - 2, 0, y + 100 * k); g.addColorStop(0, '#17234a'); g.addColorStop(0.45, 'rgba(23,35,74,.92)'); g.addColorStop(1, 'rgba(23,35,74,0)'); X.fillStyle = g; X.fillRect(0, y - 2, 1920, 100 * k + 4);
      g = X.createLinearGradient(0, y + h - 190 * k, 0, y + h - 40 * k); g.addColorStop(0, 'rgba(10,16,36,0)'); g.addColorStop(1, NIGHT); X.fillStyle = g; X.fillRect(0, y + h - 190 * k, 1920, 192 * k);
    }

    /* ---- the second answer as one picture: the amount of information is an area. Its height is the rate, as high as the signal stands (on the left); its width is the time (the stations under it).
       Every tile is a picture that came down. r, t: 0 to 1 of the full height and width ---- */
    var AX = 372, AY = 800, AW = 740, AH = 444, SHOT = ['ground/fields-12km', 'ch7/atoll', 'ground/farm-1km', 'ch7/river-plume', 'ground/fields-3km', 'ch7/delta', 'ch7/glacier', 'ground/fields-60km', 'ch7/salt-ponds'], small = {};
    function thumb(name, n) { var im, s, c; if (small[name]) return small[name]; im = F.img(name); if (!im) return null; s = size(im); c = document.createElement('canvas'); c.width = c.height = n || 148; var m = Math.min(s[0], s[1]) * 0.8, g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, (s[0] - m) / 2, (s[1] - m) / 2, m, m, 0, 0, c.width, c.height); return (small[name] = c); }
    function area(r, t, al) {
      soft(al, function () {
        var W = AW * t, H = AH * r, i, j, im; X.save(); X.beginPath(); X.rect(AX, AY - H, W, H); X.clip(); X.fillStyle = '#101f42'; X.fillRect(AX, AY - H, W, H);
        for (i = 0; i < 10 && i * 74 < W; i++) for (j = 0; j < 6 && j * 74 < H; j++) { im = thumb(SHOT[(i * 4 + j * 7) % 9]); if (im) X.drawImage(im, AX + i * 74 + 3, AY - (j + 1) * 74 + 3, 68, 68); } X.restore();
        X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = 5; X.strokeRect(AX, AY - H, W, H);
      });
    }
    function dish(p, q, c, al) { soft(al, function () { var a = Math.atan2(q[1] - (p[1] - 34), q[0] - p[0]); X.save(); X.translate(p[0], p[1] - 34); X.strokeStyle = '#dfe6f2'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.moveTo(-20, 36); X.lineTo(20, 36); X.stroke(); X.rotate(a); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(16, -32); X.quadraticCurveTo(-26, 0, 16, 32); X.quadraticCurveTo(-4, 0, 16, -32); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(-4, 0); X.lineTo(26, 0); X.stroke(); X.restore(); F.dot(p[0] + 27 * Math.cos(a), p[1] - 34 + 27 * Math.sin(a), 6, c); }); }

    /* ---- Galileo from the side: its antenna looks along the angle deg of the screen ---- */
    function gal(at, deg, dist, o, more) { var q = S.mul(S.turn([1, 0, 0], -(deg + 90)), S.turn([0, 0, 1], 200)); F.sat(Object.assign({ stars: 0.8, sat: null, map: function () { return S.move(P.galileo(o), [0, 0, 0], q); }, cam: { yaw: 0, pitch: 0, dist: dist, fov: 34, at: [0, 0, 0], shift: [(at[0] - 960) / 1920, (at[1] - 540) / 1080] }, sun: [0.75, 0.3, -0.55], shine: 0.95, amb: 0.3, marks: { mid: S.apply(q, [0, 0, -0.45]), tip: S.apply(q, P.galileo.tip) } }, more)); }
    /* a picture as a square plate; part: how much of its lines has arrived */
    function plate(name, x, y, w, part, al) { soft(al == null ? 1 : al, function () { var im = F.img(name), s, h = w; X.fillStyle = '#05070f'; X.beginPath(); X.roundRect(x - w / 2, y - h / 2, w, h, 14); X.fill(); X.save(); X.clip(); if (im && part > 0) { s = size(im); X.save(); X.beginPath(); X.rect(x - w / 2, y - h / 2, w, h * part); X.clip(); X.drawImage(im, x - w / 2 * 1.04, y - h / 2 * 1.04, w * 1.04, w * 1.04 * s[1] / s[0]); X.restore(); } X.restore(); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 4; X.beginPath(); X.roundRect(x - w / 2, y - h / 2, w, h, 14); X.stroke(); if (part > 0 && part < 1) { X.fillStyle = '#fff'; X.fillRect(x - w / 2, y - h / 2 + h * part - 2, w, 4); } }); }
    /* eight bits, the last one is the check bit; bad: 0 to 1 how wrong the wrong one is, ok: 0 to 1 it is put right */
    function bits(x, y, bad, ok, al) { soft(al, function () { [1, 0, 1, 1, 0, 0, 1, 0].forEach(function (b, i) { var w = 104, px = x + (i - 3.5) * 118, wrong = i === 2, c = i === 7 ? C.mint : wrong && ok > 0.5 ? C.mint : wrong && bad > 0.5 ? C.coral : 'rgba(255,255,255,.75)'; X.fillStyle = wrong && ok > 0.5 ? 'rgba(126,240,196,.2)' : wrong && bad > 0.5 ? 'rgba(255,138,120,.24)' : 'rgba(255,255,255,.08)'; X.beginPath(); X.roundRect(px - w / 2, y - w / 2, w, w, 18); X.fill(); X.strokeStyle = c; X.lineWidth = 6; X.stroke(); F.text(String(wrong && bad > 0.5 && ok <= 0.5 ? 1 - b : b), px, y + 25, { s: 72, w: 800, a: 'center', c: i === 7 || (wrong && (ok > 0.5 || bad > 0.5)) ? c : '#ffffff', ltr: true }); }); }); }

    /* what led to what: a chain that grows from the top down, under each link the topic that explains it. The newest link shines */
    var BAD = [['b1.stuck-0.1', 'האנטנה נתקעה', ''], ['b1.one-0.1', 'הגל מתפזר', 'נושא 2 · אנטנה: לרכז במקום לצעוק'], ['b1.thousand-0.1', 'פי 10,000 פחות אנרגיה', 'נושא 4 · תקציב הקשר'], ['b2.slowly-0.1', 'חייבים לשדר לאט', 'נושא 3 · לשמוע לחישה'], ['b2.picture-0.1', 'תמונה אחת ב-6 ימים', '']],
      GOOD = [['b3.fewer-0.1', 'פחות ביטים לתמונה', 'נושא 1 · איך גל נושא מידע'], ['b3.code-0.1', 'קוד שמתקן יותר טעויות', 'נושא 3 · לשמוע לחישה'], ['b3.ear-0.1', 'כמה צלחות יחד', 'נושא 2 · אנטנה: לרכז במקום לצעוק'], ['b3.hundred-0.1', 'פי 100 יותר מידע', '']];
    function chain(l, c) {
      var x0 = 1800, y0 = 330, st = 132, now = -1; l.forEach(function (k, i) { if (F.t >= F.at(k[0])) now = i; });
      l.forEach(function (k, i) {
        var p = F.io(k[0], null, 0.6), y = y0 + i * st, on = i === now, last = i === l.length - 1; if (p <= 0) return; if (i) F.poly([[x0, y - st + 22], [x0, y - st + 22 + (st - 44) * F.eo(p)]], 'rgba(255,255,255,.45)', 5);
        F.dot(x0, y, on ? 17 : 12, last ? c : on ? C.sun : '#fff', { al: p, glow: on ? 18 : 0 }); F.text(k[1], x0 - 52, y + 16, { s: 56, w: 700, a: 'right', c: last ? c : on ? C.sun : C.w, al: p }); if (k[2]) F.text(k[2], x0 - 52, y + 62, { s: 35, w: 500, a: 'right', c: C.ink, al: p });
      });
    }
    /* the Earth, small and far away */
    function earth(p, r) { F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20, pitch: 12, dist: 40, fov: 2 * Math.atan(216 / (r / 2.5) / 40) / D, at: [0, 0, 0], upz: 1, shift: [(p[0] - 960) / 1920, (p[1] - 540) / 1080] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], (F.t * 1.2) % 360))], sun: S.unit([0.7, 0.5, -0.2]), shadow: 0, amb: 0.34 }); }); }
    /* the harbour with one pixel for every five metres: a car is about one of them */
    var five = null; function thumb5() { var im, g; if (five) return five; im = F.img('ground/see-harbor'); if (!im) return null; five = document.createElement('canvas'); five.width = 66; five.height = 44; g = five.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 66, 44); return five; }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () { F.photo('ch6/silhouette', { z: [1.24, 1.32], x: 1, y: 0.7 }); F.shade('r', 0.86); F.title(0.3, 's0.q1-0.7', 'סיום פרק 6', ['תקשורת', 'ותחנות קרקעיות'], { y: 470, s: 118 }); } },
      { a: 's0.q1-0.6', fi: 0.9, draw: function () { var u = F.t - F.at('s0.q1-0.6'); F.space(); F.sat({ stars: 0.5, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + u * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.21, -0.01] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.say('s0.q1-0.1', 's0.gal-0.7', ['איך מדברים עם', 'לוויין כל כך רחוק?'], { y: 330, s: 80, cs: [C.sun, C.sun] }); F.say('s0.q2-0.1', 's0.gal-0.7', ['מה קובע', 'כמה מידע עובר?'], { y: 640, s: 80, cs: [C.mint, C.mint] }); } },
      { a: 's0.gal-0.7', fi: 0.9, draw: function () { F.photo('ch6/umbrella', { z: [1.12, 1.2], x: 0.75, y: 0.4, dim: 0.34 }); F.shade('r', 0.84); F.say('s0.gal', 999, ['Galileo', 'איך הצילו את המשימה', 'בלי לתקן את האנטנה?'], { y: 400, s: 80, cs: [null, C.sun, C.sun] }); } },

      /* ---- the first question: a wave that is gathered in one direction ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var w = F.io('a1.wave-0.6', 'a1.spreads-0.1', 0.8, 0.7), b = F.io('a1.bits-0.3', 'a1.spreads-0.1', 0.6, 0.6), sp = F.io('a1.spreads-0.2', null, 0.8), nar = F.go('a1.one-0.5', 'a1.one+1.1'), big = F.io('a1.big-0.2', null, 0.6), i, u, dx = DISH[0] - FEED[0], dy = DISH[1] - FEED[1]; station();
        soft(w, function () { N.ripple(X, FEED[0], FEED[1], DISH[0] + 20, DISH[1] - 2, C.sun, { len: 46, amp: 13, w: 6, ph: F.t * 1.3 }); });
        if (b > 0) for (i = 0; i < 7; i++) { u = (F.t * 0.14 + i / 7) % 1; F.text('1011001'[i], FEED[0] + dx * u, FEED[1] + dy * u - 44, { s: 56, w: 800, a: 'center', c: C.w, al: b * Math.min(1, 7 * u, 7 * (1 - u)), ltr: true, sh: 1 }); }
        wedge(FEED, Math.atan2(dy, dx), Math.hypot(dx, dy) - 20, 7 * D, 'rgba(255,211,107,', 0.55 * F.io('a1.one+0.5', null, 0.8)); voice(FEED, DISH, F.lerp(66, 7, nar), sp, C.sun, F.lerp(5, 7, nar), 74); sat(SAT[0], SAT[1], 14); ring(FEED, 44, F.io('a1.one-0.2', 'a1.big-0.4', 0.5, 0.5), '#ffffff', 8);
        soft(big, function () { X.beginPath(); X.ellipse(436, 392, 346, 176, 0, 0, 7); X.lineWidth = 7; X.strokeStyle = C.mint; X.stroke(); });
        F.say('a1.wave-0.3', 'a1.spreads-0.6', ['רק גל'], { y: 420, s: 120, c: C.sun }); F.say('a1.bits-0.2', 'a1.spreads-0.6', ['והביטים כתובים', 'עליו'], { y: 570, s: 72 });
        F.say('a1.spreads-0.2', 'a1.one-0.6', ['בדרך', 'הוא מתפזר'], { y: 440, s: 92, cs: [null, C.coral] });
        F.say('a1.one-0.2', 999, ['בלוויין: צלחת קטנה,', 'רק לכיוון אחד'], { y: 490, s: 64, cs: [null, C.sun] }); F.say('a1.big-0.1', 999, ['על הקרקע: צלחת גדולה,', 'שאוספת יותר'], { y: 710, s: 64, cs: [null, C.mint] });
      } },
      { a: 'a2-0.4', fi: 0.9, draw: function () { F.space(); F.port('ch6/big-dish', [560, 570, 392], { z: 1.16, y: 0.3 }); F.say('a2.billionth-1.2', 999, ['בערך', 'מיליארדית הוואט'], { y: 430, s: 92, cs: [null, C.sun] }); F.say('a2.billionth+2', 999, ['וזה מספיק'], { y: 700, s: 76, c: C.mint }); } },
      /* loud in a loud place, quiet in a quiet place */
      { a: 'a2.strong-1.7', fi: 0.9, draw: function () {
        var p = F.io('a2.strong-1.4', null, 0.7), q = F.io('a2.above-1.5', null, 0.7); F.space();
        P.level(F, [1060, 340, 720, 400], 0.7, 0.86, { al: p, wide: 0.05, line: p }); F.text('אות חזק, רעש חזק', 1420, 830, { s: 58, w: 700, a: 'center', al: p }); F.text('לא שומעים', 1420, 912, { s: 66, w: 800, a: 'center', c: C.coral, al: F.io('a2.strong-0.1', null, 0.6) });
        P.level(F, [140, 340, 720, 400], 0.42, 0.13, { al: q, wide: 0.05, line: q, gap: q }); F.text('אות חלש, רעש חלש', 500, 830, { s: 58, w: 700, a: 'center', al: q }); F.text('שומעים', 500, 912, { s: 66, w: 800, a: 'center', c: C.mint, al: F.io('a2.above-0.1', null, 0.6) });
      } },
      { a: 'a2.stadium-1.0', fi: 1, draw: function () {
        var you = [1130, 832], pal = [330, 832], NX = [110, 292, 880, 320], ov = F.io('a2.over-0.8', null, 0.6), l; crowd(); voice(you, pal, 9, 1, C.sun, 8, 92, 690); ring(you, 44, 1, C.sun); ring(pal, 44, 1, C.mint); F.text('אתם', you[0], you[1] - 74, { s: 52, w: 800, a: 'center', c: C.sun }); F.text('החבר', pal[0], pal[1] - 74, { s: 52, w: 800, a: 'center', c: C.mint });
        l = P.level(F, NX, 0.8, 0.36, { at: 0.55, wide: 0.04, line: 1, gap: ov }); F.text('הקהל', NX[0] + NX[2] - 4, l.noise - 18, { s: 44, w: 800, c: GREY }); F.text('הקול שלכם', l.x - 74, 360, { s: 44, w: 800, c: C.sun });
        F.say('a2.stadium+0.4', 'a2.end+0.2', ['לא חייבים לצעוק.'], { y: 340, s: 72 }); F.say('a2.over-1.5', 'a2.end+0.2', ['מספיק לבלוט', 'מעל הקהל'], { y: 466, s: 80, cs: [C.sun, C.sun] });
        F.rule('a2.end+0.5', 999, ['לא חשוב כמה האות חזק.', 'חשוב כמה הוא מעל הרעש.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- the second question: the rate times the time ---- */
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var rt = F.io('a3.rate-0.4', null, 0.7), tm = F.io('a3.time-0.3', null, 0.7), r = key([['a3', 1], ['a3.time+1.3', 1], ['a3.time+2.6', 0.3], ['a3.faster-0.7', 0.3], ['a3.faster+1.3', 1]]), t = key([['a3', 1], ['a3.station-2.2', 1], ['a3.station-0.8', 0.18], ['a3.where-0.8', 0.18], ['a3.where+1.1', 1]]), st = F.io('a3.station-0.8', null, 0.6), two = F.io('a3.where-0.6', null, 0.6), top = AY - AH * r; F.space();
        soft(rt, function () { F.arrow([AX, AY], [AX, AY - AH - 56], 'rgba(255,255,255,.6)', 4); }); soft(tm, function () { F.arrow([AX, AY], [AX + AW + 60, AY], 'rgba(255,255,255,.6)', 4); });
        P.level(F, [70, AY - AH, 250, AH], r, 0.13, { al: rt, wide: 0.09, line: rt * 0.9 }); F.poly([[200, top + 4], [AX, top + 4]], 'rgba(255,211,107,.85)', 4, { al: rt, dash: [10, 12] }); F.text('הקצב', 195, 316, { s: 60, w: 800, a: 'center', c: C.sun, al: rt }); F.text('הרעש', 195, AY + 46, { s: 38, w: 700, a: 'center', c: GREY, al: rt });
        area(r, t, F.io('a3-0.2', null, 0.7)); F.text('הזמן', AX + AW, 886, { s: 60, w: 800, a: 'right', c: C.mint, al: tm }); [0, 1].forEach(function (j) { dish([AX + 60 + j * 180, 906], [AX + 160 + j * 180, 700], C.mint, j ? two : st); });
        F.say('a3+0.2', 'a3.rate-0.5', ['כמה תמונות', 'יורדות ביממה?'], { y: 440, s: 84 }); F.say('a3.rate-0.2', 'a3.faster-2.6', ['הקצב'], { y: 420, s: 110, c: C.sun }); F.say('a3.time-0.2', 'a3.faster-2.6', ['כפול הזמן'], { y: 560, s: 110, c: C.mint });
        F.say('a3.faster-2.2', 'a3.station-2.6', ['אות בולט יותר,', 'שידור מהיר יותר'], { y: 440, s: 80, cs: [null, C.sun] }); F.say('a3.station-2.2', 'a3.where-1.8', ['כמה דקות ביממה', 'תחנה רואה אותו'], { y: 440, s: 76, cs: [C.mint] }); F.say('a3.where-1.5', 'a3.end+0.2', ['תחנה ליד כל קוטב:', '172 דקות ביממה'], { y: 440, s: 76, cs: [null, C.mint] });
        F.rule('a3.end+0.5', 999, ['כמה מידע עובר?', 'הקצב כפול הזמן.'], { s: 100, cs: [null, C.sun] });
      } },

      /* ---- what went wrong ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var E = [1010, 330], V = [390, 690], a = Math.atan2(E[1] - V[1], E[0] - V[0]), o = 0.76 * F.lin('b1-0.4', 'b1.stuck-0.1'), z = F.t - F.at('b1.stuck'), j = z > 0 && z < 0.7 ? 5 * Math.sin(z * 60) * (1 - z / 0.7) : 0, pl = F.io('b1.one-2.4', 'b1.one+0.5', 0.6, 0.6), sp = F.io('b1.one-0.1', null, 0.8), p; F.space(); gal([V[0] + j, V[1]], a / D, 7.7, { open: o, stuck: true, lit: 0 }); p = F.spot.tip || V;
        earth(E, 46); F.text('כדור הארץ', E[0], E[1] + 108, { s: 44, w: 700, a: 'center' });
        if (pl > 0) [-1, 1].forEach(function (k) { F.poly([[p[0] + 14 * k * Math.sin(a) + 20 * Math.cos(a), p[1] - 14 * k * Math.cos(a) + 20 * Math.sin(a)], [E[0] + k * 46 * Math.sin(a), E[1] - k * 46 * Math.cos(a)]], 'rgba(255,255,255,.85)', 4, { al: pl, dash: [12, 12] }); }); F.text('התוכנית: אלומה צרה', 950, 650, { s: 44, w: 700, a: 'center', al: pl });
        voice(p, E, 78, sp, C.sun, 6, 74); chain(BAD, C.coral);
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        var s = F.go('b2.slowly-0.4', 'b2.slowly+1.8'), l; F.space(); l = P.level(F, [120, 380, 900, 420], F.lerp(0.2, 0.82, s), 0.36, { wide: F.lerp(0.012, 0.07, s), line: 1, gap: F.io('b2.slowly+1.6', null, 0.6) }); F.text('הרעש', 1016, l.noise - 18, { s: 46, w: 800, c: GREY });
        F.text('מהר: כל ביט נבלע ברעש', 570, 330, { s: 56, w: 800, a: 'center', al: F.io('b2+0.4', 'b2.slowly-0.4', 0.6, 0.4) }); F.text('לאט: כל ביט מקבל יותר אנרגיה', 570, 330, { s: 56, w: 800, a: 'center', c: C.sun, al: F.io('b2.slowly+0.1', null, 0.6) }); chain(BAD, C.coral);
      } },
      { a: 'b2.picture-1.4', fi: 0.9, draw: function () {
        var d = F.lin('b2.picture-0.9', 'b3-0.8'), n = Math.floor((F.t - F.at('b2.picture-1.4')) * 10), i; F.space(); F.text('10 ביטים בשנייה', 590, 300, { s: 60, w: 800, a: 'center', c: C.sun }); for (i = Math.max(0, n - 13); i < n; i++) F.text((i * 7919 + 13 * i * i) % 5 < 2 ? '1' : '0', 590 + (i - Math.max(0, n - 13) - 6) * 62, 392, { s: 62, w: 700, a: 'center', c: C.sun, ltr: true });
        plate('film/io.jpg', 590, 662, 420, d); F.text('יום ' + Math.min(6, 1 + Math.floor(d * 6)), 920, 690, { s: 76, w: 800, a: 'center' }); chain(BAD, C.coral);
      } },

      /* ---- what put it right ---- */
      { a: 'b3-0.4', fi: 0.9, draw: function () { gal([540, 610], -40, 7, { open: 0.76, stuck: true, lit: F.io('b3.else-0.6', null, 0.6) }); F.say('b3+0.2', 'b3.fewer-0.5', ['אי אפשר לתקן', 'את האנטנה?'], { y: 420, s: 80 }); F.say('b3.else-2.4', 'b3.fewer-0.5', ['משפרים את', 'כל השאר'], { y: 660, s: 80, cs: [C.sun, C.sun] }); } },
      { a: 'b3.fewer-0.6', fi: 0.9, draw: function () { var k = F.go('b3.fewer+0.8', 'b3.fewer+3.2'), w = F.lerp(520, 190, k); F.space(); soft(k, function () { X.setLineDash([12, 14]); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 4; X.beginPath(); X.roundRect(590 - 260, 560 - 260, 520, 520, 14); X.stroke(); }); plate('film/io.jpg', 590, 560, w, 1); F.text(k < 0.5 ? 'תמונה אחת' : 'אותה תמונה, פחות ביטים', 590, 900, { s: 60, w: 700, a: 'center', c: k < 0.5 ? C.w : C.sun }); chain(GOOD, C.mint); } },
      { a: 'b3.code-0.6', fi: 0.9, draw: function () { var bad = F.io('b3.code+2.2', null, 0.3), ok = F.io('b3.code+5', null, 0.3); F.space(); bits(590, 540, bad, ok, 1); F.text('ביט בדיקה', 1003, 426, { s: 40, w: 700, a: 'center', c: C.mint, al: F.io('b3.code+0.6', null, 0.6) }); F.text('טעות בדרך', 413, 426, { s: 44, w: 800, a: 'center', c: C.coral, al: F.io('b3.code+2.2', 'b3.code+4.9', 0.4, 0.3) }); F.text('תוקן על הקרקע', 413, 426, { s: 44, w: 800, a: 'center', c: C.mint, al: F.io('b3.code+5.1', null, 0.4) }); chain(GOOD, C.mint); } },
      { a: 'b3.ear-0.8', fi: 0.9, draw: function () { F.space(); F.port('ch6/six-dishes', [590, 570, 400], { z: 1.12, x: 0.97, y: 0.6 }); chain(GOOD, C.mint); } },
      { a: 'b3.multiply-0.9', fi: 0.9, draw: function () {
        /* one picture, and then a hundred in the same time */
        var n = F.t < F.at('b3.hundred-0.7') ? 1 : Math.min(100, 1 + Math.floor(99 * F.eio(F.clamp((F.t - F.at('b3.hundred-0.7')) / 1.8)))), L = ['film/io.jpg', 'film/europa.jpg', 'film/jupiter.jpg'], i, im, w; F.space(); F.text('באותו זמן', 590, 268, { s: 52, w: 700, a: 'center' });
        for (i = 0; i < 100; i++) { var x = 590 + (i % 10 - 4.5) * 62, y = 610 + (Math.floor(i / 10) - 4.5) * 62; X.fillStyle = 'rgba(255,255,255,.07)'; X.beginPath(); X.roundRect(x - 28, y - 28, 56, 56, 6); X.fill(); if (i < n) { im = thumb(L[Math.floor(F.rnd(i, 41) * 3)], 640); w = 150 + 260 * F.rnd(i, 42); if (im) X.drawImage(im, 60 + (520 - w) * F.rnd(i, 43), 60 + (440 - w) * F.rnd(i, 44), w, w, x - 28, y - 28, 56, 56); } } chain(GOOD, C.mint);
      } },
      { a: 'b4-0.4', fi: 0.9, draw: function () {
        F.photo('film/jupiter.jpg', { z: [1.12, 1.2], x: 0.2, y: 0.5, flat: true, dim: 0.35 }); gal([540, 590], -40, 7, { open: 0.76, stuck: true, lit: 1 }, { stars: 0 }); F.shade('r', 0.66); F.say('b4+0.2', 'b4.from-2', ['האנטנה נשארה', 'חצי סגורה'], { y: 440, s: 80, cs: [null, C.coral] }); F.say('b4.from-1.6', 'b4.end+0.2', ['לא משנה', 'מאיפה באה העזרה'], { y: 440, s: 80, cs: [null, C.sun] });
        F.rule('b4.end+0.5', 999, ['כשמפסידים במקום אחד,', 'משלימים במקומות אחרים.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- what comes next ---- */
      { a: 'r1-0.4', fi: 1, draw: function () { F.clip('ocean', { speed: 0.4, y: 0.05 }); F.shade('r', 0.62); sat(560, 520, 8.8); F.num('r1.second-2.6', 'r1.hours-1.4', '400', 'מיליון ביטים בכל שנייה', { y: 520, s: 200, us: 46 }); F.num('r1.hours-1', 999, '172', 'דקות ביממה', { y: 520, s: 200, us: 46, c: C.mint }); } },
      { a: 'r1.see-1.2', fi: 0.9, draw: function () {
        /* a harbour town from above, one pixel for five metres, as our camera would bring it down */
        var im = thumb5(), c = [560, 570, 392], k = 2.6, at = function (x, y) { return [c[0] + (x - 318) * k, c[1] + (y - 258) * k]; }, car = F.io('r1.car-0.2', null, 0.4), tree = F.io('r1.tree-0.1', null, 0.4); F.space();
        F.window(c, function () { if (im) { X.imageSmoothingEnabled = false; X.drawImage(im, c[0] - 318 * k, c[1] - 258 * k, 720 * k, 480 * k); X.imageSmoothingEnabled = true; } }); ring(at(422, 281), 46, car, C.sun, 9); ring(at(206, 227), 70, tree, C.mint, 9);
        F.say('r1.see-0.7', 'r1.car-0.4', ['מה רואים', 'מגובה 700 ק"מ?'], { y: 440, s: 84 }); F.say('r1.car-0.2', 999, ['מכונית?'], { y: 440, s: 104, c: C.sun }); F.say('r1.tree-0.1', 999, ['עץ?'], { y: 600, s: 104, c: C.mint });
      } },
      { a: 'r1.sick-1.4', fi: 0.9, draw: function () { F.photo('ch7/red-fields', { z: [1.06, 1.16], x: 0.3, dim: 0.12 }); F.shade('r', 0.86); F.say('r1.sick-0.6', 999, ['שדה חולה?'], { y: 440, s: 104, c: C.coral }); F.say('r1.last-1.6', 999, ['הפרק הבא,', 'והאחרון'], { y: 660, s: 76 }); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        /* the real map of the chapter, only its windows and the lines between them */
        var M = { img: ['', 91, 13, 'התמונות'], wave: ['sea-waves', 91, 50], dish: ['umbrella', 91, 87], far: ['', 64, 13, 'המרחק'], rain: ['anvil', 64, 87], mar: ['', 64, 50, 'המרווח'], noise: ['day-dish', 37, 13], slow: ['', 37, 50, 'הקצב'], wide: ['drum-sat', 37, 87], st: ['sunset-dish', 9, 31], ops: ['six-dishes', 9, 69] }, E = [['img', 'wave'], ['wave', 'dish'], ['dish', 'mar'], ['far', 'mar'], ['rain', 'mar'], ['noise', 'mar'], ['mar', 'slow'], ['wide', 'slow'], ['slow', 'st'], ['st', 'ops'], ['ops', 'wide']], at = function (n) { return [140 + 9.5 * n[1], 190 + 7.3 * n[2]]; }, t0 = F.at('r2.you-0.5'); F.space();
        E.forEach(function (e, i) { var p = F.eio(F.clamp((F.t - t0 - 0.5 - i * 0.16) / 0.5)), a = at(M[e[0]]), b = at(M[e[1]]); if (p > 0) F.poly([a, [F.lerp(a[0], b[0], p), F.lerp(a[1], b[1], p)]], 'rgba(170,205,255,.6)', 5); });
        Object.keys(M).forEach(function (k, i) { var p = F.eo(F.clamp((F.t - t0 - i * 0.08) / 0.5)), c = at(M[k]), r = (k === 'mar' ? 96 : 76) * p; if (r < 2) return; if (M[k][0]) F.port('ch6/' + M[k][0], [c[0], c[1], r], { c: 'rgba(255,255,255,.85)' }); else { F.window([c[0], c[1], r], function () { F.fill('#101f42'); }); F.text(M[k][3], c[0], c[1] + 14, { s: k === 'mar' ? 50 : 36, w: 700, a: 'center', al: p }); } });
        F.say('r2.you-0.1', 'r2.map-0.4', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.map', 999, ['מפת', 'המושגים'], { y: 440, s: 92 });
      } },
      { a: 'r2.stuck-1.6', fi: 0.9, draw: function () {
        F.space(); F.sim('sum-card', { box: [60, 160, 1280, 711], crop: [0, 0, 576, 320], fade: [0, 0, 0, 70], st: function (t) { return { p: 10, b: 400, z: 3, st: 2, how: t < F.at('r2.wide-0.3') ? 'dish' : 'wide' }; } });
        F.say('r2.stuck-0.6', 'r2.wide-0.6', ['הצלחת', 'נתקעה'], { y: 440, s: 92, cs: [null, C.coral] }); F.say('r2.wide-0.3', 'r2.all-1.1', ['המרווח יורד', 'מ-22 ל-1.6'], { y: 440, s: 76, cs: [null, C.coral] }); F.say('r2.all-0.9', 999, ['כל התמונות,', 'דרך האנטנה', 'הקטנה?'], { y: 420, s: 76, cs: [C.sun] });
      } }
    ];
  }
});
