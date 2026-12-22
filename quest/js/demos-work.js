/* Moving pictures for documents, charts and graphics. Parts and rules: demos.js. */
(function (root) {
  'use strict';
  var Demos = root.QuestDemos, K = Demos.kit;
  var fr = K.fr, T = K.T, go2 = K.go2, show = K.show, part = K.part, text = K.text, svg = K.svg, rect = K.rect, sprite = K.sprite, tick = K.tick;
  var OUT = K.OUT, IO = K.IO, INK = K.INK, GOLD = K.GOLD, RED = K.RED, GREEN = K.GREEN, BLUE = K.BLUE, GREY = K.GREY, PALE = K.PALE;
  function none() {}
  function box(x, y, w, h, bg, a, inner, css) { return part(a, x, y, w, h, 'background:' + bg + ';border:3px solid ' + INK + ';' + (css || ''), inner); }
  function bar(x, y, w, h, bg, a, css) { return part(a, x, y, w, h, 'background:' + bg + ';' + (css || '')); }
  function mid(y, size, s, css, a) { return text(0, y, size, s, 'right:0;text-align:center;' + (css || ''), a); }
  function each(n, f) { return Array.from({ length: n }, function (_, i) { return f(i); }); }
  function op(o, t) { return Object.assign({ opacity: o }, t); }
  function rise(p, d, len) { return fr([0, op(0, T(0, d))], [p, op(0, T(0, d)), OUT], [p + (len || .12), op(1, T(0, 0))]); }
  function pop(p) { return fr([0, { opacity: 0, transform: 'scale(.7)' }], [p, { opacity: 0, transform: 'scale(.7)' }, OUT], [p + .1, { opacity: 1, transform: 'scale(1)' }]); }
  function wipe(p, q, side) { var hid = { up: 'inset(100% 0 0 0)', down: 'inset(0 0 100% 0)' }[side] || 'inset(0 100% 0 0)'; return fr([0, { clipPath: hid }], [p, { clipPath: hid }, IO], [q, { clipPath: 'inset(0 0 0 0)' }]); }

  /* ---------- paper ---------- */
  function para(a, y) { return part(a, 20, y, 296, 44, '', bar(0, 0, 296, 9, GREY) + bar(0, 16, 296, 9, GREY) + bar(0, 32, 190, 9, GREY)); }
  function letter() { return box(70, 12, 340, 276, '#fff', '', para('p0', 24) + para('p1', 88) + para('p2', 152) + part('c', 16, 212, 302, 46, 'background:' + GOLD, text(14, 7, 21, '결론: 10시에 출발해요'))); }
  function toTop(A, p, q, ms) { A('c', go2(T(0, 0), T(0, -196), p, q), ms); ['p0', 'p1', 'p2'].forEach(function (n) { A(n, go2(T(0, 0), T(0, 58), p, q), ms); }); }
  function onePage(more) { return box(150, 14, 180, 272, '#fff', 'one', mid(12, 20, '소풍 한 장') + bar(16, 56, 142, 40, BLUE, 'q0') + bar(16, 106, 142, 40, GREEN, 'q1') + bar(16, 156, 142, 40, PALE, 'q2') + part('c', 16, 206, 142, 46, 'background:' + GOLD, mid(9, 18, '10시 출발')) + (more || ''), 'opacity:0'); }
  function sheets() { return each(4, function (i) { return box(24 + i * 112, 74, 96, 130, '#fff', 's' + i, each(5, function (j) { return bar(10, 14 + j * 20, j === 4 ? 40 : 70, 8, GREY); }).join('')); }).join(''); }
  function gather(A, ms, p) { each(4, function (i) { A('s' + i, fr([0, op(1, T(0, 0))], [p, op(1, T(0, 0)), IO], [p + .2, op(1, T(168 - i * 112, 10))], [p + .22, op(0, T(168 - i * 112, 10))]), ms); }); A('one', fr([0, { opacity: 0, transform: 'scale(.6)' }], [p + .19, { opacity: 0, transform: 'scale(.6)' }, OUT], [p + .3, { opacity: 1, transform: 'scale(1)' }]), ms); }

  /* ---------- money and dates ---------- */
  var KIND = { '교통': BLUE, '식비': GOLD, '숙소': GREEN };
  var SPENT = [['교통', 3], ['식비', 2], ['숙소', 8], ['교통', 3], ['식비', 3], ['숙소', 8]], KINDS = ['교통', '식비', '숙소'], SUM = [6, 5, 16];
  function chip(a, x, y, r) { return part(a, x, y, 96, 36, 'background:' + KIND[r[0]], text(9, 4, 18, r[0] + ' ' + r[1] + '만')); }
  function gantt(x, y, w, rows, gap) {   // rows: [label, start, end] on a scale of 0 to 1
    return rows.map(function (r, i) { return text(x, y + i * gap, 18, r[0]) + bar(x + 96, y + 2 + i * gap, w, 24, '#fff') + bar(x + 96 + w * r[1], y + 2 + i * gap, w * (r[2] - r[1]), 24, [BLUE, GOLD, GREEN, RED][i], 'g' + i); }).join('');
  }

  /* ---------- posters ---------- */
  function card(inner) { return box(40, 20, 400, 260, '#fff', '', inner); }
  function line(a, x, y, size, s, css) { return text(x, y, size, s, 'transform-origin:0 0;' + (css || ''), a); }
  function threeLines() { return line('l0', 34, 74, 30, '강릉 봄 소풍') + line('l1', 34, 108, 30, '4월 10일 토요일') + line('l2', 34, 142, 30, '터미널 앞 10시'); }

  /* ---------- one view in several styles ---------- */
  var FULL = { sky: '#CDE9F6', sun: '#FFC05C', hill: '#8FBF9A', sea: '#4FB0C6', sand: '#FBE6B4' };
  var HILLS = 'M-20 200 96 96l104 104zM150 200 300 74l150 126zM400 200l90-70v70z';
  function view(p) { return rect(0, 0, 480, 300, p.sky) + '<circle cx="104" cy="66" r="32" fill="' + p.sun + '"/><path d="' + HILLS + '" fill="' + p.hill + '"/>' + rect(0, 198, 480, 40, p.sea) + rect(0, 236, 480, 64, p.sand); }
  function parasol(a) { return svg(a, '<path d="M352 280V160h7v120z" fill="#8A5A34"/><path d="M290 176q10-52 66-56 56 4 66 56z" fill="' + RED + '"/><path d="M333 176q4-46 23-56 19 10 23 56z" fill="#fff"/>'); }
  function sheetOf(a, inner, css) { return part(a, 0, 0, 480, 300, css || '', svg('', inner)); }
  function old() {
    return rect(0, 0, 480, 300, '#F4DEB0') + [[150, '#C9502F'], [120, '#E07B39'], [90, '#EFA63F'], [60, '#F6CF74']].map(function (c) { return '<circle cx="240" cy="196" r="' + c[0] + '" fill="' + c[1] + '"/>'; }).join('') +
      rect(0, 196, 480, 104, '#2E5E63') + [214, 236, 262].map(function (y, i) { return rect(40 + i * 24, y, 400 - i * 48, 7, '#F4DEB0'); }).join('');
  }
  var CHECK = 'background:repeating-conic-gradient(#CFD9D7 0 25%,#fff 0 50%) 0 0/40px 40px';

  /* ---------- a small town of cubes ---------- */
  function cube(x, y, h, c) {   // c: top, left, right
    return '<path d="M' + x + ' ' + (y + 20) + 'l40-20 40 20-40 20z" fill="' + c[0] + '"/><path d="M' + x + ' ' + (y + 20) + 'l40 20v' + h + 'l-40-20z" fill="' + c[1] + '"/><path d="M' + (x + 80) + ' ' + (y + 20) + 'l-40 20v' + h + 'l40-20z" fill="' + c[2] + '"/>';
  }
  var SAND = ['#FBE6B4', '#E3C98C', '#CDB076'], SEA = ['#6FC6D9', '#3F9DB3', '#2F8094'], WHITE = ['#fff', '#DCE5E3', '#B9C6C9'], ROOF = [RED, '#C9573E', '#A8432D'], TREE = ['#9AD389', '#6FAE5F', '#568E49'], YEL = ['#FFD777', GOLD, '#CF9327'];
  function town() {
    var out = [], n = 0;
    each(3, function (gx) { each(3, function (gy) { out.push([gx + gy, svg('t' + (n++), cube(200 + (gx - gy) * 40, 120 + (gx + gy) * 20, 14, gy === 2 ? SEA : SAND))]); }); });
    out.sort(function (a, b) { return a[0] - b[0]; });
    return out.map(function (x) { return x[1]; }).join('') + svg('h0', cube(200, 72, 48, WHITE) + cube(200, 44, 28, ROOF)) + svg('h1', cube(240, 104, 36, TREE)) + svg('h2', cube(160, 92, 48, WHITE) + cube(160, 44, 48, ROOF) + cube(160, 18, 26, YEL));
  }

  Demos.add({
    /* how a text is built */
    docplain: { html: letter, go: none },
    conclusion: { html: letter, go: function (A) { toTop(A, .18, .46); } },
    bullets: { html: function () { return box(50, 26, 380, 248, '#fff') + part('lo', 0, 0, 480, 300, '', ['토요일 오전 10시에 터미널에', '모여 강릉으로 출발합니다.', '12시에 도착하면 점심부터', '먹고 바다로 갈 예정입니다.'].map(function (s, i) { return text(76, 52 + i * 48, 24, s, 'font-weight:500'); }).join('')) + ['10시 터미널 집합', '12시 강릉 도착', '점심 뒤 바다'].map(function (s, i) { return part('b' + i, 76, 56 + i * 68, 340, 50, '', bar(0, 14, 16, 16, RED) + text(34, 0, 32, s)); }).join(''); }, go: function (A) {
      A('lo', fr([0, { opacity: 1 }], [.26, { opacity: 1 }], [.34, { opacity: 0 }])); each(3, function (i) { A('b' + i, rise(.36 + i * .08, 26)); }); } },
    pyramid: { html: function () { return svg('ln', '<path d="M240 74v22M100 118V96h280v22M240 96v22M60 188v-14h80v14M200 188v-14h80v14M340 188v-14h80v14" fill="none" stroke="' + INK + '" stroke-width="4"/>') + box(160, 20, 160, 56, GOLD, 'a', mid(8, 24, '강릉 가자')) + ['가까워요', '저렴해요', '바다 봐요'].map(function (s, i) { return box(40 + i * 140, 118, 120, 56, BLUE, 'm' + i, mid(9, 21, s)); }).join('') + each(6, function (i) { return box(34 + Math.floor(i / 2) * 140 + (i % 2) * 76, 188 + 16, 54, 60, '#fff', 'n' + i, bar(8, 12, 32, 7, GREY) + bar(8, 26, 32, 7, GREY) + bar(8, 40, 20, 7, GREY)); }).join(''); }, go: function (A) {
      A('a', pop(.05)); A('ln', wipe(.16, .6, 'down')); each(3, function (i) { A('m' + i, pop(.26 + i * .05)); }); each(6, function (i) { A('n' + i, pop(.46 + i * .03)); }); } },
    mece: { html: function () { return text(54, 18, 22, '겹치고 빠졌어요', 'color:#C4422C', 'x0') + text(54, 18, 22, '딱 맞게 나눴어요', 'color:#2F7D46;opacity:0', 'x1') + box(51, 66, 378, 180, '#fff') + [['교통', BLUE], ['숙소', GREEN], ['식비', GOLD]].map(function (k, i) { return part('m' + i, 54 + i * 124, 69, 124, 174, 'background:' + k[1] + 'd9', mid(66, 26, k[0])); }).join(''); }, go: function (A) {
      A('m0', fr([0, T(0, 0)])); A('m1', go2(T(-62, 18), T(0, 0), .3, .52)); A('m2', go2(T(24, -16), T(0, 0), .3, .52)); A('x0', show(.5, 1)); A('x1', show(.52)); } },
    onepager: { html: function () { return sheets() + onePage(); }, go: function (A) { gather(A, 5200, .16); } },
    actiontitle: { html: function () { return box(40, 16, 400, 268, '#fff') + text(66, 30, 32, '여행 비용', 'color:#7C8A94', 'x0') + text(66, 30, 32, '숙소가 가장 비싸요', '', 'x1') + [['교통', 48], ['숙소', 128], ['식비', 40]].map(function (b, i) { return bar(92 + i * 112, 234 - b[1], 76, b[1], GREY) + (i === 1 ? bar(92 + i * 112, 234 - b[1], 76, b[1], RED, 'hot') : '') + text(110 + i * 112, 240, 20, b[0]); }).join('') + bar(66, 234, 348, 4, INK); }, go: function (A) {
      A('x0', fr([0, op(1, T(0, 0))], [.24, op(1, T(0, 0))], [.32, op(0, T(0, -20))])); A('x1', rise(.32, 24)); A('hot', wipe(.44, .62, 'up')); } },
    combo_doc: { html: function () { return sheets() + onePage(); }, go: function (A) { gather(A, 7000, .1); A('c', go2(T(0, 0), T(0, -150), .5, .66), 7000); ['q0', 'q1', 'q2'].forEach(function (q) { A(q, go2(T(0, 0), T(0, 56), .5, .66), 7000); }); } },

    /* tables and charts */
    tableplain: { html: function () { return box(120, 12, 240, 276, '#fff', '', [['쓴 곳', '돈']].concat(SPENT).map(function (r, i) { return (i ? '' : bar(0, 0, 234, 38, PALE)) + text(26, 5 + i * 38, 19, r[0]) + text(140, 5 + i * 38, 19, i ? r[1] + '만' : r[1]) + bar(0, 37 + i * 38, 234, 2, GREY); }).join('')); }, go: none },
    pivot: { html: function () { return KINDS.map(function (k, i) { return part('r' + i, 92, 24 + i * 88, 296, 68, 'background:#fff', text(222, 15, 26, SUM[i] + '만', '', '')); }).join('') + SPENT.map(function (r, i) { return chip('c' + i, 28, 16 + i * 46, r); }).join(''); }, go: function (A) {
      var seen = {}; SPENT.forEach(function (r, i) { var row = KINDS.indexOf(r[0]), col = seen[row] = (seen[row] === undefined ? 0 : 1); A('c' + i, go2(T(0, 0), T(74 + col * 104, 40 + row * 88 - 16 - i * 46), .16 + i * .03, .42 + i * .03)); }); each(3, function (i) { A('r' + i, rise(.6 + i * .05, 0)); }); } },
    condformat: { html: function () { return text(90, 10, 22, '10만 원이 넘으면 빨갛게') + box(88, 52, 304, 236, '#fff', '', [['교통', '6만'], ['식비', '12만'], ['숙소', '9만'], ['간식', '3만']].map(function (r, i) { return (i === 1 || i === 3 ? part('h' + i, 0, i * 58, 298, 56, 'background:#F0917F;opacity:0') : '') + text(28, 12 + i * 58, 24, r[0]) + text(196, 12 + i * 58, 24, r[1], '', i === 3 ? 'v0' : '') + (i === 3 ? text(196, 12 + i * 58, 24, '11만', '', 'v1') : '') + bar(0, 56 + i * 58, 298, 2, GREY); }).join('')); }, go: function (A) {
      A('h1', show(.16)); A('v0', show(.42, 1)); A('v1', show(.42)); A('h3', show(.52)); } },
    gantt: { html: function () { return ['1주', '2주', '3주', '4주'].map(function (s, i) { return text(146 + i * 78, 20, 19, s, 'color:#4A6578') + bar(136 + i * 78, 54, 2, 226, GREY); }).join('') + gantt(40, 66, 312, [['숙소 예약', 0, .3], ['표 예매', .18, .5], ['장보기', .55, .85], ['짐 싸기', .78, 1]], 56); }, go: function (A) { each(4, function (i) { A('g' + i, wipe(.08 + i * .14, .24 + i * .14)); }); } },
    waterfall: { html: function () { return [['회비', 50, 200, BLUE, '40만'], ['교통', 50, 40, RED, '-8만'], ['숙소', 90, 80, RED, '-16만'], ['식비', 170, 50, RED, '-10만'], ['남은 돈', 220, 30, GREEN, '6만']].map(function (b, i) { var x = 34 + i * 86; return bar(x, b[1], 68, b[2], b[3], 'w' + i) + part('v' + i, x, i === 0 || i === 4 ? b[1] - 28 : b[1] + b[2] / 2 - 13, 68, 28, '', mid(0, 18, b[4])) + part('', x - 8, 258, 84, 30, '', mid(0, 18, b[0])); }).join('') + bar(26, 250, 428, 4, INK); }, go: function (A) {
      each(5, function (i) { A('w' + i, wipe(.05 + i * .12, .15 + i * .12, i === 0 || i === 4 ? 'up' : 'down')); A('v' + i, show(.15 + i * .12)); }); } },
    funnel: { html: function () { return [['초대 12명', 0, 40, BLUE], ['답장 10명', 40, 80, GOLD], ['참가 8명', 80, 120, GREEN]].map(function (f, i) { return part('f' + i, 40, 18 + i * 92, 400, 84, '', '<svg width="400" height="84" viewBox="0 0 400 84"><path d="M' + f[1] + ' 0h' + (400 - f[1] * 2) + 'l-40 84H' + f[2] + 'z" fill="' + f[3] + '"/></svg>' + mid(22, 26, f[0])); }).join(''); }, go: function (A) { each(3, function (i) { A('f' + i, wipe(.06 + i * .16, .2 + i * .16, 'down')); }); } },
    heatmap: { html: function () { var V = [[1, 0, 1, 1, 2, 3, 2], [1, 1, 0, 2, 3, 5, 3], [0, 1, 1, 1, 2, 3, 3], [1, 0, 2, 1, 1, 2, 4]], C = ['#F7EFE6', '#F9D9CC', '#F4B7A3', '#EE937A', '#E06A4C', '#C4422C']; return ['월', '화', '수', '목', '금', '토', '일'].map(function (d, i) { return text(94 + i * 52, 14, 20, d); }).join('') + V.map(function (row, y) { return text(28, 58 + y * 58, 19, (y + 1) + '주') + part('h' + y, 80, 50 + y * 58, 364, 50, '', row.map(function (v, x) { return bar(x * 52, 0, 46, 50, C[v]); }).join('')); }).join('') + part('best', 336, 104, 54, 58, 'border:5px solid ' + INK); }, go: function (A) { each(4, function (i) { A('h' + i, rise(.06 + i * .08, 20)); }); A('best', fr([0, { opacity: 0, transform: 'scale(1.8)' }], [.48, { opacity: 0, transform: 'scale(1.8)' }, OUT], [.58, { opacity: 1, transform: 'scale(1)' }])); } },
    combo_chart: { html: function () { return text(30, 16, 20, '쓴 돈') + KINDS.map(function (k, i) { return part('r' + i, 30, 56 + i * 76, 176, 62, 'background:' + KIND[k], text(14, 15, 21, k) + text(108, 12, 25, SUM[i] + '만')); }).join('') + text(236, 16, 20, '준비') + gantt(236, 66, 122, [['예약', 0, .4], ['장보기', .35, .75], ['짐 싸기', .7, 1]], 76); }, go: function (A) { each(3, function (i) { A('r' + i, rise(.06 + i * .07, 30), 7000); A('g' + i, wipe(.42 + i * .1, .54 + i * .1), 7000); }); } },

    /* letters and layout */
    typeplain: { html: function () { return card(threeLines()); }, go: none },
    serif: { html: function () { return svg('', '<path d="M146 60h188v48l-9 0q-5-30-32-30h-34v146q0 16 28 18v8h-94v-8q28-2 28-18V78h-34q-27 0-32 30h-9z" fill="' + INK + '"/>') + svg('m', [[150, 96], [330, 96], [240, 244]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="27" fill="none" stroke="' + RED + '" stroke-width="7"/>'; }).join('')); }, go: function (A) { A('m', show(.2)); } },
    sans: { html: function () { return svg('', rect(146, 60, 188, 36, INK) + rect(222, 60, 36, 190, INK)) + svg('m', [[150, 80], [330, 80], [240, 244]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="27" fill="none" stroke="#2F7D46" stroke-width="7"/>'; }).join('')); }, go: function (A) { A('m', show(.36)); } },
    tracking: { html: function () { return ['봄', '바', '다', '로'].map(function (c, i) { return text(90 + i * 76, 92, 82, c, '', 'k' + i); }).join(''); }, go: function (A) { each(4, function (i) { A('k' + i, go2(T((i - 1.5) * 36, 0), T(0, 0), .22, .52)); }); } },
    leading: { html: function () { return ['바다까지 두 시간', '기차를 타고', '봄을 보러 가요'].map(function (s, i) { return text(96, 110 + i * 22, 38, s, '', 'l' + i); }).join(''); }, go: function (A) { each(3, function (i) { A('l' + i, go2(T(0, 0), T(0, (i - 1) * 46), .22, .5)); }); } },
    hierarchy: { html: function () { return card(threeLines()); }, go: function (A) { A('l0', go2(T(0, 0), T(0, -36, 1.95), .14, .34)); A('l1', go2(T(0, 0), T(0, 28, 1.05), .28, .46)); A('l2', go2(T(0, 0), T(0, 46, .74), .4, .56)); } },
    grid: { html: function () { return each(3, function (i) { return bar(51 + i * 132, 0, 114, 300, '#55B6CB40', 'g' + i); }).join('') + each(6, function (i) { return box(51 + (i % 3) * 132, 34 + Math.floor(i / 3) * 122, 114, 106, [BLUE, GOLD, GREEN, RED, GREEN, BLUE][i], 'p' + i); }).join(''); }, go: function (A) {
      var M = [[-26, 14, -7], [12, -18, 5], [18, 16, 8], [16, 18, 6], [-20, -12, -5], [-10, 20, -8]]; each(3, function (i) { A('g' + i, show(.16)); });
      M.forEach(function (m, i) { A('p' + i, go2({ transform: 'translate(' + m[0] + 'px,' + m[1] + 'px) rotate(' + m[2] + 'deg)' }, { transform: 'translate(0px,0px) rotate(0deg)' }, .3, .56)); }); } },
    eyeflow: { html: function () { return card(text(28, 20, 34, '강릉 봄 소풍') + bar(28, 88, 180, 142, BLUE) + text(230, 100, 24, '4월 10일') + part('', 232, 180, 136, 50, 'background:' + GOLD, mid(9, 22, '신청하기'))) + svg('tr', '<path d="M70 86H350L130 176L262 232" fill="none" stroke="' + RED + '" stroke-width="7" stroke-dasharray="4 12" stroke-linecap="round"/>') + part('d', 52, 68, 36, 36, 'border-radius:50%;background:' + RED + ';border:5px solid #fff'); }, go: function (A) {
      A('tr', show(.04)); A('d', fr([0, T(0, 0)], [.08, T(0, 0), IO], [.28, T(280, 0), IO], [.46, T(60, 90), IO], [.66, T(192, 146)])); } },
    combo_type: { html: function () { return card(threeLines() + bar(18, 34, 6, 186, '#55B6CB', 'g0')); }, go: function (A) {
      A('l0', fr([0, T(0, 0)], [.1, T(0, 0), IO], [.24, T(0, -36, 1.95)]), 7000); A('l1', fr([0, T(0, 0)], [.24, T(0, 0), IO], [.36, T(0, 0, 1.05)], [.46, T(0, 0, 1.05), IO], [.6, T(0, 28, 1.05)]), 7000); A('l2', fr([0, T(0, 0)], [.24, T(0, 0), IO], [.36, T(0, 6, .74)], [.46, T(0, 6, .74), IO], [.6, T(0, 50, .74)]), 7000); A('g0', show(.9), 7000); } },

    /* styles */
    flat: { html: function () { return sheetOf('', view(FULL)) + sprite('player', 190, 176, 4); }, go: none },
    minimal: { html: function () { return sheetOf('', rect(0, 0, 480, 300, '#F8F4EA') + rect(70, 216, 340, 5, INK)) + bar(0, 0, 480, 300, FULL.sky, 'k') + svg('sun', '<circle cx="104" cy="66" r="32" fill="#FFC05C"/>') + svg('h', '<path d="' + HILLS + '" fill="#8FBF9A"/>') + svg('s', rect(0, 198, 480, 40, FULL.sea) + rect(0, 236, 480, 64, FULL.sand)) + parasol('p'); }, go: function (A) {
      ['p', 'h', 's', 'k'].forEach(function (n, i) { A(n, fr([0, { opacity: 1 }], [.12 + i * .11, { opacity: 1 }], [.2 + i * .11, { opacity: 0 }])); }); A('sun', go2(T(0, 0), T(176, 44), .56, .74)); } },
    retro: { html: function () { return sheetOf('', view(FULL)) + sheetOf('o', old()); }, go: function (A) { A('o', wipe(.18, .5)); } },
    isometric: { html: function () { return town(); }, go: function (A) { each(9, function (i) { A('t' + i, rise(.03 + i * .025, -50)); }); each(3, function (i) { A('h' + i, rise(.34 + i * .1, -90)); }); } },
    duotone: { html: function () { return sheetOf('', view(FULL)) + sheetOf('o', view({ sky: '#FFE06B', sun: '#FFF3B8', hill: '#1F3F94', sea: '#4A62A0', sand: '#E3C873' })); }, go: function (A) { A('o', wipe(.18, .5)); } },
    glass: { html: function () { return sheetOf('', view(FULL)) + part('g', 90, 84, 300, 132, 'border-radius:20px;background:#ffffff66;border:2px solid #fffc;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)', mid(38, 34, '강릉 봄 소풍')); }, go: function (A) { A('g', rise(.12, 60, .2)); } },
    cutout: { html: function () { return part('', 0, 0, 480, 300, CHECK) + sheetOf('bg', view(FULL)) + sprite('player', 144, 62, 8); }, go: function (A) { A('bg', fr([0, { clipPath: 'inset(0 0 0 0)' }], [.2, { clipPath: 'inset(0 0 0 0)' }, IO], [.52, { clipPath: 'inset(0 0 0 100%)' }])); } },
    inpaint: { html: function () { return sheetOf('', view(FULL)) + sprite('player', 110, 164, 5) + part('pa', 0, 0, 480, 300, '', parasol('')) + part('m', 280, 108, 152, 184, 'border-radius:34px;background:#E9785Eb0;border:4px dashed #fff'); }, go: function (A) {
      A('m', fr([0, { clipPath: 'inset(0 0 100% 0)', opacity: 1 }], [.12, { clipPath: 'inset(0 0 100% 0)', opacity: 1 }, IO], [.38, { clipPath: 'inset(0 0 0% 0)', opacity: 1 }], [.52, { clipPath: 'inset(0 0 0% 0)', opacity: 1 }], [.62, { clipPath: 'inset(0 0 0% 0)', opacity: 0 }])); A('pa', fr([0, { opacity: 1 }], [.5, { opacity: 1 }], [.54, { opacity: 0 }])); } },
    combo_style: { html: function () { return part('', 0, 0, 480, 300, CHECK) + sheetOf('bg', view(FULL)) + sheetOf('o', old(), 'opacity:0') + sprite('player', 156, 92, 7); }, go: function (A) { A('bg', fr([0, { clipPath: 'inset(0 0 0 0)' }], [.12, { clipPath: 'inset(0 0 0 0)' }, IO], [.34, { clipPath: 'inset(0 0 0 100%)' }]), 7000); A('o', fr([0, op(0, T(0, 300))], [.5, op(1, T(0, 300)), OUT], [.68, op(1, T(0, 0))]), 7000); } },

    /* making files */
    upscale: { html: function () { return part('s', 200, 110, 80, 80, 'overflow:hidden;background:#CDE9F6', sprite('player', 4, 4, 3, '', 'filter:blur(1.2px)')) + part('b', 110, 20, 260, 260, 'overflow:hidden;background:#CDE9F6', sprite('player', 10, 10, 10, '', '')); }, go: function (A) {
      A('s', go2(T(0, 0), T(0, 0, 3.25), .16, .42)); A('b', wipe(.52, .74)); } },
    vector: { html: function () { return [['픽셀', 'a', '<g fill="' + RED + '">' + each(8, function (y) { return each(8, function (x) { var d = Math.hypot(x - 3.5, y - 3.5); return d < 3.9 ? rect(x * 5, y * 5, 5.2, 5.2, RED) : ''; }).join(''); }).join('') + '</g>'], ['벡터', 'b', '<circle cx="20" cy="20" r="19.5" fill="' + RED + '"/>']].map(function (v, i) { return part('', 30 + i * 220, 20, 200, 216, 'background:#fff;border:3px solid ' + INK + ';overflow:hidden', part(v[1], 77, 84, 40, 40, '', '<svg width="40" height="40" viewBox="0 0 40 40">' + v[2] + '</svg>')) + part('', 30 + i * 220, 242, 200, 40, '', mid(2, 24, v[0])); }).join(''); }, go: function (A) { ['a', 'b'].forEach(function (n) { A(n, go2({ transform: 'translate(0px,0px) scale(1)' }, { transform: 'translate(34px,34px) scale(6.4)' }, .16, .6)); }); } },
    bleed: { html: function () { return part('p', 96, 6, 288, 288, 'background:' + BLUE, mid(108, 44, '강릉', 'color:#fff')) + part('l', 116, 26, 248, 248, 'border:4px dashed ' + INK); }, go: function (A) { A('l', fr([0, { opacity: 1 }], [.6, { opacity: 1 }], [.66, { opacity: 0 }])); A('p', fr([0, { clipPath: 'inset(0px)' }], [.44, { clipPath: 'inset(0px)' }, IO], [.58, { clipPath: 'inset(20px)' }])); } }
  });
})(typeof window !== 'undefined' ? window : globalThis);
