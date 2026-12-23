/* The ten steps of part 1: one game window, one real AI term, one errand of the trip each. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '캐릭터 선택', term: '앱과 모델', short: '앱과 모델', plain: '앱은 화면, 모델은 두뇌', icon: 'phone', quest: '동료 고르기' },
    { name: '채팅창', term: '프롬프트', plain: 'AI에게 하는 부탁', icon: 'sheet', quest: '안내문 부탁' },
    { name: '가방', term: '토큰과 컨텍스트', tool: '컨텍스트', plain: '글 조각, 한 번에 볼 수 있는 양', icon: 'bag', quest: '자료 챙기기' },
    { name: '사실 확인', term: '할루시네이션', tool: '사실 확인', plain: '그럴듯하게 틀리는 것', icon: 'lens', quest: '숙소 확인' },
    { name: '스킬창', term: '스킬', plain: '내 방식을 적어 둔 설명서', icon: 'skillbook', quest: '양식 정하기' },
    { name: '장비창', term: 'MCP', plain: 'AI와 내 앱을 잇는 공통 규격', icon: 'weapon-drive', quest: '예산표 열기' },
    { name: '퀘스트창', term: '에이전트', plain: '목표를 맡기면 도구를 쓰며 스스로', icon: 'map', quest: '숙소 비교' },
    { name: '자동사냥', term: '자동화와 AI 봇', short: '자동화', plain: '자동화는 약속, AI 봇은 늘 켜져 있는 에이전트', icon: 'clock', quest: '날씨 챙기기' },
    { name: '길드', term: '하네스', plain: '도구, 규칙, 권한을 갖춘 작업 환경', icon: 'guild-hall', quest: '일할 환경' },
    { name: '성', term: '오케스트레이션', plain: '여러 AI의 역할과 순서 나누기', icon: 'castle', quest: '나눠서 마무리' }
  ];
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
