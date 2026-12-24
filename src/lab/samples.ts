// 샘플 탭 목록. 각 샘플은 실험 기록이 나온 실제 화면이다 (설명 문서가 아니라 화면을 바로 연다)

export interface Sample {
  name: string;
  title: string;
  description: string;
  href: string;
  /** 이 화면에서 나온 실험 (slug와 제목) */
  experiments: { slug: string; title: string }[];
  /** 화면과 함께 볼 문서 (선택) */
  extra?: { href: string; label: string };
}

export const samples: Sample[] = [
  {
    name: 'form-performance',
    title: '폼 성능',
    description: '대용량 폼 화면 3개를 탭으로 오갑니다. (1) 4단 중첩 서식 폼 (2) 가상화 없는 대규모 폼 (3) 트리 구조로 다시 설계한 템플릿 에디터',
    href: '/samples/backoffice',
    experiments: [{ slug: 'nested-form-performance', title: '대용량 중첩 폼 렌더링' }],
    extra: { href: '/samples/backoffice/about', label: '개발 기록 문서' },
  },
  {
    name: 'search-excel',
    title: '검색 · 엑셀 다운로드',
    description: '공통 검색 팝업(여러 API 선택, 클라이언트 데이터)과 엑셀 다운로드 데모',
    href: '/samples/backoffice/search',
    experiments: [{ slug: 'excel-partial-failure', title: '엑셀 다운로드 부분 실패 정책' }],
  },
  {
    name: 'common-code',
    title: '공통 코드',
    description: '공통 코드 조회와 값 → 라벨 변환 데모',
    href: '/samples/backoffice/demo',
    experiments: [],
  },
  {
    name: 'company-search',
    title: '모바일 웹 · 기업 탐색',
    description: '모바일 웹 레이아웃의 문의 목록·등록 화면. 검색 입력 조건과 조회 조건을 나눈 화면',
    href: '/samples/mobile-web/company-search',
    experiments: [{ slug: 'search-draft-applied', title: '검색 입력 조건과 조회 조건 분리' }],
  },
];
