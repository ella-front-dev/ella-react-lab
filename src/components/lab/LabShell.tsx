'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Button, Overlay } from '@ella-ds/react';

import LabThemeSwitch from './LabThemeSwitch';
import styles from './lab.module.css';

import { categories, experiments, records } from '@/lab/experiments';

const tabs = [
  { href: '/', label: '실험', match: (p: string) => p === '/' || p.startsWith('/lab/') },
  { href: '/samples', label: '샘플', match: (p: string) => p.startsWith('/samples') },
];

/** PC 폭(768px 이상)이 되면 true. 드로어는 모바일 폭에서만 쓴다 */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

function ExperimentNav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="실험 목록" className={styles.nav}>
      {records.length === 0 && <p className={styles.meta}>아직 기록이 없습니다</p>}
      {categories.map((category) => (
        <div key={category} className={styles.navGroup}>
          <h2 className={styles.navHeading}>{category}</h2>
          <ul className={styles.navList}>
            {experiments
              .filter((e) => e.category === category)
              .map((e) => {
                const href = `/lab/${e.slug}`;
                const current = pathname === href;

                return (
                  <li key={e.slug}>
                    <Link href={href} onClick={onNavigate} aria-current={current ? 'page' : undefined} className={styles.navLink}>
                      {e.title}
                      {e.example && <span className={styles.meta}> (예시)</span>}
                    </Link>
                    {/* 여러 단계로 푼 실험은 단계로 바로 가는 링크를 단다 */}
                    {current && e.steps.length > 1 && (
                      <ul className={styles.navSteps}>
                        {e.steps.map((step, i) => (
                          <li key={step.title ?? i}>
                            <a href={`#step-${i + 1}`} onClick={onNavigate}>
                              {step.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function LabShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDesktop = useIsDesktop();

  // PC 폭이 되면 드로어(모바일 전용)를 닫는다
  useEffect(() => {
    if (isDesktop) {
      setDrawerOpen(false);
    }
  }, [isDesktop]);

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Button
          variant="ghost"
          size="sm"
          className={styles.menuButton}
          aria-label="실험 목록 열기"
          aria-expanded={drawerOpen}
          aria-controls="lab-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          ☰
        </Button>
        <Link href="/" className={styles.brand}>
          <span aria-hidden className={styles.brandMark} />
          React Lab
        </Link>
        <nav aria-label="주 메뉴" className={styles.tabs}>
          {tabs.map((tab) => (
            <Link key={tab.href} href={tab.href} aria-current={tab.match(pathname) ? 'page' : undefined} className={styles.tab}>
              {tab.label}
            </Link>
          ))}
        </nav>
        <LabThemeSwitch className={styles.headerTheme} />
      </header>

      <Overlay open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div id="lab-drawer" className={styles.drawer}>
          <ExperimentNav pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
        </div>
      </Overlay>

      <div className={styles.body}>
        <aside className={styles.aside}>
          <ExperimentNav pathname={pathname} />
        </aside>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
