/* Part 3 closing: every workshop walks the same five stations. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var STEPS = root.QuestSteps || require('../steps-world.js');
  var WAY = [['기획', 'sheet', '무엇을, 누구에게'], ['재료', 'crate', '써도 되는 것만'], ['제작', 'skillbook', '작게 시작하기'], ['검사', 'lens', '직접 보고 고치기'], ['공개', 'flag', '마지막은 내가']], way = [];
  WAY.forEach(function (w, i) {
    var x = 60 + i * 366;
    way.push(K.box(x, 250, 336, 300, { cls: 'slotbox', still: true }), K.item(w[1], x + 108, 270, 5), K.card('**' + w[0] + '**|' + w[2], x + 8, 410, 320, { cls: 'bare center' }));
    if (i === 0 || i === 3 || i === 4) way.push(K.box(x, 250, 336, 300, { on: 2, cls: 'chosen', still: true }));
  });
  STEPS.forEach(function (s, i) { way.push(K.item(s.icon, 330 + i * 185, 100, 5, { hop: 1 })); });
  var slides = [
    P.slide({ ch: 11, place: 11, title: '어느 공방이든 길은 같아요', bag: 0,
      say: ['만드는 것은 달라도 **다섯 걸음**은 같아요.', '**처음과 끝**은 사람이 맡아요. 정하고, 확인하고, 공개해요.', '도구는 바뀌어도 이 길은 남아요. **하나만 골라** 시작해요.'],
      note: ['AI 브라우저 공방만 걸음 이름이 조금 다르다. 부탁하고, 둘러보고, 비교하고, 멈추고, 결정한다.', '노란 테두리 세 칸이 사람이 꼭 지켜야 하는 자리다.', '이 발표의 도구 이름은 2026년 12월 기준이다. 어떤 공방이 가장 끌리는지 묻고 질문을 받는다.'] }, 'way', 'play', { actors: way })
  ];
  P.register(11, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
