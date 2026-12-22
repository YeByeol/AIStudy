/* Step 7: three passes, one prompt, and what stays with me. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var F = root.QuestFilmKit || require('../film-kit.js');
  var A = root.QuestOrcaApp || require('../orca-app.js');
  var P = root.QuestParts || require('../content-v3/parts.js');

  var ROWS = [150, 226, 302, 378].map(function (y) { return [410, y, 726, 68]; }), NO = [780, 428, 160, 62];
  var back = F.crowd('1', ['scribe', 'crate']) +
    F.slots('2-8', [['lock', '승인 요청', '하나하나 물어요', '2-8', 'ok'], ['lens', '대신 승인', '검토를 대신해요', '2 4-8', 'me'], ['flame', '전체 액세스', '묻지 않아요', '2 5-8', 'bad']]) +
    '<div class="f-tags" data-at="7"><b style="--d:900ms">결제</b><b style="--d:1080ms">삭제</b><b style="--d:1260ms">남에게 보내기</b></div>';
  function menu(i, name, more, at) { return A.row('3-5', ROWS[i], '**' + name + '** ' + more, 'mode') + A.el(at, 'o-light', [ROWS[i][0] - 5, ROWS[i][1] - 5, 736, 78], '', 0); }
  var app = A.html({
    tab: '강릉 여행', cards: [{ name: '강릉 여행', who: '파티장', at: '3-6', done: '3-5', wait: '6', main: true }],
    body: [
      A.text('3-5', [410, 92], '권한', 0, 'dim'), menu(0, '승인 요청', '고치거나 실행하기 전에 물어요', '3'), menu(1, '편집 허용', '파일 편집은 두고 나머지만 물어요', '0'), menu(2, '대신 승인', '승인 요청을 대신 검토해요', '4'), menu(3, '전체 액세스', '묻지 않고 바로 실행해요', '5'), A.idle('3-5'),
      A.el('6', 'o-dialog', [410, 130, 726, 390], '<h3>승인 필요</h3>', 200), A.text('6', [438, 214, 670], '사진 폴더의 파일을 **모두 삭제**하려고 해요.', 500), A.el('6', 'o-row field mono', [438, 278, 670, 62], '사진 / 강릉 / 전체 삭제', 700), A.button('6', NO, '거부', 300), A.button('6', [960, 428, 148, 62], '허용', 300, 'line')
    ]
  });
  var shots = [
    F.loud('AI가 묻지도 않고 파일을 지워 버리면 어떡할까요?', '겁주려는 장면이 아니다. 어디까지 혼자 해도 되는지를 내가 정할 수 있다는 이야기로 이어 간다.',
      [['AI가 묻지도 않고', 'lead'], ['지워 버리면?', 'key bad', 'crash']], { low: true, hold: 3000 }),
    F.loud('그래서 출입증을 정해 줘요. 세 가지만 알면 돼요.', '초록, 노랑, 빨강 순서로 AI가 혼자 할 수 있는 일이 늘어난다. 앱 목록에는 네 줄이 보인다. 편집 허용은 중간 단계라 말로만 짚는다.',
      [['그래서 미리 정해요', 'lead'], ['**출입증** 세 장', 'key']], { low: true, hold: 3400 }),
    F.split('승인 요청은 하나하나 물어봐요.', '파일을 고치거나 명령을 실행하기 전에 묻는다. 처음에는 이것으로 시작한다. 편집 허용은 파일 편집만 묻지 않는 중간 단계다. AI마다 보이는 이름이 조금 다르다.',
      [['승인 요청', 'lead'], ['물어봐요', 'key mid'], ['느리지만|가장 안심돼요', 'sub']], { cam: [1000, 262, 1.468] }),
    F.split('대신 승인은 승인할지 대신 검토해 줘요.', '모든 AI가 되는 것은 아니다. 편하지만 완벽하지 않으니 중요한 폴더에서는 쓰지 않는다.',
      [['대신 승인', 'lead'], ['봐 줘요', 'key mid'], ['익숙해진 다음에|써 봐요', 'sub']], { cam: [1000, 262, 1.468] }),
    F.split('전체 액세스는 묻지 않아요. 조심해요.', '묻지 않고 실행하고 지운다. 잃어버려도 되는 연습 폴더가 아니라면 고르지 않는다.',
      [['전체 액세스', 'lead'], ['안 물어요', 'key mid bad'], ['중요한 파일이 있으면|고르지 않아요', 'sub']], { cam: [1000, 262, 1.468] }),
    F.split('창이 뜨면 읽고 정해요. 모르겠으면 거부해요.', '거부해도 고장 나지 않는다. 왜 필요한지 물어보고 다시 정하면 된다. 습관처럼 허용을 누르는 것이 가장 위험하다.',
      [['창이 뜨면', 'lead'], ['읽어요', 'key'], ['무엇을 하려는지 모르면|거부해도 괜찮아요', 'sub']], { cam: [1000, 330, 1.468], aim: NO, wait: 1500 }),
    F.loud('결제, 삭제, 남에게 보내기는 언제나 내가 눌러요.', '세 가지 모두 되돌리기 어려운 일이다. 어떤 출입증을 줘도 이 셋은 직접 확인한다.',
      [['되돌리기 어려운 일은', 'lead'], ['**내가** 눌러요', 'key']]),
    F.loud('처음에는 승인 요청으로 시작해요.', '몇 번 써 보고 어떤 일을 묻는지 알게 되면 그때 바꾼다.',
      [['처음에는', 'lead'], ['**승인 요청**부터', 'key']], { low: true, hold: 3200 }),
    F.light('읽고, 모르면 거부하고, 중요한 일은 내가 눌러요.', '네 칸을 읽고 마친다. 다음은 본부를 더 편하게 만드는 확장이다.',
      [['안전하게 쓰는 법', 'lead'], ['읽기//무엇을 하는지', 'step'], ['거부//모르겠으면', 'step last'], ['직접//결제와 삭제', 'step'], ['연습//복사본에서', 'step']])
  ];
  var slides = [F.slide(7, 'pass', '권한과 안전', shots, back, app)];
  P.register(7, slides);
  if (node) module.exports = slides;
})(typeof window !== 'undefined' ? window : globalThis);
