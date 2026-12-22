/* Big moving words, shared by all three parts.
   Part 2 lays them beside the Orca window (film.js). Parts 1 and 3 lay them over a scene for a moment:
   QuestLoudWords[slide id][beat] = { words: [[text, role]], stay, crowd }.
   stay: the card holds for the whole beat. Otherwise it flashes, leaves, and the scene goes on. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var PUNCH = 1750;   // the scene starts to move just before a flash is gone (loud-punch in loud.css)

  // "big//small" puts a small line under a big one.
  function label(t) {
    var p = t.split('//');
    return R.rich(p[0]) + (p[1] ? '<small>' + R.rich(p[1]) + '</small>' : '');
  }
  // list: [text, role, effect, delay]. Role sets the size, effect sets how it lands.
  function words(list, attr) {
    return '<div class="words"' + (attr || '') + '>' + (list || []).map(function (w) {
      var len = /^step/.test(w[1]) ? ' data-len="' + Math.min(4, w[0].split('//')[0].length) + '"' : '';
      return '<p class="w-' + w[1] + '"' + len + ' data-fx="' + (w[2] || 'rise') + '" style="--d:' + (w[3] || 0) + 'ms">' + label(w[0]) + '</p>';
    }).join('') + '</div>';
  }
  // Fills in how and when each word lands: small first, big next, the explanation last.
  function timed(list) {
    var t = 0, n = 0;
    return list.map(function (w) {
      var role = w[1].split(' ')[0], d = w[3];
      if (d === undefined) {
        if (role === 'lead') d = 0;
        else if (role === 'step') d = 350 + 350 * n++;
        else if (role === 'sub') d = t + 600;
        else d = t ? t + 650 : 350;
      }
      t = Math.max(t, d);
      return [w[0], w[1], w[2] || (role === 'lead' || role === 'sub' ? 'rise' : role === 'step' && !/last/.test(w[1]) ? 'tick' : 'slam'), d];
    });
  }

  function card(slide, beat) {
    var all = (root.QuestLoudWords || {})[slide.id];
    return (all && all[beat + 1]) || null;
  }
  function calm() { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  // Returns how long the scene has to wait, in ms.
  function onBeat(el, slide, beat, prev) {
    var c = card(slide, beat), box = el.querySelector('.loudbox');
    var play = prev === undefined ? beat === 0 : beat === prev + 1;
    if (!c || (!c.stay && (!play || calm()))) {
      if (box && box.dataset.state === 'in' && play && !calm()) box.dataset.state = 'out';
      else if (box) box.remove();
      return 0;
    }
    if (box) box.remove();
    // The bright line below says the same thing, so screen readers skip the card.
    el.insertAdjacentHTML('beforeend', '<div class="loudbox" data-mode="loud" aria-hidden="true" data-state="' + (!c.stay ? 'punch' : play ? 'in' : 'still') + '"><div class="in"><div class="night"></div>' +
      words(timed(c.words), play ? ' data-on' : '') + '</div></div>');
    return c.stay ? 0 : PUNCH;
  }
  if (root.document) R.onBeat(onBeat);

  var api = { words: words, timed: timed, onBeat: onBeat, PUNCH: PUNCH };
  root.QuestLoud = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
