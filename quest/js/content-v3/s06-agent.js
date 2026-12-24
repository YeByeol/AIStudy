/* Step 6: 퀘스트창 = 에이전트. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');

  var slides = [
    P.ask({ ch: 6, place: 6, title: '에이전트가 뭐야?', bag: 3, q: '에이전트는 챗봇이랑|뭐가 달라?', me: '더 똑똑한 챗봇?', term: '에이전트', def: '목표를 맡기면 **도구를 쓰며 스스로** 이어 가는 AI',
      say: ['친구가 물어요. “**에이전트**는 챗봇이랑 뭐가 달라?”', '목표를 맡기면 **도구를 쓰며 스스로** 이어 가는 AI예요.', '챗봇은 답하고 나면, 다음 할 일을 **내가** 정해요.', '에이전트는 다음 할 일을 **AI가** 정하며 끝까지 가요.'],
      note: ['요즘 가장 많이 들리는 말이라고 짚는다.', '똑똑한 정도가 아니라 일하는 방식의 차이다. 도구는 앞에서 배운 스킬과 MCP, 그리고 웹 검색 같은 것이다.', '요즘은 채팅도 검색 같은 도구를 알아서 쓴다. 그래서 딱 잘라 나뉘지는 않는다. 다음 할 일을 누가 정하는지로 구별한다.', '같은 AI 동료에게 한 가지씩 묻는 대신 일을 통째로 맡긴 것이다. “너는 전문가야”라고 역할을 정해 주는 것과는 다르다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' })].concat(
        P.column(620, 560, '챗봇', ['scribe'], '1. 내가 묻는다|2. AI가 답한다|3. 다음은 **내가** 정한다', 'white', 3), P.column(1240, 600, '에이전트', ['scribe', 'map'], '1. 내가 목표를 맡긴다|2. AI가 도구를 쓴다|3. 다음은 **AI가** 정한다|4. 끝나면 알려 준다', 'ai', 4)) }),
    P.slide({ ch: 6, place: 6, title: '맡기면 이렇게 일해요', bag: [4, 3, 5, 5], use: [8, 8, 5, 5],
      say: ['하나씩 물으면, 단계마다 **내가 시켜야** 해요.', '에이전트에게는 **목표 하나**를 맡겨요.', '계획하고, **도구를 쓰고**, 확인해요. 모자라면 다시 해요.', '예약 앞에서는 **멈추고 묻게** 하고, 결제는 내가 해요.'],
      note: ['다음에 무엇을 할지 계속 내가 생각해야 한다.', '무엇이 끝난 상태인지까지 말해 주면 더 좋다.', '4단계의 스킬과 5단계의 MCP가 여기서 쓰인다. 확인해서 모자라면 도구를 다시 쓴다. 시간은 더 걸리지만 그동안 다른 일을 해도 된다.', '남에게 닿는 일은 처음부터 내 승인을 받게 하고, 되돌리기 어려운 결제와 삭제는 맡기지 않고 직접 한다. 7단계에서 한 번 더 정리한다.'] }, 'game', 'play', { actors: [
        // Left: one question at a time. Right, from beat 2: one goal, then plan, tools, check.
        K.box(60, 90, 500, 580, { cls: 'col', still: true, at: { 2: { o: 0.45 } } }), K.card('**하나씩 물을 때**', 70, 100, 480, { cls: 'bare center big', at: { 2: { o: 0.45 } } }),
        K.chip('① 숙소 찾아 줘', 110, 200, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('② 가격도 봐 줘', 110, 310, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('③ 거리도 봐 줘', 110, 420, { tone: 'me', at: { 2: { o: 0.45 } } }), K.chip('④ 표로 해 줘', 110, 530, { tone: 'me', at: { 2: { o: 0.45 } } }),
        K.card('**단계마다 내가 정해요**|찾고 나면 가격을,|가격을 보면 거리를|또 부탁해야 해요', 700, 200, 760, { on: [1, 1], tone: 'me', cls: 'big' }),
        K.box(620, 40, 1240, 630, { on: 2, cls: 'col', still: true }), K.card('**목표를 맡길 때**', 630, 46, 1220, { on: 2, cls: 'bare center big' }),
        K.item('map', 660, 122, 5, { on: 2 }), K.card('**맡긴 목표**|여덟 명이 잘 숙소 세 곳을 비교한 표 한 장', 800, 118, 1020, { on: 2, tone: 'me' }),
        K.card('**1. 계획**|무엇을 볼지|정해요', 660, 272, 320, { on: 3, tone: 'ai' }), K.line(990, 360, 1066, 360, { on: 3, tone: 'ai' }),
        K.card('**2. 도구 쓰기**|검색, 스킬,|MCP', 1080, 272, 320, { on: 3, tone: 'ai' }), K.item('skillbook', 1262, 362, 3, { on: 3 }), K.item('weapon-drive', 1326, 362, 3, { on: 3 }), K.line(1410, 360, 1486, 360, { on: 3, tone: 'ai' }),
        K.card('**3. 확인**|빠진 것이|있는지 봐요', 1500, 272, 320, { on: 3, tone: 'ai' }),
        // Not enough yet: back from checking to using tools.
        K.line(1660, 474, 1660, 516, { on: 3, arrow: false }), K.line(1660, 516, 1240, 516, { on: 3, arrow: false }), K.line(1240, 516, 1240, 478, { on: 3 }), K.chip('모자라면 다시', 1340, 488, { on: 3, tone: 'ai' }),
        K.card('**끝**  표 한 장 완성', 1340, 562, 480, { on: 3, tone: 'ok' }), K.item('lock', 660, 534, 5, { on: 4 }), K.card('**예약**은 허락받고, **결제**는 내가', 780, 562, 530, { on: 4, tone: 'bad' })
      ] }),
    P.window({ ch: 6, place: 6, equipped: 0, bag: 3, use: [8, 8, 7, 6, 6, 6],
      say: ['퀘스트창이에요. 일마다 **잘하는 에이전트**가 따로 있어요.', '조사를 맡기면 **출처 달린 보고서**로 돌아와요.', '두 개를 고르면 **나란히** 볼 수 있어요.', '문서 일은 **파일까지** 만들어 와요.', '앱과 웹, 발표 자료도 **말로** 맡겨요.', '무엇을 고르든 **허락 받기** 줄은 꼭 봐요.'],
      note: ['지금 많이 쓰는 에이전트를 다섯 분야로 모았다. 질문이 나오면 직접 눌러 비교해 준다. 2026년 12월 24일, 공식 문서 기준이다.', '우리 퀘스트인 숙소 비교가 바로 이런 일이다. 다음 장면에서 실제 화면으로 본다.', '심층 리서치는 인터넷에서 찾고, Gemini Notebook은 내가 넣은 자료 안에서만 찾는다. 예전 이름은 NotebookLM이다.', '두 가지 모두 여러 단계 일을 맡아 문서와 표를 만든다. 요금과 쓸 수 있는 요금제가 다르다.', 'Codex와 Claude Code는 내 폴더의 파일을 직접 만들고 고친다. Lovable은 웹에서 말만 하면 화면이 나온다. 이 이름들은 8단계에서 한 번 더 나온다.', '어떤 것은 계획을 먼저 보여 주고, 어떤 것은 바로 만든다. “확인 전”은 공식 설명을 찾지 못했다는 뜻이다. 보내기와 예약은 어디서든 내 승인을 받게 하고, 결제는 내가 직접 한다.'],
      win: [
        { tab: 0, all: true }, { tab: 0, at: 'chatgpt-deep-research' }, { tab: 0, at: 'gemini-notebook', cmp: ['chatgpt-deep-research', 'gemini-notebook'] }, { tab: 1, at: 'claude-cowork', cmp: ['chatgpt-work', 'claude-cowork'] },
        { tab: 2, all: true, cmp: ['codex', 'lovable'] }, { tab: 2, at: 'lovable', cmp: ['codex', 'lovable'] }] },
      'window', 'tools', { win: 'agent' }),
    REAL(6),
    P.need({ ch: 6, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['찾고, 읽고, 모으는 일이 많다', '단계마다 시키느라 바쁘다', '무엇이 완성인지 말할 수 있다'], no: ['금방 답이 나오는 질문이다', '내가 하나씩 보며 정하고 싶다', '무엇을 원하는지 아직 모르겠다'],
      tips: ['목표와 끝낼 조건을 함께 주고, 보내기는 승인받게, 결제는 내가 해요', '간단한 질문은 일반 채팅으로 해서 한도를 아껴요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['조사와 비교가 가장 해 보기 쉬운 일이다.', '목표가 흐리면 결과도 흐리다. 그럴 때는 채팅으로 먼저 정리한다.', '"세 곳을 찾으면 멈춰 줘"처럼 끝을 정해 준다.'] })
  ];

  P.register(6, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
