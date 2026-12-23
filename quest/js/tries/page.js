/* Workshop 4, "진짜로 만들어 보기": the 파도컵 page, really made in Orca with three short requests. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).page;

  var slide = T.film(4, D, {
    crew: [{ name: '소넷', who: '만들기', sprite: 'scribe' }, { name: '솔', who: '확인', sprite: 'strategist' }],
    chips: [[], [['Playwright MCP', 'me', '4', 2900]]],
    file: 'index.html',
    views: [{ id: 'pc', name: '컴퓨터 크기', w: 1440, box: [36, 56, 800, 528] }, { id: 'phone', name: '휴대폰', w: 390, box: [876, 36, 262, 568] }],
    talkTitle: '소넷과 솔이 주고받은 말',
    final: [{ id: 'final', name: D.name, w: 1440 }],
    shots: [
      ['말 세 번으로 소개 페이지를 진짜 만들어 봤어요.', '여기부터는 보기 그림이 아니라 실제로 실행한 기록이다. 2부에서 배운 오르카에서 소넷과 솔이 나눠 했다. 파도컵은 지어낸 제품이다. 친구들은 오늘 보기만 한다.',
        [['소개 페이지를', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 스킬과 MCP 설치도 말로 부탁해요.', '실제로 보낸 글 그대로다. 만드는 소넷에게는 디자인 스킬, 확인하는 솔에게는 브라우저를 여는 Playwright MCP를 준다. 공식 무료, 이 폴더에서만. 끝나면 새 대화를 연다. 오케스트레이션 스킬은 2부 2단계에서 켰다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 제품과 움직임을 적어요.', '이 글이 전부다. 누가 만들고 누가 확인할지, 제품에 대한 사실, 원하는 움직임만 적었다. 확인은 쉬운 일이라 솔은 생각을 낮게 두었다. 그래야 토큰을 덜 쓴다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['제품과 움직임만|적으면 돼요', 'sub']], { hold: 7400 }],
      ['소넷이 만들고, 솔이 브라우저로 직접 열어 봐요.', 'MCP가 여기서 일한다. Playwright MCP가 있어서 솔이 컴퓨터 크기와 휴대폰 크기로 페이지를 열고, 끝까지 내리고, 버튼도 눌러 봤다. 창 속 페이지는 솔이 본 첫 결과 그대로다. 기다린 시간은 줄여서 보여 준다.',
        [['솔이 브라우저로', 'lead'], ['열어 보기', 'key mid'], ['MCP가 있어서|할 수 있어요', 'sub']], { web: { show: 'pc phone', y: 1, wait: 4200, ms: 3400 }, hold: 9000 }],
      ['고쳤다는 말이 틀렸고, 솔이 다시 열어 보고 찾았어요.', '실제로 있었던 일이다. 소넷은 고쳤다고 했지만 파일이 바뀌지 않았다. 솔이 화면을 다시 열어서 그대로인 것을 찾았고, 소넷이 진짜로 고쳤다. 마지막 확인에서 솔의 답은 없음이었다. 여기까지 5분 21초. 할 때마다 다르다.',
        [['고쳤다고 해도', 'lead'], ['다시 확인', 'key mid'], ['말보다|화면을 봐요', 'sub']], { hold: 8200 }],
      ['세 번째 말은 고치기예요. 바꿀 곳만 말해요.', '실제로 보낸 글이다. 작은 일이라 솔을 부르지 않고 소넷이 바로 했다. 소넷은 화면에서 눌러 보지는 않았다고 알려 줬다. 그래서 사람이 눌러 봤다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['다른 곳은|그대로 두기', 'sub']], { hold: 5200 }],
      ['완성이에요. 컵도 버튼도 직접 눌러 보세요.', '그림이 아니라 AI가 만든 페이지 그대로다. 글꼴 파일만 덱 안에 넣어서 인터넷이 없어도 열린다. 컵을 누르면 튀고, 주문하기를 누르면 물결이 퍼진다. 실제 주문은 연결되어 있지 않다. 화살표 키를 누르면 다음으로 넘어간다.',
        [['말 세 번으로', 'lead'], ['완성', 'key'], ['컵과 버튼을|눌러 보세요', 'sub']], { web: { show: 'final', touch: true, y: 1, wait: 2400, ms: 5200, home: 1200 }, hold: 11000 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글이 그대로 있다. 복사해서 붙여 넣으면 된다. 제품 이름과 좋은 점만 바꾸면 내 페이지가 된다. 무료 클로드로 해 보는 글도 있다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//제품과 움직임', 'step'], ['고치기//바꿀 곳만', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.page = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
