# AI 원정대

AI를 함께 공부하는 친구들에게 개념과 용어를 설명하는 웹 발표 자료입니다. 1부에서는 캐릭터로 AI 모델을, 퀘스트로 프롬프트를, 인벤토리로 컨텍스트를 설명합니다.

## 열기

[`index.html`](index.html)을 열면 1부, 2부, 3부를 고르는 화면이 나옵니다. 폴더 구조를 그대로 두면 설치나 인터넷 연결 없이 열립니다.

| 파일 | 내용 | 분량 |
| --- | --- | --- |
| [`quest/index.html`](quest/index.html) | 1부 AI 장비 익히기. 아홉 가지 개념과 분야별 도감 230개 항목 | 17장, 25장면 |
| [`quest/orca.html`](quest/orca.html) | 2부 오르카 본부. AI 여럿에게 한 번에 맡기는 여덟 걸음, 걸음마다 게임 창 하나 | 107장면 |
| [`quest/world.html`](quest/world.html) | 3부 제작 공방. 만들고 싶은 것부터 고르는 공방 일곱 곳. 공방마다 제작창, 도구창, 용어 사전, 부탁창과 실제로 해 본 작업 하나(영상 공방은 셋) | 74장 |
| [`quest/presenter.html`](quest/presenter.html), [`quest/presenter-orca.html`](quest/presenter-orca.html), [`quest/presenter-world.html`](quest/presenter-world.html) | 1부, 2부, 3부의 발표자 창 | |
| [`quest/glossary.html`](quest/glossary.html) | 나눠 줄 모험가 도감 | 용어 35개 |
| [`quest/terms.html`](quest/terms.html) | 분야별 용어 사전. 찾기, 움직이는 그림, 문장 복사 | 전문 용어 235개 |
| [`quest/try.html`](quest/try.html) | 따라 하기. 3부에서 실제로 해 본 작업을 말 세 번으로 | 견본 9개 |

## 조작

### 1부 AI 장비 익히기

첫 화면에서 마무리까지 **24번** 넘깁니다. 첫 장에서 한 번 넘기면 아홉 가지 용어가 양옆에 정렬됩니다. 2장에서 고른 캐릭터는 3장의 프롬프트 설명에 이어집니다.

| 키 | 기능 |
| --- | --- |
| →, Space, Page Down / ←, Page Up | 다음 / 이전 |
| M / H | 목차 / 부 선택 화면 |
| D | 도감에서 스킬·참고 자료 126개와 도구 104개를 분야별로 검색 |
| R | 움직이는 도식 다시 보기 |
| F / Esc | 전체 화면 / 열린 창 닫기 또는 전체 화면 종료 |
| N | 청중과 같은 화면에 현재 발표자 노트 표시 |
| Home / End | 첫 장 / 마지막 장 |

발표자만 노트를 보려면 [1부 발표자 창](quest/presenter.html)을 같은 브라우저에서 별도 창으로 여세요. 1부 발표 화면과 함께 넘길 수 있습니다. 1부 파일 하나만 내려받아 열 때는 N으로 노트를 볼 수 있습니다. 도감의 외부 원문과 요금 안내를 열려면 인터넷이 필요합니다.

### 2부와 3부

| 키 | 기능 |
| --- | --- |
| `→`, `Space`, `Page Down` | 다음 |
| `←`, `Page Up` | 이전 |
| `T` 또는 왼쪽 위 **목차** | 단계와 장면 목록. 누르면 그 장면으로 바로 이동. `Esc`로 닫기 |
| `1`~`9` 또는 윗줄 장비 칸 누르기 | 그 단계나 공방으로 이동 |
| `O`, `G` | 오프닝, 전체 지도 |
| `H` 또는 왼쪽 위 **처음** | 1부, 2부, 3부 고르기 |
| `V` 또는 **영상으로 보기** | 저절로 넘기기. 아무 키나 누르면 멈춤 |
| `R` | 이 장면 다시 보기 |
| 게임 창에서 마우스 | 올리면 설명, 누르면 장착이나 비교. `Tab`과 `Enter`도 됩니다. `→`를 누르면 발표 순서로 돌아갑니다 |
| `Home`, `End` | 첫 장, 마지막 장 |

## 고치기

- 2부와 3부의 내용은 각각 `quest/js/content-orca/`, `quest/js/content-world/`에 있습니다.
- 2부의 게임 창은 `quest/js/base.js`에 있습니다.
- 3부의 게임 창은 `quest/js/craft.js`(공방 거리, 제작창, 움직임 사전, 부탁창, 자물쇠 세 개, 숨은 글 함정)에 있고, 창에 나오는 글은 `quest/js/content-world/`의 공방 파일에 있습니다. 제작창 가운데의 미리보기는 `quest/js/previews.js`, 용어 사전 창은 `quest/js/field.js`, 모양은 `quest/css/craft.css`입니다. 2부와 3부의 창이 함께 쓰는 틀은 `quest/js/panel.js`입니다.
- 3부에서 화면을 덮는 큰 글자는 `quest/js/loud-world.js`에 있습니다.
- 분야별 전문 용어는 `quest/js/field-terms.js`, `terms-video.js`, `terms-app.js`, `terms-work.js`에, 움직이는 그림은 `quest/js/demos.js`, `demos-work.js`, `demos-play.js`, `demos-motion.js`, `demos-edit.js`, `demos-ui.js`에 있습니다.
- 촬영 용어의 3D 그림은 `quest/js/cine.js`, `cine-set.js`, `cine-cast.js`에 있습니다. 3D 도구 [three.js](https://threejs.org)(MIT 라이선스)를 `quest/vendor/`에 넣어 두어 인터넷 없이도 움직입니다.
- "진짜로 만들어 보기"의 부탁과 시간은 `quest/js/try-data.js` 한 곳에 있고, 공방별 장면은 `quest/js/tries/`에, AI가 만든 결과물은 `quest/samples/`에 있습니다. `quest/samples/stay/`는 AI 브라우저 공방에서 쓰는 연습용 숙소 사이트로, 숙소는 모두 지어낸 곳입니다. 영상 견본의 촬영 영상은 [Mixkit](https://mixkit.co/license/) 무료 영상이고, 게임 견본은 [Phaser](https://phaser.io)(MIT 라이선스)로 움직입니다. 액션 장면은 [Blender](https://www.blender.org)로 만들었고, 실사 견본은 그 장면을 [드리미나](https://dreamina.capcut.com)로 바꾼 AI 영상입니다. 실제로 찍은 영상이 아니며, 무료 계정이라 드리미나 표시가 남아 있습니다.
- 1부 모델 예시는 2027년 1월 3일, 도감은 1월 2일 기준입니다. 이전 자료의 요금 정보가 포함되어 있으니 실제 이용 조건은 각 도구의 공식 안내에서 확인하세요.
