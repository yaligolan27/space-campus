/* Chapter 4, topic 2: how to turn a thing that floats. Three ideas, one on top of the other, all on our own satellite, each with the name of the step
   that follows it in the topic: a push sets a rate, nothing inside makes or erases a turn, and so a wheel turns the body the other way.
   Voice alone: no music and no effects under words. */
FILM({
  name: 'איך מסובבים דבר שמרחף',
  about: 'איך מסובבים לוויין שמרחף: דחיפה קובעת קצב ולכן צריך גם בלימה, כמות הסיבוב לא משתנה מבפנים, ולכן גלגל בפנים מסובב את הלוויין לצד השני',
  sources: ['NASA STEMonstrations: Moment of Inertia (תחנת החלל)', 'NASA: Explorer 1 (המעבר מסיבוב סביב הציר הארוך לסיבוב מקצה לקצה)'],
  clips: {
    arms: { url: 'https://images-assets.nasa.gov/video/jsc2021m000264-STEMonstrations_Moment_of_Inertia/jsc2021m000264-STEMonstrations_Moment_of_Inertia~large.mp4', a: 137.6, d: 14.4, credit: 'NASA' },
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' },
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 2 · רעיון 1 מתוך 3', 'דחיפה אחת לא מספיקה'], ['b1-0.4', 'נושא 2 · רעיון 2 מתוך 3', 'מה שלא משתנה כשהכול משתנה'], ['c1-0.4', 'נושא 2 · רעיון 3 מתוך 3', 'לסובב בלי לגעת בחוץ'], ['r1-0.4', 'נושא 2 · איך מסובבים דבר שמרחף', 'שלושת הרעיונות יחד'],
    ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'In the last topic we saw which way the satellite has to face. Now we ask |how| how to turn it there. It sounds simple, but the satellite |float| is floating. It has |floor| no floor to push against, and |air| no air to stop it.', 
     'בנושא הקודם ראינו לאן הלוויין צריך לפנות. עכשיו נשאל איך |how| מסובבים אותו לשם{lesham}. זה נשמע פשוט, אבל הלוויין |float| מרחף. אין לו |floor| רצפה לדחוף, ואין |air| אוויר שיעצור אותו.', 0.9],
    ['s1', "We will build the answer from |three| three ideas, one on top of the other. |one| What a push does. |two| What doesn't change when nobody is pushing. |wheel| And how a small wheel, sitting entirely inside, turns a whole satellite without touching anything outside.", 
     'נגיע לתשובה |three| דרך שלושה רעיונות, וכל אחד נשען על הקודם. |one| מה עושה{osa} דחיפה. |two| מה לא משתנה כשאף אחד לא דוחף. |wheel| ואיך גלגל קטן, שנמצא כולו בפנים{bifnim}, מסובב{mesovev} לוויין שלם{shalem} בלי לגעת בשום דבר בחוץ.', 1.4],
    ['a1', "Let's start with a task. The camera has to move from one field to another, so the satellite has to turn |thirty| thirty degrees, and then stop. On its sides there are |jets| small nozzles that blow out gas. The gas |gas| goes out one way, and the satellite |push| is pushed the other way.", 
     'נתחיל במשימה. המצלמה צריכה לעבור משדה לשדה, ולכן הלוויין צריך להסתובב |thirty| שלושים מעלות, ואז לעצור. בצדדים שלו יש |jets| נחירים קטנים שפולטים גז. הגז |gas| יוצא לצד אחד, והלוויין |push| נדחף לצד השני.', 1.5, 'נתחיל במשימה. המצלמה צריכה לעבור משדה לשדה, ולכן הלוויין צריך להסתובב 30 מעלות, ואז לעצור. בצדדים שלו יש נחירים קטנים שפולטים גז. הגז יוצא לצד אחד, והלוויין נדחף לצד השני.'],
    ['k1', '|fire| We run them for four seconds, |off| and shut them off.', 
     '|fire| נפעיל אותם לארבע שניות, |off| ונכבה{venexabe}.', 1.1],
    ['a2', 'What will happen to the turning now? |guess| Try to guess.', 
     'מה יקרה{yikre} עכשיו לסיבוב? |guess| נסו לנחש.', 4.2],
    ['a3', 'It |goes| keeps going, at exactly the same rate. On Earth, the turning would |earth| die out, because something is always rubbing: the floor, the air, the axle. |here| Here, there is nothing like that. There are |thirty| the thirty degrees we wanted, and the satellite |past| goes right past them.', 
     'הוא |goes| ממשיך, ובדיוק באותו קצב. על כדור הארץ הסיבוב היה |earth| דועך, כי משהו תמיד מחכך: הרצפה, האוויר, הציר. |here| כאן אין שום דבר כזה. הנה |thirty| הגענו לשלושים המעלות שרצינו, והלוויין |past| ממשיך הלאה.', 1.2, 'הוא ממשיך, ובדיוק באותו קצב. על כדור הארץ הסיבוב היה דועך, כי משהו תמיד מחכך: הרצפה, האוויר, הציר. כאן אין שום דבר כזה. הנה הגענו ל-30 המעלות שרצינו, והלוויין ממשיך הלאה.'],
    ['a4', "And that is the first idea. A push doesn't decide |angle| how far the satellite will turn. It decides |rate| how fast. So, in order to stop, we need a |second| second push, exactly as strong as the first, in the opposite direction. Let's try |again| again. One push |start| starts the turn. Then the satellite turns |between| on its own. And an opposite push |stop| stops it, |there| at exactly thirty degrees.", 
     'וזה הרעיון הראשון. דחיפה לא קובעת |angle| כמה הלוויין יסתובב. היא קובעת |rate| באיזה קצב. ולכן, כדי לעצור, צריך דחיפה |second| שנייה, חזקה{xazaka} בדיוק כמו הראשונה, ובכיוון ההפוך. ננסה |again| שוב. דחיפה אחת |start| מתחילה{matxila} את הסיבוב. אחר כך הלוויין מסתובב |between| לבד. ודחיפה הפוכה |stop| עוצרת אותו, |there| בדיוק בשלושים מעלות.', 3.6, 'וזה הרעיון הראשון. דחיפה לא קובעת כמה הלוויין יסתובב. היא קובעת באיזה קצב. ולכן, כדי לעצור, צריך דחיפה שנייה, חזקה בדיוק כמו הראשונה, ובכיוון ההפוך. ננסה שוב. דחיפה אחת מתחילה את הסיבוב. אחר כך הלוויין מסתובב לבד. ודחיפה הפוכה עוצרת אותו, בדיוק ב-30 מעלות.'],
    ['b1', "For the second idea, let's leave the satellite for a moment, and go to the space station. Watch |hands| the hands. When they are |in| close to the body, the turning is fast. When they |out| stretch out to the sides, the turning slows down. |again| And now they are close again, and the turning is fast again. |nobody| Nobody pushed, and nobody braked. So where did the turning |gone| go in the middle?", 
     "בשביל הרעיון השני נעזוב לרגע את הלוויין, ונעבור לתחנת החלל. שימו לב |hands| לידיים. כשהן |in| צמודות לגוף, הסיבוב מהיר. כשהן |out| נפרשות לצדדים, הסיבוב מאט{me'et}. |again| ועכשיו שוב צמודות, והסיבוב שוב מהיר. |nobody| אף אחד לא דחף, ואף אחד לא עצר. אז לאן |gone| נעלם הסיבוב באמצע?", 1.3],
    ['b2', "It didn't go anywhere. When the hands are |far| far out, the body is harder to turn, so it turns |slow| slowly. When they are |near| close in, it is easier to turn, so it is |fast| fast. What doesn't change is |area| the product: how hard it is to turn, times how fast it is turning. This is called |term| angular momentum. You can think of it as |amount| the amount of turning in the body.", 
     'הוא לא נעלם. כשהידיים |far| רחוקות, קשה יותר לסובב את הגוף, ולכן הוא מסתובב |slow| לאט. כשהן |near| קרובות, קל יותר לסובב אותו, ולכן הוא מסתובב |fast| מהר. מה שלא משתנה הוא |area| המכפלה{hamaxpela}: כמה קשה לסובב, כפול כמה מהר מסתובבים. לזה קוראים |term| תנע זוויתי. אפשר לחשוב עליו בתור |amount| כמות הסיבוב שיש בגוף.', 1.4],
    ['b3', "The same thing happens to our satellite. It leaves the rocket |spin| already turning. Then its wings |open| open, and it slows down |half| to half. The rate changed, but |same| the amount of turning did not. And that is the second idea: what happens |inside| inside the satellite can't create turning, and can't erase it either. Only a push |outside| from outside can.", 
     "אותו דבר קורה{kore} בלוויין שלנו. הוא נפרד מהמשגר{mehamashger} |spin| כשהוא כבר מסתובב. ואז הכנפיים |open| נפרשות, והקצב{vehaketsev} יורד |half| לחצי{laxatsi}. הקצב השתנה, אבל |same| כמות הסיבוב לא. וזה הרעיון השני: מה שקורה{shekore} |inside| בתוך הלוויין לא יכול ליצור סיבוב, וגם לא למחוק אותו. רק דחיפה |outside| מבחוץ יכולה.", 3.4],
    ['c1', "Now let's put the two ideas together. Inside the satellite we place |wheel| a wheel, and an electric motor that spins it. At the start |rest| everything is still, so the amount of turning is |zero| zero. Now the motor spins the wheel |spin| one way. But from inside we can't create turning, so the total |sum| has to stay zero. And so the satellite itself |body| turns the other way.", 
     'ועכשיו נחבר את שני הרעיונות. שמים{samim} בתוך הלוויין |wheel| גלגל, ומנוע חשמלי שמסובב{shemesovev} אותו. בהתחלה |rest| הכול עומד, אז כמות הסיבוב היא |zero| אפס. עכשיו המנוע מסובב{mesovev} את הגלגל |spin| לצד אחד. אבל מבפנים{mibifnim} אי אפשר ליצור סיבוב, ולכן הסכום |sum| חייב להישאר אפס. אז הלוויין עצמו |body| מסתובב לצד השני.', 0.8],
    ['c2', 'The wheel is |small| small, so it spins thousands of times a minute. The satellite is |big| big, so it moves slowly and gently, and that is exactly what you need to aim a camera. We have reached |there| thirty degrees. |brake| We stop the wheel, and the satellite stops |both| together with it. No gas, and no fuel. Only |sun| electricity, which comes from the Sun.', 
     'הגלגל |small| קטן, ולכן הוא מסתובב אלפי פעמים בדקה. הלוויין |big| גדול, ולכן הוא זז לאט ובעדינות, וזה בדיוק מה שצריך כדי לכוון{lexaven} מצלמה{matslema}. הגענו |there| לשלושים מעלות. |brake| עוצרים את הגלגל, והלוויין נעצר |both| יחד איתו. בלי גז, ובלי דלק. רק |sun| חשמל, שמגיע מהשמש.', 3.4, 'הגלגל קטן, ולכן הוא מסתובב אלפי פעמים בדקה. הלוויין גדול, ולכן הוא זז לאט ובעדינות, וזה בדיוק מה שצריך כדי לכוון מצלמה. הגענו ל-30 מעלות. עוצרים את הגלגל, והלוויין נעצר יחד איתו. בלי גז, ובלי דלק. רק חשמל, שמגיע מהשמש.'],
    ['r1', "Let's go over it once more. |one| A push sets the rate, so every turn also needs a brake. |two| The amount of turning doesn't change from inside. |three| And because of that, a wheel that spins one way turns the satellite the other way.", 
     'נסכם. |one| דחיפה קובעת את הקצב, ולכן אחרי כל סיבוב צריך גם לבלום. |two| כמות הסיבוב לא משתנה מבפנים{mibifnim}. |three| לכן גלגל שמסתובב לצד אחד מסובב{mesovev} את הלוויין לצד השני.', 1.6],
    ['r2', "Later in this topic you will also meet |ex| Explorer One, a satellite that |flip| flipped over in space without anyone touching it, and you will find out why. And now |turn| it's your turn. In the first demonstration, the nozzles |sim| are in your hands. Give a push, and find out when to |brake| brake, so that you stop at exactly |thirty| thirty degrees.", 
     'בהמשך הנושא תפגשו גם את |ex| אקספלורר אחת, לוויין |flip| שהתהפך בחלל בלי שאיש נגע בו, ותגלו למה. ועכשיו |turn| תורכם. בהדגמה הראשונה אתם |sim| מפעילים את הנחירים. תנו דחיפה, ומצאו מתי צריך |brake| לבלום, כדי לעצור בדיוק |thirty| אחרי שלושים מעלות.', 1.2, 'בהמשך הנושא תפגשו גם את Explorer 1, לוויין שהתהפך בחלל בלי שאיש נגע בו, ותגלו למה. ועכשיו תורכם. בהדגמה הראשונה אתם מפעילים את הנחירים. תנו דחיפה, ומצאו מתי צריך לבלום, כדי לעצור בדיוק אחרי 30 מעלות.']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, D = Math.PI / 180, RATE = 1.45, TB = 30 / RATE, UP = -0.62;

    /* ---- idea 1: the satellite from above, and its rate over time ---- */
    /* seconds of the satellite -> how far it has turned and how fast; tb: when the opposite push starts (null: never) */
    function motion(s, tb) { var p = Math.min(Math.max(s, 0), 4), a = RATE * p * p / 8 + RATE * Math.max(0, Math.min(s, tb == null ? 1e9 : tb) - 4), w = RATE * p / 4; if (tb != null && s > tb) { var d = Math.min(s - tb, 4); a += RATE * d - RATE * d * d / 8; w = RATE * (1 - d / 4); } return [a, w]; }
    function above(a, f1, f2, o) {
      o = o || {}; var ex = [], q = S.turn([0, 0, 1], -a), goal = o.goal || 0; [1, -1].forEach(function (z) { [1, -1].forEach(function (y) {
        ex.push({ id: 'thr', m: 'bell', M: S.mat([0.53, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.05, 0.05, 0.11]), c: '#8d7f74', metal: 0.85, r: 0.35 });
        if (f1 && y < 0 || f2 && y > 0) ex.push({ id: 'plume', m: 'cone', M: S.mat([0.62, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.17, 0.17, 0.95 + 0.06 * Math.sin(F.t * 40)]), k: 7, c: '#7fb6ff', a: 0.6 });
      }); });
      var on = S.turn([0, 0, 1], -30);
      F.sat({ cam: { yaw: 100, pitch: 58, dist: o.dist || 9, fov: 32, at: [0, 0, 0], shift: o.shift || [-0.25, 0.0] }, sat: { wing: 0, fire: f1 ? { t1: 1, t2: 1 } : f2 ? { t3: 1, t4: 1 } : {} }, q: q, stars: 0.5, sun: [0.25, 0.5, -0.85], shine: 0.7, amb: 0.24, map: function (it) { return it.concat(ex); },
        marks: { jet: S.apply(q, [0.62, -0.38, -0.42]), gas: S.apply(q, [1.75, -0.38, -0.42]), goal: S.apply(on, [2.24, 0, UP]), now: S.apply(q, [2.2, 0, UP]) },
        over: function (c, cam) {
          if (o.bare) return; S.path(c, cam, [[0, 0, UP], [2.0, 0, UP]], 'rgba(200,218,245,0.6)', 1.4, [4, 4]);
          if (goal > 0) { c.save(); c.globalAlpha *= goal; S.path(c, cam, [[0, 0, UP], S.apply(on, [2.12, 0, UP])], C.mint, 2.6, [6, 4]); c.restore(); }
          if (o.way > 0) { c.save(); c.globalAlpha *= o.way; window.Lab.ring3(c, cam, [0, 0, UP - 0.12], [0, 0, -1], 1.0, 215, 330, C.sun, 4, true); c.restore(); }
          var arc = [], k; for (k = 0; k <= 40; k++) { var t = -a * k / 40 * D; arc.push([1.7 * Math.cos(t), 1.7 * Math.sin(t), UP]); } S.path(c, cam, arc, C.sun, 3); S.path(c, cam, [[0, 0, UP], S.apply(q, [2.0, 0, UP])], C.sun, 2.4);
        } });
      if (goal > 0 && F.spot.goal) F.text('30 מעלות', F.spot.goal[0], F.spot.goal[1], { s: 46, w: 700, a: 'center', c: C.mint, al: goal });
    }
    var G = { x0: 1130, x1: 1790, y0: 380, y1: 830, T: 44, w: 1.95 }; function gx(T) { return G.x0 + (G.x1 - G.x0) * T / G.T; } function gy(w) { return G.y1 - (G.y1 - G.y0) * w / G.w; }
    /* o: { s, tb: the time of the brake or null, al, opt: the two guesses 0..1, earth: the falling one becomes "on the Earth", here: the level one "in space" } */
    function graph(o) {
      var al = o.al == null ? 1 : o.al, k, p = []; if (al <= 0) return; X.save(); X.globalAlpha *= al;
      F.poly([[G.x0, G.y0 - 24], [G.x0, G.y1], [G.x1, G.y1]], 'rgba(255,255,255,.45)', 3); F.text('קצב הסיבוב', G.x0 - 6, G.y0 - 44, { s: 38, w: 600, a: 'left', c: C.sun }); F.text('הזמן', G.x1, G.y1 + 54, { s: 38, w: 600, c: C.dim });
      function push(a, name, c, q) { if (q <= 0) return; X.save(); X.globalAlpha *= q; X.fillStyle = c; X.fillRect(gx(a), gy(RATE) - 16, gx(4) - gx(0), G.y1 - gy(RATE) + 16); X.restore(); F.text(name, (gx(a) + gx(a + 4)) / 2, gy(RATE) - 34, { s: 38, w: 700, a: 'center', c: C.ice, al: q }); }
      push(0, 'דחיפה', 'rgba(143,227,255,.24)', o.p1 == null ? 1 : o.p1); if (o.p2) push(o.tb, 'דחיפה הפוכה', 'rgba(143,227,255,.24)', o.p2);
      if (o.opt) { var fall = [], flat = [[gx(4), gy(RATE)], [gx(G.T), gy(RATE)]]; for (k = 0; k <= 30; k++) { var T = 4 + (G.T - 4) * k / 30; fall.push([gx(T), gy(RATE * Math.exp(-(T - 4) / 9))]); }
        F.poly(fall, o.earth ? C.coral : C.w, 5, { al: o.opt * (o.here ? 0.45 : 1), dash: [16, 12] }); F.poly(flat, C.w, 5, { al: o.opt * (1 - (o.known || 0)), dash: [16, 12] });
        F.text(o.earth ? 'על כדור הארץ' : 'ידעך לאט?', G.x1, gy(0.36), { s: 46, w: 700, c: o.earth ? C.coral : C.w, al: o.opt * (o.here ? 0.45 : 1) }); F.text(o.here ? 'בחלל' : 'יישאר אותו דבר?', G.x1, gy(RATE) - 34, { s: 46, w: 700, c: o.here ? C.sun : C.w, al: o.opt * (o.here || !o.known ? 1 : 0) }); }
      for (k = 0; k <= 120; k++) { var Q = Math.min(o.s, G.T) * k / 120; p.push([gx(Q), gy(motion(Q, o.tb)[1])]); } if (o.s > 0) { F.poly(p, C.sun, 8, { glow: 10 }); F.dot(p[120][0], p[120][1], 12, C.sun, { glow: 20 }); } X.restore();
    }
    function line(a, b, s, c) { F.say(a, b, [s], { y: 270, s: 62, c: c }); }

    /* ---- idea 2: how hard to turn, times how fast ---- */
    /* o: { hard: 0..1 the width, x, y, al, glow, names: 0..1 } ; the area never changes */
    function box(o) {
      var al = o.al == null ? 1 : o.al, W0 = 300 + 300 * o.hard, H0 = 138000 / W0, x = o.x, y = o.y; if (al <= 0) return [x, y, W0, H0]; X.save(); X.globalAlpha *= al;
      X.fillStyle = 'rgba(127,240,207,' + (0.16 + 0.2 * (o.glow || 0)) + ')'; X.strokeStyle = C.mint; X.lineWidth = 6; X.beginPath(); X.rect(x - W0 / 2, y - H0, W0, H0); X.fill(); X.stroke();
      F.arrow([x, y + 40], [x - W0 / 2, y + 40], C.ice, 6); F.arrow([x, y + 40], [x + W0 / 2, y + 40], C.ice, 6); F.text('כמה קשה לסובב', x, y + 104, { s: 46, w: 700, a: 'center', c: C.ice });
      F.arrow([x + W0 / 2 + 40, y - H0 / 2], [x + W0 / 2 + 40, y - H0], C.sun, 6); F.arrow([x + W0 / 2 + 40, y - H0 / 2], [x + W0 / 2 + 40, y], C.sun, 6); F.text('כמה', x + W0 / 2 + 70, y - H0 / 2 - 8, { s: 46, w: 700, a: 'left', c: C.sun }); F.text('מהר', x + W0 / 2 + 70, y - H0 / 2 + 46, { s: 46, w: 700, a: 'left', c: C.sun });
      if (o.name > 0) F.text('כמות הסיבוב', x, y - H0 / 2 + 16, { s: 46, w: 700, a: 'center', c: C.mint, al: o.name }); X.restore(); return [x, y, W0, H0];
    }
    /* our satellite, free, with its wings at a share u of their length */
    function free(u, a, o) { F.sat(Object.assign({ stars: 0.6, sat: { wing: 0 }, map: function (it) { return window.Lab.wings(it, Math.max(0.04, u)); }, q: S.turn([0, 0, 1], a), cam: { yaw: 60, pitch: 38, dist: 8.4, fov: 34, at: [0, 0, 0], shift: [-0.24, 0.03] }, sun: [0.35, 0.55, -0.75], shine: 0.7, amb: 0.24 }, o)); }

    /* ---- idea 3: the satellite as glass, with one wheel ---- */
    /* o: { body: how far the body has turned, wh: how far the wheel has, w: 0..1 the speed of the wheel, goal: 0..1, shift, dist, a1, a2: the two arrows 0..1 } */
    function glass(o) {
      var q = S.turn([0, 0, 1], -o.body), on = S.turn([0, 0, 1], -30), T = [0.34, 0.34, 0.1];
      F.sat({ stars: 0.5, sat: { wing: 0, open: 1, hide: { w1: 1, w2: 1, w3: 1, w4: 1, tank: 1, battery: 1, computer: 1, gyro: 1, tx: 1, rodx: 1, rody: 1, rodz: 1, tube: 1 } }, q: q, cam: { yaw: 58, pitch: 42, dist: o.dist || 7.5, fov: 34, at: [0, 0, 0], shift: o.shift || [-0.22, -0.02] }, sun: [0.35, 0.55, -0.75], shine: 0.6, amb: 0.26,
        map: function (it) { return it.concat([{ id: 'big', m: 'rod', M: S.mat([0, 0, 0], S.turn([0, 0, 1], o.wh + o.body), T), k: 5, rep: [8, 1], c: '#e6d3a6', metal: 0.6, r: 0.35, sz: T }, { id: 'big', m: 'ring', M: S.mat([0, 0, 0], null, [0.34, 0.34, 0.9]), c: '#ffcf6b', metal: 0.7, r: 0.3 }, { id: 'ax', m: 'rod', M: S.mat([0, 0, 0], null, [0.03, 0.03, 1.1]), c: '#9aa3b0', metal: 0.8, r: 0.3 }]); },
        marks: { wheel: S.apply(q, [0.1, 0.34, 0]), goal: S.apply(on, [1.82, 0, UP]) },
        over: function (c, cam) {
          if (o.bare) return; if (o.goal > 0) { c.save(); c.globalAlpha *= o.goal; S.path(c, cam, [[0, 0, UP], [1.45, 0, UP]], 'rgba(200,218,245,0.6)', 1.4, [4, 4]); S.path(c, cam, [[0, 0, UP], S.apply(on, [1.5, 0, UP])], C.mint, 2.6, [6, 4]); S.path(c, cam, [[0, 0, UP], S.apply(q, [1.4, 0, UP])], C.ice, 2.6); c.restore(); }
          if (o.a1 > 0) { c.save(); c.globalAlpha *= o.a1; window.Lab.ring3(c, cam, [0, 0, -0.14], [0, 0, 1], 0.5, 20, 60 + 230 * o.w, C.sun, 4, true); c.restore(); }
          if (o.a2 > 0) { c.save(); c.globalAlpha *= o.a2; window.Lab.ring3(c, cam, [0, 0, -0.98], [0, 0, -1], 1.0, 200, 225 + 95 * o.w, C.ice, 4, true); c.restore(); }
        } });
      if (o.goal > 0 && F.spot.goal) F.text('30 מעלות', F.spot.goal[0] - 30, F.spot.goal[1] - 26, { s: 42, w: 700, a: 'center', c: C.mint, al: o.goal });
    }
    /* what turns to one side and what to the other, from a middle line */
    function bars(o) {
      var M = 1470, L = 310; [['הגלגל', o.w, C.sun, 400, o.a1], ['הלוויין', -o.w, C.ice, 560, o.a2]].forEach(function (g) {
        var al = o.al * g[4]; F.text(g[0], 1790, g[3] - 34, { s: 50, w: 700, c: g[2], al: al }); X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(M - L, g[3], 2 * L, 30); X.fillStyle = g[2]; X.fillRect(Math.min(M, M + L * g[1]), g[3], Math.abs(L * g[1]), 30); X.fillStyle = '#fff'; X.fillRect(M - 3, g[3] - 14, 6, 58); X.restore();
      });
      F.text('יחד: אפס', M, 760, { s: 84, w: 800, a: 'center', c: C.mint, al: o.al * o.sum }); F.text('כמות הסיבוב', M, 830, { s: 44, w: 500, a: 'center', c: C.ink, al: o.al * o.sum });
    }

    /* Explorer 1: a rod with four whip antennas */
    function rod() {
      var it = [], k; function part(M, o) { it.push(Object.assign({ M: M, sz: [1, 1, 1] }, o)); }
      part(S.mat([0, 0, 0], null, [0.15, 0.15, 1.9]), { m: 'rod', c: '#e9edf2', r: 0.4, metal: 0.3 }); part(S.mat([0, 0, 0.96], null, [0.15, 0.15, 0.01]), { m: 'rod', c: '#9aa3b0' }); part(S.mat([0, 0, 1.45], S.turn([1, 0, 0], 180), [0.15, 0.15, 0.5]), { m: 'cone', c: '#d8dde4', r: 0.4, metal: 0.4 });
      [-0.55, 0.1, 0.62].forEach(function (z) { part(S.mat([0, 0, z], null, [0.153, 0.153, 0.12]), { m: 'rod', k: 5, rep: [4, 1], c: '#2d3440' }); });
      for (k = 0; k < 4; k++) { var a = S.turn([0, 0, 1], k * 90); part(S.mat(S.apply(a, [0.65, 0, 0.2]), S.mul(a, S.turn([0, 1, 0], 90)), [0.012, 0.012, 1.0]), { m: 'rod', c: '#dfe5ee', metal: 0.8, r: 0.3 }); }
      return it;
    }

    /* the three ideas as three round windows: a list at the start, the same list at the end */
    var THREE = [['1', 'דחיפה', 'קובעת קצב'], ['2', 'מבפנים', 'שום דבר לא משתנה'], ['3', 'גלגל לצד אחד,', 'לוויין לצד השני']];
    function windows(on, o) {
      o = o || {}; var R = 176, Y = o.y || 430, g = o.wait || 0; if (g > 0) [1220, 680].forEach(function (x, i) { F.arrow([x + 60, Y], [x - 50, Y], 'rgba(255,255,255,.5)', 5, { al: g }); });
      [1500, 960, 420].forEach(function (x, i) {
        var p = on[i]; if (g > 0 && p < 1) { X.save(); X.globalAlpha *= g * (1 - p); X.beginPath(); X.arc(x, Y, R * 0.92, 0, 7); X.fillStyle = 'rgba(255,255,255,.05)'; X.fill(); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.6)'; X.stroke(); X.restore(); F.text(String(i + 1), x, Y + 44, { s: 130, w: 700, a: 'center', c: C.dim, al: g * (1 - p) }); }
        if (p <= 0) return; X.save(); X.globalAlpha *= p; var c = [x, Y, R * (0.92 + 0.08 * F.eo(p))], sh = [(x - 960) / 1920, (Y - 540) / 1080];
        F.window(c, function () { X.fillStyle = '#0a1430'; X.fillRect(x - R, Y - R, 2 * R, 2 * R);
          if (i === 0) above(14 + 6 * Math.sin(F.t * 0.5), Math.sin(F.t * 2.2) > 0.2, false, { bare: true, dist: 15, shift: sh });
          else if (i === 1) { var im = F.img('clip:arms/00' + '132'); if (im) { var z = 2 * R / im.naturalHeight * 1.12, w = im.naturalWidth * z, h = im.naturalHeight * z; X.drawImage(im, x - w * 0.36, Y - h * 0.47, w, h); } }
          else glass({ body: F.t * 4 % 360, wh: F.t * 200, w: 0.7, goal: 0, bare: true, dist: 9.4, shift: sh });
        }, { c: o.lit === i ? C.sun : 'rgba(255,255,255,.85)' }); X.restore();
        F.text((o.short ? '' : THREE[i][0] + '. ') + (o.names ? o.names[i][0] : THREE[i][1]), x, Y + R + 84, { s: 54, w: 700, a: 'center', al: p }); F.text(o.names ? o.names[i][1] : THREE[i][2], x, Y + R + 148, { s: 54, w: o.names ? 700 : 700, a: 'center', al: p });
      });
    }

    var PUSH = function () { return 4 * F.lin('k1.fire', 'k1.off+0.5'); }, slope = function () { return (TB + 2 - 4) / (F.at('a3.thirty') - F.at('a3.goes')); };
    return [
      /* ---- where we are, and the way to the answer ---- */
      { a: 0, fi: 0.9, draw: function () {
        var u = F.t; F.clip('ocean', { speed: 0.5, y: 0.05 }); F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.8), S.turn([1, 0, 0], 4)), cam: { yaw: 130 - u, pitch: 14, dist: 8.2, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.shade('r', 0.72);
        F.title(0.3, 's0.floor-0.3', 'פרק 4 · נושא 2', ['איך מסובבים', 'דבר שמרחף'], { y: 470, s: 118 }); F.say('s0.floor-0.1', 999, ['אין רצפה לדחוף'], { y: 460, s: 72 }); F.say('s0.air-0.1', 999, ['אין אוויר שיעצור'], { y: 570, s: 72 });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () {
        F.space(); F.text('שלושה רעיונות, כל אחד נשען על הקודם', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) });
        windows([F.io('s1.one-0.2', null, 0.6), F.io('s1.two-0.2', null, 0.6), F.io('s1.wheel-0.2', null, 0.6)], { y: 480, wait: F.io('s1', null, 0.8), names: [['מה עושה', 'דחיפה'], ['מה לא משתנה', 'מבפנים'], ['גלגל שמסובב', 'לוויין שלם']] });
      } },
      /* ---- 1. a push sets a rate ---- */
      { a: 'a1-0.4', fi: 0.9, open: [1500, 480, 176], draw: function () {
        var t = F.t, go = F.at('a3.goes'), s = t < F.at('k1.fire') ? 0 : t < go ? PUSH() : 4 + (t - go) * slope(), m = motion(s, null), f = t > F.at('k1.fire') && s < 4 || t > F.at('a1.gas') - 0.1 && t < F.at('k1.fire') - 0.5; F.space(); above(m[0], f, false, { goal: F.io('a1.thirty-0.4', null, 0.7), way: F.io('a1.push-0.2', 'k1.fire-0.4', 0.5, 0.4) });
        var gas = F.io('a1.gas-0.1', 'k1.fire-0.5', 0.4, 0.3); if (gas > 0 && F.spot.jet) F.arrow([F.spot.jet[0] + 60, F.spot.jet[1] - 60], [F.spot.gas[0] + 60, F.spot.gas[1] - 60], C.ice, 9, { al: gas });
        line('a1+0.3', 'a1.jets-0.3', 'המשימה: 30 מעלות, ואז לעצור'); if (F.spot.jet) { F.tag('a1.jets-0.2', 'k1.fire-0.3', 'נחיר', F.spot.jet, [F.spot.jet[0] + 150, F.spot.jet[1] + 190], { s: 50 }); }
        F.say('a1.gas-0.15', 'k1.fire-0.4', ['הגז לצד אחד,'], { y: 470, s: 72, c: C.ice }); F.say('a1.push-0.15', 'k1.fire-0.4', ['הלוויין לצד השני'], { y: 570, s: 72 });
        graph({ s: s, tb: null, al: F.io('k1.fire-0.4', null, 0.6), opt: F.io('a2-0.2', null, 0.6), known: F.io('a3.goes', null, 0.5), earth: t > F.at('a3.earth') - 0.2, here: t > F.at('a3.here') - 0.2 });
        line('k1.off', 'a2-0.2', 'הנחירים כבויים'); line('a2', 'a3-0.1', 'מה יקרה עכשיו לסיבוב?', C.sun); line('a3.goes', 'a3.earth-0.3', 'הקצב לא משתנה'); line('a3.earth', 'a3.here-0.2', 'משהו מחכך, והסיבוב דועך', C.coral); line('a3.here', 'a3.past-0.2', 'שום דבר לא מחכך'); line('a3.past-0.1', 'a4-0.2', 'עברנו את 30, וממשיכים');
      } },
      { a: 'a4-0.4', fi: 0.8, draw: function () {
        var t = F.t, n = F.at('a4.start'), s = t < n ? 0 : t < F.at('a4.between-0.2') ? 4 * F.lin('a4.start', 'a4.between-0.2') : t < F.at('a4.stop') ? 4 + (TB - 4) * F.lin('a4.between-0.2', 'a4.stop') : TB + 4 * F.lin('a4.stop', 'a4.there+0.3'), m = motion(s, TB), two = F.io('a4.second-0.2', null, 0.7);
        F.space(); above(m[0], s > 0 && s < 4, s > TB && s < TB + 4, { goal: 1 }); graph({ s: s, tb: TB, al: F.io('a4.second-0.6', null, 0.7), p2: two });
        F.say('a4.angle-0.5', 'a4.second-0.7', ['לא קובעת', 'כמה מעלות'], { y: 430, s: 84, c: C.dim }); F.say('a4.rate-0.4', 'a4.second-0.7', ['קובעת קצב'], { y: 670, s: 104, c: C.sun });
        line('a4.second', 'a4.again-0.2', 'כדי לעצור: דחיפה הפוכה'); line('a4.start', 'a4.between-0.2', 'דחיפה מתחילה'); line('a4.between', 'a4.stop-0.2', 'מסתובב לבד'); line('a4.stop', 'a4.end+0.5', 'דחיפה הפוכה עוצרת');
        F.rule('a4.end+0.7', 999, ['דחיפה קובעת קצב.', 'רק דחיפה הפוכה עוצרת.'], { cs: [null, C.sun] });
      } },
      /* ---- 2. nothing inside makes a turn, or erases it ---- */
      { a: 'b1-0.4', fi: 0.9, open: [960, 480, 176], draw: function () {
        var c = F.key([['b1-0.4', { v: 2.2 }], ['b1.in-0.2', { v: 2.9, ease: 'lin' }], ['b1.out-0.1', { v: 6.1, ease: 'lin' }], ['b1.again-0.1', { v: 8.0, ease: 'lin' }], ['b1.again+3.6', { v: 11.6, ease: 'lin' }], ['b2', { v: 14.2, ease: 'lin' }]]).v; F.clip('arms', { from: c, a: F.t, z: 1.12, x: 1, y: 0.2 }); F.shade('r', 0.8);
        F.say('b1.hands-0.1', 'b1.in-0.2', ['שימו לב', 'לידיים'], { y: 440, s: 84 }); F.say('b1.in', 'b1.out-0.2', ['ידיים צמודות:', 'מהר'], { y: 440, s: 84, cs: [null, C.sun] }); F.say('b1.out', 'b1.again-0.2', ['ידיים פרושות:', 'לאט'], { y: 440, s: 84, cs: [null, C.sun] }); F.say('b1.again', 'b1.nobody-0.2', ['ידיים צמודות:', 'מהר'], { y: 440, s: 84, cs: [null, C.sun] });
        F.say('b1.nobody', 'b1.gone-0.3', ['אף אחד לא דחף', 'ולא עצר'], { y: 440, s: 84 }); F.say('b1.gone-0.1', 999, ['לאן נעלם', 'הסיבוב באמצע?'], { y: 440, s: 84, c: C.sun });
      } },
      { a: 'b2-0.4', fi: 0.8, draw: function () {
        var far = F.key([['b2', { h: 0.5 }], ['b2.far-0.3', { h: 0.5 }], ['b2.slow', { h: 1 }], ['b2.near-0.3', { h: 1 }], ['b2.fast', { h: 0 }], ['b2.area-0.2', { h: 0 }], ['b2.area+1.6', { h: 1 }], ['b2.term-1.2', { h: 0.2 }], ['b2.term+0.4', { h: 0.5 }]]).h, W = [430, 560, 250]; F.space();
        /* the two moments of the same footage */
        [0, 1].forEach(function (i) { var im = F.img('clip:arms/' + (i ? '00392' : '00132')), al = F.clamp(i ? (far - 0.35) / 0.3 : 1); if (!im || al <= 0) return; X.save(); X.globalAlpha *= al; F.window(W, function () { var z = 2 * W[2] / im.naturalHeight * 1.12, w = im.naturalWidth * z, h = im.naturalHeight * z; X.drawImage(im, W[0] - w * (i ? 0.40 : 0.37), W[1] - h * 0.47, w, h); }); X.restore(); });
        F.text(far > 0.5 ? 'ידיים רחוקות' : 'ידיים קרובות', W[0], W[1] + W[2] + 72, { s: 48, w: 600, a: 'center', al: F.io('b2.far-0.2', 'b2.area-0.2') });
        box({ hard: far, x: 1230, y: 810, al: F.io('b2.far-0.5', null, 0.8), glow: F.io('b2.area', 'b2.term'), name: F.io('b2.amount-0.2', null, 0.6) }); F.say('b2.slow-0.1', 'b2.near-0.3', ['קשה לסובב, אז לאט'], { y: 270, s: 62 }); F.say('b2.fast-0.1', 'b2.area-0.3', ['קל לסובב, אז מהר'], { y: 270, s: 62 }); F.say('b2.area', 'b2.term-0.3', ['השטח לא משתנה'], { y: 270, s: 62, c: C.mint });
        F.say('b2.term-0.1', 999, ['תנע זוויתי = כמות הסיבוב'], { y: 270, s: 66, c: C.mint });
      } },
      { a: 'b3-0.4', fi: 0.8, draw: function () {
        /* three turns a minute with the wings folded, 1.45 with the wings open; the film runs four times faster than life */
        var u = F.go('b3.open-0.2', 'b3.half+0.6'), t0 = F.at('b3-0.4'), I = 58 + 62 * u, k, a = 0, n = 60, dt = (F.t - t0) / n; for (k = 0; k < n; k++) { var tk = t0 + (k + 0.5) * dt, uk = F.eio((tk - F.at('b3.open-0.2')) / (F.at('b3.half+0.6') - F.at('b3.open-0.2'))); a += 18 * 58 / (58 + 62 * uk) * 4 * dt; }
        F.space(); free(u, a); var b = box({ hard: u, x: 1230, y: 810, glow: F.io('b3.same-0.2', 'b3.inside', 0.5), name: 1, al: F.io('b3.spin-0.3', null, 0.8) });
        line('b3.spin', 'b3.open-0.2', 'כנפיים מקופלות: מהר'); line('b3.open', 'b3.same-0.4', 'כנפיים פרושות: חצי מהקצב'); line('b3.same-0.1', 'b3.inside-0.3', 'כמות הסיבוב נשארה', C.mint);
        line('b3.inside', 'b3.outside-0.3', 'מבפנים: שום דבר לא משתנה', C.mint); line('b3.outside-0.1', 'b3.end+0.5', 'רק דחיפה מבחוץ תשנה אותה', C.coral); F.text('דחיפה', b[0] - b[2] / 2 - 125, b[1] - b[3] / 2 - 44, { s: 46, w: 700, a: 'center', c: C.coral, al: F.io('b3.outside-0.1', null, 0.4) }); F.arrow([b[0] - b[2] / 2 - 230, b[1] - b[3] / 2], [b[0] - b[2] / 2 - 20, b[1] - b[3] / 2], C.coral, 14, { al: F.io('b3.outside-0.1', null, 0.4) });
        F.rule('b3.end+0.6', 999, ['מבפנים אי אפשר ליצור סיבוב,', 'ואי אפשר למחוק אותו.'], { cs: [null, C.sun] });
      } },
      /* ---- 3. a wheel turns the body the other way ---- */
      { a: 'c1-0.4', fi: 0.9, open: [420, 480, 176], draw: function () {
        /* the wheel is up to speed in 1.6 s, and the body then turns 30 degrees by the word "there" */
        var t = F.t, a = F.at('c1.spin'), b = F.at('c2.brake+0.2'), up = 1.6, dn = 1.2, w = t < a ? 0 : t < a + up ? (t - a) / up : t < b ? 1 : Math.max(0, 1 - (t - b) / dn), area = function (t) { return t < a ? 0 : t < a + up ? (t - a) * (t - a) / 2 / up : t < b ? up / 2 + t - a - up : up / 2 + b - a - up + Math.min(t - b, dn) - Math.pow(Math.min(t - b, dn), 2) / 2 / dn; }, full = up / 2 + b - a - up + dn / 2, body = 30 * area(t) / full, wh = 300 * area(t);
        F.space(); glass({ body: body, wh: wh, w: w, goal: F.io('c2.small-0.4', null, 0.8), a1: F.io('c1.spin', 'c2.brake+0.9', 0.4, 0.5), a2: F.io('c1.spin+0.3', 'c2.brake+0.9', 0.4, 0.5) }); if (F.spot.wheel) F.tag('c1.wheel-0.2', 'c1.rest-0.2', 'גלגל ומנוע חשמלי', F.spot.wheel, [1120, 470], { s: 56, a: 'left' });
        bars({ w: w, al: F.io('c1.rest-0.1', 'c2.sun-0.4', 0.7, 0.5), a1: 1, a2: 1, sum: F.io('c1.zero-0.2', null, 0.5) });
        line('c1.rest', 'c1.spin-0.3', 'הכול עומד'); line('c1.spin', 'c1.sum-0.4', 'הגלגל לצד אחד', C.sun); line('c1.sum-0.2', 'c1.body-0.4', 'הסכום חייב להישאר אפס', C.mint); line('c1.body-0.2', 'c2-0.1', 'הלוויין לצד השני', C.ice);
        line('c2.small', 'c2.big-0.4', 'הגלגל: אלפי סיבובים בדקה', C.sun); line('c2.big-0.2', 'c2.there-0.4', 'הלוויין: 2 מעלות בשנייה', C.ice); line('c2.there-0.2', 'c2.both-0.4', 'עוצרים את הגלגל', C.sun); line('c2.both-0.2', 'c2.sun-0.5', 'גם הלוויין נעצר', C.ice);
        F.say('c2.sun-0.2', 'c2.end+0.5', ['בלי גז,', 'בלי דלק.', 'רק חשמל.'], { y: 420, s: 92, cs: [null, null, C.sun] });
        F.rule('c2.end+0.6', 999, ['הגלגל לצד אחד,', 'הלוויין לצד השני.'], { cs: [C.sun, C.ice] });
      } },
      /* ---- the three together, and over to the learner ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t; F.space(); windows([F.io('r1.one-0.3', null, 0.6), F.io('r1.two-0.3', null, 0.6), F.io('r1.three-0.3', null, 0.6)], { y: 480, wait: F.io('r1-0.3', null, 0.6), lit: t < F.at('r1.two-0.2') ? 0 : t < F.at('r1.three-0.2') ? 1 : 2, names: [['דחיפה קובעת קצב,', 'ובלימה עוצרת'], ['מבפנים, כמות', 'הסיבוב לא משתנה'], ['גלגל לצד אחד,', 'לוויין לצד השני']] }); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('r2'); F.clip('night', { speed: 0.5, y: 0.1, patch: [['#060304', [-0.02, 0.17], [0.14, 0.185], [0.32, 0.235], [0.32, 0.285], [0.14, 0.255], [-0.02, 0.245]]] });
        F.sat({ sat: null, stars: 0, items: S.move(rod(), [0, 0, 0], S.mul(S.turn([0, 0, -1], 40 + u * 80), S.mul(S.turn([0, 1, 0], 90), S.turn([0, 0, 1], 20)))), cam: { yaw: 52 + u, pitch: 34, dist: 6.4, fov: 32, at: [0, 0, 0], shift: [-0.16, -0.03] }, sun: [0.55, 0.45, -0.7] }); F.shade('r', 0.66);
        F.say('r2.ex-0.2', 'r2.turn-0.5', ['Explorer 1', 'התהפך,', 'ואיש לא נגע בו'], { y: 440, s: 84 }); F.text('בהמשך הנושא', 1790, 320, { s: 44, w: 500, c: C.dim, al: F.io('r2+0.2', 'r2.turn-0.5') });
      } },
      { a: 'r2.turn-0.5', fi: 0.9, open: [960, 500, 60], draw: function () {
        var s = F.t < F.at('r2.sim') ? 0 : 1; F.space(); above(motion((F.t - F.at('r2.sim')) * 5, TB)[0], F.t > F.at('r2.sim') && F.t < F.at('r2.sim+0.8'), false, { goal: 1, shift: [-0.17, 0.0] }); F.say('r2.turn-0.1', 999, ['עכשיו תורכם'], { y: 400, s: 116 }); F.say('r2.sim', 999, ['תנו דחיפה.'], { y: 560, s: 68 }); F.say('r2.brake-0.3', 999, ['מתי בולמים,'], { y: 650, s: 68 }); F.say('r2.thirty-0.6', 999, ['כדי לעצור ב-30?'], { y: 740, s: 68, c: C.mint });
      } }
    ];
  }
});
