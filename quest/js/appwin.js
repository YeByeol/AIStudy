/* Redrawn app window for the "game next to the real app" scenes.
   Every item or block may carry:
     pin: n          the number shared with the game side (lights up on beat n)
     hot: n | [n..]  beats that light it up, default = pin
     on: n | [a, b]  visible beats (space is kept, so nothing jumps)
     swap: true      while hidden it takes no space
   Blocks (k): h, p, me, ai, row, input, files, btns, note. pops: floating menus { x, y, w, t, items }. */
(function (root) {
  'use strict';

  function attrs(b, cls) {
    var hot = b.hot || b.pin, on = b.on === undefined ? null : [].concat(b.on);
    return ' class="' + cls + (b.tone ? ' tone-' + b.tone : '') + (b.swap ? ' swap' : '') + '"' +
      (hot ? ' data-hot="' + [].concat(hot).join(' ') + '"' : '') +
      (on ? ' data-show="' + on[0] + ' ' + (on.length > 1 ? on[1] : 99) + '"' : '');
  }
  function pin(b) { return b.pin ? '<span class="w-pin">' + b.pin + '</span>' : ''; }
  function toggle(t) { return t === undefined ? '' : '<span class="w-tog" data-from-beat="' + (t === true ? 1 : t === false ? 99 : t) + '"><i></i></span>'; }

  function html(spec, rich) {
    function row(b, cls) {
      return '<div' + attrs(b, cls || 'w-row') + '>' + (b.icon ? '<span class="w-ico">' + rich(b.icon) + '</span>' : '') +
        '<span class="w-main"><span class="w-t">' + rich(b.t) + '</span>' + (b.sub ? '<span class="w-sub">' + rich(b.sub) + '</span>' : '') + '</span>' +
        (b.val ? '<span class="w-val">' + rich(b.val) + '</span>' : '') + (b.btn ? '<span class="w-btn">' + rich(b.btn) + '</span>' : '') + toggle(b.tog) + pin(b) + '</div>';
    }
    var BLOCKS = {
      row: row,
      input: function (b) {
        return '<div' + attrs(b, 'w-input') + '><span class="w-t">' + rich(b.t) + '</span><span class="w-tools">' + (b.chips || []).map(function (c) {
          return '<span' + attrs(c, 'w-chip') + '>' + rich(c.t || c) + pin(c) + '</span>';
        }).join('') + '<span class="w-send"></span></span>' + pin(b) + '</div>';
      },
      files: function (b) {
        return '<div' + attrs(b, 'w-files') + '>' + b.items.map(function (f) { return '<span class="w-file">' + rich(f) + '</span>'; }).join('') + pin(b) + '</div>';
      },
      btns: function (b) {
        return '<div' + attrs(b, 'w-btns') + '>' + b.items.map(function (f, i) { return '<span class="w-btn"' + (i === (b.main || 0) ? ' data-main' : '') + '>' + rich(f) + '</span>'; }).join('') + pin(b) + '</div>';
      }
    };
    function block(b) {
      return BLOCKS[b.k] ? BLOCKS[b.k](b) : '<div' + attrs(b, 'w-' + b.k) + '>' + rich(b.t) + pin(b) + '</div>';
    }
    return '<div class="w-bar">' + (spec.bars || [spec]).map(function (b) {
      return '<p' + attrs({ on: b.on, swap: true }, 'w-name') + '><b>' + rich(b.app) + '</b><span>' + rich(b.path) + '</span></p>';
    }).join('') + '<em>다시 그린 화면</em></div>' +
      '<div class="w-in">' + (spec.side ? '<div class="w-side">' + spec.side.map(function (s) { return row(typeof s === 'string' ? { t: s } : s, 'w-nav'); }).join('') + '</div>' : '') +
      '<div class="w-body">' + spec.body.map(block).join('') + '</div></div>' +
      (spec.pops || []).map(function (p) {
        return '<div' + attrs(p, 'w-place') + ' style="left:' + p.x + 'px;top:' + p.y + 'px;width:' + p.w + 'px">' + (p.t ? '<p class="w-h">' + rich(p.t) + '</p>' : '') + p.items.map(block).join('') + pin(p) + '</div>';
      }).join('');
  }

  // beat is 1-based.
  function setBeat(el, beat) {
    function each(sel, fn) { [].forEach.call(el.querySelectorAll(sel), fn); }
    each('[data-hot]', function (n) { n.toggleAttribute('data-lit', n.dataset.hot.split(' ').map(Number).indexOf(beat) >= 0); });
    each('[data-show]', function (n) { var r = n.dataset.show.split(' ').map(Number); n.toggleAttribute('data-hid', beat < r[0] || beat > r[1]); });
    each('[data-from-beat]', function (n) { n.toggleAttribute('data-on', beat >= Number(n.dataset.fromBeat)); });
  }

  var api = { html: html, setBeat: setBeat };
  root.QuestAppWin = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
