/* 'memo': a big line of moving words on the left, a scene built from kit.js actors on the right.
   s.data.words has one word list per beat. s.data.art names a line drawing under the actors (or none). */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var Loud = root.QuestLoud || (node && require('./loud.js'));

  function path(cls, d, w) { return '<path class="' + cls + '" pathLength="1" d="' + d + '" stroke-width="' + w + '"/>'; }
  // A stepped blob of leaves, 420 x 300.
  function crown(x, y, cls) { return '<path class="' + cls + '" d="M' + (x + 60) + ' ' + y + 'h300v30h30v40h30v130h-30v50h-50v30h-90v20h-90v-20h-80v-30h-50v-50h-30V' + (y + 70) + 'h30v-40h30z"/>'; }
  var ART = {
    // Knowledge tree: trunk, three boughs, six twigs. The path the question follows is marked "way".
    tree: '<g class="crown">' + crown(666, 84, 'c0') + crown(1432, 84, 'c2') + crown(1048, 56, 'way') + '</g><g class="wood">' + path('trunk way', 'M1240 752V560', 44) +
      path('bough', 'M1240 572 880 424', 26) + path('bough way', 'M1240 580V424', 26) + path('bough', 'M1240 572 1600 424', 26) +
      path('twig', 'M860 400 790 170', 12) + path('twig', 'M890 400 900 285', 12) +
      path('twig way', 'M1220 400 1190 170', 12) + path('twig', 'M1250 400 1290 285', 12) +
      path('twig', 'M1590 400 1560 170', 12) + path('twig', 'M1620 400 1680 285', 12) + '</g>' +
      '<path class="link" d="M1040 170 1186 236"/>'
  };

  R.addKind('memo', function (s) {
    return '<div class="world memo"><p class="scene-title">' + R.esc(s.title) + '</p>' + s.data.words.map(function (w) { return Loud.words(Loud.timed(w)); }).join('') +
      (s.data.art ? '<svg class="mm-art" viewBox="0 0 1920 752" aria-hidden="true">' + ART[s.data.art] + '</svg>' : '') +
      '<div class="actors">' + R.actors(s) + '</div></div>' + R.dialog(s);
  }, function (el, s, beat, prev) {
    var play = prev === undefined ? beat === 0 : beat === prev + 1, art = el.querySelector('.mm-art');
    [].forEach.call(el.querySelectorAll('.memo .words'), function (w, i) { w.toggleAttribute('data-now', i === beat); w.toggleAttribute('data-on', i === beat && play); });
    if (art) (s.data.marks || []).forEach(function (m) { art.toggleAttribute('data-' + m[0], beat + 1 >= m[1] && beat + 1 <= m[2]); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
