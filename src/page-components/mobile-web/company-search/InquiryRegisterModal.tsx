'use client';

import { useState } from 'react';

import { Button, Dialog, Input, Textarea } from '@ella-ds/react';

import styles from './companySearch.module.css';

import { useCompanySearchRegisterInquiry } from '@/api/company-search/use-query';

interface InquiryRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_FORM = {
  customerName: '',
  residentNumberFront: '',
  residentNumberBack: '',
  inquiryTitle: '',
  content: ''
};

export default function InquiryRegisterModal({ isOpen, onClose }: InquiryRegisterModalProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const { mutate: register, isPending } = useCompanySearchRegisterInquiry();

  const handleChange =
    (field: keyof typeof INITIAL_FORM) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  // [필수] 질의 정보가 비어 있으면 등록하지 않는다
  const isRequiredFilled = form.inquiryTitle.trim() !== '' && form.content.trim() !== '';

  const handleSubmit = () => {
    if (!isRequiredFilled) {
      return;
    }

    register(
      {
        customerName: form.customerName,
        inquiryTitle: form.inquiryTitle,
        content: form.content
      },
      {
        onSuccess: () => {
          setForm(INITIAL_FORM);
          onClose();
        }
      }
    );
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      size="lg"
      title="기업 탐색 신규 질의 등록"
      footer={
        <div className={styles.footer}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isPending}
            disabled={isPending || !isRequiredFilled}
            onClick={handleSubmit}
          >
            {isPending ? '등록 중...' : '질의 등록'}
          </Button>
        </div>
      }
    >
      <div className={styles['dialog-body']}>
        {/* ── 고객 정보 섹션 ── */}
        <section className={styles['dialog-section']}>
          {/* TODO: 고객 선택 시 주민번호 등 나머지 정보 세팅 (고객 검색 API 가 생기면) */}
          <Input
            label="고객검색"
            placeholder="이름"
            size="sm"
            value={form.customerName}
            onChange={handleChange('customerName')}
          />
          <div className={styles.resident}>
            <Input
              label="주민등록번호 앞자리"
              placeholder="앞 6자리"
              size="sm"
              value={form.residentNumberFront}
              onChange={handleChange('residentNumberFront')}
              maxLength={6}
              readOnly
            />
            <span className={styles['resident-dash']} aria-hidden="true">
              -
            </span>
            <Input
              label="주민등록번호 뒷자리"
              placeholder="뒤 7자리"
              size="sm"
              value={form.residentNumberBack}
              onChange={handleChange('residentNumberBack')}
              maxLength={7}
              readOnly
              type="password"
            />
          </div>
        </section>

        {/* ── [필수] 질의 정보 섹션 ── */}
        <section className={styles['dialog-section']}>
          <h3 className={styles['section-title']}>
            <span className={styles.required}>[필수]</span>질의 정보
          </h3>
          <Input
            label="질의제목"
            placeholder="제목 입력"
            size="sm"
            value={form.inquiryTitle}
            onChange={handleChange('inquiryTitle')}
          />
          <Textarea
            label="질의내용"
            placeholder="내용 입력"
            value={form.content}
            onChange={handleChange('content')}
            rows={10}
          />
        </section>
      </div>
    </Dialog>
  );
}
