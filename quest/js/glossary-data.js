/* Handout glossary: thirty terms, filed under the ten steps of the deck. */
(function (root) {
  'use strict';
  var terms = [
    { stage: 1, term: '생성형 AI', icon: 'scribe', game: '말을 배운 동료', plain: '수많은 글을 배워서 **새 글과 그림을 만들어 내는** AI예요.', myth: '정답을 창고에서 꺼내 온다.', fact: '다음에 올 말을 예측해서 지어낸다. 그래서 틀릴 수도 있다.' },
    { stage: 1, term: '모델', icon: 'strategist', game: '동료의 두뇌', plain: '답을 실제로 만들어 내는 **두뇌**예요. 크기에 따라 등급이 있어요.', myth: '앱이 같으면 늘 같은 두뇌가 답한다.', fact: '같은 앱에서도 고른 모델에 따라 답이 달라진다.' },
    { stage: 1, term: '앱', icon: 'phone', game: '두뇌를 만나는 창구', plain: '모델을 편하게 쓰도록 만든 **화면과 기능**이에요.', myth: 'ChatGPT와 GPT는 같은 말이다.', fact: 'ChatGPT는 앱, GPT는 그 안에 든 모델이다.' },
    { stage: 2, term: '프롬프트', icon: 'sheet', game: '동료에게 주는 주문서', plain: 'AI에게 건네는 **부탁의 말 전체**예요. 질문, 조건, 예시가 다 들어가요.', myth: '긴 마법 주문을 외워야 한다.', fact: '누구에게, 무엇을, 어떤 모양으로. 이것만 분명하면 된다.' },
    { stage: 3, term: '컨텍스트 창', icon: 'bag', game: '동료의 가방', plain: 'AI가 한 번에 **펼쳐 놓고 볼 수 있는 양**이에요.', myth: '한 번 올린 내용은 끝까지 똑같이 기억한다.', fact: '대화가 길어지면 앞부분부터 흐려지거나 밀려난다.' },
    { stage: 3, term: '토큰', icon: 'token', game: '가방 한 칸짜리 조각', plain: 'AI가 글을 읽고 세는 **가장 작은 조각**이에요.', myth: '단어 하나가 토큰 하나다.', fact: '한 단어가 여러 조각이 되기도 한다. 한국어는 영어보다 조각이 많다.' },
    { stage: 3, term: '메모리', icon: 'diary', game: '가방 밖의 일기장', plain: '새 대화를 열어도 **나에 대해 기억해 두는** 기능이에요.', myth: '컨텍스트 창과 같은 것이다.', fact: '따로 저장된다. 설정에서 보고, 고치고, 끌 수 있다.' },
    { stage: 3, term: '커스텀 지침', icon: 'sheet', game: '가방에 늘 넣어 둔 쪽지', plain: '매번 말하지 않아도 따르도록 **미리 적어 둔 내 소개와 규칙**이에요.', myth: '한 번 쓰면 모든 일에 통한다.', fact: '늘 가방 앞칸을 차지한다. 어디서나 필요한 것만 짧게 적는다.' },
    { stage: 4, term: '할루시네이션', icon: 'npc-bluff', game: '허세 NPC의 말', plain: 'AI가 **없는 사실을 그럴듯하게** 지어내는 현상이에요.', myth: '유료 모델이나 검색을 쓰면 안 틀린다.', fact: '줄어들 뿐 사라지지 않는다. 날짜, 숫자, 이름은 직접 확인한다.' },
    { stage: 5, term: '스킬', icon: 'skillbook', game: '책장에 꽂힌 요령 책', plain: '내 일 처리 방식을 적어 AI에게 쥐여 주는 **설명서**예요.', myth: '긴 프롬프트를 붙여 넣는 것과 같다.', fact: '한 번 적어 두면 AI가 필요할 때 스스로 꺼내 읽는다.' },
    { stage: 5, term: '점진적 공개', icon: 'shelf', game: '책등 먼저, 본문은 나중', plain: '제목만 먼저 보고 **필요할 때만 펼쳐 읽는** 방식이에요.', myth: '스킬을 많이 두면 가방이 꽉 찬다.', fact: '평소엔 제목만 들고 다녀서 거의 차지하지 않는다.' },
    { stage: 6, term: 'MCP', icon: 'weapon-handle', game: '모든 무기의 공통 손잡이', plain: 'AI와 다른 앱을 잇는 **공통 연결 규격**이에요.', myth: '특정 회사 AI에서만 쓰는 기능이다.', fact: '여러 회사가 함께 쓰는 열린 표준이다. 앱도 AI도 골라 끼운다.' },
    { stage: 6, term: '커넥터', icon: 'weapon-drive', game: '바로 쥘 수 있는 무기', plain: '앱 설정에서 **로그인 한 번**으로 붙이는 연결이에요.', myth: '연결하려면 코딩을 해야 한다.', fact: '목록에서 고르고 로그인하면 된다. 대부분 MCP 위에서 움직인다.' },
    { stage: 6, term: '프롬프트 인젝션', icon: 'fake-book', game: '적이 숨겨 둔 가짜 명령', plain: '웹페이지나 메일에 **숨은 지시**를 AI가 내 말인 줄 알고 따르는 공격이에요.', myth: '내가 이상한 말만 안 하면 안전하다.', fact: 'AI가 읽는 글에 숨어 온다. 그래서 읽는 곳과 권한을 좁힌다.' },
    { stage: 7, term: '에이전트', icon: 'scout', game: '옷을 입고 떠나는 동료', plain: '목표를 받으면 **스스로 여러 걸음**을 밟는 AI예요.', myth: '맡기면 알아서 완벽하게 끝낸다.', fact: '목표, 권한, 돌아올 조건을 준 만큼만 잘한다.' },
    { stage: 7, term: '딥 리서치', icon: 'footprint', game: '발자국을 남기는 조사', plain: '여러 자료를 뒤져 **출처 달린 보고서**를 쓰는 기능이에요.', myth: '출처가 있으면 다 맞다.', fact: '출처와 다르게 옮기기도 한다. 중요한 줄은 원문을 눌러 본다.' },
    { stage: 7, term: '서브에이전트', icon: 'outfit', game: '심부름 보내는 작은 동료', plain: '에이전트가 **작은 일을 떼어 맡기는** 또 다른 에이전트예요.', myth: '많이 부를수록 빨라진다.', fact: '따로 조사하고 요약만 가져온다. 가방은 덜 차지만 비용은 는다.' },
    { stage: 8, term: '트리거', icon: 'clock', game: '사냥을 시작하는 신호', plain: '자동화를 **시작시키는 신호**예요. 시간이나 사건이 될 수 있어요.', myth: 'AI가 필요할 때 알아서 시작한다.', fact: '내가 정한 신호가 있어야 움직인다.' },
    { stage: 8, term: '예약 작업', icon: 'bot', game: '제시간에 도는 봇', plain: '정한 때마다 AI가 **혼자 일을 시작**하게 해 두는 기능이에요.', myth: '내 컴퓨터를 계속 켜 두어야 한다.', fact: '챗봇 예약은 꺼 두어도 돈다. 내 컴퓨터 폴더를 쓰는 일만 켜 둔다.' },
    { stage: 8, term: '사람 승인', icon: 'player', game: '내가 지키는 문', plain: '되돌릴 수 없는 일 앞에서 **내 허락을 기다리게** 하는 장치예요.', myth: '자동화는 사람 손이 안 가야 좋다.', fact: '보내기, 결제, 삭제 앞에서 한 번 멈추는 것이 좋은 자동화다.' },
    { stage: 8, term: '크레딧', icon: 'coin', game: '봇이 쓰는 동전', plain: '자동화나 AI를 쓸 때마다 **줄어드는 사용량 단위**예요.', myth: '한 번 돌면 하나만 줄어든다.', fact: '단계가 많거나 AI를 부르면 더 빨리 줄어든다.' },
    { stage: 9, term: '플러그인', icon: 'crate', game: '한 상자에 담은 장비', plain: '스킬과 연결 도구를 **한 묶음으로 설치**하는 꾸러미예요.', myth: '많이 깔수록 AI가 똑똑해진다.', fact: '안 쓰는 것은 가방만 차지한다. 필요한 것만 남긴다.' },
    { stage: 9, term: '공급망 공격', icon: 'fake-book', game: '창고에 섞인 가짜 책', plain: '믿고 받는 도구에 **나쁜 코드를 숨겨 퍼뜨리는** 공격이에요.', myth: '인기 많은 스킬은 안전하다.', fact: '숫자는 꾸밀 수 있다. 만든 곳과 내용물을 직접 본다.' },
    { stage: 9, term: 'MCP 레지스트리', icon: 'crate', game: '무기 창고의 공식 목록', plain: 'MCP 서버를 **이름과 버전으로 모아 둔 공식 목록**이에요.', myth: '목록에 있으면 무조건 안전하다.', fact: '만든 곳과 권한은 내가 다시 확인한다.' },
    { stage: 9, term: '오케스트레이션', icon: 'strategist', game: '파티의 작전', plain: '여러 AI에게 **역할과 순서를 나눠** 함께 일하게 하는 방법이에요.', myth: 'AI를 많이 붙일수록 결과가 좋다.', fact: '늘어난 만큼 비용과 조율 실수도 는다. 꼭 필요한 역할만 둔다.' },
    { stage: 9, term: '깃', icon: 'flag', game: '저장 지점', plain: '폴더의 모습을 **저장 지점으로 남겨** 두고 돌아갈 수 있게 하는 도구예요.', myth: '개발자만 쓰는 것이라 몰라도 된다.', fact: '오르카에서 작업방을 나누려면 필요하다. 이름과 뜻만 알면 된다.' },
    { stage: 9, term: '작업방', icon: 'guild-hall', game: 'AI마다 따로 쓰는 방', plain: '원본은 두고 **AI마다 따로 일하게** 나눈 폴더예요. 워크트리라고도 해요.', myth: '방을 나누면 결과가 저절로 합쳐진다.', fact: '고른 방 하나를 합쳐 달라고 말해야 한다. 지운 방의 파일은 사라진다.' },
    { stage: 9, term: '교차 검토', icon: 'healer', game: '힐러에게 맡기는 확인', plain: '만든 AI가 아닌 **다른 AI에게 따로** 확인받는 일이에요.', myth: '“다시 확인해 줘” 한마디면 된다.', fact: '같은 AI는 같은 실수를 놓치기 쉽다. 다른 AI에 원본까지 함께 준다.' },
    { stage: 10, term: '하네스', icon: 'throne', game: '장비를 모은 작업대', plain: 'AI가 일할 수 있게 **도구, 규칙, 권한을 갖춘 환경**이에요.', myth: '하네스가 곧 지휘관이다.', fact: '하네스는 지휘 장비다. 목표와 마지막 승인은 내가 한다.' },
    { stage: 10, term: '규칙 파일', icon: 'sheet', game: '작업대에 붙인 수칙', plain: 'AI가 일을 시작할 때마다 **먼저 읽는 약속**을 적은 글이에요.', myth: '길고 자세할수록 잘 지킨다.', fact: '매번 가방에 들어간다. 꼭 지킬 것만 짧게 적는다.' },
    { stage: 10, term: '하네스 엔지니어링', icon: 'flag', game: '작업대 고쳐 쓰기', plain: 'AI가 틀릴 때 **환경을 고쳐** 같은 실수를 막는 일이에요.', myth: '더 똑똑한 모델만 기다리면 된다.', fact: '규칙 한 줄, 확인 절차 하나로도 결과가 달라진다.' },
    { stage: 10, term: 'API 키', icon: 'lock', game: '창고 열쇠', plain: '프로그램이 내 이름으로 AI를 쓰게 하는 **비밀 열쇠**예요.', myth: '친구에게 잠깐 보여 줘도 괜찮다.', fact: '누가 쓰든 요금은 내가 낸다. 비밀번호처럼 다룬다.' }
  ];

  root.QuestGlossaryData = { terms: terms };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.QuestGlossaryData;
})(typeof window !== 'undefined' ? window : globalThis);
