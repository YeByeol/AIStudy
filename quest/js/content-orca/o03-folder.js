/* Step 3: connect a folder, and why rooms need a save point. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var R = root.QuestRender || require('../render.js');

  var BOX = [277, 80, 620, 440], BROWSE = [305, 180, 564, 70], TRIP = [305, 180, 564, 62], CHOOSE = [709, 436, 160, 60], GIT = [305, 230, 270, 74];
  function slots(at, first, rest) { return F.slots(at, [['folder', '강릉 여행', '일할 폴더', first, 'ok'], ['flag', '저장 지점', 'Git으로 기록', rest], ['guild-hall', '작업방', '나눌 수 있어요', rest]]); }
  var back = F.crowd('1', ['scribe', 'folder']) +
    slots('2-5', '5', '0') + F.aside('6', 'flag', '저장 지점');
  var back2 = slots('2', '2', '2') + '<div class="f-fork" data-at="1">' + R.sprite('flag', 8) + '<svg viewBox="0 0 900 380" width="900" height="380" aria-hidden="true"><path pathLength="1" d="M0 190H260V60H880M260 190H880M260 190V320H880" fill="none" stroke="#F2B640" stroke-width="12"/></svg>' +
    F.CREW.map(function (c, i) { return '<b style="--d:' + (700 + i * 180) + 'ms">' + c.name + '</b>'; }).join('') + '</div>' + F.aside('3', 'folder', '복사본');
  var app = A.html({
    tab: '강릉 여행', tabAt: '5',
    cards: [{ name: '강릉 여행', who: '원본', at: '5', d: 300, done: '5', main: true }],
    body: [
      A.dialog('3', BOX, '프로젝트 추가'), A.row('3', BROWSE, '**폴더 찾아보기**', '', 200), A.row('3', [305, 266, 564, 70], 'URL에서 복제', 'dim', 200), A.row('3', [305, 352, 564, 70], '새 프로젝트 만들기', 'dim', 200),
      A.dialog('4', BOX, '폴더 선택'), A.row('4', TRIP, '**강릉 여행**', 'picked', 200), A.row('4', [305, 250, 564, 62], '가족 사진', 'dim', 200), A.row('4', [305, 320, 564, 62], '회사 문서', 'dim', 200), A.button('4', CHOOSE, '폴더 선택', 200),
      A.idle('5')
    ]
  });
  var app2 = A.html({
    tab: '강릉 여행', cards: [{ name: '강릉 여행', who: '원본', at: '2', done: '2', main: true }],
    body: [
      A.dialog('2', BOX, '새 프로젝트 만들기'), A.text('2', [305, 176], '프로젝트 유형', 200, 'dim'), A.row('2', GIT, '**Git 저장소**', 'picked', 200), A.row('2', [599, 230, 270, 74], '폴더', 'dim', 200), A.text('2', [305, 340, 564], '저장 지점을 남기며 일해요', 700)
    ]
  });
  var shots = [
    F.loud('AI에게도 일할 곳이 필요해요.', 'AI가 파일을 읽고 쓰려면 폴더가 있어야 한다. 오르카에서는 이 폴더를 프로젝트라고 부른다.',
      [['AI에게도', 'lead'], ['**일할 곳**이', 'key'], ['필요해요', 'key']]),
    F.split('프로젝트 글자 옆 더하기를 눌러요.', '왼쪽 목록의 프로젝트라는 제목 옆에 있다. 빛나는 버튼을 눌러도 다음으로 넘어간다.',
      [['프로젝트 글자 옆', 'lead'], ['+', 'plus'], ['일할 폴더를|추가하는 버튼이에요', 'sub']], { cam: [0, 260, 1.62], aim: A.PLUS }),
    F.split('내 컴퓨터에 있는 폴더를 찾아요.', 'URL에서 복제는 인터넷에 있는 프로젝트를 받아 올 때 쓴다. 지금은 몰라도 된다.',
      [['내 컴퓨터에 있는', 'lead'], ['폴더', 'key'], ['맨 위 버튼으로|찾아봐요', 'sub']], { cam: [587, 300, 1.4], aim: BROWSE }),
    F.split('여행 자료가 든 폴더 하나만 골라요.', '바탕화면이나 문서 폴더 전체를 고르지 않는다. AI가 볼 수 있는 범위를 내가 정하는 순간이다.',
      [['여행 자료가 든', 'lead'], ['하나만', 'key'], ['컴퓨터 전체를|맡기지 않아요', 'sub']], { cam: [587, 300, 1.4], aim: CHOOSE }),
    F.split('왼쪽 목록에 이름이 생기면 연결된 거예요.', '아래 첫 칸에도 불이 켜진다. 이제 이 폴더에서 일을 시킬 수 있다.',
      [['왼쪽에 이름이 생기면', 'lead'], ['연결', 'key'], ['이제 이 폴더에서|일을 시켜요', 'sub']], { cam: F.ALL }),
    F.loud('방을 나누려면 저장 지점이 필요해요. Git이 그걸 기록해 줘요.', 'Git은 깃이라고 읽는다. 폴더의 저장 지점을 기록하는 도구다. 게임에서 보스를 만나기 전에 저장하는 것과 같다. 잘못돼도 저장한 곳으로 돌아간다.',
      [['게임에서 저장하듯', 'lead'], ['**저장 지점**', 'key'], ['Git이 기록해요. 깃이라고 읽어요', 'sub']])
  ];
  var shots2 = [
    F.loud('저장 지점에서 방이 갈라져 나와요.', '방 셋이 같은 곳에서 출발한다. 그래서 서로 부딪히지 않고, 나중에 비교할 수도 있다.',
      [['같은 곳에서 출발해', 'lead'], ['**갈라져요**', 'key', 'part']], { hold: 3600 }),
    F.split('새로 만들 때는 Git 저장소를 골라요.', '이미 있는 폴더가 Git 저장소가 아니어도 추가는 된다. 다만 방을 나눌 수 없다. AI에게 이 폴더를 Git 저장소로 바꿔 달라고 부탁하면 된다. 컴퓨터에 Git이 설치되어 있어야 한다.',
      [['새로 만들 때는', 'lead'], ['Git', 'key'], ['일반 폴더도 되지만|방은 못 나눠요', 'sub']], { cam: [587, 280, 1.4], aim: GIT }),
    F.loud('처음에는 복사본으로 연습해요.', '중요한 폴더는 복사해서 복사본을 연결한다. 개인정보나 비밀번호가 든 파일은 빼 둔다.',
      [['처음에는', 'lead'], ['**복사본**으로', 'key'], ['연습해요', 'key']])
  ];
  var DAY = '4월 10일 토요일, 여덟 명', ONE = '첫째 날: 점심, 바다, 저녁', TWO = '둘째 날: 시장, 카페, 출발', COST = '숙소 40만 원, 식비 24만 원';
  var save = P.window({
    ch: 3, title: '저장 지점으로 돌아가기', bag: 2, equipped: 0,
    say: ['AI가 고치다가 **일정을 지워 버렸어요**. 어떡하죠?', '괜찮아요. 왼쪽에 **저장 지점**이 남아 있어요.', '저장 3을 누르면 **그때로 돌아가요**. 일정도 돌아왔어요.', '더 앞으로 갈 수도 있어요. **저장한 때마다** 하나씩 남아요.', '저장은 저절로 되지 않아요. **“여기까지 저장해 줘”**라고 말해요.'],
    note: ['화면은 저장 지점이 하는 일을 쉽게 그린 것이다. 오른쪽 종이가 폴더 안의 안내 페이지다.', '마우스를 올리면 그때 무엇을 저장했는지 나온다. 게임의 저장 칸을 떠올리게 한다.', '실제로는 AI에게 “저장 3으로 돌려 줘”라고 말하면 된다. 직접 명령어를 쓰지 않아도 된다.', '누르는 저장 지점마다 종이가 그때 모습으로 바뀐다. 원하는 곳을 눌러 보여 준다.', 'Git에서는 이렇게 저장하는 일을 커밋이라고 부른다. 6단계의 삭제 창에 이 낱말이 다시 나온다.'],
    win: [{ cur: 'now', at: 'now' }, { cur: 'now', at: 's3' }, { cur: 's3', press: 's3' }, { cur: 's1', press: 's1' }, { cur: 's3', press: 's3' }]
  }, 'save', 'save', { name: '저장 지점', term: 'Git', title: '강릉 1박 2일 안내', saves: [
    { id: 's1', name: '저장 1', msg: '날짜와 사람', lines: [[DAY, 'new']], one: '날짜와 사람만 적었을 때예요', rows: [['누르면', '종이가 이때 모습으로 바뀌어요']] },
    { id: 's2', name: '저장 2', msg: '일정을 넣음', lines: [[DAY, ''], [ONE, 'new'], [TWO, 'new']], one: '이틀 일정을 넣었을 때예요', rows: [['누르면', '종이가 이때 모습으로 바뀌어요']] },
    { id: 's3', name: '저장 3', msg: '숙소와 식비', lines: [[DAY, ''], [ONE, ''], [TWO, ''], [COST, 'new']], one: '돈까지 다 적었을 때예요', rows: [['누르면', '지워진 일정이 돌아와요']] },
    { id: 'now', name: '지금', msg: 'AI가 고친 뒤', now: true, lines: [[DAY, ''], [ONE, 'gone'], [TWO, 'gone'], [COST, '']], one: 'AI가 일정 두 줄을 지웠어요', rows: [['알아 둘 점', '아직 저장하지 않은 모습이에요']] }
  ] });
  var slides = [F.slide(3, 'folder', '폴더 연결', shots, back, app, { bag: 2, equipped: 4 }), save, F.slide(3, 'fork', '저장 지점에서 갈라지기', shots2, back2, app2, { bag: 2, equipped: 0 })];
  P.register(3, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
