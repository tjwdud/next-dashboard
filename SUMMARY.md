# 자기설명 요약 — 확인 질문 대비 핵심 흐름

## 무엇을 만들었나 (3줄)

- 올리브영형 이벤트 페이지 `/dashboard/event`: 배너 캐러셀 + 선착순 쿠폰 + 특가 상품 그리드
- 비즈니스 목표: 매일 10시 쿠폰 리셋으로 재방문을 만들고, 그 트래픽을 특가 상품 구매로 연결
- 그래서 쿠폰 받기 흐름(P0)의 완성도에 시간을 최우선 배분

## 왜 이 구조인가 (3줄)

- 기존 users 기능의 패턴을 그대로 복제: `api/types → service → queries → mutations` + key factory — 낯선 코드베이스에서 새 구조 발명은 리스크만 키움 (AGENTS 기본값 5)
- 서버 컴포넌트에서 `prefetchQuery` + `HydrationBoundary`, 클라이언트에서 `useSuspenseQuery` — 이 레포의 표준 데이터 패턴
- 백엔드가 없어서 목 API를 `service.ts` 뒤에 숨김 — 실서버 연결 시 service.ts만 바꾸면 됨

## 어떻게 동작하는가 — ★확인 질문 단골 두 흐름★

**흐름 1: 받기 클릭 → 즉시 "받음" (낙관적 업데이트, mutations.ts)**

1. `onMutate`: 진행 중 쿠폰 요청 취소 → 현재 쿠폰 스냅샷 저장 → **캐시를 먼저 `claimed:true`로 수정** = 화면이 서버 응답(600ms) 전에 바뀜
2. `mutationFn`: 목 API가 검증(소진? 실패 주입?) 후 localStorage에 쿠폰 id 저장
3. 실패하면 `onError`: **그 쿠폰만** 스냅샷 값으로 롤백(다른 쿠폰의 진행 상태 보호) + 토스트. SOLD_OUT이면 "내일 10시" 문구 — 애매하면 무조건 미수령으로 보이는 게 원칙
4. 성공/실패 무관 `onSettled`: invalidate → 목 API 기준으로 재동기화

**흐름 2: 새로고침 → "받음" 유지 (Q1-②의 답)**

1. 서버 컴포넌트가 `prefetchQuery` — **서버는 localStorage를 못 읽으므로** `claimed:false`인 목록을 dehydrate해서 보냄
2. 첫 페인트: 서버가 준 데이터라 "받기"로 보임 (~400ms의 창 — D3에서 수용한 트레이드오프)
3. 클라 마운트 시 `refetchOnMount: 'always'`(queries.ts)가 **브라우저에서** queryFn을 다시 실행 → 이번엔 localStorage를 읽어 `claimed:true` 병합 → "받음"으로 정정
4. 한 줄 요약: **저장은 localStorage, 즉시성은 낙관적 업데이트, 새로고침 정합성은 refetchOnMount 재동기화** — 셋이 각각 다른 일을 한다

**부속: 배너/품절**

- 배너: 데이터 `order` 필드로 정렬(운영이 순서 변경 가능), `setInterval` 4초 + hover/focus 시 `paused`로 interval 해제, 항상 index 0(=order 1) 시작
- 품절: 목 API가 `toSorted`로 맨 뒤 정렬(비즈니스 규칙은 데이터 계층에), 카드 클릭은 유지(재입고 알림이 상세에 있음)

## 리스크 예측 지점 3개

1. **실서버 연결 시 claim 멱등성** — 새로고침 직후 ~400ms 창에서 이미 받은 쿠폰 재클릭 가능. 목은 멱등이라 무해하지만 실서버가 멱등하지 않으면 중복 발급
2. **상품 100배(1,200개)** — 가상화 없는 grid라 DOM이 먼저 터짐. 페이지네이션/무한스크롤 필요. 쿠폰 invalidate도 목록 전체 재요청이라 항목 수에 비례해 비용 증가
3. **localStorage 불가 환경**(시크릿 모드 일부, 스토리지 차단) — try/catch로 크래시는 막았지만 "받음"이 유지 안 됨. 실서비스라면 서버 저장이라 무관

## 알려진 한계 3개

1. 상품 상세는 404 — 이벤트 상품이 카탈로그 목에 없음 (D2, 링크만)
2. C3 실패 롤백은 E2E 미자동화 — 목이 네트워크를 안 타서 인터셉트 불가, `CLAIM_FAILURE_RATE=1` 수동 확인
3. 매일 10시 리셋·실시간 소진 미구현 — 목 데이터 시나리오로만 표현 (N4)

## 시간이 더 있으면 할 것 3개

1. C3 실패 경로 자동화 (`CLAIM_FAILURE_RATE`를 URL 파라미터화)
2. 배너 스와이프 제스처 + prefers-reduced-motion 대응
3. 쿠폰 invalidate를 단일 항목 setQueryData로 정밀화
