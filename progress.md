# 진행 상황

<!--
규칙: 세션 시작 시 읽고, 끝날 때 갱신한다. 최신 내용이 위로. 세션당 한 단위 작업.
세션 시작 훅은 "요약"과 "다음 세션에서 이어갈 것"만 보여준다. 두 섹션은 짧게 쓴다.
-->

## 요약 (5줄 이내)
- 지금 상태: @ella-ds 로컬 tarball 설치, 실제 기록 R2(검색 조건 분리)·R3(엑셀 부분 실패) 추가 (`feat/react-lab`, 푸시 전)
- 다음에 할 일: 브라우저로 `/lab/search-draft-applied`·`/lab/excel-partial-failure` 데모 확인, reviewer 검토, 푸시·PR
- 막힌 것·확인할 것: 연습장 틀(LabShell·ExperimentDetail)은 아직 MUI. @ella-ds에 Alert가 없어 데모에 임시 Notice를 둠

## 현재 목표
React/Next 실습 랩으로 재구성

## 다음 세션에서 이어갈 것
- R2·R3 데모를 브라우저로 확인한다 (요청 수 비교, key 리마운트 체크 끄고 초기화, 엑셀 시나리오 3개)
- LabShell 등 MUI 틀을 @ella-ds로 옮길지 정한다
- dev 서버로 `/`, `/lab/large-form`, `/samples`, 샘플 4개와 "← 샘플 목록" 링크를 눈으로 확인한다
- @ella-ds를 붙일지 정한다 (붙이면 LabShell 등 `sx` 색을 `--eds-*` 변수로 바꾼다)

## 판단 기준
- 2026-12-18 새 실험 코드 → MUI 없이 @ella-ds/react + --eds-* 시맨틱 변수 CSS 모듈만. DS에 없는 것(Alert)은 데모 안에 임시로 만든다
- 2026-12-18 실험 데모 → MSW 대신 가짜 fetch/목업 함수 — MSW는 환경 변수로만 켜져 상세 화면에서 늘 동작하게 하려고
- 2026-12-18 기록 문장 → 커밋 메시지·diff에 있는 것만, 나머지는 (추측) 표시. 커밋 제목의 옛 화면 이름은 지금 이름으로 바꿔 적음
- 2026-12-18 이름 변경 범위 → 앱 제목·README만 — 저장소 링크와 기존 기록을 깨지 않기 위해
- 2026-12-18 연습장 색 → MUI 테마 팔레트 키(primary, secondary, divider, text.*)만 사용 — @ella-ds가 설치돼 있지 않고 의존성 추가 금지라서

## 결정 사항
- 2026-12-18 기존 실험 코드는 지우지 않고 샘플로 묶어 목록에서 접근하게 한다
- 2026-12-18 기존 라우트를 `/samples/backoffice/...`, `/samples/common-ui`, `/samples/mobile-web/...`로 옮겼다. 옛 홈(`(backoffice)/page.tsx`)은 샘플 목록으로 대체해 지웠다
- 2026-12-18 실험 3개(중첩 폼, Large Form, 템플릿 에디터)는 README와 `/samples/backoffice/about` 기록에서 옮겼다. 데모는 해당 샘플 화면 링크

## 할 일
- [x] 재구성 계획 작성·승인
- [x] 홈 = 실험·샘플 목록
- [x] 모바일 웹·공통 UI 화면을 샘플로 묶기
- [x] 앱 제목·README 이름 변경
- [ ] 화면 확인·reviewer 검토·PR

## 완료
- 2026-12-18 R3 엑셀 부분 실패 실험 (`/lab/excel-partial-failure`, 근거 b27c5b1·0e43713)
- 2026-12-18 R2 검색 조건 분리 실험 (`/lab/search-draft-applied`, 근거 55dc89f·0aa3ab2·d47ea11·db8bb6f)
- 2026-12-18 @ella-ds/{tokens,css,react} 0.2.0-dev 로컬 tarball 설치 (`.ds-packs/`는 gitignore)
- 2026-12-18 공개 전 이름 중립화: inquiry-board→company-search, dsp→common-ui, app-channel→mobile-web (옛 주소는 리다이렉트). 외부 npm 패키지 sample-lib-* 는 이름 유지
- 2026-12-18 React Lab 틀 적용 (`feat/react-lab`)
- 2026-12-18 하네스 템플릿 적용 (`chore/harness`)
