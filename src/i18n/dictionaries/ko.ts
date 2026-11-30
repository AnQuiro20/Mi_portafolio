import type { Dictionary } from "@/i18n/types";

const ko: Dictionary = {
  meta: {
    title: "Andrés Quirós Rojas | 컴퓨터공학, 코스타리카 공과대학교",
    description:
      "코스타리카 공과대학교(TEC) 컴퓨터공학과 학생 Andrés Quirós Rojas의 포트폴리오입니다. 웹 개발, 머신러닝, 시스템 프로젝트와 자격증을 소개합니다.",
    keywords: ["Andrés Quirós", "컴퓨터공학", "TEC", "코스타리카", "포트폴리오", "Next.js", "TypeScript", "Python", "Machine Learning", "IoT"],
  },
  nav: {
    sections: {
      work: "프로젝트",
      skills: "기술",
      about: "프로필",
      certifications: "자격증",
      github: "GitHub",
      contact: "연락하기",
    },
    language: "언어",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    home: "홈",
  },
  hero: {
    role: "코스타리카 공과대학교(TEC) 컴퓨터공학과 학생",
    summary:
      "소프트웨어·웹 개발, 데이터와 머신러닝, 컴파일러, 임베디드 시스템 분야의 프로젝트를 해 왔으며, 클라우드와 응용 AI에도 관심이 있습니다. 이곳에 그 작업과 자격증, GitHub 코드를 모아 두었습니다.",
    ctaProjects: "프로젝트 보기",
    ctaCv: "이력서",
    photoAlt: "Andrés Quirós Rojas 사진",
    socialLabel: "SNS 및 연락처",
  },
  projects: {
    title: "프로젝트",
    intro: "이 섹션의 모든 기술 정보는 저장소의 코드를 기반으로 작성했습니다.",
    otherTitle: "기타 프로젝트",
    openDemo: "데모 열기",
    viewCode: "코드",
    cases: {
      klass: {
        name: "Klass",
        tagline: "중·고등학교와 초등학교를 위한 학사 관리 플랫폼, 팀으로 개발.",
        metricLabels: ["ESLint로 import 경계를 검사하는 도메인 모듈", "CI 작업: 품질, 의존성, 시크릿 검사"],
        facts: [
          {
            term: "개요",
            description: "등록, 출석, 성적, 학부모와의 소통을 한곳에서 관리하는 웹 애플리케이션으로, 역할별 접근 권한을 제공합니다. Vercel에 배포되어 있습니다.",
          },
          {
            term: "아키텍처",
            description: [
              "Next.js 기반 모듈러 모놀리스: 인증, 학사, 평가, 리포트, 결제 모듈로 나뉘며 각각 도메인·애플리케이션·인프라 계층을 가집니다.",
              "모듈 간에는 공개 계약으로만 통신하며, ESLint(`no-restricted-imports`)가 내부 경로 import를 차단합니다.",
              "Supabase의 PostgreSQL을 단일 데이터 플랫폼으로 사용하는 결정 등을 ADR로 문서화했습니다.",
            ],
          },
          {
            term: "데이터",
            description: [
              "PostgreSQL 17, 버전 관리되는 마이그레이션(node-pg-migrate), 시드 데이터, 스키마 통합 테스트.",
              "Docker Compose로 구성한 로컬 데이터베이스, 자격 증명은 환경 변수로만 관리.",
            ],
          },
          {
            term: "품질",
            description: [
              "모든 pull request에서 GitHub Actions로 포맷, lint, 타입 검사, 테스트, 빌드, 의존성 감사, gitleaks 시크릿 검사를 실행합니다.",
              "사용자 스토리(AG-001, AG-002…) 단위로 개발하며 스토리마다 브랜치를 하나씩 사용합니다.",
              "AI 에이전트와 협업하기 위해 아키텍처, 테스트, 멀티테넌트 보안, i18n 기준을 담은 `AGENTS.md`와 7개의 skill을 작성했습니다.",
            ],
          },
        ],
        technologiesLabel: "기술 스택",
      },
      vet: {
        name: "동물병원 관리 시스템",
        tagline: "웹 개발 입문 과목 팀 프로젝트, 2026.",
        metricLabels: ["역할: 구독자, 수의사, 접수 담당, 고객, SuperAdmin", "Next.js API 엔드포인트", "Playwright E2E 테스트 스펙"],
        facts: [
          {
            term: "개요",
            description: "동물병원을 위한 웹 시스템으로, 공개 사이트, 구독자 대시보드, 수의사·접수 모듈, 고객 포털, SuperAdmin을 갖추고 있습니다.",
          },
          {
            term: "주요 기능",
            description: "예약 일정과 시간 차단, 첨부파일이 포함된 진료 기록, PDF 처방전, 예방접종 관리, 알림, 이메일 계정 활성화.",
          },
          {
            term: "보안",
            description: [
              "custom claims 기반의 역할별 Firestore 규칙으로 병원마다 데이터를 분리합니다(멀티테넌트).",
              "Next.js 프록시가 보호된 페이지마다 세션 쿠키를 확인하고 nonce 기반 Content Security Policy를 적용합니다.",
            ],
          },
          {
            term: "테스트",
            description: "컴포넌트마다 Vitest 단위 테스트를 두고, 데스크톱과 모바일에서 Playwright E2E 테스트를 실행합니다.",
          },
        ],
        technologiesLabel: "기술 스택",
        note: "수업 프로젝트이기 때문에 저장소는 비공개입니다.",
      },
    },
    tiles: {
      monkey: {
        context: "컴파일러와 인터프리터 과목, TEC",
        summary: "Monkey 언어를 위한 컴파일러로, 소스 코드부터 실행까지 다룹니다.",
        highlights: [
          "ANTLR4로 렉서와 파서를 구현하고, Visitor 패턴으로 AST를 생성합니다.",
          "계층적 심볼 테이블과 타입 검사, 줄·열 단위 오류 보고.",
          "직접 만든 스택 기반 가상 머신에서 중간 표현을 실행합니다.",
          "`Reflection.Emit`으로 CIL을 생성하는 대체 백엔드.",
          "컴파일러와 연결된 Python·Tkinter 데스크톱 인터페이스.",
        ],
      },
      ml: {
        context: "개인 머신러닝 프로젝트",
        summary: "학생 데이터로 수학 점수를 예측하는 회귀 모델.",
        highlights: [
          "`ColumnTransformer`, `StandardScaler`, `OneHotEncoder`로 구성한 파이프라인.",
          "5-폴드 교차 검증으로 선형 회귀와 Random Forest를 비교.",
          "R², MAE, RMSE로 평가하고 SHAP으로 해석.",
          "Streamlit 대시보드와 ReportLab PDF 리포트.",
          "GitHub Actions에서 실행되는 unittest 테스트.",
        ],
      },
    },
    minor: {
      embedded: { name: "임베디드 시스템", summary: "거리 측정 레이더, ESP32 웹 기상 관측소, 소리 감지 알람." },
      fincaqr: { name: "FincaQR", summary: "가축 관리: 개체, 임신, 분만, 백신, 축군 통계." },
      fittrack: { name: "FitTrack Diario", summary: "실시간 통계로 신체 변화와 활동을 기록하는 앱." },
      shopping: { name: "쇼핑 대시보드", summary: "전자상거래 구매 습관 분석 및 시각화." },
      voice: { name: "음성 회의록", summary: "음성 인식으로 회의를 기록하고 리포트를 생성." },
      timeIsMoney: { name: "Time is Money", summary: "사용자의 시급을 기준으로 지출을 근무 시간으로 환산." },
    },
  },
  skills: {
    title: "기술 역량",
    intro: "분야별로 정리하고, 실제로 적용한 프로젝트를 함께 표시했습니다.",
    evidenceLabel: { project: "적용 프로젝트:", certification: "근거:" },
    groups: {
      web: {
        title: "웹 개발",
        description: "Next.js(App Router, API 라우트, 프록시), React, strict 모드 TypeScript, Tailwind CSS, Redux Toolkit, 프레임워크 없는 JavaScript.",
        evidence: ["Klass", "동물병원 관리 시스템", "FincaQR"],
      },
      backend: {
        title: "백엔드와 데이터",
        description: "REST API, 버전 관리되는 PostgreSQL 마이그레이션, Supabase, Firebase Auth와 Firestore, 역할별 보안 규칙, PDF 생성, 이메일 발송.",
        evidence: ["Klass", "동물병원 관리 시스템", "FincaQR"],
      },
      architecture: {
        title: "아키텍처",
        description: "도메인별 모듈러 모놀리스, 모듈 간 공개 계약, 아키텍처 결정 기록(ADR), Visitor 패턴.",
        evidence: ["Klass", "MonkeyCompiler"],
      },
      testing: {
        title: "테스트와 CI/CD",
        description: "Vitest, 데스크톱·모바일 Playwright, unittest, GitHub Actions, 의존성 감사, gitleaks 시크릿 검사, ESLint, Prettier.",
        evidence: ["Klass", "동물병원 관리 시스템", "Students Performance"],
      },
      aiAgents: {
        title: "AI 에이전트 활용",
        description: "아키텍처, 테스트, 보안, 코드 스타일을 정의한 `AGENTS.md`와 skill을 기반으로 Claude Code와 GitHub Copilot을 활용합니다.",
        evidence: ["Klass", "동물병원 관리 시스템"],
      },
      ml: {
        title: "머신러닝",
        description: "Python, Pandas, Scikit-learn(파이프라인, 교차 검증, 회귀), SHAP, Streamlit, Plotly. TensorFlow는 K-LAB 딥러닝 과정에서 사용.",
        evidence: ["Students Performance", "쇼핑 대시보드"],
      },
      compilers: {
        title: "컴파일러와 언어",
        description: "C#과 .NET 8, ANTLR4, 심볼 테이블, 타입 검사, 스택 기반 가상 머신, CIL. Java와 C++도 사용합니다.",
        evidence: ["MonkeyCompiler"],
      },
      embedded: {
        title: "임베디드 시스템",
        description: "Arduino, ESP32, nRF5340: 센서, OLED 디스플레이, 임베디드 웹 인터페이스, 시리얼 통신.",
        evidence: ["Embedded Systems Projects"],
      },
      cloud: {
        title: "클라우드와 보안",
        description: "Azure, AWS, Azure Machine Learning 기초와 사이버 보안, IoT 보안(자격증 수준).",
        evidence: ["Microsoft, AWS, LinkedIn Learning 자격증"],
      },
    },
  },
  about: {
    title: "프로필",
    paragraphs: [
      "코스타리카 공과대학교(TEC) 컴퓨터공학과 학생입니다. 데이터 모델 설계부터 백엔드와 인터페이스 구현, 테스트, 배포 자동화까지 소프트웨어를 처음부터 끝까지 만드는 일을 좋아합니다. 웹 애플리케이션, 컴파일러, 머신러닝, 임베디드 시스템 등 여러 분야를 공부해 왔으며, 프로젝트에 필요한 기술에 맞춰 적응합니다.",
      "이번 학기 프로젝트에서는 사용자 스토리, 기능별 브랜치, pull request, GitHub Actions 기반 지속적 통합으로 작업했습니다. 또한 각 프로젝트의 기준을 정의한 `AGENTS.md`와 skill을 활용해 Claude Code, GitHub Copilot 같은 AI 에이전트와 협업하는 방법을 익혔습니다.",
      "학교에서 배우는 내용을 클라우드, AI, 데이터, 사이버 보안 자격증으로 보완하고 있습니다.",
    ],
    facts: [
      {
        label: "학력",
        lines: [
          { text: "컴퓨터공학", emphasis: true },
          { text: "코스타리카 공과대학교, 2023년 ~ 현재" },
        ],
      },
      { label: "언어", lines: [{ text: "스페인어(모국어), 영어 A2/B1" }] },
      { label: "위치", lines: [{ text: "코스타리카 산카를로스" }] },
      { label: "봉사활동", lines: [{ text: "2024 FISU 세계대학사이클선수권대회 국제 자원봉사자" }] },
    ],
  },
  certifications: {
    title: "자격증",
    intro: "항목을 선택하면 수료증을 볼 수 있습니다(대부분 스페인어로 발급됨).",
    showMore: "나머지 {count}개 보기",
    showLess: "접기",
    close: "닫기",
    items: {
      azureAiEssentials: "Microsoft Azure AI Essentials",
      aws: "IT 전문가를 위한 Amazon Web Services",
      azureMl: "Azure: 머신러닝과 AI 핵심",
      medicalImaging: "딥러닝을 활용한 의료 영상 처리",
      pythonData: "데이터 사이언티스트를 위한 고급 Python",
      dataAnalysis: "데이터 분석 전문 기초",
      genAi: "생성형 AI 활용 생산성",
      cybersecurity: "IT 전문가를 위한 실무 사이버 보안",
      webServices: "웹 서비스 기초",
      iotProduct: "IoT Product Security",
      iotSecuring: "Securing the IoT: Security Risks",
      wordpressRest: "WordPress: REST API",
      pythonAdvanced: "고급 Python",
      pythonAdvanced2: "고급 Python 2",
      github: "GitHub 완전 정복",
      compdes: "COMPDES 2025 참가",
      fisu: "세계대학사이클선수권대회 자원봉사",
      softSkills: "소프트 스킬과 리더십",
    },
  },
  github: {
    title: "GitHub",
    intro: "최근 활동이 있는 저장소를 실시간으로 불러옵니다.",
    profileButton: "@AnQuiro20",
    chartAlt: "AnQuiro20의 GitHub 기여 그래프",
    fallbackTitle: "전체 저장소 보기",
    fallbackDescription: "GitHub 프로필에서 코드와 최근 활동을 확인할 수 있습니다.",
    stars: "스타",
    loading: "저장소를 불러오는 중",
  },
  contact: {
    title: "연락하기",
    lead: "프로젝트에 대해 더 알고 싶거나 인턴십 기회에 대해 이야기하고 싶다면 메시지를 보내 주세요.",
    nameLabel: "이름",
    emailLabel: "이메일",
    messageLabel: "메시지",
    submit: "메시지 보내기",
    sending: "보내는 중…",
    copyEmail: "이메일 복사",
    copied: "이메일을 복사했습니다",
    invalid: "표시된 항목을 확인해 주세요.",
    success: "메시지를 보냈습니다. 곧 답변드리겠습니다.",
    error: "메시지를 보내지 못했습니다. {email}로 직접 연락해 주세요.",
  },
  footer: {
    location: "코스타리카 산카를로스",
    backToTop: "맨 위로",
  },
};

export default ko;
