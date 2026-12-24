# ella-react-lab

React 연습장(React Lab)이다. 백오피스 실무에서 직접 겪은 UI 문제를 본 작업에 들어가기 전에 먼저 만들어 검증하고, 시도한 방법과 결과(성공·실패)를 **문제 → 시도 → 결과**로 남긴다. 정리된 제품이 아니라 실험 코드 모음이며, UI는 [ella-ds](https://github.com/ella-front-dev/ella-ds)(`@ella-ds/react`)를 쓴다.

- 스택: Next.js 15 (App Router) + React 19 + TypeScript, React Hook Form, TanStack Query, axios, MSW, ella-ds 0.2
- 샘플의 코드와 데이터는 직접 작성한 것이며, 회사·서비스의 실제 코드나 데이터는 들어 있지 않다.

## 무엇이 있나
| 주소 | 내용 |
|---|---|
| `/` | 실험 목록 (분류 필터 + 카드). 실험 데이터는 `src/lab/experiments.ts` 한 곳에 있다 |
| `/lab/<slug>` | 실험 기록: 문제·시도·결과와 확인할 화면 링크 |
| `/samples` | 샘플 화면 목록. 각 샘플은 원래 레이아웃(백오피스·모바일 웹)으로 열린다 |

연습장과 샘플 화면에서 테마(ella·teal)와 라이트·다크를 바꿀 수 있다.

### 실험 기록과 샘플
| 실험 | 샘플 화면 | 경로 |
|---|---|---|
| 대용량 중첩 폼 렌더링 | 폼 성능: 4단 중첩 서식 폼, 가상화 없는 대규모 폼, 트리 구조로 다시 설계한 템플릿 에디터 | `/samples/backoffice` |
| 엑셀 다운로드 부분 실패 정책 | 검색 · 엑셀 다운로드: 공통 검색 팝업과 엑셀 다운로드 데모 | `/samples/backoffice/search` |
| 검색 입력 조건과 조회 조건 분리 | 모바일 웹 · 기업 탐색: 문의 목록·등록 화면 | `/samples/mobile-web/company-search` |
| (실험 기록 없음) | 공통 코드: 코드 조회와 값 → 라벨 변환 ([사용 가이드](./COMMON_CODE_GUIDE.md)) | `/samples/backoffice/demo` |

## 대표 실험: 대용량 중첩 폼 렌더링

**문제**
서식 수정 화면 진입 시 그룹 20개 × 구성 200개 규모 데이터에서 전체 렌더링에 약 19초가 걸렸다.

**시도한 방법**
`memo`/`useMemo`로 리렌더링만 줄였을 때는 부족했고, 구성을 10개씩 무한 스크롤로 나눴더니 구성 200개 이상인 그룹에서 브라우저가 멈췄다. 그룹·구성 양쪽에 `react-virtuoso`를 중첩 적용했더니 높이 계산이 깨져 화이트 스크린이 떴고, 아코디언(그룹)+무한 스크롤(구성) 조합은 누적 로딩 때문에 오히려 더 느려졌다.

**알게 된 것**
가상화는 중첩하면 높이 계산이 깨지므로 한 레벨에만 적용해야 안정적이다. 다만 근본 원인은 렌더링 방식이 아니라 **4단 중첩 전체를 하나의 `useForm`에 등록하는 구조** 쪽이라고 판단했다. "작동한다"와 "유지보수 가능하다"는 별개 문제라서, 가상화로 증상을 덮기보다 구조를 다시 짜는 쪽을 택했다. 그 결과물이 템플릿 에디터 샘플이다.

**이 저장소에 남아 있는 상태**
위 판단에 따라 가상화는 걷어냈다. 지금 코드에 반영된 것은 `React.memo` + 그룹 단위 아코디언까지이고, `react-virtuoso` 의존성도 제거했다. 가상화 없이 어디까지 버티는지는 대규모 폼 샘플에서 따로 확인했다.

> 앱을 띄운 뒤 **`/samples/backoffice/about`** 에 개발 과정을 정리한 페이지가 있다.
> `Critical Performance Issues` 항목에 위 문제에 대해 시도한 5가지 방법을 각각 무엇을 적용했고 어디서 막혔는지로 정리했다.

## 빠른 시작
Node 22 이상(CI 기준), pnpm 11(`package.json`의 `packageManager`)을 쓴다. 개발 모드에서는 MSW가 API를 흉내 낸다.
```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev        # http://localhost:3000
```

검사는 CI와 같은 순서로 돌린다.

```bash
pnpm check-types   # tsc --noEmit
pnpm lint:ts
pnpm build
```

## 디렉토리 구조

```
src/
├─ app/              Next.js 라우트. 껍데기만 두고 실제 화면은 page-components 에서 가져온다
├─ page-components/  특정 화면 전용 컴포넌트 (라우트와 1:1)
├─ components/
│   ├─ lab/          연습장 레이아웃과 테마 전환
│   ├─ layout/       모바일 웹 공통 레이아웃
│   ├─ demo/         실험 결과를 보여주기 위한 데모 전용 화면
│   ├─ dev/          개발 환경에서만 쓰는 도구 (MSW 초기화 등)
│   └─ context/      전역 Provider
├─ lab/              실험 기록(experiments.ts)·샘플 목록(samples.ts)·테마 상수
├─ api/              기능별 API 레이어 (dto · service · use-query · mock)
├─ lib/              화면과 무관한 재사용 로직 (axios, 엑셀 변환, 공통코드)
├─ hooks/  types/  constants/  assets/
```

백오피스 쪽(연습장과 백오피스 샘플)과 모바일 웹 샘플은 `<html>`을 가진 루트 레이아웃이 달라서, 둘 사이를 오갈 때 전체 새로고침이 되는 것이 정상이다.

**네이밍 규칙**
- 디렉토리는 `kebab-case` (`company-search`, `template-editor`)
- React 컴포넌트 파일은 `PascalCase` (`SidebarTree.tsx`)
- 그 외 파일은 `camelCase` (`excelDemoData.ts`, `mockFormData.ts`)
- 예외: `components/dev`, `components/layout` 은 디자인 시스템 쪽 관례를 따라 파일명도 `kebab-case` 를 쓴다

**`components/` 와 `page-components/` 를 나눈 기준**
한 화면에서만 쓰면 `page-components/`, 여러 화면에서 쓰거나 쓸 수 있으면 `components/` 에 둔다.
`components/demo/` 는 재사용 목적이 아니라 "실험 결과를 눈으로 확인하는 화면"이라 따로 분리했다.

## 관련 저장소
- [ella-ds](https://github.com/ella-front-dev/ella-ds): 이 연습장이 쓰는 디자인 시스템
- [ella-vue-lab](https://github.com/ella-front-dev/ella-vue-lab): 같은 구성의 Vue 연습장

## Claude Code
이 저장소에는 Claude Code 하네스(규칙, 권한, 훅, 리뷰어)가 들어 있다. 원본 템플릿은 [agent-harness-starter](https://github.com/ella-front-dev/agent-harness-starter)다.
- 프로젝트 규칙: `CLAUDE.md`, 진행 상황: `progress.md`
- 설치 확인: `node scripts/check-setup.mjs`

## 라이선스
라이선스를 두지 않는다(All rights reserved). 코드는 열람용으로 공개하며, 복사·수정·재사용은 허락 없이 할 수 없다.
