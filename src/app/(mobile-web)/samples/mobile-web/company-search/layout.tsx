import type { Metadata } from 'next';

import { App } from '@ella-ds/react';
import { colorModeInitScript } from '@ella-ds/react/server';

import '@ella-ds/tokens/themes/teal.css';
import '@ella-ds/tokens/themes/ella.css';
import '@ella-ds/css/index.css';

import { Providers } from '@/components/context/providers';
import SampleBackLink from '@/components/lab/SampleBackLink';
import { MobileWebHeader } from '@/components/layout/mobile-web/header';
import { MobileWebWrap } from '@/components/layout/mobile-web/page-layout';
import { MSW_ENABLED } from '@/constants/environments';
import { labThemeInitScript } from '@/lab/theme';

export const metadata: Metadata = {
  title: '기업 탐색 샘플',
  description: '문의 목록 조회와 신규 질의 등록 모바일 웹 샘플',
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false
  }
};

export default function CompanySearchLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-theme="teal" suppressHydrationWarning>
      <head>
        {/* 저장된 테마·색 모드를 첫 화면 전에 적용한다 (LabThemeSwitch, ColorModeToggle과 같은 키) */}
        <script dangerouslySetInnerHTML={{ __html: labThemeInitScript + colorModeInitScript }} />
      </head>
      <body>
        <Providers enableMocking={MSW_ENABLED}>
          <App>
            {/* 모바일 폭 틀. PC에서는 가운데 정렬된다 */}
            <MobileWebWrap>
              <SampleBackLink />
              <MobileWebHeader title="기업 탐색" />
              {children}
            </MobileWebWrap>
          </App>
        </Providers>
      </body>
    </html>
  );
}
