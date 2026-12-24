/* The Orca window, redrawn with the app's own Korean labels (checked in the app and its source, 2026-12-22).
   Everything sits at a fixed place inside 1174 x 640, so the cursor and the camera can aim at it.
   'at' is the beats when a thing is on screen; null means always. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));

  var SEND = [1086, 558, 50, 50];
  var ARROW = '<svg viewBox="0 0 12 12" width="30" height="30" aria-hidden="true"><path d="M6 1l5 5H8v5H4V6H1z" fill="#14181D"/></svg>';

  // One box: beats, class, [x, y, w, h], text or html, delay.
  function el(at, cls, box, html, d) {
    return '<div class="' + cls + '"' + (at ? ' data-at="' + at + '"' : '') + ' style="left:' + box[0] + 'px;top:' + box[1] + 'px;' + (box[2] ? 'width:' + box[2] + 'px;' : '') + (box[3] ? 'height:' + box[3] + 'px;' : '') + (d ? '--d:' + d + 'ms' : '') + '">' + html + '</div>';
  }
  function text(at, box, t, d, cls) { return el(at, 'o-text ' + (cls || ''), box, R.rich(t), d); }
  function mark(at, kind) { return at ? '<span class="o-' + kind + (kind === 'dot' ? ' loop' : '') + '" data-at="' + at + '">' + (kind === 'ask-me' ? '?' : '') + '</span>' : ''; }

  // A room in the list. c: { name, who, at, d, child, busy, wait, done }
  function card(c, i) {
    return el(c.at, 'o-card' + (c.child ? ' child' : '') + (c.main ? ' main' : ''), [c.child ? 38 : 12, 266 + i * 76, c.child ? 322 : 348, 66],
      mark(c.busy, 'dot') + mark(c.wait, 'ask-me') + mark(c.done, 'done') + '<b>' + R.esc(c.name) + '</b><i>' + R.esc(c.who) + '</i>', c.d);
  }

  /* o: { tab, cards, plus (beats when the add button is drawn bright), body: [html] } */
  function html(o) {
    return '<div class="o-title">Orca<em>다시 그린 화면</em></div>' +
      '<div class="o-side"><p style="top:12px">검색</p><p style="top:54px">작업</p><p style="top:96px">자동화</p><p class="o-head" style="top:150px">프로젝트</p><u class="o-plus">+</u></div>' +
      '<div class="o-main"></div>' + (o.tab ? text(o.tabAt, [374, 50], o.tab, 0, 'o-tab') : '') + (o.cards || []).map(card).join('') + (o.body || []).join('');
  }

  var api = {
    html: html, el: el, text: text, SEND: SEND, ARROW: ARROW, PLUS: [316, 196, 44, 44],
    // The message box, one typed line per entry: [text, beats, delay]
    ask: function (at, lines) {
      return el(at, 'o-ask', [398, 620 - (92 + lines.length * 45), 752, 92 + lines.length * 45 - 0], lines.map(function (l) { return '<p data-at="' + l[1] + '" style="--d:' + (l[2] || 350) + 'ms">' + R.rich(l[0]) + '</p>'; }).join('')) + el(at, 'o-send', SEND, ARROW);
    },
    idle: function (at) { return el(at, 'o-ask small', [398, 528, 752, 92], '<p>무엇이든 물어보세요.</p>') + el(at, 'o-send', SEND, ARROW); },
    mine: function (at, y, lines, d) { return '<div class="o-mine"' + (at ? ' data-at="' + at + '"' : '') + ' style="top:' + y + 'px;--d:' + (d || 0) + 'ms">' + lines.map(function (l) { return '<p>' + R.rich(l) + '</p>'; }).join('') + '</div>'; },
    // The AI's answer, line by line.
    says: function (at, y, lines, d) { return el(at, 'o-report', [402, y, 740], lines.map(function (l, i) { return '<p style="--d:' + ((d || 350) + i * 260) + 'ms">' + R.rich(l) + '</p>'; }).join('')); },
    busy: function (at, y) { return el(at, 'o-busy', [402, y], '<span class="o-dot loop"></span>작업 중...', 300); },
    dialog: function (at, box, title, d) { return el(at, 'o-shade', [0, 0, 1174, 640], '') + el(at, 'o-dialog', box, '<h3>' + title + '</h3>', d === undefined ? 160 : d); },
    row: function (at, box, t, cls, d) { return el(at, 'o-row ' + (cls || ''), box, R.rich(t), d); },
    field: function (at, box, label, value, d) { return text(at, [box[0], box[1] - 42], label, d, 'dim') + el(at, 'o-row field', box, value, d); },
    button: function (at, box, t, d, cls) { return el(at, 'o-btn ' + (cls || ''), box, t, d); },
    // How much of each account is used. The lengths are only an example.
    usage: function (at, box) { return el(at, 'o-usage', box, '<span>사용량</span>' + ['Claude', 'Codex', 'Antigravity'].map(function (n, i) { return '<b>' + n + '</b><i style="--w:' + [.7, .35, .5][i] + '"></i>'; }).join('')); },
    toggle: function (at, x, y, on, d) { return el(at, 'o-toggle' + (on ? ' on' : ''), [x, y, 64, 36], '<i></i>', d); }
  };
  root.QuestOrcaApp = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
