# 송한규의 포트폴리오

이 폴더의 index.html을 브라우저로 여세요. Hugo나 별도 서버 없이 동작합니다.
## 수정할 곳

- `index.html`에서 상단 사이트명과 첫 화면의 소개 문구, 전공·학년, 이메일 주소와 GitHub 링크를 수정합니다. `data-en` 속성은 영문 문구입니다. 이메일 주소를 바꿀 때는 `mailto:` 뒤의 주소와 화면에 표시되는 주소를 함께 수정하세요.
- 첫 화면의 `CONTACT`와 인쇄본은 같은 사진 `assets/portrait.jpg`를 사용합니다. 다른 크기의 사진으로 바꿀 때는 `index.html`에서 사진의 `width`와 `height`도 원본 크기에 맞추세요.
- `content.js`에서 프로젝트, 활동, 대회와 수강 과목을 수정합니다. `['한국어', 'English']` 대신 한국어 문자열 하나만 써도 두 언어에 동일하게 표시됩니다.
- 전시 사진과 실제 앱·시연 화면이 있는 작업은 ‘주요 프로젝트’에 표시됩니다. `assets/`에 표지를 넣고 `content.js`의 해당 프로젝트에 `image`와 `caption`을 설정하세요. `image`와 `photos`를 모두 생략하면 ‘그 외 프로젝트’에서 텍스트로 소개합니다.
- 파일을 UTF-8로 저장한 뒤 브라우저에서 새로 고침하세요. 변경 사항은 이 PC에서만 보입니다.
- `content.js`나 `styles.css`를 수정해 배포할 때는 `index.html`에서 해당 파일 주소의 `?v=` 뒤를 새 값으로 바꿔 주세요. 이전에 방문한 브라우저도 새 파일을 불러옵니다.

## 수강 과목을 추가하려면

`content.js`의 `coursework`에서 해당 분야를 찾아 `courses` 배열에 과목을 추가합니다. 재수강한 과목은 한 번만 적습니다. `name`에는 과목명을, `kind`에는 이수 구분을 입력합니다. 전공필수는 `required`, 전공선택은 `elective`, 전공기초는 `foundation`입니다. 필터에 표시되는 과목 수는 자동으로 계산됩니다.

과목명 옆에 표시할 설명이 있으면 `note`에 적습니다. 설명을 누르면 관련 프로젝트가 열리도록 하려면 해당 프로젝트의 `id`를 `project`에 넣습니다.

```js
{
  name: ['제품개발설계(Capstone 1)', 'Product Development and Design (Capstone 1)'],
  kind: 'required',
  note: ['로보틱 CT 장애물 회피', 'Robotic CT Obstacle Avoidance'],
  project: 'robotic-ct'
}
```

과목이 있는 분류만 `수상 및 활동` 아래에 표시합니다. 한 장짜리 인쇄 요약본에는 수강 목록을 넣지 않습니다.

## 대회 참가 기록을 추가하려면

`content.js`의 `competitions` 배열에 아래와 같은 항목을 추가합니다. 대회명, 날짜, 역할과 결과는 실제 내용으로 교체하세요.

```js
{
  date: '2026.08.15',
  award: '대회명과 수상 등급',
  note: '주최 기관 또는 작업 설명',
  project: 'kinetic'
},
```

`project`에 기존 프로젝트의 `id`를 적으면 카드와 상세 화면에 ‘상장’ 표시와 수상명이 함께 나타납니다. 수상 내역은 `competitions`에서 한 번만 입력합니다. 카드가 없는 수상작은 `project`를 생략하고 `title`에 작품명을 적으면 수상 및 활동 목록과 인쇄본에 표시됩니다. 일반 참가 기록은 `award`를 생략하고 `title`에 대회명을 적습니다. 상장 원본은 사이트 폴더에 넣지 않아도 됩니다.

## 새 프로젝트를 추가하려면

`content.js`의 `projects` 안에 아래와 같은 항목을 넣으세요. `id`에는 기존 항목과 다른 영문 소문자, 숫자, 붙임표를 씁니다. 화면에는 배열 순서대로 표시됩니다.

```js
{
  id: 'sample-device',
  date: '2026.12',
  repo: 'GitHub-저장소-이름',
  title: '작품 이름',
  type: '개인 개발',
  categories: ['embedded'],
  tools: ['ESP32', 'C++'],
  summary: '어떤 문제를 해결하는지 한 문장으로 정리합니다.',
  details: [
    ['설계 목표', '어떤 상황에서 쓰려고 만들었는지 적습니다.'],
    ['내가 맡은 일', '직접 설계하거나 구현한 부분을 적습니다.'],
    ['결과', '확인한 결과와 개선하고 싶은 점을 적습니다.']
  ]
},
```

기본 분야는 `design`, `embedded`, `vision`, `web`입니다. 여러 분야를 지정해도 됩니다. 개인 개발만 따로 보고 싶으면 `categories` 목록에 `personal: ['개인 개발', 'Personal']`을 추가한 뒤 해당 프로젝트의 분야에 `'personal'`을 넣습니다.

공개 저장소가 없으면 `repo`와 `file`을 생략하세요. 카드에 짧은 이름을 쓸 때는 `fullTitle`에 작품명을 적으면 상세 화면에서 확인할 수 있습니다.

여러 장의 사진은 `kinetic`처럼 `photos` 배열에 경로(`src`), 짧은 이름(`label`), 대체 텍스트(`alt`), 설명(`caption`)을 적습니다. `mooncare`처럼 세로로 긴 앱 캡처를 쓰려면 `screens: true`를 지정합니다. 첫 화면과 마지막 두 화면이 카드 표지에 표시됩니다.

실물 시연 영상은 `robotic-ct` 항목을 참고하세요. `assets/`에 웹용 MP4와 대표 이미지를 넣고 `video.src`에 영상 파일명, `video.duration`에 재생 길이, `video.chapters`에 장면별 시작 초와 이름을 적습니다. 카드는 `image`를 표지로 사용합니다. 영상은 상세 화면에서 재생 버튼이나 원하는 장면을 눌러 볼 수 있습니다.

활동 기록은 `activities`에 `{ date: '2026.12.23', project: 'sample-device', title: '첫 시제품 테스트' },`처럼 추가합니다. 같은 프로젝트가 타임라인에 두 번 나오지 않도록 수상한 작품은 `competitions`에만 기록하고 개발 과정은 프로젝트의 `details`에 적습니다.

## 모델과 인쇄

- 3D 표시가 있는 프로젝트를 열고 아래로 내려가면 모델을 돌려 볼 수 있습니다. 마우스나 터치로 드래그하거나 모델에 초점을 둔 뒤 방향키를 누르세요. +와 −로 확대 및 축소하고 Home 키로 원래 각도로 되돌립니다.
- 첫 화면 `CONTACT`의 **인쇄 · PDF 저장**을 선택하세요. 좁은 화면에서는 프린터 아이콘과 PDF 또는 아이콘만 표시됩니다. 기본 인쇄 형식은 전체 프로젝트를 담은 A4 요약본입니다. 사이트에서 선택한 언어를 사용합니다. 브라우저의 머리글 및 바닥글 설정을 끄면 파일 경로가 인쇄되지 않습니다.
- 웹에서 공개할 때에는 `index.html`과 같은 위치에 `.nojekyll`을 두고 `assets` 등 폴더 구조를 그대로 유지합니다. [GitHub Pages 안내](https://docs.github.com/ko/pages/quickstart)를 참고하세요. 인터넷에 올리기 전에 이름의 영문 표기와 각 프로젝트의 개인 기여 범위를 확인하세요.

## 자료 출처

소개와 프로젝트 설명은 [송한규의 공개 GitHub 프로필](https://github.com/songhan55)과 공개 저장소의 문서, 코드, 커밋 기록, 직접 제공한 프로젝트 자료를 참고했습니다.

- [서보 마운트](https://github.com/songhan55/kinetic-art-tech/blob/main/kinetic_realtime_system/model/combined_structure.stl)는 STL을 웹용으로 변환했습니다. 색상은 부품을 구분하기 위한 표현이며 설계 치수 확인에는 원본을 사용하세요.
- 로보틱 CT의 표지와 영상은 팀의 실물 시연 영상에서 가져왔습니다. 웹용 영상은 마지막 실험에 나온 얼굴 부분을 흐리게 처리했습니다. 수상 내역과 시험 결과는 상장과 결과보고서를 참고했습니다.
- BerthGuard 표지는 원본 시뮬레이터 화면이며 영상은 ‘선박 충돌부 시뮬레이션’ GIF를 MP4로 변환한 것입니다. 비교 그림에는 원본 계산 모듈의 결과를 사용했습니다. 선박 3종을 파고 0 m, 길이 약 35.74 m로 맞춰 −15°부터 +15°까지 0.5° 간격으로 계산했습니다. `assets/models/berthguard.js`에는 갑판 윤곽과 각도별 접촉 후보의 선체 기준 좌표만 저장했습니다. `berthguard.js`가 선택한 조건의 결과를 평면도에 표시합니다.
- 〈징후를 세는 종〉에는 2026 ARTECH 전시 현장 사진 4장을 사용했습니다. 작품 전경은 DSC01358, 종의 움직임은 DSCF6302, 서보 마운트는 DSC01368, 미디어 아트는 DSC01367입니다. 웹용 파일에는 촬영 메타데이터를 넣지 않았습니다. 카드 표지는 `image`, 상세 화면의 사진과 한·영 설명은 `photos`에서 수정할 수 있습니다.
- MoonCare의 다섯 화면은 개발 폴더 `night-pharmacy/preview`의 원본 캡처입니다. 검색 결과는 대회용 데이터 기준입니다. 앱 동작은 `src/Code.js`, `src/App.html`, `src/Cards.html`, `src/Language.html`을 참고했습니다.
- 첫 화면의 로봇팔 그림은 이미지 생성 도구로 만든 설명용 그림입니다.
- 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9입니다. [OFL 원문](./assets/fonts/Pretendard-LICENSE.txt)을 함께 제공합니다.
