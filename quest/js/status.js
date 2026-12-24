/* Status window in the top bar: ten equipment slots and the bag weight.
   The gauge is a picture, not a token count, so it never shows a number.
   slide.bag = level 0..10, or one level per beat. slide.equipped = beat (0-based) that fills this step's slot. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var STEPS = root.QuestSteps || (node && require('./steps-v3.js'));
  var CELLS = 10, HEAVY = 8, made = {};   // made: workshops of part 3 whose sample was shown

  function gauge() { return '<span class="cells">' + new Array(CELLS + 1).join('<i></i>') + '</span>'; }

  function markup() {
    var sprite = root.QuestRender.sprite, esc = root.QuestRender.esc;
    return '<div class="where"><a class="home" href="start.html" aria-label="처음 화면. 1부, 2부, 3부 고르기">처음</a><p class="map-label"></p></div><div class="status"><ol aria-label="장비 칸 ' + STEPS.length + '개">' + STEPS.map(function (s, i) {
      return '<li data-chapter="' + (i + 1) + '"><button type="button" data-go-chapter="' + (i + 1) + '" title="' + (i + 1) + '단계 ' + esc(s.name) + '"><em aria-hidden="true">' + (i + 1) + '</em>' + sprite(s.icon, 2.5) + '<span class="sr-only">' + (i + 1) + '단계 ' + esc(s.name) + ', ' + esc(s.term) + '</span></button></li>';
    }).join('') + '</ol>' + (root.QuestHud ? root.QuestHud.bar() : '<div class="bag"><span>가방</span>' + gauge() + '</div>') + '</div>';
  }

  function bagAt(slide, beat) {
    var b = slide.bag === undefined ? 0 : slide.bag;
    return Array.isArray(b) ? b[Math.min(beat, b.length - 1)] : b;
  }

  function fill(el, level) {
    [].forEach.call(el.querySelectorAll('.cells i'), function (c, i) { c.toggleAttribute('data-on', i < level); });
    el.toggleAttribute('data-heavy', level >= HEAVY);
  }
  function setBag(level) {
    var el = root.document.querySelector('#map-strip .bag');
    if (el) fill(el, level);
  }

  function update(slide, beat) {
    setBag(bagAt(slide, beat));
    if (root.QuestHud) root.QuestHud.update(slide, beat);    // parts 1 and 2: orbs and quest
    var slot = root.document.querySelector('#map-strip li[data-chapter="' + slide.chapter + '"]');
    if (slot && slide.equipped !== undefined && beat >= slide.equipped) { slot.setAttribute('data-state', 'done'); made[slide.chapter] = true; }
    if (STEPS.anyOrder) [].forEach.call(root.document.querySelectorAll('#map-strip li[data-chapter]'), function (li) {
      if (made[li.dataset.chapter]) li.setAttribute('data-state', 'done'); else li.removeAttribute('data-state');
    });
  }

  var api = { markup: markup, update: update, setBag: setBag, fill: fill, gauge: gauge, bagAt: bagAt, CELLS: CELLS, HEAVY: HEAVY };
  root.QuestStatus = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
