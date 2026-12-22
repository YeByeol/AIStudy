/* Two kinds of word slides that share the big word, the strip and the sentence to say.
   'jargon' (P.jargon): professional terms, each with a moving picture from demos.js.
   'field' (P.terms): the first words of one trade. One piece of work gets better with every word.
   Beat 1 shows the poor version, then one beat per word (before and after), then first against last. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var Loud = root.QuestLoud || (node && require('./loud.js'));
  var Demos = root.QuestDemos || (node && require('./demos.js'));

  // The same picture at every stage; field.css changes it by data-n, the number of words used so far.
  var ART = {
    image: function () {
      return '<div class="fp"><div class="pic"><svg viewBox="0 0 382 540" aria-hidden="true"><path class="c-sky" d="M0 0h382v540H0z"/><circle class="c-sun" cx="78" cy="236" r="40"/>' +
        '<path class="c-hill" d="M0 330 90 252l70 52 84-78 138 104v60H0z"/><path class="c-sea" d="M0 330h382v90H0z"/><path class="c-sand" d="M0 404q96-26 191 0t191 0v136H0z"/></svg>' +
        '<div class="who"><i class="mat"></i><i class="card"></i>' + R.sprite('player', 6) + '</div></div><b>강릉 봄 소풍</b><p>4월 10일 토요일</p></div>';
    }
  };

  function wordsHtml(s) { return '<p class="scene-title">' + R.esc(s.title) + '</p>' + s.data.words.map(function (w) { return Loud.words(Loud.timed(w)); }).join(''); }
  function stripHtml(s) { return '<ol class="fd-strip">' + s.data.terms.map(function (t) { return '<li' + (t.length > 8 ? ' class="long"' : '') + '><span>' + R.esc(t) + '</span></li>'; }).join('') + '</ol>'; }
  // The word, the strip and the tag for this beat. Returns true when the beat was just reached going forward.
  function setWords(el, s, beat, prev) {
    var last = beat === s.data.terms.length + 1, play = prev === undefined ? beat === 0 : beat === prev + 1;
    [].forEach.call(el.querySelectorAll('.field .words'), function (w, i) { w.toggleAttribute('data-now', i === beat); w.toggleAttribute('data-on', i === beat && play); });
    [].forEach.call(el.querySelectorAll('.fd-strip li'), function (li, i) { li.dataset.state = last || i < beat - 1 ? 'done' : i === beat - 1 ? 'now' : 'later'; });
    el.querySelector('.fd-tag').hidden = beat === 0 || last;
    return play;
  }

  R.addKind('jargon', function (s) {
    return '<div class="world field jargon">' + wordsHtml(s) + '<div class="jg-art"></div>' + stripHtml(s) + '</div>' + R.dialog(s) + '<p class="fd-tag">이렇게 말해요</p>';
  }, function (el, s, beat, prev, held) {
    var art = el.querySelector('.jg-art'), list = s.data.demos[beat], play = setWords(el, s, beat, prev);
    art.innerHTML = list.map(function (d) { return '<figure>' + (list.length > 1 ? '<figcaption>' + R.esc(d[1]) + '</figcaption>' : '') + '<div></div></figure>'; }).join('');
    art.dataset.count = list.length;
    // The word lands first, then the picture moves.
    [].forEach.call(art.querySelectorAll('figure > div'), function (box, i) { Demos.mount(box, list[i][0], (held || 0) + (play ? 700 : 0)); });
  });

  R.addKind('field', function (s) {
    var art = ART[s.data.field]();
    return '<div class="world field">' + wordsHtml(s) +
      '<div class="fd-art"><figure class="old"><figcaption></figcaption>' + art + '</figure><i class="arrow"></i><figure class="new"><figcaption></figcaption>' + art + '</figure></div>' +
      stripHtml(s) + '</div>' + R.dialog(s) + '<p class="fd-tag">이렇게 말해요</p>';
  }, function (el, s, beat, prev, held) {
    var box = el.querySelector('.field'), n = s.data.terms.length, last = beat === n + 1;
    var play = setWords(el, s, beat, prev);
    var old = box.querySelector('.old'), now = box.querySelector('.new'), done = Math.min(beat, n), from = last ? 0 : Math.max(0, beat - 1);
    function set(fig, v, label) { fig.dataset.n = v; fig.querySelector('figcaption').textContent = label; }
    box.dataset.view = beat === 0 ? 'one' : 'two';
    // Start from the version before this word, let it settle without motion, then change.
    box.toggleAttribute('data-still', true);
    set(old, from, last ? '처음' : '말하기 전');
    set(now, play && beat ? from : done, beat === 0 ? '' : last ? '여섯 번 고친 뒤' : '말한 뒤');
    if (!play || !beat) return;
    void now.offsetWidth;
    box.style.setProperty('--go', (held ? held + 350 : 1000) + 'ms');
    box.removeAttribute('data-still');
    now.dataset.n = done;
  });

  if (node) module.exports = { ART: ART };
})(typeof window !== 'undefined' ? window : globalThis);
