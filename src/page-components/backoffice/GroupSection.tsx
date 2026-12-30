import React, { useEffect, useState } from 'react';

import { Badge, Button, Card, DateRangePicker, Input } from '@ella-ds/react';
import dayjs from 'dayjs';
import { Control, FieldErrors, useFieldArray, Controller, useWatch, UseFormGetValues, UseFormSetValue } from 'react-hook-form';

import ComponentSection from './ComponentSection';

import { FormData } from '@/types/form';
import { PagePermissions, canDeleteItemByIndex } from '@/types/pageMode';

import styles from './sections.module.css';

interface GroupSectionProps {
  control: Control<FormData>;
  groupIndex: number;
  onRemove: () => void;
  errors: FieldErrors<FormData>;
  permissions: PagePermissions;
  initialData?: FormData;
  getValues: UseFormGetValues<FormData>; // React Hook Form의 getValues 함수
  setValue: UseFormSetValue<FormData>;  // React Hook Form의 setValue 함수
}

function GroupSection({ 
  control, 
  groupIndex, 
  onRemove, 
  errors,
  permissions,
  initialData,
  getValues,
  setValue
}: GroupSectionProps) {
  const { fields: components, append: appendComponent, remove: removeComponent } = useFieldArray({
    control,
    name: `groups.${groupIndex}.components`
  });

  // props로 받은 getValues, setValue 사용

  // 현재 그룹의 구성요소들 감시
  const currentComponents = useWatch({
    control,
    name: `groups.${groupIndex}.components`
  });

  // 아코디언 상태 관리 (기본적으로 펼쳐진 상태)
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(true);

  // 아코디언 토글
  const toggleDetails = () => {
    setIsDetailsExpanded(!isDetailsExpanded);
    console.log(`🔄 그룹 ${groupIndex} 상세 정보 ${!isDetailsExpanded ? '펼침' : '접힘'}`);
  };





  // Union 타입 날짜 정규화 유틸 (필수값)
  const normalizeDate = (value: Date | string): Date => {
    if (value instanceof Date) {
return value;
}
    if (typeof value === 'string') {
      // API 포맷 처리: "2024.12.25 00:00:00"
      const isoString = value.replace(/\./g, '-').replace(' ', 'T');
      const parsed = new Date(isoString);

      return isNaN(parsed.getTime()) ? new Date() : parsed;
    }

    return new Date();
  };

  // 그룹 생성시 기본 날짜 설정
  useEffect(() => {
    const currentGroup = getValues(`groups.${groupIndex}`);
    
    // 날짜가 설정되지 않은 경우 기본값 설정
    if (!currentGroup?.startDate) {
      const today = new Date();
      setValue(`groups.${groupIndex}.startDate`, today);
    }
    
    if (currentGroup?.endDate === undefined || currentGroup?.endDate === '') {
      setValue(`groups.${groupIndex}.endDate`, null); // 무기한은 null (9999-12-31 같은 가짜 날짜를 쓰지 않는다)
    }
  }, [groupIndex, getValues, setValue]);

  // getValues() 사용 예시 - 날짜 값 가져오기
  const handleGetDateValues = () => {
    const formValues = getValues(); // 전체 폼 데이터
    const { startDate, endDate } = formValues;
    
    console.log('Current date range:', { 
      startDate: startDate instanceof Date ? startDate.toISOString() : startDate, 
      endDate: endDate instanceof Date ? endDate.toISOString() : endDate
    });
    
    // 특정 그룹의 컴포넌트들만 가져오기
    const groupComponents = getValues(`groups.${groupIndex}.components`);
    console.log('Group components:', groupComponents);
  };

  const addComponent = () => {
    const nextSeq = currentComponents.length > 0 
      ? Math.max(...currentComponents.map(c => c.seq || 0)) + 1 
      : 1;
    
    // 자동 코드 생성: COMP_001, COMP_002 형태
    const nextCode = `COMP_${String(nextSeq).padStart(3, '0')}`;
    
    // 기본 답변을 포함한 컴포넌트 생성
    appendComponent({
      seq: nextSeq,
      code: nextCode,
      name: '',
      answers: [
        {
          content: '만족',
          subAnswers: []
        },
        {
          content: '보통',
          subAnswers: []
        },
        {
          content: '불만족',
          subAnswers: []
        }
      ]
    });
    
    console.log(`🔢 새 구성 추가 - 그룹 ${groupIndex + 1}, 구성 순번: ${nextSeq}, 코드: ${nextCode}`);
    console.log(`💬 기본 답변 3개 추가 - 만족/보통/불만족`);
  };

  const groupError = errors?.groups?.[groupIndex];

  // DateInput은 YYYY-MM-DD 문자열을 주고받는다. 폼 값(Date | string)은 그대로 두고 화면에서만 바꾼다
  const toInputDate = (value: Date | string | undefined) => (value ? dayjs(normalizeDate(value)).format('YYYY-MM-DD') : '');

  const [startDate, endDate] = useWatch({ control, name: [`groups.${groupIndex}.startDate`, `groups.${groupIndex}.endDate`] });

  const detailsId = `group-${groupIndex}-details`;

  return (
    <Card className={styles.card}>
      {/* 그룹 헤더 섹션 */}
      <div className={styles.headerRow}>
        <Badge variant="info">그룹</Badge>

        {/* 그룹 순번 표시 및 수정 */}
        <Controller
          name={`groups.${groupIndex}.seq`}
          control={control}
          render={({ field }) => (
            <div className={styles.seq}>
              <Input
                {...field}
                value={field.value ?? ''}
                type="number"
                label="순번"
                size="sm"
                errorMessage={groupError?.seq?.message}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            </div>
          )}
        />

        {/* 그룹 코드 입력 */}
        <Controller
          name={`groups.${groupIndex}.code`}
          control={control}
          render={({ field, fieldState }) => {
            const fieldError = fieldState.error;
            const groupCodeError = groupError?.code;
            const errorMessage = fieldError?.message || groupCodeError?.message;

            return (
              <div className={styles.code}>
                <Input
                  {...field}
                  label="그룹 코드"
                  size="sm"
                  errorMessage={errorMessage}
                  helperText="대문자, 숫자, 언더스코어만 입력"
                  placeholder="GROUP_001"
                  className={styles.upper}
                  onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                />
              </div>
            );
          }}
        />

        <Controller
          name={`groups.${groupIndex}.name`}
          control={control}
          render={({ field }) => (
            <div className={styles.grow}>
              <Input
                {...field}
                label="그룹명"
                size="sm"
                errorMessage={groupError?.name?.message}
                placeholder="예: 기본 정보"
              />
            </div>
          )}
        />
        {canDeleteItemByIndex(permissions, "groups", groupIndex, initialData) && (
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onRemove}
            title={permissions.canDeleteExisting ? "그룹 삭제" : "새로 추가한 그룹만 삭제 가능"}
          >
            그룹 삭제
          </Button>
        )}
      </div>

      {/* 그룹별 날짜 설정 */}
      <div className={styles.dates}>
        {/* 달력 하나에서 시작일 → 종료일 순서로 고른다. 무기한이면 종료일이 null */}
        <DateRangePicker
          label="기간"
          size="sm"
          allowIndefinite
          value={{ start: toInputDate(startDate), end: endDate === null ? null : toInputDate(endDate) }}
          onValueChange={({ start, end }) => {
            // 예전처럼 시작일을 비우면 오늘로 되돌린다 (시작일은 늘 있어야 한다)
            setValue(`groups.${groupIndex}.startDate`, start ? new Date(start) : new Date(), { shouldDirty: true });
            setValue(`groups.${groupIndex}.endDate`, end === null ? null : end ? new Date(end) : '', { shouldDirty: true });
          }}
          errorMessage={groupError?.startDate?.message || groupError?.endDate?.message}
          startName={`groups.${groupIndex}.startDate`}
          endName={`groups.${groupIndex}.endDate`}
        />
      </div>

      {/* 접고 펴는 상세 정보 (MUI Accordion처럼 접혀도 내용은 마운트된 채 숨긴다) */}
      <section className={styles.details}>
        <button
          type="button"
          className={styles.detailsToggle}
          aria-expanded={isDetailsExpanded}
          aria-controls={detailsId}
          id={`group-${groupIndex}-summary`}
          onClick={toggleDetails}
        >
          <span className={styles.detailsLabel}>상세 정보</span>
          <span className={styles.muted}>
            구성요소 {components.length}개
            {components.length > 0 && ` • 총 답변 ${components.reduce((sum, comp) => sum + (comp.answers?.length || 0), 0)}개`}
          </span>
          <span className={styles.chevron} aria-hidden="true">{isDetailsExpanded ? '▲' : '▼'}</span>
        </button>

        <div
          id={detailsId}
          role="region"
          aria-labelledby={`group-${groupIndex}-summary`}
          className={styles.detailsBody}
          hidden={!isDetailsExpanded}
        >
          <div className={styles.row}>
            <Button type="button" variant="secondary" size="sm" prefix="+" onClick={addComponent} disabled={!permissions.canAdd}>
              구성 추가
            </Button>

            {/* getValues() 사용 예시 버튼 */}
            <Button type="button" variant="ghost" size="sm" onClick={handleGetDateValues}>
              날짜 정보 확인
            </Button>
          </div>

          {/* Component 렌더링 */}
          {components.length === 0 ? (
            // 빈 상태 처리
            <div className={styles.empty}>
              <p className={styles.muted}>아직 구성요소가 없습니다</p>
              <Button type="button" variant="secondary" size="sm" prefix="+" onClick={addComponent}>
                첫 번째 구성요소 추가하기
              </Button>
            </div>
          ) : (
            // 일반 렌더링 (가상화 없음)
            <>
              {components.map((component, componentIndex) => (
                <ComponentSection
                  key={component.id}
                  control={control}
                  groupIndex={groupIndex}
                  componentIndex={componentIndex}
                  onRemove={() => removeComponent(componentIndex)}
                  errors={errors}
                  permissions={permissions}
                  initialData={initialData}
                  getValues={getValues}
                  setValue={setValue}
                />
              ))}
            </>
          )}
        </div>
      </section>
    </Card>
  );
}

// React.memo로 메모이제이션 적용 (성능 최적화)
export default React.memo(GroupSection);
