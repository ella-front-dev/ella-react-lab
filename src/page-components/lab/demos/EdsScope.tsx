'use client';

import styles from './demos.module.css';

/**
 * 실험 데모 영역. 데모는 이 안에서 @ella-ds/react 컴포넌트와 --eds-* 시맨틱 변수만 쓴다.
 * 테마(ella·teal)와 라이트·다크는 <html data-theme·data-mode>가 정한다 (LabThemeSwitch, 레이아웃 초기 스크립트).
 */
export default function EdsScope({ children }: { children: React.ReactNode }) {
  return <div className={styles.scope}>{children}</div>;
}
