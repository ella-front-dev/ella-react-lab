import { AxiosRequestConfig } from 'axios';
import { HttpClientAxios } from 'sample-lib-api';

import type {
  InquiryBoardInquiryListParams,
  InquiryBoardInquiryListResponse,
  InquiryBoardInquiryRegisterRequest,
  InquiryBoardInquiryRegisterResponse
} from './dto';
import type { ResponseDto } from '@/types/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
const BASE = '/inquiry-board/inquiries';

/**
 * 문의 목록 조회
 * R: getInquiryList
 */
export const getInquiryList = async (
  params: InquiryBoardInquiryListParams,
  axiosConfig: AxiosRequestConfig = {}
): Promise<InquiryBoardInquiryListResponse> => {
  const httpClient = new HttpClientAxios({ baseURL: API_BASE_URL, ...axiosConfig });
  const res = await httpClient.api.get<ResponseDto<InquiryBoardInquiryListResponse>>(BASE, { params });

  return res.data.data!;
};

/**
 * 문의 신규 등록
 * C: createInquiry
 */
export const createInquiry = async (
  body: InquiryBoardInquiryRegisterRequest,
  axiosConfig: AxiosRequestConfig = {}
): Promise<InquiryBoardInquiryRegisterResponse> => {
  const httpClient = new HttpClientAxios({ baseURL: API_BASE_URL, ...axiosConfig });
  const res = await httpClient.api.post<ResponseDto<InquiryBoardInquiryRegisterResponse>>(BASE, { ...body });

  return res.data.data!;
};
