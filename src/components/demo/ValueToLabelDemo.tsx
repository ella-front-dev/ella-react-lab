'use client';

import React, { useState } from 'react';

import { Badge, Button, Card, Input, Spinner, Table, type TableColumn } from '@ella-ds/react';

import { useCommonCodes } from '@/lib/commonCodeService';

import styles from './demo.module.css';

type ApiListItem = { id: number; name: string; status: string; satisfaction: string; device: string };

// 예시 API 응답 데이터 (실제로는 서버에서 받는 데이터)
const mockApiListData: ApiListItem[] = [
  { id: 1, name: '홍길동', status: 'Y', satisfaction: '5', device: 'mobile' },
  { id: 2, name: '김철수', status: 'N', satisfaction: '3', device: 'desktop' },
  { id: 3, name: '이영희', status: 'Y', satisfaction: '4', device: 'tablet' },
  { id: 4, name: '박민수', status: 'N', satisfaction: '2', device: 'mobile' },
];

export default function ValueToLabelDemo() {
  const { 
    getCodeLabel, 
    getCodeLabels, 
    addCodeLabel, 
    loading, 
    error, 
    isReady 
  } = useCommonCodes('demo', true); // Mock 데이터 사용

  const [selectedValue, setSelectedValue] = useState('');
  const [codeId, setCodeId] = useState(1);

  if (loading) {
return <Spinner label="로딩 중" />;
}
  if (error) {
return <p className={styles.noticeDanger} role="alert">에러: {error}</p>;
}
  if (!isReady) {
return <p className={styles.notice}>공통 코드를 사용할 수 없습니다.</p>;
}

  const listColumns: TableColumn<ApiListItem>[] = [
    { key: 'name', header: '이름' },
    { key: 'status', header: '상태 (원본)', render: (item) => <Badge>{item.status}</Badge> },
    {
      key: 'statusLabel',
      header: '상태 (라벨)',
      render: (item) => (
        <Badge variant={item.status === 'Y' ? 'success' : 'neutral'}>{getCodeLabel(1, item.status)}</Badge>
      ),
    },
    { key: 'satisfaction', header: '만족도 (원본)', render: (item) => <Badge>{item.satisfaction}</Badge> },
    { key: 'satisfactionLabel', header: '만족도 (라벨)', render: (item) => <Badge variant="info">{getCodeLabel(2, item.satisfaction)}</Badge> },
    { key: 'device', header: '디바이스 (원본)', render: (item) => <Badge>{item.device}</Badge> },
    { key: 'deviceLabel', header: '디바이스 (라벨)', render: (item) => <Badge variant="info">{getCodeLabel(3, item.device)}</Badge> },
  ];

  return (
    <section className={styles.root} aria-labelledby="value-to-label-title">
      <h2 id="value-to-label-title" className={styles.title}>Value → Label 치환 예시</h2>

      {/* 1. 기본 사용법 */}
      <Card header={<h3 className={styles.cardTitle}>1. 단일 Value → Label 치환</h3>}>
        <div className={styles.stack}>
          <div className={styles.rowEnd}>
            <div className={styles.field}>
              <Input
                label="Code ID"
                type="number"
                value={codeId}
                onChange={(e) => setCodeId(Number(e.target.value))}
                size="sm"
              />
            </div>
            <div className={styles.field}>
              <Input
                label="Value"
                value={selectedValue}
                onChange={(e) => setSelectedValue(e.target.value)}
                size="sm"
                placeholder="예: Y, N, 1, 2, mobile..."
              />
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                const label = getCodeLabel(codeId, selectedValue);
                alert(`Value "${selectedValue}" → Label "${label}"`);
              }}
            >
              치환하기
            </Button>
          </div>

          <p className={styles.muted}>
            예시: ID=1, Value=&quot;Y&quot; → Label=&quot;예&quot; / ID=2, Value=&quot;5&quot; → Label=&quot;매우 만족&quot;
          </p>
        </div>
      </Card>

      {/* 2. API 리스트 데이터 치환 예시 */}
      <Card header={<h3 className={styles.cardTitle}>2. API 리스트 데이터 Value → Label 치환</h3>}>
        <div className={styles.stack}>
          <p className={styles.muted}>서버에서 받은 데이터의 코드 값들을 사용자가 읽기 쉬운 라벨로 변환</p>
          <Table
            caption="코드 값과 라벨 비교"
            hideCaption
            density="compact"
            columns={listColumns}
            rows={mockApiListData}
            rowKey="id"
          />
        </div>
      </Card>

      {/* 3. 여러 값 한번에 치환 */}
      <Card header={<h3 className={styles.cardTitle}>3. 여러 Value들 한번에 치환</h3>}>
        <div className={styles.stack}>
          <div className={styles.stack}>
            <p className={styles.muted}>만족도 값들: [&apos;1&apos;, &apos;3&apos;, &apos;5&apos;] → 라벨들</p>
            <div className={styles.row}>
              {getCodeLabels(2, ['1', '3', '5']).map((label, index) => (
                <Badge key={index}>{label}</Badge>
              ))}
            </div>
          </div>

          <div className={styles.stack}>
            <p className={styles.muted}>디바이스 값들: [&apos;mobile&apos;, &apos;desktop&apos;, &apos;tablet&apos;] → 라벨들</p>
            <div className={styles.row}>
              {getCodeLabels(3, ['mobile', 'desktop', 'tablet']).map((label, index) => (
                <Badge key={index} variant="info">{label}</Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* 4. 객체 필드 라벨 추가 */}
      <Card header={<h3 className={styles.cardTitle}>4. 객체에 라벨 필드 자동 추가</h3>}>
        <div className={styles.stack}>
          <p className={styles.muted}>
            원본 객체: {`{ status: 'Y' }`} → 라벨 추가: {`{ status: 'Y', statusLabel: '예' }`}
          </p>

          <div className={styles.grid}>
            {mockApiListData.map((item) => {
              const withStatusLabel = addCodeLabel(1, item, 'status');
              const withSatisfactionLabel = addCodeLabel(2, withStatusLabel, 'satisfaction');
              const withDeviceLabel = addCodeLabel(3, withSatisfactionLabel, 'device');

              return (
                <div key={item.id} className={styles.panel}>
                  <h4 className={styles.subTitle}>{item.name}</h4>
                  <p className={`${styles.muted} ${styles.small}`}>
                    <strong>Status:</strong> {withDeviceLabel.status} → {withDeviceLabel.statusLabel}<br/>
                    <strong>Satisfaction:</strong> {withDeviceLabel.satisfaction} → {withDeviceLabel.satisfactionLabel}<br/>
                    <strong>Device:</strong> {withDeviceLabel.device} → {withDeviceLabel.deviceLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* 5. 사용법 코드 예시 */}
      <Card header={<h3 className={styles.cardTitle}>사용법 코드 예시</h3>}>
        <div className={styles.codeBlock}>
          <h4 className={styles.subTitle}>1. 단일 값 치환:</h4>
          <pre>{`const { getCodeLabel } = useCommonCodes();

// 'Y' → '예'로 치환
const label = getCodeLabel(1, 'Y');
console.log(label); // "예"`}</pre>

          <h4 className={styles.subTitle}>2. 배열 값들 치환:</h4>
          <pre>{`const { getCodeLabels } = useCommonCodes();

// ['1', '3', '5'] → ['매우 불만족', '보통', '매우 만족']
const labels = getCodeLabels(2, ['1', '3', '5']);
console.log(labels); // ["매우 불만족", "보통", "매우 만족"]`}</pre>

          <h4 className={styles.subTitle}>3. 객체에 라벨 필드 추가:</h4>
          <pre>{`const { addCodeLabel } = useCommonCodes();

const user = { name: '홍길동', status: 'Y' };
const userWithLabel = addCodeLabel(1, user, 'status');
console.log(userWithLabel);
// { name: '홍길동', status: 'Y', statusLabel: '예' }`}</pre>

          <h4 className={styles.subTitle}>4. API 리스트 데이터 처리:</h4>
          <pre>{`// 서버에서 받은 데이터를 표(@ella-ds/react Table)로 보여 줄 때
const columns = [
  { key: 'name', header: '이름' },
  { key: 'status', header: '상태', render: (item) => getCodeLabel(1, item.status) },
  { key: 'satisfaction', header: '만족도', render: (item) => getCodeLabel(2, item.satisfaction) },
];
<Table caption="목록" columns={columns} rows={apiData} rowKey="id" />`}</pre>
        </div>
      </Card>
    </section>
  );
}
