/* The word book window of part 3. Two kinds share the big word, the row of six names and the sentence to say.
   'jargon' (P.jargon): professional terms, each with a moving picture from demos.js.
   'field' (P.terms): the first words of one trade. One piece of work gets better with every word.
   Beat 1 shows the poor version, then one beat per word (before and after), then first against last.
   A name explains itself under the pointer. Pressing it goes to its beat and plays it. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var Loud = root.QuestLoud || (node && require('./loud.js'));
  var Demos = root.QuestDemos || (node && require('./demos.js'));
  var W = root.QuestWindow || (node && require('./window.js'));
  var Panel = root.QuestPanel || (node && require('./panel.js'));

  // The same picture at every stage; field.css changes it by data-n, the number of words used so far.
  var ART = {
    image: function () {
      return '<div class="fp"><div class="pic"><svg viewBox="0 0 382 540" aria-hidden="true"><path class="c-sky" d="M0 0h382v540H0z"/><circle class="c-sun" cx="78" cy="236" r="40"/>' +
        '<path class="c-hill" d="M0 330 90 252l70 52 84-78 138 104v60H0z"/><path class="c-sea" d="M0 330h382v90H0z"/><path class="c-sand" d="M0 404q96-26 191 0t191 0v136H0z"/></svg>' +
        '<div class="who"><i class="mat"></i><i class="card"></i>' + R.sprite('player', 6) + '</div></div><b>강릉 봄 소풍</b><p>4월 10일 토요일</p></div>';
    }
  };

  function wordsHtml(s) { return s.data.words.map(function (w) { return Loud.words(Loud.timed(w)); }).join(''); }
  function frame(s, art) {
    return W.frame('base field', '', '용어 사전', s.title.replace(' 용어', ''), wordsHtml(s) + art + '<ol class="fd-strip">' + s.data.terms.map(function (t, i) {
      return '<li><button type="button" data-id="' + i + '"' + (t.length > 8 ? ' class="long"' : '') + '>' + R.esc(t) + '</button></li>';
    }).join('') + '</ol><div class="tip" role="status"></div>') + R.dialog(s) + '<p class="fd-tag">이렇게 말해요</p>';
  }
  function term(s, i) {
    var F = root.QuestFieldTerms || require('./field-terms.js');
    return F.field(s.data.field).terms.filter(function (t) { return t.term === s.data.terms[i]; })[0];
  }
  function show(box, s, b) {
    var tipEl = box.querySelector('.tip');
    if (box._at === b) return;
    box._at = b;
    if (b) {
      var t = term(s, Number(b.dataset.id));
      tipEl.innerHTML = Panel.tipHtml({ name: t.term, mark: t.en, one: t.plain, rows: [['이렇게 말해요', '“' + t.ask + '”']] });
      var p = W.settle(tipEl, W.place(b, box));
      tipEl.style.transform = 'translate(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px)';
    }
    tipEl.toggleAttribute('data-on', !!b);
  }
  // Goes to the beat of that name, then plays it once the page has settled.
  function jump(s, n, keep) {
    var stage = root.QuestStage.instance;
    stage.go(stage.deck.state().slide, n);
    if (keep) root.document.querySelector('.fd-strip [data-id="' + (n - 1) + '"]').focus();
    root.setTimeout(function () { var st = stage.deck.state(); if (root.QuestContent.slides[st.slide] === s && st.beat === n) R.setBeat(s, n, n - 1); }, 80);
  }
  function wire(el, s) {
    var box = el.querySelector('.win');
    function over(e) {
      if (e.type === 'mousemove' ? !e.movementX && !e.movementY : !e.target.matches(':focus-visible')) return;   // a new slide under a resting mouse stays quiet
      show(box, s, e.target.closest('.fd-strip button'));
    }
    show(box, s, null);
    box.onmousemove = over;
    if (box._in) box.removeEventListener('focusin', box._in);
    box._in = over; box.addEventListener('focusin', over);
    box.onmouseleave = function () { show(box, s, null); };
    box.onclick = function (e) {
      var b = e.target.closest('.fd-strip button');
      if (!b) return;                 // anywhere else turns the page, as before
      e.stopPropagation();
      jump(s, Number(b.dataset.id) + 1, e.detail === 0);
      W.backToStage(e);
    };
  }
  // The word, the strip and the tag for this beat. Returns true when the beat was just reached going forward.
  function setWords(el, s, beat, prev) {
    var last = beat === s.data.terms.length + 1, play = prev === undefined ? beat === 0 : beat === prev + 1;
    [].forEach.call(el.querySelectorAll('.field .words'), function (w, i) { w.toggleAttribute('data-now', i === beat); w.toggleAttribute('data-on', i === beat && play); });
    [].forEach.call(el.querySelectorAll('.fd-strip button'), function (b, i) { b.dataset.state = last || i < beat - 1 ? 'done' : i === beat - 1 ? 'now' : 'later'; Panel.pressed(b, i === beat - 1); });
    wire(el, s);
    el.querySelector('.fd-tag').hidden = beat === 0 || last;
    return play;
  }

  R.addKind('jargon', function (s) {
    return frame(s, '<div class="jg-art"></div>');
  }, function (el, s, beat, prev, held) {
    var art = el.querySelector('.jg-art'), list = s.data.demos[beat], play = setWords(el, s, beat, prev);
    art.innerHTML = list.map(function (d) { return '<figure>' + (list.length > 1 ? '<figcaption>' + R.esc(d[1]) + '</figcaption>' : '') + '<div></div></figure>'; }).join('');
    art.dataset.count = list.length;
    // The word lands first, then the picture moves.
    [].forEach.call(art.querySelectorAll('figure > div'), function (box, i) { Demos.mount(box, list[i][0], (held || 0) + (play ? 700 : 0)); });
  });

  R.addKind('field', function (s) {
    var art = ART[s.data.field]();
    return frame(s, '<div class="fd-art"><figure class="old"><figcaption></figcaption>' + art + '</figure><i class="arrow"></i><figure class="new"><figcaption></figcaption>' + art + '</figure></div>');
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
