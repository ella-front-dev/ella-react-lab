'use client';

import React from 'react';

import { Button, Card } from '@ella-ds/react';

import { downloadDemoSingleSheet, downloadDemoMultiSheet } from '@/components/demo/excelDemoData';
import {
  downloadApiData,
  downloadMultiApiData,
  downloadMultiSheetData,
  downloadMultipleApis,
  type ApiEndpoint
} from '@/lib/excelDownloader';

import styles from './demo.module.css';

export default function SimpleExcelDownload() {
  
  // 실제 API 엔드포인트 예시
  const apiEndpoints: ApiEndpoint[] = [
    {
      id: 'users',
      name: '사용자 데이터',
      url: '/api/users',
      description: '전체 사용자 정보'
    },
    {
      id: 'products',
      name: '상품 데이터',
      url: '/api/products',
      description: '상품 목록 및 정보'
    },
    {
      id: 'orders',
      name: '주문 데이터',
      url: '/api/orders',
      description: '주문 내역 정보'
    }
  ];

  // 1. 단일 API 데이터 다운로드
  const handleSingleApiDownload = async () => {
    try {
      await downloadApiData('/api/users', 'users_data');
      alert('사용자 데이터가 다운로드되었습니다.');
    } catch (error) {
      alert(`다운로드 실패: ${  error}`);
    }
  };

  // 2. 여러 API 데이터 통합 다운로드
  const handleMultiApiDownload = async () => {
    try {
      await downloadMultiApiData(apiEndpoints, 'integrated_data');
      alert('통합 데이터가 다운로드되었습니다.');
    } catch (error) {
      alert(`다운로드 실패: ${  error}`);
    }
  };

  // 3. 여러 API 데이터 다중 시트 다운로드
  const handleMultiSheetDownload = async () => {
    try {
      await downloadMultiSheetData(apiEndpoints, 'multi_sheet_data');
      alert('다중 시트 데이터가 다운로드되었습니다.');
    } catch (error) {
      alert(`다운로드 실패: ${  error}`);
    }
  };

  // 4. 고급 옵션으로 다운로드
  const handleAdvancedDownload = async () => {
    try {
      await downloadMultipleApis(apiEndpoints, {
        filename: 'custom_report',
        sheetName: '월간리포트',
        includeTimestamp: true,
        autoWidth: true
      });
      alert('커스텀 리포트가 다운로드되었습니다.');
    } catch (error) {
      alert(`다운로드 실패: ${  error}`);
    }
  };

  // Mock 데이터 테스트
  const handleTestSingleDownload = async () => {
    try {
      await downloadDemoSingleSheet('users');
      alert('Mock 사용자 데이터가 다운로드되었습니다.');
    } catch (error) {
      alert(`테스트 다운로드 실패: ${  error}`);
    }
  };

  const handleTestMultiSheetDownload = async () => {
    try {
      await downloadDemoMultiSheet();
      alert('Mock 다중 시트 데이터가 다운로드되었습니다.');
    } catch (error) {
      alert(`테스트 다운로드 실패: ${  error}`);
    }
  };

  return (
    <section className={styles.root} aria-labelledby="simple-excel-title">
      <header>
        <h2 id="simple-excel-title" className={styles.title}>간편 엑셀 다운로드</h2>
        <p className={styles.lead}>TypeScript 유틸리티를 사용한 간단한 API 데이터 엑셀 다운로드</p>
      </header>

      {/* 실제 API 사용 예시 */}
      <Card header={<h3 className={styles.cardTitle}>실제 API 데이터 다운로드</h3>}>
        <div className={styles.stack}>
          <div className={styles.row}>
            <Button onClick={handleSingleApiDownload}>단일 API 다운로드</Button>
            <Button onClick={handleMultiApiDownload}>통합 API 다운로드</Button>
            <Button onClick={handleMultiSheetDownload}>다중 시트 다운로드</Button>
            <Button variant="secondary" onClick={handleAdvancedDownload}>고급 옵션 다운로드</Button>
          </div>
          <p className={styles.notice}>
            실제 환경에서는 /api/* 엔드포인트에서 데이터를 가져와 다운로드합니다.
          </p>
        </div>
      </Card>

      <hr className={styles.divider} />

      {/* Mock 데이터 테스트 */}
      <Card header={<h3 className={styles.cardTitle}>Mock 데이터 테스트</h3>}>
        <div className={styles.stack}>
          <div className={styles.row}>
            <Button variant="secondary" onClick={handleTestSingleDownload}>Mock 단일 다운로드</Button>
            <Button variant="secondary" onClick={handleTestMultiSheetDownload}>Mock 다중 시트 다운로드</Button>
          </div>
          <p className={styles.noticeSuccess}>
            Mock 데이터를 사용하여 실제 API 없이도 테스트할 수 있습니다.
          </p>
        </div>
      </Card>

      {/* 사용법 안내 */}
      <Card header={<h3 className={styles.cardTitle}>컴포넌트에서 사용법</h3>}>
        <div className={styles.codeBlock}>
          <h4 className={styles.subTitle}>1. 간단한 사용:</h4>
          <pre>{`import { downloadApiData, downloadMultiApiData } from '@/lib/excelDownloader';

// 단일 API 다운로드
await downloadApiData('/api/users', 'users_report');

// 여러 API 통합 다운로드
const apis = [
  { id: 'users', name: '사용자', url: '/api/users' },
  { id: 'orders', name: '주문', url: '/api/orders' }
];
await downloadMultiApiData(apis, 'integrated_report');`}</pre>

          <h4 className={styles.subTitle}>2. 고급 옵션 사용:</h4>
          <pre>{`import { downloadMultipleApis } from '@/lib/excelDownloader';

// 상세 옵션 설정
await downloadMultipleApis(apiEndpoints, {
  filename: 'monthly_report',
  sheetName: '월간데이터',
  includeTimestamp: true,
  autoWidth: true
});`}</pre>

          <h4 className={styles.subTitle}>3. 에러 처리:</h4>
          <pre>{`try {
  await downloadApiData('/api/users');
  alert('다운로드 완료!');
} catch (error) {
  alert('다운로드 중 오류가 발생했습니다.');
}`}</pre>
        </div>
      </Card>
    </section>
  );
}
