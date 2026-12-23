/* Step 2: 채팅창 = 프롬프트. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var ROW = 104, order = ['안내문 써 줘', '받는 사람: 친구 여덟 명', '내용: 4월 10일, 회비 8만 원', '모양: 다정하게 네 줄', '하나만 더: 준비물도 넣어 줘'];
  var from = [1, 2, 2, 3, 4];

  var slides = [
    P.ask({ ch: 2, place: 2, title: '프롬프트가 뭐야?', q: '프롬프트가 뭐 대단한|주문 같은 거야?', me: '외워야 하나?', term: '프롬프트', def: 'AI에게 하는 **부탁**',
      say: ['친구가 물어요. “**프롬프트**가 뭐 대단한 거야?”', '한 줄로 답하면, AI에게 하는 **부탁**이에요.', '외울 주문이 아니에요. **채팅창에 쓰는 말** 그대로예요.', '대신 이 **네 칸**을 채우면 훨씬 좋아져요.'],
      note: ['비법 문장 모음을 저장해 둔 사람이 있는지 묻는다.', '사람에게 부탁하는 것과 다르지 않다.', '이미 모두 프롬프트를 쓰고 있다.', '네 칸을 다 채워야 하는 것은 아니다. 짐작하면 곤란한 칸부터 채운다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' }),
        K.chip('이게 바로 프롬프트', 930, 170, { on: [3, 3], tone: 'dark', cls: 'big' }), K.card('강릉 여행 안내문 써 줘', 680, 300, 960, { on: [3, 3], tone: 'me', cls: 'big center' }),
        K.card('**누구에게**|친구 여덟 명', 620, 110, 540, { on: 4, tone: 'me', cls: 'big' }), K.card('**무엇을**|날짜와 회비', 1220, 110, 540, { on: 4, tone: 'me', cls: 'big' }),
        K.card('**어떤 모양**|다정하게 네 줄', 620, 380, 540, { on: 4, tone: 'me', cls: 'big' }), K.card('**예시**|지난번 안내문처럼', 1220, 380, 540, { on: 4, tone: 'me', cls: 'big' })] }),
    P.slide({ ch: 2, place: 2, title: '같은 부탁, 빈칸이 있고 없고', bag: [2, 2, 3, 3],
      say: ['한 줄만 주면, AI는 나머지를 **짐작으로** 채워요.', '**누구에게, 무엇을** 적으면 내용이 맞아져요.', '**모양**까지 적으면 바로 쓸 수 있어요.', '고칠 때는 처음부터 말고 **한 줄만** 더 부탁해요.'],
      note: ['틀린 말은 없지만 쓸 수 없는 안내문이다. AI가 못해서가 아니라 모르는 것이 많아서다.', '날짜와 회비는 AI가 알 수 없는 내용이다. 내가 적어 준 만큼만 맞는다.', '말투와 길이는 말하지 않으면 AI가 정한다.', '같은 대화 안에서는 앞의 부탁을 이어서 본다.'] }, 'game', 'play', { equipped: 2, actors: [
        K.who('player', 160, 8), K.tag('나', 160, { tone: 'me' })
      ].concat(order.map(function (t, i) { return K.card(t, 290, 108 + i * ROW, 550, { on: from[i], tone: 'me' }); }), [
        K.who('scribe', 1010, 11, { hop: 3 }), K.tag('AI 동료', 1010, { tone: 'ai' }),
        K.card('안녕하세요.|즐거운 여행이 되길 바랍니다.|준비물을 잘 챙기세요.|좋은 추억 만드세요.', 1240, 150, 610, { on: [1, 1], tone: 'bad' }), K.chip('누구의 여행일까요?', 1400, 440, { on: [1, 1], tone: 'bad' }),
        K.card('친구 여러분께 알립니다.|4월 10일 강릉 여행을 갑니다.|회비는 한 사람 8만 원입니다.', 1240, 150, 610, { on: [2, 2] }), K.chip('내용은 맞아요', 1430, 400, { on: [2, 2], tone: 'ok' }),
        K.card('얘들아, 강릉 가자!|4월 10일 토요일 출발이야.|회비는 한 사람 8만 원.|설레는 마음만 챙겨 와!', 1240, 150, 610, { on: [3, 3], tone: 'ok' }), K.chip('바로 보내도 돼요', 1410, 450, { on: [3, 3], tone: 'ok' }),
        K.card('얘들아, 강릉 가자!|4월 10일 토요일 출발이야.|회비는 한 사람 8만 원.|**세면도구랑 겉옷 챙겨 와!**', 1240, 150, 610, { on: 4, tone: 'ok' }), K.chip('한 줄만 바뀌었어요', 1390, 450, { on: 4, tone: 'ok' })
      ]) }),
    REAL(2)
  ];

  P.register(2, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
