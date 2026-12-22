/* Part 2: running a crew of AIs from the Orca app. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '오르카가 뭐야?', term: '한곳에 모으기', icon: 'guild-hall' },
    { name: '준비물', term: '앱과 계정', icon: 'bag' },
    { name: '폴더 연결', term: '프로젝트', icon: 'folder' },
    { name: '한 번에 맡기기', term: '오케스트레이션', icon: 'throne' },
    { name: '맡기고 지켜보기', term: '채팅과 상태', icon: 'lens' },
    { name: '비교하고 고르기', term: '바뀐 곳 보기', icon: 'sheet' },
    { name: '권한과 안전', term: '승인 방식', icon: 'lock' },
    { name: '본부 키우기', term: '자동화와 봇', icon: 'flag' }
  ];
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
