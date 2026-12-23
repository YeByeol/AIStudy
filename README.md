# AI 원정대

AI를 함께 공부하는 친구들에게 개념과 용어를 설명하는 웹 발표 자료입니다. 1부는 게임 화면처럼 캐릭터를 고르고, 가방과 스킬창과 장비창을 열며 배웁니다. 실습 없이 발표자가 넘기며 설명합니다.

## 열기

[`index.html`](index.html)을 열면 1부, 2부, 3부를 고르는 화면이 나옵니다. 폴더 구조를 그대로 두면 설치나 인터넷 연결 없이 열립니다.

| 파일 | 내용 | 분량 |
| --- | --- | --- |
| [`quest/index.html`](quest/index.html) | 1부 AI 장비 익히기. 용어 열 개, 도구 334개를 분야별로 고르는 게임 창 | 64장 |
| [`quest/orca.html`](quest/orca.html) | 2부 오르카 본부. AI 여럿에게 한 번에 맡기는 여덟 걸음 | 86장면 |
| [`quest/world.html`](quest/world.html) | 3부 제작 공방. 만들고 싶은 것부터 고르는 공방 일곱 곳. 공방마다 실제로 해 본 작업 하나, 영상 공방은 셋 | 81장 |
| [`quest/presenter.html`](quest/presenter.html), [`quest/presenter-orca.html`](quest/presenter-orca.html), [`quest/presenter-world.html`](quest/presenter-world.html) | 1부, 2부, 3부의 발표자 창 | |
| [`quest/glossary.html`](quest/glossary.html) | 나눠 줄 모험가 도감 | 용어 35개 |
| [`quest/terms.html`](quest/terms.html) | 분야별 용어 사전. 찾기, 움직이는 그림, 문장 복사 | 전문 용어 235개 |
| [`quest/try.html`](quest/try.html) | 따라 하기. 3부에서 실제로 해 본 작업을 말 세 번으로 | 견본 9개 |

## 조작

| 키 | 기능 |
| --- | --- |
| `→`, `Space`, `Page Down` | 다음 |
| `←`, `Page Up` | 이전 |
| `T` 또는 왼쪽 위 **목차** | 단계와 장면 목록. 누르면 그 장면으로 바로 이동. `Esc`로 닫기 |
| `1`~`9`, `0` 또는 윗줄 장비 칸 누르기 | 그 단계나 공방으로 이동(`0`은 10단계) |
| `O`, `G` | 오프닝, 전체 지도 |
| `H` 또는 왼쪽 위 **처음** | 1부, 2부, 3부 고르기 |
| `V` 또는 **영상으로 보기** | 저절로 넘기기. 아무 키나 누르면 멈춤 |
| `R` | 이 장면 다시 보기 |
| 게임 창에서 마우스 | 올리면 설명, 누르면 장착이나 비교. `Tab`과 `Enter`도 됩니다. `→`를 누르면 발표 순서로 돌아갑니다 |
| `Home`, `End` | 첫 장, 마지막 장 |

## 고치기

- 1부 내용은 `quest/js/content-v3/`, 2부는 `quest/js/content-orca/`, 3부는 `quest/js/content-world/`에 단계별로 있습니다.
- 1부의 게임 창(가방, 스킬창, 장비창, 퀘스트창, 길드, 성)에 나오는 도구는 `docs/brainstorm/2026-12-24-tool-map.json`에서 고친 뒤 `node docs/brainstorm/build-tools.js`를 실행하면 `quest/js/tools-data.js`에 반영됩니다. 창의 동작은 `quest/js/window.js`, 양쪽 구슬과 퀘스트 줄은 `quest/js/hud.js`, 도구 그림은 `quest/js/glyphs.js`, 화면 색은 `quest/css/game.css`에 있습니다.
- 1부와 3부에서 화면을 덮는 큰 글자는 `quest/js/loud-v3.js`, `quest/js/loud-world.js`에 있습니다.
- 분야별 전문 용어는 `quest/js/field-terms.js`, `terms-video.js`, `terms-app.js`, `terms-work.js`에, 움직이는 그림은 `quest/js/demos.js`, `demos-work.js`, `demos-play.js`, `demos-motion.js`, `demos-edit.js`, `demos-ui.js`에 있습니다.
- 촬영 용어의 3D 그림은 `quest/js/cine.js`, `cine-set.js`, `cine-cast.js`에 있습니다. 3D 도구 [three.js](https://threejs.org)(MIT 라이선스)를 `quest/vendor/`에 넣어 두어 인터넷 없이도 움직입니다.
- "진짜로 만들어 보기"의 부탁과 시간은 `quest/js/try-data.js` 한 곳에 있고, 공방별 장면은 `quest/js/tries/`에, AI가 만든 결과물은 `quest/samples/`에 있습니다. `quest/samples/stay/`는 AI 브라우저 공방에서 쓰는 연습용 숙소 사이트로, 숙소는 모두 지어낸 곳입니다. 영상 견본의 촬영 영상은 [Mixkit](https://mixkit.co/license/) 무료 영상이고, 게임 견본은 [Phaser](https://phaser.io)(MIT 라이선스)로 움직입니다. 액션 장면은 [Blender](https://www.blender.org)로 만들었고, 실사 견본은 그 장면을 [드리미나](https://dreamina.capcut.com)로 바꾼 AI 영상입니다. 실제로 찍은 영상이 아니며, 무료 계정이라 드리미나 표시가 남아 있습니다.
- 1부 도구의 요금과 조건은 2026년 12월 24일, 3부는 12월 22일에 확인했습니다. 확인하지 못한 요금은 화면에 “확인 전”이라고 적었습니다. 3부 요금 문구는 `quest/js/prices.js`에서 고칩니다.
