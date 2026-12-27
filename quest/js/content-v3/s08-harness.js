/* Step 8: 길드 회관 = 하네스. A harness is a place, not a person: the hall holds gear, rules, memory and permission, and I am its master. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  // What a harness holds, in words the audience has already met.
  var INSIDE = [['skillbook', '**스킬**|일하는 방법'], ['weapon-drive', '**MCP**|이어 둔 앱'], ['diary', '**기억**|적어 둔 규칙'], ['lock', '**권한**|어디까지 할까']], inside = [];
  INSIDE.forEach(function (g, i) {
    var x = 650 + (i % 2) * 580, y = 170 + (i > 1 ? 230 : 0);
    inside.push(K.item(g[0], x, y, 6.5, { on: 4 }), K.card(g[1], x + 176, y + 8, 350, { on: 4 }));
  });

  var SEATS = [['채팅창', 'phone'], ['수정 전 승인', 'lock'], ['수정 허용', 'crate']], seats = [];
  SEATS.forEach(function (r, i) {
    var x = 70 + i * 610;
    seats.push(K.box(x, 170, 560, 490, { cls: 'slotbox', still: true }), K.card('**' + r[0] + '**', x + 10, 184, 540, { cls: 'bare center big' }), K.item(r[1], x + 280 - 12 * 9, 410, 9, { hop: i + 2 }));
  });
  seats.push(K.card('“안내문에 **우산**을 추가해 줘”', 560, 50, 800, { tone: 'me', cls: 'big center' }),
    K.card('이렇게 하면 돼요', 130, 290, 440, { on: 2, tone: 'ai', cls: 'big center' }), K.card('바꿔도 될까요?', 740, 290, 440, { on: 3, tone: 'ok', cls: 'big center' }), K.card('벌써 다 바꿨어요!', 1350, 290, 440, { on: 4, tone: 'bad', cls: 'big center' }),
    K.box(680, 170, 560, 490, { on: 5, cls: 'chosen', still: true }));

  var slides = [
    P.ask({ ch: 8, place: 7, title: '하네스가 뭐야?', bag: 3, q: '안내문을 고칠 때도|허락을 받게 하려면?', me: '어디서 정하지?', term: '하네스', def: '**도구, 규칙, 권한**을 갖춘 작업 환경',
      say: ['비 예보가 떴어요. **안내문 파일**을 고치기 전에 묻게 하려면 어디서 정할까요?', 'AI가 일하는 데 필요한 **도구, 규칙, 권한**을 갖춘 환경이 하네스예요.', '두뇌 하나로는 모자라요. **일할 환경**이 필요해요.', '하네스는 게임의 **길드 회관**, 규칙을 정하는 길드장은 나예요.'],
      note: ['우산을 챙겨 오라는 말을 안내문에 넣고 싶다. AI가 파일을 고치기 전에 내가 내용을 확인하고 싶다면 어떻게 해야 할까?', '파일을 읽는 도구와 수정 전에 확인을 받는 규칙을 함께 예로 든다.', '무엇을 쓸 수 있는지, 어떻게 일할지, 어디까지 해도 되는지를 정한 환경이다.', '새로 배울 것이 아니라 스킬, MCP, 기억, 권한을 한자리에 모은 모습이다. 하네스는 사람이 아니라 일하는 곳이라 회관에 빗댔다. 무엇을 둘지, 어디까지 허락할지 정하는 길드장은 사람인 나다. 길드 회관이라는 기능이 앱에 있는 것은 아니다. 화면에는 하네스라는 말도 잘 나오지 않고, Codex나 Claude Code 같은 제품 이름으로 만난다.'],
      extra: [K.who('scribe', 280, 12, { on: [3, 3] }), K.tag('AI 동료', 280, { on: [3, 3], tone: 'ai' }),
        K.who('player', 160, 10, { on: 4, hop: 4 }), K.tag('길드장 = 나', 160, { on: 4, tone: 'me' }), K.who('scribe', 440, 10, { on: 4 }), K.tag('AI 동료', 440, { on: 4, tone: 'ai' }),
        K.item('weapon-drive', 700, 130, 8, { on: [3, 3] }), K.card('**도구**|무엇을 쓸까', 620, 350, 360, { on: [3, 3], cls: 'center' }), K.item('sheet', 1110, 130, 8, { on: [3, 3] }), K.card('**규칙**|어떻게 할까', 1030, 350, 360, { on: [3, 3], cls: 'center' }), K.item('lock', 1520, 130, 8, { on: [3, 3] }), K.card('**권한**|어디까지 할까', 1440, 350, 360, { on: [3, 3], cls: 'center' }),
        K.box(600, 90, 1220, 540, { on: 4, cls: 'col', still: true }), K.chip('하네스 = 길드 회관', 1010, 62, { on: 4, tone: 'dark', cls: 'big' })].concat(inside) }),
    P.slide({ ch: 8, place: 7, bag: 3, use: [8, 7, 7, 7, 7], equipped: 4,
      say: ['두뇌와 부탁은 같아요. **일하는 환경만** 달라요.', '도구가 없는 채팅창은 **방법만** 알려 줘요.', '수정 전에 묻게 해 두면 **내가 확인하고** 허락해요.', '수정을 미리 허용하면 **묻지 않고** 고칠 수도 있어요.', '처음엔 **파일을 고치기 전에 묻도록** 설정하세요.'],
      note: ['세 칸의 두뇌와 부탁은 똑같다.', '파일을 만질 도구가 없는 채팅을 말한다. 요즘 앱은 채팅에서도 파일을 다루는 기능이 늘고 있다.', '묻도록 설정한 모습이다. 얼마나 묻는지는 하네스와 설정마다 다르다. 처음에는 고치기 전에 묻는 설정으로 바꿔 둔다.', '도구가 같은 경우에도 권한을 다르게 주면 행동이 달라진다.', '같은 두뇌라도 하네스가 다르면 결과와 위험이 달라진다. 그래서 하네스를 고르는 일이 중요하다.'] }, 'seat', 'play', { actors: seats }),
    P.window({ ch: 8, place: 7, equipped: 0, bag: 3, use: 7,
      say: ['여행 폴더를 다룰 **작업 환경**을 골라 볼게요.', '**Claude Code와 Codex**에서는 파일을 다룰 권한을 정할 수 있어요.'],
      note: ['앱 이름보다 어떤 폴더에 접근하고 무엇을 할 수 있는지 본다.', '이제 Claude Code에서 안내문 파일을 고치기 전에 확인할 곳을 살펴본다.'],
      win: [{ tab: 0, all: true }, { tab: 0, at: 'h-codex', cmp: ['h-claude-code', 'h-codex'] }] },
      'window', 'tools', { win: 'harness' }),
    REAL(8),
    P.pair({ ch: 8, place: 7, equipped: 0, bag: 3,
      say: ['모델은 **두뇌**예요. 생각하고 답해요.', '에이전트는 **일하는 방식**이에요. 목표까지 이어 가요.', '하네스는 **일하는 환경**이에요. 도구와 규칙이 있어요.'],
      note: ['1단계의 두뇌다.', '6단계에서 목표를 맡긴 방식이다.', '두뇌가 같아도 하네스가 다르면 할 수 있는 일이 달라진다.'],
      cols: [['모델', ['scribe'], '두뇌||무엇을 생각할까', 'ai'], ['에이전트', ['scribe', 'map'], '일하는 방식||어떤 순서로 할까', 'ai'], ['하네스', ['weapon-drive', 'sheet', 'lock'], '일하는 환경||무엇을 쓰고|어디까지 할까', 'ok']] }),
    P.need({ ch: 8, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['파일 여러 개를 함께 다룬다', '도구와 규칙을 늘 같이 쓴다', '맡기는 일이 점점 커진다'], no: ['채팅만으로 잘 되고 있다', '스킬 하나, 연결 하나면 된다', '권한 설정이 아직 어렵다'],
      tips: ['연습용 폴더로 시작하고, 고치기 전에 물어보는 설정을 켜요', '규칙은 짧게 쓰고, 사용량을 보며 안 쓰는 것을 정리해요'],
      say: ['파일을 다룬다면 **연습용 폴더와 권한**부터 확인하세요.'], note: ['모델이 같아도 어떤 도구와 권한을 주느냐에 따라 할 수 있는 일이 달라진다. 남은 일을 여러 동료가 나눠 하면 어떨까?'] })
  ];

  P.register(8, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
