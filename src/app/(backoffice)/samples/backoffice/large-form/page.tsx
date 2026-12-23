"use client";
import React, { Suspense, useEffect, useState, startTransition, useTransition } from 'react';

import { Badge, Button, Card, Input, Select, Spinner } from '@ella-ds/react';
import { useForm, FormProvider, useFieldArray, useFormContext, Controller, type FieldValues, type UseFormReturn } from 'react-hook-form';
// NOTE: 이 실험은 "가상화 없이" 어디까지 버티는지 확인하는 것이 목적이라 가상화 라이브러리를 쓰지 않는다.
// (react-virtuoso 는 Back Office 실험에서 중첩 문제로 철회하면서 의존성에서도 제거했다.)

import styles from './large-form.module.css';

const MODE_OPTIONS = [{ value: 'create', label: '생성 모드' }, { value: 'edit', label: '수정 모드' }];
const TYPE_OPTIONS = [{ value: '', label: '타입' }, { value: 'FP', label: 'FP' }, { value: 'BP', label: 'BP' }];
const VALUE_TYPE_OPTIONS = [{ value: '', label: 'VALUE' }, { value: 'TEXT', label: 'TEXT' }, { value: 'NUM', label: 'NUM' }];
const SERVICE_OPTIONS = [{ value: '', label: '서비스' }, { value: 'Group1', label: 'Group1' }, { value: 'Group2', label: 'Group2' }];

/**
 * High-level FormData shape optimized for partial loading & large lists.
 */
export interface SubAnswer { id: string; code: string; content: string; }
export interface Answer { id: string; code: string; content: string; type?: string; serviceCode?: string; valueType?: string; subAnswers?: SubAnswer[]; }
export interface ComponentItem { id: string; seq: number; code: string; name: string; answers?: Answer[]; }
export interface GroupItem { id: string; seq: number; code: string; name: string; startDate?: string; endDate?: string; components?: ComponentItem[]; }
export interface FormData { title: string; groups: GroupItem[]; meta?: { formId?: string; mode: 'create' | 'edit' }; }

const EMPTY_FORM: FormData = { title: '', groups: [], meta: { mode: 'create' } };

/**
 * Performance notes:
 * - Each level isolated in RHF via nested FormProvider or controlled boundary to avoid cascading re-renders.
 * - Virtualization optional once counts exceed threshold.
 * - Lazy registration: only register visible items (accordion open or within viewport) for extremely large data.
 */
export default function LargeFormPage() {
  const methods = useForm<FormData>({
    defaultValues: EMPTY_FORM,
    mode: 'onSubmit', // 대량 입력 성능 최적화
    shouldUnregister: true, // 접힌/미표시 영역은 레지스트리에서 제거
  });

  const { control, handleSubmit, register, formState, setValue } = methods;
  const { fields: groupFields, append: appendGroup, replace: replaceGroups } = useFieldArray({ control, name: 'groups' });
  const [isPending, startUITransition] = useTransition();

  // 대량 샘플 데이터 생성기
  const buildSampleGroups = (componentCount = 200, answersPer = 4, subPer = 2): GroupItem[] => {
    const mkId = () => crypto.randomUUID();
    const sub = (ai: number) => Array.from({ length: subPer }).map((_, si) => ({ id: mkId(), code: `SUB_${ai + 1}_${si + 1}`, content: `하위 ${ai + 1}-${si + 1}` }));
    const ans = () => Array.from({ length: answersPer }).map((_, ai) => ({ id: mkId(), code: `ANS_${ai + 1}`, content: `답변 ${ai + 1}`, type: 'FP', valueType: 'TEXT', serviceCode: 'Group1', subAnswers: sub(ai) }));
    const comps = Array.from({ length: componentCount }).map((_, ci) => ({ id: mkId(), seq: ci + 1, code: `CMP_${String(ci + 1).padStart(3, '0')}`, name: `컴포넌트 ${ci + 1}`, answers: ans() }));

    return [{ id: mkId(), seq: 1, code: 'GRP_001', name: '샘플 그룹', startDate: '', endDate: '', components: comps }];
  };

  // 샘플 주입: 즉시 또는 transition으로 분할 스케줄
  const loadLargeSample = (useTransitionMode: boolean) => {
    performance.mark('sample-load-start');
    setValue('title', '샘플 서식');
    const groups = buildSampleGroups(200, 4, 2);
    const exec = () => replaceGroups(groups);
    if (useTransitionMode) {
      startUITransition(exec);
    } else {
      exec();
    }
    performance.mark('sample-load-end');
    performance.measure('sample-load', 'sample-load-start', 'sample-load-end');
  };

  // 그룹을 추가할 때 성능 마킹
  const addGroup = () => {
    performance.mark('add-group-start');
    appendGroup({ id: crypto.randomUUID(), seq: groupFields.length + 1, code: '', name: '', components: [] });
    performance.mark('add-group-end');
    performance.measure('add-group', 'add-group-start', 'add-group-end');
  };

  const onSubmit = () => {
    performance.mark('submit-start');
    // Simulate async save
    setTimeout(() => {
      performance.mark('submit-end');
      performance.measure('form-submit', 'submit-start', 'submit-end');
      // Inspect measure in Performance panel
    }, 300);
  };

  return (
    <FormProvider {...methods}>
      <main className={styles.page}>
        <h1 className={styles.title}>대용량 서식 편집 (Prototype)</h1>
        {/* 폼 헤더: 대부분 Uncontrolled */}
        <Card className={styles.toolbar}>
          <div className={styles.toolbarRow}>
          <div className={styles.w240}><Input label="서식 제목" size="sm" {...register('title', { required: '서식 제목 필수' })} errorMessage={formState.errors.title?.message} /></div>
          {/* Controlled Select 예시 */}
          <Controller
            name="meta.mode"
            control={control}
            defaultValue="create"
            render={({ field }) => (
              <Select {...field} value={field.value ?? 'create'} label="모드" size="sm" options={MODE_OPTIONS} />
            )}
          />
          <Button size="sm" onClick={addGroup}>그룹 추가</Button>
          <Button size="sm" variant="secondary" onClick={() => loadLargeSample(false)}>샘플(200) 즉시</Button>
          <Button size="sm" variant="secondary" onClick={() => loadLargeSample(true)}>샘플(200) transition</Button>
          {isPending && <Badge variant="info">Transition pending…</Badge>}
          <span className={styles.count}>총 그룹: {groupFields.length}</span>
          </div>
        </Card>
        <hr className={styles.divider} />
        <Suspense fallback={<Spinner label="불러오는 중" />}> {/* Placeholder for future streaming */}
          <div className={styles.list}>
            {groupFields.map((g, gi) => (
              <GroupCard key={g.id} groupIndex={gi} groupField={g as GroupField} />
            ))}
          </div>
        </Suspense>
        <hr className={styles.divider} />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Button type="submit">Submit</Button>
        </form>
      </main>
    </FormProvider>
  );
}

/** GroupCard: isolates re-renders per group via local fieldArray hooks. */
type GroupField = GroupItem & { id: string };

function GroupCard({ groupIndex, groupField }: { groupIndex: number; groupField: GroupField }) {
  const { control, register } = useFormContextSafe<FormData>();
  const { fields: componentFields, append: appendComponent } = useFieldArray({ control, name: `groups.${groupIndex}.components` });

  const addComponent = () => {
    performance.mark('add-component-start');
    appendComponent({ id: crypto.randomUUID(), seq: componentFields.length + 1, code: '', name: '', answers: [] });
    performance.mark('add-component-end');
    performance.measure('add-component', 'add-component-start', 'add-component-end');
  };

  // Chunking: 자동 순차 노출(버튼 없이도 차례대로 표시)
  const CHUNK_SIZE = 5;
  const [visibleCount, setVisibleCount] = useState(CHUNK_SIZE);
  const [autoReveal, setAutoReveal] = useState(true);

  // 필드 수가 변하면 자동으로 일정 간격으로 가시 개수 증가
  useEffect(() => {
    if (!autoReveal) {
return;
}
    if (visibleCount >= componentFields.length) {
return;
}
    const handle = setTimeout(() => {
      startTransition(() => setVisibleCount((c) => Math.min(c + CHUNK_SIZE, componentFields.length)));
    }, 32); // 약 2프레임 텀

    return () => clearTimeout(handle);
  }, [autoReveal, visibleCount, componentFields.length]);

  const showMore = () => {
    setAutoReveal(false); // 수동으로 전환
    startTransition(() => setVisibleCount(c => Math.min(c + CHUNK_SIZE, componentFields.length)));
  };

  return (
    <Card>
        <div className={styles.row}>
          <Badge variant="info">{`그룹 ${groupIndex + 1}`}</Badge>
          <div className={styles.w140}><Input size="sm" label="그룹 코드" defaultValue={groupField.code} {...register(`groups.${groupIndex}.code`)} /></div>
          <div className={styles.w200}><Input size="sm" label="그룹명" defaultValue={groupField.name} {...register(`groups.${groupIndex}.name`)} /></div>
          <Button size="sm" variant="ghost" onClick={addComponent}>컴포넌트 추가</Button>
          {componentFields.length > visibleCount && (
            <>
              <Button size="sm" variant="secondary" onClick={showMore}>더 보기 (+{CHUNK_SIZE})</Button>
              {autoReveal && <Badge variant="info">자동 로드 중</Badge>}
            </>
          )}
          <span className={styles.count}>총 컴포넌트: {componentFields.length}</span>
        </div>
        <div className={styles.children}>
          {componentFields.map((c, idx) => (
            idx < visibleCount ? (
              <ComponentCard key={c.id} groupIndex={groupIndex} componentIndex={idx} componentField={c as ComponentField} />
            ) : null
          ))}
        </div>
    </Card>
  );
}

type ComponentField = ComponentItem & { id: string };

function ComponentCard({ groupIndex, componentIndex, componentField }: { groupIndex: number; componentIndex: number; componentField: ComponentField }) {
  const { control, register } = useFormContextSafe<FormData>();
  const { fields: answerFields, append: appendAnswer } = useFieldArray({ control, name: `groups.${groupIndex}.components.${componentIndex}.answers` });

  const addAnswer = () => {
    performance.mark('add-answer-start');
    appendAnswer({ id: crypto.randomUUID(), code: '', content: '', type: '', serviceCode: '', valueType: '', subAnswers: [] });
    performance.mark('add-answer-end');
    performance.measure('add-answer', 'add-answer-start', 'add-answer-end');
  };

  return (
    <div className={styles.component}>
      <div className={styles.row}>
  <Badge>{`컴포넌트 ${componentIndex + 1}`}</Badge>
  <div className={styles.w120}><Input size="sm" label="코드" defaultValue={componentField.code} {...register(`groups.${groupIndex}.components.${componentIndex}.code`)} /></div>
  <div className={styles.w160}><Input size="sm" label="명" defaultValue={componentField.name} {...register(`groups.${groupIndex}.components.${componentIndex}.name`)} /></div>
        <Button size="sm" variant="ghost" onClick={addAnswer}>답변 추가</Button>
        <span className={styles.count}>답변 수: {answerFields.length}</span>
      </div>
      <div className={styles.children}>
          {answerFields.map((a, ai) => (
            <AnswerBlock key={a.id} groupIndex={groupIndex} componentIndex={componentIndex} answerIndex={ai} answerField={a as AnswerField} />
          ))}
      </div>
    </div>
  );
}

type AnswerField = Answer & { id: string };

function AnswerBlock({ groupIndex, componentIndex, answerIndex, answerField }: { groupIndex: number; componentIndex: number; answerIndex: number; answerField: AnswerField }) {
  const { control, register } = useFormContextSafe<FormData>();
  const { fields: subAnswerFields, append: appendSub } = useFieldArray({ control, name: `groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers` });
  const addSub = () => appendSub({ id: crypto.randomUUID(), code: '', content: '' });

  return (
    <div className={styles.answer}>
      <div className={styles.row}>
        <Badge variant="success">{`답변 ${answerIndex + 1}`}</Badge>
        {/* Uncontrolled 필드 */}
  <div className={styles.w130}><Input size="sm" label="답변 코드" defaultValue={answerField.code} {...register(`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.code`)} /></div>
  <div className={styles.w200}><Input size="sm" label="답변 내용" defaultValue={answerField.content} {...register(`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.content`)} /></div>
        {/* Controlled Select 예시들 */}
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.type`}
          control={control}
          defaultValue={answerField.type ?? ""}
          render={({ field }) => (
            <div className={styles.w110}><Select {...field} value={field.value ?? ''} label="타입" hideLabel size="sm" options={TYPE_OPTIONS} /></div>
          )}
        />
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.valueType`}
          control={control}
          defaultValue={answerField.valueType ?? ""}
          render={({ field }) => (
            <div className={styles.w120}><Select {...field} value={field.value ?? ''} label="값 형식" hideLabel size="sm" options={VALUE_TYPE_OPTIONS} /></div>
          )}
        />
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.serviceCode`}
          control={control}
          defaultValue={answerField.serviceCode ?? ""}
          render={({ field }) => (
            <div className={styles.w130}><Select {...field} value={field.value ?? ''} label="서비스" hideLabel size="sm" options={SERVICE_OPTIONS} /></div>
          )}
        />
        <Button size="sm" variant="ghost" onClick={addSub}>하위 추가</Button>
        <span className={styles.count}>하위:{subAnswerFields.length}</span>
      </div>
      <div className={styles.subs}>
        {subAnswerFields.map((s, si) => (
          <div key={s.id} className={styles.row}>
            <div className={styles.w120}><Input size="sm" label="하위 코드" defaultValue={s.code} {...register(`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers.${si}.code`)} /></div>
            <div className={styles.w160}><Input size="sm" label="하위 내용" defaultValue={s.content} {...register(`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers.${si}.content`)} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Safe context hook (helps with potential optional nested providers later)
function useFormContextSafe<T extends FieldValues = FieldValues>(): UseFormReturn<T> {
  // If FormProvider is missing above, useFormContext will throw – which is desirable.
  return useFormContext<T>();
}
