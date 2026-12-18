// 실험 기록은 이 배열 한 곳에서만 관리한다.
// 연습장은 사용자가 직접 겪은 시행착오를 적는 곳이다. 아래 example: true 항목은
// 기존 샘플 코드를 읽고 틀을 보여 주려고 만든 예시라 사용자의 경험 기록이 아니다.

export type ExperimentStatus = 'done' | 'wip';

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
}

const EXAMPLE_RESULT = '예시 항목이라 결과 기록이 없다. 직접 확인한 결과를 적는 자리다.';

export const experiments: Experiment[] = [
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
