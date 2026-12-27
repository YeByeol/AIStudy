/* Part 1. A press starts a short sequence within one slide. Stops use the
   1-based beat numbers in the script. Never start a timer just for landing
   on a slide, going back, following a link or opening the contents. */
(function (root) {
  'use strict';

  // First and last frames always wait. Also hold the one-line definitions,
  // audience questions, decisions and places where the speaker demonstrates a tool.
  var pauses = {
    's01-hero': [3], 's01-brain': [2],
    's02-real': [2],
    's03-ask': [4], 's03-game': [4], 's03-memory': [3],
    's04-window': [3, 5],
    's05-window': [3, 5, 7], 's05-real': [3],
    's06-game': [2], 's06-window': [3], 's06-real': [2],
    's07-window': [3], 's07-trust': [3],
    's08-seat': [3], 's08-window': [2], 's08-real': [3],
    's09-board': [3], 's09-roles': [3],
    's10-combo': [3], 's10-end': [2],
    's11-tree': [3], 's11-light': [3], 's11-ctxmode': [3]
  };
  function isStop(slide, beat) {
    if (beat <= 0 || beat >= slide.beats.length - 1) return true;
    if (beat === 1 && /-ask$/.test(slide.id)) return true;
    return (pauses[slide.id] || []).indexOf(beat + 1) >= 0;
  }
  function previous(slide, beat) {
    if (beat <= 0) return 0;
    do { beat--; } while (!isStop(slide, beat));
    return beat;
  }

  function mount(stage, advance, changed) {
    var grouped = true, timer = null;
    function mode() {
      if (root.QuestAutoplay.active()) return 'video';
      if (!grouped) return 'single';
      return timer === null ? 'ready' : 'running';
    }
    function clear() {
      if (timer === null) return;
      root.clearTimeout(timer);
      timer = null;
      stage.removeAttribute('data-continuing');
    }
    function pause() {
      if (timer === null) return;
      clear();
      changed();
    }
    function update(slide, beat, forward) {
      clear();
      if (!grouped || !forward || isStop(slide, beat) || root.QuestAutoplay.active()) return;
      // Reuse the reading time for this line, including the delay of any large title.
      var duration = root.QuestAutoplay.hold(slide, beat);
      stage.setAttribute('data-continuing', '');
      timer = root.setTimeout(function () {
        if (root.document.hidden || root.document.querySelector('dialog[open]') || root.QuestAutoplay.active()) return pause();
        clear();
        advance();
      }, duration);
    }
    function choose(on) {
      clear();
      grouped = on;
      changed();
    }
    function onControl(e) {
      if (e.target.closest('button, a, input, select, [data-go-chapter]')) pause();
    }
    function onKey(e) {
      if (e.key === 'Escape' || e.key === 'Tab' || /^Key[TVR]$/.test(e.code) || /^[tvr]$/i.test(e.key)) pause();
    }
    function onVisibility() { if (root.document.hidden) pause(); }
    stage.addEventListener('click', onControl, true);
    root.addEventListener('keydown', onKey, true);
    root.document.addEventListener('visibilitychange', onVisibility);
    return {
      mode: mode, update: update, choose: choose, pause: pause, notify: changed,
      previous: function (slide, beat) { return grouped ? previous(slide, beat) : beat - 1; },
      unmount: function () {
        clear();
        stage.removeEventListener('click', onControl, true);
        root.removeEventListener('keydown', onKey, true);
        root.document.removeEventListener('visibilitychange', onVisibility);
      }
    };
  }

  function controls(header, pace) {
    var group = root.document.createElement('div');
    group.className = 'toc-pace';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', '화면 넘기기');
    group.innerHTML = '<button type="button" aria-label="묶어서" aria-pressed="true">묶어서</button>' +
      '<button type="button" aria-label="한 장면씩" aria-pressed="false">한 장면씩</button>' +
      '<span>Esc로 멈춤</span>';
    var buttons = group.querySelectorAll('button');
    group.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      pace.choose(e.target === buttons[0]);
      buttons[0].setAttribute('aria-pressed', String(e.target === buttons[0]));
      buttons[1].setAttribute('aria-pressed', String(e.target === buttons[1]));
    });
    header.insertBefore(group, header.lastElementChild);
  }
  root.QuestPace = { isStop: isStop, previous: previous, mount: mount, controls: controls };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.QuestPace;
})(typeof window !== 'undefined' ? window : globalThis);
