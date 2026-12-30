# 홈페이지 수정 가이드

NeuroAI Lab 홈페이지의 내용(뉴스, 논문, 구성원, 사진 등)을 직접 고치는 방법입니다.
프로그래밍을 몰라도 됩니다. **기존 항목을 복사해서 붙여 넣고 글자만 바꾸는 것**이 기본입니다.

---

## 1. 시작하기 전에

### 준비물
- **VS Code** (https://code.visualstudio.com) — 메모장도 되지만 실수를 잡아 주는 VS Code를 권장합니다.
- 홈페이지 폴더 전체 (`index.html`이 들어 있는 폴더)

### 작업 순서 (매번 동일)
1. VS Code에서 **파일 → 폴더 열기**로 홈페이지 폴더를 엽니다.
2. **고치기 전에 폴더를 통째로 복사해 백업**해 둡니다 (예: `homepage_백업_20261215`). git으로 관리한다면 생략해도 됩니다 (7장).
3. 아래 표에서 고칠 파일을 찾아 수정하고 저장합니다 (`Ctrl+S`).
4. `index.html`을 더블클릭해서 브라우저로 열고, **`Ctrl+F5`** 로 새로고침해 확인합니다.
5. 이상하면 방금 고친 부분을 되돌립니다 (`Ctrl+Z`).

### 어떤 파일을 고치나요?

| 바꾸려는 것 | 파일 |
|---|---|
| 뉴스, 갤러리, 강의, 과제, 챌린지, 소개·모집 문구, 연락처, 홈 첫 화면 사진 설명 | `js/data/site.js` |
| 교수님, 재학생, 졸업생 | `js/data/members.js` |
| 논문, 특허 | `js/data/publications.js` |
| 학회 마감일 (Conference 메뉴) | `js/data/conferences.js` |
| 주요 저널 (Conference 메뉴 → 주요 저널 탭) | `js/data/journals.js` |
| 사진 파일 | `assets/img/` 폴더 |
| 상단 메뉴, 맨 아래 주소·전화번호 | `index.html` |
| 색, 글자 크기 등 디자인 | `css/style.css` |

---

## 2. 꼭 지킬 규칙 4가지

화면이 하얗게 나오는 원인의 거의 전부가 아래 규칙을 어긴 경우입니다.

1. **따옴표 `"` 짝 맞추기.** 글자는 항상 `"..."` 안에 있어야 합니다. 내용 안에 따옴표를 쓰려면 `\"` 로 적습니다.
2. **항목 사이에 쉼표 `,`.** `{ ... }` 항목과 항목 사이에는 쉼표가 있어야 합니다.
   ```js
   { date: "2026-12", text: "새 뉴스" },   ← 쉼표 필수
   { date: "2026-09", text: "기존 뉴스" },
   ```
3. **괄호 `{ }` `[ ]` 는 지우지 않기.** 한 항목 전체를 복사할 때 여는 `{` 부터 닫는 `},` 까지 통째로 복사합니다.
4. **저장 인코딩은 UTF-8.** VS Code는 기본값이 UTF-8이라 신경 쓸 필요 없습니다. 한글이 깨지면 이것부터 확인합니다.

> **팁:** VS Code에서 빨간 물결 밑줄이 생기면 그 근처에 따옴표·쉼표·괄호 실수가 있다는 뜻입니다.

---

## 3. 자주 하는 수정

### 3-1. 뉴스 추가 — `js/data/site.js`

`news: [` 바로 아래, **맨 앞**에 한 줄 추가합니다 (최신이 위로).

```js
  news: [
    { date: "2026-12", text: "홍길동 군이 ○○학회에서 우수논문상을 수상하였습니다. 축하합니다!!", tag: "award" },
    { date: "2026-09", text: "김지혁 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
```

- `tag`: `award`(수상) · `paper`(논문) · `member`(구성원) · `notice`(공지) 중 하나
- 사진을 붙이려면 사진을 `assets/img/news/`에 넣고 `img: ["assets/img/news/파일명.jpg"]` 를 추가합니다.
  여러 장이면 `img: ["...a.jpg", "...b.jpg"]`
- 사진 설명은 `caption: "..."`, 기사 링크는 `link: "https://...", linkLabel: "관련 기사"`

### 3-2. 논문 추가 — `js/data/publications.js`

논문 종류별 배열의 **맨 앞**에 추가합니다.

| 배열 | 종류 |
|---|---|
| `"ij"` | 국제 저널 |
| `"ic"` | 국제 학회·워크숍 |
| `"dj"` | 국내 저널 |
| `"dc"` | 국내 학회·워크숍 |

예시 (`"ij": [` 바로 아래에 붙여 넣기):

```json
  {
   "authors": "G. D. Hong and Y.-S. Choi",
   "title": "논문 제목",
   "venue": "IEEE Transactions on ..., vol. 1, pp. 1-10, Dec. 2026",
   "year": 2026,
   "month": 12,
   "metrics": {},
   "link": "https://doi.org/10.1109/...",
   "id": "ij-45"
  },
```

- 이 파일은 키에도 따옴표가 붙는 형식입니다 (`"title":`). 기존 항목과 똑같이 맞춥니다.
- `metrics`: 보통 `{}`. IF·JCR처럼 해마다 바뀌는 지표는 갱신 부담 때문에 적지 않습니다. 학회 채택률처럼 바뀌지 않는 값만 `{ "AR": "25%" }` 처럼 적습니다.
- `link`: 원문 주소를 모르면 `null` (따옴표 없이) → "Google Scholar에서 찾기" 버튼이 대신 나옵니다.
- `id`: 그 배열의 기존 번호 중 가장 큰 숫자 + 1 (예: 맨 위가 `ij-44`면 `ij-45`).
- **저자 이름 표기를 구성원 정보와 같게 쓰면**(예: `D. H. Kim`) 그 학생의 개인 페이지에 논문이 자동으로 붙습니다.
- 공동 1저자는 이름 뒤에 `†` 를 붙입니다 (예: `"J. Y. Lee †, D. H. Kim †, and Y.-S. Choi"`).

### 3-3. 특허 추가 — `js/data/publications.js`

`"patent": [` 바로 아래, 맨 앞에 추가합니다.

```json
  {
   "inventors": ["최영석", "홍길동"],
   "title": "특허 제목 (한글)",
   "kind": "출원",
   "number": "10-2026-0000000",
   "date": "2026.12.15",
   "title_en": "Patent Title in English"
  },
```

- `kind`: `출원` 또는 `등록`
- 발명자 한글 이름이 구성원 이름과 같으면 개인 페이지에 자동 연결됩니다.

### 3-4. 새 구성원 추가 — `js/data/members.js`

1. 사진을 `assets/img/members/영문이름.jpg` 로 넣습니다 (세로 4:5 비율, 가로 600px 정도).
2. `students: [` 안에서 **같은 과정 학생 항목 하나를 통째로 복사**해 붙여 넣고 고칩니다.

```js
    {
      slug: "gil-dong-hong", ko: "홍길동", en: "Gil Dong Hong", group: "ms",
      degree: "M.S. Course", email: "gdhong@kw.ac.kr",
      photo: "assets/img/members/gil-dong-hong.jpg",
      education: [
        "B.E., Kwangwoon University (2020.03 ~ 2026.02)",
        "M.S. Course, Kwangwoon University (2026.03 ~ Present)"
      ],
      interests: ["Brain-Computer Interface", "Deep Learning"],
      links: { GitHub: "https://github.com/..." },
      authors: [{ p: "G\\.\\s?D\\.\\s?Hong" }]
    },
```

- `slug`: 영문 이름을 소문자와 `-`로 (개인 페이지 주소가 됩니다). **다른 사람과 겹치면 안 됩니다.**
- `group`: `phd`(박사·석박통합) · `ms`(석사) · `intern`(학부연구생)
- `links`: 없으면 이 줄을 지워도 됩니다.
- `authors`: 논문 저자 표기 패턴입니다. 다른 사람 것을 복사해서 이니셜과 성만 바꾸면 됩니다.
  `G. D. Hong`이면 `"G\\.\\s?D\\.\\s?Hong"` 처럼 적습니다. 잘 모르겠으면 비워 두고(`authors: []`) 나중에 채워도 됩니다.
- **랩장 표시**: 해당 학생 항목에 `role: "랩장",` 을 넣습니다. 랩장이 바뀌면 이 부분만 옮깁니다.

뉴스에 "○○○ 군이 합류하였습니다"도 함께 올리면 좋습니다 (3-1 참고).

### 3-5. 졸업 처리 — `js/data/members.js`

1. `students` 에서 해당 학생 항목을 통째로 잘라내기(`Ctrl+X`)
2. `alumni: [` 바로 아래에 붙여 넣기
3. `group: ...` 과 `degree` 를 지우고, 아래처럼 `degree`, `grad`, `now` 를 적습니다.

```js
      slug: "gil-dong-hong", ko: "홍길동", en: "Gil Dong Hong", degree: "M.S.", grad: "Feb. 2027", now: "삼성전자",
```

### 3-6. 갤러리 행사 추가 — `js/data/site.js`

1. `gallery` 안에서 `n:` 숫자 중 **가장 큰 값 + 1** 을 확인합니다 (현재 최대 27 → 새 행사는 `28`).
2. 사진 파일 이름을 `ev28-0.jpg`, `ev28-1.jpg`, `ev28-2.jpg` … 로 바꿔 `assets/img/gallery/` 에 넣습니다.
   (번호는 두 자리, 사진 번호는 0부터 시작)
3. `gallery: [` 바로 아래 맨 앞에 추가합니다.

```js
  gallery: [
    { id: "icassp-2027", title: "ICASSP 2027", date: "2027-05", desc: "IEEE ICASSP @ 장소", people: "홍길동 — Poster Session", imgs: 3, n: 28 },
```

- `id`: 영문 소문자와 `-` 로, 다른 행사와 겹치지 않게
- `imgs`: 사진 장수 (위 예시는 ev28-0 ~ ev28-2 이므로 3)

### 3-7. 강의 목록 — `js/data/site.js`

새 학기가 시작되면 `courses: [` 맨 앞에 추가하고, **이전 학기 줄의 `current: true,` 를 지웁니다.**

```js
    { year: 2027, term: "Spring", current: true, list: ["디지털신호처리 (Digital Signal Processing)", "과목명 (English) · Graduate"] },
```

### 3-8. 연구 과제 — `js/data/site.js`

`projects` 의 `ongoing`(진행 중) / `completed`(종료) 에 `[과제명, 역할, 기간, 지원기관]` 순서로 적습니다.
과제가 끝나면 그 줄을 `completed` 맨 앞으로 옮깁니다.

```js
      ["과제명", "연구책임자", "2027.03.01 – 2030.02.28", "한국연구재단"],
```

### 3-9. 학회 마감일 — `js/data/conferences.js`

`upcoming` 에 기존 학회 줄을 복사해 추가합니다. 정렬, 한국시간 변환, D-day 계산은 자동입니다.

- 마감 시각은 시간대까지 적습니다: AoE는 `"2027-05-21T23:59:59-12:00"`, 한국시간은 `"2027-05-21T23:59:59+09:00"`
- 마감일이 아직 안 나왔으면 `deadline: ""`, `tz: ""`, `status: "tba"` → 화면에 '미공지'로 표시
- 발표되면 날짜를 채우고 `status: "confirmed"`
- 연구실 주요 학회면 `lab: true` → ★ 표시
- 파일 맨 위 `updated: "..."` 날짜도 고쳐 주세요.
- **Top-tier 표시:** 같은 파일 위쪽 `ranks` 에 등급을 적습니다. `core: "A*"` 인 학회는 자동으로 **Top-tier** 배지가 붙습니다.
  예: `NeurIPS: { core: "A*", ccf: "A" }`. 등급이 없는 학회(국내 학회 등)는 적지 않으면 됩니다.

**주요 저널 — `js/data/journals.js`**

- `list` 에 기존 저널 항목을 복사해 추가합니다. IF 높은 순 정렬은 자동입니다.
- `IF` 는 해마다(보통 6월) 바뀝니다. 저널 공식 페이지에서 확인해 고치고, 출처를 `ifSrc` 에 적어 주세요.
- `match` 에 저널 이름 일부를 적으면, 연구실 논문 목록에서 그 저널에 낸 논문 수를 세어 '연구실 게재 N편'과 ★를 자동으로 붙입니다.
- 특집호(special issue)는 `special` 에 제목·마감일·링크를 적습니다. 마감이 지나면 화면에서 자동으로 사라집니다.

### 3-10. 홈 첫 화면 사진 바꾸기

1. 새 사진을 `assets/img/group.jpg` 라는 이름으로 덮어씁니다 (가로 1600~1920px, 가로로 긴 사진 권장).
2. `js/data/site.js` 의 `cover` 줄에서 `caption`(사진 설명)을 고칩니다.

```js
  cover: { img: "assets/img/group.jpg", caption: "2026 대한전자공학회 하계종합학술대회, 제주" },
```

### 3-11. 모집 안내·소개 문구·연락처 — `js/data/site.js`

- 홈 사진 위 파란 띠의 모집 문구: `recruit: "..."`
- 홈 소개 문구: `intro: [ "첫째 줄", "둘째 줄" ]` — 항목 하나가 한 줄로 시작합니다. 줄을 나누고 싶은 곳에서 항목을 나누세요.
  `뇌-기계`처럼 `-`로 이어진 단어는 중간에서 줄이 바뀌지 않습니다.
- 연락처 페이지: `contact: { ... }` 안의 각 항목
- 맨 아래(푸터)의 주소·전화번호는 `index.html` 의 `<footer>` 부분을 직접 고칩니다.

---

## 4. 사진 넣을 때

| 용도 | 위치 | 권장 크기 |
|---|---|---|
| 홈 첫 화면 | `assets/img/group.jpg` | 가로 1600~1920px |
| 구성원 | `assets/img/members/` | 세로 4:5, 가로 600px |
| 뉴스 | `assets/img/news/` | 가로 1200px 이하 |
| 갤러리 | `assets/img/gallery/evNN-k.jpg` | 가로 1600px 이하 |

- 휴대폰 원본(수 MB)을 그대로 올리면 홈페이지가 느려집니다. **한 장에 1MB 이하**로 줄여 주세요.
  Windows 기본 "사진" 앱에서 사진을 연 뒤 **… → 이미지 크기 조정**으로 줄일 수 있습니다.
- 파일 이름은 **영문 소문자, 숫자, `-`** 만 씁니다 (한글·공백 금지). 확장자는 `.jpg` 로 통일합니다.
- 코드에 적는 경로와 실제 파일 이름이 **대소문자까지 정확히** 같아야 합니다 (`Photo.JPG` ≠ `photo.jpg`).

---

## 5. 문제가 생겼을 때

| 증상 | 원인과 해결 |
|---|---|
| 화면이 하얗게 나옴 | 방금 고친 곳의 따옴표·쉼표·괄호 실수. `Ctrl+Z` 로 되돌리거나 백업 폴더의 파일로 바꿔 넣기 |
| 고쳤는데 그대로임 | 저장 안 했거나 브라우저 캐시. `Ctrl+S` 후 브라우저에서 `Ctrl+F5` |
| 사진이 안 나옴(깨진 아이콘) | 경로·파일 이름 오타, 대소문자 불일치, 확장자(.jpeg/.png) 불일치 |
| 한글이 깨짐 | 파일을 UTF-8로 다시 저장 (VS Code 오른쪽 아래 인코딩 표시 클릭 → "인코딩하여 저장" → UTF-8) |
| 논문이 개인 페이지에 안 붙음 | 논문의 저자 표기와 `members.js` 의 `authors` 패턴이 다름. 기존 논문의 저자 표기를 그대로 따라 쓰기 |

**정확한 오류 위치 찾기:** 브라우저에서 `F12` → **Console** 탭을 열면 빨간 글씨로
`site.js:123` 처럼 문제가 있는 파일과 줄 번호가 나옵니다. 그 줄과 바로 윗줄을 확인하세요.

---

## 6. 수정 후 체크리스트

- [ ] 브라우저에서 `Ctrl+F5` 로 새로고침해 고친 페이지를 직접 확인했다
- [ ] 홈, Members, Publications 등 다른 메뉴도 정상적으로 열린다
- [ ] 새 사진이 제대로 보이고, 용량이 1MB 이하다
- [ ] 백업 폴더를 남겨 두었다
- [ ] 공개 주소에서도 1~2분 뒤 반영된 것을 확인했다 (7장)

---

## 7. 수정한 내용을 공개 홈페이지에 반영하기

홈페이지는 GitHub Pages로 공개되어 있습니다.

- 공개 주소: https://neuro-ai-lab.github.io/Lab-Homepage/
- 저장소: https://github.com/Neuro-AI-Lab/Lab-Homepage

저장소의 `main` 브랜치에 변경이 올라가면 **1~2분 뒤 공개 주소에 자동 반영**됩니다.
수정하려면 Neuro-AI-Lab 조직 멤버로서 이 저장소에 쓰기 권한이 있어야 합니다.

### 방법 A. GitHub 웹에서 바로 고치기 (글자 몇 개, 뉴스 한 줄 등)

1. 저장소에서 고칠 파일(예: `js/data/site.js`)을 엽니다.
2. 오른쪽 위 연필 아이콘(**Edit this file**)을 누릅니다.
3. 2장의 규칙대로 고친 뒤 **Commit changes…** 를 누르고, 무엇을 바꿨는지 한 줄로 적어 커밋합니다.
4. 1~2분 뒤 공개 주소에서 `Ctrl+F5` 로 확인합니다.

- 사진은 폴더(예: `assets/img/news`)로 들어가 **Add file → Upload files** 로 올립니다.
- 여러 파일을 한 번에 고치려면 저장소 화면에서 키보드 **`.`** 을 누르면 브라우저 안에서 VS Code가 열립니다.
- 웹에서 고치면 미리 볼 수 없으므로, 큰 수정은 방법 B로 내 컴퓨터에서 확인한 뒤 올립니다.

### 방법 B. 내 컴퓨터에서 고치고 올리기 (여러 파일, 사진 여러 장)

처음 한 번만:
```
git clone https://github.com/Neuro-AI-Lab/Lab-Homepage.git
```

매번:
```
git pull                       # 다른 사람이 고친 최신 내용 받기 (작업 전에 꼭)
# ... 파일 수정, index.html로 확인 ...
git add -A
git commit -m "뉴스 추가: ○○○ 수상"
git push
```

- `git push` 에서 401·403 오류가 나면 Windows에 저장된 GitHub 로그인이 다른 계정인 경우입니다.
  GitHub CLI(`gh`)가 있으면 `gh auth login` 후 `gh auth setup-git` 을 한 번 실행하면 해결됩니다.
- 실수로 올렸더라도 저장소의 **History** 에서 이전 버전을 볼 수 있고, 되돌릴 수 있습니다. 그래서 git으로 관리하면 백업 폴더는 따로 만들지 않아도 됩니다.

### 배포가 잘 됐는지 확인

저장소의 **Actions** 탭에서 `pages build and deployment` 가 초록색 체크면 반영된 것입니다.
빨간색 X면 눌러서 오류 내용을 보거나, 방금 커밋을 되돌립니다.
