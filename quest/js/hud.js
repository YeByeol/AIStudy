/* The game screen of parts 1 and 2 around every scene: two glass orbs beside the dialogue line and the quest in the top bar.
   The orbs are pictures, not measurements, so they never show a number.
   slide.bag (status.js) fills the blue orb = context in use. slide.use fills the gold orb = usage limit still left, 0..10. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var STEPS = root.QuestSteps || (node && require('./steps-v3.js'));
  var TRIP = STEPS.trip || ['강릉 여행 준비', '강릉 여행 준비 끝!'];
  var N = 26, R = 13, LEFT = 8;   // glass on a 26 x 26 pixel grid; LEFT = usage level when a slide says nothing

  // Rows of a pixel circle: "x y w" runs of the given radius.
  function disc(r) {
    var d = '';
    for (var y = 0; y < N; y++) {
      var dy = y + .5 - R, h = r * r - dy * dy;
      if (h <= 0) continue;
      var w = Math.round(Math.sqrt(h));
      if (w) d += 'M' + (R - w) + ' ' + y + 'h' + 2 * w + 'v1h-' + 2 * w + 'z';
    }
    return d;
  }
  function orb(id, label, note) {
    return '<div class="orb" data-orb="' + id + '"><svg viewBox="0 0 26 26" width="208" height="208" shape-rendering="crispEdges">' +
      '<clipPath id="glass-' + id + '"><path d="' + disc(11) + '"/></clipPath>' +
      '<path class="rim" d="' + disc(13) + '"/><path class="rim2" d="' + disc(12) + '"/><path class="glass" d="' + disc(11) + '"/>' +
      '<g clip-path="url(#glass-' + id + ')"><g class="liquid"><rect class="body" x="1" y="1" width="24" height="26"/><path class="top" d="M1 1h24v1H1z"/><path class="top" d="M5 5h2v1H5zM17 9h2v1h-2zM10 13h1v1h-1zM20 16h1v1h-1zM7 18h1v1H7z"/></g></g>' +
      '<path class="shine" d="M7 4h4v1H7zM5 5h3v1H5zM4 6h2v3H4zM3 9h1v3H3z"/></svg><p>' + label + '<small>' + note + '</small></p></div>';
  }
  function html() { return orb('ctx', '컨텍스트', '무거워요') + orb('use', '사용 한도', '얼마 안 남음'); }

  function bar() { return '<p class="goal"><span>퀘스트</span><b></b></p>'; }
  function useAt(slide, beat) {
    var u = slide.use === undefined ? LEFT : slide.use;
    return Array.isArray(u) ? u[Math.min(beat, u.length - 1)] : u;
  }
  function goal(slide, beat) {
    if (slide.chapter > STEPS.length) return { text: TRIP[1], done: true };
    var s = STEPS[slide.chapter - 1];
    return s ? { text: s.quest, done: slide.equipped !== undefined && beat >= slide.equipped } : { text: TRIP[0], done: false };
  }

  // level 0..10 -> how far the liquid has sunk, in glass pixels.
  function pour(id, level, warn) {
    var el = root.document.querySelector('[data-orb="' + id + '"]');
    if (!el) return;
    el.querySelector('.liquid').style.transform = 'translateY(' + Math.round((10 - level) * 2.2 + 1) + 'px)';
    el.toggleAttribute('data-warn', warn);
  }
  function setUse(level) { pour('use', level, level <= 2); }
  function setContext(level) { pour('ctx', level, level >= root.QuestStatus.HEAVY); }
  function update(slide, beat) {
    var use = useAt(slide, beat), g = goal(slide, beat), el = root.document.querySelector('#map-strip .goal');
    setContext(root.QuestStatus.bagAt(slide, beat));
    setUse(use);
    if (el) { el.querySelector('b').textContent = g.text; el.toggleAttribute('data-done', g.done); }
  }

  root.QuestHud = { bar: bar, update: update, html: html, useAt: useAt, goal: goal, setContext: setContext, setUse: setUse, LEFT: LEFT };
  if (root.document && root.document.getElementById) {
    var stage = root.document.getElementById('stage'), box = root.document.createElement('div');
    box.id = 'hud'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = html();
    stage.appendChild(box);
  }
  if (node) module.exports = root.QuestHud;
})(typeof window !== 'undefined' ? window : globalThis);
