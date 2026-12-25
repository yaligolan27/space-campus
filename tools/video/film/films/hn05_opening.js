/* Chapter 5, the opening: what the chapter is about, why the temperature matters, why it is hard in space, the one picture that answers it (a bath: the water is
   heat, its height is the temperature, the tap is all that comes in and the hole is the only way out), where each topic stands in that picture, and only then a
   real case, Skylab. Voice alone: no music and no effects under words. */
FILM({
  name: 'למה קשה לשמור על הטמפרטורה בחלל',
  about: 'פתיחת פרק 5: למה הטמפרטורה חשובה, למה קשה לשמור עליה בחלל, והתמונה שכל נושאי הפרק הם חלק ממנה: אמבטיה',
  sources: ['NASA SP-400: Skylab, Our First Space Station', 'NASA SP-4208: Living and Working in Space', 'NASA KSC, Skylab (ksc_042308_skylab1)', 'https://science.nasa.gov/moon/temperatures-on-the-moon/'],
  clips: {
    shield: { url: 'https://images-assets.nasa.gov/video/ksc_042308_skylab1/ksc_042308_skylab1~orig.mp4', a: 121.9, d: 3.6, vf: 'crop=580:436:110:8', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['w1-0.4', 'פרק 5 · בקרת טמפרטורה בחלל', 'למה הטמפרטורה חשובה'], ['h1-0.4', 'פרק 5 · בקרת טמפרטורה בחלל', 'למה זה קשה בחלל'], ['h4-0.4', '', ''], ['b1-0.4', 'פרק 5 · בקרת טמפרטורה בחלל', 'התשובה בתמונה אחת'],
    ['t1-0.3', 'פרק 5 · בקרת טמפרטורה בחלל', 'מה נלמד בכל נושא'], ['e1-0.4', 'פרק 5 · בקרת טמפרטורה בחלל', 'דוגמה: תחנת החלל Skylab'], ['f1.first-0.5', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['o1', 'In the last four chapters we put a satellite |orbit| into orbit, and gave it an |engine| engine, |power| electricity, and a |turn| way to face the right direction. |still| And still, it can stop working, for a very simple reason: it gets |hot| too hot, or |cold| too cold.',
      'בארבעת הפרקים הקודמים שמנו{samnu} לוויין |orbit| במסלול, ונתנו לו |engine| מנוע, |power| חשמל, |turn| ודרך לפנות{lifnot} לכיוון הנכון. |still| ועדיין, הוא יכול להפסיק לעבוד מסיבה פשוטה מאוד: |hot| הוא מתחמם מדי, |cold| או מתקרר מדי.', 1.3],
    ['o2', "This is |title| chapter five: temperature control in space. We will see |from| where a satellite's heat comes from, |out| how the heat leaves, and |set| how engineers decide what its temperature will be.",
      'זה |title| פרק חמש: בקרת טמפרטורה בחלל. נבין |from| מאיפה מגיע החום אל הלוויין, |out| איך הוא יוצא ממנו, |set| ואיך קובעים מה תהיה הטמפרטורה של הלוויין.', 1.5],
    ['w1', 'Why does the temperature matter? Every part of the satellite works well only inside a certain |range| range. The |battery| battery is the most sensitive: it has to stay between ten and thirty degrees, as if it were sitting in a room. When it is |chill| too cold, it is hard to charge. When it is |warm| too hot, it ages quickly. And the |fuel| fuel in the tank freezes at two degrees.',
      'למה הטמפרטורה חשובה? כי כל חלק בלוויין עובד טוב |range| רק בטווח טמפרטורות מסוים. |battery| הסוללה היא הרגישה מכולם. היא צריכה להישאר בין עשר לשלושים מעלות, כאילו היא נמצאת בחדר. |chill| כשקר לה מדי, קשה לטעון אותה. |warm| כשחם לה מדי, היא מזדקנת מהר. |fuel| והדלק שבמכל קופא כבר בשתי מעלות.', 1.4, 'למה הטמפרטורה חשובה? כי כל חלק בלוויין עובד טוב רק בטווח טמפרטורות מסוים. הסוללה היא הרגישה מכולם. היא צריכה להישאר בין 10 ל-30 מעלות, כאילו היא נמצאת בחדר. כשקר לה מדי, קשה לטעון אותה. כשחם לה מדי, היא מזדקנת מהר. והדלק שבמכל קופא כבר ב-2 מעלות.'],
    ['h1', 'On the ground, this almost never troubles us, because the |air| air helps. When something gets hot, the air around it |carry| carries the heat away. And on a cold night, the air |keep| keeps some of the heat around us. In space there is |none| no air to cool the side that faces the |sun| Sun, and no air to warm the side in the |shade| shade.',
      'על הקרקע זה כמעט לא מטריד אותנו, |air| כי האוויר עוזר. כשמשהו מתחמם, |carry| האוויר שסביבו לוקח ממנו את החום. ובלילה קר, |keep| האוויר שומר לנו על חלק מהחום. בחלל |none| אין אוויר שיקרר את הצד |sun| שפונה אל השמש, ואין אוויר שיחמם את הצד |shade| שבצל.', 1.3],
    ['h2', 'Look at the |moon| Moon. It is about as far from the Sun as we are, but it has no air. At |noon| noon its ground reaches a hundred and twenty degrees, and at |night| night it drops to minus a hundred and thirty.',
      'תראו מה קורה |moon| על הירח. הוא רחוק מהשמש בערך כמונו, אבל אין לו אוויר. |noon| בצהריים הקרקע שלו מגיעה למאה ועשרים מעלות, |night| ובלילה היא יורדת למינוס מאה ושלושים.', 1.4, 'תראו מה קורה על הירח. הוא רחוק מהשמש בערך כמונו, אבל אין לו אוויר. בצהריים הקרקע שלו מגיעה ל-120 מעלות, ובלילה היא יורדת למינוס 130.'],
    ['h3', 'Our satellite also goes from day to night, and |fast| much faster: |day| sixty-three minutes in the Sun, and then |dark| thirty-five minutes in the shadow of the Earth. Almost |times| fifteen times a day.',
      'גם הלוויין שלנו עובר מיום ללילה, |fast| והרבה יותר מהר. |day| שישים ושלוש דקות הוא בשמש, ואז |dark| שלושים וחמש דקות בצל של כדור הארץ. וככה |times| כמעט חמש עשרה פעמים ביום.', 1.4, 'גם הלוויין שלנו עובר מיום ללילה, והרבה יותר מהר. 63 דקות הוא בשמש, ואז 35 דקות בצל של כדור הארץ. וככה כמעט 15 פעמים ביום.'],
    ['h4', 'So the chapter has two questions. |q1| How does heat get in and out, when there is no air? |q2| And how do you keep a satellite at exactly the temperature you want?',
      'אלה שתי השאלות של הפרק. |q1| איך חום נכנס ויוצא, כשאין אוויר? |q2| ואיך גורמים ללוויין להישאר בדיוק בטמפרטורה שאנחנו רוצים?', 1.9],
    ['b1', 'One picture answers both: |bath| a bath. The |tap| tap is open, so water comes in. There is a |hole| hole at the bottom, so water also goes out. The higher the water, the harder it presses down, and the |faster| faster it goes out. So the water |rises| rises, until exactly as much goes out as comes in. And there it |stops| stops, by itself.',
      'אפשר לענות על שתיהן בעזרת תמונה אחת: |bath| אמבטיה. |tap| הברז פתוח, ולכן נכנסים מים. |hole| בתחתית יש חור, ולכן גם יוצאים מים. ככל שהמים גבוהים יותר, הם לוחצים חזק יותר, |faster| ויוצאים מהר יותר. לכן המים |rises| עולים, עד שיוצא בדיוק מה שנכנס. |stops| ושם הם נעצרים, לבד.', 1.8],
    ['b2', 'A satellite works in the same way. The water is its |heat| heat, and the height of the water is its |temp| temperature. The |in| tap is everything that warms it: the |sun| Sun, the |earth| Earth, and its own |inside| electronics. And the |only| hole is the only way out. Every warm thing sends out |light| light that our eyes can not see, and that light carries heat away. The hotter the satellite, the |more| more heat goes out.',
      'לוויין עובד באותה צורה. המים הם |heat| החום שלו, וגובה המים הוא |temp| הטמפרטורה. |in| הברז הוא כל מה שמחמם אותו: |sun| השמש, |earth| כדור הארץ, |inside| והמכשירים שבתוכו. |only| והחור הוא הדרך היחידה החוצה. כל דבר חם שולח |light| אור שהעין לא רואה, והאור הזה לוקח איתו חום. ככל שהלוויין חם יותר, |more| יוצא ממנו יותר חום.', 1.5],
    ['b3', 'So nobody sets the temperature of a satellite |direct| directly. We choose how much heat |comes| comes in, and how easily it |goes| goes out. The temperature settles by itself.',
      'לכן אי אפשר לקבוע |direct| את הטמפרטורה של לוויין ישירות. אפשר לבחור |comes| כמה חום ייכנס, |goes| וכמה קל יהיה לו לצאת. הטמפרטורה כבר תיקבע לבד.', 4.1],
    ['t1', 'Every topic in this chapter is |part| a part of this bath. |n1| First, how heat moves without air, and how to hold it back. |n2| Second, everything that comes out of the tap. |n3| Third, how much goes out, and where the water stops. |n4| Fourth, how the color of a wall changes both what comes in and what goes out. |n5| Fifth, we put it all together, for our own satellite. |n6| And sixth, tools for harder missions, and a room without air, where everything is tested.',
      'כל נושא בפרק הוא |part| חלק{xelek} מהאמבטיה הזאת. |n1| בנושא הראשון נבין איך חום זז בלי אוויר, ואיך עוצרים אותו. |n2| בשני{basheni} נספור את כל מה שנכנס מהברז. |n3| בשלישי נראה{nir\'e} כמה יוצא, ואיפה המים נעצרים. |n4| ברביעי נגלה איך הצבע של הדופן משנה גם את מה שנכנס וגם את מה שיוצא. |n5| בחמישי נחבר הכול, ללוויין שלנו. |n6| ובשישי נקבל כלים למשימות קשות יותר, ונכיר חדר בלי אוויר, שבו בודקים הכול.', 1.4],
    ['e1', 'Here is what happens when something |upset| changes this balance. In |year| nineteen seventy-three, the United States launched its first space station, |name| Skylab. One minute after launch, the rushing air |tore| tore off the thin shield around it. |bare| Under the shield there was a golden wall. Gold |keep| lets almost no heat out, as if the |hole| hole of the bath had become smaller. So the water rose, and the temperature inside reached |deg| fifty-four degrees.',
      'הנה מה שקורה כשמשהו |upset| משנה את המאזן הזה. בשנת |year| אלף תשע מאות שבעים ושלוש שיגרה ארצות הברית את תחנת החלל הראשונה שלה, |name| סקיילאב. דקה אחרי השיגור{hashigur} |tore| תלש זרם האוויר את המגן הדק שעטף אותה. |bare| מתחת למגן הייתה דופן זהובה. זהב |keep| כמעט לא נותן לחום לצאת, |hole| כאילו הקטינו את החור שבאמבטיה. לכן המים עלו, והטמפרטורה בפנים הגיעה |deg| לחמישים וארבע מעלות.', 1.5, 'הנה מה שקורה כשמשהו משנה את המאזן הזה. בשנת 1973 שיגרה ארצות הברית את תחנת החלל הראשונה שלה, Skylab. דקה אחרי השיגור תלש זרם האוויר את המגן הדק שעטף אותה. מתחת למגן הייתה דופן זהובה. זהב כמעט לא נותן לחום לצאת, כאילו הקטינו את החור שבאמבטיה. לכן המים עלו, והטמפרטורה בפנים הגיעה ל-54 מעלות.'],
    ['e2', 'The engineers did not send up an air conditioner. In ten days they |sew| sewed a sunshade out of thin cloth, and the astronauts |open| opened it above the golden wall. The cloth did not |cold| cool anything. It only |tap| closed the tap a little, because less sunlight reached the wall. The rest happened by itself, and within a |days| few days it was pleasant inside.',
      'המהנדסים לא שלחו לשם מזגן. תוך עשרה ימים הם |sew| תפרו שמשייה מבד דק, והאסטרונאוטים |open| פרשו אותה מעל הדופן הזהובה. הבד לא |cold| קירר שום דבר. הוא רק |tap| סגר קצת את הברז, כי פחות אור שמש הגיע אל הדופן. כל השאר קרה לבד: יצא יותר חום ממה שנכנס, ותוך |days| כמה ימים היה בתחנה נעים.', 1.6, 'המהנדסים לא שלחו לשם מזגן. תוך 10 ימים הם תפרו שמשייה מבד דק, והאסטרונאוטים פרשו אותה מעל הדופן הזהובה. הבד לא קירר שום דבר. הוא רק סגר קצת את הברז, כי פחות אור שמש הגיע אל הדופן. כל השאר קרה לבד: יצא יותר חום ממה שנכנס, ותוך כמה ימים היה בתחנה נעים.'],
    ['f1', 'At the end of the chapter |back| we will come back to Skylab, and you will be able to explain why a thin |cloth| piece of cloth was enough. And now, |first| to the first topic. Space is cold. So why does a computer |why| that works there get hotter than it does in a room?',
      'בסוף הפרק |back| נחזור אל סקיילאב, ותוכלו להסביר בעצמכם למה |cloth| חתיכת בד דקה הספיקה. ועכשיו |first| לנושא הראשון. כולם יודעים שבחלל קר. אז למה |why| מחשב שעובד שם מתחמם יותר מאשר בחדר?', 1.2, 'בסוף הפרק נחזור אל Skylab, ותוכלו להסביר בעצמכם למה חתיכת בד דקה הספיקה. ועכשיו לנושא הראשון. כולם יודעים שבחלל קר. אז למה מחשב שעובד שם מתחמם יותר מאשר בחדר?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, H = window.Heat, X = F.x, D = Math.PI / 180;
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    /* a picture that fills a round window */
    function cover(name, x, y, r, z, ax, ay) { var im = F.img(name); if (!im) return; var k = 2 * r / Math.min(im.naturalWidth, im.naturalHeight) * (z || 1.04), w = im.naturalWidth * k, h = im.naturalHeight * k; X.imageSmoothingQuality = 'high'; X.drawImage(im, x - r - (w - 2 * r) * (ax == null ? 0.5 : ax), y - r - (h - 2 * r) * (ay == null ? 0.5 : ay), w, h); }

    /* ---- the bath, in any place and size, and where its parts are on the screen ---- */
    function bath(x, y, k, u, hole, tap) { X.save(); X.translate(x, y); X.scale(k, k); var l = P.bath(F, u, hole, tap); X.restore(); return { k: k, tap: [x + 366 * k, y + 196 * k], pipe: [x + 112 * k, y + 150 * k], hole: [x + 800 * k, y + 742 * k], top: y + 330 * k, low: y + 742 * k, lev: y + l * k, left: x + 230 * k, right: x + 1010 * k, mid: x + 620 * k }; }
    /* the height of the water at the moment t: what the tap brings less what the hole lets out, step by step from the moment a. 1 = as high as one tap can hold with one hole */
    function water(t, a, u, tap, hole, q) { for (var s = a; s < t; s += 1 / 15) u = Math.max(0, u + (tap(s) - hole(s) * Math.sqrt(u)) * (typeof q === 'function' ? q(s) : q) / 15); return u; }
    function keys(l) { return function (t) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), t).v; }; }
    function ring(p, r, al, c) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = 7; X.strokeStyle = c || C.sun; X.stroke(); X.restore(); }
    /* waves of light that carry the heat out of the hole */
    function waves(b, al, v) { if (al <= 0) return; X.save(); X.globalAlpha *= al; [-1, 0, 1].forEach(function (i) { H.ray(X, b.hole[0] + i * 26, b.hole[1] + 26, b.hole[0] + i * 104, b.hole[1] + 150 - Math.abs(i) * 14, H.col(v), 7, F.t * 1.6, { amp: 11, len: 44 }); }); X.restore(); }

    /* our satellite, painted by its temperature */
    function sat(T, cam, more, o) { F.sat(Object.assign({ sat: null, stars: 0, items: H.sat(T, Object.assign({ wing: 20 }, o)), cam: Object.assign({ yaw: 40, pitch: 18, dist: 13, fov: 32, at: [0, 0, 0] }, cam), sun: [0.4, 0.5, -0.8], shine: 0.35, amb: 0.42 }, more)); }
    function all(v) { return { body: v, rad: v, wing: v, foil: v }; }

    /* the bath of the explanation: the tap and the hole of every moment, and the water that follows from them */
    var TAP = keys([['b1', 0], ['b1.tap-0.3', 0], ['b1.tap+0.3', 1], ['b2.more-1.2', 1], ['b2.more-0.4', 1.2], ['b2.end+0.2', 1.2], ['b3', 1], ['b3.comes-0.3', 1], ['b3.comes+0.7', 0.8]]), HOLE = keys([['b1', 0.9], ['b3.goes-0.3', 0.9], ['b3.goes+0.7', 1.18]]);
    function level(t) { var u = water(t, F.at('b1.tap-0.3'), 0, TAP, function (s) { return HOLE(s) / 0.9; }, function (s) { return s < F.at('b1.rises') ? 0.2 : 0.75; }); return u; }
    function warm(u) { return 21 + 62 * (u - 1); }

    /* the bath of Skylab: first a wide hole, then gold that lets almost nothing out, then a cloth that closes the tap a little */
    var STAP = keys([['e1', 1.25], ['e2.tap-0.2', 1.25], ['e2.tap+1', 0.74]]), SHOLE = keys([['e1', 2], ['e1.hole-0.4', 2], ['e1.hole+0.8', 1.04]]);
    function sky(x, y, k) {
      var u = water(F.t, F.at('e1.bare-1'), 0.39, STAP, SHOLE, 0.9), b = bath(x, y, k, u, SHOLE(F.t), STAP(F.t)); ring(b.hole, 62, F.io('e1.hole-0.3', 'e1.deg-0.4', 0.4, 0.5)); ring([b.tap[0], b.tap[1] + 6], 62, F.io('e2.tap-0.3', 'e2.tap+3.2', 0.4, 0.5));
      F.text('54°', b.mid, (b.lev + b.low) / 2 + 40, { s: 118, w: 800, a: 'center', al: F.io('e1.deg-0.3', 'e2.tap+0.4', 0.5, 0.5) }); F.text('נעים', b.mid, (b.lev + b.low) / 2 + 30, { s: 84, w: 800, a: 'center', al: F.io('e2.days-0.2', null, 0.5) }); return b;
    }

    var LIST = [['1', 'איך חום זז בלי אוויר', 't1.n1'], ['2', 'מאיפה בא החום', 't1.n2'], ['3', 'גוף שחור, והטמפרטורה שבה הוא נעצר', 't1.n3'], ['4', 'צבע שמקרר', 't1.n4'], ['5', 'מאזן החום של הלוויין שלנו', 't1.n5'], ['6', 'ארגז הכלים, והמבחן', 't1.n6']];

    return [
      /* ---- where we are in the course ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.space(); F.windows([F.io(0.4, null, 0.7), F.io('o1.engine-0.4', null, 0.7), F.io('o1.power-0.4', null, 0.7), F.io('o1.turn-0.4', null, 0.7), F.io('o1.still-0.2', null, 0.7)], { wait: 0, y: 470, names: [['מסלול'], ['מנוע'], ['חשמל'], ['כיוון'], ['טמפרטורה']], lit: F.t > F.at('o1.still-0.2') ? 4 : null },
          function (i, x, y, r) { cover('chapters/hn0' + (i + 1), x, y, r); });
      } },
      { a: 'o1.still+1.3', fi: 0.9, open: [260, 470, 134], draw: function () {
        var u = F.t - F.at('o1.still'), v = F.key([['o1.still', { v: 21 }], ['o1.hot-0.5', { v: 21 }], ['o1.hot+0.9', { v: 82 }], ['o1.cold-0.2', { v: 82 }], ['o1.cold+1', { v: -48 }]]).v; F.space();
        sat(all(v), { yaw: 40 + u * 0.8, dist: 10.4, shift: [-0.17, -0.03] }, { stars: 0.8 }); F.say('o1.hot-0.3', 999, ['חם מדי'], { y: 450, s: 128, c: H.col(82) }); F.say('o1.cold-0.1', 999, ['קר מדי'], { y: 620, s: 128, c: H.col(-48) });
      } },
      { a: 'o2-0.4', fi: 1, draw: function () {
        F.photo('chapters/hn05', { z: [1.04, 1.12], x: 0.6, dim: 0.3, shade: 'r', deep: 0.86 }); F.title('o2-0.1', 999, 'פרק 5', ['בקרת טמפרטורה', 'בחלל'], { y: 330, s: 118 });
        F.say('o2.from-0.2', 999, ['מאיפה מגיע החום אל הלוויין,'], { y: 640, s: 56, w: 500 }); F.say('o2.out-0.2', 999, ['איך הוא יוצא ממנו,'], { y: 720, s: 56, w: 500 }); F.say('o2.set-0.2', 999, ['ואיך קובעים את הטמפרטורה'], { y: 800, s: 56, w: 600, c: C.sun });
      } },
      /* ---- why it matters ---- */
      { a: 'w1-0.5', fi: 1, draw: function () {
        var u = F.t - F.at('w1'), v = F.key([['w1', { v: 21 }], ['w1.chill-0.6', { v: 21 }], ['w1.chill+0.8', { v: -14 }], ['w1.warm-0.5', { v: -14 }], ['w1.warm+0.9', { v: 52 }], ['w1.fuel-0.4', { v: 52 }], ['w1.fuel+1.2', { v: 2 }]]).v, tank = F.go('w1.fuel-0.4', 'w1.fuel+0.6'), T = { body: null, battery: v, tank: tank > 0.5 ? v : null }; F.space();
        F.sat({ stars: 0.8, sat: null, items: H.sat(T, { open: 1, wing: 0 }), cam: { yaw: 32 + u * 0.7, pitch: 20, dist: 8.2, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.02] }, sun: [0.4, 0.5, -0.8], shine: 0.7, amb: 0.34, marks: { bat: S.PLACE.battery, tank: S.PLACE.tank } });
        if (F.spot.bat) F.tag('w1.battery-0.2', 'w1.fuel-0.4', 'הסוללה', F.spot.bat, [250, 330], { c: C.mint, s: 56, a: 'center' }); if (F.spot.tank) F.tag('w1.fuel-0.2', 999, 'מכל הדלק', F.spot.tank, [250, 330], { c: C.ice, s: 56, a: 'center' });
        F.say('w1+1.5', 'w1.battery-0.2', ['כל חלק עובד טוב', 'רק בטווח מסוים'], { y: 480, s: 76 });
        P.thermo(F, 1330, 300, 470, v, { lo: -30, hi: 70, ok: tank < 0.5 ? [10, 30] : null, al: F.io('w1.battery+0.6', null, 0.7), s: 0 });
        F.say('w1.battery+1.4', 'w1.chill-0.4', ['10° עד 30°', 'כמו בחדר'], { y: 500, s: 74, cs: [C.mint] }); F.say('w1.chill-0.1', 'w1.warm-0.3', ['קר מדי:', 'קשה לטעון'], { y: 500, s: 74, cs: [H.col(-14)] }); F.say('w1.warm', 'w1.fuel-0.4', ['חם מדי:', 'מזדקנת מהר'], { y: 500, s: 74, cs: [H.col(60)] }); F.say('w1.fuel', 999, ['הדלק קופא', 'ב-2 מעלות'], { y: 500, s: 74, cs: [C.ice] });
      } },
      /* ---- why it is hard ---- */
      { a: 'h1-0.5', fi: 1, draw: function () {
        F.space(); F.sim('t1-box', { st: { at: 'room' }, crop: [12, 4, 244, 268], box: [230, 165, 746, 819] }); F.say('h1.air-0.2', 'h1.carry-0.2', ['האוויר עוזר'], { y: 480, s: 92 }); F.say('h1.carry', 999, ['האוויר לוקח', 'את החום'], { y: 480, s: 92, cs: [null, C.sun] });
      } },
      { a: 'h1.keep-0.9', fi: 0.9, draw: function () { F.photo('ch5/sunset', { z: [1.02, 1.12], x: 0.4, y: 0.7, dim: 0.2, shade: 'r', deep: 0.7 }); F.say('h1.keep-0.2', 999, ['האוויר שומר', 'על חלק מהחום'], { y: 400, s: 88, cs: [null, C.sun] }); } },
      { a: 'h1.none-0.7', fi: 0.9, draw: function () {
        var u = F.t - F.at('h1.none'), yaw = 38 + u * 0.5, hot = F.io('h1.sun-0.2', null, 0.6), cold = F.io('h1.shade-0.2', null, 0.6), i; F.space();
        F.sat({ stars: 0.9, sat: { wing: 0 }, cam: { yaw: yaw, pitch: 14, dist: 9, fov: 32, at: [0, 0, 0], shift: [0, 0.03] }, sun: [Math.sin(yaw * D), -Math.cos(yaw * D), -0.16], shine: 0.5, amb: 0.05 });
        F.text('בחלל אין אוויר', 960, 300, { s: 66, w: 700, a: 'center', al: F.io('h1.none-0.3', null, 0.6) }); for (i = 0; i < 4; i++) F.arrow([1440, 450 + i * 85], [1330, 450 + i * 85], C.sun, 6, { al: hot });
        F.text('חם', 1680, 580, { s: 150, w: 800, a: 'center', c: H.col(91), al: hot }); F.text('הצד שמול השמש', 1680, 660, { s: 46, w: 600, a: 'center', c: C.ink, al: hot }); F.text('קר', 300, 580, { s: 150, w: 800, a: 'center', c: H.col(-59), al: cold }); F.text('הצד שבצל', 300, 660, { s: 46, w: 600, a: 'center', c: C.ink, al: cold });
      } },
      { a: 'h2-0.4', fi: 0.9, draw: function () {
        /* the Moon, half in the Sun and half in the night */
        var im = F.img('film/moon-disc.jpg'), R = 306, x = 960, y = 580, k = 1 + 0.02 * F.lin('h2', 'h3'), i, noon = F.io('h2.noon-0.2', null, 0.6), night = F.io('h2.night-0.2', null, 0.6), g; F.space();
        if (im) { X.save(); X.beginPath(); X.arc(x, y, R, 0, 7); X.clip(); X.drawImage(im, x - R * 1.03 * k, y - R * 1.03 * k, 2.06 * R * k, 2.06 * R * k); g = X.createLinearGradient(x - R * 0.12, 0, x + R * 0.12, 0); g.addColorStop(0, 'rgba(2,4,12,.93)'); g.addColorStop(1, 'rgba(2,4,12,0)'); X.fillStyle = g; X.fillRect(x - R, y - R, 2 * R, 2 * R); X.restore(); }
        X.save(); X.beginPath(); X.arc(x, y, R, 0, 7); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.22)'; X.stroke(); X.restore(); for (i = 0; i < 4; i++) F.arrow([1420, 452 + i * 85], [1310, 452 + i * 85], C.sun, 6, { al: F.io('h2.moon', null, 0.7) });
        F.text('הירח', 1640, 560, { s: 110, w: 800, a: 'center', al: F.io('h2.moon-0.1', 'h2.noon-0.3', 0.5, 0.3) }); F.text('בלי אוויר', 1640, 640, { s: 56, w: 600, a: 'center', c: C.ink, al: F.io('h2.moon+1.6', 'h2.noon-0.3', 0.5, 0.3) });
        F.text(deg(120), 1650, 590, { s: 150, w: 800, a: 'center', c: H.col(91), al: noon }); F.text('בצהריים', 1640, 670, { s: 54, w: 600, a: 'center', c: C.ink, al: noon }); F.text(deg(-130), 330, 590, { s: 150, w: 800, a: 'center', c: H.col(-59), al: night }); F.text('בלילה', 330, 670, { s: 54, w: 600, a: 'center', c: C.ink, al: night });
      } },
      { a: 'h3-0.4', fi: 0.9, draw: function () {
        /* once around, seen from the side, the Sun above: the light part is as long as its words, and so is the dark one */
        var e = 116, p = F.key([['h3-0.4', { p: -96 }], ['h3.day-0.2', { p: -60 }], ['h3.dark-0.3', { p: e }], ['h3.times-0.3', { p: 360 - e }], ['h3.end+1.6', { p: 640 }]], F.t).p, lit = H.sunAt(p).lit, i;
        F.space(); X.save(); X.scale(2.5, 2.5); H.orbit(X, { x: 20, y: 86, w: 400, h: 310 }, p, { k: 0.15, sun: 0, fov: 18.6, lon: 60 + F.t * 1.5 }, { text: C.w, muted: C.dim }); X.restore(); for (i = -2; i <= 2; i++) F.arrow([550 + i * 125, 196], [550 + i * 125, 262], C.sun, 6, { al: lit ? 1 : 0.7 });
        F.say('h3.fast-2.4', 'h3.day-0.3', ['הלוויין שלנו:', 'מיום ללילה, מהר'], { y: 460, s: 80, cs: [null, C.ink] });
        F.say('h3.day-0.1', 999, ['63 דקות בשמש'], { y: 440, s: 84, c: C.sun }); F.say('h3.dark-0.1', 999, ['35 דקות בצל'], { y: 570, s: 84, c: C.ice }); F.say('h3.times-0.1', 999, ['כמעט 15 פעמים ביום'], { y: 720, s: 66, w: 600 });
      } },
      { a: 'h4-0.4', fi: 0.9, draw: function () {
        F.photo('ch5/sun-star', { z: [1.3, 1.38], x: 1, dim: 0.44, shade: 'r', deep: 0.75 }); F.text('שתי השאלות של הפרק', 1790, 250, { s: 52, w: 600, c: C.sun, al: F.io('h4', null, 0.6) });
        [['h4.q1', '1', 'איך חום נכנס ויוצא,', 'כשאין אוויר?'], ['h4.q2', '2', 'איך נשארים בטמפרטורה', 'שאנחנו רוצים?']].forEach(function (g, i) { var p = F.io(g[0] + '-0.15', null, 0.7), y = 440 + i * 280; F.text(g[1], 1790, y + 36, { s: 150, w: 800, c: C.sun, al: p }); F.text(g[2], 1650, y - 14, { s: 84, w: 800, al: p }); F.text(g[3], 1650, y + 86, { s: 84, w: 800, al: p }); });
      } },
      /* ---- the bath ---- */
      { a: 'b1-0.5', fi: 1, draw: function () {
        var m = F.go('b2-0.5', 'b2.heat-0.2'), u = level(F.t), v = warm(u), q = F.io('b2.heat-0.4', null, 0.7), b; F.space(); X.save(); X.globalAlpha *= F.io('b1.bath-0.6', null, 0.7); b = bath(F.lerp(130, 262, m), F.lerp(120, 166, m), F.lerp(0.9, 0.84, m), u, HOLE(F.t), TAP(F.t)); X.restore();
        /* the bath by itself */
        F.say('b1', 'b1.bath-0.3', ['תמונה אחת'], { y: 480, s: 92 }); F.say('b1.tap-0.1', 'b1.faster-0.4', ['מים נכנסים'], { y: 400, s: 80, c: C.ice }); F.say('b1.hole-0.1', 'b1.faster-0.4', ['ומים יוצאים'], { y: 520, s: 80, c: C.ice }); F.say('b1.faster-0.1', 'b1.stops-0.3', ['המים גבוהים יותר?', 'יוצא יותר'], { y: 440, s: 74, cs: [null, C.ice] }); F.say('b1.stops', 'b2-0.3', ['יוצא בדיוק', 'מה שנכנס'], { y: 440, s: 92, cs: [null, C.mint] });
        ring([b.tap[0], b.tap[1] + 4], 84, F.io('b1.tap-0.2', 'b1.hole-0.3', 0.4, 0.4)); ring(b.hole, 76, F.io('b1.hole-0.2', 'b1.faster-0.2', 0.4, 0.4));
        /* and what it stands for */
        if (q > 0) {
          var my = Math.min(b.low - 34, (b.lev + b.low) / 2 + 24); F.text('חום', b.left + 170, my, { s: 68, w: 800, a: 'center', al: q }); var a = F.io('b2.temp-0.3', null, 0.6), xx = b.right - 70; F.arrow([xx, b.low - 22], [xx, b.lev + 8], C.w, 7, { al: a }); F.text('טמפרטורה', xx - 28, my, { s: 54, w: 700, a: 'right', al: a });
          sat(all(v), { yaw: 40 + (F.t - F.at('b2')) * 0.5, dist: 14, shift: [0.3, -0.08] }); F.text(deg(v), 1536, 790, { s: 116, w: 800, a: 'center', c: H.col(v), al: a }); F.text('הלוויין שלנו', 1536, 262, { s: 46, w: 600, a: 'center', c: C.ink, al: q });
          [['b2.sun', 'השמש'], ['b2.earth', 'כדור הארץ'], ['b2.inside', 'המכשירים']].forEach(function (g, i) {
            var p = F.io(g[0] + '-0.3', null, 0.6), y = 268 + i * 214, c = [140, y, 78], at = [(c[0] - 960) / 1920, (c[1] - 540) / 1080]; if (p <= 0) return; X.save(); X.globalAlpha *= p; F.arrow([c[0] + c[2] + 8, y + (b.pipe[1] - y) * 0.16], [b.pipe[0] - 6, b.pipe[1] + i * 6], C.sun, 5);
            F.window(c, function () { X.fillStyle = '#0a1430'; X.fillRect(c[0] - 90, c[1] - 90, 180, 180); if (!i) return cover('film/prominence.jpg', c[0], c[1], c[2], 1.2, 0.5, 0.4);
              F.sat(i < 2 ? { stars: 0, sat: null, items: [S.earthBall([0, 0, 0], 1, S.mul(S.turn([1, 0, 0], 160), S.turn([0, 0, 1], 60 + F.t)))], cam: { yaw: 90, pitch: 0, dist: 30, fov: 32, at: [0, 0, 0], shift: at }, sun: [0.7, 0.2, -0.5], amb: 0.1 } : { stars: 0, sat: null, items: H.sat({ tx: 60, computer: 55, battery: 24 }, { open: 1, wing: 0 }), cam: { yaw: 32, pitch: 18, dist: 24, fov: 32, at: [0, 0, 0], shift: at }, sun: [0.4, 0.5, -0.8], amb: 0.4 }); }, { c: C.sun });
            F.text(g[1], c[0], y + 122, { s: 38, w: 600, a: 'center' }); X.restore();
          });
          ring([b.tap[0], b.tap[1] + 4], 80, F.io('b2.in-0.2', 'b2.sun-0.1', 0.4, 0.4)); ring(b.hole, 72, F.io('b2.only-0.2', 'b2.light-0.2', 0.4, 0.4)); waves(b, F.io('b2.light-0.3', 'b3.comes-0.2', 0.6), v);
          F.text('הדרך היחידה החוצה', b.hole[0] + 120, b.low + 96, { s: 46, w: 600, a: 'left', c: C.sun, al: F.io('b2.only-0.1', 'b2.light-0.3', 0.5, 0.3) }); F.text('אור שהעין לא רואה', b.hole[0] + 150, b.low + 96, { s: 46, w: 600, a: 'left', c: H.col(60), al: F.io('b2.light-0.1', 'b3-0.2', 0.5, 0.3) });
          ring([b.tap[0], b.tap[1] + 4], 80, F.io('b3.comes-0.3', 'b3.goes-0.3', 0.4, 0.4)); ring(b.hole, 80, F.io('b3.goes-0.3', 'b3.end-0.6', 0.4, 0.4)); F.text('כמה נכנס', b.tap[0] + 104, b.tap[1] + 26, { s: 52, w: 700, a: 'left', c: C.sun, al: F.io('b3.comes-0.2', null, 0.5) }); F.text('כמה קל לצאת', b.hole[0] + 120, b.low + 96, { s: 52, w: 700, a: 'left', c: C.sun, al: F.io('b3.goes-0.2', null, 0.5) });
        }
        F.rule('b3.end+0.4', 'b3.end+3.6', ['הטמפרטורה נעצרת', 'כשיוצא בדיוק מה שנכנס']);
      } },
      { a: 't1-0.3', fi: 0.6, draw: function () {
        var t = F.t, i = -1, x = 40, y = 150, k = 0.84, tap = keys([['t1', 1], ['t1.n4-0.2', 1], ['t1.n4+1.2', 0.7], ['t1.n5-0.2', 0.7], ['t1.n5+0.8', 1]]), hole = keys([['t1', 0.9], ['t1.n4+1.6', 0.9], ['t1.n4+2.8', 1.4], ['t1.n5-0.2', 1.4], ['t1.n5+0.8', 0.9], ['t1.n6', 0.9], ['t1.n6+1.4', 0.4], ['t1.n6+3', 1.4], ['t1.n6+4.6', 0.9]]), u, b, NOTE;
        LIST.forEach(function (l, j) { if (t >= F.at(l[2]) - 0.25) i = j; }); u = water(t, F.at('t1'), 1, tap, function (s) { return hole(s) / 0.9; }, 0.8); F.space(); b = bath(x, y, k, u, hole(t), tap(t));
        var on = function (j) { return F.io(LIST[j][2] + '-0.2', j < 5 ? LIST[j + 1][2] + '-0.3' : null, 0.4, 0.3); }, T = [b.tap[0], b.tap[1] + 4]; ring(T, 80, Math.max(on(0), on(1), on(3))); ring(b.hole, 72, Math.max(on(0), on(2), on(3), on(5)));
        F.arrow([b.right - 60, b.low - 22], [b.right - 60, b.lev + 8], C.sun, 7, { al: Math.max(on(2), on(4)) });
        NOTE = [['איך חום זז', 0], ['כמה חום נכנס', 0], ['כמה יוצא, ואיפה המים נעצרים', 1], ['הצבע משנה את שניהם', 1], ['הכול ביחד', 0], ['כלים, ובדיקה', 1]]; NOTE.forEach(function (n, j) { if (n[1]) F.text(n[0], b.hole[0] - 96, b.low + 92, { s: 44, w: 700, a: 'right', c: C.sun, al: on(j) }); else F.text(n[0], T[0] + 104, T[1] + 18, { s: 48, w: 700, a: 'left', c: C.sun, al: on(j) }); });
        LIST.forEach(function (l, j) { var p = F.io(l[2] + '-0.25', null, 0.6), here = j === i, Y = 300 + j * 104; if (p <= 0) return; F.text(l[0], 1830, Y, { s: 58, w: 800, c: here ? C.sun : C.dim, al: p }); F.text(l[1], 1764, Y, { s: 48, w: here ? 700 : 500, c: here ? C.w : C.dim, al: p }); });
      } },
      /* ---- a real case ---- */
      { a: 'e1-0.4', fi: 1, draw: function () { F.photo('film/sky-launch.jpg', { z: [1.02, 1.14], y: 0.4, flat: true, b: 'e1.tore' }); F.shade('r', 0.45); F.say('e1.year-0.2', 999, ['Skylab', 'תחנת חלל, 1973'], { y: 420, s: 92, cs: [null, C.sun] }); } },
      { a: 'e1.tore-0.5', fi: 0.7, draw: function () { F.clip('shield', { speed: Math.min(0.8, 3.5 / (F.at('e1.bare-0.2') - F.at('e1.tore-0.5'))), z: 1.04, x: 0.2, y: 0.5 }); F.shade('r', 0.7); F.say('e1.tore', 999, ['המגן הדק', 'נתלש'], { y: 440, s: 92, cs: [null, C.coral] }); } },
      { a: 'e1.bare-0.5', fi: 0.9, draw: function () {
        F.photo('film/sky-bare.jpg', { z: [1.0, 1.06], y: 0.62, flat: true, b: 'e2' }); F.shade('r', 0.5); F.say('e1.bare-0.2', 'e1.keep-0.3', ['מתחתיו:', 'דופן זהובה'], { y: 460, s: 88, cs: [null, C.sun] });
        X.save(); X.globalAlpha *= F.io('e1.keep-0.2', null, 0.7); sky(1080, 200, 0.72); X.restore(); F.text('פחות חום יוצא', 1656, 846, { s: 46, w: 700, a: 'right', c: C.sun, al: F.io('e1.hole', null, 0.5) });
      } },
      { a: 'e2-0.4', fi: 0.9, draw: function () { F.photo('film/sky-sew.jpg', { z: [1.0, 1.12], x: 0.5, y: 0.45, flat: true, b: 'e2.open' }); F.shade('r', 0.72); F.say('e2.sew-0.2', 999, ['10 ימים:', 'שמשייה מבד דק'], { y: 440, s: 84, cs: [C.sun] }); } },
      { a: 'e2.open-0.5', fi: 0.9, draw: function () {
        var u = F.t - F.at('e2.open'); F.space(); F.sat({ stars: 0.8, sat: null, items: P.skylab({ shade: F.go('e2.open-0.4', 'e2.open+3.4', 'lin'), heat: 0.8 * (1 - F.go('e2.tap', 'e2.days+1')) }), cam: { yaw: 130 + u * 0.4, pitch: 24, dist: 15.2, fov: 30, at: [0.5, 0, -0.35], shift: [-0.235, 0.03] }, sun: S.unit([-0.25, 0.55, -0.8]), amb: 0.22 });
        X.save(); X.globalAlpha *= F.io('e2.cold-0.2', null, 0.7); sky(1160, 236, 0.66); X.restore(); F.text('הברז נסגר קצת', 1486, 388, { s: 46, w: 700, a: 'left', c: C.sun, al: F.io('e2.tap', 'e2.days', 0.5) });
      } },
      { a: 'f1-0.4', fi: 1.1, draw: function () { F.photo('film/sky-shade.jpg', { z: [1.0, 1.08], x: 0.5, y: 0.12, flat: true }); F.shade('r', 0.8); F.say('f1.back-0.1', 999, ['בסוף הפרק:', 'למה חתיכת בד', 'הספיקה'], { y: 400, s: 80, cs: [C.sun] }); } },
      { a: 'f1.first-0.5', fi: 1.1, open: [960, 500, 40], draw: function () { F.photo('ch5/truss', { z: [1.04, 1.12], x: 0.7, y: 0.5, dim: 0.34, shade: 'r', deep: 0.85 }); F.title('f1.first-0.1', 999, 'נושא 1', ['איך חום זז', 'בלי אוויר'], { y: 430, s: 112 }); F.say('f1.why-0.3', 999, ['למה מחשב מתחמם בחלל', 'יותר מאשר בחדר?'], { y: 720, s: 58, w: 600, c: C.sun }); } }
    ];
  }
});
