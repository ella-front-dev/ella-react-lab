'use client';

import { useState } from 'react';

import { Badge, Button, DateInput, Input, List, ListItem, Select, Spinner } from '@ella-ds/react';

import styles from './companySearch.module.css';
import InquiryDetailModal from './InquiryDetailModal';
import InquiryRegisterModal from './InquiryRegisterModal';

import type { CompanySearchInquiryItem, CompanySearchInquiryListParams, SortType } from '@/api/company-search/dto';

import { useCompanySearchInquiryList } from '@/api/company-search/use-query';

interface CompanySearchProps {
  isRegisterOpen?: boolean;
  onRegisterClose?: () => void;
}

type SearchConditions = Omit<CompanySearchInquiryListParams, 'sort'>;

const EMPTY_CONDITIONS: SearchConditions = { customerName: '', inquiryTitle: '' };

const SORT_OPTIONS = [
  { label: '최근등록순', value: 'recent' },
  { label: '답변완료순', value: 'answered' }
] as const;

/** 브라우저 date input 값(YYYY-MM-DD)을 API 형식(YYYY.MM.DD)으로 바꾼다. 비어 있으면 undefined */
const toApiDate = (value: string | null) => (value ? value.replaceAll('-', '.') : undefined);

export default function CompanySearch({ isRegisterOpen = false, onRegisterClose }: CompanySearchProps) {
  const [sort, setSort] = useState<SortType>('recent');

  // 입력 중인 조회 조건. 조회 버튼을 눌러야 searchConditions 로 반영되어 요청이 나간다
  const [customerSearch, setCustomerSearch] = useState('');
  const [inquiryTitle, setInquiryTitle] = useState('');
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [searchConditions, setSearchConditions] = useState<SearchConditions>(EMPTY_CONDITIONS);

  const [selectedItem, setSelectedItem] = useState<CompanySearchInquiryItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // 기간 입력은 값을 내부 상태(비제어)로 들고 있어, 초기화할 때 key 를 바꿔 다시 마운트한다
  const [conditionInputKey, setConditionInputKey] = useState(0);

  const { data, isFetching, refetch } = useCompanySearchInquiryList({ ...searchConditions, sort });

  const list = data?.list ?? [];

  const handleSearch = () => {
    const nextConditions: SearchConditions = {
      customerName: customerSearch.trim(),
      inquiryTitle: inquiryTitle.trim(),
      startDate: toApiDate(startDate),
      endDate: toApiDate(endDate)
    };

    // 조건이 그대로면 쿼리 키도 그대로라 자동으로 다시 불리지 않으므로 직접 다시 조회한다
    if (JSON.stringify(nextConditions) === JSON.stringify(searchConditions)) {
      refetch();

      return;
    }

    setSearchConditions(nextConditions);
  };

  // 입력한 조건만 비운다. 목록은 다음 조회 전까지 그대로 둔다
  const handleReset = () => {
    setCustomerSearch('');
    setInquiryTitle('');
    setStartDate(null);
    setEndDate(null);
    setConditionInputKey((key) => key + 1);
  };

  const handleItemClick = (item: CompanySearchInquiryItem) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };

  const handleDetailClose = () => {
    setIsDetailOpen(false);
    setSelectedItem(null);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      handleSearch();
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* ── 조회 조건 섹션 ── */}
      <section className={styles['search-section']} aria-label="조회 조건">
        <Input
          key={`customer-${conditionInputKey}`}
          label="고객검색"
          placeholder="이름"
          size="sm"
          value={customerSearch}
          onChange={(e) => setCustomerSearch(e.target.value)}
        />

        <fieldset className={styles.period}>
          <legend className={styles['period-legend']}>문의일자</legend>
          <div className={styles['period-row']}>
            <DateInput
              key={`start-${conditionInputKey}`}
              label="시작일"
              hideLabel
              size="sm"
              max={endDate ?? undefined}
              onChange={(e) => setStartDate(e.target.value || null)}
            />
            <span className={styles['period-dash']} aria-hidden="true">
              ~
            </span>
            <DateInput
              key={`end-${conditionInputKey}`}
              label="종료일"
              hideLabel
              size="sm"
              min={startDate ?? undefined}
              onChange={(e) => setEndDate(e.target.value || null)}
            />
          </div>
        </fieldset>

        <Input
          label="문의제목"
          placeholder="문의제목"
          size="sm"
          value={inquiryTitle}
          onChange={(e) => setInquiryTitle(e.target.value)}
          onKeyDown={handleTitleKeyDown}
        />

        <div className={styles['button-group']}>
          <Button variant="secondary" onClick={handleReset}>
            초기화
          </Button>
          <Button variant="primary" onClick={handleSearch}>
            조회
          </Button>
        </div>
      </section>

      {/* ── 리스트 섹션 ── */}
      <section className={styles['list-section']} aria-label="문의 목록">
        <div className={styles['list-header']}>
          <span className={styles['list-total']}>
            총 <strong className={styles['list-total-count']}>{data?.total ?? 0}</strong>건
          </span>

          <Select
            label="정렬"
            hideLabel
            size="sm"
            defaultValue={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            options={SORT_OPTIONS}
          />
        </div>

        <div className={styles['list-scroll-area']} aria-busy={isFetching}>
          {isFetching ? (
            <div className={styles['list-empty']}>
              <Spinner label="조회 중" />
            </div>
          ) : list.length === 0 ? (
            <div className={styles['list-empty']}>조회된 문의 내역이 없습니다.</div>
          ) : (
            <List divided>
              {list.map((item) => (
                <ListItem key={item.id} className={styles['list-item']}>
                  <button type="button" className={styles['item-button']} onClick={() => handleItemClick(item)}>
                    <Badge variant={item.status === '답변완료' ? 'success' : 'danger'}>{item.status}</Badge>
                    <span className={styles['item-title']}>{item.title}</span>
                    <span className={styles['item-meta']}>
                      <span>
                        <span className={styles['item-meta-label']}>문의일자</span>
                        {item.inquiryDate}
                      </span>
                      <span>
                        <span className={styles['item-meta-label']}>대상자/답변자</span>
                        {item.target}/{item.answerer}
                      </span>
                    </span>
                    <span className={styles['item-arrow']} aria-hidden="true">
                      ›
                    </span>
                  </button>
                </ListItem>
              ))}
            </List>
          )}
        </div>
      </section>

      {/* ── 상세 팝업 ── */}
      <InquiryDetailModal key={selectedItem?.id} item={selectedItem} isOpen={isDetailOpen} onClose={handleDetailClose} />

      {/* ── 신규 질의 등록 팝업 ── */}
      <InquiryRegisterModal isOpen={isRegisterOpen} onClose={onRegisterClose ?? (() => {})} />
    </div>
  );
}
