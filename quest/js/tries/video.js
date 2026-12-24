/* Workshop 3, "진짜로 만들어 보기": the 강릉 trip video: real footage with moving words, one mp4. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).video;

  var slide = T.film(3, D, {
    crew: [{ name: '소넷', who: '만들기', sprite: 'scribe' }, { name: '솔', who: '확인', sprite: 'strategist' }],
    chips: [[], [['Playwright MCP', 'me', '4', 2900]]],
    file: 'trip.mp4',
    views: [{ id: 'first', name: 'trip.mp4', w: 1048, box: [63, 0, 1048, 640] }],
    talkTitle: '소넷과 솔이 한 말',
    final: [{ id: 'final', name: D.name, w: 1174 }],
    shots: [
      ['말 세 번으로 영상을 진짜 만들어 봤어요. 재료는 **무료 영상 세 개**예요.', '실제로 실행한 기록이다. Mixkit의 무료 영상 세 개를 폴더에 넣고 자막과 장면 전환을 맡겼다. 강릉에서 찍은 것은 아니다. 집에서는 직접 찍은 영상을 넣으면 된다.',
        [['영상 한 편을', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 필요한 프로그램도 함께 부탁해요.', '실제로 보낸 글 그대로다. HyperFrames는 글자와 장면을 영상으로 뽑는 무료 스킬이다. 영상을 다루는 FFmpeg라는 무료 프로그램이 필요해서 그것도 함께 부탁했다. 그래서 다른 공방보다 준비가 오래 걸린다. 묶음 속 유료 기능 하나는 소넷이 알아보고 뺐다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 장면 순서와 자막을 적어요.', '이 글이 전부다. 길이, 순서, 자막을 그대로 적고, 어떤 느낌인지와 어떻게 움직일지를 정했다. 먼저 돌려 본 글에는 글자 크기를 적지 않아서 자막이 작았다. 크게라는 말을 넣고 다시 돌린 것이 이 기록이다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['순서와 자막을|그대로 적어요', 'sub']], { hold: 8400 }],
      ['소넷이 영상을 뽑고, 솔이 장면마다 멈춰 봐요.', 'MCP가 여기서 일한다. Playwright MCP가 있어서 솔이 영상을 브라우저로 열고 네 곳에서 멈춰 자막을 읽었다. 멈춘 곳은 솔이 실제로 본 시간이다. 기다린 시간은 줄여서 보여 준다.',
        [['솔이 영상을', 'lead'], ['멈춰 보기', 'key mid'], ['MCP가 있어서|열 수 있어요', 'sub']], { web: { show: 'first' }, hold: 13500 }],
      ['솔은 네 곳을 멈춰 봤고, 처음부터 끝까지는 내가 봐요.', '실제로 한 말이다. 솔이 본 것은 네 장면이다. 장면이 넘어가는 순간이나 전체 느낌은 멈춘 화면으로 알 수 없다. 그래서 사람이 처음부터 끝까지 한 번 본다.',
        [['끝난 뒤에도', 'lead'], ['끝까지 보기', 'key mid'], ['자막과 날짜는|나도 읽어요', 'sub']], { hold: 8200 }],
      ['세 번째 말은 고치기예요. 휴대폰용을 하나 더 뽑아요.', '실제로 보낸 글이다. 같은 장면과 자막으로 세로 영상을 새로 뽑았다. 영상은 다시 뽑는 데 시간이 걸려서 다른 공방의 고치기보다 오래 걸린다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['가로는|그대로 두기', 'sub']], { hold: 5200 }],
      ['완성이에요. 가로와 세로, 영상 두 개가 나왔어요.', '그림이 아니라 AI가 뽑은 영상 그대로다. 덱에서 가볍게 열리도록 화질만 낮췄다. 영상을 누르면 멈추고, 다시 누르면 이어진다. 올리기 전에는 음악과 영상의 사용 조건을 사람이 확인한다.',
        [['말 세 번으로', 'lead'], ['완성', 'key'], ['재료는 Mixkit|무료 영상이에요', 'sub']], { web: { show: 'final', touch: true }, hold: 16500 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글이 그대로 있다. 내 휴대폰으로 찍은 영상 세 개를 폴더에 넣고 자막만 바꾸면 된다. 다른 사람 얼굴이 나오면 먼저 물어본다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//순서와 자막', 'step'], ['고치기//하나 더 뽑기', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.video = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
