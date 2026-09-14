import { inquiryBoardMockHandlers } from '@/api/inquiry-board/mock.handler';
import { excelDemoMockHandlers } from '@/api/excel-demo/mock.handler';

export const handlers = [
  ...inquiryBoardMockHandlers,
  ...excelDemoMockHandlers
];
