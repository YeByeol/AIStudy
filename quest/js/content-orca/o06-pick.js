/* Step 6: the report comes in. Look, check the numbers, leave a note, keep one, see the finished page. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var ADD = [404, 300, 44, 44], SEND_NOTE = [930, 430, 190, 60], DEL = [745, 392, 124, 60], NUM = [410, 356, 726, 66];
  var back = F.rooms(F.CREW, {
    at: '1-7', lit: '1-7', busy: ['', '7', ''],
    chips: [[['완료', 'ok', '1-7']], [['완료', 'ok', '1-6'], ['고치는 중', 'me', '7']], [['완료', 'ok', '1-7']]]
  });
  var back2 = F.rooms(F.CREW, { at: '1-3', lit: ['1-2', '1-3', '1-2'], plate: ['1-2', '1-3', '1-2'], empty: ['3', '0', '3'], chips: [[['완료', 'ok', '1-2']], [['고른 방', 'me', '1-3']], [['완료', 'ok', '1-2']]] });
  function line(at, y, t, cls, d) { return A.el(at, 'o-diff ' + (cls || ''), [456, y, 690, 54], t, d); }
  function list(at, done, busy) { return [{ name: '강릉 여행', who: '파티장', at: at, done: at }, { name: '시안 A', who: 'Claude', child: true, at: at, done: at }, { name: '시안 B', who: 'Codex', child: true, at: at, done: done, busy: busy }, { name: '시안 C', who: 'Antigravity', child: true, at: at, done: at }]; }
  // The page of room B. The same page comes back at the end with the right sum.
  function page(at, sum) {
    return A.el(at, 'o-page', [398, 116, 752, 500], '<h4>강릉 1박 2일</h4><p>4월 10일 토요일, 여덟 명</p>', 200) +
      A.el(at, 'o-page-row', [410, 290, 726, 58], '숙소 40만 원, 식비 24만 원', 300) + A.el(at, 'o-page-row strong', NUM, sum, 400) + A.el(at, 'o-page-row', [410, 430, 726, 58], '12시 점심, 2시 바다, 6시 저녁', 500);
  }
  var app = A.html({
    cards: list('1-7', '1-6', '7'),
    body: [
      A.text('1', [374, 50], '강릉 여행', 0, 'o-tab'), A.says('1', 122, ['세 시안이 모두 끝났어요.', '**시안 A** 사진이 커서 눈에 띄어요', '**시안 B** 시간표가 가장 자세해요', '**시안 C** 지도가 함께 있어요']), A.idle('1'),
      A.text('3-4', [374, 50], '시안 B: 브라우저', 0, 'o-tab'), page('3-4', '합계 66만 원'),
      A.el('4', 'o-light bad', [405, 351, 736, 76], '', 0),
      A.text('5-7', [374, 50], '시안 B: 변경 사항', 0, 'o-tab'),
      line('5-7', 126, '숙소 40만 원, 식비 24만 원', 'same'), line('5-7', 184, '첫째 날: 점심, 바다, 저녁', 'del', 250), line('5-7', 242, '12시 점심, 2시 바다, 6시 저녁', 'add', 450), line('5-6', 300, '합계 66만 원', 'add', 650), line('7', 300, '합계 64만 원', 'add', 1300),
      A.el('5-6', 'o-add', ADD, '+', 1100),
      A.el('6', 'o-note', [456, 370, 690, 136], '<p class="o-typed" style="--d:700ms">합계는 64만 원이야. 고쳐 줘.</p>', 200), A.button('6', SEND_NOTE, '메모 보내기', 200)
    ]
  });
  var app2 = A.html({
    cards: list('1-3', '1-3').map(function (c, i) { return i % 2 ? Object.assign(c, { at: '1-2', done: '1-2' }) : c; }),
    body: [
      A.text('1', [374, 50], '강릉 여행', 0, 'o-tab'), A.says('1', 226, ['세 시안을 비교했어요.', '**시안 B** 시간표가 가장 자세해요'], 150), A.ask('1', [['**시안 B**를 원본에 합쳐 줘.', '1', 800]]),
      A.dialog('2', [277, 130, 620, 350], '워크스페이스 삭제'), A.text('2', [305, 214, 564], '**시안 A, 시안 C**', 250), A.text('2', [305, 268, 564], '커밋되지 않은 변경 사항이 손실됩니다', 400, 'small'), A.button('2', DEL, '삭제', 250, 'bad'),
      A.text('3', [374, 50], '강릉 여행: 브라우저', 0, 'o-tab'), page('3', '합계 64만 원')
    ]
  });
  var shots = [
    F.split('다 끝나면 파티장이 결과를 모아서 알려 줘요.', '기다리는 방에 답하고, 셋이 모두 끝난 뒤다. 화면의 평가는 보기로 적은 것이다. 실제로는 내가 부탁한 기준에 맞춰 알려 준다.',
      [['다 끝나면 파티장이', 'lead'], ['모아서', 'key mid', 'part'], ['**알려 줘요**', 'key mid']], { cam: F.TOP }),
    F.loud('추천은 AI가 해도 고르는 건 나예요.', '파티장의 추천을 그대로 받지 않고, 내가 확인하는 순서를 알려 준다. 방마다 따로 일했으니 원본 폴더는 아직 그대로다.',
      [['추천은 AI가 해도', 'lead'], ['고르는 건 **나**', 'key']], { hold: 3400 }),
    F.split('먼저 눈으로 봐요. 시안 B부터 열어 볼게요.', '오르카 안에 브라우저가 있어서 만든 페이지를 바로 열어 볼 수 있다. 방마다 하나씩 열어 본다.',
      [['먼저 시안 B를', 'lead'], ['눈으로', 'key mid'], ['안에 있는 브라우저로|만든 페이지를 열어요', 'sub']], { cam: F.TOP }),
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
    F.split('남은 방은 확인하고 삭제해요. 방 안의 파일도 사라져요.', '화면에 적힌 워크스페이스가 우리가 말한 작업방이다. 지우면 그 방의 폴더도 컴퓨터에서 지워진다. 필요한 그림이나 글이 있으면 먼저 옮긴다. 커밋은 3단계에서 본 저장 지점이다.',
      [['남은 방은', 'lead'], ['삭제', 'key bad'], ['방 안의 파일도|함께 사라져요', 'sub']], { cam: [587, 300, 1.4], aim: DEL }),
    F.split('하나만 남았어요. 안내 페이지 완성이에요!', '원본 폴더에서 다시 열어 본 모습이다. 숫자도 64만 원으로 맞다. 시안 B의 방도 합친 뒤에는 지워도 된다. 하나만 남기고 정리하는 것까지가 한 번의 일이다.',
      [['하나만 남기니', 'lead'], ['완성', 'key ok'], ['여덟 명에게 보낼|안내 페이지예요', 'sub']], { cam: F.TOP })
  ];
  var compare = P.window({
    ch: 6, title: '셋 가운데 하나 고르기', bag: 5, use: 5, equipped: 4,
    say: ['비교창이에요. 셋을 **같은 질문**으로 견줘요.', '첫인상만 보면 **시안 A**가 눈에 띄어요.', '시간표를 보면 **시안 B**만 몇 시인지 나와 있어요.', 'A를 고르면 친구들이 **“몇 시에 만나?”** 하고 또 물어요.', '가장 예쁜 것보다 **쓸 수 있는 것**을 골라요.'],
    note: ['고르는 기준은 맡기기 전에 정해 두면 좋다. 여기서는 친구 여덟 명이 이것만 보고 떠날 수 있는지가 기준이다.', '사진이 크고 시원하다. 여기서 바로 고르고 싶어진다.', '돈 계산 줄은 이유가 되지 않는다. B의 64만 원도 방금 우리가 고친 숫자이고, A와 C의 빠진 숫자도 메모 한 줄이면 고친다. 메모로 고치기 어려운 것부터 견준다.', '아래 평가가 어떻게 바뀌는지 짚는다. 다른 시안도 눌러 보여 준다.', '수수하지만 이것 하나로 여행을 떠날 수 있다. 부족한 사진은 고른 다음에 더 부탁하면 된다.'],
    win: [{ cur: null }, { cur: null, at: 'look' }, { cur: null, at: 'plan' }, { cur: 'a', press: 'a' }, { cur: 'b', press: 'b' }]
  }, 'compare', 'pick', { name: '비교창', term: '시안 고르기', hint: '위의 시안을 눌러 골라 보세요',
    cols: [
      { id: 'a', name: '시안 A', who: 'Claude', sprite: 'scribe', verdict: ['눈에 띄지만 **몇 시인지 또** 물어봐야 해요', 'bad'], one: '사진을 크게 넣은 시안이에요', rows: [['누르면', '이 시안을 골라요']] },
      { id: 'b', name: '시안 B', who: 'Codex', sprite: 'strategist', verdict: ['수수해도 **이것만 보고 떠날 수** 있어요', 'ok'], one: '시간표가 자세한 시안이에요', rows: [['누르면', '이 시안을 골라요']] },
      { id: 'c', name: '시안 C', who: 'Antigravity', sprite: 'scout', verdict: ['지도는 좋지만 **몇 시인지** 나와 있지 않아요', 'bad'], one: '지도를 넣은 시안이에요', rows: [['누르면', '이 시안을 골라요']] }
    ],
    rows: [
      { id: 'look', name: '첫인상', one: '처음 봤을 때 어떤가요?', rows: [['조심할 점', '예쁘면 틀린 곳을 놓치기 쉬워요']], cells: [['사진이 커서 눈에 띄어요', 'ok'], ['글이 많아 수수해요', ''], ['지도가 시원해요', 'ok']] },
      { id: 'plan', name: '시간표', one: '몇 시에 어디로 가는지 있나요?', rows: [['왜 볼까', '여덟 명이 같은 시간에 모여야 해요']], cells: [['하루 두 줄뿐이에요', 'bad'], ['시간마다 있어요', 'ok'], ['순서만 있어요', 'bad']] },
      { id: 'sum', name: '돈 계산', one: '더해 보면 숫자가 맞나요?', rows: [['왜 볼까', '회비를 걷으려면 합계가 맞아야 해요'], ['틀렸다면', '메모 한 줄이면 고쳐요']], cells: [['합계가 없어요', ''], ['64만 원, 방금 고쳤어요', 'ok'], ['식비가 빠졌어요', '']] },
      { id: 'ready', name: '바로 쓰기', one: '이것만 보고 떠날 수 있나요?', rows: [['가장 중요해요', '맡긴 까닭이 바로 이것이에요']], cells: [['몇 시인지 또 물어봐야 해요', 'bad'], ['이것만 봐도 돼요', 'ok'], ['몇 시인지 또 물어봐야 해요', 'bad']] }
    ] });
  var slides = [F.slide(6, 'pick', '눈으로 보고 숫자 보기', shots, back, app, { bag: 5, use: 5 }), compare, F.slide(6, 'merge', '하나만 남기기', shots2, back2, app2, { bag: 4, use: 5, equipped: 0 })];
  P.register(6, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
