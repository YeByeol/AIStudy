/* Step 9: 길드와 파티 = 오케스트레이션. Big picture, short. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var SHOPS = root.QuestShops || require('./shops.js');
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
    P.ask({ ch: 9, place: 7, title: 'AI 여러 개를 같이 써?', bag: 3, q: 'AI 여러 개를|어떻게 같이 써?', me: '창을 여러 개 여나?', term: '오케스트레이션', def: 'AI 여럿의 **역할과 순서**를 나누는 것',
      say: ['친구가 물어요. “AI **여러 개**를 어떻게 같이 써?”', '**역할과 순서**를 나눠요. 이걸 오케스트레이션이라고 해요.', '게임의 **파티**처럼, 저마다 맡은 일이 있어요.', '**길드**처럼 사람끼리는 잘된 방법과 자료를 나눠요.'],
      note: ['지금부터 두 단계는 큰 그림이다. 다 쓸 필요는 없다고 안심시킨다.', '이름은 어렵지만 뜻은 지휘하기다. 여러 악기가 제때 소리 내게 하는 일과 같다.', '조사가 끝나야 쓰고, 써야 검토한다. 순서도 역할만큼 중요하다.', '파티는 이번 일을 같이 하는 AI들이고, 길드는 같이 일하는 사람들이다. 길드라는 기능이 앱에 있는 것은 아니다. 스킬이나 프로젝트를 같이 쓰는 것을 말한다.'],
      extra: roles.map(function (a) { a.on = [3, 3]; return a; }).concat([
        K.item('guild-hall', 200, 170, 19, { on: 4 }), K.chip('길드 = 같이 쓰는 사람들', 190, 90, { on: 4, tone: 'dark', cls: 'big' }),
        K.item('skillbook', 860, 130, 7, { on: 4 }), K.card('**스킬**|잘된 방법', 1060, 130, 560, { on: 4, cls: 'big' }), K.item('crate', 860, 380, 7, { on: 4 }), K.card('**프로젝트**|함께 보는 자료', 1060, 380, 560, { on: 4, cls: 'big' })]) }),
    P.slide({ ch: 9, place: 8, title: '혼자 사냥과 파티 사냥', bag: [4, 3, 3, 3], equipped: 2,
      say: ['혼자 쓰고 혼자 검토하면, **제 실수를 못 봐요**.', '조사, 쓰기, 검토로 **역할을 나눠요**.', '검토하는 AI가 **틀린 날짜를 찾아냈어요**.', '저마다 가방이 있어 넓게 보지만, **사용량도 더 들어요**.'],
      note: ['사람도 자기 글의 오타를 잘 못 본다.', '한 앱에서 새 대화를 열어 검토만 맡겨도 작은 파티가 된다.', '원본을 함께 줘야 찾을 수 있다. 마지막 판단은 내가 한다.', '각자 따로 읽고 쓰니 사용량이 늘어난다. 동전은 많고 적음을 보여 주는 그림이다.'] }, 'game', 'play', { actors: [
        K.who('player', 200, 11), K.tag('나', 200, { tone: 'me' }),
        K.who('scribe', 760, 12, { on: [1, 1] }), K.tag('혼자 일하는 AI', 760, { on: [1, 1], tone: 'ai' }), K.say('제가 봐도 완벽해요!', 560, 330, 440, { on: [1, 1], tone: 'ai', tail: 170 }),
        K.card('**안내문**|4월 **11일** 출발!|회비는 8만 원', 1200, 200, 500, { on: [1, 1], tone: 'bad' }), K.chip('원본은 4월 10일', 1290, 450, { on: [1, 1], tone: 'bad' }),
        K.card('맛집과 날씨', 560, 190, 320, { on: 2, cls: 'center' }), K.card('안내문', 980, 190, 320, { on: 2, cls: 'center' }), K.card('원본과 대조', 1400, 190, 320, { on: [2, 2], cls: 'center' }), K.line(890, 236, 970, 236, { on: 2, tone: 'ai' }), K.line(1310, 236, 1390, 236, { on: 2, tone: 'ai' }),
        K.card('10일이에요!', 1400, 190, 320, { on: 3, tone: 'ok', cls: 'center' })
      ].concat(party) }),
    P.slide({ ch: 9, place: 8, title: '여러 AI를 부르는 앱은 이렇게 움직여요', bag: 3, equipped: 0,
      say: ['이런 앱은 AI마다 **작업방**을 따로 줘요.', '일을 나눠 주면 **방마다 동시에** 일해요.', '끝난 방과 **막힌 방**이 한눈에 보여요.', '막힌 방에만 가서 **대답해 줘요**.', '모인 결과에서 **고르는 사람은 나**예요.'],
      note: ['방이 따로라 서로의 파일을 덮어쓰지 않는다. Orca와 Paseo가 이렇게 나눈다.', '서로 기다리지 않아도 되는 일이라 함께 시작할 수 있다. 앞에서 본 조사, 쓰기, 검토처럼 순서가 있는 일은 차례로 한다.', '여러 창을 하나씩 열어 볼 필요가 없다. 이것이 이런 앱을 쓰는 가장 큰 이유다.', 'AI가 모르는 것을 지어내지 않고 물어보는 편이 좋다.', '합친 뒤에는 날짜와 이름을 원본과 한 번 더 맞춘다.'] }, 'board', 'play', { actors: board }),
    SHOPS.party,
    REAL(9),
    P.pair({ ch: 9, place: 7, equipped: 0, bag: 3,
      say: ['간단한 일은 **혼자**가 빠르고 싸요.', '나눌 수 있거나 검토가 중요하면 **파티**예요.', '되풀이해서 쓸 방법은 **스킬이나 프로젝트**로 저장해 같이 써요.'],
      note: ['여럿을 부른다고 늘 좋아지지는 않는다.', '서로 기다리지 않아도 되는 일일수록 효과가 크다.', '7단계의 에이전트, 5단계의 스킬이 여기서 함께 쓰인다.'],
      cols: [['혼자', ['scribe'], '문장 다듬기|짧은 요약||바로 끝나요', 'white'], ['파티', ['tank', 'healer'], '여러 곳 조사|글쓰기와 검토||사용량이 더 들어요', 'ai'], ['같이 쓰기', ['guild-hall'], '스킬 나누기|자료 함께 보기||한 번 만들어 같이', 'ok']] }),
    P.need({ ch: 9, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['일을 따로 나눌 수 있다', '틀리면 곤란해 검토가 중요하다', '팀이 같은 방법을 써야 한다'], no: ['혼자 물어도 금방 끝난다', '나눌 것 없는 한 덩어리다', '결과를 모아 볼 시간이 없다'],
      tips: ['만든 AI와 검토하는 AI를 나누고, 검토에는 원본도 함께 줘요', '혼자 될 일에는 부르지 않고, 있는 스킬은 빌려 써요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['처음이라면 검토 창 하나만 더 열어 본다.', '모두가 써야 하는 장비가 아니다.', '남이 만든 것을 빌릴 때는 만든 사람과 달라는 권한부터 본다.'] }),
    P.answer({ ch: 9, place: 7, equipped: 0, bag: 3, q: 'AI 여러 개를|어떻게 같이 써?', reply: '파티처럼 **역할과 순서**를|나누면 돼', icon: 'guild-hall',
      say: ['다시 물어볼게요. “AI **여러 개**를 어떻게 같이 써?”', '역할과 순서를 나누는 것, **오케스트레이션**. 한 칸 남았어요!'], note: ['잠깐 기다린다.', '다음 예고: "이 모든 것을 어디에 모아 둘까요?"'] })
  ];

  P.register(9, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
