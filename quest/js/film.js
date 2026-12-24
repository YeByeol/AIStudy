/* 'film' slides: big moving words next to a working app window.
   One slide, many beats. Anything with data-at="3-5 8" is on during those beats (1-based);
   --d is its delay when the beat plays forward. Going back or jumping shows the end state at once.
   shots[i] = { mode: 'loud' | 'split' | 'light', cam: [x, y, zoom], cur: [x, y], click, wait, hold }. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var Loud = root.QuestLoud || (node && require('./loud.js'));
  var APP_W = 1174, APP_H = 640;

  function during(at, beat) {
    return at.split(' ').some(function (r) {
      var p = r.split('-');
      return beat >= Number(p[0]) && beat <= Number(p[1] || p[0]);
    });
  }
  // Keeps the target in the middle without showing past the window's edge.
  function camera(c) {
    var z = c[2];
    function clamp(v, size) { return Math.round(Math.max(size - size * z, Math.min(0, v))); }
    return 'translate(' + clamp(APP_W / 2 - c[0] * z, APP_W) + 'px,' + clamp(APP_H / 2 - c[1] * z, APP_H) + 'px) scale(' + z + ')';
  }

  R.addKind('film', function (s) {
    var game = root.QuestHud;   // part 2 is played on the game screen: the line is spoken in the panel, and a label stays when the camera moves in
    return '<div class="film" data-scene="' + s.id.slice(4) + '"><div class="night"></div>' + s.back +
      (!s.app ? '' : '<div class="appwin"><div class="cam">' + s.app + '<div class="cursor"><i class="ring"></i><svg viewBox="0 0 16 22" width="48" height="66" aria-hidden="true"><path d="M1 1v17l4-4 3 7 3-1-3-7h6z" fill="#fff" stroke="#17242F" stroke-width="1.6"/></svg></div></div></div>' + (game ? '<p class="redrawn">다시 그린 화면</p>' : '')) +
      '<div class="copy">' + s.shots.map(function (shot, i) { return Loud.words(shot.words, ' data-at="' + (i + 1) + '"'); }).join('') + '</div></div>' + (game ? R.dialog(s) : '');
  }, function (el, s, beat, prev) {
    var film = el.querySelector('.film'), shot = s.shots[beat], play = beat === 0 || beat === prev + 1;
    film.toggleAttribute('data-still', !play);
    film.dataset.mode = shot.mode;
    film.dataset.beat = beat + 1;
    [].forEach.call(film.querySelectorAll('[data-at]'), function (n) { n.toggleAttribute('data-on', during(n.dataset.at, beat + 1)); });
    [].forEach.call(film.querySelectorAll('[data-busy]'), function (n) { n.toggleAttribute('data-working', !!n.dataset.busy && during(n.dataset.busy, beat + 1)); });
    // The three slots sit between the orbs, where the line usually is.
    film.toggleAttribute('data-slots', !!film.querySelector('.rooms > [data-on]'));
    // Nothing else beside the words: they take the middle of the screen. On the game screen the rooms lie in the panel, out of the way.
    film.toggleAttribute('data-bare', ![].some.call(film.children, function (n) {
      return !n.matches('.night,.appwin,.redrawn,.copy,.aside' + (root.QuestHud ? ',.rooms' : '')) && (n.hasAttribute('data-on') || n.querySelector('[data-on]'));
    }));
    if (!s.app) return;
    var cam = film.querySelector('.cam'), cur = film.querySelector('.cursor');
    if (shot.cam) { cam.style.transitionDelay = (shot.camWait || 0) + 'ms'; cam.style.transform = camera(shot.cam); }
    if (shot.cur) { cur.style.transitionDelay = (shot.wait || 0) + 'ms'; cur.style.transform = 'translate(' + shot.cur[0] + 'px,' + shot.cur[1] + 'px)'; }
    cur.toggleAttribute('data-on', !!shot.cur);
    cur.toggleAttribute('data-aim', !!shot.aim);
    // Two names for one ripple, so it restarts on every press.
    if (shot.click && play) cur.dataset.click = beat % 2 ? 'a' : 'b'; else delete cur.dataset.click;
  });

  var api = { during: during, camera: camera, APP_W: APP_W, APP_H: APP_H };
  root.QuestFilm = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
