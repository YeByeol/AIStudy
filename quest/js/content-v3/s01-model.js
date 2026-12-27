/* Step 1: 캐릭터 선택 = 앱과 모델. The window picks an app first, then the model inside it. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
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
    var x = 55 + i * 610;
    family.push(K.box(x, 96, 590, 556, { on: 1, cls: 'col', still: true }),
      K.item(m[1], x + 24, 112, 7, { on: 1 }), K.card('**' + m[0] + '**', x + 206, m[0].indexOf('|') > 0 ? 130 : 156, 360, { on: 1, tone: 'ai', cls: 'center' }),
      K.item('phone', x + 44, 318, 6, { on: 2 }), K.card('**' + m[2] + '**|묻고 대화하는 앱', x + 200, 322, 380, { on: 2, cls: 'bare' }),
      K.item('map', x + 44, 486, 6, { on: 2 }), K.card('**' + m[3] + '**|파일 일을 맡기는 앱', x + 200, 490, 380, { on: 2, cls: 'bare' }));
  });

  var slides = [
    P.ask({ ch: 1, place: 1, title: '앱이랑 모델, 달라?', bag: 1, q: 'ChatGPT랑 GPT는|같은 거 아니야?', me: '비슷한 말 아닌가?', term: '앱과 모델', def: '앱은 화면, 모델은 **두뇌**',
      say: ['친구가 물어요. “ChatGPT랑 GPT, **같은 거 아니야?**”', '한 줄로 답하면, 앱은 **화면**이고 모델은 **두뇌**예요.', '앱은 내가 **열고 누르는 곳**이에요. ChatGPT, Claude, Gemini가 앱 이름이죠.', '모델은 그 안에서 **답을 만드는 두뇌**예요. 여러 개예요.'],
      note: ['뉴스에서 새 모델이 나왔다는 말과 새 앱이 나왔다는 말을 헷갈린 적이 있는지 묻는다.', '이 한 줄이 이번 단계의 전부다. 휴대폰 앱과 그 안의 두뇌로 떠올리면 된다.', '세 앱은 화면과 메뉴가 서로 다르다.', '모델 이름은 자주 바뀐다. 외우지 말고 앱 안에 두뇌가 여럿 있다는 것만 기억한다.'], extra: board }),
    P.window({ ch: 1, place: 1, bag: 1, use: [8, 8, 8, 8, 4], equipped: 2,
      say: ['**앱**부터 골라요. 셋 다 많이 쓰는 앱이에요.', 'Claude를 골랐어요. **화면과 메뉴**가 정해졌어요.', '다음은 **모델**이에요. 같은 앱 안에서도 두뇌를 골라요.', '**작은 두뇌**는 빨라요. 가벼운 일이면 충분해요.', '**큰 두뇌**는 꼼꼼하지만 **사용 한도**가 빨리 줄어요.'],
      note: ['어느 앱이 더 좋은지 겨루지 않는다. 이미 쓰는 앱이 있으면 그것으로 시작하면 된다. 질문이 나오면 마우스로 직접 눌러 보여 준다. 다음 화살표를 누르면 정해진 순서로 돌아온다.', 'Claude는 예시로 고른 것이다. 앱을 바꾸면 메뉴와 이어지는 앱, 파일 만드는 기능이 달라진다.', '무료 요금제에서는 고를 수 있는 모델이 적거나 자동으로 정해진다. 크기는 이해를 돕는 그림이다.', '이름 짓기, 문장 다듬기, 짧은 번역이 여기에 든다. 답이 아쉬우면 같은 부탁을 더 큰 모델로 한 번 더 해 본다.', '일정, 예산, 이동처럼 조건이 여러 개 얽힌 일에 좋다. 오른쪽 구슬이 줄어드는 것을 짚는다. 줄어드는 정도는 그림일 뿐이고 요금제마다 다르다.'],
      win: [{ at: 'app' }, { app: 1, at: 'app' }, { app: 1, mind: 1, at: 'mind' }, { app: 1, mind: 0, at: 'mind' }, { app: 1, mind: 2, at: 'mind' }] }, 'hero', 'hero', {
        apps: [['ChatGPT', 'OpenAI'], ['Claude', 'Anthropic'], ['Gemini', 'Google']],
        minds: [['작은 두뇌', '이름 짓기, 짧은 번역', 3, 1], ['중간 두뇌', '글쓰기, 요약, 정리', 2, 2], ['큰 두뇌', '비교, 계획, 어려운 문제', 1, 3]] }),
    P.slide({ ch: 1, place: 1, title: '어느 쪽이 모델이고, 어느 쪽이 앱일까?', bag: 1, equipped: 0,
      say: ['위에 있는 건 **모델 이름**이에요. 이 두뇌를 어디서 쓸까요?', '**같은 계열의 모델**을 여러 앱에서 쓸 수 있어요. 우리가 고른 Claude를 열어 볼게요.'],
      note: ['가운데 칸을 짚는다. 지금은 이름을 외우는 대신 앱과 두뇌를 구별해 본다.', 'Claude와 Claude Code를 예로 든다. 같은 회사의 모델을 쓰더라도 메뉴와 할 수 있는 일은 앱에 따라 다르다.'] }, 'brain', 'play', { actors: family }),
    REAL(1)
  ];

  P.register(1, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
