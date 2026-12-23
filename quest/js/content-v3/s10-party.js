/* Step 10: 성 = 오케스트레이션. From my seat I split the work between several AIs. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var ROLES = [['tank', '조사', '맛집과 날씨|찾기', 420], ['dealer', '쓰기', '안내문|쓰기', 960], ['healer', '검토', '원본과|맞춰 보기', 1500]];
  var roles = [];
  ROLES.forEach(function (r, i) {
    roles.push(K.who(r[0], r[3], 11, { on: 3 }), K.tag(r[1], r[3], { on: 3, tone: 'ai' }), K.card('**' + (i + 1) + '** ' + r[2], r[3] - 170, 190, 340, { on: 3, tone: 'ai', cls: 'center' }));
    if (i < 2) roles.push(K.line(r[3] + 185, 260, r[3] + 355, 260, { on: 3, tone: 'ai' }));
  });
  var party = [];
  ROLES.forEach(function (r, i) {
    var x = 720 + i * 420;
    party.push(K.who(r[0], x, 11, { on: 2, hop: i === 2 ? 3 : 0 }), K.tag(r[1], x, { on: 2, tone: 'ai' }), K.item('bag', x - 175, 540, 5, { on: 4 }), K.item('coin', x + 90, 555, 4, { on: 4 }));
  });

  // One room per AI, side by side, the way apps like Orca and Paseo show them.
  var ROOMS = [['scout', '맛집 찾기'], ['dealer', '숙소 비교'], ['scribe', '안내문 쓰기']], board = [];
  ROOMS.forEach(function (r, i) {
    var x = 440 + i * 480, cx = x + 220;
    board.push(K.box(x, 100, 440, 560, { cls: 'slotbox', still: true }), K.card('**' + r[1] + '**', x + 10, 116, 420, { cls: 'bare center big' }), K.who(r[0], cx, 10, { hop: 2 }),
      K.chip('기다리는 중', x + 118, 220, { on: [1, 1] }), K.chip('일하는 중', x + 134, 220, { on: i === 2 ? [2, 2] : i === 1 ? [2, 4] : [2, 2], tone: 'ai' }));
  });
  board.push(K.chip('끝났어요', 578, 220, { on: 3, tone: 'ok' }), K.chip('끝났어요', 1058, 220, { on: 5, tone: 'ok' }),
    K.chip('막혔어요', 1538, 220, { on: [3, 3], tone: 'bad' }), K.say('10일? 11일?', 1430, 400, 360, { on: [3, 3], tone: 'bad', tail: 180 }),
    K.chip('일하는 중', 1534, 220, { on: [4, 4], tone: 'ai' }), K.chip('끝났어요', 1538, 220, { on: 5, tone: 'ok' }),
    K.who('player', 210, 12), K.tag('나', 210, { tone: 'me' }), K.say('셋이 나눠서|준비해 줘', 60, 340, 310, { on: [2, 2], tone: 'me', tail: 140 }), K.say('10일이 맞아!', 60, 340, 310, { on: [4, 4], tone: 'me', tail: 140 }), K.say('이 숙소로|정할게', 60, 340, 310, { on: 5, tone: 'me', tail: 140 }));

  var slides = [
    P.ask({ ch: 10, place: 10, title: 'AI 여러 개를 같이 써?', bag: 3, q: 'AI 여러 개를|어떻게 같이 써?', me: '창을 여러 개 여나?', term: '오케스트레이션', def: 'AI 여럿의 **역할과 순서**를 나누는 것',
      say: ['친구가 물어요. “AI **여러 개**를 어떻게 같이 써?”', '**역할과 순서**를 나눠요. 이걸 오케스트레이션이라고 해요.', '조사가 끝나면 쓰고, 다 쓰면 **검토해요**. 순서가 있어요.', '**성**에서 지휘하듯, 일을 나누고 고르는 건 나예요.'],
      note: ['마지막 단계다. 다 쓸 필요는 없고 큰 그림만 보면 된다고 안심시킨다.', '이름은 어렵지만 뜻은 지휘하기다. 여러 악기가 제때 소리 내게 하는 일과 같다.', '순서도 역할만큼 중요하다. 게임에서 파티를 짜는 것과 비슷하다.', '성은 여러 AI를 지휘하는 자리를 그린 그림이다. 앱에 그런 기능이 있는 것은 아니다. AI들은 저마다 9단계에서 본 하네스 안에서 일하고, 나는 일을 나누고 결과를 고른다.'],
      extra: roles.map(function (a) { a.on = [3, 3]; return a; }).concat([
        K.item('castle', 40, 128, 22, { on: 4 }), K.who('player', 700, 10, { on: 4, hop: 4 }), K.tag('나', 700, { on: 4, tone: 'me' }), K.say('셋이 나눠서 해 줘', 570, 280, 420, { on: 4, tone: 'me', tail: 110 }),
        K.who('tank', 1100, 10, { on: 4 }), K.tag('조사', 1100, { on: 4, tone: 'ai' }), K.who('dealer', 1410, 10, { on: 4 }), K.tag('쓰기', 1410, { on: 4, tone: 'ai' }), K.who('healer', 1720, 10, { on: 4 }), K.tag('검토', 1720, { on: 4, tone: 'ai' })]) }),
    P.slide({ ch: 10, place: 10, title: '혼자 할 때, 나눠 할 때', bag: [4, 3, 3, 3], use: [7, 6, 5, 3], equipped: 2,
      say: ['혼자 쓰고 혼자 검토하면, **제 실수를 못 봐요**.', '조사, 쓰기, 검토로 **역할을 나눠요**.', '검토하는 AI가 **틀린 날짜를 찾아냈어요**.', '저마다 가방이 있어 넓게 보지만, **사용량도 더 들어요**.'],
      note: ['사람도 자기 글의 오타를 잘 못 본다.', '한 앱에서 새 대화를 열어 검토만 맡겨도 이미 나눈 것이다.', '원본을 함께 줘야 찾을 수 있다. 마지막 판단은 내가 한다.', '각자 따로 읽고 쓰니 사용량이 늘어난다. 왼쪽 아래 금색 구슬이 줄어드는 것을 짚는다. 많고 적음을 보여 주는 그림이다.'] }, 'game', 'play', { actors: [
        K.who('player', 200, 11), K.tag('나', 200, { tone: 'me' }),
        K.who('scribe', 760, 12, { on: [1, 1] }), K.tag('혼자 일하는 AI', 760, { on: [1, 1], tone: 'ai' }), K.say('제가 봐도 완벽해요!', 560, 330, 440, { on: [1, 1], tone: 'ai', tail: 170 }),
        K.card('**안내문**|4월 **11일** 출발!|회비는 8만 원', 1200, 200, 500, { on: [1, 1], tone: 'bad' }), K.chip('원본은 4월 10일', 1290, 450, { on: [1, 1], tone: 'bad' }),
        K.card('맛집과 날씨', 560, 190, 320, { on: 2, cls: 'center' }), K.card('안내문', 980, 190, 320, { on: 2, cls: 'center' }), K.card('원본과 대조', 1400, 190, 320, { on: [2, 2], cls: 'center' }), K.line(890, 236, 970, 236, { on: 2, tone: 'ai' }), K.line(1310, 236, 1390, 236, { on: 2, tone: 'ai' }),
        K.card('10일이에요!', 1400, 190, 320, { on: 3, tone: 'ok', cls: 'center' })
      ].concat(party) }),
    P.slide({ ch: 10, place: 10, title: '여러 AI를 부르는 앱은 이렇게 움직여요', bag: 3, equipped: 0,
      say: ['이런 앱은 AI마다 **작업방**을 따로 줘요.', '일을 나눠 주면 **방마다 동시에** 일해요.', '끝난 방과 **막힌 방**이 한눈에 보여요.', '막힌 방에만 가서 **대답해 줘요**.', '모인 결과에서 **고르는 사람은 나**예요.'],
      note: ['방이 따로라 서로의 파일을 덮어쓰지 않는다. Orca와 Paseo가 이렇게 나눈다.', '서로 기다리지 않아도 되는 일이라 함께 시작할 수 있다. 앞에서 본 조사, 쓰기, 검토처럼 순서가 있는 일은 차례로 한다.', '여러 창을 하나씩 열어 볼 필요가 없다. 이것이 이런 앱을 쓰는 가장 큰 이유다.', 'AI가 모르는 것을 지어내지 않고 물어보는 편이 좋다.', '합친 뒤에는 날짜와 이름을 원본과 한 번 더 맞춘다.'] }, 'board', 'play', { actors: board }),
    P.window({ ch: 10, place: 10, equipped: 0, bag: 3, use: 5,
      say: ['성에서 쓰는 도구예요. **지휘하는 앱**부터 볼까요?', 'Orca와 Paseo는 AI마다 **일하는 방을 나눠** 줘요.', '새 앱 없이, 쓰던 AI 안에서 **도우미를 불러도** 돼요.', '직접 조립하는 부품은 **개발자용**이에요. 이름만 알아도 돼요.', '처음엔 **검토할 AI 하나**만 더 불러 봐요.'],
      note: ['세 갈래로 모았다. 질문이 나오면 직접 눌러 비교해 준다. 2026년 12월 24일, 공식 문서 기준이다.', 'Orca는 컴퓨터에서 여러 회사의 AI를 방마다 부르고, Paseo는 휴대폰에서 이어 본다. Orca 사용 방법은 2부에서 자세히 본다.', 'Claude Code와 Codex 안에서 “조사는 도우미에게 맡겨 줘”라고 하면 된다. 도우미의 진짜 이름은 서브에이전트다.', 'LangGraph, CrewAI 같은 이름은 뉴스에 자주 나온다. 코드를 쓰는 사람이 AI 팀을 만들 때 쓰는 부품이다.', '여럿을 부르면 사용량도 그만큼 는다. 혼자 될 일에는 부르지 않는다.'],
      win: [{ tab: 0, all: true }, { tab: 0, at: 'o-paseo', cmp: ['o-orca', 'o-paseo'] }, { tab: 1, at: 'o-cc-subagents', cmp: ['o-codex-subagents', 'o-cc-subagents'] }, { tab: 2, all: true, cmp: [] }, { tab: 1, cmp: ['o-codex-subagents', 'o-cc-subagents'] }] },
      'window', 'tools', { win: 'orch' }),
    REAL(10),
    P.slide({ ch: 10, place: 10, bag: 3, equipped: 0, title: '이 앱은 무슨 역할?',
      say: ['앱 하나가 **여러 역할**을 맡기도 해요.', 'ChatGPT는 대화도 하고, 일도 하고, **예약도** 해요.', 'Codex와 Claude Code는 일도 하고, **하네스**도 갖췄어요.', 'Orca는 여러 AI를 **함께 부르는 앱**이에요.', '이름이 헷갈리면 **지금 무슨 역할**인지 물어봐요.'],
      note: ['7단계와 9단계에 같은 이름이 나온 까닭이다. 이 발표에서 다룬 역할만 적었다. 빈칸이 “못 한다”는 뜻은 아니다.', 'Work는 7단계, 예약과 Dots는 8단계에서 봤다. Claude의 Duet과 Gemini 에이전트도 8단계에서 본 늘 켜진 비서다.', '일하는 AI와 하네스가 한 제품에 함께 들어 있다. 나눠 맡기는 기능도 있다.', 'Orca는 두뇌를 직접 만들지 않고 다른 회사의 AI를 불러 모은다.', '맨 윗줄의 다섯 역할만 기억하면 새 앱이 나와도 어디에 놓을지 알 수 있다.'] }, 'roles', 'roles', { data: {
        cols: [[1, '대화'], [7, '일 맡기기'], [8, '자동화와 봇'], [9, '하네스'], [10, '여러 AI 함께']],
        rows: [['ChatGPT', ['대화', 'Work', '예약, Dots', '', '']], ['Claude', ['대화', 'Cowork', '예약, Duet', '', '']], ['Gemini', ['대화', '심층 조사', '예약, 비서', '', '']], ['Codex', ['', '제작', '', '하네스', '나눠 맡기기']], ['Claude Code', ['', '제작', '', '하네스', '나눠 맡기기']], ['Hermes', ['', '', 'AI 봇', '하네스', '나눠 맡기기']], ['Orca', ['', '', '오르카 봇', '', '작업방 나누기']]],
        focus: [{}, { rows: [0] }, { rows: [3, 4] }, { rows: [6] }, { heads: true }] } }),
    P.need({ ch: 10, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['일을 따로 나눌 수 있다', '틀리면 곤란해 검토가 중요하다', '팀이 같은 방법을 써야 한다'], no: ['혼자 물어도 금방 끝난다', '나눌 것 없는 한 덩어리다', '결과를 모아 볼 시간이 없다'],
      tips: ['만든 AI와 검토하는 AI를 나누고, 검토에는 원본도 함께 줘요', '혼자 될 일에는 부르지 않고, 있는 스킬은 빌려 써요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['처음이라면 검토 창 하나만 더 열어 본다.', '모두가 써야 하는 방법은 아니다.', '남이 만든 것을 빌릴 때는 만든 사람과 달라는 권한부터 본다.'] })
  ];

  P.register(10, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
