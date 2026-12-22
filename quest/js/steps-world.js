/* Part 2: workshops. Pick what you want to make, the gear follows. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '문서와 발표 공방', term: '문서와 발표', plain: '보고서, 발표 자료', icon: 'skillbook' },
    { name: '이미지 공방', term: '이미지와 디자인', plain: '포스터, 카드 뉴스', icon: 'weapon-figma' },
    { name: '영상 공방', term: '영상', plain: '소개 영상, 자막', icon: 'weapon-stage' },
    { name: '소개 페이지 공방', term: '소개 페이지', plain: '제품과 행사', icon: 'weapon-browser' },
    { name: '게임 공방', term: '2D와 3D 게임', plain: '웹 게임, 3D 물건', icon: 'flame' },
    { name: '웹과 앱 공방', term: '웹과 앱 서비스', plain: '예약, 가입, 저장', icon: 'phone' },
    { name: 'AI 브라우저 공방', term: 'AI 브라우저', plain: '대신 누르는 AI', icon: 'footprint' }
  ];
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
