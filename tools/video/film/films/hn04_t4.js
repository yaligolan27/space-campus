/* Chapter 4, topic 4: the wheels that turn a satellite. Four parts, each with the name of the step that follows it in the topic: a turn from field to
   field, a wheel that fills day after day, why there are four of them, and the one speed at which a wheel shakes the picture. The idea always comes
   first; Kepler is an example of the third part. Voice alone: no music and no effects under words. */
FILM({
  name: 'הגלגלים שמסובבים לוויין',
  about: 'הגלגלים שמסובבים לוויין: איך הם מעבירים את המצלמה משדה לשדה ב-50 שניות, למה הם מתמלאים בתשעה ימים, למה יש ארבעה גלגלים מוטים ולא שלושה, ואיך גלגל אחד יכול לנער את התמונה',
  sources: ['NASA: Kepler and K2 mission overview', 'NASA Ames: K2, Kepler\'s Second Light, 2013', 'NASA: הדמיה PIA20698', 'NASA State-of-the-Art of Small Spacecraft Technology: Guidance, Navigation, and Control'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 4 · חלק 1 מתוך 4', 'שני שדות במעבר אחד'], ['b1-0.4', 'נושא 4 · חלק 2 מתוך 4', 'הגלגל שמתמלא'], ['c1-0.4', 'נושא 4 · חלק 3 מתוך 4', 'למה ארבעה ולא שלושה'], ['c3-0.4', 'נושא 4 · חלק 3 מתוך 4 · דוגמה', 'טלסקופ החלל Kepler'],
    ['d1-0.4', 'נושא 4 · חלק 4 מתוך 4', 'הרעד שהגלגל עושה'], ['r1-0.4', 'נושא 4 · הגלגלים שמסובבים לוויין', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'Topic four: the wheels that turn a satellite. In topic two we saw that when a wheel inside the satellite |wheel| spins one way, the whole satellite |body| turns the other way. Almost every satellite that takes pictures works like this. In this film we will see |what| what these wheels can do, and what problems they bring with them.',
     'נושא ארבע: הגלגלים שמסובבים לוויין. בנושא שתיים ראינו שכשגלגל בתוך הלוויין |wheel| מסתובב לצד אחד, הלוויין כולו |body| מסתובב לצד השני. כמעט כל לוויין צילום עובד כך. בסרטון הזה נראה |what| מה הגלגלים האלה יודעים לעשות, ואילו בעיות הם יוצרים.', 0.9,
     'נושא 4: הגלגלים שמסובבים לוויין. בנושא 2 ראינו שכשגלגל בתוך הלוויין מסתובב לצד אחד, הלוויין כולו מסתובב לצד השני. כמעט כל לוויין צילום עובד כך. בסרטון הזה נראה מה הגלגלים האלה יודעים לעשות, ואילו בעיות הם יוצרים.'],
    ['s1', 'There are four parts. |one| First, how the wheels move the camera from one field to the next. |two| Then, why they spin a little faster every day. |three| After that, why a satellite has four wheels, and not three. |four| And finally, how a wheel can shake the picture.',
     'בסרטון יש ארבעה חלקים. |one| קודם, איך הגלגלים מעבירים את המצלמה משדה לשדה. |two| אחר כך, למה הם מסתובבים בכל יום קצת יותר מהר. |three| אחרי זה, למה יש בלוויין ארבעה גלגלים, ולא שלושה. |four| ולבסוף, איך גלגל אחד יכול לנער את התמונה.', 1.2],
    ['a1', 'We have to photograph |apart| two fields on one pass, with thirty degrees between them. Inside our satellite there are |term| four wheels, four kilograms each. They are called reaction wheels. When the motors speed them up, |start| the satellite begins to turn the other way.',
     'צריך לצלם |apart| שני שדות במעבר אחד, עם שלושים מעלות ביניהם. בתוך הלוויין שלנו יש |term| ארבעה גלגלים, ארבעה קילוגרמים כל אחד. הם נקראים גלגלי תגובה. כשהמנועים מאיצים אותם, |start| הלוויין מתחיל להסתובב לצד השני.', 1.0,
     'צריך לצלם שני שדות במעבר אחד, עם 30 מעלות ביניהם. בתוך הלוויין שלנו יש ארבעה גלגלים, 4 ק"ג כל אחד. הם נקראים גלגלי תגובה. כשהמנועים מאיצים אותם, הלוויין מתחיל להסתובב לצד השני.'],
    ['a2', 'But the satellite also has to stop, exactly at the second field. So for |half| half of the way the wheels speed up, and for the |brake| other half they slow down. When the satellite stops, the wheels are |zero| back at the speed they started with. They are ready for the next turn, and we used |free| no fuel at all.',
     'אבל הלוויין גם צריך לעצור, בדיוק מול השדה השני. לכן |half| בחצי הראשון של הדרך הגלגלים מאיצים, |brake| ובחצי השני הם מאטים. כשהלוויין נעצר, הגלגלים |zero| חוזרים למהירות שבה התחילו. הם מוכנים לסיבוב הבא, ולא השתמשנו |free| אפילו בטיפה אחת של דלק.', 1.1],
    ['a3', 'This turn takes |fifty| fifty seconds. What if we have to do it in half the time? Then the satellite must turn |twice| twice as fast, and it has only |halftime| half the time to reach that speed. Twice, and twice again: the motors have to be |four| four times as strong.',
     'הסיבוב הזה לוקח |fifty| חמישים שניות. ומה אם צריך לסיים אותו בחצי מהזמן? אז הלוויין צריך להסתובב |twice| פי שניים יותר מהר, ויש לו רק |halftime| חצי מהזמן להגיע למהירות הזאת. פי שניים, ועוד פעם פי שניים: המנועים צריכים להיות חזקים |four| פי ארבעה.', 3.6,
     'הסיבוב הזה לוקח 50 שניות. ומה אם צריך לסיים אותו בחצי מהזמן? אז הלוויין צריך להסתובב פי שניים יותר מהר, ויש לו רק חצי מהזמן להגיע למהירות הזאת. פי שניים, ועוד פעם פי שניים: המנועים צריכים להיות חזקים פי ארבעה.'],
    ['b1', 'So turning between fields leaves nothing behind in the wheels. But something else does. The thin air and the sunlight |push| push the satellite a little, always to the |same| same side. To keep it from turning, the wheels take in every push, and so they spin |faster| a little faster each day. It is like a bucket under |drip| a dripping tap.',
     'הסיבובים בין השדות לא משאירים שום דבר בגלגלים. אבל יש משהו אחר שכן משאיר. האוויר הדליל ואור השמש |push| דוחפים את הלוויין מעט, ותמיד |same| לאותו צד. כדי שהלוויין לא יסתובב, הגלגלים סופגים כל דחיפה כזאת, ולכן בכל יום הם מסתובבים |faster| קצת יותר מהר. זה כמו דלי |drip| שעומד מתחת לברז מטפטף.', 1.0],
    ['b2', "After nine days the bucket is |full| full. The wheels spin six thousand times a minute, and the motors can't make them go any faster. From now on, every small push |turns| turns the satellite itself. This is called |sat| saturation.",
     'אחרי תשעה ימים הדלי |full| מלא. הגלגלים מסתובבים ששת אלפים סיבובים בדקה, והמנועים כבר לא יכולים להאיץ אותם. מעכשיו כל דחיפה קטנה |turns| מסובבת את הלוויין עצמו. לזה קוראים |sat| רוויה.', 2.8,
     'אחרי תשעה ימים הדלי מלא. הגלגלים מסתובבים 6,000 סיבובים בדקה, והמנועים כבר לא יכולים להאיץ אותם. מעכשיו כל דחיפה קטנה מסובבת את הלוויין עצמו. לזה קוראים רוויה.'],
    ['b3', "So why don't we simply stop the wheels? Because the rotation doesn't disappear. It goes |back| back into the body, and the satellite starts to spin. It has to be taken |out| outside, and how to do that is the story of topic five.",
     'אז למה לא פשוט לעצור את הגלגלים? כי הסיבוב לא נעלם. הוא |back| חוזר אל הגוף, והלוויין מתחיל להסתובב. צריך להוציא אותו |out| החוצה, ואיך עושים את זה נראה בנושא חמש.', 4.3,
     'אז למה לא פשוט לעצור את הגלגלים? כי הסיבוב לא נעלם. הוא חוזר אל הגוף, והלוויין מתחיל להסתובב. צריך להוציא אותו החוצה, ואיך עושים את זה נראה בנושא 5.'],
    ['c1', 'How many wheels does a satellite need? It can turn around |axes| three axes, so three wheels should be enough, one for each. This |shape| glass shape shows how much rotation they can take in, in every direction. But when one wheel |dies| breaks down, the shape goes flat. One axis is left |none| with nothing to hold it.',
     'כמה גלגלים צריך לוויין? הוא יכול להסתובב סביב |axes| שלושה צירים, ולכן שלושה גלגלים אמורים להספיק, אחד לכל ציר. |shape| הגוף השקוף מראה כמה סיבוב הם יכולים לספוג בכל כיוון. אבל כשגלגל אחד |dies| מתקלקל, הגוף נעשה שטוח. נשאר ציר אחד |none| שאף גלגל לא שומר עליו.', 1.1],
    ['c2', "So we take four wheels, and |tilt| tilt them. Now no wheel belongs to a single axis: each one helps a little with all three. If one of them |die| breaks down, it doesn't matter which, the other three still cover |every| every direction.",
     'לכן לוקחים ארבעה גלגלים, |tilt| ומטים אותם. עכשיו אף גלגל לא שייך לציר אחד: כל גלגל עוזר קצת לשלושת הצירים. אם אחד מהם |die| מתקלקל, לא משנה איזה, שלושת האחרים עדיין שומרים |every| על כל הכיוונים.', 3.6],
    ['c3', 'Here is an example. The |kepler| Kepler space telescope had four wheels. In twenty twelve |first| one of them stopped, and the telescope went on working. A year later |second| another one stopped, and with only two, it could not hold still. Then the engineers found a replacement: |light| sunlight. They turned the telescope so that the light pressed |equal| equally on both of its sides, and it worked for |years| more than four more years.',
     'הנה דוגמה. לטלסקופ החלל |kepler| קפלר היו ארבעה גלגלים. בשנת אלפיים ושתים עשרה |first| אחד מהם נעצר, והטלסקופ המשיך לעבוד. כשנה אחר כך |second| נעצר עוד אחד, ועם שני גלגלים בלבד הוא לא הצליח לעמוד יציב. אז המהנדסים מצאו תחליף: |light| אור השמש. הם הפנו את הטלסקופ כך שהאור לחץ |equal| על שני הצדדים שלו באותה מידה, והוא עבד |years| עוד יותר מארבע שנים.', 1.6,
     'הנה דוגמה. לטלסקופ החלל Kepler היו ארבעה גלגלים. בשנת 2012 אחד מהם נעצר, והטלסקופ המשיך לעבוד. כשנה אחר כך נעצר עוד אחד, ועם שני גלגלים בלבד הוא לא הצליח לעמוד יציב. אז המהנדסים מצאו תחליף: אור השמש. הם הפנו את הטלסקופ כך שהאור לחץ על שני הצדדים שלו באותה מידה, והוא עבד עוד יותר מארבע שנים.'],
    ['d1', 'The wheels bring one more problem. No wheel is perfectly balanced. With ours, it is as if |rice| half a grain of rice is stuck to its edge, and on every turn it pulls the satellite |pull| a little. Usually that does no harm. But every part of the satellite has a rhythm of its own, |swing| like a swing.',
     'הגלגלים מביאים איתם עוד בעיה אחת. אין גלגל מאוזן לגמרי. בגלגל שלנו זה כאילו |rice| חצי גרגר של אורז דבוק לשפה, ובכל סיבוב הוא מושך את הלוויין |pull| מעט. בדרך כלל זה לא מפריע. אבל לכל חלק בלוויין יש קצב משלו, |swing| כמו לנדנדה.', 0.9],
    ['d2', 'Push a swing at exactly the right moments, and |match| every small push adds to the one before. This is called |res| resonance. When the wheel pulls in the rhythm of the camera, the camera shakes, and the picture |smear| is smeared, twenty meters to each side. So the wheels pass through that speed |skip| quickly, and never stay there during a photo.',
     'כשדוחפים נדנדה בדיוק ברגעים הנכונים, |match| כל דחיפה קטנה מצטרפת לקודמת. לזה קוראים |res| תהודה. כשהגלגל מושך בקצב של המצלמה, המצלמה רועדת, והתמונה |smear| נמרחת, עשרים מטרים לכל צד. לכן הגלגלים עוברים את המהירות הזאת |skip| מהר, ולא נשארים בה בזמן צילום.', 4.8,
     'כשדוחפים נדנדה בדיוק ברגעים הנכונים, כל דחיפה קטנה מצטרפת לקודמת. לזה קוראים תהודה. כשהגלגל מושך בקצב של המצלמה, המצלמה רועדת, והתמונה נמרחת, 20 מטר לכל צד. לכן הגלגלים עוברים את המהירות הזאת מהר, ולא נשארים בה בזמן צילום.'],
    ['r1', "Let's go over it once more. |one| From field to field, the wheels speed up, slow down, and end as they began. |two| Small pushes fill them up, until they have to be emptied. |three| Four tilted wheels keep working even when one breaks down. |four| And at one certain speed, a wheel shakes the whole picture.",
     'נסכם. |one| משדה לשדה, הגלגלים מאיצים, מאטים, וחוזרים למהירות שבה התחילו. |two| הדחיפות הקטנות ממלאות אותם, עד שצריך לרוקן אותם. |three| ארבעה גלגלים מוטים ממשיכים לעבוד גם כשאחד מהם מתקלקל. |four| ובמהירות אחת מסוימת, גלגל מנער את כל התמונה.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you turn the satellite from field to field. Before you start, try to guess: |guess| if the motors are twice as strong, how long will the turn take?",
     'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| אתם מסובבים את הלוויין משדה לשדה. לפני שמתחילים, נסו לנחש: |guess| אם המנועים חזקים פי שניים, כמה זמן יימשך הסיבוב?', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, P = window.Parts, D = Math.PI / 180, SUN = [0.35, 0.55, -0.75];
    /* the sum of a speed that changes: how far something has turned since the moment a. fn(t) is the speed */
    function sum(a, fn) { var A = 0, t; for (t = F.at(a); t < F.t; t += 1 / 30) A += fn(t) / 30; return A; }
    function num(n) { return Math.round(n).toLocaleString('en-US'); }

    /* our satellite as glass, with its four wheels. o: { body, wh: how far the body and the wheels have turned, a1, a2: the arrows of the wheels and of the body 0..1, w: 0..1 how long they are, hot: 0..1 */
    function glass(o) {
      F.sat({ stars: 0.5, sat: { wing: 0, open: 1, spin: [o.wh, o.wh, o.wh, o.wh], glow: o.hot > 0.02 ? { w1: S.mixHex('#000000', '#ff7a4d', o.hot), w2: S.mixHex('#000000', '#ff7a4d', o.hot), w3: S.mixHex('#000000', '#ff7a4d', o.hot), w4: S.mixHex('#000000', '#ff7a4d', o.hot) } : null, hide: { rodx: 1, rody: 1, rodz: 1, tube: 1, tx: 1, computer: 1, battery: 1, gyro: 1, tank: 1 } }, q: S.turn([0, 0, 1], -o.body),
        cam: { yaw: 60, pitch: 44, dist: o.dist || 6.6, fov: 32, at: [0, 0, -0.1], shift: o.shift || [-0.2, -0.01] }, sun: SUN, shine: 0.6, amb: 0.26, marks: { wheel: S.apply(S.turn([0, 0, 1], -o.body), [0.22, 0.34, -0.36]) },
        over: function (c, cam) {
          if (o.a1 > 0) { c.save(); c.globalAlpha *= o.a1; window.Lab.ring3(c, cam, [0, 0, -0.42], [0, 0, 1], 0.46, 20, 60 + 230 * o.w, C.sun, 4, true); c.restore(); }
          if (o.a2 > 0) { c.save(); c.globalAlpha *= o.a2; window.Lab.ring3(c, cam, [0, 0, -0.98], [0, 0, -1], 1.0, 200, 225 + 95 * o.w, C.ice, 4, true); c.restore(); }
        } });
    }
    /* one wheel of a drawing: c its middle, a its axis, spin in degrees, k its size, u 0..1 how broken it is */
    function wheel(out, c, a, spin, k, u) {
      var q = S.mul(S.toZ(a), S.turn([0, 0, 1], spin)); out.push({ m: 'rod', M: S.mat(c, q, [0.62 * k, 0.62 * k, 0.2 * k]), sz: [1, 1, 1], k: 5, rep: [8, 1], c: S.mixHex('#dfe5ee', '#b4483c', u * 0.85), metal: 0.7 * (1 - u * 0.5), r: 0.32 }, { m: 'ring', M: S.mat(c, q, [0.62 * k, 0.62 * k, 1.6 * k]), sz: [1, 1, 1], c: S.mixHex('#c3cad5', '#d8604f', u), metal: 0.8 * (1 - u * 0.5), r: 0.3 }, { m: 'rod', M: S.mat(c, q, [0.07 * k, 0.07 * k, 0.7 * k]), sz: [1, 1, 1], c: '#9aa5b5', metal: 0.8, r: 0.3 });
    }
    function turned(w, stop) { var tau = 0.9; return stop == null || F.t < stop ? w * F.t : w * stop + w * tau * (1 - Math.exp(-(F.t - stop) / tau)); }
    /* four wheels: u 0 all flat, 1 tilted into a pyramid. stops: the moment each one stops, or null */
    function pyramid(u, stops, o) {
      var out = []; S.WHEELS.forEach(function (a, i) { var ax = S.unit([a[0] * u, a[1] * u, a[2]]); wheel(out, [a[0] * 1.32, a[1] * 1.32, 0], ax, turned(560, stops[i]), 1, stops[i] != null && F.t > stops[i] ? F.eo((F.t - stops[i]) / 1.2) : 0); });
      F.sat(Object.assign({ sat: null, items: out, cam: { yaw: 40 + F.t * 1.6, pitch: 34, dist: 7.6, fov: 32, at: [0, 0, 0], shift: [-0.2, 0.02] }, sun: [0.4, 0.5, -0.8], amb: 0.28, stars: 0.5 }, o));
    }
    /* three wheels, one for each axis; on: how clearly each axis shows */
    var AX = [[1, 0, 0], [0, 1, 0], [0, 0, -1]], AC = [C.ice, C.mint, C.sun];
    function trio(on) {
      var out = []; AX.forEach(function (a, i) { wheel(out, S.scale(a, 1.5), a, turned(520 + 40 * i), 1, 0); });
      F.sat({ sat: null, items: out, cam: { yaw: 45 + 6 * Math.sin(F.t * 0.25), pitch: 28, dist: 9.6, fov: 32, at: [0.3, 0.3, -0.5], shift: [-0.22, 0.05] }, sun: [0.4, 0.5, -0.8], amb: 0.28, stars: 0.5, over: function (c, cam) { AX.forEach(function (a, i) { if (on[i] <= 0) return; c.save(); c.globalAlpha *= on[i]; S.path(c, cam, [[0, 0, 0], S.scale(a, 1.15)], AC[i], 3.4, [5, 5]); S.arrow(c, cam, S.scale(a, 1.85), S.scale(a, 2.6), AC[i], 4.4); c.restore(); }); } });
    }

    /* ---- the time of a turn: how fast the satellite turns, moment after moment. The area under a line is the angle, the same for both ---- */
    var G = { x0: 150, x1: 1090, y0: 330, y1: 830 }; function gx(T) { return G.x0 + (G.x1 - G.x0) * T / 65; } function gy(w) { return G.y1 - (G.y1 - G.y0) * w / 2.25; }
    function times(o) {
      function tri(T, w, c, u, al) { if (u <= 0) return; var A = [gx(0), gy(0)], B = [gx(T / 2), gy(w)], E = [gx(T), gy(0)], k = F.clamp(u * 2), m = F.clamp(u * 2 - 1), b = [F.lerp(A[0], B[0], k), F.lerp(A[1], B[1], k)], e = [F.lerp(B[0], E[0], m), F.lerp(B[1], E[1], m)], p = m > 0 ? [A, B, e] : [A, b]; X.save(); X.globalAlpha *= al * F.clamp(u * 3 - 2); X.fillStyle = c; X.globalAlpha *= 0.17; X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(B[0], B[1]); X.lineTo(E[0], E[1]); X.fill(); X.restore(); F.poly(p, c, 8, { al: al }); }
      F.poly([[G.x0, G.y0 - 40], [G.x0, G.y1], [G.x1, G.y1]], 'rgba(255,255,255,.45)', 3); F.text('כמה מהר מסתובבים', G.x0 - 6, G.y0 - 62, { s: 40, w: 600, a: 'left', c: C.ink }); F.text('הזמן', G.x1, G.y1 + 58, { s: 40, w: 600, c: C.dim });
      tri(50, 1, C.ice, o.big, 1); F.text('50 שניות', gx(50), G.y1 + 58, { s: 44, w: 700, a: 'center', c: C.ice, al: F.clamp(o.big * 3 - 2) });
      tri(25, 2, C.sun, o.small, 1); F.text('25 שניות', gx(25), G.y1 + 58, { s: 44, w: 700, a: 'center', c: C.sun, al: o.half });
      if (o.twice > 0) { F.poly([[gx(25), gy(1)], [gx(33), gy(1)]], C.ice, 3, { al: o.twice, dash: [8, 8] }); F.poly([[gx(12.5), gy(2)], [gx(33), gy(2)]], C.sun, 3, { al: o.twice, dash: [8, 8] }); F.arrow([gx(31), gy(1) - 6], [gx(31), gy(2) + 6], C.w, 5, { al: o.twice }); F.text('פי 2', gx(33.5), gy(1.46), { s: 56, w: 800, a: 'left', al: o.twice }); }
    }

    /* ---- the wheel that fills: our satellite on the left, a bucket beside it. day: 0 to 9.2 ---- */
    function bucket(x, y, L, al) {
      if (al <= 0) return; var w1 = 170, w0 = 122, h = 330, top = y - h / 2, bot = y + h / 2, v = F.clamp(L), s = top + 26 + (h - 26) * (1 - v), wx = F.lerp(w0, w1, (bot - s) / h), k, t = F.t; X.save(); X.globalAlpha *= al;
      /* the tap */
      F.poly([[x + 250, top - 150], [x, top - 150], [x, top - 112]], '#9aa5b5', 30); F.poly([[x + 60, top - 150], [x + 60, top - 192]], '#9aa5b5', 14); F.poly([[x + 22, top - 194], [x + 98, top - 194]], '#c3cad5', 16);
      var f = (t * 1.1) % 1, dy = top - 96 + (s - top + 96) * f * f; X.fillStyle = C.ice; X.beginPath(); X.ellipse(x, dy, 9, 14, 0, 0, 7); X.fill();
      if (v > 0.004) { X.beginPath(); X.moveTo(x - wx + 4, s); for (k = 0; k <= 20; k++) X.lineTo(x - wx + 4 + (2 * wx - 8) * k / 20, s + 4 * Math.sin(k * 0.9 + t * 3.2) * Math.exp(-f * 3)); X.lineTo(x + w0 - 4, bot - 5); X.lineTo(x - w0 + 4, bot - 5); X.closePath(); var g = X.createLinearGradient(0, s, 0, bot); g.addColorStop(0, 'rgba(143,227,255,.85)'); g.addColorStop(1, 'rgba(52,120,190,.85)'); X.fillStyle = g; X.fill(); }
      if (L > 1) [-1, 1].forEach(function (d) { F.poly([[x + d * (w1 - 6), top + 24], [x + d * (w1 + 20), top + 34], [x + d * (w1 + 26), bot + 24]], C.ice, 9 + 2 * Math.sin(t * 9 + d), { al: F.clamp((L - 1) * 12) * 0.8 }); });
      F.poly([[x - w1, top], [x - w0, bot], [x + w0, bot], [x + w1, top]], '#dfe5ee', 9); F.poly([[x - w1 - 14, top], [x + w1 + 14, top]], '#dfe5ee', 11); X.restore();
    }
    function day(t) { return F.key([['b1.faster-0.5', { d: 0 }], ['b1.end+0.6', { d: 5.2, ease: 'lin' }], ['b2.full+0.2', { d: 9.2, ease: 'lin' }], ['b3+9', { d: 9.2 }]], t).d; }
    function fill() {
      var d = day(), v = Math.min(1, d / 9.2), tb = Math.max(0, F.t - F.at('b2.turns-0.3')), b = F.io('b1.drip-0.4', null, 0.7), term = F.io('b2.sat-0.3', null, 0.5);
      glass({ body: 5.2 * tb * tb * Math.exp(-tb * 0.05) * 0.5, wh: sum('b1.faster-0.5', function (t) { return 760 * Math.min(1, day(t) / 9.2); }), hot: F.clamp((v - 0.55) / 0.45) * 0.8, dist: 8.4, shift: [-0.3, 0.0] }); bucket(1010, 640, v >= 1 ? 1 + Math.max(0, F.t - F.at('b2.full+0.2')) * 0.05 : v, b);
      var al = F.io('b1.faster-0.3', null, 0.6) * (1 - term), col = S.mixHex(C.mint, C.coral, F.clamp((v - 0.55) / 0.45)), rgb = 'rgb(' + col.map(function (c) { return Math.round(c * 255); }).join() + ')';
      F.text('יום ' + Math.max(1, Math.min(9, Math.ceil(d))), 1790, 420, { s: 64, w: 700, al: al }); F.text(num(6000 * v / 100) === '60' ? '6,000' : num(Math.round(60 * v) * 100), 1790, 560, { s: 128, w: 800, c: rgb, al: al }); F.text('סיבובים בדקה', 1790, 630, { s: 46, w: 500, c: C.ink, al: al });
    }

    /* ---- the shake ---- */
    /* one wheel from the front, with half a grain of rice on its rim (drawn much larger than it is) */
    function rice(pull) {
      var a = -F.t * 95 * D, dir = [0, Math.cos(a), Math.sin(a)], off = S.scale(dir, 0.045 * pull), out = []; wheel(out, off, [1, 0, 0], F.t * 95, 2.1, 0); out.push({ m: 'ball', M: S.mat(S.add([0.16, 0, 0], S.add(off, dir, 1.36)), S.toZ(S.cross([1, 0, 0], dir)), [0.085, 0.085, 0.2]), sz: [1, 1, 1], c: '#ffe2a0', r: 0.5, e: '#ffcf6b', ek: 0.5 });
      F.sat({ sat: null, items: out, cam: { yaw: 22, pitch: 10, dist: 8.4, fov: 32, at: [0, 0, 0], shift: [-0.2, 0.03] }, sun: [0.8, 0.2, -0.55], amb: 0.3, stars: 0.5, marks: { grain: S.add([0.3, 0, 0], S.add(off, dir, 1.36)) }, over: function (c, cam) { if (pull > 0) { c.save(); c.globalAlpha *= pull; S.arrow(c, cam, S.add([0.3, 0, 0], dir, 1.44), S.add([0.3, 0, 0], dir, 2.05), C.coral, 6); c.restore(); } } });
    }
    /* a swing. A: how far it goes (degrees), ph: where in its rhythm, push: 0..1 a small push at the end of the way */
    function swing(x, A, ph, push) {
      var y = 300, L = 420, g = A * D * Math.cos(ph), px = x + L * Math.sin(g), py = y + L * Math.cos(g), n = [Math.cos(g), -Math.sin(g)];
      F.poly([[x - 330, 860], [x - 210, y - 20], [x + 210, y - 20], [x + 330, 860]], '#7f8aa0', 16); F.poly([[x - 420, 862], [x + 420, 862]], 'rgba(255,255,255,.25)', 4); [-1, 1].forEach(function (s) { F.poly([[x + s * 62 * 0.6, y - 20], [px + n[0] * 62 * s, py + n[1] * 62 * s]], '#dfe5ee', 5); });
      F.poly([[px - n[0] * 92, py - n[1] * 92], [px + n[0] * 92, py + n[1] * 92]], C.sun, 22);
      if (push > 0) F.arrow([px - n[0] * 250, py - n[1] * 250], [px - n[0] * 120, py - n[1] * 120], C.coral, 12, { al: push });
    }
    function swinging() {
      var T0 = F.at('d1.swing-0.4'), t = F.t - T0, W = 2 * Math.PI / 2.3, a = F.at('d2') - T0, b = F.at('d2.res+2.2') - T0, u = F.clamp((t - a) / (b - a)), A = 9 + 41 * u, ph = W * t + Math.PI, c = (ph / (2 * Math.PI)) % 1, near = Math.min(Math.abs(c - 0.5), 1); swing(640, A, ph, F.t > F.at('d2-0.1') ? F.clamp(1 - Math.max(0, near - 0.04) * 14) : 0);
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['משדה', 'לשדה'], ['כל יום', 'יותר מהר'], ['ארבעה,', 'ולא שלושה'], ['גלגל שמנער', 'את התמונה']];
    function parts(i, px, py, r, sh) {
      if (i === 0) F.sat({ stars: 0, sat: { wing: 0 }, q: S.turn([1, 0, 0], 15 * Math.sin(F.t * 0.7)), cam: { yaw: 18, pitch: 8, dist: 24, fov: 32, at: [0, 0, 0.35], shift: sh }, sun: SUN, shine: 0.6, amb: 0.24, over: function (c, cam) { var q = S.turn([1, 0, 0], 15 * Math.sin(F.t * 0.7)); S.path(c, cam, [S.apply(q, [0, 0, 1.1]), S.apply(q, [0, 0, 2.6])], C.sun, 3); } });
      else if (i === 1) { var out = []; wheel(out, [0, 0, 0], S.unit([1, 0.35, -0.3]), F.t * 420, 1.9, 0); F.sat({ sat: null, items: out, stars: 0, cam: { yaw: 22, pitch: 10, dist: 21, fov: 32, at: [0, 0, 0], shift: sh }, sun: [0.8, 0.2, -0.55], amb: 0.3 }); }
      else if (i === 2) { var o = []; S.WHEELS.forEach(function (a) { wheel(o, [a[0] * 1.32, a[1] * 1.32, 0], a, F.t * 420, 1, 0); }); F.sat({ sat: null, items: o, stars: 0, cam: { yaw: 40, pitch: 38, dist: 24, fov: 32, at: [0, 0, 0], shift: sh }, sun: [0.4, 0.5, -0.8], amb: 0.3 }); }
      else { var k, d = 11 * Math.sin(F.t * 38); for (k = 0; k < 3; k++) { X.save(); X.globalAlpha *= 1 / (k + 1); X.translate(d * (k - 1) + (k - 1) * 9, 0); F.port('ground/farm-1km', [px, py, r], { z: 1.25, c: 'rgba(0,0,0,0)' }); X.restore(); } }
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    /* the first demonstration, only its left half: the satellite and the two fields */
    function fields(st) { F.sim('t4-slew', { crop: [66, 34, 250, 240], box: [90, 195, 760, 730], st: st }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () { F.space(); pyramid(1, [null, null, null, null], { cam: { yaw: 40 + F.t * 1.6, pitch: 30, dist: 7.4, fov: 32, at: [0, 0, 0], shift: [-0.25, 0.0] } }); F.title(0.3, 's0.wheel-0.7', 'פרק 4 · נושא 4', ['הגלגלים', 'שמסובבים לוויין'], { y: 470, s: 112 }); } },
      { a: 's0.wheel-0.6', fi: 0.8, draw: function () {
        var w = function (t) { return 1 - Math.exp(-Math.max(0, t - F.at('s0.wheel-0.2')) * 0.8); }, u = w(F.t); F.space(); glass({ body: sum('s0.wheel-0.2', function (t) { return 13 * w(t); }), wh: sum('s0.wheel-0.2', function (t) { return 560 * w(t); }), w: u, a1: F.io('s0.wheel-0.1', null, 0.6), a2: F.io('s0.body-0.4', null, 0.6) });
        F.say('s0.wheel', 's0.what-0.5', ['הגלגלים לצד אחד,'], { y: 430, s: 76, c: C.sun }); F.say('s0.body-0.1', 's0.what-0.5', ['הלוויין לצד השני'], { y: 524, s: 76, c: C.ice }); F.say('s0.what', 999, ['מה הם יודעים', 'לעשות, ואילו', 'בעיות הם יוצרים'], { y: 400, s: 80 });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('הגלגלים שמסובבים לוויין: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: from field to field ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { F.space(); fields([['a1-0.4', { q: 0.1, u: 0 }], ['a1.apart+0.7', { u: 0 }], ['a1.apart+3.2', { u: 1 }]]); F.say('a1.apart', 999, ['שני שדות,', '30 מעלות ביניהם'], { y: 440, s: 84, cs: [null, C.sun] }); } },
      { a: 'a1.term-0.5', fi: 0.8, draw: function () {
        var w = function (t) { return 1 - Math.exp(-Math.max(0, t - F.at('a1.start-0.6')) * 0.8); }, u = w(F.t); F.space(); glass({ body: sum('a1.start-0.6', function (t) { return 13 * w(t); }), wh: sum('a1.start-0.6', function (t) { return 560 * w(t); }), w: u, a1: F.io('a1.start-0.4', null, 0.6), a2: F.io('a1.start+0.3', null, 0.6), dist: 5.9 });
        F.term('a1.term', 'a1.start-1.6', 'גלגלי תגובה', ['ארבעה בלוויין שלנו,', '4 ק"ג כל אחד.'], { y: 430, s: 96 }); F.say('a1.start-1.2', 999, ['מנועים מאיצים אותם,', 'והלוויין מסתובב'], { y: 440, s: 72, cs: [C.sun, C.ice] });
      } },
      { a: 'a2-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t4-slew', { box: [200, 165, 1440, 810], st: [['a2-0.4', { q: 0.1, u: 0 }], ['a2.half-0.2', { u: 0 }], ['a2.brake-0.1', { u: 0.5, ease: 'lin' }], ['a2.zero-0.3', { u: 1, ease: 'lin' }]] }); } },
      { a: 'a2.free-0.8', fi: 0.8, draw: function () { var u = F.t; F.clip('ocean', { speed: 0.42, y: 0.05 }); F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 14, dist: 8.4, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.shade('r', 0.74); F.say('a2.free-0.3', 999, ['בלי דלק:', 'רק חשמל מהשמש'], { y: 460, s: 84, cs: [C.mint] }); } },
      { a: 'a3-0.4', fi: 0.8, draw: function () {
        F.space(); times({ big: F.lin('a3-0.2', 'a3.fifty+0.2'), small: F.lin('a3.twice-0.6', 'a3.twice+1.2'), twice: F.io('a3.twice+0.3', null, 0.6), half: F.io('a3.halftime-0.1', null, 0.5) });
        F.say('a3.fifty-0.1', 'a3.twice-0.4', ['30 מעלות', 'ב-50 שניות'], { y: 450, s: 92, cs: [null, C.ice] }); F.say('a3.twice', 'a3.four-0.5', ['פי 2 יותר מהר'], { y: 440, s: 72, c: C.sun }); F.say('a3.halftime', 'a3.four-0.5', ['ובחצי מהזמן'], { y: 540, s: 72, c: C.sun }); F.say('a3.four-0.2', 'a3.end+0.7', ['המנועים:', 'חזקים פי 4'], { y: 440, s: 96, cs: [null, C.sun] });
        F.rule('a3.end+0.5', 999, ['חצי מהזמן', 'דורש מנועים חזקים פי ארבעה.'], { cs: [C.sun] });
      } },

      /* ---- part 2: the wheel that fills ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var u = F.t, p = F.io('b1.push-0.2', null, 0.7), s = F.io('b1.same-0.2', null, 0.7), q = S.mul(S.turn([0, 0, 1], -20), S.turn([1, 0.3, 0], 5 + 0.7 * Math.sin(u))), k; F.clip('ocean', { speed: 0.42, y: 0.05, from: 2 });
        F.sat({ stars: 0, sat: { wing: 48 }, q: q, cam: { yaw: 130, pitch: 16, dist: 9.4, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.02] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22, over: function (c, cam) {
          if (p > 0) { c.save(); c.globalAlpha *= p; for (k = 0; k < 3; k++) { var b = [0.1 + 0.05 * Math.sin(u * 3 + k), 1.0 + k * 0.32, -0.1]; S.arrow(c, cam, S.apply(q, S.add(b, [0.1, 0.25, -1.0])), S.apply(q, S.add(b, [0.01, 0.02, -0.1])), C.sun, 4); S.arrow(c, cam, S.apply(q, [1.75, 0.95 + k * 0.32, 0.0]), S.apply(q, [0.62, 0.95 + k * 0.32, 0.0]), C.ice, 4); } c.restore(); }
          if (s > 0) { c.save(); c.globalAlpha *= s; window.Lab.ring3(c, cam, [0, 0, 1.35], [0, 0, 1], 1.15, 70, 190, C.coral, 6, true); c.restore(); } } });
        F.shade('r', 0.74); F.say('b1.push', 'b1.same-0.5', ['אור השמש', 'ומעט אוויר'], { y: 440, s: 84, cs: [C.sun, C.ice] }); F.say('b1.same', 999, ['דוחפים מעט,', 'תמיד לאותו צד'], { y: 440, s: 84, cs: [null, C.coral] });
      } },
      { a: 'b1.faster-0.5', fi: 0.8, draw: function () { F.space(); fill(); F.term('b2.sat-0.1', 999, 'רוויה', ['הגלגלים מלאים, וכל דחיפה', 'מסובבת את הלוויין.'], { y: 440, s: 112, ss: 42 }); } },
      { a: 'b3-0.4', fi: 0.8, draw: function () {
        var a = F.at('b3.back-0.4'), v = function (t) { return Math.exp(-Math.max(0, t - a) * 1.1); }; F.space(); glass({ body: -sum('b3.back-0.4', function (t) { return 46 * (1 - v(t)); }), wh: sum('b3-0.4', function (t) { return 760 * v(t); }), hot: 0.8 * v(F.t), dist: 6.9, a1: 0, a2: 0 });
        F.say('b3+0.3', 'b3.back-0.5', ['לעצור את הגלגלים?'], { y: 470, s: 76 }); F.say('b3.back-0.1', 'b3.out-0.6', ['הסיבוב חוזר לגוף,', 'והלוויין מסתובב'], { y: 440, s: 76, cs: [null, C.coral] }); F.say('b3.out-0.2', 'b3.end+0.6', ['הסיבוב צריך', 'לצאת החוצה'], { y: 440, s: 84, cs: [null, C.sun] });
        F.rule('b3.end+0.4', 999, ['אי אפשר פשוט לעצור גלגל מלא:', 'הסיבוב שלו עובר ללוויין.'], { cs: [C.sun] });
      } },

      /* ---- part 3: why four ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.space(); trio([F.io('c1.axes-0.2', null, 0.5), F.io('c1.axes+0.3', null, 0.5), F.io('c1.axes+0.8', null, 0.5)]); F.say('c1.axes', 999, ['שלושה צירים,', 'שלושה גלגלים'], { y: 440, s: 84 }); } },
      { a: 'c1.shape-0.5', fi: 0.8, draw: function () {
        F.space(); F.sim('t4-four', { crop: [70, 36, 290, 270], box: [70, 175, 830, 773], st: [['c1.shape-0.5', { k: 'three', b: 0 }], ['c1.dies-0.1', { b: 1 }]], rot: [['c1.shape-0.5', { yaw: 0.2, pitch: 0.35 }], ['c1.dies+0.5', { yaw: 0.9, pitch: 0.42 }], ['c1.end+1', { yaw: 1.3, pitch: 0.3 }]] });
        F.say('c1.shape', 'c1.dies-0.5', ['כמה סיבוב', 'הם יכולים לספוג'], { y: 440, s: 76, cs: [null, C.ice] }); F.say('c1.dies', 999, ['גלגל אחד', 'התקלקל'], { y: 400, s: 84, cs: [C.coral, C.coral] }); F.say('c1.none-0.1', 999, ['נשאר ציר', 'בלי גלגל'], { y: 640, s: 84 });
      } },
      { a: 'c2-0.4', fi: 0.8, draw: function () { F.space(); pyramid(F.go('c2.tilt-0.3', 'c2.tilt+1.3'), [null, null, null, null]); F.say('c2+0.3', 'c2.tilt+0.9', ['ארבעה גלגלים', 'מוטים'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('c2.tilt+1.5', 999, ['כל גלגל עוזר', 'לשלושת הצירים'], { y: 440, s: 80 }); } },
      { a: 'c2.die-0.8', fi: 0.8, draw: function () {
        F.space(); F.sim('t4-four', { k: 'b', crop: [60, 14, 290, 270], box: [70, 175, 830, 773], st: [['c2.die-0.8', { k: 'four', b: 0 }], ['c2.die+0.1', { b: 1 }]], rot: [['c2.die-0.8', { yaw: 0.2, pitch: 0.4 }], ['c2.end+2', { yaw: 1.3, pitch: 0.4 }]] });
        F.say('c2.die', 'c2.every-1.7', ['גלגל אחד', 'התקלקל'], { y: 440, s: 84, c: C.coral }); F.say('c2.every-1.4', 'c2.end+0.4', ['השאר שומרים', 'על כל הכיוונים'], { y: 440, s: 80, cs: [null, C.mint] }); F.rule('c2.end+0.5', 999, ['ארבעה גלגלים מוטים:', 'כל אחד מהם יכול להתקלקל.'], { cs: [C.sun] });
      } },
      { a: 'c3-0.4', fi: 0.9, draw: function () { F.photo('film/kepler.jpg', { z: [1.02, 1.1], x: [0.1, 0.25], y: 0.4, flat: true, b: 'c3.first' }); F.shade('r', 0.6); F.say('c3.kepler-0.1', 999, ['Kepler', 'טלסקופ חלל', 'עם ארבעה גלגלים'], { y: 420, s: 80, cs: [null, C.ink, C.ink] }); } },
      { a: 'c3.first-0.7', fi: 0.8, draw: function () { F.space(); pyramid(1, [F.at('c3.first'), null, F.at('c3.second'), null]); F.say('c3.first-0.2', 'c3.second-0.6', ['2012: נשארו שלושה', 'הטלסקופ עובד'], { y: 440, s: 72, cs: [null, C.mint] }); F.say('c3.second-0.2', 999, ['2013: נשארו שניים', 'ציר אחד בלי שמירה'], { y: 440, s: 72, cs: [null, C.coral] }); } },
      { a: 'c3.light-0.9', fi: 0.8, draw: function () {
        var k = F.io('c3.equal-2.2', null, 2.6), roll = 34 * (1 - k) + 1.4 * Math.sin(F.t * 1.3) * k; F.space(); F.sat({ stars: 0.5, sat: null, items: S.move(P.kepler(), [0, 0, 0], S.turn([1, 0, 0], roll)), cam: { yaw: 18, pitch: 12, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.2, 0.05] }, sun: [0.25, 0, -1], amb: 0.24, over: function (c, cam) {
          c.save(); c.globalAlpha *= F.io('c3.light-0.4', null, 0.6); for (var j = -2; j <= 2; j++) S.arrow(c, cam, [0.6, j * 0.5, -2.3], [0.6, j * 0.5, -1.5 + 0.1 * Math.sin(F.t * 3 + j)], '#ffd27a', 2.4);
          [1, -1].forEach(function (s) { var th = 45 * s + roll, L = Math.max(0.08, Math.cos(th * D)), n = [0, Math.sin(th * D), -Math.cos(th * D)]; S.arrow(c, cam, S.add([0.9, 0, 0], S.scale(n, 1.05 + 1.15 * L * L)), S.add([0.9, 0, 0], S.scale(n, 1.02)), k > 0.9 ? C.mint : C.coral, 5); }); c.restore(); } });
        F.say('c3.light-0.1', 'c3.equal-0.4', ['אור השמש', 'במקום גלגל'], { y: 440, s: 84, cs: [C.sun] }); F.say('c3.equal', 999, ['לוחץ על שני הצדדים', 'באותה מידה'], { y: 440, s: 72, cs: [null, C.mint] });
      } },
      { a: 'c3.years-0.6', fi: 1.0, open: [560, 480, 200], draw: function () { F.photo('film/kepler.jpg', { z: [1.12, 1.02], x: [0.25, 0.4], y: 0.4, flat: true }); F.shade('r', 0.6); F.say('c3.years-0.2', 999, ['עבד עוד יותר', 'מארבע שנים'], { y: 450, s: 88, cs: [null, C.mint] }); } },

      /* ---- part 4: the shake ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); rice(F.io('d1.pull-0.4', null, 0.7)); if (F.spot.grain) { var rg = F.io('d1.rice-0.1', null, 0.5); X.save(); X.globalAlpha *= rg; X.strokeStyle = C.sun; X.lineWidth = 6; X.beginPath(); X.arc(F.spot.grain[0], F.spot.grain[1], 58, 0, 7); X.stroke(); X.restore(); F.tag('d1.rice', 'd1.pull-0.5', 'חצי גרגר אורז', F.spot.grain, [1230, 470], { s: 60, c: C.sun, a: 'left' }); } F.say('d1.pull-0.1', 999, ['בכל סיבוב', 'משיכה קטנה'], { y: 440, s: 84, cs: [null, C.coral] }); } },
      { a: 'd1.swing-0.7', fi: 0.8, draw: function () { F.space(); swinging(); F.say('d1.swing-0.3', 'd2.match-0.5', ['לכל חלק', 'יש קצב משלו'], { y: 440, s: 84 }); F.say('d2.match-0.1', 'd2.res-0.4', ['כל דחיפה', 'מצטרפת לקודמת'], { y: 440, s: 80, cs: [null, C.coral] }); F.term('d2.res', 999, 'תהודה', ['דחיפות קטנות, בדיוק בקצב', 'הנכון, יוצרות תנודה גדולה.'], { y: 420, s: 112, ss: 42 }); } },
      { a: 'd2.smear-3.0', fi: 0.8, draw: function () { F.space(); F.sim('t4-jitter', { box: [200, 165, 1440, 810], st: [['d2.smear-3.0', { w: 1400 }], ['d2.smear-0.2', { w: 3720 }], ['d2.skip-1.0', { w: 3720 }], ['d2.skip+0.8', { w: 5400 }]] }); F.rule('d2.end+0.5', 999, ['הרעד החזק ביותר מגיע במהירות אחת מסוימת,', 'לא במהירות הגבוהה ביותר.'], { s: 76, cs: [C.sun] }); } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t, lit = 0; ['one', 'two', 'three', 'four'].forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['מאיצים, מאטים,', 'וחוזרים להתחלה'], ['דחיפות קטנות', 'ממלאות אותם'], ['אחד מתקלקל,', 'השאר ממשיכים'], ['מהירות אחת', 'מנערת הכול']] }, parts); } },
      { a: 'r2-0.4', fi: 0.8, draw: function () { F.space(); fields([['r2-0.4', { q: 0.1, u: 0 }], ['r2.sim', { u: 0 }], ['r2.sim+4.5', { u: 1, ease: 'lin' }], ['r2.sim+5.5', { u: 1 }]]); F.title('r2.turn-0.3', 'r2.guess-0.5', '', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.guess-0.2', 999, ['מנועים חזקים פי 2:', 'כמה זמן זה יימשך?'], { y: 440, s: 72, cs: [null, C.sun] }); } }
    ];
  }
});
