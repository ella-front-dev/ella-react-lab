'use client';

import { useState } from 'react';

import { Badge, Button, Checkbox, Input, List, ListItem } from '@ella-ds/react';
import { QueryClient, QueryClientProvider, keepPreviousData, useQuery } from '@tanstack/react-query';

import styles from '../demos.module.css';
import EdsScope from '../EdsScope';

import { EMPTY_CONDITIONS, fakeSearch, type SearchConditions } from './mockSearch';

type Mode = 'before' | 'after';

const MODE_LABEL: Record<Mode, string> = {
  before: '고치기 전: 입력값 = 쿼리 키',
  after: '고친 뒤: 입력 조건 / 조회 조건 분리',
};

const trimConditions = (c: SearchConditions): SearchConditions => ({
  ...c,
  customerName: c.customerName.trim(),
  inquiryTitle: c.inquiryTitle.trim(),
});

function SearchForm({ mode, onRequest }: { mode: Mode; onRequest: (c: SearchConditions) => void }) {
  // 입력 중인 조건
  const [draft, setDraft] = useState<SearchConditions>(EMPTY_CONDITIONS);
  // 조회 버튼/Enter로 확정한 조건. 고친 뒤 모드에서만 쿼리 키로 쓴다
  const [applied, setApplied] = useState<SearchConditions>(EMPTY_CONDITIONS);
  // 기간 입력은 비제어(값을 DOM이 들고 있음)라, 초기화할 때 key를 바꿔 다시 마운트해야 화면 값도 비워진다
  const [inputKey, setInputKey] = useState(0);
  // 고치기 전 모드는 원래 버그(초기화해도 화면 값이 남음)를 보여야 하므로 끈 채로 시작한다
  const [remountOnReset, setRemountOnReset] = useState(mode === 'after');

  const params = mode === 'before' ? draft : applied;

  const { data = [], isFetching, refetch } = useQuery({
    queryKey: ['lab-search-draft', mode, params],
    queryFn: () => {
      onRequest(params);

      return fakeSearch(params);
    },
    placeholderData: keepPreviousData,
  });

  const handleSearch = () => {
    if (mode === 'before') {
      // 원래 코드: 조회 버튼은 refetch만 불렀다. 쿼리는 이미 입력할 때마다 나가고 있었다
      refetch();

      return;
    }

    const next = trimConditions(draft);
    // 조건이 같으면 쿼리 키가 그대로라 자동으로 다시 불리지 않으므로 직접 다시 조회한다
    if (JSON.stringify(next) === JSON.stringify(applied)) {
      refetch();

      return;
    }
    setApplied(next);
  };

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합 중 Enter는 글자 확정용이라 무시한다
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      handleSearch();
    }
  };

  // 입력한 조건만 비운다. 목록은 다음 조회 전까지 그대로 둔다 (고친 뒤 모드)
  const handleReset = () => {
    setDraft(EMPTY_CONDITIONS);
    if (remountOnReset) {
      setInputKey((key) => key + 1);
    }
  };

  const update = (field: keyof SearchConditions) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setDraft((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <Input label="고객명" value={draft.customerName} onChange={update('customerName')} onKeyDown={handleEnter} />
        <Input label="문의제목" value={draft.inquiryTitle} onChange={update('inquiryTitle')} onKeyDown={handleEnter} />
      </div>
      <div key={inputKey} className={styles.row}>
        <label className={styles.field}>
          <span>문의일자 시작 (비제어)</span>
          <input type="date" className={styles.nativeInput} onChange={update('startDate')} />
        </label>
        <label className={styles.field}>
          <span>문의일자 끝 (비제어)</span>
          <input type="date" className={styles.nativeInput} onChange={update('endDate')} />
        </label>
      </div>
      <div className={styles.row}>
        <Button variant="primary" onClick={handleSearch}>
          조회
        </Button>
        <Button variant="secondary" onClick={handleReset}>
          초기화
        </Button>
        <Checkbox
          label="초기화할 때 key로 기간 입력 다시 마운트"
          checked={remountOnReset}
          onChange={(e) => setRemountOnReset(e.target.checked)}
        />
      </div>

      <div className={styles.columns}>
        <div>
          <p className={styles.muted}>입력 중인 조건 (draft)</p>
          <pre className={styles.code}>{JSON.stringify(draft, null, 1)}</pre>
        </div>
        <div>
          <p className={styles.muted}>{mode === 'before' ? '쿼리 키 = draft 그대로' : '조회 조건 (applied, 쿼리 키)'}</p>
          <pre className={styles.code}>{JSON.stringify(params, null, 1)}</pre>
        </div>
      </div>

      <p className={styles.muted} aria-live="polite">
        결과 {data.length}건 {isFetching && '· 조회 중'}
      </p>
      <List divided>
        {data.slice(0, 5).map((item) => (
          <ListItem
            key={item.id}
            subtitle={`${item.customerName} · ${item.inquiryDate}`}
            suffix={<Badge variant={item.status === '답변완료' ? 'success' : 'neutral'}>{item.status}</Badge>}
          >
            {item.title}
          </ListItem>
        ))}
      </List>
      {data.length > 5 && <p className={styles.muted}>외 {data.length - 5}건</p>}
    </div>
  );
}

export default function SearchDraftDemo() {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } } })
  );
  const [mode, setMode] = useState<Mode>('before');
  const [log, setLog] = useState<string[]>([]);

  const handleRequest = (c: SearchConditions) =>
    setLog((prev) => [`#${prev.length + 1} ${JSON.stringify(c)}`, ...prev]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setLog([]);
    queryClient.clear();
  };

  return (
    <EdsScope>
      <QueryClientProvider client={queryClient}>
        <div className={styles.record}>
          <div className={styles.row} role="group" aria-label="동작 비교">
            {(['before', 'after'] as const).map((m) => (
              <Button
                key={m}
                variant={mode === m ? 'primary' : 'secondary'}
                aria-pressed={mode === m}
                onClick={() => switchMode(m)}
              >
                {MODE_LABEL[m]}
              </Button>
            ))}
          </div>
          <p className={styles.muted}>
            가짜 조회(300ms)라 실제 네트워크 요청은 없습니다. 고객명에 &quot;샘플고객1&quot;을 한 글자씩 쳐 보고 요청 수를 비교해
            보세요.
          </p>

          <SearchForm key={mode} mode={mode} onRequest={handleRequest} />

          <div className={styles.panel}>
            <div>
              <p className={styles.muted}>조회 요청 수</p>
              <span className={styles.counter} aria-live="polite">
                {log.length}
              </span>
            </div>
            <ol className={styles.log} aria-label="요청 기록">
              {log.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </div>
        </div>
      </QueryClientProvider>
    </EdsScope>
  );
}
