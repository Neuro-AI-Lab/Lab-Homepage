/* 주요 저널 데이터 (작성: 2026-12-30)
 *
 * 학회 마감일 페이지의 '주요 저널' 탭에 나옵니다. 저널은 상시 투고라 마감이 없고,
 * 진행 중인 특집호(special issue)가 있으면 special 배열에 마감일을 적어 D-day로 보여 줍니다.
 *
 * IF     : Impact Factor. ifSrc에 출처를 적습니다.
 *          - "IEEE Xplore" : IEEE Xplore 저널 페이지에 공시된 값 (2026-12-30 확인)
 *          - "IOP"         : IOP Publishing 저널 페이지에 공시된 값 (2026-12-30 확인)
 *          - "연구실 기록"  : 공식 페이지를 확인하지 못해 연구실 논문 목록(publications.js)에 적힌 값을 사용
 * area   : 학회와 같은 분야 코드 (ML CV SP BIO NLP HCI DM RO)
 * match  : 연구실 논문 목록(국제 저널)의 게재지 이름과 맞춰 볼 문구 (대소문자 무시). 맞는 논문 수가 '연구실 게재'로 나옵니다.
 * special: 특집호. deadline은 학회와 같은 ISO 형식, 마감이 지나면 화면에서 자동으로 숨겨집니다.
 *
 * 새 저널 추가: list 배열에 한 항목 추가 → IF 높은 순으로 자동 정렬됩니다.
 */
window.LAB_JOURNALS = {
  updated: "2026-12-30",
  list: [
    { short: "TPAMI", full: "IEEE Transactions on Pattern Analysis and Machine Intelligence", publisher: "IEEE Computer Society",
      area: ["CV", "ML"], IF: "20.4", ifSrc: "IEEE Xplore", match: "Pattern Analysis and Machine Intelligence",
      scope: "패턴 인식·컴퓨터비전·머신러닝 이론과 응용",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=34",
      special: [
        { title: "Trustworthy AI in Pattern Recognition & Computer Vision", deadline: "2027-03-01T23:59:59-12:00", tz: "AoE",
          link: "https://www.computer.org/digital-library/journals/tp/cfp-ai-pattern-recognition-safety", note: "1차 결과 6/1 (목표) · 마감 시각 미표기" },
      ] },
    { short: "TAFFC", full: "IEEE Transactions on Affective Computing", publisher: "IEEE Computer Society",
      area: ["HCI", "BIO", "ML"], IF: "11.3", ifSrc: "IEEE Xplore", match: "Affective Computing",
      scope: "감정 인식·생성, 생체신호 기반 정서 분석, 정서적 인간-컴퓨터 상호작용",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=5165369",
      special: [
        { title: "Affective Computing Meets Multimodal Large and Reasoning Language Models", deadline: "2026-12-30T23:59:59-12:00", tz: "AoE",
          link: "https://www.computer.org/digital-library/journals/ta/tac-multimodal-reasoning-language", note: "최종 결과 2027-05-01 · 마감 시각 미표기" },
        { title: "AEGIS: Affective Experience-centered GenAI for Social Good", deadline: "2027-01-30T23:59:59-12:00", tz: "AoE",
          link: "https://www.computer.org/digital-library/journals/ta/tac-centered-gen-ai-good", note: "1차 결과 5/1 · 수정본 6/1 · 최종 결과 7/1 · 마감 시각 미표기" },
      ] },
    { short: "TCYB", full: "IEEE Transactions on Cybernetics", publisher: "IEEE SMC Society",
      area: ["ML"], IF: "11.3", ifSrc: "IEEE Xplore", match: "Transactions on Cybernetics",
      scope: "인공지능·제어·인지 시스템 전반, EEG 기반 감정 인식 연구도 다수 게재",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=6221036" },
    { short: "TNNLS", full: "IEEE Transactions on Neural Networks and Learning Systems", publisher: "IEEE Computational Intelligence Society",
      area: ["ML"], IF: "9.7", ifSrc: "IEEE Xplore", match: "Neural Networks and Learning Systems",
      scope: "신경망·딥러닝·학습 시스템의 이론과 응용",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=5962385" },
    { short: "KBS", full: "Knowledge-Based Systems", publisher: "Elsevier",
      area: ["ML"], IF: "8.0", ifSrc: "연구실 기록", match: "Knowledge-Based Systems",
      scope: "지식 기반·AI 시스템, 멀티모달 감정 인식 등 응용 AI",
      link: "https://www.sciencedirect.com/journal/knowledge-based-systems" },
    { short: "EAAI", full: "Engineering Applications of Artificial Intelligence", publisher: "Elsevier",
      area: ["ML"], IF: "8.0", ifSrc: "연구실 기록", match: "Engineering Applications of Artificial Intelligence",
      scope: "공학 문제에 대한 AI 응용",
      link: "https://www.sciencedirect.com/journal/engineering-applications-of-artificial-intelligence" },
    { short: "JBHI", full: "IEEE Journal of Biomedical and Health Informatics", publisher: "IEEE EMBS",
      area: ["BIO", "ML"], IF: "7.7", ifSrc: "IEEE Xplore", match: "Biomedical and Health Informatics",
      scope: "의료·헬스케어 데이터 분석, 웨어러블·생체신호 AI",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=6221020",
      special: [
        { title: "Multimodal Edge-Artificial Intelligence for Real-Time Digital Twins in Personalized Healthcare", deadline: "2027-04-30T23:59:59-04:00", tz: "ET",
          link: "https://www.embs.org/jbhi/special-issues/", note: "JBHI 특집호 일정은 미국 동부 시간 기준 · 시각 미표기" },
      ] },
    { short: "TNSRE", full: "IEEE Transactions on Neural Systems and Rehabilitation Engineering", publisher: "IEEE EMBS",
      area: ["BIO"], IF: "6.6", ifSrc: "IEEE Xplore", match: "Neural Systems and Rehabilitation Engineering",
      scope: "뇌-컴퓨터 인터페이스(BCI), 신경 재활·신경공학",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=7333" },
    { short: "BSPC", full: "Biomedical Signal Processing and Control", publisher: "Elsevier",
      area: ["BIO", "SP"], IF: "5.7", ifSrc: "연구실 기록", match: "Biomedical Signal Processing and Control",
      scope: "생체신호·의료영상 처리와 분석 (EEG, ECG, rPPG 등)",
      link: "https://www.sciencedirect.com/journal/biomedical-signal-processing-and-control" },
    { short: "TBME", full: "IEEE Transactions on Biomedical Engineering", publisher: "IEEE EMBS",
      area: ["BIO"], IF: "4.4", ifSrc: "IEEE Xplore", match: "Transactions on Biomedical Engineering",
      scope: "의공학 전반: 생체신호, 의료기기, 계산 모델",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=10" },
    { short: "IEEE Access", full: "IEEE Access", publisher: "IEEE",
      area: ["ML", "SP", "BIO"], IF: "4.2", ifSrc: "IEEE Xplore", match: "IEEE Access",
      scope: "IEEE 전 분야 오픈 액세스 메가 저널, 빠른 심사",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=6287639" },
    { short: "JNE", full: "Journal of Neural Engineering", publisher: "IOP Publishing",
      area: ["BIO"], IF: "4", ifSrc: "IOP", match: "Journal of Neural Engineering",
      scope: "신경공학: BCI, 신경 인터페이스, 뇌 신호 분석",
      link: "https://iopscience.iop.org/journal/1741-2552" },
    { short: "SPL", full: "IEEE Signal Processing Letters", publisher: "IEEE Signal Processing Society",
      area: ["SP"], IF: "3.6", ifSrc: "IEEE Xplore", match: "Signal Processing Letters",
      scope: "신호처리 전반의 짧은 논문(레터), 빠른 출판",
      link: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=97" },
  ],
};
