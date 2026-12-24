/* The take-home page: the three requests from "진짜로 만들어 보기", ready to copy. Facts: js/try-data.js */
(function (root) {
  'use strict';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function say(name, text) {
    return '<div class="p-say"><pre>' + esc(text) + '</pre><button type="button" data-copy="' + esc(text) + '" aria-label="' + esc(name) + ' 복사">복사</button></div>';
  }
  function render(d) {
    var f = d.file;
    return '<section id="' + d.id + '" aria-labelledby="h-' + d.id + '"><h2 id="h-' + d.id + '">' + d.name + '</h2>' +
      '<div class="p-live"><iframe data-src="' + d.files.final + '" title="' + d.name + ' 완성본"></iframe><p>' + d.live + ' <a href="' + d.files.final + '" target="_blank">크게 열기</a></p></div>' +
      '<details class="p-need"><summary>있어야 하는 것</summary><p>오르카, Claude Code(유료 구독), Codex가 있어야 해요. 오르카 설치와 오케스트레이션 스킬은 2부 2단계에 있어요. ' + d.need + ' 부탁에 나오는 솔은 Codex의 모델 이름이에요. Codex가 없으면 코덱스와 솔 이야기를 빼고, 확인은 내가 직접 해요.</p></details>' +
      (f ? '<p class="p-file"><a href="' + f[0] + '"' + (f[1] ? ' download="' + f[1] + '"' : ' target="_blank"') + '>' + f[2] + '</a></p>' : '') +
      '<ol class="p-steps">' + d.says.map(function (s, i) {
        return '<li><h3><span>' + (i + 1) + '</span>' + s.name + '</h3><p>' + d.how[i] + '</p>' + say(s.name + ' 부탁', s.text) +
          (i === 1 ? '<ul class="p-look">' + d.looks.map(function (l) { return '<li><label><input type="checkbox"> ' + l + '</label></li>'; }).join('') + '</ul>' : '') + '</li>';
      }).join('') + '</ol>' +
      (d.free ? '<details><summary>무료 클로드만 있을 때</summary><p>claude.ai 대화창에 이 글 하나만 보내요. 무료 계정으로 시험해 보지는 않았어요.</p>' + say('무료 클로드용 부탁', d.free) + '</details>' : '') +
      '<p class="p-date">' + d.date + '에 ' + d.by + '로 실제로 해 본 기록이에요. 결과는 할 때마다 달라요.</p></section>';
  }
  // One sample at a time: seven live results would be heavy to open at once.
  function tabs(D, on) {
    var n = 0;   // a workshop can have two samples: both carry its number
    return Object.keys(D).map(function (k) { n = D[k].no || n + 1; return '<a href="#' + k + '"' + (k === on ? ' aria-current="page"' : '') + '><span>' + n + '</span>' + D[k].shop + '</a>'; }).join('');
  }
  var api = { render: render, tabs: tabs };
  root.QuestTryPage = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var doc = root.document, D = root.QuestTryData, list = doc.getElementById('p-list');
  var nav = doc.getElementById('p-tabs');
  list.innerHTML = Object.keys(D).map(function (k) { return render(D[k]); }).join('');
  function open() {
    var on = D[root.location.hash.slice(1)] ? root.location.hash.slice(1) : Object.keys(D)[0];
    nav.innerHTML = tabs(D, on);
    [].forEach.call(list.children, function (s) {
      var f = s.querySelector('iframe'); s.hidden = s.id !== on;
      if (!s.hidden) f.src = f.dataset.src; else f.removeAttribute('src');   // a hidden game or video must not keep running
    });
    root.scrollTo(0, 0);
  }
  root.addEventListener('hashchange', open);
  open();
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'), li = b && b.closest('.p-steps > li');
    if (!b) return;
    root.QuestCopy(b, doc.getElementById('p-status'));
    if (li) li.classList.add('done');   // the step number fills in once its request was copied
  });
  doc.getElementById('p-print').addEventListener('click', function () { root.print(); });
})(typeof window !== 'undefined' ? window : globalThis);
