import { chromium } from 'playwright-core';

const BASE = 'http://localhost:3000/e2e-event';
const results = [];
const consoleErrors = [];

function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 375, height: 900 } });
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));

// 초기화: 이전 실행의 localStorage 제거
await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => localStorage.clear());
await page.reload();

// ── C1: 쿠폰 3장 + 마감 상태 ──
await page.getByText('선착순 혜택 쿠폰').waitFor({ timeout: 10000 });
const couponButtons = page.locator('section[aria-label="선착순 혜택 쿠폰"] button');
await couponButtons.first().waitFor();
check('C1 쿠폰 3장 렌더', (await couponButtons.count()) === 3, `count=${await couponButtons.count()}`);
check('C4 3번째 쿠폰 마감 + disabled',
  (await couponButtons.nth(2).textContent()) === '마감' && (await couponButtons.nth(2).isDisabled()));
check('C5 잔여 수량 숫자 비표시',
  !(await page.locator('section[aria-label="선착순 혜택 쿠폰"]').textContent()).match(/\d+\s*(장|매)\s*남/));

// ── C2: 받기 → 즉시 받음 (낙관적) + 새로고침 유지 ──
const firstBtn = couponButtons.first();
check('C2-pre 첫 쿠폰 "받기"', (await firstBtn.textContent()) === '받기');
await firstBtn.click();
// 낙관적 업데이트: 서버 지연(600ms)보다 훨씬 빨리 바뀌어야 함
try {
  await page.locator('section[aria-label="선착순 혜택 쿠폰"] button', { hasText: '받음' }).first()
    .waitFor({ timeout: 300 });
  check('C2 클릭 즉시 "받음" (낙관적, <300ms)', true);
} catch {
  check('C2 클릭 즉시 "받음" (낙관적, <300ms)', false, '300ms 내 전환 안 됨');
}
await page.waitForTimeout(800); // mutation settle
await page.reload();
await page.getByText('선착순 혜택 쿠폰').waitFor();
await page.waitForTimeout(700); // refetchOnMount 재동기화 대기
check('C2 새로고침 후 "받음" 유지',
  (await couponButtons.first().textContent()).includes('받음'));

// ── S1-patch 검증: 받은 쿠폰이 소진돼도 "받음" 우선 ──
await page.evaluate(() =>
  localStorage.setItem('event-claimed-coupons', JSON.stringify(['coupon-skincare-5000'])));
await page.reload();
await page.getByText('선착순 혜택 쿠폰').waitFor();
await page.waitForTimeout(700);
check('patch 받은+소진 쿠폰이 "받음"으로 표시(마감 아님)',
  (await couponButtons.nth(2).textContent()).includes('받음'));
await page.evaluate(() => localStorage.clear());

// ── B1~B3: 배너 자동 롤링·호버 정지·카운터·시작 위치 ──
await page.reload();
const counter = page.locator('section[aria-label="이벤트 배너"] div').filter({ hasText: /^\d \/ \d$/ }).last();
await counter.waitFor();
check('B3 시작 카운터 "1 / 3"', (await counter.textContent()) === '1 / 3');
await page.waitForTimeout(4600);
check('B1 4초 후 자동 전환 "2 / 3"', (await counter.textContent()) === '2 / 3',
  `actual=${await counter.textContent()}`);
await page.locator('section[aria-label="이벤트 배너"]').hover();
const before = await counter.textContent();
await page.waitForTimeout(4600);
check('B1 호버 중 정지', (await counter.textContent()) === before);
await page.getByRole('button', { name: '다음 배너' }).click();
check('B2 수동 이동 동작', (await counter.textContent()) !== before);

// ── P1·P3: 상품 12개, 품절 맨 뒤 + 오버레이 + 클릭 유지 ──
const cards = page.locator('section[aria-label="이달의 특가 상품"] article');
check('P1 상품 12개', (await cards.count()) === 12, `count=${await cards.count()}`);
const last2 = [await cards.nth(10).textContent(), await cards.nth(11).textContent()];
check('P3 품절 2개가 맨 뒤', last2.every((t) => t.includes('품절')), last2.map((t) => t.slice(0, 12)).join('/'));
check('P3 앞쪽 카드엔 품절 없음', !(await cards.first().textContent()).includes('품절'));
const soldOutLink = cards.nth(11).locator('a');
check('P4 품절 카드도 링크 유지', (await soldOutLink.getAttribute('href')).startsWith('/dashboard/product/'));

// ── P2: 찜 토글 ──
const heart = cards.first().locator('button[aria-pressed]');
check('P2 찜 초기 false', (await heart.getAttribute('aria-pressed')) === 'false');
await heart.click();
check('P2 찜 클릭 → true', (await heart.getAttribute('aria-pressed')) === 'true');

// ── 콘솔 에러 ──
const realErrors = consoleErrors.filter((e) => !e.includes('Clerk') && !e.includes('favicon'));
check('콘솔 에러 0', realErrors.length === 0, realErrors.slice(0, 3).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n총 ${results.length}건 중 PASS ${results.length - failed.length} / FAIL ${failed.length}`);
process.exit(failed.length ? 1 : 0);
