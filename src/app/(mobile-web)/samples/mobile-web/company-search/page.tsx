'use client';

import { useState } from 'react';

import { Button } from '@ella-ds/react';

import { MobileWebPageLayout } from '@/components/layout/mobile-web/page-layout';
import CompanySearch from '@/page-components/mobile-web/company-search';

export default function CompanySearchPage() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <MobileWebPageLayout
      pageTitle="기업 탐색 샘플"
      bottomBar={
        <Button variant="primary" size="lg" fullWidth onClick={() => setIsRegisterOpen(true)}>
          신규질의 등록
        </Button>
      }
    >
      <CompanySearch isRegisterOpen={isRegisterOpen} onRegisterClose={() => setIsRegisterOpen(false)} />
    </MobileWebPageLayout>
  );
}
