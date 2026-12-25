/* Chapter 6, the opening: what the chapter is about, why it matters, why it is hard (a weak signal from far away, and noise), the one picture that answers it (a phone number that
   has to reach a friend across a noisy stadium: everything that helps makes the voice stand out above the noise, and the more it stands out, the faster one can speak), the same
   picture with a satellite, where each topic stands in it, and only then a real case, Galileo. Voice alone: no music and no effects under words. */
FILM({
  name: 'למה קשה לדבר עם לוויין',
  about: 'פתיחת פרק 6: למה חשוב שתמונה מהחלל תגיע אל הקרקע, למה זה קשה, והתמונה שכל נושאי הפרק הם חלק ממנה: לדבר עם חבר בצד השני של אצטדיון רועש',
  sources: ['NASA/JPL: The Galileo Mission to Jupiter', 'Taylor, Cheung, Seo: Galileo Telecommunications (JPL DESCANSO, 2002)', 'NASA, Earth in 4K (jsc2023m000111)', 'NASA, Black Marble (Suomi NPP)', 'NASA/Jillian Gutierrez, NHQ20261024'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['w1-0.4', 'פרק 6 · תקשורת ותחנות קרקעיות', 'למה זה חשוב'], ['h1-0.4', 'פרק 6 · תקשורת ותחנות קרקעיות', 'למה זה קשה'], ['h3-0.4', '', ''], ['b1-0.4', 'פרק 6 · תקשורת ותחנות קרקעיות', 'התשובה בתמונה אחת'],
    ['t1-0.3', 'פרק 6 · תקשורת ותחנות קרקעיות', 'מה נלמד בכל נושא'], ['e1-0.4', 'פרק 6 · תקשורת ותחנות קרקעיות', 'דוגמה: החללית Galileo'], ['f1.first-0.5', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['o1', 'In five chapters we built a satellite. It stays in |orbit| orbit, it |turn| turns to the right field, and it takes a |photo| picture, without getting too hot. But nobody on the ground has |seen| seen that picture yet. It is still up there, in the memory of the satellite, written as a long row of |bits| zeros and ones.',
      'בחמישה פרקים בנינו לוויין. הוא נשאר |orbit| במסלול, |turn| פונה{poneh} אל השדה הנכון, |photo| ומצלם אותו, בלי להתחמם מדי. אבל אף אחד על הקרקע |seen| עוד לא ראה את התמונה הזאת. היא עדיין שם למעלה, בזיכרון של הלוויין, |bits| כתובה כשורה ארוכה של אפסים ואחדות.', 1.3],
    ['o2', 'This is |title| chapter six: communication and ground stations. We will see |wave| how a radio wave brings the picture down, what |decides| decides how much gets through, and |care| how people look after a satellite that nobody can come near.',
      'זה |title| פרק שש: תקשורת ותחנות קרקעיות. נבין |wave| איך גל רדיו מביא את התמונה אל הקרקע, |decides| מה קובע כמה מידע עובר, |care| ואיך מטפלים בלוויין שאי אפשר להתקרב אליו.', 1.5],
    ['w1', 'Why does it matter? Because a picture that stays in space |nothing| helps nobody. And the satellite has a lot to send, and very little time. On every turn around the Earth it collects two hundred and thirty |billion| billion bits. One station on the ground sees it for |ten| ten minutes at most, and then it disappears behind the |horizon| horizon.',
      'למה זה חשוב? כי תמונה שנשארת בחלל |nothing| לא עוזרת לאף אחד. ללוויין יש הרבה מה לשלוח, ומעט מאוד זמן. בכל הקפה הוא אוסף |billion| מאתיים ושלושים מיליארד ביטים. תחנה אחת על הקרקע רואה אותו |ten| עשר דקות לכל היותר, ואז הוא נעלם |horizon| מאחורי האופק.', 1.4, 'למה זה חשוב? כי תמונה שנשארת בחלל לא עוזרת לאף אחד. ללוויין יש הרבה מה לשלוח, ומעט מאוד זמן. בכל הקפה הוא אוסף 230 מיליארד ביטים. תחנה אחת על הקרקע רואה אותו 10 דקות לכל היותר, ואז הוא נעלם מאחורי האופק.'],
    ['h1', 'And it is not easy. The satellite speaks with only |watts| ten watts, |bulb| about as much as one small light bulb. And it can be more than two thousand |far| kilometres away. That is like standing in |home| Tel Aviv, and looking for one small bulb in |rome| Rome.',
      'וזה לא קל. הלוויין משדר בהספק של |watts| עשרה ואט בלבד, |bulb| כמו נורה קטנה אחת. והוא יכול להיות במרחק של יותר |far| מאלפיים קילומטרים. זה כמו לעמוד |home| בתל אביב, ולחפש נורה קטנה אחת |rome| ברומא.', 1.4, 'וזה לא קל. הלוויין משדר בהספק של 10 ואט בלבד, כמו נורה קטנה אחת. והוא יכול להיות במרחק של יותר מ-2,000 קילומטרים. זה כמו לעמוד בתל אביב, ולחפש נורה קטנה אחת ברומא.'],
    ['h2', 'And the signal does not arrive |alone| alone. Every warm thing sends out radio waves too: the |ground| ground, the |air| air, even the |receiver| receiver itself. All of this together is called |noise| noise. And the signal gets here so |weak| weak, that the noise can easily cover it.',
      'והאות לא מגיע |alone| לבד. כל דבר חם שולח גם הוא גלי רדיו: |ground| הקרקע, |air| האוויר, |receiver| ואפילו המקלט עצמו. לכל זה יחד קוראים |noise| רעש. והאות מגיע אלינו |weak| כל כך חלש, שהרעש יכול בקלות לכסות אותו.', 1.6],
    ['h3', 'So the chapter has two questions. |q1| How do you talk to a satellite that is so far away? |q2| And what decides how much information gets through?',
      'אלה שתי השאלות של הפרק. |q1| איך מדברים עם לוויין כל כך רחוק? |q2| ומה קובע כמה מידע עובר?', 1.9],
    ['b1', 'One picture answers both. You are in a full |stadium| stadium, and everybody is shouting. You have to pass a phone |number| number to a friend on the other side. What can you do? You can speak |loud| louder. You can put your |hands| hands around your mouth, so that your voice goes only to your friend. Your friend can put a hand behind the |ear| ear. And you can come |closer| closer to each other.',
      'תמונה אחת עונה על שתיהן. אתם |stadium| באצטדיון מלא, וכולם צועקים. אתם צריכים להעביר |number| מספר טלפון לחבר שנמצא בצד השני. מה אפשר לעשות? |loud| אפשר לדבר חזק יותר. |hands| אפשר לשים ידיים סביב הפה, כדי שהקול ילך רק אל החבר. |ear| החבר יכול לשים יד מאחורי האוזן. |closer| ואפשר להתקרב זה לזה.', 1.6],
    ['b2', 'The crowd does not become |same| quieter. But each of these four makes your voice stand out |above| more, above the noise. And when it stands out, you can speak |fast| fast, and your friend still understands everything. If it is |low| hardly louder than the noise, there is one more way: to speak |slow| slowly, one digit after another. It takes longer, but the number gets through.',
      'הקהל לא נעשה |same| שקט יותר. אבל כל אחד מארבעת הדברים האלה גורם לקול שלכם לבלוט |above| יותר מעל הרעש. וכשהקול בולט, אפשר לדבר |fast| מהר, והחבר עדיין מבין הכול. ואם הקול |low| כמעט נבלע ברעש, נשארת עוד דרך אחת: |slow| לדבר לאט, ספרה אחרי ספרה. זה לוקח יותר זמן, אבל המספר עובר.', 5.0],
    ['b3', 'A satellite does exactly the |same| same, with a radio wave. Its transmitter is the |tx| voice. Its |dish| dish is the hands around the mouth: it sends the wave in one direction only. The big dish on the |ground| ground is the hand behind the ear. And to speak |slow| slowly, is to send fewer bits every second.',
      'לוויין עושה |same| בדיוק אותו דבר, עם גל רדיו. |tx| המשדר שלו הוא הקול. |dish| הצלחת שלו היא הידיים שסביב הפה: היא שולחת את הגל רק לכיוון אחד. |ground| הצלחת הגדולה שעל הקרקע היא היד שמאחורי האוזן. |slow| ולדבר לאט, זה לשלוח פחות ביטים בכל שנייה.', 1.6],
    ['t1', 'Every topic in this chapter is |part| a part of this picture. |n1| First, the wave itself, and how to write a picture on it. |n2| Second, the hands around the mouth: the dish. |n3| Third, the noise, and how to hear a whisper inside it. |n4| Fourth, we put everything on one page, and know before the launch if it will work. |n5| Fifth, the ear: where to build the station, and how it follows the satellite. |n6| And sixth, the conversation itself: how to run a satellite, when all you know about it is what it tells you.',
      'כל נושא בפרק הוא |part| חלק{xelek} מהתמונה הזאת. |n1| הנושא הראשון הוא הגל עצמו, ואיך כותבים עליו תמונה. |n2| השני{hasheni} הוא הידיים שסביב הפה: הצלחת. |n3| השלישי הוא הרעש, ואיך שומעים בתוכו לחישה. |n4| ברביעי נכתוב הכול בדף אחד, ונדע עוד לפני השיגור{hashigur} אם זה יעבוד. |n5| החמישי הוא האוזן: איפה בונים תחנה, ואיך היא עוקבת אחרי הלוויין. |n6| והשישי הוא השיחה עצמה: איך מנהלים לוויין, כשכל מה שידוע עליו הוא מה שהוא מספר.', 1.4],
    ['e1', 'Here is what happens when you |lose| lose one of them. In |year| nineteen ninety-one, the spacecraft |name| Galileo was on its way to Jupiter. Its big antenna was folded like an |umbrella| umbrella, and now it had to open. But a few of its ribs got |stuck| stuck. Galileo had lost the hands around its mouth. Only a |small| small antenna was left, and it could send |bits| ten bits a second, instead of a hundred and thirty-four |thousand| thousand.',
      'הנה מה שקורה כשמאבדים |lose| אחד מהם. בשנת |year| אלף תשע מאות תשעים ואחת הייתה החללית |name| Galileo בדרך לצדק. האנטנה הגדולה שלה הייתה מקופלת |umbrella| כמו מטרייה, ועכשיו היא הייתה צריכה להיפתח. אבל כמה צלעות |stuck| נתקעו. החללית איבדה את הידיים שסביב הפה. נשארה לה רק |small| אנטנה קטנה, שיכלה לשלוח |bits| עשרה ביטים בשנייה, במקום |thousand| מאה שלושים וארבעה אלף.', 1.6, 'הנה מה שקורה כשמאבדים אחד מהם. בשנת 1991 הייתה החללית Galileo בדרך לצדק. האנטנה הגדולה שלה הייתה מקופלת כמו מטרייה, ועכשיו היא הייתה צריכה להיפתח. אבל כמה צלעות נתקעו. החללית איבדה את הידיים שסביב הפה. נשארה לה רק אנטנה קטנה, שיכלה לשלוח 10 ביטים בשנייה, במקום 134 אלף.'],
    ['e2', 'Nobody could |repair| repair it from so far away. So they changed everything |else| else. They made the messages |short| shorter. They added a way to correct |errors| mistakes without asking again. And on the ground, they joined several giant dishes into one |ear| ear. Together, a |hundred| hundred times more information got through. And the pictures |came| came.',
      'אף אחד לא היה יכול |repair| לתקן אותה ממרחק כזה. לכן שינו |else| את כל השאר. |short| קיצרו את ההודעות. |errors| הוסיפו דרך לתקן טעויות בלי לבקש שוב. |ear| ועל הקרקע חיברו כמה צלחות ענק לאוזן אחת. יחד, כמות המידע שעברה גדלה |hundred| פי מאה. והתמונות |came| הגיעו.', 1.8, 'אף אחד לא היה יכול לתקן אותה ממרחק כזה. לכן שינו את כל השאר. קיצרו את ההודעות. הוסיפו דרך לתקן טעויות בלי לבקש שוב. ועל הקרקע חיברו כמה צלחות ענק לאוזן אחת. יחד, כמות המידע שעברה גדלה פי 100. והתמונות הגיעו.'],
    ['f1', 'At the end of the chapter |back| we will come back to Galileo, and you will be able to explain why each of these steps |helped| helped. And now, |first| to the first topic. Between the satellite and us there is no wire. There is only a wave. So |how| how do you write a picture on a wave?',
      'בסוף הפרק |back| נחזור אל Galileo, ותוכלו להסביר בעצמכם למה כל אחד מהצעדים האלה |helped| עזר. ועכשיו |first| לנושא הראשון. בין הלוויין לבינינו אין חוט. יש רק גל. אז |how| איך כותבים תמונה על גל?', 1.2]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, X = F.x, D = Math.PI / 180, NIGHT = '#0a1024', GREY = '#b9c9e2', dust = null;
    function ring(p, r, al, c) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = 7; X.strokeStyle = c || C.sun; X.stroke(); X.restore(); }
    function keys(l) { return function (t) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), t).v; }; }
    function sat(x, y, dist, more, o) { var u = F.t; F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * u) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }
    /* sound or a radio wave that leaves p toward q: arcs inside an angle of 2 x open degrees */
    function voice(p, q, open, al, c, w, step, top) { if (al <= 0) return; var a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), i, r; step = step || 92; X.save(); if (top) { X.beginPath(); X.rect(0, top, 1920, 1080); X.clip(); } X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w || 6; for (i = 0; i < L / step + 1; i++) { r = 60 + (i + (F.t * 1.5) % 1) * step; if (r > L - 40) continue; X.globalAlpha = al * Math.min(1, (r - 50) / 60, (L - 30 - r) / 90) * (1 - 0.55 * r / L); X.beginPath(); X.arc(p[0], p[1], r, a - open * D, a + open * D); X.stroke(); } X.restore(); }

    /* ---- the stadium at night: the crowd, you, and your friend ---- */
    function crowd(z) {
      /* z: 1 = in the middle of the crowd, 0 = the whole side of the stadium, at the bottom of the screen */
      var im = F.img('film/crowd.jpg'), k = 2.3 * Math.pow(0.71 / 2.3, 1 - z), cx = F.lerp(1580, 1520, z), sy = F.lerp(824, 560, z), h = 612 * k, y = sy - 300 * k, g; F.fill(NIGHT); g = X.createRadialGradient(960, 800, 80, 960, 800, 1200); g.addColorStop(0, 'rgba(110,146,220,.42)'); g.addColorStop(1, 'rgba(110,146,220,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
      if (im) X.drawImage(im, 960 - cx * k, y, 3160 * k, h); X.fillStyle = 'rgba(10,16,38,' + F.lerp(0.3, 0.42, z) + ')'; X.fillRect(0, y, 1920, h); g = X.createLinearGradient(0, y - 2, 0, y + 100 * k); g.addColorStop(0, '#17234a'); g.addColorStop(0.45, 'rgba(23,35,74,.92)'); g.addColorStop(1, 'rgba(23,35,74,0)'); X.fillStyle = g; X.fillRect(0, y - 2, 1920, 100 * k + 4);
      g = X.createLinearGradient(0, y + h - 190 * k, 0, y + h - 40 * k); g.addColorStop(0, 'rgba(10,16,36,0)'); g.addColorStop(1, NIGHT); X.fillStyle = g; X.fillRect(0, y + h - 190 * k, 1920, 192 * k); if (z > 0) F.shade('r', 0.6 * z);
    }
    var BIT = [5, 2, 8, 0, 3, 7, 4, 1, 9, 6];
    /* the digits on their way: from the moment a, one every gap seconds until the moment b, each on the way for way seconds; ok: understood or not */
    function digits(a, b, gap, way, p, q, ok, al) {
      a = F.at(a); b = F.at(b); var n = Math.floor((b - a) / gap), i, got = [], u, s; if (F.t < a || al <= 0) return; X.save(); X.globalAlpha *= al;
      for (i = 0; i < n; i++) { u = (F.t - a - i * gap) / way; if (u <= 0) break; if (u >= 1) { got.push(ok ? BIT[i % 10] : '?'); continue; } s = Math.sin(Math.PI * u); F.text(String(BIT[i % 10]), F.lerp(p[0], q[0], u), F.lerp(p[1], q[1], u) - 40 - 120 * s, { s: 62, w: 800, a: 'center', c: ok ? C.sun : GREY, al: Math.min(1, 6 * u, 6 * (1 - u)), ltr: true }); }
      got.slice(-7).forEach(function (g, j, l) { F.text(String(g), q[0] + (j - (l.length - 1) / 2) * 54, q[1] + 100, { s: 62, w: 800, a: 'center', c: ok ? C.sun : GREY, ltr: true }); }); X.restore();
    }
    var NOISE = 0.36, VOICE = keys([['b1', 0.2], ['b1.loud-0.2', 0.2], ['b1.loud+0.9', 0.42], ['b1.hands-0.2', 0.42], ['b1.hands+1.2', 0.6], ['b1.ear-0.4', 0.6], ['b1.ear+0.9', 0.77], ['b1.closer-0.3', 0.77], ['b1.closer+1.2', 0.94], ['b2.low-0.6', 0.94], ['b2.low+0.5', 0.4]]);

    /* ---- a satellite above a station: the same picture once more ---- */
    var DISH = [500, 360], SAT = [1000, 268]; function oval(x, y, a, b, al, c) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.beginPath(); X.ellipse(x, y, a, b, 0, 0, 7); X.lineWidth = 7; X.strokeStyle = c; X.stroke(); X.restore(); }
    function station(al) { F.photo('ch6/dusk-dish', { z: [1.03, 1.03], x: 0.3, y: 0.72, move: 0 }); F.shade('r', 0.5); X.save(); X.fillStyle = 'rgba(6,10,26,.28)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }

    /* ---- Galileo ---- */
    function craft(o, cam, more) { F.sat(Object.assign({ sat: null, items: P.galileo(o), stars: 1, cam: Object.assign({ fov: 32, at: [0, 0, -0.4], shift: [-0.19, -0.03] }, cam), sun: [0.5, -0.6, -0.7], shine: 1, amb: 0.3 }, more)); }
    function rings(cam, k, al, c) { var p = cam.at(P.galileo.tip), i; for (i = 0; i < 4; i++) { var u = (F.t * 0.55 + i / 4) % 1; c.save(); c.globalAlpha *= al * (1 - u); c.strokeStyle = C.mint; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], 8 + k * u, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); c.restore(); } }

    var LIST = [['1', 'איך גל נושא מידע', 't1.n1'], ['2', 'אנטנה: לרכז במקום לצעוק', 't1.n2'], ['3', 'לשמוע לחישה', 't1.n3'], ['4', 'תקציב הקשר', 't1.n4'], ['5', 'התחנה שמחכה ללוויין', 't1.n5'], ['6', 'לנהל לוויין מרחוק', 't1.n6']];

    return [
      /* ---- where we are in the course: the picture is taken, and it is still in space ---- */
      { a: 0, fi: 0.9, draw: function () {
        var p = F.io('o1.photo-0.3', null, 0.8), b = F.lin('o1.bits-0.6', 'o1.end+0.4'), c = [1420, 470, 262], i, j, n = 13, d = 2 * c[2] / n, im; F.clip('ocean', { speed: 0.4, y: 0.05 }); F.shade('r', 0.55); sat(600, 500, 8.6);
        F.say(0.6, 'o1.photo-0.4', ['הלוויין שלנו'], { y: 480, s: 92 });
        if (p > 0) { X.save(); X.globalAlpha *= p; F.window(c, function () { im = F.img('ground/fields-3km'); var k = 1.1 + 0.05 * F.lin('o1.photo', 'o2'); if (im) X.drawImage(im, c[0] - c[2] * k, c[1] - c[2] * k, 2 * c[2] * k, 2 * c[2] * k);
          /* line after line, the picture is written as numbers */
          if (b > 0) for (j = 0; j < n; j++) { var q = F.clamp(b * 1.25 * n - j); if (q <= 0) break; X.fillStyle = 'rgba(7,13,32,' + 0.9 * q + ')'; X.fillRect(c[0] - c[2], c[1] - c[2] + j * d, 2 * c[2], d + 1); for (i = 0; i < n; i++) { var v = F.rnd(i, j + 3) < 0.45 ? '1' : '0'; F.text(v, c[0] - c[2] + (i + 0.5) * d, c[1] - c[2] + (j + 0.5) * d + 13, { s: 34, w: 700, a: 'center', c: v === '1' ? C.sun : C.ice, ltr: true, al: q }); } }
        }); X.restore(); }
        [['השדה צולם', 'o1.photo', 'o1.seen-0.3', C.w], ['והתמונה עדיין בחלל', 'o1.seen-0.1', 'o1.bits-0.3', C.w], ['שורה ארוכה של 0 ו-1', 'o1.bits', null, C.sun]].forEach(function (w) { F.text(w[0], c[0], 850, { s: 60, w: 700, a: 'center', c: w[3], al: F.io(w[1], w[2], 0.5, 0.3) }); });
      } },
      { a: 'o2-0.4', fi: 1, draw: function () {
        F.photo('ch6/sunset-dish', { z: [1.04, 1.12], x: 0.3, dim: 0.28, shade: 'r', deep: 0.8 }); F.title('o2-0.1', 999, 'פרק 6', ['תקשורת', 'ותחנות קרקעיות'], { y: 330, s: 118 });
        F.say('o2.wave-0.2', 999, ['איך גל מביא תמונה אל הקרקע,'], { y: 640, s: 56, w: 500 }); F.say('o2.decides-0.2', 999, ['מה קובע כמה מידע עובר,'], { y: 720, s: 56, w: 500 }); F.say('o2.care-0.2', 999, ['ואיך מטפלים בלוויין רחוק'], { y: 800, s: 56, w: 600, c: C.sun });
      } },
      /* ---- why it matters: much to send, and little time ---- */
      { a: 'w1-0.5', fi: 1, draw: function () {
        F.clip('ocean', { from: 3, speed: 0.4, y: 0.05 }); F.shade('r', 0.62); sat(560, 520, 8.8); F.say('w1.nothing-0.3', 'w1.billion-2.2', ['תמונה שנשארת בחלל', 'לא עוזרת לאף אחד'], { y: 460, s: 76, cs: [null, C.sun] }); F.num('w1.billion-1.8', 999, '230', 'מיליארד ביטים בכל הקפה', { y: 520, s: 200, us: 46 });
      } },
      { a: 'w1.ten-1.9', fi: 1, draw: function () {
        var p = F.lin('w1.ten-1.7', 'w1.horizon+0.5'), a = Math.PI * (1.02 + 0.96 * p), cx = 900, cy = 800, x = cx + 900 * Math.cos(a), y = cy + 610 * Math.sin(a), up = Math.min(1, 9 * p, 9 * (1 - p)), k; F.photo('ch6/dusk-dish', { z: [1.02, 1.06], y: 0.7 }); F.shade('r', 0.35);
        X.save(); X.globalAlpha *= 0.4; X.setLineDash([4, 14]); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.beginPath(); for (k = 0; k <= 60; k++) { var b = Math.PI * (1.02 + 0.96 * p * k / 60); X.lineTo(cx + 900 * Math.cos(b), cy + 610 * Math.sin(b)); } X.stroke(); X.restore(); if (up > 0) { X.save(); X.globalAlpha *= up; F.dot(x, y, 9, '#ffffff', { glow: 30 }); X.restore(); }
        F.num('w1.ten-0.5', 'w1.horizon-0.5', '10', 'דקות, לכל היותר', { y: 560, s: 210, us: 46 }); F.say('w1.horizon-0.1', 999, ['ואז הוא נעלם'], { y: 520, s: 88 });
      } },
      /* ---- why it is hard: a small lamp, far away ---- */
      { a: 'h1-0.5', fi: 1, draw: function () {
        var u = F.t - F.at('h1'), g = F.io('h1.watts-0.3', null, 0.7); F.space();
        F.sat({ stars: 0.8, sat: { open: 1, wing: 0, glow: { tx: '#ffd98a' } }, cam: { yaw: 32 + u * 0.7, pitch: 20, dist: 7.4, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.02] }, sun: [0.4, 0.5, -0.8], shine: 0.7, amb: 0.34, marks: { tx: S.PLACE.tx || [0, 0, 0.3] } });
        if (F.spot.tx) { F.dot(F.spot.tx[0], F.spot.tx[1], 13, C.sun, { al: g * (0.75 + 0.25 * Math.sin(F.t * 5)), glow: 60 }); F.tag('h1.watts-0.3', 999, 'המשדר', F.spot.tx, [250, 330], { c: C.sun, s: 56, a: 'center' }); }
        F.num('h1.watts-0.2', 999, '10', 'ואט', { y: 520, s: 230, us: 70 }); F.say('h1.bulb', 999, ['כמו נורה קטנה אחת'], { y: 760, s: 64, w: 600, c: C.sun });
      } },
      { a: 'h1.far-1.3', fi: 1.1, draw: function () {
        /* the eastern Mediterranean at night: from Tel Aviv (781, 668) to Rome (524, 533) on the photograph */
        var im = F.img('film/night-earth.jpg'), k = 2.5 + 0.35 * F.go('h1.far-1', 'h1.rome+1.5', 'io'), ox = 820 - 640 * k, oy = 600 - 610 * k, A = [781 * k + ox, 667 * k + oy], B = [524 * k + ox, 533 * k + oy], l = F.go('h1.home', 'h1.rome+0.2'), r = F.io('h1.rome-0.1', null, 0.6), q; F.fill('#02040c'); if (im) X.drawImage(im, ox, oy, im.naturalWidth * k, im.naturalHeight * k); F.shade('r', 0.6);
        F.say('h1.far-0.4', 'h1.home-0.3', ['יותר מ-2,000', 'קילומטרים'], { y: 440, s: 92, cs: [C.sun] });
        q = F.io('h1.home-0.2', null, 0.5); ring(A, 26, q, C.w); F.text('תל אביב', A[0] + 48, A[1] + 72, { s: 58, w: 800, a: 'left', al: q });
        X.save(); X.globalAlpha *= 0.9; X.setLineDash([3, 15]); X.lineCap = 'round'; X.strokeStyle = C.w; X.lineWidth = 5; X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(F.lerp(A[0], B[0], l), F.lerp(A[1], B[1], l)); if (l > 0) X.stroke(); X.restore(); ring(B, 26, r, C.sun); F.dot(B[0], B[1], 9, C.sun, { al: r * (0.7 + 0.3 * Math.sin(F.t * 6)), glow: 34 }); F.text('נורה אחת', B[0] - 56, B[1] + 30, { s: 58, w: 800, c: C.sun, al: r }); F.text('ברומא', B[0] - 56, B[1] + 98, { s: 58, w: 800, c: C.sun, al: r });
      } },
      /* ---- and noise ---- */
      { a: 'h2-0.4', fi: 0.9, draw: function () {
        var R = [560, 330], gr = F.io('h2.ground-0.2', null, 0.6), ai = F.io('h2.air-0.2', null, 0.6), re = F.io('h2.receiver-0.2', null, 0.6), no = F.io('h2.noise-0.3', null, 0.8), sg = F.key([['h2', { v: 0.8 }], ['h2.weak-0.6', { v: 0.8 }], ['h2.weak+1.6', { v: 0.24 }]]).v, i, lab = { s: 52, w: 800, c: GREY };
        F.photo('ch6/day-dish', { z: [1.03, 1.06], x: 0.2, y: 0.5, dim: 0.42 }); F.shade('r', 0.8);
        function wave(x0, y0, x1, y1, al, c, w) { if (al <= 0) return; X.save(); X.globalAlpha *= al; window.Link.ripple(X, x0, y0, x1, y1, c, { len: 46, amp: 12, w: w || 5, ph: F.t * 1.3 }); X.restore(); }
        wave(1010, 170, 640, 300, F.io('h2', null, 0.7), C.sun, 6); F.text('האות', 1040, 250, { s: 52, w: 800, a: 'left', c: C.sun, al: F.io('h2', 'h2.noise-0.5', 0.7, 0.5) });
        [[250, 940, 420, 480], [420, 960, 480, 520], [600, 950, 540, 500]].forEach(function (l) { wave(l[0], l[1], l[2], l[3], gr * 0.95, GREY); }); F.text('הקרקע', 760, 900, Object.assign({ a: 'left', al: gr }, lab));
        [[1040, 430, 800, 380], [1010, 540, 790, 450]].forEach(function (l) { wave(l[0], l[1], l[2], l[3], ai * 0.95, GREY); }); F.text('האוויר', 1056, 500, Object.assign({ a: 'left', al: ai }, lab)); ring([610, 300], 60, re * (1 - 0.6 * no), GREY); F.text('המקלט', 546, 246, { s: 50, w: 800, c: C.w, al: re });
        if (no > 0) { F.term('h2.noise-0.2', 999, 'רעש', ['גלי הרדיו שכל דבר', 'חם שולח'], { y: 330, s: 108 }); P.level(F, [1110, 610, 700, 260], sg, 0.52, { al: no, wide: 0.05 }); F.text('האות', 1460, 598, { s: 46, w: 800, a: 'center', c: C.sun, al: no * F.io('h2.noise', 'h2.weak+0.4', 0.4, 0.5) }); F.text('האות נעלם בתוך הרעש', 1460, 930, { s: 46, w: 700, a: 'center', al: F.io('h2.weak+1.2', null, 0.5) }); }
      } },
      { a: 'h3-0.4', fi: 0.9, draw: function () {
        F.photo('ch6/night-dish', { z: [1.1, 1.18], x: 0.9, dim: 0.5, shade: 'r', deep: 0.75 }); F.text('שתי השאלות של הפרק', 1790, 250, { s: 52, w: 600, c: C.sun, al: F.io('h3', null, 0.6) });
        [['h3.q1', '1', 'איך מדברים עם לוויין', 'כל כך רחוק?'], ['h3.q2', '2', 'מה קובע', 'כמה מידע עובר?']].forEach(function (g, i) { var p = F.io(g[0] + '-0.15', null, 0.7), y = 440 + i * 280; F.text(g[1], 1790, y + 36, { s: 150, w: 800, c: C.sun, al: p }); F.text(g[2], 1650, y - 14, { s: 84, w: 800, al: p }); F.text(g[3], 1650, y + 86, { s: 84, w: 800, al: p }); });
      } },
      /* ---- the stadium ---- */
      { a: 'b1-0.5', fi: 1, draw: function () {
        var near = F.go('b1.closer-0.2', 'b1.closer+1.6'), you = [F.lerp(1610, 1130, near), 832], pal = [330, 832], hands = F.go('b1.hands-0.2', 'b1.hands+0.9'), ear = F.io('b1.ear-0.2', null, 0.6), loud = F.go('b1.loud-0.2', 'b1.loud+0.5'), v = VOICE(F.t), st = F.io('b1.stadium-0.5', null, 0.9), num = F.io('b1.number-0.3', null, 0.6), l, NX = [110, 292, 880, 320];
        crowd(1 - F.go('b1.number-1.3', 'b1.number+0.5')); F.say('b1', 'b1.stadium-0.3', ['תמונה אחת'], { y: 440, s: 100 }); F.say('b1.stadium', 'b1.number-0.3', ['אצטדיון מלא,', 'וכולם צועקים'], { y: 380, s: 84 });
        voice(you, pal, F.lerp(46, 9, hands), num * F.lerp(0.55, 1, loud), C.sun, F.lerp(5, 9, loud), 92, 690); ring(you, 44, num, C.sun); ring(pal, 44, num, C.mint); F.text('אתם', you[0], you[1] - 74, { s: 52, w: 800, a: 'center', c: C.sun, al: num }); F.text('החבר', pal[0], pal[1] - 74, { s: 52, w: 800, a: 'center', c: C.mint, al: num });
        if (hands > 0) { X.save(); X.globalAlpha *= hands; X.strokeStyle = C.sun; X.lineWidth = 11; X.lineCap = 'round'; [-1, 1].forEach(function (s) { X.beginPath(); X.moveTo(you[0] - 40, you[1] + s * 34); X.lineTo(you[0] - 108, you[1] + s * 52); X.stroke(); }); X.restore(); }
        if (ear > 0) { X.save(); X.globalAlpha *= ear; X.strokeStyle = C.mint; X.lineWidth = 13; X.lineCap = 'round'; X.beginPath(); X.arc(pal[0], pal[1], 74, Math.PI * 0.62, Math.PI * 1.38); X.stroke(); X.restore(); }
        /* what the friend hears */
        l = P.level(F, NX, v, NOISE, { al: num, at: 0.55, wide: 0.04, line: F.io('b2.same-0.6', null, 0.6), gap: F.io('b2.above-0.4', 'b2.low-0.4', 0.6, 0.5) }); F.text('מה שהחבר שומע', NX[0] + 6, l.noise - 44, { s: 42, w: 600, a: 'left', c: C.ink, al: num });
        F.text('הרעש', NX[0] + NX[2] - 4, l.noise - 18, { s: 44, w: 800, c: GREY, al: F.io('b2.same-0.6', null, 0.6) }); F.text('הקול שלכם', l.x - 74, 330, { s: 44, w: 800, c: C.sun, al: F.io('b1.loud+0.6', 'b2.low-0.3', 0.5, 0.4) });
        digits('b1.number', 'b1.loud-2.4', 0.42, 1.5, you, pal, false, F.io('b1.number', 'b1.loud-0.4', 0.3, 0.4)); digits('b2.fast-0.3', 'b2.low-1.6', 0.3, 1.1, you, pal, true, F.io('b2.fast-0.3', 'b2.low-0.3', 0.3, 0.4)); digits('b2.low+0.1', 'b2.slow-1.9', 0.3, 1.1, you, pal, false, F.io('b2.low', 'b2.slow-0.4', 0.3, 0.4)); digits('b2.slow-0.2', 'b2.end+3.6', 1.05, 1.5, you, pal, true, F.io('b2.slow-0.2', null, 0.3));
        /* the four ways, and then what they are good for */
        [['loud', 'לדבר חזק יותר'], ['hands', 'ידיים סביב הפה'], ['ear', 'יד מאחורי האוזן'], ['closer', 'להתקרב']].forEach(function (w, i) { F.say('b1.' + w[0] + '-0.15', 'b2.fast-0.5', [w[1]], { y: 330 + i * 90, s: 66, w: 700 }); });
        F.say('b2.fast-0.2', 'b2.low-0.3', ['הקול בולט:', 'אפשר לדבר מהר'], { y: 400, s: 80, cs: [null, C.sun] }); F.say('b2.low', 'b2.slow-0.3', ['הקול כמעט', 'נבלע ברעש'], { y: 400, s: 80, cs: [null, GREY] }); F.say('b2.slow-0.1', 'b2.end+0.3', ['לדבר לאט:', 'המספר עובר'], { y: 400, s: 80, cs: [null, C.sun] });
        F.rule('b2.end+0.5', 'b2.end+4.7', ['ככל שהקול בולט יותר מעל הרעש,', 'אפשר לדבר מהר יותר']);
      } },
      /* ---- the same picture with a satellite, and where each topic stands in it ---- */
      { a: 'b3-0.4', fi: 1, draw: function () {
        var t = F.t, i = -1, T = F.at('t1-0.3'), on = function (j) { return F.io(LIST[j][2] + '-0.2', j < 5 ? LIST[j + 1][2] + '-0.3' : null, 0.4, 0.3); }, w = F.io('b3.tx-0.3', null, 0.7), slow = F.io('b3.slow-0.2', 't1-0.2', 0.5, 0.5), lv = F.io('b3.ground+0.4', null, 0.7), v = 0.92, NX = [650, 606, 470, 236], l, two = on(5), sd = [SAT[0] - 40, SAT[1] + 44];
        LIST.forEach(function (n, j) { if (t >= F.at(n[2]) - 0.25) i = j; }); station();
        voice(sd, DISH, 7, w, C.sun, 7, 74); if (two > 0) voice(DISH, sd, 5, two, C.mint, 6, 74); sat(SAT[0], SAT[1], 14);
        ring([SAT[0], SAT[1] + 4], 92, F.io('b3.tx-0.2', 'b3.dish-0.3', 0.4, 0.4)); ring(sd, 40, Math.max(F.io('b3.dish-0.2', 'b3.ground-0.3', 0.4, 0.4), on(1))); oval(436, 392, 346, 176, Math.max(F.io('b3.ground-0.2', 'b3.slow-0.3', 0.4, 0.4), on(4)), C.mint); ring([(SAT[0] + DISH[0]) / 2, (SAT[1] + DISH[1]) / 2], 78, on(0));
        l = P.level(F, NX, v, 0.36, { al: lv, wide: 0.045, line: Math.max(on(2), on(3)), gap: on(3) }); F.text('מה שהתחנה שומעת', NX[0] + NX[2] / 2, NX[1] + NX[3] + 48, { s: 36, w: 600, a: 'center', c: C.dim, al: lv * (1 - Math.max(on(2), on(3))) }); F.text('הרעש', NX[0] + NX[2] / 2, NX[1] + NX[3] + 48, { s: 44, w: 800, a: 'center', c: GREY, al: on(2) }); F.text('כמה האות בולט', NX[0] + NX[2] / 2, NX[1] + NX[3] + 48, { s: 44, w: 800, a: 'center', c: C.sun, al: on(3) });
        F.say('b3', 'b3.tx-1.5', ['אותה תמונה,', 'עם לוויין'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('b3.tx-1.2', 'b3.dish-0.1', ['המשדר', 'הוא הקול'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('b3.dish+0.2', 'b3.ground-1.3', ['הצלחת בלוויין:', 'ידיים סביב הפה'], { y: 440, s: 80, cs: [null, C.sun] }); F.say('b3.ground-1.0', 'b3.slow-0.5', ['הצלחת על הקרקע:', 'יד מאחורי האוזן'], { y: 440, s: 76, cs: [null, C.mint] }); F.say('b3.slow-0.2', 't1-0.3', ['לדבר לאט:', 'פחות ביטים בשנייה'], { y: 440, s: 76, cs: [null, C.sun] });
        if (t > T) LIST.forEach(function (n, j) { var p = F.io(n[2] + '-0.25', null, 0.6), here = j === i, Y = 300 + j * 104; if (p <= 0) return; F.text(n[0], 1830, Y, { s: 58, w: 800, c: here ? C.sun : C.dim, al: p }); F.text(n[1], 1764, Y, { s: 48, w: here ? 700 : 500, c: here ? C.w : C.dim, al: p }); });
      } },
      /* ---- a real case ---- */
      { a: 'e1-0.4', fi: 1, draw: function () { F.photo('film/gal-bay.jpg', { z: [1.02, 1.1], x: 0.5, y: 0.62, flat: true, b: 'e1.year' }); } },
      { a: 'e1.year-0.6', fi: 0.9, draw: function () {
        var u = F.t - F.at('e1.umbrella'), o = 0.76 * F.lin('e1.umbrella+1.5', 'e1.stuck+0.1'), z = F.t - F.at('e1.stuck'), j = z > 0 && z < 0.7 ? 0.03 * Math.sin(z * 60) * (1 - z / 0.7) : 0, m = F.go('e1.small-0.8', 'e1.small+1'), li = F.go('e1.small-0.2', 'e1.small+0.6'); F.space();
        craft({ open: o, stuck: true, lit: li }, { yaw: 26 + 1.5 * u, pitch: 22 - 4 * m, dist: 6.2 - 1.2 * m, at: [0, j, -0.4 - 0.4 * m] }, { over: function (c, cam) { rings(cam, 110, li, c); } });
        F.say('e1.year', 'e1.umbrella-1.4', ['1991: Galileo', 'בדרך לצדק'], { y: 440, s: 88, cs: [null, C.sun] }); F.say('e1.umbrella-1.1', 'e1.stuck-0.4', ['אנטנה גדולה,', 'מקופלת כמו מטרייה'], { y: 440, s: 76, cs: [null, C.sun] }); F.say('e1.stuck-0.1', 'e1.small-1.8', ['כמה צלעות', 'נתקעו'], { y: 440, s: 92, cs: [null, C.coral] }); F.say('e1.small-1.4', 'e1.bits-0.4', ['נשארה אנטנה קטנה'], { y: 480, s: 76, c: C.mint });
      } },
      { a: 'e1.bits-0.5', fi: 0.8, draw: function () {
        /* ten bits beside a hundred and thirty-four thousand: each dot is one */
        var i, k, t0 = F.at('e1.bits-0.3'), n = Math.max(0, Math.floor((F.t - t0) * 10)), cols = 638, rows = 211, cell = 2.6, W = 1660, v = F.t - F.at('e1.thousand-1.4'); F.space();
        F.text('האנטנה הקטנה:', 1790, 262, { s: 60, w: 800 }); F.text('10 ביטים בשנייה', 1330, 262, { s: 60, w: 800, c: C.sun }); for (i = Math.max(0, n - 26); i < n; i++) F.text((i * 7919 + 13 * i * i) % 5 < 2 ? '1' : '0', 160 + (i - Math.max(0, n - 26)) * 63, 366, { s: 76, w: 700, a: 'center', c: C.sun, ltr: true });
        if (v > 0) {
          if (!dust) { dust = document.createElement('canvas'); dust.width = cols; dust.height = rows; var d = dust.getContext('2d'), m = d.createImageData(cols, rows), r = 12345; for (k = 0; k < cols * rows; k++) { r = (r * 1103515245 + 12345) & 0x7fffffff; var on = (r >> 16) & 1; m.data[4 * k] = on ? 143 : 24; m.data[4 * k + 1] = on ? 227 : 44; m.data[4 * k + 2] = on ? 255 : 74; m.data[4 * k + 3] = 255; } d.putImageData(m, 0, 0); }
          var q = Math.min(1, v), full = Math.floor(rows * 0.96 * q); X.save(); X.imageSmoothingEnabled = false; if (full > 0) X.drawImage(dust, 0, 0, cols, full, 130, 420, W, full * cell); X.restore(); X.save(); X.fillStyle = 'rgba(6,12,28,.88)'; X.beginPath(); X.roundRect(1000, 590, 760, 170, 26); X.fill(); X.restore(); F.text('התוכנית: 134,000', 1720, 658, { s: 68, w: 800, c: C.ice }); F.text('ביטים בכל שנייה', 1720, 726, { s: 46, w: 600 });
        }
      } },
      { a: 'e2-0.4', fi: 1, draw: function () {
        var u = F.t - F.at('e2'); F.photo('film/jupiter.jpg', { z: [1.12, 1.2], x: 0.2, y: 0.5, flat: true, dim: 0.35, b: 'e2.ear' }); craft({ open: 0.76, stuck: true, lit: 1 }, { yaw: 24 + 2 * u, pitch: 18, dist: 6.8, shift: [-0.19, 0.03] }, { stars: 0, over: function (c, cam) { rings(cam, 110, 1, c); } }); F.shade('r', 0.6);
        F.say('e2.repair-0.2', 'e2.short-0.4', ['אי אפשר לתקן.', 'משנים את כל השאר'], { y: 440, s: 74, cs: [null, C.sun] }); F.say('e2.short-0.1', 999, ['הודעות קצרות יותר'], { y: 380, s: 68, w: 700 }); F.say('e2.errors-0.1', 999, ['תיקון טעויות בדרך'], { y: 490, s: 68, w: 700 });
      } },
      { a: 'e2.ear-0.6', fi: 0.9, draw: function () { F.photo('ch6/six-dishes', { z: [1.04, 1.12], x: 0.4, y: 0.4, dim: 0.16, b: 'e2.came' }); F.shade('r', 0.86); F.say('e2.ear-3', 999, ['הודעות קצרות יותר'], { y: 380, s: 68, w: 700 }); F.say('e2.ear-3', 999, ['תיקון טעויות בדרך'], { y: 490, s: 68, w: 700 }); F.say('e2.ear', 999, ['כמה צלחות, אוזן אחת'], { y: 600, s: 68, w: 700 }); F.say('e2.hundred-0.4', 999, ['ביחד: פי 100'], { y: 770, s: 96, c: C.sun }); } },
      { a: 'e2.came-0.6', fi: 0.9, draw: function () { F.photo('film/europa.jpg', { z: [1.24, 1.32], x: 1, y: 0.2, flat: true }); F.shade('r', 0.82); F.say('e2.came', 999, ['והתמונות', 'הגיעו'], { y: 380, s: 96, cs: [null, C.ice] }); } },
      { a: 'f1-0.4', fi: 1.1, draw: function () { F.photo('ch6/umbrella', { z: [1.04, 1.1], x: 0.4, y: 0.5, dim: 0.34 }); F.shade('r', 0.82); F.say('f1.back-0.1', 999, ['בסוף הפרק:', 'למה כל צעד', 'עזר'], { y: 400, s: 84, cs: [C.sun] }); } },
      { a: 'f1.first-0.5', fi: 1.1, open: [960, 500, 40], draw: function () { F.photo('ch6/sea-waves', { z: [1.04, 1.12], x: 0.5, y: 0.5, dim: 0.3, shade: 'r', deep: 0.85 }); F.title('f1.first-0.1', 999, 'נושא 1', ['איך גל', 'נושא מידע'], { y: 430, s: 112 }); F.say('f1.how-0.3', 999, ['איך כותבים תמונה על גל?'], { y: 720, s: 58, w: 600, c: C.sun }); } }
    ];
  }
});
