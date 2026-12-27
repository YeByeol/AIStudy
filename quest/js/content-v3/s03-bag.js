/* Step 3: 가방 = 토큰과 컨텍스트. The bag is a grid: what goes in takes up cells. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var x = 620, bits = ['강릉', '에', '여덟', '명', '이', '가', '요'].map(function (t) {
    var c = K.chip(t, x, 300, { on: [3, 3], tone: 'ai', cls: 'big' }); x += t.length * 46 + 64; return c;
  });

  // Cells are a picture, not a count. Same things in both bag scenes.
  var THINGS = [
    { id: 'file', w: 8, h: 5, text: '숙소 자료 **200쪽**|통째로', pic: 'folder', tone: 'bad' },
    { id: 'promise', w: 3, h: 1, text: '하늘이는|해산물 못 먹어', tone: 'me' },
    { id: 'who', w: 3, h: 1, text: '여덟 명,|4월 10일', tone: 'me' },
    { id: 'talk', w: 3, h: 2, text: '주고받은 말', pic: 'chat' },
    { id: 'more', w: 3, h: 2, text: '새로 온 말', pic: 'chat' },
    { id: 'page', w: 2, h: 2, text: '필요한|3쪽', pic: 'doc', tone: 'ok' },
    { id: 'notes', w: 4, h: 3, text: '예전 기록 전부', pic: 'book', tone: 'bad' },
    { id: 'list', w: 3, h: 1, text: '차례', tone: 'ok' },
    { id: 'copy', w: 3, h: 1, text: '하늘이는|해산물 못 먹어', tone: 'me' }
  ];
  var PACK = { cols: 11, rows: 5, things: THINGS };
  function store(more) { return Object.assign({ promise: [0, 0, 's'], who: [3, 0, 's'], list: [0, 1, 's'] }, more); }

  var slides = [
    P.ask({ ch: 3, place: 3, title: '새 대화에선 왜 모를까?', q: 'AI가 저녁에 횟집을|가자는데 괜찮아?', me: '잠깐, 하늘이는|어떡해?', term: '컨텍스트', def: 'AI가 **지금 볼 수 있는 내용**',
      say: ['새 대화에서 저녁 식당을 물었더니 **횟집**을 추천했어요. 왜 그랬을까요?', '**하늘이 얘기**는 내 메모에만 있어요. AI가 지금 볼 수 있는 내용이 컨텍스트예요.', 'AI는 글을 작은 조각으로 나눠요. 이 조각을 **토큰**이라고 해요.', '왼쪽 구슬은 **가방에 담긴 양**, 오른쪽은 **남은 사용 한도**예요.', '“토큰이 부족해요”라는 안내가 뜨면 **무엇이 부족한지** 먼저 봐요.'],
      note: ['메모리나 프로젝트 자료가 없는 새 대화에서 “강릉에서 저녁 어디서 먹을까?”라고만 물었다. 하늘이 이야기를 전달했는지 묻는다.', '내 메모의 내용을 AI가 저절로 볼 수는 없다. 지금 볼 수 있는 것이 컨텍스트이고, 그걸 담을 수 있는 크기가 컨텍스트 창이다.', '토큰은 가방에 넣는 글 조각이다. 나누는 방식은 모델마다 다르며 화면의 조각은 이해를 돕는 예시다.', '왼쪽 파란 구슬은 AI가 한 번에 볼 수 있는 공간 중 얼마나 썼는지, 오른쪽 노란 구슬은 요금제에서 얼마나 더 쓸 수 있는지 보여 준다. 실제 수치가 아니다.', '대화가 길어진 경우와 사용 한도를 다 쓴 경우는 대처가 다르다. 필요한 조건만 챙겨 새 대화를 열거나 한도가 돌아오는 때를 확인한다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' }),
        K.card('강릉에 여덟 명이 가요', 620, 130, 700, { on: [3, 3], cls: 'big center' }), K.chip('조각 하나하나가 토큰', 620, 440, { on: [3, 3], tone: 'dark', cls: 'big' }),
        K.item('bag', 960, 250, 16, { on: [4, 4] }), K.chip('컨텍스트를 담는 가방', 940, 130, { on: [4, 4], tone: 'dark', cls: 'big' }),
        K.item('token', 700, 330, 6, { on: [4, 4] }), K.item('token-mine', 780, 470, 6, { on: [4, 4] }), K.item('token', 1420, 340, 6, { on: [4, 4] }), K.item('token-mine', 1500, 480, 6, { on: [4, 4] }),
        K.chip('“토큰이 부족해요”', 1000, 90, { on: 5, tone: 'dark', cls: 'big' }), K.card('**가방이 찼다**|새 대화를 열면|비워져요', 620, 230, 540, { on: 5, tone: 'ai', cls: 'big center' }), K.card('**사용 한도를 다 썼다**|시간이 지나면|다시 차요', 1220, 230, 540, { on: 5, tone: 'me', cls: 'big center' })].concat(bits) }),
    P.window({ ch: 3, place: 3, bag: [1, 4, 9, 10, 4], use: [8, 8, 6, 6, 7], equipped: 1,
      say: ['이제 **하늘이 얘기**를 알려 줬어요. 가방에 들어왔죠?', '내 말도, AI의 답도, 파일도 **모두 칸을 차지해요**.', '두꺼운 파일을 통째로 넣으면 **금방 가득 차요**.', '가득 차면, 맨 처음 한 약속부터 **밀려나기도** 해요.', '**필요한 쪽만** 넣고, 중요한 약속은 다시 적어요.'],
      note: ['“하늘이는 해산물을 못 먹어”라고 채팅창에 적었다. 가방 안의 내용이 컨텍스트다. 칸 수는 이해를 돕는 그림이고 실제 수치가 아니다. 요즘 가방은 아주 크지만 끝은 있다.', '왼쪽 아래 파란 구슬이 같이 차오른다.', '쪽수는 예시다. 파일이 크면 사용 한도도 빨리 준다. 그래서 오른쪽 구슬도 조금 내려갔다.', '앱마다 다르다. 앞부분을 요약해서 이어 가는 앱도 있다. 어느 쪽이든 세세한 약속은 흐려질 수 있다.', '약속을 다시 적는 데는 한 줄이면 된다. 주제가 바뀌면 새 대화를 여는 것도 좋은 방법이다.'],
      win: [
        { in: { promise: [0, 0] }, say: '한 칸에 **토큰** 하나씩,|알려 준 말이 담겨요' },
        { in: { promise: [0, 0], who: [0, 1], talk: [0, 2] }, say: '길게 이야기할수록|칸이 채워져요' },
        { in: { promise: [0, 0], who: [0, 1], talk: [0, 2], file: [3, 0] }, say: '남은 칸이|거의 없어요', tone: 'bad' },
        { in: { who: [0, 0], talk: [0, 1], more: [0, 3], file: [3, 0] }, say: '“저녁은 횟집 어때요?”|하늘이 이야기를 잊었어요', tone: 'bad' },
        { in: { promise: [0, 0], who: [0, 1], talk: [0, 2], page: [3, 0] }, say: '“해산물은 빼고 찾을게요”|자리도 넉넉해요', tone: 'ok' }] }, 'game', 'pack', PACK),
    // The bag empties, the storehouse stays. Facts: docs/brainstorm/2026-12-22-memory.md
    P.window({ ch: 3, place: 3, bag: [0, 0, 2, 8, 3], equipped: 0,
      say: ['새 대화에선 **이전 대화가 그대로** 넘어오지 않아요.', '그래서 남길 것은 **창고에 적어 둬요**. 이게 장기 기억이에요.', '다음 대화에는 **필요한 것만** 꺼내 와요.', '그렇다고 다 꺼내면, 가방이 **또 무거워져요**.', '그래서 요즘 기억은 **차례부터** 보고 찾아가요.'],
      note: ['AI가 잊은 것이 아니라 처음부터 받지 못한 것이다.', '앱의 메모리 기능, 규칙을 적은 파일, 메모 폴더가 모두 장기 기억이다. AI의 두뇌가 바뀌는 것이 아니라 밖에 적어 두고 다시 읽는 것이다.', '꺼낸 만큼은 가방에 들어간다. 그래서 무엇을 꺼낼지가 중요하다.', '기억이 많다고 좋은 것이 아니다. 관계없는 기억이 섞이면 답도 흐려진다.', '책 뒤의 찾아보기와 같다. 짧은 차례를 먼저 읽고 필요한 장만 편다. 이 방법을 넓힌 것이 맨 뒤 덤에 있는 지식 트리다.'],
      win: [
        { in: {}, say: '“처음 듣는 이야기예요”', tone: 'bad' },
        { in: store(), say: '가방은 비어도|**창고는 남아요**', tone: 'ok' },
        { in: store({ copy: [0, 0] }), say: '“해산물은 빼고|찾을게요”', tone: 'ok' },
        { in: store({ copy: [0, 0], notes: [3, 0], talk: [0, 1] }), say: '“너무 많아서|헷갈려요”', tone: 'bad' },
        { in: store({ copy: [0, 1], list: [0, 0] }), say: '“차례에서 ‘친구’를 보고|이 한 줄만 꺼냈어요”', tone: 'ok' }] }, 'memory', 'pack', PACK),
    REAL(3),
    P.need({ ch: 3, title: '새 가방, 언제 열까?', equipped: 0, bag: 3, heads: ['새 대화를 열어요', '이어서 써요'],
      yes: ['주제가 바뀌었다', '앞에서 한 말을 자꾸 잊는다', '답이 느려지거나 엉뚱해진다'], no: ['같은 글을 계속 고치고 있다', '방금 준 자료로 더 물어본다', '앞의 결정이 계속 필요하다'],
      tips: ['중요한 약속은 한 줄로 다시 적고, 늘 쓸 자료는 프로젝트에 둬요', '파일은 필요한 쪽만 넣고, 새 대화에는 요약만 들고 가요'],
      say: ['새 대화를 열어요', '이어서 써요', '고수의 공략'], note: ['한 대화에 온갖 주제를 섞지 않는다.', '무조건 새로 여는 것이 답은 아니다.', '"지금까지 정한 것만 다섯 줄로 정리해 줘"라고 부탁하고 그 글을 들고 간다. 가방을 줄여 주는 스킬과 도구는 맨 뒤 덤에 모아 두었다.'] })
  ];

  P.register(3, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
