/* Contents panel: steps on the left, the scenes of one step on the right. One press goes there.
   The "목차" button or T opens it. While it is open the deck keys sleep (stage.js, autoplay.js). */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';

  // Slides that carry no title on screen need a name here.
  var DECKS = {
    'ai-quest': { part: '1부', names: {
      's00-words': '요즘 자꾸 들리는 말', 's01-hero': '앱과 모델 고르기', 's03-game': '가방에 담기는 것', 's03-memory': '대화가 끝나도 남기는 법',
      's04-window': '분야별 인기 스킬', 's04-pair': '프롬프트와 스킬의 차이', 's05-window': '분야별 인기 MCP와 AI 브라우저', 's05-pair': '스킬과 MCP는 짝', 's11-light': '토큰을 아끼고 오래 기억하는 도구',
      's06-window': '분야별 에이전트', 's07-window': '늘 켜진 비서와 예약', 's08-seat': '같은 부탁, 다른 하네스', 's08-window': '하네스 종류', 's08-pair': '모델, 에이전트, 하네스의 차이',
      's09-window': '여러 AI를 함께 쓰는 도구', 's10-end': '1부 마무리' } },
    'ai-quest-orca': { part: '2부', films: true, names: {} },
    'ai-quest-world': { part: '3부', names: {
      's01-pair': '문서, 발표, 표 고르기', 's02-pair': '새 그림, 디자인, 내 사진', 's03-pair': '영상을 만드는 세 가지 길',
      's04-pair': '소개 페이지의 순서', 's05-pair': '퀴즈, 2D, 3D 게임', 's06-pair': '소개 페이지, 웹 서비스, 앱의 차이',
      's07-pair': 'AI가 화면을 다루는 세 가지 방법' } }
  };
  function deckInfo() { return DECKS[root.QuestDeck || 'ai-quest']; }

  // Part 2 tells most of a step in one long film, so its scenes are listed one by one (films). Every other slide is one row.
  function list(slides) {
    var films = deckInfo().films, names = deckInfo().names, steps = root.QuestSteps, out = [];
    function row(slide, beat, no, name) { return { slide: slide, beat: beat, no: no, name: name, hash: root.QuestEngine.formatHash({ slide: slide, beat: beat }) }; }
    slides.forEach(function (s, i) {
      var g = out[out.length - 1];
      if (!g || g.chapter !== s.chapter) {
        var step = steps[s.chapter - 1];
        g = { chapter: s.chapter, step: step || null, name: step ? step.name : s.chapter > 10 && steps.bonus || (s.chapter ? '마무리' : '오프닝'), scenes: [] };
        out.push(g);
      }
      if (films && s.shots) s.beats.forEach(function (b, j) { g.scenes.push(row(i, j, g.scenes.length + 1, b.caption)); });
      else g.scenes.push(row(i, 0, films ? g.scenes.length + 1 : i + 1, s.title || names[s.id]));
    });
    return out;
  }

  function locate(groups, st) {
    var at = { step: 0, scene: 0 };
    groups.forEach(function (g, i) {
      g.scenes.forEach(function (x, j) { if (x.slide === st.slide && x.beat <= st.beat) at = { step: i, scene: j }; });
    });
    return at;
  }

  function mount() {
    var R = root.QuestRender, doc = root.document, esc = R.esc, info = deckInfo();
    var groups = list(root.QuestContent.slides), stage = doc.getElementById('stage');
    var here = null, picked = 0, backToButton = false;

    var button = doc.createElement('button');
    button.type = 'button'; button.className = 'toc-open'; button.textContent = '목차';
    button.title = '목차 (T)'; button.setAttribute('aria-haspopup', 'dialog');
    doc.querySelector('#map-strip .home').insertAdjacentElement('afterend', button);

    var box = doc.createElement('dialog');
    box.className = 'toc'; box.setAttribute('aria-labelledby', 'toc-title');
    box.innerHTML = '<header><h2 id="toc-title">' + info.part + ' 목차</h2><button type="button" class="toc-close">닫기</button></header>' +
      '<div class="toc-steps" role="tablist" aria-orientation="vertical" aria-label="단계">' + groups.map(function (g, i) {
        // In part 3 the workshop name already says its field.
        var term = g.step && g.name.slice(-2) !== '공방' ? '<small>' + esc(g.step.term) + '</small>' : '';
        return '<button type="button" role="tab" id="toc-step-' + i + '" aria-controls="toc-scenes" data-step="' + i + '"><i aria-hidden="true">' + (g.step ? g.chapter : '') + '</i>' +
          '<span class="ic">' + (g.step ? R.sprite(g.step.icon, 2) : '') + '</span><span class="nm">' + esc(g.name) + '</span>' + term + '</button>';
      }).join('') + '</div><div class="toc-scenes" id="toc-scenes" role="tabpanel"></div>';
    doc.body.appendChild(box);
    if (root.QuestPace) root.QuestPace.controls(box.querySelector('header'), root.QuestStage.instance.pace);
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]')), panel = box.querySelector('.toc-scenes');

    function links() { return [].slice.call(panel.querySelectorAll('a')); }
    function pick(i) {
      var g = groups[i];
      picked = i;
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'toc-step-' + i);
      panel.innerHTML = (g.step && g.step.plain ? '<p>' + esc(g.step.plain) + '</p>' : '') + '<ol>' + g.scenes.map(function (x, j) {
        var now = here.step === i && here.scene === j;
        return '<li><a href="' + x.hash + '"' + (now ? ' aria-current="true"' : '') + '><i aria-hidden="true">' + x.no + '</i><span>' + esc(x.name) + '</span>' + (now ? '<b>지금 여기</b>' : '') + '</a></li>';
      }).join('') + '</ol>';
      panel.scrollTop = 0;
    }
    function enterScenes() { (panel.querySelector('[aria-current]') || links()[0]).focus(); }

    function open(fromButton) {
      here = locate(groups, root.QuestStage.instance.deck.state());
      tabs.forEach(function (t, i) { t.toggleAttribute('data-now', i === here.step); });
      backToButton = fromButton;
      pick(here.step);
      box.showModal();
      tabs[here.step].focus();
      var now = panel.querySelector('[aria-current]');
      if (now) now.scrollIntoView({ block: 'nearest' });
    }
    function close() { if (box.open) box.close(); }

    // Moves inside a list with the arrow keys; false when the key means something else.
    function step(items, key, go) {
      var i = items.indexOf(doc.activeElement);
      var to = key === 'ArrowDown' ? i + 1 : key === 'ArrowUp' ? i - 1 : key === 'Home' ? 0 : key === 'End' ? items.length - 1 : null;
      if (to === null) return false;
      to = Math.max(0, Math.min(items.length - 1, to));
      go(to); items[to].focus();
      return true;
    }

    button.addEventListener('click', function (e) { open(e.detail === 0); });   // detail 0: pressed from the keyboard
    root.addEventListener('keydown', function (e) {
      if (e.code !== 'KeyT' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      e.preventDefault();
      if (box.open) close(); else if (!doc.querySelector('dialog[open]')) open(false);
    });
    box.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var inTabs = tabs.indexOf(doc.activeElement) >= 0, done = false;
      if (/^[0-9]$/.test(e.key)) {
        groups.forEach(function (g, i) { if (g.step && g.chapter === (Number(e.key) || 10)) { pick(i); tabs[i].focus(); done = true; } });
      } else if (inTabs && e.key === 'ArrowRight') { enterScenes(); done = true; }
      else if (inTabs) done = step(tabs, e.key, pick);
      else if (panel.contains(doc.activeElement)) {
        if (e.key === 'ArrowLeft') { tabs[picked].focus(); done = true; } else done = step(links(), e.key, function () {});
      }
      if (done) e.preventDefault();
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.toc-close')) return close();
      var tab = e.target.closest('[role="tab"]');
      if (tab) { pick(Number(tab.dataset.step)); if (e.detail === 0) enterScenes(); return; }
      if (e.target.closest('a')) { backToButton = false; close(); }   // the link itself changes the hash, and the deck follows it
    });
    // Space must turn the page again, so focus goes back to the stage unless the keyboard opened the panel from its button.
    box.addEventListener('close', function () { if (!backToButton) stage.focus({ preventScroll: true }); });
    R.onBeat(close);   // the presenter window moved the deck
  }

  root.QuestToc = { list: list, locate: locate };
  if (root.document && root.addEventListener) root.addEventListener('DOMContentLoaded', mount);
  if (node) module.exports = root.QuestToc;
})(typeof window !== 'undefined' ? window : globalThis);
