import type { Metadata } from 'next';

import classNames from 'classnames/bind';
import styles from 'sample-lib-design-system/layout/tablet-pc';

import 'sample-lib-design-system/core-styles';
import { Providers } from '@/components/context/providers';
import { DebugToolDsp } from '@/components/dev/debug-tool';
import { DspGtmIframe } from '@/components/dev/dsp-gtm-iframe';
import SampleBackLink from '@/components/lab/SampleBackLink';
import { AppChannelHeader } from '@/components/layout/app-channel/header';
import { APP_ENV, MSW_ENABLED } from '@/constants/environments';

const cx = classNames.bind(styles);

export const metadata: Metadata = {
  title: '영업지원 앱 (Demo)',
  description: '설명',
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false
  }
};

export default function InquiryBoardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={APP_ENV === 'prd' ? '' : 'stg'}>
        <DspGtmIframe />
        <Providers enableMocking={MSW_ENABLED}>
          <div className={cx('wrap', 'tablet-pc')} id="wrap" style={{ transition: 'transform 0.25s ease-out' }}>
            {/* wrap은 height:100% 플렉스 열이라 링크를 바깥에 두면 높이가 넘친다. sticky 헤더 위 첫 줄로 둔다 */}
            <SampleBackLink />
            <AppChannelHeader />
            {children}
          </div>
        </Providers>
        <DebugToolDsp />
      </body>
    </html>
  );
}
