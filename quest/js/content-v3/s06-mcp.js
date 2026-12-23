/* Step 6: 장비창 = MCP. Facts: docs/brainstorm/2026-12-22-real-app-ui.md, 2026-12-24-tool-map.md. */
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
      id: 's06-ask', chapter: 6, place: 5, kind: 'play', title: 'MCP가 뭐야?', bag: 2,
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
    {
      id: 's06-game', chapter: 6, place: 5, kind: 'play', title: '같은 일, 장비가 있고 없고', bag: [2, 3, 4, 3, 3],
      beats: [
        { say: '맨손의 AI는 내 드라이브에 **손이 안 닿아요**.', note: '강릉 여행 예산표를 봐 달라고 했다. AI는 말은 잘하지만 파일은 못 연다.' },
        { say: '그래서 내가 **찾고, 내려받고, 올려 줘요**.', note: '한 번이면 할 만하다. 그래서 가끔 하는 일이라면 파일 첨부로도 충분하다.' },
        { say: '그런데 예산이 바뀌면, **처음부터 또** 날라야 해요.', note: 'AI가 보고 있는 것은 아까 올린 옛날 파일이다. 옛 파일과 새 파일이 가방에 함께 쌓인다.' },
        { say: '장비를 쥐면, AI가 **직접 열어 봐요**.', note: '내가 나르던 길을 AI가 간다. 연결하고 허락하는 것은 처음에 내가 한다.' },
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
    P.window({ ch: 6, place: 5, equipped: 2, bag: [3, 3, 3, 4, 4, 4, 9, 3],
      say: ['장비창이에요. AI에게 쥐여 줄 **앱과 도구**가 분야별로 있어요.', '구글 드라이브예요. 예산표를 **내려받지 않아도** 돼요.', '**장착!** 막혀 있던 예산표가 열렸어요.', '메일과 일정, 디자인 앱도 **똑같이** 쥐여 줘요.', '**AI 브라우저**는 웹사이트를 대신 열고 눌러 줘요.', '**데이터베이스**나 배포는 앱을 만들 때 쓰는 장비예요.', '좋아 보인다고 다 들면, **가방이 무거워져요**.', '**오늘 쓸 것만** 들면 가볍고 덜 헷갈려요.'],
      note: ['MCP로 잇는 도구를 아홉 분야로 모았다. AI 브라우저와 컴퓨터 조작처럼 앱으로 쓰는 것도 함께 넣었고, 설명 창에 종류를 적어 두었다. 질문이 나오면 마우스를 올려 보여 준다. 2026년 12월 24일 기준이다.', '“이런 일에” 줄은 그대로 AI에게 할 수 있는 부탁이다. ChatGPT에도 같은 앱이 있지만 요금제에 따라 되는 일이 다르다.', '오른쪽 여행 준비 줄과 위쪽 여섯 번째 칸이 함께 바뀐다. 실제로는 로그인하고 허락하는 순서가 한 번 있다. 다음 장면에서 본다.', '손잡이가 같기 때문이다. 보내기나 지우기가 있는 장비는 승인 창을 읽고 누른다.', 'ego lite, Dia, Aside 같은 앱이다. 내 로그인을 함께 쓰는 것이 많다. 결제와 비밀번호는 맡기지 않는다.', '자료를 표로 쌓아 두는 곳이 데이터베이스, 만든 것을 인터넷에 올리는 일이 배포다. 지금 필요 없으면 이름만 듣고 넘어가도 된다. 3부 웹과 앱 공방에서 다시 만난다.', '켜 둔 연결은 대화 공간을 차지한다. 왼쪽 구슬이 차오르는 것을 짚는다. 앱에 따라 필요한 것만 골라 불러와서 부담을 줄이기도 한다. 구슬은 그림이고 실제 수치가 아니다.', '지우지 않아도 된다. 대화마다 스위치만 끄면 된다. 오래 안 쓸 연결은 해제한다.'],
      win: [
        { tab: 0 }, { tab: 0, at: 'google-drive' }, { tab: 0, at: 'google-drive', on: ['google-drive'] }, { tab: 2, at: 'canva', on: ['google-drive', 'gmail-calendar', 'canva'] },
        { tab: 7, at: 'ego-lite', on: ['google-drive', 'gmail-calendar', 'canva'] }, { tab: 5, all: true, on: ['google-drive', 'gmail-calendar', 'canva'] },
        { tab: 0, on: ['google-drive', 'gmail-calendar', 'canva', 'notion', 'figma', 'exa', 'blender-mcp', 'elevenlabs', 'supabase-mcp', 'vercel-mcp'] }, { tab: 0, on: ['google-drive'] }] },
      'window', 'tools', { win: 'gear', hint: '아직 맨손이에요', jobs: [['예산표 열어 보기', ['google-drive']], ['모이는 날 잡기', ['gmail-calendar']], ['초대 카드 만들기', ['canva']]] }),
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
        { say: '잇기 전에 **앱 요금과 AI 요금제**, 이 둘만 확인해요.', note: '연결이 무료여도 AI가 읽은 만큼 내 사용량은 준다. 장비창의 요금 표시는 이 둘을 함께 본 결과다. 요금은 자주 바뀌니 돈을 내기 전에 앱에서 다시 본다.' }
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
    // Rest stop: three slides on keeping the bag light. MCP itself is already answered above.
    {
      id: 's06-save', chapter: 6, place: 5, kind: 'play', title: '쉬어 가기: 가방 정리', equipped: 0, bag: [9, 5, 3, 3],
      beats: [
        { say: '연결이 늘면, AI가 읽은 것이 **전부 가방에** 들어가요.', note: 'MCP 이야기는 끝났다. 여기부터 세 장은 3단계의 가방을 다시 꺼내 정리하는 시간이다. 시간이 모자라면 7단계로 바로 넘어가도 된다. 연결이 많고 읽을 것이 길면 토큰이 빨리 준다.' },
        { say: '그래서 큰 자료는 **밖의 상자**에 둬요.', note: '긴 자료를 대화 밖에 보관하는 도구가 있다. 자료를 지우는 것이 아니라 자리를 옮기는 것이다.' },
        { say: '가방에는 **필요한 줄만** 꺼내 와요.', note: '전부 읽히는 대신 찾던 부분만 가져온다. 답이 이상하면 원본을 더 꺼내 보게 한다.' },
        { say: '줄이는 길은 셋. **덜 읽고, 덜 쓰고, 적어 두기**.', note: '덜 읽기는 자료, 덜 쓰기는 답과 만드는 것, 적어 두기는 기억이다. 다음 창의 도구는 모두 이 셋 가운데 하나다.' }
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
    P.window({ ch: 6, place: 5, equipped: 0, bag: [9, 9, 6, 5, 4, 3, 3],
      say: ['가방을 **가볍게 하고 오래 기억하는** 도구만 모았어요.', 'context-mode는 긴 자료를 **밖에서 읽고** 답만 넣어요.', 'Ponytail은 **시킨 것만** 만들게 해서 덜 써요.', 'claude-mem은 지난 대화를 **적어 뒀다가** 다시 꺼내요.', 'Obsidian은 **내 노트**예요. MCP로 이으면 AI도 읽어요.', '노트가 많아지면 **지식 지도**로 길을 찾아요.', '설치 전에도 말로 돼요. “**필요한 줄만** 봐 줘.”'],
      note: ['스킬도 있고 MCP도 있고 앱도 있다. 종류는 달라도 하는 일이 가방 정리라서 한 창에 모았다. 설명 창에 종류가 적혀 있다.', '다음 장면에서 그림으로 자세히 본다. 컴퓨터에 설치하는 AI에서 쓴다.', '앱이나 웹을 만드는 AI에서 쓰는 스킬이다. AI가 쓰는 글과 코드도 토큰이라서, 시키지 않은 것을 덜 만들면 가벼워진다. 줄어드는 정도는 일마다 달라서 숫자를 적지 않았다.', '3단계의 창고를 자동으로 채워 주는 도구다. 대화가 저장되니 비밀번호 같은 것은 적지 않는다. 앱에 있는 메모리 기능만 켜도 시작할 수 있다.', 'Obsidian은 메모가 내 컴퓨터에 글 파일로 남는 노트 앱이다. MCPVault가 그 노트를 AI에 잇는다. AI가 고치기 전에 폴더를 한 번 복사해 둔다.', '3단계에서 본 지식 트리와 지식 그래프를 대신 그려 주는 도구들이다. 메모가 열 장도 안 되면 차례 한 장이면 충분하다.', '이 한마디가 오늘 가져갈 것이다. 발표 자료나 표를 부탁할 때도 똑같이 통한다.'],
      win: [
        { tab: 0 }, { tab: 0, at: 'context-mode' }, { tab: 0, at: 'ponytail', on: ['context-mode'] }, { tab: 1, at: 'claude-mem', on: ['context-mode', 'ponytail'] },
        { tab: 2, at: 'mcpvault', on: ['context-mode', 'ponytail', 'claude-mem', 'obsidian', 'mcpvault'] }, { tab: 3, at: 'graphify', on: ['context-mode', 'ponytail', 'claude-mem', 'obsidian', 'mcpvault'] }, { tab: 3, on: ['context-mode', 'ponytail', 'claude-mem', 'obsidian', 'mcpvault', 'graphify'] }] },
      'light', 'tools', { win: 'bag', hint: '아직 비어 있어요', jobs: [['긴 문서에서 한 줄 찾기', ['context-mode']], ['지난 대화 이어 가기', ['claude-mem']], ['내 노트에서 찾기', ['obsidian', 'mcpvault']]] }),
    // How context-mode works, drawn. Facts: docs/brainstorm/2026-12-22-memory.md
    {
      id: 's06-ctxmode', chapter: 6, place: 5, kind: 'memo', title: 'context-mode가 하는 일', equipped: 0, bag: [10, 3, 4, 4, 3],
      beats: [
        { say: '“이 기록에서 오류만 찾아 줘.” 그냥 읽으면 **전부 가방에** 들어가요.', note: '찾는 것은 몇 줄인데 읽은 것은 전부 가방에 남는다. 긴 표, 긴 웹 페이지, 작업 기록이 그렇다.' },
        { say: 'context-mode는 기록을 **내 컴퓨터 작업실**로 보내요.', note: '대화 밖의 격리된 자리에서 처리한다. 자료는 내 컴퓨터에 남는다. 앞 창의 도구 하나를 가까이서 보는 장면이다.' },
        { say: '거기서 세고 걸러서 **답만** 가방에 넣어요.', note: 'AI가 직접 다 읽는 대신 짧은 작업 지시를 쓰고, 그 결과로 나온 글만 받는다.' },
        { say: '원본은 서랍에 꽂아 둬요. 더 필요하면 **그때 찾아봐요**.', note: '원본은 내 컴퓨터의 찾아보기 칸에 남아서 나중에 낱말로 찾을 수 있다. 줄어드는 정도는 일마다 다르다.' },
        { say: '설치하기 전에도 이렇게 부탁해요. “**필요한 줄만** 찾아 줘.”', note: 'context-mode는 컴퓨터에 설치하는 AI에서 쓰고 준비물이 있어 개발자에게 맞는다. 파일을 다루는 앱이라면 말로도 비슷한 효과를 낼 수 있다. 다 읽지 말고 찾을 것과 답의 모양을 먼저 말한다. 다음 예고: “앱까지 열어 주었으니, 통째로 맡길 수는 없을까요?”' }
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
    }
  ];

  (root.QuestContentChapters = root.QuestContentChapters || [])[6] = slides;
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
