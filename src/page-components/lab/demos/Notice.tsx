import styles from './demos.module.css';

export type NoticeTone = 'info' | 'success' | 'danger';

/**
 * 결과 알림 상자. @ella-ds/react에 Alert가 없어 시맨틱 feedback 변수로 만든 임시 컴포넌트다.
 * (DS에 올릴 후보: Alert)
 */
export default function Notice({
  tone,
  title,
  children,
}: {
  tone: NoticeTone;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={`${styles.notice} ${styles[`notice-${tone}`]}`}>
      <strong>{title}</strong>
      {children && <div className={styles.noticeBody}>{children}</div>}
    </div>
  );
}
