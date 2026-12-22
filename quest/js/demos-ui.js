/* Moving pictures for screens: bars, pop-ups, states, gestures and how a screen is planned. Parts and rules: demos.js. */
(function (root) {
  'use strict';
  var Demos = root.QuestDemos, K = Demos.kit;
  var fr = K.fr, T = K.T, show = K.show, part = K.part, text = K.text, svg = K.svg, rect = K.rect, sprite = K.sprite, tap = K.tap, tapAt = K.tapAt, op = K.op, each = K.each, pop = K.pop, drawn = K.drawn, stroke = K.stroke;
  var pic = K.pic, seen = K.seen, phone = K.phone, row = K.row, OUT = K.OUT, IO = K.IO, STEP = K.STEP, INK = K.INK, GOLD = K.GOLD, RED = K.RED, GREEN = K.GREEN, BLUE = K.BLUE, GREY = K.GREY, PALE = K.PALE;
  var SLATE = '#4A6578', HOT = '#C23B26', DONE = '#3E9B5F', HUE = [GOLD, GREEN, BLUE, RED];
  function mid(y, size, s, css, a) { return text(0, y, size, s, 'right:0;text-align:center;' + (css || ''), a); }
  function box(a, x, y, w, h, bg, inner, css) { return part(a, x, y, w, h, 'background:' + bg + ';border:4px solid ' + INK + ';' + (css || ''), inner); }
  function btn(a, x, y, w, h, s, size, bg, css) { return part(a, x, y, w, h, 'background:' + (bg || GOLD) + ';' + (css || ''), mid((h - size * 1.4) / 2, size, s, bg === INK || bg === DONE || bg === HOT ? 'color:#fff' : '')); }
  function icon(d, x, y, s, fill, line, a) { return part(a, x, y, s, s, '', '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || INK) + '" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/></svg>'); }
  var HEART = 'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7-10 13z', SAVE = 'M6 3h12v18l-6-5-6 5z', BELL = 'M5 17h14l-2-3v-4a5 5 0 0 0-10 0v4zM10 20.500h4', SHARE = 'M12 15V3M8 6.500 12 3l4 3.500M5 11v10h14V11', BACK = 'M15 4 7 12l8 8', TICK = 'M4 13l5 5L20 6', NOWIFI = 'M2 9q10-9 20 0M6 13.500q6-5 12 0M10 18q2-1.500 4 0M4 3l16 18', CAL = 'M3 5h18v16H3zM3 10h18M8 2v5M16 2v5';
  function mouse(a) { return '<svg data-a="' + a + '" width="34" height="44" viewBox="0 0 17 22" style="left:0;top:0"><path d="M1 1v16l4-4 3 7 3-1.500-3-6.500h6z" fill="#fff" stroke="' + INK + '" stroke-width="1.800" stroke-linejoin="round"/></svg>'; }
  function cut(p, q, side) { var a = { clipPath: 'inset(0 0 100% 0)' }; return fr([0, a], [p, a, OUT], [q, { clipPath: 'inset(0 0 0% 0)' }]); }
  function list(a, y) { return part(a, 0, y, 170, 420, '', each(8, function (i) { return row(i * 50, HUE[i % 4]); }).join('')); }

  /* ---------- the inn screen: as a wireframe, or in colour ---------- */
  function wire() {
    var b = 'border:3px solid ' + GREY + ';';
    return part('q0', 12, 12, 146, 92, b, '<svg width="140" height="86"><path d="M0 0 140 86M140 0 0 86" stroke="' + GREY + '" stroke-width="3"/></svg>') + part('q1', 12, 118, 96, 16, 'background:' + GREY) + part('q2', 12, 148, 146, 8, 'background:' + PALE) + part('q3', 12, 166, 146, 8, 'background:' + PALE) + part('q4', 12, 184, 92, 8, 'background:' + PALE) + part('q5', 12, 220, 146, 40, b, part('', 38, 13, 64, 9, 'background:' + GREY));
  }
  function inn(c) { return pic('sea', 12, 12, 146, 92) + text(12, 110, 20, '바다 앞 방') + text(12, 142, 16, '걸어서 3분', 'color:' + SLATE) + text(12, 168, 16, '여덟 명까지', 'color:' + SLATE) + btn('', 12, 218, 146, 44, '예약하기', 18, c || GOLD); }

  Demos.add({
    /* moving between screens */
    topbar: { html: function () {
      return phone(list('pg', 54) + part('', 0, 0, 170, 48, 'background:#fff;border-bottom:4px solid ' + INK, icon(BACK, 8, 11, 24) + mid(9, 18, '강릉 소풍') + icon(SHARE, 138, 10, 24)) + part('hl', 0, 0, 170, 50, 'border:6px solid ' + HOT + ';border-radius:14px 14px 0 0;opacity:0')) + text(346, 14, 24, '늘 여기에', 'color:' + HOT + ';opacity:0', 'nt'); },
    go: function (A) { A('pg', fr([0, T(0, 0)], [.2, T(0, 0), IO], [.45, T(0, -150)], [.58, T(0, -150), IO], [.84, T(0, 0)])); A('hl', show(.08)); A('nt', show(.1)); } },

    tabs: { html: function () {
      return phone(text(12, 6, 17, '강릉 1박 2일') + part('', 0, 70, 170, 4, 'background:' + PALE) + text(18, 38, 18, '1일차') + text(102, 38, 18, '2일차') + part('u', 0, 68, 85, 6, 'background:' + HOT) +
        part('v', 0, 82, 340, 192, '', part('', 0, 0, 170, 192, '', pic('train', 12, 4, 146, 82) + pic('cup', 12, 94, 146, 82)) + part('', 170, 0, 170, 192, '', pic('sea', 12, 4, 146, 82) + pic('fire', 12, 94, 146, 82))) + tap(128, 52) + tap(42, 52, 'tb')); },
    go: function (A) { A('tap', tapAt(.16)); A('tb', tapAt(.56)); A('u', fr([0, T(0, 0)], [.2, T(0, 0), OUT], [.32, T(85, 0)], [.6, T(85, 0), OUT], [.72, T(0, 0)])); A('v', fr([0, T(0, 0)], [.2, T(0, 0), OUT], [.34, T(-170, 0)], [.6, T(-170, 0), OUT], [.74, T(0, 0)])); } },

    breadcrumb: { html: function () {
      var gt = function (a, x) { return text(x, 32, 32, '›', 'color:' + GREY + ';opacity:0', a); };
      return box('', 16, 16, 448, 268, '#fff', '') + text(40, 34, 30, '홈') + gt('g1', 82) + text(108, 34, 30, '여행', 'opacity:0', 'c1') + gt('g2', 178) + text(204, 34, 30, '강릉', 'opacity:0', 'c2') + part('', 20, 88, 440, 4, 'background:' + PALE) +
        ['홈', '여행', '강릉'].map(function (s, i) { return part('p' + i, 40, 106, 400, 160, 'opacity:0', text(0, 0, 38, ['어디로 갈까?', '여행지 고르기', '강릉 소풍'][i]) + each(3, function (j) { return i === 2 ? pic(['train', 'sea', 'fire'][j], j * 136, 66, 126, 90) : part('', j * 136, 66, 126, 90, 'background:' + (i ? [BLUE, GREEN, GOLD][j] : PALE)); }).join('')); }).join('') + tap(136, 56, 'tb'); },
    go: function (A) {
      var ms = 6400, r = .5; A('g1', show(.2), ms, r); A('c1', show(.2), ms, r); A('g2', fr([0, op(0)], [.42, op(0)], [.45, op(1)], [.76, op(1)], [.79, op(0)]), ms, r); A('c2', fr([0, op(0)], [.42, op(0)], [.45, op(1)], [.76, op(1)], [.79, op(0)]), ms, r);
      A('p0', seen(0, .2), ms, r); A('p1', fr([0, op(0)], [.2, op(1), STEP], [.42, op(0), STEP], [.76, op(1), STEP], [1, op(1)]).map(function (k, i) { return i ? k : Object.assign(k, { easing: STEP }); }), ms, r); A('p2', seen(.42, .76), ms, r); A('tb', tapAt(.7), ms, r); } },

    /* things that float */
    tooltip: { html: function () {
      return [HEART, SHARE, SAVE].map(function (d, i) { return box('b' + i, 64 + i * 126, 150, 100, 100, '#fff', icon(d, 20, 20, 52)); }).join('') + [['t1', 240, '공유하기'], ['t2', 366, '저장하기']].map(function (t) { return part(t[0], t[1] - 82, 66, 164, 72, 'opacity:0;transform-origin:82px 72px', part('', 0, 0, 164, 56, 'border-radius:10px;background:' + INK, mid(9, 27, t[2], 'color:#fff')) + part('', 71, 44, 22, 22, 'transform:rotate(45deg);background:' + INK)); }).join('') + mouse('m'); },
    go: function (A) {
      var ms = 5200; A('m', fr([0, T(40, 262)], [.06, T(40, 262), IO], [.22, T(246, 206)], [.52, T(246, 206), IO], [.66, T(372, 206)]), ms);
      A('t1', fr([0, op(0, T(0, 8))], [.3, op(0, T(0, 8)), OUT], [.35, op(1, T(0, 0))], [.53, op(1, T(0, 0))], [.56, op(0, T(0, 0))]), ms); A('t2', fr([0, op(0, T(0, 8))], [.74, op(0, T(0, 8)), OUT], [.79, op(1, T(0, 0))]), ms); } },

    popover: { html: function () {
      return box('', 16, 16, 448, 268, '#fff', part('', 0, 0, 440, 70, 'background:' + PALE) + text(20, 13, 30, '강릉 소풍') + part('', 0, 90, 440, 170, '', each(3, function (i) { return part('', 20, i * 54, 240 - i * 40, 26, 'background:' + PALE); }).join(''))) + part('', 386, 22, 60, 60, 'border-radius:50%;overflow:hidden;background:' + GOLD + ';border:4px solid ' + INK, sprite('friend', -8, -2, 2.800)) +
        part('po', 238, 98, 214, 168, 'opacity:0;transform-origin:178px 0', part('', 166, -10, 24, 24, 'transform:rotate(45deg);background:#fff;border:4px solid ' + INK) + box('', 0, 0, 214, 168, '#fff', part('hv', 0, 0, 206, 52, 'background:' + GOLD + ';opacity:0') + ['내 정보', '알림 설정', '나가기'].map(function (s, i) { return text(20, 7 + i * 53, 26, s); }).join('')) + part('', 169, 0, 18, 4, 'background:#fff')) + tap(416, 52) + tap(400, 178, 'tb'); },
    go: function (A) {
      A('tap', tapAt(.14)); A('po', fr([0, op(0, T(0, 0, .7))], [.2, op(0, T(0, 0, .7)), OUT], [.3, op(1, T(0, 0, 1))])); A('hv', fr([0, op(0, T(0, 0))], [.4, op(0, T(0, 0))], [.43, op(1, T(0, 0))], [.52, op(1, T(0, 0)), OUT], [.6, op(1, T(0, 53))])); A('tb', tapAt(.66)); } },

    dropdown: { html: function () {
      return text(80, 12, 28, '몇 명이 가나요?') + box('', 80, 58, 320, 62, '#fff', text(20, 7, 29, '고르기', 'color:#7F9098', 'v0') + text(20, 7, 29, '8명', 'opacity:0', 'v1') + part('ar', 264, 11, 32, 32, '', '<svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 8l8 9 8-9" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>')) +
        box('ls', 80, 116, 320, 172, '#fff', part('hv', 0, 0, 312, 55, 'background:' + GOLD) + ['2명', '4명', '8명'].map(function (s, i) { return text(20, 6 + i * 55, 29, s); }).join('')) + tap(360, 90) + tap(250, 258, 'tb'); },
    go: function (A) {
      var ms = 5600, r = .5, c = { clipPath: 'inset(0 0 100% 0)' }, o = { clipPath: 'inset(0 0 0% 0)' }; A('tap', tapAt(.12), ms, r); A('ls', fr([0, c], [.18, c, OUT], [.3, o], [.7, o, OUT], [.76, c]), ms, r); A('ar', fr([0, { transform: 'rotate(0deg)' }], [.18, { transform: 'rotate(0deg)' }, OUT], [.28, { transform: 'rotate(180deg)' }], [.7, { transform: 'rotate(180deg)' }, OUT], [.78, { transform: 'rotate(0deg)' }]), ms, r);
      A('hv', fr([0, T(0, 0)], [.34, T(0, 0), OUT], [.4, T(0, 55)], [.46, T(0, 55), OUT], [.52, T(0, 110)]), ms, r); A('tb', tapAt(.6), ms, r); A('v0', seen(0, .7), ms, r); A('v1', show(.7), ms, r); } },

    /* things that hold content */
    card: { html: function () {
      function inner(i) { return pic(['sea', 'room', 'fire'][i], 0, 0, 132, 100, i ? '' : 'a0') + text(12, 108, 22, ['바다 앞', '시장 옆', '숲속'][i], '', i ? '' : 'a1') + text(12, 144, 18, ['걸어서 3분', '걸어서 5분', '차로 10분'][i], 'color:' + SLATE, i ? '' : 'a2'); }
      return [0, 1, 2].map(function (i) { return part('k' + i, 16 + i * 154, 54, 140, 192, '', part(i ? '' : 'fm', 0, 0, 140, 192, 'background:#fff;border:4px solid ' + INK + ';box-shadow:6px 8px 0 #18242F2E') + part('', 4, 4, 132, 184, '', inner(i))); }).join(''); },
    go: function (A) {
      function from(x, y) { return fr([0, op(0, T(x, y))], [.03, op(0, T(x, y)), OUT], [.12, op(1, T(x * .8, y * .8))], [.22, op(1, T(x * .8, y * .8)), IO], [.38, op(1, T(0, 0))]); }
      A('a0', from(-110, -50)); A('a1', from(130, 0)); A('a2', from(-120, 40)); A('fm', fr([0, op(0, T(0, 0, 1))], [.34, op(0, T(0, 0, 1)), OUT], [.42, op(1, T(0, 0, 1))])); A('k0', fr([0, T(154, 0)], [.52, T(154, 0), IO], [.66, T(0, 0)]));
      A('k1', fr([0, op(0, T(0, 90))], [.6, op(0, T(0, 90)), OUT], [.74, op(1, T(0, 0))])); A('k2', fr([0, op(0, T(0, 90))], [.66, op(0, T(0, 90)), OUT], [.8, op(1, T(0, 0))])); } },

    chip: { html: function () {
      var L = ['맛집', '카페', '바다']; function chips(on) { return L.map(function (s, i) { return part('', 24 + i * 146, 16, 134, 54, 'border-radius:27px;border:4px solid ' + INK + ';background:' + (on ? INK : '#fff'), mid(4, 26, s, on ? 'color:#fff' : '')); }); }
      return chips(false).join('') + part('o1', 0, 0, 480, 80, 'opacity:0', chips(true)[1]) + part('o2', 0, 0, 480, 80, 'opacity:0', chips(true)[2]) + ['soup', 'cup', 'sea', 'sea', 'soup', 'cup'].map(function (k, i) { return part('c' + i, 24 + i % 3 * 146, 88 + Math.floor(i / 3) * 104, 134, 92, 'overflow:hidden;border:4px solid ' + INK, k === 'soup' ? '<svg width="126" height="84" viewBox="0 0 126 84">' + rect(0, 0, 126, 84, '#FBE6C8') + '<path d="M24 38h78q-4 34-39 34T24 38z" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/><path d="M50 28q-6-8 0-16M72 28q-6-8 0-16" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></svg>' : pic(k, 0, 0, 126, 84)); }).join('') + tap(388, 44) + tap(240, 44, 'tb'); },
    go: function (A) {
      var ms = 5600; A('tap', tapAt(.14), ms); A('tb', tapAt(.56), ms); A('o2', seen(.2, .62), ms); A('o1', show(.6), ms);
      ['soup', 'cup', 'sea', 'sea', 'soup', 'cup'].forEach(function (k, i) { var a = k === 'sea' ? 1 : .14, b = k === 'cup' ? 1 : .14; A('c' + i, fr([0, op(1)], [.2, op(1)], [.27, op(a)], [.62, op(a)], [.69, op(b)]), ms); }); } },

    badge: { html: function () {
      return part('ic', 170, 96, 140, 140, 'border-radius:32px;background:' + BLUE + ';border:5px solid ' + INK + ';transform-origin:70px 70px', icon(BELL, 25, 24, 80, '#fff')) + ['1', '2', '3'].map(function (n, i) { return part('n' + i, 270, 66, 66, 66, 'opacity:0;border-radius:50%;background:' + HOT + ';border:5px solid #fff', mid(3, 34, n, 'color:#fff')); }).join('') +
        ['민트', '하늘', '세모'].map(function (n, i) { return box('m' + i, 90, 12, 300, 50, '#fff', mid(1, 25, '새 댓글이 왔어요'), 'opacity:0'); }).join(''); },
    go: function (A) {
      var ms = 5600, t = [.12, .4, .68]; t.forEach(function (s, i) { A('m' + i, fr([0, op(0, T(0, -70))], [s - .07, op(0, T(0, -70)), OUT], [s, op(1, T(0, 0))], [s + .08, op(1, T(0, 0)), 'ease-in'], [s + .13, op(0, T(0, 60))]), ms); var p = pop(s + .11, .07); if (i < 2) p[p.length - 1] = Object.assign({ offset: 1 }, op(1, T(0, 0, 1))); A('n' + i, p, ms); });
      A('ic', fr.apply(null, [[0, { transform: 'rotate(0deg)' }]].concat(t.reduce(function (L, s) { return L.concat([[s + .1, { transform: 'rotate(0deg)' }], [s + .125, { transform: 'rotate(-9deg)' }], [s + .15, { transform: 'rotate(8deg)' }], [s + .175, { transform: 'rotate(0deg)' }]]); }, []))), ms); } },

    /* waiting, empty, wrong */
    spinner: { html: function () {
      return btn('b', 90, 100, 300, 100, '결제하기', 40, GOLD, 'border:5px solid ' + INK) + btn('w', 90, 100, 300, 100, '', 40, GOLD, 'opacity:0;border:5px solid ' + INK) + part('sp', 206, 116, 68, 68, 'opacity:0', part('s', 0, 0, 68, 68, 'border-radius:50%;border:10px solid #fff;border-top-color:' + INK)) + part('ok', 90, 100, 300, 100, 'opacity:0;background:' + DONE + ';border:5px solid ' + INK, icon(TICK, 52, 18, 54, '', '#fff') + text(124, 17, 40, '완료', 'color:#fff')) + tap(300, 160) + mid(226, 26, '잠깐만 기다려 주세요', 'opacity:0;color:' + SLATE, 'h'); },
    go: function (A) { var ms = 5200, r = .5; A('b', [T(0, 0), T(0, 0)], ms, r); A('tap', tapAt(.12), ms, r); A('w', show(.2), ms, r); A('sp', seen(.2, .72), ms, r); A('s', fr([0, { transform: 'rotate(0deg)' }], [.2, { transform: 'rotate(0deg)' }], [.72, { transform: 'rotate(1440deg)' }]), ms, r); A('h', seen(.22, .72), ms, r); A('ok', show(.72), ms, r); } },

    empty: { html: function () {
      return phone(text(12, 8, 18, '내 일정') + part('', 0, 42, 170, 4, 'background:' + PALE) + part('em', 0, 46, 170, 228, '', part('fl', 53, 14, 64, 64, '', icon(CAL, 0, 0, 64, '#EDF2F1', GREY)) + mid(86, 17, '아직 일정이<br>없어요') + btn('', 16, 152, 138, 46, '일정 만들기', 18)) + row(54, GOLD, 'r0') + row(104, GREEN, 'r1') + tap(100, 222)); },
    go: function (A) { var ms = 5600, r = .4; A('fl', fr([0, T(0, 0), 'ease-in-out'], [.15, T(0, -8), 'ease-in-out'], [.3, T(0, 0), 'ease-in-out'], [.45, T(0, -8), 'ease-in-out'], [.6, T(0, 0)]), ms, r); A('tap', tapAt(.54), ms, r); A('em', seen(0, .61), ms, r); A('r0', fr([0, op(0, T(0, 24))], [.63, op(0, T(0, 24)), OUT], [.72, op(1, T(0, 0))]), ms, r); A('r1', fr([0, op(0, T(0, 24))], [.7, op(0, T(0, 24)), OUT], [.79, op(1, T(0, 0))]), ms, r); } },

    disabled: { html: function () {
      return text(80, 12, 28, '이름') + box('', 80, 56, 320, 68, '#fff', text(20, 6, 33, '하', 'opacity:0', 'n0') + text(50, 6, 33, '늘', 'opacity:0', 'n1') + part('cr', 18, 13, 4, 36, 'background:' + INK)) + text(80, 132, 24, '이름을 먼저 써 주세요', 'color:' + HOT, 'h') + part('off', 80, 186, 320, 86, 'background:#CBD6D4', mid(19, 35, '신청하기', 'color:#84949B')) + btn('on', 80, 186, 320, 86, '신청하기', 35, GOLD, 'opacity:0;border:5px solid ' + INK) + tap(300, 240, 'tb'); },
    go: function (A) { var ms = 5000, r = .15; A('n0', show(.4), ms, r); A('n1', show(.5), ms, r); A('cr', fr([0, T(0, 0), STEP], [.4, T(33, 0), STEP], [.5, T(63, 0)]), ms, r); A('h', seen(0, .54), ms, r); A('on', pop(.54, .1), ms, r); A('tb', tapAt(.16), ms, .1); } },

    errorstate: { html: function () {
      return phone(text(12, 8, 18, '강릉 소풍') + part('', 0, 42, 170, 4, 'background:' + PALE) + part('ls', 0, 50, 170, 224, '', each(4, function (i) { return row(i * 52, HUE[i]); }).join('')) + part('er', 0, 46, 170, 228, 'background:#fff;opacity:0', icon(NOWIFI, 57, 10, 56, '', HOT) + mid(72, 18, '인터넷이<br>끊겼어요') + mid(124, 14.500, '와이파이를 봐 주세요', 'color:' + SLATE) + btn('', 22, 164, 126, 46, '다시 하기', 18, INK)) + part('sp', 0, 46, 170, 228, 'background:#fff;opacity:0', part('s', 60, 76, 50, 50, 'border-radius:50%;border:8px solid ' + PALE + ';border-top-color:' + INK)) + tap(100, 236)); },
    go: function (A) { var ms = 5800, r = .4; A('ls', [op(1), op(1)], ms, r); A('er', seen(.14, .62), ms, r); A('tap', tapAt(.55), ms, r); A('sp', seen(.62, .78), ms, r); A('s', [{ transform: 'rotate(0deg)' }, { transform: 'rotate(2160deg)' }], ms, r); } },

    /* fingers and answers */
    swipe: { html: function () {
      return phone(text(12, 10, 17, '내 일정') + row(42, GOLD) + part('', 0, 94, 170, 48, 'background:' + HOT, text(110, 11, 18, '지우기', 'color:#fff')) + part('mv', 0, 94, 170, 48, 'background:#fff', row(1, GREEN)) + row(146, BLUE) + row(196, RED)) + part('f', 268, 106, 44, 44, 'border-radius:50%;border:5px solid ' + INK + ';background:#fffc;opacity:0') + svg('', '<path data-a="ar" d="M126 128H52M70 108 50 128l20 20" fill="none" stroke="' + HOT + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>'); },
    go: function (A) { var g = 'cubic-bezier(.3,0,.2,1)'; A('mv', fr([0, T(0, 0)], [.24, T(0, 0), g], [.44, T(-72, 0)])); A('f', fr([0, op(0, T(0, 0, 1.4))], [.14, op(0, T(0, 0, 1.4))], [.22, op(1, T(0, 0, 1))], [.24, op(1, T(0, 0, 1)), g], [.44, op(1, T(-72, 0, 1))], [.52, op(1, T(-72, 0, 1))], [.58, op(0, T(-72, 0, 1.4))])); A('ar', fr([0, op(0)], [.2, op(0)], [.26, op(1)])); } },

    longpress: { html: function () {
      var P = ['sea', 'cup', 'train', 'fire', 'sea', 'cup', 'train', 'fire', 'sea'], on = [4, 1, 5];
      return phone(text(12, 8, 17, '사진', '', 'h0') + text(12, 8, 17, '사진 고르기', 'opacity:0', 'h1') + P.map(function (k, i) { var x = 6 + i % 3 * 54, y = 44 + Math.floor(i / 3) * 74, j = on.indexOf(i); return part('p' + i, x, y, 50, 70, '', pic(k, 0, 0, 50, 70) + (j < 0 ? '' : part('k' + j, 24, 4, 24, 24, 'opacity:0;border-radius:50%;background:' + DONE, icon(TICK, 4, 4, 16, '', '#fff')))); }).join('')) +
        '<svg width="100" height="100" viewBox="0 0 100 100" style="left:190px;top:103px"><circle data-a="f" cx="50" cy="50" r="20" fill="#fffb" stroke="' + INK + '" stroke-width="5" opacity="0"/><circle data-a="rg" cx="50" cy="50" r="40" fill="none" stroke="' + HOT + '" stroke-width="10" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.02" transform="rotate(-90 50 50)" opacity="0"/></svg>' + text(352, 124, 26, '꾸욱', 'color:' + HOT + ';opacity:0', 'q') + tap(240, 114, 'ta') + tap(294, 188, 'tb'); },
    go: function (A) {
      var ms = 5600; A('f', fr([0, op(0)], [.1, op(0)], [.13, op(1)], [.42, op(1)], [.46, op(0)]), ms); A('rg', fr([0, { strokeDashoffset: 1.02, opacity: 0 }], [.14, { strokeDashoffset: 1.02, opacity: 1 }], [.38, { strokeDashoffset: 0, opacity: 1 }], [.42, { strokeDashoffset: 0, opacity: 0 }]), ms); A('q', seen(.14, .42), ms);
      A('h0', seen(0, .4), ms); A('h1', show(.42), ms); [.4, .58, .72].forEach(function (s, i) { A('k' + i, pop(s, .07), ms); A('p' + [4, 1, 5][i], fr([0, T(0, 0, 1)], [s, T(0, 0, 1), OUT], [s + .06, T(0, 0, .86)]), ms); }); A('ta', tapAt(.53), ms); A('tb', tapAt(.67), ms); } },

    hover: { html: function () {
      return ['sea', 'cup', 'fire'].map(function (k, i) { return part('c' + i, 24 + i * 148, 70, 136, 170, '', part('s' + i, 6, 12, 136, 170, 'background:' + INK + ';opacity:.12;filter:blur(5px)') + part('u' + i, 0, 0, 136, 170, 'background:#fff;border:4px solid ' + INK, pic(k, 0, 0, 128, 104) + text(12, 114, 24, ['바다', '카페', '모닥불'][i]))); }).join('') + mouse('m'); },
    go: function (A) {
      var ms = 5200; A('m', fr([0, T(20, 262)], [.08, T(20, 262), IO], [.24, T(96, 190)], [.46, T(96, 190), IO], [.6, T(246, 190)]), ms);
      function lift(p, q) { return fr.apply(null, [[0, T(0, 0)], [p, T(0, 0), OUT], [p + .08, T(0, -26)]].concat(q ? [[q, T(0, -26), OUT], [q + .08, T(0, 0)]] : [])); } A('u0', lift(.2, .5), ms); A('u1', lift(.55), ms);
      A('s0', fr([0, op(.12, T(0, 0))], [.2, op(.12, T(0, 0))], [.28, op(.34, T(0, 8))], [.5, op(.34, T(0, 8))], [.58, op(.12, T(0, 0))]), ms); A('s1', fr([0, op(.12, T(0, 0))], [.55, op(.12, T(0, 0))], [.63, op(.34, T(0, 8))]), ms); } },

    ripple: { html: function () {
      return part('', 60, 80, 360, 140, 'overflow:hidden;border-radius:20px;background:' + BLUE + ';border:5px solid ' + INK, ['r0', 'r1'].map(function (a, i) { return part(a, (i ? 270 : 86) - 330, 72 - 330, 660, 660, 'border-radius:50%;background:#fff;opacity:0'); }).join('') + mid(34, 44, '예약하기')) + tap(151, 157) + tap(335, 157, 'tb'); },
    go: function (A) { var ms = 4400; A('tap', tapAt(.1), ms, .24); A('tb', tapAt(.54), ms, .24); [.16, .6].forEach(function (s, i) { A('r' + i, fr([0, op(0, T(0, 0, 0))], [s - .002, op(0, T(0, 0, 0))], [s, op(.7, T(0, 0, .02)), 'cubic-bezier(.2,.6,.4,1)'], [s + .2, op(.5, T(0, 0, .85)), 'ease-out'], [s + .3, op(0, T(0, 0, 1))]), ms, .24); }); } },

    micro: { html: function () {
      return svg('', each(10, function (i) { var a = i * Math.PI / 5 - Math.PI / 2; return '<circle data-a="d' + i + '" cx="196" cy="150" r="' + (i % 2 ? 8 : 11) + '" fill="' + HUE[i % 4] + '" opacity="0"/>'; }).join('')) + part('hw', 136, 90, 120, 120, 'transform-origin:60px 66px', icon(HEART, 0, 0, 120, '#fff', INK, 'h0') + icon(HEART, 0, 0, 120, HOT, INK, 'h1')) + part('', 288, 112, 60, 76, 'overflow:hidden', part('n', 0, 0, 60, 152, '', text(0, 0, 54, '7') + text(0, 76, 54, '8', 'color:' + HOT))) + tap(206, 170); },
    go: function (A) {
      var ms = 3600, h = .3; A('tap', tapAt(.2), ms, .6); A('h0', [op(1), op(1)], ms, .6); A('h1', show(h - .01), ms, .6); A('hw', fr([0, T(0, 0, 1)], [h - .06, T(0, 0, 1), 'ease-in'], [h, T(0, 0, .72), OUT], [h + .08, T(0, 0, 1.32), 'ease-in-out'], [h + .16, T(0, 0, .95), 'ease-in-out'], [h + .22, T(0, 0, 1)]), ms, .6);
      each(10, function (i) { var a = i * Math.PI / 5 - Math.PI / 2, x = Math.cos(a), y = Math.sin(a); A('d' + i, fr([0, op(0, T(0, 0))], [h, op(0, T(0, 0))], [h + .01, op(1, T(x * 40, y * 40)), OUT], [h + .16, op(1, T(x * 112, y * 112)), 'ease-in'], [h + .26, op(0, T(x * 122, y * 122))]), ms, .6); }); A('n', fr([0, T(0, 0)], [h + .04, T(0, 0), OUT], [h + .16, T(0, -76)]), ms, .6); } },

    /* planning a screen */
    userflow: { html: function () {
      var S = ['방 보기', '날짜', '결제', '완료'];
      return S.map(function (s, i) { var x = 14 + i * 120; return part('s' + i, x, 62, 92, 140, 'border-radius:12px;border:5px solid ' + INK + ';background:#fff', [pic('sea', 6, 8, 70, 50) + part('', 6, 68, 50, 8, 'background:' + INK) + part('', 6, 104, 70, 18, 'background:' + GOLD), icon(CAL, 15, 10, 52, GOLD) + part('', 6, 104, 70, 18, 'background:' + GOLD), part('', 8, 14, 66, 42, 'border-radius:6px;background:' + BLUE, part('', 0, 10, 66, 8, 'background:' + INK)) + part('', 6, 70, 44, 8, 'background:' + GREY) + part('', 6, 104, 70, 18, 'background:' + GOLD), part('', 14, 34, 54, 54, 'border-radius:50%;background:' + DONE, icon(TICK, 11, 11, 32, '', '#fff'))][i]) + part('g' + i, x - 6, 56, 104, 152, 'border-radius:16px;border:7px solid ' + HOT + ';opacity:0') + text(x - 14, 214, 25, s, 'width:120px;text-align:center'); }).join('') +
        svg('', each(3, function (i) { var x = 109 + i * 120; return stroke('a' + i, 'M' + x + ' 132h20m-9 -10 10 10-10 10', HOT, 6); }).join('')); },
    go: function (A) { var ms = 5600; each(4, function (i) { var s = .06 + i * .2; A('s' + i, fr([0, op(i ? .25 : 1)], [s, op(i ? .25 : 1)], [s + .05, op(1)]), ms); A('g' + i, i < 3 ? seen(s, s + .2) : show(s), ms); if (i < 3) A('a' + i, drawn(s + .1, s + .19, IO), ms); }); } },

    wireframe: { html: function () { return phone(wire()) + text(346, 32, 24, '사진', 'color:' + SLATE + ';opacity:0', 'l0') + text(346, 116, 24, '제목', 'color:' + SLATE + ';opacity:0', 'l1') + text(346, 160, 24, '설명', 'color:' + SLATE + ';opacity:0', 'l2') + text(346, 232, 24, '단추', 'color:' + SLATE + ';opacity:0', 'l3'); },
      go: function (A) { each(6, function (i) { var s = .06 + i * .09; A('q' + i, fr([0, { clipPath: 'inset(0 100% 0 0)' }], [s, { clipPath: 'inset(0 100% 0 0)' }, IO], [s + .09, { clipPath: 'inset(0 0% 0 0)' }])); }); [.12, .21, .39, .58].forEach(function (s, i) { A('l' + i, show(s)); }); } },

    mockup: { html: function () { return phone(wire() + part('cl', 0, 0, 170, 274, 'background:#fff', inn()) + part('ln', -6, 0, 6, 274, 'background:' + HOT)) + tap(262, 246, 'ta') + tap(262, 246, 'tb') + text(346, 210, 26, '아직<br>안 눌려요', 'color:' + HOT + ';opacity:0', 'n'); },
      go: function (A) { A('cl', fr([0, { clipPath: 'inset(0 100% 0 0)' }], [.12, { clipPath: 'inset(0 100% 0 0)' }, IO], [.42, { clipPath: 'inset(0 0% 0 0)' }])); A('ln', fr([0, T(0, 0)], [.12, T(0, 0), IO], [.42, T(182, 0)])); A('ta', tapAt(.54)); A('tb', tapAt(.66)); A('n', show(.7)); } },

    prototype: { html: function () {
      return phone(part('v', 0, 0, 340, 274, '', part('', 0, 0, 170, 274, 'background:#fff', inn()) + part('', 170, 0, 170, 274, 'background:#fff', part('ok', 45, 56, 80, 80, 'border-radius:50%;background:' + DONE, icon(TICK, 16, 16, 48, '', '#fff')) + mid(152, 24, '예약 끝!') + btn('', 12, 218, 146, 44, '처음으로', 18, PALE)))) + tap(262, 246, 'ta') + tap(262, 246, 'tb') + text(346, 210, 26, '눌러 보면<br>넘어가요', 'color:' + DONE + ';opacity:0', 'n'); },
    go: function (A) { var ms = 5800; A('ta', tapAt(.14), ms, .55); A('v', fr([0, T(0, 0)], [.2, T(0, 0), OUT], [.32, T(-170, 0)], [.7, T(-170, 0), OUT], [.82, T(0, 0)]), ms, .55); A('ok', pop(.3, .1), ms, .55); A('n', show(.32), ms, .55); A('tb', tapAt(.64), ms, .55); } },

    designsystem: { html: function () {
      function three(c) { return each(3, function (i) { return part('', 176 + i * 100, 40, 88, 220, 'border-radius:12px;overflow:hidden;border:5px solid ' + INK + ';background:#fff', part('', 0, 0, 78, 34, 'background:' + c) + [pic('sea', 8, 44, 62, 54), each(3, function (j) { return part('', 8, 48 + j * 26, 62, 14, 'background:' + PALE); }).join(''), part('', 14, 48, 50, 50, 'border-radius:50%;background:' + c)][i] + part('', 8, 116, 46, 8, 'background:' + INK) + part('', 8, 134, 56, 7, 'background:' + GREY) + part('', 8, 164, 62, 30, 'background:' + c)); }).join('') + part('', 26, 42, 56, 48, 'background:' + c + ';border:5px solid ' + INK) + part('', 26, 220, 108, 40, 'background:' + c + ';border:5px solid ' + INK); }
      return text(26, 6, 24, '색') + text(26, 98, 24, '글자') + text(26, 126, 38, '가') + text(74, 137, 28, '가') + text(110, 145, 21, '가') + part('', 90, 42, 44, 48, 'background:' + INK) + three(BLUE) + part('nw', 0, 0, 480, 300, 'opacity:0', three(RED)) + part('pt', 12, 24, 84, 84, 'border-radius:50%;border:7px solid ' + HOT + ';opacity:0') + text(26, 184, 24, '단추') + tap(54, 66); },
    go: function (A) { var ms = 5000; A('tap', tapAt(.26), ms); A('nw', show(.36), ms); A('pt', fr([0, op(0, T(0, 0, .6))], [.33, op(0, T(0, 0, .6)), OUT], [.4, op(1, T(0, 0, 1))], [.56, op(1, T(0, 0, 1))], [.64, op(0, T(0, 0, 1.2))]), ms); } },

    onboarding: { html: function () {
      return phone(part('v', 0, 0, 510, 274, '', [['sea', '갈 곳을<br>모아요'], ['cup', '친구와<br>정해요'], ['fire', '이제<br>떠나요']].map(function (p, i) { return part('', i * 170, 0, 170, 274, '', pic(p[0], 0, 0, 170, 112) + mid(122, 21, p[1])); }).join('')) + each(3, function (i) { return part('', 59 + i * 21, 196, 11, 11, 'border-radius:50%;background:' + GREY); }).join('') + part('d', 59, 196, 11, 11, 'border-radius:50%;background:' + INK) + btn('b0', 12, 218, 146, 44, '다음', 19, PALE) + btn('b1', 12, 218, 146, 44, '시작하기', 19, GOLD, 'opacity:0') + tap(110, 246) + tap(110, 246, 'tb')); },
    go: function (A) { var ms = 5800; A('v', fr([0, T(0, 0)], [.24, T(0, 0), OUT], [.36, T(-170, 0)], [.58, T(-170, 0), OUT], [.7, T(-340, 0)]), ms); A('d', fr([0, T(0, 0)], [.24, T(0, 0), OUT], [.34, T(21, 0)], [.58, T(21, 0), OUT], [.68, T(42, 0)]), ms); A('tap', tapAt(.18), ms); A('tb', tapAt(.52), ms); A('b0', [op(1), op(1)], ms); A('b1', show(.6), ms); } }
  });
})(typeof window !== 'undefined' ? window : globalThis);
