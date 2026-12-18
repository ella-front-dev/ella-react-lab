'use client';

import { Button, useModalState } from 'sample-lib-design-system';

import { MobileWebBottomBar } from '@/components/layout/mobile-web/bottom-bar';
import { MobileWebPageLayout } from '@/components/layout/mobile-web/page-layout';
import CompanySearch from '@/page-components/mobile-web/company-search';

export default function CompanySearchPage() {
  const { isOpen: isRegisterOpen, openModal: openRegisterModal, closeModal: closeRegisterModal } = useModalState();

  return (
    <MobileWebPageLayout
      pageTitle="기업 탐색 샘플"
      bottomBar={
        <MobileWebBottomBar
          rightContent={
            <Button variant="primary" appearance="filled" size="medium" width="full" onClick={openRegisterModal}>
              신규질의 등록
            </Button>
          }
        />
      }
    >
      <CompanySearch isRegisterOpen={isRegisterOpen} onRegisterClose={closeRegisterModal} />
    </MobileWebPageLayout>
  );
}
