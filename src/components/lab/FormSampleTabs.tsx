'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './sample-tabs.module.css';

/** 폼 성능 실험의 원래 화면 3개를 한 샘플로 묶는 탭. 화면마다 주소가 따로 있어 링크 탭(nav + aria-current)으로 만든다 */
const TABS = [
  { href: '/samples/backoffice', label: '(1) 4단 중첩 서식 폼', match: (p: string) => p === '/samples/backoffice' },
  { href: '/samples/backoffice/large-form', label: '(2) 대규모 폼', match: (p: string) => p.startsWith('/samples/backoffice/large-form') },
  { href: '/samples/backoffice/template-editor', label: '(3) 템플릿 에디터', match: (p: string) => p.startsWith('/samples/backoffice/template-editor') },
];

export default function FormSampleTabs() {
  const pathname = usePathname() ?? '';
  if (!TABS.some((t) => t.match(pathname))) return null;

  return (
    <nav aria-label="폼 성능 샘플" className={styles.tabs}>
      <span className={styles.title}>폼 성능 샘플</span>
      <ul className={styles.list}>
        {TABS.map((t) => {
          const current = t.match(pathname);
          return (
            <li key={t.href}>
              <Link href={t.href} className={styles.tab} aria-current={current ? 'page' : undefined}>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/lab/nested-form-performance" className={styles.exp}>
        실험 기록 보기 →
      </Link>
    </nav>
  );
}
