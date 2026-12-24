/* Workshop 4: product, event and landing pages that move. Facts: docs/brainstorm/2026-12-22-trend-world.md */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var TRY = node ? { page: require('../tries/page.js') } : root.QuestTries;

  var C = { ch: 4, place: 5, bag: 3 };
  function o(x) { return Object.assign({}, C, x); }
  var slides = [
    P.ask(o({ title: '랜딩 페이지가 뭐야?', q: '제품 소개 페이지를|내가 만들 수 있어?', me: '움직이는 멋진 거로!', term: '랜딩 페이지', def: '**한 가지 행동**을 부탁하는|한 장짜리 웹페이지',
      say: ['친구가 물어요. “**제품 소개 페이지**, 내가 만들 수 있어?”', '한 가지만 부탁하는 한 장. **랜딩 페이지**라고 해요.'],
      note: ['제품, 행사, 가게, 포트폴리오 소개가 모두 여기에 든다.', '광고나 링크를 누르고 처음 내려앉는 페이지라서 랜딩이라고 부른다.'] })),
    P.pair(o({ say: ['첫 화면에서 **무엇인지** 바로 알려 줘요.', '스크롤하면 **좋은 점**이 하나씩 나와요.', '마지막에 **부탁은 하나**. 주문이나 신청이에요.'],
      note: ['무엇이고 누구에게 좋은지 첫 화면에 담는다.', '세 가지면 충분하다. 실제로 있는 숫자와 후기만 쓴다.', '버튼이 여러 개면 무엇을 눌러야 할지 헷갈린다.'],
      cols: [['1 첫 화면', ['flag'], '이름과 한 줄 소개||“파도를 담은 컵”', 'me'], ['2 좋은 점', ['lens'], '가벼워요|오래 따뜻해요|안 새요', 'ai'], ['3 부탁 하나', ['coin'], '주문하기||버튼은 하나만', 'ok']] })),
    P.road(o({ title: '파도컵 소개 페이지가 되기까지', name: '파도컵 소개 페이지', preview: 'page',
      say: ['먼저 **순서만** 잡아요. 네모 칸이면 충분해요.', '색, 글자, 사진을 넣으면 **제품 느낌**이 나요.', '스킬을 끼우면 스크롤에 맞춰 **살아 움직여요**.', '컴퓨터와 **휴대폰에서 모두** 눌러 봐요.', '주소가 생겼어요. **공개는 내가** 정해요.'],
      note: ['파도컵은 이 발표를 위해 지어낸 제품이다. 예쁜 화면보다 순서를 먼저 정한다.', 'Figma에 디자인이 있으면 색과 글자를 읽어 온다. 없으면 사진과 문구만 줘도 된다.', '화면 속 움직임은 실제 웹 코드로 돌아가고 있다. 제목, 컵, 물결, 좋은 점이 차례로 움직인다.', '휴대폰에서 글자가 잘리거나 버튼이 안 눌리는 일이 가장 흔하다.', '가격, 연락처, 사진 사용 허락을 보고 공개한다. 화면의 주소는 예시다.'],
      stops: [
        { name: '기획', icon: 'sheet', gear: '소개 부탁', kind: '프롬프트', does: '보여 줄 순서를 잡아요', me: '**누구에게 무엇을** 부탁할지', tell: '“첫 화면, 좋은 점 셋, 주문 버튼 순서로 잡아 줘”' },
        { name: '재료', icon: 'weapon-figma', gear: 'Figma', kind: 'MCP', does: '디자인의 색과 글자를 읽어요', me: '제품 **사진과 문구**', tool: 'figma' },
        { name: '제작', icon: 'book-green', gear: 'GSAP Skills', kind: '스킬', does: '스크롤에 맞춰 움직여요', me: '**어디를** 움직일지', tool: 'gsap-skills' },
        { name: '검사', icon: 'weapon-browser', gear: 'Playwright', kind: 'MCP', does: '브라우저를 열어 눌러 봐요', me: '**내 휴대폰**에서도 괜찮은지', tool: 'playwright-mcp' },
        { name: '공개', icon: 'flag', gear: 'Vercel', kind: 'MCP', does: '인터넷 주소를 만들어요', me: '**가격과 연락처**가 맞는지', tool: 'vercel-mcp' }] })),
    P.window(o({ title: '움직임 사전', win: [0, 1, 2, 3, 4].map(function (i) { return i ? { cur: i, press: 'm' + i } : { cur: 0 }; }), say: ['글자와 사진이 **차례로 나타나요**. 가장 많이 써요.', '배경은 천천히, 앞은 빠르게. **깊이**가 생겨요.', '주인공은 멈추고 **설명만** 바뀌어요.', '마우스를 올리면 **대답하듯** 움직여요.', '한꺼번에 움직이면 어지러워요. **한 화면에 하나만** 살려요.'],
      note: ['이름을 알면 말로 부탁할 수 있다. 화면 왼쪽은 실제로 움직이는 예시다. 아래 이름을 눌러도 바뀐다.', '흔히 패럴랙스라고 부른다. 오른쪽 막대가 스크롤 위치다.', '고정 장면, 스티키라고도 부른다. 제품의 좋은 점을 하나씩 설명할 때 좋다.', '휴대폰에는 마우스가 없으니 눌렀을 때의 모습도 부탁한다.', '움직임을 불편해하는 사람을 위해 기기의 “동작 줄이기” 설정을 지키게 한다.'] }), 'motion', 'moves', { name: '움직임 사전', term: '소개 페이지', words: [
        { demo: 'rise', name: '등장', ask: '“제목이 아래에서 한 줄씩 올라오게 해 줘”', where: '첫 화면' },
        { demo: 'depth', name: '깊이', ask: '“스크롤할 때 배경은 천천히, 컵은 빠르게”', where: '분위기를 보여 줄 때', scroll: true },
        { demo: 'pin', name: '고정 장면', ask: '“컵은 그대로 두고 설명만 바꿔 줘”', where: '좋은 점 설명', scroll: true },
        { demo: 'react', name: '반응', ask: '“마우스를 올리면 컵이 살짝 기울게”', where: '버튼과 제품 사진' },
        { demo: 'calm', name: '덜어 내기', ask: '“한 화면에 하나만 움직이고, 동작 줄이기 설정을 지켜 줘”', where: '모든 페이지' }] }),
    P.tools(o({ title: '소개 페이지 도구 고르기', tools: 'page', mate: 'painter', hint: '만드는 순서대로 골라요', bag: [2, 2, 2, 3, 3],
      jobs: [['뻔하지 않은 화면', [['frontend-design', 'impeccable', 'hallmark', 'ui-ux-pro-max', 'taste-skill', 'unslop', 'figma', 'stitch-mcp']]], ['스크롤에 맞춰 움직이기', [['gsap-skills', 'emilkowalski-skills', 'motion-design-skill', 'transitions-dev']]], ['휴대폰에서 눌러 보기', [['playwright-mcp', 'chrome-devtools-mcp']]]],
      say: ['소개 페이지 도구창이에요. **만드는 순서대로** 칸을 놓았어요.', '디자인 스킬로 **뻔한 모습**에서 벗어나요. 장착!', '움직임은 **GSAP 스킬**이 요령을 알려 줘요.', 'Playwright가 **휴대폰 크기까지** 눌러 봐요.', '셋이면 충분해요. 공개할 때 **배포 도구**를 꺼내요.'],
      note: ['2026년 12월 24일에 공식 안내에서 요금을 확인했다. 스킬은 요령, MCP는 손잡이다.', 'Anthropic이 공개한 스킬이다. 비슷한 디자인 스킬이 많으니 모두 보기에서 견줘 본다.', 'GSAP은 웹에서 오래 쓰인 움직임 도구이고, 만든 곳이 스킬을 직접 공개했다.', '마이크로소프트가 공개한 도구다. 이 발표 자료도 이 도구로 검사했다.', '인터넷 주소를 만들어 주는 도구다. 공개하면 누구나 볼 수 있다. 장비가 많을수록 가방이 무거워지니 다 쓴 것은 뺀다.'],
      win: [{ tab: 0, at: 'frontend-design' }, { tab: 0, at: 'frontend-design', on: ['frontend-design'] }, { tab: 1, at: 'gsap-skills', on: ['frontend-design', 'gsap-skills'] }, { tab: 3, at: 'playwright-mcp', on: ['frontend-design', 'gsap-skills', 'playwright-mcp'] }, { tab: 3, at: 'vercel-mcp', on: ['frontend-design', 'gsap-skills', 'playwright-mcp'] }] })),
    P.jargon(o({ id: 'sections', field: 'web', title: '웹 용어: 페이지의 구역', pick: ['히어로', 'CTA 버튼', '벤토 그리드', '후기 영역', '푸터', '반응형'],
      intro: ['소개 페이지는 **구역을 쌓아서** 만들어요.', '위에서 아래로 구역이 이어진다. 구역마다 이름이 있어서, 이름을 부르면 그 자리만 고칠 수 있다.', '위에서 아래로', '**구역을**|쌓아요', 'webstack'],
      outro: ['“히어로, 벤토 그리드, 푸터 **순서로** 만들어 줘.”', '구역 이름을 차례대로 적으면 그대로 뼈대가 된다. 고칠 때도 “히어로만 바꿔 줘”처럼 말한다.', '이름을 이으면|**페이지 뼈대**', '사전에 더 있어요', 'combo_web'] })),
    P.jargon(o({ id: 'scroll', field: 'web', title: '웹 용어: 스크롤 효과', pick: ['스크롤 리빌', '스티키', '패럴랙스', '마키', '스크롤 스냅', '페이지 전환'],
      intro: ['아까 본 움직임에도 **부르는 이름**이 있어요.', '움직임 사전에서 본 것과 이어진다. 이름으로 부르면 설명이 짧아지고 결과도 덜 엇나간다.', '스크롤할 때', '**무엇이**|움직일까?', 'webscroll'],
      outro: ['“메뉴는 스티키로, 사진은 **스크롤 리빌로** 나오게 해 줘.”', '사진이 나타나는 동안 다른 것은 가만히 둔다. 움직임을 줄여 달라고 설정한 사람에게는 멈춘 화면을 보여 달라고 함께 부탁한다.', '한 화면에|**하나씩**', '사전에 더 있어요', 'combo_scroll'] })),
    P.order(o({ title: '이렇게 부탁해요', vague: '소개 페이지 예쁘게 만들어 줘', parts: [
        { id: 'who', key: '누구에게', text: '책상에서 차 마시는 직장인', q: '누가 사나요?', why: '한 사람을 떠올리면 문장이 또렷해져요', more: '“선물을 고르는 친구”' },
        { id: 'move', key: '움직임', text: '컵은 떠 있고, 좋은 점은 하나씩 나타나게', q: '어디가 움직이나요?', why: '움직임 사전의 말을 그대로 쓰면 통해요', more: '“첫 화면 제목만 한 줄씩 올라오게”' },
        { id: 'must', key: '꼭 넣기', text: '가격, 사러 가기 버튼 하나', q: '무엇을 눌러야 하죠?', why: '누를 것이 하나라야 헷갈리지 않아요', more: '“신청 버튼 하나, 전화번호”' }],
      say: ['“예쁘게 만들어 줘”로는 **어디서 본 페이지**가 나와요.', '**누구에게 무엇을** 권하는지 말해요.', '**움직임**은 한 화면에 하나씩 정해요.', '**꼭 넣을 말**은 그대로 적어 줘요.'],
      note: ['AI는 가장 흔한 모습을 고르기 쉽다.', '한 사람을 떠올리면 문장이 또렷해진다.', '방금 본 움직임 사전의 말을 그대로 쓴다.', '가격과 연락처는 내가 적은 그대로 넣어 달라고 한다.'] })),
    TRY.page,
    P.need(o({ equipped: 0, title: '나에게 필요할까?', heads: ['이럴 때 필요해요', '이럴 때는 권하지 않아요'], yes: ['제품이나 행사를 알릴 주소가 필요하다', '사진과 보여 줄 말이 있다', '받고 싶은 행동이 하나다'], no: ['단톡방 글 하나면 충분하다', '결제와 회원 가입까지 필요하다', '소개할 내용이 자주 바뀐다'],
      tips: ['움직임 없이 먼저 완성하고, 한 화면에 하나씩만 더해요', '다시 만들기보다 “첫 화면 제목만”처럼 한 곳씩 고쳐요'],
      say: ['이럴 때 필요해요', '이럴 때는 권하지 않아요', '고수의 공략'], note: ['행사 안내, 새 제품, 작품 모음이 좋은 예다.', '결제나 가입은 웹과 앱 공방에서 다룬다.', '한 곳씩 고치면 잘된 부분이 망가지지 않는다.'] }))
  ];
  P.register(4, slides);

  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
