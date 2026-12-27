/* Step 5: 장비창 = MCP. Facts: docs/brainstorm/2026-12-22-real-app-ui.md, 2026-12-24-tool-map.md. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');

  var HEADS = [['weapon-drive', '드라이브'], ['weapon-notion', '노션'], ['weapon-mail', '메일'], ['weapon-calendar', '캘린더']];
  var rack = [];
  HEADS.forEach(function (h, i) {
    var x = 690 + i * 290;
    rack.push(K.item(h[0], x, 330, 9, { on: [3, 4], at: i ? { 4: { o: 0.35 } } : { 4: { x: 440, y: 440 } } }));
    rack.push(K.chip(h[1], x + 108, 565, { on: [3, 4], cls: 'mid', at: i ? { 4: { o: 0.35 } } : { 4: { o: 0 } } }));
  });

  // One column: gear on top, a paper under it. A lower top leaves room for the slide title.
  function column(x, name, gear, lines, tone, on, top) {
    var y = top || 40, out = [K.box(x, y, 540, 630 - y, { on: on, cls: 'col', still: true })];
    gear.forEach(function (g, i) { out.push(K.item(g, x + 270 - gear.length * 80 + i * 160, y + 16, 6.5, { on: on })); });
    out.push(K.card('**' + name + '**', x + 20, y + 178, 500, { on: on, cls: 'bare center big' }));
    out.push(K.card(lines, x + 40, y + 274, 460, { on: on, tone: tone }));
    return out;
  }

  var slides = [
    {
      id: 's05-ask', chapter: 5, place: 5, kind: 'play', title: 'MCP가 뭐야?', bag: 2,
      beats: [
        { say: '친구가 **드라이브에 예산표**를 올렸어요. AI가 직접 볼 수 있을까요?', note: '모임 양식은 스킬로 정했다. 이제 회비가 맞는지 최신 표를 보고 확인하려 한다.' },
        { say: 'AI가 여러 앱과 연결될 때 쓰는 **공통 규격**이 MCP예요.', note: '이 한 줄이 이번 단계의 전부다. 약자는 Model Context Protocol이지만 외울 필요는 없다. 여러 회사가 함께 쓰는 공개 표준이다.' },
        { say: '‘공통’이 중요해요. 앱은 달라도 **손잡이가 같아요**.', note: '점선 안을 짚는다. 머리는 앱이고 손잡이가 MCP다. 충전 단자를 하나로 맞춘 것과 비슷하다.' },
        { say: '그래서 AI에게 필요한 앱을 **골라서 쥐여 주면** 돼요.', note: '앱마다 쥐는 법을 새로 배울 필요가 없다. 곧 장비창에서 골라 본다.' }
      ],
      actors: [
        K.who('friend', 300, 13, { on: [1, 2] }), K.tag('친구', 300, { on: [1, 2] }),
        K.who('player', 1620, 13, { on: [1, 2], flip: true }), K.tag('나', 1620, { on: [1, 2], tone: 'me' }),
        K.say('예산표 정리했어!|보내 줄까?', 130, 320, 440, { on: [1, 2], tail: 130 }),
        K.say('직접 읽게|연결해 볼까?', 1400, 320, 400, { on: [1, 1], tone: 'me', tail: 190 }),
        K.card('**MCP**', 640, 190, 640, { on: [2, 2], cls: 'finale center bare inkless' }),
        K.card('AI와 내 앱을|**잇는 공통 규격**', 640, 330, 640, { on: [2, 2], cls: 'big center', tone: 'ai' }),
        K.who('scribe', 280, 12, { on: 3, hop: 4 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' })
      ].concat(rack, [
        K.box(650, 434, 1170, 118, { on: [3, 3], cls: 'open', still: true }),
        K.chip('MCP = 똑같은 손잡이', 960, 180, { on: [3, 3], tone: 'dark', cls: 'big' }),
        K.say('드라이브, 쥐었어요!', 110, 340, 440, { on: 4, tone: 'ai', tail: 150 })
      ])
    },
    P.window({ ch: 5, place: 5, equipped: 2, bag: [3, 3, 3],
      say: ['여행 예산표는 **구글 드라이브**에 있어요. 아직 열 수 없네요.', '예산표를 보려면 **읽기 권한**이 필요해요.', '드라이브를 연결하니 **예산표 열어 보기**가 가능해졌어요.'],
      note: ['여기서는 예산표를 내려받거나 대화에 올리지 않았다.', '무엇에 접근하는지 확인하고 필요한 범위만 허용한다.', '게임에서는 장착으로 표현했다. 실제 앱에서는 계정을 연결하고 쓸 도구를 켠다.'],
      win: [{ tab: 0 }, { tab: 0, at: 'google-drive' }, { tab: 0, at: 'google-drive', on: ['google-drive'] }] },
      'window', 'tools', { win: 'gear', hint: '아직 맨손이에요', jobs: [['예산표 열어 보기', ['google-drive']], ['모이는 날 잡기', ['gmail-calendar']], ['초대 카드 만들기', ['canva']]] }),
    {
      id: 's05-real', chapter: 5, place: 5, kind: 'play', title: '실제 앱에서는: 커넥터', equipped: 0, bag: 3,
      beats: [
        { say: 'Claude에는 MCP 대신 **커넥터**라고 적혀 있어요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Claude 화면이다. 처음 한 번은 커넥터 관리에서 연결을 누르고 로그인한다. ChatGPT에서는 설정의 플러그인에서 앱을 연결한다.' },
        { say: '쓸 앱의 **스위치를 켜면** 장착한 거예요.', note: '연결해 두었어도 이 대화에서 꺼져 있으면 쓰지 못한다.' },
        { say: '어디까지 맡길지는 **도구 권한**에서 정해요.', note: '읽기는 항상 허용, 만들기는 항상 묻기, 지우기는 차단으로 시작하면 무난하다. 이 창은 커넥터 관리에서 앱을 고른 뒤 나온다. 선택지 이름은 계정에 따라 다를 수 있다.' },
        { say: '답을 받으면 **도구를 쓴 기록**이 있는지 보세요.', note: '기록이 없으면 열어 본 것이 아니다. 파일이 바뀐 것을 저절로 알아차리지는 않는다. 다시 물으면 그때의 파일을 새로 연다. 기록의 모양과 문구는 단순하게 그린 예시다.' }
      ],
      actors: [
        K.item('weapon-drive', 90, 110, 9, { at: { 3: { x: 150, y: 330, s: 1.25 } } }), K.item('weapon-notion', 340, 110, 9, { at: { 2: { o: 0.35 }, 3: { o: 0 } } }), K.item('weapon-mail', 590, 110, 9, { at: { 2: { o: 0.35 }, 3: { o: 0 } } }),
        K.card('**장비창에서는**|쓸 장비를 골라 장착해요', 60, 420, 700, { on: [1, 1], tone: 'me' }), K.pin(1, 736, 398, { on: [1, 1] }),
        K.card('**드라이브만 켰어요**|나머지는 이 대화에서 쉬어요', 60, 420, 700, { on: [2, 2], tone: 'ok' }), K.pin(2, 736, 398, { on: [2, 2] }),
        K.card('**읽기는 바로, 지우기는 막기**', 60, 120, 700, { on: [3, 3], tone: 'me' }), K.item('lock', 500, 370, 11, { on: [3, 3] }), K.pin(3, 736, 98, { on: [3, 3] }),
        K.card('**직접 열어 본 예산표**|바뀌면 다시 물어봐요', 60, 120, 700, { on: 4, tone: 'ok' }), K.line(420, 460, 500, 460, { on: 4, tone: 'ok' }), K.item('sheet', 520, 350, 11, { on: 4 }), K.pin(4, 736, 98, { on: 4 }),
        K.app({ app: 'Claude', path: '새 채팅', body: [
            { k: 'me', t: '드라이브에서 예산표 찾아 줘', on: 4 },
            { k: 'row', icon: '✓', t: 'Google Drive 사용', sub: '파일 검색, 예산표.xlsx 읽기', tone: 'ok', on: 4, pin: 4 },
            { k: 'ai', t: '예산표를 찾았어요. 숙소 40만 원, 식비 24만 원이에요.', on: 4 },
            { k: 'input', t: '드라이브에서 예산표 찾아 줘', chips: [{ t: '+', hot: 1 }], on: [1, 3], swap: true },
            { k: 'input', t: ' ', chips: ['+'], on: 4, swap: true }
          ],
          pops: [
            { x: 40, y: 110, w: 330, on: [1, 2], pin: 1, items: [{ k: 'row', t: '커넥터 ▸' }] },
            { x: 400, y: 90, w: 540, on: [1, 2], pin: 2, items: [{ k: 'row', t: 'Google Drive', tog: 2 }, { k: 'row', t: 'Notion', tog: false }, { k: 'row', t: 'Gmail', tog: false }] },
            { x: 170, y: 90, w: 780, on: [3, 3], pin: 3, t: 'Google Drive 도구 권한', items: [{ k: 'row', t: '파일 찾기', val: '항상 허용', tone: 'ok' }, { k: 'row', t: '파일 만들기', val: '항상 묻기' }, { k: 'row', t: '파일 지우기', val: '차단됨', tone: 'bad' }] }
          ] })
      ]
    },
    // What costs money. Facts: docs/brainstorm/2026-12-22-price-check.md
    {
      id: 's05-cost', chapter: 5, place: 5, kind: 'play', title: 'MCP는 공짜예요?', equipped: 0, bag: 3,
      beats: [
        { say: 'MCP라는 **손잡이는 무료**예요. 누구나 쓰는 공개 규격이에요.', note: '“MCP는 유료예요?”라는 질문에는 셋으로 나눠 답한다. 손잡이, 이은 앱, AI 요금제다. 첫째, 규격은 공개되어 있어 돈이 들지 않는다.' },
        { say: '돈은 **이은 앱**에서 달라져요. 앱마다 무료 한도가 있어요.', note: '드라이브, Gmail, 캘린더, Microsoft 365는 연결에 따로 돈이 들지 않는다. 피그마 무료는 한 달에 스무 번까지 읽는다. 감마의 무료 크레딧은 가입할 때 한 번만 준다. Higgsfield는 연결해서 만들 때마다 크레딧이 든다. 2026년 12월 25일에 공식 문서로 확인했다.' },
        { say: '**내 AI 요금제**도 봐요. 무료로는 못 잇는 앱도 있어요.', note: 'Claude 기준이다. 목록에 있는 커넥터는 대부분 무료 요금제에서도 연결된다. Slack은 팀과 기업 요금제에서만 된다. 목록에 없는 것을 직접 넣는 일은 무료에서 하나까지다. ChatGPT는 앱과 요금제, 지역마다 달라서 앱에서 확인한다.' },
        { say: '잇기 전에 **앱 요금과 AI 요금제**, 이 둘만 확인해요.', note: '연결이 무료여도 AI가 읽은 만큼 내 사용량은 준다. 장비창의 요금 표시는 이 둘을 함께 본 결과다. 요금은 자주 바뀌니 돈을 내기 전에 앱에서 다시 본다.' }
      ],
      actors: [].concat(
        column(80, '손잡이(MCP)', ['weapon-handle'], '무료로 공개된 규격|쥐는 값은 없어요', 'ok', 1, 110),
        column(690, '이은 앱', ['weapon-drive', 'weapon-figma'], '**무료**  드라이브, Gmail|**한도**  노션, 피그마|**크레딧**  감마', 'me', 2, 110),
        column(1300, 'AI 요금제', ['coin'], '**대부분**  무료도 돼요|**Slack**  팀·기업만|**직접 넣기**  무료는 하나', 'ai', 3, 110)
      )
    },
    {
      id: 's05-pair', chapter: 5, place: 5, kind: 'play', title: '', equipped: 0, bag: 3,
      beats: [
        { say: '스킬만으로는 **최신 예산표**를 읽을 수 없어요.', note: '4월 10일 강릉 여행, 여덟 명의 안내문을 다시 써 달라고 한다. 이번 회비는 드라이브의 예산표로 계산해 달라는 조건을 더했다.' },
        { say: '연결해서 표를 읽었어요. **64만 원을 여덟 명**이 나누면 얼마죠?', note: '드라이브의 예산표는 읽었지만 우리 모임이 쓰는 순서를 모른다.' },
        { say: '표에서 계산한 **한 사람 8만 원**을 우리 양식에 넣었어요.', note: '둘 중 무엇이 더 좋은지 고르는 것이 아니다. 방법을 모르면 스킬, 자료에 못 닿으면 MCP다.' }
      ],
      actors: [].concat(
        column(80, '스킬만', ['skillbook'], '얘들아, 강릉 가자!|4월 10일 토요일 출발|회비는 ~~확인 필요~~|세면도구랑 겉옷 챙겨 와!', 'bad', 1),
        column(690, 'MCP만', ['weapon-drive'], '숙소 40만 원|식비 24만 원|합계 64만 원|한 사람 8만 원', 'ai', 2),
        column(1300, '둘 다', ['skillbook', 'weapon-drive'], '얘들아, 강릉 가자!|4월 10일 토요일 출발|회비는 한 사람 8만 원.|세면도구랑 겉옷 챙겨 와!', 'ok', 3)
      )
    },
    {
      id: 's05-need', chapter: 5, kind: 'need', title: '나에게 필요할까?', equipped: 0, bag: 3,
      data: {
        yes: ['같은 앱에서 자주 복사해 붙인다', '파일이 자꾸 바뀐다', '여러 앱의 내용을 모아야 한다'],
        no: ['한 번만 파일을 첨부하면 된다', '앱을 안 봐도 되는 질문이다', '회사가 연결을 허락하지 않았다'],
        tips: [['잘 쓰는 법', '읽기 권한부터 열고, 보내기는 매번 승인하고, 지우기는 막아 둬요'], ['아끼는 법', '대화마다 쓸 연결만 켜고, 오래 안 쓰면 해제해요']]
      },
      beats: [
        { say: '한 번이면 **파일 첨부**, 자주 바뀌는 표라면 **읽기 연결**부터 생각해요.', note: '자료 속 지시를 그대로 따르지 않도록 결과를 확인한다. 보내기는 매번 승인하고 삭제는 직접 한다. 숙소에 쓸 돈을 알았으니 이제 후보 찾기도 맡겨 보자.' }
      ]
    }
  ];

  (root.QuestContentChapters = root.QuestContentChapters || [])[5] = slides;
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
