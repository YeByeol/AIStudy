/* Step 6: 퀘스트창 = 에이전트. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');

  var slides = [
    P.ask({ ch: 6, place: 6, title: '에이전트가 뭐야?', bag: 3, q: '40만 원 안에서|숙소 좀 찾아볼까?', me: '비교까지|맡겨 보자!', term: '에이전트', def: '목표를 맡기면 **도구를 쓰며 스스로** 이어 가는 AI',
      say: ['**숙소 예산은 40만 원.** 검색부터 비교표까지 한 번에 맡길 수 있을까요?', '목표를 주면 **도구를 쓰며 다음 일까지 이어 가는 AI**를 에이전트라고 해요.', '챗봇은 답하고 나면, 다음 할 일을 **내가** 정해요.', '에이전트는 다음 할 일을 **AI가** 정하며 끝까지 가요.'],
      note: ['숙소를 직접 검색한다면 어떤 단계를 거칠지 떠올려 본다.', '똑똑한 정도가 아니라 일하는 방식의 차이다. 도구는 앞에서 배운 스킬과 MCP, 그리고 웹 검색 같은 것이다.', '요즘은 채팅도 검색 같은 도구를 알아서 쓴다. 그래서 딱 잘라 나뉘지는 않는다. 다음 할 일을 누가 정하는지로 구별한다.', '같은 AI 동료에게 한 가지씩 묻는 대신 일을 통째로 맡긴 것이다. “너는 전문가야”라고 역할을 정해 주는 것과는 다르다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' })].concat(
        P.column(620, 560, '챗봇', ['scribe'], '1. 내가 묻는다|2. AI가 답한다|3. 다음은 **내가** 정한다', 'white', 3), P.column(1240, 600, '에이전트', ['scribe', 'map'], '1. 내가 목표를 맡긴다|2. AI가 도구를 쓴다|3. 다음은 **AI가** 정한다|4. 끝나면 알려 준다', 'ai', 4)) }),
    P.slide({ ch: 6, place: 6, title: '맡기면 이렇게 일해요', bag: [4, 3, 5, 5], use: [8, 8, 5, 5],
      say: ['하나씩 물으면, 단계마다 **내가 시켜야** 해요.', '**4월 10일, 여덟 명, 1박 40만 원 이하.** 세 곳의 가격과 바다까지 거리를 비교해 줘.', '계획하고, **도구를 쓰고**, 확인해요. 모자라면 다시 해요.', '예약 앞에서는 **멈추고 묻게** 하고, 결제는 내가 해요.'],
      note: ['다음에 무엇을 할지 계속 내가 생각해야 한다.', '무엇이 끝난 상태인지까지 말해 주면 더 좋다.', '4단계의 스킬과 5단계의 MCP가 여기서 쓰인다. 확인해서 모자라면 도구를 다시 쓴다. 시간은 더 걸리지만 그동안 다른 일을 해도 된다.', '남에게 닿는 일은 처음부터 내 승인을 받게 하고, 되돌리기 어려운 결제와 삭제는 맡기지 않고 직접 한다. 7단계에서 한 번 더 정리한다.'] }, 'game', 'play', { actors: [
        // Left: one question at a time. Right, from beat 2: one goal, then plan, tools, check.
        K.box(60, 90, 500, 580, { cls: 'col', still: true, at: { 2: { o: 0.45 } } }), K.card('**하나씩 물을 때**', 70, 100, 480, { cls: 'bare center big', at: { 2: { o: 0.45 } } }),
        K.chip('① 숙소 찾아 줘', 110, 200, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('② 가격도 봐 줘', 110, 310, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('③ 거리도 봐 줘', 110, 420, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('④ 표로 해 줘', 110, 530, { tone: 'me', at: { 2: { o: 0.45 } } }),
        K.card('**단계마다 내가 정해요**|찾고 나면 가격을,|가격을 보면 거리를|또 부탁해야 해요', 700, 200, 760, { on: [1, 1], tone: 'me', cls: 'big' }),
        K.box(620, 40, 1240, 630, { on: 2, cls: 'col', still: true }), K.card('**목표를 맡길 때**', 630, 46, 1220, { on: 2, cls: 'bare center big' }),
        K.item('map', 660, 122, 5, { on: 2 }), K.card('**맡긴 목표**|숙소 세 곳의 가격과 바다까지 거리를 표 한 장으로', 800, 118, 1020, { on: 2, tone: 'me' }),
        K.card('**1. 계획**|무엇을 볼지|정해요', 660, 272, 320, { on: 3, tone: 'ai' }), K.line(990, 360, 1066, 360, { on: 3, tone: 'ai' }),
        K.card('**2. 도구 쓰기**|검색, 스킬,|MCP', 1080, 272, 320, { on: 3, tone: 'ai' }), K.item('skillbook', 1262, 362, 3, { on: 3 }), K.item('weapon-drive', 1326, 362, 3, { on: 3 }), K.line(1410, 360, 1486, 360, { on: 3, tone: 'ai' }),
        K.card('**3. 확인**|빠진 것이|있는지 봐요', 1500, 272, 320, { on: 3, tone: 'ai' }),
        // Not enough yet: back from checking to using tools.
        K.line(1660, 474, 1660, 516, { on: 3, arrow: false }), K.line(1660, 516, 1240, 516, { on: 3, arrow: false }), K.line(1240, 516, 1240, 478, { on: 3 }), K.chip('모자라면 다시', 1340, 488, { on: 3, tone: 'ai' }),
        K.card('**끝**  표 한 장 완성', 1340, 562, 480, { on: 3, tone: 'ok' }), K.item('lock', 660, 534, 5, { on: 4 }), K.card('**예약**은 허락받고, **결제**는 내가', 780, 562, 530, { on: 4, tone: 'bad' })
      ] }),
    P.window({ ch: 6, place: 6, equipped: 0, bag: 3, use: [8, 8],
      say: ['숙소 후보를 찾을 땐 **조사**를 잘하는 동료가 필요해요.', '이번에는 **Gemini Deep Research**로 숙소 세 곳을 비교해 볼게요.'],
      note: ['퀘스트창에서는 지금 맡길 일로 고른다.', '조사 계획과 보고서의 출처를 어디에서 확인하는지 보자.'],
      win: [{ tab: 0, all: true }, { tab: 0, at: 'gemini-deep-research' }] },
      'window', 'tools', { win: 'agent' }),
    REAL(6),
    P.need({ ch: 6, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['찾고, 읽고, 모으는 일이 많다', '단계마다 시키느라 바쁘다', '무엇이 완성인지 말할 수 있다'], no: ['금방 답이 나오는 질문이다', '내가 하나씩 보며 정하고 싶다', '무엇을 원하는지 아직 모르겠다'],
      tips: ['목표와 끝낼 조건을 함께 주고, 보내기는 승인받게, 결제는 내가 해요', '간단한 질문은 일반 채팅으로 해서 한도를 아껴요'],
      say: ['**숙소 세 곳을 비교하면 멈춰 줘.** 어디까지 할지도 함께 알려 주세요.'], note: ['출처를 직접 열어 가격과 조건을 확인한다. 숙소는 한 번 비교하면 되지만, 날씨는 출발 전까지 계속 바뀐다.'] })
  ];

  P.register(6, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
