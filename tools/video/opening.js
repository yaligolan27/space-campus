/* Apollo course opening video, version 2 (2026-12-08): the renderer, English and Hebrew.
   Storyboard: courses/apollo/videos/opening.script.md. Narration rows: tools/video/opening_script.py.
   Timeline (measured narration): courses/apollo/videos/opening/timeline.<lang>.json.
   Every frame is a pure function of t (seconds). Drawing is done in a 1280x720 design space; init(tl, k) scales it by k.
   The timeline's lang ('en' | 'he') picks the language of every word on screen; captions are always Hebrew (row.cap).
   In Hebrew, layouts that follow reading order (lists, sequences, the road map) are mirrored with X(); diagrams and graphs are not.
   API: OPENING.init(timeline, scale, canvas) · OPENING.draw(t, {captions}) · OPENING.frame(i) -> PNG data URL. */
(function (global) {
  'use strict';
  const W = 1280, H = 720;
  const C = {
    sky: '#040714', skySunk: '#01030b', bg2: '#0b1223', panel: '#12192c', panel3: '#1c2539', line: '#27314b',
    hair2: 'rgba(255,255,255,.14)', text: '#f3f0e7', ink2: '#b6becc', muted: '#8b96a8',
    star: '#f4c767', starHot: '#fdf2d0', starDeep: '#dd9231', onStar: '#231500', flare: '#fe844b', ice: '#a0d3ee',
    a: '#77c9f3', b: '#ff935c', c: '#67dab2', d: '#f89da8', e: '#c4acf2', you: '#f4c767', ok: '#66dc9e'
  };
  const F = {
    LABEL: '600 22px "Noto Sans Hebrew"', SMALL: '600 16px "Noto Sans Hebrew"', CAP: '600 28px "Noto Sans Hebrew"',
    NUM: (s) => '700 ' + s + 'px "Handjet"', SN: (s) => '700 ' + s + 'px "Noto Sans Hebrew"', DISP: (s) => '700 ' + s + 'px "Karantina"', UI: (s, w) => (w || 600) + ' ' + s + 'px "Noto Sans Hebrew"'
  };
  const PART = { A: C.a, B: C.e, C: C.b, D: C.c };
  const D2R = Math.PI / 180;

  let ctx, cvs, K = 1, TL = null, R = {}, DUR = 0, FPS = 30, HE = false;

  /* ------------------------------------------------------------------ language */
  const HEB = /[֐-׿]/;
  const DICT = {
    // tags
    'illustration': 'איור להמחשה', 'speed exaggerated': 'המהירות מוגזמת', 'altitude to scale': 'הגובה בקנה מידה',
    'station enlarged · speed exaggerated': 'התחנה מוגדלת · המהירות מוגזמת', '1 dot ≈ 50 satellites': 'נקודה ≈ 50 לוויינים',
    'positions illustrative': 'המיקומים להמחשה', 'distances to scale': 'המרחקים בקנה מידה', 'satellites enlarged': 'הלוויינים מוגדלים',
    'station enlarged': 'התחנה מוגדלת', 'not to scale': 'לא בקנה מידה',
    // M · the course
    'APOLLO': 'אפולו', 'BRANCH COURSE': 'קורס ענף', 'Introduction to Space Engineering': 'מבוא להנדסת חלל', 'new soldiers': 'חיילים חדשים',
    'from zero': 'מאפס', 'WHAT DO YOU NEED?': 'מה צריך?', 'physics degree': 'תואר בפיזיקה', 'space background': 'רקע בחלל', 'curiosity': 'סקרנות',
    'closed base': 'בסיס סגור', 'the coming weeks': 'בשבועות הקרובים', 'lectures': 'הרצאות', 'team activities': 'פעילויות גיבוש',
    'COURSE GOALS': 'מטרות הקורס', 'learn about space': 'ללמוד על חלל', 'become a team': 'להפוך לצוות', 'enjoy the ride': 'ליהנות מהדרך',
    '+ gmush hours': '+ שעות גמוש',
    // P · two parts
    'TWO PARTS': 'שני חלקים', 'CLASSIFIED': 'מסווג', 'in class only': 'רק בכיתה', 'UNCLASSIFIED': 'לא מסווג', 'engineering foundations': 'היסודות ההנדסיים',
    'DIGITAL SYSTEM': 'מערכת דיגיטלית', 'made for this course': 'במיוחד לקורס הזה', 'the classroom': 'הכיתה', 'close gaps': 'השלמת פערים',
    'sharpen understanding': 'חידוד ההבנה', 'your own pace': 'בקצב שלכם',
    // S1
    'WHAT WILL WE LEARN?': 'אז מה לומדים?', 'ISS': 'תחנת החלל', 'football field': 'מגרש כדורגל', 'schematic': 'סכמטי', '109 m': '109 מ׳', '400 km': '400 ק״מ',
    'STAY?': 'להישאר?', 'SEE?': 'לראות?', 'SEND?': 'לשדר?', '3 QUESTIONS': '3 שאלות', 'The heart of the course': 'הלב של הקורס',
    // S2
    '1 lap · 90 min': 'הקפה אחת · 90 דקות', 'working satellites': 'לוויינים פעילים', 'late 2026': 'סוף 2026', 'you': 'אתם', 'navigation': 'ניווט',
    'weather': 'מזג אוויר', 'connectivity': 'תקשורת', '20,000 km': '20,000 ק״מ', '36,000 km': '36,000 ק״מ', 'chooses the orbit': 'בוחר את המסלול',
    'plans the picture': 'מתכנן את הצילום', 'receives the signal': 'קולט את האות',
    // S3
    'sharp image': 'תמונה חדה', 'tracking': 'מעקב', '28,000 km/h': '28,000 קמ״ש', 'THINK FIRST': 'חשבו קודם', 'THINK FIRST · 1 / 2': 'חשבו קודם · 1/2',
    'THINK FIRST · 2 / 2': 'חשבו קודם · 2/2', 'answer in chapter 1': 'התשובה בפרק 1', 'answer in chapter 10': 'התשובה בפרק 10', 'yes': 'כן', 'no': 'לא',
    'chapter 1': 'פרק 1', 'chapter 10': 'פרק 10',
    // S4
    '13 chapters · 4 parts': '13 פרקים · 4 חלקים', 'PART A': 'חלק א׳', 'PART B': 'חלק ב׳', 'PART C': 'חלק ג׳', 'PART D': 'חלק ד׳',
    'Mechanics & orbits': 'מכניקה ומסלולים', 'Satellite & environment': 'הלוויין בסביבתו', 'Remote sensing & signals': 'חישה מרחוק ואותות', 'From data to ground': 'מהנתונים אל הקרקע',
    // S5
    'orbit': 'מסלול', 'satellite': 'לוויין', 'sensors': 'חיישנים', 'ground': 'קרקע', 'A': 'א', 'B': 'ב', 'C': 'ג', 'D': 'ד',
    'STAY': 'להישאר', 'SEE': 'לראות', 'SEND': 'לשדר', 'one image': 'תמונה אחת',
    // F · the digital system
    'Chapters': 'פרקים', 'Simulations': 'סימולציות', 'Videos': 'סרטונים', 'Glossary': 'מילון מושגים', 'Riki': 'ריקי', 'Daily review': 'חזרה יומית',
    'Quizzes & exams': 'בחנים ומבחנים', 'And more': 'ועוד', 'Continue · chapter 1': 'המשך · פרק 1', "Why doesn't a satellite fall?": 'למה לוויין לא נופל?',
    'CHAPTER 1': 'פרק 1', 'ALTITUDE': 'גובה', 'PERIOD': 'זמן הקפה', 'SPEED': 'מהירות', 'min': 'דק׳', 'km/s': 'ק״מ/שנ׳', 'km': 'ק״מ',
    'VIDEO': 'סרטון', 'Orbit types': 'סוגי מסלולים', 'apo': 'אפו', 'Apogee': 'אפוגיאה', 'Perigee': 'פריגיאה',
    'The point of the orbit farthest from Earth.': 'הנקודה במסלול הרחוקה ביותר מכדור הארץ.',
    'perigee': 'פריגיאה', 'inclination': 'נטייה', 'eccentricity': 'אקסצנטריות', 'study assistant': 'עוזרת ללמידה', 'R': 'ר',
    'What is inclination?': 'מה זו נטייה?', 'The angle between the orbit and the equator.': 'הזווית בין מישור המסלול לקו המשווה.', 'equator': 'קו המשווה',
    'memory': 'זיכרון', 'days': 'ימים', 'no review': 'בלי חזרות', 'with reviews': 'עם חזרות', '5 min a day': '5 דקות ביום',
    'spaced repetition': 'חזרה מרווחת', 'based on memory research': 'מבוסס על מחקרי זיכרון', 'day streak': 'ימי רצף', 'PROGRESS': 'התקדמות',
    'Quiz · topic 3': 'בוחן · נושא 3', 'Part A exam': 'מבחן חלק א׳', 'passed': 'עבר', 'COURSE MAP': 'מפת הקורס', 'progress': 'התקדמות',
    'first version': 'גרסה ראשונה', 'in progress': 'בבנייה',
    // E
    'Orbital mechanics': 'מכניקה מסלולית', 'START': 'מתחילים'
  };
  const T = (s) => (HE && Object.prototype.hasOwnProperty.call(DICT, s)) ? DICT[s] : s;
  const X = (x) => HE ? W - x : x;                                   // mirror an x in reading-order layouts
  const RX = (x0, w) => HE ? W - x0 - w : x0;                        // mirror a box
  const AL = (a) => !HE ? a : a === 'left' ? 'right' : a === 'right' ? 'left' : a;
  function fontFor(s, font) {     // Handjet has no Hebrew: Hebrew strings in a NUM font are set in Noto Sans Hebrew 700 at 80 %
    if (!HEB.test(s)) return font;
    const m = /^(\d+) (\d+(?:\.\d+)?)px "Handjet"$/.exec(font);
    return m ? '700 ' + Math.round(parseFloat(m[2]) * 0.8) + 'px "Noto Sans Hebrew"' : font;
  }

  /* ------------------------------------------------------------------ timing */
  const S = (id) => R[id].t, E = (id) => R[id].t + R[id].d, DD = (id) => R[id].d;
  const at = (id, f) => R[id].t + f * R[id].d;              // a fraction of the row
  const cue = (id, k) => R[id].t + (R[id].cues && R[id].cues[k] !== undefined ? R[id].cues[k] : 0);   // a word inside the row
  const clamp = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
  const lin = (t, t0, d) => d <= 0 ? (t >= t0 ? 1 : 0) : clamp((t - t0) / d);
  const eo3 = (u) => 1 - Math.pow(1 - u, 3);
  const eio3 = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const mixN = (a, b, u) => a + (b - a) * u;
  function bezier(x1, y1, x2, y2) {     // CSS cubic-bezier, solved for x
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let lo = 0, hi = 1, s = x;
      for (let i = 0; i < 30; i++) {
        s = (lo + hi) / 2;
        const bx = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
        if (bx < x) lo = s; else hi = s;
      }
      return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
    };
  }
  const spring = bezier(0.2, 0.9, 0.3, 1.2);
  const pop = (t, t0, d) => { const u = lin(t, t0, d || 0.35); return { a: clamp(u * 1.6), s: 0.6 + 0.4 * spring(u), on: t >= t0 }; };
  const fade = (t, t0, d) => lin(t, t0, d === undefined ? 0.4 : d);
  const fadeOut = (t, t0, d) => 1 - lin(t, t0, d === undefined ? 0.4 : d);
  const window01 = (t, t0, t1, fi, fo) => Math.min(fade(t, t0, fi), fadeOut(t, t1 - (fo === undefined ? 0.4 : fo), fo === undefined ? 0.4 : fo));

  /* ------------------------------------------------------------------ colour */
  function rgb(hex) { const n = parseInt(hex.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgba(hex, a) { const c = rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (+a).toFixed(4) + ')'; }
  function mix(h1, h2, u) { const a = rgb(h1), b = rgb(h2); return '#' + [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * u).toString(16).padStart(2, '0')).join(''); }
  const hx = (hex, byte) => hex + byte;      // '#77c9f3' + '33'

  /* ------------------------------------------------------------------ prng */
  function prng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ primitives */
  function grp(a, fn) { if (a <= 0.002) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
  function popAt(p, x, y, fn) { if (!p.on || p.a <= 0.002) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(p.s, p.s); ctx.translate(-x, -y); fn(); ctx.restore(); }
  function dot(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
  function circle(x, y, r, col, w, dash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
  function line(x1, y1, x2, y2, col, w, dash, off) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; ctx.lineCap = 'round';
    if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = off || 0; }
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function partLine(x1, y1, x2, y2, p, col, w, dash, off) { if (p <= 0) return; line(x1, y1, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, col, w, dash, off); }
  function arrow(x1, y1, x2, y2, col, w, dash) {      // same as arrow() in the chapter simulations
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1) { ctx.restore(); return; }
    const ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function text(s, x, y, col, font, align, opts) {   // align 'left' | 'right' are absolute, also for Hebrew (right-to-left) strings
    opts = opts || {};
    const heb = HEB.test(s);
    ctx.save(); ctx.font = fontFor(s, font || F.LABEL); ctx.fillStyle = col || C.text; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    ctx.direction = (opts.rtl || heb) ? 'rtl' : 'ltr'; if (opts.ls && !heb) ctx.letterSpacing = opts.ls;
    ctx.fillText(s, x, y); ctx.restore();
  }
  function measure(s, font, ls) {
    const heb = HEB.test(s);
    ctx.save(); ctx.font = fontFor(s, font); ctx.direction = heb ? 'rtl' : 'ltr'; if (ls && !heb) ctx.letterSpacing = ls;
    const w = ctx.measureText(s).width; ctx.restore(); return w;
  }
  function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); }
  function chip(s, x, y, col, anchor, big) {        // CHIP: label pill. anchor: 'center' (x = centre) | 'right' (x = right edge) | 'left'
    const font = big ? F.NUM(40) : F.LABEL, tw = measure(s, font);
    const w = big ? 200 : tw + 28, h = big ? 60 : 36;
    const x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
    ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'd9'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    text(s, x0 + w / 2, y + (big ? 2 : 1), big ? C.text : col, font);
    return { x: x0, y: y - h / 2, w: w, h: h };
  }
  function pad(s, x, y, font, col, align) {          // NUM label on a --sky c0 backing pad (DIM labels)
    const w = measure(s, font), h = parseInt(fontFor(s, font).match(/(\d+)px/)[1], 10) * 0.9;
    const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.save(); ctx.fillStyle = hx(C.sky, 'c0'); rrect(x0 - 6, y - h / 2 - 2, w + 12, h + 4, 4); ctx.fill(); ctx.restore();
    text(s, x, y + 1, col, font, align);
  }
  function dim(x1, y1, x2, y2, p, label, lx, ly, align, font, col) {   // DIM: double-headed thin arrow + NUM label
    if (p <= 0) return;
    const mx = x1 + (x2 - x1) * p, my = y1 + (y2 - y1) * p, c = col || C.ink2;
    arrow((x1 + mx) / 2, (y1 + my) / 2, mx, my, c, 1.5); arrow((x1 + mx) / 2, (y1 + my) / 2, x1, y1, c, 1.5);
    if (label) grp(clamp((p - 0.5) * 2), () => pad(label, lx, ly, font || F.NUM(30), c === C.ink2 ? C.text : c, align));
  }
  function earth(cx, cy, r) {          // EARTH, house style (earth() in the chapter 1 sims) + atmosphere ring
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    g.addColorStop(0, hx(C.a, 'cc')); g.addColorStop(1, hx(C.a, '33'));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = C.sky; ctx.fill(); ctx.fillStyle = g; ctx.fill();   // opaque under the house gradient: no stars through the planet
    ctx.strokeStyle = hx(C.a, '88'); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = rgba(C.ice, 0.2); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  }
  function sat(x, y, gold) {           // SAT: the followed satellite (gold); gold < 1 cross-fades it to --text
    gold = gold === undefined ? 1 : gold;
    if (gold > 0) { const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, rgba(C.star, 0.4 * gold)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 2 * Math.PI); ctx.fill(); }
    dot(x, y, 5, mix(C.text, C.you, gold));
  }
  function saticon(x, y, s, rot, stroke) {   // SATICON(s): body + two solar panels on struts
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    const b = 12 * s, pw = 16 * s, ph = 8 * s, st = 4 * s;
    ctx.strokeStyle = stroke || C.text; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-b / 2 - st, 0); ctx.lineTo(-b / 2, 0); ctx.moveTo(b / 2, 0); ctx.lineTo(b / 2 + st, 0); ctx.stroke();
    ctx.fillStyle = hx(C.a, 'cc');
    ctx.fillRect(-b / 2 - st - pw, -ph / 2, pw, ph); ctx.fillRect(b / 2 + st, -ph / 2, pw, ph);
    ctx.fillStyle = C.panel3; rrect(-b / 2, -b / 2, b, b, 2 * s); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function gs(x, y, col, aimX, aimY, upAng) {   // GS: ground station. (x, y) = foot of the mast; upAng = direction of "up" (radians from +x, screen)
    col = col || C.c; upAng = upAng === undefined ? -Math.PI / 2 : upAng;
    const ux = Math.cos(upAng), uy = Math.sin(upAng), tx = x + ux * 14, ty = y + uy * 14;
    let ax = aimX === undefined ? ux : aimX - tx, ay = aimY === undefined ? uy : aimY - ty; const al = Math.hypot(ax, ay) || 1; ax /= al; ay /= al;
    const ang = Math.atan2(ay, ax);
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 7 * Math.cos(upAng + Math.PI / 2), y - 7 * Math.sin(upAng + Math.PI / 2)); ctx.lineTo(x + 7 * Math.cos(upAng + Math.PI / 2), y + 7 * Math.sin(upAng + Math.PI / 2)); ctx.stroke();   // foot
    ctx.translate(tx, ty); ctx.rotate(ang);
    ctx.beginPath(); ctx.ellipse(8, 0, 8, 13, 0, Math.PI / 2, Math.PI * 1.5, false); ctx.closePath(); ctx.stroke();   // bowl, 26 wide, concave side toward the aim
    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(18, 0); ctx.stroke(); dot(18, 0, 2, col);                          // 10 px feed line
    ctx.restore();
    return { x: tx + ax * 18, y: ty + ay * 18 };
  }
  function person(x, y, col) {          // PERSON(x, y): head + shoulders
    ctx.save(); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y + 22, 20, 22, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
  }
  function stick(x, y) {                // STICK(x, y): 40 px figure, feet at (x, y), looking up
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + 1, y - 35, 5, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 14); ctx.lineTo(x - 6, y); ctx.moveTo(x, y - 14); ctx.lineTo(x + 6, y);
    ctx.moveTo(x, y - 25); ctx.lineTo(x - 8, y - 17); ctx.moveTo(x, y - 25); ctx.lineTo(x + 8, y - 18); ctx.stroke(); ctx.restore();
  }
  function tile(x, y, stroke, s, car) {  // IMAGE-TILE / CAR-TILE
    ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
    rrect(-22, -22, 44, 44, 6); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    if (car) { rrect(-10, -4.5, 20, 9, 3); ctx.stroke(); [[-6, -6.5], [6, -6.5], [-6, 6.5], [6, 6.5]].forEach((p) => { ctx.beginPath(); ctx.moveTo(p[0] - 2.5, p[1]); ctx.lineTo(p[0] + 2.5, p[1]); ctx.stroke(); }); }
    else { ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(-5, -2); ctx.lineTo(1, 5); ctx.lineTo(7, -5); ctx.lineTo(16, 12); ctx.stroke(); dot(9, -11, 3.5, C.ink2); }
    ctx.restore();
  }
  function count(x, y, u) {             // COUNT: track ring + a --d arc that shrinks clockwise over the beat
    circle(x, y, 26, C.line, 4);
    if (u < 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 26, -Math.PI / 2 + 2 * Math.PI * u, 1.5 * Math.PI); ctx.stroke(); ctx.restore(); }
  }
  function tri(p1, p2, p3, fill, stroke, w) { ctx.save(); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1; ctx.stroke(); } ctx.restore(); }
  function rrectDraw(x, y, w, h, r, p, col, lw) {   // a rounded rectangle drawn clockwise from the top centre, fraction p
    if (p <= 0) return;
    const per = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash([per * p, per + 10]);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.lineTo(x + w / 2, y); ctx.stroke(); ctx.restore();
  }
  function tangents(px, py, cx, cy, r) {   // tangent points from P to the circle (cx, cy, r)
    const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(r / d);
    return [[cx + r * Math.cos(a + b), cy + r * Math.sin(a + b)], [cx + r * Math.cos(a - b), cy + r * Math.sin(a - b)]];
  }
  function card(x, y, w, h, stroke, fillA) { ctx.save(); rrect(x, y, w, h, 16); ctx.fillStyle = hx(C.panel, fillA || 'e6'); ctx.fill(); ctx.strokeStyle = stroke || C.hair2; ctx.lineWidth = stroke ? 2 : 1; ctx.stroke(); ctx.restore(); }
  function kicker(s, x, y, col) { text(s, x, y, col || C.a, F.NUM(26), 'center', { ls: '0.14em' }); }
  function checkMark(x, y, s, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y); ctx.lineTo(x - 3 * s, y + 6 * s); ctx.lineTo(x + 9 * s, y - 7 * s); ctx.stroke(); ctx.restore(); }
  function crossMark(x, y, s, col) { line(x - 7 * s, y - 7 * s, x + 7 * s, y + 7 * s, col, 3 * s); line(x + 7 * s, y - 7 * s, x - 7 * s, y + 7 * s, col, 3 * s); }
  function star5(x, y, r, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  function lock(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-8, 2); ctx.lineTo(-8, -6); ctx.arc(0, -6, 8, Math.PI, 0); ctx.lineTo(8, 2); ctx.stroke();
    rrect(-12, 0, 24, 18, 3); ctx.fillStyle = C.panel3; ctx.fill(); ctx.stroke(); dot(0, 8, 2.5, col); ctx.restore();
  }
  function flame(x, y, s) {           // (x, y) = bottom centre
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createLinearGradient(0, -36, 0, 0); g.addColorStop(0, C.star); g.addColorStop(1, C.flare);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-16, 0, -18, -14, -8, -24); ctx.bezierCurveTo(-6, -16, -2, -14, -1, -16);
    ctx.bezierCurveTo(-4, -26, 2, -32, 4, -36); ctx.bezierCurveTo(6, -26, 18, -20, 14, -8); ctx.bezierCurveTo(12, -2, 8, 0, 0, 0); ctx.fill();
    ctx.fillStyle = C.starHot; ctx.beginPath(); ctx.moveTo(0, -2); ctx.bezierCurveTo(-7, -2, -8, -9, -3, -14); ctx.bezierCurveTo(-2, -10, 1, -9, 2, -12); ctx.bezierCurveTo(5, -8, 7, -4, 0, -2); ctx.fill();
    ctx.restore();
  }
  function classroom(x, y, r) {       // the classroom as a gold planet: a board with an orbit on it, and a desk
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, C.starHot); g.addColorStop(0.5, C.star); g.addColorStop(1, C.starDeep);
    ctx.save(); ctx.shadowColor = 'rgba(244,199,103,.35)'; ctx.shadowBlur = 40; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
    const k = r / 64; ctx.save(); ctx.strokeStyle = C.onStar; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.lineWidth = 3 * k; rrect(x - 30 * k, y - 28 * k, 60 * k, 34 * k, 3 * k); ctx.stroke();
    ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.ellipse(x, y - 11 * k, 17 * k, 7 * k, -0.3, 0, 2 * Math.PI); ctx.stroke();
    ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(x - 22 * k, y + 24 * k); ctx.lineTo(x + 22 * k, y + 24 * k); ctx.moveTo(x - 14 * k, y + 24 * k); ctx.lineTo(x - 14 * k, y + 36 * k); ctx.moveTo(x + 14 * k, y + 24 * k); ctx.lineTo(x + 14 * k, y + 36 * k); ctx.stroke();
    ctx.restore();
  }
  function laptop(x, y, w, h) {       // bezel, dark screen (inset 10) and base
    ctx.save(); rrect(x, y, w, h, 14); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 2; ctx.stroke();
    rrect(x + 10, y + 10, w - 20, h - 20, 6); ctx.fillStyle = '#060a17'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 34, y + h + 2); ctx.lineTo(x + w + 34, y + h + 2); ctx.lineTo(x + w + 52, y + h + 18); ctx.lineTo(x - 52, y + h + 18); ctx.closePath();
    ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function phone(x, y, w, h) { ctx.save(); rrect(x, y, w, h, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 2; ctx.stroke(); rrect(x + 7, y + 7, w - 14, h - 14, 12); ctx.fillStyle = '#060a17'; ctx.fill(); ctx.restore(); }
  function glyph(k, x, y, col, s) {   // the eight feature icons: chapters, simulations, videos, glossary, Riki, daily review, quizzes, more
    s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (k === 0) { rrect(-7, -9, 14, 18, 2); ctx.stroke(); [-4, 0, 4].forEach((yy) => { ctx.beginPath(); ctx.moveTo(-3.5, yy); ctx.lineTo(3.5, yy); ctx.stroke(); }); }
    if (k === 1) { ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 10, 5, -0.45, 0, 2 * Math.PI); ctx.stroke(); }
    if (k === 2) { ctx.beginPath(); ctx.moveTo(-4, -7); ctx.lineTo(8, 0); ctx.lineTo(-4, 7); ctx.closePath(); ctx.fill(); }
    if (k === 3) { ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 8); ctx.moveTo(0, -6); ctx.quadraticCurveTo(-5, -9, -9, -6); ctx.lineTo(-9, 7); ctx.quadraticCurveTo(-5, 5, 0, 8); ctx.quadraticCurveTo(5, 5, 9, 7); ctx.lineTo(9, -6); ctx.quadraticCurveTo(5, -9, 0, -6); ctx.stroke(); }
    if (k === 4) { rrect(-9, -8, 18, 12, 4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-3, 4); ctx.lineTo(-6, 9); ctx.lineTo(1, 4); ctx.stroke(); }
    if (k === 5) { ctx.beginPath(); ctx.arc(0, 0, 7.5, -0.2 * Math.PI, 1.45 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(6.1, -4.4); ctx.lineTo(7, -10); ctx.moveTo(6.1, -4.4); ctx.lineTo(0.8, -6); ctx.stroke(); }
    if (k === 6) { rrect(-8, -8, 16, 16, 3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-1, 3); ctx.lineTo(4.5, -3.5); ctx.stroke(); }
    if (k === 7) { [-6, 0, 6].forEach((xx) => { ctx.beginPath(); ctx.arc(xx, 0, 2.2, 0, 2 * Math.PI); ctx.fill(); }); }
    ctx.restore();
  }

  /* ------------------------------------------------------------------ backdrop, stars, tag, captions */
  let STARS = [], CITY_G = [], CITY_L = [], DOTS = [];
  function bg() {
    ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H);
    let g = ctx.createRadialGradient(1088, -72, 0, 1088, -72, 900); g.addColorStop(0, 'rgba(31,36,84,.9)'); g.addColorStop(0.6, 'rgba(31,36,84,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(0, 792, 0, 0, 792, 760); g.addColorStop(0, 'rgba(9,30,58,.8)'); g.addColorStop(0.6, 'rgba(9,30,58,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function stars(t) {
    for (const s of STARS) {
      const x = ((s.x - 2 * t) % W + W) % W, a = s.a * (0.85 + 0.15 * Math.sin(2 * Math.PI * t / s.T + s.ph));
      dot(x, s.y, s.r, rgba(s.c, a));
    }
  }
  const TAGS = [];   // [t0, t1, [lines]] filled in init()
  function tagLayer(t) {
    for (const g of TAGS) {
      const a = window01(t, g[0], g[1], 0.3, 0.3); if (a <= 0) continue;
      grp(a, () => g[2].forEach((s, i) => {
        const la = g[3] && g[3][i] ? fade(t, g[3][i], 0.3) : 1;
        grp(la, () => { circle(X(52), 56 + 22 * i, 3.2, C.muted, 1.4); text(T(s), X(62), 56 + 22 * i + 1, C.muted, F.SMALL, AL('left')); });
      }));
    }
  }
  function captions(t) {
    const row = TL.rows.find((r) => t >= r.t && t < r.t + r.d);
    if (!row || !row.cap) return;
    let lines = [row.cap];
    if (measure(row.cap, F.CAP) > 1040) {       // two lines, split near the middle
      const w = row.cap.split(' '); let best = 1, bd = 1e9;
      for (let i = 1; i < w.length; i++) { const d = Math.abs(measure(w.slice(0, i).join(' '), F.CAP) - measure(w.slice(i).join(' '), F.CAP)); if (d < bd) { bd = d; best = i; } }
      lines = [w.slice(0, best).join(' '), w.slice(best).join(' ')];
    }
    const ys = lines.length === 1 ? [658] : [640, 676];
    lines.forEach((s, i) => {
      const w = measure(s, F.CAP);
      ctx.save(); ctx.fillStyle = rgba(C.sky, 0.78); rrect(640 - w / 2 - 20, ys[i] - 18 - 8, w + 40, 36 + 16, 14); ctx.fill(); ctx.restore();
      text(s, 640, ys[i] + 1, C.text, F.CAP, 'center', { rtl: true });
    });
  }

  /* ------------------------------------------------------------------ geometry of the views */
  const LIMB = { cx: 640, cy: 1750, re: 1300, ro: 1382 };
  const P = (th) => [640 + 1382 * Math.sin(th * D2R), 1750 - 1382 * Math.cos(th * D2R)];
  const L = (ph) => [640 + 1300 * Math.sin(ph * D2R), 1750 - 1300 * Math.cos(ph * D2R)];
  const groundPts = [[0, 520], [200, 505], [420, 528], [700, 498], [980, 522], [1280, 506]];
  function groundPath() {
    const p = groundPts; ctx.moveTo(p[0][0], p[0][1]);
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
  }
  function groundY(x) {                 // y of the ground edge at x (Catmull-Rom, same curve as groundPath)
    const p = groundPts; let i = 0; while (i < p.length - 2 && x > p[i + 1][0]) i++;
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    let lo = 0, hi = 1, s = 0;
    for (let k = 0; k < 30; k++) { s = (lo + hi) / 2; const bx = Math.pow(1 - s, 3) * p1[0] + 3 * Math.pow(1 - s, 2) * s * c1[0] + 3 * (1 - s) * s * s * c2[0] + s * s * s * p2[0]; if (bx < x) lo = s; else hi = s; }
    return Math.pow(1 - s, 3) * p1[1] + 3 * Math.pow(1 - s, 2) * s * c1[1] + 3 * (1 - s) * s * s * c2[1] + s * s * s * p2[1];
  }
  const B = (p) => [(1 - p) * (1 - p) * 100 + 2 * (1 - p) * p * 520 + p * p * 1180, (1 - p) * (1 - p) * 440 + 2 * (1 - p) * p * 60 + p * p * 190];
  function vLimbBase(t, o) {          // limb, city lights, dashed orbit ring. o: {bright: fn(angle) -> 0..1}
    earth(LIMB.cx, LIMB.cy, LIMB.re);
    for (const c of CITY_L) { const b = o && o.bright ? o.bright(c.ang) : 0; dot(c.x, c.y, c.r, rgba(C.starDeep, mixN(c.a, 0.9, b))); }
    circle(LIMB.cx, LIMB.cy, LIMB.ro, hx(C.muted, '88'), 1.5, [4, 5]);
  }
  function viewCone(th, open, fillA) {
    const s = P(th), l1 = L(th - 3.2 * open), l2 = L(th + 3.2 * open);
    tri(s, l1, l2, rgba(C.b, (fillA === undefined ? 0x22 : fillA) / 255), hx(C.b, '88'), 1);
    return L(th);
  }
  function satOnLimb(th, gold, scale) { const p = P(th); saticon(p[0], p[1], scale || 1.4, th * D2R); sat(p[0], p[1], gold); return p; }

  /* ================================================================== M · The course (rows m1-m8) */
  function cohort(t, t0) {          // nine new soldiers in a row
    for (let i = 0; i < 9; i++) { const x = 640 + (i - 4) * 92, p = pop(t, t0 + 0.07 * i); popAt(p, x, 350, () => person(x, 350, i === 4 ? C.star : C.ink2)); }
  }
  function base(t, u) {             // a closed base at night: buildings behind a fence, a gate, two lamps; u: rise 0..1
    const gy = 476;
    ctx.save(); ctx.translate(0, 30 * (1 - eo3(u)));
    [[1000, 380], [300, 470]].forEach((l) => { const g = ctx.createRadialGradient(l[0], gy - 96, 0, l[0], gy - 96, 120); g.addColorStop(0, rgba(C.star, 0.22)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.fillRect(l[0] - 120, gy - 216, 240, 240); });
    const BLD = [[180, 130, 96], [330, 74, 62], [740, 200, 122], [960, 120, 84]];
    BLD.forEach((b, i) => {
      ctx.fillStyle = C.panel3; ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.fillRect(b[0], gy - b[2], b[1], b[2]); ctx.strokeRect(b[0], gy - b[2], b[1], b[2]);
      for (let r = 0; r < Math.floor((b[2] - 24) / 22); r++) for (let c = 0; c < Math.floor((b[1] - 18) / 22); c++) {
        const lit = ((i * 7 + r * 3 + c * 5) % 4) !== 0;
        ctx.fillStyle = lit ? rgba(C.starDeep, 0.75) : rgba(C.line, 0.9); ctx.fillRect(b[0] + 12 + c * 22, gy - b[2] + 14 + r * 22, 10, 10);
      }
    });
    line(560, gy, 560, gy - 150, C.ink2, 2); tri([560, gy - 150], [604, gy - 140], [560, gy - 128], C.ink2);
    ctx.fillStyle = C.skySunk; ctx.fillRect(0, gy, W, H - gy); line(0, gy, W, gy, C.line, 1);
    [[300], [1000]].forEach((l) => { line(l[0], gy, l[0], gy - 96, C.muted, 2); dot(l[0], gy - 98, 4, C.starHot); });
    for (let x = 120; x <= 1160; x += 40) { if (x > 596 && x < 684) continue; line(x, gy, x, gy - 40, C.muted, 2); }
    [[120, 600], [680, 1160]].forEach((s) => { line(s[0], gy - 30, s[1], gy - 30, rgba(C.muted, 0.7), 1.2); line(s[0], gy - 16, s[1], gy - 16, rgba(C.muted, 0.7), 1.2); });
    line(604, gy, 604, gy - 54, C.ink2, 4); line(676, gy, 676, gy - 54, C.ink2, 4);
    for (let i = 0; i < 6; i++) line(606 + 11 * i, gy - 38, 606 + 11 * (i + 1), gy - 38, i % 2 ? C.text : C.d, 5);
    ctx.restore();
  }
  function lecture(cx, t) {         // a screen with an orbit on it, a presenter and an audience
    card(cx - 130, 176, 260, 140, null, 'f0');
    earth(cx - 10, 246, 24); circle(cx - 10, 246, 44, hx(C.a, 'aa'), 1.5);
    const a = 2 * Math.PI * t / 4; dot(cx - 10 + 44 * Math.cos(a), 246 + 44 * Math.sin(a), 3.5, C.star);
    stick(cx + 156, 396);
    [-96, -32, 32, 96].forEach((dx) => person(cx + dx - 16, 438));
  }
  function team(cx, cy, u, la) {    // six people: scattered (u = 0) -> a ring, linked (u = 1)
    const cols = [C.a, C.b, C.c, C.d, C.e, C.star];
    const P0 = [[-120, -46], [-64, 64], [14, -92], [98, 56], [132, -28], [-18, 26]];
    const pts = P0.map((p, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [cx + mixN(p[0], 76 * Math.cos(a), u), cy + mixN(p[1], 76 * Math.sin(a), u)]; });
    if (la > 0) grp(la, () => { for (let i = 0; i < 6; i++) { const p = pts[i], q = pts[(i + 1) % 6]; line(p[0], p[1], q[0], q[1], C.ink2, 2); } });
    pts.forEach((p, i) => { dot(p[0], p[1], 14, C.sky); circle(p[0], p[1], 14, cols[i], 3); dot(p[0], p[1] - 3, 4, cols[i]); });
  }
  function plate(cx, cy) {
    circle(cx, cy, 54, C.ink2, 3); circle(cx, cy, 38, C.line, 2);
    line(cx - 90, cy - 22, cx - 90, cy + 48, C.ink2, 3); [-98, -90, -82].forEach((x) => line(cx + x, cy - 48, cx + x, cy - 26, C.ink2, 2.5));
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - 98, cy - 26); ctx.quadraticCurveTo(cx - 90, cy - 14, cx - 82, cy - 26); ctx.stroke();
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 90, cy + 48); ctx.lineTo(cx + 90, cy - 48); ctx.quadraticCurveTo(cx + 104, cy - 30, cx + 98, cy - 4); ctx.lineTo(cx + 90, cy - 4); ctx.stroke(); ctx.restore();
  }
  function goalIcon(i, x, y, t) {
    if (i === 0) { earth(x, y, 20); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, 42, 15, -0.35, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); const a = 2 * Math.PI * t / 3, ex = 42 * Math.cos(a), ey = 15 * Math.sin(a); dot(x + ex * Math.cos(-0.35) - ey * Math.sin(-0.35), y + ex * Math.sin(-0.35) + ey * Math.cos(-0.35), 4, C.star); }
    if (i === 1) { const pts = []; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; pts.push([x + 26 * Math.cos(a), y + 26 * Math.sin(a)]); } pts.forEach((p, k) => line(p[0], p[1], pts[(k + 1) % 5][0], pts[(k + 1) % 5][1], C.c, 2)); pts.forEach((p) => { dot(p[0], p[1], 7, C.sky); circle(p[0], p[1], 7, C.c, 2.5); }); }
    if (i === 2) { const s = 1 + 0.06 * Math.sin(2 * Math.PI * t / 1.6); star5(x, y, 30 * s, C.star); }
  }
  function sceneM(t) {
    // V-LIMB with the gliding satellite; slides down and fades at m3
    const away = eio3(lin(t, S('m3'), 0.9));
    grp(1 - away, () => { ctx.save(); ctx.translate(0, 160 * away); vLimbBase(t); satOnLimb(mixN(-18, 2, lin(t, 0, S('m3') + 1)), 1); ctx.restore(); });
    // m1-m2: title card
    grp(fadeOut(t, S('m3'), 0.5), () => {
      const up = 30 * eio3(lin(t, S('m3'), 0.5));
      const pt = pop(t, S('m1'), 0.5); popAt(pt, 640, 250 - up, () => text(T('APOLLO'), 640, 250 - up, C.text, F.DISP(140)));
      const pk = pop(t, S('m2')); popAt(pk, 640, 140 - up, () => kicker(T('BRANCH COURSE'), 640, 140 - up));
      grp(fade(t, at('m2', 0.4), 0.5), () => text(T('Introduction to Space Engineering'), 640, 338 - up, C.ink2, F.UI(34)));
    });
    // m3: new soldiers, from zero
    grp(window01(t, S('m3'), S('m4') + 0.3, 0.3, 0.4), () => {
      const pc = pop(t, at('m3', 0.1)); popAt(pc, 640, 210, () => chip(T('new soldiers'), 640, 210, C.text));
      cohort(t, at('m3', 0.15));
      const pz = fade(t, at('m3', 0.55), 0.4);
      grp(pz, () => {
        const x0 = X(380), x1 = X(900); line(x0, 452, x1, 452, C.line, 3); [0.25, 0.5, 0.75].forEach((f) => line(mixN(x0, x1, f), 446, mixN(x0, x1, f), 458, C.line, 2));
        const ph = ((t - at('m3', 0.55)) % 1.6) / 1.6; circle(x0, 452, 7 + 10 * ph, rgba(C.star, 0.5 * (1 - ph)), 2); dot(x0, 452, 7, C.star);
        text(T('from zero'), x0, 484, C.star, F.LABEL);
      });
    });
    // m4: what do you need? (two crossed out, curiosity checked)
    grp(window01(t, S('m4'), S('m5') + 0.3, 0.3, 0.4), () => {
      card(390, 150, 500, 340);
      text(T('WHAT DO YOU NEED?'), 640, 194, C.muted, F.NUM(24), 'center', { ls: '0.12em' });
      [['physics degree', 0], ['space background', 1], ['curiosity', 2]].forEach((r) => {
        const y = 262 + 76 * r[1], t0 = cue('m4', r[1]), p = pop(t, t0);
        popAt(p, 640, y, () => {
          const bx = X(456), good = r[1] === 2, done = lin(t, t0 + 0.3, 0.25);
          ctx.save(); rrect(bx - 16, y - 16, 32, 32, 6); ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = good && done > 0 ? C.star : C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
          const s = T(r[0]), col = good ? mix(C.text, C.star, done) : mix(C.text, C.muted, done);
          text(s, X(500), y + 1, col, F.UI(30), AL('left'));
          if (done > 0) grp(done, () => {
            if (good) { checkMark(bx, y, 1.1, C.star); const ph = Math.sin(Math.PI * lin(t, t0 + 0.3, 0.8)); if (ph > 0) circle(bx, y, 22 + 8 * ph, rgba(C.star, 0.5 * ph), 2); }
            else { crossMark(bx, y, 0.9, C.d); const w = measure(s, F.UI(30)); line(X(500), y + 2, X(500) + (HE ? -w : w) * done, y + 2, C.muted, 2.5); }
          });
        });
      });
    });
    // m5: a closed base
    grp(window01(t, S('m5'), S('m6') + 0.3, 0.3, 0.4), () => {
      base(t, lin(t, S('m5'), 0.8));
      const pc = pop(t, at('m5', 0.35)); popAt(pc, 640, 214, () => chip(T('closed base'), 640, 214, C.text));
      grp(fade(t, at('m5', 0.5), 0.4), () => text(T('the coming weeks'), 640, 256, C.muted, F.SMALL));
    });
    // m6: lectures, then a group that becomes a team
    grp(window01(t, S('m6'), S('m7') + 0.3, 0.3, 0.4), () => {
      const lx = X(360), tx = X(930);
      const pl = pop(t, cue('m6', 0)); popAt(pl, lx, 300, () => { lecture(lx, t); text(T('lectures'), lx, 512, C.text, F.LABEL); });
      const pt = pop(t, cue('m6', 1));
      popAt(pt, tx, 320, () => {
        team(tx, 320, eio3(lin(t, cue('m6', 1) + 0.25, 1.0)), fade(t, cue('m6', 1) + 1.0, 0.4));
        grp(fade(t, cue('m6', 1) + 0.6, 0.4), () => text(T('team activities'), tx, 512, C.text, F.LABEL));
      });
    });
    // m7: the food (five stars)
    grp(window01(t, S('m7'), S('m8') + 0.3, 0.3, 0.4), () => {
      const pp = pop(t, S('m7') + 0.1); popAt(pp, 640, 370, () => plate(640, 370));
      for (let i = 0; i < 5; i++) { const x = 640 + (i - 2) * 64, y = 226 - 10 * Math.cos((i - 2) * 0.5), p = pop(t, at('m7', 0.42) + 0.14 * i, 0.4); popAt(p, x, y, () => star5(x, y, 24, C.star)); }
    });
    // m8: three goals (+ a quiet footnote)
    grp(fade(t, S('m8'), 0.3), () => {
      const pk = pop(t, S('m8')); popAt(pk, 640, 150, () => kicker(T('COURSE GOALS'), 640, 150));
      [['learn about space', C.a], ['become a team', C.c], ['enjoy the ride', C.star]].forEach((g, i) => {
        const x = X(330 + 310 * i), p = pop(t, cue('m8', i), 0.45);
        popAt(p, x, 300, () => { dot(x, 300, 72, hx(C.panel, 'e6')); circle(x, 300, 72, g[1], 2.5); goalIcon(i, x, 300, t); });
        grp(fade(t, cue('m8', i) + 0.1, 0.4), () => text(T(g[0]), x, 410, C.text, F.UI(28)));
      });
      grp(0.8 * fade(t, cue('m8', 2) + 1.1, 0.6), () => text(T('+ gmush hours'), X(950), 448, C.muted, F.SMALL));
    });
  }

  /* ================================================================== P · Two parts, and the digital system (rows p1-p6) */
  function deviceIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-18, -13, 36, 24, 4); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24, 14); ctx.lineTo(24, 14); ctx.stroke(); dot(0, -1, 4, col); ctx.restore(); }
  function screenApollo(x, y, w, h, small) {   // the system's home screen, simplified (inside a device screen)
    text(T('APOLLO'), x + w / 2, y + h * 0.3, C.text, F.DISP(small ? 26 : 46));
    text(T('Introduction to Space Engineering'), x + w / 2, y + h * 0.5, C.ink2, F.UI(small ? 9 : 15));
    const cols = [C.a, C.e, C.b, C.c];
    for (let i = 0; i < 4; i++) { const bw = w * 0.16, bx = x + w / 2 + (i - 1.5) * (bw + w * 0.03) - bw / 2; ctx.save(); rrect(bx, y + h * 0.66, bw, h * 0.1, 3); ctx.fillStyle = hx(cols[i], '99'); ctx.fill(); ctx.restore(); }
  }
  function orbitPos(cx, cy, rx, ry, tilt, ph) { const ex = rx * Math.cos(ph), ey = ry * Math.sin(ph); return [cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), cy + ex * Math.sin(tilt) + ey * Math.cos(tilt)]; }
  function sceneP(t) {
    const pC = RX(130, 480), pU = RX(670, 480), pY = 150, pH = 360;
    const pk = pop(t, S('p1')); grp(fadeOut(t, S('p4'), 0.5), () => popAt(pk, 640, 104, () => kicker(T('TWO PARTS'), 640, 104)));
    // the classified part: a locked panel; dims at p3, leaves at p4
    grp(fadeOut(t, S('p4'), 0.5) * (1 - 0.6 * lin(t, S('p3'), 0.4)), () => {
      const p = pop(t, S('p1') + 0.15); const cx = pC + 240;
      popAt(p, cx, pY + pH / 2, () => {
        card(pC, pY, 480, pH, mix(C.line, C.d, fade(t, S('p2'), 0.4)));
        text(T('CLASSIFIED'), cx, pY + 44, C.d, F.NUM(30), 'center', { ls: '0.12em' });
        for (let i = 0; i < 4; i++) { const bw = [300, 340, 260, 320][i]; ctx.save(); rrect(cx - bw / 2, pY + 92 + 34 * i, bw, 16, 5); ctx.fillStyle = C.panel3; ctx.fill(); ctx.restore(); }
        const pl = pop(t, S('p2') + 0.1, 0.45); popAt(pl, cx, pY + 170, () => { dot(cx, pY + 170, 46, hx(C.panel, 'f2')); circle(cx, pY + 170, 46, C.d, 2); lock(cx, pY + 168, 2, C.d); });
        const pc = pop(t, at('p2', 0.5)); popAt(pc, cx, pY + pH - 50, () => chip(T('in class only'), cx, pY + pH - 50, C.d));
      });
    });
    // the unclassified part: engineering foundations; at p4 it becomes the digital system
    grp(fadeOut(t, S('p4'), 0.5), () => {
      const p = pop(t, S('p1') + 0.3); const cx = pU + 240;
      popAt(p, cx, pY + pH / 2, () => {
        card(pU, pY, 480, pH, mix(C.line, C.star, fade(t, S('p3'), 0.4)));
        text(T('UNCLASSIFIED'), cx, pY + 44, C.c, F.NUM(30), 'center', { ls: '0.12em' });
        const icons = [(x, y) => { earth(x, y, 16); circle(x, y, 30, C.a, 2); dot(x + 30 * Math.cos(t * 1.6), y + 30 * Math.sin(t * 1.6), 3.5, C.star); }, (x, y) => saticon(x, y, 1.8, 0.2), (x, y) => gs(x, y + 20, C.c, x + 20, y - 30)];
        icons.forEach((fn, i) => { const x = cx + (i - 1) * 130 * (HE ? -1 : 1), pi = pop(t, at('p3', 0.15) + 0.12 * i); popAt(pi, x, pY + 168, () => fn(x, pY + 168)); });
        grp(fade(t, at('p3', 0.5), 0.4), () => text(T('engineering foundations'), cx, pY + 268, C.text, F.UI(28)));
      });
    });
    // p4: the digital system (laptop + phone); p5: it shrinks into the orbiter
    const shrink = eio3(lin(t, cue('p5', 0), 0.7));
    grp(fade(t, S('p4') + 0.3, 0.5) * (1 - shrink), () => {
      const lx = RX(420, 400), phx = RX(850, 100), sc = 1 - 0.5 * shrink;
      ctx.save(); ctx.translate(640, 330); ctx.scale(sc, sc); ctx.translate(-640, -330);
      laptop(lx, 180, 400, 240); screenApollo(lx + 10, 190, 380, 220);
      phone(phx, 250, 100, 180); screenApollo(phx + 7, 257, 86, 166, true);
      ctx.restore();
    });
    grp(fade(t, at('p4', 0.25), 0.4) * fadeOut(t, cue('p5', 0), 0.5), () => { kicker(T('DIGITAL SYSTEM'), 640, 120, C.star); text(T('made for this course'), 640, 486, C.ink2, F.UI(26)); });
    // p5-p6: the classroom, and the system orbiting it
    const pc = pop(t, cue('p5', 0) + 0.2, 0.5);
    if (pc.on) {
      const cx = 640, cy = 320, rx = 300, ry = 92, tilt = -7 * D2R;
      const ring = eo3(lin(t, cue('p5', 1), 0.8)), t1 = cue('p5', 1), ph = (HE ? -1 : 1) * 2 * Math.PI * (t - t1) / 5.5 + 0.6 * Math.PI;
      const drawRing = (back) => { if (ring <= 0) return; ctx.save(); ctx.strokeStyle = hx(C.a, 'aa'); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, back ? Math.PI : 0, back ? Math.PI + Math.PI * ring : Math.PI * ring); ctx.stroke(); ctx.restore(); };
      const dev = orbitPos(cx, cy, rx, ry, tilt, ph), behind = Math.sin(ph) < 0, da = fade(t, t1 + 0.2, 0.4);
      drawRing(true);
      if (behind && da > 0) grp(da, () => deviceIcon(dev[0], dev[1], 1, C.a));
      popAt(pc, cx, cy, () => classroom(cx, cy, 64));
      drawRing(false);
      if (!behind && da > 0) grp(da, () => deviceIcon(dev[0], dev[1], 1, C.a));
      grp(fade(t, cue('p5', 0) + 0.5, 0.4), () => text(T('the classroom'), cx, cy + 142, C.star, F.LABEL));
      [['close gaps', 0], ['sharpen understanding', 1], ['your own pace', 2]].forEach((c) => { const x = X(300 + 340 * c[1]), p = pop(t, cue('p6', c[1])); popAt(p, x, 540, () => chip(T(c[0]), x, 540, C.text)); });
    }
  }

  /* ================================================================== S1 · A point of light (Q0, rows 1-9) */
  function thetaS1(t) { return -22 + 44 * (t - S('4')) / (E('9') - S('4')); }
  function pS1(t) { return 0.62 * (t - S('2')) / (E('3') - S('2')); }

  function vGround(t) {
    const glow = mixN(0x33, 0x22, lin(t, S('1'), DD('1'))) / 255;
    let g = ctx.createRadialGradient(180, 560, 0, 180, 560, 620); g.addColorStop(0, rgba(C.flare, glow)); g.addColorStop(1, rgba(C.flare, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); groundPath(); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.closePath(); ctx.fillStyle = C.skySunk; ctx.fill();
    ctx.beginPath(); groundPath(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    for (const c of CITY_G) dot(c.x, c.y, c.r, rgba(C.starDeep, c.a));
    stick(560, 514);
    // the station crossing the sky
    if (t >= S('2')) {
      const p = pS1(t), sa = fade(t, S('2'), 0.3);
      ctx.save(); ctx.lineCap = 'round';
      const n = 24, dp = 0.62 * 0.8 / (E('3') - S('2'));
      for (let i = 0; i < n; i++) {
        const q0 = Math.max(0, p - dp * (1 - i / n)), q1 = Math.max(0, p - dp * (1 - (i + 1) / n)); if (q1 <= 0) continue;
        const a0 = B(q0), a1 = B(q1); ctx.strokeStyle = rgba(C.star, 0x55 / 255 * (i + 1) / n * sa); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
      }
      ctx.restore();
      const s = B(p); grp(sa, () => sat(s[0], s[1]));
      // row 3: "ISS" chip follows the station
      const pc = pop(t, S('3'));
      if (pc.on) { const w = measure(T('ISS'), F.LABEL) + 28; popAt(pc, s[0] + 26 + w / 2, s[1] - 26, () => chip(T('ISS'), s[0] + 26, s[1] - 26, C.text, 'left')); }
    }
    // row 3: size card
    const pcard = pop(t, at('3', 0.3));
    popAt(pcard, 1000, 356, () => {
      ctx.save(); rrect(800, 216, 400, 280, 16); ctx.fillStyle = hx(C.panel, 'e0'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = hx(C.c, '99'); ctx.lineWidth = 1.5;
      ctx.strokeRect(869, 268.5, 262, 175); ctx.beginPath(); ctx.moveTo(1000, 268.5); ctx.lineTo(1000, 443.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(1000, 356, 22, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      chip(T('football field'), 1000, 242, C.c);
      text(T('schematic'), 1184, 480, C.muted, F.SMALL, 'right');
      grp(fade(t, at('3', 0.5), 0.5), () => {      // the station from above, same footprint
        ctx.save(); ctx.fillStyle = hx(C.a, 'cc');
        [873, 907, 1063, 1097].forEach((x) => { ctx.fillRect(x, 356 - 2.5 - 72, 30, 72); ctx.fillRect(x, 356 + 2.5, 30, 72); });
        ctx.fillStyle = C.ink2; ctx.fillRect(994, 296, 12, 120);
        ctx.fillStyle = C.text; ctx.fillRect(869, 353.5, 262, 5); ctx.restore();
      });
      const pd = lin(t, at('3', 0.7), 0.5);
      dim(869, 456, 1131, 456, pd, null);
      grp(clamp((pd - 0.4) * 2), () => text(T('109 m'), 1000, 477, C.text, F.NUM(26)));
    });
  }

  function scene1(t) {
    // Q0: the question that opens the section
    grp(window01(t, S('Q0') + 0.2, S('1') + 0.8, 0.4, 0.5), () => text(T('WHAT WILL WE LEARN?'), 640, 92, C.star, F.NUM(32), 'center', { ls: '0.12em' }));
    // V-GROUND: Q0..row 3, slides down and fades out in the first 0.9 s of row 4
    const up = eio3(lin(t, S('4'), 0.9));
    if (up < 1) grp(1 - up, () => { ctx.save(); ctx.translate(0, 140 * up); vGround(t); ctx.restore(); });
    if (t < S('4')) return;
    const th = thetaS1(t), dimL = 1 - 0.7 * lin(t, S('9'), 0.4);     // row 9: the limb layer dims to 30 %
    const sc = 1.12 - 0.12 * up;
    grp(up, () => {
      ctx.save(); ctx.translate(640, 360); ctx.scale(sc, sc); ctx.translate(-640, -360);
      const coneOpen = eo3(lin(t, S('7'), 0.4));
      grp(dimL, () => {
        vLimbBase(t, { bright: (ang) => coneOpen * (Math.abs(ang - th) <= 3.2 ? 1 : 0) });
        // row 6: the orbit arc, drawn edge to edge, then relaxed to 60 %
        const pa = lin(t, S('6'), 0.8);
        if (pa > 0) {
          const relax = 1 - 0.4 * lin(t, S('6') + 0.8, 0.4), a0 = -27.6, a1 = -27.6 + 55.2 * eo3(pa);
          ctx.save(); ctx.globalAlpha *= relax; ctx.strokeStyle = C.a; ctx.lineWidth = 2.5; ctx.beginPath();
          ctx.arc(LIMB.cx, LIMB.cy, LIMB.ro, (-90 + a0) * D2R, (-90 + a1) * D2R); ctx.stroke(); ctx.restore();
        }
        // row 7: view cone
        if (coneOpen > 0) viewCone(th, coneOpen);
        // row 8: ground station + link
        const pg = pop(t, S('8'));
        if (pg.on) {
          const l = L(14.25), s = P(th);
          popAt(pg, l[0], l[1], () => {
            const dish = gs(l[0], l[1], C.c, s[0], s[1], (-90 + 14.25) * D2R);
            if (t >= at('8', 0.25)) grp(fade(t, at('8', 0.25), 0.3), () => line(s[0], s[1], dish.x, dish.y, C.c, 1.5, [3, 6], -60 * (t - at('8', 0.25))));
          });
        }
      });
      // row 4: altitude DIM; row 5: the dashed drop line and its "?"
      const fo = fadeOut(t, E('5') - 0.3, 0.3);
      grp(fo, () => {
        const pd = eo3(lin(t, at('4', 0.35), 0.5));
        dim(640, 450, 640, 368, pd, null);
        grp(clamp((pd - 0.4) * 2), () => pad(T('400 km'), 656, 409, F.NUM(30), C.text, 'left'));
        if (t >= S('5')) {
          const s = P(th), l = L(th), pl = eo3(lin(t, S('5'), 0.4));
          line(s[0], s[1], s[0] + (l[0] - s[0]) * pl, s[1] + (l[1] - s[1]) * pl, hx(C.d, '88'), 1.5, [4, 5]);
          const pq = pop(t, at('5', 0.3)), mx = (s[0] + l[0]) / 2 + 20, my = (s[1] + l[1]) / 2;
          popAt(pq, mx, my, () => text('?', mx, my, C.d, F.NUM(28)));
        }
      });
      ctx.restore();
    });
    // the station: SAT + SATICON, always at full strength
    grp(up, () => { ctx.save(); ctx.translate(640, 360); ctx.scale(sc, sc); ctx.translate(-640, -360); satOnLimb(th, 1); ctx.restore(); });
    // the three words: rows 6, 7, 8; row 9 they line up under the heading (in reading order)
    const fly = eo3(lin(t, at('9', 0.35), 0.6)), fx = [X(500), 640, X(780)];
    const words = [['STAY?', C.a, 190, 400, at('6', 0.3)], ['SEE?', C.b, 640, 300, at('7', 0.3)], ['SEND?', C.c, 1040, 388, at('8', 0.5)]];
    words.forEach((w, i) => {
      const p = pop(t, w[4]), x = mixN(w[2], fx[i], fly), y = mixN(w[3], 424, fly);
      popAt(p, x, y, () => text(T(w[0]), x, y, w[1], F.NUM(34)));
    });
    // row 9: "the heart of the course"
    const pk = pop(t, S('9')); popAt(pk, 640, 236, () => kicker(T('3 QUESTIONS'), 640, 236));
    const pt = pop(t, at('9', 0.12), 0.5); popAt(pt, 640, 318, () => text(T('The heart of the course'), 640, 318, C.text, F.DISP(100)));
  }

  /* ================================================================== S2 · You used one today (rows 10-14, 16, 18-23) */
  const RAT = { st: 159.4 / 150, nav: 166.8 / 40, geo: 264.7 / 40, leoC: 43.5 / 40 };
  let W0 = 92;
  function thetaSat(t) {      // integrated angle of the station (degrees, clockwise on screen), 0 at the start of row 10
    const t10 = S('10'), d10 = DD('10'), t11 = S('11'), d11 = DD('11');
    if (t < t10) return 0;
    if (t < t11) return W0 * (t - t10);
    const base = W0 * d10;
    if (t < t11 + d11) { const u = (t - t11) / d11; return base + W0 * (t - t11) + (24 - W0) * d11 * (u * u * u - u * u * u * u / 2); }
    return base + W0 * d11 + (24 - W0) * d11 * 0.5 + 24 * (t - t11 - d11);
  }
  function globeR(t) { const t0 = at('12', 0.6), t1 = at('13', 0.7); return t < t0 ? 150 : t > t1 ? 40 : mixN(150, 40, eio3((t - t0) / (t1 - t0))); }

  function scene2(t) {
    const Rg = globeR(t), Th = thetaSat(t);
    const mv = eio3(lin(t, S('19'), 0.6)), gx = mixN(640, 400, mv), gsc = mixN(1, 0.85, mv);
    const off19 = fadeOut(t, S('19'), 0.3);              // row 19: card, counter, chips, cones, lines fade out
    const pos = (ratio, angDeg) => [640 + Rg * ratio * Math.cos(angDeg * D2R), 320 + Rg * ratio * Math.sin(angDeg * D2R)];   // screen angle, clockwise
    const posCCW = (ratio, angDeg) => pos(ratio, -angDeg);                                                                    // V-FAR ring angles: counter-clockwise from +x
    // ---- the globe group
    ctx.save(); ctx.translate(gx, 320); ctx.scale(gsc, gsc); ctx.translate(-640, -320);
    earth(640, 320, Rg);
    const ringsIn = fade(t, at('13', 0.4), 0.4);
    const navSolid = fade(t, S('14'), 0.4) * fadeOut(t, S('19'), 0.3), geoSolid = fade(t, S('16'), 0.4) * fadeOut(t, S('19'), 0.3);
    grp(ringsIn, () => {
      circle(640, 320, Rg * RAT.nav, hx(C.muted, '88'), 1.5, [4, 5]); grp(navSolid, () => circle(640, 320, Rg * RAT.nav, C.a, 2));
      circle(640, 320, Rg * RAT.geo, hx(C.muted, '88'), 1.5, [4, 5]); grp(geoSolid, () => circle(640, 320, Rg * RAT.geo, C.e, 2));
    });
    circle(640, 320, Rg * RAT.st, hx(C.muted, '88'), 1.5, [4, 5]);
    // row 20: the low ring flashes --a once
    const fl = Math.sin(Math.PI * lin(t, S('20'), 0.5)); if (fl > 0) grp(fl, () => circle(640, 320, Rg * RAT.st, C.a, 2.5));
    // swarm: 40 dots in row 11, 300 by 0.6 D of row 12
    for (let i = 0; i < DOTS.length; i++) {
      const d = DOTS[i], a = d.t0 === null ? 0 : fade(t, d.t0, 0.3); if (a <= 0) continue;
      const p = pos(d.ratio, d.phi + d.k * Th);
      if (p[0] < -10 || p[0] > W + 10 || p[1] < -10 || p[1] > H + 10) continue;
      dot(p[0], p[1], 1.6, rgba(C.text, 0.7 * a));
    }
    // row 18: ten connectivity satellites on the LEO constellation ring, one lap in 6 s
    const cA = fade(t, S('18'), 0.5);
    if (cA > 0) for (let i = 0; i < 10; i++) { const p = pos(RAT.leoC, i * 36 + 360 * (t - S('18')) / 6); dot(p[0], p[1], 2.4, rgba(C.b, cA)); }
    // row 14: four navigation satellites (counter-clockwise angles, drift clockwise at 2 deg/s)
    const navP = [120, 85, 40, 5].map((a0, i) => ({ p: posCCW(RAT.nav, a0 - 2 * (t - S('14'))), on: pop(t, S('14') + 0.15 * i) }));
    const you = posCCW(1, 60);
    // nav lines (from 0.4 D, 0.2 s apart), dim to 25 % in row 16
    grp(off19 * (1 - 0.75 * lin(t, S('16'), 0.4)), () => navP.forEach((n, i) => {
      const pl = lin(t, at('14', 0.3) + 0.2 * i, 0.35); if (pl > 0) partLine(n.p[0], n.p[1], you[0], you[1], pl, hx(C.a, '88'), 1.2, [3, 5]);
    }));
    navP.forEach((n) => popAt(n.on, n.p[0], n.p[1], () => dot(n.p[0], n.p[1], 4, C.a)));
    // row 16: weather satellite on the geostationary ring + its view cone
    const wsat = posCCW(RAT.geo, -35), pw = pop(t, S('16'));
    if (pw.on) {
      const tg = tangents(wsat[0], wsat[1], 640, 320, Rg);
      grp(off19 * pw.a * (1 - 0.6 * lin(t, S('18'), 0.4)), () => tri(wsat, tg[0], tg[1], rgba(C.e, 0x22 / 255)));
      popAt(pw, wsat[0], wsat[1], () => dot(wsat[0], wsat[1], 5, C.e));
    }
    // row 18: connectivity satellite on the geostationary ring
    const csat = posCCW(RAT.geo, 40), pcs = pop(t, S('18'));
    popAt(pcs, csat[0], csat[1], () => dot(csat[0], csat[1], 5, C.b));
    // row 21 / 22: a cone and a link flash from one low dot
    const lo = DOTS[3], lp = pos(lo.ratio, lo.phi + lo.k * Th), ang = Math.atan2(lp[1] - 320, lp[0] - 640), sx = 640 + Rg * Math.cos(ang), sy = 320 + Rg * Math.sin(ang);
    const f21 = Math.sin(Math.PI * lin(t, at('21', 0.15), 0.9)); if (f21 > 0) grp(f21, () => tri(lp, [sx - 5 * Math.sin(ang), sy + 5 * Math.cos(ang)], [sx + 5 * Math.sin(ang), sy - 5 * Math.cos(ang)], rgba(C.b, 0.55)));
    const lo2 = DOTS[7], lp2 = pos(lo2.ratio, lo2.phi + lo2.k * Th), ang2 = Math.atan2(lp2[1] - 320, lp2[0] - 640);
    const f22 = Math.sin(Math.PI * lin(t, at('22', 0.15), 0.9)); if (f22 > 0) grp(f22, () => line(lp2[0], lp2[1], 640 + Rg * Math.cos(ang2), 320 + Rg * Math.sin(ang2), C.c, 1.5, [3, 4]));
    // the station: gold until row 13, then a plain dot
    const sp = pos(RAT.st, -90 + Th), goldS = 1 - fade(t, at('13', 0.7), 0.4);
    if (t < E('11') + 0.5) {               // gold trail over the last 40 degrees while it is fast
      const ta = fadeOut(t, at('11', 0.6), 0.6);
      for (let k = 1; k <= 16; k++) { const p = pos(RAT.st, -90 + Th - 2.5 * k); dot(p[0], p[1], 2.6 * (1 - k / 18), rgba(C.star, 0.5 * ta * (1 - k / 16))); }
    }
    if (goldS > 0) sat(sp[0], sp[1], goldS); grp(1 - goldS, () => dot(sp[0], sp[1], 1.6, rgba(C.text, 0.7)));
    // "you": gold dot with a pulse ring
    const py = pop(t, at('13', 0.7)), youOut = fadeOut(t, S('23'), 0.4);
    if (py.on) grp(youOut, () => {
      const ph = ((t - at('13', 0.7)) % 1.6) / 1.6;
      circle(you[0], you[1], 4 + 10 * ph, rgba(C.you, 0.4 * (1 - ph)), 1.5);
      popAt(py, you[0], you[1], () => dot(you[0], you[1], 4, C.you));
    });
    ctx.restore();
    // ---- labels in screen space (they leave with the card in row 19)
    grp(fadeOut(t, E('11') - 0.3, 0.3), () => { const p = pop(t, at('10', 0.3)); popAt(p, 640, 112, () => chip(T('1 lap · 90 min'), 640, 112, C.text)); });
    grp(off19, () => {
      // row 12: counter
      if (t >= S('12')) {
        const u = lin(t, S('12'), 0.6 * DD('12')), v = Math.round(15000 * eo3(u) / 100) * 100;
        text(v.toLocaleString('en-US') + (u >= 1 ? '+' : ''), 1080, 300, C.text, F.NUM(88));
        grp(fade(t, at('12', 0.2), 0.4), () => { text(T('working satellites'), 1080, 352, C.ink2, F.LABEL); text(T('late 2026'), 1080, 380, C.muted, F.SMALL); });
      }
      // row 13: "you" label (out in row 14)
      grp(fade(t, at('13', 0.7) + 0.2, 0.3) * fadeOut(t, S('14'), 0.3), () => text(T('you'), 684, 270, C.you, F.SMALL, 'left'));
      // card zone: PHONE (14), WEATHER (16), SHIP + PLANE (18)
      const pph = pop(t, S('14')), xph = fadeOut(t, S('16'), 0.3);
      if (pph.on) grp(xph, () => popAt(pph, 206, 320, () => {
        rrect(141, 205, 130, 230, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 2; ctx.stroke();
        rrect(149, 213, 114, 214, 12); ctx.fillStyle = C.bg2; ctx.fill();
        ctx.save(); rrect(149, 213, 114, 214, 12); ctx.clip();
        line(149, 262, 263, 300, C.line, 3); line(190, 213, 230, 427, C.line, 3); line(149, 380, 263, 352, C.line, 3); ctx.restore();
        const ph = ((t - S('14')) % 1.6) / 1.6; circle(206, 330, 9 + 12 * ph, rgba(C.a, 0.5 * (1 - ph)), 2); dot(206, 330, 9, C.a);
      }));
      grp(window01(t, S('16'), S('18'), 0.3, 0.3), () => {
        const rot = 20 * (t - S('16')) * D2R;
        ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.lineCap = 'round';
        [26, 44, 62].forEach((r, i) => { const a0 = rot + i * 120 * D2R; ctx.beginPath(); ctx.arc(206, 310, r, a0, a0 + 240 * D2R); ctx.stroke(); }); ctx.restore();
      });
      grp(fade(t, S('18'), 0.3), () => {
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(105, 389); ctx.lineTo(195, 389); ctx.lineTo(182, 411); ctx.lineTo(118, 411); ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, 389); ctx.lineTo(150, 363); ctx.stroke();
        ctx.beginPath(); for (let x = 100; x <= 200; x += 2) { const y = 418 + 3 * Math.sin((x - 100) / 100 * 3 * 2 * Math.PI); if (x === 100) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
        ctx.translate(262, 250); ctx.rotate(-20 * D2R);
        ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(32, 0); ctx.moveTo(4, 0); ctx.lineTo(-10, -26); ctx.moveTo(4, 0); ctx.lineTo(-10, 26); ctx.moveTo(-26, 0); ctx.lineTo(-33, -10); ctx.moveTo(-26, 0); ctx.lineTo(-33, 10); ctx.stroke();
        ctx.restore();
        const off = -30 * (t - S('18'));
        line(150, 360, 352, 174, hx(C.b, 'aa'), 1.5, [4, 6], off); line(282, 238, 352, 174, hx(C.b, 'aa'), 1.5, [4, 6], off);
      });
      // globe labels; the navigation altitude is shown from the middle of row 14 (row 15 of version 1 is gone)
      grp(fade(t, S('14'), 0.3), () => chip(T('navigation'), 520, 150, C.a, 'right'));
      const pd15 = eo3(lin(t, at('14', 0.55), 0.5));
      grp(fadeOut(t, S('16'), 0.3), () => { dim(640, 360, 640, 487, pd15, null); grp(clamp((pd15 - 0.4) * 2), () => pad(T('20,000 km'), 654, 424, F.NUM(26), C.text, 'left')); });
      grp(fade(t, S('16'), 0.3), () => chip(T('weather'), 857, 514, C.e));
      const pd16 = eo3(lin(t, at('16', 0.5), 0.5));
      grp(fadeOut(t, S('18'), 0.3), () => { dim(673, 343, wsat[0], wsat[1], pd16, null); grp(clamp((pd16 - 0.4) * 2), () => pad(T('36,000 km'), 742, 428, F.NUM(26), C.text, 'center')); });
      grp(fade(t, S('18'), 0.3), () => chip(T('connectivity'), 843, 112, C.b));
    });
    // ---- row 19 to 23: the people
    const people = [[190, 'chooses the orbit', '20'], [320, 'plans the picture', '21'], [450, 'receives the signal', '22']];
    const MX = (x) => HE ? 1920 - x : x;      // mirror inside the frame (696..1224)
    people.forEach((pp, i) => {
      const p = pop(t, S('19') + 0.6 + 0.25 * i); popAt(p, MX(740), pp[0], () => person(MX(740), pp[0]));
      const pg = pop(t, S(pp[2])), ix = MX(840);
      if (i === 0) popAt(pg, ix, 190, () => { dot(ix, 190, 10, hx(C.a, '55')); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ix, 190, 24, 12, (HE ? 20 : -20) * D2R, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
      if (i === 1) popAt(pg, ix, 312, () => { tri([ix, 316], [ix - 9, 340], [ix + 9, 340], hx(C.b, '33')); saticon(ix, 312, 1.2, 0); });
      if (i === 2) popAt(pg, ix, 456, () => gs(ix, 470, C.c, MX(860), 430));
      grp(fade(t, S(pp[2]) + 0.1, 0.4), () => text(T(pp[1]), MX(896), i === 2 ? 450 : pp[0], C.text, F.LABEL, AL('left')));
    });
    // row 23: gold frame + tab
    rrectDraw(696, 128, 528, 384, 22, eo3(lin(t, S('23'), 0.8)), C.star, 2.5);
    const ptab = pop(t, at('23', 0.5));
    popAt(ptab, 960, 128, () => { const s = T('APOLLO'), w = measure(s, F.NUM(20)) + 20; ctx.fillStyle = C.sky; ctx.fillRect(960 - w / 2, 116, w, 24); text(s, 960, 129, C.star, F.NUM(20)); });
  }

  /* ================================================================== S3 · None of this is obvious (rows 24-32) */
  function thetaS3(t) { return -18 + 32 * (t - S('T3')) / (E('27') - S('T3')); }
  function scene3(t) {
    const th = thetaS3(t);
    // ---- V-LIMB part (T3 .. row 27), dims to 25 % in row 27, cross-fades out at row 28
    const limbA = fadeOut(t, S('28'), 0.5);
    grp(limbA, () => {
      const d27 = 1 - 0.75 * lin(t, S('27'), 0.4);
      const coneOpen = eo3(lin(t, S('26'), 0.4));
      grp(d27, () => {
        vLimbBase(t, { bright: (ang) => coneOpen * (Math.abs(ang - th) <= 3.2 ? 1 : 0) });
        const s = P(th);
        const sa = fade(t, S('25'), 0.4);
        if (sa > 0) for (let k = 1; k <= 14; k++) { const p = P(th - 0.45 * k); dot(p[0], p[1], 3.4 * (1 - k / 16), rgba(C.star, 0.45 * sa * (1 - k / 14))); }
        if (coneOpen > 0) {
          const foot = viewCone(th, coneOpen);
          const pc = pop(t, S('26'));
          popAt(pc, 300, 250, () => { line(300, 272, foot[0], foot[1], C.hair2, 1); tile(300, 250, C.text, 1, true); chip(T('sharp image'), 300, 298, C.b); });
        }
        const pg = pop(t, at('26', 0.5));
        if (pg.on) popAt(pg, 960, 490, () => {
          const l = L(14.25), dish = gs(l[0], l[1], C.c, s[0], s[1], (-90 + 14.25) * D2R);
          line(dish.x, dish.y, s[0], s[1], C.c, 1.5, [4, 5], -40 * (t - at('26', 0.5)));
          chip(T('tracking'), 1050, 440, C.c);
        });
        satOnLimb(th, 1);
        const ga = eo3(lin(t, S('25'), 0.4));
        if (ga > 0) {
          const dir = [Math.cos(th * D2R), Math.sin(th * D2R)], hx_ = s[0] + dir[0] * 110 * ga, hy = s[1] + dir[1] * 110 * ga;
          arrow(s[0] + dir[0] * 40, s[1] + dir[1] * 40, hx_ + dir[0] * 40, hy + dir[1] * 40, C.b, 4);
          const pl = pop(t, at('25', 0.4)); popAt(pl, hx_ + 40, hy - 24, () => text(T('28,000 km/h'), hx_ + 40 * dir[0], hy + 40 * dir[1] - 26, C.b, F.NUM(32)));
        }
      });
      const pk = pop(t, S('27'));
      popAt(pk, 640, 250, () => {
        text(T('THINK FIRST'), 640, 250, C.d, F.NUM(26), 'center', { ls: '0.14em' });
        [[604, '1'], [676, '2']].forEach((r) => { circle(X(r[0]), 320, 22, C.d, 3); text(r[1], X(r[0]), 322, C.d, F.NUM(26)); });
      });
    });
    const pq = pop(t, S('24'), 0.45), mvq = eio3(lin(t, at('24', 0.6), 0.6));
    const qx = mixN(640, 1180, mvq), qy = mixN(220, 110, mvq), qs = mixN(180, 64, mvq);
    grp(fadeOut(t, S('T4'), 0.5), () => popAt(pq, qx, qy, () => text('?', qx, qy, C.d, F.DISP(qs))));
    const qA = fade(t, S('28'), 0.5) * fadeOut(t, S('T4'), 0.5);
    grp(qA, () => {
      grp(fadeOut(t, S('30'), 0.3), () => text(T('THINK FIRST · 1 / 2'), 640, 84, C.d, F.NUM(26), 'center', { ls: '0.14em' }));
      grp(fade(t, S('30'), 0.3), () => text(T('THINK FIRST · 2 / 2'), 640, 84, C.d, F.NUM(26), 'center', { ls: '0.14em' }));
    });
    // ---- V-Q1 (row 28 .. B1), cross-fades out at row 30
    grp(fade(t, S('28'), 0.5) * fadeOut(t, S('30'), 0.5), () => {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 640, 600); ctx.clip(); earth(340, 1010, 480); ctx.restore();
      stick(340, 530);
      arrow(392, 468, 392, 524, C.d, 4); text('100%', 406, 496, C.d, F.SN(22), 'left');
      dim(250, 530, 250, 250, 1, null, 0, 0, null, null, C.muted); text(T('400 km'), 238, 390, C.muted, F.SN(18), 'right');
      saticon(340, 250, 1.6, 0); sat(340, 250, 1);
      grp(fade(t, at('28', 0.5), 0.4), () => {
        ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(336, 284); ctx.lineTo(344, 284); ctx.lineTo(344, 336); ctx.lineTo(352, 336); ctx.lineTo(340, 352); ctx.lineTo(328, 336); ctx.lineTo(336, 336); ctx.closePath(); ctx.stroke(); ctx.restore();
        text('? %', 358, 318, C.d, F.SN(26), 'left');
      });
      const chips = [['≈ 0%', 230, 0], ['≈ 50%', 310, 0.3], ['≈ 90%', 390, 0.5]];
      chips.forEach((c, i) => {
        const p = pop(t, at('29', c[2]));
        popAt(p, 920, c[1], () => {
          const b = chip(c[0], 920, c[1], C.text, 'center', true);
          const pu = Math.sin(Math.PI * lin(t, S('B1') + 1.2 * i, 1.2));
          if (pu > 0) { ctx.save(); rrect(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 999); ctx.strokeStyle = rgba(C.d, 0x55 / 255 * 2 * pu); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
        });
      });
      if (t >= S('B1')) { count(1110, 310, lin(t, S('B1'), 4)); grp(fade(t, E('B1') - 0.6, 0.6), () => text(T('answer in chapter 1'), 920, 462, C.muted, F.SMALL)); }
    });
    // ---- V-Q2 (row 30 .. 32), dims to 25 % in row 32, fades out in T4
    grp(fade(t, S('30'), 0.5) * fadeOut(t, S('T4'), 0.5), () => {
      grp(1 - 0.75 * lin(t, S('32'), 0.4), () => {
        line(80, 520, 600, 520, C.line, 2);
        const house = (x) => { ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.fillRect(x - 15, 498, 30, 22); ctx.strokeRect(x - 15, 498, 30, 22); ctx.beginPath(); ctx.moveTo(x - 19, 498); ctx.lineTo(x, 484); ctx.lineTo(x + 19, 498); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
        house(200); house(450);
        ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.fillRect(328, 506, 4, 14); ctx.beginPath(); ctx.arc(330, 494, 12, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(129, 124, 18, 0, 2 * Math.PI, true); ctx.clip(); dot(120, 130, 18, C.ice); ctx.restore();   // crescent moon
        saticon(340, 190, 1.6, 0); sat(340, 190, 1);
        const pr = lin(t, S('31'), 0.5);
        if (pr > 0) { partLine(340, 206, 250, 374, pr, hx(C.b, '99'), 2, [6, 6]); partLine(340, 206, 430, 374, pr, hx(C.b, '99'), 2, [6, 6]); }
        const cl = eo3(lin(t, at('30', 0.3), 0.8));
        if (cl > 0) {
          ctx.save(); ctx.translate(-700 * (1 - cl), 0); ctx.fillStyle = hx(C.panel3, 'f2'); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5;
          [[150, 400], [250, 396], [350, 402], [450, 396], [545, 400]].forEach((c) => { ctx.beginPath(); ctx.ellipse(c[0], c[1], 70, 30, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); });
          ctx.restore();
        }
        const pf = lin(t, S('31') + 0.4, 0.5);
        if (pf > 0) grp(0.25, () => { partLine(250, 374, 212, 520, pf, C.b, 2, [2, 6]); partLine(430, 374, 468, 520, pf, C.b, 2, [2, 6]); });
        const pq2 = pop(t, at('31', 0.15)); popAt(pq2, 340, 300, () => text('?', 340, 300, C.d, F.DISP(64)));
        [['yes', 270, 0.3], ['no', 350, 0.5]].forEach((c, i) => {
          const p = pop(t, at('31', c[2]));
          popAt(p, 920, c[1], () => {
            const b = chip(T(c[0]), 920, c[1], C.text, 'center', true);
            const pu = Math.sin(Math.PI * lin(t, S('B2') + 2 * i, 2));
            if (pu > 0) { ctx.save(); rrect(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 999); ctx.strokeStyle = rgba(C.d, 0x55 / 255 * 2 * pu); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
          });
        });
        if (t >= S('B2')) { count(1110, 310, lin(t, S('B2'), 4)); grp(fade(t, E('B2') - 0.6, 0.6), () => text(T('answer in chapter 10'), 920, 422, C.muted, F.SMALL)); }
      });
      grp(fade(t, S('32') + 0.2, 0.4), () => { text(T('chapter 1'), X(560), 340, C.muted, F.SMALL); text(T('chapter 10'), X(720), 340, C.muted, F.SMALL); });
    });
  }
  function badges(t) {        // row 32: two question badges; T4: they fly to their seats on the map; T5: fade with the map
    if (t < S('32')) return;
    const fly = eio3(lin(t, S('T4'), 0.8)), out = fadeOut(t, S('T5'), 0.5);
    const seats = [[560, 290, 414, 98, '35', 0], [720, 290, 794, 342, '43', 0.45]];
    seats.forEach((b, i) => {
      const p = pop(t, S('32') + 0.15 * i), x = X(mixN(b[0], b[2], fly)), y = mixN(b[1], b[3], fly);
      let r = mixN(28, 9, fly);
      const bt = at(b[4], b[5]), bo = Math.sin(Math.PI * lin(t, bt, 0.5)); r *= 1 + 0.45 * bo;
      grp(out, () => popAt(p, x, y, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); circle(x, y, r, C.d, mixN(3, 2, fly)); text('?', x, y + r * 0.05, C.d, F.NUM(Math.max(8, 34 * r / 28))); }));
    });
  }

  /* ================================================================== S4 · The road ahead (rows 33-48; mirrored in Hebrew) */
  const YK = { A: 112, B: 234, C: 356, D: 478 }, NX = [400, 590, 780, 970, 1160];
  const NODES = [   // part, number, column, English lines, row, fraction, Hebrew lines
    ['A', 1, 0, ['Orbital mechanics'], '35', 0, ['מכניקה מסלולית']], ['A', 2, 1, ['Orbital elements'], '36', 0, ['גאומטריית', 'מסלולים']],
    ['A', 3, 2, ['Ground track', '& passes'], '36', 0.5, ['המסלול ביחס', 'לקרקע']], ['A', 4, 3, ['Orbit types'], '37', 0, ['סוגי מסלולים']],
    ['A', 5, 4, ['Perturbations', '& maneuvers'], '37', 0.5, ['הפרעות מסלול', 'ותמרונים']],
    ['B', 6, 0, ['Time, frames', '& attitude'], '39', 0, ['זמן, צירים', 'והכוונה']], ['B', 7, 1, ['Space environment'], '40', 0, ['סביבת החלל']],
    ['C', 8, 0, ['Optics & imaging'], '42', 0, ['אופטיקה', 'וחישה א״א']], ['C', 9, 1, ['Signals & RF'], '43', 0, ['אותות', 'ותקשורת RF']],
    ['C', 10, 2, ['Radar & SAR'], '43', 0.45, ['מכ״ם ו-SAR']], ['C', 11, 3, ['GNSS & geolocation'], '44', 0, ['ניווט לווייני', 'ואיכון משדרים']],
    ['D', 12, 0, ['Image processing', '& compression'], '46', 0, ['עיבוד תמונה', 'ודחיסה']], ['D', 13, 1, ['Ground station', '& mission chain'], '47', 0, ['תחנת הקרקע', 'ושרשרת המשימה']]
  ];
  const PARTS = [['A', 'PART A', 'Mechanics & orbits', '34', 1160], ['B', 'PART B', 'Satellite & environment', '38', 590], ['C', 'PART C', 'Remote sensing & signals', '41', 970], ['D', 'PART D', 'From data to ground', '45', 590]];
  function rowDim(t, k) {        // a part's row dims to 55 % when the next part opens, all back to 100 % in row 48
    const next = { A: '38', B: '41', C: '45', D: null }[k];
    if (!next) return 1;
    return 1 - 0.45 * lin(t, S(next), 0.4) * (1 - lin(t, S('48'), 0.4));
  }
  function markerPos(t) {        // in English coordinates (mirrored when drawn)
    const glide = (t0, y0, y1) => mixN(y0, y1, eio3(lin(t, t0, 0.4)));
    if (t < S('48')) {
      let y = 84;
      y = glide(S('34'), y, YK.A); if (t >= S('38')) y = glide(S('38'), YK.A, YK.B); if (t >= S('41')) y = glide(S('41'), YK.B, YK.C); if (t >= S('45')) y = glide(S('45'), YK.C, YK.D);
      return { x: 96, y: y, a: fade(t, S('33') + 0.8, 0.3) };
    }
    const tj = S('48'), a = t < tj + 0.1 ? 1 - (t - tj) / 0.1 : Math.min(1, (t - tj - 0.1) / 0.1);
    if (t < tj + 0.1) return { x: 96, y: YK.D, a: a };
    const k = (t - tj - 0.2) / 0.25;
    const nodeXY = (i) => [NX[NODES[i][2]], YK[NODES[i][0]]];
    if (k <= 0) { const p = nodeXY(0); return { x: p[0], y: p[1], a: a }; }
    if (k >= 12) { const p = nodeXY(12); return { x: p[0], y: p[1], a: 1 }; }
    const i = Math.floor(k), u = eio3(k - i), p0 = nodeXY(i), p1 = nodeXY(i + 1);
    if (NODES[i][0] === NODES[i + 1][0]) return { x: mixN(p0[0], p1[0], u), y: p0[1], a: 1 };
    const cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2 - 30;
    return { x: (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * cx + u * u * p1[0], y: (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * cy + u * u * p1[1], a: 1 };
  }
  function scene4(t) {
    const ps = eo3(lin(t, S('33'), 0.8));
    line(X(96), 84, X(96), mixN(84, 520, ps), C.line, 2);
    const pi = pop(t, S('33') + 0.5); popAt(pi, X(96), 58, () => saticon(X(96), 58, 1.2, 0));
    const pgs = pop(t, S('33') + 0.8); popAt(pgs, X(96), 546, () => grp(0.45 + 0.55 * fade(t, S('47'), 0.4), () => gs(X(96), 556, C.c, X(120), 530)));
    grp(fade(t, S('33') + 0.6, 0.4), () => text(T('13 chapters · 4 parts'), X(1232), 56, C.muted, F.SMALL, AL('right')));
    PARTS.forEach((pp, j) => {
      const k = pp[0], y = YK[k], col = PART[k], open = t >= S(pp[3]);
      grp(rowDim(t, k), () => {
        const pr = eo3(lin(t, S(pp[3]), 0.6)); if (pr > 0) line(X(96), y, X(mixN(96, pp[4], pr)), y, hx(col, '88'), 2);
        const pst = pop(t, S('33') + 0.6 + 0.08 * j);
        popAt(pst, X(96), y, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(X(96), y, 9, 0, 2 * Math.PI); ctx.fill(); if (open) grp(fade(t, S(pp[3]) + 0.3, 0.3), () => dot(X(96), y, 9, col)); circle(X(96), y, 9, open ? col : C.line, 2); });
        grp(fade(t, S(pp[3]) + 0.2, 0.4), () => { text(T(pp[1]), X(132), y - 40, col, F.NUM(20), AL('left')); text(T(pp[2]), X(132), y - 18, C.text, F.UI(17), AL('left')); });
        NODES.filter((n) => n[0] === k).forEach((n) => {
          const x = X(NX[n[2]]), idx = n[1] - 1, ph = fade(t, S('33') + 1.0 + 0.05 * idx, 0.3);
          grp(ph, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(x, y, 11, 0, 2 * Math.PI); ctx.fill(); circle(x, y, 11, C.line, 1.5); });
          const pn = pop(t, at(n[4], n[5]));
          popAt(pn, x, y, () => { dot(x, y, 15, col); text(String(n[1]), x, y + 1, C.sky, F.SN(14)); });
          grp(fade(t, at(n[4], n[5]) + 0.1, 0.4), () => (HE ? n[6] : n[3]).forEach((s, li) => text(s, x, y + 36 + 20 * li, C.text, F.UI(17))));
          const ta = S('48') + 0.2 + 0.25 * idx, rp = lin(t, ta, 0.4);
          if (rp > 0 && rp < 1) circle(x, y, 15 + 15 * rp, rgba(col, (0x88 / 255) * (1 - rp)), 2);
        });
      });
    });
    const m = markerPos(t); grp(m.a, () => sat(X(m.x), m.y, 1));
  }

  /* ================================================================== S5 · Follow one image (rows 49-51; mirrored in Hebrew) */
  const ST = [[250, 'A', 'orbit'], [510, 'B', 'satellite'], [770, 'C', 'sensors'], [1030, 'D', 'ground']];
  function scene5(t) {
    const tileX = t < S('50') ? 170 : mixN(170, 1066, lin(t, S('50'), DD('50'))), dx = HE ? -1 : 1;
    grp(fade(t, S('T5') + 0.3, 0.5), () => line(X(250), 280, X(1030), 280, C.line, 2));
    ST.forEach((s, i) => { const x1 = s[0], x2 = Math.min(i < 3 ? ST[i + 1][0] : 1030, tileX); if (x2 > x1 && t >= S('50')) line(X(x1), 280, X(x2), 280, PART[s[1]], 2.5); });
    ST.forEach((s, i) => {
      const ton = t >= S('50') ? S('50') + clamp((s[0] - 40 - 170) / (1066 - 170)) * DD('50') : 1e9;
      const p = pop(t, ton), col = PART[s[1]], x = X(s[0]);
      popAt(p, x, 280, () => {
        if (i === 0) { earth(x, 280, 16); circle(x, 280, 28, C.a, 2); const a = 2 * Math.PI * (t - ton) / 4; dot(x + 28 * Math.cos(a), 280 + 28 * Math.sin(a), 3, C.a); }
        if (i === 1) saticon(x, 280, 1.8, 0, C.e);
        if (i === 2) { tri([x, 268], [x - 18, 308], [x + 18, 308], hx(C.b, '33'), hx(C.b, '88'), 1); saticon(x, 262, 1.2, 0); }
        if (i === 3) { gs(x, 304, C.c, x - 20 * dx, 270); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2; rrect(x + (HE ? -53 : 19), 256, 34, 24, 3); ctx.stroke(); ctx.restore(); line(x + 36 * dx, 280, x + 36 * dx, 288, C.c, 2); line(x + 28 * dx, 288, x + 44 * dx, 288, C.c, 2); }
      });
      grp(fade(t, ton + 0.1, 0.4), () => { text(T(s[1]), x, 212, col, F.NUM(22)); text(T(s[2]), x, 350, C.text, F.LABEL); });
      const pk = pop(t, S('51') + 0.3 * i);
      popAt(pk, x, 180, () => checkMark(x, 180, 1, C.ok));
    });
    [['STAY', C.a, 380], ['SEE', C.b, 770], ['SEND', C.c, 1030]].forEach((w) => { const p = pop(t, at('51', 0.5)); popAt(p, X(w[2]), 420, () => text(T(w[0]), X(w[2]), 420, w[1], F.NUM(34))); });
    if (t >= S('49')) {
      const p = pop(t, S('49')), dock = lin(t, E('50') - 0.6, 0.6), sc = mixN(1, 0.5, eio3(dock)), y = mixN(280, 268, eio3(dock));
      popAt(p, X(tileX), y, () => tile(X(tileX), y, C.star, sc));
      grp(fade(t, S('49') + 0.2, 0.3) * fadeOut(t, S('50'), 0.3), () => text(T('one image'), X(170), 322, C.text, F.SMALL));
    }
  }

  /* ================================================================== F · The digital system, feature by feature (rows f1-f12) */
  const FS = { x: 470, y: 92, w: 680, h: 410 }, IW = 660, IH = 390;     // laptop (English: right of the list); screen 660 x 390 inside a 10 px bezel
  const FEAT = [['Chapters', 'f2'], ['Simulations', 'f3'], ['Videos', 'f4'], ['Glossary', 'f5'], ['Riki', 'f6'], ['Daily review', 'f7'], ['Quizzes & exams', 'f9'], ['And more', 'f10']];
  const LX = (x) => HE ? IW - x : x, LR = (x0, w) => HE ? IW - x0 - w : x0;      // mirror inside the screen
  const RE = 6371, MU = 398600.4418;                 // course constants (plan/conventions.md section 7): mean Earth radius
  const orbitT = (h) => 2 * Math.PI * Math.sqrt(Math.pow(RE + h, 3) / MU) / 60;   // minutes
  const orbitV = (h) => Math.sqrt(MU / (RE + h));                                  // km/s
  function simAlt(t) { return 400 + 1600 * eio3(lin(t, cue('f3', 0), 1.8)); }
  function simTheta(t) {          // the simulated satellite's angle: integrated, one lap at 400 km = 4 s of video
    const t0 = S('f3') - 0.4; let th = -Math.PI / 2;
    for (let s = t0; s < t; s += 1 / 60) { const h = simAlt(s); th += 2 * Math.PI / (4 * orbitT(h) / orbitT(400)) * Math.min(1 / 60, t - s); }
    return th;
  }
  const FORGET = { rev: [0, 3, 7, 14, 30], st: [8.4, 11.2, 19.6, 44.9, 90] };   // reviews when recall falls to about 70 % (illustration)
  function recall(d) { let k = 0; while (k < 4 && d >= FORGET.rev[k + 1]) k++; return Math.exp(-(d - FORGET.rev[k]) / FORGET.st[k]); }
  function lineText(s, x, y, col, font, align) { text(T(s), x, y, col, font, align); }

  function scrHome(t, t0) {
    ctx.fillStyle = C.bg2; ctx.fillRect(0, 0, IW, 48);
    text(T('APOLLO'), LX(26), 25, C.text, F.DISP(32), AL('left')); dot(LX(IW - 32), 24, 13, C.panel3); circle(LX(IW - 32), 24, 13, C.line, 1.5);
    grp(fade(t, t0 + 0.2, 0.3), () => lineText('Introduction to Space Engineering', LX(28), 88, C.text, F.UI(24, 700), AL('left')));
    const cols = [C.a, C.a, C.a, C.a, C.a, C.e, C.e, C.b, C.b, C.b, C.b, C.c, C.c];
    grp(fade(t, t0 + 0.35, 0.3), () => {
      line(LX(60), 168, LX(600), 168, C.line, 2);
      cols.forEach((c, j) => { const x = LX(60 + 45 * j); dot(x, 168, 10, C.sky); if (j < 3) dot(x, 168, 10, c); circle(x, 168, 10, j < 3 ? c : C.line, 2); if (j === 3) { const ph = ((t - t0) % 1.6) / 1.6; circle(x, 168, 12 + 8 * ph, rgba(C.star, 0.6 * (1 - ph)), 2); circle(x, 168, 12, C.star, 2.5); } });
    });
    grp(fade(t, t0 + 0.5, 0.3), () => {
      const bx = LR(28, 260); ctx.save(); rrect(bx, 250, 260, 50, 999); const g = ctx.createLinearGradient(0, 250, 0, 300); g.addColorStop(0, C.starHot); g.addColorStop(0.45, C.star); g.addColorStop(1, C.starDeep); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      lineText('Continue · chapter 1', bx + 130, 276, C.onStar, F.UI(19, 700), 'center');
      const rx = LX(560); circle(rx, 290, 40, C.line, 6); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(rx, 290, 40, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * 0.18 * eo3(lin(t, t0 + 0.6, 0.8))); ctx.stroke(); ctx.restore();
      text('18%', rx, 292, C.text, F.NUM(26));
    });
  }
  function scrArticle(t, t0, d) {
    lineText('CHAPTER 1', LX(30), 28, C.a, F.NUM(18), AL('left'));
    lineText("Why doesn't a satellite fall?", LX(30), 62, C.text, F.UI(26, 700), AL('left'));
    const ws = [372, 388, 350, 380, 316, 376, 360, 232], u = lin(t, t0 + 0.3, d - 0.6);
    ws.forEach((w, i) => { const y = 108 + 28 * i; ctx.save(); rrect(LR(30, w), y, w, 9, 4); ctx.fillStyle = i < u * 8 ? hx(C.ink2, '88') : hx(C.line, 'ff'); ctx.fill(); ctx.restore(); });
    const k = Math.min(7, Math.floor(u * 8)), ku = u * 8 - k;
    if (u > 0 && u < 1) { const w = ws[k] * ku, y = 108 + 28 * k + 14; line(LX(30), y, LX(30) + (HE ? -w : w), y, C.star, 2.5); }
    const bx = LR(440, 196); ctx.save(); rrect(bx, 96, 196, 220, 12); ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    const cx = bx + 98, cy = 214; earth(cx, cy, 34); circle(cx, cy, 70, hx(C.a, '99'), 1.5, [4, 5]);
    const a = -Math.PI / 2 + 2 * Math.PI * (t - t0) / 5, sx = cx + 70 * Math.cos(a), sy = cy + 70 * Math.sin(a);
    arrow(sx, sy, sx - 34 * Math.sin(a), sy + 34 * Math.cos(a), C.b, 3); arrow(sx, sy, sx - 26 * Math.cos(a), sy - 26 * Math.sin(a), C.d, 3); dot(sx, sy, 5, C.star);
  }
  function scrSim(t, t0) {
    const h = simAlt(t), th = simTheta(t), ex = LX(196), ey = 196, er = 100, ro = er * (RE + h) / RE;
    earth(ex, ey, er); circle(ex, ey, ro, C.a, 2);
    const sx = ex + ro * Math.cos(th), sy = ey + ro * Math.sin(th); sat(sx, sy, 1);
    const c0 = LR(390, 240), cx = c0 + (HE ? 240 : 0), al = AL('left');
    lineText('ALTITUDE', cx, 46, C.muted, F.NUM(18), al);
    text(Math.round(h).toLocaleString('en-US') + ' ' + T('km'), cx, 82, C.text, F.NUM(34), al);
    const sl0 = c0 + 8, sl1 = c0 + 232, f = (h - 400) / 1600, kx = HE ? mixN(sl1, sl0, f) : mixN(sl0, sl1, f);
    line(sl0, 122, sl1, 122, C.line, 4); line(HE ? sl1 : sl0, 122, kx, 122, C.a, 4); dot(kx, 122, 10, C.text); circle(kx, 122, 10, C.a, 2);
    lineText('PERIOD', cx, 176, C.muted, F.NUM(18), al);
    text(orbitT(h).toFixed(1) + ' ' + T('min'), cx, 212, C.text, F.NUM(34), al);
    lineText('SPEED', cx, 262, C.muted, F.NUM(18), al);
    const vt = cue('f3', 1), pv = Math.sin(Math.PI * lin(t, vt, 1.2));
    text(orbitV(h).toFixed(2) + ' ' + T('km/s'), cx, 298, mix(C.text, C.star, pv), F.NUM(34), al);
    if (pv > 0) { const w = measure(orbitV(h).toFixed(2) + ' ' + T('km/s'), F.NUM(34)); ctx.save(); rrect(HE ? cx - w - 10 : cx - 10, 276, w + 20, 46, 10); ctx.strokeStyle = rgba(C.star, 0.8 * pv); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  }
  function scrVideo(t, t0, d) {
    ctx.save(); rrect(30, 22, 600, 272, 10); ctx.fillStyle = '#02040b'; ctx.fill(); ctx.clip();
    earth(330, 22 + 272 + 330, 380); circle(330, 22 + 272 + 330, 412, hx(C.muted, '88'), 1.5, [4, 5]);
    const a = -0.5 + 0.12 * (t - t0); saticon(330 + 412 * Math.sin(a), 624 - 412 * Math.cos(a), 1.3, a); sat(330 + 412 * Math.sin(a), 624 - 412 * Math.cos(a), 1);
    ctx.restore();
    ctx.save(); rrect(LR(46, 80), 36, 80, 26, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.restore(); lineText('VIDEO', LR(46, 80) + 40, 50, C.a, F.NUM(16), 'center');
    const pp = lin(t, t0 + 0.3, 0.3);
    if (pp < 1) grp(1 - pp, () => { const s = 1 - 0.12 * Math.sin(Math.PI * pp); ctx.save(); ctx.translate(330, 158); ctx.scale(s, s); dot(0, 0, 36, rgba(C.sky, 0.75)); circle(0, 0, 36, C.text, 2); tri([-10, -15], [16, 0], [-10, 15], C.text); ctx.restore(); });
    const prog = 0.32 + 0.22 * lin(t, t0 + 0.5, d), tt = Math.round(190 * prog), fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    line(30, 318, 630, 318, C.line, 5); line(HE ? 630 : 30, 318, HE ? 630 - 600 * prog : 30 + 600 * prog, 318, C.star, 5); dot(HE ? 630 - 600 * prog : 30 + 600 * prog, 318, 7, C.star);
    lineText('Orbit types', LX(30), 354, C.text, F.UI(22, 700), AL('left'));
    text(fmt(tt) + ' / 3:10', LX(630), 354, C.muted, F.SN(17), AL('right'));
  }
  function scrGlossary(t, t0) {
    ctx.save(); rrect(30, 22, 600, 52, 12); ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    const mx = LX(56); circle(mx, 46, 8, C.muted, 2); line(mx + 6 * (HE ? -1 : 1), 52, mx + 11 * (HE ? -1 : 1), 57, C.muted, 2);
    const q = T('apo'), n = Math.min(q.length, Math.floor(lin(t, t0 + 0.3, 0.6) * q.length + 0.001)), typed = q.slice(0, n);
    text(typed, LX(78), 48, C.text, F.UI(22), AL('left'));
    const cw = measure(typed || 'a', F.UI(22)) * (typed ? 1 : 0); if (((t - t0) % 1) < 0.55) line(LX(80) + (HE ? -cw : cw), 36, LX(80) + (HE ? -cw : cw), 60, C.text, 1.5);
    const pc = pop(t, t0 + 1.0, 0.4);
    popAt(pc, IW / 2, 200, () => {
      ctx.save(); rrect(30, 94, 600, 226, 14); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      lineText('Apogee', LX(54), 130, C.text, F.UI(30, 700), AL('left'));
      lineText('The point of the orbit farthest from Earth.', LX(54), 170, C.ink2, F.UI(20), AL('left'));
      const cx = IW / 2, cy = 254, rx = 120, ry = 46, c = Math.sqrt(rx * rx - ry * ry);
      ctx.save(); ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      earth(cx - c, cy, 12); dot(cx + rx, cy, 6, C.star); dot(cx - rx, cy, 4, C.muted);
      lineText('Apogee', cx + rx + 12, cy, C.star, F.SMALL, 'left'); lineText('Perigee', cx - rx - 12, cy, C.muted, F.SMALL, 'right');
    });
    grp(fade(t, t0 + 1.4, 0.4), () => ['perigee', 'inclination', 'eccentricity'].forEach((s, i) => { const x = LX(110 + 200 * i); chip(T(s), x, 350, C.muted); }));
  }
  function bubble(x, y, w, h, fill, stroke, tailLeft) {
    ctx.save(); rrect(x, y, w, h, 16); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.beginPath(); const tx = tailLeft ? x + 18 : x + w - 18; ctx.moveTo(tx - 8, y + h - 2); ctx.lineTo(tx + (tailLeft ? -10 : 10), y + h + 10); ctx.lineTo(tx + 8, y + h - 2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function scrRiki(t, t0) {
    const ax = LX(42); const g = ctx.createRadialGradient(ax - 6, 26, 2, ax, 34, 20); g.addColorStop(0, C.starHot); g.addColorStop(1, C.starDeep);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ax, 34, 20, 0, 2 * Math.PI); ctx.fill(); text(T('R'), ax, 35, C.onStar, F.UI(20, 700));
    lineText('Riki', LX(74), 26, C.text, F.UI(20, 700), AL('left')); lineText('study assistant', LX(74), 48, C.muted, F.SMALL, AL('left'));
    line(0, 74, IW, 74, C.line, 1);
    const pu = pop(t, t0 + 0.3), q = T('What is inclination?'), qw = measure(q, F.UI(20)) + 36;
    popAt(pu, LX(IW - 30 - qw / 2), 112, () => { const bx = LR(IW - 30 - qw, qw); bubble(bx, 92, qw, 44, hx(C.a, '2e'), hx(C.a, '88'), HE); text(q, bx + qw / 2, 114, C.text, F.UI(20)); });
    const typing = window01(t, t0 + 0.8, t0 + 1.7, 0.2, 0.2);
    if (typing > 0) grp(typing, () => { const bx = LR(30, 90); bubble(bx, 160, 90, 40, C.panel3, null, !HE); for (let i = 0; i < 3; i++) dot(bx + 27 + 18 * i, 180 - 5 * Math.max(0, Math.sin(2 * Math.PI * (t - t0) * 1.5 - i * 0.8)), 4.5, C.ink2); });
    const pr = pop(t, t0 + 1.7, 0.4);
    popAt(pr, LX(250), 250, () => {
      const bx = LR(30, 470); bubble(bx, 160, 470, 196, C.panel3, null, !HE);
      lineText('The angle between the orbit and the equator.', bx + (HE ? 450 : 20), 188, C.text, F.UI(19), AL('left'));
      const cx = bx + 235, cy = 280, d = lin(t, t0 + 2.0, 0.8);
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(cx, cy, 130, 26, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      earth(cx, cy, 16);
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, 130, 26, -0.42 * eo3(d), 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      if (d > 0.5) grp((d - 0.5) * 2, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 92, -0.4, 0); ctx.stroke(); ctx.restore(); text('i', cx + 104, cy - 18, C.star, F.UI(22, 700)); lineText('equator', cx + 140, cy + 14, C.muted, F.SMALL, 'left'); });
    });
  }
  function scrReview(t, t0, d) {        // forgetting curves (graph: not mirrored)
    const x0 = 70, x1 = 610, y0 = 316, y1 = 98, dx = (dd) => x0 + (x1 - x0) * dd / 32, dy = (r) => y0 - (y0 - y1) * r;
    line(x0, y0, x1, y0, C.line, 2); line(x0, y0, x0, y1 - 10, C.line, 2);
    lineText('memory', x0 - 8, y1 - 26, C.muted, F.SMALL, HE ? 'right' : 'left');
    lineText('days', x1, y0 + 42, C.muted, F.SMALL, 'right');
    FORGET.rev.forEach((dd) => { line(dx(dd), y0, dx(dd), y0 + 6, C.line, 2); text(String(dd), dx(dd), y0 + 20, C.ink2, F.SN(15)); });
    const span = Math.min(4.2, d * 0.85), dmax = 32 * eio3(lin(t, t0 + 0.3, span));
    ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath();
    for (let dd = 0; dd <= dmax; dd += 0.25) { const p = [dx(dd), dy(Math.exp(-dd / FORGET.st[0]))]; if (dd === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
    let k = 0; ctx.moveTo(dx(0), dy(1));
    for (let dd = 0.25; dd <= dmax; dd += 0.25) {
      if (k < 4 && dd >= FORGET.rev[k + 1]) { const r = FORGET.rev[k + 1]; ctx.lineTo(dx(r), dy(Math.exp(-(r - FORGET.rev[k]) / FORGET.st[k]))); ctx.lineTo(dx(r), dy(1)); k++; }
      ctx.lineTo(dx(dd), dy(recall(dd)));
    }
    ctx.stroke(); ctx.restore();
    FORGET.rev.forEach((dd) => { if (dd <= dmax) { const p = pop(t, t0 + 0.3 + span * dd / 32, 0.3); popAt(p, dx(dd), dy(1), () => { dot(dx(dd), dy(1), 6, C.star); circle(dx(dd), dy(1), 10, rgba(C.star, 0.5), 2); }); } });
    grp(clamp((dmax - 12) / 3), () => lineText('no review', dx(12.4), dy(Math.exp(-12 / FORGET.st[0])) - 18, C.muted, F.SMALL, 'left'));
    grp(clamp((dmax - 23) / 3), () => lineText('with reviews', dx(22), dy(recall(22)) + 30, C.star, F.SMALL, 'center'));
    grp(0.8, () => lineText('illustration', x1, y0 + 62, C.muted, F.UI(13), 'right'));
    const pc = pop(t, at('f7', 0.3)); popAt(pc, LX(520), 30, () => chip(T('5 min a day'), LX(520), 30, C.star));
    const ps = pop(t, cue('f8', 0)); popAt(ps, LX(250), 30, () => chip(T('spaced repetition'), LX(250), 30, C.a));
    grp(fade(t, cue('f8', 0) + 0.3, 0.4), () => lineText('based on memory research', LX(250), 62, C.ink2, F.UI(14), 'center'));
  }
  function scrProgress(t, t0) {
    lineText('PROGRESS', LX(30), 30, C.muted, F.NUM(20), AL('left'));
    const vals = [1, 0.65, 0.3, 0], keys = ['A', 'B', 'C', 'D'];
    keys.forEach((k, i) => {
      const y = 82 + 58 * i, col = PART[k], f = vals[i] * eo3(lin(t, t0 + 0.2 + 0.12 * i, 0.8)), x0 = LX(44);
      dot(x0, y, 15, hx(col, '33')); circle(x0, y, 15, col, 2); text(T(k), x0, y + 1, col, F.NUM(18));
      ctx.save(); rrect(LR(76, 270), y - 7, 270, 14, 7); ctx.fillStyle = C.line; ctx.fill(); if (f > 0) { rrect(LR(76, 270 * f) + (HE ? 270 - 270 * f : 0) - (HE ? 270 - 270 * f : 0), y - 7, 270 * f, 14, 7); ctx.fillStyle = col; ctx.fill(); } ctx.restore();
      text(Math.round(100 * f) + '%', LX(364), y + 1, C.text, F.SN(18), AL('left'));
    });
    const pq = pop(t, cue('f9', 0) + 0.2); popAt(pq, LX(170), 330, () => { const s = T('Quiz · topic 3'), w = measure(s, F.LABEL) + 60, bx = LX(170) - w / 2; ctx.save(); rrect(bx, 310, w, 40, 999); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.restore(); checkMark(HE ? bx + w - 24 : bx + 24, 330, 0.9, C.ok); text(s, bx + w / 2 + (HE ? -14 : 14), 331, C.text, F.LABEL); });
    const pe = pop(t, cue('f9', 1) + 0.1, 0.45);
    popAt(pe, LR(440, 196) + 98, 190, () => {
      const bx = LR(440, 196); ctx.save(); rrect(bx, 70, 196, 240, 14); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      lineText('Part A exam', bx + 98, 104, C.text, F.UI(20, 700), 'center');
      text(String(Math.round(88 * eo3(lin(t, cue('f9', 1) + 0.3, 0.8)))), bx + 98, 184, C.star, F.NUM(84));
      checkMark(bx + 98 + (HE ? 34 : -34), 266, 0.9, C.ok); lineText('passed', bx + 98 + (HE ? -6 : 6), 267, C.ok, F.LABEL, HE ? 'right' : 'left');
    });
  }
  const MAPN = [5, 2, 4, 2];
  function scrMap(t, t0) {
    lineText('COURSE MAP', LX(30), 28, C.muted, F.NUM(18), AL('left'));
    let n = 0;
    ['A', 'B', 'C', 'D'].forEach((k, r) => {
      const y = 78 + 62 * r, col = PART[k];
      const pr = pop(t, cue('f10', 1) + 0.08 * r);
      popAt(pr, LX(200), y, () => {
        text(T(k), LX(34), y + 1, col, F.NUM(20));
        line(LX(80), y, LX(80 + 76 * (MAPN[r] - 1)), y, hx(col, '88'), 2);
        for (let j = 0; j < MAPN[r]; j++) {
          const x = LX(80 + 76 * j), i = n + j, done = i < 6, cur = i === 6;
          dot(x, y, 13, C.sky); if (done) dot(x, y, 13, col); circle(x, y, 13, done ? col : cur ? C.star : C.line, cur ? 3 : 2);
          text(String(i + 1), x, y + 1, done ? C.sky : C.ink2, F.SN(12));
          if (done) { const pk = pop(t, cue('f10', 2) + 0.06 * i); popAt(pk, x + 13, y - 13, () => { dot(x + 13, y - 13, 8, C.ok); checkMark(x + 13, y - 13, 0.45, C.sky); }); }
          if (cur) { const ph = ((t - t0) % 1.6) / 1.6; circle(x, y, 15 + 8 * ph, rgba(C.star, 0.6 * (1 - ph)), 2); }
        }
      });
      n += MAPN[r];
    });
    grp(fade(t, cue('f10', 2), 0.4), () => {
      ctx.save(); rrect(LR(80, 420), 334, 420, 14, 7); ctx.fillStyle = C.line; ctx.fill(); const f = (6 / 13) * eo3(lin(t, cue('f10', 2) + 0.2, 0.8)); rrect(HE ? IW - 80 - 420 * f : 80, 334, 420 * f, 14, 7); ctx.fillStyle = C.star; ctx.fill(); ctx.restore();
      text('6 / 13', LX(520), 342, C.text, F.NUM(22), AL('left'));
    });
  }
  function featureList(t) {
    const seq = [['f2', 0], ['f3', 1], ['f4', 2], ['f5', 3], ['f6', 4], ['f7', 5], ['f9', 6], ['f10', 7]];
    let py = 140;
    seq.forEach((s, i) => { if (i === 0) return; py = mixN(py, 140 + 52 * s[1], eio3(lin(t, S(s[0]), 0.35))); });
    const active = Math.round((py - 140) / 52), pa = fade(t, S('f2'), 0.3) * fadeOut(t, S('f11'), 0.4);
    if (pa > 0) grp(pa, () => { ctx.save(); rrect(RX(56, 380), py - 22, 380, 44, 999); ctx.fillStyle = hx(C.star, '24'); ctx.fill(); ctx.strokeStyle = rgba(C.star, 0.7); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); });
    FEAT.forEach((f, i) => {
      const y = 140 + 52 * i, p = fade(t, S('f1') + 0.4 + 0.08 * i, 0.3), on = pa > 0.5 && i === active;
      grp(p, () => {
        dot(X(84), y, 16, C.panel); circle(X(84), y, 16, on ? C.star : C.line, 2); glyph(i, X(84), y, on ? C.star : C.ink2, 0.9);
        text(T(f[0]), X(114), y + 1, on ? C.text : C.ink2, F.UI(22, on ? 700 : 600), AL('left'));
        if ((i === 2 || i === 4)) { const pb = pop(t, S('f11') + 0.5 + 0.15 * (i === 4 ? 1 : 0)); popAt(pb, X(330), y, () => { const s = T('in progress'), w = measure(s, F.UI(14, 700)) + 18; ctx.save(); rrect(X(330) - w / 2, y - 12, w, 24, 999); ctx.fillStyle = hx(C.b, '33'); ctx.fill(); ctx.strokeStyle = C.b; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); text(s, X(330), y + 1, C.b, F.UI(14, 700)); }); }
      });
    });
  }
  function sceneF(t) {
    const out = eio3(lin(t, S('f12'), 0.7));
    grp(1 - out, () => {
      featureList(t);
      const lx = RX(FS.x, FS.w), lp = pop(t, S('f1') + 0.1, 0.5);
      popAt(lp, lx + FS.w / 2, FS.y + FS.h / 2, () => {
        laptop(lx, FS.y, FS.w, FS.h);
        ctx.save(); const sx = lx + 10, sy = FS.y + 10; rrect(sx, sy, IW, IH, 6); ctx.clip(); ctx.translate(sx, sy);
        const scr = [[scrHome, 'f1', 'f2'], [scrArticle, 'f2', 'f3'], [scrSim, 'f3', 'f4'], [scrVideo, 'f4', 'f5'], [scrGlossary, 'f5', 'f6'], [scrRiki, 'f6', 'f7'], [scrReview, 'f7', 'f9'], [scrProgress, 'f9', 'f10'], [scrMap, 'f10', 'f12']];
        scr.forEach((s) => { const a = S(s[1]), b = S(s[2]); if (t < a - 0.01 || t > b + 0.3) return; grp(window01(t, a, b + 0.3, 0.3, 0.3), () => s[0](t, a, b - a)); });
        ctx.restore();
        const pv = pop(t, S('f11') + 0.2); popAt(pv, lx + FS.w / 2, FS.y - 4, () => chip(T('first version'), lx + FS.w / 2, FS.y - 4, C.star));
      });
      // f8: a streak toast under the laptop; f10: the phone slides in
      const pst = pop(t, cue('f8', 1), 0.45), tw = 344, th = 64, tx0 = lx + FS.w / 2 - tw / 2, ty0 = 538;
      if (t < S('f9') + 0.4) grp(fadeOut(t, S('f9'), 0.4), () => popAt(pst, tx0 + tw / 2, ty0 + th / 2, () => {
        const P = (x) => HE ? tx0 + tw - x : tx0 + x, cy = ty0 + th / 2;
        card(tx0, ty0, tw, th, C.flare);
        flame(P(36), cy + 16, 0.9); text('12', P(80), cy + 2, C.text, F.NUM(40));
        lineText('day streak', P(110), cy + 1, C.ink2, F.UI(17), AL('left'));
        for (let i = 0; i < 7; i++) { const x = P(226 + 16 * i); if (i < 6) dot(x, cy, 6, C.flare); else { dot(x, cy, 6, C.sky); circle(x, cy, 6, C.star, 2); } }
      }));
      const sl = eio3(lin(t, cue('f10', 3), 0.7));
      if (sl > 0) {
        const px = mixN(X(1320), X(1150), sl), pw = 124, bx = px - pw / 2;
        phone(bx, 246, pw, 240);
        ctx.save(); rrect(bx + 7, 253, pw - 14, 226, 12); ctx.clip();
        text(T('APOLLO'), bx + pw / 2, 280, C.text, F.DISP(22));
        let n = 0; for (let r = 0; r < 4; r++) { const y = 316 + 30 * r; for (let j = 0; j < MAPN[r]; j++) { const x = bx + 20 + 16 * (HE ? MAPN[r] - 1 - j : j) + (HE ? 84 - 16 * (MAPN[r] - 1) : 0); dot(x, y, 5, n < 6 ? PART['ABCD'[r]] : C.line); n++; } }
        flame(bx + pw / 2 - 12, 460, 0.55); text('12', bx + pw / 2 + 10, 450, C.text, F.NUM(18));
        ctx.restore();
      }
    });
    // f12: everything orbits the classroom
    if (out > 0) grp(out, () => {
      const cx = 640, cy = 300, rx = 330, ry = 104, tilt = -6 * D2R;
      const items = FEAT.map((f, i) => { const ph = (HE ? -1 : 1) * 2 * Math.PI * ((t - S('f12')) / 16) + i * 2 * Math.PI / 8; return { i: i, p: orbitPos(cx, cy, rx, ry, tilt, ph), back: Math.sin(ph) < 0 }; });
      ctx.save(); ctx.strokeStyle = hx(C.a, '88'); ctx.lineWidth = 1.5; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      const icon = (it) => { const p = pop(t, S('f12') + 0.5 + 0.1 * it.i); popAt(p, it.p[0], it.p[1], () => { dot(it.p[0], it.p[1], 22, C.panel); circle(it.p[0], it.p[1], 22, C.star, 2); glyph(it.i, it.p[0], it.p[1], C.text, 1.1); }); };
      items.filter((it) => it.back).forEach(icon);
      const pc = pop(t, S('f12') + 0.3, 0.5); popAt(pc, cx, cy, () => classroom(cx, cy, 70));
      items.filter((it) => !it.back).forEach(icon);
      grp(fade(t, S('f12') + 0.8, 0.4), () => text(T('the classroom'), cx, cy + ry + 46, C.star, F.LABEL));
    });
  }

  /* ================================================================== E · The end card (rows e2-e3) */
  function sceneE(t) {
    const t0 = S('e2'), th = mixN(-10, 6, lin(t, t0, DUR - t0));
    vLimbBase(t);
    satOnLimb(th, 1);
    const pk = pop(t, t0 + 0.5); popAt(pk, 640, 150, () => kicker(T('CHAPTER 1'), 640, 150));
    const pt = pop(t, t0 + 0.65, 0.5); popAt(pt, 640, 222, () => text(T('Orbital mechanics'), 640, 222, C.text, F.DISP(84)));
    grp(fade(t, at('e2', 0.3), 0.4) * fadeOut(t, at('e3', 0.4), 0.4), () => text(T("Why doesn't a satellite fall?"), 640, 300, C.ink2, F.UI(30)));
    const pa = pop(t, S('e3')); popAt(pa, 640, 70, () => text(T('APOLLO'), 640, 70, C.star, F.DISP(52)));
    const pb = pop(t, at('e3', 0.5));
    popAt(pb, 640, 300, () => {
      const g = ctx.createLinearGradient(0, 272, 0, 328); g.addColorStop(0, C.starHot); g.addColorStop(0.45, C.star); g.addColorStop(1, C.starDeep);
      ctx.save(); ctx.shadowColor = 'rgba(244,199,103,.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rrect(530, 272, 220, 56, 999); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      text(T('START'), 640, 301, C.onStar, F.UI(24, 700));
    });
  }

  /* ------------------------------------------------------------------ frame */
  function draw(t, opts) {
    opts = opts || {};
    ctx.setTransform(K, 0, 0, K, 0, 0); ctx.globalAlpha = 1;
    bg(); stars(t);
    if (t < S('P0') + 0.5) grp(fadeOut(t, S('P0'), 0.45), () => sceneM(t));
    if (t >= S('P0') + 0.3 && t < S('Q0') + 0.5) grp(fade(t, S('P0') + 0.3, 0.45) * fadeOut(t, S('Q0'), 0.45), () => sceneP(t));
    if (t >= S('Q0') + 0.3 && t < E('9') + 0.8) grp(fade(t, S('Q0') + 0.3, 0.6) * fadeOut(t, S('T2'), 0.8), () => scene1(t));
    if (t >= S('T2') && t < S('T3') + 0.8) grp(fade(t, S('T2'), 0.8) * fadeOut(t, S('T3'), 0.8), () => scene2(t));
    if (t >= S('T3') && t < S('T4') + 0.6) grp(fade(t, S('T3'), 0.8), () => scene3(t));
    if (t >= S('T4') && t < S('T5') + 0.6) grp(fadeOut(t, S('T5'), 0.5), () => scene4(t));
    badges(t);
    if (t >= S('T5') && t < S('F0') + 0.5) grp(fadeOut(t, S('F0'), 0.45), () => scene5(t));
    if (t >= S('F0') + 0.3 && t < S('e2') + 0.5) grp(fade(t, S('F0') + 0.3, 0.45) * fadeOut(t, S('e2'), 0.45), () => sceneF(t));
    if (t >= S('e2') + 0.3) grp(fade(t, S('e2') + 0.3, 0.6), () => sceneE(t));
    tagLayer(t);
    if (opts.captions !== false) captions(t);
    const veil = Math.max(1 - lin(t, 0, 0.8), lin(t, DUR - 0.8, 0.8));
    if (veil > 0) { ctx.globalAlpha = veil; ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }

  function init(tl, scale, canvas) {
    TL = tl; R = {}; tl.rows.forEach((r) => { R[r.id] = r; }); DUR = tl.duration; FPS = tl.fps || 30; K = scale || 1; HE = tl.lang === 'he';
    cvs = canvas || document.getElementById('cv') || document.createElement('canvas');
    cvs.width = Math.round(W * K); cvs.height = Math.round(H * K); ctx = cvs.getContext('2d');
    W0 = 360 / DD('10');
    let rnd = prng(1969); STARS = [];
    for (let i = 0; i < 160; i++) { const u = rnd(); STARS.push({ x: rnd() * W, y: rnd() * 600, r: 0.6 + rnd() * 1.0, a: 0.25 + rnd() * 0.6, c: u < 0.8 ? '#ffffff' : u < 0.9 ? C.ice : C.starHot, T: 2 + rnd() * 3, ph: rnd() * 2 * Math.PI }); }
    rnd = prng(72); CITY_G = [];
    const cl = [240, 690, 1080];
    for (let i = 0; i < 70; i++) { const cx = cl[i % 3] + (rnd() + rnd() + rnd() - 1.5) * 120, gy = groundY(clamp(cx, 0, 1280)); CITY_G.push({ x: cx, y: gy + 6 + Math.pow(rnd(), 1.4) * Math.max(4, 590 - gy - 6), r: 1 + rnd() * 0.6, a: 0.2 + rnd() * 0.25 }); }
    rnd = prng(458); CITY_L = [];
    const lc = [[230, 520], [520, 480], [700, 560], [930, 500], [1130, 545]];
    while (CITY_L.length < 90) {
      const c = lc[CITY_L.length % lc.length], x = c[0] + (rnd() + rnd() - 1) * 110, y = c[1] + (rnd() + rnd() - 1) * 40;
      const r0 = Math.hypot(x - 640, y - 1750); if (y < 458 || y > 590 || r0 > 1296) continue;
      CITY_L.push({ x: x, y: y, r: 1 + rnd() * 0.6, a: 0.2 + rnd() * 0.25, ang: Math.atan2(x - 640, 1750 - y) / D2R });
    }
    rnd = prng(15000); DOTS = [];
    const kOf = (ratio) => Math.pow(RAT.st / ratio, 1.5);
    for (let i = 0; i < 262; i++) { const ratio = rnd() < 0.6 ? (161 + rnd() * 4) / 150 : (154.5 + rnd() * 42.5) / 150; DOTS.push({ ratio: ratio, phi: rnd() * 360, k: kOf(ratio) }); }
    const lowFirst = DOTS.slice(0, 40), lowRest = DOTS.slice(40);
    const far = [];
    for (let i = 0; i < 14; i++) far.push({ ratio: RAT.nav, phi: rnd() * 360, k: kOf(RAT.nav) });
    for (let i = 0; i < 24; i++) far.push({ ratio: RAT.geo, phi: rnd() * 360, k: kOf(RAT.geo) });
    const rest = lowRest.concat(far); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const x = rest[i]; rest[i] = rest[j]; rest[j] = x; }
    DOTS = lowFirst.concat(rest);
    DOTS.forEach((d, i) => { d.t0 = i < 40 ? S('11') + i * (DD('11') - 0.3) / 40 : S('12') + (i - 40) / 260 * 0.6 * DD('12'); });
    TAGS.length = 0;
    TAGS.push([S('Q0'), S('4'), ['illustration', 'speed exaggerated'], [0, S('2')]]);
    TAGS.push([S('4'), S('9') + 0.3, ['altitude to scale', 'station enlarged · speed exaggerated']]);
    TAGS.push([S('10'), S('12'), ['altitude to scale', 'speed exaggerated']]);
    TAGS.push([S('12'), S('13'), ['1 dot ≈ 50 satellites', 'positions illustrative']]);
    TAGS.push([S('13'), S('T3') + 0.4, ['distances to scale', 'satellites enlarged']]);
    TAGS.push([S('25'), S('28'), ['speed exaggerated', 'station enlarged']]);
    TAGS.push([S('28'), S('T4') + 0.4, ['not to scale']]);
    return { w: cvs.width, h: cvs.height, frames: Math.round(DUR * FPS), duration: DUR, lang: tl.lang };
  }
  function frame(i, type, q) { draw(i / FPS); return cvs.toDataURL(type || 'image/png', q); }
  global.OPENING = { init: init, draw: draw, frame: frame, rows: () => R };
})(typeof window !== 'undefined' ? window : globalThis);
