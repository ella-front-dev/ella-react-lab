'use client';

import { useState } from 'react';

import { Button, Dialog, Input, Textarea } from '@ella-ds/react';

import styles from './companySearch.module.css';

import type { CompanySearchInquiryItem } from '@/api/company-search/dto';

interface InquiryDetailModalProps {
  item: CompanySearchInquiryItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryDetailModal({ item, isOpen, onClose }: InquiryDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [reviewer, setReviewer] = useState('');
  const [answerContent, setAnswerContent] = useState('');

  if (!item) {
    return null;
  }

  const handleEditStart = () => {
    setEditTitle(item.title);
    setEditContent(item.content);
    setIsEditing(true);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
  };

  const handleDelete = () => {
    // TODO: 질의 삭제 처리
    onClose();
  };

  const handleReRegister = () => {
    // TODO: 질의 재등록 처리
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      size="lg"
      title="기업 탐색 심사 결과"
      footer={
        <div className={styles.footer}>
          <Button variant="secondary" size="lg" onClick={handleDelete}>
            질의 삭제
          </Button>
          <Button variant="primary" size="lg" disabled={!isEditing} onClick={handleReRegister}>
            질의 재등록
          </Button>
        </div>
      }
    >
      <div className={styles['dialog-body']}>
        {/* ── 고객 정보 ── */}
        <section className={styles['dialog-section']}>
          <Input label="고객명" value={item.customerName} readOnly />
          <div className={styles.resident}>
            <Input label="주민등록번호 앞자리" value={item.residentNumberFront} readOnly />
            <span className={styles['resident-dash']} aria-hidden="true">
              -
            </span>
            <Input label="주민등록번호 뒷자리" value={item.residentNumberBack} readOnly type="password" />
          </div>
        </section>

        {/* ── [필수] 질의 정보 ── */}
        <section className={styles['dialog-section']}>
          <div className={styles['section-header']}>
            <h3 className={styles['section-title']}>
              <span className={styles.required}>[필수]</span>질의 정보
            </h3>
            {!isEditing ? (
              <Button variant="secondary" size="sm" onClick={handleEditStart}>
                질의 수정
              </Button>
            ) : (
              <Button variant="secondary" size="sm" onClick={handleEditCancel}>
                수정 취소
              </Button>
            )}
          </div>

          <Input
            label="질의제목"
            value={isEditing ? editTitle : item.title}
            onChange={(e) => setEditTitle(e.target.value)}
            readOnly={!isEditing}
            placeholder="제목 입력"
          />
          <Textarea
            label="질의내용"
            value={isEditing ? editContent : item.content}
            onChange={(e) => setEditContent(e.target.value)}
            readOnly={!isEditing}
            placeholder="내용 입력"
            rows={6}
          />
        </section>

        {/* ── 답변 정보 ── */}
        <section className={styles['dialog-section']}>
          <h3 className={styles['section-title']}>답변 정보</h3>
          <Input
            label="심사자"
            value={reviewer || item.reviewer}
            onChange={(e) => setReviewer(e.target.value)}
            placeholder="이름"
          />
          <Textarea
            label="답변내용"
            value={answerContent || item.answerContent}
            onChange={(e) => setAnswerContent(e.target.value)}
            placeholder="답변 내용"
            rows={6}
          />
        </section>
      </div>
    </Dialog>
  );
}
