"use client";

import * as React from "react";

import { Badge } from "@ella-ds/react";

import styles from "./template-editor.module.css";
import { NodeItem } from "./types";

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? styles.wide : undefined}>
      <dt>{label}:</dt>
      <dd>{children}</dd>
    </div>
  );
}

// 공통 필드 컴포넌트
interface CommonFieldsProps {
  node: NodeItem;
}

function CommonFields({ node }: CommonFieldsProps) {
  return (
    <>
      <Field label="상태">{node.status || 'ACTIVE'}</Field>
      {node.order !== undefined && <Field label="순서">{node.order}</Field>}
    </>
  );
}

const yn = (v: string) => (v === 'Y' ? '예' : '아니오');

// GROUP 타입 상세 정보
export function GroupDetailView({ node }: { node: NodeItem }) {
  return (
    <dl className={styles.fields}>
      <CommonFields node={node} />
      {node.code && <Field label="그룹 코드">{node.code}</Field>}
      {node.processLinkYn && <Field label="프로세스 연계">{yn(node.processLinkYn)}</Field>}
    </dl>
  );
}

// ANSWER 타입 상세 정보
export function AnswerDetailView({ node }: { node: NodeItem }) {
  return (
    <dl className={styles.fields}>
      <CommonFields node={node} />
      {node.code && <Field label="응답 코드">{node.code}</Field>}
      {node.eacpTypeCode && <Field label="타입 코드">{node.eacpTypeCode}</Field>}
      {node.formatCode && <Field label="포맷"><Badge>{node.formatCode}</Badge></Field>}
      {node.userInptDatYn && <Field label="사용자 입력">{yn(node.userInptDatYn)}</Field>}
      {node.dplcAnsrPssbYn && <Field label="중복 가능">{yn(node.dplcAnsrPssbYn)}</Field>}
    </dl>
  );
}

// ANSWER_DETAIL 타입 상세 정보
export function AnswerDetailItemView({ node }: { node: NodeItem }) {
  return (
    <dl className={styles.fields}>
      <CommonFields node={node} />
      {node.sqno !== undefined && <Field label="시퀀스"><Badge variant="info">{node.sqno}</Badge></Field>}
      {node.controlId && <Field label="Control ID"><code className={styles.code}>{node.controlId}</code></Field>}
      {node.controlValue !== undefined && (
        <Field label="Control Value"><Badge>{node.controlValue || '(empty)'}</Badge></Field>
      )}
      {node.remark && <Field label="비고" wide>{node.remark}</Field>}
    </dl>
  );
}

// SUB_ANSWER 타입 상세 정보
export function SubAnswerDetailView({ node }: { node: NodeItem }) {
  return (
    <dl className={styles.fields}>
      <CommonFields node={node} />
      {node.code && <Field label="하위응답 코드">{node.code}</Field>}
      {node.formatCode && <Field label="입력 형식"><Badge variant="info">{node.formatCode}</Badge></Field>}
      {node.controlId && <Field label="Control ID"><code className={styles.code}>{node.controlId}</code></Field>}
      {node.controlValue !== undefined && <Field label="기본값">{node.controlValue || '(없음)'}</Field>}
    </dl>
  );
}

// FORM 타입 상세 정보 (혹시 모를 경우 대비)
export function FormDetailView({ node }: { node: NodeItem }) {
  return (
    <dl className={styles.fields}>
      <CommonFields node={node} />
      {node.code && <Field label="서식 코드">{node.code}</Field>}
    </dl>
  );
}
