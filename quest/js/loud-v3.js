/* Part 1: the words that take over the screen. Two or three per step: the one-line answer, then the turn.
   Everything else stays quiet, so these are what people remember. Format: loud.js. */
(function (root) {
  'use strict';
  function answer(lead, key, sub) {
    var w = [[lead, 'lead']].concat([].concat(key).map(function (k) { return [k, Array.isArray(key) ? 'key mid' : 'key']; }));
    return { stay: true, words: sub ? w.concat([[sub, 'sub']]) : w };
  }
  function turn(lead, key, cls) { return { words: [[lead, 'lead'], [key, 'key' + (cls ? ' ' + cls : '')]] }; }

  var WORDS = {
    's00-words': { 2: turn('따로따로 외우면', '더 헷갈려요', 'bad') },
    's01-ask': { 2: answer('한 줄로 답하면', ['앱은 **화면**', '모델은 **두뇌**']) },
    's02-done': { 1: answer('방금 보낸 부탁이', '**프롬프트**예요') },
    's03-ask': { 2: answer('AI가 지금 참고하는 정보', '**컨텍스트**', '이번에는 안내문 원문이 빠졌어요') },
    's03-game': { 4: turn('가방이 가득 차면', '원문이 빠질 수 있어요', 'bad') },
    's03-memory': { 2: turn('다음에도 쓸 정보를 따로 보관해요', '**장기 기억**') },
    's04-ask': { 2: answer('스킬은', '내 방식 **설명서**') },
    's04-pair': { 3: turn('자주 쓰는 양식은', '**스킬**로 꺼내 써요') },
    's05-ask': { 2: answer('MCP는', '**잇는** 공통 규격', 'AI와 내 앱을 이어 줘요') },
    's05-window': { 3: turn('장비를 쥐면', '**직접** 열어 봐요') },
    's06-ask': { 2: answer('에이전트는', '**스스로** 이어 가요', '목표를 맡기면 도구를 쓰며 해요') },
    's06-game': { 4: turn('예약 앞에서는', '**묻게** 해 둬요') },
    's07-ask': { 2: answer('정한 시간에 날씨를 받는 건', '**자동화**', 'AI 봇은 날씨에 맞춰 제안도 해요') },
    's07-real': { 4: turn('안 끄면 자동화는', '계속 돌아요', 'bad') },
    's07-trust': { 4: turn('결제와 삭제는', '**내가** 직접') },
    's08-ask': { 2: answer('하네스는', 'AI의 **작업 환경**', '도구, 규칙, 권한을 갖췄어요') },
    's08-real': { 3: turn('무엇을 허락할지', '정하는 건 **나**') },
    's09-ask': { 2: answer('오케스트레이션은', '**역할**과 **순서**', 'AI 여러 개가 나눠서 일해요') },
    's09-board': { 5: turn('모인 결과에서', '고르는 건 **나**') },
    's10-end': { 1: { stay: true, words: [['4월 10일 · B 숙소 · 초당 순두부', 'lead'], ['**강릉 여행** 준비 끝!', 'key mid']] } }
  };
  root.QuestLoudWords = WORDS;
  if (typeof module !== 'undefined' && module.exports) module.exports = WORDS;
})(typeof window !== 'undefined' ? window : globalThis);
