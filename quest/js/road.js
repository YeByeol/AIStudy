/* Workshop slides.
   road:   five stations on a path. Left card = what the AI's gear does, right card = what I decide, middle = the work so far.
           data: { preview: a key of PREVIEW, stops: [{ name, icon, gear, kind, does, me }] }, one stop per beat.
   motion: one kind of movement per beat, playing on a sample page. data: { words: [{ demo, name, ask, where }] } */
(function (root) {
  'use strict';
  var R = root.QuestRender;
  if (!R) return;
  var esc = R.esc;

  // ---- sample product page: a cup that holds a wave ----
  function cup() {
    return '<svg class="cup" viewBox="0 0 200 240" aria-hidden="true"><defs><clipPath id="cupIn"><path d="M34 30h132l-14 190q-1 10-12 10H60q-11 0-12-10z"/></clipPath></defs>' +
      '<path d="M160 74q44 2 40 48-4 46-52 44" fill="none" stroke="#FF8A5C" stroke-width="16"/>' +
      '<path d="M34 30h132l-14 190q-1 10-12 10H60q-11 0-12-10z" fill="#FFF7EE"/>' +
      '<g clip-path="url(#cupIn)"><path class="sea sea1" d="M-200 110q25-22 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V260H-200z" fill="#5CC3D6"/>' +
      '<path class="sea sea2" d="M-200 140q25-20 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V260H-200z" fill="#14798F"/></g>' +
      '<path d="M26 22h148v16H26z" fill="#FF8A5C"/></svg>';
  }
  function waves() {
    function w(c, y, col) { return '<path class="' + c + '" d="M-400 ' + y + 'q50-34 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V200H-400z" fill="' + col + '"/>'; }
    return '<svg class="waves" viewBox="0 0 840 160" preserveAspectRatio="none" aria-hidden="true">' + w('sea sea1', 70, '#1D8CA3') + w('sea sea2', 104, '#5CC3D6') + '</svg>';
  }
  function hero(live) {
    return '<div class="hero' + (live ? ' live' : '') + '">' + waves() + '<h4><span><b>파도를</b></span><span><b>담은 컵</b></span></h4><p>아침 바다를 책상 위로</p>' + cup() + '</div>';
  }
  function layer(n, body, cls) { return '<div class="layer ' + (cls || '') + '" data-only="' + n + '">' + body + '</div>'; }

  var PREVIEW = {
    page: function () {
      return layer(0, '<div class="wire"><i class="a">큰 제목</i><i class="b">제품 사진</i><i class="c">좋은 점 셋</i><i class="d">주문 버튼</i></div>') +
        layer(1, hero(false)) +
        layer(2, '<div class="scroll">' + hero(true) + '<div class="feats"><b>가벼워요</b><b>오래 따뜻해요</b><b>안 새요</b></div><div class="buy"><b>주문하기</b></div></div>') +
        layer(3, '<div class="fit pc">' + hero(false) + '</div><div class="fit mob">' + hero(false) + '</div><p class="ok o1">컴퓨터</p><p class="ok o2">휴대폰</p>', 'check') +
        layer(4, '<div class="bar"><span></span><b>파도컵 소개 페이지 (예시 주소)</b></div><div class="under">' + hero(true) + '</div>');
    },
    video: function () {
      function scene(k, live) {
        return '<div class="sc sc-' + k + (live ? ' live' : '') + '"><i class="sun"></i><i class="sea-b"></i><i class="sea-f"></i><i class="sand"></i>' +
          (k === 'food' ? '<i class="table"></i>' : '') + '<span class="folk">' + (k === 'sea' ? '' : R.sprite('friend', 4) + R.sprite('player', 4)) + '</span></div>';
      }
      function board(drawn) {
        return '<ol class="board' + (drawn ? ' drawn' : '') + '">' + [['sea', '바다가 열린다'], ['go', '친구가 모인다'], ['food', '함께 먹는다']].map(function (b, i) {
          return '<li>' + (drawn ? scene(b[0]) : '<em>' + (i + 1) + '</em>') + '<b>' + b[1] + '</b></li>';
        }).join('') + '</ol>' + (drawn ? '<div class="voice">' + new Array(43).join('<i></i>') + '</div>' : '');
      }
      function film(caption, live) { return '<div class="reel">' + scene('go', live) + '<h4>강릉, 봄 바다</h4><p>' + caption + '</p><u><s></s></u></div>'; }
      return layer(0, board(false)) + layer(1, board(true)) + layer(2, film('4월 11일에 떠나요', true)) +
        layer(3, film('<del>4월 11일</del> <ins>4월 10일</ins>에 떠나요', false), 'fix') +
        layer(4, '<div class="wide">' + film('4월 10일에 떠나요', true) + '</div><div class="tall">' + film('4월 10일', true) + '</div>', 'out');
    },
    // Trip briefing: three slides and one sum that has to match.
    doc: function () {
      function page(kind, live) {
        var body = { cover: '<b>강릉 1박 2일</b><p>4월 10일 토요일</p>' + R.sprite('flag', 5), plan: '<b>하루 일정</b><ul><li>오전 바다 산책</li><li>점심 시장 구경</li><li>저녁 숙소 모임</li></ul>', cost: '<b>회비</b><div class="bars"><i style="--h:.92"><em>숙소 40만</em></i><i style="--h:.55"><em>식비 24만</em></i></div>' }[kind];
        return '<section class="pg pg-' + kind + (live ? ' live' : '') + '">' + body + '</section>';
      }
      return layer(0, '<ol class="outline"><li><em>1</em>언제 어디로</li><li><em>2</em>무엇을 하나</li><li><em>3</em>얼마가 드나</li></ol>') +
        layer(1, '<div class="mats"><p>' + R.sprite('sheet', 6) + '일정 메모</p><p>' + R.sprite('coin', 6) + '비용 표</p><p>' + R.sprite('book-navy', 6) + '지난 안내문</p></div>') +
        layer(2, '<div class="deck3">' + page('cover', true) + page('plan', true) + page('cost', true) + '</div>') +
        layer(3, '<div class="sum"><b>회비 합계</b><p>숙소 40만 + 식비 24만</p><p class="big"><del>54만</del> <ins>64만</ins></p></div>') +
        layer(4, '<div class="outs"><div class="o-wide">' + page('cover') + '</div><div class="o-tall"><b>강릉 1박 2일</b><i></i><i></i><i></i><i></i><i></i></div><p class="t1">발표용</p><p class="t2">나눠 줄 문서</p></div>');
    },
    // Picnic poster.
    image: function () {
      function poster(tone, title) { return '<div class="poster ' + tone + '"><i class="sun"></i><i class="hill"></i><i class="wave"></i><b>' + (title || '강릉 봄 소풍') + '</b><p>4월 10일 토요일</p></div>'; }
      return layer(0, '<div class="sketch"><i class="s1">제목 자리</i><i class="s2">바다 그림</i><i class="s3">날짜</i></div>') +
        layer(1, '<div class="moods"><p class="m1"><i></i><i></i><i></i>맑은 아침</p><p class="m2"><i></i><i></i><i></i>노을</p><p class="m3"><i></i><i></i><i></i>색종이</p></div>') +
        layer(2, '<div class="trio">' + poster('p-day') + poster('p-dusk') + poster('p-paper') + '</div>', 'grow') +
        layer(3, '<div class="solo">' + poster('p-day', '<del>강능</del><ins>강릉</ins> 봄 소풍') + '<ul><li>글자</li><li>손과 얼굴</li><li>날짜</li></ul></div>') +
        layer(4, '<div class="sizes"><div class="z1">' + poster('p-day') + '</div><div class="z2">' + poster('p-day') + '</div><div class="z3">' + poster('p-day') + '</div><p class="k1">벽 포스터</p><p class="k2">단톡방</p><p class="k3">휴대폰</p></div>');
    },
    // Tiny runner: jump the wave, pick the coin.
    game: function () {
      function run(live, note) { return '<div class="run' + (live ? ' live' : '') + '"><i class="far"></i><i class="gnd"></i><span class="coin1">' + R.sprite('coin', 4) + '</span><span class="surf"></span><span class="hero1">' + R.sprite('player', 6) + '</span><b class="pts">점수 <em>3</em></b>' + (note || '') + '</div>'; }
      return layer(0, '<ol class="outline"><li><em>1</em>누르면 뛴다</li><li><em>2</em>동전을 모은다</li><li><em>3</em>파도에 닿으면 끝</li></ol>') +
        layer(1, '<div class="mats"><p>' + R.sprite('player', 6) + '주인공</p><p>' + R.sprite('coin', 6) + '동전</p><p><span class="surf still"></span>파도</p></div>') +
        layer(2, run(true)) + layer(3, run(false, '<p class="bug">두 번 누르면 하늘로 날아가요</p>'), 'halt') +
        layer(4, '<div class="wide">' + run(true) + '</div><div class="tall">' + run(true) + '</div>', 'out');
    },
    // Picnic sign-up: a phone form on the left, the kept list on the right.
    app: function () {
      function phone(body) { return '<div class="ph"><b>소풍 신청</b>' + body + '</div>'; }
      var form = '<p>이름</p><i>김하늘</i><p>인원</p><i>2명</i><u>신청하기</u>';
      function rows(mask, live) { return '<table class="kept' + (live ? ' live' : '') + '"><tr><th>이름</th><th>인원</th><th>연락처</th></tr>' + [['김하늘', '2명', '010-0000-0001'], ['이바다', '1명', '010-0000-0002'], ['박노을', '3명', '010-0000-0003']].map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + (mask ? '<span class="mask">가려짐</span>' : r[2]) + '</td></tr>'; }).join('') + '</table>'; }
      return layer(0, '<div class="flow"><i>신청 화면</i><s></s><i>저장</i><s></s><i>확인 문자</i></div>') +
        layer(1, '<div class="cols3"><h4>기억할 것</h4><p><b>이름</b>꼭 필요</p><p><b>인원</b>꼭 필요</p><p><b>연락처</b>주최자만 보기</p><p class="no"><b>주소</b>받지 않기</p></div>') +
        layer(2, phone(form) + rows(false, true), 'app2') + layer(3, '<p class="who">다른 친구가 볼 때</p>' + rows(true) + '<p class="okline">' + R.sprite('lock', 3) + '연락처는 주최자만 보여요</p>', 'app3') +
        layer(4, phone('<div class="done">' + R.sprite('flag', 5) + '<b>신청 완료</b></div>') + '<div class="count"><p>모인 친구</p><b>8명</b></div>', 'app4');
    },
    // An AI driving the browser: look, compare, stop before paying.
    browse: function () {
      function stay(n, name, price, pick) { return '<li class="st' + n + (pick ? ' pick' : '') + '"><i></i><b>' + name + '</b><p>' + price + '</p></li>'; }
      var MOUSE = '<svg class="mouse" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2l7 18 3-7 7-3z" fill="#62BDEB" stroke="#17242F" stroke-width="2"/></svg>';
      function web(title, body, cls) { return '<div class="bar"><span></span><b>' + title + '</b></div><div class="under web ' + (cls || '') + '">' + body + '</div>'; }
      var list = '<ul class="stays">' + stay(1, '솔숲 숙소', '52만') + stay(2, '파도 숙소', '40만') + stay(3, '언덕 숙소', '45만') + '</ul>';
      return layer(0, web('새 탭', '<p class="askfor">여덟 명, 40만 원 아래로<br>바다 가까운 숙소 찾아 줘</p>')) +
        layer(1, web('숙소 찾기', list + MOUSE, 'live')) +
        layer(2, web('비교한 결과', '<ul class="stays">' + stay(1, '솔숲 숙소', '예산 넘음') + stay(2, '파도 숙소', '40만, 바다 앞', true) + stay(3, '언덕 숙소', '예산 넘음') + '</ul>')) +
        layer(3, web('결제', '<div class="pay"><b>파도 숙소 40만 원</b><u>결제하기</u></div><p class="halt1">' + R.sprite('lock', 4) + '여기서 멈췄어요. 직접 확인해 주세요</p>')) +
        layer(4, web('예약 확인', '<div class="pay ok1"><b>파도 숙소</b><p>4월 10일 토요일, 여덟 명</p><p>내가 확인하고 예약함</p></div>'));
    }
  };

  R.addKind('road', function (s) {
    var S = s.data.stops;
    return '<div class="world road"><div class="floor"></div><p class="scene-title">' + esc(s.title) + '</p>' +
      '<div class="pv pv-' + s.data.preview + '">' + PREVIEW[s.data.preview]() + '</div>' +
      S.map(function (p, i) {
        var mine = p.kind === '내가 확인';   // a check I do with my own eyes is not the AI's gear
        return '<div class="gearcard' + (mine ? ' mine' : '') + '" data-only="' + i + '"><h3>' + (mine ? '확인하는 법' : 'AI의 장비') + '</h3>' + R.sprite(p.icon, 6) + '<b>' + esc(p.gear) + '</b><i>' + esc(p.kind) + '</i><p>' + esc(p.does) + '</p></div>' +
          '<div class="mecard" data-only="' + i + '"><h3>내가 정할 것</h3>' + R.sprite('player', 6) + '<p>' + R.rich(p.me) + '</p></div>';
      }).join('') +
      '<ol class="stops">' + S.map(function (p, i) { return '<li><span>' + (i + 1) + '</span>' + esc(p.name) + '</li>'; }).join('') + '</ol>' +
      '<div class="walker" aria-hidden="true">' + R.sprite('scribe', 6) + '</div></div>' + R.dialog(s);
  }, function (el, s, beat) {
    el.querySelector('.walker').style.transform = 'translateX(' + beat * 400 + 'px)';
    [].forEach.call(el.querySelectorAll('.stops li'), function (n, i) { n.toggleAttribute('data-on', i <= beat); n.toggleAttribute('data-now', i === beat); });
  });

  var DEMO = {
    rise: function () { return hero(true); },
    depth: function () { return '<div class="depth"><i class="d1"></i><i class="d2"></i>' + waves() + cup() + '</div>'; },
    pin: function () { return '<div class="pinned">' + cup() + '<b>가벼워요</b><b>따뜻해요</b><b>안 새요</b></div>'; },
    react: function () { return '<div class="react">' + cup() + '<b>주문하기</b><svg class="mouse" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2l7 18 3-7 7-3z" fill="#fff" stroke="#17242F" stroke-width="2"/></svg></div>'; },
    calm: function () { return '<div class="calm"><div class="too"><em>너무 많아요</em>' + cup() + '<b>특가!</b><b>지금!</b><b>클릭!</b></div><div class="fine"><em>한 곳만</em>' + cup() + '<b>주문하기</b></div></div>'; }
  };
  R.addKind('motion', function (s) {
    return '<div class="world motion"><p class="scene-title">' + esc(s.title) + '</p>' + s.data.words.map(function (w, i) {
      return '<div class="demo" data-only="' + i + '"><span class="dots3"></span>' + DEMO[w.demo]() + '<span class="track"' + (w.scroll ? '' : ' hidden') + '><i></i></span></div>' +
        '<div class="word" data-only="' + i + '"><h3>' + esc(w.name) + '</h3><p class="ask"><b>이렇게 말해요</b>' + esc(w.ask) + '</p><p class="where"><b>어울리는 곳</b>' + esc(w.where) + '</p></div>';
    }).join('') + '</div>' + R.dialog(s);
  });
})(typeof window !== 'undefined' ? window : globalThis);
