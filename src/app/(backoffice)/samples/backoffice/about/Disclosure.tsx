'use client';

import { useId, useState } from 'react';

import styles from './about.module.css';

/** 접고 펴는 문서 섹션. MUI Accordion 대신 버튼(aria-expanded) + 조건부 렌더로 만든다 */
export default function Disclosure({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <section className={styles.disclosure}>
      <h3 className={styles.disclosureHeading}>
        <button
          type="button"
          className={styles.disclosureButton}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{title}</span>
          <span className={styles.chevron} aria-hidden="true">{open ? '▲' : '▼'}</span>
        </button>
      </h3>
      {open && (
        <div id={panelId} className={styles.disclosurePanel}>
          {children}
        </div>
      )}
    </section>
  );
}
