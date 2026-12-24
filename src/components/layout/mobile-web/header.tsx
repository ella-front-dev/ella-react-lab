'use client';

import { useRouter } from 'next/navigation';

import { Button, Icon } from '@ella-ds/react';

import styles from './mobile-web.module.css';

interface MobileWebHeaderProps {
  title?: string;
  /** 메뉴 버튼을 눌렀을 때. 없으면 메뉴 버튼을 그리지 않는다 */
  onMenuClick?: () => void;
}

/** 뒤로 / 제목 / 메뉴 세 칸짜리 모바일 헤더 */
export const MobileWebHeader = ({ title = '', onMenuClick }: MobileWebHeaderProps) => {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <Button variant="ghost" size="sm" iconOnly aria-label="뒤로" onClick={() => router.back()}>
        <Icon>←</Icon>
      </Button>
      <h1 className={styles['header-title']}>{title}</h1>
      {onMenuClick ? (
        <Button variant="ghost" size="sm" iconOnly aria-label="전체메뉴" onClick={onMenuClick}>
          <Icon>☰</Icon>
        </Button>
      ) : (
        <span />
      )}
    </header>
  );
};
