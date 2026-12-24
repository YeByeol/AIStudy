/* "진짜로 만들어 보기": parts for a short film slide that replays a job really done in Orca.
   Words, order and times come from the record of that run (js/try-data.js); waiting is cut short.
   shot.web = { show: 'ids of t-web frames', y: 0..1 scroll target, ms, wait, home, touch } moves the real page inside the window;
   home: ms to rest there before it goes back to the top. touch: true also lets the presenter press things in it.
   shot.web.do = { frame id: [[ms, action, …]] } works the page by itself: steps are listed in samples/frame.js. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var A = root.QuestOrcaApp || (node && require('./orca-app.js'));
  var Film = root.QuestFilm || (node && require('./film.js'));
  var F = root.QuestFilmKit || (node && require('./film-kit.js'));

  // A real page in a browser window. o: { at, id, src, name, w (page width it is shown at), box, d }
  function web(o) {
    var box = o.box || [0, 0, 1174, 640], k = box[2] / o.w;
    return A.el(o.at, 't-web', box, '<div class="t-bar"><i></i><i></i><i></i><b>' + R.esc(o.name) + '</b></div>' +
      '<iframe data-web="' + o.id + '" src="' + o.src + '" title="' + R.esc(o.name) + '" tabindex="-1" inert style="width:' + o.w + 'px;height:' + Math.ceil((box[3] - 50) / k) + 'px;transform:scale(' + k.toFixed(5) + ')"></iframe>', o.d);
  }
  // A request exactly as it was sent, one typed line after another. done: what came of it
  function ask(at, title, text, done) {
    var lines = text.split('\n').filter(Boolean);
    return A.el(at, 't-term', [0, 0, 1174, 640], '<div class="t-head"><b>' + title + '</b><em>크게 다시 그린 화면</em></div>' +
      A.el('', 't-mine', [28, 78, 1118], lines.map(function (l, i) {
        return '<p data-at="' + at + '" style="--d:' + (300 + i * 420) + 'ms">' + R.esc(l).replace(/^([^:."]{1,9}):/, '<b>$1</b>') + '</p>';
      }).join('')) +
      (done ? '<p class="t-done" data-at="' + at + '" style="--d:' + (700 + lines.length * 420) + 'ms">' + R.esc(done) + '</p>' : ''));
  }
  // What the two AIs told each other. rows: [who, words, 1 when it is the catch]
  function talk(at, title, rows, done) {
    return A.el(at, 't-term', [0, 0, 1174, 640], '<div class="t-head"><b>' + title + '</b><em>크게 다시 그린 화면</em></div><dl class="t-talk">' + rows.map(function (r, i) {
      return '<div' + (r[2] ? ' class="catch"' : '') + ' data-at="' + at + '" style="--d:' + (300 + i * 900) + 'ms"><dt>' + r[0] + '</dt><dd>' + R.esc(r[1]) + '</dd></div>';
    }).join('') + '</dl><p class="t-done" data-at="' + at + '" style="--d:' + (500 + rows.length * 900) + 'ms">' + R.esc(done) + '</p>');
  }
  // Words next to the page, on the floor of beat 4
  function tag(box, text, delay, tone) { return A.el('4', 't-tag' + (tone ? ' ' + tone : ''), box, text, delay); }
  // The file on its way from the first room to the second.
  function pass(at, file) { return '<div class="t-pass" data-at="' + at + '">' + R.sprite('sheet', 4) + '<b>' + file + '</b></div>'; }
  // The time so far. It counts up once, when it comes on. rows: [beats, from, to, ms the count takes], times in seconds
  function mmss(s) { return (s >= 60 ? Math.floor(s / 60) + '분 ' : '') + (s % 60) + '초'; }
  function clock(rows) {
    return '<div class="t-clock">' + rows.map(function (c) { return '<p data-at="' + c[0] + '"><em>실제로 걸린 시간</em><b data-from="' + c[1] + '" data-to="' + c[2] + '" data-ms="' + (c[3] || 1300) + '">' + mmss(c[2]) + '</b></p>'; }).join('') + '</div>';
  }
  // Who the two are, before their names turn up in the requests. crew: as in film()
  var MODEL = { '소넷': 'Claude 모델', '솔': 'Codex 모델' };
  function who(at, crew) {
    return '<div class="t-crew" data-at="' + at + '">' + crew.map(function (p) { return '<p>' + R.sprite(p.sprite, 7) + '<span><b>' + p.name + '</b>' + MODEL[p.name] + '</span></p>'; }).join('') + '</div>';
  }
  // What was said, along the bottom. Each one jumps to its scene. steps: [name, beats]
  function rail(at, steps) {
    return '<ol class="t-rail" data-at="' + at + '">' + steps.map(function (s, i) {
      return '<li><button type="button" data-jump="' + parseInt(s[1], 10) + '"><span>' + (i + 1) + '</span>' + s[0] + '<u data-at="' + s[1] + '" aria-hidden="true"><span>' + (i + 1) + '</span>' + s[0] + '</u></button></li>';
    }).join('') + '</ol>';
  }

  // The whole slide for one sample: three requests, what the two AIs did, the result. Every workshop uses this same frame.
  // d: its record in try-data.js. c: { id and title only for a second sample in the same workshop, crew, chips, file, views: [web frames on beat 4], side: anything else on beat 4, talkTitle, final: [web frames on beat 7], shots: 8 of [say, note, words, opts] }
  function film(ch, d, c) {
    var s = d.says, kinds = ['loud', 'split', 'split', 'split', 'split', 'split', 'split', 'light'];
    var low = /생각 낮음/.test(s[1].text), shots = c.shots.map(function (x) { return x.slice(); });
    shots[0][1] += ' 소넷은 Claude에서, 솔은 Codex에서 고를 수 있는 모델의 이름이다.';
    if (low) shots[2][1] += ' 솔은 확인만 하니 생각을 낮게 두었다. 짧게 생각하는 만큼 사용량을 덜 쓴다.';
    var back = who('1', c.crew) + (low ? '<p class="t-gloss" data-at="3"><b>생각 낮음</b>짧게 생각하게 하는 설정</p>' : '') + F.rooms(c.crew, { at: '4', lit: '4', d: [300, 1900], busy: '4', chips: c.chips }) +
      pass('4', c.file) + rail('2-3 5-7', [[s[0].name, '2'], [s[1].name, '3-5'], [s[2].name, '6-7']]) +
      clock([['2', 0, s[0].took], ['4-5', 0, s[1].took, 3200], ['6-7', 0, s[2].took]]) +
      '<div class="t-end" data-at="8"><a href="try.html#' + d.id + '" target="_blank">따라 하기 페이지 열기</a></div>';
    var app = ask('2', 'Claude Code', s[0].text, s[0].got) + ask('3', 'Claude Code', s[1].text) + A.el('4', 't-floor', [0, 0, 1174, 640], '') +
      c.views.map(function (v, i) { return web(Object.assign({ at: '4', src: d.files.first, d: 2300 + i * 300 }, v)); }).join('') + (c.side || '') +
      talk('5', c.talkTitle, d.talk, s[1].got) + ask('6', 'Claude Code', s[2].text, s[2].got) +
      (c.final.length > 1 ? A.el('7', 't-floor', [0, 0, 1174, 640], '') : '') +
      c.final.map(function (v) { return web(Object.assign({ at: '7', src: d.files.final }, v)); }).join('');
    return F.slide(ch, c.id || 'try', c.title || '진짜로 만들어 보기', shots.map(function (x, i) { return F[kinds[i]](x[0], x[1], x[2], x[3]); }), back, app,
      { bag: [1, 3, 3, 5, 6, 2, 2, 1], use: [8, 8, 7, 5, 4, 4, 4, 4], equipped: c.id ? 0 : 6 });   // a second sample comes after the quest is done
  }

  var timer = 0, tick = 0, plays = 0, held = [];
  function count(b) {
    var from = +b.dataset.from, to = +b.dataset.to, t0 = 0, ms = +b.dataset.ms;
    cancelAnimationFrame(tick);
    tick = requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / ms);
      b.textContent = mmss(Math.round(from + (to - from) * (1 - (1 - k) * (1 - k))));
      if (k < 1) tick = requestAnimationFrame(step);
    });
  }
  R.onBeat(function (el, s, beat, prev) {
    clearTimeout(timer);
    var shot = s.shots && s.shots[beat], go = (shot && shot.web) || {}, play = beat === 0 || beat === prev + 1;
    var calm = root.matchMedia('(prefers-reduced-motion: reduce)').matches, clocks = [].slice.call(el.querySelectorAll('.t-clock b'));
    cancelAnimationFrame(tick);
    clocks.forEach(function (b) {
      var on = Film.during(b.parentNode.dataset.at, beat + 1), ran = b.dataset.ran;
      b.textContent = mmss(+b.dataset.to);
      if (!on) return b.removeAttribute('data-ran');
      b.dataset.ran = 1;
      if (!ran && play && !calm) count(b);
    });

    held = [].slice.call(el.querySelectorAll('[data-web]'));
    held.forEach(function (f) { var on = !!go.touch && (go.show || '').split(' ').indexOf(f.dataset.web) >= 0; f.inert = !on; f.classList.toggle('touch', on); });
    var frames = held.filter(function (f) { return (go.show || '').split(' ').indexOf(f.dataset.web) >= 0; });
    if (!frames.length) return;
    function send(y, ms) { frames.forEach(function (f) { f.contentWindow.postMessage({ questScroll: y || 0, ms: ms || 0 }, '*'); }); }
    var rest = go.home ? 0 : go.y;
    if (play) {
      frames.forEach(function (f) {   // the page's own entrance plays again; the count makes it load afresh even when the address ends in #…
        var u = (f.dataset.src = f.dataset.src || f.getAttribute('src')).split('#');
        f.src = u[0] + '?play=' + (++plays) + (u[1] ? '#' + u[1] : '');
      });
      if (go.do && !calm) frames.forEach(function (f) {
        var steps = go.do[f.dataset.web];
        if (steps) f.addEventListener('load', function () { f.contentWindow.postMessage({ questDo: steps }, '*'); }, { once: true });
      });
      if (go.y) timer = setTimeout(function () {
        send(go.y, go.ms);
        if (go.home) timer = setTimeout(function () { send(0, 1400); }, go.ms + go.home);
      }, go.wait || 0);
    }
    else { send(rest); frames.forEach(function (f) { f.addEventListener('load', function () { send(rest); }, { once: true }); }); }
  });

  if (root.document) {
    root.addEventListener('message', function (e) {
      if (!e.data || !held.some(function (f) { return f.contentWindow === e.source; })) return;
      if (e.data.questTouch || e.data.questKey) { clearTimeout(timer); root.QuestAutoplay.stop(); }
      if (e.data.questKey) root.dispatchEvent(new root.KeyboardEvent('keydown', { key: String(e.data.questKey) }));
    });
    root.document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-jump]');
      if (!b) return;
      b.blur(); root.location.hash = '#' + (root.QuestStage.instance.deck.state().slide + 1) + '.' + b.dataset.jump;
    });
  }

  var api = { film: film, tag: tag, web: web, ask: ask, talk: talk, pass: pass, clock: clock, rail: rail };
  root.QuestTry = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
