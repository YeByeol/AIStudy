/* Workshop 2, "진짜로 만들어 보기": the 소풍 poster. One AI drew the picture, the other set the words. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).image;

  var slide = T.film(2, D, {
    crew: [{ name: '솔', who: '그림 그리기', sprite: 'strategist' }, { name: '소넷', who: '글자 넣기', sprite: 'scribe' }],
    chips: [[], [['Playwright MCP', 'me', '4', 2900]]],
    file: '배경 그림',
    views: [{ id: 'tall', name: '세로', w: 540, box: [36, 30, 350, 580] }, { id: 'sq', name: '정사각형', w: 640, box: [412, 30, 330, 380] }, { id: 'wide', name: '가로', w: 960, box: [768, 30, 370, 262] }],
    side: T.tag([412, 440, 726], '세 크기로 열어서 그림 파일로 저장해요', 5200),
    talkTitle: '소넷과 솔이 한 말',
    final: [{ id: 'final', name: D.name, w: 1174 }],
    shots: [
      ['말 세 번으로 움직이는 포스터를 진짜 만들어 봤어요.', '실제로 실행한 기록이다. 이번에는 역할이 다르다. 솔이 그림을 그리고 소넷이 글자를 넣었다. 소풍은 지어낸 행사다. 친구들은 오늘 보기만 한다.',
        [['포스터를', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 이번에는 둘 다 소넷에게 줘요.', '실제로 보낸 글 그대로다. canvas-design은 포스터 짜는 요령이고, Playwright MCP는 브라우저를 열어 보고 그림 파일로 저장하는 데 쓴다. 솔이 있는 Codex에는 그림 만들기가 이미 들어 있어서 따로 줄 것이 없다. 그림 만들기는 ChatGPT 요금제의 사용량을 쓴다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 그릴 장면과 글자를 따로 적어요.', '이 글이 전부다. 그림에는 글자를 넣지 말라고 했다. 그림 AI가 쓴 한글은 틀리기 쉬워서, 글자는 소넷이 따로 얹는다. 나중에 날짜만 바꾸기도 쉽다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['장면과 글자를|따로 적어요', 'sub']], { hold: 7800 }],
      ['솔이 그림을 그리고, 소넷이 글자를 얹어 세 크기로 열어 봐요.', '솔이 세로, 정사각형, 가로 그림을 한 장씩 그렸다. 소넷은 글자를 얹고 Playwright MCP로 세 크기를 열어 그림 파일로 저장했다. 창 속은 그때 만든 포스터 그대로다. 기다린 시간은 줄여서 보여 준다.',
        [['세 크기로', 'lead'], ['열어 보기', 'key mid'], ['MCP가 있어서|저장까지 해요', 'sub']], { web: { show: 'tall sq wide' }, hold: 9500 }],
      ['열어 보니 글자가 산에 걸쳐 있어서 바로 고쳤어요.', '실제로 있었던 일이다. 소넷이 세로 크기를 열어 보고 아랫줄이 산에 걸친 것을 찾았다. 고친 뒤에는 솔이 저장된 그림 세 장을 다시 보고 글자를 견줬다. 보지 않았으면 그대로 나갈 뻔했다.',
        [['만들고 나서', 'lead'], ['눈으로 보기', 'key mid'], ['크기마다|다르게 보여요', 'sub']], { hold: 8200 }],
      ['세 번째 말은 고치기예요. 움직임 하나만 더해요.', '실제로 보낸 글이다. 소넷이 바로 했고, 눌러서 찍어 본 뒤 꽃잎이 3초 뒤에 사라지는 것까지 확인했다고 알려 줬다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['다른 곳은|그대로 두기', 'sub']], { hold: 5200 }],
      ['완성이에요. 포스터를 눌러 보세요.', '그림이 아니라 AI가 만든 포스터 그대로다. 마우스를 움직이면 기울고, 누르면 꽃잎이 흩날린다. 붙이거나 보낼 때는 저장해 둔 그림 파일을 쓴다.',
        [['말 세 번으로', 'lead'], ['완성', 'key'], ['포스터를|눌러 보세요', 'sub']],
        { web: { show: 'final', touch: true, do: { final: [[4200, 'press', 0.4, 0.45], [6200, 'press', 0.62, 0.3], [8200, 'press', 0.5, 0.6]] } }, hold: 12000 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글이 그대로 있다. 장면과 글자만 바꾸면 내 포스터가 된다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//장면과 글자', 'step'], ['고치기//바꿀 곳만', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.image = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
