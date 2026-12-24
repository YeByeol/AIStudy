/* Step 5: read the signs, answer the one that waits, steer or stop. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var ROOM_B = [38, 418, 322, 66], SIDE = [0, 440, 1.62], STOP = A.SEND;
  var back = F.crowd('1', ['scribe', 'strategist', 'scout']) + F.rooms(F.CREW, {
    at: '2-9', lit: '2-9', busy: ['2-7 9', '6-9', '2-5'],
    chips: [[['작업 중', 'me', '2-7'], ['중지', 'bad', '8'], ['작업 중', 'me', '9']], [['질문', 'bad', '2-5'], ['작업 중', 'me', '6-9']], [['작업 중', 'me', '2-5'], ['완료', 'ok', '6-9']]]
  });
  var app = A.html({
    cards: [{ name: '강릉 여행', who: '파티장', at: '2-9', busy: '2-9' }, { name: '시안 A', who: 'Claude', child: true, at: '2-9', busy: '2-7 9', wait: '0' }, { name: '시안 B', who: 'Codex', child: true, at: '2-9', wait: '2-5', busy: '6-9' }, { name: '시안 C', who: 'Antigravity', child: true, at: '2-9', busy: '2-5', done: '6-9' }],
    body: [
      A.text('2-4 6 9', [374, 50], '강릉 여행', 0, 'o-tab'), A.mine('2-4 6 9', 122, ['다 끝나면 비교해서 **보고해 줘.**']), A.busy('2-4 6 9', 262), A.idle('2-4 6 9'),
      A.el('3', 'o-light', [33, 337, 332, 76], '', 0),
      A.text('5', [374, 50], '시안 B', 0, 'o-tab'), A.says('5', 222, ['시간표에 점심시간을 넣을까요?', '**하나** 12시로 넣기', '**둘** 비워 두기'], 250), A.ask('5', [['12시로 넣어 줘.', '5', 1300]]),
      A.el('6', 'o-light', [33, 489, 332, 76], '', 0),
      A.text('7-8', [374, 50], '시안 A', 0, 'o-tab'), A.mine('7-8', 122, ['바다 사진을 크게 넣어 줘.']), A.busy('7', 224), A.ask('7', [['글자도 조금 키워 줘.', '7', 900]]),
      A.says('8', 230, ['겨울 산 사진을 넣고 있어요.'], 200), A.idle('8'), A.el('8', 'o-send stop', STOP, '<i></i>', 0),
      A.dialog('9', [237, 120, 700, 330], '검색'), A.row('9', [265, 200, 644, 64], '시안', 'field', 300), A.row('9', [265, 284, 644, 60], '**시안 A** Claude', 'picked', 600), A.row('9', [265, 352, 644, 60], '**시안 B** Codex', '', 700)
    ]
  });
  var shots = [
    F.loud('맡겼다고 끝이 아니에요. 지켜봐요.', '계속 들여다볼 필요는 없다. 신호 세 가지만 알면 필요한 때만 보면 된다.',
      [['맡겼으니', 'lead'], ['끝났을까?', 'key cross', 'slam', 300], ['**지켜봐요**', 'key', 'slam', 1600]]),
    F.split('방 옆의 작은 표시가 신호예요.', '왼쪽 목록에서 방 이름 앞에 붙는 표시를 가리킨다. 모양이 세 가지다.',
      [['방 옆의 작은 표시', 'lead'], ['신호', 'key'], ['세 가지만|알아보면 돼요', 'sub']], { cam: SIDE }),
    F.split('돌고 있으면 일하는 중이에요. 기다려요.', '굳이 말을 걸지 않아도 된다. 그동안 다른 일을 해도 좋다.',
      [['돌고 있으면', 'lead'], ['기다려요', 'key mid'], ['AI가 일하는|중이에요', 'sub']], { cam: SIDE }),
    F.split('물음표가 뜨면 나를 기다리는 거예요. 답해 줘요.', '대답하지 않으면 그 방은 계속 멈춰 있다. 셋 가운데 가장 먼저 볼 신호다. 방을 누르면 질문이 보인다.',
      [['물음표가 뜨면', 'lead'], ['답해 줘요', 'key mid'], ['멈춰서 나를|기다리고 있어요', 'sub']], { cam: SIDE, aim: ROOM_B }),
    F.split('방을 눌러 질문에 대답해요.', '파티장이 대신 정할 수 있는 일은 파티장이 답한다. 내 취향이나 돈이 걸린 일은 나에게 묻는다.',
      [['방을 눌러서', 'lead'], ['대답', 'key'], ['짧게 말해도|괜찮아요', 'sub']], { cam: F.CHAT, camWait: 250, aim: A.SEND, wait: 2100 }),
    F.split('동그라미가 채워지면 완료예요. 이제 열어 봐요.', '시안 C가 가장 먼저 끝났다. 끝난 방은 결과를 확인할 때까지 그대로 남아 있다.',
      [['동그라미가 채워지면', 'lead'], ['완료', 'key'], ['이제 열어서|확인해요', 'sub']], { cam: SIDE }),
    F.split('일하는 중에도 말을 걸 수 있어요.', '엔터를 누르면 차례를 기다렸다가 읽는다. 지금 바로 끼어들려면 컨트롤과 엔터를 함께 누른다. 맥은 커맨드와 엔터다.',
      [['일하는 중에도', 'lead'], ['말을 걸어요', 'key sm'], ['하던 일을 마치고|이어서 읽어요', 'sub']], { cam: F.CHAT }),
    F.split('엉뚱한 길로 가면 중지를 눌러요.', '바다 사진을 부탁했는데 산 사진을 넣고 있다. 기다리면 사용량만 쓴다. 멈추고 다시 설명한다.',
      [['엉뚱한 길로 가면', 'lead'], ['중지', 'key bad'], ['멈추고|다시 설명해요', 'sub']], { cam: F.CHAT, aim: STOP, wait: 1500 }),
    F.split('방이 많아지면 이름으로 찾아가요.', '맥에서는 커맨드와 K다. 왼쪽 위 검색을 눌러도 된다.',
      [['방이 많아지면', 'lead'], ['Ctrl K', 'key mid'], ['이름으로 방을|바로 찾아가요', 'sub']], { cam: [587, 285, 1.45] })
  ];
  function rooms(a, b, c) { return { a: a, b: b, c: c }; }
  var SEA = ['바다 사진을 크게 넣어 줘.', 1], LUNCH = ['시간표에 점심시간을 넣을까요?'], NOON = ['12시로 넣어 줘.', 1], MAP = ['지도가 있는 안내 페이지를 만들었어요.'];
  var board = P.window({
    ch: 5, title: '어느 방부터 볼까?', bag: 4, use: 5, equipped: 3,
    say: ['상황판이에요. 셋 가운데 **어느 방부터** 볼까요?', '**질문**이 뜬 방부터예요. 멈춰서 내 답을 기다려요.', '방을 누르면 무엇을 묻는지 보여요.', '짧게 답하면 **바로 다시** 일해요.', '**완료**된 방은 열어서 결과를 확인해요.', '엉뚱한 길로 가면 **중지**를 눌러요.', '무엇이 다른지 다시 말하면 **고쳐서** 이어 해요.'],
    note: ['친구들에게 먼저 물어본다. 왼쪽 목록은 실제 앱의 방 목록을 크게 그린 것이다.', '대답하지 않으면 그 방은 계속 멈춰 있다. 셋 가운데 가장 먼저 볼 신호다.', '파티장이 정할 수 있는 일은 파티장이 답한다. 내 취향이나 돈이 걸린 일은 나에게 묻는다.', '답하는 순간 표시가 작업 중으로 바뀐다. 직접 버튼을 눌러 보여 줘도 된다.', '끝난 방은 내가 확인할 때까지 그대로 남아 있다. 급하지 않다.', '바다 사진을 부탁했는데 산 사진을 넣고 있다. 기다리면 사용량만 쓴다.', '한 문장이면 된다. 그다음에는 다른 일을 하다가 신호가 바뀔 때만 보면 된다.'],
    win: [{ rooms: rooms('busy', 'ask', 'done'), open: null }, { rooms: rooms('busy', 'ask', 'done'), open: null, at: 'b' }, { rooms: rooms('busy', 'ask', 'done'), open: 'b', press: 'b' }, { rooms: rooms('busy', 'busy', 'done'), open: 'b', press: 'act' }, { rooms: rooms('busy', 'busy', 'done'), open: 'c', press: 'c' }, { rooms: rooms('stop', 'busy', 'seen'), open: 'a', press: 'stop' }, { rooms: rooms('fix', 'busy', 'seen'), open: 'a', press: 'act' }]
  }, 'board', 'watch', { name: '상황판', term: '방의 신호',
    rooms: [
      { id: 'a', name: '시안 A', who: 'Claude', lines: { busy: [SEA, ['겨울 산 사진을 넣고 있어요.']], stop: [SEA, ['겨울 산 사진을 넣고 있어요.'], ['여기서 멈췄어요. 무엇을 바꿀까요?']], fix: [['산 말고 **바다** 사진이야.', 1], ['바다 사진으로 바꾸고 있어요.']], done: [['바다 사진을 크게 넣었어요.']], seen: [['바다 사진을 크게 넣었어요.'], ['확인했어.', 1]] } },
      { id: 'b', name: '시안 B', who: 'Codex', lines: { ask: [LUNCH, ['**하나** 12시로 넣기'], ['**둘** 비워 두기']], busy: [LUNCH, NOON, ['점심을 넣고 있어요.']], stop: [NOON, ['여기서 멈췄어요. 무엇을 바꿀까요?']], fix: [['점심은 **한 시**로 해 줘.', 1], ['한 시로 바꾸고 있어요.']], done: [['시간표를 다 만들었어요.']], seen: [['시간표를 다 만들었어요.'], ['확인했어.', 1]] } },
      { id: 'c', name: '시안 C', who: 'Antigravity', lines: { done: [MAP], seen: [MAP, ['확인했어.', 1]] } }
    ],
    signs: {
      busy: { label: '작업 중', act: '기다리기', one: 'AI가 일하는 중이에요', rows: [['할 일', '기다려요. 다른 일을 해도 돼요']] },
      ask: { label: '질문', act: '답하기', one: '멈춰서 내 답을 기다려요', rows: [['할 일', '가장 먼저 열어서 답해요']] },
      done: { label: '완료', act: '확인하기', one: '맡긴 일이 끝났어요', rows: [['할 일', '열어서 결과를 확인해요']] },
      seen: { label: '확인함', one: '내가 결과를 본 방이에요', rows: [['다음', '6단계에서 셋을 비교해요']] },
      stop: { label: '중지', act: '다시 설명하기', one: '내가 멈춘 방이에요', rows: [['할 일', '무엇이 다른지 한 문장으로 말해요']] }
    } });
  var slides = [F.slide(5, 'watch', '맡기고 지켜보기', shots, back, app, { bag: 4, use: 6 }), board];
  P.register(5, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
