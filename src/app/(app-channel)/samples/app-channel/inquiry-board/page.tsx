'use client';

import { Button, useModalState } from 'sample-lib-design-system';

import { AppChannelBottomBar } from '@/components/layout/app-channel/bottom-bar';
import { AppChannelPageLayout } from '@/components/layout/app-channel/page-layout';
import InquiryBoard from '@/page-components/app-channel/inquiry-board';

export default function InquiryBoardPage() {
  const { isOpen: isRegisterOpen, openModal: openRegisterModal, closeModal: closeRegisterModal } = useModalState();

  return (
    <AppChannelPageLayout
      pageTitle="INQUIRY-BOARD 기관 조회 및 입력"
      bottomBar={
        <AppChannelBottomBar
          rightContent={
            <Button variant="primary" appearance="filled" size="medium" width="full" onClick={openRegisterModal}>
              신규질의 등록
            </Button>
          }
        />
      }
    >
      <InquiryBoard isRegisterOpen={isRegisterOpen} onRegisterClose={closeRegisterModal} />
    </AppChannelPageLayout>
  );
}
