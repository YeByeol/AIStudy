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
    P.order({ ch: 2, place: 2, equipped: 3, bag: [2, 2, 3, 3], title: '같은 부탁, 빈칸이 있고 없고', vague: '강릉 여행 안내문 써 줘', parts: [
        { id: 'who', key: '누구에게', text: '친구 여덟 명', q: '누가 읽나요?', why: '읽을 사람이 정해지면 말투와 설명의 깊이가 정해져요', more: '“처음 오는 회원”' },
        { id: 'what', key: '무엇을', text: '4월 10일 토요일 출발, 회비는 한 사람 8만 원', q: '날짜와 회비는요?', why: '날짜와 돈은 내가 적어 줘야 AI가 알아요', more: '“모이는 곳과 준비물”' },
        { id: 'how', key: '어떤 모양', text: '다정하게 네 줄', q: '길이와 말투는요?', why: '말하지 않으면 길이와 말투를 AI가 정해요', more: '“지난번 안내문처럼”' }],
      say: ['한 줄만 주면, **누구에게나 맞는** 글이 나와요.', '**누구에게** 보내는지 적으면 말투가 맞아져요.', '**무엇을** 알릴지 적으면 우리 여행 이야기가 돼요.', '**모양**까지 적으면 바로 쓸 수 있어요.'],
      note: ['그대로 보내기는 어려운 안내문이 나온다. AI가 못해서가 아니라 우리 여행을 모르기 때문이다. 칸은 직접 눌러 넣고 뺄 수 있다.', '친구에게 쓰는 글과 회사에 쓰는 글은 다르다.', '날짜와 회비는 AI가 알 수 없는 내용이다. 내가 적어 준 만큼 우리 이야기가 된다.', '말투와 길이는 말하지 않으면 AI가 정한다. 앱에 이런 칸이 따로 있는 것은 아니다. 다음 장에서 실제 입력창을 본다.'] }),
    REAL(2)
  ];

  P.register(2, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
