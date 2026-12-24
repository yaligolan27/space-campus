/* Chapter 5, topic 1: a space station that had to be switched off, part by part, so that it would not overheat in the cold of space. The three roads of heat, and what is left of them without air. */
FILM({
  name: 'בחלל קר. אז למה צריך לקרר?',
  about: 'משאבה אחת נעצרת, ובתחנת החלל מתחילים לכבות מחשבים כדי שלא יתחממו. בדרך לתשובה: למה מחשב שמוציאים לחלל לא קופא אלא מגיע ל-225 מעלות, שלוש הדרכים של החום, 20 ואט שמטפסים ברגליים של מצלמה, ושמיכה מיריעות שלא נוגעות זו בזו.',
  sources: ['CBS News: Coolant problem triggers powerdowns aboard ISS, 2010', 'Space.com: International Space Station cooling system pump failure, 2010', 'NASA: צילומים iss056e201248, iss056e201388, s135e007515, s135e007655'],
  rate: '-7%',
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    foil: { url: 'https://images-assets.nasa.gov/video/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03~large.mp4', a: 88, d: 4.4, credit: 'NASA/JPL-Caltech' }
  },
  music: [[0, 'dark'], ['o3-0.4', 'title'], ['p1-0.4', 'walk'], ['p1.space-0.4', 'tense'], ['a1-0.4', 'float'], ['b1-0.4', 'wonder'], ['c1-0.4', 'walk'], ['d1-0.4', 'float'], ['e1-0.4', 'wonder'], ['e2-0.4', 'tense'], ['e3-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['tick', 'o1.alarm-0.1'], ['tick', 'o1.alarm+0.5'], ['tick', 'o1.alarm+1.1'], ['thud', 'o2.pump'], ['tick', 'o2.off+0.6'], ['tick', 'o2.conv'], ['tick', 'o2.wheels-1.4'], ['thud', 'o3.why+0.2'], ['whoosh', 'p1.space-0.6', 2], ['thud', 'p1.burn'], ['tick', 'a1.empty'], ['tick', 'a2.conv'], ['thud', 'a2.closed'],
    ['tick', 'b1.rad'], ['tick', 'b1.black'], ['tick', 'b1.shiny'], ['tick', 'b2.cond'], ['tick', 'b2.screws'], ['tick', 'n1.one'], ['tick', 'n1.twenty'], ['tick', 'n1.three'], ['thud', 'n1.glass'], ['whoosh', 'd1.black-0.8', 2], ['tick', 'd2.sheet'], ['thud', 'd2.seven'],
    ['whoosh', 'e1.ammonia', 2.4], ['thud', 'e2.pump+0.4'], ['tick', 'e2.walks'], ['thud', 'e3.cool+0.2'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'The last night of July, twenty ten. On the International Space Station, the crew is asleep. And then the |alarm| alarms go off.',
      'הלילה האחרון של יולי 2010. הצוות של תחנת החלל הבינלאומית ישן. ואז נשמעות האזעקות.', 1.4],
    ['o2', 'A |pump| pump has stopped. It is the size of a clothes dryer, and it was doing half of the cooling. From the ground, they start to switch things |off| off. Computers. |conv| Power converters. Two of the four big wheels that hold the station |wheels| steady. None of them is broken. They would simply get too |hot| hot.',
      'משאבה אחת נעצרה. היא בגודל של מייבש כביסה, והיא עשתה חצי מהקירור. מהקרקע מתחילים לכבות דברים. מחשבים. ממירי חשמל. שניים מארבעת הגלגלים הגדולים שמייצבים את התחנה. אף אחד מהם לא התקלקל. הם פשוט היו מתחממים יותר מדי.', 1.9],
    ['o3', 'And on the other side of the wall is space, where everybody knows it is cold. So |why| why does a station out there need cooling at all?',
      'ומעבר לדופן נמצא החלל, וכולם יודעים שבחלל קר. אז למה תחנה שטסה שם צריכה בכלל קירור?', 2.6],
    ['p1', 'Let us start with one small computer, that uses forty watts. In a |room| room, it warms up a little, and that is it. The air around it gets warm, and light, and rises, and cooler air takes its place. Now take the same computer out into |space| space. Most people expect it to freeze. The |opposite| opposite happens. It gets warmer, hour after hour, and stops only at two hundred and |burn| twenty-five degrees.',
      'נתחיל ממחשב קטן אחד, של 40 ואט. בחדר הוא מתחמם קצת, וזהו. האוויר שסביבו מתחמם, נעשה קל ועולה, ואוויר קריר בא במקומו. עכשיו הוציאו את אותו מחשב לחלל. רוב האנשים מצפים שהוא יקפא. קורה ההפך. הוא מתחמם שעה אחרי שעה, ונעצר רק ב-225 מעלות.', 2.6],
    ['a1', 'Because space is not cold in the way that the sea is cold. It is |empty| empty. Nothing touches the computer, so nothing takes its heat away. That is how a |thermos| thermos works. Between its two walls there is no air, and so the tea stays hot.',
      'כי החלל לא קר כמו שהים קר. הוא ריק. שום דבר לא נוגע במחשב, ולכן שום דבר לא לוקח ממנו את החום. כך עובד תרמוס. בין שתי הדפנות שלו אין אוויר, ולכן התה נשאר חם.', 2.3],
    ['a2', 'Heat has three roads out of a thing. The first is |air| air that moves. We call it |conv| convection, and in space this road is |closed| closed.',
      'לחום יש שלוש דרכים החוצה. הראשונה היא אוויר שזז. קוראים לזה הסעת חום, ובחלל הדרך הזאת סגורה.', 1.6],
    ['b1', 'The second road is light. Every warm thing shines, with a light that our eyes can not see. But your |hand| hand can feel it, next to an oven. This is heat |rad| radiation, and it needs no air at all. A computer that is painted |black| black sends out a lot of it, and stops at sixty-eight degrees. Shiny |shiny| metal sends out almost nothing. So its heat stays inside.',
      'הדרך השנייה היא אור. כל דבר חם זוהר, באור שהעיניים שלנו לא רואות. אבל היד מרגישה אותו, ליד תנור. זו קרינת חום, והיא לא צריכה אוויר בכלל. מחשב שצבוע שחור שולח הרבה ממנה, ונעצר ב-68 מעלות. מתכת מבריקה כמעט לא שולחת, ולכן החום שלה נשאר בפנים.', 2.4],
    ['b2', 'The third road is touch. Inside a material, heat runs from the hot side to the cold side, like in the handle of a |pot| pot. This is |cond| conduction. Four |screws| screws, a cool wall, and our computer stays at twenty-three degrees. So a satellite has no fans. Every box is screwed down |tight| tight.',
      'הדרך השלישית היא מגע. בתוך חומר, חום זורם מהצד החם לצד הקר, כמו בידית של סיר. זו הולכת חום. ארבעה ברגים, דופן קרירה, והמחשב שלנו נשאר על 23 מעלות. לכן בלוויין אין מאווררים. כל קופסה מוברגת חזק.', 2.3],
    ['c1', 'But this road can also do harm. The camera that looks at the |star| stars has to stay cold, ten below zero. And it stands on four |legs| legs, on a warm wall. Heat is climbing up to it, all the time.',
      'אבל הדרך הזאת יכולה גם להזיק. המצלמה שמביטה בכוכבים צריכה להישאר קרה, 10 מעלות מתחת לאפס. והיא עומדת על ארבע רגליים, על דופן חמה. חום מטפס אליה כל הזמן.', 1.4],
    ['n1', 'Let us count how much. The legs are aluminium. For every degree of difference, two thirds of a |one| watt goes through. The difference is thirty degrees, so |twenty| twenty watts climb up. The camera can get rid of only |three| three. Now we change one thing, the material. Through legs of glass |glass| fibre, almost nothing passes. A few hundredths of a watt.',
      'בואו נחשב כמה. הרגליים מאלומיניום. על כל מעלה של הפרש עוברים שני שלישים של ואט. ההפרש הוא 30 מעלות, ולכן 20 ואט מטפסים למעלה. המצלמה יכולה להיפטר רק מ-3. עכשיו משנים דבר אחד, את החומר. דרך רגליים מסיבי זכוכית כמעט שום דבר לא עובר. כמה מאיות של ואט.', 2.6],
    ['d1', 'So now the heat is in the outer wall. From there, only one road is left. Light. And then it matters what the wall can |sees| see. If it looks at the Earth, more than half of the heat comes |back| back, because the Earth is warm too, and bright. If it looks to the side, into the |black| black, almost nothing comes back. No cold comes in. The heat simply |leaves| leaves.',
      'אז עכשיו החום בדופן החיצונית. משם נשארה רק דרך אחת. אור. ואז חשוב מה הדופן רואה. אם היא פונה לכדור הארץ, יותר מחצי מהחום חוזר, כי גם כדור הארץ חם, ומאיר. אם היא פונה הצידה, אל השחור, כמעט שום דבר לא חוזר. שום קור לא נכנס. החום פשוט יוצא.', 2.3],
    ['d2', 'And where heat must not leave, we put on a |blanket| blanket. Thin shiny sheets, that do not touch each other. One |sheet| sheet is enough, to bring three hundred and fifty-six watts from each square metre, down to |seven| seven.',
      'ובמקום שממנו חום לא צריך לצאת, שמים שמיכה. יריעות דקות ומבריקות, שלא נוגעות זו בזו. מספיקה יריעה אחת כדי להוריד 356 ואט מכל מטר רבוע, ל-7.', 2.5],
    ['e1', 'Now look at the station again. It uses enough electricity for |homes| forty homes, and all of it turns into heat. It is too big for screws. So a liquid called |ammonia| ammonia runs through pipes. It picks up the heat, and brings it to these |white| white panels. They look into the black, and the heat leaves as light.',
      'עכשיו הסתכלו שוב על התחנה. היא צורכת חשמל כמו 40 בתים, וכולו הופך לחום. היא גדולה מדי בשביל ברגים. לכן נוזל בשם אמוניה זורם בצינורות. הוא אוסף את החום ומביא אותו ללוחות הלבנים האלה. הם פונים אל השחור, והחום יוצא כאור.', 1.7],
    ['e2', 'And the thing that moves this liquid is the |pump| pump. When it stopped, space was still black, and the panels were still there. But the heat had no way to |get| get to them. It took more than two weeks, and three |walks| spacewalks, to put in a new one.',
      'ומה שמזיז את הנוזל הזה הוא המשאבה. כשהיא נעצרה, החלל עדיין היה שחור, והלוחות עדיין היו שם. אבל לחום לא הייתה דרך להגיע אליהם. נדרשו יותר משבועיים, ושלוש הליכות חלל, כדי להתקין חדשה.', 1.8],
    ['e3', 'So here is the answer. Space does not |cool| cool you. It is empty. In an empty place, it is easy to get hot. And to get rid of heat, you have to |build| build it a road.',
      'אז זו התשובה. החלל לא מקרר אתכם. הוא ריק. במקום ריק קל להתחמם. וכדי להיפטר מחום, צריך לבנות לו דרך.', 2.3],
    ['t1', 'Three things to take with you. |one| Without air, two roads are left. Through a material, and by light.',
      'שלושה דברים לקחת. בלי אוויר נשארות שתי דרכים. דרך חומר, ובאור.', 0.8],
    ['t2', '|two| Short and thick aluminium leads heat. Long and thin glass fibre stops it.',
      'אלומיניום קצר ועבה מוביל חום. סיבי זכוכית ארוכים ודקים עוצרים אותו.', 0.8],
    ['t3', '|three| And the best place to send heat, is the black sky.',
      'והמקום הטוב ביותר לשלוח אליו חום הוא השמיים השחורים.', 1.2],
    ['t4', 'Now take the computer out into space yourself, and find the road that saves it.',
      'עכשיו הוציאו את המחשב לחלל בעצמכם, ומצאו את הדרך שמצילה אותו.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts;
    /* the computer of the topic's first demo, alone in a round window: at [x, y, r], in the place `at` from the moment a */
    function box(c, at, a, k) { F.window(c, function () { F.sim('t1-box', { k: k || at, st: [[a, { at: at, q: 40 }]], a: a, crop: [6, 34, 288, 288], box: [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]] }); }); }
    /* a flask cut in half: tea, two walls, and nothing between them. gap: 0..1 how much the empty space is lit */
    function flask(X, Y, gap) {
      var c = F.x, k, g, w = 165, h = 300; function shape(e) { c.beginPath(); c.moveTo(X - 78 - e * 0.6, Y - h - 40 - e * 0.2); c.lineTo(X - 78 - e * 0.6, Y - h + 20); c.quadraticCurveTo(X - w - e, Y - h + 50, X - w - e, Y - h + 140); c.lineTo(X - w - e, Y + h - 70 + e * 0.4); c.quadraticCurveTo(X - w - e, Y + h + e, X - w + 70 - e * 0.4, Y + h + e); c.lineTo(X + w - 70 + e * 0.4, Y + h + e); c.quadraticCurveTo(X + w + e, Y + h + e, X + w + e, Y + h - 70 + e * 0.4); c.lineTo(X + w + e, Y - h + 140); c.quadraticCurveTo(X + w + e, Y - h + 50, X + 78 + e * 0.6, Y - h + 20); c.lineTo(X + 78 + e * 0.6, Y - h - 40 - e * 0.2); }
      c.save(); shape(66); g = c.createLinearGradient(X - 240, 0, X + 240, 0); g.addColorStop(0, '#5d6878'); g.addColorStop(0.25, '#d7dee8'); g.addColorStop(0.6, '#8f9bab'); g.addColorStop(1, '#465060'); c.fillStyle = g; c.fill();
      shape(50); c.fillStyle = '#03060d'; c.fill(); if (gap > 0) { c.save(); c.globalAlpha *= gap; c.strokeStyle = C.ice; c.lineWidth = 5; c.shadowColor = C.ice; c.shadowBlur = 26; shape(28); c.setLineDash([2, 20]); c.lineCap = 'round'; c.stroke(); c.restore(); }
      shape(8); c.fillStyle = g; c.fill(); shape(-6); c.fillStyle = '#1a0f08'; c.fill(); c.save(); shape(-6); c.clip(); g = c.createLinearGradient(0, Y - 220, 0, Y + h); g.addColorStop(0, '#ffb45c'); g.addColorStop(0.25, '#e07b2c'); g.addColorStop(1, '#8a3a12'); c.fillStyle = g; c.beginPath(); c.moveTo(X - 300, Y - 190); for (k = -300; k <= 300; k += 20) c.lineTo(X + k, Y - 190 + 4 * Math.sin(k * 0.03 + F.t * 1.6)); c.lineTo(X + 300, Y + 400); c.lineTo(X - 300, Y + 400); c.fill(); c.restore();
      for (k = 0; k < 3; k++) { c.beginPath(); for (var q = 0; q <= 40; q++) { var u = q / 40, xx = X + (k - 1) * 44 + Math.sin(u * 6 + F.t * 1.3 + k * 2) * 20 * (0.3 + u), yy = Y - h - 50 - u * 110; if (q) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.strokeStyle = 'rgba(255,240,225,.28)'; c.lineWidth = 12; c.lineCap = 'round'; c.stroke(); }
      c.restore();
    }
    /* the pipes of the station over its photograph: warm drops run from the modules to the white panels while the pump works; run: how far they have come, hot: 0..1 */
    var PIPES = [[[960, 560], [960, 330], [560, 250], [250, 190]], [[960, 560], [960, 330], [1370, 230], [1690, 170]]];
    function pipes(al, run, hot) {
      if (al <= 0) return; var c = F.x; c.save(); c.globalAlpha *= al; PIPES.forEach(function (p) {
        F.poly(p, 'rgba(255,190,110,.35)', 10); var len = [0], k; for (k = 1; k < p.length; k++) len.push(len[k - 1] + Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1])); var L = len[len.length - 1];
        for (k = 0; k < 15; k++) { var d = ((run + k / 15) % 1) * L, j = 1; while (j < len.length - 1 && d > len[j]) j++; var u = (d - len[j - 1]) / (len[j] - len[j - 1]); F.dot(p[j - 1][0] + (p[j][0] - p[j - 1][0]) * u, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * u, 9, hot > 0.5 ? '#ff5a3c' : F.x && d / L > 0.75 ? '#9fd4ff' : '#ffb45c', { glow: 14 }); }
      }); c.restore();
    }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { P.night(F, 1); F.shade('r', 0.4); F.say(1, 'o1.alarm-0.5', ['הלילה האחרון', 'של יולי 2010'], { y: 430, s: 88, cs: [null, C.sun] }); } },
      { a: 'o1.alarm-0.4', fi: 0.25, draw: function () { var u = F.t - F.at('o1.alarm-0.2'); F.photo('film/iss-near.jpg', { z: [1.12, 1.2], x: 0.5, y: 0.35, flat: true, dim: 0.35, b: 'o2+0.4' }); F.fill('#ff2a1a', 0.26 * Math.pow(Math.abs(Math.sin(u * 5.2)), 2) * (u > 0 ? 1 : 0)); F.shade('r', 0.4); F.say('o1.alarm+0.1', 'o2-0.2', ['אזעקה'], { y: 480, s: 120, cs: [C.coral] }); } },
      { a: 'o2-0.3', fi: 0.8, draw: function () { F.photo('film/iss-arm.jpg', { z: [2.1, 1.75], x: [0.43, 0.42], y: [0.66, 0.62], flat: true, b: 'o2.off' }); F.shade('r', 0.55); F.say('o2.pump+0.1', 'o2.off-0.8', ['משאבה אחת', 'נעצרה'], { y: 430, s: 96, cs: [null, C.coral] }); } },
      { a: 'o2.off-0.6', fi: 0.9, draw: function () { F.photo('film/iss-far.jpg', { z: [1.3, 1.24], x: 0.96, y: 0.42, flat: true, dim: 0.12 + 0.5 * F.lin('o2.off', 'o2.hot') }); F.shade('r', 0.72); F.take('o3-0.3', [['o2.off+0.6', 'מכבים מחשבים'], ['o2.conv', 'ממירי חשמל'], ['o2.wheels-1.6', 'שני גלגלים מתוך ארבעה']], { y: 330, step: 150 }); } },
      { a: 'o3-0.4', fi: 1, draw: function () { F.photo('ch5/station', { z: [1.34, 1.44], x: 0.97, y: 0.3, dim: 0.12, b: 'p1' }); F.shade('r', 0.62); F.title('o3.why-0.3', 'p1-0.4', 'החידה', ['בחלל קר.', 'אז למה צריך לקרר?'], { y: 400, s: 92 }); } },
      /* ---- what everybody expects ---- */
      { a: 'p1-0.4', fi: 0.9, open: [560, 470, 60], draw: function () { F.space(); box([560, 470, 400], 'room', 'p1-0.4'); F.num('p1+1.2', 'p1.room-0.7', '40', 'ואט, כמו נורה', { y: 540, s: 230 }); F.say('p1.room+0.6', 'p1.space-1.2', ['בחדר:', 'האוויר לוקח', 'את החום'], { y: 390, s: 88, cs: [C.sun] }); } },
      { a: 'p1.space-0.8', fi: 0.8, draw: function () { F.space(); box([560, 470, 400], 'metal', 'p1.space-0.8'); F.say('p1.space+0.1', 'p1.opposite-0.3', ['בחלל:', 'אין מי שייקח'], { y: 420, s: 88, cs: [C.ice] }); F.num('p1.burn-0.5', 'a1-0.4', '225°', 'שם הוא נעצר', { y: 540, s: 250 }); } },
      { a: 'a1-0.4', fi: 0.9, draw: function () { F.photo('ch5/station', { z: [1.5, 1.56], x: 0.97, y: 0.06, dim: 0.3 }); F.shade('r', 0.6); F.say('a1+1.2', 'a1.thermos-1.4', ['החלל לא קר.', 'הוא ריק.'], { y: 420, s: 108, cs: [null, C.sun] }); } },
      { a: 'a1.thermos-1.1', fi: 0.8, draw: function () { F.space(); flask(620, 480, F.io('a1.thermos+1.6', null, 0.7)); F.say('a1.thermos', 'a2-0.3', ['תרמוס:', 'רווח בלי אוויר'], { y: 420, s: 88, cs: [null, C.ice] }); } },
      { a: 'a2-0.4', fi: 0.8, draw: function () { F.space(); box([560, 470, 400], 'room', 'a2-0.4', 'r2'); F.say('a2+0.4', 'a2.conv-0.5', ['דרך ראשונה:', 'אוויר שזז'], { y: 420, s: 88, cs: [C.sun] }); F.term('a2.conv-0.1', 'b1-0.3', 'הסעת חום', ['אוויר חם עולה', 'ולוקח איתו את החום.'], { y: 400, s: 104 }); F.say('a2.closed-0.1', 'b1-0.3', ['בחלל: סגורה'], { y: 690, s: 66, cs: [C.coral] }); } },
      /* ---- the second road: light ---- */
      { a: 'b1-0.4', fi: 0.8, draw: function () { F.space(); box([560, 470, 400], 'paint', 'b1-0.4'); F.say('b1+0.4', 'b1.rad-0.5', ['דרך שנייה:', 'אור שלא רואים'], { y: 420, s: 88, cs: [C.sun] }); F.term('b1.rad-0.1', 'b1.black-0.9', 'קרינת חום', ['כל דבר חם שולח אותה,', 'גם בלי אוויר.'], { y: 410, s: 104 }); } },
      { a: 'b1.black-0.8', fi: 0.7, draw: function () {
        F.space(); var al = F.io('b1.shiny-0.6', null, 0.5); box([1330, 400, 290], 'paint', 'b1.black-3', 'p2'); F.text('צבוע שחור', 1330, 770, { s: 54, w: 700, a: 'center' }); F.text('נעצר ב-68°', 1330, 846, { s: 56, w: 700, a: 'center', c: C.sun });
        if (al > 0) { F.x.save(); F.x.globalAlpha *= al; box([590, 400, 290], 'metal', 'b1.shiny-3', 'm2'); F.text('מתכת מבריקה', 590, 770, { s: 54, w: 700, a: 'center' }); F.text('ממשיך להתחמם', 590, 846, { s: 56, w: 700, a: 'center', c: C.coral }); F.x.restore(); }
      } },
      /* ---- the third road: touch ---- */
      { a: 'b2-0.4', fi: 0.8, draw: function () { F.space(); box([560, 470, 400], 'wall', 'b2-0.4'); F.say('b2+0.4', 'b2.cond-0.5', ['דרך שלישית:', 'מגע'], { y: 420, s: 96, cs: [C.sun] }); F.term('b2.cond-0.1', 'b2.screws+1.1', 'הולכת חום', ['דרך חומר, מהחם אל הקר.'], { y: 420, s: 104 }); F.num('b2.screws+1.7', 'c1-0.4', '23°', 'ארבעה ברגים ודופן קרירה', { y: 540, s: 250 }); } },
      /* ---- the legs of the star camera ---- */
      { a: 'c1-0.4', fi: 0.9, open: [560, 470, 400], draw: function () { F.space(); F.sat({ sat: { wing: 0, glow: F.t > F.at('c1.star-0.4') ? { star1: '#7fd0ff', star2: '#7fd0ff' } : null }, cam: { yaw: 124 + 7 * F.go('c1-0.4', 'c1.legs'), pitch: 38, dist: 6, fov: 32, at: [0, 0, -0.35], shift: [-0.16, -0.04] } }); F.say('c1.star-0.2', 'c1.legs-0.6', ['מצלמת הכוכבים:', '10 מתחת לאפס'], { y: 420, s: 78, cs: [null, C.ice] }); } },
      { a: 'c1.legs-0.8', fi: 0.8, draw: function () { F.space(); F.sim('t1-rod', { st: [['c1.legs-0.8', { mat: 'al', len: 10, ar: 4 }]], a: 'c1.legs-0.8' }); } },
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('ch5/truss', { z: [1.05, 1.12], dim: 0.7 }); F.sum('n1.glass-1.2', [['n1.one-0.6', 'על כל מעלה של הפרש', '0.67', 'ואט'], ['n1.twenty-0.2', 'כפול 30 מעלות', '20', 'ואט'], ['n1.three-0.2', 'המצלמה נפטרת רק מ-', '3', 'ואט']], { y: 330, step: 160, wide: 1100 }); } },
      { a: 'n1.glass-1', fi: 0.8, draw: function () { F.space(); F.sim('t1-rod', { k: 'g', st: [['n1.glass-1', { mat: 'gf', len: 10, ar: 4 }]], a: 'n1.glass-1' }); } },
      /* ---- what the wall sees ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t1-see', { st: [['d1-0.4', { a: 0 }], ['d1.black-1.2', { a: 0 }], ['d1.black+0.9', { a: 90 }]], a: 'd1-0.4' }); } },
      { a: 'd2-0.4', fi: 0.8, draw: function () { F.clip('foil', { speed: 0.6 }); F.shade('r', 0.6); F.say('d2.blanket-0.2', 'd2.sheet-1.2', ['שמיכה', 'מיריעות מבריקות'], { y: 420, s: 84, cs: [C.sun] }); } },
      { a: 'd2.sheet-1', fi: 0.8, draw: function () { F.space(); F.sim('t1-foil', { st: function () { return { n: F.t < F.at('d2.sheet+0.2') ? 0 : 1 }; }, a: 'd2.sheet-1' }); } },
      /* ---- the station, understood ---- */
      { a: 'e1-0.4', fi: 1.1, draw: function () { F.photo('film/iss-far.jpg', { z: [1.0, 1.1], x: 0.5, y: 0.45, flat: true, b: 'e1.ammonia' }); F.shade('r', 0.6); F.num('e1.homes-0.3', 'e1.ammonia-2.6', '40 בתים', 'כזאת היא צריכת החשמל', { y: 560, s: 150, us: 50 }); } },
      { a: 'e1.ammonia-2', fi: 0.9, draw: function () { var t = F.t - F.at('e1.ammonia'); F.photo('film/iss-near.jpg', { z: [1.12, 1.12], x: 0.5, y: 0.1, flat: true, dim: 0.22 }); pipes(F.io('e1.ammonia-0.3', null, 0.8), Math.max(0, t) * 0.09, 0); F.say('e1.ammonia', 'e1.white-0.6', ['אמוניה בצינורות'], { side: 'c', y: 800, s: 70, cs: [C.sun] }); F.say('e1.white-0.2', 'e2-0.3', ['לוחות לבנים: מקרנים'], { side: 'c', y: 800, s: 70, cs: [C.ice] }); } },
      { a: 'e2-0.3', fi: 0.6, draw: function () { var stop = F.at('e2.pump+0.4'), t0 = F.at('e1.ammonia'), t = Math.min(F.t, stop) - t0; F.photo('film/iss-near.jpg', { z: [1.12, 1.12], x: 0.5, y: 0.1, flat: true, dim: 0.22 + 0.2 * F.go('e2.pump+0.4', 'e2.pump+1.4') }); pipes(1, t * 0.09, F.t > stop ? 1 : 0); F.say('e2.pump+0.5', 'e2.walks-1.9', ['המשאבה עומדת, והחום נשאר'], { side: 'c', y: 800, s: 70, cs: [C.coral] }); } },
      { a: 'e2.walks-1.7', fi: 0.8, draw: function () { F.photo('film/iss-walk.jpg', { z: [1.05, 1.14], x: 0.35, y: 0.4, flat: true, b: 'e2.walks+1.6' }); F.shade('r', 0.6); F.say('e2.walks-1.3', 'e3-0.3', ['יותר משבועיים,', 'שלוש הליכות חלל'], { y: 420, s: 76 }); } },
      { a: 'e3-0.4', fi: 1.1, draw: function () { F.photo('ch5/station', { z: [1.36, 1.48], x: 0.97, y: 0.3, dim: 0.14 }); F.shade('r', 0.62); F.title('e3.cool-0.3', 'e3.build-0.9', 'למה צריך לקרר?', ['כי החלל ריק'], { y: 440, s: 112 }); F.say('e3.build-0.5', 't1-0.3', ['לחום צריך', 'לבנות דרך'], { y: 420, s: 104, cs: [null, C.sun] }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch5/truss', { z: [1.08, 1.15], dim: 0.66 }); F.take('t4-0.2', [['t1.one', 'בלי אוויר נשארות שתי דרכים', 'דרך חומר, ובאור.'], ['t2.two', 'קצר ועבה מוביל, ארוך ודק עוצר', 'אלומיניום מול סיבי זכוכית.'], ['t3.three', 'שולחים חום אל השחור', 'משם כמעט שום דבר לא חוזר.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { F.space(); F.sim('t1-box', { k: 'z', st: [['t4-0.3', { at: 'room', q: 40 }], ['t4+1.6', { at: 'paint' }]], a: 't4-0.3' }); } }
    ];
  }
});
