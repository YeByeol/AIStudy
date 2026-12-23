/* Closing: 막힘 지도, 업무 조합, finished companion. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');
  var P = root.QuestParts || require('./parts.js');
  var REAL = root.QuestReal || require('./real.js');
  var STEPS = root.QuestSteps || require('../steps-v3.js');
  var board = [];
  STEPS.forEach(function (s, i) {
    var left = i < 5, y = 42 + (i % 5) * 122;
    board.push(K.box(left ? 546 : 1262, y, 112, 108, { cls: 'slotbox', still: true }), K.item(s.icon, left ? 554 : 1270, y + 6, 4),
      K.chip(s.short || s.term, left ? 130 : 1410, y + 14, { w: 380, cls: 'big center' }));
  });

  var slides = [
    P.slide({ ch: 11, title: '막힘 지도: 이럴 땐 이 장비', bag: 3, say: ['누구에게나 필요한 기본과 스킬', '일에 맞춰 고르는 장비'],
      note: ['왼쪽에서 자기 상황을 찾고 오른쪽 장비를 본다. 다 외울 필요 없이 이 한 장을 사진으로 찍어 두게 한다.', '두 가지가 함께 막히면 위에 있는 것부터 해 본다. 위쪽이 더 쉽고 비용도 적게 든다.'] }, 'map', 'finder', { data: { per: 5, rows: [
        ['어려운 일을 자꾸 틀린다', [1], '큰 모델로 바꾸기'], ['답이 뻔하거나 엉뚱하다', [2], '사정과 모양 적기'], ['앞에서 한 말을 잊는다', [3], '약속 다시 적기, 새 대화'], ['맞는 말인지 모르겠다', [4], '출처 열어 보기'], ['매번 같은 설명을 한다', [5], '스킬로 묶기'],
        ['앱마다 복사해 붙인다', [6], 'MCP로 잇기'], ['단계마다 일일이 시킨다', [7], '에이전트에게 맡기기'], ['같은 일을 매일 부탁한다', [8], '자동화하기'], ['도구와 규칙이 흩어졌다', [9], '하네스에 모으기'], ['혼자 검토하다 놓친다', [10], '검토 역할 나누기']] } }),
    P.slide({ ch: 11, title: '업무 조합: 장비는 섞어 쓸 때 강해요', bag: 3, say: ['회의록', '보고서', '메일', '엑셀', '자료 조사'],
      note: ['스킬로 양식을 정해 두고 녹음이나 메모를 준다.', '자료를 먼저 주고, 쓴 뒤에 출처를 확인한다.', '메일을 이어 주되 보내기는 내가 한다.', '파일을 넣고 무엇을 알고 싶은지 묻는다. 합계는 원본과 맞춰 본다.', '조사를 맡기고 출처를 연다. 매주 필요하면 자동화한다. 모든 조합의 끝은 내 확인이다.'] }, 'combo', 'finder', { data: { per: 1, wide: true, rows: [
        ['회의록', [2, 5], '메모를 주고, 스킬로 늘 같은 양식'], ['보고서', [3, 7, 4], '자료를 넣고, 조사를 맡기고, 출처 확인'], ['메일', [6, 5], '메일을 잇고, 내 말투로 초안까지만'], ['엑셀', [2, 3, 4], '필요한 표만 넣고, 합계는 원본과 대조'], ['자료 조사', [7, 4, 8], '맡기고, 확인하고, 매주면 자동으로']] } }),
    P.slide({ ch: 11, place: 11, title: '', bag: 3,
      say: ['강릉 여행 준비 끝! 말 열 개가 **동료 한 명** 곁에 모였어요.', '전부 들 필요는 없어요. **지금 막힌 곳**에서 하나만 골라요.', '고르고, 맡기고, 확인하는 사람은 언제나 **나**예요.'],
      note: ['첫 화면의 흩어진 낱말을 떠올리게 한다.', '막힘 지도에서 하나를 고르면 된다고 말한다.', '마지막 문장을 천천히 읽고 질문을 받는다.'] }, 'end', 'play', { actors: [
        K.box(700, 30, 520, 640, { cls: 'stand', still: true }), K.who('scribe', 960, 22, { on: [1, 2], hop: 1 }), K.tag('AI 동료', 960, { tone: 'ai', on: [1, 2] }),
        K.who('scribe', 1090, 10, { on: 3 }), K.who('player', 835, 11, { on: 3, hop: 3 }), K.tag('나', 835, { tone: 'me', on: 3 }), K.tag('AI 동료', 1090, { tone: 'ai', on: 3 }), K.card('**말 열 개**|모두 제자리!', 740, 130, 440, { on: 3, tone: 'ok', cls: 'center big' })
      ].concat(board) })
  ];

  P.register(11, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
