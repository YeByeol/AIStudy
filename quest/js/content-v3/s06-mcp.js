/* v3 step 6: 무기 상점 = MCP. Facts: docs/brainstorm/2026-12-22-mcp-shop.md, 2026-12-22-real-app-ui.md. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var SHOPS = root.QuestShops || require('./shops.js'), it = SHOPS.item;

  var TABS = [
    { name: '문서·파일', items: [
      it('drive', 'weapon-drive', 'Google Drive', '내 드라이브의 파일을 **찾고 읽어요**.', '지난달 회의록에서 정한 일만 뽑아 줘', '문서 속 그림은 못 읽고 글자만 읽어요'),
      it('notion', 'weapon-notion', 'Notion', '노션 페이지를 **찾고 고쳐요**.', '할 일 페이지에서 마감 지난 것만 골라 줘', '팀 페이지는 고칠 내용을 먼저 보여 달라고 해요'),
      it('office', 'weapon-office', 'Microsoft 365', '원드라이브와 아웃룩을 **함께 열어요**.', '원드라이브에서 발표 자료 최신본 찾아 줘', '회사와 학교 계정은 관리자가 먼저 허락해야 해요')
    ] },
    { name: '메일·일정·대화', items: [
      it('mail', 'weapon-mail', 'Gmail', '메일을 찾고 **답장 초안**을 써요.', '교수님 메일에 답장 초안만 써 줘', '보내기 전에 받는 사람을 직접 확인해요'),
      it('calendar', 'weapon-calendar', 'Google Calendar', '일정을 보고 **빈 시간**을 찾아요.', '다음 주에 셋이 다 되는 한 시간 찾아 줘', '초대와 삭제는 다른 사람 일정도 바꿔요'),
      it('slack', 'weapon-slack', 'Slack', '긴 대화방에서 **필요한 말만** 찾아요.', '어제 팀 채널에서 내가 할 일만 뽑아 줘', '팀 관리자가 먼저 켜 줘야 해요')
    ] },
    { name: '디자인·발표', items: [
      it('canva', 'weapon-poster', 'Canva', '포스터와 카드의 **시안**을 만들어요.', '동아리 모집 포스터 시안 만들어 줘', '날짜와 글자는 내보내기 전에 확인해요'),
      it('gamma', 'weapon-stage', 'Gamma', '글을 **발표 자료**로 바꿔요.', '이 보고서로 8장짜리 발표 자료 만들어 줘', '만들 때마다 크레딧이 줄어요. 목차부터 정해요'),
      it('figma', 'weapon-figma', 'Figma', '화면 디자인을 읽고 **흐름도**를 그려요.', '과제 진행 순서를 흐름도로 그려 줘', '디자이너용이라 필요할 때만 켜요')
    ] }
  ];
  var ALL = ['drive', 'mail', 'calendar', 'notion', 'slack', 'canva', 'gamma'];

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
      id: 's06-ask', chapter: 6, place: 5, kind: 'play', title: 'MCP가 뭐야?', bag: 2,
      beats: [
        { say: '친구가 물어요. “**MCP**, 그게 뭔데?”', note: '바로 답하지 말고 들어 본 사람이 있는지 묻는다.' },
        { say: '한 줄로 답하면, AI와 내 앱을 **잇는 공통 규격**이에요.', note: '이 한 줄이 이번 단계의 전부다. 약자는 Model Context Protocol이지만 외울 필요는 없다. 여러 회사가 함께 쓰는 공개 표준이다.' },
        { say: '‘공통’이 중요해요. 앱은 달라도 **손잡이가 같아요**.', note: '점선 안을 짚는다. 머리는 앱이고 손잡이가 MCP다. 충전 단자를 하나로 맞춘 것과 비슷하다.' },
        { say: '그래서 AI에게 필요한 앱을 **골라서 쥐여 주면** 돼요.', note: '앱마다 쥐는 법을 새로 배울 필요가 없다. 이 단계의 게임은 무기 상점이다.' }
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
    {
      id: 's06-game', chapter: 6, place: 5, kind: 'play', title: '같은 일, 무기가 있고 없고', bag: [2, 3, 4, 3, 3],
      beats: [
        { say: '맨손의 AI는 내 드라이브에 **손이 안 닿아요**.', note: '강릉 여행 예산표를 봐 달라고 했다. AI는 말은 잘하지만 파일은 못 연다.' },
        { say: '그래서 내가 **찾고, 내려받고, 올려 줘요**.', note: '한 번이면 할 만하다. 그래서 가끔 하는 일이라면 파일 첨부로도 충분하다.' },
        { say: '그런데 예산이 바뀌면, **처음부터 또** 날라야 해요.', note: 'AI가 보고 있는 것은 아까 올린 옛날 파일이다. 옛 파일과 새 파일이 가방에 함께 쌓인다.' },
        { say: '무기를 쥐면, AI가 **직접 열어 봐요**.', note: '내가 나르던 길을 AI가 간다. 연결하고 허락하는 것은 처음에 내가 한다.' },
        { say: '파일이 바뀌어도 **다시 물어보기만** 하면 돼요.', note: '저절로 알아차리는 것은 아니다. 다시 물으면 그때의 파일을 새로 연다.' }
      ],
      actors: [
        K.who('player', 260, 11, { at: { 2: { x: 1180, y: 407 }, 4: { x: 128, y: 407 } } }), K.tag('나', 260, { tone: 'me', at: { 2: { x: 1312 }, 4: { x: 260 } } }),
        K.who('scribe', 800, 12), K.tag('AI 동료', 800, { tone: 'ai' }),
        K.item('folder', 1520, 410, 11), K.tag('내 드라이브', 1652, { tone: 'ok' }),
        K.say('예산표 좀 봐 줘', 90, 350, 350, { on: [1, 1], tone: 'me', tail: 150 }),
        K.say('파일을 올려 주세요', 620, 330, 420, { on: [1, 1], tone: 'ai', tail: 160 }),
        K.line(980, 560, 1480, 560, { on: [1, 1], tone: 'bad', dash: true }), K.chip('못 닿아요', 1140, 455, { on: [1, 1], tone: 'bad' }),
        K.chip('① 찾기', 1560, 330, { on: [2, 3], tone: 'me' }), K.chip('② 내려받기', 1230, 330, { on: [2, 3], tone: 'me' }), K.chip('③ 올리기', 950, 330, { on: [2, 3], tone: 'me' }),
        K.item('sheet', 1000, 470, 6, { on: [2, 3], at: { 3: { x: 560, y: 470 } } }),
        K.chip('옛날 파일', 460, 380, { on: [3, 3], tone: 'bad' }),
        K.chip('숙소 예산이 바뀜!', 1520, 230, { on: [3, 3], tone: 'bad' }),
        K.chip('또 한 번', 1090, 230, { on: [3, 3], tone: 'bad' }),
        K.item('weapon-drive', 960, 440, 8, { on: 4 }),
        K.line(1160, 560, 1490, 560, { on: 4, tone: 'ok' }), K.chip('직접 열기', 1215, 455, { on: 4, tone: 'ok' }),
        K.say('숙소 40만, 식비 24만 원!', 520, 330, 540, { on: [4, 4], tone: 'ai', tail: 260 }),
        K.say('방금 바뀐 것까지 읽었어요', 520, 330, 560, { on: 5, tone: 'ai', tail: 260 }),
        K.say('예산표 다시 봐 줘', 80, 350, 390, { on: 5, tone: 'me', tail: 150 })
      ]
    },
    {
      id: 's06-shop', chapter: 6, place: 5, kind: 'shop', title: '무기 상점', equipped: 2, data: { tabs: TABS },
      beats: [
        { say: '무기 상점이에요. **내 일이 쌓인 앱**부터 보면 돼요.', note: '갈래는 셋이다. 질문이 나오면 물건을 눌러 보여 준다. 다음 화살표를 누르면 정해진 순서로 돌아온다. 2026년 12월, 공식 문서 기준이다.', shop: { tab: 0, pick: 'notion', on: [] } },
        { say: '문서를 자주 찾는다면, **드라이브**부터.', note: '"이런 일에" 줄은 그대로 AI에게 할 수 있는 부탁이다. ChatGPT에도 같은 앱이 있지만 요금제에 따라 되는 일이 다르다.', shop: { tab: 0, pick: 'drive', on: [] } },
        { say: '**장착!** 이제 AI가 드라이브를 열 수 있어요.', note: '위쪽 막대의 여섯 번째 칸도 채워졌다.', shop: { tab: 0, pick: 'drive', on: ['drive'] } },
        { say: '메일도, 일정도 **똑같은 방법**으로 쥐여 줘요.', note: '손잡이가 같기 때문이다. 보내기나 지우기가 있는 무기는 승인 창을 읽고 누른다.', shop: { tab: 1, pick: 'mail', on: ['drive', 'mail'] } },
        { say: '좋아 보인다고 다 들면, **가방이 무거워져요**.', note: '켜 둔 연결은 대화 공간을 차지한다. Claude의 기본 설정은 필요한 것을 골라 불러와서 부담을 줄여 준다. 막대는 이해를 돕는 그림이고 실제 수치가 아니다.', shop: { tab: 2, pick: 'gamma', on: ALL } },
        { say: '**오늘 쓸 것만** 들면 가볍고 덜 헷갈려요.', note: '지우지 않아도 된다. 대화마다 스위치만 끄면 된다. 오래 안 쓸 연결은 해제한다.', shop: { tab: 0, pick: 'drive', on: ['drive'] } }
      ]
    },
    {
      id: 's06-real', chapter: 6, place: 5, kind: 'play', title: '실제 앱에서는: 커넥터', equipped: 0, bag: 3,
      beats: [
        { say: 'Claude에는 MCP 대신 **커넥터**라고 적혀 있어요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Claude 화면이다. 처음 한 번은 커넥터 관리에서 연결을 누르고 로그인한다. ChatGPT에서는 설정의 플러그인에서 앱을 연결한다.' },
        { say: '쓸 앱의 **스위치를 켜면** 장착한 거예요.', note: '연결해 두었어도 이 대화에서 꺼져 있으면 쓰지 못한다.' },
        { say: '어디까지 맡길지는 **도구 권한**에서 정해요.', note: '읽기는 항상 허용, 만들기는 항상 묻기, 지우기는 차단으로 시작하면 무난하다. 이 창은 커넥터 관리에서 앱을 고른 뒤 나온다. 선택지 이름은 계정에 따라 다를 수 있다.' },
        { say: '답을 받으면 **도구를 쓴 기록**이 있는지 보세요.', note: '기록이 없으면 열어 본 것이 아니다. 기록의 모양과 문구는 단순하게 그린 예시다.' }
      ],
      actors: [
        K.item('weapon-drive', 80, 150, 8, { at: { 2: { x: 330, y: 440 } } }), K.item('weapon-notion', 310, 150, 8, { at: { 2: { o: 0.35 } } }), K.item('weapon-mail', 540, 150, 8, { at: { 2: { o: 0.35 } } }),
        K.pin(1, 740, 130, { on: [1, 1] }), K.pin(2, 520, 420, { on: [2, 2] }),
        K.who('scribe', 220, 9), K.tag('AI 동료', 220, { tone: 'ai' }),
        K.item('lock', 600, 430, 9, { on: [3, 3] }), K.pin(3, 760, 400, { on: [3, 3] }),
        K.item('sheet', 590, 430, 8, { on: 4 }), K.tag('예산표', 686, { tone: 'ok', on: 4 }), K.pin(4, 770, 410, { on: 4 }),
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
      id: 's06-cost', chapter: 6, place: 5, kind: 'play', title: 'MCP는 공짜예요?', equipped: 0, bag: 3,
      beats: [
        { say: 'MCP라는 **손잡이는 무료**예요. 누구나 쓰는 공개 규격이에요.', note: '“MCP는 유료예요?”라는 질문에는 셋으로 나눠 답한다. 손잡이, 이은 앱, AI 요금제다. 첫째, 규격은 공개되어 있어 돈이 들지 않는다.' },
        { say: '돈은 **이은 앱**에서 달라져요. 앱마다 무료 한도가 있어요.', note: '드라이브, Gmail, 캘린더, Microsoft 365는 연결에 따로 돈이 들지 않는다. 피그마 무료는 한 달에 스무 번까지 읽는다. 감마의 무료 크레딧은 가입할 때 한 번만 준다. Higgsfield는 연결해서 만들 때마다 크레딧이 든다. 2026년 12월 22일에 공식 문서로 확인했다.' },
        { say: '**내 AI 요금제**도 봐요. 무료로는 못 잇는 앱도 있어요.', note: 'Claude 기준이다. 목록에 있는 커넥터는 대부분 무료 요금제에서도 연결된다. Slack은 팀과 기업 요금제에서만 된다. 목록에 없는 것을 직접 넣는 일은 무료에서 하나까지다. ChatGPT는 앱과 요금제, 지역마다 달라서 앱에서 확인한다.' },
        { say: '잇기 전에 **앱 요금과 AI 요금제**, 이 둘만 확인해요.', note: '연결이 무료여도 AI가 읽은 만큼 내 사용량은 준다. 상점의 이름 아래 표시는 이 둘을 함께 본 결과다. 요금은 자주 바뀌니 돈을 내기 전에 앱에서 다시 본다.' }
      ],
      actors: [].concat(
        column(80, '손잡이(MCP)', ['weapon-handle'], '무료로 공개된 규격|쥐는 값은 없어요', 'ok', 1, 110),
        column(690, '이은 앱', ['weapon-drive', 'weapon-figma'], '**무료**  드라이브, Gmail|**한도**  노션, 피그마|**크레딧**  감마', 'me', 2, 110),
        column(1300, 'AI 요금제', ['coin'], '**대부분**  무료도 돼요|**Slack**  팀·기업만|**직접 넣기**  무료는 하나', 'ai', 3, 110)
      )
    },
    {
      id: 's06-pair', chapter: 6, place: 5, kind: 'play', title: '', equipped: 0, bag: 3,
      beats: [
        { say: '스킬만 있으면, 양식은 맞는데 **예산을 몰라요**.', note: '부탁은 하나다. "우리 모임 양식으로 여행 안내문 써 줘." 스킬은 5단계에서 장착한 설명서다.' },
        { say: 'MCP만 있으면, 예산은 맞는데 **양식이 제멋대로**예요.', note: '드라이브의 예산표는 읽었지만 우리 모임이 쓰는 순서를 모른다.' },
        { say: '스킬은 **하는 방법**, MCP는 **앱을 쥐는 손잡이**. 둘은 짝이에요.', note: '둘 중 무엇이 더 좋은지 고르는 것이 아니다. 방법을 모르면 스킬, 자료에 못 닿으면 MCP다.' }
      ],
      actors: [].concat(
        column(80, '스킬만', ['skillbook'], '강릉 여행 안내|날짜  4월 10일|숙소  ~~모름~~|식비  ~~모름~~', 'bad', 1),
        column(690, 'MCP만', ['weapon-drive'], '여행 관련 내용입니다|숙소 40만 식비 24만|~~날짜 빠짐~~|~~순서 뒤죽박죽~~', 'bad', 2),
        column(1300, '둘 다', ['skillbook', 'weapon-drive'], '강릉 여행 안내|날짜  4월 10일|숙소  40만 원|식비  24만 원', 'ok', 3)
      )
    },
    {
      id: 's06-need', chapter: 6, kind: 'need', title: '나에게 필요할까?', equipped: 0, bag: 3,
      data: {
        yes: ['같은 앱에서 자주 복사해 붙인다', '파일이 자꾸 바뀐다', '여러 앱의 내용을 모아야 한다'],
        no: ['어쩌다 한 번이다: 파일 첨부로 충분', '앱을 안 봐도 되는 질문이다', '회사가 연결을 허락하지 않았다'],
        tips: [['잘 쓰는 법', '읽기 권한부터 열고, 보내기와 지우기는 매번 내가 승인해요'], ['아끼는 법', '대화마다 쓸 연결만 켜고, 오래 안 쓰면 해제해요']]
      },
      beats: [
        { say: '이럴 때 필요해요', note: '자기 일에 해당하는 줄이 있는지 각자 떠올리게 한다.' },
        { say: '이러면 없어도 돼요', note: '없어도 된다는 말이 중요하다. 모두가 모든 장비를 들 필요는 없다.' },
        { say: '고수의 공략', note: '받은 문서나 메일 속에 숨은 지시를 AI가 따를 수 있다. 그래서 보내기와 지우기는 승인 창을 읽고 누른다.' }
      ]
    },
    {
      id: 's06-answer', chapter: 6, place: 5, kind: 'play', title: '이제 대답할 수 있어요', equipped: 0, bag: 3,
      beats: [
        { say: '다시 물어볼게요. “**MCP**, 그게 뭔데?”', note: '잠깐 기다린다. 누군가 자기 말로 답하면 그 말을 그대로 받아 준다.' },
        { say: 'AI가 내 앱을 직접 열게 **이어 주는 공통 손잡이**예요.', note: '다음 예고: "그런데 연결이 늘면 가방은 괜찮을까요?" 잠깐 쉬어 가며 3단계의 가방을 정리한다.' }
      ],
      actors: [
        K.who('friend', 300, 13), K.tag('친구', 300), K.say('MCP, 그게 뭔데?', 130, 320, 440, { on: [1, 1], tail: 130 }), K.say('아, 그거였어?', 130, 320, 380, { on: 2, tail: 130 }),
        K.who('player', 1000, 13, { flip: true }), K.tag('나', 1000, { tone: 'me' }),
        K.say('AI한테 내 앱을 쥐여 주는|**공통 손잡이**야', 740, 320, 560, { on: 2, tone: 'me', tail: 240 }),
        K.who('scribe', 1470, 13, { on: 2, hop: 2 }), K.tag('AI 동료', 1470, { on: 2, tone: 'ai' }), K.item('weapon-drive', 1620, 440, 8, { on: 2 })
      ]
    },
    // Rest stop: six slides on keeping the bag light. MCP itself is already answered above.
    {
      id: 's06-save', chapter: 6, place: 5, kind: 'play', title: '쉬어 가기: 가방 정리', equipped: 0, bag: [9, 5, 3, 3],
      beats: [
        { say: '연결이 늘면, AI가 읽은 것이 **전부 가방에** 들어가요.', note: 'MCP 이야기는 끝났다. 여기부터 여섯 장은 3단계의 가방을 다시 꺼내 정리하는 시간이다. 시간이 모자라면 7단계로 바로 넘어가도 된다. 연결이 많고 읽을 것이 길면 토큰이 빨리 준다.' },
        { say: '그래서 큰 자료는 **밖의 상자**에 둬요.', note: '긴 자료를 대화 밖에 보관하는 도구가 있다. 자료를 지우는 것이 아니라 자리를 옮기는 것이다.' },
        { say: '가방에는 **필요한 줄만** 꺼내 와요.', note: '전부 읽히는 대신 찾던 부분만 가져온다. 답이 이상하면 원본을 더 꺼내 보게 한다.' },
        { say: '줄이는 길은 셋. **덜 읽고, 덜 쓰고, 적어 두기**.', note: '덜 읽기는 자료, 덜 쓰기는 답과 만드는 것, 적어 두기는 기억이다. 다음 상점의 물건은 모두 이 셋 가운데 하나다.' }
      ],
      actors: [
        K.item('weapon-drive', 110, 420, 10), K.tag('내 앱', 230, { tone: 'ok' }),
        K.item('crate', 560, 410, 11, { on: 2 }), K.tag('밖의 상자', 692, { on: 2 }),
        K.item('bag', 1010, 350, 13, { hop: 3 }), K.tag('대화 가방', 1166, { tone: 'ai' }),
        K.who('scribe', 1620, 12), K.tag('AI 동료', 1620, { tone: 'ai' }),
        K.item('sheet', 930, 170, 8, { on: [1, 3], at: { 2: { x: 530, y: 250 }, 3: { x: 530, y: 250, o: 0.45 } } }),
        K.item('sheet', 1070, 130, 8, { on: [1, 3], at: { 2: { x: 610, y: 210 }, 3: { x: 610, y: 210, o: 0.45 } } }),
        K.item('sheet', 1210, 170, 8, { on: [1, 3], at: { 2: { x: 690, y: 250 }, 3: { x: 690, y: 250, o: 0.45 } } }),
        K.chip('긴 기록 전부', 1055, 60, { on: [1, 1], tone: 'bad', cls: 'big' }),
        K.say('너무 무거워요', 1420, 340, 400, { on: [1, 1], tone: 'ai', tail: 180 }),
        K.line(850, 560, 1010, 560, { on: [3, 3], tone: 'ok' }), K.chip('찾던 한 줄', 1040, 260, { on: [3, 3], tone: 'ok', cls: 'big' }),
        K.say('필요한 줄만 꺼냈어요', 1390, 340, 480, { on: [3, 3], tone: 'ai', tail: 210 }),
        K.card('**덜 읽기**|필요한 쪽만', 110, 110, 500, { on: 4, tone: 'ok', cls: 'center big' }),
        K.card('**덜 쓰기**|군말, 군일 빼기', 710, 110, 500, { on: 4, tone: 'ai', cls: 'center big' }),
        K.card('**적어 두기**|다음에 이어 쓰기', 1310, 110, 500, { on: 4, tone: 'me', cls: 'center big' })
      ]
    },
    SHOPS.care,
    // Two skills for coding agents: a map to read less, a rule to make less. Facts: docs/brainstorm/2026-12-22-token-care.md
    {
      id: 's06-less', chapter: 6, place: 5, kind: 'memo', title: '덜 읽고, 덜 쓰는 스킬', equipped: 0, bag: [9, 3, 8, 3, 3],
      beats: [
        { say: '“정산 화면 고쳐 줘.” 어디인지 몰라서 **전부 열어** 봐요.', note: '앱이나 웹을 만들 때의 이야기다. AI도 처음 보는 폴더에서는 파일을 하나씩 열어 보며 찾는다. 읽은 것은 모두 가방에 들어간다.' },
        { say: 'Graft는 **코드 지도**를 먼저 보고 맞는 곳만 열게 해요.', note: 'Graft는 이름이 Trail-code로 바뀌었고 예전 이름도 아직 통한다. 지도는 내 컴퓨터에서 만들며 AI 요금이 들지 않는다. 익명 사용 통계는 끌 수 있다. 문서가 아니라 코드를 위한 도구다.' },
        { say: '만들 때도 토큰이 나가요. **시키지 않은 것까지** 만들거든요.', note: 'AI가 쓰는 글과 코드도 토큰이다. 하나를 부탁했는데 친절하게 여러 개를 덧붙이는 일이 흔하다. 확인할 것도 그만큼 늘어난다.' },
        { say: 'Ponytail은 **꼭 필요한 만큼만** 만들게 하는 스킬이에요.', note: '게으른 선배 개발자처럼 일하라는 규칙을 담았다. 검사, 오류 처리, 보안은 줄이지 않는다고 적혀 있다. 줄어드는 정도는 만든 쪽 수치와 다른 곳의 시험 결과가 달라서 화면에 적지 않았다. Claude Code와 Codex 같은 코딩 AI에서 쓴다.' },
        { say: '설치하지 않아도 말로 돼요. “**시킨 것만** 해 줘.”', note: '개발을 하지 않는 사람에게는 이 한마디가 핵심이다. 발표 자료나 표를 부탁할 때도 똑같이 통한다. 먼저 볼 곳을 알려 주고, 더하고 싶은 것은 만들기 전에 물어보라고 한다.' }
      ],
      data: { words: [
        [['지도가 없으면', 'lead'], ['전부|열어 봐요', 'key mid bad'], ['고칠 곳은|한 군데인데', 'sub']], [['Graft는', 'lead'], ['**지도**|먼저', 'key mid'], ['앱 코드가 많을 때|덜 읽게 해요', 'sub']],
        [['하나 부탁했는데', 'lead'], ['여섯 개|만들어요', 'key mid bad'], ['AI가 쓰는 글도|토큰이에요', 'sub']], [['Ponytail은', 'lead'], ['**필요한**|만큼만', 'key mid'], ['앱을 만들 때|덜 쓰게 해요', 'sub']],
        [['설치하기 전에도', 'lead'], ['**시킨|것만**', 'key mid'], ['말로 먼저|부탁해요', 'sub']]] },
      actors: [].concat(
        [K.who('scribe', 850, 11, { on: [1, 4] }), K.tag('AI 동료', 850, { on: [1, 4], tone: 'ai' }), K.item('bag', 1600, 380, 10.5, { on: [1, 4], hop: 3 }), K.tag('대화 가방', 1726, { on: [1, 4], tone: 'ai' }),
          K.card('**정산 화면**|고치기', 720, 130, 260, { on: [1, 1], tone: 'me', cls: 'center' })],
        [0, 1, 2, 3, 4, 5].map(function (i) { return K.item('folder', 1050 + (i % 3) * 180, 90 + (i > 2 ? 190 : 0), 5, { on: [2, 2], at: { 2: { o: i === 3 ? 0 : .45 } } }); }),
        [0, 1, 2, 3, 4, 5].map(function (i) { return K.item('sheet', 1050 + (i % 3) * 180, 90 + (i > 2 ? 190 : 0), 5, { on: i === 3 ? [1, 2] : [1, 1], d: i * 90 }); }),
        [K.chip('여섯 곳을 다 열었어요', 1130, 20, { on: [1, 1], tone: 'bad' }), K.line(1440, 480, 1590, 530, { on: [1, 1], tone: 'bad' }),
          K.item('map', 760, 112, 6, { on: [2, 2] }), K.chip('Graft 지도', 762, 36, { on: [2, 2], tone: 'dark' }), K.line(960, 260, 1060, 340, { on: [2, 2], tone: 'ok' }), K.chip('정산 화면', 1040, 450, { on: [2, 2], tone: 'ok' }), K.line(1230, 490, 1590, 540, { on: [2, 2], tone: 'ok' }),
          K.card('**정산표**|하나 만들기', 720, 130, 260, { on: [3, 3], tone: 'me', cls: 'center' }),
          K.chip('정산표', 1040, 110, { on: [3, 4], tone: 'ok', cls: 'big' }), K.line(1440, 480, 1590, 530, { on: [3, 3], tone: 'bad' })],
        [['로그인 화면', 1345, 110], ['알림 보내기', 1040, 225], ['색 고르기', 1345, 225], ['통계 그림', 1040, 340], ['공유 버튼', 1345, 340]].map(function (c, i) {
          return K.chip(c[0], c[1], c[2], { on: [3, 4], tone: 'bad', cls: 'big', d: 200 + i * 120, at: { 4: { x: c[1] + 20, y: 560, r: i % 2 ? 9 : -9, o: 0 } } }); }),
        [K.item('scissors', 760, 118, 6, { on: [4, 4] }), K.chip('Ponytail', 780, 36, { on: [4, 4], tone: 'dark' }), K.chip('검사와 보안은 그대로', 1040, 230, { on: [4, 4], tone: 'ok' }), K.line(1330, 330, 1590, 470, { on: [4, 4], tone: 'ok' }),
          K.who('player', 850, 12, { on: 5 }), K.tag('나', 850, { on: 5, tone: 'me' }), K.say('정산표만 만들어 줘|더할 것은 **먼저 물어봐**', 720, 330, 520, { on: 5, tone: 'me', tail: 120 }),
          K.who('scribe', 1640, 12, { on: 5 }), K.tag('AI 동료', 1640, { on: 5, tone: 'ai' }), K.say('정산표만|만들었어요', 1440, 330, 330, { on: 5, tone: 'ai', tail: 180 })]
      )
    },
    // How context-mode works, drawn. Facts: docs/brainstorm/2026-12-22-memory.md
    {
      id: 's06-ctxmode', chapter: 6, place: 5, kind: 'memo', title: 'context-mode가 하는 일', equipped: 0, bag: [10, 3, 4, 4, 3],
      beats: [
        { say: '“이 기록에서 오류만 찾아 줘.” 그냥 읽으면 **전부 가방에** 들어가요.', note: '찾는 것은 몇 줄인데 읽은 것은 전부 가방에 남는다. 긴 표, 긴 웹 페이지, 작업 기록이 그렇다.' },
        { say: 'context-mode는 기록을 **내 컴퓨터 작업실**로 보내요.', note: '대화 밖의 격리된 자리에서 처리한다. 자료는 내 컴퓨터에 남는다. 상점의 개발자용 물건 가운데 하나를 가까이서 보는 장면이다.' },
        { say: '거기서 세고 걸러서 **답만** 가방에 넣어요.', note: 'AI가 직접 다 읽는 대신 짧은 작업 지시를 쓰고, 그 결과로 나온 글만 받는다.' },
        { say: '원본은 서랍에 꽂아 둬요. 더 필요하면 **그때 찾아봐요**.', note: '원본은 내 컴퓨터의 찾아보기 칸에 남아서 나중에 낱말로 찾을 수 있다. 줄어드는 정도는 일마다 다르다.' },
        { say: '설치하기 전에도 이렇게 부탁해요. “**필요한 줄만** 찾아 줘.”', note: 'context-mode는 컴퓨터에 설치하는 AI에서 쓰고 준비물이 있어 개발자에게 맞는다. 파일을 다루는 앱이라면 말로도 비슷한 효과를 낼 수 있다. 다 읽지 말고 찾을 것과 답의 모양을 먼저 말한다.' }
      ],
      data: { words: [
        [['그냥 읽으면', 'lead'], ['전부|가방에', 'key mid bad'], ['찾는 것은|몇 줄인데', 'sub']], [['context-mode는', 'lead'], ['**밖에서**|처리해요', 'key mid'], ['내 컴퓨터 안의|작업실이에요', 'sub']], [['가방에는', 'lead'], ['**답만**', 'key']],
        [['원본은', 'lead'], ['**서랍에**', 'key mid'], ['더 필요하면|찾아봐요', 'sub']], [['설치하기 전에도', 'lead'], ['**필요한|줄만**', 'key mid'], ['다 읽지 말라고|부탁해요', 'sub']]] },
      actors: [
        K.box(1080, 60, 400, 430, { on: [2, 4], cls: 'col' }), K.chip('내 컴퓨터 작업실', 1132, 34, { on: [2, 4], tone: 'dark' }), K.item('bot', 1250, 250, 8.5, { on: [3, 4] }),
        K.item('shelf', 1170, 512, 9.5, { on: [4, 4] }), K.chip('서랍', 1040, 600, { on: [4, 4] }),
        K.item('bag', 1580, 350, 12, { on: [1, 4], hop: 3 }), K.tag('대화 가방', 1724, { on: [1, 4], tone: 'ai' }),
        K.who('scribe', 850, 11, { on: [1, 4] }), K.tag('AI 동료', 850, { on: [1, 4], tone: 'ai' }),
        K.card('예약 확인|예약 확인|**결제 오류**|예약 확인|예약 확인|**결제 오류**|예약 확인', 1130, 100, 300, { on: [1, 2], cls: 'log', at: { 1: { x: 1180, y: 60 }, 2: { x: 1130, y: 98 } } }),
        K.item('sheet', 1110, 120, 7, { on: [3, 4], at: { 4: { x: 1206, y: 546, s: .8 } } }),
        K.line(1500, 300, 1600, 400, { on: [1, 1], tone: 'bad' }), K.chip('가방이 꽉 차요', 1580, 250, { on: [1, 1], tone: 'bad' }),
        K.chip('오류 두 줄', 1300, 330, { on: [3, 4], tone: 'ok', cls: 'big', at: { 3: { x: 1590, y: 230 } } }), K.line(1490, 420, 1580, 470, { on: [3, 4], tone: 'ok' }),
        K.line(1400, 590, 1580, 560, { on: [4, 4], tone: 'ok' }), K.item('lens', 1420, 600, 5, { on: [4, 4] }),
        K.who('player', 850, 12, { on: 5 }), K.tag('나', 850, { on: 5, tone: 'me' }), K.say('다 읽지 말고|**오류 난 줄만** 찾아 줘', 720, 330, 560, { on: 5, tone: 'me', tail: 120 }),
        K.who('scribe', 1640, 12, { on: 5 }), K.tag('AI 동료', 1640, { on: 5, tone: 'ai' }), K.say('두 줄이에요.|둘 다 결제 오류예요', 1380, 330, 480, { on: 5, tone: 'ai', tail: 250 })
      ]
    },
    SHOPS.memory,
    {
      id: 's06-three', chapter: 6, place: 5, kind: 'play', title: '', equipped: 0, bag: 3,
      beats: [
        { say: 'context-mode는 **지금 대화**에 덜 넣어 줘요.', note: '세 가지가 비슷하게 들리지만 도와주는 때가 다르다. 지금 읽을 것이 너무 길 때 쓴다.' },
        { say: '장기 기억은 **다음 대화**에 남겨 줘요.', note: '같은 설명을 또 하고 있을 때 쓴다. 앱의 메모리만 켜도 시작할 수 있다.' },
        { say: '지식 트리는 쌓인 기억에서 **길을 찾아** 줘요.', note: '메모와 자료가 많아졌을 때 쓴다. 열 장도 안 되면 차례 한 장이면 충분하다. 다음 예고: "앱까지 열어 주었으니, 하나하나 시키지 않고 통째로 맡길 수는 없을까요?" 7단계 퀘스트 맡기기로 이어진다.' }
      ],
      actors: [].concat(
        column(80, 'context-mode', ['shelf'], '**지금** 대화에|덜 넣어요||읽을 것이|너무 길 때', 'ai', 1),
        column(690, '장기 기억', ['diary'], '**다음** 대화에|남겨요||같은 설명을|또 하고 있을 때', 'me', 2),
        column(1300, '지식 트리', ['tree'], '쌓인 것에서|**빨리 찾아요**||메모와 자료가|많아졌을 때', 'ok', 3)
      )
    }
  ];

  (root.QuestContentChapters = root.QuestContentChapters || [])[6] = slides;
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
