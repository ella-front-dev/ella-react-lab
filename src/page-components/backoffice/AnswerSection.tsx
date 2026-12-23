import React from 'react';

import { Badge, Button, Input, Select } from '@ella-ds/react';
import { Control, FieldErrors, useFieldArray, Controller } from 'react-hook-form';

import { useCodeDuplicationCheck } from '@/hooks/useCodeDuplicationCheck';
import { rhfRules } from '@/hooks/useCustomValidation';
import { FormData } from '@/types/form';
import { PagePermissions, canDeleteItemByIndex } from '@/types/pageMode';

import styles from './sections.module.css';

interface AnswerSectionProps {
  control: Control<FormData>;
  groupIndex: number;
  componentIndex: number;
  answerIndex: number;
  onRemove: () => void;
  errors: FieldErrors<FormData>;
  permissions: PagePermissions;
  initialData?: FormData;
}

function AnswerSection({ 
  control,
  groupIndex, 
  componentIndex, 
  answerIndex, 
  onRemove,
  errors,
  permissions,
  initialData
}: AnswerSectionProps) {

  const { fields: subAnswers, append: appendSubAnswer, remove: removeSubAnswer } = useFieldArray({
    control,
    name: `groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers`
  });

  // 중복 체크 훅
  const { checkSubAnswerCodeDuplication } = useCodeDuplicationCheck(control);

  // addSubAnswer 함수는 Select를 통한 개수 제어 방식으로 대체되었습니다.

  // 초기 하위답변 개수 가져오기 (권한 체크용)
  const getInitialSubAnswerCount = (): number => {
    // 기존 데이터 삭제가 불가능한 모드(update)에서만 초기 데이터 개수 체크
    if (permissions.canDeleteExisting) {
      return 0; // register/edit 모드에서는 항상 0부터 선택 가능
    }
    
    // update 모드에서만 initialData 확인
    if (!initialData) {
return 0;
}
    
    try {
      const initialAnswer = initialData.groups?.[groupIndex]?.components?.[componentIndex]?.answers?.[answerIndex];

      return Array.isArray(initialAnswer?.subAnswers) ? initialAnswer.subAnswers.length : 0;
    } catch {
      return 0;
    }
  };

  // 하위답변 개수 조정 함수 (권한 체크 포함)
  const adjustSubAnswersCount = (targetCount: number) => {
    const currentCount = subAnswers.length;
    const initialCount = getInitialSubAnswerCount();
    
    if (targetCount > currentCount) {
      // 개수 증가: 새로운 하위답변 추가 (항상 허용)
      for (let i = currentCount; i < targetCount; i++) {
        const nextCode = `SUB_${String(i + 1).padStart(3, '0')}`;
        appendSubAnswer({
          code: nextCode,
          content: ''
        });
      }
    } else if (targetCount < currentCount) {
      // 개수 감소: 권한에 따라 제거
      for (let i = currentCount - 1; i >= targetCount; i--) {
        // 기존 항목인지 새 항목인지 확인
        const canDelete = i >= initialCount ? permissions.canDeleteNew : permissions.canDeleteExisting;
        
        if (canDelete) {
          removeSubAnswer(i);
        } else {
          alert(`${i + 1}번째 하위답변은 기존 데이터로 삭제할 수 없습니다.`);
          break; // 삭제할 수 없는 항목을 만나면 중단
        }
      }
    }
  };

  const answerError = errors?.groups?.[groupIndex]?.components?.[componentIndex]?.answers?.[answerIndex];

  // 하위답변 개수 선택지: 기존 삭제 불가시 초기 개수가 최소값, 최대 10개
  const subAnswerCountOptions = (() => {
    const initialCount = getInitialSubAnswerCount();
    const minAllowed = permissions.canDeleteExisting ? 0 : initialCount;
    const maxAllowed = 10;
    const options = [];
    for (let count = minAllowed; count <= maxAllowed; count++) {
      options.push({ value: String(count), label: `${count}개` });
    }

    return options;
  })();

  return (
    <div className={styles.answer}>
      <div className={styles.headerRow}>
        <Badge variant="success">답변</Badge>
        <Controller
          name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.content`}
          control={control}
          rules={rhfRules.content}
          render={({ field, fieldState }) => (
            <div className={styles.grow}>
              <Input
                {...field}
                label="답변 내용"
                size="sm"
                errorMessage={fieldState.error?.message}
                placeholder="예: 매우 만족"
              />
            </div>
          )}
        />
        <div className={styles.count}>
          <Select
            label="하위답변 개수"
            size="sm"
            value={String(subAnswers.length)}
            options={subAnswerCountOptions}
            onChange={(e) => adjustSubAnswersCount(Number(e.target.value))}
            title={
              !permissions.canDeleteExisting
                ? `업데이트 모드: 기존 ${getInitialSubAnswerCount()}개는 삭제 불가, 추가만 가능`
                : "하위답변 개수 조정"
            }
            // 답변 자체의 에러 상태를 안내 문구로 보여 준다
            helperText={answerError?.content ? "답변 내용을 입력해주세요" : "하위답변 개수를 선택하세요"}
          />
        </div>
        {canDeleteItemByIndex(permissions, `groups.${groupIndex}.components.${componentIndex}.answers`, answerIndex, initialData) && (
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onRemove}
            title={permissions.canDeleteExisting ? "답변 삭제" : "새로 추가한 답변만 삭제 가능"}
          >
            답변 삭제
          </Button>
        )}
      </div>

      {subAnswers.map((subAnswer, subAnswerIndex) => (
        <div key={subAnswer.id} className={`${styles.headerRow} ${styles.subAnswer}`}>
          <Badge variant="info">하위답변</Badge>

          {/* 하위답변 코드 필드 (중복 체크 포함) */}
          <Controller
            name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers.${subAnswerIndex}.code`}
            control={control}
            rules={{
              required: '코드를 입력해주세요',
              pattern: {
                value: /^[A-Z0-9_]+$/,
                message: '대문자, 숫자, 언더스코어만 사용 가능합니다'
              },
              validate: (value) => {
                // 코드 중복 체크만 커스텀으로 처리
                const duplicateError = checkSubAnswerCodeDuplication(value, groupIndex, componentIndex, answerIndex, subAnswerIndex);

                return duplicateError || true;
              }
            }}
            render={({ field, fieldState }) => (
              <div className={styles.code}>
                <Input
                  {...field}
                  label="하위답변 코드"
                  size="sm"
                  errorMessage={fieldState.error?.message}
                  placeholder="예: SUB_001"
                  onChange={(e) => {
                    // 대문자로 변환
                    const upperValue = e.target.value.toUpperCase();
                    field.onChange(upperValue);
                  }}
                />
              </div>
            )}
          />

          <Controller
            name={`groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers.${subAnswerIndex}.content`}
            control={control}
            rules={rhfRules.content}
            render={({ field, fieldState }) => (
              <div className={styles.grow}>
                <Input
                  {...field}
                  label="하위답변 내용"
                  size="sm"
                  errorMessage={fieldState.error?.message}
                  placeholder="예: 추가 설명"
                />
              </div>
            )}
          />
          {canDeleteItemByIndex(permissions, `groups.${groupIndex}.components.${componentIndex}.answers.${answerIndex}.subAnswers`, subAnswerIndex, initialData) && (
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => removeSubAnswer(subAnswerIndex)}
              title={permissions.canDeleteExisting ? "하위답변 삭제" : "새로 추가한 하위답변만 삭제 가능"}
            >
              삭제
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}

// React.memo로 메모이제이션 적용 (성능 최적화)
export default React.memo(AnswerSection);
