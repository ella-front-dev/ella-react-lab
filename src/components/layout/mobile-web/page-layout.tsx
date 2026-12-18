import React, { ReactNode } from 'react';

import { BodySection } from './body-section';
import { MobileWebBottomBar } from './bottom-bar';
import { Contents } from './contents';

interface MobileWebPageLayoutProps {
  /** 페이지 타이틀 */
  pageTitle?: string;
  /** BottomBar 표시 여부 (기본값: true) */
  isBottomBar?: boolean;
  /** 커스텀 BottomBar (기본값: <MobileWebBottomBar />) */
  bottomBar?: ReactNode;
  children: ReactNode;
}

export const MobileWebPageLayout = ({
  pageTitle = '',
  isBottomBar = true,
  bottomBar = <MobileWebBottomBar />,
  children,
}: MobileWebPageLayoutProps) => {
  return (
    <>
      <BodySection>
        <Contents title={pageTitle}>{children}</Contents>
      </BodySection>
      {isBottomBar && bottomBar}
    </>
  );
};
