'use client';

import { Button, Card } from '@ella-ds/react';

import styles from '@/components/lab/lab.module.css';
import type { Experiment, ExperimentStep } from '@/lab/experiments';
import { labDemos } from '@/page-components/lab/demos';
import RecordExtras from '@/page-components/lab/demos/RecordExtras';
import { ExperimentBadges } from '@/page-components/lab/LabHome';

const sections = [
  { key: 'problem', label: '문제' },
  { key: 'attempt', label: '시도' },
  { key: 'result', label: '결과' },
] as const;

function StepRecord({ step, id, multi }: { step: ExperimentStep; id: string; multi: boolean }) {
  const Demo = step.demo ? labDemos[step.demo] : undefined;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.step}>
      {multi ? (
        <h2 id={`${id}-title`} className={styles.stepTitle}>
          {step.title}
        </h2>
      ) : (
        <h2 id={`${id}-title`} className={styles.srOnly}>
          기록
        </h2>
      )}
      <Card>
        {sections.map((s) => (
          <div key={s.key} className={styles.recordSection}>
            <h3 className={styles.recordLabel}>{s.label}</h3>
            <p className={styles.recordText}>{step[s.key]}</p>
          </div>
        ))}
      </Card>

      <RecordExtras step={step} />

      {Demo && (
        <>
          <h3 className={styles.demoHeading}>데모</h3>
          <Demo />
        </>
      )}
    </section>
  );
}

export default function ExperimentDetail({ experiment }: { experiment: Experiment }) {
  const multi = experiment.steps.length > 1;

  return (
    <article>
      <header className={styles.detailHead}>
        <ExperimentBadges experiment={experiment} />
        <h1 className={styles.pageTitle}>{experiment.title}</h1>
        <p className={styles.pageLead}>{experiment.summary}</p>
        {experiment.sampleHref && (
          <div className={styles.detailActions}>
            <Button variant="secondary" size="sm" href={experiment.sampleHref}>
              원래 화면 보기 (샘플)
            </Button>
          </div>
        )}
      </header>

      {multi && (
        <nav aria-label="단계">
          <ol className={styles.stepNav}>
            {experiment.steps.map((step, i) => (
              <li key={step.title ?? i}>
                <Button variant="ghost" size="sm" href={`#step-${i + 1}`}>
                  {step.title}
                </Button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {experiment.steps.map((step, i) => (
        <StepRecord key={step.title ?? i} step={step} id={`step-${i + 1}`} multi={multi} />
      ))}
    </article>
  );
}
