import type { InlineLink } from "./portfolio";

export type Bullet = {
  text: string;
  strong?: string[];
};

export type Work = {
  title: string;
  period: string;
  bullets: Bullet[];
};

export type Job = {
  id: string;
  company: string;
  role: string;
  period: string;
  meta: string[];
  desc: string;
  descStrong?: string[];
  summary?: string;
  works?: Work[];
  bullets?: Bullet[];
};

export type SideProject = {
  id: string;
  title: string;
  period: string;
  desc: string;
  bullets: Bullet[];
  stack: string[];
};

export type Skill = {
  label: string;
  items: string[];
  note?: string;
};

export type Record = {
  period: string;
  title: string;
  note: string;
  links?: InlineLink[];
};

export const resumeSections = [
  { id: "experience", no: "01", title: "경력" },
  { id: "side-projects", no: "02", title: "개인 프로젝트" },
  { id: "skills", no: "03", title: "기술" },
  { id: "activities", no: "04", title: "오픈소스 · 발표" },
  { id: "education", no: "05", title: "학력 · 교육" },
] as const;

export type ResumeSectionId = (typeof resumeSections)[number]["id"];

export const experience: Job[] = [
  {
    id: "dwhale",
    company: "디웨일",
    role: "Frontend Developer",
    period: "2024. 02 ~ 2026. 11",
    meta: ["2년 10개월", "CLAP 웹 개발"],
    desc: "기업용 성과관리 SaaS CLAP의 Next.js 기반 웹, 모바일 프론트엔드를 개발하며 사내 AX를 주도했습니다.",
    descStrong: ["Next.js", "사내 AX"],
    summary:
      "AI로 피처를 개발하며 의도와 다르게 구현되거나 버그가 늘어나는 문제를 해결하기 위해 AI와 하네스를 깊게 파고들었고, 개발 속도를 높이면서도 QA 단계에서 발생하는 이슈는 줄였습니다.",
    works: [
      {
        title: "CLAP 웹 및 모바일 프론트엔드 개발",
        period: "2024. 02 ~ 2026. 11",
        bullets: [
          {
            text: "기업용 인증(MFA, FIDO), 다국어 기반 구축(i18n), 대규모 조직도 업로드 등 주요 피처 27개를 개발하며 약 1,200개의 PR을 작성했습니다.",
            strong: ["주요 피처 27개"],
          },
          {
            text: "대규모 조직도 업로드의 초기 기획에서는 다른 관리자가 새 파일을 올리면 기존에 검수 중이던 데이터가 덮어쓰여 날아갔습니다. 사용자 경험을 해친다고 판단해 그대로 구현하기보다 기획팀과 백엔드 팀에 업로드 잠금과 이어받기 구조를 먼저 제안하고 기획과 API 흐름을 바꿨습니다.",
          },
        ],
      },
      {
        title: "AI 개발 기반 구축",
        period: "2025. 12 ~ 2026. 11",
        bullets: [
          {
            text: "화면별 경로와 권한 조건을 정리한 프로덕트 맵과 브라우저 플레이북, Figma 명세 기반 TC 자동 실행 스킬을 만들어 QA 단계에 넘기기 전 버그를 잡아내는 자체 QA 프로세스를 구축했습니다.",
            strong: ["프로덕트 맵과 브라우저 플레이북", "자체 QA 프로세스"],
          },
          {
            text: "테크 스펙 기반 코드 초안 생성, Subagent 교차 검증 등 개발 단계별 팀 공용 스킬과 Claude + GitHub Actions 기반 AI 코드 리뷰를 도입해 팀에 정착시켰습니다.",
            strong: ["AI 코드 리뷰를 도입"],
          },
          {
            text: "코드베이스를 분석해 암묵적인 컨벤션을 팀 규칙으로 문서화하고 Frontmatter로 적용 경로를 분리해 작업에 필요한 규칙만 읽히도록 Context window를 효율적으로 관리했습니다.",
          },
        ],
      },
      {
        title: "다국어 처리 자동화 도구",
        period: "2026. 02",
        bullets: [
          {
            text: "기획팀의 핵심 워크플로우로 자리 잡은 로컬 웹 앱을 만들었습니다. Figma 문구 추출부터 기존 키 재사용 판별, 번역, 다국어 시트 반영까지 한 번에 처리됩니다.",
            strong: ["기획팀의 핵심 워크플로우"],
          },
          {
            text: "Figma MCP에는 추출할 파일을 Figma 앱에 열어두어야 하는 제약이 있어, 링크만 넣어도 되는 Figma REST API로 구현했습니다. 비개발 직군도 개발 환경 설정 없이 쓰도록 각자의 Claude를 활용한 프롬프트 한 줄 설치, 자동 업데이트, 오류 시 GitHub 이슈 자동 등록까지 붙였습니다.",
            strong: ["Figma REST API"],
          },
        ],
      },
      {
        title: "전 직원이 사용하는 근태 관리 도구",
        period: "2025. 01",
        bullets: [
          {
            text: "재택근무 중인 동료의 현재 근무 상태를 알려면 Slack 메시지를 거슬러 올라가 찾아야 했던 문제를 해결하기 위해 전 직원 근무 현황판을 만들고 Slack 프로필 상태와 자동 연동되도록 구현했습니다.",
            strong: ["전 직원 근무 현황판", "Slack 프로필 상태와 자동 연동"],
          },
          {
            text: "각자 엑셀에 직접 입력해 계산하던 주간 근무 시간 집계를 자동화하여 70여 명의 임직원이 매일 누적 근무 시간을 확인하고 관리하는 데 사용했습니다.",
            strong: ["주간 근무 시간 집계를 자동화", "70여 명의 임직원"],
          },
        ],
      },
    ],
  },
  {
    id: "harami",
    company: "하람아이",
    role: "SW Engineer",
    period: "2022. 07 ~ 2023. 07",
    meta: ["1년 1개월", "그룹웨어 솔루션 개발"],
    desc: "Java와 JSP 기반 기업용 그룹웨어의 고객사 맞춤 기능을 개발하고 레거시 데이터 이관을 담당했습니다.",
    bullets: [
      {
        text: "고객사에서 기존에 사용하던 그룹웨어의 데이터를 새 시스템으로 이관하는 작업을 Python으로 자동화해 2억 원 규모 수주에 기여했습니다. 고객사별 설정만 분리한 인터페이스로 설계해 이후 다른 두 프로젝트에서도 그대로 재사용했습니다.",
        strong: ["Python으로 자동화해 2억 원 규모 수주"],
      },
    ],
  },
];

export const sideProjects: SideProject[] = [
  {
    id: "pilates",
    title: "필라테스 센터 관리 앱",
    period: "2025. 12 ~",
    desc: "필라테스 센터의 회원 및 스케줄 관리와 레슨 예약, 전자 계약을 처리하는 웹 서비스",
    bullets: [
      {
        text: "실제 필라테스 센터에서 회원 300여 명과 강사 15명이 사용 중인 서비스입니다. 회원의 개인 및 그룹 레슨 예약과 강사의 레슨 일지 기록 및 스케줄 관리를 비롯해 회원권 판매 시 전자 계약과 카카오톡 알림 연동까지 지원하고 있습니다.",
        strong: ["회원 300여 명과 강사 15명이 사용 중", "전자 계약과 카카오톡 알림 연동"],
      },
      {
        text: "SpecKit 기반의 SDD(명세 주도 개발)를 적용해 도메인 명세와 구현 계획을 먼저 확정한 뒤 개발했습니다. 1인 풀스택으로 복잡한 예약, 결제 로직을 안정적으로 구축하여 유료로 운영 중입니다.",
        strong: ["SDD(명세 주도 개발)", "유료로 운영 중"],
      },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Node.js", "PostgreSQL"],
  },
  {
    id: "dog-playroom",
    title: "애견 놀이방 관리 앱",
    period: "2023. 03 ~",
    desc: "애견 놀이방의 회원권 결제 및 차감과 실시간 입퇴장 시간표를 관리하는 PWA",
    bullets: [
      {
        text: "수기 장부로 인해 4시간, 8시간 단위로만 운영되던 매장에 5분 단위 자동 차감과 입퇴장 및 잔여 시간 안내 자동화를 도입해 1년 후 매장 매출이 54% 증가했습니다.",
        strong: ["1년 후 매장 매출이 54% 증가"],
      },
      {
        text: "2023년부터 유료로 운영하며 현장의 요구사항을 반영해 호텔링 예약 관리 등의 기능을 꾸준히 확장하고 있습니다.",
        strong: ["2023년부터 유료로 운영"],
      },
    ],
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "MariaDB"],
  },
];

export const skills: Skill[] = [
  { label: "Frontend", items: ["TypeScript", "Next.js", "React", "TanStack Query"] },
  { label: "UI · Test", items: ["TailwindCSS", "MUI", "Mantine UI", "Jest", "Playwright"] },
  {
    label: "AI",
    items: [
      "Claude, GPT, Gemini의 모델들을 다양하게 활용하며, 새로운 도구와 변화를 빠르게 탐색해 실무에 적용합니다.",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Prisma", "Python", "FastAPI", "PostgreSQL"],
    note: "사내 도구 및 사이드 프로젝트 API와 DB 설계",
  },
  { label: "Etc", items: ["Datadog", "Sentry"] },
];

export const activities: Record[] = [
  {
    period: "2026. 07 ~",
    title: "AI 코딩 도구 오픈소스 PR 머지",
    note: "OmO(oh-my-openagent), senpi, opencodex, CodexBar",
    links: [
      { text: "OmO(oh-my-openagent)", href: "https://github.com/code-yeongyu/oh-my-openagent" },
      { text: "senpi", href: "https://github.com/code-yeongyu/senpi" },
      { text: "opencodex", href: "https://github.com/lidge-jun/opencodex" },
      { text: "CodexBar", href: "https://github.com/steipete/CodexBar" },
    ],
  },
  { period: "2026. 04", title: "하네스 엔지니어링 - 같은 모델, 다른 행동의 비밀", note: "사내 개발팀을 대상으로 발표" },
  { period: "2026. 03", title: "Claude Skill 이해하기", note: "사내 임직원을 대상으로 강의" },
];

export const education: Record[] = [
  { period: "2013 ~ 2021", title: "한양대학교", note: "소프트웨어학부 졸업" },
  { period: "2023. 06 ~ 2023. 12", title: "F-Lab", note: "프론트엔드 멘토링 수료" },
  { period: "2019", title: "한양대학교 SW/ICT 종합학술대회", note: "우수상" },
];
