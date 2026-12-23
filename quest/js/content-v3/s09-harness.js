/* Step 9: 길드 = 하네스. The guild gives gear, rules, memory and permission. */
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

  var SEATS = [['채팅창', 'phone'], ['완성된 하네스', 'lock'], ['조립식 하네스', 'crate']], seats = [];
  SEATS.forEach(function (r, i) {
    var x = 70 + i * 610;
    seats.push(K.box(x, 170, 560, 490, { cls: 'slotbox', still: true }), K.card('**' + r[0] + '**', x + 10, 184, 540, { cls: 'bare center big' }), K.item(r[1], x + 330, 470, 7), K.who('scribe', x + 190, 9, { hop: i + 2 }));
  });
  seats.push(K.card('“사진 이름을 **날짜순**으로 바꿔 줘”', 560, 50, 800, { tone: 'me', cls: 'big center' }),
    K.say('이렇게 하면 돼요', 120, 420, 400, { on: 2, tone: 'ai', tail: 130 }), K.say('바꿔도 될까요?', 730, 420, 400, { on: 3, tone: 'ok', tail: 130 }), K.say('벌써 다 바꿨어요!', 1340, 420, 400, { on: 4, tone: 'bad', tail: 130 }),
    K.box(680, 170, 560, 490, { on: 5, cls: 'chosen', still: true }));

  var slides = [
    P.ask({ ch: 9, place: 7, title: '하네스가 뭐야?', bag: 3, q: '하네스?|그건 처음 듣는데?', me: '나도 처음이야!', term: '하네스', def: '**도구, 규칙, 권한**을 갖춘 작업 환경',
      say: ['친구가 물어요. “**하네스**? 처음 듣는데?”', 'AI가 일하도록 **도구, 규칙, 권한**을 갖춘 환경이에요.', '두뇌 하나로는 모자라요. **일할 환경**이 필요해요.', '게임의 **길드**처럼, 지금까지의 장비가 여기 모여요.'],
      note: ['처음 듣는 사람이 대부분이라 괜찮다고 말한다.', '원래는 말이나 사람에게 채우는 장구를 뜻한다. 힘을 원하는 쪽으로 쓰게 해 주는 장치다.', '무엇을 쓸 수 있는지, 어떻게 일할지, 어디까지 해도 되는지를 정한 환경이다.', '새로 배울 것이 아니라 스킬, MCP, 기억, 권한을 한자리에 모은 모습이다. 길드라는 기능이 앱에 있는 것은 아니다. 화면에는 하네스라는 말도 잘 나오지 않고, Codex나 Claude Code 같은 제품 이름으로 만난다.'],
      extra: [K.who('scribe', 280, 12, { on: 3 }), K.tag('AI 동료', 280, { on: 3, tone: 'ai' }),
        K.item('weapon-drive', 700, 130, 8, { on: [3, 3] }), K.card('**도구**|무엇을 쓸까', 620, 350, 360, { on: [3, 3], cls: 'center' }), K.item('sheet', 1110, 130, 8, { on: [3, 3] }), K.card('**규칙**|어떻게 할까', 1030, 350, 360, { on: [3, 3], cls: 'center' }), K.item('lock', 1520, 130, 8, { on: [3, 3] }), K.card('**권한**|어디까지 할까', 1440, 350, 360, { on: [3, 3], cls: 'center' }),
        K.box(600, 90, 1220, 540, { on: 4, cls: 'col', still: true }), K.chip('하네스', 1130, 62, { on: 4, tone: 'dark', cls: 'big' })].concat(inside) }),
    P.slide({ ch: 9, place: 7, title: '하네스 갖추기', bag: [2, 3, 3, 4, 4], use: [8, 7, 7, 7, 7], equipped: 4,
      say: ['두뇌만 있는 AI는 **말로만** 도와줘요.', '**도구**를 놓으면 파일을 열고 고칠 수 있어요.', '**규칙**을 놓으면 내 방식을 먼저 읽고 일해요.', '**권한**을 놓으면 위험한 일 앞에서 멈춰요.', '무엇을 허락할지 **정하는 사람은 나**예요.'],
      note: ['1단계에서 고른 두뇌가 여기 서 있다.', '6단계의 장비가 도구다.', '5단계의 스킬과 비슷하지만, 규칙은 일할 때마다 먼저 읽는다. 읽어도 가끔 놓치니 결과는 내가 본다.', '지우기, 보내기, 결제 앞에서 멈추게 한다.', '규칙과 허락을 정하는 자리는 AI가 아니라 사람의 자리다. 마지막 결정과 책임은 넘기지 않는다.'] }, 'game', 'play', { actors: [
        K.item('throne', 110, 250, 17, { on: 5 }), K.who('player', 310, 10, { at: { 5: { y: 380 } }, hop: 5 }), K.tag('나', 310, { tone: 'me' }),
        K.who('scribe', 760, 12), K.tag('AI 동료', 760, { tone: 'ai' }), K.say('방법은 알려 줄 수 있어요', 560, 330, 540, { on: [1, 1], tone: 'ai', tail: 170 }), K.say('제가 직접 고쳤어요!', 560, 330, 440, { on: [2, 2], tone: 'ai', tail: 170 }), K.say('다정하게 네 줄로!', 560, 330, 420, { on: [3, 3], tone: 'ai', tail: 170 }), K.say('지워도 될까요?', 560, 330, 370, { on: [4, 4], tone: 'ai', tail: 170 }), K.say('좋아, 이대로 가자', 120, 230, 410, { on: 5, tone: 'me', tail: 180 }),
        K.box(960, 540, 860, 120, { cls: 'bench' }), K.item('weapon-drive', 1000, 350, 8, { on: 2 }), K.chip('도구', 1050, 575, { on: 2 }), K.item('sheet', 1290, 350, 8, { on: 3 }), K.chip('규칙', 1340, 575, { on: 3 }), K.item('lock', 1580, 350, 8, { on: 4 }), K.chip('권한', 1630, 575, { on: 4 }),
        K.chip('아직 빈 하네스', 1280, 440, { on: [1, 1], tone: 'bad' })
      ] }),
    P.slide({ ch: 9, place: 7, bag: 3, equipped: 0,
      say: ['두뇌와 부탁은 같아요. **일하는 환경만** 달라요.', '도구가 없는 채팅창은 **방법만** 알려 줘요.', '완성된 하네스는 **물어보게 해 두고** 맡길 수 있어요.', '조립식은 **멈춤 장치도 내가** 달아야 해요.', '처음이라면 **물어보게 할 수 있는** 하네스가 좋아요.'],
      note: ['세 칸에 같은 AI 동료가 있다.', '파일을 만질 도구가 없는 채팅을 말한다. 요즘 앱은 채팅에서도 파일을 다루는 기능이 늘고 있다.', '묻도록 설정한 모습이다. 얼마나 묻는지는 하네스와 설정마다 다르다. Claude Code는 요즘 자동 모드가 기본이라 덜 묻는다. 처음에는 고치기 전에 묻는 설정으로 바꿔 둔다.', 'Pi처럼 권한 기능 없이 나온 프로그램이 있다. 자유롭지만 처음 쓰는 사람에게는 위험할 수 있다.', '같은 두뇌라도 하네스가 다르면 결과와 위험이 달라진다. 그래서 하네스를 고르는 일이 중요하다.'] }, 'seat', 'play', { actors: seats }),
    P.window({ ch: 9, place: 7, equipped: 0, bag: 3, use: 7,
      say: ['길드창이에요. 하네스도 **고를 것이 여러 가지**예요.', 'Claude Code와 Codex는 **바로 쓰는 완성품**이에요.', 'OpenCode와 Pi는 **두뇌를 내가 골라** 끼워요.', '쓰던 하네스에 **꾸러미를 얹는** 방법도 있어요.', '처음이라면 **완성품 하나**면 충분해요.'],
      note: ['세 갈래로 모았다. 질문이 나오면 직접 눌러 비교해 준다. 2026년 12월 24일, 공식 문서 기준이다.', '7단계에서 본 이름이 다시 나왔다. 일하는 AI와 그 환경이 한 제품에 함께 들어 있기 때문이다. 규칙을 적는 파일의 이름이 서로 다르다.', '프로그램은 무료지만 두뇌를 쓰는 값은 따로 든다. Pi는 허락을 묻는 기능이 기본에 없다. 자유로운 만큼 내가 더 챙겨야 한다.', 'ECC, oh-my-claudecode, oh-my-hermes 같은 것이다. 스킬과 도우미 역할을 한꺼번에 넣어 준다. 안에 든 것은 스킬이지만, 묶음 전체가 일하는 방식을 바꾸기 때문에 여기에 두었다. 한 번에 많이 들어오니 내용을 보고 고른다.', 'Antigravity도 완성품이다. 이미 내는 요금제에 들어 있는 것부터 써 보면 된다.'],
      win: [{ tab: 0, all: true }, { tab: 0, at: 'h-codex', cmp: ['h-claude-code', 'h-codex'] }, { tab: 1, at: 'h-pi', cmp: ['h-opencode', 'h-pi'] }, { tab: 2, at: 'h-ecc', cmp: [] }, { tab: 0, all: true, cmp: [] }] },
      'window', 'tools', { win: 'harness' }),
    REAL(9),
    P.pair({ ch: 9, place: 7, equipped: 0, bag: 3,
      say: ['모델은 **두뇌**예요. 생각하고 답해요.', '에이전트는 **일하는 방식**이에요. 목표까지 이어 가요.', '하네스는 **일하는 환경**이에요. 도구와 규칙이 있어요.'],
      note: ['1단계의 두뇌다.', '7단계에서 목표를 맡긴 방식이다.', '두뇌가 같아도 하네스가 다르면 할 수 있는 일이 달라진다.'],
      cols: [['모델', ['scribe'], '두뇌||무엇을 생각할까', 'ai'], ['에이전트', ['scribe', 'map'], '일하는 방식||어떤 순서로 할까', 'ai'], ['하네스', ['weapon-drive', 'sheet', 'lock'], '일하는 환경||무엇을 쓰고|어디까지 할까', 'ok']] }),
    P.need({ ch: 9, title: '나에게 필요할까?', equipped: 0, bag: 3,
      yes: ['파일 여러 개를 함께 다룬다', '도구와 규칙을 늘 같이 쓴다', '맡기는 일이 점점 커진다'], no: ['채팅만으로 잘 되고 있다', '스킬 하나, 연결 하나면 된다', '권한 설정이 아직 어렵다'],
      tips: ['연습용 폴더로 시작하고, 고치기 전에 물어보는 설정을 켜요', '규칙은 짧게 쓰고, 사용량을 보며 안 쓰는 것을 정리해요'],
      say: ['이럴 때 필요해요', '이러면 없어도 돼요', '고수의 공략'], note: ['처음부터 여기로 올 필요는 없다.', '채팅으로 충분하다면 그것이 정답이다.', '중요한 파일은 먼저 복사해 둔다.'] })
  ];

  P.register(9, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
