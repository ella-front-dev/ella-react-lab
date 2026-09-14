import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { getInquiryList, createInquiry } from './service';

import type { InquiryBoardInquiryListParams, InquiryBoardInquiryRegisterRequest } from './dto';

export const BIZ_NAVI_QUERY_KEYS = {
  all: ['inquiry-board'] as const,
  inquiryList: (params: InquiryBoardInquiryListParams) => ['inquiry-board', 'inquiries', params] as const
};

export function useInquiryBoardInquiryList(params: InquiryBoardInquiryListParams, enabled = true) {
  return useQuery({
    queryKey: BIZ_NAVI_QUERY_KEYS.inquiryList(params),
    queryFn: () => getInquiryList(params),
    enabled
  });
}

export function useInquiryBoardRegisterInquiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: InquiryBoardInquiryRegisterRequest) => createInquiry(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BIZ_NAVI_QUERY_KEYS.all });
    }
  });
}
