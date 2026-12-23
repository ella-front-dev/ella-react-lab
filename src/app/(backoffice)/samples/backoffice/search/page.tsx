'use client';

import React, { useState } from 'react';

import { Button } from '@ella-ds/react';

import ApiExcelDownload from '@/components/demo/ApiExcelDownload';
import ExcelDownload from '@/components/demo/ExcelDownload';
import SimpleExcelDownload from '@/components/demo/SimpleExcelDownload';
import SearchPopup from '@/page-components/search/SearchPopup';

import styles from '../samples.module.css';

const TAB_LABELS = ['검색 팝업', '여러 API 선택', '클라이언트 데이터', '호출 예시'];

/** 탭마다 무엇이 다른지 — 비슷해 보이는 화면이 3개인 이유를 화면에서 바로 알 수 있게 한다 */
const TAB_DESCRIPTIONS = [
  '검색 조건으로 구성항목을 찾아 좌우 리스트로 옮기는 팝업. 드래그로 순서도 바꿀 수 있다.',
  '여러 API 엔드포인트를 골라 한 번에 받아오는 경우. 선택 UI·미리보기가 필요하고, 통합 시트와 API별 시트 두 방식을 비교한다.',
  '이미 화면에 띄운 데이터를 그대로 내보내는 경우. API 호출 없이 필터·검색 결과를 그대로 시트로 만든다.',
  '위 두 화면이 쓰는 excelDownloader 함수들을 최소한의 UI 로 직접 호출해보는 예시.'
];

export default function SearchPage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const handleSelectItem = (items: unknown[]) => {
    alert(`${items.length}개의 항목이 선택되었습니다.`);
    setIsPopupOpen(false);
  };

  const handleTabChange = (newValue: number) => {
    setTabValue(newValue);
  };

  // 탭 사이를 화살표·Home·End 키로 옮긴다 (WAI-ARIA tabs 패턴)
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = TAB_LABELS.length - 1;
    let next: number | null = null;
    if (e.key === 'ArrowRight') {
next = tabValue === last ? 0 : tabValue + 1;
} else if (e.key === 'ArrowLeft') {
next = tabValue === 0 ? last : tabValue - 1;
} else if (e.key === 'Home') {
next = 0;
} else if (e.key === 'End') {
next = last;
}
    if (next !== null) {
      e.preventDefault();
      handleTabChange(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <main className={styles.page}>
      <header>
        <h1 className={styles.title}>검색 &amp; 엑셀 다운로드 데모</h1>
        <p className={styles.lead}>
          엑셀 다운로드 탭이 3개인 이유: 데이터를 <strong>어디서</strong> 가져오는지에 따라 필요한 UI 와
          호출 방식이 달라져서, 세 경우를 따로 만들어 비교했다. 실제 다운로드 로직은 세 탭 모두
          <code className={styles.inlineCode}>src/lib/excelDownloader.ts</code> 하나를 공유한다.
        </p>
      </header>

      <div>
        <div role="tablist" aria-label="데모 종류" className={styles.tabs}>
          {TAB_LABELS.map((label, i) => (
            <button
              key={label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`search-tab-${i}`}
              aria-selected={tabValue === i}
              aria-controls={`search-panel-${i}`}
              tabIndex={tabValue === i ? 0 : -1}
              className={styles.tab}
              onClick={() => handleTabChange(i)}
              onKeyDown={handleTabKeyDown}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`search-panel-${tabValue}`}
          aria-labelledby={`search-tab-${tabValue}`}
          className={styles.tabPanel}
        >
          <p className={styles.notice}>{TAB_DESCRIPTIONS[tabValue]}</p>

          {tabValue === 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>구성항목 검색 팝업</h2>
              <div>
                <Button size="lg" onClick={handleOpenPopup}>
                  구성항목 수정 팝업 열기
                </Button>
              </div>
            </section>
          )}

          {tabValue === 1 && <ApiExcelDownload />}
          {tabValue === 2 && <ExcelDownload />}
          {tabValue === 3 && <SimpleExcelDownload />}
        </div>
      </div>

      <SearchPopup
        open={isPopupOpen}
        onClose={handleClosePopup}
        onSelect={handleSelectItem}
      />
    </main>
  );
}
