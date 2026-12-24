/* Part 3 opening: choose a workshop by what you want to make. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var P = root.QuestParts || require('../content-v3/parts.js');
  var STEPS = root.QuestSteps || require('../steps-world.js');
  var DATA = root.QuestTryData || require('../try-data.js');
  // The sample of each workshop and what was used for it. Times are added up from the record of the run.
  var MADE = [['doc', 'frontend-slides 스킬, MarkItDown MCP'], ['image', 'canvas-design 스킬, Playwright MCP'], ['video', 'HyperFrames 스킬, Playwright MCP'], ['page', 'frontend-design 스킬, Playwright MCP'],
    ['game', 'Phaser 4 스킬, Chrome DevTools MCP'], ['web', 'impeccable 스킬, Chrome DevTools MCP'], ['browser', 'ego lite 스킬, Playwright MCP']];
  function total(d) { var s = d.says.reduce(function (n, x) { return n + x.took; }, 0); return Math.floor(s / 60) + '분 ' + s % 60 + '초'; }
  var doors = STEPS.map(function (s, i) {
    var d = DATA[MADE[i][0]];
    return { ch: i + 1, icon: s.icon, name: s.term, plain: s.plain, made: d.name, took: total(d), gear: MADE[i][1] };
  });
  var slides = [
    P.window({ ch: 0, place: 11, title: '3부. 제작 공방', bag: 0,
      say: ['1부와 2부에서 장비를 익혔어요. 이제 **만들어 볼 차례**예요.', '도구부터 고르지 않아요. **만들고 싶은 것**부터 골라요.', '다 갈 필요는 없어요. **하나만** 골라 볼까요?'],
      note: ['3부는 관심 있는 공방만 골라 볼 수 있다. 숫자 키 1부터 7까지가 공방 번호다. 문서, 이미지, 영상, 소개 페이지, 게임, 앱, 브라우저 순서다.', '문에 마우스를 올리면 그 공방에서 실제로 만든 것과 걸린 시간이 나온다. 누르면 그 공방으로 간다.', '친구들에게 무엇을 만들고 싶은지 묻고 손이 많이 올라온 공방부터 간다.'],
      win: [{}, { at: 'w1' }, { at: 'w5' }] }, 'open', 'street', { name: '공방 거리', term: '무엇을 만들까요?', doors: doors })
  ];
  P.register(0, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
