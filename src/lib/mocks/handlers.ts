import { companySearchMockHandlers } from '@/api/company-search/mock.handler';
import { excelDemoMockHandlers } from '@/api/excel-demo/mock.handler';

export const handlers = [
  ...companySearchMockHandlers,
  ...excelDemoMockHandlers
];
