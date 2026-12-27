(function (root) {
  'use strict';

  var STAGE_W = 1920;
  var STAGE_H = 1080;

  // Chapter 0 = opening, 1..10 = the ten steps (spec 4), 11 = finale.
  var CHAPTER_NAMES = [
    '오프닝', '캐릭터 선택', '레벨업', '인벤토리', '스킬북', '무기',
    '전직', '길드', '파티 사냥', '자동사냥', '군단장', '마무리'
  ];

  // spec 5: session -> the two steps it covers.
  var SESSION_CHAPTERS = { 1: [1, 2], 2: [3, 4], 3: [5, 6], 4: [7, 8], 5: [9, 10] };

  // Used only when window.QuestContent is absent, so the shell can be checked
  // in a browser before the content tasks land.
  var DEMO_SLIDES = [
    { id: 'demo-title', chapter: 0, kind: 'title', title: 'AI 원정대', notes: '' },
    { id: 'demo-map', chapter: 0, kind: 'map', title: '10단계 성장 지도', notes: '' },
    {
      id: 'demo-scene', chapter: 1, kind: 'scene', title: '동료의 직업 고르기', notes: '',
      beats: [
        { caption: '동료 셋이 줄지어 선다.', sr: '왼쪽부터 글 동료, 그림 동료, 검색 동료가 서 있다.' },
        { caption: '할 일 카드가 가운데로 온다.', sr: '할 일 카드가 화면 가운데에 놓였다.' },
        { caption: '일에 맞는 동료가 앞으로 나온다.', sr: '글 동료가 한 칸 앞으로 나와 카드를 받았다.' }
      ]
    },
    { id: 'demo-question', chapter: 2, kind: 'question', title: '주문을 어떻게 걸까?', notes: '' }
  ];

  function computeStageScale(viewW, viewH) {
    var scale = Math.min(viewW / STAGE_W, viewH / STAGE_H);
    return {
      scale: scale,
      offsetX: Math.round((viewW - STAGE_W * scale) / 2),
      offsetY: Math.round((viewH - STAGE_H * scale) / 2)
    };
  }

  function chapterLabel(chapter) {
    var name = CHAPTER_NAMES[chapter] || '';
    return chapter >= 1 && chapter <= 10 ? chapter + '단계 ' + name : name;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Stand-in until render.js (Task 4) exists: title on the left, an empty
  // scene canvas carrying data-beat on the right.
  function fallbackRender(slide, beat) {
    var el = document.getElementById('slide-root');
    el.innerHTML =
      '<div class="slide-text"><h2>' + escapeHtml(slide.title || '') + '</h2></div>' +
      '<div class="slide-canvas" data-scene-root data-beat="' + beat + '"></div>';
  }

  function isTypingTarget(t) {
    if (!t || !t.tagName) return false;
    return t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  }

  function closestOf(t, sel) {
    return t && typeof t.closest === 'function' ? t.closest(sel) : null;
  }

  var CONTROL_SEL = 'button, a[href], input, textarea, select, label, summary, [data-go-chapter]';

  // A focused button/link handles its own Enter/Space; the deck must not
  // also advance (spec 11: keyboard users pick a stage from the contents grid).
  function controlOwnsKey(target, key) {
    if (key !== 'Enter' && key !== ' ' && key !== 'Spacebar' && key !== 'Space') return false;
    return !!closestOf(target, CONTROL_SEL);
  }

  // Click on the stage (spec 6: "→ 키(또는 클릭)"). A contents cell jumps to
  // its step; other controls and the contents grid are left alone; anywhere
  // else advances one beat unless the user is selecting text.
  function clickToCommand(target, hasSelection) {
    var go = closestOf(target, '[data-go-chapter]');
    if (go) {
      var ch = parseInt(go.getAttribute('data-go-chapter'), 10);
      return ch >= 1 && ch <= 10 ? { type: 'chapter', chapter: ch } : null;
    }
    if (closestOf(target, CONTROL_SEL) || closestOf(target, '.map-grid')) return null;
    if (hasSelection) return null;
    return { type: 'next' };
  }

  function nextFrame(fn) {
    var raf = root.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    // Two frames: the instant state must be painted before transitions return.
    raf(function () { raf(fn); });
  }

  function mount(slides, renderSlide) {
    var E = root.QuestEngine;
    var doc = root.document;
    var render = renderSlide || fallbackRender;
    var stage = doc.getElementById('stage');
    var slideRoot = doc.getElementById('slide-root');
    var strip = doc.getElementById('map-strip');
    var caption = doc.getElementById('caption');
    var session = E.parseSession(root.location.search);
    var highlighted = session ? SESSION_CHAPTERS[session] : [];

    function findSlide(pred) {
      for (var i = 0; i < slides.length; i++) if (pred(slides[i])) return i;
      return -1;
    }

    // ---- shell: step name on the left, ten pips on the right ----
    var items = '';
    for (var c = 1; c <= 10; c++) {
      items += '<li data-chapter="' + c + '"' + (highlighted.indexOf(c) >= 0 ? ' data-session' : '') +
        '><span class="sr-only">' + escapeHtml(chapterLabel(c)) + (highlighted.indexOf(c) >= 0 ? ' · 이번 회차' : '') + '</span></li>';
    }
    var status = root.QuestStatus;   // v3: equipment slots and bag weight instead of plain pips
    strip.innerHTML = status ? status.markup() : '<p class="map-label"></p><ol aria-label="10단계 지도">' + items + '</ol>';
    var stripItems = strip.querySelectorAll('li');
    var mapLabel = strip.querySelector('.map-label');

    // ---- start position: hash > session map slide > first slide ----
    var start = null;
    var fromHash = E.parseHash(root.location.hash, slides.length);
    if (fromHash) start = fromHash;
    else if (session) start = { slide: Math.max(0, findSlide(function (s) { return s.kind === 'map'; })), beat: 0 };
    var deck = E.createDeck(slides, start);
    var shown = null;
    var instantToken = 0;
    var pace = root.QuestPace && root.QuestPace.mount(stage, function () {
      apply(deck.next(), false, false);
    }, function () { postState(deck.state()); });

    function updateShell(st) {
      var slide = slides[st.slide];
      for (var i = 0; i < stripItems.length; i++) {
        var ch = i + 1;
        if (ch === st.chapter) stripItems[i].setAttribute('aria-current', 'step');
        else stripItems[i].removeAttribute('aria-current');
        if (ch < st.chapter) stripItems[i].setAttribute('data-state', 'done');
        else stripItems[i].removeAttribute('data-state');
      }
      var step = root.QuestSteps && root.QuestSteps[st.chapter - 1];
      var name = step ? step.name : st.chapter > 10 && root.QuestSteps.bonus || (st.chapter ? '마무리' : '오프닝');
      var label = step ? '<span class="no">' + st.chapter + '</span>' + escapeHtml(name) + '<span class="tm">' + escapeHtml(step.term) + '</span>' : escapeHtml(name);
      if (mapLabel.innerHTML !== label) mapLabel.innerHTML = label;
      if (status) status.update(slide, st.beat);

      var beat = slide.beats && slide.beats[st.beat];
      var text = beat ? beat.caption : slide.title || '';
      // aria-live: write only when the text actually changes.
      if (caption.textContent !== text) caption.textContent = text;
    }

    // jump: non-sequential navigation (hash, number keys, O/G, Home/End, go()).
    // The renderer then swaps the slide at once instead of crossfading.
    function apply(st, forceInstant, jump) {
      var slide = slides[st.slide];
      var sameSlide = shown && shown.slide === st.slide && !forceInstant;
      if (sameSlide) {
        if (shown.beat !== st.beat) {
          root.QuestRender.setBeat(slide, st.beat, shown.beat);
        }
      } else {
        var token = ++instantToken;
        stage.setAttribute('data-instant', '');
        render(slide, st.beat, { instant: true, session: session, jump: jump });
        // Only the latest instant render may clear the flag.
        nextFrame(function () { if (token === instantToken) stage.removeAttribute('data-instant'); });
      }
      if (pace) pace.update(slide, st.beat, sameSlide && !jump && st.beat === shown.beat + 1);
      shown = { slide: st.slide, beat: st.beat };
      updateShell(st);
      var hash = E.formatHash(st);
      if (root.location.hash !== hash && root.history && root.history.replaceState) {
        root.history.replaceState(null, '', hash);
      }
      postState(st);
      return st;
    }

    // ---- presenter sync (BroadcastChannel; absent in node and some file:// contexts) ----
    var channel = null;
    function postState(st) {
      if (!channel) return;
      var message = { type: 'state', slide: st.slide, beat: st.beat };
      if (pace) message.pace = pace.mode();
      channel.postMessage(message);
    }

    function run(cmd) {
      var st = deck.state();
      switch (cmd.type) {
        case 'next': return deck.next();
        case 'prev': return pace && st.beat > 0 ? deck.goTo(st.slide, pace.previous(slides[st.slide], st.beat)) : deck.prev();
        case 'pause': if (pace) pace.pause(); return st;
        case 'first': return deck.goTo(0, 0);
        case 'last': return deck.goTo(slides.length - 1, Infinity);
        case 'chapter': return deck.goToChapter(cmd.chapter);
        case 'home': root.location.href = 'start.html'; return st;
        case 'grid': {
          var m = findSlide(function (s) { return s.kind === 'map' || s.id === 's10-map'; });
          return m >= 0 ? deck.goTo(m, 0) : deck.goToChapter(0);
        }
      }
      return st;
    }

    // An open dialog (the contents panel) owns the keyboard.
    function dialogOpen() { return !!(doc.querySelector && doc.querySelector('dialog[open]')); }

    function onKey(e) {
      if (dialogOpen()) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTypingTarget(e.target)) return;
      if (controlOwnsKey(e.target, e.key)) return;
      var cmd = E.keyToCommand(e.key);
      if (!cmd) return;
      e.preventDefault();
      if (pace && e.repeat && (cmd.type === 'next' || cmd.type === 'prev')) return;
      var before = deck.state();
      var after = run(cmd);
      var jump = cmd.type !== 'next' && cmd.type !== 'prev';
      if (after.slide !== before.slide || after.beat !== before.beat) apply(after, false, jump);
    }

    function onClick(e) {
      if (e.button !== undefined && e.button !== 0) return;
      var sel = root.getSelection ? String(root.getSelection() || '') : '';
      var cmd = clickToCommand(e.target, sel !== '');
      if (!cmd) return;
      var before = deck.state();
      var after = run(cmd);
      if (after.slide !== before.slide || after.beat !== before.beat) {
        apply(after, false, cmd.type !== 'next' && cmd.type !== 'prev');
      }
      // The pressed contents button is gone after a jump: keep keyboard flow
      // on the stage instead of dropping focus to <body>.
      if (cmd.type === 'chapter' && stage.focus) stage.focus({ preventScroll: true });
    }

    function onHashChange() {
      var pos = E.parseHash(root.location.hash, slides.length);
      if (!pos) return;
      var st = deck.goTo(pos.slide, pos.beat);
      apply(st, true, true);
    }

    function fit() {
      var s = computeStageScale(root.innerWidth, root.innerHeight);
      stage.style.transform = 'translate(' + s.offsetX + 'px, ' + s.offsetY + 'px) scale(' + s.scale + ')';
    }

    // A presenter command behaves like the same key press. A command that
    // changes nothing still re-posts state, so a fresh presenter can sync.
    function onChannelMessage(ev) {
      var msg = ev && ev.data;
      if (!msg || msg.type !== 'command' || !msg.command || typeof msg.command.type !== 'string') return;
      if (pace && msg.command.type !== 'sync') root.QuestAutoplay.stop();
      var before = deck.state();
      var after = run(msg.command);
      if (after.slide !== before.slide || after.beat !== before.beat) {
        var t = msg.command.type;
        apply(after, false, t !== 'next' && t !== 'prev');
      } else {
        postState(after);
      }
    }
    if (typeof root.BroadcastChannel !== 'undefined') {
      try {
        channel = new root.BroadcastChannel(root.QuestDeck || 'ai-quest');
        channel.onmessage = onChannelMessage;
      } catch (err) { channel = null; }
    }

    root.addEventListener('keydown', onKey);
    root.addEventListener('hashchange', onHashChange);
    root.addEventListener('resize', fit);
    stage.addEventListener('click', onClick);
    fit();
    apply(deck.state(), true, true);

    return {
      deck: deck,
      pace: pace,
      session: session,
      go: function (slide, beat) { return apply(deck.goTo(slide, beat), true, true); },
      unmount: function () {
        if (pace) pace.unmount();
        root.removeEventListener('keydown', onKey);
        root.removeEventListener('hashchange', onHashChange);
        root.removeEventListener('resize', fit);
        stage.removeEventListener('click', onClick);
        if (channel) { channel.onmessage = null; channel.close(); channel = null; }
      }
    };
  }

  function boot() {
    var content = root.QuestContent;
    var slides = content && content.slides && content.slides.length ? content.slides : DEMO_SLIDES;
    var renderer = root.QuestRender && root.QuestRender.renderSlide;
    api.instance = mount(slides, renderer || fallbackRender);
  }

  var api = {
    computeStageScale: computeStageScale,
    chapterLabel: chapterLabel,
    controlOwnsKey: controlOwnsKey,
    clickToCommand: clickToCommand,
    mount: mount,
    CHAPTER_NAMES: CHAPTER_NAMES,
    SESSION_CHAPTERS: SESSION_CHAPTERS,
    DEMO_SLIDES: DEMO_SLIDES,
    instance: null
  };

  root.QuestStage = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  if (root.document && root.document.getElementById && root.document.getElementById('stage')) {
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
})(typeof window !== 'undefined' ? window : globalThis);
