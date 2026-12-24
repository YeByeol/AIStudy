/* Part 2: running a crew of AIs from the Orca app. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '오르카가 뭐야?', term: '한곳에 모으기', icon: 'guild-hall', quest: '흩어진 창 모으기' },
    { name: '준비물', term: '앱과 계정', icon: 'bag', quest: '준비물 챙기기' },
    { name: '폴더 연결', term: '프로젝트', icon: 'folder', quest: '일할 폴더 잇기' },
    { name: '한 번에 맡기기', term: '오케스트레이션', icon: 'throne', quest: '세 AI에게 맡기기' },
    { name: '맡기고 지켜보기', term: '채팅과 상태', icon: 'lens', quest: '질문에 답하기' },
    { name: '비교하고 고르기', term: '바뀐 곳 보기', icon: 'sheet', quest: '시안 하나 고르기' },
    { name: '권한과 안전', term: '승인 방식', icon: 'lock', quest: '출입증 정하기' },
    { name: '본부 키우기', term: '자동화와 봇', icon: 'flag', quest: '본부 키우기' }
  ];
  STEPS.trip = ['안내 페이지 만들기', '안내 페이지 완성!'];   // the quest line before step 1 and after the last
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
