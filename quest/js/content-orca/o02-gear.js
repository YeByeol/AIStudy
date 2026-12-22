/* Step 2: the app, an account, chat mode and one skill. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var PANEL = [140, 60, 894, 520], OS = [200, 200, 774, 74], CHATUI = [200, 200, 370, 250], SKILL = [806, 236, 180, 64];
  var back = F.crowd('1', ['phone', 'coin', 'skillbook']) +
    F.slots('2-7', [['phone', '오르카 앱', '무료', '2-7', 'ok'], ['coin', 'AI 계정', '사용료는 따로', '3-7'], ['skillbook', '나눠 맡기기 스킬', '한 번만 설치', '6-7']]);
  function sheet(at, title) { return A.el(at, 'o-dialog flat', PANEL, '<h3>' + title + '</h3>', 100); }
  var app = A.html({
    body: [
      A.el('2-6', 'o-shade solid', [0, 50, 1174, 590], ''),
      sheet('2', 'orca.dev에서 내려받기'), A.row('2', OS, '**윈도우**'), A.row('2', [200, 290, 774, 74], '**맥**'), A.row('2', [200, 380, 774, 74], '**리눅스**'),
      sheet('3', '에이전트'), A.text('3', [384, 112], '시스템에서 감지됨', 0, 'dim'), A.row('3', [200, 200, 774, 74], '**Claude**', 'ok'), A.row('3', [200, 290, 774, 74], '**Codex**', 'ok'), A.row('3', [200, 380, 774, 74], '**Antigravity**', 'ok'),
      sheet('4', '어디에서 열까요?'), A.el('4', 'o-pick', CHATUI, '<b>채팅 UI</b><span>말풍선으로 이야기해요</span>'), A.el('4', 'o-pick', [604, 200, 370, 250], '<b>CLI</b><span class="mono">명령어를 직접 써요</span>'),
      sheet('5', 'Yolo 모드'), A.toggle('5', 910, 150, false), A.text('5', [200, 200, 774], '에이전트가 묻지 않고 명령을 실행하고|파일을 편집해요.'), A.text('5', [200, 320, 774], '**신뢰할 수 있는 프로젝트에서만 사용하세요.**', 500),
      sheet('6', '설정'), A.row('6', [200, 210, 774, 116], '**오케스트레이션 스킬**|에이전트가 서로 일을 나눠요', 'tall'), A.button('6', SKILL, '스킬 설치'),
      A.el('7', 'o-usage', [0, 560, 1174, 80], '<span>사용량</span>' + ['Claude', 'Codex', 'Antigravity'].map(function (n, i) { return '<b>' + n + '</b><i style="--w:' + [.7, .35, .5][i] + '"></i>'; }).join('')),
      A.el('7', 'o-light', [5, 565, 1164, 70], '', 0), A.mine('7', 122, ['강릉 1박 2일 일정을 짜 줘.']), A.busy('7', 220)
    ]
  });
  var shots = [
    F.loud('시작하기 전에 준비물 세 가지를 챙겨요.', '앱, 계정, 스킬이다. 앱은 오르카, 계정은 이미 쓰고 있는 AI 계정이다.',
      [['시작하기 전에', 'lead'], ['준비물', 'key'], ['**세 가지**', 'key']]),
    F.split('첫째는 오르카 앱이에요. 무료로 내려받아요.', '공식 주소는 orca.dev다. 이름이 같은 다른 프로그램이 있으니 주소를 확인한다. 윈도우, 맥, 리눅스에서 쓴다.',
      [['첫째', 'lead'], ['앱', 'key'], ['무료로 내려받아요|주소는 꼭 확인해요', 'sub']], { cam: F.ALL }),
    F.split('둘째는 AI 계정이에요. 사용료는 따로예요.', '오르카는 AI를 팔지 않는다. 내가 쓰던 Claude나 Codex를 먼저 설치하고 로그인해 두면 오르카가 찾아낸다. 하나만 있어도 시작할 수 있다.',
      [['둘째', 'lead'], ['계정', 'key'], ['오르카는 무료여도|AI 사용료는 따로예요', 'sub']], { cam: F.ALL }),
    F.split('처음 켜면 채팅과 명령어 가운데 채팅을 골라요.', '나중에 설정에서 바꿀 수 있다. CLI는 까만 화면에 명령어를 쓰는 방식이다.',
      [['처음 켜면 물어봐요', 'lead'], ['채팅', 'key'], ['말풍선 화면이|익숙하고 쉬워요', 'sub']], { cam: F.ALL, aim: CHATUI }),
    F.split('묻지 않고 실행하는 이 스위치는 꺼 둬요.', '처음 설정할 때 나오는 스위치다. 익숙해지기 전에는 꺼 둔다. 승인 방식은 7단계에서 자세히 본다.',
      [['이 스위치는', 'lead'], ['꺼 둬요', 'key mid'], ['내 파일을 묻지 않고|바꿀 수 있어요', 'sub']], { cam: F.ALL }),
    F.split('셋째는 일을 나눠 맡기는 스킬이에요. 한 번만 설치해요.', '오르카에 들어 있는 스킬이라 버튼만 누르면 된다. 네 번째 단계에서 쓴다. 메뉴 위치는 버전에 따라 다를 수 있으니 설정에서 검색한다.',
      [['셋째', 'lead'], ['스킬', 'key'], ['여럿에게 나눠 맡길 때|필요해요', 'sub']], { cam: F.ALL, aim: SKILL }),
    F.split('아래쪽 막대는 AI 사용량이에요. 얼마나 썼는지 보여 줘요.', '화면의 길이는 보기로 그린 것이다. 여럿에게 맡기면 그만큼 빨리 쓰니 가끔 본다.',
      [['아래쪽 막대는', 'lead'], ['사용량', 'key'], ['내 계정으로|얼마나 썼는지 봐요', 'sub']], { cam: F.ALL }),
    F.light('앱, 계정, 채팅, 스킬. 이것만 갖추면 출발해요.', '스킬은 오늘 설치하지 않아도 된다. 다음은 일할 폴더를 연결한다.',
      [['이것만 갖추면 출발', 'lead'], ['앱//무료', 'step'], ['계정//하나면 충분', 'step'], ['채팅//처음 켤 때', 'step'], ['스킬//나눠 맡길 때', 'step last']])
  ];
  var slides = [F.slide(2, 'gear', '준비물', shots, back, app)];
  P.register(2, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
