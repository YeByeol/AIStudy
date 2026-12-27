/* Step 3: 가방 = 컨텍스트, 가방 크기 = 컨텍스트 창의 크기. The bag is a grid: what goes in takes up cells. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var x = 620, bits = ['마지막', '줄', '은', '준비', '물', '로', '바꿔', '줘'].map(function (t) {
    var c = K.chip(t, x, 300, { on: 4, tone: 'ai', cls: 'big' }); x += t.length * 46 + 64; return c;
  });

  // Cells are a picture, not a count. Same things in both bag scenes.
  var THINGS = [
    { id: 'request', w: 3, h: 1, text: '마지막 줄은|준비물로', tone: 'me' },
    { id: 'original', w: 3, h: 1, text: '안내문 원문', tone: 'ok' },
    { id: 'talk', w: 3, h: 2, text: '주고받은 말', pic: 'chat' },
    { id: 'more', w: 3, h: 2, text: '새로 온 말', pic: 'chat' },
    { id: 'file', w: 8, h: 5, text: '숙소 자료 **200쪽**|통째로', pic: 'folder', tone: 'bad' },
    { id: 'page', w: 2, h: 2, text: '필요한|3쪽', pic: 'doc', tone: 'ok' },
    { id: 'style', w: 3, h: 1, text: '다정한 말투', tone: 'me' },
    { id: 'copy', w: 3, h: 1, text: '다정한 말투', tone: 'ok' }
  ];
  var PACK = { cols: 11, rows: 5, things: THINGS };

  var slides = [
    P.ask({ ch: 3, place: 3, title: '같은 부탁인데 왜 되물을까?', ai: true,
      q: '어떤 글을 고칠까요?|원문을 보내 주세요.', me: '아까는 바로|고쳐 줬는데?', term: '컨텍스트', def: 'AI가 **지금 참고하는 정보**',
      say: ['**새 대화**에 똑같이 부탁했는데, 왜 원문을 달라고 할까요?', '아까는 안내문도 함께 볼 수 있었어요. AI가 지금 참고하는 정보를 **컨텍스트**라고 해요.', '게임에서 **가방은 컨텍스트**, 가방 크기는 **컨텍스트 창의 크기**예요.', '글을 잘게 나눈 한 조각이 **토큰**이에요. 가방이 얼마나 큰지도 토큰 수로 나타내요.'],
      note: ['같은 대화에서는 방금 쓴 네 줄을 볼 수 있었다. 새 대화에 건넨 것은 마지막 줄을 바꿔 달라는 부탁뿐이다. 무엇이 빠졌을까?', '프롬프트는 내가 보낸 부탁이다. 컨텍스트에는 그 부탁과 함께 이전 답변이나 참고 자료도 들어갈 수 있다. 여기서는 이전 대화의 원문이 전달되지 않았다.', '가방은 컨텍스트의 비유다. 가방의 크기는 컨텍스트 창의 크기, 즉 한 번에 다룰 수 있는 정보의 한도다. 왼쪽 구슬은 얼마나 찼는지, 오른쪽은 요금제의 남은 사용 한도를 보여 준다.', '“마지막 줄은 준비물로 바꿔 줘”라는 부탁도 여러 토큰으로 나뉜다. 화면은 예시이고 실제 경계는 모델마다 다르다. 다음 그림에서는 자료가 길수록 더 많은 칸을 쓴다. 칸 수와 실제 토큰 수는 다르다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' }),
        K.item('bag', 828, 202, 14, { on: [3, 3] }),
        K.card('**가방**  =  컨텍스트', 681, 66, 660, { on: [3, 3], tone: 'me', cls: 'big center' }),
        K.card('가방 크기  =  한 번에 볼 수 있는 양', 470, 568, 1120, { on: [3, 3], tone: 'ai', cls: 'big center' }),
        K.card('마지막 줄은 준비물로 바꿔 줘', 620, 130, 1010, { on: 4, cls: 'big center' }),
        K.chip('조각 하나하나가 토큰', 620, 440, { on: 4, tone: 'dark', cls: 'big' })].concat(bits) }),
    P.window({ ch: 3, place: 3, bag: [1, 4, 9, 10, 4], use: [8, 8, 6, 6, 6], equipped: 1,
      say: ['지금은 **고쳐 달라는 부탁**만 있고 안내문이 없어요.', '**안내문을 붙여 주니** 마지막 줄을 고칠 수 있어요.', '이어서 숙소 자료 **200쪽**을 다 읽히면 어떻게 될까요?', '대화가 길어지면 **앞의 내용이 빠지거나 요약**될 수 있어요.', '숙소 자료는 **필요한 세 쪽만**, 그대로 고칠 글은 원문을 줘요.'],
      note: ['방금 AI가 되물은 이유를 가방에서 찾아보자. 그림 속 칸과 구슬은 실제 사용량이 아니다.', '같은 대화에서 맥락이 남아 있으면 매번 원문을 붙일 필요가 없다.', '이제 숙소 안내도 덧붙여 보자. 파란 구슬을 짚어 준다. 200쪽은 예시다.', '새 대화에서는 원문을 처음부터 보내지 않았다. 지금은 같은 대화를 너무 길게 이어서 원문이 빠진 경우다. 실제 처리 방식은 앱마다 다르다.', '원문과 필요한 자료만 다시 건네면 된다. 다음번에도 쓸 정보는 매번 붙여야 할까?'],
      win: [
        { in: { request: [0, 0] }, say: '“어떤 글을 고칠까요?”' },
        { in: { request: [0, 0], original: [0, 1], talk: [0, 2] }, say: '“세면도구랑 겉옷 챙겨 와!”', tone: 'ok' },
        { in: { request: [0, 0], original: [0, 1], talk: [0, 2], file: [3, 0] }, say: '남은 칸이|거의 없어요', tone: 'bad' },
        { in: { request: [0, 0], talk: [0, 1], more: [0, 3], file: [3, 0] }, say: '안내문 원문이|빠졌어요', tone: 'bad' },
        { in: { request: [0, 0], original: [0, 1], talk: [0, 2], page: [3, 0] }, say: '원문과 필요한 자료가|함께 보여요', tone: 'ok' }] }, 'game', 'pack', PACK),

    P.window({ ch: 3, place: 3, bag: [1, 1, 2], equipped: 0,
      say: ['다음 안내문도 **다정하게** 쓰고 싶어요. 매번 말해야 할까요?', '다음에도 쓸 정보를 **창고**에 따로 보관할 수 있어요.', '글을 쓸 때 꺼내 온 **말투**도 그때의 컨텍스트가 돼요.'],
      note: ['매번 바뀌는 날짜와 계속 쓰고 싶은 말투를 구분해 보자.', '이렇게 대화가 끝나도 남게 하는 것을 장기 기억에 비유한다. 앱과 설정에 따라 저장 여부가 달라진다.', '저장했다고 늘 다 보이는 건 아니다. AI가 이번에 참고하는 정보만 가방에 들어온다. 실제 화면에서 어디에 두는지 보자.'],
      win: [
        { in: { style: [0, 0] }, say: '다정한 말투는|다음에도 쓰고 싶어요' },
        { in: { style: [0, 0, 's'] }, say: '다음에도 쓸 정보는|따로 보관해요', tone: 'ok' },
        { in: { style: [0, 0, 's'], copy: [0, 0] }, say: '필요한 말투를|다시 꺼내 써요', tone: 'ok' }] }, 'memory', 'pack', PACK),
    REAL(3),
    P.need({ ch: 3, title: '새 대화를 열까, 이어서 쓸까?', equipped: 0, bag: 3, heads: ['새 대화를 열어요', '이어서 써요'],
      yes: ['주제가 바뀌었다', '앞에서 한 말을 자꾸 잊는다', '다른 조건으로 다시 시작한다'], no: ['같은 글을 계속 고치고 있다', '방금 준 자료로 더 물어본다', '앞의 결정이 계속 필요하다'],
      tips: ['새 대화에서 글을 고칠 때는 원문과 바꿀 점을 함께 줘요', '긴 자료는 필요한 쪽만 주고, 지난 결정은 짧게 정리해요'],
      say: ['**같은 글은 이어서**, 새 대화에서 고칠 땐 원문을 다시 줘요.'], note: ['오늘 만든 안내문을 다음 모임에도 쓰고 싶다면, 어떤 부분을 매번 반복하게 될까?'] })
  ];

  P.register(3, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
