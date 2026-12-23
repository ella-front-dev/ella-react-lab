'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Badge, Button, Card } from '@ella-ds/react';

import ExampleBadge from '@/components/lab/ExampleBadge';
import styles from '@/components/lab/lab.module.css';
import { categories, experiments, records } from '@/lab/experiments';
import type { Experiment } from '@/lab/experiments';

const ALL = '전체';

/** 카테고리·상태 배지 (목록 카드와 상세 머리에서 같이 쓴다) */
export function ExperimentBadges({ experiment }: { experiment: Experiment }) {
  return (
    <div className={styles.badges}>
      <Badge>{experiment.category}</Badge>
      {experiment.example ? (
        <ExampleBadge />
      ) : (
        <Badge variant={experiment.status === 'done' ? 'success' : 'info'}>{experiment.status === 'done' ? '완료' : '진행 중'}</Badge>
      )}
      {experiment.steps.length > 1 && <Badge variant="info">{experiment.steps.length}단계</Badge>}
      {experiment.date && <span className={styles.meta}>{experiment.date}</span>}
    </div>
  );
}

export default function LabHome() {
  const [category, setCategory] = useState(ALL);
  const visible = category === ALL ? experiments : experiments.filter((e) => e.category === category);

  return (
    <div>
      <h1 className={styles.pageTitle}>실험</h1>
      <p className={styles.pageLead}>직접 겪은 문제를 문제 → 시도 → 결과로 적고, 데모로 다시 만들어 본 기록입니다.</p>

      <div role="group" aria-label="카테고리 필터" className={styles.filters}>
        {[ALL, ...categories].map((c) => (
          <Button key={c} size="sm" variant={c === category ? 'primary' : 'secondary'} aria-pressed={c === category} onClick={() => setCategory(c)}>
            {c}
          </Button>
        ))}
      </div>

      {records.length === 0 && (
        <div className={styles.empty}>
          <p className={styles.cardTitle}>아직 기록이 없습니다</p>
          <p className={styles.cardText}>직접 해 본 실험의 문제·시도·결과를 src/lab/experiments.ts에 적으면 여기에 쌓입니다.</p>
        </div>
      )}

      {visible.length > 0 && (
        <ul className={styles.grid}>
          {visible.map((e) => (
            <li key={e.slug}>
              <Link href={`/lab/${e.slug}`} className={styles.cardLink}>
                <Card>
                  <ExperimentBadges experiment={e} />
                  <h2 className={styles.cardTitle}>{e.title}</h2>
                  <p className={styles.cardText}>{e.summary}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
