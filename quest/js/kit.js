/* Scene kit: small builders that describe a scene as data.
   World = 1920 x 752, ground line y = 660. Beats are 1-based.
   Common options: on: n | [from, to]   visible beats
                   at: { beat: {x, y, s, o} }  absolute changes, kept until the next one */
(function (root) {
  'use strict';
  var GROUND = 660;

  function actor(type, x, y, o, extra) {
    var a = { type: type, x: x, y: y };
    var k;
    for (k in extra) a[k] = extra[k];
    for (k in (o || {})) a[k] = o[k];
    var on = a.on === undefined ? 1 : a.on;
    a.on = Array.isArray(on) ? on : [on, 99];
    a.at = a.at || {};
    return a;
  }

  var K = {
    GROUND: GROUND,
    // A character standing on the ground, centred on cx. tag = name plate under the feet.
    who: function (sprite, cx, scale, o) {
      return actor('sprite', cx - 12 * scale, GROUND - 23 * scale, o, { sprite: sprite, scale: scale });
    },
    // Any other sprite, top-left placed.
    item: function (sprite, x, y, scale, o) { return actor('sprite', x, y, o, { sprite: sprite, scale: scale }); },
    // Name plate centred on cx.
    tag: function (text, cx, o) { return actor('tag', cx, 678, o, { text: text }); },
    // Speech bubble. (x, y) = bottom-left corner; tail = px from the left edge.
    say: function (text, x, y, w, o) { return actor('say', x, y, o, { text: text, w: w }); },
    card: function (text, x, y, w, o) { return actor('card', x, y, o, { text: text, w: w }); },
    chip: function (text, x, y, o) { return actor('chip', x, y, o, { text: text }); },
    // Flat frame, no text.
    box: function (x, y, w, h, o) { return actor('box', x, y, o, { w: w, h: h }); },
    // Straight connector from (x1, y1) to (x2, y2), drawn in that direction.
    line: function (x1, y1, x2, y2, o) { return actor('line', x1, y1, o, { x2: x2, y2: y2 }); },
    // Redrawn app window. spec: { app, path (or bars: [{ app, path, on }]), side: [item], body: [block], pops: [menu] }; see appwin.js.
    app: function (spec, o) { return actor('app', 850, 44, o, { spec: spec, w: 1022, h: 664, still: true }); },
    // Numbered marker on the game side. The same number sits on the app side; both light up on beat n.
    pin: function (n, x, y, o) { return actor('pin', x, y, o, { text: String(n), hot: (o && o.hot) || n }); }
  };

  // Which state an actor has at a beat (1-based).
  K.stateAt = function (a, beat) {
    var st = { x: a.x, y: a.y, s: 1, o: 1, vis: beat >= a.on[0] && beat <= a.on[1], past: beat > a.on[1] };
    Object.keys(a.at).map(Number).sort(function (p, q) { return p - q; }).forEach(function (b) {
      if (b <= beat) for (var k in a.at[b]) st[k] = a.at[b][k];
    });
    return st;
  };

  root.QuestKit = K;
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
