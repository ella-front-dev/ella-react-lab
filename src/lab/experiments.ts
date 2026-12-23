// 실험 기록은 이 배열 한 곳에서만 관리한다.
// 연습장은 사용자가 직접 겪은 시행착오를 적는 곳이다. example: true 항목은
// 기존 샘플 코드를 읽고 만든 예시라 사용자의 경험 기록이 아니다 (지금은 없음).
// 한 이슈를 여러 번에 걸쳐 풀었으면 steps에 차례로 적는다 (한 번이면 steps가 하나).

export type ExperimentStatus = 'done' | 'wip';

/** 기록의 근거. hash는 커밋 짧은 해시, 커밋이 아니면 문서 위치(README, about 화면) */
export interface Evidence {
  hash: string;
  message: string;
}

/** 한 번의 시도 기록: 문제 → 시도 → 결과 */
export interface ExperimentStep {
  /** 단계 제목. steps가 하나뿐이면 비워 둔다 */
  title?: string;
  problem: string;
  attempt: string;
  result: string;
  /** 고치기 전 코드 패턴 (한두 줄) */
  before?: string;
  /** 고친 뒤 코드 패턴 (한두 줄) */
  after?: string;
  /** 기록의 근거 커밋. 화면에 목록으로 보여 준다 */
  evidence?: Evidence[];
  /** 이 단계 아래에 바로 그리는 데모 (page-components/lab/demos의 키) */
  demo?: string;
}

export interface Experiment {
  slug: string;
  title: string;
  category: string;
  status: ExperimentStatus;
  summary: string;
  date: string;
  /** 이 기록의 원래 화면 (샘플 탭 아래) */
  sampleHref?: string;
  /** true면 코드에서 뽑은 예시 항목 (사용자 기록 아님). 화면에 "예시" 배지를 단다 */
  example?: boolean;
  steps: ExperimentStep[];
}

export const experiments: Experiment[] = [
  {
    slug: 'search-draft-applied',
    title: '검색 입력 조건과 조회 조건 분리',
    category: '공통 시스템',
    status: 'done',
    summary: '입력할 때마다 조회 요청이 나가던 검색 화면을, 조회 버튼/Enter로만 조회하도록 고친 기록',
    date: '2026-09-14',
    sampleHref: '/samples/mobile-web/company-search',
    steps: [
      {
        problem:
          'company-search 화면을 실서버(next build + start)로 직접 조작해 보다가 발견했다. 입력값 state가 그대로 React Query 쿼리 키에 들어가 있어서 한 글자 칠 때마다 조회 요청이 나갔고, 조회 버튼(refetch 호출)은 사실상 의미가 없었다. 초기화 버튼은 state만 비우고 key는 바꾸지 않았다(key state는 있었지만 바꾸는 코드가 없었다). 그래서 값을 내부 상태로 들고 있는 고객검색·기간 입력에는 이전 값이 화면에 남았을 것이다 (추측: 커밋에는 "key로 다시 마운트한다"만 적혀 있다).',
        attempt:
          '입력 중인 조건(고객명·문의제목·기간 state)과 조회 조건(searchConditions state)을 나눴다. 쿼리 키에는 조회 조건과 정렬만 넣는다. 조회 버튼이나 Enter(한글 조합 중인 Enter는 제외)를 누를 때만 입력값을 trim해서 조회 조건으로 옮긴다. 조건이 그대로면 쿼리 키가 안 바뀌어 다시 불리지 않으므로 그때는 refetch()를 직접 부른다. 초기화는 입력 조건만 비우고 key 숫자를 1 올려서 고객검색·기간 입력을 다시 마운트한다. 목록은 다음 조회 전까지 그대로 둔다.',
        result:
          '커밋 b769504 이후 조회 요청은 조회 버튼/Enter 때만 나간다. 몇 번 줄었는지 잰 기록은 없다. 아래 데모는 같은 패턴을 목업 데이터로 다시 만든 것으로, 고치기 전/후를 바꿔 가며 요청 수를 셀 수 있다. 원래 화면(샘플 > 모바일 웹 · 기업 탐색)은 고친 뒤 코드다.',
        before:
          "useQuery({ queryKey: [..., { customerName: customerSearch, inquiryTitle, startDate, endDate, sort }] })\n→ 입력 state가 곧 쿼리 키. 조회 버튼은 setQueryEnabled(true); refetch()\n초기화: state만 비움 (const [customerSearchKey] = useState(0) — setter 없음)",
        after:
          "const [searchConditions, setSearchConditions] = useState(EMPTY_CONDITIONS)\nuseQuery({ queryKey: [..., { ...searchConditions, sort }] })\n조회: setSearchConditions(trim한 입력값), 같으면 refetch()\n초기화: setConditionInputKey((k) => k + 1) → key로 다시 마운트",
        evidence: [
          { hash: '7660788', message: 'feat: company-search 질의 목록 페이지 UI 구현 — 입력 state를 쿼리 훅에 그대로 넘기는 코드가 처음 들어간 커밋' },
          { hash: 'd382225', message: 'feat: company-search 기관 조회 및 입력 페이지 추가 — 조회 조건(고객검색·문의일자·문의제목) 필터 UI' },
          { hash: '0d46552', message: 'feat: company-search API 레이어 구축 (서비스, 타입, Mock) — React Query 훅' },
          { hash: 'b769504', message: 'fix(mobile-web): company-search 스타일·검색·등록 모달과 깨진 이미지 수정 — 이 기록의 수정 커밋' },
        ],
        demo: 'search-draft',
      },
    ],
  },
  {
    slug: 'excel-partial-failure',
    title: '엑셀 다운로드 부분 실패 정책',
    category: '공통 시스템',
    status: 'done',
    summary: '여러 API를 모아 엑셀로 받을 때, 전부 실패해도 성공 알림과 빈 파일이 나가던 문제를 고친 기록',
    date: '2026-09-14',
    sampleHref: '/samples/backoffice/search',
    steps: [
      {
        problem:
          '검색 페이지 "호출 예시" 탭이 부르는 /api/users·products·orders에 Mock이 없어서 전부 404였다. 그런데 통합/다중 시트/고급 옵션 다운로드는 엔드포인트별 실패를 catch로 삼키고 계속 진행해서, 빈 파일(다중 시트는 에러 시트만 담긴 파일)을 내려주고 성공 알림을 띄웠다. 응답 상태 코드를 보지 않고 바로 response.json()을 불렀다. 그 전에(d9a99b7) 엑셀 다운로드 화면 3개가 워크북 생성·컬럼 너비 계산을 각자 다시 구현하고 있었고, 한 파일 안에서만 5번 복붙돼 있었다.',
        attempt:
          '먼저(d9a99b7) 화면들이 excelDownloader의 함수를 쓰게 바꾸고, 컬럼 너비 계산을 setAutoWidth 하나로 합치고, 다중 시트 함수를 추가하고, 목업 데이터 생성기를 excelDemoData 하나로 모았다. 그다음(6583e47) 상태 코드를 먼저 확인하고 실패면 파싱 전에 끊는 fetchJson으로 호출을 통일했다. 실패한 엔드포인트 수(failedCount)를 세서, 전부 실패하면 파일을 만들지 않고 에러를 던진다. 일부만 실패하면 기존대로 나머지 데이터로 진행한다. 세 엔드포인트의 Mock 핸들러도 추가했다.',
        result:
          '전부 실패하면 파일 없이 에러가 나고, 일부 실패는 나머지 데이터로 파일을 만든다. 다만 원래 코드는 일부 실패를 사용자에게 알리지 않는다(통합 시트는 조용히 빠지고, 다중 시트는 에러 시트가 남는다). 아래 데모의 "일부 실패" 경고 문구는 이 실험에서 덧붙인 것으로, 원래 코드에는 없다.',
        before:
          "const response = await fetch(url)\nconst data = await response.json()   // 상태 코드 확인 없음\ncatch {}  // 실패는 삼키고 다음으로\n→ 전부 실패해도 빈 배열로 파일 생성 + 성공 알림",
        after:
          "const data = await fetchJson(url)  // !response.ok면 throw\ncatch { failedCount++ }\nif (failedCount === apiEndpoints.length) throw new Error('모든 API 호출에 실패했습니다.')\n→ 일부 실패는 나머지로 진행",
        evidence: [
          { hash: 'd9a99b7', message: 'refactor: 엑셀 다운로드 중복 로직 통합 및 디렉토리 규칙 정리 — 화면 3개의 워크북·컬럼 너비 복붙을 excelDownloader로 통합' },
          { hash: '6583e47', message: 'fix(excel): API 호출 실패를 성공으로 알리던 문제 수정 — fetchJson, 전부 실패 시 throw' },
        ],
        demo: 'excel-partial',
      },
    ],
  },
  {
    slug: 'nested-form-performance',
    title: '대용량 중첩 폼 렌더링',
    category: '폼 성능',
    status: 'done',
    summary:
      '19초 걸리던 4단 중첩 서식 화면을 세 번에 걸쳐 풀었다. (1) 렌더링 기법으로 버티기 → (2) 가상화 없이 어디까지 버티는지 확인 → (3) 트리 구조로 다시 설계(최종)',
    date: '2025-11-25',
    sampleHref: '/samples/backoffice/about',
    steps: [
      {
        title: '(1) 렌더링 기법으로 버티기',
        problem:
          '서식 수정 화면에 들어가면 그룹 20개 × 구성 200개 규모 데이터에서 화면이 뜨기까지 약 19초(총 렌더링 19,297ms)가 걸렸다. 어디서 시간이 드는지 보려고 API 호출, JSON 파싱, React Hook Form reset, 컴포넌트 렌더링(Profiler onRender)을 구간별로 재 봤고, 대량 데이터를 한 번에 그리는 렌더링이 화면을 막고 있었다.',
        attempt:
          '다섯 가지를 차례로 시도했다.\n1) React.memo·useMemo·useCallback: 리렌더링은 확연히 줄었지만 첫 화면은 여전히 느렸다.\n2) 그룹을 10개씩 무한 스크롤: 그룹이 많은 목록은 괜찮았지만 구성이 200개 넘는 그룹에서 브라우저가 멈췄다.\n3) react-virtuoso를 그룹과 구성 양쪽에 적용(보이는 것만 그리기): 가상화가 겹치면서 높이 계산이 깨져 하얀 화면이 떴다.\n4) 그룹은 아코디언 + 구성은 10개씩 무한 스크롤: 첫 화면은 빨라졌지만 스크롤할 때마다 쌓이는 로딩 때문에 200개쯤에선 오히려 더 느렸다.\n5) 그룹은 아코디언 + GroupSection·ComponentSection에 React.memo: 열린 그룹만 그리고, 바뀌지 않은 섹션은 다시 그리지 않게 했다.',
        result:
          '5)로 체감할 만큼 좋아졌고, 지금 Back Office 코드가 이 상태다. 가상화는 3)의 중첩 문제로 걷어냈고 react-virtuoso 의존성도 지웠다. 알게 된 것: 가상화는 한 단계에만 써야 안정적이다. 하지만 근본 원인은 렌더링 방식이 아니라 4단 중첩 전체를 useForm 하나에 등록하는 구조라고 판단했다. 부작용: memo를 쓴 뒤 "구성추가" 버튼이 이상하게 보였다. 마지막 구성인지 판단하는 부분이 다시 그려지지 않아서라고 추정하며, 원인은 확인하지 못했다.',
        before: '그룹 20 × 구성 200 전체를 한 화면·한 useForm에 한꺼번에 그림 → 약 19초',
        after: '그룹 아코디언(열린 것만 그림) + GroupSection·ComponentSection React.memo. 가상화 철회',
        evidence: [
          { hash: '53d4828', message: 'feat : 대규모 입력폼으로 인한 성능 이슈에 따른 폼 구성' },
          { hash: 'README', message: 'README "대표 실험: 대용량 중첩 폼 렌더링" — 시도·알게 된 것·남은 상태' },
          { hash: 'about', message: '/samples/backoffice/about "주요 성능 이슈 & 해결 과정" — 구간별 측정, 해결방법 1~5, 부작용' },
        ],
        demo: 'nested-render',
      },
      {
        title: '(2) 가상화 없는 거대 폼',
        problem:
          '(1)에서 가상화를 걷어내고 나니, 가상화 없이도 버틸 수 있는지가 궁금했다. 구성 200개 이상, 입력 필드 800개 이상인 극단적인 폼에서 렌더링과 대량 데이터 채우기가 화면을 막지 않는지 확인해야 했다.',
        attempt:
          'React Hook Form을 mode: onSubmit, shouldUnregister: true로 써서 입력할 때마다 검증·리렌더링이 일어나지 않게 했다(비제어 방식: 값은 DOM이 들고 있음). 대량 샘플 데이터 채우기와 구성 목록 늘리기는 useTransition/startTransition 안에서 해서, 급하지 않은 갱신으로 표시해 입력·클릭이 먼저 처리되게 했다. Performance API로 렌더링 시간과 메모리를 쟀다.',
        result:
          '800개 필드에서도 React Hook Form의 비제어 방식은 충분히 빨랐다. 가상화 없이 useTransition만으로도 화면이 멈추는 느낌을 줄일 수 있었다. 첫 렌더링보다 값이 바뀔 때의 리렌더링을 줄이는 게 더 중요했다. 이 결과로 (1)의 느림이 폼 라이브러리 한계가 아니라 구조 문제라는 판단에 힘이 실렸다.',
        before: '(1)의 중첩 폼: 4단 데이터를 한 화면에 전부 등록',
        after: '평평한 대규모 폼 + onSubmit 검증 + shouldUnregister + startTransition으로 데이터 채우기',
        evidence: [
          { hash: '53d4828', message: 'feat : 대규모 입력폼으로 인한 성능 이슈에 따른 폼 구성' },
          { hash: 'about', message: '/samples/backoffice/about "Large Form - 대규모 폼 성능 최적화" — 히스토리와 인사이트' },
        ],
        demo: 'large-form',
      },
      {
        title: '(3) 트리 구조로 다시 설계 (최종)',
        problem:
          '(1)의 아코디언 + memo로 성능은 견딜 만해졌지만, 4단 중첩 전체를 한 페이지·한 useForm에 담는 구조는 그대로였다. 요구사항이 앞으로 더 늘어날 가능성이 높아 "작동한다"와 "유지보수할 수 있다"는 별개라고 봤다.',
        attempt:
          '왼쪽 SidebarTree(계층 트리)에서 노드를 고르면 오른쪽 ContentDataGrid에 그 노드의 내용만 보여 주는 2단 화면으로 바꿨다. 전체 데이터를 한 번에 그리지 않고 고른 부분만 그린다. 복잡한 한 페이지 대신 목록/새로 만들기/수정 페이지로 나눠 역할을 분명히 했다.',
        result:
          '최종 구조로 채택했다. 한 번에 그리는 양이 고른 노드만큼으로 줄어, 가상화 같은 렌더링 기법 없이도 데이터 크기에 덜 묶인다. 단기 최적화보다 장기 유지보수성과 확장성을 택한 결정이다.',
        before: '4단 중첩 전체를 한 페이지 + 한 useForm (아코디언 + memo로 버팀)',
        after: 'SidebarTree + ContentDataGrid: 고른 노드만 그림, 목록/새로 만들기/수정 페이지 분리',
        evidence: [
          { hash: '14e215e', message: 'feat : Tree 구조 UI' },
          { hash: 'about', message: '/samples/backoffice/about "전략적 결정: TemplateEditor 형태로 전면 재설계"' },
        ],
        demo: 'tree-editor',
      },
    ],
  },
];

/** 사용자 본인의 기록 (예시 제외). 비어 있으면 빈 상태 문구를 보여 준다 */
export const records = experiments.filter((e) => !e.example);

export const categories = Array.from(new Set(experiments.map((e) => e.category)));

export function findExperiment(slug: string) {
  return experiments.find((e) => e.slug === slug);
}
