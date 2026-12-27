/* Step 2: 메인 퀘스트에서 안내문에 필요한 조건만 골라 프롬프트로 보낸다. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');

  var slides = [
    P.slide({ ch: 2, place: 2, title: '강릉 여행 준비', bag: [0, 1],
      say: ['**메인 퀘스트를 받았어요!** 먼저 친구들에게 보낼 안내문이 필요해요.', '이 글만 보고 **언제 떠나는지, 얼마를 낼지** 알 수 있을까요?'],
      note: ['오른쪽 친구의 부탁을 읽는다. 왼쪽에서 여행 날짜와 인원, 회비를 짚어 준다.', '날짜와 회비가 빠졌다. 우리는 여행 조건을 아는데 AI도 알까? 잠시 대답을 기다린다. AI에게 건넨 말은 노란 말풍선 하나뿐이다.'] }, 'ask', 'play', { actors: [
        K.box(86, 95, 760, 586, { cls: 'stand', still: true }),
        K.card('**여행 정보**', 130, 112, 672, { cls: 'bare big center' }),
        K.card('친구 여덟 명', 132, 216, 668, { tone: 'me' }),
        K.card('4월 10일 토요일 출발', 132, 328, 668, { tone: 'me' }),
        K.card('회비는 한 사람당 8만 원', 132, 440, 668, { tone: 'me' }),
        K.card('다정한 말투로 네 줄', 132, 552, 668, { tone: 'me' }),
        K.who('friend', 1100, 12, { on: [1, 1] }), K.tag('친구', 1100, { on: [1, 1] }),
        K.say('강릉바람 단톡방에 올릴|안내문 좀 부탁해!', 902, 302, 480, { on: [1, 1], tail: 180 }),
        K.who('player', 1580, 13, { hop: 1, at: { 2: { x: 948 } } }),
        K.tag('나', 1580, { tone: 'me', at: { 2: { x: 1104 } } }),
        K.say('좋아! AI 동료와|같이 써 볼게.', 1410, 302, 440, { on: [1, 1], tone: 'me', tail: 160 }),
        K.say('강릉 여행 안내문|써 줘.', 892, 302, 442, { on: 2, tone: 'me', tail: 192 }),
        K.who('scribe', 1610, 12, { on: 2 }), K.tag('AI 동료', 1610, { on: 2, tone: 'ai' }),
        K.say('강릉으로 떠나요!|즐거운 추억을|함께 만들어요.', 1390, 302, 466, { on: 2, tone: 'ai', tail: 200 })
      ] }),
    P.order({ ch: 2, place: 2, bag: [1, 2, 3, 3], title: '안내문에 필요한 정보', heading: '부탁에 담을 내용', vague: '강릉 여행 안내문 써 줘', parts: [
        { id: 'who', key: '누구에게', text: '친구 여덟 명', q: '누가 읽나요?', why: '읽을 사람이 정해지면 말투와 설명의 깊이가 정해져요', more: '“처음 오는 회원”' },
        { id: 'what', key: '무엇을', text: '4월 10일 출발, 한 사람당 회비 8만 원', q: '날짜와 회비는요?', why: '날짜와 돈은 내가 적어 줘야 AI가 알아요', more: '“모이는 곳과 준비물”' },
        { id: 'how', key: '어떤 모양', text: '다정하게 네 줄', q: '길이와 말투는요?', why: '말하지 않으면 길이와 말투를 AI가 정해요', more: '“지난번 안내문처럼”' }],
      say: ['내가 아는 것 중 **AI에게 알려 줄 것**을 골라 볼까요?', '**누구에게** 보낼까요? 친구 여덟 명에게요.', '**무엇을** 알려야 할까요? 출발일과 회비예요.', '**어떤 모양**이면 좋을까요? 다정하게 네 줄로 부탁해요.'],
      note: ['오른쪽은 AI가 받은 한 줄이다. 안내문을 받는 사람과 꼭 전할 소식을 고르고 말투와 길이를 더한다.', '친구와 회사 동료에게 같은 말투로 쓸까? 읽을 사람을 알려 주자.', '날짜와 회비를 넣으니 오른쪽에서 모름이 답함으로 바뀐다.', '세 칸은 기억하기 쉬운 기준이다. 꼭 다 채울 필요는 없다. 왼쪽을 눌러 직접 빼고 넣을 수도 있다.'] }),
    REAL(2),
    P.slide({ ch: 2, place: 2, equipped: 0, bag: [3, 1], title: '같은 부탁을 새 대화에서 하면?',
      say: ['원하는 결과를 얻으려고 **AI에게 건넨 말**이 프롬프트예요.', '방금 한 부탁을 **새 대화**에 그대로 보내면 어떻게 될까요?'],
      note: ['처음의 짧은 부탁도, 조건을 담은 부탁도, 마지막 줄을 바꿔 달라는 말도 프롬프트다.', '아까는 마지막 줄만 바뀌었다. 이번에는 안내문을 붙이지 않고, 이전 대화도 불러오지 않은 상태에서 같은 한 줄을 보낸다.'] }, 'done', 'play', { actors: [
        K.box(260, 158, 1400, 436, { cls: 'stand', still: true }),
        K.item('sheet', 888, 186, 6),
        K.card('**새 대화**', 660, 320, 600, { cls: 'bare big center' }),
        K.card('마지막 줄은 준비물로 바꿔 줘', 320, 430, 1280, { tone: 'me', cls: 'big center' })
      ] })
  ];

  P.register(2, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
