'use client';

import '@ella-ds/tokens/themes/ella.css';
import '@ella-ds/css/index.css';

import styles from './demos.module.css';

/**
 * @ella-ds 화면 범위. 실험 데모는 이 안에서 @ella-ds/react 컴포넌트와 --eds-* 시맨틱 변수만 쓴다.
 * 연습장 틀(LabShell)은 아직 MUI라서, 테마 속성은 데모 영역에만 붙인다.
 */
export default function EdsScope({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="ella" data-mode="light" className={styles.scope}>
      {children}
    </div>
  );
}
