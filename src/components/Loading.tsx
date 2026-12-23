import { Spinner } from '@ella-ds/react';

import styles from './Loading.module.css';

// 전역 로딩 컴포넌트
export function GlobalLoading() {
  return (
    <div className={styles.global}>
      <Spinner size="lg" label="데이터를 불러오는 중" />
      <p className={styles.globalText}>데이터를 불러오는 중...</p>
    </div>
  );
}

// 페이지 내 로딩 컴포넌트
export function PageLoading() {
  return (
    <div className={styles.page}>
      <Spinner label="로딩 중" />
      <p className={styles.text}>로딩 중...</p>
    </div>
  );
}

// 카드/섹션 내 로딩 컴포넌트
export function SectionLoading() {
  return (
    <div className={styles.section}>
      <Spinner size="sm" label="처리 중" />
      <p className={styles.text}>처리 중...</p>
    </div>
  );
}
