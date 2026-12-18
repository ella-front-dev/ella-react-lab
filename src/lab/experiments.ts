// 실험 기록은 이 배열 한 곳에서만 관리한다.
// 연습장은 사용자가 직접 겪은 시행착오를 적는 곳이다. 아래 example: true 항목은
// 기존 샘플 코드를 읽고 틀을 보여 주려고 만든 예시라 사용자의 경험 기록이 아니다.

export type ExperimentStatus = 'done' | 'wip';

/** 기록의 근거가 되는 커밋 (짧은 해시 + 커밋 제목) */
export interface Evidence {
  hash: string;
  message: string;
}

export interface Experiment {
  slug: string;
  title: string;
  category: string;
  status: ExperimentStatus;
  summary: string;
  problem: string;
  attempt: string;
  result: string;
  date: string;
  /** 데모로 볼 수 있는 기존 화면 경로 (샘플 탭 아래) */
  demoHref?: string;
  /** true면 코드에서 뽑은 예시 항목 (사용자 기록 아님). 화면에 "예시" 배지를 단다 */
  example?: boolean;
  /** 기록의 근거 커밋. 화면에 목록으로 보여 준다 */
  evidence?: Evidence[];
  /** 고치기 전 코드 패턴 (한두 줄) */
  before?: string;
  /** 고친 뒤 코드 패턴 (한두 줄) */
  after?: string;
}

const EXAMPLE_RESULT = '예시 항목이라 결과 기록이 없다. 직접 확인한 결과를 적는 자리다.';

export const experiments: Experiment[] = [
  {
    slug: 'search-draft-applied',
    title: '검색 입력 조건과 조회 조건 분리',
    category: '검색·조회',
    status: 'done',
    summary: '입력할 때마다 조회 요청이 나가던 검색 화면을, 조회 버튼/Enter로만 조회하도록 고친 기록',
    problem:
      'company-search 화면을 실서버(next build + start)로 직접 조작해 보다가 발견했다. 입력값 state가 그대로 React Query 쿼리 키에 들어가 있어서 한 글자 칠 때마다 조회 요청이 나갔고, 조회 버튼(refetch 호출)은 사실상 의미가 없었다. 초기화 버튼은 state만 비우고 key는 바꾸지 않았다(key state는 있었지만 바꾸는 코드가 없었다). 그래서 값을 내부 상태로 들고 있는 고객검색·기간 입력에는 이전 값이 화면에 남았을 것이다 (추측: 커밋에는 "key로 다시 마운트한다"만 적혀 있다).',
    attempt:
      '입력 중인 조건(고객명·문의제목·기간 state)과 조회 조건(searchConditions state)을 나눴다. 쿼리 키에는 조회 조건과 정렬만 넣는다. 조회 버튼이나 Enter(한글 조합 중인 Enter는 제외)를 누를 때만 입력값을 trim해서 조회 조건으로 옮긴다. 조건이 그대로면 쿼리 키가 안 바뀌어 다시 불리지 않으므로 그때는 refetch()를 직접 부른다. 초기화는 입력 조건만 비우고 key 숫자를 1 올려서 고객검색·기간 입력을 다시 마운트한다. 목록은 다음 조회 전까지 그대로 둔다.',
    result:
      '커밋 db8bb6f 이후 조회 요청은 조회 버튼/Enter 때만 나간다. 몇 번 줄었는지 잰 기록은 없다. 아래 데모는 같은 패턴을 목업 데이터로 다시 만든 것으로, 고치기 전/후를 바꿔 가며 요청 수를 셀 수 있다. 원래 화면(샘플 > 모바일 웹 > company-search)은 고친 뒤 코드다.',
    date: '2026-09-14',
    before:
      "useQuery({ queryKey: [..., { customerName: customerSearch, inquiryTitle, startDate, endDate, sort }] })\n→ 입력 state가 곧 쿼리 키. 조회 버튼은 setQueryEnabled(true); refetch()\n초기화: state만 비움 (const [customerSearchKey] = useState(0) — setter 없음)",
    after:
      "const [searchConditions, setSearchConditions] = useState(EMPTY_CONDITIONS)\nuseQuery({ queryKey: [..., { ...searchConditions, sort }] })\n조회: setSearchConditions(trim한 입력값), 같으면 refetch()\n초기화: setConditionInputKey((k) => k + 1) → key로 다시 마운트",
    evidence: [
      { hash: '55dc89f', message: 'feat: company-search 질의 목록 페이지 UI 구현 — 입력 state를 쿼리 훅에 그대로 넘기는 코드가 처음 들어간 커밋' },
      { hash: '0aa3ab2', message: 'feat: company-search 기관 조회 및 입력 페이지 추가 — 조회 조건(고객검색·문의일자·문의제목) 필터 UI' },
      { hash: 'd47ea11', message: 'feat: company-search API 레이어 구축 (서비스, 타입, Mock) — React Query 훅' },
      { hash: 'db8bb6f', message: 'fix(mobile-web): company-search 스타일·검색·등록 모달과 깨진 이미지 수정 — 이 기록의 수정 커밋' },
    ],
  },
  {
    slug: 'excel-partial-failure',
    title: '엑셀 다운로드 부분 실패 정책',
    category: '엑셀',
    status: 'done',
    summary: '여러 API를 모아 엑셀로 받을 때, 전부 실패해도 성공 알림과 빈 파일이 나가던 문제를 고친 기록',
    problem:
      '검색 페이지 "호출 예시" 탭이 부르는 /api/users·products·orders에 Mock이 없어서 전부 404였다. 그런데 통합/다중 시트/고급 옵션 다운로드는 엔드포인트별 실패를 catch로 삼키고 계속 진행해서, 빈 파일(다중 시트는 에러 시트만 담긴 파일)을 내려주고 성공 알림을 띄웠다. 응답 상태 코드를 보지 않고 바로 response.json()을 불렀다. 그 전에(b27c5b1) 엑셀 다운로드 화면 3개가 워크북 생성·컬럼 너비 계산을 각자 다시 구현하고 있었고, 한 파일 안에서만 5번 복붙돼 있었다.',
    attempt:
      '먼저(b27c5b1) 화면들이 excelDownloader의 함수를 쓰게 바꾸고, 컬럼 너비 계산을 setAutoWidth 하나로 합치고, 다중 시트 함수를 추가하고, 목업 데이터 생성기를 excelDemoData 하나로 모았다. 그다음(0e43713) 상태 코드를 먼저 확인하고 실패면 파싱 전에 끊는 fetchJson으로 호출을 통일했다. 실패한 엔드포인트 수(failedCount)를 세서, 전부 실패하면 파일을 만들지 않고 에러를 던진다. 일부만 실패하면 기존대로 나머지 데이터로 진행한다. 세 엔드포인트의 Mock 핸들러도 추가했다.',
    result:
      '전부 실패하면 파일 없이 에러가 나고, 일부 실패는 나머지 데이터로 파일을 만든다. 다만 원래 코드는 일부 실패를 사용자에게 알리지 않는다(통합 시트는 조용히 빠지고, 다중 시트는 에러 시트가 남는다). 아래 데모의 "일부 실패" 경고 문구는 이 실험에서 덧붙인 것으로, 원래 코드에는 없다.',
    date: '2026-09-14',
    before:
      "const response = await fetch(url)\nconst data = await response.json()   // 상태 코드 확인 없음\ncatch {}  // 실패는 삼키고 다음으로\n→ 전부 실패해도 빈 배열로 파일 생성 + 성공 알림",
    after:
      "const data = await fetchJson(url)  // !response.ok면 throw\ncatch { failedCount++ }\nif (failedCount === apiEndpoints.length) throw new Error('모든 API 호출에 실패했습니다.')\n→ 일부 실패는 나머지로 진행",
    evidence: [
      { hash: 'b27c5b1', message: 'refactor: 엑셀 다운로드 중복 로직 통합 및 디렉토리 규칙 정리 — 화면 3개의 워크북·컬럼 너비 복붙을 excelDownloader로 통합' },
      { hash: '0e43713', message: 'fix(excel): API 호출 실패를 성공으로 알리던 문제 수정 — fetchJson, 전부 실패 시 throw' },
    ],
  },
  {
    slug: 'nested-form-performance',
    title: '대용량 중첩 폼 렌더링',
    category: '폼 성능',
    status: 'wip',
    summary: '그룹→구성→답변→하위답변 4단 중첩 폼을 하나의 useForm으로 다루는 샘플',
    problem: '4단 중첩 데이터 전체를 하나의 useForm에 등록하면 데이터가 많을 때 렌더링 비용이 커진다.',
    attempt: '샘플 코드는 그룹 단위 아코디언으로 표시 범위를 줄이고, GroupSection·ComponentSection·AnswerSection을 React.memo로 감싼다.',
    result: EXAMPLE_RESULT,
    date: '',
    example: true,
    demoHref: '/samples/backoffice',
  },
  {
    slug: 'large-form',
    title: '가상화 없는 대규모 폼',
    category: '폼 성능',
    status: 'wip',
    summary: '가상화 라이브러리 없이 React Hook Form으로 수백 개 입력 필드를 다루는 샘플',
    problem: '입력 필드가 수백 개인 폼에서 렌더링과 데이터 채우기가 화면을 막지 않게 해야 한다.',
    attempt: '샘플 코드는 React Hook Form을 mode: onSubmit, shouldUnregister: true로 쓰고, 대량 샘플 데이터 채우기와 구성 목록 늘리기를 useTransition/startTransition 안에서 한다.',
    result: EXAMPLE_RESULT,
    date: '',
    example: true,
    demoHref: '/samples/backoffice/large-form',
  },
  {
    slug: 'template-editor',
    title: '트리 + 그리드 서식 에디터',
    category: '화면 구조',
    status: 'wip',
    summary: '사이드 트리 선택 상태와 우측 그리드 데이터를 함께 움직이는 2단 화면 샘플',
    problem: '계층형 트리에서 노드를 고르면 우측 그리드 내용이 그 노드에 맞게 바뀌어야 한다.',
    attempt: '샘플 코드는 목록/새로 만들기/수정 페이지로 나누고, SidebarTree와 ContentDataGrid로 2단 화면을 구성한다.',
    result: EXAMPLE_RESULT,
    date: '',
    example: true,
    demoHref: '/samples/backoffice/template-editor',
  },
];

/** 사용자 본인의 기록 (예시 제외). 비어 있으면 빈 상태 문구를 보여 준다 */
export const records = experiments.filter((e) => !e.example);

export const categories = Array.from(new Set(experiments.map((e) => e.category)));

export function findExperiment(slug: string) {
  return experiments.find((e) => e.slug === slug);
}
