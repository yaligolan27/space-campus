/* Chapter 4, the opening: what the chapter is about, why it matters, why it is hard, the one loop that solves it, where each topic stands
   in that loop, and only then a real case, Hitomi, in which the loop went wrong. Voice alone: no music and no effects under words. */
FILM({
  name: 'למה חשוב לאן הלוויין פונה',
  about: 'פתיחת פרק 4: מה זה מצב הלוויין, למה הוא חשוב, למה קשה לשנות אותו, והלולאה שכל נושאי הפרק הם חלק ממנה',
  sources: ['https://global.jaxa.jp/projects/sas/astro_h/topics.html', 'https://global.jaxa.jp/projects/sas/astro_h/files/topics_20160524.pdf'],
  clips: {
    float: { url: 'https://images-assets.nasa.gov/video/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social/jsc2025m000150-STEMonstrations_Gyroscopic_Stabilization_social~large.mp4', a: 6.2, d: 7.4, credit: 'NASA' }
  },
  parts: [[0, '', ''], ['w1-0.4', 'פרק 4 · מערכות לבקרת מצב', 'למה הכיוון חשוב'], ['h1-0.4', 'פרק 4 · מערכות לבקרת מצב', 'למה קשה להסתובב בחלל'], ['h3-0.4', '', ''], ['l1-0.4', 'פרק 4 · מערכות לבקרת מצב', 'איך לוויין שומר על כיוון'],
    ['t1-0.3', 'פרק 4 · מערכות לבקרת מצב', 'מה נלמד בכל נושא'], ['e1-0.4', 'פרק 4 · מערכות לבקרת מצב', 'דוגמה: כשהמדידה שגויה'], ['f1.first-0.5', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['o1', "In the last three chapters we put a satellite |orbit| into orbit, gave it an |engine| engine, and gave it |power| electricity. |place| Now it is in exactly the right place. And still, it can't take |blind| a single picture. Because being in the right place is not enough. It also has to |look| look in the right direction.", 
     'בשלושת{bishloshet} הפרקים הקודמים שמנו{samnu} לוויין |orbit| במסלול, נתנו לו |engine| מנוע, ונתנו לו |power| חשמל. |place| עכשיו הוא נמצא בדיוק במקום הנכון, ועדיין הוא לא יכול לצלם |blind| כלום. כי להיות במקום הנכון זה לא מספיק. צריך גם |look| להסתכל לכיוון הנכון.', 1.4],
    ['o2', 'The direction a satellite is facing is called its |term| attitude. In this chapter we will see how a satellite |know| knows which way it is facing, and how it |turn| turns to where it needs to face.', 
     'לכיוון שאליו הלוויין פונה{poneh} קוראים |term| מצב הלוויין. בפרק הזה נבין איך הוא |know| יודע לאן הוא פונה{poneh}, ואיך הוא |turn| מסתובב לאן שצריך.', 1.5],
    ['w1', "Let's start with why this matters. Our satellite flies |high| seven hundred kilometers up, and its job is to photograph farm fields. But its body has to face |three| three places at the same time. The camera |cam| looks down at the field. The wings |wings| face the Sun, because that is where the electricity comes from. And the antenna |dish| faces the station on the ground, because that is where the pictures are sent.", 
     'נתחיל בשאלה למה זה בכלל חשוב. הלוויין שלנו טס בגובה |high| שבע מאות קילומטר, והתפקיד שלו הוא לצלם שדות. אבל הגוף שלו צריך לפנות |three| לשלושה מקומות באותו זמן. המצלמה |cam| מביטה אל השדה. הכנפיים |wings| פונות אל השמש, כי משם מגיע החשמל. והאנטנה |dish| פונה{ponah} אל התחנה שעל הקרקע, כי לשם הוא שולח את התמונות.', 1.2, 'נתחיל בשאלה למה זה בכלל חשוב. הלוויין שלנו טס בגובה 700 ק"מ, והתפקיד שלו הוא לצלם שדות. אבל הגוף שלו צריך לפנות לשלושה מקומות באותו זמן. המצלמה מביטה אל השדה. הכנפיים פונות אל השמש, כי משם מגיע החשמל. והאנטנה פונה אל התחנה שעל הקרקע, כי לשם הוא שולח את התמונות.'],
    ['w2', 'When the satellite |wrong| faces the wrong way, there is |nopic| no picture, |nopow| no electricity, |nolink| and no contact.', 
     'כשהלוויין |wrong| פונה{poneh} לכיוון אחר, |nopic| אין תמונה, |nopow| אין חשמל, |nolink| ואין קשר.', 1.3],
    ['w3', "And facing roughly the right way is not enough. Take |deg| one degree. That is a small angle: |moons| two full moons, side by side, in the night sky. But from seven hundred kilometers up, |shift| an error of one degree moves the picture by |twelve| twelve kilometers. |asked| We asked for this field, |got| and we got somebody else's.", 
     "וגם לא מספיק לפנות בערך לכיוון הנכון. ניקח למשל |deg| מעלה{ma'alá} אחת. זאת זווית קטנה, |moons| כמו שני{shney} ירחים מלאים{mele'im} זה ליד זה בשמיים. אבל מגובה שבע מאות קילומטר, |shift| טעות של מעלה{ma'alá} אחת מזיזה את התמונה |twelve| שנים{shneim} עשר{asar} קילומטר. |asked| ביקשנו את השדה הזה, |got| וקיבלנו שדה של מישהו אחר.", 1.5, 'וגם לא מספיק לפנות בערך לכיוון הנכון. ניקח למשל מעלה אחת. זאת זווית קטנה, כמו שני ירחים מלאים זה ליד זה בשמיים. אבל מגובה 700 ק"מ, טעות של מעלה אחת מזיזה את התמונה 12 ק"מ. ביקשנו את השדה הזה, וקיבלנו שדה של מישהו אחר.'],
    ['h1', "Turning sounds easy, but in space it isn't. |man| This is what it looks like to float inside the space station. When you turn around in a room, your feet push against |floor| the floor, and the floor also stops you. Here, |none| there is nothing to push against. And once a turn has started, |stop| nothing will stop it.", 
     'להסתובב נשמע פשוט, אבל בחלל זה לא פשוט. |man| ככה זה נראה כשמרחפים בתחנת החלל. כשאתם מסתובבים בחדר, הרגליים דוחפות את |floor| הרצפה, והיא גם עוצרת אתכם. כאן |none| אין מה לדחוף. ואם הסיבוב כבר התחיל, |stop| שום דבר לא יעצור אותו.', 1.0],
    ['h2', "And there is another problem. In space there is |up| no up and no down, so the satellite doesn't even |lost| know which way it is facing.", 
     'ויש עוד בעיה. בחלל |up| אין למעלה ואין למטה, אז הלוויין בכלל |lost| לא יודע לאן הוא פונה{poneh}.', 1.0],
    ['h3', 'These are the two questions of this chapter. |q1| How do you know which way you are facing? |q2| And how do you turn, when there is nothing to push against?', 
     'אלה שתי השאלות של הפרק. |q1| איך יודעים לאן פונים? |q2| ואיך מסתובבים, כשאין מה לדחוף?', 1.9],
    ['l1', 'The answer to both is |loop| one loop, which the satellite repeats again and again. First, it |measure| measures. A small camera photographs the stars, and the computer finds them |map| on a star map. That is how it knows which way it is facing. Then it |compare| compares: how far is this from the direction |want| we asked for? And then it |rotate| turns. An electric motor spins |wheel| a small wheel inside the satellite, and the whole satellite turns |other| the other way.', 
     'התשובה לשתיהן היא |loop| לולאה אחת, שהלוויין חוזר עליה שוב ושוב. קודם הוא |measure| מודד. מצלמה{matslema} קטנה מצלמת{metsalemet} כוכבים, והמחשב מזהה{mezahe} אותם |map| לפי מפה{mapa}. ככה הוא יודע לאן הוא פונה{poneh}. אחר כך הוא |compare| משווה{mashve}: כמה הוא רחוק מהכיוון |want| שביקשנו. ואז הוא |rotate| מסתובב. מנוע חשמלי מסובב{mesovev} |wheel| גלגל קטן בתוך הלוויין, והלוויין כולו מסתובב |other| לצד השני.', 1.6],
    ['l2', '|again| And then from the beginning: measure, |c2| compare, |r2| turn. |ten| Ten times every second.', 
     '|again| ושוב מההתחלה: מודד, |c2| משווה{mashve}, |r2| מסתובב. |ten| עשר פעמים בכל שנייה.', 1.4],
    ['t1', "Every topic in this chapter is |part| a part of this loop. |n1| In the first, we see what direction means, and how precise it has to be. |n2| In the second, what starts a turn, and what stops it. |n3| In the third, we measure the direction, using the Sun and the stars. |n4| In the fourth, we meet the wheels. |n5| In the fifth, we see what to do when the wheels can't spin any faster. |n6| And in the sixth, we close the loop, and watch it work.", 
     "כל נושא בפרק הוא |part| חלק{xelek} מהלולאה הזאת. |n1| בנושא הראשון נבין מה זה כיוון, וכמה מדויק הוא צריך להיות. |n2| בשני{basheni} נבין מה גורם ללוויין להסתובב, ומה עוצר אותו. |n3| בשלישי נמדוד את הכיוון, בעזרת השמש והכוכבים. |n4| ברביעי נכיר את הגלגלים. |n5| בחמישי נראה{nir'e} מה עושים כשגלגל מגיע למהירות המרבית{hamerabit}. |n6| ובשישי נסגור את הלולאה, ונראה{venir'e} אותה עובדת.", 1.4],
    ['e1', 'To see how much this loop matters, here is what happened when it got something wrong. In |year| twenty sixteen, Japan launched a space telescope named |name| Hitomi. Five weeks after launch, the telescope |still| was not turning at all. But |bad| the measurement was wrong, and the computer was |sure| certain that it was turning.', 
     'כדי לראות כמה הלולאה הזאת חשובה, הנה מה שקרה כשמשהו בה השתבש. בשנת |year| אלפיים ושש עשרה שלחה יפן{yapan} טלסקופ חלל בשם |name| היטומי{Hitomi}. חמישה שבועות אחרי השיגור{hashigur}, הטלסקופ |still| בכלל לא הסתובב. אבל |bad| המדידה הייתה שגויה, והמחשב היה |sure| בטוח שהטלסקופ מסתובב.', 0.7, 'כדי לראות כמה הלולאה הזאת חשובה, הנה מה שקרה כשמשהו בה השתבש. בשנת 2016 שלחה יפן טלסקופ חלל בשם Hitomi. חמישה שבועות אחרי השיגור, הטלסקופ בכלל לא הסתובב. אבל המדידה הייתה שגויה, והמחשב היה בטוח שהטלסקופ מסתובב.'],
    ['e2', 'So it did exactly what the loop tells it to do: |fix| it corrected. It turned the other way, against a rotation |never| that did not exist. And when it tried to |brake| stop, it turned even faster, until |tore| pieces of it were torn off. Nothing |hit| had hit it. It all started with |one| one wrong measurement.', 
     'אז הוא עשה בדיוק מה שהלולאה אומרת לעשות: |fix| הוא תיקן. הוא הסתובב לצד השני, כדי לעצור סיבוב |never| שלא היה קיים{kayam}. וכשניסה |brake| לעצור, הוא הסתובב עוד יותר מהר, עד |tore| שחלקים נתלשו ממנו. שום דבר לא |hit| פגע בו. הכול התחיל |one| ממדידה אחת שגויה.', 1.6],
    ['f1', 'At the end of the chapter |back| we will come back to Hitomi, and you will be able to explain what went wrong, and which |check| simple check would have saved it. And now |first| to the first topic: what does it even |mean| mean to face somewhere, when there is no up and no down?', 
     'בסוף הפרק |back| נחזור אל היטומי{Hitomi}, ותוכלו להסביר בעצמכם מה השתבש, ואיזו |check| בדיקה פשוטה הייתה מצילה אותו. ועכשיו |first| לנושא הראשון: מה זה בכלל |mean| לפנות לכיוון מסוים, כשאין למעלה ואין למטה?', 1.2, 'בסוף הפרק נחזור אל Hitomi, ותוכלו להסביר בעצמכם מה השתבש, ואיזו בדיקה פשוטה הייתה מצילה אותו. ועכשיו לנושא הראשון: מה זה בכלל לפנות לכיוון מסוים, כשאין למעלה ואין למטה?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, X = F.x, D = Math.PI / 180, SKY = [0.55, 0.45, -0.7];
    function hito(o, q, cam, more) { F.sat(Object.assign({ sat: null, stars: 0, items: S.move(P.hitomi(o), [0, 0, 0], q), cam: Object.assign({ yaw: 40, pitch: 20, dist: 17, fov: 32, at: [0, 0, 0], shift: [-0.2, -0.02] }, cam), sun: SKY }, more)); }

    /* ---- the loop: three round windows on a ring, our satellite in the middle. o: { x, y, k: its place and size, on: [seen 0..1 of each step], now: 0, 1, 2 the step of this moment (null: none),
       run: 0..3 where the light goes along the ring, err: degrees from the wanted direction, wheel: degrees the wheel has turned, bad: 0..1 the measuring is wrong, flat: no satellite in the middle } ---- */
    var RR = 330, NR = 142, AT = [[0, -RR], [RR * 0.866, RR * 0.5], [-RR * 0.866, RR * 0.5]], NAME = ['מודד', 'משווה', 'מסתובב'];
    var DOTS = [[-64, 40], [-30, -18], [16, -46], [58, -8], [30, 44], [-70, -52], [74, 62], [-8, 78], [84, -66]], SHAPE = [0, 1, 2, 3, 4];
    function arc(a, b, col, w, al) { var p = [], i; for (i = 0; i <= 30; i++) { var t = (a + (b - a) * i / 30) * D; p.push([RR * Math.cos(t), RR * Math.sin(t)]); } F.poly(p.slice(0, 29), col, w, { al: al }); F.arrow(p[27], p[30], col, w, { al: al }); }
    function loop(o) {
      var i, on = o.on || [1, 1, 1], col = [C.ice, C.sun, C.mint]; X.save(); X.translate(o.x, o.y); X.scale(o.k || 1, o.k || 1);
      /* the ring between the windows */
      [[-60, 1], [60, 121], [180, 241]].forEach(function (g, i) { var next = (i + 1) % 3, al = Math.min(on[i], on[next]); if (al > 0.02) arc(g[0] + 3 + i * 0, [-1, 119, 239][i], o.bad ? C.coral : 'rgba(255,255,255,.75)', 5, al); });
      if (o.run != null) { var t = (-90 + 120 * (o.run % 3)) * D; F.dot(RR * Math.cos(t), RR * Math.sin(t), 11, C.sun, { glow: 26 }); }
      for (i = 0; i < 3; i++) { if (on[i] > 0.02) (function (i, al) {
        var c = AT[i], here = o.now === i, bad = i === 0 && o.bad; X.save(); X.globalAlpha *= al * (o.now == null || here ? 1 : 0.62);
        F.window([c[0], c[1], NR], function () {
          X.fillStyle = '#0b1430'; X.fillRect(c[0] - NR, c[1] - NR, 2 * NR, 2 * NR);
          if (i === 0) {
            var im = F.img('ch4/stars'); if (im) X.drawImage(im, 200, 0, 800, 800, c[0] - NR, c[1] - NR, 2 * NR, 2 * NR); X.fillStyle = 'rgba(4,8,20,.35)'; X.fillRect(c[0] - NR, c[1] - NR, 2 * NR, 2 * NR);
            DOTS.forEach(function (d) { F.dot(c[0] + d[0], c[1] + d[1], 5, '#fff', { glow: 10 }); }); var m = o.map == null ? 1 : o.map; if (m > 0) F.poly(SHAPE.map(function (j) { return [c[0] + DOTS[j][0], c[1] + DOTS[j][1]]; }), bad ? C.coral : C.ice, 4, { al: m, close: true });
          } else if (i === 1) {
            var e = o.err || 0, y0 = c[1] + 84, l = 178, A = (-90) * D, B = (-90 + e) * D, k, w = [[c[0], y0]]; for (k = 0; k <= 12; k++) { var q = A + (B - A) * k / 12; w.push([c[0] + 120 * Math.cos(q), y0 + 120 * Math.sin(q)]); }
            F.poly(w, 'rgba(255,200,87,.0)', 1, { fill: 'rgba(255,200,87,.4)', close: true }); F.arrow([c[0], y0], [c[0] + l * Math.cos(A), y0 + l * Math.sin(A)], C.mint, 8); F.arrow([c[0], y0], [c[0] + l * Math.cos(B), y0 + l * Math.sin(B)], '#fff', 8);
          } else {
            var w0 = (o.wheel || 0) * D, j; X.save(); X.translate(c[0], c[1]); X.save(); X.rotate(-(o.err || 0) * D * 1.0); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 5; X.strokeRect(-72, -72, 144, 144); X.fillStyle = '#2b5fa8'; [-1, 1].forEach(function (s) { X.fillRect(s > 0 ? 76 : -136, -26, 60, 52); }); X.restore();
            X.beginPath(); X.arc(0, 0, 46, 0, 7); X.fillStyle = '#e6d3a6'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#ffcf6b'; X.stroke(); X.strokeStyle = '#6b5a2e'; X.lineWidth = 6; for (j = 0; j < 3; j++) { X.beginPath(); X.moveTo(-40 * Math.cos(w0 + j * Math.PI / 3), -40 * Math.sin(w0 + j * Math.PI / 3)); X.lineTo(40 * Math.cos(w0 + j * Math.PI / 3), 40 * Math.sin(w0 + j * Math.PI / 3)); X.stroke(); } X.restore();
          }
        }, { c: bad ? C.coral : here ? C.sun : 'rgba(255,255,255,.8)' });
        if (!o.bare) { F.text(NAME[i], c[0], c[1] + NR + 56, { s: 52, w: 700, a: 'center', c: bad ? C.coral : here ? C.sun : C.w }); }
        X.restore(); })(i, on[i]); }
      X.restore();
      if (!o.flat) F.sat({ stars: 0, sat: { wing: 0 }, q: S.turn([1, 0, 0], o.err || 0), cam: { yaw: 14, pitch: 12, dist: 24, fov: 32, at: [0, 0, 0], shift: [(o.x - 960) / 1920, (o.y + 34 - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.24 });
    }

    /* the three places the satellite has to face, as windows around it */
    var SUNP = [330, 262, 126], FIELD = [690, 832, 128], STAT = [1110, 770, 134], NOW = { yaw: 24, pitch: 13, dist: 11.2, fov: 32, at: [0, 0, 0], shift: [-0.135, -0.045] };
    function three(turn, al) {
      var q = S.turn([1, 0, 0], turn), lost = Math.min(1, Math.abs(turn) / 30);
      F.sat({ stars: 0, sat: { wing: 0, dish: [0, 28] }, q: q, cam: NOW, sun: [0.1, 0.5, -0.8], shine: 1, amb: 0.24, marks: { cam: S.apply(q, [0, 0, 1.0]), wing: S.apply(q, [0, 1.35, 0]), dish: S.apply(q, [0.36, -0.3, 0.86]) } });
      [['cam', FIELD, C.mint, al[0], 'ground/fields-12km', 'השדה'], ['wing', SUNP, C.sun, al[1], 'film/prominence.jpg', 'השמש'], ['dish', STAT, C.ice, al[2], 'ch6/day-dish', 'תחנת הקרקע']].forEach(function (g) {
        if (g[3] <= 0.01 || !F.spot[g[0]]) return; var p = F.spot[g[0]], c = g[1], dx = c[0] - p[0], dy = c[1] - p[1], l = Math.hypot(dx, dy), r = (l - c[2] - 14) / l * F.eo(g[3]), t = -turn * D, ex = dx * r, ey = dy * r;
        var e = [p[0] + ex * Math.cos(t) - ey * Math.sin(t), p[1] + ex * Math.sin(t) + ey * Math.cos(t)]; X.save(); X.globalAlpha *= g[3];
        X.save(); X.globalAlpha *= 1 - 0.62 * lost; F.port(g[4], c, { c: lost > 0.5 ? 'rgba(255,255,255,.5)' : g[2], z: g[0] === 'wing' ? 1.25 : 1.04 }); X.restore(); F.arrow(p, e, lost > 0.5 ? C.coral : g[2], 7, { glow: 10 }); if (g[0] === 'cam') F.text(g[5], c[0] - c[2] - 26, c[1] + 14, { s: 40, w: 600, a: 'right', c: lost > 0.5 ? C.dim : C.w }); else F.text(g[5], c[0], c[1] + c[2] + 50, { s: 40, w: 600, a: 'center', c: lost > 0.5 ? C.dim : C.w }); X.restore();
      });
    }

    var LIST = [['1', 'לאן הלוויין פונה, וכמה מדויק', 't1.n1'], ['2', 'איך מסובבים דבר שמרחף', 't1.n2'], ['3', 'איך יודעים לאן פונים', 't1.n3'], ['4', 'הגלגלים שמסובבים לוויין', 't1.n4'], ['5', 'לרוקן גלגל, ועוד דרכים להסתובב', 't1.n5'], ['6', 'הלולאה שמחזיקה את הכיוון', 't1.n6']];

    return [
      /* ---- where we are in the course ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.space(); [['hn01', 'מסלול', 0.3], ['hn02', 'מנוע', 'o1.engine-0.3'], ['hn03', 'חשמל', 'o1.power-0.3'], ['hn04', 'כיוון', 'o1.place-0.2']].forEach(function (g, i) {
          var x = 1560 - i * 400, p = F.io(g[2], null, 0.7), last = i === 3, y = 470; if (p <= 0) return; X.save(); X.globalAlpha *= p; F.port('chapters/' + g[0], [x, y, 158 * (0.9 + 0.1 * F.eo(p))], { c: last ? C.sun : 'rgba(255,255,255,.85)' }); X.restore();
          F.text('פרק ' + (i + 1), x, y + 224, { s: 38, w: 500, a: 'center', c: last ? C.sun : C.dim, al: p }); F.text(g[1], x, y + 288, { s: 60, w: 700, a: 'center', al: p });
        });
      } },
      { a: 'o1.place+1.3', fi: 0.9, open: [360, 470, 158], draw: function () {
        var u = F.t - F.at('o1.place'), turn = 128 * (1 - F.go('o1.look-1.2', 'o1.look+1.8')), q = S.turn([1, 0, 0], turn), W = [1430, 560, 262], see = 1 - turn / 128;
        F.sat({ under: [-100, 38, 200, 700], stars: 0.8, clouds: 0.5, sat: { wing: 0 }, q: q, cam: { yaw: 24 + u * 0.5, pitch: 21, dist: 10.6, fov: 34, at: [0, 0, 0], shift: [-0.2, -0.05] }, sun: [0.2, 0.55, -0.75], shine: 0.9, amb: 0.22,
          over: function (c, cam) { var g = [[0, 0, 1.0], [0, 0, 9]].map(function (p) { return S.apply(q, p); }); S.path(c, cam, g, see > 0.9 ? C.mint : C.coral, 2.6, [7, 6]); } });
        F.text('מה שהמצלמה רואה', W[0], W[1] - W[2] - 40, { s: 48, w: 600, a: 'center', al: F.io('o1.place+1.8', 'o2-0.2', 0.6, 0.3) });
        F.window(W, function () { X.fillStyle = '#02040b'; X.fillRect(W[0] - 300, W[1] - 300, 600, 600); for (var i = 0; i < 60; i++) F.dot(W[0] - 262 + F.rnd(i, 1) * 524, W[1] - 262 + F.rnd(i, 2) * 524 - see * 300, 1.2 + 1.8 * F.rnd(i, 3), '#fff', { al: 0.3 + 0.6 * F.rnd(i, 4) });
          var im = F.img('ground/fields-12km'), k = F.clamp((see - 0.45) / 0.55); if (im && k > 0) X.drawImage(im, 200, 0, 800, 800, W[0] - 262, W[1] - 262 + (1 - F.eo(k)) * 524, 524, 524); }, { c: see > 0.9 ? C.mint : C.coral });
      } },
      { a: 'o2-0.4', fi: 1, draw: function () {
        F.photo('chapters/hn04', { z: [1.04, 1.12], x: 0.62, dim: 0.3, shade: 'r', deep: 0.86 }); F.title('o2-0.1', 999, 'פרק 4', ['מערכות', 'לבקרת מצב'], { y: 330, s: 118 });
        F.say('o2.term-0.1', 999, ['מצב הלוויין = לאן הוא פונה'], { y: 620, s: 58, w: 600, c: C.sun }); F.say('o2.know-0.2', 999, ['איך הוא יודע לאן הוא פונה,'], { y: 740, s: 56, w: 500 }); F.say('o2.turn-0.2', 999, ['ואיך הוא מסתובב לאן שצריך'], { y: 816, s: 56, w: 500 });
      } },
      /* ---- why it matters ---- */
      { a: 'w1-0.5', fi: 1, draw: function () {
        var turn = 58 * F.go('w2.wrong-0.5', 'w2.wrong+1.6') * (1 - 0 * F.t); F.space(); three(turn, [F.io('w1.cam-0.4', null, 0.7), F.io('w1.wings-0.4', null, 0.7), F.io('w1.dish-0.4', null, 0.7)]);
        F.say('w1.high-0.2', 'w1.three-0.2', ['הלוויין שלנו', 'גובה 700 ק"מ'], { y: 420, s: 76, cs: [null, C.ink] });
        [['w1.cam', 'המצלמה אל השדה', C.mint, 'w2.nopic', 'אין תמונה'], ['w1.wings', 'הכנפיים אל השמש', C.sun, 'w2.nopow', 'אין חשמל'], ['w1.dish', 'האנטנה אל התחנה', C.ice, 'w2.nolink', 'אין קשר']].forEach(function (g, i) { var y = 400 + i * 130; F.say(g[0] + '-0.3', 'w2.wrong', [g[1]], { y: y, s: 62, c: g[2] }); F.say(g[3] + '-0.15', 999, [g[4]], { y: y, s: 78, c: C.coral }); });
      } },
      { a: 'w3-0.4', fi: 0.9, draw: function () {
        F.photo('ch4/stars', { z: [1.02, 1.08], y: 0.1, dim: 0.42 }); var p = F.io('w3.moons-0.4', null, 0.8), a = F.io('w3.deg-0.2', null, 0.6), R = 184, X0 = 960, Y0 = 560, im = F.img('film/moon-disc.jpg');
        if (im && p > 0) [-1, 1].forEach(function (s) { X.save(); X.globalAlpha *= p; X.beginPath(); X.arc(X0 + s * R, Y0, R - 2, 0, 7); X.clip(); X.drawImage(im, X0 + s * R - R * 1.03, Y0 - R * 1.03, 2.06 * R, 2.06 * R); X.restore(); });
        F.poly([[X0 - 2 * R, Y0 - R - 66], [X0 - 2 * R, Y0 - R - 40], [X0 + 2 * R, Y0 - R - 40], [X0 + 2 * R, Y0 - R - 66]], C.sun, 6, { al: a }); F.text('מעלה אחת', X0, Y0 - R - 82, { s: 84, w: 800, a: 'center', c: C.sun, al: a }); F.text('שני ירחים מלאים, זה ליד זה', X0, Y0 + R + 110, { s: 56, w: 500, a: 'center', al: p });
      } },
      { a: 'w3.shift-0.5', fi: 0.8, draw: function () {
        /* one real picture, 60 km wide; the frame slides one degree: 12.2 km */
        var m = F.go('w3.shift+0.6', 'w3.twelve+0.4'), k = 1920 / 26, d = 12.2 * k * m, x = 470, y = 520, s = 3.8 * k; F.photo('ground/fields-60km', { z: [2.31, 2.31], x: 0.45, y: 0.5, flat: true, dim: 0.2 });
        function box(x, c, f) { F.poly([[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2]], c, 7, { close: true, fill: f }); }
        box(x, C.mint, 'rgba(127,240,207,.16)'); box(x + d, C.coral); var q = F.io('w3.twelve-0.3', null, 0.5), as = F.io('w3.asked-0.2', null, 0.5), go = F.io('w3.got-0.2', null, 0.5);
        F.arrow([x, y + s / 2 + 56], [x + d, y + s / 2 + 56], C.sun, 8, { al: q }); F.text('12 ק"מ', x + 12.2 * k / 2, y + s / 2 + 156, { s: 92, w: 800, a: 'center', c: C.sun, al: q });
        F.text('ביקשנו', x, y - s / 2 - 30, { s: 58, w: 700, a: 'center', c: C.mint, al: as }); F.text('קיבלנו', x + d, y - s / 2 - 30, { s: 58, w: 700, a: 'center', c: C.coral, al: go });
      } },
      /* ---- why it is hard ---- */
      { a: 'h1-0.5', fi: 1, open: [960, 470, 40], draw: function () {
        F.clip('float', { speed: Math.min(0.6, 7.3 / (F.at('h2') - F.at('h1-0.5'))), z: 1.26, x: 1, y: 0.35 }); F.shade('r', 0.66);
        F.say('h1.floor-0.2', 'h1.none-0.2', ['בחדר דוחפים', 'את הרצפה'], { y: 420, s: 78 }); F.say('h1.none-0.1', 999, ['אין מה לדחוף'], { y: 420, s: 86 }); F.say('h1.stop-0.1', 999, ['ואין מה שיעצור'], { y: 540, s: 86, c: C.sun });
      } },
      { a: 'h2-0.5', fi: 0.9, draw: function () {
        var u = F.t - F.at('h2'), q = S.mul(S.turn([0.3, 1, 0.2], u * 9 + 30), S.turn([1, 0, 0], u * 6)); F.sat({ stars: 1, sat: { wing: 0 }, q: q, cam: { yaw: 40 + u, pitch: 14, dist: 10.4, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.01] }, sun: SKY, shine: 0.8, amb: 0.2 });
        F.shade('r', 0.5); F.say('h2.up-0.1', 999, ['אין למעלה,', 'אין למטה'], { y: 420, s: 90 }); F.say('h2.lost-0.1', 999, ['אז לאן אני פונה?'], { y: 680, s: 66, c: C.sun });
      } },
      { a: 'h3-0.4', fi: 0.9, draw: function () {
        F.photo('ch4/star-trails', { z: [1.03, 1.1], dim: 0.55 }); F.text('שתי השאלות של הפרק', 1790, 250, { s: 52, w: 600, c: C.sun, al: F.io('h3', null, 0.6) });
        [['h3.q1', '1', 'איך יודעים', 'לאן פונים?'], ['h3.q2', '2', 'איך מסתובבים,', 'כשאין מה לדחוף?']].forEach(function (g, i) { var p = F.io(g[0] + '-0.15', null, 0.7), y = 440 + i * 280; F.text(g[1], 1790, y + 36, { s: 150, w: 800, c: C.sun, al: p }); F.text(g[2], 1650, y - 14, { s: 88, w: 800, al: p }); F.text(g[3], 1650, y + 86, { s: 88, w: 800, al: p }); });
      } },
      /* ---- the loop ---- */
      { a: 'l1-0.5', fi: 1, draw: function () {
        var e = F.key([['l1', { e: 24, w: 0 }], ['l1.rotate-0.2', { e: 24, w: 0 }], ['l1.wheel-0.3', { e: 24, w: 0 }], ['l1.end+0.4', { e: 9, w: 900 }], ['l2.r2-0.1', { e: 9, w: 900 }], ['l2.r2+0.8', { e: 3, w: 1260 }], ['l2.ten-0.3', { e: 3, w: 1260 }], ['l2.end+0.5', { e: 0, w: 1440 }]]);
        var on = [F.io('l1.measure-0.5', null, 0.7), F.io('l1.compare-0.5', null, 0.7), F.io('l1.rotate-0.5', null, 0.7)], t = F.t, now = t < F.at('l1.compare-0.4') ? 0 : t < F.at('l1.rotate-0.4') ? 1 : t < F.at('l2.again-0.2') ? 2 : t < F.at('l2.c2-0.2') ? 0 : t < F.at('l2.r2-0.2') ? 1 : t < F.at('l2.ten-0.2') ? 2 : null;
        var ten = F.at('l2.ten-0.2'), run = t > ten ? (t - ten) * 5 : null; F.space(); loop({ x: 640, y: 582, on: on, now: now, err: e.e, wheel: e.w, map: F.io('l1.map-0.3', null, 0.8), run: run });
        F.say('l1.loop-0.2', 'l1.measure-0.3', ['לולאה אחת,', 'שלושה צעדים'], { y: 430, s: 84 });
        F.say('l1.measure', 'l1.compare-0.3', ['1. מודד', 'לאן אני פונה עכשיו?'], { y: 420, s: 84, cs: [C.sun] }); F.say('l1.map-0.1', 'l1.compare-0.3', ['לפי מפת כוכבים'], { y: 620, s: 56, w: 500, c: C.ink });
        F.say('l1.compare', 'l1.rotate-0.3', ['2. משווה'], { y: 420, s: 84, c: C.sun }); F.text('הכיוון שביקשנו', 1790, 540, { s: 60, w: 600, c: C.mint, al: F.io('l1.want-0.6', 'l1.rotate-0.3') }); F.text('הכיוון עכשיו', 1790, 626, { s: 60, w: 600, al: F.io('l1.compare+0.5', 'l1.rotate-0.3') });
        F.say('l1.rotate', 'l2-0.2', ['3. מסתובב'], { y: 420, s: 84, c: C.sun }); F.text('הגלגל לצד אחד,', 1790, 540, { s: 60, w: 600, al: F.io('l1.wheel-0.2', 'l2-0.2') }); F.text('הלוויין לצד השני', 1790, 626, { s: 60, w: 600, al: F.io('l1.other-0.8', 'l2-0.2') });
        F.say('l2', 'l2.ten-0.2', ['ושוב מההתחלה'], { y: 480, s: 84 }); F.num('l2.ten-0.1', 't1-0.2', '10', 'פעמים בשנייה', { y: 560 });
      } },
      { a: 't1-0.3', fi: 0.6, draw: function () {
        var t = F.t, i = -1; LIST.forEach(function (l, k) { if (t >= F.at(l[2]) - 0.25) i = k; }); F.space(); loop({ x: 560, y: 582, on: [1, 1, 1], now: i === 2 ? 0 : i === 0 ? 1 : i === 1 || i === 3 || i === 4 ? 2 : null, err: i === 0 ? 14 : 8, wheel: (t - F.at('t1')) * (i === 3 ? 260 : 60), run: i === 5 ? (t - F.at('t1.n6')) * 2.2 : null });
        LIST.forEach(function (l, k) { var p = F.io(l[2] + '-0.25', null, 0.6), here = k === i, y = 300 + k * 104; if (p <= 0) return; F.text(l[0], 1830, y, { s: 58, w: 800, c: here ? C.sun : C.dim, al: p }); F.text(l[1], 1764, y, { s: 48, w: here ? 700 : 500, c: here ? C.w : C.dim, al: p }); });
      } },
      /* ---- a real case ---- */
      { a: 'e1-0.4', fi: 1, draw: function () {
        var u = F.t - F.at('e1'), gh = F.io('e1.sure-0.3', 'e2.fix', 0.7, 0.5), f = Math.max(0, F.t - F.at('e2.fix') - 0.2), br = Math.max(0, F.t - F.at('e2.brake')), to = F.t - F.at('e2.tore'), q0 = S.turn([1, 0, 0], 62), ang = -(5 * f + 26 * br + 9 * br * br), q = S.mul(S.turn([0.15, 1, 0], ang), q0);
        F.space(); hito({ gone: to > 0 ? 0.1 + to * 1.1 : 0, fire: br > 0 && to < 0 ? 0.8 : 0 }, q, { yaw: 40 + u * 0.3, dist: 18 + Math.max(0, to) * 0.7 }, { stars: 0.8, items: S.move(P.hitomi({ gone: to > 0 ? 0.1 + to * 1.1 : 0, fire: br > 0 && to < 0 ? 0.8 : 0 }), [0, 0, 0], q).concat(gh > 0.02 ? S.move(P.hitomi({ ghost: gh }), [0, 0, 0], S.mul(S.turn([0.15, 1, 0], Math.max(0, F.t - F.at('e1.sure')) * 20), q0)) : []) });
        F.say('e1.name-0.2', 'e1.still-0.2', ['Hitomi', 'טלסקופ חלל, יפן, 2016'], { y: 440, s: 72, cs: [null, C.ink] }); F.say('e1.still-0.1', 'e1.bad-0.2', ['לא מסתובב'], { y: 470, s: 84 });
        /* the same loop beside it: which step was wrong */
        var bad = F.io('e1.bad-0.1', null, 0.6); if (bad > 0) { var t = F.t, st = t < F.at('e2') ? 0 : t < F.at('e2.fix-0.2') ? 1 : 2; X.save(); X.globalAlpha *= bad; loop({ x: 1500, y: 480, k: 0.62, on: [1, 1, 1], now: t > F.at('e2.hit-0.2') ? 0 : st, bad: 1, err: -30, wheel: f * 200, flat: true }); X.restore();
          F.say('e1.sure-0.1', 'e2-0.1', ['"אני מסתובב"'], { y: 860, s: 58, c: C.coral }); F.say('e2+0.3', 'e2.fix-0.1', ['"צריך לעצור"'], { y: 860, s: 58, c: C.coral }); F.say('e2.fix+0.1', 'e2.brake-0.2', ['עכשיו הוא באמת מסתובב'], { y: 860, s: 58, c: C.sun }); F.say('e2.brake', 'e2.hit-0.2', ['ועוד יותר מהר'], { y: 860, s: 58, c: C.sun }); F.say('e2.one-0.5', 999, ['הכול התחיל ממדידה שגויה'], { y: 860, s: 58, c: C.coral }); }
      } },
      { a: 'f1-0.4', fi: 1.1, draw: function () {
        var u = F.t - F.at('f1'); F.space(); hito({}, S.mul(S.turn([0.15, 1, 0], u * 1.2), S.turn([1, 0, 0], 62)), { dist: 18.5 - u * 0.15, yaw: 40 + u * 0.8 }, { stars: 0.8 }); F.say('f1.back-0.1', 'f1.first-0.5', ['בסוף הפרק:', 'מה השתבש,', 'ואיך היו מצילים אותו'], { y: 400, s: 78, cs: [C.sun] });
      } },
      { a: 'f1.first-0.5', fi: 1.1, open: [960, 500, 40], draw: function () { F.photo('ch4/pivots', { z: [1.38, 1.46], x: 1, y: 0, dim: 0.32, shade: 'r', deep: 0.85 }); F.title('f1.first-0.1', 999, 'נושא 1', ['לאן הלוויין פונה,', 'וכמה מדויק'], { y: 470, s: 108 }); } }
    ];
  }
});
