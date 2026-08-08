# UI 체크리스트

제출 전 훑는 용도. 위 4개 섹션(접근성·포커스·폼·콘텐츠)이 가장 자주 감점된다.

## 접근성

- 아이콘만 있는 버튼에 `aria-label`
- 모든 폼 컨트롤에 `<label>` 또는 `aria-label`
- 동작은 `<button>`, 이동은 `<a>`/`<Link>` — `<div onClick>` 금지
- 이미지에 `alt` (장식용이면 `alt=""`), 장식 아이콘에 `aria-hidden="true"`
- 비동기 업데이트(토스트·검증 결과)에 `aria-live="polite"`
- ARIA보다 시맨틱 HTML 먼저 (`<button>`, `<a>`, `<label>`, `<table>`)
- 제목은 `<h1>`–`<h6>` 계층 유지

## 포커스

- 인터랙티브 요소에 보이는 포커스 링 (`focus-visible:ring-*`)
- 대체 없이 `outline: none` 금지
- `:focus`보다 `:focus-visible` (클릭 시 링 안 뜨게)
- 복합 컨트롤은 `:focus-within`으로 묶기

## 폼

- `autocomplete`와 의미 있는 `name`
- 올바른 `type`(`email`/`tel`/`url`/`number`)과 `inputmode`
- 붙여넣기 차단 금지 (`onPaste` + `preventDefault` 금지)
- 라벨 클릭 시 컨트롤 활성화 (`htmlFor` 또는 감싸기)
- 이메일·코드·아이디는 `spellCheck={false}`
- 체크박스/라디오는 라벨과 컨트롤이 하나의 클릭 영역
- 제출 버튼은 요청 시작 전까지 활성 유지, 요청 중 스피너
- 에러는 필드 옆 인라인, 제출 시 첫 에러로 포커스
- 플레이스홀더는 예시 형태로, 끝에 `…`
- 저장 안 된 변경이 있으면 이탈 경고

## 콘텐츠 처리

- 긴 텍스트: `truncate` / `line-clamp-*` / `break-words`
- 잘림이 동작하려면 flex 자식에 `min-w-0`
- 빈 문자열·빈 배열에서 깨진 UI 렌더 금지
- 사용자 입력은 짧은 값·평균·아주 긴 값을 모두 가정

## 타이포그래피

- `…` (`...` 금지), 둥근 따옴표
- 줄바꿈 방지 공백: `10&nbsp;MB`, `⌘&nbsp;K`
- 로딩 문구는 `…`로 끝: "불러오는 중…"
- 숫자 컬럼에 `font-variant-numeric: tabular-nums`
- 제목에 `text-wrap: balance` / `text-pretty`

## 내비게이션 & 상태

- URL이 상태를 반영 — 필터·탭·페이지네이션·펼침 상태
- 링크는 `<a>`/`<Link>` (Cmd/중클릭 지원)
- `useState`로 관리 중인 화면 상태는 URL 동기화를 검토
- 파괴적 동작은 확인 모달 또는 되돌리기 — 즉시 실행 금지

## 이미지 & 성능

- `<img>`에 명시적 `width`/`height` (CLS 방지)
- 화면 아래 이미지 `loading="lazy"`, 최상단 중요한 이미지는 우선 로드
- 50개 넘는 리스트는 가상화 또는 `content-visibility: auto`
- 렌더 중 레이아웃 읽기 금지 (`getBoundingClientRect`, `offsetHeight`, `scrollTop`)
- 제어 컴포넌트 입력은 키 입력당 비용이 싸야 함

## 애니메이션

- `prefers-reduced-motion` 존중
- `transform` / `opacity`만 애니메이션
- `transition: all` 금지 — 속성 명시
- 애니메이션 중 사용자 입력에 반응 가능해야 함

## 국제화 & 포맷

- 날짜/시간은 `Intl.DateTimeFormat`, 숫자/통화는 `Intl.NumberFormat`
- 하드코딩 포맷 금지
- 브랜드명·코드 토큰에 `translate="no"`

## 다크모드 & 하이드레이션

- 다크 테마에 `color-scheme: dark`
- `<meta name="theme-color">`를 배경색과 일치
- `value`가 있는 입력에는 `onChange` (없으면 `defaultValue`)
- 날짜/시간 렌더는 서버·클라이언트 불일치 방지

## 카피

- 능동태: "CLI를 설치하세요"
- 버튼 문구는 구체적으로: "저장" 대신 "API 키 저장"
- 에러 메시지에 **다음 행동**을 포함 — 문제만 알리지 않기
- 개수는 숫자로: "배포 8건"

## 안티패턴 (발견 즉시 수정)

- `user-scalable=no` / `maximum-scale=1` (줌 차단)
- `onPaste` + `preventDefault`
- `transition: all`
- 대체 없는 `outline-none`
- 클릭 핸들러 달린 `<div>`/`<span>`
- 크기 없는 이미지
- 가상화 없는 대량 `.map()`
- 라벨 없는 입력, `aria-label` 없는 아이콘 버튼
- 하드코딩된 날짜·숫자 포맷
- 근거 없는 `autoFocus`
