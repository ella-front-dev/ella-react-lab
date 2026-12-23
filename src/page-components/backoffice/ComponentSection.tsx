import React from 'react';

import { Badge, Button, Input } from '@ella-ds/react';
import { Control, FieldErrors, useFieldArray, Controller } from 'react-hook-form';
import { UseFormGetValues, UseFormSetValue } from 'react-hook-form';

import AnswerSection from './AnswerSection';

import { FormData } from '@/types/form';
import { PagePermissions, canDeleteItemByIndex } from '@/types/pageMode';

import styles from './sections.module.css';

interface ComponentSectionProps {
  control: Control<FormData>;
  groupIndex: number;
  componentIndex: number;
  onRemove: () => void;
  errors: FieldErrors<FormData>;
  permissions: PagePermissions;
  initialData?: FormData;
  getValues?: UseFormGetValues<FormData>;
  setValue?: UseFormSetValue<FormData>;
}

function ComponentSection({ 
  control,
  groupIndex, 
  componentIndex, 
  onRemove,
  errors,
  permissions,
  initialData
}: ComponentSectionProps) {
  const { fields: answers, append: appendAnswer, remove: removeAnswerFromArray } = useFieldArray({
    control,
    name: `groups.${groupIndex}.components.${componentIndex}.answers`
  });



  // 답변 추가
  const addAnswer = () => {
    try {
      appendAnswer({
        content: `답변 ${answers.length + 1}`,
        subAnswers: []
      });
      console.log(`➕ 답변 추가 성공: 그룹 ${groupIndex}, 컴포넌트 ${componentIndex}`);
    } catch (error) {
      console.error(`❌ 답변 추가 실패:`, error);
    }
  };

  const componentError = errors?.groups?.[groupIndex]?.components?.[componentIndex];

  // 렌더링 오류 처리
  try {

  // 답변 제거
  const removeAnswer = (answerIndex: number) => {
    if (canDeleteItemByIndex(permissions, `groups.${groupIndex}.components.${componentIndex}.answers`, answerIndex, initialData)) {
      removeAnswerFromArray(answerIndex);
    }
  };

  return (
    <div className={styles.component}>
      <div className={styles.headerRow}>
        <Badge>구성</Badge>

        {/* 컴포넌트 순번 */}
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.seq`}
          control={control}
          render={({ field }) => (
            <div className={styles.seq}>
              <Input
                {...field}
                value={field.value ?? ''}
                type="number"
                label="순번"
                size="sm"
                errorMessage={componentError?.seq?.message}
              />
            </div>
          )}
        />

        {/* 컴포넌트 이름 */}
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.name`}
          control={control}
          render={({ field }) => (
            <div className={styles.grow}>
              <Input
                {...field}
                label="구성명"
                size="sm"
                errorMessage={componentError?.name?.message}
                placeholder="예: 만족도 평가"
              />
            </div>
          )}
        />

        {/* 답변 추가 버튼 */}
        <Button type="button" variant="secondary" size="sm" prefix="+" onClick={addAnswer}>
          답변 추가
        </Button>

        {/* 컴포넌트 삭제 버튼 */}
        {canDeleteItemByIndex(permissions, `groups.${groupIndex}.components`, componentIndex, initialData) && (
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onRemove}
            title={permissions.canDeleteExisting ? "컴포넌트 삭제" : "새로 추가한 컴포넌트만 삭제 가능"}
          >
            구성 삭제
          </Button>
        )}
      </div>

      {/* 실제 답변들을 모두 렌더링 */}
      {answers.map((answer, answerIndex) => {
        try {
          console.log(`💬 답변 ${answerIndex} 렌더링: ID ${answer.id}, 내용 "${answer.content}"`);

          return (
            <AnswerSection
              key={answer.id}
              control={control}
              groupIndex={groupIndex}
              componentIndex={componentIndex}
              answerIndex={answerIndex}
              onRemove={() => removeAnswer(answerIndex)}
              errors={errors}
              permissions={permissions}
              initialData={initialData}
            />
          );
        } catch (error) {
          console.error(`❌ 답변 ${answerIndex} 렌더링 실패:`, error);

          return (
            <div key={`error-${answerIndex}`} className={styles.error} role="alert">
              답변 렌더링 오류: {error instanceof Error ? error.message : '알 수 없는 오류'}
            </div>
          );
        }
      })}

      {/* 답변이 없을 때 안내 메시지 */}
      {answers.length === 0 && (
        <div className={styles.empty}>
          <p className={styles.muted}>답변이 없습니다. 답변 추가 버튼을 클릭하여 답변을 추가해보세요</p>
        </div>
      )}
    </div>
  );
  } catch (error) {
    console.error(`❌ ComponentSection 렌더링 오류 (그룹 ${groupIndex}, 컴포넌트 ${componentIndex}):`, error);

    return (
      <div className={styles.error} role="alert">
        컴포넌트 렌더링 오류가 발생했습니다.
        <br />
        그룹: {groupIndex}, 컴포넌트: {componentIndex}
        <br />
        오류: {error instanceof Error ? error.message : '알 수 없는 오류'}
      </div>
    );
  }
}

// React.memo로 메모이제이션 적용 (성능 최적화)
export default React.memo(ComponentSection);
