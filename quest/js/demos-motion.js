/* Moving pictures for the kinds of motion graphics. Parts and rules: demos.js. */
(function (root) {
  'use strict';
  var Demos = root.QuestDemos, K = Demos.kit;
  var fr = K.fr, T = K.T, show = K.show, part = K.part, text = K.text, svg = K.svg, rect = K.rect, sprite = K.sprite, tap = K.tap, tapAt = K.tapAt;
  var OUT = K.OUT, IO = K.IO, INK = K.INK, GOLD = K.GOLD, RED = K.RED, GREEN = K.GREEN, BLUE = K.BLUE, GREY = K.GREY, PALE = K.PALE;
  var SLATE = '#4A6578';
  function op(o, t) { return Object.assign({ opacity: o }, t); }
  function each(n, f) { return Array.from({ length: n }, function (_, i) { return f(i); }); }
  // A line that is drawn on: hidden at offset 1.02, whole at 0. The long gap hides the round cap at the start.
  function stroke(a, d, color, w) { return '<path data-a="' + a + '" d="' + d + '" pathLength="1" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.02"/>'; }
  function drawn(p, q, ease) { return fr([0, { strokeDashoffset: 1.02 }], [p, { strokeDashoffset: 1.02 }, ease], [q, { strokeDashoffset: 0 }]); }
  // Appears with a small overshoot.
  function pop(p, d) { d = d || .06; return fr([0, op(0, T(0, 0, .3))], [p, op(0, T(0, 0, .3)), OUT], [p + d * .6, op(1, T(0, 0, 1.12)), 'ease-in-out'], [p + d, op(1, T(0, 0, 1))]); }
  function wave(x, y, n) { return 'M' + x + ' ' + y + ' q12 -13 24 0' + each(n - 1, function () { return ' t24 0'; }).join(''); }

  /* ---------- whiteboard: the strokes, and a pen that follows them ---------- */
  function ring(x, y, r) { return each(25, function (i) { var a = -Math.PI / 2 + i * Math.PI / 12; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }); }
  function ripple(x, y, n) { return each(n * 6 + 1, function (i) { return [x + i * 5, y - Math.sin(i / 6 * Math.PI) * 6]; }); }
  function road() { return each(17, function (i) { var u = i / 16; return [156 + u * 126, 176 - Math.sin(u * Math.PI) * 44]; }); }
  var LINES = [
    [INK, 5, [[52, 184], [52, 128], [94, 88], [136, 128], [136, 184], [52, 184]]],
    [INK, 5, [[82, 184], [82, 146], [106, 146], [106, 184]]],
    ['#D9452F', 6, road()],
    ['#D9452F', 6, [[259, 171], [282, 176], [279, 152]]],
    ['#D9952A', 5, ring(376, 92, 27)],
    ['#2E8FB0', 5, ripple(312, 150, 4)],
    ['#2E8FB0', 5, ripple(326, 174, 4)]
  ];
  var WORDS = { x: 112, y: 208, w: 262, h: 58 };
  var PLAN = (function () {   // when each stroke starts and ends, and where the pen is meanwhile
    function len(p) { var s = 0; for (var i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
    var L = LINES.map(function (l) { return len(l[2]); }), sum = L.reduce(function (a, b) { return a + b; }), hop = .02, t = .05, k = (.6 - hop * L.length) / sum;
    var pen = [[0, T(540, 330)], [.01, T(540, 330), IO]], times = LINES.map(function (l, i) {
      var a = t, done = 0, p = l[2];
      p.forEach(function (q, j) { if (j) done += Math.hypot(q[0] - p[j - 1][0], q[1] - p[j - 1][1]); pen.push([a + done * k, T(q[0], q[1])]); });
      t = a + L[i] * k; var r = [a, t]; t += hop; return r;
    });
    var w0 = t, w1 = .84;
    each(19, function (i) { pen.push([w0 + (w1 - w0) * i / 18, T(WORDS.x + WORDS.w * i / 18, WORDS.y + (i % 2 ? 14 : 46))]); });
    pen[pen.length - 1][2] = IO; pen.push([.92, T(540, 330)]);
    return { times: times, words: [w0, w1], pen: pen };
  })();
  var HAND = '<g transform="rotate(47)"><path d="M0 0 16 -6V6Z" fill="' + INK + '"/>' +
    '<rect x="15" y="-10" width="92" height="20" rx="5" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/>' +
    '<rect x="96" y="-28" width="190" height="60" rx="8" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/>' +
    '<rect x="52" y="-22" width="58" height="50" rx="21" fill="#FFD9B5" stroke="' + INK + '" stroke-width="4"/>' +
    '<path d="M50 -4q-14 -2 -12 -13t16 -9l26 4M56 8h20M58 18h18" fill="#FFD9B5" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>';

  /* ---------- explainer: three scenes on one strip ---------- */
  function scene(i, bg, title, inner) { return part('', i * 480, 0, 480, 300, 'background:' + bg, part('', 24, 18, 44, 44, 'border-radius:50%;background:' + INK, text(0, 5, 24, i + 1, 'right:0;text-align:center;color:#fff')) + text(82, 17, 31, title) + inner); }
  function month() {
    return part('', 206, 78, 238, 168, 'background:#fff;border:4px solid ' + INK, part('', 0, 0, 230, 28, 'background:' + RED) + each(21, function (i) {
      var x = 12 + i % 7 * 30, y = 40 + Math.floor(i / 7) * 40; return part('', x, y, 24, 30, 'background:' + PALE) + (i === 13 ? part('day', x, y, 24, 30, 'background:' + GOLD + ';box-shadow:0 0 0 3px ' + INK) : '');
    }).join(''));
  }
  function rooms() {
    return each(3, function (i) { return part('', 190 + i * 90, 96, 80, 132, 'background:#fff;border:4px solid ' + INK, svg('', '<g transform="translate(8 14)"><path d="M0 28 28 4l28 24v32H0z" fill="' + [BLUE, GREEN, GOLD][i] + '"/>' + rect(21, 36, 14, 24, '#fff') + '</g>') + part('', 10, 88, 52, 10, 'background:' + INK) + part('', 10, 106, 34, 8, 'background:' + GREY)); }).join('') +
      part('room', 274, 90, 92, 144, 'border:7px solid ' + '#D9452F' + ';opacity:0');
  }
  function ticket() {
    return part('tk', 206, 92, 238, 136, 'background:#fff;border:4px solid ' + INK, text(20, 14, 30, '강릉 숙소') + part('', 20, 68, 116, 10, 'background:' + GREY) + part('', 20, 90, 84, 10, 'background:' + GREY) + part('', 160, 0, 0, 128, 'border-left:4px dashed ' + GREY)) +
      part('ok', 376, 128, 60, 60, 'border-radius:50%;background:#3E9B5F', '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M16 31 26 41 45 20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  }

  /* ---------- infographic: 64 split over eight friends is 8 each, so one friend is 50px of the 400px bar ---------- */
  function person(i) { var x = 40 + i * 50; return part('p' + i, x, 176, 50, 50, '', '<svg width="50" height="50" viewBox="0 0 50 50"><circle cx="25" cy="13" r="10" fill="' + SLATE + '"/><path d="M7 50q0-24 18-24t18 24z" fill="' + SLATE + '"/></svg>'); }

  /* ---------- loop: everything moves by a whole number of tiles ---------- */
  function hills(x) { return '<path d="M' + x + ' 150q60-74 130-30 50-70 120-14 60-40 120 10 60 10 110 34v20H' + x + 'z" fill="#8FBF9A"/>'; }
  function sea(a, y, c) { return svg(a, '<path d="M-60 ' + y + each(18, function () { return 'q15 -14 30 0t30 0'; }).join('') + 'V200H-60z" fill="' + c + '"/>'); }

  Object.assign(K, { op: op, each: each, stroke: stroke, drawn: drawn, pop: pop });   // for the files after this one
  Demos.add({
    logoanim: { html: function () {
      return part('', 0, 0, 480, 300, 'background:#fff') + part('all', 0, 0, 480, 300, 'transform-origin:240px 150px',
        part('', 176, 32, 128, 92, 'overflow:hidden', part('sun', 8, 10, 112, 112, 'border-radius:50%;background:' + GOLD)) +
        svg('', stroke('w0', wave(156, 134, 7), BLUE, 11) + stroke('w1', wave(180, 158, 5), BLUE, 11)) +
        ['봄', '소', '풍'].map(function (s, i) { return part('', 153 + i * 58, 180, 58, 84, 'overflow:hidden', text(0, 0, 60, s, 'right:0;text-align:center', 'n' + i)); }).join('')); },
    go: function (A) {
      A('sun', fr([0, T(0, 112)], [.08, T(0, 112), 'cubic-bezier(.2,.8,.3,1)'], [.3, T(0, -9), 'ease-in-out'], [.38, T(0, 0)]), 4200);
      A('w0', drawn(.2, .42, IO), 4200); A('w1', drawn(.28, .48, IO), 4200);
      each(3, function (i) { var o = .42 + i * .05; A('n' + i, fr([0, T(0, 90)], [o, T(0, 90), OUT], [o + .18, T(0, 0)]), 4200); });
      A('all', fr([0, T(0, 0, 1)], [.7, T(0, 0, 1), 'ease-out'], [.75, T(0, 0, 1.06), 'ease-in-out'], [.82, T(0, 0, 1)]), 4200); } },

    explainer: { html: function () {
      return part('sc', 0, 0, 1440, 300, '', scene(0, '#FFF1CC', '날짜를 골라요', month() + tap(419, 183, 't0')) + scene(1, '#D9EFF4', '방을 골라요', rooms() + tap(320, 200, 't1')) + scene(2, '#E1F2DC', '예약 끝!', ticket())) +
        sprite('friend', 34, 112, 6, 'who') + part('', 0, 274, 480, 26, 'background:' + INK, part('', 16, 9, 448, 8, 'background:#ffffff55') + part('bar', 16, 9, 448, 8, 'background:' + RED + ';transform-origin:0 0')); },
    go: function (A) {
      A('sc', fr([0, T(0, 0)], [.31, T(0, 0), IO], [.38, T(-480, 0)], [.64, T(-480, 0), IO], [.71, T(-960, 0)]), 7800);
      A('who', fr([0, T(0, 0)], [.31, T(0, 0), OUT], [.345, T(0, -26), 'ease-in'], [.38, T(0, 0)], [.64, T(0, 0), OUT], [.675, T(0, -26), 'ease-in'], [.71, T(0, 0)], [.8, T(0, 0), OUT], [.83, T(0, -20), 'ease-in'], [.86, T(0, 0)]), 7800);
      A('t0', tapAt(.15), 7800); A('day', pop(.18), 7800); A('t1', tapAt(.48), 7800); A('room', show(.51), 7800);
      A('tk', fr([0, op(0, T(0, 50))], [.71, op(0, T(0, 50)), OUT], [.79, op(1, T(0, 0))]), 7800); A('ok', pop(.8), 7800);
      A('bar', [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 7800); } },

    infographic: { html: function () {
      return text(40, 10, 27, '숙소 40만', '', 'h0') + text(290, 10, 27, '식비 24만', '', 'h1') +
        each(8, function (i) { return part('b' + i, 40 + i * 50, 56, 50, 52, 'overflow:hidden', part('f' + i, 0, 0, 50, 52, 'background:' + (i < 5 ? GOLD : RED) + ';transform-origin:0 0')); }).join('') + each(8, person).join('') +
        part('sum', 0, 236, 480, 60, '', text(112, 8, 30, '한 사람', 'color:' + SLATE) + part('', 214, 0, 34, 56, 'overflow:hidden', part('n', 0, 0, 34, 504, '', each(9, function (i) { return text(0, i * 56 - 4, 44, i, 'right:0;text-align:center;color:#C23B26'); }).join(''))) + text(252, -4, 44, '만 원', 'color:#C23B26')); },
    go: function (A) {
      var ms = 6400; A('h0', show(.05), ms); A('h1', show(.2), ms);
      each(8, function (i) { var s = .05 + i * .024 + (i > 4 ? .04 : 0), d = .44 + i * .022, x = { transform: 'scaleX(0)' }, y = { transform: 'scaleX(1)' };
        A('f' + i, fr([0, x], [s, x], [s + .024, y]), ms);
        A('p' + i, fr([0, op(0, T(0, 24))], [.3 + i * .012, op(0, T(0, 24)), OUT], [.38 + i * .012, op(1, T(0, 0))]), ms);
        A('b' + i, fr([0, T(0, 0, 1)], [d, T(0, 0, 1), 'cubic-bezier(.6,0,.3,1.25)'], [d + .1, T(5, 70, .8)]), ms); });
      A('sum', show(.68), ms); A('n', fr([0, T(0, 0)], [.7, T(0, 0), 'cubic-bezier(.3,0,.1,1)'], [.86, T(0, -448)]), ms); } },

    whiteboard: { html: function () {
      return part('', 0, 0, 480, 300, 'background:#C9D3D6') + part('', 12, 10, 456, 280, 'border-radius:10px;background:#fff;border:7px solid #8796A0') +
        svg('', LINES.map(function (l, i) { return stroke('l' + i, 'M' + l[2].map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), l[0], l[1]); }).join('')) +
        text(WORDS.x, WORDS.y, 42, '강릉 1박 2일', '', 'wd') + '<svg data-a="pen" width="1" height="1" style="left:0;top:0">' + HAND + '</svg>'; },
    go: function (A) {
      var ms = 8200, w = PLAN.words, a = { clipPath: 'inset(0 100% 0 0)' };
      PLAN.times.forEach(function (t, i) { A('l' + i, drawn(t[0], t[1]), ms); });
      A('wd', fr([0, a], [w[0], a], [w[1], { clipPath: 'inset(0 0% 0 0)' }]), ms); A('pen', fr.apply(null, PLAN.pen), ms); } },

    loop: { html: function () {
      return part('', 0, 0, 480, 200, 'overflow:hidden;background:#CDEBF3', part('', 372, 22, 48, 48, 'border-radius:50%;background:' + GOLD) + svg('hl', hills(0) + hills(480)) + sea('s0', 146, '#6CC3D5') +
          '<svg data-a="bt" width="120" height="110" viewBox="0 0 120 110" style="left:180px;top:52px"><path d="M58 6v66H16zM66 18v54h36z" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M8 80h104l-16 26H26z" fill="' + RED + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></svg>' + sea('s1', 168, '#3FA3BC')) +
        svg('', '<path d="M404 236C404 214 76 214 76 232" fill="none" stroke="' + SLATE + '" stroke-width="4" stroke-dasharray="9 8"/><path d="M66 224 76 240 87 225z" fill="' + SLATE + '"/>') +
        part('', 76, 250, 328, 8, 'background:' + GREY) + text(16, 236, 24, '처음', '', 'e0') + text(418, 236, 24, '끝', '', 'e1') + part('dot', 64, 242, 24, 24, 'border-radius:50%;background:' + GOLD + ';border:4px solid ' + INK); },
    go: function (A) {
      var ms = 4000, on = { color: '#C23B26' }, off = { color: INK };
      A('hl', [T(0, 0), T(-480, 0)], ms); A('s0', [T(0, 0), T(-60, 0)], ms); A('s1', [T(-60, 0), T(-180, 0)], ms); A('dot', [T(0, 0), T(328, 0)], ms);
      A('bt', each(9, function (i) { return { offset: i / 8, easing: 'ease-in-out', transform: 'translateY(' + [0, -7, 0, 6][i % 4] + 'px) rotate(' + [-3, 0, 3, 0][i % 4] + 'deg)' }; }), ms);
      A('e0', [Object.assign({ offset: 0 }, on), Object.assign({ offset: .14 }, off), Object.assign({ offset: 1 }, off)], ms); A('e1', [Object.assign({ offset: 0 }, off), Object.assign({ offset: .86 }, off), Object.assign({ offset: 1 }, on)], ms); } }
  });
  Demos.add({ kinds_open: K.chain([['kinetic', 2800], ['stopmotion', 2600], ['logoanim', 3400]]), combo_kinds: K.chain([['infographic', 4800], ['logoanim', 3600]]) });
})(typeof window !== 'undefined' ? window : globalThis);
