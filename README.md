# AI 원정대

AI를 함께 공부하는 친구들에게 개념과 용어를 설명하는 웹 발표 자료입니다. 1부는 게임 화면처럼 캐릭터를 고르고, 가방과 스킬창과 장비창을 열며 배웁니다. 실습 없이 발표자가 넘기며 설명합니다.

## 열기

[`index.html`](index.html)을 열면 1부, 2부, 3부를 고르는 화면이 나옵니다. 폴더 구조를 그대로 두면 설치나 인터넷 연결 없이 열립니다.

| 파일 | 내용 | 분량 |
| --- | --- | --- |
| [`quest/index.html`](quest/index.html) | 1부 AI 장비 익히기. 용어 아홉 개, 도구 334개를 분야별로 고르는 게임 창 | 55장 |
| [`quest/orca.html`](quest/orca.html) | 2부 오르카 본부. AI 여럿에게 한 번에 맡기는 여덟 걸음, 걸음마다 게임 창 하나 | 107장면 |
| [`quest/world.html`](quest/world.html) | 3부 제작 공방. 만들고 싶은 것부터 고르는 공방 일곱 곳. 공방마다 제작창, 도구창, 용어 사전, 부탁창과 실제로 해 본 작업 하나(영상 공방은 셋) | 74장 |
| [`quest/presenter.html`](quest/presenter.html), [`quest/presenter-orca.html`](quest/presenter-orca.html), [`quest/presenter-world.html`](quest/presenter-world.html) | 1부, 2부, 3부의 발표자 창 | |
| [`quest/glossary.html`](quest/glossary.html) | 나눠 줄 모험가 도감 | 용어 35개 |
| [`quest/terms.html`](quest/terms.html) | 분야별 용어 사전. 찾기, 움직이는 그림, 문장 복사 | 전문 용어 235개 |
| [`quest/try.html`](quest/try.html) | 따라 하기. 3부에서 실제로 해 본 작업을 말 세 번으로 | 견본 9개 |

## 조작

1부는 **묶어서** 넘기기가 기본입니다. 한 번 누르면 같은 장 안에서 관련 동작이 이어지고, 질문이나 결과가 나오면 멈춥니다. 마무리까지 51장, 155장면을 111번 눌러서 진행할 수 있습니다. 덤은 별도입니다.

- `Esc`를 누르면 이어지는 동작이 그 자리에서 멈춥니다. `→`로 계속하고, `←`로 직전에 멈췄던 곳에 돌아갑니다.
- 설명을 천천히 하려면 `T`로 목차를 열고 **한 장면씩**을 선택합니다. 목차에서 다시 **묶어서**로 바꿀 수 있습니다.
- 1부 발표자 창에는 자동으로 이어지는 중인지, 다음 키 입력을 기다리는지 표시됩니다. `V`는 다음 장까지 자동으로 넘기는 별도 기능입니다.

| 키 | 기능 |
| --- | --- |
| `→`, `Space`, `Page Down` | 다음 |
| `←`, `Page Up` | 이전 |
| `T` 또는 왼쪽 위 **목차** | 단계와 장면 목록. 누르면 그 장면으로 바로 이동. `Esc`로 닫기 |
| `1`~`9`, `0` 또는 윗줄 장비 칸 누르기 | 그 단계나 공방으로 이동(`0`은 1부 마무리) |
| `O`, `G` | 오프닝, 전체 지도 |
| `H` 또는 왼쪽 위 **처음** | 1부, 2부, 3부 고르기 |
| `V` 또는 **영상으로 보기** | 저절로 넘기기. 아무 키나 누르면 멈춤 |
| `R` | 이 장면 다시 보기 |
| 게임 창에서 마우스 | 올리면 설명, 누르면 장착이나 비교. `Tab`과 `Enter`도 됩니다. `→`를 누르면 발표 순서로 돌아갑니다 |
| `Home`, `End` | 첫 장, 마지막 장 |

## 고치기

- 1부 내용은 `quest/js/content-v3/`, 2부는 `quest/js/content-orca/`, 3부는 `quest/js/content-world/`에 단계별로 있습니다.
- 1부와 2부에서 캐릭터가 서서 이야기하는 화면은 각 단계의 첫 장에만 있습니다. 그 뒤로는 게임 창, 다시 그린 앱 화면, 비교판으로 보여 줍니다.
- 1부는 51장에서 끝나고, 52~55장은 시간이 남을 때만 보는 덤(가방을 가볍게 쓰는 법)입니다. 내용은 `quest/js/content-v3/s11-bonus.js`에 있습니다.
- 1부의 장별 멈춤 위치는 `quest/js/pace.js`에서 조절합니다. 각 장의 처음과 끝은 항상 멈추며, 중간에 멈출 장면 번호는 1부터 셉니다.
- 1부의 게임 창(가방, 스킬창, 장비창, 퀘스트창, 길드 회관, 성)에 나오는 도구는 `docs/brainstorm/2026-12-24-tool-map.json`에서 고친 뒤 `node docs/brainstorm/build-tools.js`를 실행하면 `quest/js/tools-data.js`에 반영됩니다. 창의 동작은 `quest/js/window.js`, 양쪽 구슬과 퀘스트 줄은 `quest/js/hud.js`, 도구 그림은 `quest/js/glyphs.js`, 화면 색은 `quest/css/game.css`에 있습니다.
- 2부의 게임 창은 `quest/js/base.js`(둘러보기, 저장 지점, 파티창, 상황판, 비교창, 출입증)에 있고, 창에 나오는 글은 `quest/js/content-orca/`의 단계 파일에 있습니다. 준비물창과 본부 확장창의 목록은 `docs/brainstorm/2026-12-24-orca-map.json`에서 고치고 같은 명령을 실행합니다. 모양은 `quest/css/base.css`, 영상처럼 움직이는 장면의 게임 색은 `quest/css/film-game.css`입니다. 두 파일은 3부도 함께 씁니다.
- 3부의 게임 창은 `quest/js/craft.js`(공방 거리, 제작창, 움직임 사전, 부탁창, 자물쇠 세 개, 숨은 글 함정)에 있고, 창에 나오는 글은 `quest/js/content-world/`의 공방 파일에 있습니다. 공방별 도구창의 목록은 `docs/brainstorm/2026-12-24-world-map.json`에서 고치고 같은 명령을 실행합니다. 제작창 가운데의 미리보기는 `quest/js/previews.js`, 용어 사전 창은 `quest/js/field.js`, 모양은 `quest/css/craft.css`입니다. 2부와 3부의 창이 함께 쓰는 틀은 `quest/js/panel.js`입니다.
- 1부와 3부에서 화면을 덮는 큰 글자는 `quest/js/loud-v3.js`, `quest/js/loud-world.js`에 있습니다.
- 분야별 전문 용어는 `quest/js/field-terms.js`, `terms-video.js`, `terms-app.js`, `terms-work.js`에, 움직이는 그림은 `quest/js/demos.js`, `demos-work.js`, `demos-play.js`, `demos-motion.js`, `demos-edit.js`, `demos-ui.js`에 있습니다.
- 촬영 용어의 3D 그림은 `quest/js/cine.js`, `cine-set.js`, `cine-cast.js`에 있습니다. 3D 도구 [three.js](https://threejs.org)(MIT 라이선스)를 `quest/vendor/`에 넣어 두어 인터넷 없이도 움직입니다.
- "진짜로 만들어 보기"의 부탁과 시간은 `quest/js/try-data.js` 한 곳에 있고, 공방별 장면은 `quest/js/tries/`에, AI가 만든 결과물은 `quest/samples/`에 있습니다. `quest/samples/stay/`는 AI 브라우저 공방에서 쓰는 연습용 숙소 사이트로, 숙소는 모두 지어낸 곳입니다. 영상 견본의 촬영 영상은 [Mixkit](https://mixkit.co/license/) 무료 영상이고, 게임 견본은 [Phaser](https://phaser.io)(MIT 라이선스)로 움직입니다. 액션 장면은 [Blender](https://www.blender.org)로 만들었고, 실사 견본은 그 장면을 [드리미나](https://dreamina.capcut.com)로 바꾼 AI 영상입니다. 실제로 찍은 영상이 아니며, 무료 계정이라 드리미나 표시가 남아 있습니다.
- 도구의 요금과 조건은 2026년 12월 24일에 확인했습니다. 확인하지 못한 요금은 화면에 “확인 전”이라고 적었습니다.
