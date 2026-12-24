/* Step 4: say it once, and the lead AI opens a room for each worker. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var OPEN = '2-5', COUNT = [600, 1000, 1400];   // the three rooms open on one steady count

  var back = F.crowd('1', ['scribe', 'strategist', 'scout']) +
    '<div class="clash">' + F.CREW.map(function (c, i) { return '<b data-at="2-3" data-n="' + i + '" style="--d:' + i * 150 + 'ms">' + c.name + '</b>'; }).join('') + '</div>' +
    F.rooms(F.CREW, { at: '3-4', lit: '3', plate: '3', empty: '4', d: COUNT });
  var back2 = F.rooms(F.CREW, { at: '1-5', lit: OPEN, plate: OPEN, empty: '1', d: COUNT, busy: '2-3', chips: F.CREW.map(function () { return [['완료', 'ok', '4-5']]; }) });

  var LINES = ['/orchestration 여행 안내 시안 셋으로 **나눠 줘.**', '작업방은 하나씩 **따로** 만들어 줘.', '**Claude, Codex, Antigravity**가 맡아 줘.', '다 끝나면 비교해서 **보고해 줘.**'];
  var app = A.html({
    tab: '강릉 여행',
    cards: [{ name: '강릉 여행', who: '파티장', at: '1-5', busy: '2-3', done: '1 4-5' }].concat(F.CREW.map(function (c, i) {
      return { name: c.name, who: c.who, d: COUNT[i], at: OPEN, busy: '2-3', done: '4-5', child: true };
    })),
    body: [
      A.ask('1', LINES.map(function (t, i) { return [t, '1', 700 + i * 650]; })),
      A.mine('2-3', 122, LINES), A.busy('2-3', 356), A.idle(OPEN),
      A.says('4', 122, ['세 시안이 모두 끝났어요.', '**시안 A** 사진이 커서 눈에 띄어요', '**시안 B** 시간표가 가장 자세해요', '**시안 C** 지도가 함께 있어요'])
    ]
  });

  var shots = [
    F.loud('강릉 여행 안내 페이지를 AI 셋에게 한꺼번에 맡기면 어떨까요?', '한 명에게 세 번 시키는 대신 셋에게 동시에 맡기고 고르고 싶은 상황이다. 어떤 일이 생길지 먼저 묻는다.',
      [['강릉 여행 안내 페이지를', 'lead'], ['AI 셋에게', 'key'], ['**한꺼번에?**', 'key']]),
    F.loud('같은 폴더에서 일하면 서로 덮어써요.', '글자 세 개가 한자리에 겹쳐 읽을 수 없게 된다. 셋이 같은 파일을 고치면 실제로 이런 일이 생긴다.',
      [['같은 폴더에서 일하면', 'lead'], ['덮어써요', 'key under bad', 'crash', 900]]),
    F.loud('그래서 방을 나눠요.', '겹쳤던 글자가 풀려 각자 방으로 들어간다. 오르카에서는 이 방을 워크트리라고 부른다. 방마다 폴더가 따로 있다.',
      [['그래서', 'lead'], ['방을 **나눠요**', 'key', 'part', 200]], { hold: 3400 }),
    F.loud('방을 하나씩 만들 필요는 없어요. 한 번만 말해요.', '1부 9단계에서 본, 일을 나누는 AI다. 여기서는 파티장이라고 부른다. 이 AI 하나에게 말하면 방 만들기와 일 나누기를 대신한다. 1부에서 배운 오케스트레이션이 바로 이것이다.',
      [['그럼 방 세 개를', 'lead'], ['하나씩 만들까?', 'key cross', 'slam', 300], ['**한 번만** 말해요', 'key', 'slam', 1600]])
  ];
  var shots2 = [
    F.split('고른 말 네 개를 한 번에 적어 보내요.', '방금 고른 네 문장이다. 명령어 대신 오르카 워커에게 나눠 맡겨 달라고 말해도 된다. 빛나는 보내기 버튼을 눌러도 다음으로 넘어간다.',
      [['파티장 AI에게', 'lead'], ['한 번에', 'key mid'], ['네 문장을 적고|보내기만 하면 돼요', 'sub']], { cam: F.CHAT, aim: A.SEND, wait: 3300, hold: 6200 }),
    F.split('방 셋이 저절로 생기고 AI가 하나씩 들어가요.', '왼쪽 목록에서 파티장의 방 아래로 시안 셋이 들어온다. 그때마다 아래 본부에도 불이 켜진다. 두 화면이 같은 일을 보여 준다.',
      [['방 셋이', 'key mid', 'slam', 600], ['**저절로**', 'key mid', 'slam', 1900]], { cam: F.ALL, camWait: 150 }),
    F.loud('파티장이 챙기는 동안 셋이 동시에 일해요.', '셋은 서로 기다리지 않는다. 일하다 막히면 파티장에게 묻고, 파티장이 정하기 어려운 일은 나에게 물어본다.',
      [['파티장이 챙기는 동안', 'lead'], ['셋이 **동시에**', 'key']], { hold: 3400 }),
    F.split('다 끝나면 파티장이 결과를 모아서 알려 줘요.', '화면의 평가는 보기로 적은 것이다. 실제로는 내가 부탁한 기준에 맞춰 알려 준다.',
      [['다 끝나면 파티장이', 'lead'], ['모아서', 'key mid', 'part'], ['**알려 줘요**', 'key mid']], { cam: F.TOP }),
    F.loud('추천은 AI가 해도 고르는 건 나예요.', '방마다 따로 일했으니 원본 폴더는 그대로다. 비교하고 하나를 원본에 합치는 일은 6단계에서 다룬다.',
      [['추천은 AI가 해도', 'lead'], ['고르는 건 **나**', 'key']], { hold: 3400 })
  ];
  var ALL = ['split', 'apart', 'who', 'report'], CREW = [0, 1, 2];
  var party = P.window({
    ch: 4, title: '맡길 말 고르기', bag: 3, use: [8, 5, 5, 5, 5, 5],
    say: ['파티창이에요. 파티장 AI에게 맡길 말을 **네 개** 골라요.', '**나눠**만 말하면 셋이 한방에 모여 덮어쓸 수 있어요.', '**따로**를 넣으면 방마다 폴더가 하나씩 생겨요.', '**누가** 맡을지 적으면 서로 다른 AI가 들어가요.', '**보고**까지 적으면 다 끝난 뒤 비교해서 알려 줘요.', '셋이 일하면 사용량도 셋이 써요. **처음에는 둘**도 좋아요.'],
    note: ['1부 9단계에서 본, 일을 나누는 AI다. 여기서는 파티장이라고 부른다. 1부에서 배운 오케스트레이션이 바로 이것이다. 공식 문서에는 아직 실험 기능이라고 적혀 있다.', '늘 그런 것은 아니다. 오르카는 부탁을 받거나 일이 부딪힐 때만 새 방을 만든다. 그래서 다음 한마디가 가장 중요하다.', '방마다 폴더가 따로 있으니 셋이 같은 파일을 고쳐도 부딪히지 않는다.', '이름을 말하지 않으면 파티장과 같은 AI가 맡는다. 설치하고 로그인한 AI만 부를 수 있다. 오른쪽 방을 누르면 맡을 AI가 바뀐다.', '네 문장이 다 켜졌다. 하나씩 눌러 끄면 무엇이 달라지는지 보여 줄 수 있다.', '오른쪽 아래 금색 구슬이 사용 한도다. 나눠 맡기는 순간 빨리 줄어드는 것을 짚는다.'],
    win: [{ on: [], crew: CREW }, { on: ALL.slice(0, 1), crew: CREW, press: 'split' }, { on: ALL.slice(0, 2), crew: CREW, press: 'apart' }, { on: ALL.slice(0, 3), crew: CREW, press: 'who' }, { on: ALL, crew: CREW, press: 'report' }, { on: ALL, crew: CREW, at: 'room2' }]
  }, 'party', 'party', { name: '파티창', term: '오케스트레이션',
    phrases: [
      { id: 'split', name: '나눠', text: '/orchestration 시안 셋으로 나눠 줘', one: '일을 몇 개로 나눌지 말해요', rows: [['빼면', '파티장 혼자 다 해요'], ['필요한 것', '2단계의 오케스트레이션 스킬']] },
      { id: 'apart', name: '따로', text: '작업방은 하나씩 따로 만들어 줘', one: '방마다 폴더가 따로 생겨요', rows: [['빼면', '한방에서 같이 일할 수도 있어요']] },
      { id: 'who', name: '누가', text: 'Claude, Codex, Antigravity가 맡아 줘', one: '맡을 AI를 정해요', rows: [['빼면', '파티장과 같은 AI가 맡아요']] },
      { id: 'report', name: '보고', text: '다 끝나면 비교해서 보고해 줘', one: '셋을 견준 결과를 받아요', rows: [['빼면', '비교는 내가 해야 할 수도 있어요']] }
    ],
    rooms: F.CREW.map(function (c) { return c.name; }), crew: F.CREW.map(function (c) { return { who: c.who, sprite: c.sprite }; }),
    says: { none: ['왼쪽에서 맡길 말을 골라 보세요', ''], solo: ['나눠 달라는 말이 없어서 **파티장 혼자** 해요', ''], mess: ['한 폴더에 셋이 모이면 **서로 덮어써요**', 'bad'], same: ['방은 셋인데 **모두 같은 AI**예요', ''], quiet: ['서로 다른 AI 셋. **비교해 달라는 말**이 빠졌어요', ''], all: ['한 번 말하고 **비교까지** 받아요', 'ok'] }
  });
  var slides = [F.slide(4, 'crew', '왜 방을 나눌까?', shots, back, '', { bag: 3 }), party, F.slide(4, 'send', '한 번에 맡기기', shots2, back2, app, { bag: 3, use: [5, 5, 4, 3, 3], equipped: 1 })];
  P.register(4, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
