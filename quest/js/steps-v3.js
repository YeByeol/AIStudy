/* The ten steps of v3: one question, one term, one piece of equipment each. */
(function (root) {
  'use strict';
  var STEPS = [
    { name: '캐릭터 선택', term: '앱과 모델', short: '모델', plain: '앱은 화면, 모델은 두뇌', icon: 'phone' },
    { name: '퀘스트 주문서', term: '프롬프트', plain: 'AI에게 하는 부탁', icon: 'sheet' },
    { name: '가방', term: '토큰과 컨텍스트', short: '토큰', tool: '컨텍스트', plain: '글 조각, 한 번에 볼 수 있는 양', icon: 'bag' },
    { name: '사실 확인', term: '할루시네이션', tool: '사실 확인', plain: '그럴듯하게 틀리는 것', icon: 'lens' },
    { name: '스킬 상점', term: '스킬', plain: '내 방식을 적어 둔 설명서', icon: 'skillbook' },
    { name: '무기 상점', term: 'MCP', plain: 'AI와 내 앱을 잇는 공통 규격', icon: 'weapon-drive' },
    { name: '직업 선택', term: '에이전트', plain: '목표를 주면 여러 단계를 스스로', icon: 'outfit' },
    { name: '자동사냥', term: '자동화와 AI 봇', short: '자동화', plain: '자동화는 약속, AI 봇은 늘 켜져 있는 에이전트', icon: 'clock' },
    { name: '길드와 파티', term: '오케스트레이션', plain: '여러 AI의 역할과 순서 나누기', icon: 'guild-hall' },
    { name: '군단장 사령부', term: '하네스', plain: '도구, 규칙, 권한을 갖춘 작업 환경', icon: 'throne' }
  ];
  root.QuestSteps = STEPS;
  if (typeof module !== 'undefined' && module.exports) module.exports = STEPS;
})(typeof window !== 'undefined' ? window : globalThis);
