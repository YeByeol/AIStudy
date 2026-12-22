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
    's01-brain': { 5: turn('이름이 헷갈리면', '**두뇌**야, **앱**이야?') },
    's01-game': { 4: turn('큰 두뇌만 쓰면', '한도가 빨리 줄어요', 'mid bad') },
    's02-ask': { 2: answer('프롬프트는', 'AI에게 하는 **부탁**') },
    's02-real': { 3: turn('그런데 회비는', '말한 적 없어요', 'bad') },
    's03-ask': { 2: answer('비슷해 보여도', ['토큰은 **글 조각**', '컨텍스트는 **가방 크기**'], '한 번에 볼 수 있는 양이에요') },
    's03-game': { 3: turn('가방이 가득 차면', '약속이 밀려나요', 'bad') },
    's03-memory': { 2: turn('가방을 비워도 남는', '**장기 기억**') },
    's04-ask': { 2: answer('AI도 가끔', '**그럴듯하게** 틀려요', '이걸 할루시네이션이라고 해요') },
    's04-game': { 3: turn('셋 중 하나는', '출처에 없어요', 'bad') },
    's05-ask': { 2: answer('스킬은', '내 방식 **설명서**') },
    's05-game': { 2: turn('같은 설명을', '벌써 **세 번째**') },
    's06-ask': { 2: answer('MCP는', '**잇는** 공통 규격', 'AI와 내 앱을 이어 줘요') },
    's06-game': { 4: turn('무기를 쥐면', '**직접** 열어 봐요') },
    's07-ask': { 2: answer('에이전트는', '**스스로** 이어 가요', '목표를 맡기면 도구를 쓰며 해요') },
    's07-game': { 4: turn('예약과 결제 앞에서는', '**멈추고** 물어요') },
    's08-ask': { 2: answer('AI 봇은', '**늘 켜진** 에이전트', '할 일을 먼저 찾아요') },
    's08-game': { 5: turn('끝나도 안 끄면', '계속 돌아요', 'bad') },
    's08-trust': { 4: turn('결제와 삭제는', '**내가** 직접') },
    's09-ask': { 2: answer('오케스트레이션은', '**역할**과 **순서**', 'AI 여러 개가 나눠서 일해요') },
    's09-game': { 3: turn('검토하는 AI가', '틀린 날짜 **찾았다**') },
    's09-board': { 5: turn('모인 결과에서', '고르는 건 **나**') },
    's10-ask': { 2: answer('하네스는', 'AI가 **일할 자리**', '도구, 규칙, 권한을 갖춘 환경이에요') },
    's10-game': { 5: turn('그 자리에 앉아', '정하는 건 **나**') },
    's11-end': { 1: { stay: true, words: [['흩어져 있던 말 열 개가', 'lead'], ['**동료 한 명**', 'key']] } }
  };
  root.QuestLoudWords = WORDS;
  if (typeof module !== 'undefined' && module.exports) module.exports = WORDS;
})(typeof window !== 'undefined' ? window : globalThis);
