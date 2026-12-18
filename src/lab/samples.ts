// 샘플 탭 목록. 각 샘플은 기존 화면으로 연결된다.

export interface Sample {
  name: string;
  title: string;
  description: string;
  href: string;
}

export const samples: Sample[] = [
  {
    name: 'backoffice',
    title: 'Back Office',
    description: '4단 중첩 서식 폼, Large Form, 템플릿 에디터, 공통 코드·검색 데모',
    href: '/samples/backoffice/about',
  },
  {
    name: 'dsp',
    title: 'DSP',
    description: 'DSP 공통 프로젝트(공통 컴포넌트·유틸리티) 소개 화면',
    href: '/samples/dsp',
  },
  {
    name: 'inquiry-board',
    title: '앱 채널 · Biz Navi',
    description: '앱 채널 레이아웃의 문의 목록·등록 화면',
    href: '/samples/app-channel/inquiry-board',
  },
  {
    name: 'download',
    title: '앱 채널 · 다운로드',
    description: '반응형 앱 다운로드 랜딩 화면',
    href: '/samples/app-channel/download',
  },
];
