'use client';

import { Badge, Disclosure } from '@ella-ds/react';

import styles from './about.module.css';

export default function AboutPage() {
  return (
    <main className={styles.page}>
        {/* 프로젝트 소개 */}
        <h1 className={styles.title}>
          Project Documentation
        </h1>
        <p className={styles.muted}>
          Next.js 기반 대규모 폼 관리 시스템 개발 히스토리 (처음엔 Material-UI로 만들었고, 지금 화면은 @ella-ds/react로 바꿨다)
        </p>

        <hr className={styles.divider} />

        {/* 기술 스택 */}
        <section className={styles.block}>
          <h2 className={styles.sectionTitle}>
            Tech Stack
          </h2>
          <div className={styles.inlineRow}>
            <Badge variant="info">Next.js 15</Badge>
            <Badge variant="info">React 19</Badge>
            <Badge variant="info">TypeScript</Badge>
            <Badge variant="success">@ella-ds/react (ella·teal)</Badge>
            <Badge variant="neutral">Material-UI v7 (초기, 제거됨)</Badge>
            <Badge variant="success">React Hook Form</Badge>
            <Badge variant="neutral">Axios</Badge>
            <Badge variant="neutral">XLSX</Badge>
          </div>
        </section>

        <hr className={styles.divider} />

        {/* 개발 타임라인 - 각 기능별 히스토리 */}
        <section className={styles.block}>
          <h2 className={styles.sectionTitle}>
            Development Timeline
          </h2>

          {/* Back Office 히스토리 */}
          <Disclosure headingLevel={3} title="Back Office - 대량 서식 데이터 관리" defaultOpen>
              <div className={styles.stack}>
                <h4 className={styles.h4}>
                  주요 목적
                </h4>
                <p className={styles.muted}>
                  복잡한 계층 구조(그룹 → 컴포넌트 → 답변 → 하위답변)의 서식 데이터를 효율적으로 관리하고, 
                  대량 데이터에서의 성능 최적화 기법을 실험합니다.
                </p>

                <h4 className={styles.h4}>
                  개발 히스토리
                </h4>
                <ul className={styles.list}>
                  <li>
                    <strong className={styles.itemTitle}>1단계: 기본 폼 구조 설계</strong>
<span className={styles.itemSub}>React Hook Form + useFieldArray로 중첩 구조 관리</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>2단계: 대량 Mock 데이터 생성 (100개 컴포넌트)</strong>
<span className={styles.itemSub}>성능 테스트를 위한 자동 데이터 생성 로직 구현</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>3단계: 가상화 적용 시도 후 철회</strong>
<span className={styles.itemSub}>중첩 가상화에서 높이 계산이 깨져 롤백, React.memo + 아코디언 조합으로 정리</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>4단계: 코드 중복 검사 & 실시간 유효성 검증</strong>
<span className={styles.itemSub}>useCodeDuplicationCheck 훅으로 데이터 무결성 보장</span>
                  </li>
                </ul>

                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  주요 이슈 & 해결
                </h4>
                <div className={styles.boxDanger}>
                  
                    <p className={styles.body}>
                      <strong>이슈:</strong> 대량 데이터 입력 시 폼 반응 속도 저하
                    </p>
                    <p className={styles.muted}>
                      <strong>해결:</strong> React.memo 로 리렌더링 차단 + 그룹 단위 아코디언으로 표시 범위 축소 (가상화는 중첩 문제로 철회)
                    </p>
                  
                </div>
              </div>
            </Disclosure>

          {/* Large Form 히스토리 */}
          <Disclosure headingLevel={3} title="Large Form - 대규모 폼 성능 최적화">
              <div className={styles.stack}>
                <h4 className={styles.h4}>
                  주요 목적
                </h4>
                <p className={styles.muted}>
                  200개 이상의 컴포넌트와 800개 이상의 입력 필드를 가진 극한의 폼 환경에서 
                  성능 병목 지점을 찾고 최적화 기법을 테스트합니다.
                </p>

                <h4 className={styles.h4}>
                  개발 히스토리
                </h4>
                <ul className={styles.list}>
                  <li>
                    <strong className={styles.itemTitle}>Performance API 통합</strong>
<span className={styles.itemSub}>렌더링 시간, 메모리 사용량 실시간 측정</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>useTransition Hook 활용</strong>
<span className={styles.itemSub}>대량 데이터 로딩 시 UI 블로킹 방지</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>메모리 최적화</strong>
<span className={styles.itemSub}>불필요한 리렌더링 방지 및 메모이제이션 적용</span>
                  </li>
                </ul>

                <h4 className={styles.h4}>
                  주요 인사이트
                </h4>
                <p className={styles.muted}>
                  • 800개 필드에서도 React Hook Form의 uncontrolled 방식이 뛰어난 성능 보임<br />
                  • Virtualization 없이도 useTransition만으로 충분한 UX 개선 가능<br />
                  • 초기 렌더링보다 데이터 변경 시 리렌더링 최적화가 더 중요
                </p>
              </div>
            </Disclosure>

          {/* Template Editor 히스토리 */}
          <Disclosure headingLevel={3} title="Template Editor - 서식 템플릿 구조 설계">
              <div className={styles.stack}>
                <h4 className={styles.h4}>
                  주요 목적
                </h4>
                <p className={styles.muted}>
                  계층형 트리 구조와 데이터 그리드를 결합하여 복잡한 서식 템플릿을 
                  시각적으로 관리할 수 있는 통합 에디터를 구현합니다.
                </p>

                <h4 className={styles.h4}>
                  개발 히스토리
                </h4>
                <ul className={styles.list}>
                  <li>
                    <strong className={styles.itemTitle}>1단계: Back Office 내 통합 컴포넌트로 시작</strong>
<span className={styles.itemSub}>초기에는 /backoffice/admin에 위치</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>2단계: 중복 페이지 문제 발견 및 정리</strong>
<span className={styles.itemSub}>/backoffice/admin 페이지 제거, 컴포넌트만 유지</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>3단계: 독립 페이지로 분리</strong>
<span className={styles.itemSub}>/template-editor로 독립, List/New/Edit 구조 구현</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>4단계: SidebarTree + ContentDataGrid 2-panel UI</strong>
<span className={styles.itemSub}>트리에서 노드 선택 시 우측 그리드에 상세 내용 표시</span>
                  </li>
                </ul>

                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  주요 이슈 & 해결
                </h4>
                <div className={styles.boxDanger}>
                  
                    <p className={styles.body}>
                      <strong>이슈:</strong> 트리 구조와 그리드 데이터 동기화 문제
                    </p>
                    <p className={styles.muted}>
                      <strong>해결:</strong> selectedNode를 키로 사용, useEffect로 데이터 필터링 및 동기화
                    </p>
                  
                </div>
              </div>
            </Disclosure>

          {/* Common Code 히스토리 */}
          <Disclosure headingLevel={3} title="Common Code - 공통 코드 시스템">
              <div className={styles.stack}>
                <h4 className={styles.h4}>
                  주요 목적
                </h4>
                <p className={styles.muted}>
                  서버 API에서 받은 공통 코드 데이터를 폼 컴포넌트에 적용하고, 
                  저장된 코드 값을 사용자에게 보여줄 라벨로 변환하는 시스템입니다.
                </p>

                <h4 className={styles.h4}>
                  개발 히스토리
                </h4>
                <ul className={styles.list}>
                  <li>
                    <strong className={styles.itemTitle}>1단계: 공통 코드 Demo 페이지 생성</strong>
<span className={styles.itemSub}>API 원본 vs 포맷팅 결과 비교 UI 구현</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>2단계: Value-to-Label 페이지 생성</strong>
<span className={styles.itemSub}>코드 값 → 라벨 변환 데모</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>3단계: 페이지 통합</strong>
<span className={styles.itemSub}>유사 기능이라 하나의 demo 페이지로 합침</span>
                  </li>
                </ul>

                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  주요 이슈 & 해결
                </h4>
                <div className={styles.boxDanger}>
                  
                    <p className={styles.body}>
                      <strong>이슈 1:</strong> getDefaultValue 함수 미정의 에러
                    </p>
                    <p className={styles.muted}>
                      <strong>해결:</strong> getFirstCode로 함수명 변경 및 export 누락 수정
                    </p>

                    <p className={styles.body}>
                      <strong>이슈 2:</strong> Hydration mismatch 에러
                    </p>
                    <p className={styles.muted}>
                      <strong>해결:</strong> useEffect 의존성 배열 수정, 서버/클라이언트 렌더링 일치
                    </p>
                  
                </div>
              </div>
            </Disclosure>

          {/* Search 페이지 히스토리 */}
          <Disclosure headingLevel={3} title="Search - 검색 & 엑셀 다운로드">
              <div className={styles.stack}>
                <h4 className={styles.h4}>
                  주요 목적
                </h4>
                <p className={styles.muted}>
                  복잡한 검색 조건을 팝업으로 제공하고, 다양한 방식의 엑셀 다운로드 기능을 테스트합니다.
                </p>

                <h4 className={styles.h4}>
                  구현 기능
                </h4>
                <ul className={styles.list}>
                  <li>
                    <strong className={styles.itemTitle}>검색 팝업 (Dialog)</strong>
<span className={styles.itemSub}>복잡한 필터 조건을 모달로 관리</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>API 기반 엑셀 다운로드</strong>
<span className={styles.itemSub}>서버에서 생성된 파일 다운로드</span>
                  </li>
                  <li>
                    <strong className={styles.itemTitle}>클라이언트 데이터 → 엑셀 변환</strong>
<span className={styles.itemSub}>XLSX 라이브러리로 브라우저에서 파일 생성</span>
                  </li>
                </ul>
              </div>
            </Disclosure>
        </section>

        <hr className={styles.divider} />

        {/* UI/UX 개선 히스토리 */}
        <section className={styles.block}>
          <h2 className={styles.sectionTitle}>
            UI/UX Evolution
          </h2>
          
          <div className={styles.box}>
            <h3 className={styles.h3}>
              초기 페이지 변천사
            </h3>
            
            <div className={styles.spaced}>
              <p className={styles.muted}>
                <strong>v1:</strong> 기본 링크 리스트 형태
              </p>
              <p className={styles.muted}>
                <strong>v2:</strong> 각 페이지 설명이 포함된 상세 링크
              </p>
              <p className={styles.muted}>
                <strong>v3:</strong> Card 기반 Grid 레이아웃 (현재)
              </p>
            </div>

            <div className={styles.spaced}>
              <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                주요 문제 해결
              </h4>
              <ul className={styles.list}>
                <li>
                  <strong className={styles.itemTitle}>카드 크기 불균일 문제</strong>
<span className={styles.itemSub}>CSS Grid + minHeight/maxHeight로 모든 카드 420px 고정</span>
                </li>
                <li>
                  <strong className={styles.itemTitle}>Hydration 에러</strong>
<span className={styles.itemSub}>Typography component='div' 내 ul 태그 문제 → Box component='ul'로 해결</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <hr className={styles.divider} />

        {/* 주요 성능 이슈 & 해결 과정 */}
        <section className={styles.block}>
          <h2 className={styles.sectionTitle}>
            Critical Performance Issues
          </h2>

          <Disclosure headingLevel={3} title="대량 데이터 렌더링 성능 문제">
              <div className={styles.stack}>
                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  이슈: 서식 수정 페이지 로딩 지연
                </h4>
                <p className={styles.muted}>
                  서식 수정 페이지로 들어갈 때 데이터 양이 많으면 화면이 띄워지는 데까지 오래 걸림 (총 렌더링: 19,297ms)
                </p>

                <div className={styles.boxSubtle}>
                  
                    <h4 className={styles.h4}>
                      원인 분석
                    </h4>
                    <p className={styles.muted}>
                      React Profiler와 Performance API를 활용하여 각 구간별 소요 시간 측정:
                    </p>
                    <ul className={styles.bullets}>
                      <li><code>console.time{"('"}network{"')"}</code> - API 호출 시간</li>
                      <li><code>console.time{"('"}parse{"')"}</code> - JSON 파싱 시간</li>
                      <li><code>console.time{"('"}reset{"')"}</code> - React Hook Form reset 시간</li>
                      <li><code>Profiler onRender</code> - 컴포넌트 렌더링 시간</li>
                    </ul>
                    <p className={`${styles.body} ${styles.toneDanger} ${styles.strong}`}>
                      핵심 문제: 그룹 20개 × 서식 구성 200개 = 대량 데이터로 인한 UI 블로킹
                    </p>
                  
                </div>

                <h4 className={styles.h4}>
                  시도한 해결 방법
                </h4>

                {/* 해결 방법 1 */}
                <div className={styles.box}>
                  <h4 className={styles.h4}>
                    해결방법 1: 불필요한 리렌더링 방지
                  </h4>
                  <p className={styles.muted}>
                    <strong>적용:</strong> React.memo, useMemo, useCallback으로 컴포넌트 재활용
                  </p>
                  <div className={styles.inlineRow}>
                    <p className={`${styles.body} ${styles.toneSuccess} ${styles.strong}`}>
                      결과: 리렌더링 확연히 감소 ✓
                    </p>
                  </div>
                </div>

                {/* 해결 방법 2 */}
                <div className={styles.boxWarning}>
                  <h4 className={`${styles.h4} ${styles.toneWarning}`}>
                    해결방법 2: 무한 스크롤 분할 렌더링
                  </h4>
                  <p className={styles.muted}>
                    <strong>적용:</strong> Group을 10개씩 나눠서 무한 스크롤 형태로 로딩
                  </p>
                  <div className={styles.stack}>
                    <p className={`${styles.body} ${styles.toneSuccess}`}>
                      ✓ Group이 많은 리스트는 잘 가져옴
                    </p>
                  </div>
                  <div className={styles.inlineRow}>
                    <p className={`${styles.body} ${styles.toneDanger} ${styles.strong}`}>
                      ✗ 문제: Component 200개 이상 가진 그룹에서 브라우저 동작 멈춤
                    </p>
                  </div>
                </div>

                {/* 해결 방법 3 */}
                <div className={styles.boxWarning}>
                  <h4 className={`${styles.h4} ${styles.toneWarning}`}>
                    해결방법 3: 가상 DOM (react-virtuoso) 전면 적용
                  </h4>
                  <p className={styles.muted}>
                    <strong>적용:</strong> Group과 Components 양쪽에 react-virtuoso 적용
                  </p>
                  <div className={styles.inlineRow}>
                    <p className={`${styles.body} ${styles.toneDanger} ${styles.strong}`}>
                      ✗ 문제: 중첩 가상화로 인한 높이 계산 오류 → 화이트 스크린 발생
                    </p>
                  </div>
                </div>

                {/* 해결 방법 4 */}
                <div className={styles.boxWarning}>
                  <h4 className={`${styles.h4} ${styles.toneWarning}`}>
                    해결방법 4: Accordion + 무한 스크롤 혼합
                  </h4>
                  <p className={styles.muted}>
                    <strong>적용:</strong> 그룹에 Accordion 적용 + 컴포넌트 10개씩 무한 스크롤
                  </p>
                  <div className={styles.stack}>
                    <p className={`${styles.body} ${styles.toneSuccess}`}>
                      ✓ 첫 화면 로딩 시간 감소
                    </p>
                  </div>
                  <div className={styles.inlineRow}>
                    <p className={`${styles.body} ${styles.toneDanger} ${styles.strong}`}>
                      ✗ 문제: 스크롤마다 누적 로딩 → 200개 로드 시 오히려 더 느림
                    </p>
                  </div>
                </div>

                {/* 해결 방법 5 - 성공 */}
                <div className={styles.boxSuccess}>
                  <h4 className={`${styles.h4} ${styles.toneSuccess}`}>
                    해결방법 5: Accordion + React.memo (현재 코드 상태) ✓
                  </h4>
                  <p className={styles.muted}>
                    <strong>적용:</strong> 그룹은 Accordion 으로 표시 범위를 나누고, GroupSection · ComponentSection 을 React.memo 로 감싸 리렌더링 전파를 차단
                  </p>
                  <div className={styles.inlineRow}>
                    <p className={`${styles.body} ${styles.toneSuccess} ${styles.strong}`}>
                      결과: 체감 가능한 수준으로 개선 ✓
                    </p>
                  </div>
                  <p className={styles.caption}>
                    * 가상화는 해결방법 3의 중첩 문제로 철회했고, 의존성(react-virtuoso)도 제거했다.
                    근본 원인은 4단 중첩 전체를 하나의 useForm 에 등록하는 구조라고 판단해, 렌더링 기법으로 덮기보다 구조를 다시 짜는 쪽을 택했다 → Template Editor 실험
                  </p>
                </div>

                {/* 전략적 결정 */}
                <div className={styles.boxInfo}>
                  <h3 className={`${styles.h3} ${styles.toneInfo}`}>
                    전략적 결정: TemplateEditor 형태로 전면 재설계
                  </h3>
                  <hr className={styles.divider} />
                  <p className={styles.muted}>
                    <strong>배경:</strong> 성능 문제는 해결되었으나, 추가 요구사항이 앞으로 더 생길 가능성이 높아 
                    장기적 관점에서 더 나은 구조로 전환하기로 결정
                  </p>
                  <div className={styles.inner}>
                    <h4 className={`${styles.h4} ${styles.toneInfo}`}>
                      새로운 접근 방식
                    </h4>
                    <ul className={styles.bullets}>
                      <li><strong>SidebarTree + ContentDataGrid 구조:</strong> 계층형 트리에서 노드 선택 시 우측에 상세 내용 표시</li>
                      <li><strong>페이지 분리:</strong> 복잡한 단일 페이지 대신 List/New/Edit 구조로 역할 명확화</li>
                      <li><strong>선택적 렌더링:</strong> 전체 데이터를 한 번에 로드하지 않고 필요한 부분만 표시</li>
                      <li><strong>확장성 우선:</strong> 향후 기능 추가 시 유연하게 대응 가능한 컴포넌트 구조</li>
                    </ul>
                  </div>
                  <div className={styles.tip}>
                    <p className={`${styles.body} ${styles.toneInfo} ${styles.strong}`}>
                      단기적 최적화보다 장기적 유지보수성과 확장성을 선택
                    </p>
                  </div>
                </div>

                {/* Side Effects */}
                <div className={styles.boxWarning}>
                  
                    <h4 className={`${styles.h4} ${styles.toneWarning}`}>
                      발견된 부작용 (Side Effects)
                    </h4>
                    <p className={styles.muted}>
                      <strong>이슈:</strong> 서식 구성 추가 시 {"\"구성추가\""} 버튼이 비정상적으로 표시
                    </p>
                    <p className={styles.muted}>
                      <strong>예상 원인:</strong> memo/useMemo 사용으로 마지막 구성요소 감지 로직의 리렌더링이 발생하지 않음
                    </p>
                    <p className={styles.caption}>
                      Note: 그룹 추가 버튼은 정상 작동 → 추가 디버깅 필요
                    </p>
                    <hr className={styles.divider} />
                    <p className={`${styles.body} ${styles.toneInfo} ${styles.strong}`}>
                      → TemplateEditor 구조 전환 시 이러한 부작용도 함께 개선될 예정
                    </p>
                  
                </div>

                {/* 핵심 인사이트 */}
                <div className={styles.tip}>
                  <h4 className={styles.h4}>
                    핵심 인사이트
                  </h4>
                  <ul className={styles.bullets}>
                    <li><strong>성능 문제 해결 성공</strong> - Accordion + 가상 DOM으로 목표 달성</li>
                    <li><strong>전략적 전환</strong> - {"\"작동한다\"와 \"장기적으로 유지보수 가능하다\"는 다른 문제"}</li>
                    <li><strong>확장성 우선 사고</strong> - 당장의 해결보다 미래의 변화 대응력이 중요</li>
                    <li>가상 DOM은 중첩 시 높이 계산 이슈 → 한 레벨에만 적용</li>
                    <li>무한 스크롤은 초기 로딩엔 유리하나 누적 로딩 시 역효과</li>
                    <li>Performance API + Profiler 조합으로 병목 지점 정확히 파악 가능</li>
                    <li><strong>근본적 재설계 결정</strong> - 기술 부채 방지를 위한 선제적 투자</li>
                  </ul>
                </div>
              </div>
            </Disclosure>

          {/* Validation 이슈 */}
          <Disclosure headingLevel={3} title="React Hook Form + Zod 검증 오류">
              <div className={styles.stack}>
                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  이슈: Zod Validation이 View에서 감지되지 않음
                </h4>
                <p className={styles.muted}>
                  React Hook Form이 Zod validation 에러를 제대로 잡지 못해서 UI에 에러 메시지가 표시되지 않는 현상
                </p>

                <div className={styles.boxSubtle}>
                  
                    <h4 className={styles.h4}>
                      원인 분석
                    </h4>
                    <p className={styles.muted}>
                      다양한 원인을 검토했으나 명확한 근본 원인을 찾지 못함
                    </p>
                    <p className={styles.muted}>
                      <strong>체크 항목:</strong>
                    </p>
                    <ul className={styles.bullets}>
                      <li>useForm에 <code>resolver: zodResolver(schema)</code> 제대로 연결되었는지 확인</li>
                      <li>RHF Controller의 <code>name</code> prop이 1:1로 적용되었는지 확인</li>
                      <li>RHF Controller name과 Zod schema의 필드명이 일치하는지 확인</li>
                      <li>버전 호환성 문제 가능성 (RHF, Zod, @hookform/resolvers)</li>
                    </ul>
                    <p className={styles.caption}>
                      예상: 라이브러리 버전 불일치 가능성이 있으나 확실하지 않음
                    </p>
                  
                </div>

                <div className={styles.boxSuccess}>
                  <h4 className={`${styles.h4} ${styles.toneSuccess}`}>
                    대안: Custom Validation Hook 사용
                  </h4>
                  <p className={styles.muted}>
                    Zod 대신 <strong>customValidate</strong>를 직접 구현하여 사용하기로 결정
                  </p>
                  <div className={styles.inner}>
                    <p className={styles.caption}>
                      useCustomValidation 훅으로 필드별 검증 로직 직접 관리
                    </p>
                  </div>
                </div>

                <div className={styles.tip}>
                  <h4 className={styles.h4}>
                    교훈
                  </h4>
                  <p className={styles.muted}>
                    라이브러리 간 통합 이슈는 원인 파악이 어려울 수 있음. 
                    이럴 때는 시간을 무한정 투자하기보다 <strong>실용적인 대안</strong>을 빠르게 찾는 것이 효율적
                  </p>
                </div>
              </div>
            </Disclosure>

          {/* 날짜 이슈 */}
          <Disclosure headingLevel={3} title="MUI DatePicker 무한 날짜(9999.12.31) 에러">
              <div className={styles.stack}>
                <h4 className={`${styles.h4} ${styles.toneDanger}`}>
                  이슈: 9999.12.31을 Infinity 날짜로 사용 시 에러 발생
                </h4>
                <p className={styles.muted}>
                  계약 종료일 등에서 {"\"무기한\"을 표현하기 위해 9999.12.31을 사용하면 MUI DatePicker에서 에러 발생"}
                </p>

                <div className={styles.boxSubtle}>
                  
                    <h4 className={styles.h4}>
                      원인
                    </h4>
                    <p className={styles.muted}>
                      MUI DatePicker는 정상적인 날짜 범위를 벗어난 값을 비정상적인 값으로 판단하여 에러 처리함
                    </p>
                    <p className={`${styles.body} ${styles.toneDanger} ${styles.strong}`}>
                      → 9999.12.31은 유효하지 않은 날짜로 간주됨
                    </p>
                  
                </div>

                <div className={styles.boxSuccess}>
                  <h4 className={`${styles.h4} ${styles.toneSuccess}`}>
                    해결 방법
                  </h4>
                  <p className={styles.muted}>
                    <strong>1. maxDate 속성 명시적 설정</strong>
                  </p>
                  <div className={`${styles.inner} ${styles.mono}`}>
                    <code>maxDate=&#123;new Date(&apos;9999-12-31&apos;)&#125;</code>
                  </div>
                  
                  <p className={styles.muted}>
                    <strong>2. 타입 변환 패턴 적용</strong>
                  </p>
                  <div className={`${styles.inner} ${styles.mono}`}>
                    <div className={styles.caption}>
                      • UI에서 가져오는 값: <strong>string 타입</strong>
                    </div>
                    <div className={styles.caption}>
                      • UI에 넣는 값: <strong>Date 타입</strong>
                    </div>
                  </div>
                  <p className={`${styles.body} ${styles.toneSuccess} ${styles.strong}`}>
                    ✓ value와 onChange에서 타입 변환만 적용하면 복잡하지 않게 해결 가능
                  </p>
                </div>

                <div className={styles.tip}>
                  <h4 className={styles.h4}>
                    교훈
                  </h4>
                  <p className={styles.muted}>
                    UI 라이브러리의 내부 제약사항을 이해하고, 타입 변환 레이어를 적절히 활용하면 
                    간단한 문제도 명확하게 해결할 수 있음
                  </p>
                </div>
              </div>
            </Disclosure>
        </section>
      
    </main>
  );
}
