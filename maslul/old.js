/* The colours of the campus for a browser that does not know color-mix(): an iPhone that stops at iOS 15, and the last Chrome and Edge of
   Windows 7 and 8. A declaration that has it counts as empty there, so the shade between a photograph and the words over it is missing, and the
   words cannot be read. index.html loads this file for such a browser only, after the style sheets and before the first paint. Every colour that
   is mixed gets its number here, and gets it again when the colours of the campus change. */
(function () {
  var R = document.documentElement, all = [], read = [], probe = document.head.appendChild(document.createElement('i')), memo = {};

  function cut(text, by) {                                                    /* at every `by` that stands outside of brackets */
    var out = [], from = 0, deep = 0, i, c;
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (c === '(') deep++; else if (c === ')') deep--; else if (c === by && !deep) { out.push(text.slice(from, i).trim()); from = i + 1; }
    }
    return out.concat(text.slice(from).trim());
  }

  /* the declarations that mix a colour: { css: the rule, own: what the rule says of its own variables, n: name, v: value, how: important or not } */
  function sheet(rules) {
    [].forEach.call(rules, function (r) {
      if (r.cssRules) sheet(r.cssRules);                                      /* @media */
      if (!r.style || r.style.cssText.indexOf('color-mix(') < 0) return;
      var list = cut(r.style.cssText, ';'), own = list.filter(function (d) { return /^--/.test(d); }).join(';') + ';';
      list.forEach(function (d) {
        var at = d.indexOf(':'), v = d.slice(at + 1).trim(), bare = v.replace(/\s*!important$/, '');
        if (v.indexOf('color-mix(') >= 0) all.push({ css: r.style, own: own, n: d.slice(0, at).trim(), v: bare, how: bare === v ? '' : 'important' });
      });
    });
  }

  /* a colour as [red, green, blue, how opaque], as the browser itself reads it. null: a variable that is only known where the rule is used */
  function color(text, own) {
    var key = (/var\(--[a-z]\)/.test(text) ? own : '') + text, n;             /* the names of one letter are those that a rule gives to itself */
    if (key in memo) return memo[key];
    probe.style.cssText = own + 'color:' + text.replace(/^var\((--[\w-]+)\)$/, 'var($1,rgba(1,2,3,0))');
    n = (getComputedStyle(probe).color.match(/[\d.]+/g) || []).map(Number);
    return (memo[key] = n.length < 3 || (n[0] === 1 && n[1] === 2 && n[2] === 3 && n[3] === 0) ? null : [n[0], n[1], n[2], n.length > 3 ? n[3] : 1]);
  }
  function part(text) {                                                       /* 24%, var(--glass-a), calc(var(--glass-a) + 18%) */
    var css = getComputedStyle(R), sum = 0;
    text.replace(/var\((--[\w-]+)\)/g, function (m, n) { return css.getPropertyValue(n); }).replace(/([-+]?)\s*([\d.]+)%/g, function (m, sign, n) { sum += (sign === '-' ? -1 : 1) * n; });
    return Math.min(1, Math.max(0, sum / 100));
  }
  function say(c) { return 'rgba(' + [0, 1, 2].map(function (i) { return Math.round(c[i]); }).join(',') + ',' + +c[3].toFixed(4) + ')'; }

  function worked(d) {
    var v = d.v, from = 0, i, j, deep, p, first, k, a, b, o;
    while ((i = v.indexOf('color-mix(', from)) >= 0) {
      for (j = i + 9, deep = 0; j < v.length; j++) { if (v[j] === '(') deep++; else if (v[j] === ')' && !--deep) break; }
      p = cut(v.slice(i + 10, j), ','); first = cut(p[1], ' '); k = part(first[1]); a = color(first[0], d.own); b = p[2] === 'transparent' ? [0, 0, 0, 0] : color(p[2], d.own);
      if (a && b) {
        o = a[3] * k + b[3] * (1 - k);
        a = say(o ? [0, 1, 2].map(function (c) { return (a[c] * a[3] * k + b[c] * b[3] * (1 - k)) / o; }).concat(o) : b);
        v = v.slice(0, i) + a + v.slice(j + 1); from = i + a.length;
      } else if (b && d.n === 'background' && !i && j === v.length - 1) {      /* the colour of a track of the schedule (--k), under a layer of the ground: the same mix */
        b = say([b[0], b[1], b[2], b[3] * (1 - k)]); return 'linear-gradient(' + b + ',' + b + '),' + first[0];
      } else from = j;
    }
    return v;
  }

  /* the ground first, then the variables that are made from it, then what uses them */
  function paint() {
    memo = {};
    [/^--bg$/, /^--(?!bg$)/, /^[^-]/].forEach(function (name) {
      all.filter(function (d) { return name.test(d.n); }).map(function (d) { return [d, worked(d)]; }).forEach(function (x) { x[0].css.setProperty(x[0].n, x[1], x[0].how); });
      memo = {};
    });
  }
  function start() {
    [].forEach.call(document.styleSheets, function (s) { if (read.indexOf(s) < 0) { read.push(s); sheet(s.cssRules); } });
    paint();
  }
  start();
  /* that Chrome does not know scrollbar-color either: its scroll bar would be a grey strip along the page */
  if (window.chrome) document.head.appendChild(document.createElement('style')).textContent = '::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:5px;background:rgba(255,255,255,.3) padding-box}';
  new MutationObserver(paint).observe(R, { attributes: true, attributeFilter: ['data-look', 'data-sky'] });
  document.addEventListener('load', function (e) { if (e.target.rel === 'stylesheet') start(); }, true);      /* the sheets of the in-person system and of the management come when they are opened */
})();
