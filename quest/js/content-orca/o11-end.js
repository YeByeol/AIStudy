/* Part 2 closing. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var P = root.QuestParts || require('../content-v3/parts.js');
  var back = F.crowd('1-2', ['scribe', 'player', 'strategist', 'scout']);
  var shots = [
    F.loud('AI는 여럿이어도 대장은 나예요.', '2부 전체를 한 문장으로 줄인 것이다. 맡기고, 지켜보고, 고르는 사람은 나다.',
      [['AI는 여럿이어도', 'lead'], ['대장은 **나**', 'key']]),
    F.loud('본부를 차렸으니 이제 만들러 가요.', '3부 제작 공방으로 이어진다. 처음 버튼이나 H 키를 누르면 고르는 화면으로 간다.',
      [['본부를 차렸으니', 'lead'], ['이제 **만들러**', 'key'], ['가요', 'key']]),
    F.light('폴더 하나, 요청 한 번, 고르기 한 번. 이렇게 시작해요.', '오늘 기억할 것은 세 가지뿐이다. 질문을 받고 3부로 넘어간다.',
      [['처음에는 이만큼만', 'lead'], ['폴더//하나 연결', 'step'], ['요청//한 번 말하기', 'step'], ['고르기//하나 남기기', 'step'], ['3부//만들러 가기', 'step last']])
  ];
  var slides = [F.slide(11, 'end', '2부 마무리', shots, back, '', { bag: 1 })];
  P.register(11, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
