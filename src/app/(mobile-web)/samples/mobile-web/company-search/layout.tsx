import type { Metadata } from 'next';

import { App } from '@ella-ds/react';

import '@ella-ds/tokens/themes/teal.css';
import '@ella-ds/css/index.css';

import { Providers } from '@/components/context/providers';
import SampleBackLink from '@/components/lab/SampleBackLink';
import { MobileWebHeader } from '@/components/layout/mobile-web/header';
import { MobileWebWrap } from '@/components/layout/mobile-web/page-layout';
import { MSW_ENABLED } from '@/constants/environments';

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
    <html lang="ko" data-mode="light">
      <body>
        <Providers enableMocking={MSW_ENABLED}>
          <App theme="teal">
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
