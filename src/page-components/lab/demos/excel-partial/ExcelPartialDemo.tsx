'use client';

import { useState } from 'react';

import { Button } from '@ella-ds/react';

import styles from '../demos.module.css';
import EdsScope from '../EdsScope';
import Notice from '../Notice';

import { collectAfter, collectBefore, createMockFetch, ENDPOINTS, type Row, type Scenario } from './policy';

import { downloadDataAsExcel } from '@/lib/excelDownloader';

const SCENARIOS: { id: Scenario; label: string }[] = [
  { id: 'all-success', label: '모두 성공' },
  { id: 'partial', label: '일부 실패 (주문 404)' },
  { id: 'all-fail', label: '모두 실패 (전부 404)' },
];

interface Outcome {
  /** 파일을 만들 데이터. null이면 파일을 만들지 않는다 */
  rows: Row[] | null;
  tone: 'success' | 'info' | 'danger';
  title: string;
  detail: string;
}

async function runBefore(scenario: Scenario): Promise<Outcome> {
  const rows = await collectBefore(createMockFetch(scenario));

  // 고치기 전 화면은 함수가 에러 없이 끝나면 성공 알림을 띄웠다
  return {
    rows,
    tone: 'success',
    title: '통합 데이터가 다운로드되었습니다.',
    detail: rows.length === 0 ? '하지만 파일은 비어 있다 (0행).' : `${rows.length}행. 실패한 API가 있어도 알 수 없다.`,
  };
}

async function runAfter(scenario: Scenario): Promise<Outcome> {
  try {
    const { rows, failed } = await collectAfter(createMockFetch(scenario));
    if (failed.length > 0) {
      return {
        rows,
        tone: 'info',
        title: `일부 데이터 없이 내려받습니다 (${failed.join(', ')} 실패).`,
        detail: `${rows.length}행. 나머지 ${ENDPOINTS.length - failed.length}개 API 데이터로 진행한다.`,
      };
    }

    return { rows, tone: 'success', title: '통합 데이터가 다운로드되었습니다.', detail: `${rows.length}행.` };
  } catch (error) {
    return {
      rows: null,
      tone: 'danger',
      title: error instanceof Error ? error.message : '다운로드 중 오류가 발생했습니다.',
      detail: '파일을 만들지 않았다.',
    };
  }
}

function OutcomePanel({ heading, outcome, filename }: { heading: string; outcome: Outcome | null; filename: string }) {
  const rows = outcome?.rows;

  return (
    <section className={styles.panel} aria-label={heading}>
      <strong>{heading}</strong>
      {outcome ? (
        <>
          <Notice tone={outcome.tone} title={outcome.title}>
            {outcome.detail}
          </Notice>
          {rows && rows.length > 0 && (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">API_소스</th>
                  <th scope="col">id</th>
                  <th scope="col">name</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 6).map((row, i) => (
                  <tr key={i}>
                    <td>{String(row.API_소스)}</td>
                    <td>{String(row.id ?? '')}</td>
                    <td>{String(row.name ?? '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Button
            variant="secondary"
            size="sm"
            disabled={rows === null || rows === undefined}
            onClick={() => rows && downloadDataAsExcel(rows, { filename, sheetName: '통합데이터', autoWidth: true })}
          >
            {rows ? `이 결과 파일 내려받기 (${rows.length}행)` : '파일 없음'}
          </Button>
        </>
      ) : (
        <p className={styles.muted}>위에서 시나리오를 고르세요.</p>
      )}
    </section>
  );
}

export default function ExcelPartialDemo() {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [running, setRunning] = useState(false);
  const [before, setBefore] = useState<Outcome | null>(null);
  const [after, setAfter] = useState<Outcome | null>(null);

  const run = async (next: Scenario) => {
    // 실행 중에 다른 시나리오를 누르면 늦게 끝난 결과가 덮어쓰므로 막는다
    if (running) {
      return;
    }
    setScenario(next);
    setRunning(true);
    const [b, a] = await Promise.all([runBefore(next), runAfter(next)]);
    setBefore(b);
    setAfter(a);
    setRunning(false);
  };

  return (
    <EdsScope>
      <div className={styles.record}>
        <p className={styles.muted}>
          /api/users·products·orders 세 곳을 불러 한 시트로 합치는 다운로드입니다. 요청은 가짜 fetch라 네트워크로 나가지
          않고, 파일은 아래 버튼을 눌렀을 때만 만듭니다.
        </p>
        <div className={styles.row} role="group" aria-label="시나리오">
          {SCENARIOS.map((s) => (
            <Button
              key={s.id}
              variant={scenario === s.id ? 'primary' : 'secondary'}
              aria-pressed={scenario === s.id}
              loading={running && scenario === s.id}
              disabled={running && scenario !== s.id}
              onClick={() => run(s.id)}
            >
              {s.label}
            </Button>
          ))}
        </div>
        <div className={styles.columns}>
          <OutcomePanel heading="고치기 전" outcome={before} filename="lab_before" />
          <OutcomePanel heading="고친 뒤" outcome={after} filename="lab_after" />
        </div>
      </div>
    </EdsScope>
  );
}
