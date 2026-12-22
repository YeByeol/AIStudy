/* Renders QuestGlossaryData into #glossary, one section per step. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var rich = (root.QuestRender || (node && require('./render.js'))).rich;
  var STEPS = root.QuestSteps || (node && require('./steps-v3.js'));
  var Sprites = root.QuestSprites || (node && require('./sprites.js'));

  function icon(name, scale) { return Sprites.spriteSvg(name, { scale: scale, label: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"'); }

  function entryHtml(t) {
    return '<article class="g-entry">' + icon(t.icon, 3) + '<h3>' + rich(t.term) + '</h3><p class="g-game">' + rich(t.game) + '</p>' +
      '<p class="g-plain">' + rich(t.plain) + '</p>' +
      '<dl><div><dt>오해</dt><dd>' + rich(t.myth) + '</dd></div><div><dt>실제</dt><dd>' + rich(t.fact) + '</dd></div></dl></article>';
  }

  function render(terms) {
    return STEPS.map(function (s, i) {
      var own = terms.filter(function (t) { return t.stage === i + 1; });
      return '<section class="g-group"><h2><span>' + (i + 1) + '</span> ' + rich(s.name) + ' <small>' + rich(s.plain) + '</small></h2><div class="g-list">' + own.map(entryHtml).join('') + '</div></section>';
    }).join('');
  }

  var api = { render: render };
  root.QuestGlossary = api;
  if (node) module.exports = api;

  var doc = root.document;
  if (doc && doc.getElementById && doc.getElementById('glossary') && root.QuestGlossaryData) {
    doc.getElementById('glossary').innerHTML = render(root.QuestGlossaryData.terms);
    doc.getElementById('g-print').addEventListener('click', function () { root.print(); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
