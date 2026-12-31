# AI Story Worlds

크랙에서 플레이하는 작품들의 공개 설정집을 모은 정적 웹사이트입니다. 서버나 빌드 과정 없이 GitHub Pages에 바로 올릴 수 있습니다.

## 폴더 구성

| 위치 | 역할 |
|---|---|
| `index.html`, `worlds/worlds.js` | 첫 화면과 작품 목록 |
| `shared/` | 모든 작품이 함께 쓰는 디자인과 기능 |
| `worlds/tyrant/` | 「나에게만 거짓말하지 않는 폭군」 설정집 |
| `worlds/after-the-end/` | 「멸망 이후의 세계」 설정집 |
| `worlds/wolsikru/` | 「월식루의 객」 설정집 |
| `worlds/_template/` | 새 작품을 만들 때 복사하는 빈 틀 |

작품 폴더 안의 파일은 네 가지입니다.

- `content.js`: 글과 인물, 관계, 장소 등 모든 내용
- `theme.css`: 색상, 글꼴, 모서리 모양
- `images/`: 이미지
- `index.html`: 브라우저 탭 제목과 공유할 때 보이는 설명

## 이미지 넣기

`images/` 폴더에 정해진 이름으로 파일을 넣으면 "이미지 준비 중" 자리가 자동으로 바뀝니다. 확장자는 webp, png, jpg 중 아무거나 됩니다. 용량이 작은 webp를 권합니다.

「나에게만 거짓말하지 않는 폭군」에서 쓰는 이름: `hero`(표지 2:3), `kaiel`, `lucian`, `elion`, `serena`(인물), `board-` 뒤에 인물 이름을 붙인 파일(디자인보드 3:2), `office`, `ballroom`, `garden`, `moonlight`, `cathedral`, `archive`, `north`(장소 16:9), `map-empire.svg`, `map-palace.svg`(지도 4:3), `share.jpg`(링크를 공유할 때 보이는 그림).

「월식루의 객」에서 쓰는 이름: `hero`(표지 2:3), `gaek`, `yunseul`, `ihyeon`(인물), `gaek-sly`, `gaek-flutter`, `gaek-cold`(표정 4:3), `board-gaek`(디자인보드 16:9), `house`, `room`, `lair`, `street`, `thatched`, `tiled`(장소 16:9), `share.jpg`.

책등에서 얼굴이 잘리면 `content.js`의 해당 인물에 `focus: "50% 10%"`처럼 위치를 적어 조절합니다.

## 새 작품 추가하기

1. `worlds/_template` 폴더를 `worlds/작품-영문이름/`으로 복사합니다.
2. 복사한 `index.html`에서 제목과 설명을 고칩니다.
3. `content.js`와 `theme.css`를 작품에 맞게 채웁니다.
4. `worlds/worlds.js`에 작품을 한 줄 추가합니다.

## 작품에 따라 골라 쓰는 기능

- `hero.layout: "poster"`: 세로 표지를 자르지 않고 보여주는 첫 화면
- `places.map`: 누를 수 있는 지도
- `world`: 세력 소개
- `truth`: 대사를 누르면 판정이 나오는 체험
- `guide`의 `stages`: 단계별 상세 보기와 스포일러 가림

쓰는 방법은 작품 폴더의 `content.js`를 참고하세요.

## 미리보기

`index.html`을 더블클릭하면 브라우저에서 열립니다. 폴더 주소로 이동하는 링크까지 확인하려면 이 폴더에서 `python3 -m http.server`를 실행하고 `http://localhost:8000`을 여세요.

## 주의

공개 저장소의 파일은 화면에 보이지 않아도 누구나 읽을 수 있습니다. 비공개 설정, 앞으로의 전개, 제작용 문서는 주석으로도 넣지 마세요.
