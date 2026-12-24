/* Chapter 5, the opening film: how a piece of cloth saved a space station (Skylab, 1973), and the question of the chapter. */
FILM({
  name: 'חתיכת הבד שהצילה תחנת חלל',
  about: 'מאי 1973: תחנת החלל Skylab מאבדת בדרך למעלה את המגן שלה, והופכת לתנור. אחרי עשרה ימים מצילה אותה חתיכת בד. ומשם: השאלה של פרק 5, למה היא חשובה ללוויין שלנו, ומפת הנושאים.',
  sources: ['NASA SP-400: Skylab, Our First Space Station', 'NASA SP-4208: Living and Working in Space', 'NASA KSC, Skylab (ksc_042308_skylab1)', 'NASA, Earth in 4K (jsc2023m000111)'],
  rate: '-7%',
  clips: {
    shield: { url: 'https://images-assets.nasa.gov/video/ksc_042308_skylab1/ksc_042308_skylab1~orig.mp4', a: 121.9, d: 3.6, vf: 'crop=580:436:110:8', credit: 'NASA' },
    round: { url: 'https://images-assets.nasa.gov/video/ksc_042308_skylab1/ksc_042308_skylab1~orig.mp4', a: 138.2, d: 14.6, vf: 'crop=580:436:110:8', credit: 'NASA' },
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' },
    foil: { url: 'https://images-assets.nasa.gov/video/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03~large.mp4', a: 78.6, d: 4.6, credit: 'NASA/JPL-Caltech' },
    runner: { url: 'https://images-assets.nasa.gov/video/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03/JPL-20231206-CLIPPRf-0001-Spacecraft_Makers_Episode_03~large.mp4', a: 68.4, d: 4.4, credit: 'NASA/JPL-Caltech' },
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA' }
  },
  music: [[0, 'wonder'], ['o2-0.3', 'tense'], ['o4-0.4', 'walk'], ['o5.cool-0.6', 'float'], ['q1-0.6', 'title'], ['g1-0.4', 'float'], ['g2-0.4', 'dark'], ['w1-0.4', 'float'], ['r1-0.4', 'walk'], ['e1-0.4', 'end']],
  fx: [['rumble', 0.2, 'o1.end+0.8', 0.9], ['thud', 'o1.skylab'], ['thud', 'o2.rips'], ['rumble', 'o2.rips', 'o2.rips+1.6', 0.7], ['tick', 'o2.bare'], ['tick', 'o3.fifty'], ['thud', 'o3.crew'], ['tick', 'o4.cloth'], ['tick', 'o5.small'], ['whoosh', 'o5.open-0.3', 2], ['tick', 'o5.cool'], ['thud', 'q1.hot'], ['tick', 'q1.cold'], ['tick', 'g1.air'], ['tick', 'g2.noon'], ['whoosh', 'g2.night-0.8', 2], ['whoosh', 'w1.shadow-1', 2.4], ['tick', 'r1.laptop'], ['tick', 'r1.roof'], ['tick', 'r1.runner'], ['tick', 'w1.battery'],
    ['tick', 'k1.m1'], ['tick', 'k1.m2'], ['tick', 'k1.m3'], ['tick', 'k2.m4'], ['tick', 'k2.m5'], ['tick', 'k2.m6'], ['tick', 'e1.worked'], ['whoosh', 'e1.put-0.2', 2]],
  rows: [
    ['o1', 'May, nineteen seventy-three. The last of the Moon rockets lifts the first American space station. Its name is |skylab| Skylab.',
      'מאי 1973. האחרון שבמשגרי הירח מרים את תחנת החלל הראשונה של ארצות הברית. שמה Skylab.', 1.5],
    ['o2', 'But sixty-three seconds after launch, the wind |rips| rips off the thin shield that was wrapped around it. The station does reach its orbit. But one of its walls is now |bare| bare, in full sunlight.',
      'אבל 63 שניות אחרי ההמראה תולש זרם האוויר את המגן הדק שעטף אותה. התחנה כן מגיעה למסלול. אבל דופן אחת שלה נשארה חשופה, מול השמש.', 1.6],
    ['o3', 'That wall gets a hundred degrees hotter than planned. Inside, it is |fifty| fifty-four degrees. The food may spoil. The film in the cameras may be ruined. And the |crew| crew, that was ready to fly the next day, stays on the ground.',
      'הדופן הזאת מתחממת במאה מעלות יותר מהמתוכנן. בפנים כבר 54 מעלות. האוכל עלול להתקלקל. הסרטים שבמצלמות עלולים להיהרס. והצוות, שהיה מוכן להמריא למחרת, נשאר על הקרקע.', 1.7],
    ['o4', 'There is no spare wall, and no time to build one. So the engineers do something else. They |sew| sew. In ten days, they make a sunshade, out of thin |cloth| cloth.',
      'אין דופן חלופית, ואין זמן לבנות אחת. אז המהנדסים עושים משהו אחר. הם תופרים. בתוך עשרה ימים הם מכינים שמשייה, מבד דק.', 1.4],
    ['o5', 'The astronauts push it out, through a hole only |small| twenty centimetres wide. They |open| open it over the wall, like an umbrella. And slowly, the station begins to |cool| cool down.',
      'האסטרונאוטים דוחפים אותה החוצה, דרך פתח ברוחב 20 סנטימטרים בלבד. הם פורשים אותה מעל הדופן, כמו מטרייה. ולאט לאט, התחנה מתחילה להתקרר.', 2.3],
    ['q1', 'A piece of cloth, between a home and an oven. This is what this chapter is about. How do you keep a satellite not too |hot| hot, and not too |cold| cold, between a burning Sun and a frozen sky?',
      'חתיכת בד, בין בית לבין תנור. על זה הפרק הזה. איך שומרים על לוויין לא חם מדי, ולא קר מדי, בין שמש לוהטת לשמיים קפואים?', 2.4],
    ['g1', 'On the ground, we almost never meet this problem. When the sun burns, a wind cools us. When the night is cold, the |air| air keeps some of the heat for us. It is a blanket, and it is a fan, and nobody |notice| notices it.',
      'על הקרקע אנחנו כמעט לא פוגשים את הבעיה הזאת. כשהשמש שורפת, רוח מקררת אותנו. כשהלילה קר, האוויר שומר לנו קצת מהחום. הוא גם שמיכה וגם מאוורר, ואף אחד לא שם לב אליו.', 1.3],
    ['g2', 'Above it, there is nothing to even things out. The Moon is as far from the Sun as we are. And still, at |noon| noon, its ground is at a hundred and twenty degrees. And at |night| night, at minus a hundred and thirty.',
      'מעליו אין מי שיאזן. הירח רחוק מהשמש בערך כמונו. ובכל זאת, בצהריים הקרקע שלו ב-120 מעלות. ובלילה, במינוס 130.', 2.0],
    ['w1', 'Our satellite has this problem on both sides. For one hour, it flies in |light| sunlight that is stronger than any on the ground. Then it falls into |shadow| shadow, for thirty-five minutes. There is no air around it, to cool it, or to warm it. And in the middle of all that, its |battery| battery wants to stay between ten and thirty degrees. As if it was sitting in a room.',
      'ללוויין שלנו יש את הבעיה הזאת משני הצדדים. במשך שעה הוא טס בשמש חזקה יותר מכל שמש על הקרקע. ואז הוא נכנס לצל, ל-35 דקות. אין סביבו אוויר, שיקרר או יחמם אותו. ובתוך כל זה הסוללה שלו רוצה להישאר בין 10 ל-30 מעלות. כאילו היא יושבת בחדר.', 1.8],
    ['r1', 'And it is not only about space. The pipe that cools your |laptop| laptop. The water heater on the |roof| roof. The silver blanket of a marathon |runner| runner. All of them use the same few rules.',
      'וזה לא רק בחלל. הצינור שמקרר את המחשב הנייד. דוד השמש שעל הגג. השמיכה הכסופה של רצי מרתון. כולם משתמשים באותם כמה כללים.', 1.5],
    ['k1', 'So we will build the answer in six steps. |m1| How heat moves, when there is no air. |m2| Where it comes from, even in the dark. |m3| Why everything glows, and what temperature it chooses.',
      'אז נבנה את התשובה בשישה צעדים. איך חום זז, כשאין אוויר. מאיפה הוא בא, גם בחושך. למה הכול זוהר, ואיזו טמפרטורה הוא בוחר.', 0.7],
    ['k2', '|m4| How a colour can make cold. |m5| Then, the heat balance of our own satellite. And |m6| at the end, the tools of the hardest missions, and the room that tells you if you were right.',
      'איך צבע יכול לעשות קור. אחר כך, מאזן החום של הלוויין שלנו. ובסוף, הכלים של המשימות הקשות ביותר, והחדר שאומר לכם אם צדקתם.', 1.9],
    ['e1', 'At the end of the chapter, you will be able to calculate why that cloth |worked| worked. But we start with something small. Take a computer from your desk, and |put| put it in space. Everybody knows that space is cold. So watch what happens to it.',
      'בסוף הפרק תדעו לחשב למה הבד הזה עבד. אבל מתחילים במשהו קטן. קחו מחשב מהשולחן, ושימו אותו בחלל. כולם יודעים שבחלל קר. אז שימו לב מה קורה לו.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts;
    var MAP = [['ch5/truss', 'איך חום זז', 'בלי אוויר?', 'k1.m1'], ['ch5/clouds', 'מאיפה הוא בא,', 'גם בחושך?', 'k1.m2'], ['ch5/sun-star', 'למה הכול זוהר,', 'ובאיזו טמפרטורה?', 'k1.m3'], ['ch5/hubble-foil', 'איך צבע', 'עושה קור?', 'k2.m4'], ['ch5/doors', 'מאזן החום', 'של הלוויין שלנו', 'k2.m5'], ['ch5/webb-shield', 'ארגז הכלים,', 'והמבחן', 'k2.m6']];
    return [
      { a: 0, fi: 0.9, draw: function () { F.photo('film/sky-launch.jpg', { z: [1.02, 1.16], y: 0.4, flat: true, b: 'o2+0.5' }); F.shade('r', 0.35); F.say(0.8, 'o1.skylab-0.5', ['14 במאי 1973'], { y: 300, s: 92 }); F.say('o1.skylab-0.2', 'o2-0.3', ['Skylab', 'תחנת חלל'], { y: 300, s: 96, cs: [null, C.sun] }); } },
      { a: 'o2-0.4', fi: 0.8, open: [960, 380, 30], draw: function () { F.space(); P.reel(F, 'shield', [620, 460, 390], { speed: 0.62 }); F.num('o2+0.5', 'o2.rips-0.1', '63', 'שניות אחרי ההמראה', { y: 520, s: 210, us: 46 }); F.say('o2.rips', 'o2.bare-1.6', ['המגן נתלש'], { y: 480, s: 92, cs: [C.coral] }); } },
      { a: 'o2.bare-1.3', fi: 0.9, draw: function () { F.photo('film/sky-bare.jpg', { z: [1.0, 1.12], y: 0.62, flat: true, b: 'o3.fifty' }); F.shade('r', 0.45); F.say('o2.bare-0.2', 'o3-0.2', ['דופן חשופה', 'מול השמש'], { y: 420, s: 92, cs: [null, C.sun] }); } },
      { a: 'o3+1.4', fi: 0.9, draw: function () {
        var v = 24 + 30 * F.go('o3+1.6', 'o3.fifty+0.6'); F.space(); P.reel(F, 'round', [600, 460, 390], { speed: 0.9 }); P.thermo(F, 1440, 190, 470, v, { lo: 0, hi: 70, al: F.io('o3+1.7', 'o3.crew-0.3', 0.6, 0.4), s: 110 }); F.say('o3.crew-0.1', 'o4-0.3', ['הצוות נשאר', 'על הקרקע'], { y: 440, s: 88 });
      } },
      { a: 'o4-0.4', fi: 0.9, draw: function () { F.photo('film/sky-sew.jpg', { z: [1.0, 1.14], x: 0.5, y: 0.45, flat: true, b: 'o4.cloth+0.4' }); F.shade('r', 0.72); F.say('o4.sew-0.2', 'o4.cloth-0.9', ['תופרים'], { y: 440, s: 104 }); } },
      { a: 'o4.cloth-0.6', fi: 0.8, draw: function () { F.photo('film/sky-cloth.jpg', { z: [1.12, 1.02], y: 0.62, flat: true, dim: 0.12 }); F.shade('r', 0.78); F.say('o4.cloth-0.1', 'o5-0.3', ['10 ימים,', 'ושמשייה מבד'], { y: 420, s: 92, cs: [null, C.sun] }); } },
      { a: 'o5-0.4', fi: 0.9, draw: function () { F.photo('film/sky-hatch.jpg', { z: [1.02, 1.2], x: 0.5, y: 0.4, flat: true, b: 'o5.open' }); F.shade('r', 0.66); F.say('o5.small-0.2', 'o5.open-0.6', ['פתח של', '20 ס"מ'], { y: 420, s: 92, cs: [null, C.sun] }); } },
      { a: 'o5.open-0.4', fi: 1.1, open: [900, 440, 60], draw: function () { var v = 54 - 29 * F.go('o5.cool-0.4', 'q1-0.6'); F.photo('film/sky-shade.jpg', { z: [1.0, 1.1], x: 0.5, y: 0.12, flat: true }); F.shade('r', 0.8); P.thermo(F, 1480, 220, 440, v, { lo: 0, hi: 70, al: F.io('o5.cool-0.9', 'q1-0.5', 0.6, 0.4), s: 110 }); } },
      /* ---- the question ---- */
      { a: 'q1-0.5', fi: 1.1, draw: function () { F.photo('ch5/sun-star', { z: [1.04, 1.14], dim: 0.24, shade: 'r', deep: 0.62 }); F.title('q1+3.2', 'g1-0.4', 'פרק 5: בקרת טמפרטורה', ['לא חם מדי,', 'ולא קר מדי'], { y: 380, s: 124 }); F.say('q1.cold+0.2', 'g1-0.4', ['איך שומרים על לוויין,', 'בין שמש לוהטת לשמיים קפואים?'], { y: 690, s: 58, w: 600, c: C.ink }); } },
      /* ---- what the air does for us, and what is left without it ---- */
      { a: 'g1-0.4', fi: 1, draw: function () { F.photo('ch5/sunset', { z: [1.04, 1.13], dim: 0.12 }); F.shade('r', 0.6); F.say('g1.air-0.2', 'g2-0.3', ['האוויר:', 'שמיכה ומאוורר'], { y: 372, s: 92, cs: [null, C.ice] }); } },
      { a: 'g2-0.4', fi: 1, draw: function () { var v = 20 + 100 * F.go('g2.noon-0.9', 'g2.noon+0.8') - 250 * F.go('g2.night-0.7', 'g2.night+1.9'); F.photo('film/moon.jpg', { z: [1.04, 1.16], flat: true, dim: 0.2 + 0.4 * F.go('g2.night-0.8', 'g2.night+1.4') }); F.shade('r', 0.66); P.thermo(F, 1440, 190, 470, v, { lo: -150, hi: 140, al: F.io('g2.noon-1.2', 'w1-0.3', 0.6, 0.4), s: 116 }); } },
      /* ---- our satellite ---- */
      { a: 'w1-0.4', fi: 1, open: [660, 470, 40], draw: function () {
        var u = F.t - F.at('w1'), n = F.go('w1.shadow-1.1', 'w1.shadow+1'), b = F.io('w1.battery-0.5', 'r1-0.4', 0.6, 0.4); F.clip('ocean', { speed: 0.42, y: 0.05 }); if (n > 0) { F.x.save(); F.x.globalAlpha *= n; P.night(F, 1, { a: 'w1.shadow-1.2' }); F.x.restore(); }
        F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.6), S.turn([1, 0, 0], 4)), cam: { yaw: 118 - u, pitch: 16, dist: 8.6, fov: 32, at: [0, 0, 0], shift: [-0.15, -0.06] }, sun: [0.3, 0.5, -0.8], shine: 1 - 0.97 * n, amb: 0.2 - 0.1 * n });
        F.shade('r', 0.6); F.say('w1.light-0.3', 'w1.shadow-0.9', ['שמש:', '63 דקות'], { y: 440, s: 92, cs: [C.sun] }); F.say('w1.shadow-0.2', 'w1.shadow+4.4', ['צל:', '35 דקות'], { y: 440, s: 92, cs: [C.ice] }); F.say('w1.shadow+4.8', 'w1.battery-0.7', ['ואין אוויר'], { y: 480, s: 92 });
        P.thermo(F, 1660, 200, 460, 20 + 7 * Math.sin((F.t - F.at('w1.battery')) * 0.9), { lo: -20, hi: 60, ok: [10, 30], al: b, s: 0 }); F.text('הסוללה', 1400, 300, { s: 72, w: 800, a: 'right', al: b });
      } },
      { a: 'r1-0.4', fi: 0.9, draw: function () { F.clip('foil', { speed: 0.6 }); F.shade('r', 0.68); F.say('r1.laptop-0.6', 'k1-0.3', ['הצינור שבמחשב הנייד'], { y: 330, s: 66 }); F.say('r1.roof-0.8', 'k1-0.3', ['דוד השמש על הגג'], { y: 440, s: 66 }); F.say('r1.runner-1', 'k1-0.3', ['השמיכה של רצי מרתון'], { y: 550, s: 66 }); } },
      { a: 'r1.runner-1.1', fi: 0.8, draw: function () { F.clip('runner', { speed: 0.6 }); F.shade('r', 0.68); [['הצינור שבמחשב הנייד', 330], ['דוד השמש על הגג', 440], ['השמיכה של רצי מרתון', 550]].forEach(function (m, i) { F.say(i < 2 ? 'r1.runner-2' : 'r1.runner-1', 'k1-0.3', [m[0]], { y: m[1], s: 66, cs: [i === 2 ? C.sun : null] }); }); } },
      /* ---- the map of the chapter ---- */
      { a: 'k1-0.4', fi: 0.9, draw: function () {
        F.space(); F.text('שישה צעדים', 960, 480, { s: 130, w: 800, a: 'center', al: F.io('k1', 'k1.m1-0.3', 0.5, 0.35) }); MAP.forEach(function (m, i) {
          var c = i % 3, r = Math.floor(i / 3), X = 1560 - c * 600, Y = 215 + r * 425, p = F.io(m[3] + '-0.15', null, 0.6), here = F.t >= F.at(m[3]) - 0.15 && (i === 5 || F.t < F.at(MAP[i + 1][3]) - 0.15); if (p <= 0) return; var R = 150 * (0.86 + 0.14 * F.eo(p));
          F.x.save(); F.x.globalAlpha *= p * (here || F.after('k2.end+0.4') ? 1 : 0.72); F.port(m[0], [X, Y, R], { c: here ? C.sun : 'rgba(255,255,255,.7)' }); F.x.restore(); F.text(String(i + 1), X + R + 46, Y - R + 60, { s: 58, w: 800, a: 'center', c: here ? C.sun : C.dim, al: p });
          F.text(m[1], X, Y + R + 50, { s: 40, w: 600, a: 'center', al: p }); F.text(m[2], X, Y + R + 94, { s: 40, w: 600, a: 'center', al: p });
        });
      } },
      /* ---- back to the cloth, and on to the first guess ---- */
      { a: 'e1-0.5', fi: 1.1, open: [1560, 215, 150], draw: function () { F.photo('film/sky-shade.jpg', { z: [1.12, 1.2], x: 0.5, y: 0.12, flat: true, dim: 0.12, b: 'e1.put' }); F.shade('r', 0.8); F.say('e1.worked-1.4', 'e1.put-1.6', ['למה הבד עבד?', 'בסוף תדעו לחשב'], { y: 430, s: 84 }); } },
      { a: 'e1.put-1.4', fi: 0.9, draw: function () { F.space(); F.sim('t1-box', { st: [['e1.put-1.4', { at: 'room' }], ['e1.put+0.6', { at: 'metal' }]], a: 'e1.put-1.4' }); } }
    ];
  }
});
