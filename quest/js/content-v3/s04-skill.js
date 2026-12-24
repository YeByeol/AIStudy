/* Step 4: 스킬창 = 스킬. How to make one: docs/brainstorm/2026-12-24-skill-creator.md */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');

  var slides = [
    P.ask({ ch: 4, place: 4, title: '스킬이 뭐야?', q: '스킬은 또 뭐야?|배워야 하는 거야?', me: 'AI가 배우는 건가?', term: '스킬', def: '내 방식을 적어 둔 **설명서**',
      say: ['친구가 물어요. “**스킬**은 또 뭐야?”', '한 줄로 답하면, 내 방식을 적어 둔 **설명서**예요.', '매번 하던 설명을 **한 번만 적어** 책으로 묶어요.', '맞는 일이 오면 AI가 그 책을 **꺼내 읽어요**.'],
      note: ['1~3단계는 모두에게 필요한 기본이었다. 여기부터는 자기 일에 맞춰 고른다.', '내가 익히는 기술이 아니라 AI에게 쥐여 주는 책이다.', '여행 모임 회의록을 정리하는 방식을 예로 든다.', '책 제목과 설명을 보고 꺼낼지 정한다. 직접 이름을 불러도 된다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' }),
        K.card('날짜는 맨 위에', 620, 150, 480, { on: [3, 3], tone: 'me' }), K.card('정한 일은 번호로', 620, 290, 480, { on: [3, 3], tone: 'me' }), K.card('끝에는 할 사람', 620, 430, 480, { on: [3, 3], tone: 'me' }),
        K.line(1130, 330, 1290, 330, { on: [3, 3], tone: 'me' }), K.item('skillbook', 1330, 190, 13, { on: 3, at: { 4: { x: 460, y: 420, s: 0.7 } } }), K.chip('회의록 정리법', 1375, 530, { on: [3, 3], tone: 'dark' }),
        K.card('이번 주 회의록 정리해 줘', 1000, 200, 620, { on: 4, tone: 'me', cls: 'big center' }), K.say('회의록이네요. 이 책!', 130, 340, 450, { on: 4, tone: 'ai', tail: 150 })] }),
    P.window({ ch: 4, place: 4, equipped: 2, bag: [3, 3, 3, 3, 4, 4, 4],
      say: ['스킬창이에요. 분야마다 **책이 꽂혀 있어요**.', '올려 보면 **무엇을 해 주는 책**인지 나와요.', '누르면 **장착**. 안내문이 워드 파일로 나와요.', '**여러 개**를 같이 장착해도 돼요. 맞는 일에만 펼쳐 봐요.', '포스터가 필요하면 **디자인 책**도 한 권 더.', '분야마다 이만큼 있어요. **내 일에 맞는 것만** 골라요.', '별이 많다고 **안전하다는 뜻은 아니에요**. 만든 곳부터 봐요.'],
      note: ['지금 많이 찾는 스킬을 아홉 분야로 모았다. 질문이 나오면 마우스를 올려 직접 보여 준다. 누르면 장착되고, 다시 누르면 빠진다. 다음 화살표를 누르면 정해진 순서로 돌아온다. 2026년 12월 24일 기준이다.', '설명 창의 “이런 일에” 줄은 그대로 AI에게 할 수 있는 부탁이다. docx는 워드 파일을 뜻한다.', '워드, 엑셀, 발표 자료 스킬은 Claude에 들어 있다. 설정에서 코드 실행을 켜야 쓸 수 있다. 오른쪽 여행 준비 줄이 막힘에서 됨으로 바뀌는 것을 짚는다.', '평소에는 제목과 짧은 설명만 들고 있다. 그래서 여러 개여도 부담이 적다. 그래도 비슷한 스킬이 많으면 무엇을 꺼낼지 헷갈린다.', '한글 글꼴이 깨지지 않는지 결과를 확인한다.', '이 화면은 화면 디자인 분야다. 다 외울 필요가 없다. 궁금한 것 하나만 골라 달라고 해서 보여 준다.', '별은 인기 표시다. 스킬은 AI에게 주는 지시문이라 나쁜 지시가 숨어 있을 수 있다. 만든 곳을 보고, 내용을 읽어 보고, 필요한 것만 쓴다.'],
      win: [
        { tab: 0 }, { tab: 0, at: 'skill-docx' }, { tab: 0, at: 'skill-docx', on: ['skill-docx'] }, { tab: 0, at: 'skill-xlsx', on: ['skill-docx', 'skill-xlsx'] },
        { tab: 5, at: 'canvas-design', on: ['skill-docx', 'skill-xlsx', 'canvas-design'] }, { tab: 3, all: true, on: ['skill-docx', 'skill-xlsx', 'canvas-design'] }, { tab: 3, all: true, at: 'impeccable', on: ['skill-docx', 'skill-xlsx', 'canvas-design'] }] },
      'window', 'tools', { win: 'skill', hint: '맞는 일이 올 때만 펼쳐요', jobs: [['안내문을 워드로', ['skill-docx']], ['회비 표를 엑셀로', ['skill-xlsx']], ['여행 포스터', ['canvas-design']]] }),
    // Making one by talking. The screen is redrawn from the official help page.
    P.slide({ ch: 4, place: 4, title: '내 스킬, 말로 만들기', equipped: 0, bag: 3,
      say: ['없으면 만들면 돼요. **skill-creator**라는 스킬이 도와줘요.', '잘 만든 예시를 하나 주고, **묻는 말에 답해요**.', '다 되면 **저장**을 눌러요. 이제 내 책이에요.', '**새 대화**에서 시켜 보고, 틀린 점은 말로 고쳐요.'],
      note: ['Claude 앱 기준이다. 무료 요금제에서도 되지만 설정에서 코드 실행을 켜 둬야 한다. 코드를 쓸 일은 없다. Codex에도 같은 이름의 스킬이 들어 있어서 $skill-creator로 부른다.', '늘 쓰던 양식이나 마음에 들었던 결과를 준다. 처음 보는 사람도 따라 할 만큼 자세히 답할수록 좋다.', '저장하면 스킬 목록에 나타난다. 켜져 있는지 확인한다. 버튼 글자는 단순하게 그렸다.', '만든 대화에서 시험하면 앞의 이야기를 이미 알고 있어서 제대로 확인되지 않는다. 새 대화에서 해 본다. 고칠 때도 “날짜가 빠졌어. 스킬을 고쳐 줘”처럼 말하면 된다.'] }, 'make', 'play', { actors: [
        // The four steps stay on the left; the one being shown is bright.
        K.card('**1. 말하기**|스킬을 만들고 싶다고 해요', 60, 84, 560, { on: 1, tone: 'me', at: { 2: { o: 0.4 } } }), K.pin(1, 596, 62, { on: [1, 1] }), K.item('sheet', 664, 90, 5.5, { on: [1, 1] }),
        K.card('**2. 답하기**|예시를 주고 묻는 말에 답해요', 60, 236, 560, { on: 2, tone: 'me', at: { 3: { o: 0.4 } } }), K.pin(2, 596, 214, { on: [2, 2] }), K.item('sheet', 664, 242, 5.5, { on: [2, 2] }),
        K.card('**3. 저장**|스킬 목록에 내 책이 생겨요', 60, 388, 560, { on: 3, tone: 'ok', at: { 4: { o: 0.4 } } }), K.pin(3, 596, 366, { on: [3, 3] }), K.item('book-gold', 660, 388, 6, { on: 3, hop: 3, at: { 4: { x: 660, y: 540 } } }),
        K.card('**4. 새 대화에서 시험**|틀린 점은 말로 고쳐요', 60, 540, 560, { on: 4, tone: 'ok' }), K.pin(4, 596, 518, { on: 4 }),
        K.app({ app: 'Claude', path: '새 채팅', body: [
            { k: 'me', t: '모임 안내문 쓰는 스킬을 만들고 싶어', on: [1, 3], pin: 1, swap: true },
            { k: 'files', items: ['지난번 안내문.docx'], on: [2, 3], hot: 2, swap: true },
            { k: 'ai', t: '늘 들어가는 것은 무엇인가요?|길이와 말투도 알려 주세요.', on: [2, 3], pin: 2, swap: true },
            { k: 'me', t: '날짜, 회비, 준비물. 다정하게 네 줄로', on: [2, 3], hot: 2, swap: true },
            { k: 'row', icon: '✓', t: '모임 안내문 스킬', sub: '언제 쓰는지, 순서, 예시', btn: '저장', on: [3, 3], tone: 'ok', pin: 3, swap: true },
            { k: 'me', t: '강릉 여행 안내문 써 줘', on: 4, swap: true },
            { k: 'row', icon: '✓', t: '모임 안내문 스킬 사용', on: 4, tone: 'ok', pin: 4, swap: true },
            { k: 'ai', t: '얘들아, 강릉 가자!|4월 10일 토요일 출발이야.|회비는 한 사람 8만 원.|세면도구랑 겉옷 챙겨 와!', on: 4, swap: true },
            { k: 'input', t: ' ', chips: ['+'] }
          ] })
      ] }),
    REAL(4),
    P.pair({ ch: 4, place: 4, equipped: 0, bag: 3,
      say: ['프롬프트는 **이번 한 번**의 부탁이에요.', '스킬은 부탁할 때마다 꺼내는 **방법**이에요.', '같은 설명을 **세 번** 했다면, 스킬로 바꿀 때예요.'],
      note: ['한 번 하고 말 일이라면 프롬프트로 충분하다.', '스킬이 있어도 부탁은 해야 한다. 부탁이 짧아질 뿐이다.', '처음부터 만들려 하지 말고, 잘된 대화를 바탕으로 만들어 달라고 한다.'],
      cols: [['프롬프트', ['sheet'], '이번 회의록 정리해 줘.|날짜는 맨 위에,|정한 일은 번호로…', 'me'], ['스킬', ['skillbook'], '회의록 정리법||적어 두면|다음에도 그대로', 'ai'], ['둘 다', ['sheet', 'skillbook'], '“회의록 정리해 줘”||짧게 부탁해도|내 방식대로', 'ok']] }),
    P.need({ ch: 4, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['같은 설명을 세 번 넘게 했다', '늘 같은 양식으로 내야 한다', '여럿이 같은 방식으로 해야 한다'], no: ['한 번 하고 끝날 일이다', '할 때마다 방식이 달라진다', '한두 줄 부탁으로 잘된다'],
      tips: ['잘된 대화를 보여 주며 “이 방식으로 스킬을 만들어 줘”라고 해요', '안 쓰는 책은 꺼 두고, 내용은 짧게 적어요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['주간 보고, 회의록, 안내문처럼 되풀이되는 일을 떠올리게 한다.', '모든 일을 스킬로 만들 필요는 없다.', '남이 만든 책은 내용을 읽어 보고 믿을 수 있는 것만 쓴다.'] })
  ];

  P.register(4, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
