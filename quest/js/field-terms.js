/* Trade words, one list per field. The word book (terms.html) shows every word;
   a deck slide shows the few it names. More fields: terms-video.js, terms-app.js, terms-work.js.
   Row: [term, English, meaning, sentence to copy, { demo, short, note, show, feel }].
   short: the meaning in two lines for the slide. note: for the presenter. demo: a picture in demos.js.
   show: the term broken in two lines. feel: what people say when they do not know the word. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var F = root.QuestFieldTerms = [];
  F.add = function (id, name, plain, groups) {
    var f = { id: id, name: name, plain: plain, terms: [] };
    f.groups = groups.map(function (g) {
      return { name: g[0], terms: g[1].map(function (r) { var t = Object.assign({ term: r[0], en: r[1], plain: r[2], ask: r[3] }, r[4]); f.terms.push(t); return t; }) };
    });
    F.push(f);
  };
  F.field = function (id) { return F.filter(function (f) { return f.id === id; })[0]; };

  F.add('image', '그래픽 디자인', '글자, 배치, 스타일', [
    ['처음 배우는 낱말', [
      ['구도', 'Composition', '무엇을 **어디에, 얼마나 크게** 둘지 정한 것이에요.', '**구도**를 바꿔 줘. 친구는 오른쪽 아래에 크게.', { feel: '뭔가 어색해', short: '무엇을 어디에|얼마나 크게 둘지',
        note: '가장 먼저 정할 것은 자리다. 위치와 크기를 함께 말하면 다시 그릴 일이 줄어든다.' }],
      ['여백', 'White space', '글자와 그림 둘레에 **일부러 비워 둔 자리**예요.', '제목 둘레 **여백**을 넓혀 줘.', { feel: '답답해 보여', short: '일부러|비워 둔 자리',
        note: '비워 두는 것도 디자인이다. 꽉 채우면 무엇부터 볼지 알기 어렵다.' }],
      ['대비', 'Contrast', '글자와 배경의 **밝기 차이**예요. 클수록 잘 읽혀요.', '제목이 잘 보이게 배경과 **대비**를 키워 줘.', { feel: '글자가 안 보여', short: '글자와 배경의|밝기 차이',
        note: '포스터는 멀리서도 읽혀야 한다. 밝은 배경에는 어두운 글자, 어두운 배경에는 밝은 글자를 쓴다.' }],
      ['색감', 'Color tone', '그림 전체에서 느껴지는 **색 분위기**예요. 톤이라고도 해요.', '따뜻한 봄 **색감**으로 바꿔 줘.', { feel: '칙칙해', short: '그림 전체의|색 분위기',
        note: '색 이름을 몰라도 된다. 계절, 시간, 기분으로 말하면 통한다.' }],
      ['해상도', 'Resolution', '그림이 **얼마나 촘촘한지** 나타내요. 낮으면 크게 볼 때 흐려져요.', 'A4로 인쇄할 거야. **해상도**를 높게 뽑아 줘.', { feel: '흐릿해', short: '그림이 얼마나|촘촘한지',
        note: '작은 그림을 억지로 키우면 흐려진다. 처음부터 크게 뽑아 달라고 한다. 뽑을 수 있는 크기는 앱마다 다르니 앱에서 확인한다.' }],
      ['투명 배경', 'Transparent background', '배경 없이 **그림만 남긴 것**이에요. 다른 그림 위에 얹을 때 써요.', '친구 그림만 **투명 배경**으로 뽑아 줘.', { feel: '하얀 네모가 보여', short: '배경 없이|그림만 남긴 것',
        note: '로고나 스티커를 다른 그림에 얹을 때 쓴다. PNG 파일로 받는다. 안 되는 앱도 있으니 앱에서 확인한다.' }],
      ['비율', 'Aspect ratio', '가로와 세로의 **길이 비**예요. 붙일 곳마다 달라요.', '세로 포스터야. 가로 3, 세로 4 **비율**로 만들어 줘.', { feel: '옆이 잘려' }],
      ['글꼴', 'Font', '글자의 **생김새**예요. 폰트라고도 해요.', '제목은 둥글고 두꺼운 **글꼴**로 바꿔 줘.', { feel: '글자 느낌이 안 맞아' }],
      ['참고 이미지', 'Reference image', '원하는 느낌을 보여 주려고 **함께 넣는 그림**이에요. 레퍼런스라고도 해요.', '**참고 이미지**에서 색 분위기만 따라 하고, 그림은 새로 그려 줘.', { feel: '말로 설명이 안 돼' }],
      ['시안', 'Draft', '고르려고 미리 만들어 보는 **여러 가지 안**이에요.', '느낌이 다른 **시안**을 세 장 보여 줘.', { feel: '하나만 봐선 모르겠어' }]
    ]],
    ['글자', [
      ['타이포그래피', 'Typography', '글꼴, 크기, 간격으로 **글자를 다루는 일** 전체예요.', '**타이포그래피**만으로 포스터를 만들어 줘.'],
      ['세리프', 'Serif', '획 끝에 **작은 꾸밈**이 있는 글꼴이에요. 한글은 명조체가 비슷해요.', '청첩장처럼 **세리프** 글꼴로 바꿔 줘.', { demo: 'serif' }],
      ['산세리프', 'Sans serif', '획 끝이 **꾸밈 없이 반듯한** 글꼴이에요. 한글은 고딕체가 비슷해요.', '멀리서도 읽히게 **산세리프**로 해 줘.', { demo: 'sans', short: '획 끝에|꾸밈이 없어요', note: '왼쪽 세리프는 획 끝에 작은 꾸밈이 있다. 한글로 치면 세리프는 명조체, 산세리프는 고딕체에 가깝다. 멀리서 볼 포스터에는 산세리프가 무난하다.' }],
      ['자간', 'Letter spacing', '글자와 글자 **사이의 간격**이에요.', '제목 **자간**을 조금 좁혀 줘.', { demo: 'tracking', short: '글자 사이|간격', note: '큰 제목은 조금 좁혀야 한 덩어리로 보인다. 작은 글자를 좁히면 읽기 어렵다.' }],
      ['행간', 'Leading', '줄과 줄 **사이의 간격**이에요.', '읽기 편하게 **행간**을 넓혀 줘.', { demo: 'leading', short: '줄 사이|간격', note: '붙어 있으면 읽던 줄을 놓친다. 너무 벌리면 따로 노는 글처럼 보인다.' }],
      ['위계', 'Visual hierarchy', '중요한 순서대로 **크기와 굵기를 다르게** 해요.', '제목, 날짜, 장소 순으로 **위계**를 줘.', { demo: 'hierarchy', short: '중요한 순서로|크기를 달리', note: '모두 크면 아무것도 크지 않다. 세 단계면 충분하다.' }]
    ]],
    ['배치', [
      ['그리드', 'Grid', '줄을 맞추려고 까는 **보이지 않는 안내선**이에요.', '사진 여섯 장을 **그리드**에 맞춰 줘.', { demo: 'grid', short: '줄을 맞추는|안내선', note: '선은 완성된 그림에 보이지 않는다. 비뚤어 보이면 이 말 하나로 정리된다.' }],
      ['시선 흐름', 'Visual flow', '눈이 **어디서 어디로 움직이는지**예요.', '제목에서 신청 단추로 **시선 흐름**이 이어지게 해 줘.', { demo: 'eyeflow', show: '시선|흐름', short: '눈이|움직이는 길', note: '보통 왼쪽 위에서 시작해 오른쪽 아래로 끝난다. 마지막 자리에 부탁할 것을 둔다.' }],
      ['대칭', 'Symmetry', '가운데를 기준으로 **양쪽을 똑같이** 놓아요.', '정돈돼 보이게 **대칭**으로 놓아 줘.']
    ]],
    ['스타일', [
      ['플랫', 'Flat design', '그림자와 입체 없이 **평평한 색**으로만 그려요.', '아이콘을 **플랫** 스타일로 그려 줘.', { demo: 'flat' }],
      ['미니멀', 'Minimal', '꼭 필요한 것만 남기고 **덜어 내요**.', '소풍 포스터를 **미니멀** 스타일로 그려 줘.', { demo: 'minimal', short: '꼭 필요한 것만|남겨요', note: '빼도 뜻이 통하면 뺀다. 빈자리가 많아지니 남은 것이 더 잘 보인다.' }],
      ['레트로', 'Retro', '**옛날 느낌**의 색과 무늬를 써요.', '옛날 여행 포스터처럼 **레트로**로 해 줘.', { demo: 'retro', short: '옛날 느낌의|색과 무늬', note: '몇 년대 느낌인지 말하면 더 잘 맞는다. 70년대, 90년대처럼 말한다.' }],
      ['아이소메트릭', 'Isometric', '비스듬히 내려다본 **입체 그림**이에요. 멀어도 작아지지 않아요.', '바닷가 마을을 **아이소메트릭**으로 그려 줘.', { demo: 'isometric', show: '아이소|메트릭', short: '비스듬히 본|입체 그림', note: '멀리 있는 것도 크기가 같아서 지도나 건물 설명에 잘 어울린다.' }],
      ['듀오톤', 'Duotone', '사진을 **두 가지 색**으로만 보여 줘요.', '사진을 파랑과 노랑 **듀오톤**으로 바꿔 줘.', { demo: 'duotone', short: '두 가지 색으로|바꿔요', note: '분위기가 다른 사진 여러 장도 한 묶음처럼 보인다.' }],
      ['글래스모피즘', 'Glassmorphism', '**뿌연 유리**처럼 뒤가 비치는 판을 얹어요.', '글자 뒤에 **글래스모피즘** 판을 깔아 줘.', { demo: 'glass' }]
    ]],
    ['작업할 때', [
      ['누끼', 'Background removal', '배경을 지우고 **대상만 오려 내요**.', '친구만 **누끼** 따 줘.', { demo: 'cutout', short: '배경을 지우고|대상만 남겨요', note: '일본어에서 온 현장 말이다. 배경 제거라고 해도 통한다.' }],
      ['인페인팅', 'Inpainting', '칠한 부분만 **다시 그려요**. 나머지는 그대로예요.', '파라솔만 칠했어. **인페인팅**으로 지워 줘.', { demo: 'inpaint', short: '칠한 곳만|다시 그려요', note: '전부 다시 만들지 않아서 마음에 든 부분을 지킬 수 있다. 기능 이름은 앱마다 다르니 앱에서 확인한다.' }],
      ['업스케일', 'Upscale', '작은 그림을 **크고 또렷하게** 키워요.', '인쇄할 수 있게 **업스케일** 해 줘.', { demo: 'upscale' }],
      ['벡터', 'Vector', '선과 도형으로 그려서 **아무리 키워도 깨지지 않아요**.', '로고를 **벡터** 파일로 뽑아 줘.', { demo: 'vector' }],
      ['목업', 'Mockup', '컵이나 벽에 **붙여 본 모습**이에요.', '포스터를 벽에 붙인 **목업**으로 보여 줘.'],
      ['재단선', 'Trim line', '인쇄한 뒤 **자르는 선**이에요. 배경은 이 선보다 넓게 그려요.', '**재단선** 밖까지 배경을 넓혀 줘.', { demo: 'bleed' }],
      ['CMYK', 'CMYK', '**인쇄할 때 쓰는 색** 방식이에요. 화면은 RGB를 써요.', '인쇄할 거야. **CMYK**로 바꿔 줘.']
    ]]
  ]);

  if (!node) return;
  require('./terms-video.js');
  require('./terms-app.js');
  require('./terms-work.js');
  module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
