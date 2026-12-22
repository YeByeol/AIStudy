/* Start screen: choose part 1 or part 2 with a click, Tab, the arrows or the keys 1 and 2. */
(function (root) {
  'use strict';
  var doc = root.document;
  function sprite(name, scale) { return root.QuestSprites.spriteSvg(name, { scale: scale, label: '' }); }
  function icons(steps) { return steps.map(function (s) { return sprite(s.icon, 2); }).join(''); }

  doc.getElementById('sky').innerHTML = root.QuestBackdrop.markup(11);
  doc.getElementById('party').innerHTML = sprite('player', 6) + sprite('scribe', 6);
  var parts = [doc.getElementById('part1'), doc.getElementById('part2')];
  parts[0].querySelector('.icons').innerHTML = icons(root.QuestPart1);
  parts[1].querySelector('.icons').innerHTML = icons(root.QuestSteps);
  parts[0].focus({ preventScroll: true });

  doc.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '1' || e.key === '2') parts[Number(e.key) - 1].click();
    if (e.key === 'ArrowLeft') parts[0].focus();
    if (e.key === 'ArrowRight') parts[1].focus();
  });
})(window);
