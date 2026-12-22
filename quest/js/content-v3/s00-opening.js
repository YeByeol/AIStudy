/* v3 opening: ten scattered words become ten equipment slots on one companion. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var STEPS = root.QuestSteps || require('../steps-v3.js');

  // [scattered x, y, tilt], [piled x, y, tilt]
  var SCATTER = [[150, 90, -5], [560, 60, 4], [990, 80, -3], [1440, 90, 5], [90, 280, 6], [1430, 300, -6], [180, 470, -4], [1130, 440, 4], [1480, 560, -4], [540, 260, -7]];
  var PILE = [[610, 318, -5], [930, 326, 4], [570, 238, 5], [950, 246, -5], [620, 158, -4], [900, 160, 6], [580, 78, 4], [940, 80, -6], [630, 6, -5], [910, 8, 3]];
  var W = 380, ROW = 122, TOP = 42;

  var chips = [], slots = [], icons = [];
  STEPS.forEach(function (s, i) {
    var left = i < 5, y = TOP + (i % 5) * ROW;
    var a = SCATTER[i], b = PILE[i];
    chips.push(K.chip(s.short || s.term, a[0], a[1], { w: W, cls: 'big center', at: { 1: { r: a[2] }, 2: { x: b[0], y: b[1], r: b[2] }, 3: { x: left ? 130 : 1410, y: y + 14, r: 0 } } }));
    slots.push(K.box(left ? 546 : 1262, y, 112, 108, { on: 3, cls: 'slotbox', still: true }));
    icons.push(K.item(s.icon, left ? 554 : 1270, y + 6, 4, { on: 4 }));
  });

  var slides = [{
    id: 's00-words', chapter: 0, place: 1, kind: 'play', title: '', bag: 0,
    beats: [
      { say: '요즘 이런 말, **자꾸 들리죠?**', note: '하나씩 읽지 않는다. "이 중에 남에게 설명할 수 있는 말이 몇 개인가요?"라고만 묻는다.' },
      { say: '하나씩 따로 외우니 **더 헷갈려요.**', note: '뜻이 어려운 것이 아니라 서로 어떤 사이인지 몰라서 헷갈린다.' },
      { say: '사실은 전부 **AI 동료 한 명**에게 붙는 장비예요.', note: '흩어진 말이 동료 양옆의 장비 칸으로 들어간다. 오늘의 약속은 이 그림 하나다.' },
      { say: '하나씩 장착하면서 **뜻과 자리**를 같이 알아봐요.', note: '위쪽 막대에도 같은 칸 열 개가 있다. 단계를 마칠 때마다 채워진다. 군단장 자리에 앉는 것은 동료를 지휘하는 나다.' }
    ],
    actors: [
      K.who('player', 960, 11, { on: [1, 2], at: { 2: { s: 0.94, x: 836, y: 422 } } }),
      K.box(700, 30, 520, 640, { on: 3, cls: 'stand', still: true }),
      K.who('scribe', 960, 22, { on: 3, hop: 4 }), K.tag('AI 동료', 960, { on: 3, tone: 'ai' })
    ].concat(slots, icons, chips)
  }];

  (root.QuestContentChapters = root.QuestContentChapters || [])[0] = slides;
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
