'use client';

import { useEffect, useState } from 'react';

import { ColorModeToggle } from '@ella-ds/react';

import { DEFAULT_LAB_THEME as DEFAULT_THEME, LAB_THEME_KEY as KEY, LAB_THEMES as THEMES } from '@/lab/theme';

/*
 * 연습장·샘플 공통 테마 전환: 테마(ella·teal)는 <html data-theme>, 라이트·다크는 ColorModeToggle이 <html data-mode>를 바꾼다
 * 선택은 이 브라우저에만 저장한다 (저장값이 없거나 저장소를 못 쓰면 기본 teal). 첫 화면은 레이아웃의 labThemeInitScript가 미리 적용한다
 */

export default function LabThemeSwitch({ className }: { className?: string }) {
  // 서버 렌더와 첫 렌더를 맞추려고 기본값으로 시작하고, 마운트 뒤 초기 스크립트가 정한 값을 읽는다
  const [theme, setTheme] = useState<string>(DEFAULT_THEME);

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current && (THEMES as readonly string[]).includes(current)) setTheme(current);
  }, []);

  const change = (value: string) => {
    setTheme(value);
    document.documentElement.setAttribute('data-theme', value);
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // 저장 못 해도 이번 화면에서는 바뀐다
    }
  };

  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--eds-color-text-secondary)' }}>
        테마
        <select
          value={theme}
          onChange={(e) => change(e.target.value)}
          style={{
            padding: '2px 4px',
            border: '1px solid var(--eds-color-border-default)',
            borderRadius: 'var(--eds-radius-control)',
            background: 'var(--eds-color-bg-surface)',
            color: 'var(--eds-color-text-primary)',
            font: 'inherit',
          }}
        >
          {THEMES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <ColorModeToggle size="sm" />
    </div>
  );
}
