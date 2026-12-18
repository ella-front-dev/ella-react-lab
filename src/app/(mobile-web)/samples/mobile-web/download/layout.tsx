import type { Metadata } from 'next';

import 'sample-lib-design-system/layout/responsive';
import 'sample-lib-design-system/core-styles';
import { Providers } from '@/components/context/providers';
import { DebugToolPanel } from '@/components/dev/debug-tool';
import { GtmIframeLoader } from '@/components/dev/gtm-iframe';
import SampleBackLink from '@/components/lab/SampleBackLink';
import { APP_ENV, MSW_ENABLED } from '@/constants/environments';

export const metadata: Metadata = {
  title: '샘플 앱 (Demo)',
  description: '언제 어디서나 샘플 앱 데모를 만나보세요.',
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false
  }
};

export default function DownloadLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={APP_ENV === 'prd' ? '' : 'stg'}>
        <GtmIframeLoader />
        <SampleBackLink />
        <Providers enableMocking={MSW_ENABLED}>{children}</Providers>
        <DebugToolPanel />
      </body>
    </html>
  );
}
