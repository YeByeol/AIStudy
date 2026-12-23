/* Workshop 5, "진짜로 만들어 보기": 파도 넘기, a game made in Orca with three short requests. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).game;

  var slide = T.film(5, D, {
    crew: [{ name: '소넷', who: '만들기', sprite: 'scribe' }, { name: '솔', who: '해 보기', sprite: 'strategist' }],
    chips: [[], [['Chrome DevTools MCP', 'me', '4', 2900]]],
    file: 'index.html',
    views: [{ id: 'first', name: '파도 넘기', w: 1000, box: [120, 24, 934, 592] }],
    talkTitle: '소넷과 솔이 한 말',
    final: [{ id: 'final', name: D.name, w: 1174 }],
    shots: [
      ['말 세 번으로 게임을 진짜 만들어 봤어요.', '실제로 실행한 기록이다. 오르카에서 소넷이 만들고 솔이 직접 해 봤다. 친구들은 오늘 보기만 한다.',
        [['게임을', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 스킬과 MCP 설치도 말로 부탁해요.', '실제로 보낸 글 그대로다. Phaser는 웹 게임을 만드는 무료 도구이고, 만든 곳에서 직접 낸 스킬이 있다. Chrome DevTools MCP는 구글이 만들었고 AI가 크롬을 열어 눌러 보게 한다. 구글에 사용 통계를 보내는 기능이 처음부터 켜져 있으니, 싫으면 꺼 달라고 말한다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 규칙 세 줄이면 돼요.', '이 글이 전부다. 어떻게 하는지, 점수는 무엇인지, 언제 끝나는지를 적었다. 그 아래는 원하는 모습과 움직임이다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['규칙 세 줄과|움직임', 'sub']], { hold: 7800 }],
      ['소넷이 만들고, 솔이 크롬을 열어 직접 해 봐요.', 'MCP가 여기서 일한다. Chrome DevTools MCP가 있어서 솔이 스페이스를 누르고, 부딪혀 보고, 다시 하기도 눌러 봤다. 창 속은 소넷이 처음 만든 게임 그대로이고, 지금은 우리 덱이 대신 누르고 있다.',
        [['솔이 크롬에서', 'lead'], ['직접 해 보기', 'key mid'], ['MCP가 있어서|누를 수 있어요', 'sub']], { web: { show: 'first', do: { first: [[2600, 'play']] } }, hold: 11000 }],
      ['잘 돌아가는지는 AI가, 재미있는지는 사람이 봐요.', '실제로 한 말이다. 솔은 문제가 없다고 했지만, 소넷은 사람 손에 맞는 어려움인지는 모른다고 알려 줬다. 그래서 세 번째 말은 사람이 해 보고 정했다.',
        [['재미는', 'lead'], ['사람이', 'key mid'], ['직접|해 봐야 알아요', 'sub']], { hold: 8600 }],
      ['세 번째 말은 고치기예요. 해 보고 바꿀 것 하나만 말해요.', '실제로 보낸 글이다. 소넷이 바로 했고, 다른 규칙은 그대로다. 한 번에 하나씩 바꿔야 무엇이 달라졌는지 알 수 있다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['다른 곳은|그대로 두기', 'sub']], { hold: 5200 }],
      ['완성이에요. 화면을 눌러 직접 해 보세요.', '그림이 아니라 AI가 만든 게임 그대로다. 처음에는 우리 덱이 대신 하고, 화면을 누르면 그때부터 사람이 한다. 두 번 누르면 공중에서 한 번 더 뛴다. 인터넷이 없어도 된다.',
        [['말 세 번으로', 'lead'], ['완성', 'key'], ['화면을 눌러|해 보세요', 'sub']], { web: { show: 'final', touch: true, do: { final: [[1400, 'play']] } }, hold: 15000 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글이 그대로 있다. 규칙 세 줄을 바꾸면 내 게임이 된다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//규칙 세 줄', 'step'], ['고치기//하나씩만', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.game = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
