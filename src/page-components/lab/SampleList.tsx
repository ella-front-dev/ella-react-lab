'use client';

import Link from 'next/link';

import { Button, Card } from '@ella-ds/react';

import styles from '@/components/lab/lab.module.css';
import { samples } from '@/lab/samples';

export default function SampleList() {
  return (
    <div>
      <h1 className={styles.pageTitle}>샘플</h1>
      <p className={styles.pageLead}>실험 기록이 나온 실제 화면입니다. 각 샘플은 원래 레이아웃으로 열립니다.</p>
      <ul className={styles.grid}>
        {samples.map((s) => (
          <li key={s.name}>
            <Card
              footer={
                <Button variant="secondary" size="sm" href={s.href}>
                  화면 열기
                </Button>
              }
            >
              <h2 className={styles.cardTitle}>{s.title}</h2>
              <p className={styles.cardText}>{s.description}</p>
              {s.experiments.length > 0 && (
                <>
                  <p className={styles.meta} style={{ margin: '12px 0 4px' }}>
                    관련 실험
                  </p>
                  <ul className={styles.navList}>
                    {s.experiments.map((e) => (
                      <li key={e.slug}>
                        <Link href={`/lab/${e.slug}`} className={styles.navLink}>
                          {e.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {s.extra && (
                <p className={styles.meta} style={{ margin: '8px 0 0' }}>
                  <Link href={s.extra.href} className={styles.navLink}>
                    {s.extra.label}
                  </Link>
                </p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
