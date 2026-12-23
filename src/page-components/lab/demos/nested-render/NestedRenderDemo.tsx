'use client';

import { memo, useEffect, useRef, useState } from 'react';

import { Button, Select } from '@ella-ds/react';
import { useForm, type UseFormRegister } from 'react-hook-form';

import styles from '../demos.module.css';
import EdsScope from '../EdsScope';
import Notice from '../Notice';

/**
 * (1) 렌더링 기법으로 버티기 — 같은 4단 중첩 폼을 두 방식으로 그려 첫 렌더 시간을 잰다.
 * 고치기 전: 모든 그룹을 펼쳐 한 번에 그림 (memo 없음)
 * 고친 뒤: 그룹 아코디언(열린 그룹만 그림) + 섹션 React.memo
 * 원래 화면은 그룹 20 × 구성 200이지만, 데모는 브라우저가 멈추지 않도록 규모를 줄였다.
 */

type Mode = 'before' | 'after';

interface Item {
  id: string;
  label: string;
}

interface Group {
  id: string;
  title: string;
  items: Item[];
}

/** 구성 하나에 입력 필드 3개 (이름·값·메모) */
const FIELDS = ['name', 'value', 'memo'] as const;

function makeGroups(groupCount: number, itemCount: number): Group[] {
  return Array.from({ length: groupCount }, (_, g) => ({
    id: `g${g}`,
    title: `그룹 ${g + 1}`,
    items: Array.from({ length: itemCount }, (_, i) => ({ id: `g${g}-i${i}`, label: `구성 ${i + 1}` })),
  }));
}

type FormValues = Record<string, string>;

function ItemRow({ item, register }: { item: Item; register: UseFormRegister<FormValues> }) {
  return (
    <div className={styles.row}>
      <span className={styles.muted} style={{ width: '4rem' }}>
        {item.label}
      </span>
      {FIELDS.map((f) => (
        <input key={f} aria-label={`${item.label} ${f}`} className={styles.nativeInput} {...register(`${item.id}.${f}`)} />
      ))}
    </div>
  );
}

function GroupBody({ group, register }: { group: Group; register: UseFormRegister<FormValues> }) {
  return (
    <div className={styles.panel}>
      {group.items.map((item) => (
        <ItemRow key={item.id} item={item} register={register} />
      ))}
    </div>
  );
}

/** 고친 뒤: 바뀌지 않은 그룹은 다시 그리지 않는다 */
const MemoGroupBody = memo(GroupBody);

function NestedForm({ mode, groups, onRendered }: { mode: Mode; groups: Group[]; onRendered: () => void }) {
  // 원래 화면처럼 4단 전체를 useForm 하나에 등록한다
  const { register } = useForm<FormValues>();
  const [openId, setOpenId] = useState<string | null>(groups[0]?.id ?? null);

  // 첫 렌더가 화면에 그려진 다음 프레임에 시간을 잰다
  useEffect(() => {
    requestAnimationFrame(onRendered);
    // 처음 그렸을 때 한 번만 잰다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (mode === 'before') {
    return (
      <div className={styles.panel}>
        {groups.map((g) => (
          <section key={g.id} aria-label={g.title}>
            <strong>{g.title}</strong>
            <GroupBody group={g} register={register} />
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      {groups.map((g) => {
        const open = openId === g.id;
        return (
          <section key={g.id} aria-label={g.title}>
            <Button variant="ghost" size="sm" aria-expanded={open} onClick={() => setOpenId(open ? null : g.id)}>
              {open ? '▾' : '▸'} {g.title} ({g.items.length})
            </Button>
            {open && <MemoGroupBody group={g} register={register} />}
          </section>
        );
      })}
    </div>
  );
}

const GROUP_OPTIONS = ['5', '10', '20'].map((v) => ({ value: v, label: `그룹 ${v}개` }));
const ITEM_OPTIONS = ['20', '50', '100'].map((v) => ({ value: v, label: `구성 ${v}개` }));

export default function NestedRenderDemo() {
  const [groupCount, setGroupCount] = useState('10');
  const [itemCount, setItemCount] = useState('50');
  const [run, setRun] = useState<{ mode: Mode; groups: Group[]; key: number } | null>(null);
  const [results, setResults] = useState<{ mode: Mode; fields: number; ms: number }[]>([]);
  const startRef = useRef(0);

  const fieldCount = Number(groupCount) * Number(itemCount) * FIELDS.length;

  const render = (mode: Mode) => {
    startRef.current = performance.now();
    setRun({ mode, groups: makeGroups(Number(groupCount), Number(itemCount)), key: Date.now() });
  };

  const onRendered = () => {
    const ms = Math.round(performance.now() - startRef.current);
    setResults((prev) => [{ mode: run?.mode ?? 'before', fields: fieldCount, ms }, ...prev].slice(0, 6));
  };

  return (
    <EdsScope>
      <div className={styles.panel}>
        <div className={styles.row}>
          <Select label="그룹" size="sm" options={GROUP_OPTIONS} value={groupCount} onChange={(e) => setGroupCount(e.target.value)} />
          <Select label="그룹당 구성" size="sm" options={ITEM_OPTIONS} value={itemCount} onChange={(e) => setItemCount(e.target.value)} />
          <Button variant="secondary" onClick={() => render('before')}>
            고치기 전으로 그리기
          </Button>
          <Button onClick={() => render('after')}>고친 뒤로 그리기</Button>
          <Button variant="ghost" onClick={() => setRun(null)} disabled={!run}>
            지우기
          </Button>
        </div>
        <p className={styles.muted}>
          입력 필드 {fieldCount.toLocaleString()}개. 고치기 전은 전부 한 번에 그려서, 규모를 키우면 몇 초 동안 화면이 멈출 수 있습니다.
        </p>

        {results.length > 0 && (
          <Notice tone="info" title="첫 렌더 시간 (클릭 → 화면에 그려질 때까지)">
            <ul className={styles.evidence}>
              {results.map((r, i) => (
                <li key={i}>
                  {r.mode === 'before' ? '고치기 전' : '고친 뒤'} · 필드 {r.fields.toLocaleString()}개 · <strong>{r.ms.toLocaleString()}ms</strong>
                </li>
              ))}
            </ul>
          </Notice>
        )}

        {run && <NestedForm key={run.key} mode={run.mode} groups={run.groups} onRendered={onRendered} />}
      </div>
    </EdsScope>
  );
}
