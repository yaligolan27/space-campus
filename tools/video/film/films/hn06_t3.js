/* Chapter 6, topic 3: hearing a whisper. Four parts, by the steps of the topic: the noise that is always there, how it makes errors, slow is heard better, and repairing errors without asking again. */
FILM({
  name: 'לשמוע לחישה',
  about: 'מאיפה בא הרעש שכל מקלט שומע, איך הוא יוצר טעויות, איך נשמעים טוב יותר כשמשדרים לאט, ואיך מתקנים טעויות בלי לבקש שוב. הדוגמה: Voyager 1, שנשמעת אצלנו ממרחק של כמעט 26 מיליארד קילומטר.',
  sources: ['NASA/JPL: Voyager Telecommunications, DESCANSO Design and Performance Summary Series, 2002', 'NASA: Voyager 1, one light-day from Earth, 2026', 'NASA/JPL-Caltech: Voyager 1 Team Reacts to Receiving Engineering Data From Spacecraft, 2024', 'R. W. Hamming: Error Detecting and Error Correcting Codes, 1950', 'NASA/JPL-Caltech: Goldstone Deep Space Station 15, PIA26717; Deep Space Station 56, PIA24163', 'NASA, Earth in 4K'],
  clips: {
    blue: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 362, d: 8, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    cheer: { url: 'https://images-assets.nasa.gov/video/JPL-20240425-VOYAGEf-0001-Voyager 1 Team Reacts to Receiving Engineering Data From Spacecraft/JPL-20240425-VOYAGEf-0001-Voyager 1 Team Reacts to Receiving Engineering Data From Spacecraft~large.mp4', a: 0, d: 20, credit: 'NASA/JPL-Caltech' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 3 · חלק 1 מתוך 4', 'הרעש שתמיד שם'], ['b1-0.4', 'נושא 3 · חלק 2 מתוך 4', 'איך הרעש יוצר טעויות'], ['c1-0.4', 'נושא 3 · חלק 3 מתוך 4', 'לשדר לאט כדי להישמע'],
    ['c3-0.4', 'נושא 3 · חלק 3 מתוך 4 · דוגמה', 'Voyager 1, נובמבר 2026'], ['d1-0.4', 'נושא 3 · חלק 4 מתוך 4', 'לתקן טעויות בלי לבקש שוב'], ['r1-0.4', 'נושא 3 · לשמוע לחישה', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic three: hearing a whisper. At the start of a pass, the wave that reaches the |station| station carries less than a |billionth| billionth of a watt. And the station hears many |other| other things too. In this film we will see where the |noise| noise comes from, how it |spoils| spoils our bits, and what we can |do| do about it.',
      'נושא 3: לשמוע לחישה. בתחילת המעבר, הגל שמגיע אל |station| התחנה נושא פחות ממיליארדית |billionth| הוואט. והתחנה שומעת גם הרבה דברים |other| אחרים. בסרטון הזה נראה מאיפה בא |noise| הרעש, איך הוא |spoils| מקלקל לנו ביטים, ומה אפשר |do| לעשות נגדו.', 1.0],
    ['s1', 'There are four parts. |one| First, where the noise comes from. |two| Then, how it makes errors. |three| After that, how to be heard better by sending slowly. |four| And finally, how to repair errors without asking again.',
      'בסרטון יש ארבעה חלקים. |one| קודם נראה מאיפה הרעש מגיע. |two| אחר כך, איך הוא יוצר טעויות. |three| אחרי זה, איך נשמעים טוב יותר כשמשדרים לאט. |four| ולבסוף, איך מתקנים טעויות בלי לבקש שוב.', 1.2],
    ['a1', 'When a signal is weak, we can |amplify| amplify it. That is cheap and easy. But look what the receiver |hears| really hears: our signal, and mixed with it, |mixed| noise. When we turn it up, the signal |grew| grows, and the noise grows |too| with it. So what matters is not how strong the signal is. It is how far it stands |above| above the noise.',
      'אות חלש אפשר |amplify| להגביר. זה זול וקל. אבל תראו מה המקלט |hears| שומע באמת: את האות שלנו, ומעורבב איתו |mixed| רעש. כשמגבירים, האות |grew| גדל, וגם הרעש |too| גדל איתו. לכן לא חשוב כמה האות חזק. חשוב כמה הוא |above| מעל הרעש.', 1.4],
    ['a2', 'Where does the noise come from? From |heat| heat. In chapter five we saw that every warm body |glows| glows. A tiny part of that glow is |radio| radio waves. So the |ground| ground makes noise, the |air| air makes noise, and most of all, the |receiver| receiver itself.',
      'מאיפה בא הרעש? |heat| מחום. בפרק 5 ראינו שכל גוף חם |glows| קורן. חלק זעיר מהקרינה הזו הוא |radio| גלי רדיו. לכן |ground| הקרקע עושה רעש, |air| האוויר עושה רעש, ויותר מכולם |receiver| המקלט עצמו.', 1.2],
    ['a3', 'Engineers measure noise as a |temperature| temperature. When the dish looks up, our station hears a hundred and |eight| eight kelvin. Near the |horizon| horizon, a hundred and |more| thirty-seven: the path crosses more air, and more noise comes from the warm ground. But most of it comes from the |own| receiver. So where people listen to faraway spacecraft, the first amplifier is |cooled| cooled with helium, almost to absolute zero.',
      'מודדים רעש |temperature| בטמפרטורה. כשהצלחת מביטה למעלה, התחנה שלנו שומעת 108 |eight| קלווין. קרוב |horizon| לאופק, 137 |more| קלווין: הדרך עוברת ביותר אוויר, ויותר רעש מגיע מהקרקע החמה. אבל רוב הרעש בא |own| מהמקלט עצמו. לכן בתחנות שמקשיבות לחלליות רחוקות מקררים |cooled| את המגבר הראשון בהליום, כמעט עד האפס המוחלט.', 4.4],
    ['b1', 'In topic one we sent symbols: the same wave, with four |shapes| different starts. The receiver draws every symbol as a |dot| dot. Four starts, four |places| places. Without noise, every dot lands exactly in the |middle| middle of its place.',
      'בנושא 1 שידרנו סמלים: אותו גל, עם ארבע |shapes| התחלות שונות. המקלט מצייר כל סמל |dot| כנקודה. ארבע התחלות, ארבעה |places| מקומות. בלי רעש, כל נקודה נופלת בדיוק |middle| באמצע המקום שלה.', 1.2],
    ['b2', 'Now add the |noise| noise. It pushes every dot a little to the |side| side, each time in another direction. Most of the dots stay in their |place| place. But a few |cross| cross the line. The receiver reads them as another symbol, and we get a |wrong| wrong bit.',
      'עכשיו מוסיפים |noise| רעש. הוא דוחף כל נקודה קצת |side| הצידה, בכל פעם לכיוון אחר. רוב הנקודות נשארות |place| במקום שלהן. אבל כמה מהן |cross| חוצות את הקו. המקלט קורא אותן כסמל אחר, ואנחנו מקבלים ביט |wrong| שגוי.', 1.4],
    ['b3', 'How many errors? It depends on how far every |bit| bit stands above the noise. At |seven| seven decibels, one bit in thirteen |hundred| hundred is wrong. At |three| three decibels, one in |few| forty-four. It is like the edge of a |cliff| cliff: a little below the line nothing works, and a little above it, almost |all| everything does.',
      'כמה טעויות יהיו? זה תלוי עד כמה כל |bit| ביט בולט מעל הרעש. בשבעה |seven| דציבלים, ביט אחד |hundred| מתוך 1,300 שגוי. בשלושה |three| דציבלים, כבר אחד |few| מתוך 44. זה כמו שפה של |cliff| מצוק: קצת מתחת לקו שום דבר לא עובד, וקצת מעליו |all| כמעט הכול עובד.', 4.1],
    ['c1', 'What can we do |without| without more watts? |slow| Slow down. When every bit lasts |long| longer, the receiver has more time to |add| add up what arrives. The noise goes up and down, and mostly |cancels| cancels itself out. But the bit always pushes the same |way| way, so it grows and grows.',
      'מה אפשר לעשות |without| בלי עוד ואטים? |slow| להאט. כשכל ביט נמשך |long| יותר זמן, למקלט יש יותר זמן |add| לסכום את מה שמגיע. הרעש קופץ למעלה ולמטה, וברובו |cancels| מתקזז. אבל הביט דוחף תמיד |way| לאותו כיוון, ולכן הוא הולך וגדל.', 1.4],
    ['c2', 'This is called the |energy| energy of a bit: the |power| power, divided by the |rate| rate. At half the rate, a bit has |twice| twice the energy. It costs nothing but |time| time.',
      'לזה קוראים |energy| אנרגיה לביט: ההספק |power| חלקי |rate| הקצב. בחצי מהקצב, לכל ביט יש |twice| פי שניים אנרגיה. המחיר היחיד הוא |time| זמן.', 1.4],
    ['c3', 'Voyager One is the farthest |thing| thing people ever sent. In November twenty twenty-six, even light needed a whole |day| day to reach it: almost twenty-six billion |km| kilometres. Its transmitter has about twenty-two |watts| watts. If it sent five |thousand| thousand bits a second, every bit would |drown| drown in the noise. So it sends a hundred and |sixty| sixty. That is slow, but every bit stands |out| out, and we |hear| hear it.',
      'Voyager 1 היא הדבר הרחוק ביותר |thing| שבני אדם שלחו. בנובמבר 2026 אפילו האור היה צריך יממה |day| שלמה כדי להגיע אליה: כמעט 26 מיליארד |km| קילומטר. המשדר שלה הוא של בערך 22 |watts| ואט. אם הייתה שולחת 5,000 |thousand| ביטים בשנייה, כל ביט היה נבלע |drown| ברעש. לכן היא שולחת 160 |sixty| ביטים. זה לאט, אבל כל ביט |out| בולט, ואנחנו |hear| שומעים אותה.', 6.255],
    ['d1', 'A few bits will always be |wrong| wrong. We could ask the satellite to send them |again| again. But by then it is already behind the |horizon| horizon. So we send a little |extra| extra from the start. This is called an |code| error correcting code.',
      'כמה ביטים תמיד |wrong| ישתבשו. אפשר לבקש מהלוויין לשדר |again| שוב. אבל הוא כבר מאחורי |horizon| האופק. לכן שולחים קצת יותר |extra| כבר מההתחלה. לזה קוראים |code| קוד תיקון שגיאות.', 1.6],
    ['d2', 'Here is the |idea| idea. Four bits of information sit in three |circles| circles. Every circle gets one |check| check bit, so that the number of ones in it is |even| even. Now one bit |flips| turns over on the way. In two circles the number is not even any |more| more. Only one bit belongs to exactly these |two| two circles. So the receiver knows which bit is wrong, and turns it |back| back, all by itself.',
      'הנה |idea| הרעיון. ארבעה ביטים של מידע עומדים בשלושה |circles| עיגולים. לכל עיגול מוסיפים ביט |check| בדיקה אחד, כך שמספר האחדות בו יהיה |even| זוגי. עכשיו ביט אחד |flips| מתהפך בדרך. בשני עיגולים המספר כבר לא |more| זוגי. רק ביט אחד שייך בדיוק |two| לשני העיגולים האלה. לכן המקלט יודע איזה ביט שגוי, והופך אותו |back| בחזרה, לגמרי לבד.', 1.4],
    ['d3', 'Modern codes work on |thousands| thousands of bits together, so one check bit for every |seven| seven is enough. And look how much it |gain| helps. Without a code we need more than |ten| ten decibels above the noise. With one, less than |five| five. And only one bit in ten |billion| billion stays wrong: one wrong bit in about four |pictures| pictures.',
      'קודים חדשים עובדים על אלפי |thousands| ביטים יחד, ולכן מספיק ביט בדיקה אחד לכל |seven| שבעה. ותראו כמה זה |gain| עוזר. בלי קוד צריך יותר מעשרה |ten| דציבלים מעל הרעש. עם קוד, פחות |five| מחמישה. ורק ביט אחד מתוך עשרה |billion| מיליארד נשאר שגוי: ביט אחד בכל ארבע |pictures| תמונות בערך.', 3.6],
    ['r1', "Let's go over it once more. |one| Everything warm makes noise. What matters is how far the signal stands above it. |two| Noise pushes symbols over the line, and bits turn over. |three| Whoever is far away sends slowly, so every bit has more energy. |four| And with a few check bits, the receiver repairs errors by itself.",
      'נסכם. |one| כל דבר חם עושה רעש. מה שחשוב הוא כמה האות מעליו. |two| הרעש דוחף סמלים מעבר לקו, וביטים מתהפכים. |three| מי שרחוק משדר לאט, וכך לכל ביט יש יותר אנרגיה. |four| ובעזרת כמה ביטי בדיקה, המקלט מתקן טעויות לבד.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you move the dish, from high in the sky down to the horizon, and see how the noise changes. Before you start, try to guess: |guess| sometimes, for a few seconds, the Sun stands exactly |sun| behind the satellite. The noise |grows| grows. How |many| many times: two, ten, or eighty?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| מזיזים את הצלחת, מגבוה בשמיים ועד האופק, ורואים איך הרעש משתנה. לפני שמתחילים, נסו לנחש: |guess| לפעמים, לכמה שניות, השמש עומדת בדיוק |sun| מאחורי הלוויין. הרעש |grows| גדל. פי |many| כמה: פי 2, פי 10, או פי 80?', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, TAU = 2 * Math.PI, SUN = '#ffd36b', ICE = '#8fd0ff', GREY = '#bccae6', HOT = '#ffa45c', i;
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }
    function soft(u) { u = F.clamp(u); return u * u * (3 - 2 * u); }
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= al; fn(); X.restore(); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    /* our satellite at a place of the screen */
    function sat(x, y, dist, more, o) { F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * F.t) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }
    /* the station at dusk, with the satellite above it: the picture of the opening film */
    var DISH = [500, 360], SAT = [1240, 330];
    function station() { F.photo('ch6/dusk-dish', { z: [1.03, 1.03], x: 0.3, y: 0.72, move: 0 }); F.shade('r', 0.5); X.save(); X.fillStyle = 'rgba(6,10,26,.28)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    /* a radio wave from p toward q: arcs inside an angle of 2 x open degrees */
    function rays(p, q, open, al, c, w, step) { if (al <= 0) return; step = step || 84; var a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), j, r; X.save(); X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w || 6; for (j = 0; j < L / step + 1; j++) { r = 70 + (j + (F.t * 1.3) % 1) * step; if (r > L - 30) continue; X.globalAlpha = al * Math.min(1, (r - 60) / 60, (L - 20 - r) / 80); X.beginPath(); X.arc(p[0], p[1], r, a - open * D, a + open * D); X.stroke(); } X.restore(); }
    /* noise on its way from p to q: a line that shakes without any order. k: its own number */
    function buzz(p, q, al, k, c, amp) {
      if (al <= 0) return; var L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(6, Math.round(L / 7.5)), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, T = F.t * 9, m = Math.floor(T), f = soft(T - m), j, s, v, g = X.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, c + '00'); g.addColorStop(0.25, c); g.addColorStop(0.8, c); g.addColorStop(1, c + '00');
      X.save(); X.globalAlpha *= al; X.strokeStyle = g; X.lineWidth = 3.6; X.lineJoin = 'round'; X.beginPath(); for (j = 0; j <= n; j++) { s = j / n; v = (amp || 24) * (F.lerp(F.rnd(j + 97 * k, m), F.rnd(j + 97 * k, m + 1), f) - 0.5) * 2 * Math.min(1, s * 5, (1 - s) * 5); X[j ? 'lineTo' : 'moveTo'](p[0] + ux * L * s - uy * v, p[1] + uy * L * s + ux * v); } X.stroke(); X.restore();
    }

    /* the four starts of a wave, as in the film of topic 1: a piece of the wave whose left end stands at x, y */
    var CO = [ICE, SUN, '#c9b8ff', C.mint], BITS = ['00', '01', '11', '10'], WAY = [[1, -1], [-1, -1], [-1, 1], [1, 1]];
    function shape(q, x, y, w, amp, al, lw) { alpha(al, function () { var j, n = 44; X.strokeStyle = CO[q]; X.lineWidth = lw; X.lineCap = X.lineJoin = 'round'; X.beginPath(); for (j = 0; j <= n; j++) X[j ? 'lineTo' : 'moveTo'](x + w * j / n, y - amp * Math.sin(TAU * (1.5 * j / n + q / 4))); X.stroke(); F.dot(x, y - amp * Math.sin(TAU * q / 4), lw * 1.35, '#ffffff', { glow: lw * 1.6 }); }); }

    /* what the receiver draws: every symbol is a dot in one of four places. o: { x, y: the middle, s: the scale, n: how many dots came, sig: how far the noise pushes, in shares of the way to the line, line, ring: how clearly the lines and the places are seen, dim: how far the dots that stayed go dark, big: larger dots, each with a ring as it lands, al, bg } */
    var DOT = [], WAYOUT = 195; for (i = 0; i < 760; i++) { var ra = Math.sqrt(-2 * Math.log(Math.max(1e-4, F.rnd(i, 41)))), an = TAU * F.rnd(i, 42); DOT.push([Math.floor(F.rnd(i, 43) * 3.999), ra * Math.cos(an), ra * Math.sin(an)]); }
    function spot(o, q) { return [o.x + WAY[q][0] * WAYOUT * o.s, o.y + WAY[q][1] * WAYOUT * o.s]; }
    function field(o) {
      alpha(o.al == null ? 1 : o.al, function () {
        var R = 385 * o.s, sg = o.sig || 0, n = Math.min(DOT.length, Math.floor(o.n)), j, ln = o.line == null ? 1 : o.line, bad = 0;
        if (o.bg !== 0) { X.fillStyle = 'rgba(150,180,240,.06)'; X.beginPath(); X.roundRect(o.x - R, o.y - R, 2 * R, 2 * R, 26 * o.s); X.fill(); }
        if (ln > 0) { X.save(); X.globalAlpha *= 0.75 * ln; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, 4 * o.s); X.setLineDash([16 * o.s, 13 * o.s]); X.beginPath(); X.moveTo(o.x, o.y - R); X.lineTo(o.x, o.y + R); X.moveTo(o.x - R, o.y); X.lineTo(o.x + R, o.y); X.stroke(); X.restore(); }
        for (j = 0; j < 4; j++) if (o.ring > 0) { var c = spot(o, j); X.save(); X.globalAlpha *= o.ring; X.strokeStyle = CO[j]; X.lineWidth = 5 * o.s; X.beginPath(); X.arc(c[0], c[1], 74 * o.s, 0, 7); X.stroke(); X.restore(); }
        X.beginPath(); X.rect(o.x - R, o.y - R, 2 * R, 2 * R); X.clip();
        for (j = 0; j < n; j++) {
          var d = DOT[j], w = WAY[d[0]], vx = w[0] + sg * d[1], vy = w[1] + sg * d[2], out = vx * w[0] < 0 || vy * w[1] < 0, px = o.x + vx * WAYOUT * o.s, py = o.y + vy * WAYOUT * o.s, age = o.n - j, big = age < 2.4 ? 1 + 1.6 * (1 - age / 2.4) : 1; if (out) bad++;
          X.globalAlpha = (o.al == null ? 1 : o.al) * (out ? 1 : 0.9 * (1 - 0.72 * (o.dim || 0))); X.fillStyle = out ? C.coral : CO[d[0]]; X.beginPath(); X.arc(px, py, (out ? 9.5 : 7) * o.s * big * (o.big || 1), 0, 7); X.fill(); if (o.big && age < 3) { X.globalAlpha = (o.al == null ? 1 : o.al) * (1 - age / 3); X.strokeStyle = CO[d[0]]; X.lineWidth = 4; X.beginPath(); X.arc(px, py, 18 + 26 * age, 0, 7); X.stroke(); }
        } field.bad = bad;
      });
    }

    /* a picture that was packed small, as it comes out of the link: it travels in strips of about a thousand bits, and one wrong bit spoils its strip. e: decibels above the noise */
    var SNOW = null; function snow() { if (SNOW) return SNOW; SNOW = document.createElement('canvas'); SNOW.width = 60; SNOW.height = 40; var g = SNOW.getContext('2d'), a, b; for (b = 0; b < 40; b++) for (a = 0; a < 60; a++) { g.fillStyle = 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(36 + 170 * F.rnd(a + 60 * b, 51 + k)); }).join(',') + ')'; g.fillRect(a, b, 1, 1); } return SNOW; }
    function pic(x, y, w, h, e, o) {
      o = o || {}; var im = F.img(o.name || 'ground/fields-3km'); if (!im) return; alpha(o.al == null ? 1 : o.al, function () {
        var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, k = Math.max(w / iw, h / ih), cw = w / k, ch = h / k, cols = 8, rows = 18, live = e == null ? 1 : Math.pow(1 - N.wrong(4, e), 1000), a, b, good = 0; X.save(); X.beginPath(); X.roundRect(x, y, w, h, 14); X.clip(); X.imageSmoothingQuality = 'high'; X.drawImage(im, (iw - cw) / 2, (ih - ch) / 2, cw, ch, x, y, w, h); X.imageSmoothingEnabled = false;
        for (b = 0; b < rows; b++) for (a = 0; a < cols; a++) { var j = a + cols * b; if (F.rnd(j, 61) < live) { good++; continue; } X.drawImage(snow(), Math.floor(F.rnd(j, 62) * 40), Math.floor(F.rnd(j, 63) * 36), 20, 3, x + w * a / cols - 0.5, y + h * b / rows - 0.5, w / cols + 1, h / rows + 1); }
        X.restore(); X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 2; X.beginPath(); X.roundRect(x, y, w, h, 14); X.stroke(); pic.good = good / (rows * cols);
      });
    }

    /* what arrives during one bit, and what has been added up of it so far. u: how much of the long bit has passed, 0..1 */
    var STEP = 0.32, Z = [], SUM = [0]; for (i = 1; i <= 100; i++) { Z.push((F.rnd(i, 546) + F.rnd(i, 547) + F.rnd(i, 548) - 1.5) * 2); SUM.push(SUM[i - 1] + Z[i - 1]); }
    var AX = 150, AW = 1010, AY = 350, AB = 830, AK = 12.5;
    function adder(u, o) {
      var n = u * 100, m = Math.floor(n), f = n - m, j, x1 = AX + AW * u, last = m < 100 ? SUM[m] + (SUM[m + 1] - SUM[m]) * f : SUM[100]; function px(k) { return AX + AW * k / 100; }
      X.save(); X.lineCap = X.lineJoin = 'round'; X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 3; X.beginPath(); X.moveTo(AX, AY); X.lineTo(AX + AW, AY); X.moveTo(AX, AB); X.lineTo(AX + AW, AB); X.stroke();
      if (u > 0.004) {
        X.strokeStyle = GREY; X.lineWidth = 4; X.beginPath(); X.moveTo(AX, AY - 46 * (Z[0] + STEP)); for (j = 1; j < Math.min(100, m + 1); j++) X.lineTo(px(j), AY - 46 * (Z[j] + STEP)); X.stroke(); X.strokeStyle = SUN; X.lineWidth = 7; X.beginPath(); X.moveTo(AX, AY - 46 * STEP); X.lineTo(x1, AY - 46 * STEP); X.stroke();
        if (o.sum > 0) { X.globalAlpha *= o.sum; X.strokeStyle = GREY; X.lineWidth = 6; X.beginPath(); X.moveTo(AX, AB); for (j = 1; j <= m; j++) X.lineTo(px(j), AB - AK * SUM[j]); X.lineTo(x1, AB - AK * last); X.stroke(); X.strokeStyle = SUN; X.lineWidth = 10; X.shadowColor = SUN; X.shadowBlur = 22; X.beginPath(); X.moveTo(AX, AB); X.lineTo(x1, AB - AK * STEP * n); X.stroke(); X.shadowBlur = 0; F.dot(x1, AB - AK * STEP * n, 13, SUN, { glow: 30 }); F.dot(x1, AB - AK * last, 10, GREY); }
      } X.restore(); return { x: x1, bit: AB - AK * STEP * n, noise: AB - AK * last };
    }

    /* Voyager in the dark */
    function craft(o) { F.sat({ stars: o.stars == null ? 0.9 : o.stars, sat: null, items: P.voyager({ boom: 1, lit: 0.12 }), q: null, cam: { yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: 34, at: [0, 0, 0], shift: o.shift }, sun: o.sun || [0.35, 0.7, -0.62], shine: 0.95, amb: o.amb || 0.2, over: function (c, cam) { o.over && o.over(c, cam); } }); }
    /* rings of a wave that leaves the antenna: they grow and fade */
    function rings(cam, c, every, al, col) { var t = F.t * 0.2, k, n = Math.ceil(1 / every); for (k = 0; k < n; k++) { var u = ((t + k * every) % 1), z = -1.1 - 5.2 * u, r = 0.32 + 1.5 * u, q = [], j, ok = true; for (j = 0; j <= 36; j++) { var p = cam.at([r * Math.cos(j * 10 * D), r * Math.sin(j * 10 * D), z]); if (!p) { ok = false; break; } q.push(p); } if (!ok) continue; c.save(); c.globalAlpha *= al * Math.min(1, u * 8) * (1 - u); c.strokeStyle = col; c.lineWidth = 2.4; c.shadowColor = col; c.shadowBlur = 10; c.beginPath(); q.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); c.stroke(); c.restore(); } }

    /* the Earth from the side, to scale: the station on top, the satellite on its circle, deg degrees after it */
    var KM = 0.24, TOP = [1090, 640];
    function side(deg) {
      var R = 6378 * KM, O = 7078 * KM, cy = TOP[1] + R, g; F.space();
      g = X.createRadialGradient(TOP[0], cy, R - 8, TOP[0], cy, R + 80); g.addColorStop(0, 'rgba(120,190,255,.6)'); g.addColorStop(0.25, 'rgba(90,160,255,.22)'); g.addColorStop(1, 'rgba(90,160,255,0)'); X.fillStyle = g; X.fillRect(0, 300, 1920, 780);
      g = X.createLinearGradient(0, TOP[1], 0, TOP[1] + 330); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.3, '#173f63'); g.addColorStop(1, '#0a1a34'); X.fillStyle = g; X.beginPath(); X.arc(TOP[0], cy, R, 0, 7); X.fill();
      X.save(); X.strokeStyle = 'rgba(255,255,255,.34)'; X.lineWidth = 3; X.setLineDash([14, 14]); X.beginPath(); X.arc(TOP[0], cy, O, -Math.PI / 2 - 40 * D, -Math.PI / 2 + 5 * D); X.stroke(); X.restore();
      return [TOP[0] - O * Math.sin(deg * D), cy - O * Math.cos(deg * D)];
    }
    function dish(p, q, c) { var a = Math.atan2(q[1] - (p[1] - 34), q[0] - p[0]); X.save(); X.translate(p[0], p[1] - 34); X.strokeStyle = '#dfe6f2'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.moveTo(-20, 36); X.lineTo(20, 36); X.stroke(); X.rotate(a); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(16, -32); X.quadraticCurveTo(-26, 0, 16, 32); X.quadraticCurveTo(-4, 0, 16, -32); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(-4, 0); X.lineTo(26, 0); X.stroke(); X.restore(); F.dot(p[0] + 27 * Math.cos(a), p[1] - 34 + 27 * Math.sin(a), 6, c); }

    /* three circles and seven bits. s: the scale; o: { data, check: how clearly the bits are seen, count: the numbers of ones, flip: 0..1 one bit turned over, mark: 0..1 a ring around it } */
    var RING = [[0, -150], [-130, 75], [130, 75]], DATA = [[0, 0, 1, [0, 1, 2]], [-112, -65, 0, [0, 1]], [112, -65, 1, [0, 2]], [0, 130, 1, [1, 2]]], CHECK = [[0, -272, 0, [0]], [-236, 136, 0, [1]], [236, 136, 1, [2]]];
    function venn(x, y, s, o) {
      var fl = o.flip || 0, ones = [0, 0, 0], all = DATA.concat(CHECK), R = 225; all.forEach(function (b, j) { var v = b[2]; if (j === 1 && fl > 0.5) v = 1 - v; b[3].forEach(function (k) { ones[k] += v; }); });
      RING.forEach(function (c, k) { var odd = ones[k] % 2 === 1 && o.count > 0, col = !(o.count > 0) ? '#ffffff' : odd ? C.coral : C.mint, h = odd ? 1 : o.count || 0; X.save(); X.beginPath(); X.arc(x + c[0] * s, y + c[1] * s, R * s, 0, 7); X.fillStyle = col; X.globalAlpha *= 0.05 + 0.11 * h; X.fill(); X.restore(); X.save(); X.strokeStyle = col; X.globalAlpha *= 0.95; X.lineWidth = 6 * Math.max(0.6, s); X.beginPath(); X.arc(x + c[0] * s, y + c[1] * s, R * s, 0, 7); X.stroke(); X.restore(); });
      all.forEach(function (b, j) {
        var info = j < 4, al = info ? o.data : o.check, me = j === 1, turn = me && fl > 0 && fl < 1 ? Math.abs(1 - 2 * fl) : 1, v = b[2]; if (al == null) al = 1; if (al <= 0) return; if (me && fl > 0.5) v = 1 - v; var px = x + b[0] * s, py = y + b[1] * s, r = 47 * s; X.save(); X.globalAlpha *= al; X.translate(px, py); X.scale(Math.max(0.04, turn), 1); X.beginPath(); X.arc(0, 0, r, 0, 7); X.fillStyle = info ? (me && fl > 0.5 && !o.quiet ? C.coral : '#2f7fd6') : '#56627c'; X.fill(); X.lineWidth = 4 * Math.max(0.6, s); X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke(); X.restore(); if (turn > 0.3) F.text(String(v), px, py + 21 * s, { s: 60 * s, w: 800, a: 'center', al: al, ltr: true });
        if (me && o.mark > 0) { X.save(); X.globalAlpha *= o.mark; X.strokeStyle = SUN; X.lineWidth = 8 * s; X.shadowColor = SUN; X.shadowBlur = 26; X.beginPath(); X.arc(px, py, r + 15 * s, 0, 7); X.stroke(); X.restore(); }
      });
      if (o.count > 0 && s > 0.6) [[150, -330, 'left'], [-330, 262, 'right'], [330, 262, 'left']].forEach(function (p, k) { var odd = ones[k] % 2 === 1; F.text(ones[k] + ' אחדות', x + p[0] * s, y + p[1] * s, { s: 46, w: 800, a: p[2], c: odd ? C.coral : C.mint, al: o.count }); });
      return ones;
    }

    /* the station from behind: the satellite in front of it, and behind the satellite the Sun. u: how far the Sun came out */
    function sunny(u) {
      F.scene3(function (c) {
        var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 200, pitch: -12, dist: 10, fov: 60, at: [2.6, 0, 3.2], upz: 1, shift: [-0.2, 0.04] }), el = 32, dir = [Math.cos(el * D), 0, Math.sin(el * D)], st = N.station(0, el, 1), f = st.focus, far = S.add(f, dir, 4.2), hz = cam.at([400, 0, 0]), hy = hz ? hz[1] : 360, a, b;
        N.sky(c, { x: 0, y: 0, w: 768, h: 432 }, 0.12, hy); S.stars(c, cam, { a: 0.5 }); c.fillStyle = '#0c1318'; c.fillRect(0, hy, 768, 432 - hy); c.save(); c.globalAlpha *= u; S.sun(c, cam, dir, 26); c.restore();
        S.draw(c, { cam: cam, items: [N.land(150, '#0e161c')].concat(st), sun: dir, shine: 0.5, amb: 0.4 }); S.draw(c, { cam: cam, items: S.move(S.sat({ wing: 10 }), far, S.turn([0, 1, 0], 90 + el), 0.85), sun: S.scale(dir, 1), shine: 0.3, amb: 0.5, shadow: 0 });
        /* from the dish, through the satellite, to the Sun: one straight line */
        a = cam.at(S.add(f, dir, 1)); b = cam.at(S.add(f, dir, 90)); if (a && b) { c.save(); c.globalAlpha *= 0.7 * u; c.strokeStyle = '#ffffff'; c.lineWidth = 1.8; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(F.lerp(a[0], b[0], 0.8), F.lerp(a[1], b[1], 0.8)); c.stroke(); c.restore(); }
      });
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['הרעש', 'שתמיד שם'], ['הרעש', 'יוצר טעויות'], ['לשדר לאט', 'כדי להישמע'], ['לתקן', 'טעויות לבד']];
    function parts(i, px, py, r) {
      if (i === 0) P.level(F, [px - r, py - r * 0.62, 2 * r, r * 1.2], 0.96, 0.42, { wide: 0.075, calm: 5 });
      if (i === 1) field({ x: px, y: py, s: r / 385, n: 520, sig: 0.4, bg: 0 });
      if (i === 2) craft({ yaw: -118, pitch: 14, dist: 17, stars: 0.9, shift: [(px - 960) / 1920, (py - 540) / 1080] });
      if (i === 3) venn(px, py + r * 0.06, r / 400, {});
    }

    return [
      { a: 0, fi: 0.9, draw: function () {
        F.clip('blue', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 6 · נושא 3', ['לשמוע', 'לחישה'], { y: 470, s: 124 });
      } },
      { a: 's0.station-2.4', fi: 0.9, draw: function () {
        var no = F.io('s0.other-0.6', null, 1.2), k; station(); sat(SAT[0], SAT[1], 17); rays(SAT, DISH, 13, F.io('s0.station-1.8', null, 0.7), SUN, 7);
        [[[1010, 640], [580, 430]], [[210, 860], [430, 480]], [[640, 910], [520, 500]], [[90, 520], [400, 400]], [[130, 210], [420, 330]], [[720, 130], [560, 300]]].forEach(function (l, j) { buzz(l[0], l[1], no * F.clamp((F.t - F.at('s0.other-0.6') - j * 0.18) * 2), j, GREY); });
        F.say('s0.station-1.2', 's0.other-0.9', ['פחות', 'ממיליארדית', 'הוואט'], { y: 560, s: 104, cs: [null, C.sun] }); F.say('s0.other-0.4', 's0.noise-1.5', ['והרבה דברים', 'אחרים'], { y: 620, s: 92, cs: [null, GREY] });
        F.take(999, [['s0.noise-0.9', 'מאיפה בא הרעש'], ['s0.spoils-0.6', 'איך הוא מקלקל ביטים'], ['s0.do-0.9', 'מה אפשר לעשות נגדו']], { plain: true, y: 620, step: 116 });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('לשמוע לחישה. ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* ---- 1: the noise that is always there ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var one = F.go('a1.amplify-0.3', 'a1.amplify+1.3') * (1 - F.go('a1.hears-1.6', 'a1.hears-0.7')), n = 0.17 * F.go('a1.mixed-0.5', 'a1.mixed+0.4'), g = 1 + 1.45 * F.go('a1.grew-1.1', 'a1.grew+0.9'), b; F.space();
        b = P.level(F, [90, 300, 1050, 560], 0.34 * (1 + 1.4 * one) * g, Math.max(0.004, n * g), { wide: 0.045, calm: 5, line: F.io('a1.above-1', null, 0.6), gap: F.io('a1.above-0.5', null, 0.6) });
        F.text('האות', b.x, b.top - 34, { s: 60, w: 800, a: 'center', c: SUN, al: F.io('a1+0.4', 'a1.above-0.9', 0.6) }); F.text('הרעש', 130, b.noise - 34, { s: 60, w: 800, a: 'left', c: GREY, al: F.io('a1.mixed-0.2', null, 0.5) });
        F.say('a1.amplify-0.3', 'a1.hears-1.6', ['להגביר'], { y: 480, s: 130, cs: [C.sun] }); F.say('a1.hears-0.9', 'a1.grew-1.9', ['מה שהמקלט', 'שומע באמת'], { y: 440, s: 92 }); F.say('a1.grew-0.4', 'a1.above-2.6', ['האות גדל'], { y: 430, s: 96, cs: [C.sun] }); F.say('a1.too-0.5', 'a1.above-2.6', ['וגם הרעש'], { y: 560, s: 96, cs: [GREY] });
        F.say('a1.above-1', 999, ['כמה האות', 'מעל הרעש'], { y: 440, s: 104, cs: [C.sun] });
      } },
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        /* a ball of metal, so hot that it glows by itself */
        var im = F.img('film/glow-ball.jpg'), k = 1.62 + 0.012 * (F.t - F.at('a2')), B = [560, 575], w = F.io('a2.radio-2', null, 0.9), j; F.fill('#040814', 1); if (im) { X.save(); X.imageSmoothingQuality = 'high'; X.drawImage(im, B[0] - 850 * k, B[1] - 821 * k, 1920 * k, 1505 * k); X.restore(); } F.shade('r', 0.86); F.fill('#040814', 0.34 * w);
        if (w > 0) alpha(w, function () { for (j = 0; j < 8; j++) { var a = (j * 45 + 22) * D, r0 = 110, r1 = 470; N.ripple(X, B[0] + r0 * Math.cos(a), B[1] + r0 * Math.sin(a), B[0] + r1 * Math.cos(a), B[1] + r1 * Math.sin(a), HOT, { len: 120, amp: 20, w: 7, ph: F.t * 1.2, fade: 1 }); } });
        F.say('a2.heat-0.5', 'a2.glows-2.4', ['מחום'], { y: 500, s: 170, cs: [HOT] }); F.say('a2.glows-2', 'a2.radio-2.1', ['כל גוף חם', 'קורן'], { y: 450, s: 108, cs: [null, HOT] }); F.say('a2.radio-1.7', 999, ['וגם', 'בגלי רדיו'], { y: 450, s: 108, cs: [null, HOT] });
      } },
      { a: 'a2.ground-0.6', fi: 0.6, draw: function () {
        var g = F.io('a2.ground-0.2', null, 0.6), a = F.io('a2.air-0.5', null, 0.6), r = F.io('a2.receiver-0.6', null, 0.6); station(); X.save(); X.fillStyle = 'rgba(6,10,26,.3)'; X.fillRect(0, 0, 1920, 1080); X.restore();
        [[[250, 900], [430, 480]], [[560, 930], [510, 500]], [[860, 860], [590, 470]]].forEach(function (l, j) { buzz(l[0], l[1], g, j, HOT, 22); }); [[[90, 200], [400, 330]], [[500, 60], [500, 250]], [[900, 190], [590, 320]]].forEach(function (l, j) { buzz(l[0], l[1], a, j + 5, HOT, 18); });
        if (r > 0) { F.dot(490, 268, 30, HOT, { glow: 120, al: r }); F.dot(490, 268, 16, '#fff0d8', { al: r }); }
        F.say('a2.ground-0.2', 999, ['הקרקע'], { y: 430, s: 104, cs: [HOT] }); F.say('a2.air-0.5', 999, ['האוויר'], { y: 580, s: 104, cs: [HOT] }); F.say('a2.receiver-0.6', 999, ['והמקלט עצמו'], { y: 730, s: 104, cs: [HOT] });
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var st = [['a3-0.4', { el: 40 }], ['a3.horizon-1.2', { el: 40 }], ['a3.more-0.4', { el: 8 }]], el = key([['a3-0.4', 40], ['a3.horizon-1.2', 40], ['a3.more-0.4', 8]]); F.space();
        F.window([460, 570, 350], function () { F.sim('t3-noise', { k: 'dish', st: st, w: 640, h: 330, crop: [18, 14, 280, 280], box: [110, 220, 700, 700] }); }); F.sim('t3-noise', { k: 'ear', st: st, crop: [312, 30, 206, 96], box: [1092, 640, 700, 326], fade: [10, 10, 10, 10] }); F.text('מה שהמקלט שומע', 1792, 624, { s: 44, w: 600, c: C.dim, al: F.io('a3', null, 0.6) });
        F.say('a3.temperature-1.4', 'a3.eight-2.4', ['מודדים רעש', 'בטמפרטורה'], { y: 380, s: 92, cs: [null, C.sun] }); F.num('a3.eight-2', 'a3.own-1.6', function () { return String(Math.round(N.hear(el, 0, 100))); }, 'קלווין', { y: 440, s: 200 });
      } },
      { a: 'a3.own-1.2', fi: 0.9, draw: function () {
        /* the noise near the horizon, 137 kelvin: 100 of them are the receiver, and helium leaves 15 */
        var own = key([['a3.own-1.2', 100], ['a3.cooled-0.3', 100], ['a3.cooled+1.6', 15]]), px = 5, x1 = 1792, w = own * px, y = 600, p = F.go('a3.own-0.9', 'a3.own+0.3') * (1 - F.go('a3.end+0.2', 'a3.end+0.7')); F.photo('ch6/sunset-dish', { z: [1.04, 1.1] }); F.shade('r', 0.9);
        X.save(); X.globalAlpha *= p; X.fillStyle = ICE; X.beginPath(); X.roundRect(x1 - w, y, w, 96, 16); X.fill(); X.fillStyle = HOT; X.beginPath(); X.roundRect(x1 - w - 10 - 37 * px, y, 37 * px, 96, 16); X.fill(); X.restore();
        F.text('המקלט: ' + Math.round(own), x1, y - 34, { s: 66, w: 800, c: ICE, al: p }); F.text('הקרקע והאוויר: 37', x1, y + 170, { s: 50, w: 700, c: HOT, al: p }); F.say('a3.own-0.6', 'a3.cooled-1.2', ['רוב הרעש'], { y: 380, s: 104 }); F.say('a3.cooled-0.8', 'a3.end+0.4', ['מקררים', 'בהליום'], { y: 330, s: 100, cs: [null, C.mint] });
        F.rule('a3.end+0.6', 999, ['לא חשוב כמה האות חזק.', 'חשוב כמה הוא מעל הרעש.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- 2: how the noise makes errors ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var u = F.go('b1.dot-1.3', 'b1.dot+0.1'), t0 = F.at('b1.dot-0.1'), n = Math.max(0, F.t - t0) * 4.2 + Math.max(0, F.t - F.at('b1.middle-1.6')) * 26, o = { x: 505, y: 575, s: 1 }, q; F.space(); F.text('ארבע התחלות של אותו גל', 960, 330, { s: 72, w: 700, a: 'center', al: F.io('b1.shapes-1.2', 'b1.dot-1.2', 0.6, 0.4) });
        field(Object.assign({ al: F.io('b1.dot-0.6', null, 0.6), n: n, sig: 0, big: 2.1, line: F.io('b1.places-0.7', null, 0.6), ring: 0.9 * F.io('b1.places-0.9', null, 0.6) }, o));
        for (q = 0; q < 4; q++) { var al = F.clamp((F.t - F.at('b1.shapes-1.4')) * 2.4 - q * 0.5), a = [150 + 420 * q, 590, 360, 118], b = [o.x + WAY[q][0] * 300 - 62, o.y + WAY[q][1] * 316, 124, 34], v = a.map(function (z, k) { return F.lerp(z, b[k], u); }); shape(q, v[0], v[1], v[2], v[3], al, F.lerp(11, 6, u)); F.text(BITS[q], v[0] + v[2] / 2, F.lerp(850, v[1] + (WAY[q][1] < 0 ? 88 : -54), u), { s: F.lerp(110, 46, u), w: 800, a: 'center', c: CO[q], al: al * (1 - 3.9 * u * (1 - u)), ltr: true }); }
        F.say('b1.dot-1.9', 'b1.places-1', ['סמל אחד:', 'נקודה אחת'], { y: 450, s: 100, cs: [null, C.sun] }); F.say('b1.places-0.6', 'b1.middle-2.5', ['ארבע התחלות,', 'ארבעה מקומות'], { y: 450, s: 92 }); F.say('b1.middle-2.1', 999, ['בלי רעש:', 'בדיוק באמצע'], { y: 450, s: 100, cs: [null, C.mint] });
      } },
      { a: 'b2-0.4', fi: 0.5, draw: function () {
        var sg = 0.42 * F.go('b2.noise-0.2', 'b2.side+0.6'), dim = F.io('b2.cross-0.8', null, 0.6), o = { x: 505, y: 575, s: 1 }, A = spot(o, 0), B = [A[0] - WAYOUT * 1.42, A[1] - 46], p = F.go('b2.cross-0.3', 'b2.cross+0.8'), M = [F.lerp(A[0], B[0], p), F.lerp(A[1], B[1], p)], w = F.io('b2.wrong-1.9', null, 0.6); F.space();
        field(Object.assign({ n: 760, sig: sg, line: 1, ring: 0.9, dim: dim }, o));
        if (dim > 0) { alpha(dim, function () { X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.setLineDash([12, 10]); X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(M[0], M[1]); X.stroke(); X.setLineDash([]); }); F.dot(A[0], A[1], 9, '#ffffff', { al: dim }); F.dot(M[0], M[1], 19, M[0] < o.x ? C.coral : ICE, { glow: 40, al: dim }); }
        F.say('b2.noise-0.5', 'b2.place-2.9', ['הרעש דוחף', 'כל נקודה'], { y: 450, s: 100, cs: [GREY] }); F.say('b2.place-2.5', 'b2.cross-0.8', ['רובן נשארות', 'במקום שלהן'], { y: 450, s: 92, cs: [null, C.mint] }); F.say('b2.cross-0.4', 'b2.wrong-2.2', ['כמה מהן', 'חוצות את הקו'], { y: 450, s: 92, cs: [null, C.coral] });
        if (w > 0) { F.text('שידרו', 1792, 440, { s: 64, w: 700, al: w, c: C.ink }); F.text('0', 1412, 446, { s: 150, w: 800, a: 'center', c: ICE, al: w, ltr: true }); F.text('0', 1512, 446, { s: 150, w: 800, a: 'center', c: ICE, al: w, ltr: true }); var z = F.io('b2.wrong-1', null, 0.5); F.text('נקלט', 1792, 650, { s: 64, w: 700, al: z, c: C.ink }); F.text('0', 1412, 656, { s: 150, w: 800, a: 'center', c: C.w, al: z, ltr: true }); F.text('1', 1512, 656, { s: 150, w: 800, a: 'center', c: C.coral, al: z, ltr: true }); F.text('ביט אחד שגוי', 1792, 800, { s: 64, w: 800, c: C.coral, al: F.io('b2.wrong-0.3', null, 0.5) }); }
      } },
      { a: 'b3-0.4', fi: 0.6, draw: function () {
        var e = key([['b3-0.4', 4.5], ['b3.seven-1.4', 4.5], ['b3.seven', 7], ['b3.three-0.8', 7], ['b3.three+0.6', 3]]); F.space(); field({ x: 505, y: 575, s: 1, n: 760, sig: 1 / Math.sqrt(2 * N.un(e)), line: 1, ring: 0.5 });
        F.say('b3.bit-0.9', 'b3.seven-1', ['כמה ביט בולט', 'מעל הרעש?'], { y: 450, s: 92 }); F.num('b3.seven-0.6', 'b3.three-0.9', '7', 'דציבלים מעל הרעש', { y: 440, s: 170 }); F.say('b3.hundred-1.6', 'b3.three-0.9', ['ביט שגוי אחד', 'מתוך 1,300'], { y: 690, s: 80, cs: [null, C.mint] });
        F.num('b3.three-0.5', 'b3.cliff-1.7', '3', 'דציבלים מעל הרעש', { y: 440, s: 170 }); F.say('b3.few-1.5', 'b3.cliff-1.7', ['ביט שגוי אחד', 'מתוך 44'], { y: 690, s: 80, cs: [null, C.coral] });
      } },
      { a: 'b3.cliff-1.5', fi: 0.9, draw: function () {
        /* the same picture through the same link, a little weaker and a little stronger */
        var e = key([['b3.cliff-1.5', 3.6], ['b3.cliff+1.4', 5.2], ['b3.all-1.9', 5.6], ['b3.all+0.5', 9.6]]), x = 100, y = 190, w = 1040, h = 570, L = x + 60, R = x + w - 60, at = F.lerp(L, R, F.clamp((e - 3) / 8)), mid = F.lerp(L, R, (7.1 - 3) / 8), on = e > 7.1; F.space(); pic(x, y, w, h, e);
        F.poly([[L, 880], [R, 880]], '#ffffff', 5, { al: 0.6 }); F.poly([[mid, 836], [mid, 924]], '#ffffff', 5, { al: 0.95 }); F.text('הקו', mid, 822, { s: 40, w: 800, a: 'center' }); F.dot(at, 880, 19, on ? C.mint : C.coral, { glow: 40 }); F.text('האות מעל הרעש', L, 952, { s: 40, w: 600, a: 'left', c: C.dim });
        F.say('b3.cliff-1', 'b3.all-1.9', ['קצת מתחת לקו:', 'שום דבר'], { y: 450, s: 88, cs: [null, C.coral] }); F.say('b3.all-1.5', 'b3.end+0.4', ['קצת מעליו:', 'כמעט הכול'], { y: 450, s: 88, cs: [null, C.mint] });
        F.rule('b3.end+0.6', 999, ['הרעש דוחף סמלים מעבר לקו,', 'וביטים מתהפכים.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- 3: slow is heard better ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        var u = key([['c1-0.2', 0], ['c1+1', 0.125], ['c1.long-0.6', 0.125]]); if (F.t > F.at('c1.long-0.6')) u = 0.125 + 0.875 * F.lin('c1.long-0.6', 'c1.way+1.4'); F.space();
        var a = adder(u, { sum: F.io('c1.add-0.7', null, 0.7) }), nm = F.io('c1.cancels-1.6', null, 0.6), bt = F.io('c1.way-0.8', null, 0.6); F.text('מה שמגיע', AX, 224, { s: 48, w: 700, a: 'left', al: F.io('c1', null, 0.6), c: C.ink }); F.text('מה שהצטבר', AX, AB - 250, { s: 48, w: 700, a: 'left', al: F.io('c1.add-0.6', null, 0.6), c: C.ink });
        F.text('הרעש', Math.min(1130, a.x), AB + 74, { s: 56, w: 800, a: 'right', c: GREY, al: nm }); F.text('הביט', a.x - 30, a.bit + 156, { s: 56, w: 800, a: 'right', c: SUN, al: bt });
        F.say('c1+0.1', 'c1.slow-0.4', ['בלי עוד', 'ואטים?'], { y: 450, s: 110 }); F.say('c1.slow-0.1', 'c1.long-1.1', ['להאט'], { y: 510, s: 170, cs: [C.sun] }); F.say('c1.long-0.8', 'c1.cancels-2.4', ['כל ביט', 'נמשך יותר זמן'], { y: 450, s: 88 }); F.say('c1.cancels-1.8', 'c1.way-1.4', ['הרעש', 'מתקזז'], { y: 450, s: 112, cs: [GREY] }); F.say('c1.way-1', 999, ['הביט', 'הולך וגדל'], { y: 450, s: 112, cs: [C.sun] });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () {
        /* a bit as a block: its height is the power, its width the time, so its area is the energy */
        var B = [1, 0, 1, 1, 0, 0, 1, 0], x0 = 130, W = 1050, h = 190, p = F.go('c2-0.2', 'c2.energy+0.6'), s = F.go('c2.twice-2', 'c2.twice-0.4'), hi = F.io('c2.power-0.8', null, 0.5), j; F.space();
        function row(y, n, al, name) { alpha(al, function () { for (j = 0; j < n; j++) { var w = W / n, x = x0 + j * w, me = j === 0; X.fillStyle = me && hi > 0 ? 'rgba(255,211,107,' + (0.34 + 0.4 * hi) + ')' : 'rgba(255,211,107,.3)'; X.beginPath(); X.roundRect(x + 5, y, w - 10, h, 12); X.fill(); X.lineWidth = me ? 6 : 3; X.strokeStyle = me ? SUN : 'rgba(255,211,107,.6)'; X.stroke(); F.text(String(B[j]), x + w / 2, y + h / 2 + 30, { s: 84, w: 800, a: 'center', ltr: true, c: me && hi > 0.5 ? '#1b1405' : C.w }); } }); F.text(name, x0 + W, y - 26, { s: 50, w: 700, al: al, c: C.ink }); }
        var y1 = F.lerp(480, 330, F.go('c2.twice-2.2', 'c2.twice-1')); row(y1, 8, p, 'מהר'); row(660, 4, s, 'לאט: חצי מהקצב'); F.arrow([x0 - 34, y1 + h], [x0 - 34, y1], C.w, 5, { al: hi }); F.text('הספק', x0 - 60, y1 - 30, { s: 44, w: 700, a: 'left', al: hi }); F.arrow([x0 + 6, y1 + h + 42], [x0 + W / 8 - 6, y1 + h + 42], C.w, 5, { al: F.io('c2.rate-0.6', 'c2.twice-2', 0.5) }); F.text('זמן', x0 + W / 8 + 24, y1 + h + 60, { s: 44, w: 700, a: 'left', al: F.io('c2.rate-0.6', 'c2.twice-2', 0.5) }); F.arrow([x0 + 6, 892], [x0 + W / 4 - 6, 892], C.w, 5, { al: s }); F.text('פי 2 זמן', x0 + W / 4 + 24, 910, { s: 48, w: 800, a: 'left', al: s });
        F.term('c2.energy-0.5', 'c2.twice-0.7', 'אנרגיה לביט', ['ההספק חלקי הקצב'], { y: 450, s: 96, ss: 58 }); F.say('c2.twice-0.4', 'c2.time-1', ['לכל ביט', 'פי 2 אנרגיה'], { y: 450, s: 96, cs: [null, C.sun] }); F.say('c2.time-0.7', 999, ['המחיר היחיד:', 'זמן'], { y: 450, s: 96, cs: [null, C.sun] });
      } },
      { a: 'c3-0.4', fi: 0.9, draw: function () {
        var t = F.t - F.at('c3'); craft({ yaw: -128 + 0.7 * t, pitch: 16, dist: 9.6 - 0.05 * t, shift: [-0.2, 0.02], over: function (c, cam) { rings(cam, c, 0.2, 0.9, SUN); } }); F.shade('r', 0.6);
        F.say('c3.thing-1.4', 'c3.day-2.8', ['הדבר הרחוק ביותר', 'ששלחו בני אדם'], { y: 450, s: 80 }); F.say('c3.day-2.4', 'c3.km-2.3', ['האור נוסע אליה', 'יממה שלמה'], { y: 450, s: 88, cs: [null, C.sun] }); F.num('c3.km-2', 'c3.watts-1.6', '26', 'מיליארד ק"מ, בערך', { y: 500, s: 230 }); F.num('c3.watts-1.2', 'c3.thousand-1', '22', 'ואט, בערך', { y: 500, s: 230 });
      } },
      { a: 'c3.thousand-0.9', fi: 0.7, draw: function () {
        var u = F.go('c3.sixty-1.7', 'c3.sixty+0.7'), v = Math.round(5000 * Math.pow(160 / 5000, u)), b; F.space(); b = P.level(F, [90, 300, 1050, 560], F.lerp(0.17, 0.92, u), 0.34, { wide: 0.045, calm: 5, line: F.io('c3.out-0.6', null, 0.5), gap: F.io('c3.out-0.4', null, 0.5) });
        F.text('הרעש', 130, b.noise - 30, { s: 56, w: 800, a: 'left', c: GREY, al: F.io('c3.thousand-0.5', null, 0.6) }); F.text(u > 0.6 ? 'ביט אחד' : 'ביט אחד?', b.x, (u > 0.6 ? b.top : b.noise) - 30, { s: 56, w: 800, a: 'center', c: SUN, al: u > 0.6 ? F.clamp((u - 0.6) * 5) : F.io('c3.drown-0.8', null, 0.5) * F.clamp((0.35 - u) * 5) });
        F.num('c3.thousand-0.5', 999, v >= 1000 ? Math.floor(v / 1000) + ',' + ('00' + v % 1000).slice(-3) : String(v), 'ביטים בשנייה', { y: 480, s: 200, us: 64, c: u > 0.98 ? C.mint : C.w }); F.say('c3.drown-1.4', 'c3.sixty-1.7', ['נבלע ברעש'], { y: 720, s: 84, cs: [C.coral] }); F.say('c3.out-1.3', 999, ['כל ביט בולט'], { y: 720, s: 84, cs: [C.mint] });
      } },
      { a: 'c3.hear-0.7', fi: 0.7, draw: function () { F.clip('cheer', { a: 'c3.hear', from: 15.2 }); F.shade('r', 0.4); F.say('c3.hear-0.5', 'c3.end+1.2', ['שומעים אותה'], { y: 860, s: 110, cs: [C.sun] }); F.rule('c3.end+1.5', 999, ['מי שרחוק משדר לאט.', 'כך לכל ביט יש יותר אנרגיה.'], { s: 88, cs: [null, C.sun] }); } },

      /* ---- 4: repairing errors without asking again ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); pic(100, 200, 1060, 700, 8.6); F.say('d1.wrong-1.1', 999, ['תמיד יהיו', 'ביטים שגויים'], { y: 450, s: 92, cs: [null, C.coral] }); } },
      { a: 'd1.again-1.7', fi: 0.8, draw: function () {
        var deg = key([['d1.again-1.7', 13], ['d1.again+0.4', 18], ['d1.horizon+0.6', 33]]), hid = F.io('d1.horizon-0.7', null, 0.5), p = side(deg), st = [TOP[0], TOP[1] + 2]; F.poly([[st[0] - 20, st[1] - 46], [F.lerp(p[0] + 40, st[0] - 330, hid), F.lerp(p[1] + 14, F.lerp(st[1] - 46, p[1] + 14, 310 / (st[0] - 60 - p[0])), hid)]], hid > 0.5 ? C.coral : C.mint, 5, { al: 0.9, dash: [18, 14] });
        if (hid > 0) { /* the Earth hides the line */ var R = 6378 * KM; X.save(); X.globalAlpha *= hid; X.beginPath(); X.arc(TOP[0], TOP[1] + R, R, 0, 7); X.clip(); var g = X.createLinearGradient(0, TOP[1], 0, TOP[1] + 330); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.3, '#173f63'); g.addColorStop(1, '#0a1a34'); X.fillStyle = g; X.fillRect(0, TOP[1] - 10, TOP[0] - 30, 420); X.restore(); F.poly([[90, TOP[1]], [TOP[0] - 46, TOP[1]]], '#ffffff', 3, { al: 0.75 * hid, dash: [6, 12] }); F.text('האופק', 100, TOP[1] - 22, { s: 46, w: 700, a: 'left', al: hid, sh: true }); }
        sat(p[0], p[1], 21); dish(st, p, hid > 0.5 ? C.coral : C.mint); F.text('התחנה', st[0], st[1] - 104, { s: 48, w: 800, a: 'center' }); F.shade('r', 0.5);
        F.say('d1.again-1.2', 'd1.horizon-1', ['"תשדר שוב?"'], { y: 400, s: 96 }); F.say('d1.horizon-0.6', 999, ['הוא כבר', 'מאחורי האופק'], { y: 380, s: 92, cs: [null, C.coral] });
      } },
      { a: 'd1.extra-1.3', fi: 0.8, draw: function () {
        var j, x0 = 130, w = 104, y = 500, V = [1, 0, 1, 1, 0, 1, 0], ex = F.go('d1.extra-0.3', 'd1.extra+0.6'); F.space(); for (j = 0; j < 7; j++) { var a = F.clamp((F.t - F.at('d1.extra-1.2')) * 4 - j * 0.3); alpha(a, function () { X.fillStyle = '#2f7fd6'; X.beginPath(); X.roundRect(x0 + j * (w + 12), y, w, 130, 16); X.fill(); }); F.text(String(V[j]), x0 + j * (w + 12) + w / 2, y + 93, { s: 82, w: 800, a: 'center', al: a, ltr: true }); }
        if (ex > 0) { var xe = x0 + 7 * (w + 12) + 26 + 90 * (1 - ex); alpha(ex, function () { X.fillStyle = SUN; X.beginPath(); X.roundRect(xe, y, w, 130, 16); X.fill(); }); F.text('1', xe + w / 2, y + 93, { s: 82, w: 800, a: 'center', c: '#1b1405', al: ex, ltr: true }); F.text('תוספת', xe + w / 2, y + 210, { s: 54, w: 800, a: 'center', c: SUN, al: ex }); }
        F.text('המידע', x0 + 3.5 * (w + 12), y + 210, { s: 54, w: 800, a: 'center', c: ICE, al: F.io('d1.extra-0.8', null, 0.5) });
        F.say('d1.extra-0.7', 'd1.code-0.9', ['קצת יותר,', 'כבר מההתחלה'], { y: 450, s: 88, cs: [C.sun] }); F.term('d1.code-0.6', 999, 'קוד תיקון שגיאות', ['ביטים נוספים, שעוזרים', 'למצוא טעות ולתקן אותה'], { y: 430, s: 76, ss: 50 });
      } },
      { a: 'd2.idea+0.5', fi: 0.9, draw: function () {
        var c = F.io('d2.even-0.9', null, 0.6), fl = F.go('d2.flips-0.1', 'd2.flips+0.7') * (1 - F.go('d2.back-0.6', 'd2.back+0.3')), done = F.io('d2.back+0.1', null, 0.4), info = F.io('d2.idea+0.7', 'd2.even-2.9', 0.5), chk = F.io('d2.check-0.6', 'd2.even-2.9', 0.5); F.space();
        venn(560, 575, 1, { data: F.io('d2.idea+0.8', null, 0.6), check: F.io('d2.check-0.5', null, 0.6), count: c, flip: fl, mark: F.io('d2.two-0.9', 'd2.back+0.4', 0.5, 0.4), quiet: done > 0.5 });
        F.dot(1772, 432, 22, '#2f7fd6', { al: info }); F.text('4 ביטים של מידע', 1732, 450, { s: 66, w: 700, al: info }); F.dot(1772, 562, 22, '#8d9ab5', { al: chk }); F.text('3 ביטי בדיקה', 1732, 580, { s: 66, w: 700, al: chk });
        F.say('d2.even-2.7', 'd2.flips-1.1', ['בכל עיגול', 'מספר זוגי', 'של אחדות'], { y: 410, s: 88, cs: [null, C.mint] }); F.say('d2.flips-0.7', 'd2.more-1.9', ['ביט אחד', 'מתהפך'], { y: 450, s: 108, cs: [null, C.coral] }); F.say('d2.more-1.5', 'd2.two-1.9', ['בשני עיגולים', 'כבר לא זוגי'], { y: 450, s: 92, cs: [null, C.coral] }); F.say('d2.two-1.5', 'd2.back-1.2', ['רק ביט אחד', 'שייך לשניהם'], { y: 450, s: 92, cs: [null, C.sun] }); F.say('d2.back-0.8', 999, ['המקלט מתקן', 'לבד'], { y: 450, s: 100, cs: [null, C.mint] });
      } },
      { a: 'd3-0.4', fi: 0.9, draw: function () {
        /* a long row of bits: every eighth one is a check bit */
        var cols = 48, rows = 26, w = 22, x0 = 110, y0 = 236, n = F.go('d3', 'd3.thousands+1') * cols * rows, se = F.io('d3.seven-1.4', null, 0.6), j, x, y; F.space();
        for (j = 0; j < n; j++) { x = x0 + (j % cols) * w; y = y0 + Math.floor(j / cols) * (w + 4); var chk = j % 8 === 7, one = F.rnd(j, 71) > 0.5; X.fillStyle = chk ? (se > 0 ? 'rgba(255,211,107,' + (0.35 + 0.65 * se) + ')' : 'rgba(110,170,240,.5)') : one ? 'rgba(110,170,240,' + (0.95 - 0.35 * se) + ')' : 'rgba(110,170,240,' + (0.4 - 0.14 * se) + ')'; X.fillRect(x, y, w - 4, w); }
        F.say('d3.thousands-0.9', 'd3.seven-1.7', ['אלפי ביטים', 'יחד'], { y: 450, s: 104 }); F.say('d3.seven-1.3', 999, ['ביט בדיקה אחד', 'לכל שבעה'], { y: 450, s: 80, cs: [C.sun] });
      } },
      { a: 'd3.gain-1', fi: 0.9, draw: function () {
        var a = F.go('d3.ten-1', 'd3.ten+0.3'), b = F.go('d3.five-1', 'd3.five+0.3'), n = 0.2, k = 0.066, L; F.space();
        L = P.level(F, [90, 330, 530, 520], n * 1.02 + (10.5 * k) * a, n, { wide: 0.06, calm: 5, line: a, gap: a }); F.text('בלי קוד', 355, 930, { s: 60, w: 800, a: 'center', al: F.io('d3.gain-0.6', null, 0.5) }); F.text('יותר מ-10', 355, L.top - 34, { s: 60, w: 800, a: 'center', c: C.coral, al: F.io('d3.ten-0.4', null, 0.5) });
        L = P.level(F, [680, 330, 530, 520], n * 1.02 + (4.5 * k) * b, n, { wide: 0.06, calm: 4.6, line: b, gap: b, c: C.mint }); F.text('עם קוד', 945, 930, { s: 60, w: 800, a: 'center', al: F.io('d3.gain-0.6', null, 0.5) }); F.text('פחות מ-5', 945, L.top - 34, { s: 60, w: 800, a: 'center', c: C.mint, al: F.io('d3.five-0.4', null, 0.5) });
        F.say('d3.gain-0.6', 999, ['כמה דציבלים', 'צריך מעל הרעש'], { y: 450, s: 80 });
      } },
      { a: 'd3.billion-1.9', fi: 0.9, draw: function () {
        var p = F.io('d3.billion-1.7', null, 0.6), q = F.io('d3.pictures-1.2', null, 0.5), T = [['ground/fields-3km', 100, 190], ['ground/fields-12km', 650, 190], ['ground/delta', 100, 580], ['ground/fields-60km', 650, 580]]; F.space(); T.forEach(function (t, j) { pic(t[1], t[2], 520, 360, null, { name: t[0], al: F.clamp(p * 2 - j * 0.3) }); });
        if (q > 0) { X.save(); X.globalAlpha *= q; X.imageSmoothingEnabled = false; X.drawImage(snow(), 0, 0, 6, 1, 980, 414, 60, 12); X.strokeStyle = '#ffffff'; X.lineWidth = 16; X.beginPath(); X.arc(1010, 420, F.lerp(140, 56, q), 0, 7); X.stroke(); X.strokeStyle = C.coral; X.lineWidth = 9; X.stroke(); X.restore(); }
        F.say('d3.billion-1.3', 'd3.pictures-1.7', ['ביט שגוי אחד', 'מתוך', '10 מיליארד'], { y: 430, s: 88, cs: [null, null, C.mint] }); F.say('d3.pictures-1.9', 'd3.end+0.4', ['ביט שגוי אחד', 'ב-4 תמונות'], { y: 450, s: 92, cs: [null, C.mint] });
        F.rule('d3.end+0.6', 999, ['שולחים קצת יותר מראש,', 'והמקלט מתקן לבד.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- once more, and your turn ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var on = lamps('r1'), lit = -1; on.forEach(function (v, j) { if (v > 0.2) lit = j; }); F.space(); F.windows(on, { wait: F.io('r1', null, 0.8), names: NAMES, lit: lit, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        var u = F.io('r2.sim-0.8', 'r2.guess-0.6', 0.7, 0.5), g = F.io('r2.guess-0.3', null, 0.7); F.space(); F.title('r2.turn-0.4', 'r2.sim-0.9', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        if (u > 0) alpha(u, function () { F.sim('t3-noise', { k: 'all', box: [200, 90, 1504, 846], crop: [0, 0, 576, 324], fade: [0, 0, 40, 0], st: [['r2.sim-0.8', { el: 60 }], ['r2.sim+1', { el: 60 }], ['r2.sim+5', { el: 8 }]] }); });
        if (g > 0) alpha(g, function () { sunny(F.io('r2.sun-1', null, 1)); });
        F.say('r2.sun-1', 'r2.many-1.6', ['השמש עומדת', 'מאחורי הלוויין'], { y: 450, s: 92, cs: [C.sun] }); F.say('r2.many-1.2', 999, ['פי כמה', 'הרעש גדל?'], { y: 340, s: 92 }); F.say('r2.many+0.2', 999, ['פי 2?', 'פי 10?', 'פי 80?'], { y: 620, s: 80, w: 700, cs: [SUN, SUN, SUN] });
      } }
    ];
  }
});
