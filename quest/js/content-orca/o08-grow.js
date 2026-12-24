/* Step 8: four add-ons in the film, then one to choose in the window. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var MAKE = [966, 482, 150, 56];
  // Looks like a code so it is recognised, but it does not open anything.
  function dark(x, y) {
    var c = [[0, 0], [14, 0], [0, 14]].filter(function (p) { return x >= p[0] - 1 && x <= p[0] + 7 && y >= p[1] - 1 && y <= p[1] + 7; })[0];
    if (!c) return (x * x * 7 + y * 13 + x * y * 5) % 11 < 5;
    var r = Math.max(Math.abs(x - c[0] - 3), Math.abs(y - c[1] - 3));
    return r === 3 || r < 2;
  }
  var qr = '<svg viewBox="0 0 21 21" width="228" height="228" shape-rendering="crispEdges" aria-hidden="true"><path fill="#14181D" d="';
  for (var i = 0; i < 441; i++) if (dark(i % 21, Math.floor(i / 21))) qr += 'M' + i % 21 + ' ' + Math.floor(i / 21) + 'h1v1h-1z';
  qr += '"/></svg>';
  var back = F.crowd('1', ['tank', 'bot', 'phone']) +
    F.slots('2-6', [['clock', '자동화', '때마다', '2-6'], ['bot', '봇', '기억하는', '3-6'], ['phone', '모바일', '밖에서', '5-6'], ['sheet', '주석', '콕 집어', '6']]);
  var app = A.html({
    cards: [{ name: '강릉 여행', who: '파티장', at: '2-6', done: '2-6' }, { name: '여행 비서', who: '봇', at: '3-6', d: 900, done: '3-6' }],
    body: [
      A.text('2', [374, 50], '새 자동화', 0, 'o-tab'), A.field('2', [402, 172, 740, 60], '자동화 이름', '강릉 날씨', 200), A.field('2', [402, 292, 740, 60], '프롬프트', '이번 주말 강릉 날씨를 알려 줘', 450), A.field('2', [402, 412, 740, 60], '일정', '매주 금요일 아침', 700), A.button('2', MAKE, '생성', 700),
      A.text('3', [374, 50], '새 봇', 0, 'o-tab'), A.el('3', 'o-bot', [402, 130, 740, 180], root.QuestRender ? root.QuestRender.sprite('bot', 5) : '', 200), A.text('3', [600, 160], '**여행 비서**', 300), A.text('3', [600, 210, 520], '이름, 메모리, 자동화를 갖춘|나의 AI 팀원입니다.', 450), A.says('3', 330, ['**메모리** 친구 여덟 명, 강릉 1박 2일', '**자동화** 금요일마다 날씨 확인'], 900),
      A.text('5', [374, 50], 'Orca 모바일', 0, 'o-tab'), A.el('5', 'o-qr', [640, 130, 264, 264], qr, 200), A.text('5', [460, 430], 'Orca 모바일 앱으로 이 코드를 스캔하세요.', 500),
      A.text('6', [374, 50], '브라우저', 0, 'o-tab'), A.el('6', 'o-page', [398, 116, 752, 500], '<h4>강릉 1박 2일</h4><p>4월 10일 토요일, 여덟 명</p>', 100), A.el('6', 'o-page-row', [410, 290, 726, 58], '숙소 40만 원, 식비 24만 원', 100), A.el('6', 'o-light', [404, 124, 310, 70], '', 0), A.el('6', 'o-note', [748, 126, 380, 74], '<p class="o-typed" style="--d:1500ms">제목을 더 크게 해 줘.</p>', 1100)
    ]
  });
  var shots = [
    F.loud('익숙해졌다면 본부를 키워요.', '여기부터는 없어도 된다. 앞의 일곱 단계를 몇 번 해 본 뒤에 하나씩 붙인다.',
      [['익숙해졌다면', 'lead'], ['본부를', 'key'], ['**키워요**', 'key']]),
    F.split('자동화는 정한 시간에 저절로 일해요.', '왼쪽 메뉴의 자동화에서 만든다. 1부 7단계의 자동화와 같은 뜻이다.',
      [['정한 때마다', 'lead'], ['저절로', 'key mid'], ['시간이 되면|알아서 시작해요', 'sub']], { cam: [1000, 330, 1.468] }),
    F.split('봇은 이름과 기억이 있는 팀원이에요.', '왼쪽 메뉴의 새 봇에서 만든다. 메신저와 이으면 거기서 부를 수도 있다. 함께 쓰는 사람은 내 권한으로 일을 시키게 되니 믿을 만한 사람만 넣는다.',
      [['기억하는 팀원', 'lead'], ['봇', 'key'], ['내 취향을 기억하고|할 일을 챙겨요', 'sub']], { cam: F.TOP }),
    F.loud('둘 다 내 컴퓨터에서 일해요. 컴퓨터를 끄면 본부도 쉬어요.', '정한 시간에 컴퓨터가 켜져 있어야 한다. 자동화와 봇이 일할 때도 내 사용 한도를 쓴다.',
      [['내 컴퓨터를 끄면', 'lead'], ['본부도 **쉬어요**', 'key']]),
    F.split('휴대폰을 이으면 밖에서도 볼 수 있어요.', '모바일 앱은 아직 시험판이다. 이것도 컴퓨터가 켜져 있어야 한다. 진행 상태를 보고 질문에 대답할 수 있다. 연결한 휴대폰은 내 컴퓨터를 조작할 수 있으니 내 휴대폰만 잇는다. 화면의 무늬는 그림이라 찍히지 않는다.',
      [['밖에서도', 'lead'], ['휴대폰', 'key mid'], ['상태를 보고|질문에 답해요', 'sub']], { cam: [1000, 326, 1.468] }),
    F.split('주석은 고칠 곳을 콕 집어 말하는 방법이에요.', '오르카 안의 브라우저에서 고칠 곳을 누르고 메모를 쓴다. 제목인지 버튼인지 설명하지 않아도 된다.',
      [['여기를 고쳐 줘', 'lead'], ['콕 집어', 'key mid'], ['만든 화면에 바로|메모를 붙여요', 'sub']], { cam: F.TOP })
  ];
  var more = P.window({
    ch: 8, title: '필요한 것만 붙이기', bag: 3, use: [8, 8, 7], equipped: 2,
    say: ['본부 확장창이에요. 모두 오르카에 **이미 들어 있는** 기능이에요.', '말로 적는 **받아쓰기**처럼 몰랐던 기능도 있어요.', '한꺼번에 말고, **귀찮은 일 하나**에 맞는 것만 붙여요.'],
    note: ['네 갈래로 모았다. 질문이 나오면 마우스를 올려 직접 보여 준다. 2026년 12월 24일, 공식 문서와 앱 화면 기준이다.', '기기 안에서 바로 알아듣는 방식은 따로 돈이 들지 않는다. 온라인 방식은 OpenAI 요금이 든다.', '친구들에게 요즘 가장 귀찮은 일 하나를 떠올려 보게 한다. 거기에 맞는 카드를 찾아 보여 준다. 화면에서는 날씨 확인을 자동화에 맡겼다. 금색 구슬이 조금 준 것도 짚는다.'],
    win: [{ tab: 0 }, { tab: 3, at: 'g-voice' }, { tab: 0, at: 'g-auto', on: ['g-auto'] }]
  }, 'more', 'tools', { win: 'grow', roomy: true, mate: 'bot', hint: '하나씩 붙여요', jobsTitle: '덜 귀찮아진 일', jobs: [['금요일마다 날씨 보기', ['g-auto']]] });
  var slides = [F.slide(8, 'grow', '본부 키우기', shots, back, app, { bag: 3 }), more];
  P.register(8, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
