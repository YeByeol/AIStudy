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
        { say: '친구가 물어요. “**MCP**, 그게 뭔데?”', note: '바로 답하지 말고 들어 본 사람이 있는지 묻는다.' },
        { say: '한 줄로 답하면, AI와 내 앱을 **잇는 공통 규격**이에요.', note: '이 한 줄이 이번 단계의 전부다. 약자는 Model Context Protocol이지만 외울 필요는 없다. 여러 회사가 함께 쓰는 공개 표준이다.' },
        { say: '‘공통’이 중요해요. 앱은 달라도 **손잡이가 같아요**.', note: '점선 안을 짚는다. 머리는 앱이고 손잡이가 MCP다. 충전 단자를 하나로 맞춘 것과 비슷하다.' },
        { say: '그래서 AI에게 필요한 앱을 **골라서 쥐여 주면** 돼요.', note: '앱마다 쥐는 법을 새로 배울 필요가 없다. 곧 장비창에서 골라 본다.' }
      ],
      actors: [
        K.who('friend', 300, 13, { on: [1, 2] }), K.tag('친구', 300, { on: [1, 2] }),
        K.who('player', 1620, 13, { on: [1, 2], flip: true }), K.tag('나', 1620, { on: [1, 2], tone: 'me' }),
        K.say('MCP, 그게 뭔데?', 130, 320, 440, { on: [1, 2], tail: 130 }),
        K.say('어… 그러니까…', 1400, 320, 400, { on: [1, 1], tone: 'me', tail: 190 }),
        K.card('**MCP**', 640, 190, 640, { on: [2, 2], cls: 'finale center bare inkless' }),
        K.card('AI와 내 앱을|**잇는 공통 규격**', 640, 330, 640, { on: [2, 2], cls: 'big center', tone: 'ai' }),
        K.who('scribe', 280, 12, { on: 3, hop: 4 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' })
      ].concat(rack, [
        K.box(650, 434, 1170, 118, { on: [3, 3], cls: 'open', still: true }),
        K.chip('MCP = 똑같은 손잡이', 960, 180, { on: [3, 3], tone: 'dark', cls: 'big' }),
        K.say('드라이브, 쥐었어요!', 110, 340, 440, { on: 4, tone: 'ai', tail: 150 })
      ])
    },
    P.window({ ch: 5, place: 5, equipped: 2, bag: [3, 3, 3, 4, 4, 4, 9, 3],
      say: ['장비창이에요. AI에게 쥐여 줄 **앱과 도구**가 분야별로 있어요.', '구글 드라이브예요. 예산표를 **내려받지 않아도** 돼요.', '**장착!** 막혀 있던 예산표가 열렸어요.', '메일과 일정, 디자인 앱도 **똑같이** 쥐여 줘요.', '**AI 브라우저**는 웹사이트를 대신 열고 눌러 줘요.', '**데이터베이스**나 배포는 앱을 만들 때 쓰는 장비예요.', '좋아 보인다고 다 들면, **가방이 무거워져요**.', '**오늘 쓸 것만** 들면 가볍고 덜 헷갈려요.'],
      note: ['MCP로 잇는 도구를 아홉 분야로 모았다. AI 브라우저와 컴퓨터 조작처럼 앱으로 쓰는 것도 함께 넣었고, 설명 창에 종류를 적어 두었다. 질문이 나오면 마우스를 올려 보여 준다. 2026년 12월 24일 기준이다.', '“이런 일에” 줄은 그대로 AI에게 할 수 있는 부탁이다. ChatGPT에도 같은 앱이 있지만 요금제에 따라 되는 일이 다르다.', '오른쪽 여행 준비 줄과 위쪽 다섯 번째 칸이 함께 바뀐다. 실제로는 로그인하고 허락하는 순서가 한 번 있다. 다음 장면에서 본다.', '손잡이가 같기 때문이다. 보내기는 매번 승인 창을 읽고 누르고, 지우기는 처음부터 막아 둔다.', 'ego lite, Dia, Aside 같은 앱이다. 내 로그인을 함께 쓰는 것이 많다. 결제와 비밀번호는 맡기지 않는다.', '자료를 표로 쌓아 두는 곳이 데이터베이스, 만든 것을 인터넷에 올리는 일이 배포다. 지금 필요 없으면 이름만 듣고 넘어가도 된다. 3부 웹과 앱 공방에서 다시 만난다.', '켜 둔 연결은 대화 공간을 차지한다. 왼쪽 구슬이 차오르는 것을 짚는다. 앱에 따라 필요한 것만 골라 불러와서 부담을 줄이기도 한다. 구슬은 그림이고 실제 수치가 아니다.', '지우지 않아도 된다. 대화마다 스위치만 끄면 된다. 오래 안 쓸 연결은 해제한다.'],
      win: [
        { tab: 0 }, { tab: 0, at: 'google-drive' }, { tab: 0, at: 'google-drive', on: ['google-drive'] }, { tab: 2, at: 'canva', on: ['google-drive', 'gmail-calendar', 'canva'] },
        { tab: 7, at: 'ego-lite', on: ['google-drive', 'gmail-calendar', 'canva'] }, { tab: 5, all: true, on: ['google-drive', 'gmail-calendar', 'canva'] },
        { tab: 0, on: ['google-drive', 'gmail-calendar', 'canva', 'notion', 'figma', 'exa', 'blender-mcp', 'elevenlabs', 'supabase-mcp', 'vercel-mcp'] }, { tab: 0, on: ['google-drive'] }] },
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
        { say: '돈은 **이은 앱**에서 달라져요. 앱마다 무료 한도가 있어요.', note: '드라이브, Gmail, 캘린더, Microsoft 365는 연결에 따로 돈이 들지 않는다. 피그마 무료는 한 달에 스무 번까지 읽는다. 감마의 무료 크레딧은 가입할 때 한 번만 준다. Higgsfield는 연결해서 만들 때마다 크레딧이 든다. 2026년 12월 22일에 공식 문서로 확인했다.' },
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
        { say: '스킬만 있으면, 양식은 맞는데 **예산을 몰라요**.', note: '부탁은 하나다. "우리 모임 양식으로 여행 안내문 써 줘." 스킬은 4단계에서 장착한 설명서다.' },
        { say: 'MCP만 있으면, 예산은 맞는데 **양식이 제멋대로**예요.', note: '드라이브의 예산표는 읽었지만 우리 모임이 쓰는 순서를 모른다.' },
        { say: '스킬은 **하는 방법**, MCP는 **앱을 쥐는 손잡이**. 둘은 짝이에요.', note: '둘 중 무엇이 더 좋은지 고르는 것이 아니다. 방법을 모르면 스킬, 자료에 못 닿으면 MCP다.' }
      ],
      actors: [].concat(
        column(80, '스킬만', ['skillbook'], '얘들아, 강릉 가자!|4월 10일 토요일 출발|숙소, 식비 ~~모름~~|세면도구 챙겨 와!', 'bad', 1),
        column(690, 'MCP만', ['weapon-drive'], '여행 관련 내용입니다|숙소 40만 식비 24만|~~날짜 빠짐~~|~~순서 뒤죽박죽~~', 'bad', 2),
        column(1300, '둘 다', ['skillbook', 'weapon-drive'], '얘들아, 강릉 가자!|4월 10일 토요일 출발|숙소 40만 식비 24만|세면도구 챙겨 와!', 'ok', 3)
      )
    },
    {
      id: 's05-need', chapter: 5, kind: 'need', title: '나에게 필요할까?', equipped: 0, bag: 3,
      data: {
        yes: ['같은 앱에서 자주 복사해 붙인다', '파일이 자꾸 바뀐다', '여러 앱의 내용을 모아야 한다'],
        no: ['어쩌다 한 번이다: 파일 첨부로 충분', '앱을 안 봐도 되는 질문이다', '회사가 연결을 허락하지 않았다'],
        tips: [['잘 쓰는 법', '읽기 권한부터 열고, 보내기는 매번 승인하고, 지우기는 막아 둬요'], ['아끼는 법', '대화마다 쓸 연결만 켜고, 오래 안 쓰면 해제해요']]
      },
      beats: [
        { say: '이럴 때 필요해요', note: '자기 일에 해당하는 줄이 있는지 각자 떠올리게 한다.' },
        { say: '이러면 없어도 돼요', note: '없어도 된다는 말이 중요하다. 모두가 모든 장비를 들 필요는 없다.' },
        { say: '고수의 공략', note: '받은 문서나 메일 속에 숨은 지시를 AI가 따를 수 있다. 그래서 보내기는 승인 창을 읽고 누르고, 지우기는 막아 둔다. 다음 예고: “앱까지 열어 주었으니, 통째로 맡길 수는 없을까요?”' }
      ]
    }
  ];

  (root.QuestContentChapters = root.QuestContentChapters || [])[5] = slides;
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
