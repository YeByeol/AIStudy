/* Workshop 6, "진짜로 만들어 보기": the 소풍 sign-up page. A web page only, no phone app. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).web;

  var slide = T.film(6, D, {
    crew: [{ name: '소넷', who: '만들기', sprite: 'scribe' }, { name: '솔', who: '눌러 보기', sprite: 'strategist' }],
    chips: [[], [['Chrome DevTools MCP', 'me', '4', 2900]]],
    file: 'index.html',
    views: [{ id: 'phone', name: '휴대폰 크기', w: 390, box: [418, 12, 338, 616] }],
    side: T.tag([40, 120, 346], '5번 빈자리를 누르고 신청했는데', 3400) + T.tag([788, 120, 346], '이름표는 1번에 앉았어요', 9200, 'catch'),
    talkTitle: '소넷과 솔이 한 말',
    final: [{ id: 'final', name: D.name, w: 1174 }],
    shots: [
      ['말 세 번으로 **신청 화면**을 진짜 만들어 봤어요.', '실제로 실행한 기록이다. 오르카에서 소넷이 만들고 솔이 휴대폰 크기로 눌러 봤다. 휴대폰 앱이 아니라 웹 페이지 하나이고, 앞에서 본 저장 창고는 잇지 않았다. 소풍은 지어낸 행사다.',
        [['신청 화면을', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 스킬과 MCP 설치도 말로 부탁해요.', '실제로 보낸 글 그대로다. impeccable은 화면을 다듬는 요령을 모은 무료 스킬이다. 처음 쓸 때 사용 통계를 보내도 되는지 물어서, 보내지 않는 쪽을 골랐다. Chrome DevTools MCP는 구글이 만든 무료 도구다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 누가 무엇을 보는지 꼭 적어요.', '이 글이 전부다. 연락처를 가리라는 규칙과 여덟 명이면 마감이라는 규칙을 적었다. 저장은 이 브라우저 안에만 한다. 그래서 친구들 휴대폰끼리는 신청이 모이지 않는다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['받을 것과|가릴 것', 'sub']], { hold: 7800 }],
      ['소넷이 만들고, 솔이 휴대폰 크기로 직접 신청해 봐요.', 'MCP가 여기서 일한다. Chrome DevTools MCP가 있어서 솔이 빈칸으로도 눌러 보고, 여덟 명을 채워 보고, 새로 고침도 해 봤다. 창 속은 소넷이 처음 만든 웹 그대로다. 5번 자리를 눌렀는데 1번에 앉는다.',
        [['솔이 휴대폰으로', 'lead'], ['신청해 보기', 'key mid'], ['MCP가 있어서|누를 수 있어요', 'sub']],
        { web: { show: 'phone', do: { phone: [[3600, 'click', '#mat li:nth-child(5) button'], [4600, 'type', '#name', '민지'], [5300, 'type', '#contact', '010-0000-0000'], [6000, 'type', '#item', '김밥'], [6900, 'click', '#form .submit']] } }, hold: 12500 }],
      ['눌러 보지 않으면 모르는 잘못을 솔이 찾았어요.', '실제로 있었던 일이다. 화면만 보면 멀쩡했다. 5번 자리를 눌러 보고서야 1번에 앉는 것을 알았다. 소넷이 고친 뒤 솔이 여덟 자리를 섞어 눌러 다시 확인했다.',
        [['보기만 하지 말고', 'lead'], ['눌러 보기', 'key mid'], ['고친 뒤에도|한 번 더', 'sub']], { hold: 8600 }],
      ['세 번째 말은 고치기예요. 빠진 것 하나를 더해요.', '실제로 보낸 글이다. 처음 부탁할 때 취소를 빠뜨렸다. 소넷이 바로 했고, 정말 취소할지 한 번 묻는 것도 넣었다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['다른 곳은|그대로 두기', 'sub']], { hold: 5200 }],
      ['신청 화면이 완성됐어요. 저장은 **이 브라우저에만** 돼요.', '그림이 아니라 AI가 만든 웹 그대로다. 이름을 적고 신청해 본다. 이제 5번을 누르면 5번에 앉는다. 이름표를 누르면 취소된다. 덱 안에서는 한 번 묻는 창이 나오지 않는다. 진짜 연락처는 적지 않는다. 친구들이 각자 휴대폰으로 신청하게 하려면 Supabase 같은 저장 창고를 이어야 한다.',
        [['말 세 번으로', 'lead'], ['화면 완성', 'key mid'], ['함께 쓰려면|저장 창고가 필요해요', 'sub']],
        { web: { show: 'final', touch: true, do: { final: [[2600, 'click', '#mat li:nth-child(5) button'], [3400, 'type', '#name', '민지'], [4000, 'type', '#contact', '010-0000-0000'], [4600, 'type', '#item', '김밥'], [5400, 'click', '#form .submit'], [8200, 'click', '#mat li:nth-child(2) button'], [8800, 'type', '#name', '준호'], [9300, 'type', '#contact', '010-0000-0000'], [9800, 'type', '#item', '보온병'], [10400, 'click', '#form .submit']] } }, hold: 15000 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글이 그대로 있다. 행사 이름과 받을 것, 가릴 것만 바꾸면 내 신청 웹이 된다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//받을 것과 가릴 것', 'step'], ['고치기//하나씩만', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.web = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
