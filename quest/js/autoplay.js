/* Plays a deck by itself, like a video. V or the button starts it; any key or click hands control back.
   R plays the current beat again. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var READ = { markdown: 14500, need: 7000, roles: 6500, finder: 7000, field: 5200, jargon: 6600, memo: 5600,
    street: 6500, road: 5600, moves: 5600, ask: 5200, locks: 6000, trap: 6000 };   // tables and lists need reading time
  var timer = 0, playing = false, button = null;

  // How long a beat stays: its own hold in part 2, otherwise the time it takes to read the line aloud.
  function hold(s, beat) {
    if (s.shots) return s.shots[beat].hold || 3200;
    var loud = ((root.QuestLoudWords || {})[s.id] || {})[beat + 1];
    return Math.max((s.data && s.data.field === 'camera') || /-kinds$/.test(s.id) ? 8300 : READ[s.kind] || (s.data && s.data.roomy ? 5600 : 3400), 1500 + 95 * R.plain(s.beats[beat].say).length) + (loud && !loud.stay ? root.QuestLoud.PUNCH : 0);
  }
  function schedule(s, beat) {
    clearTimeout(timer);
    if (!playing) return;
    var all = root.QuestContent.slides;
    if (s === all[all.length - 1] && beat >= s.beats.length - 1) { timer = setTimeout(stop, 400); return; }
    timer = setTimeout(function () { root.dispatchEvent(new root.KeyboardEvent('keydown', { key: 'ArrowRight' })); }, hold(s, beat));
  }
  function paint() {
    var t = playing ? '멈추기' : '영상으로 보기';
    button.innerHTML = '<svg viewBox="0 0 12 12" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="' + (playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 1l9 5-9 5z') + '"/></svg><span>' + t + '</span>';
    button.setAttribute('aria-label', t); button.title = t + ' (V)';
    button.toggleAttribute('data-playing', playing);
    var stage = root.QuestStage && root.QuestStage.instance;
    if (stage && stage.pace) stage.pace.notify();
  }
  function stop() { clearTimeout(timer); playing = false; paint(); }
  function current() {
    var st = root.QuestStage.instance.deck.state();
    return { s: root.QuestContent.slides[st.slide], beat: st.beat, last: st.slide === root.QuestContent.slides.length - 1 };
  }
  function toggle() {
    if (playing) return stop();
    var c = current();
    playing = true; paint();
    if (c.last && c.beat === c.s.beats.length - 1) root.QuestStage.instance.go(0, 0);
    else schedule(c.s, c.beat);
  }
  function replay() {
    var c = current();
    if (!c.beat) return R.renderSlide(c.s, 0);
    R.setBeat(c.s, c.beat - 1);
    void root.document.getElementById('slide-root').offsetWidth;   // settle once, then play the beat again
    R.setBeat(c.s, c.beat, c.beat - 1);
  }

  if (root.document) {
    R.onBeat(function (el, s, beat) { schedule(s, beat); });
    root.addEventListener('DOMContentLoaded', function () {
      button = root.document.createElement('button');
      button.type = 'button'; button.className = 'film-play';
      button.addEventListener('click', function () { toggle(); button.blur(); });
      root.document.querySelector('#map-strip .status').appendChild(button); paint();
      root.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || root.document.querySelector('dialog[open]')) return;
        if (e.key === 'v' || e.key === 'V') return toggle();
        if (e.key === 'r' || e.key === 'R') { stop(); return replay(); }
        if (playing && e.isTrusted) stop();
      }, true);
      root.document.getElementById('stage').addEventListener('click', function (e) { if (playing && !e.target.closest('.film-play')) stop(); }, true);
    });
  }

  root.QuestAutoplay = { hold: hold, active: function () { return playing; }, stop: function () { if (playing) stop(); } };
  if (node) module.exports = root.QuestAutoplay;
})(typeof window !== 'undefined' ? window : globalThis);
