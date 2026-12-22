/* Step 3: connect a folder, and why rooms need a save point. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var R = root.QuestRender || require('../render.js');

  var BOX = [277, 80, 620, 440], BROWSE = [305, 180, 564, 70], TRIP = [305, 180, 564, 62], CHOOSE = [709, 436, 160, 60], GIT = [305, 230, 270, 74];
  var back = F.crowd('1', ['scribe', 'folder']) +
    F.slots('2-5 8', [['folder', '강릉 여행', '일할 폴더', '5 8', 'ok'], ['flag', '저장 지점', 'Git으로 기록', '8'], ['guild-hall', '작업방', '나눌 수 있어요', '8']]) +
    F.aside('6', 'flag', '저장 지점') +
    '<div class="f-fork" data-at="7">' + R.sprite('flag', 8) + '<svg viewBox="0 0 900 380" width="900" height="380" aria-hidden="true"><path pathLength="1" d="M0 190H260V60H880M260 190H880M260 190V320H880" fill="none" stroke="#F2B640" stroke-width="12"/></svg>' +
    F.CREW.map(function (c, i) { return '<b style="--d:' + (700 + i * 180) + 'ms">' + c.name + '</b>'; }).join('') + '</div>' + F.aside('9', 'folder', '복사본');
  var app = A.html({
    tab: '강릉 여행', tabAt: '5',
    cards: [{ name: '강릉 여행', who: '원본', at: '5', d: 300, done: '5', main: true }],
    body: [
      A.dialog('3', BOX, '프로젝트 추가'), A.row('3', BROWSE, '**폴더 찾아보기**', '', 200), A.row('3', [305, 266, 564, 70], 'URL에서 복제', 'dim', 200), A.row('3', [305, 352, 564, 70], '새 프로젝트 만들기', 'dim', 200),
      A.dialog('4', BOX, '폴더 선택'), A.row('4', TRIP, '**강릉 여행**', 'picked', 200), A.row('4', [305, 250, 564, 62], '가족 사진', 'dim', 200), A.row('4', [305, 320, 564, 62], '회사 문서', 'dim', 200), A.button('4', CHOOSE, '폴더 선택', 200),
      A.idle('5'),
      A.dialog('8', BOX, '새 프로젝트 만들기'), A.text('8', [305, 176], '프로젝트 유형', 200, 'dim'), A.row('8', GIT, '**Git 저장소**', 'picked', 200), A.row('8', [599, 230, 270, 74], '폴더', 'dim', 200), A.text('8', [305, 340, 564], '저장 지점을 남기며 일해요', 700)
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
      [['게임에서 저장하듯', 'lead'], ['**저장 지점**', 'key'], ['Git이 기록해요. 깃이라고 읽어요', 'sub']], { low: true }),
    F.loud('저장 지점에서 방이 갈라져 나와요.', '방 셋이 같은 곳에서 출발한다. 그래서 서로 부딪히지 않고, 나중에 비교할 수도 있다.',
      [['같은 곳에서 출발해', 'lead'], ['**갈라져요**', 'key', 'part']], { hold: 3600 }),
    F.split('새로 만들 때는 Git 저장소를 골라요.', '이미 있는 폴더가 Git 저장소가 아니어도 추가는 된다. 다만 방을 나눌 수 없다. AI에게 이 폴더를 Git 저장소로 바꿔 달라고 부탁하면 된다. 컴퓨터에 Git이 설치되어 있어야 한다.',
      [['새로 만들 때는', 'lead'], ['Git', 'key'], ['일반 폴더도 되지만|방은 못 나눠요', 'sub']], { cam: [587, 280, 1.4], aim: GIT }),
    F.loud('처음에는 복사본으로 연습해요.', '중요한 폴더는 복사해서 복사본을 연결한다. 개인정보나 비밀번호가 든 파일은 빼 둔다.',
      [['처음에는', 'lead'], ['**복사본**으로', 'key'], ['연습해요', 'key']]),
    F.light('더하기, 폴더, Git. 방을 나눌 준비가 끝났어요.', '다음 단계가 2부에서 가장 중요하다. 한마디로 방 셋을 만든다.',
      [['방을 나눌 준비 끝', 'lead'], ['+//프로젝트 옆', 'step'], ['폴더//딱 하나만', 'step'], ['Git//저장 도구', 'step'], ['복사본//처음 연습', 'step last']])
  ];
  var slides = [F.slide(3, 'folder', '폴더 연결', shots, back, app)];
  P.register(3, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
