/* Start screen: choose a part with a click, Tab, the arrows or the keys 1 to 3. */
(function (root) {
  'use strict';
  var doc = root.document;
  function sprite(name, scale) { return root.QuestSprites.spriteSvg(name, { scale: scale, label: '' }); }
  function icons(steps) { return steps.map(function (s) { return sprite(s.icon, 2); }).join(''); }

  doc.getElementById('sky').innerHTML = root.QuestBackdrop.markup(11);
  doc.getElementById('party').innerHTML = sprite('player', 6) + sprite('scribe', 6);
  var parts = [].slice.call(doc.querySelectorAll('.part'));
  [root.QuestPart1, root.QuestPart2, root.QuestSteps].forEach(function (steps, i) { parts[i].querySelector('.icons').innerHTML = icons(steps); });
  parts[0].focus({ preventScroll: true });

  doc.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (parts[Number(e.key) - 1]) return parts[Number(e.key) - 1].click();
    var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (step) parts[Math.max(0, Math.min(parts.length - 1, parts.indexOf(doc.activeElement) + step))].focus();
  });
})(window);
