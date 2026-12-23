'use client';

import React, { useState } from 'react';

import { Button, Card, Checkbox, Table, type TableColumn } from '@ella-ds/react';

import { demoDataSets } from '@/components/demo/excelDemoData';
import { downloadDataAsExcel, downloadDataAsMultiSheetExcel } from '@/lib/excelDownloader';

import styles from './demo.module.css';

// API 데이터 타입 정의
interface ApiDataType {
  id: string;
  name: string;
  endpoint: string;
  description: string;
}

// 사용 가능한 API 목록
const availableApis: ApiDataType[] = [
  {
    id: 'users',
    name: '사용자 데이터',
    endpoint: '/api/users',
    description: '전체 사용자 목록 및 상세 정보'
  },
  {
    id: 'products',
    name: '상품 데이터',
    endpoint: '/api/products',
    description: '상품 목록 및 가격 정보'
  },
  {
    id: 'orders',
    name: '주문 데이터',
    endpoint: '/api/orders',
    description: '주문 내역 및 상태 정보'
  },
  {
    id: 'forms',
    name: '서식 데이터',
    endpoint: '/api/forms',
    description: '서식 정보 및 구성 요소'
  },
  {
    id: 'analytics',
    name: '분석 데이터',
    endpoint: '/api/analytics',
    description: '사용량 및 통계 정보'
  }
];

export default function ApiExcelDownload() {
  const [selectedApis, setSelectedApis] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [previewData, setPreviewData] = useState<Record<string, Record<string, unknown>[]>>({});

  // API 선택 핸들러
  const handleApiSelection = (apiId: string) => {
    setSelectedApis(prev => 
      prev.includes(apiId) 
        ? prev.filter(id => id !== apiId)
        : [...prev, apiId]
    );
  };

  // 전체 선택/해제
  const handleSelectAll = () => {
    if (selectedApis.length === availableApis.length) {
      setSelectedApis([]);
    } else {
      setSelectedApis(availableApis.map(api => api.id));
    }
  };

  // API 데이터 미리보기
  const handlePreview = async () => {
    if (selectedApis.length === 0) {
      alert('다운로드할 API를 선택해주세요.');

      return;
    }

    setIsLoading(true);
    try {
      const preview: Record<string, Record<string, unknown>[]> = {};
      
      // 실제로는 여기서 API를 호출하지만, 지금은 Mock 데이터 사용
      selectedApis.forEach(apiId => {
        if (apiId in demoDataSets) {
          preview[apiId] = demoDataSets[apiId as keyof typeof demoDataSets]().slice(0, 5); // 미리보기용으로 5개만
        }
      });

      setPreviewData(preview);
      alert('데이터 미리보기가 준비되었습니다.');
    } catch {
      alert('데이터 미리보기 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 단일 시트 엑셀 다운로드
  const handleSingleSheetDownload = async () => {
    if (selectedApis.length === 0) {
      alert('다운로드할 API를 선택해주세요.');

      return;
    }

    setIsLoading(true);
    try {
      let allData: unknown[] = [];

      // 모든 선택된 API 데이터를 하나로 합치기
      selectedApis.forEach(apiId => {
        if (apiId in demoDataSets) {
          const data = demoDataSets[apiId as keyof typeof demoDataSets]();
          const apiInfo = availableApis.find(api => api.id === apiId);
          
          // 각 데이터에 API 구분자 추가
          const dataWithSource = data.map(item => ({
            API_소스: apiInfo?.name || apiId,
            ...item
          }));
          
          allData = [...allData, ...dataWithSource];
        }
      });

      await downloadDataAsExcel(allData, {
        filename: 'API_통합데이터',
        sheetName: '통합데이터',
        includeTimestamp: true,
        autoWidth: true
      });

      alert(`${selectedApis.length}개 API의 통합 데이터가 다운로드되었습니다.`);
    } catch {
      alert('엑셀 다운로드 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 다중 시트 엑셀 다운로드
  const handleMultiSheetDownload = async () => {
    if (selectedApis.length === 0) {
      alert('다운로드할 API를 선택해주세요.');

      return;
    }

    setIsLoading(true);
    try {
      // 각 API별로 시트 생성
      const sheets = selectedApis
        .filter(apiId => apiId in demoDataSets)
        .map(apiId => {
          const apiInfo = availableApis.find(api => api.id === apiId);

          return {
            name: apiInfo?.name || apiId,
            data: demoDataSets[apiId as keyof typeof demoDataSets]()
          };
        });

      downloadDataAsMultiSheetExcel(sheets, {
        filename: 'API_다중시트',
        includeTimestamp: true,
        autoWidth: true
      });

      alert(`${selectedApis.length}개 API의 다중 시트 데이터가 다운로드되었습니다.`);
    } catch {
      alert('다중 시트 다운로드 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.root} aria-labelledby="api-excel-title">
      <h2 id="api-excel-title" className={styles.title}>API 데이터 엑셀 다운로드</h2>

      {/* API 선택 영역 */}
      <Card
        header={
          <div className={styles.row}>
            <h3 className={styles.cardTitle}>API 선택 ({selectedApis.length}/{availableApis.length})</h3>
            <Button variant="secondary" size="sm" onClick={handleSelectAll}>
              {selectedApis.length === availableApis.length ? '전체 해제' : '전체 선택'}
            </Button>
          </div>
        }
      >
        <div className={styles.stack}>
          {availableApis.map((api) => (
            <div key={api.id} className={styles.panel}>
              <Checkbox
                label={api.name}
                helperText={`${api.endpoint} - ${api.description}`}
                checked={selectedApis.includes(api.id)}
                onChange={() => handleApiSelection(api.id)}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* 다운로드 옵션 */}
      <Card header={<h3 className={styles.cardTitle}>다운로드 옵션</h3>}>
        <div className={styles.stack}>
          <div className={styles.row}>
            <Button
              variant="secondary"
              onClick={handlePreview}
              disabled={isLoading || selectedApis.length === 0}
              loading={isLoading}
            >
              데이터 미리보기
            </Button>
            <Button
              onClick={handleSingleSheetDownload}
              disabled={isLoading || selectedApis.length === 0}
              loading={isLoading}
            >
              통합 시트 다운로드
            </Button>
            <Button
              onClick={handleMultiSheetDownload}
              disabled={isLoading || selectedApis.length === 0}
              loading={isLoading}
            >
              다중 시트 다운로드
            </Button>
          </div>

          <ul className={styles.notice}>
            <li><strong>데이터 미리보기</strong>: 선택한 API의 데이터 샘플을 확인합니다</li>
            <li><strong>통합 시트 다운로드</strong>: 모든 선택된 API 데이터를 하나의 시트에 통합</li>
            <li><strong>다중 시트 다운로드</strong>: 각 API별로 별도 시트를 생성하여 다운로드</li>
          </ul>
        </div>
      </Card>

      {/* 데이터 미리보기 */}
      {Object.keys(previewData).length > 0 && (
        <Card header={<h3 className={styles.cardTitle}>데이터 미리보기</h3>}>
          <div className={styles.stack}>
            {Object.entries(previewData).map(([apiId, data]) => {
              const apiInfo = availableApis.find(api => api.id === apiId);
              const caption = `${apiInfo?.name ?? apiId} (${data.length}개 샘플)`;
              const columns: TableColumn[] = data.length > 0
                ? Object.keys(data[0]).map((key) => ({
                    key,
                    header: key,
                    render: (row) => {
                      const value = row[key];

                      return typeof value === 'object' ? JSON.stringify(value) : String(value);
                    },
                  }))
                : [];

              return (
                <Table key={apiId} caption={caption} density="compact" columns={columns} rows={data} />
              );
            })}
          </div>
        </Card>
      )}
    </section>
  );
}
