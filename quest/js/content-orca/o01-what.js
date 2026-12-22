/* Step 1: what the app is for. Scattered windows fly into one. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var WINS = ['ChatGPT', 'Claude', 'Gemini', 'Codex', 'Claude Code', 'Antigravity'];
  var back = '<div class="f-wins" data-at="1-3">' + WINS.map(function (w, i) { return '<div data-n="' + i + '" style="--d:' + (250 + i * 110) + 'ms"><i></i>' + w + '</div>'; }).join('') + '</div>' +
    F.slots('4-7', [['guild-hall', '방 목록', '왼쪽', '5-7'], ['friend', '대화창', '오른쪽', '6-7'], ['scout', '여러 AI', '방마다 하나', '7']]) +
    F.aside('8', 'guild-hall', '오르카');
  var app = A.html({
    tab: '강릉 여행',
    cards: [{ name: '강릉 여행', who: 'Claude', at: '4-7', done: '4-7', main: true }, { name: '예산표', who: 'Codex', at: '4-7', busy: '4-7' }, { name: '사진 정리', who: 'Antigravity', at: '4-7', done: '4-7' }],
    body: [A.mine('4-7', 122, ['강릉 1박 2일 일정을 짜 줘.']), A.says('4-7', 214, ['**첫째 날** 점심, 바다, 저녁', '**둘째 날** 시장, 카페, 출발']), A.idle('4-7'),
      A.el('5', 'o-light', [8, 260, 356, 226], '', 0), A.el('7', 'o-light', [196, 262, 166, 222], '', 0)]
  });
  var shots = [
    F.loud('AI 앱을 여러 개 쓰다 보면 창이 계속 늘어나요.', '지금 켜 둔 AI 창이 몇 개인지 물어본다. 앱 이름은 1부 첫 단계에서 본 것들이다.',
      [['AI 앱을 여러 개 쓰다 보면', 'lead'], ['창이 **몇 개야?**', 'key']], { hold: 3200 }),
    F.loud('어디에 시켰는지 한참 찾게 돼요.', '창이 겹치면 어느 AI에게 무엇을 시켰는지 잊는다. 끝난 줄도 모르고 지나가기도 한다.',
      [['한참 찾다가', 'lead'], ['어디 시켰더라?', 'key bad', 'crash']], { hold: 3000 }),
    F.loud('그래서 한곳에 모아요. 그 앱이 오르카예요.', '흩어진 창이 한 줄로 모인다. 오르카는 여러 AI를 한 화면에서 부리는 앱이다.',
      [['그래서', 'lead'], ['**한곳에** 모아요', 'key', 'part']], { hold: 3200 }),
    F.split('오르카 화면은 크게 두 칸이에요.', '왼쪽과 오른쪽만 구분하면 된다. 다른 버튼은 몰라도 괜찮다.',
      [['크게 보면', 'lead'], ['두 칸', 'key'], ['왼쪽은 목록,|오른쪽은 대화예요', 'sub']], { cam: F.ALL }),
    F.split('왼쪽에는 방이 있어요. 일 하나에 방 하나예요.', '여행 일정, 예산표, 사진 정리가 저마다 다른 방에 있다. 방 이름이 곧 일 이름이다.',
      [['왼쪽은', 'lead'], ['방', 'key'], ['일 하나에|방 하나예요', 'sub']], { cam: F.SIDE }),
    F.split('오른쪽에서는 고른 방의 AI와 이야기해요.', '늘 쓰던 채팅과 같다. 방을 바꾸면 대화도 바뀐다.',
      [['오른쪽은', 'lead'], ['대화', 'key'], ['고른 방의 AI와|이야기해요', 'sub']], { cam: F.TOP }),
    F.split('방마다 다른 AI를 넣을 수 있어요.', '글은 Claude, 계산은 Codex처럼 나눌 수 있다. 어떤 AI가 무엇을 잘하는지는 계속 바뀌니 써 보고 고른다.',
      [['방마다 다른 AI를', 'lead'], ['섞어요', 'key'], ['여러 회사의 AI를|한 화면에서 불러요', 'sub']], { cam: F.SIDE }),
    F.loud('오르카는 두뇌를 만들지 않아요. 불러 모으는 곳이에요.', '1부 1단계의 두뇌와 앱 구분을 다시 떠올린다. 오르카는 앱이고, 두뇌는 각 회사의 것이다.',
      [['두뇌를 만드는 곳이 아니라', 'lead'], ['**불러 모으는** 곳', 'key']], { low: true, hold: 3400 }),
    F.loud('질문 하나뿐이라면 쓰던 앱 하나로 충분해요.', '모두에게 필요한 앱은 아니다. 동시에 두 가지 이상을 맡기고 싶을 때 꺼내면 된다.',
      [['질문 하나뿐이라면', 'lead'], ['앱 하나로', 'key'], ['**충분해요**', 'key']]),
    F.light('모으고, 나누고, 지켜보고, 고르기. 오르카로 하는 일은 네 가지예요.', '앞으로 볼 단계의 순서이기도 하다. 다음은 준비물이다.',
      [['오르카로 하는 일 네 가지', 'lead'], ['모으기//1단계부터 3단계', 'step'], ['나누기//4단계', 'step'], ['지켜보기//5단계', 'step'], ['고르기//6단계', 'step last']])
  ];
  var slides = [F.slide(1, 'what', '오르카가 뭐야?', shots, back, app)];
  P.register(1, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
