'use client';

import { useRef, useState, useTransition } from 'react';

import { Button, Checkbox, Input, Select } from '@ella-ds/react';
import { useForm } from 'react-hook-form';

import styles from '../demos.module.css';
import EdsScope from '../EdsScope';
import Notice from '../Notice';

/**
 * (2) 가상화 없는 거대 폼 — 평평한 대규모 폼에 샘플 데이터를 채울 때,
 * startTransition으로 감싸면 그동안에도 위 입력창이 바로 반응하는지 직접 쳐 본다.
 * 폼은 원래 화면처럼 mode: onSubmit + shouldUnregister (입력할 때마다 검증·리렌더링 없음).
 */

const SIZE_OPTIONS = ['200', '400', '800'].map((v) => ({ value: v, label: `필드 ${v}개` }));

type FormValues = Record<string, string>;

export default function LargeFormDemo() {
  const [size, setSize] = useState('400');
  const [rows, setRows] = useState<number[]>([]);
  const [useTransitionFill, setUseTransitionFill] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [probe, setProbe] = useState('');
  const startRef = useRef(0);
  const { register, reset } = useForm<FormValues>({ mode: 'onSubmit', shouldUnregister: true });

  const fill = () => {
    const count = Number(size);
    const next = Array.from({ length: count }, (_, i) => i);
    const values = Object.fromEntries(next.map((i) => [`f${i}`, `샘플 값 ${i + 1}`]));
    startRef.current = performance.now();

    const apply = () => {
      setRows(next);
      reset(values);
    };
    if (useTransitionFill) {
      startTransition(apply);
    } else {
      apply();
    }
    requestAnimationFrame(() => requestAnimationFrame(() => setLastMs(Math.round(performance.now() - startRef.current))));
  };

  return (
    <EdsScope>
      <div className={styles.panel}>
        <div className={styles.row}>
          <Select label="필드 수" size="sm" options={SIZE_OPTIONS} value={size} onChange={(e) => setSize(e.target.value)} />
          <Checkbox label="startTransition으로 채우기" checked={useTransitionFill} onChange={(e) => setUseTransitionFill(e.target.checked)} />
          <Button onClick={fill} loading={isPending}>
            샘플 데이터 채우기
          </Button>
          <Button variant="ghost" onClick={() => setRows([])} disabled={rows.length === 0}>
            비우기
          </Button>
        </div>

        <Input
          label="반응 확인용 입력창"
          helperText="채우기를 누른 직후 여기에 글자를 쳐 보세요. startTransition을 끄면 채우는 동안 글자가 늦게 나타납니다."
          value={probe}
          onChange={(e) => setProbe(e.target.value)}
        />

        {lastMs !== null && (
          <Notice tone="info" title={`채우기 → 화면 반영까지 약 ${lastMs.toLocaleString()}ms`}>
            {isPending ? '아직 그리는 중입니다 (급하지 않은 갱신).' : `필드 ${rows.length.toLocaleString()}개를 그렸습니다.`}
          </Notice>
        )}

        {rows.length > 0 && (
          <form aria-label="거대 폼" className={styles.columns} onSubmit={(e) => e.preventDefault()}>
            {rows.map((i) => (
              <label key={i} className={styles.field}>
                <span>필드 {i + 1}</span>
                <input className={styles.nativeInput} {...register(`f${i}`)} />
              </label>
            ))}
          </form>
        )}
      </div>
    </EdsScope>
  );
}
