'use client';

import React, { useState } from 'react';

import { Badge, Button, Card, Select, Spinner, Table, type TableColumn } from '@ella-ds/react';

import type { FormattedCodeGroup } from '@/lib/codeUtils';
import { useCommonCodes } from '@/lib/commonCodeService';

import styles from './demo.module.css';

type GroupRow = FormattedCodeGroup & Record<string, unknown>;

export default function CommonCodeDemo() {
  // 공통 코드 Hook 사용 (Mock 데이터 사용)
  const { 
    loading, 
    error, 
    getCodes, 
    getSelectOptions, 
    getRadioOptions, 
    getFirstCode,
    getAllGroups,
    isReady 
  } = useCommonCodes('demo', true);

  // 폼 상태
  const [formData, setFormData] = useState({
    answer: '',
    satisfaction: '',
    device: ''
  });

  // 공통 코드 그룹 표의 열 (Table은 Record 형태 행을 받아 그룹을 펼쳐 넘긴다)
  const groupColumns: TableColumn<GroupRow>[] = [
    { key: 'id', header: 'ID', width: 80 },
    {
      key: 'codes',
      header: 'Codes',
      render: (group) => (
        <span className={styles.row}>
          {group.codes.map((code, index) => (
            <Badge key={index}>{`${code.value || '""'}: ${code.label}`}</Badge>
          ))}
        </span>
      ),
    },
    {
      key: 'defaultValue',
      header: 'Default Value',
      render: (group) =>
        group.defaultValue ? (
          <Badge variant="info">{`${group.defaultValue.value || '""'}: ${group.defaultValue.label}`}</Badge>
        ) : (
          <span className={styles.muted}>없음</span>
        ),
    },
  ];

  if (loading) {
    return (
      <div className={styles.center}>
        <Spinner label="공통 코드 로딩 중" />
        <span className={styles.muted}>공통 코드 로딩 중...</span>
      </div>
    );
  }

  if (error) {
    return (
      <p className={styles.noticeDanger} role="alert">
        에러 발생: {error}
      </p>
    );
  }

  if (!isReady) {
    return (
      <p className={styles.notice}>
        공통 코드를 사용할 수 없습니다.
      </p>
    );
  }

  return (
    <section className={styles.root} aria-labelledby="common-code-title">
      <h2 id="common-code-title" className={styles.title}>공통 코드 포맷팅 &amp; 사용 예시</h2>

      {/* API 원본 vs 포맷팅된 결과 비교 */}
      <Card header={<h3 className={styles.cardTitle}>API 원본 데이터 vs 포맷팅된 결과</h3>}>
        <div className={styles.grid}>
          {/* 원본 API 형태 */}
          <div className={styles.codeBlock}>
            <h4 className={styles.subTitle}>API 원본 형태:</h4>
            <pre>
{`[
  {
    codeid: 1,
    codeList: [
      { CodeValue: "", Codelabel: "선택하세요" },
      { CodeValue: "Y", Codelabel: "예" },
      { CodeValue: "N", Codelabel: "아니오" }
    ],
    defaultValue: { value: "", label: "선택하세요" }
  }
]`}
            </pre>
          </div>

          {/* 포맷팅된 형태 */}
          <div className={styles.codeBlock}>
            <h4 className={styles.subTitle}>포맷팅된 형태:</h4>
            <pre>
{`[
  {
    id: 1,
    codes: [
      { value: "", label: "선택하세요" },
      { value: "Y", label: "예" },
      { value: "N", label: "아니오" }
    ],
    defaultValue: { value: "", label: "선택하세요" }
  }
]`}
            </pre>
          </div>
        </div>
      </Card>

      {/* 실제 포맷팅된 데이터 표시 */}
      <Card header={<h3 className={styles.cardTitle}>실제 포맷팅된 공통 코드 데이터</h3>}>
        <Table
          caption="포맷팅된 공통 코드 그룹"
          hideCaption
          density="compact"
          columns={groupColumns}
          rows={getAllGroups().map((group) => ({ ...group }))}
          rowKey="id"
        />
      </Card>

      {/* Select 컴포넌트 사용 예시 */}
      <Card header={<h3 className={styles.cardTitle}>1. Select 컴포넌트 사용 (ID: 1 - 예/아니오)</h3>}>
        <div className={styles.stack}>
          <Select
            label="답변을 선택하세요"
            value={formData.answer}
            onChange={(e) => setFormData(prev => ({ ...prev, answer: e.target.value }))}
            options={getSelectOptions(1, true)}
          />
          <p className={styles.muted}>
            선택된 값: {formData.answer || '없음'}
            {formData.answer && ` (${getCodes(1).find(c => c.value === formData.answer)?.label})`}
          </p>
        </div>
      </Card>

      {/* Radio 컴포넌트 사용 예시 (ella-ds에 라디오가 없어 네이티브 라디오를 쓴다) */}
      <Card header={<h3 className={styles.cardTitle}>2. Radio 컴포넌트 사용 (ID: 2 - 만족도, 기본값: 보통)</h3>}>
        <div className={styles.stack}>
          <fieldset className={styles.radios}>
            <legend>만족도</legend>
            {getRadioOptions(2).map((option) => (
              <label key={option.value} className={styles.radio}>
                <input
                  type="radio"
                  name="common-code-satisfaction"
                  value={option.value}
                  checked={formData.satisfaction === option.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, satisfaction: e.target.value }))}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
          <p className={styles.muted}>
            선택된 값: {formData.satisfaction || '없음'}
            {formData.satisfaction && ` (${getCodes(2).find(c => c.value === formData.satisfaction)?.label})`}
          </p>
        </div>
      </Card>

      {/* 기본값 제외 Select 예시 */}
      <Card header={<h3 className={styles.cardTitle}>3. 기본값 제외 Select (ID: 3 - 디바이스)</h3>}>
        <div className={styles.stack}>
          <Select
            label="디바이스 선택 (기본값 제외)"
            value={formData.device}
            placeholder="디바이스를 선택하세요"
            onChange={(e) => setFormData(prev => ({ ...prev, device: e.target.value }))}
            options={getSelectOptions(3, false)}
          />
          <p className={styles.muted}>
            선택된 값: {formData.device || '없음'}
            {formData.device && ` (${getCodes(3).find(c => c.value === formData.device)?.label})`}
          </p>
        </div>
      </Card>

      {/* 기능 테스트 버튼들 */}
      <Card header={<h3 className={styles.cardTitle}>4. 기능 테스트</h3>}>
        <div className={styles.row}>
          <Button
            variant="secondary"
            onClick={() => {
              setFormData({
                answer: getFirstCode(1)?.value || '',
                satisfaction: getFirstCode(2)?.value || '',
                device: getFirstCode(3)?.value || ''
              });
            }}
          >
            기본값으로 초기화
          </Button>

          <Button
            variant="secondary"
            onClick={() => {
              console.log('=== 공통 코드 정보 ===');
              console.log('모든 그룹:', getAllGroups());
              console.log('ID 1 코드들:', getCodes(1));
              console.log('ID 2 첫번째 코드:', getFirstCode(2));
              console.log('ID 3 Radio 옵션:', getRadioOptions(3));
            }}
          >
            콘솔에서 데이터 확인
          </Button>

          <Button
            onClick={() => {
              const result = {
                answer: formData.answer,
                satisfaction: formData.satisfaction,
                device: formData.device
              };
              alert(`폼 데이터 제출:\n${JSON.stringify(result, null, 2)}`);
            }}
          >
            데이터 제출
          </Button>
        </div>
      </Card>

      {/* 사용법 가이드 */}
      <Card header={<h3 className={styles.cardTitle}>실제 사용법</h3>}>
        <div className={styles.codeBlock}>
          <h4 className={styles.subTitle}>1. Hook 사용:</h4>
          <pre>{`const { getCodes, getSelectOptions, getRadioOptions, getFirstCode } = useCommonCodes();

// Select 컴포넌트 (@ella-ds/react)
<Select label="답변" options={getSelectOptions(1)} />

// Radio (네이티브 input)
{getRadioOptions(2).map(option => (
  <label key={option.value}>
    <input type="radio" name="satisfaction" value={option.value} />
    {option.label}
  </label>
))}`}</pre>

          <h4 className={styles.subTitle}>2. 데이터 직접 사용:</h4>
          <pre>{`const apiData = await api.get('/common-codes');
const formattedData = formatCodeData(apiData);

const codes = getCodesById(formattedData, 1);
const firstCode = getFirstCodeById(formattedData, 1);`}</pre>
        </div>
      </Card>
    </section>
  );
}
