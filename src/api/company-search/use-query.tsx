import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { getInquiryList, createInquiry } from './service';

import type { CompanySearchInquiryListParams, CompanySearchInquiryRegisterRequest } from './dto';

export const COMPANY_SEARCH_QUERY_KEYS = {
  all: ['company-search'] as const,
  inquiryList: (params: CompanySearchInquiryListParams) => ['company-search', 'inquiries', params] as const
};

export function useCompanySearchInquiryList(params: CompanySearchInquiryListParams, enabled = true) {
  return useQuery({
    queryKey: COMPANY_SEARCH_QUERY_KEYS.inquiryList(params),
    queryFn: () => getInquiryList(params),
    enabled
  });
}

export function useCompanySearchRegisterInquiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CompanySearchInquiryRegisterRequest) => createInquiry(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMPANY_SEARCH_QUERY_KEYS.all });
    }
  });
}
