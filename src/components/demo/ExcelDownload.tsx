'use client';

import React, { useState } from 'react';

import { Badge, Button, Card, Input, Select, Table, type TableColumn } from '@ella-ds/react';

import { downloadDataAsExcel, downloadDataAsMultiSheetExcel } from '@/lib/excelDownloader';

import styles from './demo.module.css';

const CATEGORY_FILTER_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'CAT001', label: '개인정보 (CAT001)' },
  { value: 'CAT002', label: '사업정보 (CAT002)' },
  { value: 'CAT003', label: '계약정보 (CAT003)' },
  { value: 'CAT004', label: '신원정보 (CAT004)' },
];

const GROUP_FILTER_OPTIONS = [
  { value: '', label: '전체' },
  { value: '기본정보', label: '기본정보' },
  { value: '신원정보', label: '신원정보' },
  { value: '계약정보', label: '계약정보' },
  { value: '추가정보', label: '추가정보' },
];

// 엑셀 데이터 타입 정의 (type 별칭: @ella-ds Table의 Row 제약을 만족시키려고 interface 대신 쓴다)
type ExcelRowData = {
  순서: number;
  '서식 코드': string;
  '카테고리 코드': string;
  '서식 파일명': string;
  서식명: string;
  '통합서식 여부': 'Y' | 'N';
  '사전조회 여부': 'Y' | 'N';
  '그룹 순서': number;
  '그룹 코드': string;
  그룹명: string;
  '메뉴 코드': string;
  '구성 순서': number;
  '구성 코드': string;
  '행 순서': number;
  '서식 답변명': string;
  '계약 관계자 코드': string;
  '중복입력 가능여부': 'Y' | 'N';
  '데이터 구분': string;
};

// Mock API 데이터 (실제로는 API에서 가져올 데이터)
const generateMockApiData = (count: number): ExcelRowData[] => {
  const groups = ['기본정보', '신원정보', '계약정보', '추가정보'];
  const dataTypes = ['MASTER', 'DETAIL', 'CONTRACT', 'REFERENCE'];

  return Array.from({ length: count }, (_, index) => ({
    순서: index + 1,
    '서식 코드': `FORM${String(index + 1).padStart(3, '0')}`,
    '카테고리 코드': `CAT${String(index % 4 + 1).padStart(3, '0')}`,
    '서식 파일명': `form_${index + 1}.pdf`,
    서식명: `서식명_${index + 1}`,
    '통합서식 여부': index % 2 === 0 ? 'Y' : 'N' as 'Y' | 'N',
    '사전조회 여부': index % 3 === 0 ? 'Y' : 'N' as 'Y' | 'N',
    '그룹 순서': (index % 4) + 1,
    '그룹 코드': `GRP${String(index % 4 + 1).padStart(3, '0')}`,
    그룹명: groups[index % 4],
    '메뉴 코드': `MENU${String(index % 5 + 1).padStart(3, '0')}`,
    '구성 순서': (index % 10) + 1,
    '구성 코드': `COMP${String(index + 1).padStart(3, '0')}`,
    '행 순서': (index % 5) + 1,
    '서식 답변명': `답변_${index + 1}`,
    '계약 관계자 코드': `REL${String(index % 3 + 1).padStart(3, '0')}`,
    '중복입력 가능여부': index % 4 === 0 ? 'Y' : 'N' as 'Y' | 'N',
    '데이터 구분': dataTypes[index % 4]
  }));
};

export default function ExcelDownload() {
  const [dataCount, setDataCount] = useState(100);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterGroup, setFilterGroup] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [currentData, setCurrentData] = useState<ExcelRowData[]>([]);

  // 데이터 생성 및 필터링
  const generateAndFilterData = () => {
    let data = generateMockApiData(dataCount);

    // 필터 적용
    if (filterCategory) {
      data = data.filter(item => item['카테고리 코드'].includes(filterCategory));
    }
    
    if (filterGroup) {
      data = data.filter(item => item.그룹명.includes(filterGroup));
    }

    if (searchKeyword) {
      data = data.filter(item => 
        item.서식명.includes(searchKeyword) || 
        item['서식 코드'].includes(searchKeyword)
      );
    }

    setCurrentData(data);

    return data;
  };

  // 기본 엑셀 다운로드
  const handleBasicDownload = async () => {
    try {
      const data = generateAndFilterData();

      await downloadDataAsExcel(data, {
        filename: '서식_데이터',
        sheetName: '서식 데이터',
        includeTimestamp: true,
        autoWidth: true
      });

      alert(`${data.length}개의 데이터가 엑셀로 다운로드되었습니다.`);
    } catch {
      alert('엑셀 파일 다운로드 중 오류가 발생했습니다.');
    }
  };

  // 다중 시트 다운로드
  const handleMultiSheetDownload = () => {
    try {
      const allData = generateMockApiData(dataCount);

      // 카테고리별 시트 + 전체 데이터 시트
      const categories = ['CAT001', 'CAT002', 'CAT003', 'CAT004'];
      const categoryNames = ['개인정보', '사업정보', '계약정보', '신원정보'];

      const sheets = [
        ...categories.map((cat, index) => ({
          name: categoryNames[index],
          data: allData.filter(item => item['카테고리 코드'] === cat)
        })),
        { name: '전체데이터', data: allData }
      ];

      downloadDataAsMultiSheetExcel(sheets, {
        filename: '서식_다중시트',
        includeTimestamp: true,
        autoWidth: true
      });

      alert('다중 시트 엑셀 파일이 다운로드되었습니다.');
    } catch {
      alert('다중 시트 엑셀 파일 다운로드 중 오류가 발생했습니다.');
    }
  };

  // 템플릿 다운로드
  const handleTemplateDownload = async () => {
    try {
      // 샘플 데이터 1행 추가
      const sampleData = [{
        순서: 1,
        '서식 코드': 'FORM001',
        '카테고리 코드': 'CAT001',
        '서식 파일명': 'sample.pdf',
        서식명: '샘플 서식',
        '통합서식 여부': 'Y',
        '사전조회 여부': 'N',
        '그룹 순서': 1,
        '그룹 코드': 'GRP001',
        그룹명: '기본정보',
        '메뉴 코드': 'MENU001',
        '구성 순서': 1,
        '구성 코드': 'COMP001',
        '행 순서': 1,
        '서식 답변명': '샘플 답변',
        '계약 관계자 코드': 'REL001',
        '중복입력 가능여부': 'N',
        '데이터 구분': 'MASTER'
      }];

      await downloadDataAsExcel(sampleData, {
        filename: '서식_업로드_템플릿',
        sheetName: '업로드_템플릿',
        autoWidth: true
      });

      alert('업로드 템플릿이 다운로드되었습니다.');
    } catch {
      alert('템플릿 다운로드 중 오류가 발생했습니다.');
    }
  };

  // 커스텀 필터 적용된 다운로드
  const handleFilteredDownload = async () => {
    try {
      const data = generateAndFilterData();

      if (data.length === 0) {
        alert('필터 조건에 맞는 데이터가 없습니다.');

        return;
      }

      await downloadDataAsExcel(data, {
        filename: '필터링_서식_데이터',
        sheetName: '필터링된_데이터',
        includeTimestamp: true,
        autoWidth: true
      });

      alert(`필터 조건에 맞는 ${data.length}개의 데이터가 다운로드되었습니다.`);
    } catch {
      alert('필터링된 엑셀 다운로드 중 오류가 발생했습니다.');
    }
  };

  const previewColumns: TableColumn<ExcelRowData>[] = [
    { key: '순서', header: '순서', align: 'end' },
    { key: '서식 코드', header: '서식 코드' },
    { key: '카테고리 코드', header: '카테고리 코드' },
    { key: '서식명', header: '서식명' },
    {
      key: '통합서식 여부',
      header: '통합서식 여부',
      render: (row) => (
        <Badge variant={row['통합서식 여부'] === 'Y' ? 'success' : 'neutral'}>{row['통합서식 여부']}</Badge>
      ),
    },
    { key: '그룹명', header: '그룹명' },
    { key: '서식 답변명', header: '서식 답변명' },
    { key: '데이터 구분', header: '데이터 구분', render: (row) => <Badge>{row['데이터 구분']}</Badge> },
  ];

  return (
    <section className={styles.root} aria-labelledby="excel-center-title">
      <h2 id="excel-center-title" className={styles.title}>엑셀 다운로드 센터</h2>

      {/* 데이터 설정 영역 */}
      <Card header={<h3 className={styles.cardTitle}>데이터 설정</h3>}>
        <div className={styles.stack}>
          <div className={styles.rowEnd}>
            <div className={styles.fieldWide}>
              <Input
                label="데이터 개수"
                type="number"
                value={dataCount}
                onChange={(e) => setDataCount(Number(e.target.value))}
                min={1}
                max={10000}
              />
            </div>
            <div className={styles.fieldWide}>
              <Select
                label="카테고리 필터"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                options={CATEGORY_FILTER_OPTIONS}
              />
            </div>
            <div className={styles.fieldWide}>
              <Select
                label="그룹 필터"
                value={filterGroup}
                onChange={(e) => setFilterGroup(e.target.value)}
                options={GROUP_FILTER_OPTIONS}
              />
            </div>
            <div className={styles.fieldWide}>
              <Input
                label="검색 키워드"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="서식명 또는 서식 코드"
              />
            </div>
          </div>

          <div>
            <Button
              variant="secondary"
              onClick={() => {
                const data = generateAndFilterData();
                alert(`필터 조건에 맞는 데이터: ${data.length}개`);
              }}
            >
              필터 미리보기
            </Button>
          </div>
        </div>
      </Card>

      {/* 다운로드 옵션들 */}
      <Card header={<h3 className={styles.cardTitle}>다운로드 옵션</h3>}>
        <div className={styles.stack}>
          <div className={styles.row}>
            <Button size="lg" onClick={handleBasicDownload}>기본 다운로드</Button>
            <Button size="lg" onClick={handleMultiSheetDownload}>다중 시트 다운로드</Button>
            <Button variant="secondary" onClick={handleTemplateDownload}>템플릿 다운로드</Button>
            <Button variant="secondary" onClick={handleFilteredDownload}>필터링된 다운로드</Button>
          </div>

          <ul className={styles.notice}>
            <li><strong>기본 다운로드</strong>: 설정한 개수만큼의 데이터를 단일 시트로 다운로드</li>
            <li><strong>다중 시트 다운로드</strong>: 카테고리별로 시트를 나누어 다운로드</li>
            <li><strong>템플릿 다운로드</strong>: 업로드용 빈 템플릿 (샘플 데이터 1행 포함)</li>
            <li><strong>필터링된 다운로드</strong>: 위에서 설정한 필터 조건에 맞는 데이터만 다운로드</li>
          </ul>
        </div>
      </Card>

      {/* 현재 데이터 미리보기 */}
      {currentData.length > 0 && (
        <Card
          header={
            <div className={styles.row}>
              <h3 className={styles.cardTitle}>현재 필터링된 데이터 ({currentData.length}개)</h3>
              <Badge variant="info">{`총 ${currentData.length}개 데이터`}</Badge>
            </div>
          }
        >
          <div className={styles.stack}>
            <Table
              caption="필터링된 데이터 미리보기 (최대 50개)"
              hideCaption
              density="compact"
              columns={previewColumns}
              rows={currentData.slice(0, 50)}
              rowKey="서식 코드"
            />
            {currentData.length > 50 && (
              <p className={styles.muted}>
                처음 50개만 미리보기로 표시됩니다. 전체 데이터는 엑셀 다운로드를 통해 확인하세요.
              </p>
            )}
          </div>
        </Card>
      )}

      <hr className={styles.divider} />

      {/* 사용 안내 */}
      <Card header={<h3 className={styles.cardTitle}>사용 안내</h3>}>
        <div className={`${styles.stack} ${styles.muted}`}>
          <div>
            <h4 className={styles.subTitle}>1. 데이터 개수 설정</h4>
            <p>1개부터 10,000개까지 원하는 개수의 데이터를 생성할 수 있습니다.</p>
          </div>
          <div>
            <h4 className={styles.subTitle}>2. 필터링 옵션</h4>
            <p>카테고리, 그룹, 검색 키워드를 통해 원하는 데이터만 선별하여 다운로드할 수 있습니다.</p>
          </div>
          <div>
            <h4 className={styles.subTitle}>3. 다운로드 형식</h4>
            <ul>
              <li>기본: 단일 시트 엑셀 파일</li>
              <li>다중 시트: 카테고리별로 분리된 여러 시트</li>
              <li>템플릿: 업로드용 빈 양식</li>
              <li>필터링: 설정한 조건에 맞는 데이터만</li>
            </ul>
          </div>
          <div>
            <h4 className={styles.subTitle}>4. 파일명 규칙</h4>
            <p>파일명에는 생성 날짜와 시간이 포함되어 중복을 방지합니다.</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
