/* The nine words gather around one companion. The travel brief opens in step 2. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var STEPS = root.QuestSteps || require('../steps-v3.js');

  // [scattered x, y, tilt], [piled x, y, tilt]
  var SCATTER = [[150, 90, -5], [560, 60, 4], [990, 80, -3], [90, 280, 6], [1450, 170, -6], [180, 470, -4], [1130, 440, 4], [1480, 560, -4], [540, 260, -7]];
  var PILE = [[610, 318, -5], [930, 326, 4], [570, 238, 5], [620, 158, -4], [900, 160, 6], [580, 78, 4], [940, 80, -6], [630, 6, -5], [910, 8, 3]];
  var W = 380, ROW = 122, TOP = 42;

  var chips = [], slots = [], icons = [];
  STEPS.forEach(function (s, i) {
    var left = i < 5, y = TOP + (i % 5) * ROW + (left ? 0 : ROW / 2);   // five on the left, four centred on the right
    var a = SCATTER[i], b = PILE[i];
    chips.push(K.chip(s.short || s.term, a[0], a[1], { w: W, cls: 'big center', at: { 1: { r: a[2] }, 2: { x: b[0], y: b[1], r: b[2] }, 3: { x: left ? 130 : 1410, y: y + 14, r: 0 } } }));
    slots.push(K.box(left ? 546 : 1262, y, 112, 108, { on: 3, cls: 'slotbox', still: true }));
    icons.push(K.item(s.icon, left ? 554 : 1270, y + 6, 4, { on: 4 }));
  });

  var slides = [
    P.slide({ ch: 0, place: 1, bag: 0,
      say: ['요즘 이런 말, **자꾸 들리죠?**', '하나씩 따로 외우니 **더 헷갈려요.**', '사실은 전부 **AI 동료 한 명**과 일할 때 만나는 말이에요.', '오늘은 **AI 동료와 강릉 여행**을 준비해 볼게요.'],
      note: ['하나씩 읽지 않는다. "이 중에 남에게 설명할 수 있는 말이 몇 개인가요?"라고만 묻는다.', '뜻이 어려운 것이 아니라 서로 어떤 사이인지 몰라서 헷갈린다.', '흩어진 말이 동료 양옆의 칸으로 들어간다. 오늘의 약속은 이 그림 하나다.', '여행을 준비하며 위쪽 아홉 칸을 하나씩 채운다. 먼저 같이 갈 AI 동료를 고르자. 여행 조건은 동료를 고른 뒤에 공개한다.'] }, 'words', 'play', { actors: [
        K.who('player', 960, 11, { on: [1, 2], at: { 2: { s: 0.94, x: 836, y: 422 } } }),
        K.box(700, 30, 520, 640, { on: 3, cls: 'stand', still: true }),
        K.who('scribe', 960, 22, { on: 3, hop: 4 }), K.tag('AI 동료', 960, { on: 3, tone: 'ai' })
      ].concat(slots, icons, chips) })
  ];

  P.register(0, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
