/* Chapter 5, topic 2: a picture of a hurricane that was taken in complete darkness, without a lamp. The four sources of heat of a satellite, and the one that nobody expects: the Earth itself. */
FILM({
  name: 'מי האיר את הסופה?',
  about: 'לילה של ספטמבר 1964, ולוויין מצייר סופת הוריקן בחושך גמור, בלי שמש ובלי פנס. בדרך לתשובה: ארבעת מקורות החום של הלוויין שלנו. השמש, כדור הארץ כמראה, כדור הארץ כגוף חם, ו-200 הוואט של הלוויין עצמו.',
  sources: ['NASA Earth Observatory: The Legacy of Nimbus', 'צילום הסופה: NSIDC/CIRES, Nimbus Data Rescue Project, 18.9.1964', 'NASA CERES: החום והאור שכדור הארץ מחזיר, מרץ 2018'],
  rate: '-7%',
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    blue: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 362, d: 8, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' }
  },
  music: [[0, 'dark'], ['o2-0.4', 'title'], ['s1-0.4', 'walk'], ['s2-0.4', 'float'], ['m1-0.4', 'float'], ['w1-0.4', 'tense'], ['w2-0.4', 'wonder'], ['i1-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['hiss', 'o1.line-1', 'o1.end+1'], ['tick', 'o2.eye'], ['thud', 'o2.who+0.2'], ['tick', 's1.watts'], ['whoosh', 's3.turns-0.4', 2], ['tick', 's4.one'], ['whoosh', 's2.january-0.6', 2], ['tick', 'm1.albedo'], ['whoosh', 'w1.shadow-0.5', 2.4], ['thud', 'w1.left'], ['tick', 'w2.infrared'], ['tick', 'w2.desert'],
    ['tick', 'i1.heat'], ['radio', 'i1.radio-0.2', 'i1.radio+1.6'], ['tick', 'n1.base'], ['tick', 'n1.cam+2.4'], ['tick', 'n1.tx'], ['tick', 'n1.more-0.5'], ['thud', 'n1.sum'], ['tick', 'e1.sea'], ['tick', 'e1.dark'], ['tick', 'e1.eye'], ['thud', 'e2.itself'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'September, nineteen sixty-four. A new satellite, Nimbus |one| one, flies over the Atlantic Ocean, in the middle of the night. There is no sun below it, and no |lamp| lamp on board. And |line| line by line, it draws this.',
      'ספטמבר 1964. לוויין חדש, Nimbus 1, טס מעל האוקיינוס האטלנטי באמצע הלילה. אין מתחתיו שמש, ואין עליו פנס. ושורה אחרי שורה, הוא מצייר את זה.', 3.6],
    ['o2', 'A |storm| hurricane. You can see its arms, and the |eye| eye in the middle, shining. Before this satellite, hurricanes were seen from space only by day. So |who| who lit the storm?',
      'סופת הוריקן. רואים את הזרועות שלה, ואת העין באמצע, זוהרת. לפני הלוויין הזה ראו סופות כאלה מהחלל רק ביום. אז מי האיר את הסופה?', 2.6],
    ['s1', 'Let us fly with our own satellite, and ask who warms it. The first answer is |sun| easy. The Sun. Every square metre that faces it gets thirteen hundred and sixty-one |watts| watts, like a small electric heater.',
      'נטוס עם הלוויין שלנו, ונשאל מי מחמם אותו. התשובה הראשונה קלה. השמש. כל מטר רבוע שפונה אליה מקבל 1,361 ואט, כמו תנור חשמלי קטן.', 1.4],
    ['s3', 'The satellite turns once in every orbit, so its sides take |turns| turns.',
      'הלוויין מסתובב פעם אחת בכל הקפה, ולכן הדפנות שלו מתחלפות.', 3.0],
    ['s4', 'Only |one| one side never sees the Sun at all. Remember it. This is where the heat will go |out| out.',
      'רק דופן אחת לא רואה שמש אף פעם. זכרו אותה. משם החום יצא.', 1.9],
    ['s2', 'And a small surprise. For a satellite, summer is in |january| January. That is when the Earth is closest to the Sun, five million kilometres closer than in July. On the ground, the tilt of the Earth decides. Up here, only the |distance| distance counts.',
      'והפתעה קטנה. אצל לוויין, הקיץ הוא בינואר. אז כדור הארץ הכי קרוב לשמש, קרוב ב-5 מיליון ק"מ יותר מאשר ביולי. על הקרקע קובעת הנטייה של כדור הארץ. כאן למעלה קובע רק המרחק.', 1.8],
    ['m1', 'The second source is under us. By day, the Earth is a |mirror| mirror. Clouds, snow and sand throw back about a third of the sunlight. This share is called the |albedo| albedo. Over the day side, it brings us more than two hundred watts, from |below| below.',
      'המקור השני נמצא מתחתינו. ביום, כדור הארץ הוא מראה. עננים, שלג וחול מחזירים בערך שליש מאור השמש. החלק הזה נקרא אלבדו. מעל הצד המואר הוא מביא לנו יותר מ-200 ואט, מלמטה.', 1.8],
    ['w1', 'Now we fly into the |shadow| shadow. The Sun is gone. The mirror is dark. So the heat from below should be |zero| zero. But the meter never gets there. On average, a hundred and |left| eighty-nine watts keep coming. All night long.',
      'עכשיו נכנסים לצל. השמש נעלמה. המראה חשוכה. אז החום מלמטה היה צריך להיות אפס. אבל המד לא מגיע לשם. בממוצע, 189 ואט ממשיכים להגיע. כל הלילה.', 1.9],
    ['w2', 'Because the Earth itself is |warm| warm, and every warm thing shines. This light is called Earth |infrared| infrared. Our eyes can not see it, but a satellite can. A hot |desert| desert shines strongly. High clouds are frozen on top, so they |clouds| shine only a little.',
      'כי כדור הארץ עצמו חם, וכל דבר חם זוהר. האור הזה נקרא קרינת כדור הארץ. העיניים שלנו לא רואות אותו, אבל לוויין רואה. מדבר לוהט זוהר חזק. עננים גבוהים קפואים למעלה, ולכן הם זוהרים רק מעט.', 2.1],
    ['i1', 'And the fourth source is |inside| inside. A camera of two hundred watts does not turn electricity into pictures. It turns it into |heat| heat. So does the computer, and so does every motor. Only the |radio| radio sends some of its energy away. So a satellite of two hundred watts is a heater of two hundred watts, in a closed |box| box, for seven years.',
      'והמקור הרביעי נמצא בפנים. מצלמה של 200 ואט לא הופכת חשמל לתמונות. היא הופכת אותו לחום. כך גם המחשב, וכך כל מנוע. רק המשדר שולח חלק מהאנרגיה שלו החוצה. לכן לוויין של 200 ואט הוא תנור של 200 ואט, בקופסה סגורה, שבע שנים.', 1.9],
    ['n1', 'Let us add it up, on average. The things that never sleep, the computer, the wheels, the receiver, take a hundred and |base| twenty-five watts. The |cam| camera takes two hundred, but only fifteen percent of the time. That makes thirty. The transmitter adds |tx| fifteen, and the heaters another |more| thirty. Together, two |sum| hundred watts. And almost all of it has to get out.',
      'בואו נחבר, בממוצע. מה שאף פעם לא ישן, המחשב, הגלגלים, המקלט, לוקח 125 ואט. המצלמה לוקחת 200, אבל רק 15% מהזמן. אלה 30. המשדר מוסיף 15, והמחממים עוד 30. ביחד, 200 ואט. וכמעט הכול צריך לצאת החוצה.', 2.3],
    ['e1', 'Now look at the storm |again| again. The |sea| sea is warm, so it shines. The tops of the clouds are high, and frozen, so they stay |dark| dark. And in the middle, through the |eye| eye, the warm sea shines again.',
      'עכשיו הסתכלו שוב על הסופה. הים חם, ולכן הוא זוהר. ראשי העננים גבוהים וקפואים, ולכן הם נשארים כהים. ובאמצע, דרך העין, זוהר שוב הים החם.', 1.9],
    ['e2', 'Nobody turned on a |light| light. This picture is made of the heat of the Earth |itself| itself. The same heat that warms our satellite from below, day and night.',
      'אף אחד לא הדליק אור. התמונה הזאת עשויה מהחום של כדור הארץ עצמו. אותו חום שמחמם את הלוויין שלנו מלמטה, ביום ובלילה.', 2.2],
    ['t1', 'Three things to take with you. |one| The Sun hits a different side at every moment. And one side, never.',
      'שלושה דברים לקחת. השמש פוגעת בכל רגע בדופן אחרת. ובדופן אחת, אף פעם.', 0.8],
    ['t2', '|two| The Earth warms us twice. By day as a mirror, and always, by its own heat.',
      'כדור הארץ מחמם אותנו פעמיים. ביום כמו מראה, ותמיד, בחום שלו.', 0.8],
    ['t3', '|three| And almost every watt of electricity ends as heat, inside.',
      'וכמעט כל ואט של חשמל נגמר כחום, בפנים.', 1.2],
    ['t4', 'Now fly one orbit yourself, and find the side that never sees the Sun.',
      'עכשיו טוסו הקפה אחת בעצמכם, ומצאו את הדופן שלא רואה שמש אף פעם.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts;
    /* the night picture of the storm: y = the line at the top of the frame (0..1010 of the picture's 1685 lines), upto = how many lines have been drawn, warm: 0..1 colour for heat */
    function storm(y, upto, warm, z, cx) { if (y == null) y = 1685 - 675 / (z || 1);
      var im = F.img('film/gladys.jpg'), c = F.x; if (!im) return; z = z || 1; var W = im.naturalWidth / z, H = W * 1080 / 1920, x0 = (cx == null ? 0.5 : cx) * im.naturalWidth - W / 2; x0 = Math.max(0, Math.min(im.naturalWidth - W, x0)); c.save(); c.fillStyle = '#05080f'; c.fillRect(0, 0, 1920, 1080);
      var h = Math.min(H, Math.max(0, upto - y)), k = 1920 / W; c.imageSmoothingQuality = 'high'; if (h > 0) c.drawImage(im, x0, y, W, h, 0, 0, 1920, h * k);
      if (warm > 0) { c.globalCompositeOperation = 'multiply'; c.globalAlpha = warm; c.fillStyle = '#ffae5a'; c.fillRect(0, 0, 1920, h * k); c.globalCompositeOperation = 'screen'; c.fillStyle = '#0b1a48'; c.fillRect(0, 0, 1920, h * k); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
      if (h < H) { var g = c.createLinearGradient(0, h * k - 90, 0, h * k); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(255,240,200,.55)'); c.fillStyle = g; c.fillRect(0, h * k - 90, 1920, 90); c.fillStyle = '#fff6da'; c.fillRect(0, h * k - 3, 1920, 6); }
      c.restore();
    }
    /* a line from a place in the picture to its name: dark under light, so that it is seen on the sea and on the clouds */
    function lead(a, b, from, to, text, col, s) { var al = F.io(a, b, 0.6, 0.5), c = F.x; if (al <= 0) return; F.poly([from, to], 'rgba(5,10,20,.75)', 9, { al: al }); F.poly([from, to], '#ffffff', 3.5, { al: al }); c.save(); c.globalAlpha = al; c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.beginPath(); c.arc(from[0], from[1], 46, 0, 7); c.stroke(); c.restore(); F.text(text, to[0] + (to[0] > from[0] ? 18 : -18), to[1], { s: s || 60, w: 800, a: to[0] > from[0] ? 'left' : 'right', c: col, al: al }); }
    /* the globe of the topic's second demo, alone in a round window */
    function globe(c, st, a, k) { F.window(c, function () { F.sim('t2-earth', { k: k, st: st, a: a, crop: [2, 8, 296, 296], box: [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]] }); }); }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { P.night(F, 1.5); F.shade('r', 0.42); F.say(1, 'o1.one-1.2', ['ספטמבר 1964'], { y: 470, s: 100, cs: [C.sun] }); F.say('o1.one-0.6', 'o1.lamp-1.6', ['Nimbus 1', 'מעל האוקיינוס'], { y: 420, s: 92 }); F.say('o1.lamp-1.2', 'o1.line-0.7', ['בלי שמש,', 'בלי פנס'], { y: 420, s: 100, cs: [null, C.ice] }); } },
      { a: 'o1.line-0.8', fi: 0.7, draw: function () { var u = F.go('o1.line-0.7', 'o2-0.6'), y = 420 + (1010 - 420) * F.go('o1.line+0.8', 'o2-0.6'); storm(y, 440 + (1690 - 440) * u, 0); } },
      { a: 'o2-0.5', fi: 0.01, draw: function () { storm(null, 1700, 0, 1 + 0.2 * F.go('o2-0.4', 'o2.eye-0.2')); lead('o2.eye-0.1', 'o2.who-1.4', [947, 686], [1130, 420], 'העין', '#ffffff', 70); } },
      { a: 'o2.who-0.9', fi: 0.9, draw: function () { storm(null, 1700, 0, 1.2); F.fill('#03060f', 0.62); F.title('o2.who-0.3', 's1-0.4', 'החידה', ['לילה גמור.', 'מי האיר את הסופה?'], { y: 400, s: 100 }); } },
      /* ---- the Sun ---- */
      { a: 's1-0.4', fi: 0.9, open: [700, 460, 40], draw: function () { F.photo('ch5/sun-star', { z: [1.03, 1.12], b: 's3' }); F.shade('r', 0.45); F.say('s1.sun-0.2', 's1.watts-1.9', ['1. השמש'], { y: 470, s: 110, cs: [C.sun] }); F.num('s1.watts-1.4', 's3-0.4', '1,361', 'ואט לכל מטר רבוע', { y: 540, s: 220 }); } },
      { a: 's3-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t2-sun', { st: [['s3-0.4', { p: 0, at: '10' }], ['s3+0.6', { p: 0 }], ['s4-0.4', { p: 200, ease: 'lin' }]], a: 's3-0.4' }); } },
      { a: 's4-0.4', fi: 0.8, draw: function () { F.space(); F.sat({ sat: { wing: 25, heat: function (i) { return i === 'rad' ? '#8ff5d6' : null; } }, cam: { yaw: -62 + 3 * F.go('s4', 's2-0.2'), pitch: 14, dist: 5.6, fov: 32, at: [0, 0, 0], shift: [-0.16, 0] }, sun: [0.1, 0.8, -0.55], shine: 0.1, amb: 0.34 }); F.say('s4.one-0.2', 's4.out-1', ['דופן אחת', 'לא רואה שמש אף פעם'], { y: 420, s: 72, cs: [C.mint] }); F.say('s4.out-0.6', 's2-0.3', ['משם החום יצא'], { y: 470, s: 84, cs: [C.mint] }); } },
      { a: 's2-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t2-year', { st: [['s2-0.4', { d: 185 }], ['s2.january-1.2', { d: 185 }], ['s2.january+1.6', { d: 365 }]], a: 's2-0.4' }); } },
      /* ---- the Earth as a mirror ---- */
      { a: 'm1-0.4', fi: 1, draw: function () { F.clip('blue', { speed: 0.7 }); F.shade('r', 0.6); F.say('m1.mirror-0.2', 'm1.albedo-1.5', ['2. כדור הארץ', 'כמו מראה'], { y: 420, s: 92, cs: [C.sun] }); } },
      { a: 'm1.albedo-1.3', fi: 0.8, open: [560, 470, 60], draw: function () { F.space(); globe([560, 470, 400], [['m1.albedo-1.3', { what: 'light', u: 128, node: 170 }], ['w1-0.4', { u: 186, ease: 'lin' }]], 'm1.albedo-1.3', 'l'); F.term('m1.albedo-0.1', 'm1.below-1.9', 'אלבדו', ['החלק של אור השמש', 'שחוזר לחלל.'], { y: 400, s: 116 }); F.num('m1.below-1.5', 'w1-0.4', '200', 'ואט ויותר לכל מטר רבוע, מלמטה', { y: 540, s: 220 }); } },
      /* ---- the shadow: what everybody expects, and what is there ---- */
      { a: 'w1-0.4', fi: 0.8, draw: function () { F.space(); F.sim('t2-earth', { k: 'w', st: [['w1-0.4', { what: 'light', u: 232, node: 60 }], ['w1.shadow-0.6', { u: 240, ease: 'lin' }], ['w1.zero+0.8', { u: 300 }], ['w1.left', { u: 340, ease: 'lin' }]], a: 'w1-0.4' }); } },
      { a: 'w1.left-1.4', fi: 0.8, draw: function () { F.space(); globe([560, 470, 400], [['w1.left-1.4', { what: 'light', u: 332, node: 60 }], ['w2+0.6', { u: 350, ease: 'lin' }]], 'w1.left-1.4', 'd'); F.num('w1.left-0.6', 'w2-0.3', '189', 'ואט לכל מטר רבוע, גם בחושך', { y: 540, s: 220 }); } },
      /* ---- the Earth as a warm body ---- */
      { a: 'w2-0.4', fi: 1.6, draw: function () { F.space(); globe([560, 470, 400], [['w2-0.4', { what: 'heat', u: 347, node: 60 }], ['i1-0.4', { u: 376, ease: 'lin' }]], 'w2-0.4', 'h'); F.say('w2.warm-0.2', 'w2.infrared-1.2', ['3. כדור הארץ', 'זוהר בעצמו'], { y: 420, s: 92, cs: [C.sun] }); F.term('w2.infrared-0.2', 'w2.desert-0.9', 'קרינת כדור הארץ', ['אור שהעין לא רואה.', 'גם בלילה.'], { y: 410, s: 84 }); F.say('w2.desert-0.3', 'i1-0.3', ['מדבר: זוהר חזק'], { y: 420, s: 72, cs: [C.sun] }); F.say('w2.clouds-0.8', 'i1-0.3', ['עננים גבוהים: מעט'], { y: 540, s: 72, cs: [C.ice] }); } },
      /* ---- inside ---- */
      { a: 'i1-0.4', fi: 0.9, open: [560, 470, 400], draw: function () { var t = F.t; F.space(); F.sat({ sat: { open: 1, dim: 1, wing: 20, dish: [40, 20], spin: [0, 1, 2, 3].map(function (i) { return -(300 + i * 40) * t; }), glow: F.t > F.at('i1.heat-0.6') ? { camera: '#ff8a4a', tube: '#ff8a4a' } : null }, cam: { yaw: 52 + 3 * F.go('i1', 'i1.radio'), pitch: 20, dist: 5.2, fov: 32, at: [0, 0, 0.1], shift: [-0.16, 0] } }); F.say('i1.inside-0.3', 'i1.heat-1.8', ['4. הלוויין עצמו'], { y: 470, s: 84, cs: [C.sun] }); F.say('i1.heat-0.4', 'i1.radio-1.6', ['200 ואט של חשמל,', '200 ואט של חום'], { y: 420, s: 76, cs: [null, C.sun] }); } },
      { a: 'i1.radio-1.4', fi: 0.8, draw: function () { F.space(); F.sim('t2-watts', { st: [['i1.radio-1.4', { at: 'tx', ef: 20 }]], a: 'i1.radio-1.4' }); } },
      { a: 'n1-0.4', fi: 0.9, draw: function () { F.photo('ch5/hubble-foil', { z: [1.05, 1.12], dim: 0.72 }); F.sum('e1-0.4', [['n1.base-0.8', 'מה שדולק תמיד', '125', 'ואט'], ['n1.cam+2.4', 'המצלמה: 200, ב-15% מהזמן', '30', 'ואט'], ['n1.tx-0.1', 'המשדר', '15', 'ואט'], ['n1.more', 'המחממים', '30', 'ואט'], ['n1.sum-0.3', 'ביחד', '200', 'ואט']], { y: 230, step: 128, wide: 1080 }); } },
      /* ---- the storm, understood ---- */
      { a: 'e1-0.4', fi: 1.1, draw: function () { storm(null, 1700, F.go('e1.again-0.3', 'e1.sea+0.4'), 1.2); F.text('ים חם: זוהר', 1840, 170, { s: 62, w: 800, c: '#2a1206', al: F.io('e1.sea-0.1', 'e2-0.4', 0.6, 0.5) }); F.text('עננים קפואים: כהים', 1400, 400, { s: 54, w: 800, c: C.ice, al: F.io('e1.dark-0.3', 'e2-0.4', 0.6, 0.5) }); lead('e1.eye-0.1', 'e2-0.4', [947, 686], [420, 640], 'שוב הים', '#2a1206', 62); } },
      { a: 'e2-0.4', fi: 0.9, draw: function () { storm(null, 1700, 1, 1.2 + 0.06 * F.go('e2-0.4', 't1-0.3')); F.fill('#03060f', 0.58); F.title('e2.itself-0.5', 't1-0.4', 'מי האיר את הסופה?', ['כדור הארץ עצמו'], { y: 460, s: 116 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('ch5/clouds', { z: [1.05, 1.12], dim: 0.68 }); F.take('t4-0.2', [['t1.one', 'השמש עוברת מדופן לדופן', 'ודופן אחת לא רואה אותה אף פעם.'], ['t2.two', 'כדור הארץ מחמם פעמיים', 'ביום כמו מראה, ותמיד בחום שלו.'], ['t3.three', 'כמעט כל ואט נגמר כחום', 'בתוך הלוויין, וצריך להוציא אותו.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [960, 480, 60], draw: function () { F.space(); F.sim('t2-sun', { k: 'z', st: [['t4-0.3', { p: 40, at: '10' }], ['t4+0.8', { p: 40 }], ['t4+6', { p: 300, ease: 'lin' }]], a: 't4-0.3' }); } }
    ];
  }
});
