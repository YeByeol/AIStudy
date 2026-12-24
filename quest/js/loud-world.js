/* Part 3: the words that take over the screen. The one-line answer, then the moment something needs a person.
   Format: loud.js. */
(function (root) {
  'use strict';
  function answer(lead, key, sub) { return { stay: true, words: [[lead, 'lead'], [key, 'key']].concat(sub ? [[sub, 'sub']] : []) }; }
  function turn(lead, key, cls) { return { words: [[lead, 'lead'], [key, 'key' + (cls ? ' ' + cls : '')]] }; }

  var WORDS = {
    's00-open': { 1: answer('1부와 2부에서 장비를 익혔으니', '이제 **만들 차례**') },
    's01-ask': { 2: answer('워드, 엑셀, 발표까지', '**파일로** 받아요') },
    's01-road': { 4: turn('한 줄 더 넣고 싶으면', '**말로** 고쳐요') },
    's02-ask': { 2: answer('그림을 못 그려도', '**말로** 설명해요', '보고 싶은 장면을 말해요') },
    's02-road': { 4: turn('아쉬운 곳은', '**콕 집어** 말해요') },
    's02-terms': { 8: turn('“예쁘게 해 줘” 대신', '낱말 **여섯 개**') },
    's03-ask': { 2: answer('편집을 못 해도', '**나눠** 맡겨요', '글, 그림, 소리, 편집') },
    's03-road': { 4: turn('멈춰서 보고', '**한 줄** 더 부탁') },
    's04-ask': { 2: answer('랜딩 페이지는', '**한 가지**만 부탁', '한 장짜리 소개 페이지예요') },
    's04-road': { 4: turn('컴퓨터만 보지 말고', '**휴대폰**도 봐요') },
    's04-motion': { 5: turn('한꺼번에 움직이면', '어지러워요', 'bad') },
    's05-ask': { 2: answer('코딩을 몰라도', '규칙 **세 줄**', '작은 게임은 여기서 시작해요') },
    's05-road': { 4: turn('직접 해 보니', '이상해요', 'bad') },
    's06-ask': { 2: answer('소개 페이지와 달리', '앱은 **기억해요**') },
    's06-road': { 4: turn('다른 친구로 들어가면', '연락처가 **보이나요?**', 'mid') },
    's07-ask': { 2: answer('답만 하지 않고', '**대신** 눌러요', '화면을 보면서 움직여요') },
    's07-road': { 4: turn('결제 앞에서는', '**멈춰요**') },
    's07-trap': { 3: turn('AI가 숨은 글을', '부탁으로 착각해요', 'mid bad') },
    's11-way': { 3: turn('도구가 바뀌어도', '길은 **같아요**') }
  };
  root.QuestLoudWords = WORDS;
  if (typeof module !== 'undefined' && module.exports) module.exports = WORDS;
})(typeof window !== 'undefined' ? window : globalThis);
