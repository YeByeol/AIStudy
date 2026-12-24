/* Shared parts for film slides: shots, the strip along the bottom, side figures. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  if (node) require('./film.js');
  var R = root.QuestRender || require('./render.js');
  var P = root.QuestParts || require('./content-v3/parts.js');
  var Loud = root.QuestLoud || require('./loud.js');
  var Backdrop = root.QuestBackdrop || require('./backdrop.js');

  function shot(mode, say, note, list, o) {
    var s = { mode: mode, say: say, note: note, words: Loud.timed(list) };
    for (var k in o) s[k] = o[k];
    s.hold = s.hold || s.words[s.words.length - 1][3] + (mode === 'split' ? 2700 : 2300);
    return s;
  }
  function pointAt(b) { return [Math.round(b[0] + b[2] * .74), Math.round(b[1] + b[3] * .64)]; }

  var F = {
    loud: function (say, note, list, o) { return shot('loud', say, note, list, o); },
    split: function (say, note, list, o) { return shot('split', say, note, list, o); },
    light: function (say, note, list, o) { return shot('light', say, note, list, o); },
    // Camera: the whole window, the list on the left, the column on the right.
    ALL: [587, 320, 1], SIDE: [0, 388, 1.62], CHAT: [1000, 480, 1.468], TOP: [1000, 200, 1.468],

    /* shot.aim = [x, y, w, h]: the next thing to press. It gets a ring and the cursor,
       and the following beat opens with the press. */
    // o: { bag, use, equipped } for the orbs and the quest line, as in every other slide.
    slide: function (ch, id, title, shots, back, app, o) {
      var rings = '';
      shots.forEach(function (s, i) {
        var before = shots[i - 1];
        if (before && before.aim) { s.click = true; s.cur = pointAt(before.aim); }
        if (!s.aim) return;
        s.cur = pointAt(s.aim);
        s.wait = s.wait || (s.click ? 1300 : 800);
        rings += '<div class="o-light" data-at="' + (i + 1) + '" style="left:' + (s.aim[0] - 5) + 'px;top:' + (s.aim[1] - 5) + 'px;width:' + (s.aim[2] + 10) + 'px;height:' + (s.aim[3] + 10) + 'px;--on:' + (s.wait + 560) + 'ms"></div>';
      });
      return P.slide(Object.assign({ ch: ch, title: title, bag: 0 }, o, { say: shots.map(function (s) { return s.say; }), note: shots.map(function (s) { return s.note; }) }),
        id, 'film', { shots: shots, back: back || '', app: app ? app + rings : '' });
    },

    /* Three rooms that follow the list in the window.
       o.lit / o.empty / o.gone: beats per room, o.d: delays, o.chips: [[text, tone, beats, delay], ...] per room */
    rooms: function (crew, o) {
      return '<div class="rooms">' + crew.map(function (c, i) {
        var d = (o.d || [0, 120, 240])[i], lit = [].concat(o.lit)[i] || o.lit, plate = [].concat(o.plate || o.lit)[i] || o.plate || o.lit;
        return '<div class="room" data-at="' + o.at + '" style="--d:' + (260 + i * 90) + 'ms"><div class="lit" data-at="' + lit + '" style="--d:' + d + 'ms">' + Backdrop.markup(1) +
          '<span class="desk">' + R.sprite('sheet', 4) + '</span><span class="crew" data-at="' + lit + '" data-busy="' + ((o.busy || [])[i] || o.busy || '') + '" style="--d:' + (d + 120) + 'ms">' + R.sprite(c.sprite, 6) + '</span></div>' +
          (o.empty ? '<p class="empty" data-at="' + ([].concat(o.empty)[i] || o.empty) + '" style="--d:' + d + 'ms">빈방</p>' : '') +
          '<p class="plate" data-at="' + plate + '" style="--d:' + (d + 160) + 'ms"><b>' + c.name + '</b>' + c.who + '</p>' +
          ((o.chips || [])[i] || []).map(function (k) { return '<p class="r-chip tone-' + k[1] + '" data-at="' + k[2] + '" style="--d:' + (k[3] || i * 120) + 'ms">' + k[0] + '</p>'; }).join('') + '</div>';
      }).join('') + '</div>';
    },
    // Slots that fill up as the step goes on: [sprite, name, small line, beats when filled, tone]
    slots: function (at, list) {
      return '<div class="rooms f-slots">' + list.map(function (s, i) {
        return '<div class="f-slot" data-at="' + at + '" style="--d:' + (200 + i * 90) + 'ms"><div class="f-full' + (s[4] ? ' tone-' + s[4] : '') + '" data-at="' + s[3] + '" style="--d:500ms">' + R.sprite(s[0], 5) + '<p><b>' + s[1] + '</b>' + s[2] + '</p></div></div>';
      }).join('') + '</div>';
    },
    crowd: function (at, sprites) {
      return '<div class="crowd" data-at="' + at + '">' + sprites.map(function (n, i) { return '<span style="--d:' + (250 + i * 130) + 'ms">' + R.sprite(n, 9) + '</span>'; }).join('') + '</div>';
    },
    aside: function (at, sprite, label) { return '<div class="aside" data-at="' + at + '">' + R.sprite(sprite, 9) + '<b>' + label + '</b></div>'; },
    // Same faces as part 1: Claude, GPT, Gemini.
    CREW: [
      { name: '시안 A', who: 'Claude', sprite: 'scribe' },
      { name: '시안 B', who: 'Codex', sprite: 'strategist' },
      { name: '시안 C', who: 'Antigravity', sprite: 'scout' }
    ]
  };
  root.QuestFilmKit = F;
  if (node) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
