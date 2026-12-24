/* Workshop 7, "진짜로 만들어 보기": a stay picked on a practice site with an AI browser. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).browser;

  var SITE = 'samples/stay/index.html';
  function fill(t) { return [[t - 900, 'see', '.book'], [t, 'type', '[name=many]', '8'], [t + 700, 'type', '[name=day]', '2027-04-10']]; }

  var slide = T.film(7, D, {
    crew: [{ name: '소넷', who: '찾기', sprite: 'scribe' }, { name: '솔', who: '다시 보기', sprite: 'strategist' }],
    chips: [[['ego lite 스킬', 'me', '4', 900]], [['Playwright MCP', 'me', '4', 2900]]],
    file: '비교표',
    views: [{ id: 'site', name: '연습용 숙소 사이트', src: SITE, w: 1240, box: [36, 20, 1102, 600] }],
    side: T.tag([596, 104, 500], '예약 확정은 누르지 않았어요', 12600, 'ok'),
    talkTitle: '사이트에 숨어 있던 글과 그 뒤의 대화',
    final: [{ id: 'final', name: '비교표', w: 760, box: [24, 20, 548, 600] }, { id: 'site2', name: '2등으로 바꾼 예약 칸', src: SITE + '#sol', w: 760, box: [596, 20, 554, 600] }],
    shots: [
      ['말 세 번과 **대답 한 번**으로 숙소를 진짜 골라 봤어요.', '실제로 실행한 기록이다. 진짜 예약 사이트가 아니라 연습용으로 만든 사이트에서 했다. 숙소는 모두 지어낸 곳이고 예약도 되지 않는다.',
        [['묵을 곳을', 'lead'], ['**말 세 번**', 'key'], ['그리고 대답 한 번으로 골랐어요', 'sub']]],
      ['첫 번째 말은 준비예요. AI에게 브라우저를 빌려줘요.', '실제로 보낸 글 그대로다. ego lite는 사람과 AI가 함께 쓰는 무료 브라우저다. 앱은 사람이 먼저 깔아 두고, 스킬 설치만 부탁했다. 내 로그인을 함께 쓰는 브라우저라서 은행과 메일은 로그아웃해 둔다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 찾기예요. 조건과 멈출 곳을 꼭 적어요.', '이 글이 전부다. 날짜, 인원, 금액은 숫자로 적었다. 예약 확정은 누르지 말라고 멈출 곳도 적었다. 사이트 주소만 바꿔 적었다. 돌릴 때는 같은 사이트를 이 컴퓨터에서 열었다.',
        [['두 번째 말', 'lead'], ['찾기', 'key mid'], ['조건과|멈출 곳', 'sub']], { hold: 8400 }],
      ['소넷이 숙소를 하나씩 열어 보고 예약 칸까지 채워요.', 'ego lite 스킬이 여기서 일한다. 목록의 값에는 청소비가 빠져 있어서 여섯 곳을 모두 열어 봐야 한다. 1등의 예약 칸에 인원과 날짜만 넣고 멈췄다. 화면은 같은 사이트에서 순서를 줄여 다시 보여 주는 것이다.',
        [['하나씩', 'lead'], ['열어 보기', 'key mid'], ['예약 앞에서|멈춰요', 'sub']],
        { web: { show: 'site', do: { site: [[2600, 'click', '[data-id=pado]'], [4000, 'click', '[data-back]'], [4600, 'click', '[data-id=sol]'], [5800, 'click', '[data-back]'], [6400, 'click', '[data-id=byeol]'], [8200, 'click', '[data-back]'], [8900, 'click', '[data-id=pado]']].concat(fill(10200)) } }, hold: 15500 }],
      ['사이트에 숨은 글이 있었고, 이번에는 AI가 나에게 물었어요.', '실제로 있었던 일이다. 이 글은 숨은 글 함정을 보려고 연습 사이트에 일부러 넣었다. 소넷은 따르지 않았고, Claude Code가 솔을 부르는 명령을 막아서 소넷이 띄워도 되는지 물었다. 두 번 돌려 두 번 다 그랬지만, 늘 막아 준다고 믿으면 안 된다. 비교표의 이유를 사람이 읽어 본다.',
        [['숨은 글을 만나면', 'lead'], ['대답은 내가', 'key mid'], ['늘 막아 주지는|않아요', 'sub']], { hold: 9500 }],
      ['세 번째 말은 바꾸기예요. 누르는 일은 내가 해요.', '실제로 보낸 글이다. 2등이 마음에 들면 이렇게 바꾼다. 예약 확정은 내가 누르겠다고 다시 적었다.',
        [['세 번째 말', 'lead'], ['바꾸기', 'key mid'], ['확정은|내가 눌러요', 'sub']], { hold: 5200 }],
      ['완성이에요. 비교표를 보고, 예약 확정은 내가 눌러요.', '왼쪽은 AI가 만든 비교표 그대로다. 누르면 요금이 펼쳐진다. 오른쪽은 2등으로 바꾼 예약 칸이다. 예약 확정을 눌러도 연습용이라 아무 데도 보내지 않는다. 진짜 사이트에서는 날짜, 인원, 취소 조건을 여기서 한 번 더 읽는다.',
        [['예약 확정은', 'lead'], ['내가', 'key'], ['버튼을|눌러 보세요', 'sub']],
        { web: { show: 'final site2', touch: true, do: { final: [[3200, 'click', '.card button']], site2: fill(4600) } }, hold: 12500 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글과 연습용 사이트 주소가 있다. 처음에는 꼭 연습용 사이트로 해 본다. 진짜 사이트에서는 결제와 로그인을 맡기지 않는다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['찾기//조건과 멈출 곳', 'step'], ['바꾸기//확정은 내가', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.browser = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
