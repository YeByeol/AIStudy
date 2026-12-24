/* Step 6: look, check the numbers, leave a note, keep one. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var ADD = [404, 300, 44, 44], SEND_NOTE = [930, 430, 190, 60], DEL = [745, 392, 124, 60], NUM = [410, 356, 726, 66];
  var back = F.crowd('1', ['scribe', 'strategist', 'scout']) + F.rooms(F.CREW, {
    at: '2-6', lit: '2-6', busy: ['', '6', ''],
    chips: [[['완료', 'ok', '2-6']], [['완료', 'ok', '2-5'], ['고치는 중', 'me', '6']], [['완료', 'ok', '2-6']]]
  });
  var back2 = F.rooms(F.CREW, { at: '1-3', lit: ['1-2', '1-3', '1-2'], plate: ['1-2', '1-3', '1-2'], empty: ['3', '0', '3'], chips: [[['완료', 'ok', '1-2']], [['고른 방', 'me', '1-3']], [['완료', 'ok', '1-2']]] });
  function line(at, y, t, cls, d) { return A.el(at, 'o-diff ' + (cls || ''), [456, y, 690, 54], t, d); }
  function list(at, done, busy) { return [{ name: '강릉 여행', who: '파티장', at: at, done: at }, { name: '시안 A', who: 'Claude', child: true, at: at, done: at }, { name: '시안 B', who: 'Codex', child: true, at: at, done: done, busy: busy }, { name: '시안 C', who: 'Antigravity', child: true, at: at, done: at }]; }
  var app = A.html({
    cards: list('2-6', '2-5', '6'),
    body: [
      A.text('2-3', [374, 50], '브라우저', 0, 'o-tab'), A.el('2-3', 'o-page', [398, 116, 752, 500], '<h4>강릉 1박 2일</h4><p>4월 10일 토요일, 여덟 명</p>', 200),
      A.el('2-3', 'o-page-row', [410, 290, 726, 58], '숙소 40만 원, 식비 24만 원', 300), A.el('2-3', 'o-page-row strong', NUM, '합계 66만 원', 400), A.el('2-3', 'o-page-row', [410, 430, 726, 58], '첫째 날: 점심, 바다, 저녁', 500),
      A.el('3', 'o-light bad', [405, 351, 736, 76], '', 0),
      A.text('4-6', [374, 50], '변경 사항', 0, 'o-tab'),
      line('4-6', 126, '강릉 1박 2일 안내', 'same'), line('4-6', 184, '일정은 나중에 정해요', 'del', 250), line('4-6', 242, '숙소 40만 원, 식비 24만 원', 'add', 450), line('4-5', 300, '합계 66만 원', 'add', 650), line('6', 300, '합계 64만 원', 'add', 1300),
      A.el('4-5', 'o-add', ADD, '+', 1100),
      A.el('5', 'o-note', [456, 370, 690, 136], '<p class="o-typed" style="--d:700ms">합계는 64만 원이야. 고쳐 줘.</p>', 200), A.button('5', SEND_NOTE, '메모 보내기', 200)
    ]
  });
  var app2 = A.html({
    cards: list('1-2', '1-2'),
    body: [
      A.text('1', [374, 50], '강릉 여행', 0, 'o-tab'), A.says('1', 226, ['세 시안을 비교했어요.', '**시안 B** 시간표가 가장 자세해요'], 150), A.ask('1', [['**시안 B**를 원본에 합쳐 줘.', '1', 800]]),
      A.dialog('2', [277, 130, 620, 350], '워크스페이스 삭제'), A.text('2', [305, 214, 564], '**시안 A, 시안 C**', 250), A.text('2', [305, 268, 564], '커밋되지 않은 변경 사항이 손실됩니다', 400, 'small'), A.button('2', DEL, '삭제', 250, 'bad')
    ]
  });
  var shots = [
    F.loud('셋 다 끝났어요. 무엇을 고를까요?', '파티장의 추천을 그대로 받지 않고, 내가 확인하는 순서를 알려 준다.',
      [['셋 다 끝났어요', 'lead'], ['뭘 **고르지?**', 'key']], { hold: 3000 }),
    F.split('먼저 눈으로 봐요.', '오르카 안에 브라우저가 있어서 만든 페이지를 바로 열어 볼 수 있다. 방마다 하나씩 열어 본다.',
      [['먼저', 'lead'], ['눈으로', 'key mid'], ['안에 있는 브라우저로|만든 페이지를 열어요', 'sub']], { cam: F.TOP }),
    F.split('그다음 숫자를 봐요. 40만과 24만을 더하면 64만이에요.', '화면에는 66만 원이라고 적혀 있다. 친구들이 찾을 때까지 잠깐 기다린다. 예쁜 화면일수록 틀린 숫자를 놓치기 쉽다.',
      [['그다음', 'lead'], ['숫자', 'key bad'], ['40만에 24만을 더하면|64만인데요?', 'sub']], { cam: F.TOP, hold: 4600 }),
    F.split('바뀐 곳만 모아 볼 수도 있어요. 초록이 새로 넣은 줄이에요.', '빨강은 지운 줄이다. 긴 문서에서 어디가 달라졌는지 찾을 때 좋다. 줄에 마우스를 올리면 더하기가 나타난다.',
      [['바뀐 곳만 모아서', 'lead'], ['초록', 'key ok'], ['새로 넣은 줄은 초록,|지운 줄은 빨강이에요', 'sub']], { cam: F.TOP, aim: ADD, wait: 1500 }),
    F.split('틀린 줄에 메모를 달아 보내요.', '어디가 틀렸는지 길게 설명하지 않아도 된다. 줄과 메모가 함께 전달된다.',
      [['틀린 줄에', 'lead'], ['메모', 'key'], ['어디인지 설명할|필요가 없어요', 'sub']], { cam: [1000, 330, 1.468], aim: SEND_NOTE, wait: 2000 }),
    F.split('보내면 그 방의 AI가 고쳐 와요.', '66만이 64만으로 바뀐다. 고친 뒤에도 한 번 더 확인한다.',
      [['보내면', 'lead'], ['고쳐 와요', 'key mid'], ['바뀐 숫자를|한 번 더 확인해요', 'sub']], { cam: F.TOP })
  ];
  var shots2 = [
    F.split('고른 하나만 원본에 합쳐요.', '파티장에게 말로 부탁한다. 합치기 전까지 원본은 그대로다. 합친 뒤 원본에서 다시 열어 확인한다.',
      [['고른 하나만', 'lead'], ['합쳐요', 'key'], ['파티장 AI에게|말하면 돼요', 'sub']], { cam: F.CHAT, aim: A.SEND, wait: 1700 }),
    F.split('남은 방은 확인하고 삭제해요. 방 안의 파일도 사라져요.', '작업방을 지우면 그 방의 폴더도 컴퓨터에서 지워진다. 필요한 그림이나 글이 있으면 먼저 옮긴다. 커밋은 3단계에서 본 저장 지점이다.',
      [['남은 방은', 'lead'], ['삭제', 'key bad'], ['방 안의 파일도|함께 사라져요', 'sub']], { cam: [587, 300, 1.4], aim: DEL }),
    F.loud('하나만 남겨요.', '셋을 다 살려 두면 다시 헷갈린다. 하나만 남기고 정리하는 것까지가 한 번의 일이다.',
      [['이제', 'lead'], ['**하나만** 남겨요', 'key']], { hold: 3000 })
  ];
  var compare = P.window({
    ch: 6, title: '셋 가운데 하나 고르기', bag: 5, use: 5, equipped: 4,
    say: ['비교창이에요. 셋을 **같은 질문**으로 견줘요.', '첫인상만 보면 **시안 A**가 눈에 띄어요.', '돈 계산을 보면 **맞는 건 하나**뿐이에요.', 'A를 고르면 친구들이 **“얼마야?”** 하고 또 물어요.', '가장 예쁜 것보다 **쓸 수 있는 것**을 골라요.'],
    note: ['고르는 기준은 맡기기 전에 정해 두면 좋다. 여기서는 친구 여덟 명이 이것만 보고 떠날 수 있는지가 기준이다.', '사진이 크고 시원하다. 여기서 바로 고르고 싶어진다.', '시안 B의 64만 원은 방금 우리가 고친 숫자다. A에는 합계가 없고 C에는 식비가 빠졌다.', '아래 평가가 어떻게 바뀌는지 짚는다. 다른 시안도 눌러 보여 준다.', '수수하지만 이것 하나로 여행을 떠날 수 있다. 부족한 사진은 고른 다음에 더 부탁하면 된다.'],
    win: [{ cur: null }, { cur: null, at: 'look' }, { cur: null, at: 'sum' }, { cur: 'a', press: 'a' }, { cur: 'b', press: 'b' }]
  }, 'compare', 'pick', { name: '비교창', term: '시안 고르기', hint: '위의 시안을 눌러 골라 보세요',
    cols: [
      { id: 'a', name: '시안 A', who: 'Claude', sprite: 'scribe', verdict: ['눈에 띄지만 **얼마인지 또** 물어봐야 해요', 'bad'], one: '사진을 크게 넣은 시안이에요', rows: [['누르면', '이 시안을 골라요']] },
      { id: 'b', name: '시안 B', who: 'Codex', sprite: 'strategist', verdict: ['수수해도 **이것만 보고 떠날 수** 있어요', 'ok'], one: '시간표가 자세한 시안이에요', rows: [['누르면', '이 시안을 골라요']] },
      { id: 'c', name: '시안 C', who: 'Antigravity', sprite: 'scout', verdict: ['지도는 좋지만 **식비가 빠졌어요**', 'bad'], one: '지도를 넣은 시안이에요', rows: [['누르면', '이 시안을 골라요']] }
    ],
    rows: [
      { id: 'look', name: '첫인상', one: '처음 봤을 때 어떤가요?', rows: [['조심할 점', '예쁘면 틀린 곳을 놓치기 쉬워요']], cells: [['사진이 커서 눈에 띄어요', 'ok'], ['글이 많아 수수해요', ''], ['지도가 시원해요', 'ok']] },
      { id: 'plan', name: '시간표', one: '몇 시에 어디로 가는지 있나요?', rows: [['왜 볼까', '여덟 명이 같은 시간에 모여야 해요']], cells: [['하루 두 줄뿐이에요', ''], ['시간마다 있어요', 'ok'], ['하루 세 줄 있어요', '']] },
      { id: 'sum', name: '돈 계산', one: '더해 보면 숫자가 맞나요?', rows: [['왜 볼까', '회비를 걷으려면 합계가 맞아야 해요']], cells: [['합계가 없어요', 'bad'], ['64만 원, 맞아요', 'ok'], ['식비가 빠졌어요', 'bad']] },
      { id: 'ready', name: '바로 쓰기', one: '이것만 보고 떠날 수 있나요?', rows: [['가장 중요해요', '맡긴 까닭이 바로 이것이에요']], cells: [['얼마인지 또 물어봐야 해요', 'bad'], ['이것만 봐도 돼요', 'ok'], ['얼마인지 또 물어봐야 해요', 'bad']] }
    ] });
  var slides = [F.slide(6, 'pick', '눈으로 보고 숫자 보기', shots, back, app, { bag: 5, use: 5 }), compare, F.slide(6, 'merge', '하나만 남기기', shots2, back2, app2, { bag: 4, use: 5, equipped: 0 })];
  P.register(6, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
