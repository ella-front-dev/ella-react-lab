'use client';

import CommonCodeDemo from '@/components/demo/CommonCodeDemo';
import ValueToLabelDemo from '@/components/demo/ValueToLabelDemo';

import styles from '../samples.module.css';

export default function CommonCodeDemoPage() {
  return (
    <div className={styles.stack}>
      <CommonCodeDemo />
      <hr className={styles.divider} />
      <ValueToLabelDemo />
    </div>
  );
}
