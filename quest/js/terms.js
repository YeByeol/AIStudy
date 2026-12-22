/* The word book: every trade word with its meaning, a sentence to copy and, for many, a moving picture. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var rich = (root.QuestRender || (node && require('./render.js'))).rich;

  // What people call these before they know the name. Only the search uses it.
  var ALSO = {
    '구도': '배치 자리', '여백': '간격 빈칸', '대비': '글자가 안 보여', '색감': '분위기 톤', '해상도': '화질 흐릿 깨져', '투명 배경': '누끼 배경 지우기', '비율': '가로 세로 크기', '글꼴': '폰트 서체', '시안': '초안 후보',
    '롱 샷': '전체 풍경 멀리', '풀 샷': '전신 온몸', '미디엄 샷': '허리', '바스트 샷': '상반신 가슴', '클로즈업': '가까이 얼굴', '익스트림 클로즈업': '눈 아주 가까이', '로우 앵글': '올려다', '하이 앵글': '내려다', '버즈 아이 뷰': '드론 항공 하늘에서', '더치 앵글': '기울여 삐딱', '오버 더 숄더': '어깨 너머 대화',
    '팬': '좌우 옆으로 둘러보기', '틸트': '위아래', '줌 인': '확대 당기기 가까이', '줌 아웃': '축소 멀어지기 멀리', '달리 인': '다가가기 가까이', '트래킹': '따라가기 팔로우', '크레인 샷': '올라가기 드론', '아크 샷': '빙글 한 바퀴', '핸드헬드': '흔들림 손으로', '휩 팬': '휙 빠르게 전환', '달리 줌': '어지러운 현기증',
    '점프 컷': '뚝뚝 전환', '매치 컷': '비슷한 모양 전환', '디졸브': '겹치기 겹쳐 전환', '페이드': '어둡게 까맣게 전환', '몽타주': '모음 요약', 'B롤': '보조 화면 자료 화면', '아웃포커스': '배경 흐리게 흐림', '랙 포커스': '초점 옮기기', '골든 아워': '노을 해 질 녘', '컬러 그레이딩': '색 보정 색감', '삼분할': '격자 구도', '헤드룸': '머리 위 구도', '리드룸': '앞 공간 구도',
    '키네틱 타이포그래피': '움직이는 글자 가사 영상', '로고 애니메이션': '로고 움직', '익스플레이너 영상': '설명 영상 소개', '이징': '부드럽게 속도 느리게', '오버슈트': '튀는 통통 탄력', '스태거': '차례로 순서대로 하나씩', '모핑': '변신 변하기', '마스크 리빌': '열리며 드러나기', '패럴랙스': '깊이 입체 스크롤', '루프': '반복 되풀이', '타이프라이터': '타이핑 타자 한 글자씩', '모션 블러': '잔상', '배경 음악': '노래 브금', '더빙': '내레이션 목소리 성우',
    '탭바': '아래 메뉴 하단 메뉴', '탑 앱바': '위 메뉴 상단 제목', '드로어': '옆 메뉴 햄버거 서랍', '바텀 시트': '올라오는 창', '모달': '팝업 확인 창', '토스트': '알림 저장됐어요', '툴팁': '말풍선 도움말', '드롭다운': '펼치기 고르기', '캐러셀': '넘기기 슬라이드', '아코디언': '접기 펼치기', '칩': '태그 필터', '배지': '빨간 점 알림 숫자', '플로팅 버튼': '떠 있는 더하기', '스켈레톤': '로딩 기다림', '스피너': '로딩 뱅글', '비활성': '회색 못 누르는', '에러 상태': '오류 화면', '스와이프': '밀기 넘기기', '롱 프레스': '길게 누르기 꾹', '당겨서 새로 고침': '새로고침', '호버': '마우스 올리기', '리플': '물결', '마이크로 인터랙션': '반응 효과', '와이어프레임': '뼈대 밑그림', '프로토타입': '시험판', '온보딩': '첫 화면 안내',
    '프론트엔드': '앞 화면', '디버깅': '버그 고치기 오류', '리팩토링': '코드 정리하기', '핫픽스': '급한 수정 버그', '커밋': '저장 기록', '브랜치': '복사본 갈래', '병합': '합치기 머지', '배포': '출시 올리기 업데이트', '롤백': '되돌리기 취소', '인증': '로그인 비밀번호', '권한': '관리자', '캐시': '속도 빠르게 새로고침 옛날 화면 저장', '마이그레이션': '옮기기 이사', '백업': '복사 복구',
    '두괄식': '결론 먼저 결론부터 앞에', '개조식': '짧게 끊어 항목 글머리', '피라미드 구조': '근거 이유 정리', 'MECE': '빠짐없이 겹치지 않게 분류', '원페이저': '한 장 요약', '액션 타이틀': '제목 문장 헤드라인', '피벗 테이블': '합계 모아 집계 엑셀', '조건부 서식': '색칠 빨갛게 표시 엑셀', '간트 차트': '일정표 계획 막대', '워터폴 차트': '늘고 줄어든 금액 돈', '퍼널': '깔때기 줄어드는 단계 신청', '히트맵': '진한 색 많은 곳 요일',
    '기획서': '계획 아이디어', '제안서': '설득 견적', '제안 요청서': '업체 구하기 입찰', '회의록': '회의 정리 할 일', '백서': '보고서 깊은 설명', '마스터 슬라이드': '피피티 양식 템플릿 통일', '스토리라인': '발표 순서 흐름', '키 비주얼': '대표 그림', '인포그래픽': '그림으로 설명 정보',
    '참고 이미지': '비슷하게 예시 레퍼런스', '타이포그래피': '글자 디자인 폰트', '세리프': '명조 삐침 폰트', '산세리프': '고딕 깔끔한 폰트', '자간': '글자 사이 간격', '행간': '줄 간격 사이', '위계': '크기 차례 제목 크게 중요', '그리드': '줄 맞추기 정렬 격자', '시선 흐름': '눈이 가는 순서', '대칭': '좌우 똑같이', '플랫': '납작 단순', '미니멀': '깔끔 단순 심플', '레트로': '옛날 복고 빈티지', '아이소메트릭': '입체 비스듬히 미니어처', '듀오톤': '두 가지 색', '글래스모피즘': '유리 투명 반투명', '누끼': '배경 지우기 없애기 오려내기', '인페인팅': '일부만 고치기 지우기 없애기', '업스케일': '화질 크게 키우기 흐릿', '벡터': '안 깨지는 로고 확대', '목업': '합성 붙여 본 모습 시안', '재단선': '인쇄 자르는 여백', 'CMYK': '인쇄 색 출력',
    '히어로': '맨 위 첫 화면 큰 사진', 'CTA 버튼': '신청 구매 누르는 단추', '벤토 그리드': '도시락 칸 네모 배치', '후기 영역': '리뷰 추천 고객 말', '푸터': '맨 아래 연락처', '내비게이션 바': '메뉴 상단', '랜딩 페이지': '소개 페이지 홍보', '스크롤 리빌': '내리면 나타나는 등장', '스티키': '고정 따라오는 메뉴', '마키': '흐르는 글자 전광판', '스크롤 스냅': '한 장씩 딱 멈춤', '페이지 전환': '넘어가는 화면 이동', '반응형': '폰 휴대폰 모바일 화면 크기', '도메인': '주소 이름', '호스팅': '인터넷에 올리기 집', '파비콘': '탭 작은 그림 아이콘', '검색 최적화': '구글 네이버 SEO 검색에 나오게', '공유 미리보기': '카톡 링크 썸네일',
    '플랫포머': '점프 발판 뛰어넘기', '로그라이크': '매번 달라지는 죽으면 처음부터', '타워 디펜스': '막기 지키기 포탑', '횡스크롤': '옆으로 가는', '탑다운': '위에서 내려다보는', '쿼터뷰': '비스듬히 입체', '코어 루프': '반복 계속 하게 재미', '난이도 곡선': '점점 어렵게', '체크포인트': '저장 지점 다시 시작 세이브', '레벨 디자인': '맵 스테이지 만들기', '밸런싱': '너무 세 약해 조절', '히트박스': '맞는 범위 충돌 판정', '히트스톱': '타격감 멈칫', '화면 흔들림': '타격감 쾅 충격', '쿨타임': '기다리는 시간 재사용', '코요테 타임': '늦게 눌러도 점프 봐주기', '파티클': '튀는 조각 먼지 불꽃 효과', '스프라이트': '캐릭터 그림 도트', '타일맵': '바닥 지도 조각', '로우 폴리': '각진 입체 3D', '리깅': '뼈대 움직이게 3D', 'HUD': '점수 체력 표시', '스폰': '나타나는 등장 적',
    '쿠키': '기억 허용 동의', '세션': '로그인 풀림 시간', '시크릿 창': '기록 안 남게 몰래', '프로필': '계정 나누기 따로', '확장 프로그램': '추가 기능 번역 플러그인', '스크래핑': '긁어오기 모으기 수집', '크롤링': '돌아다니며 모으기 수집', '트리거': '시작 조건 자동 언제', '웹훅': '알림 보내기 연결 자동', '헤드리스': '화면 없이 뒤에서', '캡차': '로봇이 아닙니다 그림 고르기', '2단계 인증': '문자 번호 확인 로그인', '피싱': '가짜 사기 속이는', '프롬프트 인젝션': '숨은 명령 속이는 해킹'
  };

  function bare(s) { return s.replace(/\*\*/g, ''); }
  function attr(s) { return rich(s).replace(/"/g, '&quot;'); }
  // What the search looks at. Spaces are dropped so "바텀시트" finds "바텀 시트".
  function key(t) { return [t.term, t.en, bare(t.plain), t.feel || '', bare(t.ask), ALSO[t.term] || ''].join(' ').toLowerCase().replace(/\s+/g, ''); }

  function rowHtml(t, f, i) {
    var id = f.id + '-' + i;
    return '<li class="t-row" data-id="' + id + '" data-key="' + attr(key(t)) + '"><div class="t-name"><h4>' + rich(t.term) + '</h4>' + (t.en === t.term ? '' : '<p lang="en">' + rich(t.en) + '</p>') +
      (t.demo ? '<button type="button" class="t-see" aria-expanded="false" aria-controls="d-' + id + '" data-demo="' + t.demo + '" aria-label="' + attr(t.term) + ' 그림 보기">그림 보기</button>' : '') + '</div>' +
      '<div class="t-mean"><p>' + rich(t.plain) + '</p>' + (t.feel ? '<p class="t-feel">“' + rich(t.feel) + '” 싶을 때</p>' : '') + '</div>' +
      '<div class="t-ask"><p>' + rich(t.ask) + '</p><button type="button" aria-label="' + attr(t.term) + ' 문장 복사" data-copy="' + attr(bare(t.ask)) + '">복사</button></div>' +
      (t.demo ? '<div class="t-pic" id="d-' + id + '" hidden></div>' : '') + '</li>';
  }
  function render(fields) {
    return fields.map(function (f) {
      var n = 0;
      return '<section class="t-field" data-field="' + f.id + '"><h2>' + rich(f.name) + ' <small>' + rich(f.plain) + '</small></h2>' + f.groups.map(function (g) {
        return '<section class="t-group"><h3>' + rich(g.name) + '</h3><ul>' + g.terms.map(function (t) { return rowHtml(t, f, n++); }).join('') + '</ul></section>';
      }).join('') + '</section>';
    }).join('');
  }

  var api = { render: render, key: key, also: ALSO };
  root.QuestTerms = api;
  if (node) module.exports = api;

  var doc = root.document;
  if (!doc || !doc.getElementById || !doc.getElementById('t-list')) return;
  function $(id) { return doc.getElementById(id); }
  function all(sel, el) { return [].slice.call((el || doc).querySelectorAll(sel)); }
  var FIELDS = root.QuestFieldTerms, now = 'all', open = null;

  // Same order as the workshops in part 3.
  var ORDER = ['doc', 'image', 'camera', 'motion', 'web', 'game', 'ui', 'dev', 'browser'];
  var shown = FIELDS.slice().sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });

  $('t-list').innerHTML = render(shown);
  $('t-fields').innerHTML = [{ id: 'all', name: '전체' }].concat(shown).map(function (f) { return '<button type="button" data-field="' + f.id + '" aria-pressed="false">' + rich(f.name) + '</button>'; }).join('');

  function filter() {
    var words = $('t-search').value.toLowerCase().split(/\s+/).filter(Boolean), seen = 0;
    all('#t-fields button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.field === now)); });
    all('.t-field').forEach(function (f) {
      var inField = now === 'all' || f.dataset.field === now;
      all('.t-group', f).forEach(function (g) {
        var n = 0;
        all('.t-row', g).forEach(function (r) { var ok = inField && words.every(function (w) { return r.dataset.key.indexOf(w) >= 0; }); r.hidden = !ok; if (ok) n++; });
        g.hidden = !n; seen += n;
      });
      f.hidden = !all('.t-group', f).some(function (g) { return !g.hidden; });
    });
    $('t-count').textContent = '용어 ' + seen + '개';
    $('t-none').hidden = seen > 0;
    if (open && open.closest('.t-row').hidden) see(open);
  }
  function pick(id) { now = id; filter(); try { root.history.replaceState(null, '', id === 'all' ? root.location.pathname : '#' + id); } catch (e) { /* a local file cannot change its address in some browsers */ } }

  // One picture at a time. Closing one higher up must not move the button that was pressed.
  function see(b) {
    var was = open, box, y = b.getBoundingClientRect().top;
    if (open) { box = $(open.getAttribute('aria-controls')); box.hidden = true; box.innerHTML = ''; open.setAttribute('aria-expanded', 'false'); open.textContent = '그림 보기'; open = null; }
    if (was === b) return;
    box = $(b.getAttribute('aria-controls'));
    box.hidden = false;
    box.innerHTML = '<div></div><button type="button" class="t-again">다시 보기</button>';
    root.QuestDemos.mount(box.firstChild, b.dataset.demo, 250);
    b.setAttribute('aria-expanded', 'true');
    b.textContent = '그림 닫기';
    open = b;
    root.scrollBy(0, b.getBoundingClientRect().top - y);
  }

  // Clipboard needs https or a local page; the text box way covers the rest.
  function copy(text) {
    if (root.navigator.clipboard && root.isSecureContext) return root.navigator.clipboard.writeText(text).catch(function () { return oldCopy(text); });
    return oldCopy(text);
  }
  function oldCopy(text) {
    var back = doc.activeElement, box = doc.createElement('textarea'), ok = false;
    box.value = text;
    box.style.cssText = 'position:fixed;top:0;opacity:0';
    doc.body.appendChild(box);
    box.select();
    try { ok = doc.execCommand('copy'); } catch (e) { /* reported below */ }
    box.remove();
    if (back && back.focus) back.focus({ preventScroll: true });
    return ok ? Promise.resolve() : Promise.reject(new Error('copy'));
  }
  function onCopy(b) {
    function show(short, long) {
      b.textContent = short;
      $('t-status').textContent = long;
      clearTimeout(b.timer);
      b.timer = setTimeout(function () { b.textContent = '복사'; $('t-status').textContent = ''; }, 2000);
    }
    copy(b.dataset.copy).then(function () { show('복사됨', '문장을 복사했어요.'); }, function () {
      root.getSelection().selectAllChildren(b.previousElementSibling);
      show('직접 복사', '자동으로 복사하지 못했어요. 문장을 선택해 두었으니 직접 복사해 주세요.');
    });
  }

  $('t-list').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.copy) onCopy(b);
    else if (b.dataset.demo) see(b);
    else if (open) root.QuestDemos.mount(b.previousElementSibling, open.dataset.demo, 0);
  });
  $('t-fields').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pick(b.dataset.field); });
  $('t-search').addEventListener('input', filter);
  $('t-tools').addEventListener('submit', function (e) { e.preventDefault(); });
  $('t-reset').addEventListener('click', function () { $('t-search').value = ''; pick('all'); $('t-search').focus(); });
  $('t-print').addEventListener('click', function () { root.print(); });
  function fromHash() { var id = root.location.hash.slice(1); now = FIELDS.field(id) ? id : 'all'; filter(); }
  root.addEventListener('hashchange', fromHash);
  fromHash();
  // Shows straight away that the words move.
  var first = all('.t-see').filter(function (b) { return b.offsetParent; })[0];
  if (first && root.innerWidth > 900) see(first);
})(typeof window !== 'undefined' ? window : globalThis);
