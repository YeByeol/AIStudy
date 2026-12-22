/* Small moving pictures that show what a trade word means. Shared by the deck and the word book.
   More of them: demos-work.js (documents, graphics), demos-play.js (web pages, games, browser), demos-motion.js (kinds of motion graphics),
   demos-edit.js (cutting, motion work, sound), demos-ui.js (screens).
   Each one is drawn on a 480 x 300 sheet; --k scales the sheet. A picture is { html, go }.
   go(A) starts it: A(part name, keyframes, ms). It plays three times and rests on its last frame. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var Sprites = root.QuestSprites || (node && require('./sprites.js'));
  var OUT = 'cubic-bezier(.16,1,.3,1)', IO = 'cubic-bezier(.65,0,.35,1)', STEP = 'steps(1,end)';
  var INK = '#18242F', GOLD = '#F2B441', RED = '#E9785E', GREEN = '#8DCB7C', BLUE = '#55B6CB', GREY = '#A9B7BE', PALE = '#DCE5E3';

  // Keyframes: fr([offset, props, easing], ...). The last one holds to the end.
  function fr() {
    var out = [].map.call(arguments, function (s) { return Object.assign({ offset: s[0] }, s[1], s[2] ? { easing: s[2] } : {}); });
    var last = out[out.length - 1];
    if (last.offset < 1) out.push(Object.assign({}, last, { offset: 1 }));
    return out;
  }
  function T(x, y, s) { return { transform: 'translate(' + x + 'px,' + y + 'px)' + (s === undefined ? '' : ' scale(' + s + ')') }; }
  function at(x, y, s) { return T(x - x * s, y - y * s, s); }   // grow around a point of the sheet
  function go2(a, b, p, q) { return fr([0, a], [p === undefined ? .14 : p, a, IO], [q || .62, b]); }
  function show(p, from) { return fr([0, { opacity: from || 0 }], [p, { opacity: from || 0 }], [p + .04, { opacity: from ? 0 : 1 }]); }

  function part(a, x, y, w, h, css, inner) {
    return '<div' + (a ? ' data-a="' + a + '"' : '') + ' style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (css || '') + '">' + (inner || '') + '</div>';
  }
  function text(x, y, size, s, css, a) { return '<div' + (a ? ' data-a="' + a + '"' : '') + ' class="t" style="left:' + x + 'px;top:' + y + 'px;font-size:' + size + 'px;' + (css || '') + '">' + s + '</div>'; }
  function svg(a, inner) { return '<svg' + (a ? ' data-a="' + a + '"' : '') + ' width="480" height="300" viewBox="0 0 480 300">' + inner + '</svg>'; }
  function rect(x, y, w, h, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"/>'; }
  function sprite(name, x, y, k, a, css) { return part(a, x, y, 24 * k, 24 * k, css, Sprites.spriteSvg(name, { scale: k, label: '' })); }
  function tap(x, y, a) { return part(a || 'tap', x - 15, y - 15, 30, 30, 'border-radius:50%;border:4px solid ' + INK + ';background:#fff9;opacity:0'); }
  function tapAt(p) { return fr([0, { opacity: 0, transform: 'scale(1.7)' }], [p - .07, { opacity: 0, transform: 'scale(1.7)' }, OUT], [p, { opacity: 1, transform: 'scale(1)' }], [p + .04, { opacity: 1, transform: 'scale(.8)' }], [p + .09, { opacity: 0, transform: 'scale(1)' }]); }

  /* ---------- the beach, in layers at different distances ---------- */
  function beach() {
    return '<div data-a="cam" class="lay">' +
      svg('far', rect(-600, -420, 1700, 660, '#CDE9F6') + '<circle cx="110" cy="58" r="28" fill="#FFC05C"/><path d="M-600 200-470 120-340 200-200 104-90 200 40 98l120 102L300 90l130 110 120-84 120 84 160-96 200 96z" fill="#8FBF9A"/>' +
        '<path d="M330 34h70V22h-18V10h-34v12h-18zM90-70h84v-14h-20v-14h-40v14H90zM-120 40h70V28h-18V16h-34v12h-18z" fill="#fff"/><path d="m262-104 34 34-34 44-34-44z" fill="' + RED + '"/><path d="M260-26h4v46h-4z" fill="' + INK + '"/>' +
        '<path d="M576 190 584 84h32l8 106z" fill="#fff"/><path d="M582 112h36l2 22h-40zM578 156h44l2 22h-48z" fill="' + RED + '"/><path d="M588 62h24v22h-24z" fill="' + GOLD + '"/><path d="M584 62h32l-16-16z" fill="' + INK + '"/>') +
      svg('mid', rect(-600, 190, 1700, 40, '#4FB0C6') + rect(-600, 226, 1700, 700, '#FBE6B4') + [-250, -120, 30, 150, 330, 470, 620, 760].map(function (x, i) { return rect(x, 252 + (i % 3) * 14, 22, 6, i % 2 ? '#EBCB85' : '#F3A98F'); }).join('')) +
      sprite('player', 198, 168, 3.5, 'who') +
      svg('near', '<path d="M50 330 66 150l14 2-2 178z" fill="#8A5A34"/><path d="M72 154q-50-34-84 4 44-14 84-4zm0 0q-12-50-60-54 44 18 60 54zm0 0q46-40 88-6-46-10-88 6zm0 0q20-46 66-44-46 10-66 44z" fill="#3F8E58"/><path d="M396 330q10-46 40-50 34 6 46 50z" fill="#7E8C90"/>' +
        '<path d="M640 330V176h8v154z" fill="#8A5A34"/><path d="M566 194q12-56 78-60 66 4 78 60z" fill="' + RED + '"/><path d="M618 194q4-50 26-60 22 10 26 60z" fill="#fff"/>') + '</div>';
  }
  function cam(frames, ms) { return { html: beach, go: function (A) { A('cam', frames, ms); } }; }
  function still(props, more) { return { html: beach, go: function (A) { A('cam', [props, props], 10); if (more) more(A); } }; }
  function layers(A, far, mid, who, near) { A('far', far); A('mid', mid); A('who', who); A('near', near); }
  var O = T(0, 0, 1);
  function setWho(p) { return { transform: p.transform, transformOrigin: '0 0' }; }
  function who(x, y, s) { return setWho({ transform: 'translate(' + (x - 198) + 'px,' + (y - 168) + 'px) scale(' + s + ')' }); }
  var DOLLY = { far: at(240, 150, 1.07), mid: at(240, 200, 1.2), who: who(136, 74, 2.45), near: at(240, 180, 3.8) };

  /* ---------- a phone ---------- */
  function phone(inner) {
    return part('', 148, 6, 184, 288, 'border-radius:20px;background:' + INK, part('sc', 7, 7, 170, 274, 'border-radius:14px;overflow:hidden;background:#fff', inner));
  }
  function row(y, c, a) { return part(a, 0, y, 170, 46, '', part('', 12, 5, 36, 36, 'background:' + c) + part('', 58, 10, 92, 10, 'background:' + INK) + part('', 58, 27, 62, 8, 'background:' + GREY)); }
  function rows() { return text(12, 10, 17, '강릉 소풍') + [GOLD, GREEN, BLUE, RED].map(function (c, i) { return row(42 + i * 50, c, 'r' + i); }).join(''); }
  function dim() { return part('dim', 0, 0, 170, 274, 'background:' + INK + ';opacity:0'); }
  function dimAt(p) { return fr([0, { opacity: 0 }], [p, { opacity: 0 }], [p + .08, { opacity: .5 }]); }
  function sheet() { return part('sheet', 0, 128, 170, 160, 'border-radius:14px 14px 0 0;background:#fff;transform:translateY(160px)', part('', 67, 8, 36, 5, 'background:' + GREY) + text(12, 22, 16, '몇 시에 만날까?') + part('', 12, 54, 146, 32, 'background:' + PALE, text(10, 3, 16, '오전 10시')) + part('', 12, 96, 146, 36, 'background:' + GOLD, text(56, 5, 16, '좋아'))); }
  function toast() { return part('toast', 14, 222, 142, 38, 'border-radius:8px;background:' + INK + ';opacity:0', text(28, 6, 16, '저장했어요', 'color:#fff')); }
  function rise(p, y) { return fr([0, T(0, y)], [p, T(0, y), OUT], [p + .14, T(0, 0)]); }
  function tabs() {
    return ['홈', '일정', '사진', '나'].map(function (n, i) { return part('p' + i, 0, 0, 170, 230, 'background:#fff;opacity:' + (i ? 0 : 1), text(12, 10, 17, n) + (i === 0 ? row(42, GOLD) + row(92, GREEN) + row(142, BLUE) : i === 1 ? [0, 1, 2].map(function (j) { return part('', 12, 44 + j * 54, 146, 44, 'background:' + [GREEN, PALE, PALE][j]); }).join('') : i === 2 ? [0, 1, 2, 3, 4, 5].map(function (j) { return part('', 12 + (j % 2) * 76, 44 + Math.floor(j / 2) * 58, 70, 52, 'background:' + [BLUE, GOLD, RED, GREEN, GOLD, BLUE][j]); }).join('') : sprite('player', 37, 60, 4))); }).join('') +
      part('bar', 0, 228, 170, 46, 'background:#fff;border-top:3px solid ' + INK, part('pick', 5, 4, 36, 36, 'background:' + GOLD) + [0, 1, 2, 3].map(function (i) { return '<svg width="20" height="20" viewBox="0 0 10 10" style="left:' + (13 + i * 41) + 'px;top:12px"><path fill="' + INK + '" d="' + ['M5 0 0 5h1v5h3V7h2v3h3V5h1z', 'M0 1h10v9H0zm1 3v5h8V4z', 'M0 1h10v8H0zm1 7 3-4 2 2 1-1 2 3z', 'M3 0h4v4H3zM1 6h8v4H1z'][i] + '" fill-rule="evenodd"/></svg>'; }).join(''));
  }
  function goTabs(A, s, e) {   // walks the four tabs between s and e
    var g = (e - s) / 3, P = [];
    [0, 1, 2, 3].forEach(function (i) { var t = s + g * i; P.push([t - .05 < 0 ? 0 : t - .05, T((i ? i - 1 : 0) * 41, 0), OUT], [t, T(i * 41, 0)]); });
    A('pick', fr.apply(null, [[0, T(0, 0)]].concat(P.slice(2))));
    [1, 2, 3].forEach(function (i) { var t = s + g * i; A('p' + i, fr([0, { opacity: 0 }], [t - .03, { opacity: 0 }], [t, { opacity: 1 }])); });
  }

  /* ---------- code and releases ---------- */
  var MESS = [[62, 124, 16], [150, 196, -14], [232, 116, 24], [318, 204, -20], [350, 122, 11], [214, 172, 38]], C6 = [BLUE, GOLD, GREEN, BLUE, GOLD, GREEN];
  function mess(i) { return { transform: 'translate(' + MESS[i][0] + 'px,' + MESS[i][1] + 'px) rotate(' + MESS[i][2] + 'deg)' }; }
  function app(inner) { return part('', 30, 88, 420, 186, 'background:#fff;border:3px solid ' + INK, '') + part('btn', 165, 22, 150, 46, 'background:' + GOLD + ';border:3px solid ' + INK, text(38, 6, 18, '예약하기')) + inner; }
  function blocks(bad) { return [0, 1, 2, 3, 4, 5].map(function (i) { return part('b' + i, 64 + (i % 3) * 124, 114 + Math.floor(i / 3) * 74, 104, 52, 'background:' + (bad === i ? GREEN : '#B9CBD2')); }).join('') + part('bug', 188, 188, 104, 52, 'background:#D9452F', text(34, 11, 18, '오류', 'color:#fff')); }
  function version(a, x, name, note, bg, css) { return part(a, x, 104, 156, 112, 'background:' + bg + ';border:3px solid ' + INK + ';' + (css || ''), text(18, 16, 24, name) + text(18, 58, 17, note)); }
  function room(x, name, css) { return part('', x, 62, 190, 190, 'background:#fff;border:3px ' + (css || 'solid') + ' ' + INK, '') + text(x, 24, 18, name); }
  function tick(a, x, y) { return part(a, x, y, 40, 40, 'border-radius:50%;background:#2F7D46;opacity:0', '<svg width="24" height="24" viewBox="0 0 12 12" style="left:8px;top:8px"><path d="m1 6 3 4 7-8" fill="none" stroke="#fff" stroke-width="2.4"/></svg>'); }
  function lab(name, css) { return text(92, 16, 34, name, css); }

  var D = {
    /* camera */
    scene: still(O), cine_open: still(O),
    pan: cam(go2(T(0, 0), T(-330, 0), .14, .7)),
    tilt: cam(go2(T(0, 0), T(0, 190))),
    zoom: cam(go2(O, at(240, 196, 2.3))),
    zoomout: cam(go2(at(240, 196, 2.3), O)),
    dolly: { html: beach, go: function (A) { layers(A, go2(O, DOLLY.far), go2(O, DOLLY.mid), go2(who(198, 168, 1), DOLLY.who), go2(O, DOLLY.near)); } },
    track: { html: beach, go: function (A) {
      layers(A, go2(T(0, 0), T(-30, 0), .05, .85), go2(T(120, 0), T(-190, 0), .05, .85), fr.apply(null, Array.from({ length: 13 }, function (_, i) { return [.05 + i * .066, T(0, i % 2 ? -9 : 0)]; })), go2(T(170, 0), T(-545, 0), .05, .85)); } },
    crane: { html: beach, go: function (A) { layers(A, go2(T(0, 0), T(0, 14)), go2(T(0, 0), T(0, 8)), go2(who(198, 168, 1), who(207, 214, .78)), go2(T(0, 0), T(0, 250))); } },
    handheld: { html: beach, go: function (A) { A('cam', fr.apply(null, [[0, 0, 0], [7, -4, .6], [-5, 5, -.5], [6, 6, .4], [-8, -3, -.7], [4, -6, .5], [-4, 4, -.4], [6, -2, .6], [0, 0, 0]].map(function (p, i) { return [i / 8, { transform: 'translate(' + (p[0] - 12) + 'px,' + (p[1] - 8) + 'px) scale(1.05) rotate(' + p[2] + 'deg)' }, 'ease-in-out']; }))); } },
    whip: cam(fr([0, T(0, 0)], [.3, T(0, 0), 'cubic-bezier(.7,0,.2,1)'], [.37, T(-330, 0)])),
    dollyzoom: { html: beach, go: function (A) { layers(A, go2(O, at(240, 170, 2.1)), go2(O, at(240, 215, 1.8)), [who(198, 168, 1), who(198, 168, 1)], go2(O, at(240, 180, 3.4))); } },
    combo_camera: { html: beach, go: function (A) {
      function f(a, b, sx) { return fr([0, sx], [.06, sx, IO], [.42, a], [.5, a, IO], [.86, b]); }
      layers(A, f(O, DOLLY.far, T(-330, 0, 1)), f(O, DOLLY.mid, T(-330, 0, 1)), f(who(198, 168, 1), DOLLY.who, who(-132, 168, 1)), f(O, DOLLY.near, T(-330, 0, 1))); } },
    /* shot sizes and angles: still pictures */
    long: still(at(240, 230, .62)), full: still(at(240, 212, 2.6)), medium: still({ transform: 'translate(-720px,-620px) scale(4)' }), bust: still({ transform: 'translate(-1072px,-900px) scale(5.46)' }),
    closeup: still({ transform: 'translate(-1610px,-1330px) scale(7.7)' }), xcu: still({ transform: 'translate(-3130px,-2730px) scale(14)' }),
    low: still(O, function (A) { layers(A, [T(0, 130), T(0, 130)], [T(0, 150), T(0, 150)], [who(94, 26, 3.4), who(94, 26, 3.4)], [T(-60, 60, 1.3), T(-60, 60, 1.3)]); }),
    high: still(O, function (A) { layers(A, [T(0, -260), T(0, -260)], [T(0, -262), T(0, -262)], [who(204, 110, .9), who(204, 110, .9)], [T(0, 260), T(0, 260)]); }),
    dutch: cam([0, 1].map(function () { return { transform: 'translate(240px,150px) rotate(-13deg) scale(1.35) translate(-240px,-150px)' }; }), 10),
    thirds: { html: function () { return beach() + svg('', [160, 320].map(function (x) { return rect(x - 1, 0, 3, 300, '#fff'); }).join('') + [100, 200].map(function (y) { return rect(0, y - 1, 480, 3, '#fff'); }).join('') + '<circle cx="320" cy="200" r="13" fill="none" stroke="' + RED + '" stroke-width="5"/>'); }, go: function (A) { A('who', go2(who(198, 168, 1), who(278, 158, 1))); } },
    /* cuts */
    jump: { html: beach, go: function (A) { A('who', [[0, 60, 168, 1], [.2, 150, 168, 1], [.4, 250, 168, 1], [.6, 330, 168, 1]].reduce(function (a, p, i, all) { a.push(Object.assign({ offset: p[0], easing: STEP }, who(p[1], p[2], p[3]))); if (i === all.length - 1) a.push(Object.assign({ offset: 1 }, who(p[1], p[2], p[3]))); return a; }, [])); } },
    match: { html: function () { return part('', 0, 0, 480, 300, 'background:#FFD9A8', svg('', '<circle cx="240" cy="150" r="74" fill="#FF9E5E"/>' + rect(0, 236, 480, 64, '#4FB0C6'))) + part('b', 0, 0, 480, 300, 'background:#4FB0C6;opacity:0', svg('', '<circle cx="240" cy="150" r="56" fill="none" stroke="#fff" stroke-width="36"/><path d="M240 76v36M240 188v36M166 150h36M278 150h36" stroke="' + RED + '" stroke-width="30"/>')); }, go: function (A) { A('b', fr([0, { opacity: 0 }, STEP], [.45, { opacity: 1 }])); } },
    dissolve: { html: function () { return beach() + part('b', 0, 0, 480, 300, 'background:#1B2B4B;opacity:0', svg('', '<circle cx="110" cy="70" r="26" fill="#FFF3C4"/>' + rect(0, 200, 480, 100, '#25406B') + [[200, 40], [300, 80], [380, 36], [430, 110], [250, 120]].map(function (p) { return rect(p[0], p[1], 5, 5, '#fff'); }).join('')) + sprite('flame', 198, 178, 3.5)); }, go: function (A) { A('b', fr([0, { opacity: 0 }], [.2, { opacity: 0 }], [.62, { opacity: 1 }])); } },
    fade: { html: function () { return beach() + part('b', 0, 0, 480, 300, 'background:#000;opacity:0'); }, go: function (A) { A('b', fr([0, { opacity: 0 }], [.12, { opacity: 0 }], [.42, { opacity: 1 }], [.58, { opacity: 1 }], [.88, { opacity: 0 }]), 5200, .3); } },
    focus: { html: beach, go: function (A) { ['far', 'mid', 'near'].forEach(function (n) { A(n, [{ filter: 'blur(5px)' }, { filter: 'blur(5px)' }], 10); }); A('who', [who(150, 90, 2.1), who(150, 90, 2.1)], 10); } },

    /* motion graphics */
    plain: { html: function () { return text(70, 104, 62, '강릉 봄 소풍', 'color:#8796A0'); }, go: function () {} },
    kinetic: { html: function () { return text(48, 44, 46, '바다가', 'color:#4A6578', 'k0') + text(44, 104, 122, '부른다', 'color:#1D6FA5', 'k1'); }, go: function (A) {
      A('k0', fr([0, Object.assign({ opacity: 0 }, T(-60, 0))], [.06, Object.assign({ opacity: 0 }, T(-60, 0)), OUT], [.2, Object.assign({ opacity: 1 }, T(0, 0))]), 4200);
      A('k1', fr([0, { opacity: 0, transform: 'scale(1.7)' }], [.3, { opacity: 0, transform: 'scale(1.7)' }, OUT], [.42, { opacity: 1, transform: 'scale(1)' }]), 4200); } },
    easing: { html: function () { return text(46, 34, 20, '이징 없이', 'color:#4A6578') + part('', 46, 116, 388, 4, 'background:' + GREY) + part('x1', 46, 76, 40, 40, 'background:' + GREY) + text(46, 158, 20, '이징을 넣으면') + part('', 46, 240, 388, 4, 'background:' + GREY) + part('x2', 46, 200, 40, 40, 'background:' + RED); }, go: function (A) {
      A('x1', fr([0, T(0, 0)], [.12, T(0, 0)], [.62, T(348, 0)]), 3600); A('x2', fr([0, T(0, 0)], [.12, T(0, 0), 'cubic-bezier(.8,0,.1,1)'], [.62, T(348, 0)]), 3600); } },
    overshoot: { html: function () { return part('', 320, 50, 4, 200, 'background:' + GREY) + text(334, 48, 20, '목표', 'color:#4A6578') + part('o', 220, 102, 100, 100, 'background:' + GOLD + ';border:4px solid ' + INK); }, go: function (A) {
      A('o', fr([0, T(-190, 0)], [.15, T(-190, 0), 'cubic-bezier(.3,0,.3,1)'], [.38, T(56, 0), 'ease-in-out'], [.5, T(-14, 0), 'ease-in-out'], [.6, T(0, 0)]), 3600); } },
    stagger: { html: function () { return [0, 1, 2, 3, 4].map(function (i) { return part('s' + i, 36 + i * 84, 92, 72, 112, 'background:#fff;border:3px solid ' + INK, part('', 5, 5, 56, 72, 'background:' + [BLUE, GOLD, GREEN, RED, BLUE][i])); }).join(''); }, go: function (A) {
      [0, 1, 2, 3, 4].forEach(function (i) { var o = .08 + i * .06; A('s' + i, fr([0, Object.assign({ opacity: 0 }, T(0, 80))], [o, Object.assign({ opacity: 0 }, T(0, 80)), OUT], [o + .2, Object.assign({ opacity: 1 }, T(0, 0))]), 3800); }); } },
    morph: { html: function () { return part('m', 0, 0, 480, 300, 'background:' + RED) + text(178, 124, 34, '강릉으로', 'color:#fff;opacity:0', 'mt'); }, go: function (A) {
      A('m', fr([0, { clipPath: 'inset(80px 170px 80px 170px round 70px)' }], [.2, { clipPath: 'inset(80px 170px 80px 170px round 70px)' }, IO], [.55, { clipPath: 'inset(64px 84px 64px 84px round 0px)' }]), 4200); A('mt', show(.52), 4200); } },
    mask: { html: function () { return text(70, 104, 62, '강릉 봄 소풍', '', 'mk') + part('ln', 62, 92, 6, 110, 'background:' + RED); }, go: function (A) {
      A('mk', fr([0, { clipPath: 'inset(0 100% 0 0)' }], [.14, { clipPath: 'inset(0 100% 0 0)' }, IO], [.5, { clipPath: 'inset(0 0% 0 0)' }]), 4000); A('ln', fr([0, Object.assign({ opacity: 1 }, T(0, 0))], [.14, Object.assign({ opacity: 1 }, T(0, 0)), IO], [.5, Object.assign({ opacity: 1 }, T(352, 0))], [.56, Object.assign({ opacity: 0 }, T(352, 0))]), 4000); } },
    typing: { html: function () { return text(54, 118, 44, '4월 10일, 강릉', '', 'ty'); }, go: function (A) { A('ty', [{ offset: 0, clipPath: 'inset(0 100% 0 0)', easing: 'steps(11,end)' }, { offset: .6, clipPath: 'inset(0 0% 0 0)' }, { offset: 1, clipPath: 'inset(0 0% 0 0)' }], 3600); } },
    parallax: { html: beach, go: function (A) { layers(A, go2(T(30, 0), T(-20, 0), .05, .9), go2(T(80, 0), T(-110, 0), .05, .9), go2(who(278, 168, 1), who(88, 168, 1), .05, .9), go2(T(170, 0), T(-330, 0), .05, .9)); } },
    stopmotion: { html: function () { return part('', 0, 220, 480, 80, 'background:#C99A6B') + sprite('player', 60, 126, 4, 'sm'); }, go: function (A) { A('sm', [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return Object.assign({ offset: i / 8, easing: STEP }, { transform: 'translate(' + i * 38 + 'px,' + (i % 2 ? -8 : 0) + 'px) rotate(' + (i % 2 ? 4 : -3) + 'deg)' }); }).concat([Object.assign({ offset: 1 }, T(266, 0))]), 3200); } },
    combo_motion: { html: function () { return text(118, 26, 44, '강릉 봄 소풍', '', 'mk') + [0, 1, 2, 3].map(function (i) { return part('s' + i, 40 + i * 102, 118, 90, 134, 'background:#fff;border:3px solid ' + INK, part('', 6, 6, 72, 88, 'background:' + [BLUE, GOLD, GREEN, RED][i])); }).join(''); }, go: function (A) {
      A('mk', fr([0, { clipPath: 'inset(0 100% 0 0)' }], [.06, { clipPath: 'inset(0 100% 0 0)' }, IO], [.3, { clipPath: 'inset(0 0% 0 0)' }]));
      [0, 1, 2, 3].forEach(function (i) { var o = .32 + i * .05; A('s' + i, fr([0, Object.assign({ opacity: 0 }, T(0, 80))], [o, Object.assign({ opacity: 0 }, T(0, 80)), OUT], [o + .16, Object.assign({ opacity: 1 }, T(0, 0))])); }); } },

    /* app screens */
    app: { html: function () { return phone(rows()); }, go: function () {} },
    tabbar: { html: function () { return phone(tabs()); }, go: function (A) { goTabs(A, 0, .72); } },
    sheet: { html: function () { return phone(rows() + dim() + sheet() + tap(96, 114)); }, go: function (A) { A('tap', tapAt(.14)); A('dim', dimAt(.2)); A('sheet', rise(.2, 160)); } },
    modal: { html: function () { return phone(rows() + dim() + part('box', 14, 82, 142, 112, 'border-radius:8px;background:#fff;opacity:0', text(17, 14, 17, '정말 지울까?') + part('', 12, 60, 54, 38, 'background:' + PALE, text(6, 6, 15, '아니')) + part('', 76, 60, 54, 38, 'background:' + RED, text(19, 6, 15, '응'))) + tap(96, 114)); }, go: function (A) {
      A('tap', tapAt(.14)); A('dim', dimAt(.2)); A('box', fr([0, { opacity: 0, transform: 'scale(.88)' }], [.2, { opacity: 0, transform: 'scale(.88)' }, OUT], [.3, { opacity: 1, transform: 'scale(1)' }])); } },
    toast: { html: function () { return phone(rows() + toast() + tap(96, 114)); }, go: function (A) {
      A('tap', tapAt(.14)); A('toast', [[0, 0, 60], [.2, 0, 60, OUT], [.32, 1, 0], [.74, 1, 0], [.82, 0, 0], [1, 0, 0]].map(function (p) { return Object.assign({ offset: p[0], opacity: p[1] }, T(0, p[2]), p[3] ? { easing: p[3] } : {}); }), 5200, .5); } },
    carousel: { html: function () { return phone(text(12, 10, 17, '강릉 사진') + part('tr', 0, 44, 520, 150, '', [BLUE, GOLD, GREEN, RED].map(function (c, i) { return part('', 14 + i * 126, 0, 116, 150, 'background:' + c); }).join('')) + [0, 1, 2, 3].map(function (i) { return part('', 52 + i * 18, 212, 10, 10, 'background:' + GREY); }).join('') + part('dot', 52, 212, 10, 10, 'background:' + INK)); }, go: function (A) {
      function f(d) { return fr([0, T(0, 0)], [.14, T(0, 0), OUT], [.28, T(d, 0)], [.42, T(d, 0), OUT], [.56, T(d * 2, 0)]); }
      A('tr', f(-126)); A('dot', f(18)); } },
    skeleton: { html: function () { return phone(rows() + part('sk', 0, 40, 170, 234, 'background:#fff;overflow:hidden', [0, 1, 2, 3].map(function (i) { return part('', 12, 7 + i * 50, 36, 36, 'background:#CBD6D4') + part('', 58, 12 + i * 50, 92, 10, 'background:#CBD6D4') + part('', 58, 29 + i * 50, 62, 8, 'background:#CBD6D4'); }).join('') + part('sh', -60, 0, 50, 234, 'background:#fff;opacity:.65'))); }, go: function (A) {
      A('sk', show(.6, 1)); A('sh', fr([0, T(0, 0)], [.05, T(0, 0)], [.28, T(260, 0)], [.281, T(0, 0)], [.33, T(0, 0)], [.56, T(260, 0)])); } },
    drawer: { html: function () { return phone(rows() + dim() + part('dr', 0, 0, 118, 274, 'background:#fff;transform:translateX(-120px)', sprite('player', 12, 14, 2) + ['일정', '사진', '설정'].map(function (n, i) { return text(14, 82 + i * 42, 17, n); }).join('')) + tap(20, 22)); }, go: function (A) { A('tap', tapAt(.14)); A('dim', dimAt(.2)); A('dr', fr([0, T(-120, 0)], [.2, T(-120, 0), OUT], [.34, T(0, 0)])); } },
    accordion: { html: function () { return phone(text(12, 10, 17, '자주 묻는 말') + part('', 12, 98, 146, 66, 'background:' + PALE, part('', 10, 14, 116, 9, 'background:' + GREY) + part('', 10, 34, 84, 9, 'background:' + GREY)) + ['준비물은?', '몇 시에?', '비가 오면?'].map(function (n, i) { return part('q' + i, 0, 50 + i * 48, 170, i === 2 ? 180 : 48, 'background:#fff', part('', 12, 0, 146, 40, 'border:3px solid ' + INK, text(8, 4, 16, n))); }).join('') + tap(130, 72)); }, go: function (A) { A('tap', tapAt(.14)); ['q1', 'q2'].forEach(function (q) { A(q, fr([0, T(0, 0)], [.2, T(0, 0), OUT], [.36, T(0, 72)])); }); } },
    fab: { html: function () { return phone(rows() + part('fb', 108, 212, 50, 50, 'border-radius:50%;background:' + RED + ';border:3px solid ' + INK, part('', 19, 9, 6, 26, 'background:#fff') + part('', 9, 19, 26, 6, 'background:#fff'))); }, go: function (A) { A('fb', fr([0, T(0, 0)], [.1, T(0, 0)], [.16, T(0, -8)], [.22, T(0, 0)])); } },
    pull: { html: function () { return phone(part('', 71, 50, 28, 28, 'border-radius:50%;border:5px solid ' + PALE + ';border-top-color:' + INK, '') + part('pg', 0, 38, 170, 240, 'background:#fff', [GOLD, GREEN, BLUE, RED].map(function (c, i) { return row(4 + i * 50, c); }).join('')) + text(12, 10, 17, '새 소식')); }, go: function (A) { A('pg', fr([0, T(0, 0)], [.12, T(0, 0), 'ease-out'], [.32, T(0, 52)], [.6, T(0, 52), OUT], [.72, T(0, 0)])); } },
    combo_ui: { html: function () { return phone(tabs() + dim() + sheet() + toast() + tap(66, 251) + tap(84, 66, 'tap2') + tap(84, 242, 'tap3')); }, go: function (A) {
      A('tap', tapAt(.09), 7600); A('pick', fr([0, T(0, 0)], [.1, T(0, 0), OUT], [.14, T(41, 0)]), 7600); A('p1', show(.1), 7600);
      A('tap2', tapAt(.3), 7600); A('dim', fr([0, { opacity: 0 }], [.33, { opacity: 0 }], [.37, { opacity: .5 }], [.62, { opacity: .5 }], [.66, { opacity: 0 }]), 7600);
      A('sheet', fr([0, T(0, 160)], [.33, T(0, 160), OUT], [.43, T(0, 0)], [.62, T(0, 0), IO], [.68, T(0, 160)]), 7600); A('tap3', tapAt(.59), 7600);
      A('toast', fr([0, Object.assign({ opacity: 0 }, T(0, 40))], [.68, Object.assign({ opacity: 0 }, T(0, 40)), OUT], [.75, Object.assign({ opacity: 1 }, T(0, -36))]), 7600); } },

    /* development */
    broken: { html: function () { return app(blocks(4)); }, go: function () {} },
    backend: { html: function () { return part('', 24, 62, 176, 196, 'background:#fff;border:3px solid ' + INK, part('', 22, 26, 126, 46, 'background:' + GOLD + ';border:3px solid ' + INK, text(24, 6, 18, '예약하기')) + part('ok', 22, 104, 126, 46, 'background:' + GREEN + ';opacity:0', text(18, 9, 18, '예약 완료'))) + part('', 236, 24, 8, 252, 'background:' + INK) + part('', 280, 62, 176, 196, 'background:' + INK, [0, 1, 2, 3].map(function (i) { return part('w' + i, 18, 20 + i * 40, 134, 30, 'background:' + (i === 3 ? GOLD : '#4A6578') + (i === 3 ? ';opacity:0' : '')); }).join('')) + text(24, 22, 18, '보이는 화면') + text(280, 22, 18, '화면 뒤') + part('pk', 100, 104, 26, 26, 'background:' + GOLD + ';border:3px solid ' + INK + ';opacity:0') + tap(110, 116); }, go: function (A) {
      A('tap', tapAt(.12)); A('pk', fr([0, Object.assign({ opacity: 0 }, T(0, 0))], [.16, Object.assign({ opacity: 0 }, T(0, 0))], [.18, Object.assign({ opacity: 1 }, T(0, 0)), IO], [.36, Object.assign({ opacity: 1 }, T(250, 114))], [.44, Object.assign({ opacity: 1 }, T(250, 114)), IO], [.62, Object.assign({ opacity: 1 }, T(0, 78))], [.64, Object.assign({ opacity: 0 }, T(0, 78))])); A('w3', show(.38)); A('ok', show(.62)); } },
    debug: { html: function () { return app(blocks(4)) + part('lens', 62, 86, 110, 120, '', '<svg width="110" height="120" viewBox="0 0 110 120"><circle cx="50" cy="50" r="40" fill="#ffffff55" stroke="' + INK + '" stroke-width="9"/><path d="m79 79 26 30" stroke="' + INK + '" stroke-width="13"/></svg>'); }, go: function (A) {
      A('lens', fr([0, T(0, 0), 'ease-in-out'], [.16, T(124, 0), 'ease-in-out'], [.3, T(248, 0), 'ease-in-out'], [.46, T(124, 76)])); A('bug', show(.62, 1)); A('btn', fr([0, T(0, 0)], [.74, T(0, 0)], [.78, T(0, 6)], [.84, T(0, 0)])); } },
    refactor: { html: function () { return app([0, 1, 2, 3, 4, 5].map(function (i) { return part('c' + i, 0, 0, 96, 38, 'background:' + C6[i]); }).join('')); }, go: function (A) {
      [0, 1, 2, 3, 4, 5].forEach(function (i) { A('c' + i, go2(mess(i), { transform: 'translate(' + (66 + (i % 3) * 126) + 'px,' + (122 + Math.floor(i / 3) * 74) + 'px) rotate(0deg)' }, .16, .6)); }); A('btn', fr([0, T(0, 0)], [.76, T(0, 0)], [.8, T(0, 6)], [.86, T(0, 0)])); } },
    staging: { html: function () { return room(28, '스테이징', 'dashed') + room(262, '진짜 서비스') + part('nv', 60, 122, 126, 84, 'background:' + GOLD + ';border:3px solid ' + INK, text(16, 22, 20, '새 버전')) + part('er', 60, 122, 126, 84, 'background:#D9452F;border:3px solid ' + INK + ';opacity:0', text(40, 22, 20, '오류', 'color:#fff')) + tick('tk', 166, 102) + sprite('friend', 278, 150, 3) + sprite('player', 356, 150, 3) + text(286, 86, 18, '평소처럼 쓰는 중'); }, go: function (A) {
      A('nv', fr([0, Object.assign({ opacity: 0 }, T(0, -60))], [.06, Object.assign({ opacity: 0 }, T(0, -60)), OUT], [.18, Object.assign({ opacity: 1 }, T(0, 0))])); A('er', fr([0, { opacity: 0 }], [.3, { opacity: 0 }], [.33, { opacity: 1 }], [.52, { opacity: 1 }], [.56, { opacity: 0 }])); A('tk', show(.64)); } },
    deploy: { html: function () { return part('', 36, 92, 128, 86, 'background:' + INK, part('', 9, 9, 110, 68, 'background:#CDE9F6')) + part('', 20, 180, 160, 14, 'background:#5B6B78') + text(56, 206, 18, '내 컴퓨터') + [0, 1, 2].map(function (i) { return part('', 330 + (i % 2) * 66, 30 + i * 82, 50, 76, 'border-radius:7px;background:' + INK, part('d' + i, 5, 7, 40, 58, 'background:' + GOLD + ';opacity:0')); }).join('') + part('pk', 78, 112, 44, 44, 'background:' + GOLD + ';border:3px solid ' + INK); }, go: function (A) {
      A('pk', fr([0, Object.assign({ opacity: 1 }, T(0, 0))], [.16, Object.assign({ opacity: 1 }, T(0, 0)), IO], [.46, Object.assign({ opacity: 1 }, T(190, 0))], [.5, Object.assign({ opacity: 0 }, T(214, 0))])); [0, 1, 2].forEach(function (i) { A('d' + i, show(.5 + i * .05)); }); } },
    rollback: { html: function () { return version('', 52, '버전 1', '잘 됨', GREEN) + version('v2', 272, '버전 2', '오류', '#F0A08F') + part('mark', 52, 36, 156, 60, '', text(24, 0, 18, '지금 쓰는 것') + '<svg width="28" height="22" viewBox="0 0 28 22" style="left:64px;top:34px"><path d="M0 0h28L14 22z" fill="' + INK + '"/></svg>'); }, go: function (A) {
      A('mark', fr([0, T(0, 0)], [.08, T(0, 0), IO], [.26, T(220, 0)], [.5, T(220, 0), IO], [.7, T(0, 0)])); A('v2', fr([0, { opacity: 1 }], [.7, { opacity: 1 }], [.76, { opacity: .3 }])); } },
    combo_dev: { html: function () { return room(28, '스테이징', 'dashed') + room(262, '진짜 서비스') + part('v1', 294, 122, 126, 84, 'background:' + GREEN + ';border:3px solid ' + INK, text(20, 22, 20, '버전 1')) + part('v2', 60, 122, 126, 84, 'background:' + GOLD + ';border:3px solid ' + INK, text(20, 22, 20, '버전 2')) + part('er', 294, 122, 126, 84, 'background:#D9452F;border:3px solid ' + INK + ';opacity:0', text(40, 22, 20, '오류', 'color:#fff')) + tick('tk', 166, 102) + tick('tk2', 400, 102); }, go: function (A) {
      A('tk', fr([0, { opacity: 0 }], [.12, { opacity: 0 }], [.15, { opacity: 1 }], [.24, { opacity: 1 }], [.27, { opacity: 0 }]), 7600); A('v2', fr([0, T(0, 0)], [.26, T(0, 0), IO], [.4, T(234, 0)], [.62, T(234, 0), IO], [.76, T(0, 0)]), 7600);
      A('er', fr([0, { opacity: 0 }], [.46, { opacity: 0 }], [.48, { opacity: 1 }], [.6, { opacity: 1 }], [.62, { opacity: 0 }]), 7600); A('tk2', show(.8), 7600); } }
  };

  function calm() { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  // Draws one picture into el and starts it after 'delay' ms. With reduced motion only the end result shows.
  // These need depth. cine.js draws them; without WebGL there is only the beach and a line of text.
  ['arc', 'eye', 'birdseye', 'shoulder', 'rack', 'backlight', 'goldenhour', 'grade', 'headroom', 'leadroom', 'combo_shot', 'combo_light', 'light_open'].forEach(function (n) {
    D[n] = { html: function () { return beach() + part('', 0, 0, 480, 60, 'background:#fffc') + text(20, 14, 20, '이 그림은 3D예요. 크롬이나 엣지에서 보여요.'); }, go: function () {} };
  });

  function mount(el, name, delay) {
    var d = D[name];
    el.classList.add('dm');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="dm-in">' + d.html() + '</div>';
    // rest: which moment to show when nothing may move (a toast is gone at its last frame).
    d.go(function (a, frames, ms, rest) {
      var x = el.querySelector('[data-a="' + a + '"]').animate(frames, { duration: ms || 5200, iterations: ms === 10 ? 1 : 3, delay: calm() || ms === 10 ? 0 : delay || 0, fill: 'both' });
      if (!calm()) return;
      if (rest) { x.pause(); x.currentTime = (ms || 5200) * rest; } else x.finish();
    });
  }

  // Several pictures one after another, as one: chain([['kinetic', 3000], ['logoanim', 3600]]).
  function chain(list) {
    var total = list.reduce(function (n, x) { return n + x[1]; }, 0), t = 0, L = list.map(function (x) { var r = { d: D[x[0]], from: t / total, span: x[1] / total }; t += x[1]; return r; });
    return { html: function () { return L.map(function (x, i) { return part('lay' + i, 0, 0, 480, 300, 'background:#EDF2F1;overflow:hidden', x.d.html().replace(/data-a="/g, 'data-a="' + i + '_')); }).join(''); }, go: function (A) {
      L.forEach(function (x, i) {
        A('lay' + i, fr([0, { opacity: i ? 0 : 1 }, STEP], [Math.max(x.from, .0001), { opacity: 1 }]), total);
        x.d.go(function (a, f) { f = f.map(function (k, j) { return Object.assign({}, k, { offset: x.from + (k.offset === undefined ? j / (f.length - 1) : k.offset) * x.span }); }); if (i) f.unshift(Object.assign({}, f[0], { offset: 0 })); f.push(Object.assign({}, f[f.length - 1], { offset: 1 })); A(i + '_' + a, f, total); });
      }); } };
  }

  var api = { mount: mount, names: Object.keys(D), html: function (n) { return D[n].html(); },
    // More pictures live in the other demos-*.js files. They draw with the same parts.
    add: function (more) { Object.assign(D, more); api.names = Object.keys(D); },
    kit: { fr: fr, T: T, go2: go2, show: show, part: part, text: text, svg: svg, rect: rect, sprite: sprite, tap: tap, tapAt: tapAt, tick: tick, beach: beach, phone: phone, row: row, rows: rows, dim: dim, dimAt: dimAt, chain: chain,
      OUT: OUT, IO: IO, STEP: STEP, INK: INK, GOLD: GOLD, RED: RED, GREEN: GREEN, BLUE: BLUE, GREY: GREY, PALE: PALE } };
  root.QuestDemos = api;
  if (!node) return;
  require('./demos-work.js');
  require('./demos-play.js');
  require('./demos-motion.js');
  require('./demos-edit.js');
  require('./demos-ui.js');
  module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
