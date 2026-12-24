/* Workshop 1, "진짜로 만들어 보기": the 강릉 trip slides, made in Orca from one Excel file. Facts and times: js/try-data.js */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var T = root.QuestTry || require('../try.js');
  var D = (root.QuestTryData || require('../try-data.js')).doc;

  // The cost sheet, as MarkItDown handed it to the checking AI
  var rows = [['숙소', '400000'], ['저녁', '120000'], ['점심', '80000'], ['커피와 간식', '40000'], ['합계', '640000']];
  var sheet = '<table><caption>엑셀에서 읽은 경비</caption>' + rows.map(function (r, i) { return '<tr data-at="4" style="--d:' + (3600 + i * 650) + 'ms"><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>';

  var slide = T.film(1, D, {
    crew: [{ name: '소넷', who: '만들기', sprite: 'scribe' }, { name: '솔', who: '숫자 확인', sprite: 'strategist' }],
    chips: [[], [['MarkItDown MCP', 'me', '4', 2900]]],
    file: 'index.html',
    views: [{ id: 'cost', name: '발표 자료의 경비 장', src: D.files.first + '#4', w: 1280, box: [396, 60, 750, 472] }],
    side: '<div class="t-sheet" data-at="4" style="left:28px;top:60px;width:348px;--d:2600ms">' + sheet + '</div>' + T.tag([28, 556, 1118], '숫자를 하나씩 맞춰 봐요', 7000, 'ok'),
    talkTitle: '소넷과 솔이 한 말',
    final: [{ id: 'final', name: D.name, w: 1280 }],
    shots: [
      ['말 세 번으로 **웹 발표 자료**를 진짜 만들어 봤어요.', '여기부터는 보기 그림이 아니라 실제로 실행한 기록이다. 2부에서 배운 오르카에서 소넷과 솔이 나눠 했다. 여행 계획은 지어낸 것이다.',
        [['웹 발표 자료를', 'lead'], ['**말 세 번**', 'key'], ['으로 만들었어요', 'sub']]],
      ['첫 번째 말은 준비예요. 스킬과 MCP 설치도 말로 부탁해요.', '실제로 보낸 글 그대로다. frontend-slides는 움직이는 발표 자료를 만드는 요령이다. MarkItDown MCP는 엑셀과 워드를 AI가 읽을 글로 바꾸는 도구다. 둘 다 무료이고 이 폴더에서만 쓴다. 끝나면 새 대화를 연다.',
        [['첫 번째 말', 'lead'], ['준비', 'key'], ['스킬 하나|MCP 하나', 'sub']], { hold: 6000 }],
      ['두 번째 말은 만들기예요. 엑셀을 주고 장 수를 정해요.', '이 글이 전부다. 일정과 경비는 엑셀에 있으니 다시 적지 않았다. 듣는 사람, 장 수, 느낌과 움직임만 정했다. index.html은 브라우저로 여는 파일이다. 파워포인트 파일이 필요하면 pptx 스킬로 부탁한다.',
        [['두 번째 말', 'lead'], ['만들기', 'key mid'], ['엑셀 하나와|장 수만 줘요', 'sub']], { hold: 7400 }],
      ['솔이 엑셀을 직접 읽고 숫자를 하나씩 맞춰 봐요.', 'MCP가 여기서 일한다. 왼쪽은 MarkItDown MCP가 엑셀에서 읽어 온 경비, 오른쪽은 소넷이 만든 경비 장이다. 만든 AI의 말을 믿지 않고 원본과 견준다. 기다린 시간은 줄여서 보여 준다.',
        [['솔이 원본과', 'lead'], ['맞춰 보기', 'key mid'], ['MCP가 있어서|엑셀을 읽어요', 'sub']], { web: { show: 'cost' }, hold: 9500 }],
      ['만든 AI는 화면을, 다른 AI는 숫자를 봤어요.', '실제로 한 말이다. 소넷은 5번 장이 비어 보이자 다시 찍어 봤고, 너무 일찍 찍은 것이었다. 솔은 다른 숫자가 없다고 했다. 발표 전에는 합계를 사람이 한 번 더 본다.',
        [['화면과 숫자를', 'lead'], ['따로 보기', 'key mid'], ['합계는|나도 봐요', 'sub']], { hold: 8200 }],
      ['세 번째 말은 고치기예요. 누르면 보이는 것도 말로 돼요.', '실제로 보낸 글이다. 작은 일이라 솔을 부르지 않고 소넷이 바로 했다. 항목마다 여덟 명으로 나눈 값을 넣었다.',
        [['세 번째 말', 'lead'], ['고치기', 'key mid'], ['다른 곳은|그대로 두기', 'sub']], { hold: 5200 }],
      ['완성이에요. 눌러서 넘기고, 막대도 눌러 보세요.', '그림이 아니라 AI가 만든 발표 자료 그대로다. 글꼴 파일만 덱 안에 넣었다. 화면을 누르면 다음 장, 경비 장에서 막대를 누르면 한 사람 몫이 나온다. 화살표 키를 누르면 우리 덱이 다음으로 넘어간다.',
        [['말 세 번으로', 'lead'], ['완성', 'key'], ['경비 막대를|눌러 보세요', 'sub']],
        { web: { show: 'final', touch: true, do: { final: [[2600, 'click', '#next'], [5000, 'click', '#next'], [7400, 'click', '#next'], [10400, 'click', '.slide.visible li:nth-child(1) .bar'], [11600, 'click', '.slide.visible li:nth-child(2) .bar']] } }, hold: 14500 }],
      ['집에서도 말 세 번이면 돼요.', '따라 하기 페이지에 이 세 글과 연습용 엑셀이 있다. 내 엑셀로 바꾸면 내 발표 자료가 된다. 이름이나 회사 숫자가 든 파일은 맡기기 전에 한 번 더 생각한다.',
        [['집에서 해 볼 순서', 'lead'], ['준비//말로 설치', 'step'], ['만들기//엑셀과 장 수', 'step'], ['고치기//바꿀 곳만', 'step last']]]
    ]
  });
  root.QuestTries = root.QuestTries || {};
  root.QuestTries.doc = slide;
  if (node) module.exports = slide;
})(typeof window !== 'undefined' ? window : globalThis);
