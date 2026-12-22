/* Part 3 opening: choose a workshop by what you want to make. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var SHOPS = root.QuestShops || require('../content-v3/shops.js');
  var it = SHOPS.item, lv = SHOPS.lv, EASY = '바로 써요', SETUP = '설치가 필요해요', DEV = '개발자용';

  var STEPS = root.QuestSteps || require('../steps-world.js');
  var doors = [];
  STEPS.forEach(function (s, i) {
    var x = 70 + (i % 4) * 450, y = i < 4 ? 70 : 290;
    doors.push(K.box(x, y, 420, 190, { cls: 'slotbox', still: true }), K.item(s.icon, x + 10, y + 42, 6, { hop: 2 }), K.card('**' + s.term + '**|' + s.plain, x + 146, y + 34, 272, { cls: 'bare' }));
  });
  var slides = [
    P.slide({ ch: 0, place: 11, title: '3부. 제작 공방', bag: 0,
      say: ['1부에서 장비를 익혔어요. 이제 **만들어 볼 차례**예요.', '도구부터 고르지 않아요. **만들고 싶은 것**부터 골라요.', '다 갈 필요는 없어요. **하나만** 골라 볼까요?'],
      note: ['3부는 관심 있는 공방만 골라 볼 수 있다. 숫자 키 1부터 7까지가 공방 번호다. 문서, 이미지, 영상, 소개 페이지, 게임, 앱, 브라우저 순서다.', '만들 것이 정해지면 필요한 스킬과 MCP가 따라온다.', '친구들에게 무엇을 만들고 싶은지 묻고 손이 많이 올라온 공방부터 간다.'] }, 'open', 'play', { actors: doors.concat([
        K.who('player', 1500, 9), K.tag('나', 1500, { tone: 'me' }), K.who('scribe', 1720, 9), K.tag('AI 동료', 1720, { tone: 'ai' })
      ]) })
  ];
  P.register(0, slides);

  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
