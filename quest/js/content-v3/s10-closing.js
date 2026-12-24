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
    var left = i < 5, y = 42 + (i % 5) * 122 + (left ? 0 : 61);
    board.push(K.box(left ? 546 : 1262, y, 112, 108, { cls: 'slotbox', still: true }), K.item(s.icon, left ? 554 : 1270, y + 6, 4),
      K.chip(s.short || s.term, left ? 130 : 1410, y + 14, { w: 380, cls: 'big center' }));
  });

  var slides = [
    P.slide({ ch: 10, title: '막힘 지도: 이럴 땐 이 장비', bag: 3, say: ['기본부터 스킬, 장비까지', '일을 맡기고 나누기'],
      note: ['왼쪽에서 자기 상황을 찾고 오른쪽 장비를 본다. 다 외울 필요는 없다.', '아홉 줄이 다 나왔으니 이 한 장을 사진으로 찍어 두게 한다. 두 가지가 함께 막히면 부탁을 고쳐 쓰는 것부터 해 본다.'] }, 'map', 'finder', { data: { per: 5, rows: [
        ['어려운 일이 잘 안 풀린다', [1], '큰 모델로 바꾸기'], ['답이 뻔하거나 엉뚱하다', [2], '누구에게, 무엇을, 어떤 모양으로'], ['앞에서 한 말을 잊는다', [3], '약속 다시 적기, 새 대화'], ['매번 같은 설명을 한다', [4], '스킬로 묶기'],
        ['앱마다 복사해 붙인다', [5], 'MCP로 잇기'], ['단계마다 일일이 시킨다', [6], '에이전트에게 맡기기'], ['같은 일을 매일 부탁한다', [7], '자동화하기'], ['도구와 규칙이 흩어졌다', [8], '하네스에 모으기'], ['혼자 검토하다 놓친다', [9], '검토 역할 나누기']] } }),
    P.slide({ ch: 10, title: '업무 조합: 장비는 섞어 쓸 때 강해요', bag: 3, say: ['회의록', '보고서', '메일', '엑셀', '자료 조사'],
      note: ['스킬로 양식을 정해 두고 녹음이나 메모를 준다.', '자료를 먼저 주고, 모자란 내용은 조사로 채운다.', '메일을 이어 주되 보내기는 내가 한다.', '파일을 넣고 무엇을 알고 싶은지 묻는다. 필요한 표만 주면 가방이 가볍다.', '조사를 맡기고, 매주 필요하면 자동화한다.'] }, 'combo', 'finder', { data: { per: 1, wide: true, rows: [
        ['회의록', [2, 4], '메모를 주고, 스킬로 늘 같은 양식'], ['보고서', [3, 6, 4], '자료를 넣고, 조사를 맡기고, 스킬로 양식까지'], ['메일', [5, 4], '메일을 잇고, 내 말투로 초안까지만'], ['엑셀', [3, 2], '필요한 표만 넣고, 알고 싶은 것을 콕 집어'], ['자료 조사', [6, 7], '에이전트에게 맡기고, 매주면 자동으로']] } }),
    P.slide({ ch: 10, place: 11, title: '', bag: 3,
      say: ['강릉 여행 준비 끝! 말 아홉 개가 **동료 한 명** 곁에 모였어요.', '전부 들 필요는 없어요. **지금 막힌 곳**에서 하나만 골라요.', '고르고, 맡기고, 확인하는 사람은 언제나 **나**예요.'],
      note: ['첫 화면의 흩어진 낱말을 떠올리게 한다. 우리 여행도 정해졌다. 4월 10일 출발, B 숙소, 초당 순두부다.', '막힘 지도에서 하나를 고르면 된다고 말한다.', '마지막 문장을 천천히 읽고 질문을 받는다. 1부는 여기까지다. 2부에서는 Orca로 여러 AI에게 일을 맡겨 본다. 시간이 남으면 다음으로 넘겨 덤을 보여 준다.'] }, 'end', 'play', { actors: [
        K.box(700, 30, 520, 640, { cls: 'stand', still: true }), K.who('scribe', 960, 22, { on: [1, 2], hop: 1 }), K.tag('AI 동료', 960, { tone: 'ai', on: [1, 2] }),
        K.who('scribe', 1090, 10, { on: 3 }), K.who('player', 835, 11, { on: 3, hop: 3 }), K.tag('나', 835, { tone: 'me', on: 3 }), K.tag('AI 동료', 1090, { tone: 'ai', on: 3 }), K.card('**말 아홉 개**|모두 제자리!', 740, 130, 440, { on: 3, tone: 'ok', cls: 'center big' })
      ].concat(board) })
  ];

  P.register(10, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
