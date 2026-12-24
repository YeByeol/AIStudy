/* Step 1: what the app is for. Scattered windows fly into one. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var WINS = [['Claude', '일정'], ['Codex', '예산표'], ['Antigravity', '사진'], ['Claude', '안내문'], ['Codex', '번역'], ['Antigravity', '지도']];
  var back = '<div class="f-wins" data-at="1-3">' + WINS.map(function (w, i) { return '<div data-n="' + i + '" style="--d:' + (250 + i * 110) + 'ms"><i></i>' + w[0] + '<small>' + w[1] + '</small></div>'; }).join('') + '</div>';
  var app = A.html({
    tab: '여행 일정',
    cards: [{ name: '여행 일정', who: 'Claude', at: '1', done: '1', main: true }, { name: '예산표', who: 'Codex', at: '1', busy: '1' }, { name: '사진 정리', who: 'Antigravity', at: '1', done: '1' }],
    body: [A.mine('1', 122, ['강릉 1박 2일 일정을 짜 줘.']), A.says('1', 214, ['**첫째 날** 점심, 바다, 저녁', '**둘째 날** 시장, 카페, 출발']),
      A.el('1', 'o-ask small', [398, 474, 752, 86], '<p>무엇이든 물어보세요.</p>'), A.el('1', 'o-send', [1086, 492, 50, 50], A.ARROW), A.usage('1', [0, 574, 1174, 66])]
  });
  // Everything worth knowing on that window. box: where it is, in window pixels.
  var spots = [
    { id: 'rooms', name: '방 목록', where: '왼쪽', box: [4, 258, 364, 234], one: '일 하나에 방 하나예요', rows: [['쓰는 법', '방을 누르면 오른쪽이 그 방의 대화로 바뀌어요'], ['알아 둘 점', '방 이름이 곧 일 이름이에요']] },
    { id: 'chat', name: '대화창', where: '오른쪽', box: [378, 100, 792, 466], one: '고른 방의 AI와 이야기해요', rows: [['쓰는 법', '늘 쓰던 채팅처럼 적고 읽어요'], ['알아 둘 점', '방을 바꾸면 대화도 바뀌어요']] },
    { id: 'mix', name: '방마다 다른 AI', where: '방 이름 옆', box: [190, 262, 174, 226], one: '여러 회사의 AI를 섞어 써요', rows: [['보기', '글은 Claude, 계산은 Codex'], ['알아 둘 점', '잘하는 일은 계속 바뀌어요. 써 보고 골라요']] },
    { id: 'usage', name: '사용량 막대', where: '맨 아래', box: [2, 574, 1168, 62], one: 'AI마다 얼마나 썼는지 봐요', rows: [['조심할 점', '여럿에게 맡기면 그만큼 빨리 줄어요']] },
    { id: 'plus', name: '더하기', where: '프로젝트 옆', box: [308, 188, 60, 60], one: '일할 폴더를 이어요', rows: [['언제', '새 일을 시작할 때. 3단계에서 눌러 봐요']] },
    { id: 'find', name: '검색', where: '왼쪽 위', box: [6, 54, 362, 44], one: '방을 이름으로 찾아요', rows: [['빠른 길', 'Ctrl K, 맥은 Command K']] },
    { id: 'auto', name: '자동화', where: '왼쪽 메뉴', box: [6, 138, 362, 44], one: '정한 때마다 저절로 일해요', rows: [['언제', '익숙해진 뒤에. 8단계에서 봐요']] }
  ];
  var tour = P.window({
    ch: 1, title: '오르카 화면 둘러보기', bag: 2, equipped: 5,
    say: ['오르카 화면이에요. **커서를 올리면** 무엇인지 알려 줘요.', '왼쪽에는 방이 있어요. **일 하나에 방 하나**예요.', '오른쪽에서는 고른 방의 AI와 **이야기**해요.', '방마다 **다른 AI**를 넣을 수 있어요.', '맨 아래 막대는 AI마다 **얼마나 썼는지** 보여 줘요.', '나머지는 몰라도 괜찮아요. **방과 대화**, 두 칸만 기억해요.'],
    note: ['화면은 실제 앱을 다시 그린 것이다. 마우스를 올리면 설명이 뜬다. 화살표 키를 누르면 정해 둔 순서로 간다.', '여행 일정, 예산표, 사진 정리가 저마다 다른 방에 있다.', '늘 쓰던 채팅과 같다. 방을 바꾸면 대화도 바뀐다.', '어떤 AI가 무엇을 잘하는지는 계속 바뀌니 써 보고 고른다.', '막대의 길이는 보기로 그린 것이다. 오른쪽 아래 금색 구슬이 이 사용 한도를 뜻한다.', '궁금해하는 곳이 있으면 오른쪽 목록이나 화면에 마우스를 올려 보여 준다.'],
    win: [{ seen: [] }, { at: 'rooms', seen: ['rooms'] }, { at: 'chat', seen: ['rooms', 'chat'] }, { at: 'mix', seen: ['rooms', 'chat', 'mix'] }, { at: 'usage', seen: ['rooms', 'chat', 'mix', 'usage'] }, { seen: ['rooms', 'chat', 'mix', 'usage'] }]
  }, 'tour', 'tour', { name: '본부 둘러보기', term: '오르카 화면', app: app, spots: spots });
  var shots = [
    F.loud('AI에게 일을 맡기다 보면 창이 계속 늘어나요.', '지금 켜 둔 AI 창이 몇 개인지 물어본다. 화면의 이름은 1부 8단계에서 본, 내 컴퓨터에서 일하는 AI들이다. Claude Code를 짧게 Claude라고 적었다.',
      [['AI에게 일을 맡기다 보면', 'lead'], ['창이 **몇 개야?**', 'key']], { hold: 3200 }),
    F.loud('어디에 시켰는지 한참 찾게 돼요.', '창이 겹치면 어느 AI에게 무엇을 시켰는지 잊는다. 끝난 줄도 모르고 지나가기도 한다.',
      [['한참 찾다가', 'lead'], ['어디 시켰더라?', 'key bad', 'crash']], { hold: 3000 }),
    F.loud('그래서 한곳에 모아요. 그 앱이 오르카예요.', '흩어진 창이 한 줄로 모인다. 오르카는 여러 AI를 한 화면에서 부리는 앱이다. ChatGPT나 Gemini 같은 채팅 앱의 창을 옮겨 오는 것은 아니다.',
      [['그래서', 'lead'], ['**한곳에** 모아요', 'key', 'part']], { hold: 3200 })
  ];
  var why = [
    F.loud('오르카는 두뇌를 만들지 않아요. 불러 모으는 곳이에요.', '1부 1단계의 두뇌와 앱 구분을 다시 떠올린다. 오르카는 앱이고, 두뇌는 각 회사의 것이다.',
      [['두뇌를 만드는 곳이 아니라', 'lead'], ['**불러 모으는** 곳', 'key']], { hold: 3400 }),
    F.loud('질문 하나뿐이라면 쓰던 앱으로 충분해요. 둘 이상 맡길 때 꺼내요.', '모두에게 필요한 앱은 아니다. 동시에 두 가지 이상을 맡기고 싶은 일이 있었는지 떠올려 보게 한다.',
      [['질문 하나뿐이라면', 'lead'], ['앱 하나로', 'key'], ['**충분해요**', 'key']])
  ];
  var slides = [
    F.slide(1, 'what', '창이 몇 개야?', shots, back, '', { bag: 1 }),
    tour,
    F.slide(1, 'why', '오르카, 언제 꺼낼까?', why, F.aside('1', 'guild-hall', '오르카'), '', { bag: 2, equipped: 0 })
  ];
  P.register(1, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
