# NeuroAI Lab 홈페이지 (데모)

광운대학교 전자통신공학과 신경공학 및 인공지능 연구실(최영석 교수) 홈페이지 초안입니다.
기존 Google Sites(https://sites.google.com/view/neuroailab/home)의 내용을 모두 옮겨 정적 사이트로 다시 만들었습니다.

- **공개 주소**: https://neuro-ai-lab.github.io/Lab-Homepage/
- **저장소**: https://github.com/Neuro-AI-Lab/Lab-Homepage (GitHub Pages, `main` 브랜치 루트에서 배포)

`main` 브랜치에 올라간 내용이 1~2분 뒤 공개 주소에 자동으로 반영됩니다.

## 보는 법
- 공개된 사이트: 위 공개 주소로 접속합니다.
- 내 컴퓨터에서: `index.html`을 더블클릭해 브라우저로 열면 됩니다. 서버나 빌드 과정이 필요 없습니다.

## 직접 수정하는 법
> 예시와 문제 해결법까지 담은 단계별 안내는 **[GUIDE.md](GUIDE.md)** 를 보세요.

1. 고칠 내용이 들어 있는 파일을 텍스트 편집기(VS Code 권장, 메모장도 가능)로 엽니다. 어느 파일인지는 아래 표를 보세요.
2. 기존 항목을 복사해 붙여 넣고 글자만 바꾸는 방식이 가장 안전합니다.
   따옴표(`"`), 쉼표(`,`), 괄호(`{ }`, `[ ]`)는 지우지 않도록 주의합니다.
3. 저장할 때 인코딩은 UTF-8로 둡니다(VS Code는 기본값이 UTF-8입니다).
4. 브라우저에서 새로고침(F5)하면 내 컴퓨터에서 바로 확인할 수 있습니다.
5. 화면이 하얗게 나오면 방금 고친 곳의 따옴표나 쉼표가 빠진 경우가 대부분입니다. 고친 부분을 되돌려 보세요.
6. 공개 사이트에 반영하려면 GitHub 저장소의 `main`에 올립니다(웹에서 바로 수정하거나 `git push`). 방법은 [GUIDE.md 7장](GUIDE.md#7-수정한-내용을-공개-홈페이지에-반영하기)을 보세요.

| 바꾸려는 것 | 파일 |
|---|---|
| 소개 문구, 모집 안내, 연구 분야, 과제, 챌린지, 뉴스, 강의, 갤러리, 연락처 | `js/data/site.js` |
| 교수님·학생·졸업생 정보 | `js/data/members.js` |
| 논문, 특허 | `js/data/publications.js` |
| 학회 마감일 | `js/data/conferences.js` |
| 주요 저널 | `js/data/journals.js` |
| 사진 | `assets/img/` 폴더 |
| 메뉴, 맨 아래 주소·저작권 문구 | `index.html` |
| 색, 글자 크기 등 디자인 | `css/style.css` |

## 폴더 구성
```
index.html              페이지 틀(헤더·메뉴·푸터)
css/style.css           디자인
js/app.js               화면 렌더링 (메뉴별 페이지, 필터, D-day 계산)
js/data/site.js         소개 문구, 연구 분야, 과제, 챌린지, 뉴스, 강의, 갤러리, 연락처
js/data/members.js      교수님·학생·졸업생 정보와 논문 저자 표기 규칙
js/data/publications.js 국제/국내 논문, 특허 (기존 Publications 페이지에서 추출)
js/data/conferences.js  학회 마감일 (2027 학회 + 기존 Conference 메뉴의 지난 학회, 학회 등급)
js/data/journals.js     주요 저널 (IF, 연구실 게재 수, 진행 중인 특집호 마감)
assets/img/             로고, 배너, 구성원 사진(최대 600px로 축소), 뉴스·갤러리 사진
```

## 자주 하는 수정
- **새 논문**: `publications.js`의 해당 배열(ij 국제 저널, ic 국제 학회, dj 국내 저널, dc 국내 학회) 맨 앞에 같은 형식으로 한 항목을 추가합니다.
  저자 문자열에 구성원 표기(예: `D. H. Kim`)가 있으면 개인 페이지에 자동으로 연결됩니다.
- **논문 원문 링크**: 항목의 `link`에 주소를 넣습니다(예: `"link": "https://doi.org/10.1109/..."`).
  `link`가 `null`이면 "Google Scholar에서 찾기" 버튼이 대신 나옵니다.
- **새 구성원**: `members.js`의 `students`에 항목을 추가하고, 사진은 `assets/img/members/`에 넣습니다.
  `authors`에 논문 저자 표기 패턴을 적어 두면 논문이 자동 연결됩니다.
  사진은 세로 4:5 비율이 가장 잘 맞습니다. 목록에서는 사진 위쪽 기준으로 잘려 보입니다.
- **졸업**: 해당 학생 항목을 `students`에서 `alumni`로 옮기고 `grad`(졸업 시기), `now`(현재 소속)를 채웁니다.
- **랩장 등 역할 표시**: `members.js`의 학생 항목에 `role: "랩장"`처럼 적으면 이름 옆에 표시됩니다. 랩장이 바뀌면 이 한 줄만 옮기면 됩니다.
- **홈 첫 화면 사진**: `assets/img/group.jpg`(2026 하계 대한전자공학회 단체 사진, 1920×1440)를 다른 사진으로 바꾸고, `site.js`의 `cover.caption`(사진 설명)을 고칩니다.
- **모집 안내 문구**: 홈 첫 화면 사진 바로 위 파란 띠입니다. `site.js`의 `recruit` 문장을 고치면 바뀌고, 이메일은 `contact.email`을 따릅니다.
- **연구실 이름 뒤 뇌 그림**: `site.js`의 `lockupArt`를 `""`로 바꾸면 그림이 빠집니다. 진하기와 위치는 `style.css`의 `.art-bg::before`(`opacity`, `left`, `width`)에서 조정합니다. 그림은 1894년 뇌 해부도 판화(퍼블릭 도메인, rawpixel.com/image/9976744)를 가공한 `assets/img/brain-line.webp`입니다.
- **학회 마감일**: `conferences.js`의 `upcoming`에 한 줄을 추가합니다. 마감 순 정렬, 한국시간 변환과 D-day는 자동입니다.
  - 마감일이 아직 발표되지 않았으면 `deadline: ""`, `tz: ""`, `status: "tba"`로 두면 '미공지'로 표시됩니다.
  - 공식 마감일이 발표되면 `deadline`에 시각과 시간대를 함께 적고(예: AoE는 `"2027-05-21T23:59:59-12:00"`, 한국시간은 `"...+09:00"`), `tz`와 `status: "confirmed"`를 채웁니다.
  - `lab: true`를 넣으면 ★ 연구실 주요 학회로 표시됩니다.
- **뉴스**: `site.js`의 `news` 맨 앞에 추가합니다.
- **갤러리**: `site.js`의 `gallery`에 행사를 추가하고 사진을 `assets/img/gallery/evNN-0.jpg`, `evNN-1.jpg`… 이름으로 넣습니다.
  `NN`은 그 행사의 `n` 번호(두 자리), `imgs`는 사진 장수입니다.

## 남아 있는 확인 항목 (2026-12-10 기준, 학회 마감일은 2026-12-29 재조사)
- **학회 마감일**: 55개 중 35개 확정, 2개 미확정(ICPR, ICDM), 18개는 마감일 미공지입니다.
  미공지 학회는 공식 발표가 나오면 위 방법대로 채워 주세요. 연구실 주요 학회 중 미공지인 것:
  ITC-CSCC, 대한의용생체공학회 춘계, 대한전자공학회 하계·추계, ICCE-Asia 2027, WACV·ICASSP·ICEIC 2028.
- **논문 원문 링크**: 국제 저널 44편은 모두 연결했습니다. 국제 학회 44편 중 21편, 국내 저널 4편 중 2편,
  국내 학회 74편은 공개 논문 DB(Crossref)에서 찾지 못해 Google Scholar 검색으로 연결됩니다.
  특허 16건은 KIPRIS 검색으로 연결됩니다.
- **졸업생 정보**: 현재 소속이 없는 졸업생 4명(손재혁, 김채민, 박진오, 신은정), 영문 이름과 사진이 없는 졸업생 7명은 기존 사이트에도 정보가 없어 비워 두었습니다.
- **갤러리**: ICASSP 2026, ICEIC 2025, ICCE-Asia 2022는 기존 사이트에도 사진이 없어 비워 두었습니다.
- **Researcher 메뉴**: 기존 사이트에도 등록된 사람이 없어 "현재 등록된 연구원이 없습니다"로 둡니다.

## 확정된 사항
- 논문 저자 연결: 2026 IEEE Access MECNN의 `J. H. Lee`는 이지학, 2026년 `J. H. Kim`은 김지혁(2026년 9월 합류)으로 확인받았습니다.
  `J.-H. Kim`(KCC 2021, 한국통신학회 2022, Entropy 2025)은 김진환으로 연결했습니다. Entropy 2025 논문이 김진환의 2022년 학회 논문을 확장한 것이라 근거가 분명해 확인 표시는 달지 않았습니다.
- 연구실 영문명은 "Neuroengineering and Artificial Intelligence Laboratory"로 통일했습니다.
