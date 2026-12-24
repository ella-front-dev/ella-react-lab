/*
 * 연습장 테마(ella·teal) 설정. LabThemeSwitch(클라이언트)와 레이아웃(서버)이 함께 쓴다
 * 'use client' 파일의 값은 서버 컴포넌트에서 문자열로 읽을 수 없어 따로 둔다
 */
export const LAB_THEMES = ['ella', 'teal'] as const;
export const DEFAULT_LAB_THEME = 'teal';
export const LAB_THEME_KEY = 'labTheme';

// <head>에 인라인으로 넣어 첫 화면 전에 저장된 테마를 적용한다 (모드는 colorModeInitScript가 맡는다)
export const labThemeInitScript = `(function(){var t=null;try{t=localStorage.getItem('${LAB_THEME_KEY}')}catch(e){}document.documentElement.setAttribute('data-theme',t==='ella'?'ella':'${DEFAULT_LAB_THEME}')})();`;
