import images from "./images.json";

export type ImageName = keyof typeof images;

export type ImageVariant = { src: string; width: number; height: number };

export type ImageEntry = { large: ImageVariant; small?: ImageVariant };

export type Shot = {
  image: ImageName;
  caption: string;
};

export type InlineLink = {
  text: string;
  href: string;
};

/** One bullet. A `\n` in `body` starts a new line inside the same bullet. */
export type Point = {
  body: string;
  strong?: string[];
  links?: InlineLink[];
};

export type Metric = {
  label: string;
  value: string;
};

export type FrameKind = "screen" | "diagram" | "phone" | "inline";

export type StageStep = {
  points?: Point[];
  frame: FrameKind;
  shots: Shot[];
};

type ProjectBase = {
  id: string;
  no: string;
  title: string;
  sub: string;
  since: string;
  period: string;
  users?: string;
  stack: string[];
  summary: string;
  summaryStrong?: string[];
};

export type EditorialProject = ProjectBase & {
  kind: "editorial";
  metrics?: Metric[];
  points: Point[];
};

export type StageProject = ProjectBase & {
  kind: "stage";
  steps: StageStep[];
};

export type Project = EditorialProject | StageProject;

type FeedbackBase = {
  id: string;
  kind: string;
  image: ImageName;
};

export type FeedbackNote = FeedbackBase & {
  type: "note";
  date: string;
  paragraphs: string[];
};

export type FeedbackReview = FeedbackBase & {
  type: "review";
  question: string;
  score: string;
  comments: string[];
};

export type Feedback = FeedbackNote | FeedbackReview;

export const profile = {
  name: "김윤기",
  role: "Product Engineer",
  stack: "React · Next.js · TypeScript",
  intro: [
    "프론트엔드 이해도를 기반으로 백엔드, QA, 기획, 디자인까지 영역을 넓혀가는 Product Engineer입니다.",
    "스스로 생각하고 판단하는 능력이 중요하다고 여깁니다. AI는 많은 걸 빠르게 만들어 주지만, 선택의 이유와 근거를 더욱 중요하게 생각합니다. 그래야 결과물에 책임을 질 수 있고, 잘못된 부분을 빠르게 개선할 수 있기 때문입니다.",
    "팀 내에서는 스스로 문제를 정의하고 개선책을 찾아 실행하여 팀의 생산성을 높이고 불편함을 해소했습니다. 나아가 현장의 어려움을 해결하기 위해 풀스택으로 만든 2개의 앱을 유료로 운영 중입니다.",
  ],
  introStrong: ["Product Engineer"],
  email: "yoonkeee@gmail.com",
  github: { label: "github.com/Yoonkeee", url: "https://github.com/Yoonkeee" },
} as const;

export const projects: Project[] = [
  {
    kind: "editorial",
    id: "project-01",
    no: "01",
    title: "CLAP 웹 및 모바일 프론트엔드 개발",
    sub: "목표 및 평가 관리, 대규모 조직도 업로드, 기업용 인증, 다국어(i18n) 지원",
    since: "2024. 02",
    period: "2024. 02 ~ 2026. 11 (2년 10개월)",
    stack: ["Next.js", "TypeScript", "TanStack Query", "TailwindCSS", "next-intl", "MSW", "Datadog", "Jest"],
    summary:
      "기업용 성과관리 SaaS CLAP의 웹과 모바일 프론트엔드를 담당하며 핵심 도메인인 목표와 리뷰 관리부터 대규모 조직도 업로드, 기업용 맞춤 인증(MFA, FIDO), 다국어(i18n) 지원까지 제품 전반의 주요 피처를 개발했습니다.",
    metrics: [
      { label: "작성한 PR", value: "1,246건" },
      { label: "리뷰한 팀원 PR", value: "2,547건" },
      { label: "개발한 피처", value: "27개" },
    ],
    points: [
      {
        body: "사번 로그인, 통합 SSO, 이메일 2차 인증(MFA), MPASS(FIDO) 연동 등 고객사별 보안 요구사항에 맞춘 인증 플로우를 웹과 모바일에 개발했습니다.",
      },
      {
        body: "제품에 다국어(i18n) 지원을 처음 도입하며 문구 키 관리 규칙과 번역 훅, 다국어 평가 템플릿 구조를 구축했습니다. 이 과정에서 시안 문구를 추출해 기존 키와 대조하고 시트에 옮기는 반복 공수를 체감했고, 피처마다 매번 이 작업을 해야 하는 기획팀의 어려움을 해결하기 위해 03번 다국어 처리 자동화 도구를 직접 만들었습니다.",
        strong: ["다국어(i18n) 지원을 처음 도입"],
        links: [{ text: "03번 다국어 처리 자동화 도구", href: "#project-03" }],
      },
      {
        body: "백엔드 API 완성 전에도 테크 스펙 기준으로 DTO를 반영하고 MSW mock을 먼저 구성하는 스킬을 공유해 프론트엔드 팀원 전원이 개발에 사용했습니다. 운영 중에는 Datadog 에러 알림에서 실제 버그인지 확인해 재현하고 수정 PR까지 올리는 대응 흐름을 만들어 02번 AI 개발 기반 구축의 QA 프로세스와 연결했습니다. (피드백 - AI 활용 및 기술 공유)",
        strong: ["Datadog"],
        links: [
          { text: "02번 AI 개발 기반 구축", href: "#project-02" },
          { text: "피드백 - AI 활용 및 기술 공유", href: "#feedback-ai" },
        ],
      },
      {
        body: "세부 권한 커스텀 등 엔터프라이즈 관리자 기능을 구현하며 권한 관리 화면의 테이블을 Compound Component 패턴으로 추상화해 다른 테이블 4곳에서 재사용할 수 있게 했습니다. 페이지마다 테이블 내부 구조를 조금씩 다르게 조립해야 하는 경우가 많아 props 조건 분기를 계속 늘리는 대신 필요한 하위 컴포넌트를 조합해 쓰는 구조로 설계했습니다.",
      },
      {
        body: "대규모 조직도 엑셀 업로드의 초기 기획에서는 다른 관리자가 새 파일을 올리면 기존에 검수 중이던 데이터가 그대로 덮어쓰여 날아갔습니다. 변경되는 조직 구조와 조회 권한을 확인하는 검수 과정이 긴 만큼 사용자 경험을 해친다고 판단해 그대로 구현하기보다 기획팀과 백엔드 팀에 업로드 잠금과 이어받기 구조를 먼저 제안하고 기획을 바꿨습니다.\n두 관리자가 미리 화면을 열어둔 상태에서도 잠금이 동작하도록 상태를 주기적으로 확인해 버튼을 비활성화하고 서버 잠금 응답을 맞췄습니다. 앞사람이 자리를 비웠을 때 업무가 멈추지 않도록 현재 작업자 정보를 조회해 바로 검수를 이어받는 API 흐름도 함께 구현했습니다.\n이후 동료 평가에서도 필요한 개선 사항을 직무 상황과 함께 잘 설명하고 제안해 주어 편하게 진행할 수 있었다는 피드백을 받았습니다. (피드백 - 타 직군과의 협업 소통)",
        strong: ["사용자 경험을 해친다고 판단"],
        links: [{ text: "피드백 - 타 직군과의 협업 소통", href: "#feedback-comm" }],
      },
    ],
  },
  {
    kind: "editorial",
    id: "project-02",
    no: "02",
    title: "AI 개발 기반 구축",
    sub: "경로별 팀 규칙, 공용 스킬 · Subagent 교차 검증, AI 코드 리뷰, 자체 QA 및 Datadog 이슈 대응",
    since: "2025. 12",
    period: "2025. 12 ~ 2026. 11",
    users: "CLAP 개발팀 (웹 · 모바일 · 서버)",
    stack: ["Claude Code", "GitHub Actions", "MCP", "Subagent", "Playwright", "Datadog", "Jest"],
    summary:
      "AI로 피처를 개발하면서 구현 속도는 빨라졌지만 팀 컨벤션에서 어긋난 코드나 놓친 버그가 리뷰와 QA 단계로 넘어가는 문제가 생겼습니다. 원인을 모델 성능이 아니라 작업 환경(하네스)에서 찾고 컨텍스트 관리부터 교차 검증, 자동 코드 리뷰, 배포 전 자체 QA와 운영 에러 대응까지 단계별 검증 흐름을 만들어 팀에 적용했습니다.",
    summaryStrong: ["작업 환경(하네스)"],
    points: [
      {
        body: "팀에서 AI 코딩 도구를 쓰기 시작했지만 프론트엔드 컨벤션은 노션과 코드베이스에 흩어져 있어 작업 중인 AI가 읽지 못했습니다. 규칙 파일(CLAUDE.md)도 일부 팀원만 각자 관리하는 상태였습니다. 팀원들의 사용 현황을 먼저 조사한 뒤 노션 문서와 코드베이스에 흩어진 암묵적 컨벤션을 팀 공통 규칙으로 정리했습니다.\n모든 규칙을 한 파일에 몰아넣으면 매 세션마다 현재 작업과 무관한 규칙까지 읽어 컨텍스트를 낭비하고 정작 중요한 규칙 준수율도 떨어졌습니다. 그래서 항상 읽는 기본 지침, Frontmatter로 적용 경로를 분리해 수정 중인 영역에 맞을 때만 읽히는 조건부 규칙, 필요할 때 찾아 읽는 참고 문서로 구조를 나눴습니다. 이후 동료들도 규칙과 스킬을 직접 고쳐 쓰기 시작했고 다른 팀원이 중첩 오버레이 규칙을 AI 코드 리뷰에 반영하는 등 팀이 함께 관리하는 작업 환경으로 자리 잡았습니다. (피드백 - AI 활용 및 기술 공유)",
        strong: ["Frontmatter로 적용 경로를 분리"],
        links: [{ text: "피드백 - AI 활용 및 기술 공유", href: "#feedback-ai" }],
      },
      {
        body: "개발자마다 AI에게 주는 맥락이 달라 같은 저장소에서도 결과물의 편차가 컸고 백엔드 API 완성 전에는 선행 개발을 시작하기 어려웠습니다. 백엔드 테크 스펙을 바탕으로 API, DTO, MSW mock, Query factory 초안을 팀 컨벤션에 맞춰 생성하는 공용 스킬을 팀 저장소에 배포해 프론트엔드 팀원 전원이 사용했습니다.\n구현한 코드를 바로 PR로 올리지 않고 리뷰 전용 Subagent가 리뷰, 수정, 재리뷰를 반복하는 교차 검증 스킬도 만들었습니다. 이때 AI가 불필요하게 수정 범위를 넓히거나 같은 지적을 되풀이하는 문제를 막기 위해 최대 반복 횟수, 동일 이슈 재발, 진전 없음, 범위 확장 등 종료 조건 4가지를 명시해 루프를 제어했습니다.",
        strong: ["프론트엔드 팀원 전원이 사용", "교차 검증 스킬"],
      },
      {
        body: "AI로 작성한 PR이 늘어나면서 사람 코드 리뷰가 병목이 됐습니다. 동료와 여러 모델을 직접 비교해 본 뒤 Claude와 GitHub Actions 기반 AI 코드 리뷰를 웹 저장소에 먼저 도입하고 모바일과 서버 저장소까지 넓혔습니다.\n도입 이후에도 팀원들의 사용 피드백을 받아 운영 방식을 계속 다듬었습니다. 서버 저장소에서는 코멘트가 건별로 나뉘어 알림이 쏟아지던 불편을 코멘트 일괄 등록과 이전 요약 자동 닫기 방식으로 개선했습니다. 피처 플래그가 켜지는 변경에는 별도 주의 코멘트를 남기도록 보완했습니다.",
        strong: ["AI 코드 리뷰", "코멘트 일괄 등록과 이전 요약 자동 닫기"],
      },
      {
        body: "코드 리뷰만으로는 화면 흐름이나 권한 조건에 따라 발생하는 버그를 미리 잡기 어려웠습니다. 이를 보완하기 위해 화면별 경로와 권한 조건을 정리한 프로덕트 맵과 실제 조작 절차를 담은 브라우저 플레이북을 만들었습니다. 여기에 Figma 기능명세서에서 테스트 케이스(TC)를 뽑아 브라우저에서 직접 검증하는 자체 QA 프로세스를 도입했습니다. 개발 완료 후 QA 단계 전에 버그를 먼저 잡아냈고, 이어진 피처에서는 클라이언트 QA 이슈 없이 마무리해 QA 시간 단축에 기여했다는 피드백을 받았습니다. (피드백 - 사전 이슈 예방 및 자체 QA)\n이 QA 프로세스를 배포 이후 운영 대응으로도 넓혔습니다. Datadog 에러 알림을 조회해 실제 버그인지 분석하고 재현한 뒤 QA 스킬로 수정 PR까지 올리는 흐름을 붙여 배포 전 자체 QA와 운영 에러 대응을 함께 처리하도록 했습니다.",
        strong: [
          "프로덕트 맵",
          "브라우저 플레이북",
          "자체 QA 프로세스",
          "클라이언트 QA 이슈 없이 마무리",
          "Datadog",
          "수정 PR까지 올리는 흐름",
        ],
        links: [{ text: "피드백 - 사전 이슈 예방 및 자체 QA", href: "#feedback-qa" }],
      },
    ],
  },
  {
    kind: "stage",
    id: "project-03",
    no: "03",
    title: "다국어 처리 자동화 도구",
    sub: "Figma 문구 추출부터 기존 키 재사용 판별, 다국어 번역, Google Sheets 반영까지 자동화",
    since: "2026. 02",
    period: "2026. 02",
    users: "기획팀, 프로덕트 디자이너",
    stack: ["Next.js", "Figma REST API", "Google Sheets API", "Claude Code"],
    summary:
      "신규 피처마다 기획팀이 Figma 시안의 문구를 하나씩 뽑아 다국어 시트에 옮기고 직접 번역하던 수작업을 자동화해 기획팀의 핵심 워크플로우로 정착시켰습니다.",
    summaryStrong: ["기획팀의 핵심 워크플로우"],
    steps: [
      {
        points: [
          {
            body: "최초 설계 시에는 Figma MCP로 연동하려 했으나 사용할 때마다 Figma 앱과 추출할 페이지를 열어두어야 하는 제약이 있었습니다. 반면 Figma REST API는 인증 토큰만 있으면 Figma 앱 없이도 링크만으로 디자인 파일을 조회할 수 있어 이를 기반으로 구현했습니다.",
            strong: ["Figma REST API"],
          },
        ],
        frame: "diagram",
        shots: [
          {
            image: "i18n-architecture",
            caption: "로컬 웹 앱이 Figma 문구를 추출하고 Claude로 분류와 번역, 키 생성을 거쳐 Google Sheets에 반영하는 구조",
          },
        ],
      },
      {
        points: [
          {
            body: "각자 PC의 Claude를 쓰는 로컬 웹 앱인 만큼 비개발 직군도 개발 환경 설정 없이 쓸 수 있도록 설치, 업데이트, 에러 확인 방식을 함께 설계했습니다.\n설치는 GitHub 저장소에 설치 절차 문서를 넣어두고 Claude에게 해당 링크를 주며 설치를 요청하는 프롬프트 한 줄로 해결했습니다. 설치가 끝나면 바탕화면에 서버를 실행하는 스크립트 파일이 생겨 각자 손쉽게 로컬 웹 앱을 띄울 수 있습니다. 업데이트는 프로그램 실행 시 자동으로 GitHub를 확인해 새 버전이 있으면 내려받아 빌드한 뒤 실행하는 방식으로 구현했습니다.\n비개발 직군에게는 에러 상황을 설명하는 것 자체가 어려울 수 있어 오류가 발생하면 해당 저장소의 GitHub 이슈에 로그와 증상이 자동으로 등록되도록 만들었습니다. 이 구조 덕분에 실제로 발생한 몇 건의 이슈를 빠르게 파악해 수정하고 바로 업데이트했습니다.",
            strong: ["프롬프트 한 줄", "자동으로 GitHub를 확인", "GitHub 이슈에 로그와 증상이 자동으로 등록"],
          },
        ],
        frame: "diagram",
        shots: [
          {
            image: "i18n-flow",
            caption:
              "Figma 링크 하나로 문구를 분석하고 담당자 검수를 거쳐 Google Sheets에 키를 추가하기까지의 처리 흐름. 같은 번호의 단계는 동시에 실행됩니다.",
          },
        ],
      },
    ],
  },
  {
    kind: "stage",
    id: "project-04",
    no: "04",
    title: "전 직원이 사용하는 근태 관리 도구",
    sub: "전 직원 실시간 근무 현황판, Slack 프로필 자동 연동, 주간 근무 시간 자동 집계",
    since: "2025. 01",
    period: "2025. 01",
    users: "전 임직원 (약 70명)",
    stack: ["Next.js", "TanStack Query", "Supabase", "Slack Web API", "Mantine UI", "Swift"],
    summary:
      "주간 40시간 자율 재택근무 환경이라 기존 근태 관리 SaaS를 그대로 적용하기 어려웠습니다. 동료의 현재 근무 상태를 알려면 Slack 메시지를 거슬러 올라가 찾아야 했고 주간 근무 시간도 각자 엑셀에 직접 적어 취합하던 불편을 풀기 위해 사내 맞춤 도구를 만들었습니다.",
    steps: [
      {
        frame: "screen",
        shots: [
          {
            image: "work-status-team",
            caption: "팀별 실시간 근무 상태를 확인하고 상단 버튼으로 내 상태를 변경하는 화면",
          },
        ],
      },
      {
        points: [
          {
            body: "현황판과 Slack에 상태를 두 번 입력하게 하면 쓰이지 않는다고 판단해 버튼 한 번으로 Slack 프로필 상태와 이모지가 자동 연동되고 그 기록이 제외 시간을 뺀 주간 근무 시간 집계와 엑셀 복사로 이어지게 묶었습니다.",
            strong: ["Slack 프로필 상태와 이모지가 자동 연동", "주간 근무 시간 집계와 엑셀 복사"],
          },
        ],
        frame: "inline",
        shots: [
          { image: "slack-profile-status", caption: "현황판에서 변경한 상태가 자동 반영된 Slack 프로필" },
          { image: "slack-name-status", caption: "Slack 메시지 목록의 이름 옆에도 동일한 상태 표시" },
        ],
      },
      {
        points: [
          {
            body: "개발팀에서 시작해 조회 화면 즉시 변경 버튼과 사업팀 구성원 추가 요청을 반영하며 전 임직원 70여 명으로 넓혔습니다. 웹 버전에 더해 macOS 메뉴바에서도 즉시 상태를 변경할 수 있도록 Swift로 메뉴바 앱을 추가 개발해 Slack 동기화와 자동 업데이트까지 지원했습니다. (피드백 - 사내 도구 및 업무 자동화)",
            strong: ["전 임직원 70여 명"],
            links: [{ text: "피드백 - 사내 도구 및 업무 자동화", href: "#feedback-tools" }],
          },
        ],
        frame: "screen",
        shots: [
          {
            image: "work-status-worktime",
            caption: "출퇴근 및 휴식 기록에서 제외 시간을 빼고 주간 누적 근무 시간을 자동 계산하는 화면",
          },
        ],
      },
    ],
  },
  {
    kind: "stage",
    id: "project-05",
    no: "05",
    title: "AI 계정 대시보드",
    sub: "Claude Code statusLine 기반 사용량 자동 수집 및 사내 계정 관리 대시보드",
    since: "2026. 06",
    period: "2026. 06 ~ 2026. 09",
    users: "개발팀",
    stack: ["Next.js", "Supabase", "Drizzle", "AWS Amplify", "Claude Code statusLine"],
    summary:
      "팀마다 나눠 쓰는 사내 Claude 계정은 리셋 시점과 결제일이 제각각이라 운영 담당자가 사용량을 일일이 직접 취합해야 했습니다. 이를 해결하기 위해 구성원 PC에 별도 데몬을 설치하지 않고도 사용량을 자동 수집하는 대시보드를 주말 동안 만들어 배포했습니다.",
    steps: [
      {
        points: [
          {
            body: "가장 단순한 수집 방식은 각 PC에 상시 구동되는 백그라운드 데몬을 설치하는 것이었지만 구성원들이 거부감을 느낄 수 있다고 판단했습니다. 대신 Claude Code 실행 중에만 동작하는 상태 표시줄(statusLine)을 활용해 설치 명령 한 줄로 사용 중에만 가볍게 수집하도록 설계했습니다.",
            strong: ["상태 표시줄(statusLine)"],
          },
        ],
        frame: "diagram",
        shots: [
          {
            image: "ai-usage-architecture",
            caption: "Claude Code의 statusLine 스크립트가 사용률을 조회해 대시보드 API로 전송하는 구조",
          },
        ],
      },
      {
        points: [
          {
            body: "계정과 배정 사용자별 주간 사용률, 리셋까지 남은 시간, 결제일, 하루 평균 사용률을 한 표에서 비교할 수 있게 구현했습니다.",
          },
        ],
        frame: "screen",
        shots: [
          {
            image: "ai-usage-dashboard",
            caption: "계정별 주간 사용량, 리셋까지 남은 시간, 결제일, 하루 평균 사용률을 비교하는 화면",
          },
        ],
      },
      {
        points: [
          {
            body: "배포 이후에는 평균치만으로는 사용량이 몰리는 계정을 판단하기 어렵다는 CTO의 요청을 반영해 리셋 주기별 주간 최대 사용량 비교 화면을 추가해 피크 사용량 기준으로도 계정을 재배분할 수 있게 개선했습니다.",
            strong: ["리셋 주기별 주간 최대 사용량 비교 화면"],
          },
        ],
        frame: "screen",
        shots: [
          {
            image: "ai-usage-weekly-peak",
            caption: "계정별 주간 최대 사용률을 주차별로 비교하는 표 (예시 데이터)",
          },
        ],
      },
    ],
  },
  {
    kind: "stage",
    id: "project-06",
    no: "06",
    title: "필라테스 센터 관리 앱",
    sub: "필라테스 센터의 회원 및 스케줄 관리와 레슨 예약, 전자 계약을 처리하는 웹 서비스",
    since: "2025. 12 ~",
    period: "2025. 12 ~",
    users: "필라테스 센터 (회원 약 300명, 강사 15명)",
    stack: ["Next.js", "TypeScript", "Mantine UI", "Prisma", "PostgreSQL", "Cloudflare", "Oracle Cloud", "Nginx"],
    summary:
      "실제 필라테스 센터에서 회원 300여 명과 강사 15명이 매일 사용하는 유료 운영 서비스입니다. 회원용 모바일 PWA와 운영자·강사용 관리 웹을 1인 풀스택으로 설계하고 개발해 예약부터 스케줄 관리, 전자 계약, 정산까지 센터 운영 전반을 한 서비스로 통합했습니다.",
    summaryStrong: ["회원 300여 명과 강사 15명이 매일 사용하는 유료 운영 서비스"],
    steps: [
      {
        points: [
          {
            body: "개인·그룹 레슨 정원 관리, 회원권 잔여 횟수 차감, 강사별 정기 스케줄처럼 상태가 서로 얽힌 예약·결제 도메인을 1인 풀스택으로 개발해야 했습니다. AI에게 구현을 맡길 때 도메인 규칙이 어긋나는 문제를 막기 위해 SpecKit 기반 SDD(명세 주도 개발)를 적용해 기능별 요구사항 명세와 태스크를 먼저 확정한 뒤 구현해 실서비스를 완성했습니다.",
            strong: ["SDD(명세 주도 개발)"],
          },
          {
            body: "회원이 수업을 예약하는 모바일 PWA와 운영자·강사가 강사별 일간·주간·월간 통합 스케줄, 정기 일정, 레슨 일지, 정산을 다루는 관리 웹을 역할에 맞게 나눠 개발했습니다. 회원권 판매 시 카카오톡 알림톡으로 전자 계약을 발송해 센터의 종이 계약 작성과 보관의 불편함을 해소했고 토스페이먼츠를 연동해 센터에서 구독료를 결제받고 있습니다.",
            strong: ["카카오톡 알림톡으로 전자 계약", "토스페이먼츠"],
          },
        ],
        frame: "screen",
        shots: [
          {
            image: "fit-studio-schedule",
            caption: "운영자와 강사가 일간·주간·월간 단위로 강사별 레슨 스케줄을 관리하는 실제 운영 화면",
          },
        ],
      },
      {
        points: [
          {
            body: "1인 유료 운영 서비스 특성상 고정 클라우드 비용을 줄이기 위해 Mac Mini 홈 서버에 Next.js 16과 PostgreSQL을 직접 올리고 Cloudflare DNS와 Oracle Cloud(Nginx)를 연결해 외부에 서비스하고 있습니다. GitHub Actions(self-hosted runner)와 PM2로 자동 배포 파이프라인을 구성했고 Sentry로 운영 에러를 추적하며 대응하고 있습니다.",
            strong: ["Mac Mini 홈 서버", "자동 배포 파이프라인", "Sentry"],
          },
        ],
        frame: "diagram",
        shots: [
          {
            image: "fit-studio-architecture",
            caption: "회원용 모바일 PWA, 관리 웹, 전자 계약과 카카오 알림톡 연동 및 홈 서버 구성",
          },
        ],
      },
    ],
  },
  {
    kind: "stage",
    id: "project-07",
    no: "07",
    title: "애견 놀이방 관리 앱",
    sub: "애견 놀이방의 입퇴장 시간표 관리와 5분 단위 잔여 시간 차감, 결제 내역을 관리하는 PWA",
    since: "2023. 03 ~",
    period: "2023. 03 ~",
    users: "애견 놀이방 매장 관리자",
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MariaDB", "PWA"],
    summary:
      "기존에는 매장에서 강아지 정보와 결제 내역, 남은 시간을 모두 수기 장부로 관리하느라 놀이방 이용 단위가 4시간, 8시간 두 가지뿐이었습니다. 5분 단위 자동 차감과 입퇴장 관리 앱을 도입해 보호자가 원하는 시간만큼 자유롭게 맡길 수 있게 되면서 이용자가 늘어 도입 1년 후 매장 매출이 54% 증가했습니다.",
    summaryStrong: ["도입 1년 후 매장 매출이 54% 증가"],
    steps: [
      {
        points: [
          {
            body: "매장에서 입퇴장을 기록하면 이용 시간이 5분 단위로 자동 계산되어 강아지별 선불 잔여 시간에서 차감되며 강아지별 주의사항과 결제·차감 이력을 한 화면에서 확인할 수 있습니다. 일일이 손으로 계산해 메신저로 보내던 이용 내역도 날짜별 이용 시간과 차감 후 잔여 시간을 묶어 보호자 안내 메시지로 자동 생성하고 원클릭 복사할 수 있게 구현했습니다.",
            strong: ["5분 단위로 자동 계산", "보호자 안내 메시지로 자동 생성"],
          },
        ],
        frame: "phone",
        shots: [
          { image: "petcare-timetable", caption: "강아지별 이용 시간과 주의사항" },
          { image: "petcare-message", caption: "보호자 안내용 이용 내역 메시지 자동 생성" },
        ],
      },
      {
        points: [
          {
            body: "매장 태블릿과 직원 스마트폰에서 별도 설치나 앱 스토어 심사 없이 바로 쓰고 수정 사항을 즉시 반영할 수 있도록 PWA로 만들었습니다. 바쁜 하원 시간대에 장부 기록과 계산, 보호자 응대에 들던 반복 업무를 크게 줄였습니다.",
            strong: ["별도 설치나 앱 스토어 심사 없이"],
          },
          {
            body: "2023년 출시 이후 3년 넘게 유료로 운영하며 매장의 실제 운영 요구를 반영해 기능을 꾸준히 넓혀 왔습니다. 초기 놀이방 시간표 관리에서 나아가 호텔링 예약 및 정산 기능까지 추가하며 놀이방을 운영하는 데 필수 앱이 되었습니다.",
            strong: ["2023년 출시 이후 3년 넘게 유료로 운영", "호텔링 예약 및 정산 기능"],
          },
        ],
        frame: "phone",
        shots: [
          { image: "petcare-hotel-calendar", caption: "호텔링 예약 월간 캘린더" },
          { image: "petcare-hotel-detail", caption: "호텔링 예약 상세와 요금 계산" },
        ],
      },
    ],
  },
];

export const feedbackHeading = { no: String(projects.length + 1).padStart(2, "0"), title: "동료 피드백" };

export const feedback: Feedback[] = [
  {
    type: "review",
    id: "feedback-qa",
    kind: "사전 이슈 예방 및 자체 QA (다면 평가)",
    image: "feedback-qa",
    question:
      "프로젝트 진행과정에서 생기는 모든사항을 잘 공유(진행과정, 문제상황, 수정사항 등)하여, 발생할수있는 이슈를 사전에 예방하는데 기여 하였는가?",
    score: "5. 매우 그렇다",
    comments: [
      "TC를 이용한 ai 테스트 툴을 자체 구현해서 실험적으로 사용하였고, QA 진행중에 발생할 수 있는 이슈들을 사전에 많이 잡아서, 전반적으로 QA시간 단축에 기여했음",
      "이번에 클라 이슈가 하나도 안나온거로 알고있는데 자체 QA 꼼꼼하게 봐주셔서 너무 좋았습니다! 고생하셨어요 👍",
      "싱크 미팅이 늦어지면서 스펙이 누락되지 않고 잘 진행되고 있는지 중간에 여러번 확인 요청을 드렸었는데, 꼼꼼하게 잘 챙겨주셔서 감사했습니다. 디펜던시가 많은 피쳐라 중간에 다른 피쳐의 영향을 받았었는데, 마지막까지 명확하게 싱크해 주셔서 이슈없이 잘 마무리할 수 있었던 것 같아요. 이번 피쳐도 고생 많으셨습니다!",
    ],
  },
  {
    type: "review",
    id: "feedback-comm",
    kind: "타 직군과의 협업 소통 (다면 평가)",
    image: "feedback-comm",
    question:
      "이번 프로젝트 진행 시 협업함에 있어 본인 직무의 내용을 잘 이해 할 수 있게 설명하였고, 상대방에게 질문 시 필요한 부분을 잘 정리하여 질문하였는가?",
    score: "5. 매우 그렇다",
    comments: [
      "프로젝트를 진행하면서 필요한 개선사항들을 본인 직무의 상황과 함께 잘 설명해주셔서 싱크를 맞추고 개선, 변경해나감에 있어서 편하게 진행 가능하도록 질문해주셨습니다!",
      "허들을 통해서든, 텍스트를 통해서든 깔끔하게 소통하시는 팀원이라고 생각했습니다.\n저도 윤기님 소통 방식 보면서 배운점이 많았습니다.\n앞으로도 잘 부탁드립니다.",
    ],
  },
  {
    type: "review",
    id: "feedback-code",
    kind: "코드 리뷰 (다면 평가)",
    image: "feedback-code",
    question: "코드 리뷰를 잘해주었는가?",
    score: "5. 매우 그렇다",
    comments: [
      "코드 리뷰를 통해 받은 피드백으로 가능한 만큼 리팩터링을 거칠 수 있어서 코드 퀄리티가 더 좋아졌다고 느꼈고, 꼼꼼히 봐주신다고 생각이 들어서 도움이 많이 되었습니다!",
      "코드 리뷰를 하실 때 단순히 “코드 컨벤션을 잘 지켰는가?”에 그치지 않고, PR에 연결된 이슈나 테크닥까지 꼼꼼히 살펴봐 주신 덕분에 사전에 발생할 수 있었던 이슈를 미리 잡을 수 있었습니다.\n\n큰 도움이 되었고, 앞으로도 많이 배울 수 있을 것 같아요. 감사합니다!",
    ],
  },
  {
    type: "note",
    id: "feedback-tools",
    kind: "사내 도구 및 업무 자동화",
    image: "feedback-tools",
    date: "25.11.07",
    paragraphs: [
      "윤기님 오랜만에 쓰는 피드백 입니다.\n오랜만에 이슈메이커 사용해보니 사용성이 더 좋아졌더라구요. 지금 하고 계시는 근무현황판 개선도 그렇고,\n업무 외에 직원들의 편의를 위해 노력해주셔서 감사합니다. 덕분에 편하게 잘 사용하고 있습니다!",
      "그 외에도 직무회의나 동료의 테크닥 발표 때 적극적으로 참여하는 모습도 보기 좋았습니다!\n저의 질문에도 빠르게 답변해주셔서 적응하는 데에 큰 도움이 됩니다. 👏\n앞으로 4팀에서 함께 잘 해봐요!",
    ],
  },
  {
    type: "note",
    id: "feedback-issue-maker",
    kind: "이슈 생성 자동화",
    image: "feedback-issue-maker",
    date: "24.04.03",
    paragraphs: [
      "윤기님 실시간으로 이슈 생성기를 사용한 후 '등급형 해당없음 항목 추가' 이슈를 모조리 생성한 후 편해서 피드백 드립니다. :+1\n앞으로도 이렇게 저희를 편하게 해주시면 너무 감사합니다ㅋㅋ\n입사하자마자 불편함 느끼시고 평일 저녁, 주말에 틈틈히 진행해주셔서 덕분에 4월 이슈 생성은 편하게 진행했네요\n감사합니다!",
    ],
  },
  {
    type: "note",
    id: "feedback-ai",
    kind: "AI 활용 및 기술 공유",
    image: "feedback-ai",
    date: "26.02.26",
    paragraphs: [
      "윤기님 안녕하세요!",
      "최근 AI 관련해서 공부 하시는 모습 보면서 많이 자극 받고 있습니다.\n같은 팀이 아니었다면 몰랐을 수도 있는데 같은 팀이 되어서 일하고보니 윤기님은 배울점이 많은 동료고, 개발자인 것 같아요.\n회사에서 일을 진행하면서도 평소 공부하고 관심있어 하던 AI를 어떻게 활용할지 고민하고 고민한 내용을 팀에 공유해주실 때 마다 감사드립니다! :)\n그래서 지금 AX팀에도 들어가 더 적극적으로 임하는 모습을 보니 저도 얼릉 AX팀에서 준비한 강의 들으며 열심히 따라가야겠다는 생각이 들어요.\n궁금한 거 있으면 윤기님께 많이 여쭤보고 조언을 얻어가며 같이 으쌰으쌰 해봐요!",
    ],
  },
  {
    type: "note",
    id: "feedback-culture",
    kind: "문제 인식과 팀 분위기",
    image: "feedback-culture",
    date: "26.06.01",
    paragraphs: [
      "일을 하다보면 적응이 되고 익숙해져서 불편함을 못 느끼고 기계적으로 하는 경우가 있는데 윤기님이 개선해야할 점이 보이거나 불편한 점들이 발견되면 주저하지 않고 말씀해주셔서 좋았어요.\n다만, 회사다보니까 그 모든 것을 다 적용하거나 바꾸기에 어려움이 있지만, 문제를 인식하고, 또 그걸 공유하는 분이 계셔야 바뀌는 것도 있다고 생각하거든요.",
      "또, 스크럼 때 윤기님이 TMI 라며 들고온 일상 이야기들, 그리고 플레이샵 때 손수 만들어온 카레와 귀여운 프로 동행까지,,,!\n저도 노력하긴 하지만 아직 팀 모임을 할 때 부족한 부분들이 많은데, 윤기님 덕분에 회의나 모임을 즐거운 분위기 속에서 이끌어가거나 편하게 진행할 수 있었던 것 같아요. 감사해요!",
    ],
  },
];

export function imageOf(name: ImageName): ImageEntry {
  return images[name];
}
