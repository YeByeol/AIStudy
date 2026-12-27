/* Step 9: 성 = 오케스트레이션. From my seat I split the work between several AIs. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var ROLES = [['tank', '조사', '맛집|찾기', 420], ['dealer', '쓰기', '안내문|쓰기', 960], ['healer', '검토', '원본과|맞춰 보기', 1500]];
  var roles = [];
  ROLES.forEach(function (r, i) {
    roles.push(K.who(r[0], r[3], 11, { on: 3 }), K.tag(r[1], r[3], { on: 3, tone: 'ai' }), K.card('**' + (i + 1) + '** ' + r[2], r[3] - 170, 190, 340, { on: 3, tone: 'ai', cls: 'center' }));
    if (i < 2) roles.push(K.line(r[3] + 185, 260, r[3] + 355, 260, { on: 3, tone: 'ai' }));
  });

  // One room per AI, side by side, the way apps like Orca and Paseo show them.
  var ROOMS = ['맛집 찾기', '숙소 후기 보기', '안내문 쓰기'], board = [];
  ROOMS.forEach(function (name, i) {
    var x = 70 + i * 610, done = i ? 5 : 3;
    board.push(K.box(x, 206, 560, 454, { cls: 'slotbox', still: true }), K.card('**' + name + '**', x + 10, 212, 540, { cls: 'bare center big' }),
      K.chip('기다리는 중', x + 178, 296, { on: [1, 1] }), K.chip('일하는 중', x + 194, 296, { on: [2, i === 1 ? 4 : 2], tone: 'ai' }), K.chip('끝났어요', x + 198, 296, { on: done, tone: 'ok' }));
  });
  function work(i, text, on, tone) { return K.card(text, 130 + i * 610, 388, 440, { on: on, tone: tone, cls: 'big' }); }
  function ask(text, on) { return K.card('“' + text + '”', 560, 84, 800, { on: on, tone: 'me', cls: 'big center' }); }
  board.push(ask('셋이 나눠서 **준비해 줘**', [2, 3]), ask('**아침 9시**에 만나자', [4, 4]), ask('**B 숙소**로 정할게', 5),
    work(0, '다섯 곳을|찾아보는 중', [2, 2], 'ai'), work(0, '초당 순두부|커피 거리', 3, 'ok'),
    work(1, '세 곳의 후기를|읽는 중', [2, 4], 'ai'), work(1, 'A  밤에 시끄러움|**B  깨끗하고 조용**|C  주차가 어려움', 5, 'ok'),
    work(2, '여행 소개를|쓰는 중', [2, 2], 'ai'), K.chip('막혔어요', 1488, 296, { on: [3, 3], tone: 'bad' }), work(2, '몇 시에|모일까요?', [3, 3], 'bad'),
    K.chip('일하는 중', 1484, 296, { on: [4, 4], tone: 'ai' }), work(2, '아침 9시로|이어서 쓰는 중', [4, 4], 'ai'), work(2, '4월 10일|아침 9시 집합', 5, 'ok'),
    K.box(680, 206, 560, 454, { on: 5, cls: 'chosen', still: true }));

  var slides = [
    P.ask({ ch: 9, place: 10, title: 'AI 여러 개를 같이 써?', bag: 3, q: 'AI 여러 개를|어떻게 같이 써?', me: '창을 여러 개 여나?', term: '오케스트레이션', def: '**역할을 나누고 순서를 정해** AI 여럿을 쓰는 것',
      say: ['안내문에 **점심 장소**를 넣고 검토까지 하려면, 여러 AI에게 어떻게 나눠 줄까요?', '**역할을 나누고 순서를 정해요**. 이걸 오케스트레이션이라고 해요.', '조사가 끝나면 쓰고, 다 쓰면 **검토해요**. 순서가 있어요.', '**성**에서 지휘하듯, 일을 나누고 고르는 건 나예요.'],
      note: ['마지막 단계다. 다 쓸 필요는 없고 큰 그림만 보면 된다고 안심시킨다.', '이름은 어렵지만 뜻은 지휘하기다. 여러 악기가 제때 소리 내게 하는 일과 같다.', '순서도 역할만큼 중요하다. 게임에서 파티를 짜는 것과 비슷하다.', '성은 여러 AI를 지휘하는 자리를 그린 그림이다. 앱에 그런 기능이 있는 것은 아니다. AI들은 저마다 8단계에서 본 하네스 안에서 일하고, 나는 일을 나누고 결과를 고른다.'],
      extra: roles.map(function (a) { a.on = [3, 3]; return a; }).concat([
        K.item('castle', 40, 128, 22, { on: 4 }), K.who('player', 700, 10, { on: 4, hop: 4 }), K.tag('나', 700, { on: 4, tone: 'me' }), K.say('셋이 나눠서 해 줘', 570, 280, 420, { on: 4, tone: 'me', tail: 110 }),
        K.who('tank', 1100, 10, { on: 4 }), K.tag('조사', 1100, { on: 4, tone: 'ai' }), K.who('dealer', 1410, 10, { on: 4 }), K.tag('쓰기', 1410, { on: 4, tone: 'ai' }), K.who('healer', 1720, 10, { on: 4 }), K.tag('검토', 1720, { on: 4, tone: 'ai' })]) }),
    P.slide({ ch: 9, place: 10, title: '여러 AI를 부르는 앱은 이렇게 움직여요', bag: 3, use: [7, 6, 5, 5, 4], equipped: 4,
      say: ['이번엔 **동시에 할 수 있는 일**을 세 작업방에 나눠 볼게요.', '방마다 동시에 일해요. 대신 **사용량도 더** 들어요.', '끝난 방과 **막힌 방**이 한눈에 보여요.', '막힌 방에만 가서 **대답해 줘요**.', '바다와 가장 가깝고 조용하다는 후기도 있는 **B 숙소**로 정할게요.'],
      note: ['서로 같은 파일을 고치지 않도록 조사와 쓰기를 따로 나눈다. 숙소와 점심 메뉴는 결과를 모은 뒤 내가 정한다.', '숙소 세 곳은 6단계에서 찾아 둔 후보다. 여기서는 그 후기를 읽는다. 저마다 따로 읽고 쓰니 사용량이 늘어난다. 오른쪽 금색 구슬이 줄어드는 것을 짚는다. 서로 기다리지 않아도 되는 일이라 함께 시작할 수 있다. 앞에서 본 조사, 쓰기, 검토처럼 순서가 있는 일은 차례로 한다.', '여러 창을 하나씩 열어 볼 필요가 없다. 이것이 이런 앱을 쓰는 가장 큰 이유다.', 'AI가 물으면 창을 열어 한 줄로 답하면 된다.', 'B는 1박 40만 원, 바다까지 100m라 예산 안에서 가장 가깝다. 후기도 보고 내가 고른다. 점심은 초당 순두부로 정하고, 모임 시간까지 안내문에 넣는다.'] }, 'board', 'play', { actors: board }),
    P.window({ ch: 9, place: 10, equipped: 0, bag: 3, use: 5,
      say: ['여러 AI에게 나눠 준 일을 **한곳에서** 볼 수도 있어요.', '**Orca**는 동료마다 작업방을 나눠 줘요. 2부에서 자세히 볼게요.'],
      note: ['어떤 앱을 쓰든 역할과 순서를 정해 주는 것이 먼저다.', '지금은 새 앱을 설치하지 않고도 해 볼 수 있는 방법을 보자.'],
      win: [{ tab: 0, all: true }, { tab: 0, at: 'o-orca' }] },
      'window', 'tools', { win: 'orch' }),
    REAL(9),
    P.slide({ ch: 9, place: 10, bag: 3, equipped: 0, title: '이 앱은 무슨 역할?',
      say: ['앱 하나가 **여러 역할**을 맡아요. 이름보다 지금 하는 일을 보세요.'],
      note: ['예를 들어 ChatGPT로 대화도 하고 예약도 할 수 있다. 표에는 이번에 다룬 역할만 적었다. 빈칸은 못 한다는 뜻이 아니다.'] }, 'roles', 'roles', { data: {
        cols: [[1, '대화'], [6, '일 맡기기'], [7, '자동화와 봇'], [8, '하네스'], [9, '여러 AI 함께']],
        rows: [['ChatGPT', ['대화', 'Work', '예약, Dots', '', '']], ['Claude', ['대화', 'Cowork', '예약, Duet', '', '']], ['Gemini', ['대화', 'Deep Research', '예약, 비서', '', '']], ['Codex', ['', '제작', '', '하네스', '나눠 맡기기']], ['Claude Code', ['', '제작', '', '하네스', '나눠 맡기기']], ['Hermes', ['', '', 'AI 봇', '하네스', '나눠 맡기기']], ['Orca', ['', '', '오르카 봇', '', '작업방 나누기']]],
        focus: [{}] } }),
    P.need({ ch: 9, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['일을 따로 나눌 수 있다', '틀리면 곤란해 검토가 중요하다', '시안을 여러 개 받아 고르고 싶다'], no: ['혼자 물어도 금방 끝난다', '나눌 것 없는 한 덩어리다', '결과를 모아 볼 시간이 없다'],
      tips: ['만든 AI와 검토하는 AI를 나누고, 검토에는 원본도 함께 줘요', '혼자 될 일에는 부르지 않고, 처음엔 검토할 AI 하나만 더 불러요'],
      say: ['처음엔 **검토할 AI 하나**만 더 불러 보세요. 원문과 기준도 함께 주세요.'], note: ['만든 쪽과 확인하는 쪽을 나누면 된다. 결과가 다르면 내가 원문을 보고 결정한다. 이제 여행 준비 중 어디서 어떤 도구를 썼는지 정리한다.'] })
  ];

  P.register(9, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
