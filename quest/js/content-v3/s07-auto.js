/* Step 7: 자동사냥 = 자동화와 AI 봇. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');

  var slides = [
    P.ask({ ch: 7, place: 9, title: 'AI 봇, 자동화랑 달라?', bag: 3, q: '자동화랑 AI 봇은|같은 말이야?', me: '둘 다 알아서 하는 거?', term: 'AI 봇', def: '**늘 켜져 있는** 에이전트',
      say: ['친구가 물어요. “**자동화랑 AI 봇**은 같은 말이야?”', '달라요. AI 봇은 **늘 켜져 있는 에이전트**예요.', '자동화는 내가 정한 **순서 그대로** 움직여요.', 'AI 봇은 목표를 기억하고 **할 일을 먼저 찾아요**.'],
      note: ['게임의 자동사냥을 떠올리게 한다.', '6단계의 에이전트는 맡길 때 일한다. AI 봇은 앱을 닫아도 남아서 일한다.', '정해진 길만 도는 자동사냥이다. 상황이 바뀌어도 같은 일을 한다.', '예전 챗봇처럼 정해진 말만 하는 봇도 아직 많다. 여기서는 스스로 판단하는 AI 봇을 말한다.'],
      extra: [K.who('player', 280, 12, { on: 3 }), K.tag('나', 280, { on: 3, tone: 'me' })].concat(
        P.column(620, 560, '자동화', ['clock'], '**언제** 아침마다|**무엇을** 날씨 알림||비가 와도 똑같이', 'me', 3), P.column(1240, 600, 'AI 봇', ['bot'], '**목표** 즐거운 여행||비가 오면|다른 일정을 먼저 제안', 'ai', 4)) }),
    P.window({ ch: 7, place: 9, equipped: 3, bag: [3, 3, 4, 4, 4], use: [8, 7, 7, 6, 6],
      say: ['퀘스트창의 마지막 칸, **늘 켜진 비서**예요.', 'Dots는 부탁하지 않아도 **알아서 챙겨 줘요**.', 'Dots와 Duet, 하는 일은 닮았어요. **둘 다 유료**예요.', '정한 시간에만 도는 **예약**도 이 칸에 있어요.', '내 컴퓨터에 **직접 두는 비서**도 있어요. 안전 설정이 먼저예요.'],
      note: ['6단계와 같은 창이다. 여기 있는 것은 맡긴 뒤에도 켜져 있다.', 'ChatGPT Dots다. 예를 들어 산 물건의 값이 내렸는지 지켜본다. 중요한 일은 승인을 받는다고 안내한다.', 'Claude Duet은 메일 보내기와 결제 전에 묻는다고 안내한다. 둘 다 유료 요금제에서 쓴다. 요금은 자주 바뀌니 앱에서 다시 본다.', 'ChatGPT와 Claude의 예약 기능은 정한 시간에 정한 부탁을 한다. 앞에서 본 자동화에 가깝다. 처음이라면 여기부터가 안전하다.', 'Hermes Agent, OpenClaw 같은 것이다. 자유롭지만 내 파일과 계정에 닿을 수 있다. 어떤 앱을 이을지, 무엇을 물어보게 할지 먼저 정한다. 처음 쓰는 사람에게는 권하지 않는다.'],
      win: [
        { tab: 4, all: true }, { tab: 4, at: 'chatgpt-dots' }, { tab: 4, at: 'claude-duet', cmp: ['chatgpt-dots', 'claude-duet'] }, { tab: 4, all: true, at: 'chatgpt-scheduled', cmp: [] }, { tab: 4, all: true, at: 'hermes-agent', cmp: [] }] },
      'window', 'tools', { win: 'agent' }),
    REAL(7),
    P.slide({ ch: 7, place: 9, title: '어디까지 허락할까?', equipped: 0, bag: 3,
      say: ['**읽고 알려 주기**는 바로 맡겨도 좋아요.', '**초안**은 봇이 쓰고, 고치는 건 내가 해요.', '**보내기와 예약**은 매번 물어보게 해요.', '**결제와 삭제**는 내가 직접 해요.'],
      note: ['그래도 봇이 볼 수 있는 앱은 필요한 것만 잇는다.', '메일, 안내문, 일정안이 여기에 든다.', '승인 창이 뜨면 누구에게 무엇을 보내는지 읽고 누른다.', '스스로 움직이는 봇일수록 이 선을 먼저 정한다. 남이 쓴 글에 숨은 지시에 속을 수도 있다.'] }, 'trust', 'play', { actors: [
        K.card('**1 읽고 알려 주기**|날씨, 가격, 새 소식', 440, 500, 640, { on: 1, tone: 'ok' }), K.chip('맡겨요', 1130, 540, { on: 1, tone: 'ok', cls: 'big' }),
        K.card('**2 초안 쓰기**|메일, 안내문, 일정안', 560, 360, 640, { on: 2, tone: 'ai' }), K.chip('내가 고쳐요', 1250, 400, { on: 2, tone: 'ai', cls: 'big' }),
        K.card('**3 보내기와 예약**|남에게 닿는 일', 680, 220, 640, { on: 3, tone: 'me' }), K.chip('매번 물어봐요', 1370, 260, { on: 3, tone: 'me', cls: 'big' }),
        K.card('**4 결제와 삭제**|되돌리기 어려운 일', 800, 80, 640, { on: 4, tone: 'bad' }), K.chip('내가 직접 해요', 1490, 120, { on: 4, tone: 'bad', cls: 'big' })
      ] }),
    P.need({ ch: 7, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['매일, 매주 같은 일을 한다', '계속 지켜볼 일이 있다', '손으로 해 보니 늘 잘된다'], no: ['어쩌다 한 번 하는 일이다', '무엇을 원하는지 아직 모른다', '틀리면 바로 남에게 피해가 간다'],
      tips: ['순서가 늘 같으면 자동화, 상황마다 다르면 AI 봇을 골라요', '끝나는 날을 정하고, 한 달에 한 번 켜 둔 목록을 정리해요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['주간 보고 초안은 자동화, 여행 준비 챙기기는 AI 봇을 예로 든다.', '손으로 잘 안되는 일은 맡겨도 잘 안된다.', '켜 둔 것을 잊는 일이 가장 흔한 낭비다.'] })
  ];

  P.register(7, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
