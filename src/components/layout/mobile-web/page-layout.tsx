import type { ReactNode } from 'react';

import styles from './mobile-web.module.css';

interface MobileWebPageLayoutProps {
  /** 본문 위 제목. 없으면 그리지 않는다 */
  pageTitle?: string;
  /** 화면 아래에 붙는 버튼 영역 */
  bottomBar?: ReactNode;
  children: ReactNode;
}

export const MobileWebPageLayout = ({ pageTitle, bottomBar, children }: MobileWebPageLayoutProps) => (
  <>
    <main className={styles.contents}>
      {pageTitle && <h2 className={styles['page-title']}>{pageTitle}</h2>}
      {children}
    </main>
    {bottomBar && <div className={styles['bottom-bar']}>{bottomBar}</div>}
  </>
);

/** 모바일 폭으로 가운데 정렬되는 바깥 틀 */
export const MobileWebWrap = ({ children }: { children: ReactNode }) => (
  <div className={styles.wrap}>{children}</div>
);
