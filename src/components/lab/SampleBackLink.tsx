import Link from 'next/link';

/** 샘플 화면 상단의 "← 샘플 목록" 한 줄. 샘플마다 스타일 체계가 달라 색은 지정하지 않고 링크 기본값을 따른다. */
export default function SampleBackLink() {
  return (
    <div style={{ padding: '8px 16px' }}>
      <Link href="/samples">← 샘플 목록</Link>
    </div>
  );
}
