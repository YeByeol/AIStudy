/* Moving pictures for cutting, motion work and sound. Parts and rules: demos.js. */
(function (root) {
  'use strict';
  var Demos = root.QuestDemos, K = Demos.kit;
  var fr = K.fr, T = K.T, show = K.show, part = K.part, text = K.text, svg = K.svg, rect = K.rect, sprite = K.sprite, op = K.op, each = K.each, pop = K.pop;
  var OUT = K.OUT, IO = K.IO, STEP = K.STEP, INK = K.INK, GOLD = K.GOLD, RED = K.RED, GREEN = K.GREEN, BLUE = K.BLUE, GREY = K.GREY, PALE = K.PALE;
  var SLATE = '#4A6578', HOT = '#C23B26', SKIN = '#FFD9B5';

  /* ---------- small scenes of the trip, drawn on 160 x 100 ---------- */
  var LINE = ' stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  var PICS = {
    train: rect(0, 0, 160, 100, '#CDEBF3') + '<path d="M0 62q30-34 62-12 34-30 98 4v30H0z" fill="#8FBF9A"/>' + rect(0, 80, 160, 20, '#E3CF9C') + '<rect x="10" y="32" width="150" height="42" rx="9" fill="#fff"' + LINE + '/>' + rect(12, 60, 148, 7, BLUE) + each(4, function (i) { return rect(24 + i * 33, 40, 23, 14, SLATE); }).join('') + each(4, function (i) { return '<circle cx="' + (30 + i * 34) + '" cy="77" r="5" fill="' + INK + '"/>'; }).join('') + rect(0, 82, 160, 3, SLATE),
    sea: rect(0, 0, 160, 100, '#CDEBF3') + '<circle cx="124" cy="26" r="12" fill="' + GOLD + '"/>' + rect(0, 48, 160, 32, '#4FB0C6') + '<path d="M14 60q6-5 12 0t12 0 12 0M84 68q6-5 12 0t12 0 12 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M52 47V22l20 25zM40 50h38l-6 9H47z" fill="#fff"' + LINE + '/>' + '<path d="M0 80q40-8 80 0t80 0v20H0z" fill="#FBE3B0"/>',
    cup: rect(0, 0, 160, 100, '#F6DFC5') + rect(0, 70, 160, 30, '#B97B4B') + '<path d="M97 46h9q9 0 9 9t-9 9h-9" fill="none"' + LINE + '/><path d="M58 38h40v30q0 8-8 8H66q-8 0-8-8z" fill="' + RED + '"' + LINE + '/><path d="M70 30q-5-6 0-11t0-11M85 30q-5-6 0-11t0-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    fire: rect(0, 0, 160, 100, '#1B2B4B') + [[20, 18], [48, 30], [112, 14], [140, 34], [90, 24]].map(function (p) { return rect(p[0], p[1], 2.5, 2.5, '#fff'); }).join('') + rect(0, 76, 160, 24, '#4A3A48') + '<path d="M80 24q24 24 20 40-3 14-20 14T60 64q-3-14 9-22 0 8 5 10 1-14 6-28z" fill="' + GOLD + '"/><path d="M80 48q12 12 9 20-2 8-9 8t-9-8q-1-8 9-20z" fill="' + RED + '"/><path d="M56 84l48-8M56 76l48 8" stroke="#8A5A34" stroke-width="7" stroke-linecap="round"/>',
    phone: rect(0, 0, 160, 100, '#FFF1CC') + '<path d="M34 100q0-46 22-54h52q18 10 18 54z" fill="' + SKIN + '"' + LINE + '/><rect x="54" y="8" width="52" height="84" rx="7" fill="' + INK + '"/>' + rect(58, 15, 44, 66, '#fff') + rect(58, 15, 44, 13, BLUE) + rect(63, 34, 34, 5, INK) + rect(63, 43, 24, 4, GREY) + rect(63, 62, 34, 13, GOLD) + '<path d="M118 92q4-22-8-32-9-5-10 3 2 12 6 18z" fill="' + SKIN + '"' + LINE + '/><path d="M56 56q-12 0-11 6t11 5M56 70q-11 0-10 6t10 5" fill="' + SKIN + '"' + LINE + '/>',
    room: rect(0, 0, 160, 100, '#DDEBE4') + rect(0, 78, 160, 22, '#C99A6B') + '<rect x="98" y="16" width="46" height="36" fill="#CDEBF3"' + LINE + '/>' + rect(99, 38, 44, 13, '#4FB0C6'),
    cabin: rect(0, 0, 160, 100, '#EADFCB') + '<rect x="66" y="12" width="84" height="42" rx="6" fill="#CDEBF3"' + LINE + '/>' + rect(68, 36, 80, 16, '#4FB0C6') + '<path d="M0 100V52q0-9 9-9h36q9 0 9 9v48z" fill="' + BLUE + '"' + LINE + '/>' + rect(0, 90, 160, 10, SLATE)
  };
  function pic(kind, x, y, w, h, a, css) { return part(a, x, y, w, h, 'overflow:hidden;' + (css || ''), '<svg width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">' + PICS[kind] + '</svg>'); }
  // There from p to q, gone before and after.
  function seen(p, q) { return fr([0, op(p > 0 ? 0 : 1)], [Math.max(p, .0001), op(1), STEP], [Math.min(q, .9999), op(q < 1 ? 0 : 1)]).map(function (k, i) { return i ? k : Object.assign(k, { easing: STEP }); }); }

  /* ---------- sound as bars ---------- */
  var LOUD = { talk: [5, 9, 7, 3, 8, 10, 6, 2, 7, 9, 5, 8, 3], wave: [3, 4, 6, 8, 9, 10, 9, 8, 6, 4, 3], music: [8, 4, 6, 4, 9, 4, 6, 4] };
  function bars(kind, w, h, color, amp) {
    var L = LOUD[kind], n = Math.floor(w / 9); return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + each(n, function (i) { var v = L[i % L.length] / 10 * (h - 10) * (amp ? amp(i / n) : 1); return '<rect x="' + (i * 9 + 3) + '" y="' + ((h - v) / 2).toFixed(1) + '" width="5" height="' + v.toFixed(1) + '" rx="2" fill="' + color + '"/>'; }).join('') + '</svg>';
  }
  var VOICE = '#B9DDE6', WAVES = '#C9E7BF', TUNE = '#F8DFA6';
  function tag(s, h, bg) { return text(0, 0, 21, s, 'padding:0 9px;line-height:' + h + 'px;background:' + bg); }
  function sound(x, y, w, h, kind, label, a, amp) { return part(a, x, y, w, h, 'overflow:hidden;border:3px solid ' + INK + ';background:' + { talk: VOICE, wave: WAVES, music: TUNE }[kind], bars(kind, w - 6, h - 6, SLATE + '88', amp) + (label ? tag(label, h - 6, { talk: VOICE, wave: WAVES, music: TUNE }[kind]) : '')); }

  /* ---------- an editing desk: the picture, what is heard now, and two tracks ---------- */
  var X0 = 76, W = 388;
  function desk(o) {
    function clip(c, i) { return part('', X0 + W * c[1], 190, W * (c[2] - c[1]) - 2, 44, 'border:3px solid ' + INK + ';overflow:hidden;background:' + (c[4] || '#fff'), text(8, 3, 21, c[3])); }
    return { ms: o.ms || 6400, html: function () {
      return part('', 16, 8, 280, 170, 'border:4px solid ' + INK + ';overflow:hidden;background:#fff', o.v.map(function (c, i) { return part('v' + i, 0, 0, 272, 162, 'opacity:0', pic(c[0], 0, 0, 272, 162) + (c[0] === 'room' ? sprite('friend', 26, 22, 6) : '')); }).join('')) +
        text(318, 14, 21, '들리는 소리', 'color:' + SLATE) + o.a.map(function (c, i) { return part('a' + i, 312, 48, 156, 126, 'opacity:0', text(6, 0, 34, c[3]) + part('w' + i, 0, 56, 156, 56, 'transform-origin:0 28px', bars(c[0], 156, 56, HOT))); }).join('') +
        text(16, 195, 22, '화면') + text(16, 247, 22, '소리') + o.v.map(clip).join('') + o.a.map(function (c) { return sound(X0 + W * c[1], 242, W * (c[2] - c[1]) - 2, 44, c[0], c[3]); }).join('') +
        (o.gap ? part('gap', X0 + W * o.gap[0] - 3, 184, W * (o.gap[1] - o.gap[0]) + 4, 108, 'border:5px solid ' + HOT + ';opacity:0') : '') + part('ph', X0 - 2, 182, 5, 112, 'background:' + HOT); },
    go: function (A) {
      var ms = o.ms || 6400, m = function (t) { return t * .9; };   // the last tenth holds the end
      o.v.forEach(function (c, i) { A('v' + i, seen(m(c[1]), c[2] < 1 ? m(c[2]) : 1), ms, o.rest); });
      o.a.forEach(function (c, i) { A('a' + i, seen(m(c[1]), c[2] < 1 ? m(c[2]) : 1), ms, o.rest); A('w' + i, each(25, function (j) { return { offset: j / 24, transform: 'scaleY(' + [1, .45, .8, .3, .95, .6][j % 6] + ')' }; }), ms, o.rest); });
      if (o.gap) A('gap', fr([0, op(0)], [m(o.gap[0]) - .01, op(0)], [m(o.gap[0]) + .02, op(1)]), ms, o.rest);
      A('ph', fr([0, T(0, 0)], [.9, T(W, 0)]), ms, o.rest); } };
  }

  function photo(a, x, y, w, h, inner, css) { return part(a, x, y, w, h, 'overflow:hidden;border:4px solid ' + INK + ';background:#fff;' + (css || ''), inner); }
  function note(x, y, s, a, c) { return part(a, x, y, s, s, '', '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M9 4l11-2v14a3.5 3.5 0 1 1-2.500-3.300V7L11.500 8.200V19A3.500 3.500 0 1 1 9 15.700z" fill="' + (c || INK) + '"/></svg>'); }
  function arcs(a, x, y, flip, c) { return each(3, function (i) { var r = 18 + i * 15; return '<path data-a="' + a + i + '" d="M' + x + ' ' + (y - r * .8) + 'a' + r + ' ' + r + ' 0 0 ' + (flip ? 0 : 1) + ' 0 ' + r * 1.6 + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" opacity="0"/>'; }).join(''); }
  function ripple(A, a, p, ms, rest) { each(3, function (i) { var s = p + i * .035; A(a + i, fr([0, op(0)], [s, op(0)], [s + .03, op(1)], [s + .12, op(1)], [s + .2, op(0)]), ms, rest); }); }

  Demos.add({
    /* cutting */
    montage: { html: function () {
      return ['train', 'cup', 'sea', 'fire'].map(function (k, i) { return part('p' + i, 0, 0, 480, 232, 'opacity:0;overflow:hidden', pic(k, 0, 0, 480, 232, 'z' + i, 'transform-origin:50% 50%') + part('', 0, 0, 84, 44, 'background:' + INK, text(0, 4, 26, ['아침', '점심', '오후', '밤'][i], 'right:0;text-align:center;color:#fff'))); }).join('') +
        part('', 388, 14, 78, 78, 'border-radius:50%;background:#fff;border:5px solid ' + INK, part('hh', 31, 14, 6, 22, 'background:' + INK + ';transform-origin:3px 20px') + part('mm', 32, 6, 4, 30, 'background:' + HOT + ';transform-origin:2px 28px')) +
        part('', 0, 232, 480, 68, 'background:' + INK) + ['train', 'cup', 'sea', 'fire'].map(function (k, i) { return pic(k, 10 + i * 116, 240, 112, 52); }).join('') + part('fm', 6, 236, 120, 60, 'border:6px solid ' + GOLD); },
    go: function (A) {
      var ms = 5600; each(4, function (i) { A('p' + i, seen(i * .23, i < 3 ? (i + 1) * .23 : 1), ms); A('z' + i, [T(0, 0, 1), T(0, 0, 1.14)], ms); });
      A('fm', [0, 1, 2, 3].map(function (i) { return Object.assign({ offset: i * .23, easing: STEP }, T(i * 116, 0)); }).concat([Object.assign({ offset: 1 }, T(348, 0))]), ms);
      A('hh', fr([0, { transform: 'rotate(240deg)' }], [.92, { transform: 'rotate(600deg)' }]), ms); A('mm', fr([0, { transform: 'rotate(0deg)' }], [.92, { transform: 'rotate(4320deg)' }]), ms); } },

    insert: { html: function () {
      return part('wide', 0, 0, 480, 232, 'overflow:hidden', pic('cabin', 0, 0, 480, 232) + sprite('friend', 74, 48, 7.500) + part('', 206, 150, 26, 42, 'border-radius:5px;background:' + INK, part('', 3, 5, 20, 28, 'background:#fff')) + part('fr', 186, 133, 66, 76, 'border:6px dashed ' + HOT + ';opacity:0')) +
        pic('phone', 0, 0, 480, 232, 'near', 'opacity:0') + part('', 0, 232, 480, 68, 'background:' + INK) +
        part('', 12, 242, 152, 48, 'background:#fff', text(14, 7, 24, '친구')) + part('', 316, 242, 152, 48, 'background:#fff', text(14, 7, 24, '친구')) + part('in', 168, 242, 144, 48, 'background:' + GOLD, text(20, 7, 24, '휴대폰')) + part('ph', 10, 234, 5, 64, 'background:' + HOT); },
    go: function (A) {
      var ms = 6000; A('fr', fr([0, op(0, T(0, 0, 1.6))], [.14, op(0, T(0, 0, 1.6)), OUT], [.2, op(1, T(0, 0, 1))]), ms, .5); A('near', seen(.3, .6), ms, .5);
      A('in', fr([0, op(0, T(0, -70))], [.12, op(0, T(0, -70)), OUT], [.24, op(1, T(0, 0))]), ms, .5); A('ph', fr([0, T(0, 0)], [.9, T(456, 0)]), ms, .5); } },

    broll: desk({ rest: .45, v: [['room', 0, .3, '말하는 친구'], ['sea', .3, .7, 'B롤: 바다', GOLD], ['room', .7, 1, '친구']], a: [['talk', 0, 1, '말소리']] }),
    jcut: desk({ rest: .42, v: [['room', 0, .56, '친구'], ['sea', .56, 1, '바다', GOLD]], a: [['talk', 0, .34, '말소리'], ['wave', .34, 1, '파도']], gap: [.34, .56] }),
    lcut: desk({ rest: .5, v: [['room', 0, .4, '친구'], ['sea', .4, 1, '바다', GOLD]], a: [['talk', 0, .64, '말소리'], ['wave', .64, 1, '파도']], gap: [.4, .64] }),

    /* working on motion */
    keyframe: { html: function () {
      var P = [[72, 150], [240, 48], [408, 150]];
      return svg('', '<path d="M72 150Q240 -54 408 150" fill="none" stroke="' + GREY + '" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>') + P.map(function (p) { return part('', p[0] - 30, p[1] - 30, 60, 60, 'border-radius:50%;border:5px dashed ' + SLATE); }).join('') + part('ball', 42, 120, 60, 60, 'border-radius:50%;background:' + GOLD + ';border:5px solid ' + INK) +
        part('', 72, 231, 336, 6, 'background:' + GREY) + P.map(function (p, i) { return part('k' + i, p[0] - 15, 219, 30, 30, '', part('', 3, 3, 24, 24, 'transform:rotate(45deg);background:' + HOT + ';border:4px solid ' + INK)) + text(p[0] - 60, 252, 25, ['처음', '가운데', '끝'][i], 'width:120px;text-align:center'); }).join('') + part('ph', 69, 206, 5, 50, 'background:' + INK); },
    go: function (A) {
      var ms = 4600, s = .1, e = .82, B = each(25, function (i) { var u = i / 24, x = (1 - u) * (1 - u) * 72 + 2 * u * (1 - u) * 240 + u * u * 408, y = (1 - u) * (1 - u) * 150 + 2 * u * (1 - u) * -54 + u * u * 150; return [s + (e - s) * u, T(x - 72, y - 150)]; });
      A('ball', fr.apply(null, [[0, T(0, 0)]].concat(B)), ms); A('ph', fr([0, T(0, 0)], [s, T(0, 0)], [e, T(336, 0)]), ms);
      each(3, function (i) { var t = s + (e - s) * i / 2; A('k' + i, fr([0, T(0, 0, 1)], [Math.max(.01, t - .01), T(0, 0, 1), OUT], [t + .03, T(0, 0, 1.6), 'ease-in-out'], [t + .1, T(0, 0, 1)]), ms); }); } },

    timeline: { html: function () {
      var c = function (a, x, w, y, bg, s) { return part(a, 92 + x, y, w, 38, 'border:3px solid ' + INK + ';background:' + bg, text(8, 0, 21, s)); };
      return photo('', 124, 6, 232, 134, pic('train', 0, 0, 224, 126) + pic('sea', 0, 0, 224, 126, 'im') + text(0, 36, 40, '강릉으로', 'right:0;text-align:center;color:#fff;-webkit-text-stroke:8px ' + INK + ';paint-order:stroke fill', 'ti')) +
        ['장면', '글자', '소리'].map(function (s, i) { return text(24, 153 + i * 46, 24, s) + part('', 92, 150 + i * 46, 368, 38, 'background:' + PALE); }).join('') + c('c0', 0, 164, 150, '#fff', '기차') + c('c1', 166, 202, 150, GOLD, '바다') + c('c2', 200, 130, 196, '#fff', '강릉으로') + sound(92, 242, 368, 38, 'music', '', 'c3') + part('ph', 90, 144, 5, 142, 'background:' + HOT + ';opacity:0'); },
    go: function (A) {
      var ms = 6800; each(4, function (i) { A('c' + i, fr([0, op(0, T(-60, 0))], [.02 + i * .05, op(0, T(-60, 0)), OUT], [.12 + i * .05, op(1, T(0, 0))]), ms); });
      A('ph', fr([0, op(0, T(0, 0))], [.3, op(0, T(0, 0))], [.32, op(1, T(0, 0))], [.92, op(1, T(366, 0))]), ms, .8); A('im', seen(.32 + .6 * .45, 1), ms, .8); A('ti', seen(.32 + .6 * .545, .32 + .6 * .9), ms, .8); } },

    motionblur: { html: function () {
      return [0, 1].map(function (i) { return text(24, 14 + i * 150, 24, i ? '모션 블러를 넣으면' : '없이', 'color:' + SLATE) + part('', 0, 134 + i * 150, 480, 5, 'background:' + GREY) + part('b' + i, 24, 64 + i * 150, 70, 70, '', (i ? part('st', -210, 5, 245, 60, 'border-radius:30px;background:linear-gradient(90deg,#E9785E00,#E9785ECC);transform-origin:100% 50%;filter:blur(3px)') : '') + part(i ? 'bl' : '', 0, 0, 70, 70, 'border-radius:50%;background:' + RED + ';border:5px solid ' + INK)); }).join(''); },
    go: function (A) {
      var ms = 2600, m = fr([0, T(0, 0)], [.15, T(0, 0), 'cubic-bezier(.7,0,.2,1)'], [.5, T(362, 0)], [.62, T(362, 0), 'ease-in-out'], [.98, T(0, 0)]);
      A('b0', m, ms, .31); A('b1', m, ms, .31); A('st', fr([0, { transform: 'scaleX(0)', opacity: 0 }], [.2, { transform: 'scaleX(0)', opacity: 0 }], [.29, { transform: 'scaleX(1)', opacity: 1 }], [.35, { transform: 'scaleX(1)', opacity: 1 }], [.48, { transform: 'scaleX(0)', opacity: 0 }]), ms, .31);
      A('bl', fr([0, { filter: 'blur(0px)' }], [.22, { filter: 'blur(0px)' }], [.3, { filter: 'blur(4px)' }], [.36, { filter: 'blur(4px)' }], [.47, { filter: 'blur(0px)' }]), ms, .31); } },

    depth25: { html: function () {
      var L = 'left:0;top:0;width:300px;height:190px;';
      return part('', 0, 0, 480, 300, 'perspective:900px;background:#E6ECEA', part('st', 90, 52, 300, 190, 'transform-style:preserve-3d',
        part('l0', 0, 0, 300, 190, 'border:4px solid ' + INK + ';background:#CDEBF3;overflow:hidden', '<svg width="292" height="182" viewBox="0 0 292 182"><circle cx="222" cy="46" r="22" fill="' + GOLD + '"/><path d="M0 112q60-70 124-28 70-60 168 12v90H0z" fill="#8FBF9A"/></svg>') +
        part('l1', 0, 0, 300, 190, '', '<svg width="300" height="190" viewBox="0 0 300 190"><path d="M4 112h292v74H4z" fill="#4FB0C6"/><path d="M196 110V66l36 44zM180 114h64l-10 18h-46z" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></svg>') +
        part('l2', 0, 0, 300, 190, '', '<svg width="300" height="190" viewBox="0 0 300 190"><path d="M4 150q80-16 150 0t142-4v40H4z" fill="#FBE3B0"/></svg>' + sprite('player', 34, 44, 5.500)))) ; },
    go: function (A) {
      function Y(d, x) { return { transform: 'rotateY(' + d + 'deg) rotateX(' + (x || 0) + 'deg)' }; }
      function Z(z) { return { transform: 'translateZ(' + z + 'px)' }; }
      var ms = 6600; A('st', fr([0, Y(0)], [.1, Y(0), IO], [.36, Y(-42, 8)], [.52, Y(-42, 8), IO], [.72, Y(-10, 2), IO], [.98, Y(12, 2)]), ms, .45);
      [0, 90, 180].forEach(function (z, i) { A('l' + i, fr([0, Z(0)], [.12, Z(0), IO], [.36, Z(z - 60)]), ms, .45); }); } },

    roto: { html: function () {
      var CUT = 'filter:' + ['4px 0', '-4px 0', '0 4px', '0 -4px'].map(function (o) { return 'drop-shadow(' + o + ' 0 ' + HOT + ')'; }).join(' ');
      return part('', 0, 0, 480, 300, 'background:' + INK) + each(3, function (i) { var x = 16 + i * 152; function who(a, css) { return sprite('player', 12, 74 - (i === 1 ? 14 : 0), 5, a, css + ';rotate:' + [-5, 0, 5][i] + 'deg'); }
        return part('', x, 28, 144, 226, 'overflow:hidden;background:repeating-conic-gradient(#fff 0 25%,#CFD8D7 0 50%) 0 0/28px 28px', pic('sea', 0, 0, 144, 226, 'bg' + i) + who('', '') + who('c' + i, CUT)) + part('ln' + i, x, 28, 144, 5, 'background:' + GOLD) + text(x, 258, 22, '장면 ' + (i + 1), 'width:144px;text-align:center;color:#fff'); }).join(''); },
    go: function (A) {
      var ms = 6200; each(3, function (i) { var s = .06 + i * .17, e = s + .15; A('c' + i, fr([0, { clipPath: 'inset(-10px -10px 110% -10px)' }], [s, { clipPath: 'inset(-10px -10px 110% -10px)' }], [e, { clipPath: 'inset(-10px -10px -10px -10px)' }]), ms);
        A('ln' + i, fr([0, op(0, T(0, 0))], [s - .005, op(0, T(0, 0))], [s, op(1, T(0, 0))], [e, op(1, T(0, 221))], [e + .02, op(0, T(0, 221))]), ms); A('bg' + i, fr([0, op(1)], [.64 + i * .03, op(1)], [.74 + i * .03, op(0)]), ms); }); } },

    matte: { html: function () {
      return part('', 0, 0, 480, 300, 'overflow:hidden;isolation:isolate', part('mv', -160, 0, 800, 300, '', '<svg width="800" height="300" viewBox="0 0 800 300">' + rect(0, 0, 800, 120, '#63BBD6') + '<circle cx="470" cy="92" r="34" fill="' + GOLD + '"/>' + rect(0, 118, 800, 182, '#1F6F96') + each(5, function (r) { return '<path d="M-40 ' + (136 + r * 30) + each(15, function () { return 'q15 -16 30 0t30 0'; }).join('') + '" fill="none" stroke="' + (r % 2 ? '#8BD3E2' : '#fff') + '" stroke-width="9"/>'; }).join('') + '</svg>') +
        part('pl', 0, 0, 480, 300, 'background:#fff;mix-blend-mode:screen', text(0, -12, 236, '강릉', 'right:0;text-align:center;line-height:1.35;color:#000'))); },
    go: function (A) { var ms = 5600; A('mv', [T(0, 0), T(60, 0)], ms); A('pl', fr([0, T(0, -304)], [.2, T(0, -304), IO], [.46, T(0, 0)]), ms); } },

    /* sound */
    bgm: { html: function () {
      return ['train', 'sea', 'fire'].map(function (k, i) { return pic(k, 0, 0, 480, 190, 'v' + i, 'opacity:0'); }).join('') + each(3, function (i) { return part('n' + i, 96 + i * 104, 96, 80, 80, 'opacity:0;border-radius:50%;background:' + INK, note(17, 13, 48, '', GOLD)); }).join('') + part('', 0, 190, 480, 110, 'background:#EDF2F1;border-top:4px solid ' + INK) +
        ['기차', '바다', '모닥불'].map(function (s, i) { return part('', 14 + i * 151, 200, 149, 38, 'background:#fff;border:3px solid ' + INK, text(10, 0, 22, s)); }).join('') + sound(14, 246, 451, 44, 'music', '배경 음악') + part('ph', 12, 194, 5, 102, 'background:' + HOT); },
    go: function (A) {
      var ms = 6000; each(3, function (i) { A('v' + i, seen(i * .3, i < 2 ? (i + 1) * .3 : 1), ms, .5); var s = .08 + i * .27; A('n' + i, fr([0, op(0, T(0, 40))], [s, op(0, T(0, 40)), 'ease-out'], [s + .08, op(1, T(12, 0))], [s + .22, op(0, T(-8, -80))]), ms, .44); }); A('ph', fr([0, T(0, 0)], [.9, T(449, 0)]), ms, .5); } },

    sfx: { html: function () {
      return svg('', each(10, function (i) { var a = i * Math.PI / 5 + .3, c = Math.cos(a), s = Math.sin(a); return '<path data-a="r' + i + '" d="M' + (240 + c * 168).toFixed(1) + ' ' + (104 + s * 82).toFixed(1) + 'L' + (240 + c * 212).toFixed(1) + ' ' + (104 + s * 106).toFixed(1) + '" stroke="' + GOLD + '" stroke-width="9" stroke-linecap="round" opacity="0"/>'; }).join('')) +
        part('ti', 0, 40, 480, 120, 'transform-origin:240px 60px', text(0, 0, 92, '도착!', 'right:0;text-align:center')) + text(370, 24, 40, '톡!', 'color:' + HOT + ';opacity:0', 'tk') +
        part('', 24, 226, 432, 56, 'background:#fff;border:3px solid ' + INK, part('', 0, 24, 426, 3, 'background:' + GREY) + part('sp', 170, 0, 60, 50, 'transform-origin:30px 25px', '<svg width="60" height="50" viewBox="0 0 60 50">' + [48, 34, 22, 14, 8, 4].map(function (v, i) { return '<rect x="' + (4 + i * 9) + '" y="' + (25 - v / 2) + '" width="6" height="' + v + '" rx="2" fill="' + HOT + '"/>'; }).join('') + '</svg>')) + part('ph', 24, 218, 5, 72, 'background:' + INK); },
    go: function (A) {
      var ms = 3600, h = .4; A('ti', fr([0, op(0, T(0, 0, 2.4))], [h - .1, op(0, T(0, 0, 2.4)), 'cubic-bezier(.6,0,1,.6)'], [h, op(1, T(0, 0, .94)), 'ease-out'], [h + .05, op(1, T(0, 0, 1.03))], [h + .1, op(1, T(0, 0, 1))]), ms, .5);
      each(10, function (i) { A('r' + i, fr([0, op(0)], [h, op(0)], [h + .02, op(1)], [h + .16, op(1)], [h + .26, op(0)]), ms, .5); }); A('tk', pop(h, .08), ms, .5); A('sp', fr([0, { transform: 'scaleY(.04)' }], [h - .005, { transform: 'scaleY(.04)' }], [h + .01, { transform: 'scaleY(1)' }]), ms, .5); A('ph', fr([0, T(0, 0)], [.96, T(426, 0)]), ms, .5); } },

    foley: { html: function () {
      return photo('', 12, 48, 222, 200, pic('sea', 0, 0, 214, 192) + sprite('player', 48, 62, 5, 'wk')) + photo('', 246, 48, 222, 200, part('', 0, 0, 214, 192, 'background:#3B4A57') +
          '<svg width="214" height="192" viewBox="0 0 214 192"><path d="M172 0v40" stroke="#C9D3D6" stroke-width="7"/><rect x="154" y="36" width="36" height="54" rx="18" fill="' + GREY + '" stroke="' + INK + '" stroke-width="5"/><path d="M155 56h34M155 68h34" stroke="' + INK + '" stroke-width="4"/><path d="M14 146h186v34H14z" fill="#8A5A34" stroke="' + INK + '" stroke-width="5"/><path d="M20 146q45-16 90 0t84 0v10H20z" fill="#FBE3B0"/></svg>' +
          [0, 1].map(function (i) { return part('sh' + i, 26 + i * 66, 78, 66, 66, '', '<svg width="66" height="66" viewBox="0 0 66 66"><path d="M8 2h26v32q22 4 26 14v12H8z" fill="' + (i ? RED : '#D9684E') + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M6 58h56" stroke="' + INK + '" stroke-width="8"/></svg>'); }).join('')) +
        text(12, 8, 26, '찍은 화면', 'width:222px;text-align:center') + text(246, 8, 26, '소리 만들기', 'width:222px;text-align:center') + each(4, function (i) { return text(26 + i * 114, 254, 30, '사박', 'color:' + HOT + ';opacity:0', 'q' + i); }).join(''); },
    go: function (A) {
      var ms = 4800, t = [.16, .36, .56, .76], up = 'cubic-bezier(.3,0,.4,1)', dn = 'cubic-bezier(.6,0,.9,.6)'; function hop(list, y, r) { var F = [[0, { transform: 'translateY(0) rotate(' + r + 'deg)' }]]; list.forEach(function (s, i) { var k = i % 2 ? r : -r; F.push([s - .11, { transform: 'translateY(0) rotate(' + -k + 'deg)' }, up], [s - .05, { transform: 'translateY(' + -y + 'px) rotate(0deg)' }, dn], [s, { transform: 'translateY(0) rotate(' + k + 'deg)' }]); }); return fr.apply(null, F); }
      A('wk', hop(t, 14, 5), ms); A('sh0', hop([t[0], t[2]], 42, 4), ms); A('sh1', hop([t[1], t[3]], 42, 4), ms); t.forEach(function (s, i) { A('q' + i, pop(s, .07), ms); }); } },

    ambience: { html: function () {
      return pic('sea', 0, 0, 480, 300) + svg('', '<g data-a="gl"><path d="M64 60q16-20 28 0 12-20 28 0" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M136 34q11-14 20 0 9-14 20 0" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>' + arcs('s', 326, 192, false, '#fff') + arcs('t', 148, 192, true, '#fff')) +
        text(240, 20, 32, '끼룩끼룩', 'opacity:0;padding:2px 16px 4px;background:#fff;border:4px solid ' + INK, 'l0') + text(158, 156, 42, '쏴아아', 'opacity:0;padding:2px 18px 4px;background:#fff;border:4px solid ' + INK, 'l1') + part('', 0, 252, 480, 48, 'background:' + INK + 'CC', part('wv', 8, 2, 464, 44, 'transform-origin:0 22px', bars('wave', 464, 44, '#8BD3E2'))); },
    go: function (A) {
      var ms = 6400; A('l1', fr([0, op(0)], [.06, op(0)], [.2, op(1)], [.44, op(1)], [.54, op(.35)], [.66, op(1)]), ms, .74); A('l0', fr([0, op(0)], [.34, op(0)], [.42, op(1)]), ms, .74);
      [[.1], [.6]].forEach(function (p, j) { ripple(A, j ? 't' : 's', p[0], ms, .74); }); A('gl', fr([0, T(0, 0), 'ease-in-out'], [.25, T(16, -8), 'ease-in-out'], [.5, T(30, 4), 'ease-in-out'], [.75, T(44, -6), 'ease-in-out'], [1, T(56, 0)]), ms, .74);
      A('wv', [.5, 1, .55, .95, .5, 1, .6].map(function (v) { return { transform: 'scaleY(' + v + ')', easing: 'ease-in-out' }; }), ms, .74); } },

    dubbing: { html: function () {
      function say(a, s, c) { return part(a, 208, 24, 250, 84, 'border-radius:16px;background:' + c + ';border:5px solid ' + INK, text(0, 12, 38, s, 'right:0;text-align:center')) + ''; }
      return part('', 0, 0, 480, 206, 'background:#DDEBE4', part('', 0, 172, 480, 34, 'background:#C99A6B')) + sprite('friend', 26, 40, 6.800, 'who') + say('en', 'Hello!', '#fff') + say('ko', '안녕!', GOLD) + part('sb', 214, 142, 236, 48, 'background:' + INK, text(0, 5, 27, '안녕!', 'right:0;text-align:center;color:#fff')) + part('', 0, 206, 480, 94, 'background:#EDF2F1;border-top:4px solid ' + INK) +
        text(18, 236, 24, '목소리') + sound(108, 226, 352, 56, 'talk', '영어', 't0') + part('t1', 108, 226, 352, 56, 'overflow:hidden;border:3px solid ' + INK + ';background:' + GOLD, bars('talk', 346, 50, INK) + tag('한국어', 50, GOLD)); },
    go: function (A) {
      var ms = 5600; A('en', seen(.04, .46), ms); A('t0', fr([0, op(1, T(0, 0))], [.4, op(1, T(0, 0)), IO], [.5, op(0, T(0, 50))]), ms); A('t1', fr([0, op(0, T(0, -60))], [.42, op(0, T(0, -60)), OUT], [.54, op(1, T(0, 0))]), ms); A('ko', pop(.56, .08), ms); A('sb', show(.64), ms);
      A('who', fr.apply(null, [[0, T(0, 0)]].concat([.08, .16, .24, .6, .68, .76].reduce(function (L, s) { return L.concat([[s, T(0, 0), 'ease-out'], [s + .03, T(0, -9), 'ease-in'], [s + .06, T(0, 0)]]); }, []))), ms); } }
  });
  Object.assign(K, { pic: pic, seen: seen });
})(typeof window !== 'undefined' ? window : globalThis);
