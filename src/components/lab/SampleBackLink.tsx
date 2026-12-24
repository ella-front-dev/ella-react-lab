import Link from 'next/link';

import { linkClassName } from '@ella-ds/react/server';

import LabThemeSwitch from './LabThemeSwitch';

/** 샘플 화면 상단의 "← 샘플 목록"과 테마 전환 한 줄. 링크 색은 ella-ds 링크 토큰을 따라 테마·모드가 바뀌어도 읽힌다. */
export default function SampleBackLink() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 16px' }}>
      <Link href="/samples" className={linkClassName()}>← 샘플 목록</Link>
      <LabThemeSwitch />
    </div>
  );
}
