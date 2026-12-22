(function (root) {
  'use strict';

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  function beatCountOf(slide) {
    return slide && slide.beats && slide.beats.length ? slide.beats.length : 1;
  }

  function createDeck(slides, start) {
    var count = slides.length;
    var cur = { slide: 0, beat: 0 };

    function snapshot() {
      return Object.freeze({
        slide: cur.slide,
        beat: cur.beat,
        slideCount: count,
        beatCount: beatCountOf(slides[cur.slide]),
        chapter: slides[cur.slide].chapter
      });
    }

    function goTo(slide, beat) {
      var s = clamp(Math.floor(Number(slide)) || 0, 0, count - 1);
      var b = clamp(Math.floor(Number(beat === undefined ? 0 : beat)) || 0, 0, beatCountOf(slides[s]) - 1);
      cur = { slide: s, beat: b };
      return snapshot();
    }

    function next() {
      if (cur.beat < beatCountOf(slides[cur.slide]) - 1) return goTo(cur.slide, cur.beat + 1);
      if (cur.slide < count - 1) return goTo(cur.slide + 1, 0);
      return snapshot();
    }

    function prev() {
      if (cur.beat > 0) return goTo(cur.slide, cur.beat - 1);
      if (cur.slide > 0) return goTo(cur.slide - 1, beatCountOf(slides[cur.slide - 1]) - 1);
      return snapshot();
    }

    function goToChapter(chapter) {
      for (var i = 0; i < count; i++) {
        if (slides[i].chapter === chapter) return goTo(i, 0);
      }
      return snapshot();
    }

    goTo(start ? start.slide : 0, start ? start.beat : 0);

    return {
      state: snapshot,
      next: next,
      prev: prev,
      goTo: goTo,
      goToChapter: goToChapter
    };
  }

  // '#<slide>.<beat>' or '#<slide>', both 1-based. Out-of-range values are
  // clamped later by Deck.goTo; the slide index is clamped here to slideCount.
  function parseHash(hash, slideCount) {
    var m = /^#?(\d+)(?:\.(\d+))?$/.exec(typeof hash === 'string' ? hash : '');
    if (!m) return null;
    var slide = parseInt(m[1], 10);
    var beat = m[2] === undefined ? 1 : parseInt(m[2], 10);
    if (slide < 1 || beat < 1) return null;
    return { slide: Math.min(slide, Math.max(1, slideCount)) - 1, beat: beat - 1 };
  }

  function formatHash(pos) {
    return '#' + (pos.slide + 1) + (pos.beat > 0 ? '.' + (pos.beat + 1) : '');
  }

  function keyToCommand(key) {
    switch (key) {
      case 'ArrowRight': case ' ': case 'Space': case 'PageDown': return { type: 'next' };
      case 'ArrowLeft': case 'PageUp': return { type: 'prev' };
      case 'Home': return { type: 'first' };
      case 'End': return { type: 'last' };
      case 'o': case 'O': return { type: 'chapter', chapter: 0 };
      case 'h': case 'H': return { type: 'home' };
      case 'g': case 'G': return { type: 'grid' };
      case '0': return { type: 'chapter', chapter: 10 };
    }
    if (typeof key === 'string' && /^[1-9]$/.test(key)) return { type: 'chapter', chapter: Number(key) };
    return null;
  }

  function parseSession(search) {
    var m = /[?&]session=(\d+)(?:&|$)/.exec(typeof search === 'string' ? search : '');
    if (!m) return null;
    var n = parseInt(m[1], 10);
    return n >= 1 && n <= 5 ? n : null;
  }

  var api = {
    createDeck: createDeck,
    parseHash: parseHash,
    formatHash: formatHash,
    keyToCommand: keyToCommand,
    parseSession: parseSession
  };

  root.QuestEngine = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
