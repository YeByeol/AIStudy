/* Step 1: 캐릭터 선택 = 앱과 모델. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var SHOPS = root.QuestShops || require('./shops.js');
  var APPS = [['ChatGPT', 'strategist', 'GPT'], ['Claude', 'scribe', 'Opus, Sonnet|Haiku'], ['Gemini', 'scout', 'Helium, Neon|Carbon']];
  var board = [K.card('**앱**|누르는 화면', 110, 130, 350, { on: 3, tone: 'me', cls: 'center' }), K.card('**모델**|생각하는 두뇌', 110, 420, 350, { on: 4, tone: 'ai', cls: 'center' })];
  APPS.forEach(function (a, i) {
    var x = 520 + i * 440;
    board.push(K.box(x, 40, 410, 600, { on: 3, cls: 'col', still: true }), K.item('phone', x + 133, 56, 6, { on: 3 }), K.card('**' + a[0] + '**', x + 5, 206, 400, { on: 3, cls: 'bare center big' }),
      K.item(a[1], x + 121, 292, 7, { on: 4 }), K.card(a[2], x + 25, 474, 360, { on: 4, tone: 'ai', cls: 'center' }));
  });

  // One maker per column: the brain on top, its talking app and its working app below.
  var FAMILY = [['GPT', 'strategist', 'ChatGPT', 'Codex'], ['Opus, Sonnet|Haiku', 'scribe', 'Claude', 'Claude Code'], ['Helium, Neon|Carbon', 'scout', 'Gemini', 'Antigravity']];
  var family = [];
  FAMILY.forEach(function (m, i) {
    var x = 55 + i * 610, from = i ? i + 2 : 1, apps = i ? i + 2 : 2;
    family.push(K.box(x, 96, 590, 556, { on: from, cls: 'col', still: true }),
      K.item(m[1], x + 24, 112, 7, { on: from, hop: 5 }), K.card('**' + m[0] + '**', x + 206, m[0].indexOf('|') > 0 ? 130 : 156, 360, { on: from, tone: 'ai', cls: 'center' }),
      K.item('phone', x + 44, 318, 6, { on: apps }), K.card('**' + m[2] + '**|묻고 대화하는 앱', x + 200, 322, 380, { on: apps, cls: 'bare' }),
      K.item('outfit', x + 44, 486, 6, { on: apps }), K.card('**' + m[3] + '**|파일 일을 맡기는 앱', x + 200, 490, 380, { on: apps, cls: 'bare' }));
  });

  var slides = [
    P.ask({ ch: 1, place: 1, title: '앱이랑 모델, 달라?', bag: 1, q: 'ChatGPT랑 GPT는|같은 거 아니야?', me: '비슷한 말 아닌가?', term: '앱과 모델', def: '앱은 화면, 모델은 **두뇌**',
      say: ['친구가 물어요. “ChatGPT랑 GPT, **같은 거 아니야?**”', '한 줄로 답하면, 앱은 **화면**이고 모델은 **두뇌**예요.', '앱은 내가 **열고 누르는 곳**이에요. ChatGPT, Claude, Gemini가 앱 이름이죠.', '모델은 그 안에서 **답을 만드는 두뇌**예요. 여러 개예요.'],
      note: ['뉴스에서 새 모델이 나왔다는 말과 새 앱이 나왔다는 말을 헷갈린 적이 있는지 묻는다.', '이 한 줄이 이번 단계의 전부다. 휴대폰 앱과 그 안의 두뇌로 떠올리면 된다.', '세 앱은 화면과 메뉴가 서로 다르다.', '모델 이름은 자주 바뀐다. 외우지 말고 앱 안에 두뇌가 여럿 있다는 것만 기억한다.'], extra: board }),
    SHOPS.apps,
    P.slide({ ch: 1, place: 1, title: '같은 두뇌, 앱만 다르게', bag: 1, equipped: 0,
      say: ['회사마다 **두뇌**를 만들어요. GPT는 OpenAI의 두뇌예요.', '그 두뇌를 **여러 앱**에서 써요. ChatGPT와 Codex예요.', 'Claude와 **Claude Code**도 같은 관계예요.', '구글은 Gemini와 **Antigravity**예요.', '이름이 헷갈리면 **두뇌인지 앱인지** 먼저 봐요.'],
      note: ['바로 앞에서 고른 앱을 떠올린다. 앱 이름과 두뇌 이름이 따로 있다는 점만 짚는다.', 'ChatGPT는 대화로 묻는 앱, Codex는 폴더 속 파일을 만들고 고치는 앱이다. 요즘은 ChatGPT에서도 일을 맡길 수 있어서 경계가 조금씩 겹친다.', 'Claude는 앱 이름이면서 두뇌 이름에도 붙는다. Opus, Sonnet, Haiku는 두뇌의 크기다.', 'Gemini도 앱과 두뇌에 함께 붙는 이름이다. Antigravity는 구글 앱이지만 다른 회사의 두뇌도 고를 수 있다. 고를 수 있는 두뇌는 앱에서 확인한다.', '아래 칸의 앱들은 7단계 직업과 10단계 사령부에서 다시 만난다. 지금은 이름만 구분하면 된다.'] }, 'brain', 'play', { actors: family }),
    P.slide({ ch: 1, place: 1, title: '같은 앱, 두뇌만 다르게', bag: 1, equipped: 0,
      say: ['같은 앱 안에서도 **두뇌의 크기**를 고를 수 있어요.', '가벼운 일은 **작은 두뇌**가 금방 끝내요.', '따질 것이 많은 일은 **큰 두뇌**가 꼼꼼해요.', '큰 두뇌만 쓰면 **사용 한도**가 빨리 줄어요.'],
      note: ['크기는 이해를 돕는 그림이다. 앱에서는 빠른 모델, 똑똑한 모델 같은 설명으로 보인다.', '이름 짓기, 문장 다듬기, 짧은 번역이 여기에 든다.', '조건이 여러 개 얽히면 큰 모델이나 오래 생각하는 방식이 낫다.', '동전 수는 많고 적음만 보여 주는 그림이다. 실제 값이 아니다.'] }, 'game', 'play', { actors: [
        K.who('scribe', 420, 8, { at: { 3: { o: 0.35 }, 4: { o: 1 } }, hop: 2 }), K.tag('작은 두뇌', 420, { tone: 'ai' }),
        K.who('scribe', 960, 11, { at: { 2: { o: 0.35 }, 4: { o: 1 } } }), K.tag('중간 두뇌', 960, { tone: 'ai' }),
        K.who('scribe', 1500, 15, { at: { 2: { o: 0.35 }, 3: { o: 1 } }, hop: 3 }), K.tag('큰 두뇌', 1500, { tone: 'ai' }),
        K.card('모임 이름 하나 지어 줘', 640, 100, 560, { on: [2, 2], tone: 'me', cls: 'center' }), K.card('일정, 예산, 이동을 한꺼번에 짜 줘', 590, 100, 660, { on: [3, 3], tone: 'me', cls: 'center' }),
        K.say('금방 됐어요!', 260, 440, 320, { on: [2, 2], tone: 'ai', tail: 140 }), K.say('하나씩 따져 볼게요', 1270, 280, 460, { on: [3, 3], tone: 'ai', tail: 200 }),
        K.item('coin', 360, 340, 5, { on: 4 }), K.item('coin', 890, 270, 5, { on: 4 }), K.item('coin', 1000, 270, 5, { on: 4 }),
        K.item('coin', 1270, 170, 5, { on: 4 }), K.item('coin', 1380, 170, 5, { on: 4 }), K.item('coin', 1490, 170, 5, { on: 4 }), K.item('coin', 1600, 170, 5, { on: 4 })
      ] }),
    REAL(1),
    P.pair({ ch: 1, place: 1, equipped: 0, bag: 1,
      say: ['앱을 바꾸면 **메뉴와 기능**이 달라져요.', '모델을 바꾸면 **답의 깊이와 빠르기**가 달라져요.', '답이 아쉬우면 **모델부터**, 기능이 없으면 앱을 바꿔요.'],
      note: ['예를 들어 메일이나 문서와 이어지는 방식이 앱마다 다르다.', '같은 앱에서 같은 질문을 해도 모델이 다르면 답이 다르다.', '답이 마음에 안 든다고 바로 다른 앱을 결제할 필요는 없다.'],
      cols: [['앱을 바꾸면', ['phone'], '화면과 메뉴|이어지는 다른 앱|파일 만드는 기능', 'me'], ['모델을 바꾸면', ['scribe'], '답의 깊이|답하는 빠르기|한도가 줄어드는 정도', 'ai'], ['이렇게 골라요', ['phone', 'scribe'], '답이 아쉽다|→ 모델 바꾸기|기능이 없다|→ 앱 바꾸기', 'ok']] }),
    P.need({ ch: 1, title: '큰 두뇌, 언제 쓸까?', equipped: 0, bag: 1, heads: ['큰 모델이 좋아요', '작은 모델로 충분해요'],
      yes: ['조건이 여러 개 얽힌 일', '긴 글 여러 개를 비교하는 일', '틀리면 처음부터 다시 할 일'], no: ['이름 짓기, 문장 다듬기', '짧은 번역과 요약', '금방 다시 물어도 되는 질문'],
      tips: ['답이 아쉬우면 같은 부탁을 더 큰 모델로 한 번 더 해요', '평소에는 기본 모델로 두고, 어려운 일에만 바꿔요'],
      say: ['큰 모델이 좋아요', '작은 모델로 충분해요', '고수의 공략'], note: ['틀렸을 때 다시 하는 수고까지 생각한다.', '대부분의 부탁은 여기에 든다.', '무료 요금제에서는 고를 수 있는 모델이 적거나 자동으로 정해진다.'] }),
    P.answer({ ch: 1, place: 1, equipped: 0, bag: 1, q: 'ChatGPT랑 GPT는|같은 거 아니야?', reply: 'ChatGPT는 앱이고,|GPT는 그 안의 **두뇌**야', icon: 'phone',
      say: ['다시 물어볼게요. “ChatGPT랑 GPT, **같은 거 아니야?**”', '앱은 화면, 모델은 **두뇌**. 첫 칸을 채웠어요!'], note: ['잠깐 기다린다. 자기 말로 답하는 사람이 있으면 그대로 받아 준다.', '다음 예고: "두뇌를 골랐으니 이제 부탁을 해 볼까요?"'] })
  ];

  P.register(1, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
