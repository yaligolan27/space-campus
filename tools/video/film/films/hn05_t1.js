/* Chapter 5, topic 1: how heat moves without air. Four parts, each with the name of the step that follows it in the topic: one computer in a room and in space,
   the legs under the star camera, the white panel and what it faces, and a blanket of sheets that do not touch. The idea always comes first; the radiators of
   the space station are an example of the third part. Voice alone: no music and no effects under words. */
FILM({
  name: 'איך חום זז בלי אוויר',
  about: 'איך חום זז בלי אוויר: למה מחשב מתחמם בחלל יותר מאשר בחדר, איך מעבירים חום ואיך עוצרים אותו, לאן כדאי לשלוח אותו, ושמיכה שעובדת רק במקום שאין בו אוויר',
  sources: ['NASA: International Space Station, Active Thermal Control System Overview', 'NASA Goddard: Parker Solar Probe heat shield torch test, 2018', 'NASA State-of-the-Art of Small Spacecraft Technology: Thermal Control', 'NASA/JPL-Caltech: Spacecraft Makers, Episode 3 (thermal blankets)'],
  clips: {
    torch: { url: 'https://images-assets.nasa.gov/video/GSFC_20180719_Parker_m12866_torchtest/GSFC_20180719_Parker_m12866_torchtest~orig.mp4', a: 63.9, d: 6.4, credit: 'NASA Goddard' },
    hand: { url: 'https://images-assets.nasa.gov/video/GSFC_20180719_Parker_m12866_torchtest/GSFC_20180719_Parker_m12866_torchtest~orig.mp4', a: 82.45, d: 2.9, credit: 'NASA Goddard' },
    foil: { url: 'https://images-assets.nasa.gov/video/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03~large.mp4', a: 88, d: 4.4, credit: 'NASA/JPL-Caltech' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 1 · חלק 1 מתוך 4', 'מחשב בלי אוויר'], ['b1-0.4', 'נושא 1 · חלק 2 מתוך 4', 'לעצור חום, או להוביל אותו'], ['c1-0.4', 'נושא 1 · חלק 3 מתוך 4', 'מה הלוח רואה'], ['c3-0.4', 'נושא 1 · חלק 3 מתוך 4 · דוגמה', 'תחנת החלל הבינלאומית'],
    ['d1-0.4', 'נושא 1 · חלק 4 מתוך 4', 'שמיכה מיריעות דקות'], ['r1-0.4', 'נושא 1 · איך חום זז בלי אוויר', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'Topic one: how heat moves without air. We all know that space is cold. So we would expect a computer |out| out there to freeze. In fact, the opposite happens: it gets |hot| hotter than in a room, until it burns out. In this film we will see |why| why, and what we can do about it.',
      'נושא אחד: איך חום זז בלי אוויר. כולם יודעים שבחלל קר. לכן היינו מצפים שמחשב שעובד |out| שם יקפא. בפועל קורה ההפך. |hot| הוא מתחמם יותר מאשר בחדר, עד שהוא נשרף. בסרטון הזה נבין |why| למה זה קורה, ומה אפשר לעשות.', 1.0,
      'נושא 1: איך חום זז בלי אוויר. כולם יודעים שבחלל קר. לכן היינו מצפים שמחשב שעובד שם יקפא. בפועל קורה ההפך. הוא מתחמם יותר מאשר בחדר, עד שהוא נשרף. בסרטון הזה נבין למה זה קורה, ומה אפשר לעשות.'],
    ['s1', 'There are four parts. |one| First, how heat leaves a computer, with air and without it. |two| Then, how to let heat pass, and how to stop it. |three| After that, where to send it. |four| And finally, a blanket that works only where there is no air.',
      'בסרטון יש ארבעה חלקים. |one| קודם, איך חום יוצא ממחשב, עם אוויר ובלי אוויר. |two| אחר כך, איך מעבירים חום, ואיך עוצרים אותו. |three| אחרי זה, לאן כדאי לשלוח אותו. |four| ולבסוף, שמיכה שעובדת רק במקום שאין בו אוויר.', 1.2],
    ['a1', 'This computer |comp| uses forty watts, and all of them turn into heat. In a room, the air around it |rise| gets warm and rises, and carries off about half of the heat. This is called |conv| convection. The computer settles at |room| forty-five degrees, and works without any trouble.',
      'המחשב הזה |comp| צורך ארבעים ואט, וכולם הופכים לחום. בחדר, האוויר שסביבו |rise| מתחמם ועולה, ולוקח איתו בערך חצי מהחום. לזה קוראים |conv| הסעת חום. המחשב מתייצב |room| על ארבעים וחמש מעלות, ועובד בלי בעיה.', 1.0,
      'המחשב הזה צורך 40 ואט, וכולם הופכים לחום. בחדר, האוויר שסביבו מתחמם ועולה, ולוקח איתו בערך חצי מהחום. לזה קוראים הסעת חום. המחשב מתייצב על 45 מעלות, ועובד בלי בעיה.'],
    ['a2', "Now we take it out into |space| space. Space doesn't cool things the way cold water does. It is |empty| empty: nothing touches the computer, so nothing carries its heat away. A |thermos| thermos works like that. Between its two walls there is no air, so the tea stays hot. That leaves only |left| two ways out for the heat.",
      'עכשיו נוציא אותו |space| לחלל. החלל לא מקרר כמו מים קרים. |empty| הוא ריק: שום דבר לא נוגע במחשב, ולכן שום דבר לא לוקח ממנו את החום. ככה עובד |thermos| תרמוס. בין שתי הדפנות שלו אין אוויר, ולכן התה נשאר חם. לחום נשארו |left| רק שתי דרכים לצאת.', 1.1],
    ['a3', 'The first way is |light| light. Every warm thing sends out light that our eyes can not see, but your |hand| hand can feel it next to a hot oven. This is |rad| heat radiation. A computer that is painted |black| black sends out a lot of it, and stops at sixty-eight degrees. That is already too hot. Shiny |shiny| metal sends out very little. So the heat stays inside, and the computer climbs to two hundred and |burn| twenty-five degrees.',
      'הדרך הראשונה היא |light| אור. כל דבר חם שולח אור שהעין לא רואה, |hand| אבל היד מרגישה אותו ליד תנור חם. זו |rad| קרינת חום. מחשב שצבוע |black| בשחור שולח ממנה הרבה, ונעצר על שישים ושמונה מעלות. גם זה כבר חם מדי. |shiny| מתכת מבריקה שולחת ממנה מעט מאוד. לכן החום נשאר בפנים, והמחשב מגיע |burn| למאתיים עשרים וחמש מעלות.', 1.4,
      'הדרך הראשונה היא אור. כל דבר חם שולח אור שהעין לא רואה, אבל היד מרגישה אותו ליד תנור חם. זו קרינת חום. מחשב שצבוע בשחור שולח ממנה הרבה, ונעצר על 68 מעלות. גם זה כבר חם מדי. מתכת מבריקה שולחת ממנה מעט מאוד. לכן החום נשאר בפנים, והמחשב מגיע ל-225 מעלות.'],
    ['a4', 'The second way is |touch| touch. Inside a material, heat moves from the hot side to the cool side, as in the handle of a pot. This is |cond| conduction. |bolts| Four bolts and a cool wall are enough to keep the computer at twenty-three degrees. So satellites have |fans| no fans. Every box is bolted to the wall.',
      'הדרך השנייה היא |touch| מגע. בתוך חומר, חום זז מהצד החם לצד הקר, כמו בידית של סיר. זו |cond| הולכת חום. |bolts| ארבעה ברגים ודופן קרירה מספיקים כדי להשאיר את המחשב על עשרים ושלוש מעלות. לכן אין בלוויינים |fans| מאווררים. כל קופסה מחוברת בברגים אל הדופן.', 4.2,
      'הדרך השנייה היא מגע. בתוך חומר, חום זז מהצד החם לצד הקר, כמו בידית של סיר. זו הולכת חום. ארבעה ברגים ודופן קרירה מספיקים כדי להשאיר את המחשב על 23 מעלות. לכן אין בלוויינים מאווררים. כל קופסה מחוברת בברגים אל הדופן.'],
    ['b1', "But heat also travels this way when we don't want it to. The |star| star camera from chapter four must stay cold, at minus ten degrees, and it stands on four |legs| aluminum legs, on a wall that is at twenty degrees. |twenty| Twenty watts climb up through those legs, and the camera can get rid of only |three| three.",
      'אבל חום עובר בדרך הזאת גם כשלא רוצים. |star| מצלמת הכוכבים מפרק ארבע חייבת להישאר קרה, במינוס עשר מעלות. והיא עומדת על ארבע |legs| רגליים מאלומיניום, על דופן של עשרים מעלות. דרך הרגליים מטפסים אליה |twenty| עשרים ואט, והיא מצליחה להיפטר |three| רק משלושה.', 2.2,
      'אבל חום עובר בדרך הזאת גם כשלא רוצים. מצלמת הכוכבים מפרק 4 חייבת להישאר קרה, במינוס 10 מעלות. והיא עומדת על ארבע רגליים מאלומיניום, על דופן של 20 מעלות. דרך הרגליים מטפסים אליה 20 ואט, והיא מצליחה להיפטר רק משלושה.'],
    ['b2', 'What can we change? A |thick| short, thick leg lets a lot of heat through. A |thin| long, thin one lets through only a little. But what matters most is the |mat| material. If legs of the same size are made of glass fiber, almost |none| nothing gets through: a few hundredths of a watt.',
      'מה אפשר לשנות? רגל |thick| קצרה ועבה מעבירה הרבה חום. רגל |thin| ארוכה ודקה מעבירה רק מעט. אבל הכי חשוב |mat| החומר. אם בונים רגליים באותו גודל מסיבי זכוכית, כמעט |none| שום דבר לא עובר: כמה מאיות של ואט.', 1.1],
    ['b3', 'You can see it here. This is a |foam| block of carbon foam. On one side there is the flame of a torch, and on the other, |hand| a bare hand. So at every joint in a satellite, engineers ask the same question: should the heat |pass| pass here, or |stop| stop?',
      'הנה איך זה נראה. זה |foam| גוש של קצף פחמן. בצד אחד שלו להבה, ובצד השני |hand| יד חשופה. לכן בכל חיבור בלוויין שואלים אותה שאלה: האם החום צריך |pass| לעבור כאן, |stop| או להיעצר?', 4.7],
    ['c1', 'Now the heat has reached the |wall| outer wall. From here it can leave only as light. This white |panel| panel, at twenty degrees, sends out three hundred and |out| fifty-six watts from every square meter, whichever way it faces. What changes is how much |back| comes back.',
      'עכשיו החום הגיע |wall| אל הדופן החיצונית. מכאן הוא יכול לצאת רק כאור. הלוח |panel| הלבן הזה, בעשרים מעלות, שולח שלוש מאות חמישים |out| ושישה ואט מכל מטר רבוע, ולא משנה לאן הוא פונה{poneh}. מה שמשתנה הוא כמה חום |back| חוזר אליו.', 1.0,
      'עכשיו החום הגיע אל הדופן החיצונית. מכאן הוא יכול לצאת רק כאור. הלוח הלבן הזה, ב-20 מעלות, שולח 356 ואט מכל מטר רבוע, ולא משנה לאן הוא פונה. מה שמשתנה הוא כמה חום חוזר אליו.'],
    ['c2', 'If it faces the |earth| Earth, more than half of the heat comes back, because the Earth is warm as well, and it reflects sunlight. If it faces |side| sideways, into the black sky, very little comes back. So the panel loses |twice| more than twice as much heat.',
      'אם הוא פונה{poneh} |earth| אל כדור הארץ, יותר מחצי מהחום חוזר, כי גם כדור הארץ חם, והוא גם מחזיר אור שמש. אם הוא פונה{poneh} |side| הצידה, אל השמיים השחורים, חוזר אליו מעט מאוד. לכן הלוח מאבד |twice| יותר מפי שניים חום.', 1.4],
    ['c3', 'Here is an example. These white |white| panels on the International Space Station are its radiators. Each one is twenty-three |long| meters long. They send the heat of the whole station into the black sky, and a motor keeps only their thin |edge| edge facing the Sun.',
      'הנה דוגמה. הלוחות |white| הלבנים האלה בתחנת החלל הבינלאומית הם המקרנים שלה. כל אחד מהם באורך |long| עשרים ושלושה מטרים. הם שולחים את החום של כל התחנה אל השמיים השחורים, ומנוע מסובב אותם כל הזמן, כך שרק |edge| הצד הדק שלהם פונה{poneh} לשמש.', 4.4,
      'הנה דוגמה. הלוחות הלבנים האלה בתחנת החלל הבינלאומית הם המקרנים שלה. כל אחד מהם באורך 23 מטר. הם שולחים את החום של כל התחנה אל השמיים השחורים, ומנוע מסובב אותם כל הזמן, כך שרק הצד הדק שלהם פונה לשמש.'],
    ['d1', 'And the other walls? There we want the heat to |stay| stay inside. So we cover them with thin, shiny |sheet| sheets that do not touch each other. With no air between them, heat can cross only as |light| light, and shiny metal sends out very little of it. |one| One sheet brings three hundred and fifty-six watts down to |seven| seven.',
      'ומה עם שאר הדפנות? שם רוצים שהחום |stay| יישאר בפנים. לכן מכסים אותן |sheet| ביריעות דקות ומבריקות, שלא נוגעות זו בזו. אין ביניהן אוויר, ולכן חום יכול לעבור רק |light| כאור, ומתכת מבריקה שולחת ממנו מעט מאוד. |one| יריעה אחת מספיקה כדי להוריד שלוש מאות חמישים ושישה ואט |seven| לשבעה.', 1.2,
      'ומה עם שאר הדפנות? שם רוצים שהחום יישאר בפנים. לכן מכסים אותן ביריעות דקות ומבריקות, שלא נוגעות זו בזו. אין ביניהן אוויר, ולכן חום יכול לעבור רק כאור, ומתכת מבריקה שולחת ממנו מעט מאוד. יריעה אחת מספיקה כדי להוריד 356 ואט ל-7.'],
    ['d2', 'In practice we use about |fifteen| fifteen sheets, because a real blanket has seams, and holes for cables. This is the shiny |wrap| cover you see on almost every satellite. It makes no heat. It only |slow| slows heat down, on its way out, and also on its way |in| in. On the ground it would hardly work: the |air| air between the sheets would carry the heat across.',
      'בפועל שמים בערך |fifteen| חמש עשרה יריעות, כי בשמיכה אמיתית יש תפרים, וחורים לכבלים. זה הכיסוי |wrap| המבריק שרואים כמעט על כל לוויין. הוא לא מייצר חום. הוא רק |slow| מעכב אותו, בדרך החוצה, |in| וגם בדרך פנימה. על הקרקע הוא כמעט לא היה עובד, |air| כי האוויר שבין היריעות היה מעביר את החום.', 4.4,
      'בפועל שמים בערך 15 יריעות, כי בשמיכה אמיתית יש תפרים, וחורים לכבלים. זה הכיסוי המבריק שרואים כמעט על כל לוויין. הוא לא מייצר חום. הוא רק מעכב אותו, בדרך החוצה, וגם בדרך פנימה. על הקרקע הוא כמעט לא היה עובד, כי האוויר שבין היריעות היה מעביר את החום.'],
    ['r1', "Let's go over it once more. |one| Without air, heat leaves only as light, or by touch. |two| Short, thick metal lets it pass, and long, thin glass fiber stops it. |three| The best place to send it is the black sky. |four| And where it should stay inside, we put on a blanket.",
      'נסכם. |one| בלי אוויר, חום יוצא רק כאור, או דרך מגע. |two| מתכת קצרה ועבה מעבירה אותו, וסיבי זכוכית ארוכים ודקים עוצרים אותו. |three| המקום הכי טוב לשלוח אליו חום הוא השמיים השחורים. |four| ובמקום שבו החום צריך להישאר בפנים, שמים שמיכה.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you take the computer out of the room and into space. Before you start, try to guess: |guess| if the black computer uses only half the power, will it survive?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| אתם מוציאים את המחשב מהחדר אל החלל. לפני שמתחילים, נסו לנחש: |guess| אם המחשב השחור יצרוך רק חצי מההספק, האם הוא יחזיק מעמד?', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, X = F.x, D = Math.PI / 180, RED = '#ff9447';
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    function cover(name, x, y, r, z, ax, ay) { var im = F.img(name); if (!im) return; var k = 2 * r / Math.min(im.naturalWidth, im.naturalHeight) * (z || 1.04), w = im.naturalWidth * k, h = im.naturalHeight * k; X.imageSmoothingQuality = 'high'; X.drawImage(im, x - r - (w - 2 * r) * (ax == null ? 0.5 : ax), y - r - (h - 2 * r) * (ay == null ? 0.5 : ay), w, h); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }

    /* ---- the computer of the first demonstration: a box of forty watts with cooling fins and a green lamp, coloured by its temperature ---- */
    function comp(out, p, T, shiny, k0) {
      var col = H.col(T), k; function at(v) { return S.add(p, v); }
      out.push({ m: 'box', M: S.mat(p, null, [0.3, 0.28, 0.24]), sz: [0.3, 0.28, 0.24], c: shiny ? S.mixHex('#c9d0da', col, 0.35 * (k0 || 1)) : S.mixHex('#20242c', col, 0.55 * (k0 || 1)), metal: shiny ? 0.95 : 0.1, r: shiny ? 0.18 : 0.75, e: col, ek: 0.18 * (k0 || 1) });
      for (k = -2; k <= 2; k++) out.push({ m: 'box', M: S.mat(at([0.153, k * 0.05, 0]), null, [0.006, 0.02, 0.16]), sz: [0.006, 0.02, 0.16], c: '#0f1319', r: 0.6 });
      out.push({ m: 'rod', M: S.mat(at([0.156, 0.115, -0.085]), S.turn([0, 1, 0], 90), [0.008, 0.008, 0.01]), c: '#7ccf9b', e: '#7ccf9b', ek: 1 });
    }
    /* the light it sends out: as many waves as the watts they carry */
    function rays(c, cam, p, T, eps) {
      var m = cam.at(p), px = cam.px(p, 0.17), w = 0.13 * (H.w(T, eps) - H.w(20, eps)) / 3.2, k; for (k = 0; k < 14; k++) { var al = F.clamp(w - k), a = ((k * 5) % 14) / 14 * 2 * Math.PI + 0.35; if (al <= 0) break; c.save(); c.globalAlpha *= al; H.ray(c, m[0] + px * 1.6 * Math.cos(a), m[1] + px * 1.4 * Math.sin(a), m[0] + px * 2.5 * Math.cos(a), m[1] + px * 2.2 * Math.sin(a), H.css(T, 0.95), 2.6, F.t * 1.5); c.restore(); }
    }
    /* one computer on the left. o: { T, eps, shiny, room: 0..1 the table and the rising air, wall: the plate it is bolted to, dist, shift } */
    function one(o) {
      var it = [], T = o.T, room = o.room || 0, k; comp(it, [0, 0, 0], T, o.shiny);
      if (room > 0) it.push({ m: 'box', M: S.mat([0, 0, 0.138 + 1.6 * (1 - room) * (1 - room)], null, [0.9, 0.62, 0.03]), sz: [0.9, 0.62, 0.03], c: '#6b4c33', r: 0.75 });
      if (o.wall) { it.push({ m: 'box', M: S.mat([0, 0, 0.145], null, [1.0, 1.0, 0.04]), sz: [1.0, 1.0, 0.04], c: '#aeb6c2', metal: 0.7, r: 0.4 }); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { it.push({ m: 'box', M: S.mat([a[0] * 0.17, a[1] * 0.12, 0.118], null, [0.06, 0.05, 0.014]), c: '#8f98a6', metal: 0.8, r: 0.35 }, { m: 'rod', M: S.mat([a[0] * 0.18, a[1] * 0.12, 0.105], null, [0.011, 0.011, 0.02]), c: '#dfe4ec', metal: 0.9, r: 0.25 }); }); }
      if (room > 0) { X.save(); X.globalAlpha *= room; var g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#22364a'); g.addColorStop(1, '#141f2c'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore(); }
      F.sat({ sat: null, items: it, stars: Math.max(0.001, 0.9 * (1 - room)), cam: { yaw: 38 + (o.yaw || 0), pitch: 24, dist: o.dist || 1.9, fov: 34, at: [0, 0, 0.02], shift: o.shift || [-0.2, 0.04] }, sun: [0.5, 0.4, -0.75], shine: 0, amb: 0.34, shadow: 0.9, over: function (c, cam) {
        var m = cam.at([0, 0, 0]), px = cam.px([0, 0, 0], 0.17);
        /* the air of the room: it warms up along the box and rises */
        if (room > 0) for (k = 0; k < 60; k++) { var u = (F.t * (0.16 + 0.1 * F.rnd(k, 1)) + F.rnd(k, 2)) % 1, s = F.rnd(k, 3) * 2 - 1, hot = F.clamp((u - 0.16) * 2.2) * (1 - Math.max(0, u - 0.7) * 1.6), x = m[0] + s * px * (1.9 - 1.1 * Math.min(1, u * 1.7)) + Math.sin(u * 9 + k) * 5, y = m[1] + px * 1.15 - u * (m[1] - 40 + px); c.save(); c.globalAlpha *= room * Math.min(1, u * 6, (1 - u) * 4) * 0.9; c.fillStyle = H.css(20 + (T - 20) * hot * (1 - Math.abs(s) * 0.45), 1); c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); c.restore(); }
        /* the heat that runs into the wall and spreads there */
        if (o.wall) for (k = 0; k < 26; k++) { var v = (F.t * 0.4 + k / 26) % 1, a = k * 2.4, r = 0.1 + v * 0.42, P = cam.at([r * Math.cos(a), r * Math.sin(a), 0.12]); if (P) { c.save(); c.globalAlpha *= (1 - v) * Math.min(1, v * 8); c.fillStyle = RED; c.beginPath(); c.arc(P[0], P[1], 4, 0, 7); c.fill(); c.restore(); } }
        rays(c, cam, [0, 0, 0], T, o.eps || 0.87);
      } });
    }
    /* two computers side by side, the black one on the right */
    function two(A, B) {
      var yaw = 38, rt = [Math.sin(yaw * D), -Math.cos(yaw * D), 0], pa = S.scale(rt, 0.46), pb = S.scale(rt, -0.46), it = []; comp(it, pa, A, false, 0.16); if (B != null) comp(it, pb, B, true, 0.34);
      F.sat({ sat: null, items: it, stars: 0.9, cam: { yaw: yaw, pitch: 24, dist: 2.35, fov: 34, at: [0, 0, 0], shift: [0, -0.03] }, sun: [0.5, 0.4, -0.75], shine: 0, amb: 0.34, over: function (c, cam) { rays(c, cam, pa, A, 0.87); if (B != null) rays(c, cam, pb, B, 0.1); }, marks: { a: pa, b: pb } });
    }
    /* a thermos cut in half: tea, two walls, and nothing between them. gap: 0..1 how clearly the empty space is marked */
    function flask(x, y, gap) {
      var c = X, k, g, w = 165, h = 300; function shape(e) { c.beginPath(); c.moveTo(x - 78 - e * 0.6, y - h - 40 - e * 0.2); c.lineTo(x - 78 - e * 0.6, y - h + 20); c.quadraticCurveTo(x - w - e, y - h + 50, x - w - e, y - h + 140); c.lineTo(x - w - e, y + h - 70 + e * 0.4); c.quadraticCurveTo(x - w - e, y + h + e, x - w + 70 - e * 0.4, y + h + e); c.lineTo(x + w - 70 + e * 0.4, y + h + e); c.quadraticCurveTo(x + w + e, y + h + e, x + w + e, y + h - 70 + e * 0.4); c.lineTo(x + w + e, y - h + 140); c.quadraticCurveTo(x + w + e, y - h + 50, x + 78 + e * 0.6, y - h + 20); c.lineTo(x + 78 + e * 0.6, y - h - 40 - e * 0.2); }
      c.save(); shape(66); g = c.createLinearGradient(x - 240, 0, x + 240, 0); g.addColorStop(0, '#5d6878'); g.addColorStop(0.25, '#d7dee8'); g.addColorStop(0.6, '#8f9bab'); g.addColorStop(1, '#465060'); c.fillStyle = g; c.fill();
      shape(50); c.fillStyle = '#03060d'; c.fill(); if (gap > 0) { c.save(); c.globalAlpha *= gap; c.strokeStyle = C.ice; c.lineWidth = 5; c.shadowColor = C.ice; c.shadowBlur = 26; shape(28); c.setLineDash([2, 20]); c.lineCap = 'round'; c.stroke(); c.restore(); }
      shape(8); c.fillStyle = g; c.fill(); shape(-6); c.fillStyle = '#1a0f08'; c.fill(); c.save(); shape(-6); c.clip(); g = c.createLinearGradient(0, y - 220, 0, y + h); g.addColorStop(0, '#ffb45c'); g.addColorStop(0.25, '#e07b2c'); g.addColorStop(1, '#8a3a12'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 300, y - 190); for (k = -300; k <= 300; k += 20) c.lineTo(x + k, y - 190 + 4 * Math.sin(k * 0.03 + F.t * 1.6)); c.lineTo(x + 300, y + 400); c.lineTo(x - 300, y + 400); c.fill(); c.restore(); c.restore();
    }

    /* ---- the simulations of the topic, without their tables ---- */
    function legs(st, k) { F.sim('t1-rod', { k: k || 'l', crop: [0, 22, 350, 302], box: [70, 175, 920, 794], st: st }); }
    function panel(st, k) { F.sim('t1-see', { k: k || 'p', crop: [0, 42, 350, 282], box: [0, 136, 1086, 875], fade: [0, 170, 0, 110], st: st }); }
    function sheets(st, k) { F.sim('t1-foil', { k: k || 'f', crop: [0, 28, 380, 274], box: [70, 220, 950, 685], st: st }); }
    /* a number of watts and what it counts, on the right */
    function watts(a, b, n, words, y, c) { F.num(a, b, n, words, { y: y, s: 168, us: 52, c: c }); }
    /* the long white radiator of the station: its face to the black, its edge to the Sun */
    function wing(al) {
      var it = [], k; for (k = 0; k < 8; k++) it.push({ m: 'box', M: S.mat([-1.92 + k * 0.55, 0, 0], null, [0.52, 0.05, 1.5]), sz: [0.52, 0.05, 1.5], c: '#eef3f9', r: 0.45, e: '#ffffff', ek: 0.08 }); it.push({ m: 'rod', M: S.mat([0, 0, 0.62], S.turn([0, 1, 0], 90), [0.03, 0.03, 4.4]), c: '#9aa5b5', metal: 0.8, r: 0.35 });
      F.sat({ sat: null, items: it, cam: { yaw: 64, pitch: 34, dist: 9.6, fov: 32, at: [0.4, 0, 0], shift: [-0.17, 0.05] }, sun: [1, 0.05, -0.12], shine: 0.3, amb: 0.34, stars: 0.9, over: function (c, cam) {
        for (k = -1; k <= 1; k++) S.arrow(c, cam, [4.3, 0, k * 0.5], [2.45, 0, k * 0.5], '#ffd27a', 3); c.save(); c.globalAlpha *= al; for (k = 0; k < 4; k++) [-1, 1].forEach(function (s) { H.ray3(c, cam, [-1.4 + k * 1.1, s * 0.1, 0], [-1.4 + k * 1.1, s * 1.7, 0], RED, 3, F.t * 1.4); }); c.restore();
      } });
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['איך חום', 'יוצא'], ['להעביר אותו,', 'או לעצור'], ['לאן', 'לשלוח אותו'], ['שמיכה', 'בלי אוויר']];
    function parts(i, px, py, r, sh) {
      if (i === 0) { var it = []; comp(it, [0, 0, 0], 110, false); F.sat({ sat: null, items: it, stars: 0, cam: { yaw: 38, pitch: 24, dist: 4.4, fov: 34, at: [0, 0, 0], shift: sh }, sun: [0.5, 0.4, -0.75], shine: 0, amb: 0.36, over: function (c, cam) { rays(c, cam, [0, 0, 0], 72, 0.87); } }); }
      else if (i === 1) F.sim('t1-rod', { k: 'w', crop: [81, 56, 180, 180], box: [px - r, py - r, 2 * r, 2 * r], st: [[0, { mat: 'gf', len: 14, ar: 4 }]] });
      else if (i === 2) cover('film/iss-near.jpg', px, py, r, 2.1, 0.02, 0.1);
      else cover('ch5/webb-shield', px, py, r, 1.5, 0.4, 0.55);
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        var T = key([[0, 20], ['s0.hot-0.4', 24], ['s0.hot+2.4', 150], ['s1', 225]]); F.space(); one({ T: T, eps: 0.3, shiny: true, yaw: F.t * 0.5 }); F.title(0.3, 's0.out-0.8', 'פרק 5 · נושא 1', ['איך חום זז', 'בלי אוויר'], { y: 470, s: 118 });
        F.say('s0.out-0.3', 's0.hot-0.4', ['בחלל קר.', 'הוא יקפא?'], { y: 450, s: 100, cs: [C.ice] }); F.say('s0.hot-0.1', 's0.why-0.4', ['ההפך:', 'הוא מתחמם'], { y: 450, s: 100, cs: [null, C.coral] }); F.say('s0.why-0.1', 999, ['למה זה קורה,', 'ומה עושים?'], { y: 450, s: 92 });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('איך חום זז בלי אוויר: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: one computer, with air and without it ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var out = F.go('a2.space-0.5', 'a2.space+1.3'), T = key([['a1-0.4', 20], ['a1.room+0.3', 45], ['a2.space+0.6', 45], ['a2.thermos', 62]]); F.space(); one({ T: T, eps: 0.9, room: 1 - out });
        F.say('a1.comp', 'a1.rise-0.5', ['40 ואט', 'הופכים לחום'], { y: 450, s: 88, cs: [null, C.sun] }); F.say('a1.rise-0.1', 'a1.conv-0.6', ['האוויר עולה,', 'ולוקח חצי מהחום'], { y: 450, s: 80, cs: [null, C.sun] }); F.term('a1.conv-0.3', 'a1.room+0.7', 'הסעת חום', ['אוויר חם עולה,', 'ולוקח איתו את החום.'], { y: 420, s: 108 }); F.num('a1.room+1.0', 'a2-0.2', deg(45), 'המחשב עובד בלי בעיה', { y: 540, s: 230, c: H.col(45) });
        F.say('a2.space-0.2', 'a2.empty-0.4', ['אותו מחשב,', 'בחלל'], { y: 450, s: 92, cs: [null, C.ice] }); F.say('a2.empty-0.1', 999, ['החלל ריק:', 'שום דבר לא לוקח', 'ממנו את החום'], { y: 420, s: 80, cs: [C.ice] });
      } },
      { a: 'a2.thermos-0.8', fi: 0.8, draw: function () { F.space(); X.save(); X.translate(600, 585); X.scale(0.92, 0.92); flask(0, 0, F.io('a2.thermos+1.2', null, 0.7)); X.restore(); F.say('a2.thermos-0.3', 999, ['תרמוס:', 'אין אוויר', 'בין הדפנות'], { y: 420, s: 88, cs: [null, C.ice, C.ice] }); } },
      { a: 'a2.left-0.7', fi: 0.8, draw: function () { F.space(); one({ T: key([['a2.left-0.7', 62], ['a3.rad', 68]]), eps: 0.87 }); F.say('a2.left-0.3', 'a3.light-0.7', ['נשארו לחום', 'שתי דרכים'], { y: 450, s: 92 }); F.say('a3.light-0.3', 'a3.hand-0.4', ['דרך ראשונה:', 'אור שלא רואים'], { y: 450, s: 88, cs: [C.sun] }); F.say('a3.hand-0.1', 'a3.rad-0.5', ['היד מרגישה אותו', 'ליד תנור'], { y: 450, s: 84 }); F.term('a3.rad-0.2', 999, 'קרינת חום', ['אור שכל דבר חם שולח.', 'היא לא צריכה אוויר.'], { y: 420, s: 108 }); } },
      { a: 'a3.black-0.7', fi: 0.8, draw: function () {
        var A = key([['a3.black-0.7', 20], ['a3.black+3.4', 68]]), B = key([['a3.shiny-0.6', 20], ['a3.shiny+1.4', 110], ['a3.burn+0.2', 225]]), p = F.io('a3.shiny-0.7', null, 0.7), q = F.io('a3.black-0.4', null, 0.6); F.space(); two(A, p > 0 ? B : null); if (!F.spot.a) return; var xa = F.spot.a[0], xb = F.spot.b[0];
        F.text('צבוע שחור', xa, 795, { s: 58, w: 700, a: 'center', al: q }); F.text(deg(A), xa + 12, 925, { s: 124, w: 800, a: 'center', c: H.col(A), al: q }); F.text('מתכת מבריקה', xb, 795, { s: 58, w: 700, a: 'center', al: p }); F.text(deg(B), xb + 12, 925, { s: 124, w: 800, a: 'center', c: H.col(B), al: p });
      } },
      { a: 'a4-0.4', fi: 0.9, draw: function () { F.space(); one({ T: key([['a4', 20], ['a4.cond', 23]]), eps: 0.87, wall: 1, dist: 2.1, shift: [-0.2, 0.0] }); F.say('a4.touch-0.4', 'a4.cond-1.2', ['דרך שנייה:', 'מגע'], { y: 450, s: 96, cs: [C.sun] }); F.term('a4.cond-0.9', 'a4.bolts+1.9', 'הולכת חום', ['חום עובר בתוך חומר,', 'מהצד החם לצד הקר.'], { y: 420, s: 108 }); F.num('a4.bolts+2.2', 999, deg(23), 'ארבעה ברגים ודופן קרירה', { y: 540, s: 230, c: H.col(23) }); } },
      { a: 'a4.fans-0.8', fi: 0.9, draw: function () {
        F.space(); F.sat({ stars: 0.7, sat: { wing: 0, open: 1, spin: [-300 * F.t, -300 * F.t, -300 * F.t, -300 * F.t], glow: { computer: RED, tx: RED, battery: RED, gyro: RED } }, cam: { yaw: 40 + (F.t - F.at('a4.fans')) * 1.2, pitch: 22, dist: 7.6, fov: 32, at: [0, 0, 0], shift: [-0.2, 0.02] }, sun: [0.4, 0.5, -0.8], shine: 0.6, amb: 0.3 });
        F.say('a4.fans-0.3', 'a4.end+0.7', ['בלי מאווררים:', 'כל קופסה', 'מחוברת לדופן'], { y: 420, s: 80, cs: [null, C.sun, C.sun] }); F.rule('a4.end+0.5', 999, ['בלי אוויר, חום יוצא רק בשתי דרכים:', 'בקרינה ובמגע.'], { s: 84, cs: [null, C.sun] });
      } },

      /* ---- part 2: to let it pass, or to stop it ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var on = F.t > F.at('b1.star-0.4'); F.space(); F.sat({ stars: 0.8, sat: { wing: 0, glow: on ? { star1: '#7fd0ff', star2: '#7fd0ff' } : null }, cam: { yaw: 124 + 8 * F.go('b1-0.4', 'b1.legs'), pitch: 36, dist: 6, fov: 32, at: [0, 0, -0.35], shift: [-0.18, 0.02] }, sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.26, marks: { star: S.PLACE.star1 } });
        F.say('b1.star-0.2', 999, ['מצלמת הכוכבים', 'צריכה קור:'], { y: 390, s: 76 }); F.text(deg(-10), 1790, 660, { s: 168, w: 800, c: C.ice, al: F.io('b1.star+1.6', null, 0.6) });
      } },
      { a: 'b1.legs-0.7', fi: 0.8, draw: function () {
        var ar = key([['b1.legs-0.7', 4], ['b2.thick-0.5', 4], ['b2.thick+0.9', 8], ['b2.thin-0.4', 8], ['b2.thin+1.2', 1]]), len = key([['b1.legs-0.7', 10], ['b2.thick-0.5', 10], ['b2.thick+0.9', 5], ['b2.thin-0.4', 5], ['b2.thin+1.2', 20]]); F.space(); legs([['b1.legs-0.7', { mat: 'al', len: 10, ar: 4 }], ['b2.thick-0.5', { len: 10, ar: 4 }], ['b2.thick+0.9', { len: 5, ar: 8 }], ['b2.thin-0.4', { len: 5, ar: 8 }], ['b2.thin+1.2', { len: 20, ar: 1 }]]);
        F.say('b1.legs-0.2', 'b1.twenty-0.5', ['ארבע רגליים,', 'על דופן חמה'], { y: 450, s: 84, cs: [null, C.mint] }); watts('b1.twenty-0.2', 'b2-0.2', '20', 'ואט מטפסים אל המצלמה', 440, RED); watts('b1.three-0.2', 'b2-0.2', '3', 'ואט היא יכולה לפנות', 760, C.ice);
        F.say('b2+0.2', 'b2.thick-0.4', ['מה אפשר', 'לשנות?'], { y: 450, s: 92 }); F.say('b2.thick-0.1', 'b2.thin-0.4', ['קצרה ועבה:'], { y: 400, s: 84 }); F.say('b2.thin-0.1', 999, ['ארוכה ודקה:'], { y: 400, s: 84 }); F.text(String(Math.max(0, 50.1 * ar / len).toFixed(F.t > F.at('b2.thin+1.2') ? 1 : 0)) + ' ואט', 1790, 610, { s: 150, w: 800, c: RED, al: F.io('b2.thick+0.3', null, 0.5) });
      } },
      { a: 'b2.mat-0.7', fi: 0.8, draw: function () { F.space(); F.sim('t1-rod', { k: 'm', box: [200, 165, 1440, 810], st: function (t) { return { mat: t < F.at('b2.mat+2.4') ? 'al' : 'gf', len: 10, ar: 4 }; } }); } },
      { a: 'b3-0.4', fi: 0.9, draw: function () { F.clip('torch', { speed: 0.82, x: 0.5 }); F.shade('r', 0.8); F.say('b3.foam-0.2', 999, ['קצף פחמן', 'להבה בצד אחד,'], { y: 450, s: 84, cs: [C.sun] }); } },
      { a: 'b3.hand-0.6', fi: 0.5, draw: function () { F.clip('hand', { speed: 0.62 }); F.shade('r', 0.86); F.say('b3.hand-0.2', 999, ['יד חשופה', 'בצד השני'], { y: 450, s: 84, cs: [C.mint] }); } },
      { a: 'b3.pass-2.6', fi: 0.8, draw: function () {
        var p = F.io('b3.pass-0.5', null, 0.6), q = F.io('b3.stop-0.5', null, 0.6), r = 250; F.space(); F.text('בכל חיבור שואלים:', 960, 262, { s: 64, w: 700, a: 'center', al: F.io('b3.pass-2.3', 'b3.end+0.6', 0.6) }); X.save(); X.globalAlpha *= 0.35 + 0.65 * p;
        F.window([1330, 590, r], function () { F.sim('t1-box', { k: 'bw', crop: [38, 46, 200, 200], box: [1330 - r, 590 - r, 2 * r, 2 * r], st: [['b3.pass-3', { at: 'wall', q: 40 }]] }); }, { c: p > 0.5 ? C.sun : null }); X.restore(); X.save(); X.globalAlpha *= 0.35 + 0.65 * q;
        F.window([590, 590, r], function () { F.sim('t1-rod', { k: 'bg', crop: [81, 56, 180, 180], box: [590 - r, 590 - r, 2 * r, 2 * r], st: [['b3.pass-3', { mat: 'gf', len: 14, ar: 4 }]] }); }, { c: q > 0.5 ? C.ice : null }); X.restore();
        F.text('שהחום יעבור?', 1330, 925, { s: 60, w: 700, a: 'center', c: C.sun, al: p }); F.text('או שייעצר?', 590, 925, { s: 60, w: 700, a: 'center', c: C.ice, al: q }); F.rule('b3.end+0.6', 999, ['קצר ועבה, ממתכת: החום עובר.', 'ארוך ודק, מסיבי זכוכית: החום נעצר.'], { s: 84, cs: [C.sun, C.ice] });
      } },

      /* ---- part 3: where to send it ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        F.space(); panel([['c1-0.4', { a: 90 }], ['c1.out+0.6', { a: 90 }], ['c1.out+2.6', { a: 125 }], ['c1.back-1.2', { a: 125 }], ['c1.back+0.8', { a: 60 }], ['c2-0.2', { a: 60 }], ['c2.earth+0.4', { a: 0 }], ['c2.side-1.0', { a: 0 }], ['c2.side+0.9', { a: 90 }]]);
        F.say('c1.wall-0.2', 'c1.panel-0.5', ['מכאן החום', 'יוצא רק כאור'], { y: 450, s: 84, cs: [null, C.sun] }); F.say('c1.panel-0.2', 'c1.out-1.2', ['לוח לבן,', '20 מעלות'], { y: 450, s: 88 }); watts('c1.out-0.8', 999, '356', 'ואט יוצאים, לכל כיוון', 430, RED); F.say('c1.back-0.2', 'c2.earth-0.3', ['וכמה חוזרים?'], { y: 730, s: 72 }); watts('c2.earth+0.4', 'c2.side-0.8', '217', 'ואט חוזרים מכדור הארץ', 760, C.coral); watts('c2.side+0.5', 999, '62', 'ואט חוזרים, כשהוא פונה הצידה', 760, C.coral);
      } },
      { a: 'c3-0.4', fi: 0.9, draw: function () { F.photo('film/iss-near.jpg', { z: [1.66, 1.74], x: 0, y: 0, flat: true }); F.shade('r', 0.86); F.say('c3.white-0.2', 'c3.long-0.6', ['המקרנים', 'של התחנה'], { y: 450, s: 92, cs: [C.sun] }); F.arrow([1330, 470], [1000, 470], C.sun, 6, { al: F.io('c3.white+0.2', 'c3.long-0.6', 0.5) }); F.num('c3.long-0.4', 999, '23', 'מטר, כל אחד', { y: 560, s: 220 }); } },
      { a: 'c3.edge-3.6', fi: 0.9, draw: function () { F.space(); wing(F.io('c3.edge-3.0', null, 0.7)); F.say('c3.edge-3.2', 'c3.edge-0.8', ['החום יוצא', 'אל השחור'], { y: 450, s: 88, cs: [RED] }); F.say('c3.edge-0.5', 'c3.end+0.7', ['רק הצד הדק', 'פונה לשמש'], { y: 450, s: 88, cs: [null, C.sun] }); F.rule('c3.end+0.5', 999, ['השמיים השחורים לא שולחים קור.', 'הם פשוט לא מחזירים חום.'], { s: 88, cs: [null, C.sun] }); } },

      /* ---- part 4: the blanket ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () {
        F.space(); sheets([['d1-0.4', { n: 0, sun: false }], ['d1.sheet-0.3', { n: 0 }], ['d1.sheet-0.2', { n: 3, ease: 'lin' }], ['d1.one-0.7', { n: 3 }], ['d1.one-0.6', { n: 1, ease: 'lin' }]]); F.say('d1.stay-0.3', 'd1.sheet-0.5', ['כאן החום', 'צריך להישאר'], { y: 450, s: 84, cs: [null, C.sun] }); F.say('d1.sheet-0.1', 'd1.light-0.6', ['מכסים אותו', 'ביריעות דקות'], { y: 450, s: 84, cs: [null, C.sun] });
        F.say('d1.light-0.3', 'd1.one-0.5', ['בין יריעות,', 'חום עובר', 'רק כאור'], { y: 420, s: 84, cs: [null, null, C.sun] }); watts('d1.one-0.2', 999, '356', 'ואט יצאו בלי כיסוי', 440, RED); watts('d1.seven-0.4', 999, '7', 'ואט, עם יריעה אחת', 760, C.ice);
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () { F.clip('foil', { speed: 0.44 }); F.shade('r', 0.72); F.num('d2.fifteen-0.2', 999, '15', 'יריעות בערך, עם תפרים וחורים', { y: 560, s: 220, us: 48 }); } },
      { a: 'd2.wrap-0.8', fi: 0.9, draw: function () { F.photo('ch5/hubble-foil', { z: [1.04, 1.12], x: 0.42, y: 0.4 }); F.shade('r', 0.8); F.term('d2.wrap-0.3', 999, 'שמיכת בידוד', ['יריעות מבריקות,', 'שלא נוגעות זו בזו.'], { y: 440, s: 100 }); } },
      { a: 'd2.slow-0.8', fi: 0.8, draw: function () {
        var k, air = F.io('d2.air-0.6', 'd2.end+0.7', 0.7); F.space(); sheets([['d2.slow-0.8', { n: 3, sun: false }], ['d2.in-0.5', { n: 3, sun: false }], ['d2.in-0.4', { n: 3, sun: true, ease: 'lin' }], ['d2.air-1.4', { n: 3, sun: true }], ['d2.air-1.3', { n: 3, sun: false, ease: 'lin' }]], 'b');
        if (air > 0) for (k = 0; k < 66; k++) { var g = k % 4, x0 = 292 + g * 135, u = (F.t * (0.3 + 0.25 * F.rnd(k, 1)) + F.rnd(k, 2)) % 1, w = 1 - Math.abs(2 * u - 1); F.dot(x0 + 112 * w, 262 + 610 * F.rnd(k, 3) + 14 * Math.sin(F.t * 2 + k), 7.5, H.css(20 - 26 * (g + w), 1), { al: air }); }
        F.say('d2.slow-0.3', 'd2.in-0.5', ['מעכבת חום', 'בדרך החוצה,'], { y: 450, s: 84, cs: [C.sun] }); F.say('d2.in-0.2', 'd2.air-1.6', ['וגם', 'בדרך פנימה'], { y: 450, s: 84 }); F.say('d2.air-0.6', 'd2.end+0.7', ['על הקרקע:', 'האוויר מעביר', 'את החום'], { y: 420, s: 84, cs: [null, RED, RED] }); F.rule('d2.end+0.5', 999, ['שמיכה לא מחממת.', 'היא רק מעכבת את החום, לשני הכיוונים.'], { s: 84, cs: [null, C.sun] });
      } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t, lit = 0; ['one', 'two', 'three', 'four'].forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['רק כאור,', 'או במגע'], ['קצר ועבה מעביר,', 'ארוך ודק עוצר'], ['אל השמיים', 'השחורים'], ['שמיכה מעכבת', 'את החום']] }, parts); } },
      { a: 'r2-0.4', fi: 0.8, draw: function () { var out = F.go('r2.sim+0.8', 'r2.sim+2.6'); F.space(); one({ T: key([['r2-0.4', 45], ['r2.sim+1.5', 45], ['r2.end+1', 66]]), eps: 0.88, room: 1 - out }); F.title('r2.turn-0.3', 'r2.guess-0.5', '', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.guess-0.2', 999, ['חצי מההספק:', 'המחשב השחור', 'יחזיק מעמד?'], { y: 420, s: 84, cs: [C.sun] }); } }
    ];
  }
});
