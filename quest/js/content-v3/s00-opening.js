/* v3 opening: nine scattered words become nine slots around one companion, then the errand of the day. */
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

  var chips = [], slots = [], icons = [], errands = [];
  STEPS.forEach(function (s, i) {
    var left = i < 5, y = TOP + (i % 5) * ROW + (left ? 0 : ROW / 2);   // five on the left, four centred on the right
    var a = SCATTER[i], b = PILE[i];
    chips.push(K.chip(s.short || s.term, a[0], a[1], { w: W, cls: 'big center', at: { 1: { r: a[2] }, 2: { x: b[0], y: b[1], r: b[2] }, 3: { x: left ? 130 : 1410, y: y + 14, r: 0 } } }));
    slots.push(K.box(left ? 546 : 1262, y, 112, 108, { on: 3, cls: 'slotbox', still: true }));
    icons.push(K.item(s.icon, left ? 554 : 1270, y + 6, 4, { on: 4 }));
    errands.push(K.chip('**' + (i + 1) + '**  ' + s.quest, left ? 960 : 1410, 96 + (i % 5) * 112 + (left ? 0 : 56), { w: 410, on: [2, 2], cls: 'big' }));
  });

  var slides = [
    P.slide({ ch: 0, place: 1, bag: 0,
      say: ['요즘 이런 말, **자꾸 들리죠?**', '하나씩 따로 외우니 **더 헷갈려요.**', '사실은 전부 **AI 동료 한 명**과 일할 때 만나는 말이에요.', '게임 하듯 한 칸씩 채우면서 **뜻과 자리**를 알아봐요.'],
      note: ['하나씩 읽지 않는다. "이 중에 남에게 설명할 수 있는 말이 몇 개인가요?"라고만 묻는다.', '뜻이 어려운 것이 아니라 서로 어떤 사이인지 몰라서 헷갈린다.', '흩어진 말이 동료 양옆의 칸으로 들어간다. 오늘의 약속은 이 그림 하나다.', '위쪽 막대에도 같은 칸 아홉 개가 있다. 단계를 마칠 때마다 채워진다.'] }, 'words', 'play', { actors: [
        K.who('player', 960, 11, { on: [1, 2], at: { 2: { s: 0.94, x: 836, y: 422 } } }),
        K.box(700, 30, 520, 640, { on: 3, cls: 'stand', still: true }),
        K.who('scribe', 960, 22, { on: 3, hop: 4 }), K.tag('AI 동료', 960, { on: 3, tone: 'ai' })
      ].concat(slots, icons, chips) }),
    P.slide({ ch: 0, place: 2, title: '메인 퀘스트', bag: [1, 1, 4], use: 8,
      say: ['오늘의 퀘스트는 **친구 여덟 명의 강릉 여행** 준비예요.', '단계마다 **작은 퀘스트 하나**를 AI 동료와 함께 끝내요.', '아래 두 구슬도 봐요. 무엇이 **차고, 줄어드는지** 보여 줘요.'],
      note: ['게임을 시작하는 장면이다. 날짜, 인원, 회비, 하늘이 이야기는 끝까지 계속 나온다. 이야기를 위한 예시 여행이다.', '오른쪽 위 퀘스트 칸에 지금 할 일이 보이고, 끝나면 초록으로 바뀐다. 순서대로 읽지 않아도 된다.', '왼쪽 파란 구슬은 AI가 지금 보고 있는 양, 오른쪽 노란 구슬은 요금제에서 아직 더 쓸 수 있는 양이다. 둘 다 이해를 돕는 그림이고 실제 수치가 아니다. 자세한 뜻은 3단계에서 배운다.'] }, 'quest', 'play', { actors: [
        K.box(90, 96, 720, 560, { on: [1, 2], cls: 'stand', still: true }), K.card('**강릉 여행 준비**', 120, 116, 660, { on: [1, 2], cls: 'bare big center' }),
        K.card('친구 여덟 명', 150, 216, 600, { on: [1, 2], tone: 'me' }), K.card('4월 10일 토요일 출발', 150, 324, 600, { on: [1, 2], tone: 'me' }), K.card('회비는 한 사람 8만 원', 150, 432, 600, { on: [1, 2], tone: 'me' }), K.card('하늘이는 해산물 못 먹어', 150, 540, 600, { on: [1, 2], tone: 'me' }),
        K.who('friend', 1010, 11, { on: [1, 1] }), K.tag('친구', 1010, { on: [1, 1] }), K.who('player', 1340, 13, { on: [1, 1], hop: 1 }), K.tag('나', 1340, { on: [1, 1], tone: 'me' }), K.who('scribe', 1680, 12, { on: [1, 1] }), K.tag('AI 동료', 1680, { on: [1, 1], tone: 'ai' }), K.say('같이 준비해요!', 1480, 330, 380, { on: [1, 1], tone: 'ai', tail: 180 }),
        K.who('scribe', 960, 15, { on: 3, hop: 3 }), K.tag('AI 동료', 960, { on: 3, tone: 'ai' }),
        K.card('**컨텍스트**|지금 보고 있는 양|차면 앞의 말을 잊어요', 60, 250, 560, { on: 3, tone: 'ai', cls: 'big' }), K.line(150, 500, 150, 735, { on: 3, tone: 'ai' }),
        K.card('**사용 한도**|아직 더 쓸 수 있는 양|일을 시키면 줄어요', 1300, 250, 560, { on: 3, tone: 'me', cls: 'big' }), K.line(1770, 500, 1770, 735, { on: 3, tone: 'me' })
      ].concat(errands) })
  ];

  P.register(0, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
