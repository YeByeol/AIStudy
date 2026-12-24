/* Step 2: the app, an account, chat mode, one skill and Git. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var PANEL = [140, 60, 894, 520], OS = [200, 200, 774, 74], CHATUI = [200, 200, 370, 250], SKILL = [806, 236, 180, 64];
  var back = F.crowd('1', ['phone', 'coin', 'skillbook', 'flag']) +
    F.slots('2-7', [['phone', '오르카 앱', '무료', '2-7', 'ok'], ['coin', 'AI 계정', '사용료는 따로', '3-7'], ['skillbook', '나눠 맡기기 스킬', '한 번만 설치', '6-7'], ['flag', 'Git', '저장 지점 기록', '7']]);
  function sheet(at, title) { return A.el(at, 'o-dialog flat', PANEL, '<h3>' + title + '</h3>', 100); }
  var app = A.html({
    body: [
      A.el('2-7', 'o-shade solid', [0, 50, 1174, 590], ''),
      sheet('2', 'orca.dev에서 내려받기'), A.row('2', OS, '**윈도우**'), A.row('2', [200, 290, 774, 74], '**맥**'), A.row('2', [200, 380, 774, 74], '**리눅스**'),
      sheet('3', '에이전트'), A.text('3', [384, 112], '시스템에서 감지됨', 0, 'dim'), A.row('3', [200, 200, 774, 74], '**Claude**', 'ok'), A.row('3', [200, 290, 774, 74], '**Codex**', 'ok'), A.row('3', [200, 380, 774, 74], '**Antigravity**', 'ok'),
      sheet('4', '어디에서 열까요?'), A.el('4', 'o-pick', CHATUI, '<b>채팅 UI</b><span>말풍선으로 이야기해요</span>'), A.el('4', 'o-pick', [604, 200, 370, 250], '<b>CLI</b><span class="mono">명령어를 직접 써요</span>'),
      sheet('5', 'Yolo 모드'), A.toggle('5', 910, 150, false), A.text('5', [200, 200, 774], '에이전트가 묻지 않고 명령을 실행하고|파일을 편집해요.'), A.text('5', [200, 320, 774], '**신뢰할 수 있는 프로젝트에서만 사용하세요.**', 500),
      sheet('6', '설정'), A.row('6', [200, 210, 774, 116], '**오케스트레이션 스킬**|에이전트가 서로 일을 나눠요', 'tall'), A.button('6', SKILL, '스킬 설치'),
      sheet('7', '쓰던 AI에게 이렇게 말해요'), A.row('7', [200, 200, 774, 74], '**Git이 있는지 보고, 없으면 설치해 줘.**', 'field', 400), A.row('7', [200, 300, 774, 74], '**Git** 설치됨', 'ok', 1500), A.text('7', [200, 420, 774], '무료이고, 한 번만 설치하면 돼요.', 1800)
    ]
  });
  var shots = [
    F.loud('시작하기 전에 준비물 네 가지를 챙겨요.', '앱, 계정, 스킬, Git이다. 앱은 오르카, 계정은 이미 쓰고 있는 AI 계정이다.',
      [['시작하기 전에', 'lead'], ['준비물', 'key'], ['**네 가지**', 'key']]),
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
    F.split('넷째는 저장 지점을 기록하는 Git이에요. 설치도 AI에게 부탁해요.', 'Git은 깃이라고 읽는다. 이미 설치된 컴퓨터도 많다. 쓰던 Claude Code나 Codex에게 화면의 말을 그대로 하면 된다. 설치 허락을 묻는 창이 뜨면 이름을 읽고 누른다. 무엇에 쓰는지는 3단계에서 본다.',
      [['넷째', 'lead'], ['Git', 'key'], ['깃이라고 읽어요|3단계에서 써요', 'sub']], { cam: F.ALL })
  ];
  var IDS = ['h-claude-code', 'h-codex', 'h-antigravity-cli', 'sk-orchestration', 'sk-cli'];
  var kit = P.window({
    ch: 2, title: 'AI와 스킬 고르기', bag: [1, 1, 1, 1, 2, 2, 2], equipped: 4,
    say: ['준비물창이에요. 오르카가 부를 수 있는 **AI와 스킬**이에요.', '올려 보면 **무엇을 하는 AI**인지, 요금은 얼마인지 나와요.', '누르면 장착. **하나만 있어도** 방 하나를 맡길 수 있어요.', '둘을 더하면 **서로 다른 AI**에게 나눌 준비가 돼요.', '**오케스트레이션 스킬**까지 있어야 셋에게 나눠 맡겨요.', '**오르카 조종** 스킬이 있으면 방 여는 일도 말로 시켜요.', '두뇌를 골라 끼우는 AI도 있어요. **익숙해진 뒤에** 봐요.'],
    note: ['오르카는 설치된 AI를 스스로 찾는다. 여기 모은 것은 그 가운데 많이 쓰는 열여덟 가지다. 2026년 12월 24일 기준이다.', '요금은 AI 회사에 내는 값이다. 오르카 값이 아니다.', '이미 요금을 내고 있는 AI 하나면 시작할 수 있다. 오른쪽 할 수 있는 일이 막힘에서 됨으로 바뀌는 것을 짚는다.', '셋 다 있을 필요는 없다. 둘로도 나눠 맡길 수 있다.', '이 스킬은 설정에서 버튼으로 설치한다. 4단계에서 바로 쓴다.', 'AI가 오르카를 대신 움직이게 해 주는 스킬이다. 방을 새로 여는 부탁을 말로 할 수 있다.', '프로그램은 무료여도 두뇌를 쓰는 값이 따로 드는 것이 많다. 궁금한 것 하나만 올려서 보여 준다.'],
    win: [{ tab: 0 }, { tab: 0, at: IDS[0] }, { tab: 0, at: IDS[0], on: IDS.slice(0, 1) }, { tab: 0, at: IDS[2], on: IDS.slice(0, 3) }, { tab: 2, at: IDS[3], on: IDS.slice(0, 4) }, { tab: 2, at: IDS[4], on: IDS }, { tab: 1, all: true, on: IDS }]
  }, 'kit', 'tools', { win: 'aide', roomy: true, mate: 'tank', hint: '하나만 있어도 시작해요', jobsTitle: '할 수 있는 일', jobs: [['방 하나 맡기기', [IDS[0]]], ['셋에게 나눠 맡기기', IDS.slice(1, 4)], ['말로 방 열기', [IDS[4]]]] });
  var slides = [F.slide(2, 'gear', '준비물', shots, back, app, { bag: 1 }), kit];
  P.register(2, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
