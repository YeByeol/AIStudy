/* Part 2 opening: from one helper to a crew. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var STEPS = root.QuestSteps || require('../steps-orca.js');
  var R = root.QuestRender || require('../render.js');
  var back = F.crowd('1-2', ['scribe', 'strategist', 'scout']) + '<ol class="f-steps" data-at="3">' + STEPS.map(function (s, i) {
    return '<li style="--d:' + (300 + i * 130) + 'ms">' + R.sprite(s.icon, 4) + '<b>' + (i + 1) + '</b>' + s.name + '</li>';
  }).join('') + '</ol>';
  var shots = [
    F.loud('1부에서 장비를 익혔어요. 이제 본부를 차려요.', '1부에서 배운 것을 한곳에 모아 쓰는 시간이다. 오르카라는 앱 하나를 처음부터 끝까지 따라간다.',
      [['1부에서 장비를 익혔으니', 'lead'], ['이제 **본부**를', 'key'], ['차려요', 'key']]),
    F.loud('혼자 하나씩 시키던 일을 여럿에게 한 번에 맡겨요.', '오르카 공식 문서는 코드를 쓰는 사람을 위한 앱이라고 소개한다. 여기서는 비개발자도 쓸 만한 부분만 고른다.',
      [['하나씩 시키던 일을', 'lead'], ['여럿에게', 'key'], ['**한 번에**', 'key']]),
    F.light('모두 여덟 걸음이에요.', '숫자 키 1부터 8까지가 단계 번호다. 네 번째가 가장 중요하다.', [['여덟 걸음이면 돼요', 'lead']], { hold: 4800 })
  ];
  var slides = [F.slide(0, 'open', '2부. 오르카 본부', shots, back, '', { bag: 1 })];
  P.register(0, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
