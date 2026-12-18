'use client';

import styles from './demos.module.css';
import EdsScope from './EdsScope';

import type { Experiment } from '@/lab/experiments';

/** 기록의 고치기 전/후 코드 패턴과 근거 커밋. 값이 없으면 아무것도 그리지 않는다 */
export default function RecordExtras({ experiment }: { experiment: Experiment }) {
  const { before, after, evidence } = experiment;
  if (!before && !after && !evidence?.length) {
    return null;
  }

  return (
    <EdsScope>
      <div className={styles.record}>
        {(before || after) && (
          <section aria-label="코드 패턴" className={styles.columns}>
            {before && (
              <div>
                <h2>고치기 전</h2>
                <pre className={styles.code}>{before}</pre>
              </div>
            )}
            {after && (
              <div>
                <h2>고친 뒤</h2>
                <pre className={styles.code}>{after}</pre>
              </div>
            )}
          </section>
        )}
        {evidence?.length ? (
          <section aria-label="근거 커밋">
            <h2>근거 커밋</h2>
            <ul className={styles.evidence}>
              {evidence.map((e) => (
                <li key={e.hash}>
                  <code>{e.hash}</code> {e.message}
                </li>
              ))}
            </ul>
            <p className={styles.muted}>커밋 제목의 옛 화면 이름은 지금 이름(company-search, mobile-web)으로 바꿔 적었고, — 뒤는 이 기록에서 덧붙인 설명이다.</p>
          </section>
        ) : null}
      </div>
    </EdsScope>
  );
}
