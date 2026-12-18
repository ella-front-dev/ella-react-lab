import { COMPANY_SEARCH_INQUIRY_MOCK_LIST } from './mock.data';

import type { CompanySearchInquiryListResponse, CompanySearchInquiryRegisterResponse } from './dto';

import { createMockHandler } from '@/lib/mocks/createMockHandler';

const getInquiryListHandler = createMockHandler({
  method: 'get',
  path: '/api/company-search/inquiries',
  delayMs: 800,
  response: (req: { request: Request }) => {
    const url = new URL(req.request.url);
    const customerName = url.searchParams.get('customerName') ?? '';
    const inquiryTitle = url.searchParams.get('inquiryTitle') ?? '';
    const sort = url.searchParams.get('sort') ?? 'recent';

    let list = [...COMPANY_SEARCH_INQUIRY_MOCK_LIST];

    if (customerName) {
      list = list.filter((item) => item.target.includes(customerName));
    }

    if (inquiryTitle) {
      list = list.filter((item) => item.title.includes(inquiryTitle));
    }

    if (sort === 'answered') {
      list = list.sort((a, b) => Number(b.status === '답변완료') - Number(a.status === '답변완료'));
    }

    const result: CompanySearchInquiryListResponse = { list, total: list.length };

    return { isSuccess: true, data: result };
  },
});

const registerInquiryHandler = createMockHandler({
  method: 'post',
  path: '/api/company-search/inquiries',
  delayMs: 1000,
  response: () => {
    const result: CompanySearchInquiryRegisterResponse = { id: String(Date.now()) };

    return { isSuccess: true, data: result };
  },
});

export const companySearchMockHandlers = [getInquiryListHandler, registerInquiryHandler];
