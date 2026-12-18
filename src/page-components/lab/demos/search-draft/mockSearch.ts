import type { CompanySearchInquiryItem } from '@/api/company-search/dto';

import { COMPANY_SEARCH_INQUIRY_MOCK_LIST } from '@/api/company-search/mock.data';

/** 조회 조건. 날짜는 native date input 값(YYYY-MM-DD) */
export interface SearchConditions {
  customerName: string;
  inquiryTitle: string;
  startDate: string;
  endDate: string;
}

export const EMPTY_CONDITIONS: SearchConditions = { customerName: '', inquiryTitle: '', startDate: '', endDate: '' };

// 목업 날짜는 '26.03.18' 형식이라 비교용으로 '2026-03-18'로 바꾼다
const toIsoDate = (date: string) => `20${date.replace(/\./g, '-')}`;

/** 네트워크 대신 쓰는 가짜 조회. 300ms 뒤에 조건으로 거른 목업 목록을 돌려준다 */
export async function fakeSearch(conditions: SearchConditions): Promise<CompanySearchInquiryItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return COMPANY_SEARCH_INQUIRY_MOCK_LIST.filter((item) => {
    const date = toIsoDate(item.inquiryDate);

    return (
      (!conditions.customerName || item.customerName.includes(conditions.customerName)) &&
      (!conditions.inquiryTitle || item.title.includes(conditions.inquiryTitle)) &&
      (!conditions.startDate || date >= conditions.startDate) &&
      (!conditions.endDate || date <= conditions.endDate)
    );
  });
}
