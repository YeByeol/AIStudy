/* Step 7: three passes, one prompt, and what stays with me. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var ROWS = [150, 226, 302, 378].map(function (y) { return [410, y, 726, 68]; }), NO = [780, 428, 160, 62];
  var back = F.crowd('1', ['scribe', 'crate']);
  var back2 = '<div class="f-tags" data-at="3"><b style="--d:900ms">결제</b><b style="--d:1080ms">삭제</b><b style="--d:1260ms">남에게 보내기</b></div>';
  function menu(i, name, more) { return A.row('1', ROWS[i], '**' + name + '** ' + more, 'mode'); }
  var app = A.html({
    tab: '강릉 여행', cards: [{ name: '강릉 여행', who: '파티장', at: '1-2', done: '1', wait: '2', main: true }],
    body: [
      A.text('1', [410, 106], '권한', 0, 'dim'), menu(0, '승인 요청', '고치거나 실행하기 전에 물어요'), menu(1, '편집 허용', '파일 편집은 두고 나머지만 물어요'), menu(2, '대신 승인', '승인 요청을 대신 검토해요'), menu(3, '전체 액세스', '묻지 않고 바로 실행해요'), A.idle('1'),
      A.el('2', 'o-dialog', [410, 130, 726, 390], '<h3>승인 필요</h3>', 200), A.text('2', [438, 214, 670], '사진 폴더의 파일을 **모두 삭제**하려고 해요.', 500), A.el('2', 'o-row field mono', [438, 278, 670, 62], '사진 / 강릉 / 전체 삭제', 700), A.button('2', NO, '거부', 300), A.button('2', [960, 428, 148, 62], '허용', 300, 'line')
    ]
  });
  var shots = [
    F.loud('AI가 묻지도 않고 파일을 지워 버리면 어떡할까요?', '겁주려는 장면이 아니다. 어디까지 혼자 해도 되는지를 내가 정할 수 있다는 이야기로 이어 간다.',
      [['AI가 묻지도 않고', 'lead'], ['지워 버리면?', 'key bad', 'crash']], { hold: 3000 }),
    F.loud('그래서 어디까지 혼자 할지, 출입증을 미리 정해요.', '오르카 앱에서는 권한이라고 부른다. 방마다 따로 정할 수 있다.',
      [['어디까지 혼자 할까?', 'lead'], ['**출입증**을 정해요', 'key']], { hold: 3400 })
  ];
  var shots2 = [
    F.split('앱에서는 권한 목록에서 승인 요청을 골라요.', '맨 위 줄이다. AI마다 보이는 이름과 줄 수가 조금 다르다. 방을 새로 열면 여기부터 한 번 본다.',
      [['앱에서는 여기', 'lead'], ['권한', 'key'], ['맨 위의 승인 요청을|눌러 둬요', 'sub']], { cam: [1000, 262, 1.468], aim: ROWS[0], wait: 1300 }),
    F.split('창이 뜨면 읽고 정해요. 모르겠으면 거부해요.', '거부해도 고장 나지 않는다. 왜 필요한지 물어보고 다시 정하면 된다. 습관처럼 허용을 누르는 것이 가장 위험하다.',
      [['창이 뜨면', 'lead'], ['읽어요', 'key'], ['무엇을 하려는지 모르면|거부해도 괜찮아요', 'sub']], { cam: [1000, 330, 1.468], aim: NO, wait: 1500 }),
    F.loud('결제, 삭제, 남에게 보내기는 언제나 내가 눌러요.', '세 가지 모두 되돌리기 어려운 일이다. 어떤 출입증을 줘도 이 셋은 직접 확인한다.',
      [['되돌리기 어려운 일은', 'lead'], ['**내가** 눌러요', 'key']])
  ];
  var gate = P.window({
    ch: 7, title: '출입증 고르기', bag: 4, use: 6, equipped: 2,
    say: ['출입증창이에요. 오르카는 처음에 **전체 액세스**로 되어 있어요.', '문이 다 열려 있어요. AI가 **묻지 않고** 고치고 실행해요.', '**승인 요청**으로 바꾸면 문마다 나에게 물어요.', '**편집 허용**은 파일 고치기만 그냥 보내 줘요.', '**대신 승인**은 나 대신 살펴보고 문을 열어 줘요.', '처음에는 **승인 요청**으로 바꿔 두고 시작해요.'],
    note: ['공식 문서에 대화 권한의 기본값이 전체 액세스라고 적혀 있다. 2단계에서 스위치를 껐더라도 여기서 한 번 더 본다. 2026년 12월 24일 기준이다.', '빠르지만 지우는 일도 묻지 않는다. 잃어버려도 되는 연습 폴더가 아니라면 고르지 않는다.', '느리지만 가장 안심된다. 무엇을 묻는지 보면서 AI가 어떻게 일하는지도 배운다.', '저장 지점이 있는 폴더라면 파일을 잘못 고쳐도 되돌릴 수 있다.', '모든 AI에 있지는 않다. 편하지만 놓칠 때도 있으니 중요한 폴더에서는 쓰지 않는다.', '몇 번 써 보고 어떤 일을 묻는지 알게 되면 그때 바꾼다.'],
    win: [{ cur: 'full' }, { cur: 'full', at: 'full' }, { cur: 'ask', press: 'ask' }, { cur: 'edit', press: 'edit' }, { cur: 'review', press: 'review' }, { cur: 'ask', press: 'ask' }]
  }, 'gate', 'pass', { name: '출입증', term: '권한', doors: ['파일 고치기', '명령 실행', '인터넷 쓰기'],
    levels: [
      { id: 'ask', name: '승인 요청', line: '하기 전에 나에게 물어요', doors: ['ask', 'ask', 'ask'], one: '하나하나 묻고 해요', rows: [['좋은 때', '처음 쓸 때, 중요한 폴더일 때'], ['아쉬운 점', '자주 눌러 줘야 해요']] },
      { id: 'edit', name: '편집 허용', line: '파일은 그냥, 나머지는 물어요', doors: ['open', 'ask', 'ask'], one: '파일 고치기는 묻지 않아요', rows: [['좋은 때', '저장 지점이 있는 폴더일 때']] },
      { id: 'review', name: '대신 승인', line: '나 대신 살펴보고 정해요', doors: ['review', 'review', 'review'], one: '승인할지를 대신 살펴봐요', rows: [['알아 둘 점', '모든 AI에 있지는 않아요'], ['조심할 점', '놓칠 때도 있어요']] },
      { id: 'full', name: '전체 액세스', line: '묻지 않고 바로 해요', doors: ['open', 'open', 'open'], one: '모든 문이 열려 있어요', rows: [['알아 둘 점', '오르카는 처음에 이걸로 되어 있어요'], ['조심할 점', '연습 폴더가 아니면 바꿔 둬요']] }
    ] });
  var slides = [F.slide(7, 'pass', 'AI가 묻지도 않고', shots, back, '', { bag: 4, use: 6 }), gate, F.slide(7, 'allow', '읽고 누르기', shots2, back2, app, { bag: 4, use: 6, equipped: 0 })];
  P.register(7, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
