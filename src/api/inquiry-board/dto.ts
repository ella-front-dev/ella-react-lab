// ─────────────────────────────────────────────
// 공통 타입
// ─────────────────────────────────────────────
export type InquiryStatus = '답변완료' | '답변미완료';
export type SortType = 'recent' | 'answered';

// ─────────────────────────────────────────────
// 목록 조회
// ─────────────────────────────────────────────
export interface InquiryBoardInquiryListParams {
  customerName?: string;
  inquiryTitle?: string;
  startDate?: string;
  endDate?: string;
  sort?: SortType;
}

export interface InquiryBoardInquiryItem {
  id: string;
  title: string;
  status: InquiryStatus;
  inquiryDate: string;
  target: string;
  answerer: string;
  content: string;
  customerName: string;
  residentNumberFront: string;
  residentNumberBack: string;
  reviewer: string;
  answerContent: string;
}

export interface InquiryBoardInquiryListResponse {
  list: InquiryBoardInquiryItem[];
  total: number;
}

// ─────────────────────────────────────────────
// 신규 등록
// ─────────────────────────────────────────────
export interface InquiryBoardInquiryRegisterRequest {
  customerName: string;
  inquiryTitle: string;
  content: string;
}

export interface InquiryBoardInquiryRegisterResponse {
  id: string;
}
