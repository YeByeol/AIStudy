/* Scene 3 of each step: the game next to the redrawn app screen. Step 6 keeps its own copy.
   Labels: docs/brainstorm/2026-12-22-real-app-ui.md. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');

  var SLIDES = {
    1: {
      id: 's01-real', chapter: 1, place: 1, equipped: 0, bag: 1, kind: 'play', title: '실제 앱에서는: 모델 이름',
      beats: [
        { say: '캐릭터 선택 창은 앱에서 **입력창의 모델 이름**이에요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Claude 화면이다. 같은 번호가 같은 것을 가리킨다. ChatGPT 유료는 입력창의 모델 이름에서 고르고, 무료는 그 대신 생각하기 버튼이 있다. Gemini 무료는 자동만 된다.' },
        { say: '누르면 **두뇌 목록**이 펼쳐져요. 크기와 빠르기가 달라요.', note: 'Opus가 큰 두뇌, Sonnet이 중간, Haiku가 작은 두뇌다. Claude 무료에는 Opus가 없다. 메뉴에 보이는 목록은 요금제에 따라 다르다. 여기에는 세 개만 그렸다. 더 큰 Fable 같은 모델도 있다.' },
        { say: '앱은 그대로, **두뇌만** 바꿨어요. 가벼운 일엔 작은 두뇌면 돼요.', note: '앱 이름이 같아도 답이 달라질 수 있는 이유다. 어느 답이 이겼는지 겨루지 않는다.' }
      ],
      actors: [
        K.who('player', 130, 8), K.tag('나', 130, { tone: 'me' }),
        K.who('scribe', 340, 10, { at: { 3: { o: 0.35 } } }), K.tag('큰 두뇌', 340, { tone: 'ai' }),
        K.who('scribe', 550, 8, { at: { 3: { o: 0.35 } } }), K.tag('중간 두뇌', 550, { tone: 'ai' }),
        K.who('scribe', 732, 6, { hop: 3 }), K.tag('작은 두뇌', 732, { tone: 'ai' }),
        K.card('**캐릭터 선택**|누구와 떠날까요?', 60, 120, 480, { tone: 'me', on: [1, 1], cls: 'big' }), K.pin(1, 516, 96, { on: [1, 1] }),
        K.pin(2, 312, 350, { on: [2, 2] }), K.pin(2, 522, 400, { on: [2, 2] }), K.pin(2, 704, 446, { on: [2, 2] }),
        K.say('저면 충분해요!', 480, 400, 340, { on: 3, tone: 'ai', tail: 200 }), K.pin(3, 440, 380, { on: 3 }),
        K.app({ app: 'Claude', path: '새 채팅',
          body: [
            { k: 'me', t: '강릉 여행 모임 이름 하나 지어 줘', on: 3 },
            { k: 'ai', t: '**강릉팔경**은 어때요?|여덟 친구를 경치에 빗댔어요.', on: 3 },
            { k: 'input', t: '강릉 여행 모임 이름 하나 지어 줘', chips: ['+', { t: 'Opus 5.6 ▾', pin: 1 }], on: [1, 2], swap: true },
            { k: 'input', t: ' ', chips: ['+', { t: 'Haiku 5.5 ▾', pin: 3 }], on: 3, swap: true }
          ],
          pops: [{ x: 470, y: 130, w: 480, on: [2, 2], pin: 2, items: [{ k: 'row', t: 'Opus 5.6' }, { k: 'row', t: 'Sonnet 5.6' }, { k: 'row', t: 'Haiku 5.5' }] }] })
      ]
    },
    2: {
      id: 's02-real', chapter: 2, place: 2, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 입력창',
      beats: [
        { say: '주문서의 조각이 앱에서는 **입력창에 쓴 문장**이에요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 ChatGPT 화면이다. 칸이 따로 있지 않다. 네 조각을 그냥 이어서 쓰면 된다.' },
        { say: '맞는 줄은 전부 **내가 적어 준 것**에서 나왔어요.', note: '받는 사람, 날짜, 장소가 답의 어느 줄로 갔는지 하나씩 짚는다.' },
        { say: '그런데 회비 줄은요? **내가 말한 적이 없어요.**', note: '회비 이야기는 부탁 어디에도 없다. AI가 그럴듯하게 채워 넣은 것이다. 왜 그런지는 4단계에서 다룬다. 부탁을 잘 써도 사실 확인은 내가 한다.' }
      ],
      actors: [
        K.card('**누구에게**  친구 여덟 명', 60, 120, 600, { tone: 'me' }), K.card('**무엇을**  4월 10일 강릉 여행', 60, 220, 600, { tone: 'me' }), K.card('**어떤 모양**  짧게 세 줄', 60, 320, 600, { tone: 'me' }),
        K.pin(1, 690, 226, { on: [1, 1] }), K.pin(2, 690, 226, { on: [2, 2] }),
        K.card('**회비**  적은 적 없음', 60, 420, 600, { tone: 'bad', on: 3 }), K.pin(3, 690, 426, { on: 3 }),
        K.who('player', 740, 7), K.tag('나', 740, { tone: 'me' }),
        K.app({ app: 'ChatGPT', path: '새 채팅',
          body: [
            { k: 'me', t: '친구 여덟 명에게, 4월 10일 강릉 여행을 짧게 세 줄로 알려 줘', on: 2 },
            { k: 'row', t: '얘들아, 우리 여덟 명 드디어 강릉이야!', on: 2, tone: 'ok', pin: 2 },
            { k: 'row', t: '4월 10일 토요일에 떠나자.', on: 2, tone: 'ok', hot: 2 },
            { k: 'row', t: '회비는 모임에서 다 내 줄게.', on: 2, pin: 3 },
            { k: 'input', t: '친구 여덟 명에게, 4월 10일 강릉 여행을 짧게 세 줄로 알려 줘', chips: ['+', '받아쓰기'], pin: 1, on: [1, 1], swap: true },
            { k: 'input', t: ' ', chips: ['+', '받아쓰기'], on: 2, swap: true }
          ] })
      ]
    },
    3: {
      id: 's03-real', chapter: 3, place: 3, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 대화와 프로젝트',
      beats: [
        { say: '대화 전체가 가방이에요. 진짜 이름은 **컨텍스트 창**이죠.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Claude 화면이다. 지침, 주고받은 말, 파일이 모두 이 안에 들어간다. 요즘은 책 여러 권이 들어갈 만큼 크지만 끝은 있다.' },
        { say: '**+ 버튼**으로 파일을 넣어요. 가방에 종이를 넣는 거예요.', note: '파일은 통째로보다 필요한 쪽만 넣는 편이 낫다. 이 대화에만 들어가고, 새 대화에는 따라오지 않는다.' },
        { say: '늘 쓸 자료는 **프로젝트**에 두세요. 새 대화에도 따라와요.', note: '프로젝트는 무료 요금제에서도 만들 수 있다. 무료는 다섯 개까지다. 지침과 파일을 넣어 두면 그 안의 모든 대화가 함께 쓴다.' },
        { say: '나에 대한 것은 **메모리**라는 창고에 따로 적혀요.', note: '설정에서 켜고 끈다. 지원 범위와 한도는 앱과 요금제마다 다르다. 긴 대화가 흐려지면 새 대화를 여는 것이 가장 쉬운 해결책이다. 영어 화면 이름은 Generate memory from chats다. 한국어 글자는 실제 앱과 다를 수 있다.' }
      ],
      actors: [
        K.item('bag', 230, 300, 15), K.tag('동료의 가방', 410, { tone: 'ai' }),
        K.chip('지침', 90, 130, { tone: 'ai', on: [1, 1] }), K.chip('주고받은 말', 230, 130, { tone: 'ai', on: [1, 1] }), K.chip('파일', 460, 130, { tone: 'ai', on: [1, 1] }), K.pin(1, 640, 330, { on: [1, 1] }),
        K.item('sheet', 330, 110, 7, { on: [2, 3], at: { 3: { x: 370, y: 380, s: 0.5, o: 0 } } }), K.pin(2, 530, 120, { on: [2, 2] }),
        K.item('folder', 60, 130, 9, { on: 3 }), K.chip('늘 챙기는 짐', 60, 350, { tone: 'me', on: 3 }), K.pin(3, 270, 120, { on: [3, 3] }),
        K.item('diary', 590, 130, 9, { on: 4 }), K.chip('창고 메모', 630, 350, { tone: 'me', on: 4 }), K.pin(4, 570, 120, { on: 4 }),
        K.app({ bars: [{ app: 'Claude', path: '새 채팅', on: [1, 2] }, { app: 'Claude', path: '프로젝트', on: [3, 3] }, { app: 'Claude', path: '설정', on: 4 }], side: ['+ 새 채팅', { t: '프로젝트', pin: 3 }, '채팅'],
          body: [
            { k: 'me', t: '64만 원을 여덟 명이 나누면 얼마야?', on: [1, 2], hot: 1, swap: true },
            { k: 'ai', t: '한 사람에 8만 원이에요.', on: [1, 2], hot: 1, pin: 1, swap: true },
            { k: 'files', items: ['예산표.xlsx'], on: [2, 2] , swap: true },
            { k: 'h', t: '강릉 여행 프로젝트', on: [3, 3], swap: true },
            { k: 'row', t: '프로젝트 지침 설정', sub: '말투는 다정하게, 안내문은 네 줄', on: [3, 3], hot: 3, swap: true },
            { k: 'files', items: ['예산표.xlsx', '일정.docx'], on: [3, 3], swap: true },
            { k: 'h', t: '설정', on: 4, swap: true },
            { k: 'row', t: '채팅에서 메모리 생성', sub: '대화에서 나에 대한 것을 기억해요', tog: 4, on: 4, pin: 4, swap: true },
            { k: 'input', t: ' ', chips: ['+'], on: [1, 3] }
          ],
          pops: [{ x: 300, y: 380, w: 440, on: [2, 2], pin: 2, items: [{ k: 'row', t: '파일 또는 사진 추가' }] }] })
      ]
    },
    4: {
      id: 's04-real', chapter: 4, place: 8, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 출처',
      beats: [
        { say: '검색한 답에는 **출처 버튼**이 붙기도 해요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Gemini 화면이다. ChatGPT, Claude, Perplexity도 웹을 찾은 답에는 링크를 붙인다. 모양과 자리는 앱마다 다르다.' },
        { say: '누르면 **원문 목록**이 열려요. 직접 들어가 읽어요.', note: '제목만 보고 넘어가지 않는다. 원문이 정말 그렇게 말하는지 본다.' },
        { say: '출처가 없는 줄은 **짐작일 수 있다**고 생각해요.', note: '버튼이 없다고 모두 틀린 것은 아니다. 다만 내가 따로 확인해야 한다. 숙소와 내용은 예시다.' }
      ],
      actors: [
        K.who('player', 220, 11), K.tag('나', 220, { tone: 'me' }),
        K.item('lens', 430, 330, 11, { at: { 2: { x: 470, y: 250 }, 3: { x: 430, y: 400 } } }), K.pin(1, 720, 330, { on: [1, 1] }), K.pin(2, 740, 240, { on: [2, 2] }), K.pin(3, 720, 400, { on: 3 }),
        K.chip('원문까지 열기', 400, 180, { on: [2, 2], tone: 'ok' }), K.chip('숙소에 물어보기', 400, 300, { on: 3, tone: 'me' }),
        K.app({ app: 'Gemini', path: '새 채팅', body: [
            { k: 'me', t: '하늘 숙소 요금이랑 조식을 출처와 함께 알려 줘' },
            { k: 'row', t: '1박 요금은 40만 원이에요.', val: '출처', tone: 'ok', pin: 1, hot: 2 },
            { k: 'row', t: '조식은 무료예요.', val: '출처 없음', pin: 3 },
            { k: 'input', t: ' ', chips: ['+'] }
          ],
          pops: [{ x: 300, y: 330, w: 640, on: [2, 2], pin: 2, t: '출처', items: [{ k: 'row', t: '하늘 숙소 요금 안내', sub: '숙소 공식 페이지' }] }] })
      ]
    },
    5: {
      id: 's05-real', chapter: 5, place: 4, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 스킬 목록',
      beats: [
        { say: '앱의 **스킬 목록**이 책장이에요. 한 줄이 책 한 권이죠.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Claude 화면이다. 무료 요금제에서도 쓸 수 있고, 설정에서 코드 실행을 켜 두어야 한다. 들어가는 메뉴 이름은 계정에 따라 플러그인 또는 사용자 정의로 다르다.' },
        { say: '**스위치**를 켜면 책장에 꽂혀요. 끄면 빠지고요.', note: '안 쓰는 책은 꺼 두는 편이 낫다. 켜 둔 책의 이름과 설명은 늘 가방 한쪽을 차지한다.' },
        { say: '책을 펼치면 **글 한 장**이에요. 파일 이름은 SKILL.md.', note: '메모장으로도 열 수 있는 평범한 글이다. 같은 형식을 Claude, Codex, Gemini CLI, Cursor 같은 여러 도구가 함께 쓴다.' },
        { say: '평소엔 **이름과 설명만** 읽고, 부탁이 오면 절차를 펼쳐요.', note: '설명에는 언제 쓰는 책인지를 적는다. AI가 이 줄을 보고 꺼낼지 정한다. 이것을 점진적 공개라고 부른다.' }
      ],
      actors: [
        K.item('shelf', 60, 190, 19), K.pin(1, 480, 170, { on: [1, 1] }),
        K.item('skillbook', 560, 420, 9, { at: { 2: { x: 185, y: 330, s: 0.8 }, 3: { x: 540, y: 400, s: 1 } } }), K.pin(2, 370, 300, { on: [2, 2] }),
        K.chip('여행 안내문', 545, 350, { tone: 'me', on: [1, 1] }), K.pin(3, 740, 370, { on: [3, 3] }),
        K.card('**책등**|늘 보여요', 540, 130, 270, { tone: 'ok', on: 4 }), K.pin(4, 510, 104, { on: 4 }),
        K.app({ app: 'Claude', path: 'Skills', body: [
            { k: 'row', icon: 'P', t: 'PowerPoint', tog: true, pin: 1 },
            { k: 'row', icon: 'X', t: 'Excel', tog: true, hot: 1 },
            { k: 'row', icon: 'W', t: 'Word', tog: true, hot: 1 },
            { k: 'row', icon: '나', t: '여행 안내문', sub: '내가 올린 스킬', tog: 2, pin: 2 }
          ],
          pops: [{ x: 210, y: 90, w: 770, on: 3, hot: 3, pin: 3, t: 'SKILL.md', items: [
            { k: 'row', t: '이름: 여행 안내문', sub: '설명: 모임 안내문을 써 달라고 할 때 쓴다', tone: 'ok', pin: 4 },
            { k: 'row', t: '절차', sub: '1. 날짜와 장소를 맨 앞에 쓴다|2. 네 줄을 넘기지 않는다|3. 마지막 줄은 설레는 말로 끝낸다' }
          ] }] })
      ]
    },
    7: {
      id: 's07-real', chapter: 7, place: 6, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: Deep Research',
      beats: [
        { say: '조사원 옷은 앱에서 **Deep Research** 버튼이에요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Gemini 화면이다. 누구나 쓸 수 있고 한도는 요금제마다 다르다. ChatGPT에서는 + 메뉴의 심층 리서치다.' },
        { say: '바로 떠나지 않아요. **조사 계획서**부터 보여 줘요.', note: '퀘스트 지도를 먼저 확인하는 셈이다. 빠진 것이 있으면 계획서 수정을 누른다. 여기서 고치는 것이 가장 싸다.' },
        { say: '혼자 검색하고, 읽고, **빠진 것을 다시 찾아요**.', note: '보통 5분에서 10분 걸린다. 창을 떠나도 되고 끝나면 알려 준다. 진행 화면의 모양은 단순하게 그렸다.' },
        { say: '보고서가 왔어요. **출처 없는 줄**은 추측일 수 있어요.', note: '찾은 것과 지어낸 것은 말투로 구별되지 않는다. 출처를 눌러 원문이 정말 그렇게 말하는지 본다. 숙소와 가격은 예시다.' }
      ],
      actors: [
        K.who('scribe', 230, 9, { on: [1, 1] }), K.item('outfit', 430, 330, 9, { on: [1, 1] }), K.chip('조사원 옷', 450, 560, { tone: 'ai', on: [1, 1] }), K.pin(1, 640, 320, { on: [1, 1] }),
        K.who('scout', 230, 9, { on: 2, at: { 3: { x: 420 }, 4: { x: 122 } } }), K.tag('조사원', 230, { tone: 'ai', on: [2, 2] }),
        K.card('**퀘스트 지도**|1. 묵을 인원|2. 1박 가격|3. 바다 거리', 440, 170, 340, { on: [2, 2] }), K.pin(2, 760, 144, { on: [2, 2] }),
        K.item('footprint', 80, 480, 6, { on: [3, 3] }), K.item('footprint', 250, 420, 6, { on: [3, 3] }), K.pin(3, 640, 420, { on: [3, 3] }),
        K.item('sheet', 440, 330, 13, { on: 4 }), K.pin(4, 740, 310, { on: 4 }),
        K.app({ app: 'Gemini', path: '새 채팅', body: [
            { k: 'me', t: '강릉에서 여덟 명이 묵을 숙소 세 곳 비교해 줘', on: 2 },
            { k: 'row', t: '조사 계획서', sub: '1. 여덟 명이 묵을 수 있는지|2. 1박 가격|3. 바다까지 거리', on: [2, 2], pin: 2, swap: true },
            { k: 'btns', items: ['조사 시작', '계획서 수정'], on: [2, 2], hot: 2, swap: true },
            { k: 'row', icon: '…', t: '조사하는 중', sub: '검색하고, 읽고, 다시 찾기', on: [3, 3], pin: 3, swap: true },
            { k: 'row', t: 'A 숙소, 1박 38만 원', val: '출처 1', tone: 'ok', on: 4, swap: true },
            { k: 'row', t: 'B 숙소, 1박 40만 원', val: '출처 2', tone: 'ok', on: 4, swap: true },
            { k: 'row', t: 'C 숙소, 1박 30만 원', val: '출처 없음', tone: 'bad', on: 4, pin: 4, swap: true },
            { k: 'input', t: '강릉에서 여덟 명이 묵을 숙소 세 곳 비교해 줘', chips: ['파일 추가'], on: [1, 1], swap: true }
          ],
          pops: [{ x: 60, y: 210, w: 440, on: [1, 1], pin: 1, items: [{ k: 'row', t: 'Deep Research' }] }] })
      ]
    },
    8: {
      id: 's08-real', chapter: 8, place: 9, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 예약됨',
      beats: [
        { say: '자동화를 만드는 곳은 **예약됨** 메뉴예요.', note: '오른쪽은 공식 도움말을 보고 다시 그린 Gemini 화면이다. ChatGPT의 메뉴 이름도 예약됨이다. ChatGPT 무료는 하루 한 번 이하이고 아침 같은 대략의 시간대에 돈다. Gemini는 요금제와 계정에 따라 메뉴가 없을 수 있다. 화면의 오전 8시는 예시다.' },
        { say: '**무엇을, 언제** 할지 적어요. 끄는 날은 내 달력에 적고요.', note: '이 화면에는 끝나는 날을 적는 칸이 없다. 여행 다음 날인 4월 12일에 끄기로 달력에 적어 둔다.' },
        { say: '밖으로 나가는 일은 **초안까지만** 맡기세요.', note: '메일 발송, 결제, 삭제처럼 되돌리기 어려운 일은 내 승인 뒤에 한다.' },
        { say: '켜 둔 자동화는 **활성 목록**에 있어요. 안 쓰면 일시중지.', note: '항목의 더보기에서 일시중지하거나 삭제한다. 한 달에 한 번 목록을 열어 본다고 정해 두면 좋다.' }
      ],
      actors: [
        K.who('bot', 420, 11), K.tag('AI', 420, { tone: 'ai' }), K.pin(1, 550, 380, { on: [1, 1] }),
        K.item('clock', 60, 499, 7, { on: 2 }), K.chip('아침 8시', 62, 420, { on: 2 }), K.pin(2, 220, 390, { on: [2, 2] }),
        K.card('**초안만**|보내기는 내가', 540, 300, 280, { tone: 'me', on: [3, 3] }), K.pin(3, 780, 270, { on: [3, 3] }),
        K.card('**켜져 있음**|안 쓰면 쉬게 하기', 510, 290, 310, { on: 4 }), K.pin(4, 786, 264, { on: 4 }),
        K.app({ app: 'Gemini', path: '예약됨', side: ['새 채팅', { t: '예약됨', pin: 1 }],
          body: [
            { k: 'h', t: '예약된 태스크', on: [1, 1], swap: true },
            { k: 'btns', items: ['예약된 태스크 만들기'], on: [1, 1], swap: true },
            { k: 'h', t: '예약된 태스크 만들기', on: [2, 3], swap: true },
            { k: 'row', t: '이름', val: '강릉 날씨', on: [2, 3], swap: true },
            { k: 'row', t: '계획', sub: '날씨를 확인해 안내문 초안을 써 줘.|보내지는 말고 나에게만 보여 줘.', on: [2, 3], pin: 3, swap: true },
            { k: 'row', t: '실행 시점', val: '매일 오전 8시', on: [2, 3], pin: 2, swap: true },
            { k: 'btns', items: ['만들기'], on: [2, 3], swap: true },
            { k: 'h', t: '활성', on: 4, swap: true },
            { k: 'row', t: '강릉 날씨', sub: '매일 오전 8시', val: '더보기', on: 4, pin: 4, swap: true },
            { k: 'btns', items: ['일시중지', '삭제'], on: 4, hot: 4, swap: true }
          ] })
      ]
    },
    9: {
      id: 's09-real', chapter: 9, place: 7, equipped: 0, bag: 3, kind: 'play', title: '실제 앱에서는: 창 세 개',
      beats: [
        { say: '창 세 개만 열어도 파티예요. **AI마다 하나씩** 맡겨요.', note: '특별한 도구 없이 복사와 붙여 넣기만으로 된다. 어떤 AI가 어느 역할을 맡아도 괜찮다.' },
        { say: '검토 창에는 **초안과 원본을 함께** 붙여 넣어요.', note: '원본과 다른 곳만 찾아 달라고 부탁한다. 만든 AI와 다른 AI에게 맡기면 같은 실수를 덜 반복한다.' },
        { say: 'AI가 스스로 나눠 맡기기도 해요. **서브에이전트**예요.', note: 'Claude 데스크톱의 Code 탭에서는 Background tasks 칸에 서브에이전트가 보인다. 공식 문서를 보고 다시 그렸고 상태 문구는 예시다.' },
        { say: '셋이 일을 마쳐도 **마지막 결정은 내가** 해요.', note: '이 발표 자료도 같은 방식으로 만들었다. Claude가 조율하고, 서브에이전트들이 앱 화면 조사와 도트 그림을 나눠 맡았다. 방향을 정하고 받아들일지 결정한 것은 사람이다.' }
      ],
      actors: [
        K.who('tank', 330, 8), K.tag('조사', 330, { tone: 'ai' }), K.who('dealer', 530, 8), K.tag('쓰기', 530, { tone: 'ai' }), K.who('healer', 730, 8), K.tag('검토', 730, { tone: 'ai' }),
        K.pin(1, 505, 380, { on: [1, 1] }),
        K.item('sheet', 460, 260, 6, { on: [2, 2] }), K.item('sheet', 600, 260, 6, { on: [2, 2] }), K.pin(2, 750, 260, { on: [2, 2] }),
        K.who('strategist', 120, 8, { on: [3, 3] }), K.tag('파티장', 120, { tone: 'ai', on: [3, 3] }),
        K.line(230, 400, 640, 400, { on: [3, 3], tone: 'ai' }), K.pin(3, 390, 320, { on: [3, 3] }),
        K.who('player', 120, 8, { on: 4 }), K.tag('나', 120, { tone: 'me', on: 4 }), K.say('좋아요, 이걸로 갈게요!', 60, 440, 460, { on: 4, tone: 'me' }), K.pin(4, 490, 320, { on: 4 }),
        K.app({ bars: [{ app: '브라우저', path: '창 세 개', on: [1, 2] }, { app: 'Claude 데스크톱', path: 'Code 탭', on: 3 }], body: [
            { k: 'row', icon: '1', t: 'ChatGPT 창', sub: '강릉 맛집 다섯 곳 조사해 줘', on: [1, 2], pin: 1, swap: true },
            { k: 'row', icon: '2', t: 'Claude 창', sub: '이 조사로 안내문 써 줘', on: [1, 2], hot: 1, swap: true },
            { k: 'row', icon: '3', t: 'Gemini 창', sub: '원본과 다른 곳만 찾아 줘', on: [1, 2], hot: [1, 2], swap: true },
            { k: 'files', items: ['초안', '조사 원본'], on: [2, 2], pin: 2, swap: true },
            { k: 'me', t: '세 명에게 나눠 맡겨 줘', on: 3, swap: true },
            { k: 'h', t: 'Background tasks', on: 3, swap: true },
            { k: 'row', t: '맛집 조사', val: '완료', tone: 'ok', on: 3, pin: 3, swap: true },
            { k: 'row', t: '안내문 쓰기', val: '실행 중', on: [3, 3], hot: 3, swap: true },
            { k: 'row', t: '원본과 대조', val: '기다리는 중', on: [3, 3], hot: 3, swap: true },
            { k: 'row', t: '안내문 쓰기', val: '완료', tone: 'ok', on: 4, swap: true },
            { k: 'row', t: '원본과 대조', val: '완료', tone: 'ok', on: 4, swap: true },
            { k: 'note', t: '마지막에 받아들일지는 내가 정해요.', on: 4, pin: 4 }
          ] })
      ]
    },
    10: {
      id: 's10-real', chapter: 10, place: 10, equipped: 0, bag: 4, kind: 'play', title: '실제 앱에서는: 하네스',
      beats: [
        { say: '작업대에 올리는 재료는 **내 폴더**예요. 하나만 골라요.', note: '오른쪽은 공식 문서를 보고 다시 그린 Claude 데스크톱의 Code 탭이다. 파일을 하나씩 올릴 필요가 없다. 처음에는 연습용 폴더를 하나 만들어 고른다.' },
        { say: '폴더 안 **규칙 파일**을 일할 때마다 먼저 읽어요.', note: '도구에 따라 CLAUDE.md나 AGENTS.md라는 이름을 쓴다. 내용은 평범한 글이다.' },
        { say: '**권한 모드**가 안전 손잡이예요. Manual이면 먼저 물어요.', note: '파일을 고치거나 명령을 실행하기 전에 묻는다. Auto나 Bypass permissions는 처음에 켜지 않는다. 승인 창의 버튼 글자는 단순하게 그렸다.' },
        { say: '작업대 여럿을 **한꺼번에 지휘하는** 도구도 있어요.', note: 'Orca가 그 예다. 9단계 파티 사냥을 하네스 여러 개로 하는 셈이다. 지금은 이런 것이 있다는 정도면 된다. Orca 화면은 이해를 돕는 예시이고 문구는 실제와 다르다.' }
      ],
      actors: [
        K.who('player', 160, 9), K.tag('나', 160, { tone: 'me' }), K.box(320, 540, 480, 120, { cls: 'bench' }), K.chip('작업대', 490, 570, { on: [1, 3] }), K.chip('작업대 셋', 470, 570, { on: 4 }),
        K.item('folder', 330, 370, 7, { at: { 4: { o: 0 } } }), K.pin(1, 480, 350, { on: [1, 1] }),
        K.item('sheet', 480, 370, 7, { on: 2, at: { 4: { o: 0 } } }), K.pin(2, 630, 350, { on: [2, 2] }),
        K.item('lock', 640, 370, 7, { on: 3, at: { 4: { o: 0 } } }), K.pin(3, 770, 340, { on: [3, 3] }),
        K.who('bot', 420, 6, { on: 4, at: { 4: { y: 402 } } }), K.who('scribe', 570, 6, { on: 4, at: { 4: { y: 402 } } }), K.who('scout', 720, 6, { on: 4, at: { 4: { y: 402 } } }), K.pin(4, 770, 340, { on: 4 }),
        K.app({ bars: [{ app: 'Claude 데스크톱', path: 'Code 탭', on: [1, 3] }, { app: 'Orca', path: '작업대 모아 보기', on: 4 }], body: [
            { k: 'row', icon: '≡', t: 'CLAUDE.md', sub: '안내문은 네 줄. 돈 이야기는 꼭 물어보기.', on: [2, 3], pin: 2, swap: true },
            { k: 'row', t: '안내문.docx를 고칠까요?', sub: '2번째 줄을 새 날짜로 바꿔요', on: [3, 3], hot: 3, swap: true },
            { k: 'btns', items: ['허용', '거절'], on: [3, 3], hot: 3, swap: true },
            { k: 'row', t: 'Claude Code', val: '안내문 쓰는 중', on: 4, pin: 4, swap: true },
            { k: 'row', t: 'Codex', val: '예산표 검토 중', on: 4, hot: 4, swap: true },
            { k: 'row', t: 'Antigravity', val: '날씨 조사 중', on: 4, hot: 4, swap: true },
            { k: 'input', t: '안내문 날짜를 4월 10일로 고쳐 줘', chips: [{ t: '강릉여행 폴더', pin: 1 }, 'Local', { t: 'Manual ▾', pin: 3 }], on: [1, 3], swap: true }
          ] })
      ]
    }
  };

  function real(n) { return SLIDES[n]; }
  root.QuestReal = real;
  if (node) module.exports = real;
})(typeof window !== 'undefined' ? window : globalThis);
