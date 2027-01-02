/* Presenter view: mirrors the deck window over BroadcastChannel('ai-quest').
   Pure helpers (formatElapsed, message encode/decode, view model) are exported
   for node tests; the DOM part only runs when #presenter exists. */
(function (root) {
  'use strict';

  var CHANNEL = 'ai-quest';
  var HINT_DELAY_MS = 1500;

  function formatElapsed(ms) {
    var total = Math.floor(Math.max(0, Number(ms) || 0) / 1000);
    var m = Math.floor(total / 60);
    var s = total % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function isInt(n) {
    return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 0;
  }

  // {type:'state', slide, beat} | {type:'command', command:{type,...}}
  function isMessage(m) {
    if (!m || typeof m !== 'object') return false;
    if (m.type === 'state') return isInt(m.slide) && isInt(m.beat);
    if (m.type === 'command') return !!m.command && typeof m.command === 'object' && typeof m.command.type === 'string';
    return false;
  }

  function encodeMessage(m) {
    if (!isMessage(m)) throw new Error('presenter: invalid message');
    return JSON.stringify(m);
  }

  function decodeMessage(text) {
    var m;
    try { m = JSON.parse(text); } catch (e) { return null; }
    return isMessage(m) ? m : null;
  }

  function beatsOf(slide) {
    return slide && slide.beats && slide.beats.length ? slide.beats : null;
  }

  // Everything the screen shows for one deck position.
  function describe(slides, pos) {
    var slide = slides[pos.slide];
    if (!slide) return null;
    var beats = beatsOf(slide);
    var beatCount = beats ? beats.length : 1;
    var beat = Math.min(pos.beat, beatCount - 1);
    var current = beats ? beats[beat].caption : '';
    var next = null;
    if (beats && beat + 1 < beats.length) {
      next = { kind: 'beat', text: beats[beat + 1].caption };
    } else if (slides[pos.slide + 1]) {
      var following = slides[pos.slide + 1];
      var fb = beatsOf(following);
      next = { kind: 'slide', text: fb ? fb[0].caption : '', title: following.title || '' };
    }
    // One note per beat; slides without beats carry a single note.
    function noteAt(i) { return beats ? (beats[i] ? beats[i].note || '' : '') : (i === 0 ? slide.notes || '' : ''); }
    return {
      slideNo: pos.slide + 1,
      slideTotal: slides.length,
      beatNo: beat + 1,
      beatCount: beatCount,
      title: slide.title || '',
      chapter: slide.chapter,
      current: current,
      next: next,
      noteNow: noteAt(beat),
      noteNext: noteAt(beat + 1)
    };
  }

  var api = {
    CHANNEL: CHANNEL,
    formatElapsed: formatElapsed,
    isMessage: isMessage,
    encodeMessage: encodeMessage,
    decodeMessage: decodeMessage,
    describe: describe
  };

  root.QuestPresenter = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  // ---------------- DOM ----------------
  var doc = root.document;
  if (!doc || !doc.getElementById || !doc.getElementById('presenter')) return;

  function boot() {
    var E = root.QuestEngine;
    var slides = (root.QuestContent && root.QuestContent.slides) || [];
    var el = {
      title: doc.getElementById('p-title'),
      counter: doc.getElementById('p-counter'),
      current: doc.getElementById('p-current'),
      nextLabel: doc.getElementById('p-next-label'),
      next: doc.getElementById('p-next'),
      notes: doc.getElementById('p-notes'),
      timer: doc.getElementById('p-timer'),
      reset: doc.getElementById('p-reset'),
      hint: doc.getElementById('p-hint'),
      root: doc.getElementById('presenter')
    };
    var channel = null;
    var connected = false, hasPace = false;
    var startedAt = Date.now();

    function render(pos) {
      // The standalone Part 1 deck sends the current view with its position.
      var d = slides.length ? describe(slides, pos) : pos.view;
      if (!d) return;
      el.title.textContent = d.title;
      el.counter.textContent = '슬라이드 ' + d.slideNo + '/' + d.slideTotal + '  장면 ' + d.beatNo + '/' + d.beatCount;
      el.current.textContent = d.current || d.title;
      if (d.next) {
        el.nextLabel.textContent = d.next.kind === 'beat' ? '다음 장면' : '다음 슬라이드' + (d.next.title ? ': ' + d.next.title : '');
        if (pos.pace === 'running') el.nextLabel.textContent = '이어서 재생 중 · Esc로 멈춤';
        else if (pos.pace === 'video') el.nextLabel.textContent = '영상으로 보기 · Esc로 멈춤';
        else if (pos.pace === 'ready') el.nextLabel.textContent += ' · → 누르면 진행';
        el.next.textContent = d.next.text;
      } else {
        el.nextLabel.textContent = '다음';
        el.next.textContent = '마지막 슬라이드입니다';
      }
      renderNotes(d);
    }

    // The line to say now, then the next one, quieter.
    function renderNotes(d) {
      el.notes.textContent = '';
      function line(cls, text) {
        var p = doc.createElement('p');
        p.className = cls;
        p.textContent = text;
        el.notes.appendChild(p);
      }
      line('p-note-now', d.noteNow || '(노트 없음)');
      if (d.noteNext) line('p-note-next', '다음: ' + d.noteNext);
    }

    function setConnected(on) {
      connected = on;
      el.root.setAttribute('data-connected', on ? 'true' : 'false');
      if (on) el.hint.hidden = true;
    }

    function send(command) {
      if (!channel) return;
      channel.postMessage({ type: 'command', command: command });
    }

    function onMessage(ev) {
      var m = ev && ev.data;
      if (!isMessage(m) || m.type !== 'state') return;
      hasPace = !!m.pace;
      setConnected(true);
      render(m);
    }

    if (typeof root.BroadcastChannel !== 'undefined') {
      try {
        channel = new root.BroadcastChannel(root.QuestDeck || CHANNEL);
        channel.onmessage = onMessage;
      } catch (e) { channel = null; }
    }

    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target;
      if (t && t.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
      var cmd = hasPace && e.key === 'Escape' ? { type: 'pause' } : E && E.keyToCommand(e.key);
      if (!cmd) return;
      e.preventDefault();
      if (hasPace && e.repeat && (cmd.type === 'next' || cmd.type === 'prev')) return;
      send(cmd);
    }
    root.addEventListener('keydown', onKey);

    el.reset.addEventListener('click', function () { startedAt = Date.now(); tick(); });
    function tick() { el.timer.textContent = formatElapsed(Date.now() - startedAt); }
    tick();
    root.setInterval(tick, 500);

    // Ask the deck for its position. If nobody answers, show the hint.
    setConnected(false);
    send({ type: 'sync' });
    root.setInterval(function () { if (!connected) send({ type: 'sync' }); }, 2000);
    root.setTimeout(function () { if (!connected) el.hint.hidden = false; }, HINT_DELAY_MS);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
