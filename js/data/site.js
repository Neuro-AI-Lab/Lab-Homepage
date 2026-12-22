/* 홈페이지 본문 데이터 — 기존 Google Sites 각 메뉴의 내용을 그대로 옮김.
 * 수정은 이 파일에서 하면 화면에 바로 반영됩니다. */
window.LAB_SITE = {
  name: "NeuroAI Lab",
  fullName: "Neuroengineering and Artificial Intelligence Laboratory",
  nameKo: "신경공학 및 인공지능 연구실",
  dept: "Department of Electronics and Communications Engineering, Kwangwoon University",
  deptKo: "광운대학교 전자통신공학과",
  github: "https://github.com/Neuro-AI-Lab",
  legacySite: "https://sites.google.com/view/neuroailab/home",
  /* 홈 소개 문구 — 기존 홈페이지 Research 메뉴의 연구 분야를 바탕으로 작성 */
  /* 배열의 한 항목이 한 줄로 시작합니다 (줄을 나누고 싶은 곳에서 항목을 나누세요) */
  intro: [
    "뇌파와 생체신호를 분석하는 신호처리·머신러닝 기법을 연구하고,",
    "이를 뇌-기계 인터페이스, 헬스케어, 인간-기계 상호작용에 적용합니다."
  ],
  recruit: "석사, 석박사통합, 박사과정 학생과 학부연구생을 모집합니다. 관심 있는 학생은 이메일로 연락 주세요.",
  /* 홈 첫 화면 사진: assets/img/group.jpg 파일만 바꾸면 교체됩니다 (2026 하계 대한전자공학회 단체 사진) */
  /* 연구실 이름 뒤 뇌 그림: "bg"(글자 뒤 배경), ""(없음) */
  lockupArt: "bg",
  cover: { img: "assets/img/group.jpg", caption: "2026 대한전자공학회 하계종합학술대회, 제주" },

  contact: {
    professor: "Prof. Young-Seok Choi (최영석 교수)",
    office: "Prof. Office: 807-1, Chambit Hall, Kwangwoon University, 20 Kwangwoon-ro, Nowon-gu, Seoul 01897",
    officeKo: "서울특별시 노원구 광운로 20 광운대학교 참빛관 807-1호",
    lab: "Research Lab: 812-1 (Lab 1) and 809 (Lab 2), Chambit Hall, Kwangwoon University, 20 Kwangwoon-ro, Nowon-gu, Seoul 01897",
    labKo: "서울특별시 노원구 광운로 20 광운대학교 참빛관 812-1호 (Lab 1), 809호 (Lab 2)",
    tel: "+82-2-940-5186",
    email: "yschoi@kw.ac.kr",
    map: "https://maps.google.com/maps?q=37.619228,127.060897&z=17&hl=ko&output=embed",
    mapLink: "https://maps.google.com/?q=37.619228,127.060897"
  },

  research: {
    interests: [
      ["Brain-Machine Interface", "뇌-기계 인터페이스", "Brain-Computer Interface", "뇌-컴퓨터 인터페이스"],
      ["Neural Signal Processing", "신경신호처리", "Biomedical Signal Processing", "생체신호처리"],
      ["Neural Information Processing", "신경정보처리", "Machine Learning", "머신러닝"],
      ["Healthcare Solution", "헬스케어 솔루션"],
      ["Human-Machine Interaction", "인간-기계 상호작용"]
    ],
    figure: "assets/img/research-fig-0.jpg",
    topics: [
      { en: "Brain-Machine Interface", ko: "뇌-기계 인터페이스", icon: "brain", items: [
        ["Noninvasive/invasive brain-machine interface", "비침습/침습형 뇌-기계 인터페이스"],
        ["Brain diagnosis/prognosis", "뇌 진단/예후 예측"],
        ["Neural biometrics", "신경 개인인증 기술"],
        ["Neural prostheses", "신경 보철기술"]
      ]},
      { en: "Neural Signal Processing, Biomedical Signal Processing", ko: "신경신호처리, 생체신호처리", icon: "wave", items: [
        ["Signal processing algorithm for analyzing neural/biomedical signals", "신경/생체신호처리 알고리즘"],
        ["Statistical signal processing, Information theory, Compressed sensing", "통계 신호처리, 정보이론, 압축센싱"],
        ["Functional/effective connectivity of neural systems", "신경계 기능 연결분석"],
        ["Multiway/Multivariate analysis of biomedical signals", "다변량 분석"],
        ["EEG, EMG, ECG, PPG analysis", "뇌파, 근전도, 심전도, 광전용적맥파 분석"]
      ]},
      { en: "Machine Learning", ko: "머신러닝", icon: "network", items: [
        ["Machine learning for signal processing", "신호처리용 머신러닝"],
        ["Deep learning algorithms and applications", "딥러닝 알고리즘 및 응용"],
        ["Brain-inspired machine learning", "뇌기능 모사 머신러닝"]
      ]},
      { en: "Human-Machine Interaction", ko: "인간-기계 상호작용", icon: "hand", items: [
        ["Internet of Things and Humans", "사물-인간 인터넷"],
        ["Wearable human monitoring", "웨어러블 기기 기반 모니터링"],
        ["Wireless body monitoring", "무선 생체 모니터링"],
        ["Healthcare solutions", "헬스케어 솔루션"]
      ]}
    ]
  },

  /* Research Projects — [과제명, 역할, 기간, 지원기관] */
  projects: {
    ongoing: [
      ["정신-대사 복합질병의 인과추론 및 초조기 예측을 위한 뉴로-바이오 하이브리드 AI 기술 개발", "공동연구원", "2026.04.01 – 2033.12.31", "한국연구재단"],
      ["감정 감성 AI 모델 생성 학습데이터셋 구축 기술 개발", "연구책임자", "2026.04.01 – 2028.12.31", "정보통신기획평가원"],
      ["인간-기기 인과적 공명 학습을 위한 이중 스트림 경량 상호작용 파운데이션 모델 개발", "연구책임자", "2026.03.01 – 2029.02.29", "한국연구재단"],
      ["물질중독환자의 행동패턴분석을 통한 실시간 개인맞춤형 갈망중재기술 개발", "세부 연구책임자", "2024.04.01 – 2028.12.31", "한국연구재단"],
      ["인간의 신경계를 모사한 뉴로모픽 칩 설계 기술 및 뉴로 컴퓨팅 플랫폼 연구개발", "세부 연구책임자", "2022.07.01 – 2029.12.31", "정보통신기획평가원"]
    ],
    completed: [
      ["AI 기반 얼굴영상 비접촉식 바이탈 신호 측정 기술 개발 및 제품 상용화", "세부 연구책임자", "2025.05.01 – 2025.12.31", "중소기업기술정보진흥원"],
      ["비대면 환경 사용자의 정량적 감정-감성 평가모델 개발 및 양방향 디지털 콘텐츠 적용 사용화", "세부 연구책임자", "2023.04.01 – 2025.12.31", "정보통신기획평가원"],
      ["얼굴 영상 기반 비접촉식 바이탈 사인 측정 및 응용 솔루션 개발", "연구책임자", "2022.06.01 – 2025.02.28", "한국연구재단"],
      ["단일 리드 ECG 신호 분석을 통한 부정맥 검출 알고리즘 개발", "", "2024.09.01 – 2024.12.31", "홈즈에이아이"],
      ["디지털 헬스케어를 위한 블록체인 융합 원격임상시험 서비스 개발", "세부 연구책임자", "2022.07.01 – 2024.12.31", "과학기술일자리진흥원"],
      ["파편화된 데이터의 적극 활용을 위한 시계열 기반 통합 플랫폼 기술 개발", "세부 연구책임자", "2021.04 – 2023.12", "과학기술정보통신부"],
      ["다중 모달 생체신호 기반 시각 인지 및 시각 상상으로 유도된 묵시적 감정 인식 모델 개발", "연구책임자", "2019.06 – 2022.02", "한국연구재단"],
      ["테니스 트레이닝 솔루션 개발", "연구책임자", "2021.10 – 2021.12", "삼성전자"],
      ["멀티모달 데이터 기반 한국어 폭력 상황 감지를 위한 AI 기술 개발", "연구책임자", "2021.01 – 2021.12", "과학기술정보통신부"],
      ["한국어 음성 대화 기반 다양한 위협 상황 판단을 위한 인공지능 기술 개발", "연구책임자", "2020.07 – 2020.12", "과학기술정보통신부"],
      ["UHD 방송 환경에서 콘텐츠에 대한 시청자의 반응 및 의도 기반 미디어 인터랙션 기술", "공동연구책임자", "2018.07 – 2020.12", "과학기술정보통신부"],
      ["뇌전도 기반 복합 촉각자극 인지 분석 및 촉각 인지증강 인체 유효성 검증", "연구책임자", "2019.07 – 2019.12", "한국연구재단"],
      ["뇌전증 발작 조기 예측의 난제해결을 위한 다중 신경정보처리 및 적응 기계학습 융합 솔루션 개발", "연구책임자", "2016.11 – 2019.10", "한국연구재단"],
      ["사람-사물간 자율적 인터랙션을 위한 사람의 내/외재적 의도 인식 기술개발", "연구책임자", "2017.04 – 2018.12", "과학기술정보통신부"],
      ["콘텐츠에 대한 시청자의 반응 및 의도 기반 인터랙티브 미디어 기술", "공동연구책임자", "2017.04 – 2017.12", "과학기술정보통신부"],
      ["전역 허혈성 뇌손상 진단 및 치료를 위한 멀티모달 뇌신호처리 기술 개발", "연구책임자", "2012.05 – 2015.04", "한국연구재단"]
    ]
  },

  challenges: {
    ongoing: [],
    completed: [
      { name: "NeuroTruth", desc: "멀티모달 생체-언어 불일치(Bio-Linguistic Incongruence) 디코딩 기반 알코올 사용장애 갈망 실시간 탐지 및 능동 개입(Closed-loop) 에이전트", period: "2026.03.26 ~ 2026.08.24", host: "과학기술정보통신부 - 전국민 AI 경진대회 (AI Champion)", link: "https://github.com/Neuro-AI-Lab/neurotruth" },
      { name: "NeuroSync", desc: "다중 국산 거대언어모델(LLM) 오케스트레이션 기반 정신건강 진료 전(Pre-clinical) Handoff 및 의료기관 라우팅 시스템", period: "2026.03.26 ~ 2026.08.24", host: "과학기술정보통신부 - 전국민 AI 경진대회 (AI Champion)" },
      { name: "인공지능 그랜드 챌린지 (4차 대회)", desc: "음성인지 부문. 1차 대회 5위 (2020.08), 2차 대회 3위 및 과학기술정보통신부 장관상 (2020.12)", period: "2020", host: "과학기술정보통신부", link: "https://www.kw.ac.kr/ko/life/newsletter.jsp?BoardMode=view&DUID=34954&tpage=1" }
    ]
  },

  /* News — 기존 Board > News 전체. img: 첨부 이미지 */
  news: [
    { date: "2026-09", text: "김지혁 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2026-06", text: "이민석 군이 2026 AI서울테크 연구지원사업 박사과정 장학금에 선정되었습니다. 축하합니다!!", tag: "award" },
    { date: "2026-03", text: "김승원 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2025-11", text: "신산업융합형임베디드시스템전문인력양성사업 성과활용워크샵에서 조서현 학생이 발표하여 최우수상을 수상하였습니다. 축하합니다!!", tag: "award", img: ["assets/img/news/news-0.jpg"] },
    { date: "2025-11", text: "손재혁 군의 논문이 WACV 2026 학회에 accept 되었습니다. Congratulations!!", tag: "paper" },
    { date: "2025-03", text: "조서현, 이준영 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2024-09", text: "손재혁 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2024-05", text: "김대현, 이민석, 이동혁, 김채민, 박성수, 손재혁 - 2024년 대한의용생체공학회 춘계학술대회 우수 포스터 논문상 수상", tag: "award", img: ["assets/img/news/news-1.jpg"] },
    { date: "2024-03", text: "이동혁 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2024-03", text: "이민석 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2023-03", text: "박성수 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2023-03", text: "김채민 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2022-03", text: "김대현 군이 NeuroAI lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2021", text: "연구실의 명칭을 Neural Information and Signal Processing (NISP)에서 Neuroengineering and Artificial Intelligence (NeuroAI)로 변경하였습니다.", tag: "notice" },
    { date: "2020-12", text: "NISP LAB이 과학기술정보통신부에서 주최하는 인공지능 그랜드 챌린지 4차 대회에서 2차 음성인지 부분에서 3위로 입상하였습니다. (수상 격: 과학기술정보통신부 장관상)", tag: "award",
      link: "https://www.kw.ac.kr/ko/life/newsletter.jsp?BoardMode=view&DUID=34954&tpage=1", linkLabel: "관련 기사", img: ["assets/img/news/news-2.jpg", "assets/img/news/news-3.jpg"] },
    { date: "2020-08", text: "NISP LAB이 과학기술정보통신부에서 주최하는 인공지능 그랜드 챌린지 4차 대회에서 1차 음성인지 부분에서 5위로 입상하였습니다.", tag: "award", img: ["assets/img/news/news-4.jpg", "assets/img/news/news-5.jpg"] },
    { date: "2020-01", text: "김진환 군이 NISP lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2019-09", text: "이지학, 이현규 - 제29회 신호처리 합동 학술대회 우수논문상 수상", tag: "award", img: ["assets/img/news/news-6.jpg"], caption: "제29회 신호처리 합동 학술대회 우수논문상 수상 (이지학)" },
    { date: "2019-06", text: "오승록, 이대영 - 2019 한국컴퓨터종합학술대회 (KCC 2019) 우수논문상 수상", tag: "award", img: ["assets/img/news/news-7.jpg"], caption: "KCC 2019 학회 우수논문상 수상 (오승록, 이대영)" },
    { date: "2019-01", text: "박진오 군이 NISP lab에 합류하였습니다. Welcome!", tag: "member" },
    { date: "2018-07", text: "학부연구생 이대영 - 2018 한국컴퓨터종합학술대회 (KCC 2018) 학부생부문 장려상 수상", tag: "award" },
    { date: "2018-01", text: "이지학, 이대영, 오승록 군이 NISP lab에 합류하였습니다. Welcome!", tag: "member" }
  ],

  /* Courses — 기존 Courses 페이지 */
  courses: [
    { year: 2026, term: "Fall", current: true, list: ["신호 및 시스템 (Signals and Systems)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "고급머신러닝 (Advanced Machine Learning) · Graduate"] },
    { year: 2026, term: "Spring", list: ["기초전자회로실험1 (Basic Electronic Circuit Lab 1)", "디지털신호처리 (Digital Signal Processing)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "뉴로모픽 인텔리전스 (Neuromorphic Intelligence) · Graduate"] },
    { year: 2025, term: "Fall", list: ["신호 및 시스템 (Signals and Systems)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "기계학습특론 (Machine Learning Special Topics) · Graduate"] },
    { year: 2025, term: "Spring", list: ["기초전자회로실험1 (Basic Electronic Circuit Lab 1)", "디지털신호처리 (Digital Signal Processing)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "신경공학 (Neuroengineering) · Graduate"] },
    { year: 2024, term: "Fall", list: ["신호 및 시스템 (Signals and Systems)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "딥러닝특론 (Deep Learning Special Topics) · Graduate"] },
    { year: 2024, term: "Spring", list: ["기초전자회로실험1 (Basic Electronic Circuit Lab 1)", "디지털신호처리 (Digital Signal Processing)", "KW-VIP (Kwangwoon-Vertically Integrated Project)", "생체신호처리 (Biosignal Processing) · Graduate"] },
    { year: 2023, term: "Fall", list: ["신호 및 시스템 (Signals and Systems)", "자연어처리 (Natural Language Processing) · Graduate"] },
    { year: 2023, term: "Spring", list: ["Sabbatical Leave at the University of California San Diego (UCSD)"] },
    { year: 2022, term: "Fall", list: ["Sabbatical Leave at the University of California San Diego (UCSD)"] },
    { year: 2022, term: "Spring", list: ["디지털 신호처리 (Digital Signal Processing)", "기계학습특론 (Advanced Machine Learning) · Graduate"] },
    { year: 2021, term: "Fall", list: ["신호 및 시스템 (Signals and Systems)", "경력개발과취업전략 (Career Development and Employment Strategy)", "머신러닝수학 (Machine Learning Math) · Graduate"] },
    { year: 2021, term: "Spring", list: ["전자통신공학 개론 (Introduction to Electronics and Communications Engineering)", "디지털 신호처리 (Digital Signal Processing)", "생체신호처리 (Biomedical Signal Processing) · Graduate"] },
    { year: 2020, term: "Fall", list: ["진로 탐색 및 설계 (Career Exploration and Design)", "신호 및 시스템 (Signals and Systems)", "전자회로실험2 (Electronic Circuits Experiment 2)", "신경망개론 (Introduction to Neural Networks) · Graduate"] },
    { year: 2020, term: "Spring", list: ["전자통신공학 개론 (Introduction to Electronics and Communications Engineering)", "디지털 신호처리 (Digital Signal Processing)", "기계학습특론 (Advanced Machine Learning) · Graduate"] },
    { year: 2019, term: "Fall", list: ["예비캡스톤 설계 (Preliminary Capstone Design)", "신호 및 시스템 (Signals and Systems)"] },
    { year: 2019, term: "Spring", list: ["확률 및 불규칙 신호론 (Probability and Random Signal Theory)", "캡스톤 설계 (Capstone Design)", "지능형인간기계인터페이스 (Intelligent Human Machine Interface) · Graduate"] },
    { year: 2018, term: "Fall", list: ["공학설계입문 (Introduction to Engineering Design)", "예비캡스톤 설계 (Preliminary Capstone Design)", "고급 머신러닝 (Advanced Machine Learning) · Graduate"] },
    { year: 2018, term: "Spring", list: ["디지털 신호처리 (Digital Signal Processing)", "기초전자회로 설계 및 실험 1 (Basic Electronic Circuits Design & Experiment 1)", "캡스톤 설계 (Capstone Design)", "머신러닝 (Machine Learning) · Graduate"] },
    { year: 2017, term: "Fall", list: ["신호 및 시스템 (Signals and Systems)", "전자회로 설계 및 실험 2 (Electronic Circuits Design & Experiment 2)", "신경망 개론 (Introduction to Neural Networks) · Graduate"] },
    { year: 2017, term: "Spring", list: ["확률 및 불규칙신호론 (Probability and Random Signal)", "전자통신공학 설계 및 실험 (Electronics and Communications Engineering Design and Experiment)", "전자통신공학 개론 (Introduction to Electronics and Communications Engineering)", "생체신호처리 (Biomedical Signal Processing) · Graduate"] },
    { year: 2016, term: "Fall", list: ["공학수학 2 (Engineering Mathematics 2)", "공학설계입문 (Introduction to Engineering Design)"] },
    { year: 2016, term: "Spring", list: ["공학수학 1 (Engineering Mathematics 1)", "기초전자회로 설계 및 실험 1 (Basic Electronic Circuits Design & Experiment 1)"] },
    { year: 2015, term: "Fall", list: ["디지털 시스템 설계 (Digital System Design)", "응용프로그래밍 (Application Programming Language)"] },
    { year: 2015, term: "Spring", list: ["디지털 신호처리 응용 및 해석 (Digital Signal Processing Application and Analysis)", "고급프로그래밍 (Advanced Programming Language)"] },
    { year: 2014, term: "Fall", list: ["디지털 신호처리 특론 (Special Topics in Digital Signal Processing)", "응용프로그래밍 (Application Programming)"] },
    { year: 2014, term: "Spring", list: ["디지털 신호처리 응용 및 해석 (Digital Signal Processing Application and Analysis)", "고급프로그래밍 (Advanced Programming Language)"] },
    { year: 2013, term: "Fall", list: ["공학수학2 (Engineering Mathematics 2)", "응용프로그래밍 (Application Programming Language)"] },
    { year: 2013, term: "Spring", list: ["디지털 신호처리 응용 및 해석 (Digital Signal Processing Application and Analysis)", "고급프로그래밍 (Advanced Programming Language)"] },
    { year: 2012, term: "Fall", list: ["디지털 시스템 설계 (Digital System Design)", "집적회로설계 (Integrated Circuits Design)"] },
    { year: 2012, term: "Spring", list: ["디지털 신호처리 응용 및 해석 (Digital Signal Processing Application and Analysis)", "고급프로그래밍 (Advanced Programming Language)"] }
  ],

  /* Gallery — 기존 Board > Gallery 및 행사별 하위 페이지 */
  gallery: [
    { id: "ieie-fall-2026", title: "추계 전자공학회 2026", date: "2026-11", desc: "대한전자공학회 추계학술대회 @ Konjiam Resort, Gwangju, Gyeonggi", people: "조서현, 김지혁 — Poster Session · 김승원 — Oral Session · Group Photo", imgs: 4, n: 1 },
    { id: "graduation-2026-aug", title: "2026 후기 학위수여식", date: "2026-08", desc: "광운대학교 후기 학위수여식", people: "손재혁 학생 석사 과정 졸업", imgs: 3, n: 2 },
    { id: "ijcnn-2026", title: "IJCNN 2026", date: "2026-06", desc: "International Joint Conference on Neural Networks (IJCNN) @ MECC, Maastricht, Netherlands", people: "조서현 — Oral Session", imgs: 2, n: 3 },
    { id: "ieie-summer-2026", title: "하계 전자공학회 2026", date: "2026-06", desc: "대한전자공학회 하계학술대회 @ LOTTE Hotel, Jeju", people: "이민석, 손재혁, 이준영, 김지혁, 김태우 — Poster Session · 김승원 — Oral Session · Group Photo", imgs: 1, n: 4 },
    { id: "icassp-2026", title: "ICASSP 2026", date: "2026-05", desc: "IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP) @ CCIB, Barcelona, Spain", people: "김대현 — Poster Session · 이동혁, 김대현(발표자) — Oral Session", imgs: 0, n: 5 },
    { id: "graduation-2026-feb", title: "2026 전기 학위수여식", date: "2026-02", desc: "광운대학교 전기 학위수여식", people: "김채민·이동혁 학생 석사 과정 졸업 · 김승원 학생 학사 과정 졸업", imgs: 2, n: 6 },
    { id: "wacv-2026", title: "WACV 2026", date: "2026-01", desc: "IEEE/CVF Winter Conference on Applications of Computer Vision 2026 @ JW Marriott Starpass, Tucson, Arizona", people: "손재혁 — Poster Session", imgs: 1, n: 7 },
    { id: "ieie-fall-2025", title: "추계 전자공학회 2025", date: "2025-11", desc: "대한전자공학회 추계학술대회 @ Konjiam Resort, Gwangju, Gyeonggi", people: "이민석 — Poster Session · 조서현, 이준영, 김승원 — Oral Session · Group Photo", imgs: 2, n: 8 },
    { id: "itc-cscc-2025", title: "ITC-CSCC 2025", date: "2025-07", desc: "The 40th International Technical Conference on Circuits/Systems, Computers, and Communications @ Chung-Ang University, Seoul", people: "이민석, 손재혁 — Oral Session · Group Photo", imgs: 3, n: 10 },
    { id: "ieie-summer-2025", title: "하계 전자공학회 2025", date: "2025-06", desc: "대한전자공학회 하계학술대회 @ LOTTE Hotel, Jeju", people: "이민석, 이동혁(김채민 대리발표), 조서현, 이준영 — Poster Session · Group Photo", imgs: 5, n: 9 },
    { id: "iceic-2025", title: "ICEIC 2025", date: "2025-01", desc: "International Conference on Electronics, Information, and Communication @ Osaka International House, Japan", people: "이동혁 — Poster Session", imgs: 0, n: 11 },
    { id: "itc-cscc-2024", title: "ITC-CSCC 2024", date: "2024-07", desc: "International Technical Conference on Circuits/Systems, Computers, and Communications @ OIST, Okinawa, Japan", people: "김대현 — Oral Session", imgs: 1, n: 12 },
    { id: "ieie-2024", title: "전자공학회 2024", date: "2024-06", desc: "대한전자공학회 하계학술대회 @ LOTTE Hotel, Jeju", people: "김대현, 김채민, 박성수, 이민석, 손재혁, 이동혁 — Poster Session", imgs: 5, n: 13 },
    { id: "kosombe-2024", title: "의용생체공학회 2024", date: "2024-05", desc: "대한의용생체공학회 춘계학술대회 @ Yonsei University Mirae Campus, Wonju", people: "김대현, 이민석, 이동혁 — Poster Session · NeuroAI Group Photo", imgs: 1, n: 14 },
    { id: "icce-asia-2023", title: "ICCE-Asia 2023", date: "2023-10", desc: "International Conference on Consumer Electronics-Asia @ PARADISE Hotel, Busan", people: "김대현, 김채민 — Oral Session · 박성수 — Poster Session", imgs: 4, n: 15 },
    { id: "kosbe-2023", title: "한국방송ㆍ미디어공학회 2023", date: "2023-06", desc: "한국방송ㆍ미디어공학회 하계학술대회 @ MAISON GLAD, Jeju", people: "김대현 — Oral Session", imgs: 1, n: 16 },
    { id: "icce-asia-2022", title: "ICCE-Asia 2022", date: "2022-10", desc: "International Conference on Consumer Electronics-Asia @ SONO CALM, Yeosu", people: "김대현 — Oral Session (Online)", imgs: 0, n: 17 },
    { id: "ieie-2022", title: "전자공학회 2022", date: "2022-07", desc: "대한전자공학회 하계학술대회 @ JEJU SHINHWA WORLD, Jeju", people: "김대현, 김채민 — Oral Session · 이현규 — Poster Session (Online)", imgs: 2, n: 18 },
    { id: "ksc-2019", title: "KSC 2019", date: "2019-12", desc: "Korea Software Congress 2019 @ Pyeongchang", people: "이대영 — Oral Session · 이현규 — Poster Session · 'UHD 방송 환경에서 콘텐츠에 대한 시청자의 반응 및 의도 기반 미디어 인터랙션 기술 개발' 협력 워크샵", imgs: 6, n: 23 },
    { id: "kjcsp-2019", title: "제29회 신호처리 합동 학술대회", date: "2019-09", desc: "제29회 신호처리 합동 학술대회 @ KAIST, Daejeon", people: "이현규, 이지학 — Oral Session", imgs: 2, n: 22 },
    { id: "embc-2019", title: "EMBC 2019", date: "2019-07", desc: "The 41st International Engineering in Medicine and Biology Conference (EMBC) @ Berlin, Germany", people: "이대영 — Poster Session", imgs: 2, n: 21 },
    { id: "kcc-2019", title: "KCC 2019", date: "2019-06", desc: "Korea Computer Congress 2019 @ Jeju", people: "오승록, 이대영, 이지학, 박진오 — Oral Session", imgs: 4, n: 20 },
    { id: "graduation-2019", title: "학위수여식", date: "2019-02", desc: "광운대학교 전기 학위수여식", people: "신은정 석사 과정 졸업 · 이지학, 박진오 학사 과정 졸업", imgs: 2, n: 19 },
    { id: "uhealthcare-2018", title: "uHealthcare 2018", date: "2018-12", desc: "uHealthcare 2018 @ Kyoto", people: "오승록, 이대영 — Oral Session", imgs: 2, n: 26 },
    { id: "ksc-2018", title: "KSC 2018", date: "2018-12", desc: "Korea Software Congress 2018 @ Pyeongchang", people: "이대영 — Oral Session · 오승록, 이지학 — Poster Session", imgs: 3, n: 25 },
    { id: "kcc-2018", title: "KCC 2018", date: "2018-06", desc: "Korea Computer Congress 2018 @ Jeju", people: "신은정, 이대영 — Poster Session", imgs: 2, n: 24 },
    { id: "kosombe-2017", title: "의용생체공학회", date: "2017-11", desc: "의용생체공학회 추계학술대회 @ Jeonju", people: "신은정 — Oral Session", imgs: 1, n: 27 }
  ],
  /* Gallery 첫 화면에 있던 사진 */
  galleryMain: [
    { img: "assets/img/gallery/main-0.jpg", caption: "uHealthcare 2018 conference" },
    { img: "assets/img/gallery/main-1.jpg", caption: "교토대학교" },
    { img: "assets/img/gallery/main-2.jpg", caption: "광운대학교 2018학년도 전기 학위수여식" },
    { img: "assets/img/gallery/main-3.jpg", caption: "KCC 2019 학회 참여" },
    { img: "assets/img/gallery/main-4.jpg", caption: "KSC 2019 학회 회식" }
  ],

  /* GitHub 대표 저장소 (github.com/Neuro-AI-Lab) */
  repos: [
    { name: "DAMC-Net-2027-AAAI", desc: "[AAAI 2027] Dual-Branch Attention-Guided Multi-Scale Convolutional Network for EEG-Based Imagined Speech Decoding" },
    { name: "Multimodal_Emotion_Model_Official_test", desc: "Inference-only 5-fold IEMOCAP emotion evaluation with trained checkpoints" },
    { name: "single-lead-ecg-fm-af", desc: "Single-lead ECG-FM adaptation and two-stage fine-tuning" },
    { name: "sparse-dgcnn-l21", desc: "Sparse DGCNN with ℓ2,1-norm regularization for EEG graph classification" },
    { name: "SNN_Tutorial_with_snnTorch", desc: "snnTorch tutorial with Python" },
    { name: "neurotruth", desc: "Closed-loop agent for real-time detection of alcohol craving (AI Champion)" }
  ]
};
