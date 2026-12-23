'use client';

import styles from './demos.module.css';

/**
 * 실험 데모 영역. 데모는 이 안에서 @ella-ds/react 컴포넌트와 --eds-* 시맨틱 변수만 쓴다.
 * 테마(teal)는 루트 레이아웃의 App이 정한다.
 */
export default function EdsScope({ children }: { children: React.ReactNode }) {
  return <div className={styles.scope}>{children}</div>;
}
