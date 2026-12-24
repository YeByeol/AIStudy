/* Part 3: workshops. Pick what you want to make, the gear follows. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '문서와 발표 공방', term: '문서와 발표', plain: '보고서, 발표 자료', icon: 'skillbook', quest: '발표 자료 완성' },
    { name: '이미지 공방', term: '이미지와 디자인', plain: '포스터, 카드 뉴스', icon: 'weapon-figma', quest: '소풍 포스터 완성' },
    { name: '영상 공방', term: '영상', plain: '소개 영상, 자막', icon: 'weapon-stage', quest: '여행 영상 완성' },
    { name: '소개 페이지 공방', term: '소개 페이지', plain: '제품과 행사', icon: 'weapon-browser', quest: '소개 페이지 완성' },
    { name: '게임 공방', term: '2D와 3D 게임', plain: '웹 게임, 3D 물건', icon: 'flame', quest: '작은 게임 완성' },
    { name: '웹과 앱 공방', term: '웹과 앱 서비스', plain: '예약, 가입, 저장', icon: 'phone', quest: '신청 화면 완성' },
    { name: 'AI 브라우저 공방', term: 'AI 브라우저', plain: '대신 누르는 AI', icon: 'footprint', quest: '숙소 비교 끝내기' }
  ];
  STEPS.trip = ['만들 것 하나 고르기', '만들 준비 끝!'];   // the quest line before the workshops and after the last
  STEPS.anyOrder = true;                                  // a slot fills when its sample was shown, not because a later one is open
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
