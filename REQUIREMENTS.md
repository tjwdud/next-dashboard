# 요구사항 — 이달의 특가 이벤트 페이지

## 원문

> 뷰티 커머스 앱의 **"이달의 특가" 이벤트 페이지**를 만들어 주세요.
> 디자인 시안이 제공됩니다. 시안과 동일하게 보이는 것보다 **실제로 동작하는 것**이 중요합니다.
> 세부 요구사항은 담당 MD와 대화로 확인하세요.

- 경로: `/dashboard/event`
- 시안: `cofa-kit/mock-design/02-event-page-mobile.png` (모바일 375px 1장)

## 문제 재정의 (MD 확인받음)

- 요청받은 것: 이벤트 페이지 1장 구현
- 실제 문제: 쿠폰만 뿌리는 페이지가 아니라, **선착순 쿠폰으로 매일 재방문을 만들고 그 트래픽을 특가 상품 구매로 연결하는 페이지**
- 그래서 이렇게 푼다: 쿠폰 받기 흐름을 최우선(P0)으로 완성하고, 받은 직후 시선이 상품 그리드로 이어지는 단일 스크롤 구성을 유지한다
- 비즈니스 목표(성공 판단 기준): ① 행사 기간(10일) 매일 아침 10시 재방문 ② 쿠폰 수령 고객의 구매 전환 (작년 동일 행사: 미수령 고객 대비 3배)

## 확정 요구 (전부 MD 인터뷰에서 확인)

### C. 쿠폰 스트립 — P0

- [ ] C1. 가로 스트립 3장, 장당 선착순 1,000매 · 수용: 3장 렌더, 잘린 카드로 스크롤 암시
- [ ] C2. [받기] 클릭 → 즉시 "받음" 표시(낙관적 업데이트) · 수용: 클릭 후 지연 없이 상태 변경, 새로고침에도 유지
- [ ] C3. 실패 시 "받기"로 원상복구 + "잠시 후 다시 시도해 주세요" 안내 · 수용: 목 API 실패 주입 시 확인. **애매하면 무조건 미수령으로 보인다** (받음 오표시 = 최악 시나리오)
- [ ] C4. 수량 소진 시 버튼 "마감" — 카드 숨김 금지, 자리 유지 · 수용: 소진 쿠폰이 같은 위치에 마감 상태로 렌더
- [ ] C5. 남은 수량 숫자 비표시 — "선착순" 문구만 · 수용: UI 어디에도 잔여 수량 숫자 없음

### B. 배너 캐러셀 — P1

- [ ] B1. 3장 자동 롤링 4초, hover/focus 중 정지 · 수용: 4초 간격 전환, 마우스 올리면 멈춤
- [ ] B2. 수동 이동(버튼/스와이프) + "n / 3" 카운터
- [ ] B3. 항상 1번 배너부터 시작 — 랜덤 금지 (첫 자리 = 최고가 광고 자리)
- [ ] B4. 순서는 데이터 `order` 필드 기준 — 하드코딩 금지 (운영팀이 행사 중에도 순서 변경) · 수용: 목 데이터 order만 바꾸면 화면 순서 변경

### P. 상품 그리드 — P1

- [ ] P1. 2열 그리드: 썸네일·브랜드·상품명(2줄 말줄임)·할인율(빨강)·판매가·원가 취소선·배지(세일/쿠폰/오늘드림)
- [ ] P2. 찜 하트 토글
- [ ] P3. 품절: 숨김 금지, 오버레이 표시 + **목록 맨 뒤 정렬** (인기 증거 + 재입고 알림 유도)
- [ ] P4. 카드 클릭 → 상세 이동, **품절 상품도 클릭 가능** (상세의 재입고 알림 때문)

### R. 공통 — P1

- [ ] R1. 모바일 375px 시안 기준, 데스크톱은 max-width 중앙 정렬만 (트래픽 90% 모바일)
- [ ] R2. Loading / Empty / Error / Success 상태 — 쿠폰·그리드 각각

## 추정 요구 (명시 안 됐지만 필요 — 근거 포함)

- A1. 찜 상태는 세션 내 유지만 ← 근거: 회원 시스템이 과제 범위 밖
- A2. 로딩은 스켈레톤, 에러는 재시도 버튼 ← 근거: 커머스 관례, MD의 "실패는 명확히" 방침과 일관
- A3. 배너 이미지 로드 실패 시 해당 슬라이드 스킵 ← 근거: 광고 자리에 깨진 이미지가 최악
- A4. 쿠폰 상태는 목 API 메모리 유지(새로고침 시 유지) ← 근거: C2 수용 기준 충족에 필요

## 내 결정 필요 → DECISIONS.md에 기록할 것

- D? 상품 상세: 기존 `/dashboard/product/[id]` 재사용 vs 스텁 — 정찰 결과 보고 결정
- D? "매일 10시 리셋"의 구현 범위 — 실시간 리셋은 비목표, 목 데이터 시나리오로만 표현?

## 비목표 (이번에 안 함)

- N1. 실제 결제·장바구니 ← 과제 범위 밖
- N2. 재입고 알림 기능 자체 ← 상세 이동까지만 책임
- N3. 데스크톱 전용 레이아웃 ← MD: "시간 쓰지 말라"
- N4. 실시간 재고 폴링/동기화 ← 목 API 범위 초과, 시간 대비 이득 없음
- N5. 로그인/회원 연동

## 코드베이스 지도

1. 프레임워크: Next.js 16.2.12 (App Router) + React 19.2.4 + TS 5.7.2 — `package.json`
2. 패키지 매니저: bun (`bun.lock`, `bunfig.toml`, Node 22 `.nvmrc`)
3. 실행: `bun dev` / `bun run build` / `bun typecheck` / `bun lint`(oxlint) / `bun format`(oxfmt) — 테스트 러너 없음, 검증은 typecheck+lint+수동
4. 라우팅: 새 페이지 = `src/app/dashboard/<name>/page.tsx` (+`loading.tsx`), 공통 레이아웃 `src/app/dashboard/layout.tsx`
5. 사이드바 등록: `src/config/nav-config.ts`의 `navGroups` (RBAC `access` 지원)
6. 데이터 계층: feature별 `api/types.ts → service.ts → queries.ts (+mutations.ts)`, key factory — 예: `src/features/users/api/`
7. 데이터 패턴: 서버 `void prefetchQuery` + `HydrationBoundary` → 클라 `useSuspenseQuery` — `src/features/users/components/user-listing.tsx` ↔ `users-table/index.tsx`
8. mock: `src/constants/mock-api*.ts` + route handler `src/app/api/users|products/`; 백엔드 교체 시 `service.ts`만 수정
9. URL 상태: nuqs — 서버 `searchParamsCache`(`src/lib/searchparams.ts`), 클라 `useQueryStates`, 정렬 `getSortingStateParser`(`src/lib/parsers.ts`); 전역 상태는 zustand(kanban/chat/notifications 3곳뿐)
10. UI 프리미티브: `src/components/ui/` (~70개, 테이블 조각 `ui/table/`); 아이콘은 `@/components/icons`에서만 — `src/components/icons.tsx`
11. 폼: `useAppForm`(`src/lib/form.ts`) + `form.AppField` + 필드 16종 `src/components/forms/fields/`, Zod는 form-level `validators.onSubmit` — `docs/forms.md`
12. 페이지 헤더: `PageContainer` props(`pageTitle/pageDescription/pageHeaderAction`)만, `<Heading>` 직접 import 금지 — `src/components/layout/page-container.tsx`
13. 이벤트 페이지 최근접 기능: **products** — `src/app/dashboard/product/page.tsx` + `src/features/products/*` (그리드/카드/상세 `[productId]`); CRUD 풀세트 참고는 users(`src/features/users/*`)
14. 금지 구역: `src/proxy.ts`(clerkMiddleware — 새 dashboard 라우트 자동 보호), `next.config.ts`, `tsconfig.json`, `components.json`, `.oxlintrc.json`/`.oxfmtrc.json`, `src/styles/`, `CLAUDE.md`/`AGENTS.md`/`docs/`
15. `cofa-kit/`: 제품 코드 아님 — 반입 킷(런북·스킬·시안). 시안 이미지(`cofa-kit/mock-design/`)만 입력으로 참조

## 실행

- dev: `bun dev` → http://localhost:3000/dashboard/event
- build: `bun run build` / typecheck: `bun run typecheck` / lint: `bun run lint`
