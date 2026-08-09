# 검증 기록 — 이달의 특가 이벤트 페이지

## 자동 E2E (scripts/e2e-event.mjs, playwright-core + 시스템 Chrome) — 18/18 PASS

Clerk 보호 때문에 임시 공개 라우트(`/e2e-event`)에 같은 컴포넌트를 올려 실행, 테스트 후 라우트 삭제.
실행: dev 서버 켠 상태에서 `node scripts/e2e-event.mjs` (playwright-core 필요 — 저장소엔 미설치, 검증 당시 스크래치 환경에서 실행)

| 검증 항목 | 결과 |
|---|---|
| C1 쿠폰 3장 렌더 / C4 3번째 "마감"+disabled / C5 잔여 수량 숫자 없음 | PASS |
| C2 받기 클릭 → **300ms 내** "받음"(낙관적) → settle 후 새로고침에도 유지 | PASS |
| S1-patch 회귀: 받은 쿠폰이 소진돼도 "마감" 아닌 "받음" 표시 | PASS |
| B3 항상 "1/3"에서 시작 / B1 4초 자동 전환 + 호버 중 정지 / B2 수동 이동 | PASS |
| P1 상품 12개 / P3 품절 2개 맨 뒤 + 앞쪽엔 없음 / P4 품절 카드 링크 유지 | PASS |
| P2 찜 aria-pressed false→true 토글 | PASS |
| 콘솔 에러 0 (pageerror 포함) | PASS |

## 엣지케이스 표

| 케이스 | 확인 방법 | 결과 |
|---|---|---|
| 쿠폰/상품 0건 | 코드상 Empty 분기 존재 (S5) | 미실행 — 목 배열 비워서 확인 필요 |
| 받기 실패 | `CLAIM_FAILURE_RATE=1` 주입 | 미실행 (수동) — 롤백+토스트 코드는 검증 에이전트가 정적 확인 |
| 받기 연타/동시 | 쿠폰별 pending + 쿠폰별 롤백(S1-patch) | 정적 확인 — E2E 미작성 |
| 소진 쿠폰 강제 claim | SOLD_UT 전용 토스트 분기 | 정적 확인 |
| 새로고침 | 받은 상태에서 reload | PASS (자동) |
| 뒤로가기 | 상세(404) → 뒤로 | 미실행 (수동 확인 권장) |
| 배너 order 변경 반영 (B4) | 목 데이터 order 스왑 | 미실행 (수동) — 정렬 코드는 `toSorted(order)` |
| 로드 에러 | error.tsx + 재시도 | 미실행 — 목엔 실패 경로 없음, getCoupons에 throw 주입해 확인 가능 |
| 데스크톱 (R1) | max-w-md 중앙 정렬 | 코드 확인 — 뷰포트 넓혀 육안 확인 권장 |

## 테스트한 것

- 확정 요구 15개 중 **11개 자동 검증** (위 표), 낙관적 업데이트 타이밍(<300ms)까지 어서션
- 백그라운드 적대적 검증 1회 (5건 발견 → 2건 수정 커밋 f7184c6, 2건 계획 반영, 1건 문서화)

## 못 한 것 (그리고 한다면 어떻게)

- C3 실패 롤백 E2E — 목이 네트워크를 안 타서 route 인터셉트 불가. `CLAIM_FAILURE_RATE`를 URL 파라미터로 읽게 바꾸면 자동화 가능
- B4 order 변경 — 목 데이터 스왑 후 재실행으로 수동 확인
- 스크린리더 실낭독 — aria-live/aria-pressed 마크업까지만 확인

## 빌드/타입/린트/콘솔

- typecheck: 0 errors / lint: 0 errors (tabIndex 오탐 1건 근거 주석 후 예외) / build: ✓ 26/26 / 콘솔 에러: 0
