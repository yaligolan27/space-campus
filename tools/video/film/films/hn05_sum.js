/* Chapter 5, the closing film: the two questions of the opening get their answers, one after the other. Only then Skylab again, as two chains of causes: what went
   wrong (less heat went out) and what put it right (less heat came in), each link with the topic that explains it. Voice alone: no music and no effects under words. */
FILM({
  name: 'סיום הפרק: התשובות, ואיך הצילו את Skylab',
  about: 'סיום פרק 5: איך חום נכנס ויוצא בלי אוויר, איך קובעים את הטמפרטורה של לוויין, מה קרה לתחנת החלל Skylab, ולמה חתיכת בד דקה הספיקה',
  sources: ['NASA SP-4208: Living and Working in Space, A History of Skylab, chapter 14', 'NASA SP-400: Skylab, Our First Space Station', 'NASA, Earth in 4K (jsc2023m000111)'],
  clips: {
    cities: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2897.5, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'סיום פרק 5 · השאלה הראשונה', 'איך חום נכנס ויוצא בלי אוויר'], ['a2-0.4', 'סיום פרק 5', 'למה הטמפרטורה נעצרת'], ['a3-0.4', 'סיום פרק 5 · השאלה השנייה', 'איך קובעים את הטמפרטורה'], ['b1-0.4', 'סיום פרק 5 · דוגמה', 'מה קרה ל-Skylab'],
    ['b3-0.4', 'סיום פרק 5 · דוגמה', 'למה חתיכת בד הספיקה'], ['r1-0.4', 'סיום פרק 5', 'מה מחכה בפרק הבא'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'This is the end of chapter five. At the beginning we asked two questions: |q1| how does heat get in and out, when there is no air? |q2| And how do you keep a satellite at exactly the temperature you want? Now we can put the answers together. Then we will go back to |sky| Skylab, and see why a thin piece of cloth was enough.',
      'הגענו לסוף פרק חמש. בתחילת הפרק שאלנו שתי שאלות: |q1| איך חום נכנס ויוצא, כשאין אוויר? |q2| ואיך גורמים ללוויין להישאר בדיוק בטמפרטורה שאנחנו רוצים? עכשיו אפשר לחבר את התשובות. ואחר כך נחזור אל |sky| סקיילאב, ונבין למה חתיכת בד דקה הספיקה.', 1.0,
      'הגענו לסוף פרק 5. בתחילת הפרק שאלנו שתי שאלות: איך חום נכנס ויוצא, כשאין אוויר? ואיך גורמים ללוויין להישאר בדיוק בטמפרטורה שאנחנו רוצים? עכשיו אפשר לחבר את התשובות. ואחר כך נחזור אל Skylab, ונבין למה חתיכת בד דקה הספיקה.'],
    ['a1', "Let's start with the first question. Without air, there is only one thing that can bring heat in and carry it out: |light| light. |sun| The light of the Sun and of the Earth brings heat from outside, and the electronics make more of it |parts| inside. On the way out, every warm wall sends |out| out light that our eyes can't see, and this light carries heat away. The hotter the wall, the |more| more heat goes out.",
      'נתחיל בשאלה הראשונה. בלי אוויר, רק דבר אחד יכול להכניס חום ולהוציא חום: |light| אור. |sun| האור של השמש ושל כדור הארץ מביא חום מבחוץ, והמכשירים |parts| מייצרים עוד חום בפנים. ובדרך החוצה, כל דופן חמה שולחת |out| אור שהעין לא רואה, והאור הזה לוקח איתו חום. ככל שהדופן חמה יותר, |more| יוצא ממנה יותר חום.', 1.5],
    ['a2', "That is why the temperature |stops| settles by itself, exactly where as much heat goes out as comes in. This is the |bath| bath from the opening film. We don't choose the height of the water. We only choose the |tap| tap, and the |hole| hole.",
      'לכן הטמפרטורה |stops| נעצרת לבד, בדיוק במקום שבו יוצא כל מה שנכנס. זאת |bath| האמבטיה מסרטון הפתיחה: את גובה המים אנחנו לא קובעים. אנחנו קובעים רק את |tap| הברז, ואת |hole| החור.', 1.5],
    ['a3', 'This also answers the second question. Most of the satellite is |wrap| wrapped in a blanket, so that the Sun and the Earth hardly change anything. One side |open| stays open. This is the radiator. Its coating takes in little sunlight, and gives out a lot of heat. Its |size| size fits the hot day, when everything is working. And on the |cold| cold day, when almost everything is off, heaters add what is missing.',
      'זאת גם התשובה לשאלה השנייה. את רוב הלוויין |wrap| עוטפים בשמיכה, כדי שהשמש וכדור הארץ כמעט לא ישפיעו עליו. צד אחד |open| נשאר חשוף. זה המקרן. הציפוי שלו קולט מעט אור שמש, ומוציא הרבה חום. |size| הגודל שלו מתאים ליום החם, כשכל המכשירים עובדים. |cold| וביום הקר, כשכמעט הכול כבוי, המחממים משלימים את מה שחסר.', 4.5],
    ['b1', 'And now we can explain what happened to |sky| Skylab, step by step. One minute after launch, the rushing air |torn| tore off its shield. The shield carried the coating that was supposed to set the temperature. Under it there was only a |gold| golden wall.',
      'ועכשיו אפשר להסביר מה קרה |sky| לתחנת החלל סקיילאב, צעד אחרי צעד. דקה אחרי השיגור{hashigur}, זרם האוויר |torn| תלש ממנה את המגן. על המגן היה הציפוי שנועד לקבוע את הטמפרטורה. מתחתיו הייתה רק |gold| דופן זהובה.', 1.0,
      'ועכשיו אפשר להסביר מה קרה לתחנת החלל Skylab, צעד אחרי צעד. דקה אחרי השיגור, זרם האוויר תלש ממנה את המגן. על המגן היה הציפוי שנועד לקבוע את הטמפרטורה. מתחתיו הייתה רק דופן זהובה.'],
    ['b2', 'Gold takes in only a |little| small part of the sunlight, and that sounds good. But it lets |less| almost no heat out. So less heat went out than came in, and the wall got |warm| warmer and warmer, until it was hot enough to send out everything that came in. That happened at about a hundred and |wall| fifty degrees. Inside the station it was |fifty| fifty-four.',
      'זהב קולט |little| רק חלק קטן מאור השמש, וזה נשמע טוב. אבל הוא |less| כמעט לא נותן לחום לצאת. לכן יצא פחות חום ממה שנכנס, והדופן |warm| התחממה עוד ועוד, עד שהייתה חמה מספיק כדי להוציא את כל מה שנכנס. זה קרה בערך |wall| במאה וחמישים מעלות. ובתוך התחנה היו |fifty| חמישים וארבע.', 1.6,
      'זהב קולט רק חלק קטן מאור השמש, וזה נשמע טוב. אבל הוא כמעט לא נותן לחום לצאת. לכן יצא פחות חום ממה שנכנס, והדופן התחממה עוד ועוד, עד שהייתה חמה מספיק כדי להוציא את כל מה שנכנס. זה קרה בערך ב-150 מעלות. ובתוך התחנה היו 54.'],
    ['b3', 'After ten days, the astronauts opened a |shade| sunshade above the golden wall. Now the cloth receives the sunlight, and sends most of the heat back to space. The heat that reaches the wall |half| falls by almost half. So more heat goes out than comes in, and the wall |cools| cools down, until the two are equal again. By the next morning it was |colder| fifty-five degrees colder, and within a few |days| days it was pleasant inside.',
      'אחרי עשרה ימים, האסטרונאוטים פרשו |shade| שמשייה מעל הדופן הזהובה. עכשיו הבד מקבל את אור השמש, ואת רוב החום הוא מחזיר לחלל. החום שמגיע אל הדופן |half| יורד כמעט בחצי. לכן יוצא יותר חום ממה שנכנס, והדופן |cools| מתקררת, עד שיוצא שוב בדיוק מה שנכנס. עד הבוקר שלמחרת היא הייתה קרה יותר |colder| בחמישים וחמש מעלות, ותוך כמה |days| ימים היה בתחנה נעים.', 1.6,
      'אחרי 10 ימים, האסטרונאוטים פרשו שמשייה מעל הדופן הזהובה. עכשיו הבד מקבל את אור השמש, ואת רוב החום הוא מחזיר לחלל. החום שמגיע אל הדופן יורד כמעט בחצי. לכן יוצא יותר חום ממה שנכנס, והדופן מתקררת, עד שיוצא שוב בדיוק מה שנכנס. עד הבוקר שלמחרת היא הייתה קרה יותר ב-55 מעלות, ותוך כמה ימים היה בתחנה נעים.'],
    ['b4', 'So the cloth did not |cool| cool the station. It did not even repair what had gone wrong: the wall under it was |still| still golden, and still let almost no heat out. The cloth only made what comes |in| in smaller. The balance did the |rest| rest.',
      'אז הבד |cool| לא קירר את התחנה. הוא אפילו לא תיקן את מה שהתקלקל: הדופן שמתחתיו |still| נשארה זהובה, ועדיין כמעט לא נתנה לחום לצאת. הבד רק הקטין |in| את מה שנכנס. המאזן עשה |rest| את השאר.', 4.4],
    ['r1', 'So now our satellite has electricity, it holds its direction, and its temperature is right. But nobody on the ground has seen a single |picture| picture yet. All the pictures are still up there, sometimes more than two thousand kilometers |far| away, on a satellite that moves seven and a half kilometers every |fast| second. How do you bring them down in |ten| ten minutes? That is the next chapter.',
      'אז ללוויין שלנו יש חשמל, הוא יודע לשמור על כיוון, והטמפרטורה שלו מתאימה. אבל אף אחד על הקרקע עוד לא ראה |picture| אפילו תמונה אחת. כל התמונות עדיין שם למעלה, |far| לפעמים במרחק של יותר מאלפיים קילומטרים, על לוויין שעובר |fast| שבעה וחצי קילומטרים בכל שנייה. איך מורידים אותן לקרקע |ten| בעשר דקות? על זה נלמד בפרק הבא.', 1.5,
      'אז ללוויין שלנו יש חשמל, הוא יודע לשמור על כיוון, והטמפרטורה שלו מתאימה. אבל אף אחד על הקרקע עוד לא ראה אפילו תמונה אחת. כל התמונות עדיין שם למעלה, לפעמים במרחק של יותר מ-2,000 ק"מ, על לוויין שעובר 7.5 ק"מ בכל שנייה. איך מורידים אותן לקרקע ב-10 דקות? על זה נלמד בפרק הבא.'],
    ['r2', "But before that, |you| it's your turn. First, connect the |map| concept map of this chapter. Then help a customer who wants to take |double| twice as many pictures, and check what happens on the |cold| cold day.",
      'אבל לפני זה, |you| תורכם. קודם חברו את |map| מפת המושגים של הפרק. ואחר כך עזרו ללקוח שרוצה לצלם |double| פי שניים, ובדקו מה קורה |cold| ביום הקר.', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, P = window.Parts, X = F.x, HOT = '#ff8a4c', RED = '#ff9447', SUN = '#ffd36b', OUT = ['battery', 'computer', 'camera', 'tx'];
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
    function tc(v) { return mix(H.rgb(v), [255, 255, 255], F.clamp((-20 - v) / 100) * 0.45 + F.clamp((8 - v) / 30) * 0.25); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }

    /* our satellite as glass: the color is its temperature. T: degrees; o.on: its electronics work; o.rad: how clearly the heat that leaves the radiator is seen; o.x: where on the screen (-0.5..0.5) */
    function mine(T, o) {
      var a = 0.6, col = H.col(T), z = a / 0.8, on = o.on == null ? 1 : o.on, rad = o.rad == null ? 1 : o.rad, hot = on > 0.5 ? { computer: HOT, camera: HOT, tx: HOT } : null;
      F.sat({ sat: null, items: S.sat({ open: 1, wing: 0, rad: a, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : col; }, glow: hot }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, z]), c: col, e: col, ek: 0.4, r: 0.6 }]),
        cam: { yaw: -52, pitch: 14, dist: o.d || 5.4, fov: 34, at: [0, -0.15, 0], shift: [o.x == null ? -0.24 : o.x, o.y || 0] }, sun: [0.3, 0.8, -0.6], shine: 0.1 + 0.25 * on, amb: 0.18 + 0.14 * on, stars: o.stars == null ? 0.8 : o.stars,
        over: function (c, cam) { var i, j, k = Math.pow((T + 273) / 294, 4); if (rad <= 0) return; c.save(); c.globalAlpha *= rad; for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) H.ray3(c, cam, [i * 0.27, -0.56, j * 0.27], [i * 0.36, -0.7 - 0.8 * k, j * 0.35], RED, 3.1 * k, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); c.restore(); } });
    }

    /* the first question in one picture. o: { T: degrees of all its walls, sun, earth, parts, out: 0 to 1 how clearly each kind of heat is seen } */
    function flow(o) {
      var T = o.T, u = F.t - F.at('a1'), at = {}, dir = S.unit([0.62, 0.55, -0.62]), k = Math.pow((T + 273) / 294, 4), col = H.col(Math.max(T, 45));
      F.sat({ sat: null, stars: 0.6, items: H.sat({ body: T, rad: T, wing: T, foil: T }, { wing: 24, open: o.parts > 0.5 ? 1 : 0 }).map(function (it) { return o.parts > 0.02 && OUT.indexOf(it.id) >= 0 ? Object.assign({}, it, { e: HOT, ek: 0.9 * o.parts }) : it; }),
        cam: { yaw: 46 + u * 0.35, pitch: 16, dist: 9.6, fov: 32, at: [0, 0, 0.1], shift: [-0.2, 0.01] }, sun: dir, shine: 0.5, amb: 0.4,
        over: function (c, cam) {
          var i, s = S.unit(S.cross(dir, [0, 0, 1])), up = S.unit(S.cross(s, dir)); at.sun = cam.at(S.scale(dir, 2.75)); at.earth = cam.at([0, 0, 1.85]);
          if (o.sun > 0) { c.save(); c.globalAlpha *= o.sun; for (i = -1; i <= 1; i++) { S.arrow(c, cam, S.add(S.scale(dir, 2.5), s, i * 0.42), S.add(S.scale(dir, 2.5 - 1.5 * F.eo(o.sun)), s, i * 0.42), C.sun, 4); } c.restore(); }
          if (o.earth > 0) { c.save(); c.globalAlpha *= o.earth; for (i = -1; i <= 1; i++) H.ray3(c, cam, [i * 0.36, 0, 1.72], [i * 0.36, 0, 0.72], C.coral, 3, F.t * 1.4 + i * 0.3, { amp: 4, len: 15 }); c.restore(); }
          if (o.out > 0) { c.save(); c.globalAlpha *= o.out; [[0.95, -0.35, -0.3], [0.85, -0.6, 0.25], [0.3, -1, -0.1], [-0.3, -1, 0.3], [-0.6, -0.9, -0.35], [-0.9, -0.1, -0.75], [-1, 0.25, -0.25], [-0.75, 0.55, 0.35], [0.55, -0.6, 0.85], [-0.5, -0.4, 0.95]].forEach(function (d, n) { d = S.unit(d); H.ray3(c, cam, S.scale(d, 0.78), S.scale(d, 0.95 + 0.85 * Math.min(1.7, k)), col, 1.6 + 1.5 * k, F.t * 1.4 + n * 0.23, { amp: 4, len: 15 }); }); c.restore(); }
        } });
      return at;
    }

    /* the bath of the opening film on the right half. Its height is the temperature, here from -20 to 60 degrees */
    function out(T) { return H.w(T, 0.8) * 0.6 + 0.02 * 6.1 * (H.w(T) - H.w(-23.15)); }
    function U(T) { return 0.2 + (T + 20) / 80 * 1.1; }
    function tub(T, al) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.translate(900, 150); X.scale(0.86, 0.86); P.bath(F, U(T), 1, 1, out(T) / 230); X.restore(); }
    function ring(x, y, r, al, c) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.beginPath(); X.arc(x, y, r, 0, 7); X.lineWidth = 7; X.strokeStyle = c || C.sun; X.stroke(); X.restore(); }

    /* the satellite in its blanket, seen from the side that the Sun never sees */
    function wrapped(o, over, cam) { F.sat({ sat: Object.assign({ wing: -50, rad: 0.6 }, o), cam: Object.assign({ yaw: -50, pitch: 16, dist: 7.4, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.02] }, cam), sun: S.unit([0.7, -0.35, -0.6]), shine: 0.8, amb: 0.3, stars: 0.8, over: over }); }
    /* the hot day on the right, the cold day on the left. h, c: how clearly each one is seen, A, B: their temperatures; o.ask: a question mark instead of the cold number */
    function duo(A, B, h, c, o) {
      var ok = function (v) { return v >= 9.5 && v <= 30.5; }; o = o || {}; X.save(); X.globalAlpha *= 0.25 + 0.75 * h; mine(A, { x: 0.235, y: -0.04, d: 7 }); X.restore(); X.save(); X.globalAlpha *= 0.25 + 0.75 * c; mine(B, { x: -0.255, y: -0.04, d: 7, on: 0, stars: 0 }); X.restore();
      F.text(o.hot || 'היום החם', 1410, 250, { s: 66, w: 800, a: 'center', c: SUN, al: 0.3 + 0.7 * h }); F.text('היום הקר', 470, 250, { s: 66, w: 800, a: 'center', c: C.ice, al: 0.3 + 0.7 * c });
      [[A, 1410, h, 0], [B, 470, c, o.ask || 0]].forEach(function (k) { F.text(k[3] ? '?' : deg(k[0]), k[1], 850, { s: 104, w: 800, a: 'center', c: k[3] ? C.ice : tc(k[0]), al: k[2] }); var hw = o.heat && k[1] === 470; if (!k[3]) F.text(hw ? 'המחממים עובדים' : ok(k[0]) ? 'טוב לסוללה' : k[0] > 30 ? 'חם מדי' : 'קר מדי', k[1], 916, { s: 46, w: 700, a: 'center', c: hw ? HOT : ok(k[0]) ? C.mint : C.coral, al: k[2] }); });
    }

    /* ---- Skylab ---- */
    function sky(o, cam, more) { F.sat(Object.assign({ sat: null, stars: 0.7, items: P.skylab(o), cam: Object.assign({ yaw: 130, pitch: 24, dist: 15.2, fov: 30, at: [0.5, 0, -0.35], shift: [-0.235, 0.03] }, cam), sun: S.unit([-0.25, 0.55, -0.8]), amb: 0.22 }, more)); }
    /* the wall of the station from the side: space above it, a room below. Each 0 to 1: T (how hot the wall is), room (how hot the room is), cloth (has come out and opened), bounce (the light that is thrown back),
       up (the heat that leaves the wall), down (the heat that goes on into the room), back (what the cloth sends to space), gap (what leaves from the sides) */
    var L = 120, R = 1120, Y = 560, MID = (L + R) / 2, CY = 318;
    function rgb(a) { return 'rgb(' + a.map(function (z) { return Math.round(z); }).join(',') + ')'; }
    function wall(o) {
      var i, x, y, g, w = 545 * F.clamp(((o.cloth || 0) - 0.3) / 0.7), n = 8, f = F.t * 1.5, room = F.clamp(o.room || 0), T = F.clamp(o.T || 0); function m(a, b, u) { return rgb(a.map(function (v, j) { return v + (b[j] - v) * u; })); }
      X.save(); X.translate(20, 232); X.scale(0.82, 0.82);
      g = X.createLinearGradient(0, Y, 0, 880); g.addColorStop(0, m([42, 61, 102], [210, 88, 46], room)); g.addColorStop(1, m([21, 32, 58], [94, 36, 24], room)); X.fillStyle = g; X.beginPath(); X.roundRect(L, Y + 20, R - L, 284, [0, 0, 42, 42]); X.fill(); X.strokeStyle = 'rgba(255,255,255,.42)'; X.lineWidth = 8; X.beginPath(); X.roundRect(L, Y + 20, R - L, 284, [0, 0, 42, 42]); X.stroke();
      X.save(); X.shadowColor = '#ff6a2c'; X.shadowBlur = 80 * T; X.fillStyle = m([226, 176, 79], [255, 90, 44], T); X.fillRect(L - 14, Y - 22, R - L + 28, 46); X.restore(); X.fillStyle = 'rgba(255,255,255,.38)'; X.fillRect(L - 14, Y - 22, R - L + 28, 7);
      if (o.cloth > 0) {
        X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(230,235,245,.85)'; X.lineWidth = 7; X.beginPath(); X.moveTo(MID, Y - 22); X.lineTo(MID, Y - 22 - (Y - 22 - CY) * F.clamp(o.cloth * 3.2)); X.stroke();
        if (w > 4) { X.lineWidth = 16; X.lineJoin = 'round'; X.strokeStyle = '#f2b27a'; X.shadowColor = 'rgba(255,170,90,.75)'; X.shadowBlur = 24; X.beginPath(); for (i = 0; i <= 80; i++) { var u = i / 40 - 1; X[i ? 'lineTo' : 'moveTo'](MID + u * w, CY + 11 * Math.sin(u * 17) + 7 * Math.sin(u * 31 + 1) + 22 * u * u); } X.stroke(); } X.restore();
      }
      for (i = 0; i < n; i++) { x = L + 74 + i * (R - L - 148) / (n - 1); y = Math.abs(x - MID) < w ? CY - 16 + 22 * Math.pow((x - MID) / 545, 2) : Y - 30; F.arrow([x, 56], [x, y], C.sun, 8, { al: 0.95 }); if (o.bounce > 0 && i % 4 !== 1) F.arrow([x + 14, y - 6], [x + 14 + 44 * o.bounce, y - 6 - 176 * o.bounce], C.sun, 5, { al: 0.62 * o.bounce }); }
      if (o.up > 0) for (i = 0; i < 7; i++) { x = L + 143 + i * (R - L - 286) / 6; H.ray(X, x, Y - 34, x, Y - 34 - (40 + 176 * o.up) * (w > 300 ? 0.62 : 1), HOT, 2.5 + 6 * o.up, f + i * 0.3, { amp: 9, len: 34 }); }
      if (o.down > 0) for (i = 0; i < 5; i++) { x = L + 145 + i * 178; H.ray(X, x, Y + 34, x, Y + 34 + 78 * o.down, HOT, 2 + 5 * o.down, f + i * 0.4, { amp: 8, len: 30 }); }
      if (o.back > 0) for (i = 0; i < 7; i++) { x = L + 143 + i * (R - L - 286) / 6; H.ray(X, x, CY - 26, x, CY - 26 - 190 * o.back, '#ffb27a', 6 * o.back, f + i * 0.3, { amp: 9, len: 34 }); }
      if (o.gap > 0) [1, -1].forEach(function (k) { [410, 472].forEach(function (y, j) { x = MID + k * (R - L) * 0.44; H.ray(X, x, y, x + k * 150 * o.gap, y, HOT, 6 * o.gap, f + j * 0.4, { amp: 9, len: 34 }); }); });
      X.restore();
    }
    /* the two temperatures, written beside the wall and inside the room */
    function reads(a, b, wl, rm, ok) { F.text('אור השמש', 964, 322, { s: 46, w: 700, a: 'left', c: C.sun, al: ok == null ? 1 : 0 }); F.text('הדופן', 964, 708, { s: 46, w: 700, a: 'left', c: '#f0c25c', al: 1 - wl }); F.text(deg(a), 960, 716, { s: 76, w: 800, a: 'left', c: '#ff9a78', al: wl }); F.text('הדופן', 966, 766, { s: 40, w: 600, a: 'left', c: C.ink, al: wl }); F.text('בתוך התחנה', 528, 860, { s: 52, w: 600, a: 'center', c: C.ink, al: 1 - Math.max(rm, ok || 0) }); F.text(deg(b), 440, 878, { s: 96, w: 800, a: 'center', al: rm }); F.text('בפנים', 650, 868, { s: 52, w: 600, a: 'center', al: rm }); F.text('נעים בפנים', 528, 866, { s: 70, w: 800, a: 'center', c: C.mint, al: ok || 0 }); }

    /* what led to what: a chain that grows from the top down, under each link the topic that explains it. The newest link shines */
    var BAD = [['b1.torn-0.1', 'המגן נתלש', ''], ['b1.gold-0.1', 'נחשפה דופן זהובה', 'נושא 4 · צבע שמקרר'], ['b2.less-0.1', 'פחות חום יוצא', 'נושא 1 · איך חום זז בלי אוויר'], ['b2.warm-0.1', 'הדופן מתחממת', 'נושא 3 · גוף שחור'], ['b2.fifty-0.1', 'חם מדי בפנים', '']],
      GOOD = [['b3.shade-0.1', 'הבד מקבל את השמש', 'נושא 6 · ארגז הכלים'], ['b3.half-0.1', 'פחות חום נכנס', 'נושא 2 · מאיפה בא החום'], ['b3.cools-0.1', 'הדופן מתקררת', 'נושא 5 · מאזן החום'], ['b3.days-0.1', 'נעים בפנים', '']];
    function chain(l, c) {
      var x0 = 1800, y0 = 330, st = 132, now = -1; l.forEach(function (k, i) { if (F.t >= F.at(k[0])) now = i; });
      l.forEach(function (k, i) {
        var p = F.io(k[0], null, 0.6), y = y0 + i * st, on = i === now, last = i === l.length - 1; if (p <= 0) return; if (i) F.poly([[x0, y - st + 22], [x0, y - st + 22 + (st - 44) * F.eo(p)]], 'rgba(255,255,255,.45)', 5);
        F.dot(x0, y, on ? 17 : 12, last ? c : on ? C.sun : '#fff', { al: p, glow: on ? 18 : 0 }); F.text(k[1], x0 - 52, y + 16, { s: 56, w: 700, a: 'right', c: last ? c : on ? C.sun : C.w, al: p }); if (k[2]) F.text(k[2], x0 - 52, y + 62, { s: 35, w: 500, a: 'right', c: C.ink, al: p });
      });
    }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () { F.photo('ch5/station', { z: [1.12, 1.2], x: 0.75, dim: 0.2 }); F.shade('r', 0.72); F.title(0.3, 's0.q1-0.7', 'סיום פרק 5', ['בקרת טמפרטורה', 'בחלל'], { y: 470, s: 118 }); } },
      { a: 's0.q1-0.6', fi: 0.9, draw: function () { var u = F.t - F.at('s0.q1-0.6'); F.space(); F.sat({ stars: 0.5, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + u * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.21, -0.01] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.say('s0.q1-0.1', 's0.sky-0.7', ['איך חום נכנס ויוצא,', 'כשאין אוויר?'], { y: 330, s: 80, cs: [C.sun, C.sun] }); F.say('s0.q2-0.1', 's0.sky-0.7', ['איך שומרים על', 'הטמפרטורה שרוצים?'], { y: 640, s: 80, cs: [C.mint, C.mint] }); } },
      { a: 's0.sky-0.7', fi: 0.9, draw: function () { F.photo('ch5/skylab', { z: [1.12, 1.24], x: 0.95, y: 0.8 }); F.shade('r', 0.74); F.say('s0.sky', 999, ['Skylab', 'למה חתיכת בד', 'הספיקה?'], { y: 400, s: 92, cs: [null, C.sun, C.sun] }); } },

      /* ---- the first question ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var T = key([['a1', 21], ['a1.more-0.3', 21], ['a1.more+1.6', 90]]), sun = F.io('a1.sun-0.2', null, 0.7), e = F.io('a1.sun+1.4', null, 0.7), pt = F.io('a1.parts-0.4', null, 0.7), o = F.io('a1.out-0.4', null, 0.8), at; F.space(); at = flow({ T: T, sun: sun, earth: e, parts: pt, out: o });
        if (at.sun) { F.text('אור השמש', at.sun[0] * 2.5 + 30, at.sun[1] * 2.5 - 20, { s: 48, w: 700, a: 'center', c: C.sun, al: sun * (1 - 0.6 * o) }); F.text('אור מכדור הארץ', at.earth[0] * 2.5, at.earth[1] * 2.5 + 44, { s: 48, w: 700, a: 'center', c: C.coral, al: e * (1 - 0.6 * o) }); }
        F.say('a1.light-0.2', 999, ['רק אור'], { y: 390, s: 120, c: C.sun }); F.say('a1.sun-0.1', 'a1.out-0.5', ['מביא חום מבחוץ,'], { y: 540, s: 70 }); F.say('a1.parts-0.1', 'a1.out-0.5', ['והמכשירים מוסיפים', 'חום מבפנים'], { y: 640, s: 70, cs: [HOT, HOT] });
        F.say('a1.out-0.1', 999, ['אור שהעין לא רואה', 'לוקח חום החוצה'], { y: 540, s: 70, cs: [HOT] }); F.say('a1.more-0.1', 999, ['חם יותר? יוצא יותר'], { y: 760, s: 70, c: C.coral });
      } },

      /* ---- the balance ---- */
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        var T = key([['a2-0.4', -6], ['a2', -6], ['a2.stops', 21]]), b = F.io('a2.bath-0.4', null, 0.8), s = F.io('a2.stops-0.3', 'a2.bath-0.6', 0.5, 0.4), tp = F.io('a2.tap-0.2', null, 0.5), hl = F.io('a2.hole-0.2', null, 0.5); F.space(); mine(T, { x: -0.285, d: 6.4 }); F.text(deg(T), 210, 900, { s: 110, w: 800, a: 'center', c: tc(T), al: F.io('a2', null, 0.6) });
        F.text('יוצא', 1790, 470, { s: 92, w: 800, al: s }); F.text('בדיוק', 1790, 580, { s: 92, w: 800, al: s, c: C.mint }); F.text('מה שנכנס', 1790, 690, { s: 92, w: 800, al: s, c: C.mint });
        tub(T, b); F.text('הטמפרטורה', 1350, 720, { s: 60, w: 800, a: 'center', al: F.io('a2.bath+0.6', null, 0.6) }); ring(1215, 319, 74, tp * (1 - 0.6 * hl)); F.text('הברז', 1310, 340, { s: 60, w: 800, a: 'left', c: C.sun, al: tp }); ring(1588, 788, 66, hl); F.text('החור', 1500, 888, { s: 60, w: 800, c: RED, al: hl });
      } },

      /* ---- the second question ---- */
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var o = F.io('a3.open-0.3', null, 0.8), u = F.t - F.at('a3'), pl = null, rd = null; F.space(); wrapped(null, function (c, cam) { pl = cam.at([0.52, 0.1, -0.35]); rd = cam.at([0, -0.56, 0.1]); if (o > 0) { c.save(); c.globalAlpha *= o; for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) H.ray3(c, cam, [i * 0.27, -0.56, j * 0.27], [i * 0.36, -1.55, j * 0.36], RED, 3.1, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); c.restore(); } }, { yaw: -50 + 0.5 * u });
        F.say('a3.wrap-0.1', 'a3.open-0.5', ['שמיכה על', 'כמעט כל הלוויין'], { y: 440, s: 84, cs: [C.sun] }); F.say('a3.open', 'a3.size-0.6', ['המקרן: צד חשוף'], { y: 360, s: 76, c: HOT }); F.say('a3.open+2.6', 'a3.size-0.6', ['נכנס: מעט אור שמש'], { y: 520, s: 62, c: C.sun }); F.say('a3.open+3.8', 'a3.size-0.6', ['יוצא: הרבה חום'], { y: 620, s: 62, c: HOT });
      } },
      { a: 'a3.size-0.5', fi: 0.9, draw: function () {
        var c = F.io('a3.cold-0.3', null, 0.7), w = key([['a3.size', 0], ['a3.cold+2.6', 0], ['a3.cold+4.4', 37]]); F.space(); duo(H.body(200, 0.6), H.body(125 + w, 0.6), F.io('a3.size-0.2', null, 0.7) * (1 - 0.35 * c), c, { heat: F.t > F.at('a3.cold+2.6') && F.t < F.at('a3.cold+5.4') });
        F.rule('a3.end+0.7', 999, ['לא קובעים את הטמפרטורה.', 'קובעים כמה חום נכנס, וכמה יוצא.'], { s: 84, cs: [null, C.sun] });
      } },

      /* ---- what went wrong ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var u = F.t - F.at('b1'), g = F.t - F.at('b1.torn-0.2'), sh = 1 - F.clamp(g / 0.9); sky({ shield: sh > 0.02 ? sh : 0, apollo: false }, { yaw: 132 + u * 0.7, dist: 14.4 }); if (g > 0 && g < 0.9) { X.save(); X.globalAlpha *= 0.6 * (1 - g / 0.9); X.fillStyle = '#dfe9ff'; for (var i = 0; i < 9; i++) X.fillRect(60 + ((i * 137 + g * 1900) % 980), 330 + i * 58, 180, 5); X.restore(); }
        F.shade('r', 0.6); chain(BAD, C.coral);
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        var lo = F.go('b2.little-0.5', 'b2.little+0.5'), ls = F.go('b2.less-0.3', 'b2.less+0.5'), T = F.go('b2.warm-0.2', 'b2.wall-0.4', 'lin'), rm = F.go('b2.warm+1.5', 'b2.fifty+0.3'); F.space();
        wall({ T: 0.1 + 0.9 * T, room: 0.08 + 0.6 * rm, bounce: lo, up: 0.14 * ls + 0.86 * ls * Math.pow(T, 1.6), down: 0.15 * ls + 0.7 * rm }); reads(30 + 120 * T, 54, F.io('b2.warm+0.4', null, 0.5), F.io('b2.fifty-0.3', null, 0.5)); chain(BAD, C.coral);
      } },

      /* ---- what put it right ---- */
      { a: 'b3-0.4', fi: 0.9, draw: function () { var u = F.t - F.at('b3'); sky({ shade: F.go('b3.shade-0.9', 'b3.shade+2.4', 'lin'), heat: 0.85 }, { yaw: 130 + u * 0.6, dist: 16.4, shift: [-0.262, 0.05] }); F.shade('r', 0.6); chain(GOOD, C.mint); } },
      { a: 'b3.half-1.6', fi: 0.9, draw: function () {
        var k = F.go('b3.cools-0.2', 'b3.colder'), h = F.go('b3.half-0.4', 'b3.half+0.6'); F.space(); wall({ cloth: 1, T: 1 - 0.72 * k, room: 0.68 - 0.5 * F.go('b3.cools', 'b3.days+0.6'), bounce: 0.9, back: 0.9, up: 1 - 0.55 * k, down: 0.8 - 0.55 * k, gap: h }); reads(150 - 55 * k, 54, F.io('b3.half-1.4', null, 0.5), F.io('b3.half-1.4', 'b3.colder', 0.5, 0.4), F.io('b3.days-0.1', null, 0.5)); chain(GOOD, C.mint);
      } },

      /* ---- the answer ---- */
      { a: 'b4-0.4', fi: 0.9, draw: function () {
        var tp = key([['b4', 1.25], ['b4.in-0.3', 1.25], ['b4.in+0.8', 0.72]]), lv = key([['b4', 1.22], ['b4.in', 1.22], ['b4.rest+1.2', 0.62]]), st = F.io('b4.still-0.3', 'b4.in-0.5', 0.5, 0.4), i2 = F.io('b4.in-0.3', null, 0.5), y = 176 + 0.86 * (732 - 262 * lv); F.space(); X.save(); X.translate(20, 176); X.scale(0.86, 0.86); P.bath(F, lv, 0.42, tp); X.restore(); F.text('הטמפרטורה בתחנה', 432, 772, { s: 46, w: 800, a: 'center', al: F.io('b4', null, 0.6) });
        ring(708, 814, 64, st); F.text('החור נשאר קטן', 624, 896, { s: 54, w: 700, a: 'right', c: C.coral, al: st }); ring(335, 345, 72, i2 * (1 - F.io('b4.rest-0.2', null, 0.5))); F.text('הברז נסגר קצת', 440, 366, { s: 54, w: 700, a: 'left', c: C.sun, al: F.io('b4.in-0.3', 'b4.end+0.4', 0.5, 0.4) }); if (F.t > F.at('b4.rest')) F.arrow([860, 500], [860, y - 14], C.w, 8, { al: F.io('b4.rest', 'b4.end+0.4', 0.5, 0.4) });
        F.say('b4.cool-0.1', 'b4.in-0.5', ['הבד לא קירר,'], { y: 420, s: 80 }); F.say('b4.still-1.8', 'b4.in-0.5', ['וגם לא תיקן', 'את הדופן'], { y: 530, s: 80 }); F.say('b4.in-0.2', 'b4.end+0.4', ['פחות נכנס'], { y: 460, s: 92, c: C.sun }); F.say('b4.rest-1.4', 'b4.end+0.4', ['והמאזן עשה', 'את השאר'], { y: 580, s: 80, cs: [C.mint, C.mint] });
        F.rule('b4.end+0.7', 999, ['כדי שיהיה קר יותר,', 'מספיק שייכנס פחות חום.'], { s: 92, cs: [null, C.sun] });
      } },

      /* ---- what comes next ---- */
      { a: 'r1-0.4', fi: 1, draw: function () {
        var u = F.t - F.at('r1'), d = F.at('r2') - F.at('r1'); F.clip('cities', { speed: Math.min(0.42, 10.6 / (d + 1)), dim: 0.1 }); F.sat({ stars: 0, sat: { wing: 0 }, cam: { yaw: 150 - u * 0.9, pitch: 16, dist: 9.6, fov: 32, at: [0, 0, 0], shift: [-0.24 + 0.08 * u / d, -0.06] }, sun: S.unit([0.4, 0.5, -0.7]), shine: 0.6, amb: 0.16 }); F.shade('r', 0.86);
        F.take('r1.picture-0.7', [['r1+0.4', 'חשמל'], ['r1+1.9', 'כיוון'], ['r1+3.2', 'טמפרטורה']], { y: 390, step: 130, plain: true }); F.say('r1.picture-0.4', 'r1.far-0.6', ['אף אחד עוד', 'לא ראה תמונה'], { y: 450, s: 88, cs: [null, C.coral] }); F.num('r1.far-0.2', 'r1.fast-1.0', '2,000', 'ק"מ, ולפעמים יותר', { y: 500, s: 190 }); F.num('r1.fast-0.6', 'r1.ten-0.6', '7.5', 'ק"מ בכל שנייה', { y: 500, s: 200 }); F.num('r1.ten-0.3', 999, '10', 'דקות להוריד הכול', { y: 500, s: 220, c: C.sun });
      } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        /* the real map of the chapter, only its windows and the lines between them */
        var N = { sun: ['sun-star', 91, 13], earth: ['clouds', 91, 50], parts: ['', 91, 87], foil: ['footpad', 64, 13], bal: ['', 64, 50], mass: ['skylab', 64, 87], heat: ['rover', 37, 87], rad: ['shuttle-rad', 37, 50], coat: ['messenger', 37, 13], space: ['station', 9, 50], test: ['chamber', 9, 87] }, E = [['sun', 'foil'], ['earth', 'bal'], ['parts', 'bal'], ['foil', 'bal'], ['mass', 'bal'], ['heat', 'bal'], ['bal', 'rad'], ['coat', 'rad'], ['rad', 'space'], ['test', 'heat']], at = function (n) { return [140 + 9.5 * n[1], 190 + 7.3 * n[2]]; }, ks = Object.keys(N), t0 = F.at('r2.you-0.5'); F.space();
        E.forEach(function (e, i) { var p = F.eio(F.clamp((F.t - t0 - 0.5 - i * 0.16) / 0.5)), a = at(N[e[0]]), b = at(N[e[1]]); if (p > 0) F.poly([a, [F.lerp(a[0], b[0], p), F.lerp(a[1], b[1], p)]], 'rgba(170,205,255,.6)', 5); });
        ks.forEach(function (k, i) { var p = F.eo(F.clamp((F.t - t0 - i * 0.08) / 0.5)), c = at(N[k]), r = (k === 'bal' ? 96 : 76) * p; if (r < 2) return; if (N[k][0]) F.port('ch5/' + N[k][0], [c[0], c[1], r], { c: 'rgba(255,255,255,.85)' }); else { F.window([c[0], c[1], r], function () { F.fill('#101f42'); }); F.text(k === 'bal' ? 'המאזן' : 'מכשירים', c[0], c[1] + 14, { s: k === 'bal' ? 50 : 36, w: 700, a: 'center', al: p }); } });
        F.say('r2.you-0.1', 'r2.map-0.4', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.map', 999, ['מפת', 'המושגים'], { y: 440, s: 92 });
      } },
      { a: 'r2.double-1.7', fi: 0.9, draw: function () { var k = F.go('r2.double-0.1', 'r2.double+1.6'), c = F.io('r2.cold-0.3', null, 0.6); F.space(); duo(H.body(200 + 50 * k, 0.6), 10, 1, c, { ask: 1, hot: F.t > F.at('r2.double') ? 'היום החם, פי 2 תמונות' : null }); } }
    ];
  }
});
