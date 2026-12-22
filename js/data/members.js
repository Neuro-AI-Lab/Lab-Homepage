/* 구성원 데이터 — 기존 Google Sites(Members / Students / Alumni / 개인 성과 페이지) 기준.
 *
 * authors: 논문 저자 표기 패턴(정규식 문자열). 논문 데이터(publications.js)의 저자 문자열과 비교해
 *          개인 페이지의 논문 목록을 자동으로 만듭니다. from/to 로 연도 범위를 제한할 수 있습니다.
 * ko:      특허 발명자(한글 이름) 매칭에도 사용됩니다.
 * verify:  저자 매칭이 추정인 경우 메모 — 연구실에서 확인 후 지워주세요.
 */
window.LAB_MEMBERS = {
  professor: {
    slug: "young-seok-choi",
    ko: "최영석",
    en: "Young-Seok Choi",
    title: "Young-Seok Choi, Ph.D.",
    position: "Professor",
    affiliation: "Department of Electronics and Communications Engineering, Kwangwoon University",
    email: "yschoi@kw.ac.kr",
    tel: "+82-2-940-5186",
    office: "참빛관 807-1호 (Office 807-1, Chambit Hall)",
    photo: "assets/img/members/young-seok-choi.jpg",
    photoWide: "assets/img/members-header-0.jpg",
    authors: [{ p: "Y\\.?\\s?-?\\.?\\s?-?S\\.?\\s?Choi|YS Choi|최영석" }],
    education: [
      "Ph.D. (2007) in Electronics and Computer Engineering, Pohang University of Science and Technology (POSTECH)",
      "B.S. (2000) in Electronics, Communications, and Radio Engineering, Hanyang University"
    ],
    experience: [
      ["2020 – Present", "Professor, Dept. Electronics and Communications Engineering, Kwangwoon University"],
      ["2022 – 2023", "Visiting Scholar, Dept. Bioengineering, UC San Diego (UCSD)"],
      ["2016 – 2020", "Associate Professor, Dept. Electronics and Communications Engineering, Kwangwoon University"],
      ["2012 – 2016", "Assistant Professor, Dept. Electronics Engineering, Gangneung-Wonju National University"],
      ["2010 – 2012", "Senior Research Engineer, Div. Convergence Technology, Electronics and Telecommunications Research Institute (ETRI)"],
      ["2007 – 2010", "Postdoctoral Fellow, Dept. Biomedical Engineering, Johns Hopkins School of Medicine"],
      ["2007", "Postdoctoral Fellow, Institute of Future Information Technology, POSTECH"]
    ]
  },

  /* 재학생 — group: phd | ms | intern (기존 홈페이지 표기 그대로) */
  students: [
    {
      slug: "dae-hyeon-kim", ko: "김대현", en: "Dae Hyeon Kim", group: "phd",
      degree: "M.S./Ph.D. Integrated Course", email: "dhkim1016@kw.ac.kr",
      photo: "assets/img/members/dae-hyeon-kim.jpg",
      education: [
        "B.E., Kwangwoon University (2016.03 ~ 2022.02)",
        "Research Intern, Korea Institute of Science and Technology (KIST) (2020.12 ~ 2021.02)",
        "M.S./Ph.D. Integrated Course, Kwangwoon University (2022.03 ~ Present)"
      ],
      interests: ["Multimodal Learning", "Graph Representation Learning", "Biomedical Engineering"],
      links: {
        Profile: "https://dhkim-kr.github.io/",
        "Google Scholar": "https://scholar.google.com/citations?user=CcqJMb0AAAAJ&hl=en",
        GitHub: "https://github.com/dhkim-kr/",
        LinkedIn: "https://www.linkedin.com/in/dhkim-kr/"
      },
      authors: [{ p: "D\\.\\s?H\\.?\\s?Kim" }, { p: "D\\.-H\\.\\s?Kim" }]
    },
    {
      slug: "min-seok-lee", ko: "이민석", en: "Min Seok Lee", group: "phd", role: "랩장",
      degree: "M.S./Ph.D. Integrated Course", email: "msl@kw.ac.kr",
      photo: "assets/img/members/min-seok-lee.jpg",
      education: [
        "B.E., Kwangwoon University (2017.03 ~ 2023.02)",
        "M.S./Ph.D. Integrated Course, Kwangwoon University (2024.03 ~ Present)"
      ],
      interests: ["Graph Neural Network (GNN)", "Foundation Model", "Multimodal Biosignal AI"],
      links: {
        "Google Scholar": "https://scholar.google.com/citations?user=uQDaKE4AAAAJ",
        GitHub: "https://github.com/msl-AI",
        LinkedIn: "https://www.linkedin.com/in/mslmsl/"
      },
      authors: [{ p: "M\\.\\s?S\\.\\s?Lee" }]
    },
    {
      slug: "seo-hyun-jho", ko: "조서현", en: "Seo Hyun Jho", group: "ms",
      degree: "M.S. Course", email: "jsh0321@kw.ac.kr",
      photo: "assets/img/members/seo-hyun-jho.jpg",
      education: [
        "B.E., Kwangwoon University (2019.03 ~ 2025.02)",
        "M.S. Course, Kwangwoon University (2025.03 ~ Present)"
      ],
      interests: ["Non-contact Vital Signal Estimation", "Signal Processing", "Representation Learning"],
      authors: [{ p: "S\\.\\s?H\\.\\s?Jho" }]
    },
    {
      slug: "joon-young-lee", ko: "이준영", en: "Joon Young Lee", group: "ms",
      degree: "M.S. Course", email: "leejykw2025@kw.ac.kr",
      photo: "assets/img/members/joon-young-lee.jpg",
      education: [
        "B.E., Kyungnam University (2020.03 ~ 2025.02)",
        "M.S. Course, Kwangwoon University (2025.03 ~ Present)"
      ],
      interests: ["Biosignal Processing", "Machine Learning"],
      authors: [{ p: "J\\.\\s?-?\\s?Y\\.\\s?Lee" }]
    },
    {
      slug: "seung-won-kim", ko: "김승원", en: "Seung Won Kim", group: "ms",
      degree: "M.S. Course", email: "ksw2001@kw.ac.kr",
      photo: "assets/img/members/seung-won-kim.jpg",
      education: [
        "B.E., Kwangwoon University (2020.03 ~ 2026.02)",
        "M.S. Course, Kwangwoon University (2026.03 ~ Present)"
      ],
      interests: ["Brain-Computer Interface"],
      authors: [{ p: "S\\.\\s?W\\.\\s?Kim" }]
    },
    {
      slug: "ji-hyeok-kim", ko: "김지혁", en: "Ji Hyeok Kim", group: "ms",
      degree: "M.S. Course", email: "",
      photo: "assets/img/members/ji-hyeok-kim.jpg",
      education: [
        "B.E., Hankuk University of Foreign Studies (2020.03 ~ 2026.02)",
        "M.S. Course, Kwangwoon University (2026.09 ~ Present)"
      ],
      interests: ["Signal Processing", "Machine Learning"],
      authors: [{ p: "J\\.\\s?H\\.\\s?Kim", from: 2026 }]
    },
    {
      slug: "tae-woo-kim", ko: "김태우", en: "Tae Woo Kim", group: "intern",
      degree: "Undergraduate Intern", email: "danielkim9230@naver.com",
      photo: "assets/img/members/tae-woo-kim.jpg",
      education: ["B.E., Kwangwoon University (2021.03 ~ Present)"],
      interests: ["Signal Processing", "Machine Learning"],
      links: {
        GitHub: "https://github.com/danielkim717",
        LinkedIn: "https://www.linkedin.com/in/%ED%83%9C%EC%9A%B0-%EA%B9%80-1208a8425/"
      },
      authors: [{ p: "T\\.\\s?W\\.\\s?Kim" }]
    }
  ],

  /* Researcher — 기존 홈페이지에 등록된 인원 없음 */
  researchers: [],

  /* 졸업생 — 기존 Alumni 페이지 순서 그대로 */
  alumni: [
    {
      slug: "jae-hyuk-son", ko: "손재혁", en: "Jae Hyuk Son", degree: "M.S.", grad: "Aug. 2026", now: "",
      photo: "assets/img/members/jae-hyuk-son.jpg",
      education: ["B.E., Kwangwoon University (2016.03 ~ 2023.02)", "M.S., Kwangwoon University (2024.09 ~ 2026.08)"],
      interests: ["Non-contact Vital Signal Estimation", "Natural Language Processing (NLP)"],
      authors: [{ p: "J\\.\\s?H\\.\\s?Son" }]
    },
    {
      slug: "chae-min-kim", ko: "김채민", en: "Chae-Min Kim", degree: "M.S.", grad: "Feb. 2026", now: "",
      photo: "assets/img/members/chae-min-kim.jpg",
      education: ["B.S., Kwangwoon University (2017.03 ~ 2023.02)", "M.S., Kwangwoon University (2023.03 ~ 2026.02)"],
      interests: ["Non-contact Vital Signal Estimation", "Biosignal Processing", "Machine Learning", "Graph Neural Network (GNN)"],
      authors: [{ p: "C\\.-M\\.\\s?Kim" }]
    },
    {
      slug: "dong-hyuk-lee", ko: "이동혁", en: "Dong Hyuk Lee", degree: "M.S.", grad: "Feb. 2026", now: "Medical AI",
      photo: "assets/img/members/dong-hyuk-lee.jpg",
      education: ["B.S., Hansung University (2020.03 ~ 2024.02)", "M.S., Kwangwoon University (2024.03 ~ 2026.02)"],
      interests: ["Non-contact Vital Signal Estimation", "Natural Language Processing (NLP)", "Image Processing"],
      authors: [{ p: "D\\.-H\\.\\s?Lee" }, { p: "D\\.\\s?H\\.\\s?Lee" }]
    },
    {
      slug: "sung-soo-park", ko: "박성수", en: "Sung Soo Park", degree: "M.S.", grad: "Feb. 2025", now: "기산전자",
      photo: "assets/img/members/sung-soo-park.jpg",
      education: ["A.S., Dongyang Mirae University (2015.03 ~ 2019.02)", "B.S., Dongyang Mirae University (2019.03 ~ 2020.02)", "M.S., Kwangwoon University (2023.03 ~ 2025.02)"],
      interests: ["Spiking Neural Network (SNN)", "Natural Language Processing (NLP)", "Automatic Speech Recognition (ASR)"],
      authors: [{ p: "S\\.\\s?S\\.\\s?Park" }, { p: "박성수" }]
    },
    { slug: "hyun-kyu-lee", ko: "이현규", en: "", degree: "Ph.D.", grad: "Aug. 2022", now: "비트센싱", authors: [{ p: "H\\.\\s?K\\.\\s?Lee" }] },
    { slug: "jin-hwan-kim", ko: "김진환", en: "", degree: "M.S.", grad: "Feb. 2022", now: "KT", authors: [{ p: "J\\.-H\\.\\s?Kim" }] },
    { slug: "jin-oh-park", ko: "박진오", en: "", degree: "M.S.", grad: "Feb. 2020", now: "", authors: [{ p: "J\\.-?O\\.\\s?Park" }] },
    {
      slug: "ji-hak-lee", ko: "이지학", en: "", degree: "M.S.", grad: "Feb. 2020", now: "LG전자",
      authors: [{ p: "J\\.-H\\.\\s?Lee", from: 2018 }, { p: "J\\.\\s?H\\.\\s?Lee", from: 2026 }]
    },
    { slug: "dae-young-lee", ko: "이대영", en: "", degree: "M.S.", grad: "Aug. 2019", now: "HL Klemove", authors: [{ p: "D\\.-Y\\.\\s?Lee" }] },
    { slug: "seung-rok-oh", ko: "오승록", en: "", degree: "M.S.", grad: "Aug. 2019", now: "비트센싱", authors: [{ p: "S\\.\\s?R\\.\\s?Oh" }, { p: "^S\\. Oh\\b" }] },
    { slug: "eun-jung-shin", ko: "신은정", en: "", degree: "M.S.", grad: "Feb. 2018", now: "", authors: [{ p: "E\\.-?J\\.\\s?Shin" }] }
  ]
};
