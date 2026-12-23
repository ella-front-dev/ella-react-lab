// 샘플 탭 목록. 각 샘플은 실험 기록의 원래 화면이다.

export interface Sample {
  name: string;
  title: string;
  description: string;
  href: string;
  /** 이 화면에서 나온 실험 (slug와 제목) */
  experiments: { slug: string; title: string }[];
}

export const samples: Sample[] = [
  {
    name: 'backoffice',
    title: 'Back Office',
    description: '4단 중첩 서식 폼, Large Form, 템플릿 에디터, 엑셀 다운로드·공통 코드 데모',
    href: '/samples/backoffice/about',
    experiments: [
      { slug: 'nested-form-performance', title: '대용량 중첩 폼 렌더링' },
      { slug: 'excel-partial-failure', title: '엑셀 다운로드 부분 실패 정책' },
    ],
  },
  {
    name: 'company-search',
    title: '모바일 웹 · 기업 탐색',
    description: '모바일 웹 레이아웃의 문의 목록·등록 화면',
    href: '/samples/mobile-web/company-search',
    experiments: [{ slug: 'search-draft-applied', title: '검색 입력 조건과 조회 조건 분리' }],
  },
];
