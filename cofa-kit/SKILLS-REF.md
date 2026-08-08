# SKILLS-REF — 레퍼런스 스킬 반입 팩 (2026-08-09 웹서치 기반)

`cofa-kit/skills-ref/`에 있는 **레퍼런스형 스킬 4종**의 선정 근거. 프로세스 스킬 6종(`skills/`)과 별개 폴더로 분리했다 — 업로드 우선순위가 다르기 때문.

## 전제: RUNBOOK 원칙과의 관계

RUNBOOK의 "범용 스킬팩 반입 금지" 원칙은 **프로세스 팩**(Superpowers 류 — 브레인스토밍→TDD→worktree 세리머니)을 배제한 것이다. 이번에 추가한 4종은 전부 **트리거형 레퍼런스**다:

- 워크플로를 강제하지 않는다 → cofa 6종의 recon→plan→frontend→verify→handoff 흐름과 충돌 없음
- 코드를 쓰거나 리뷰하는 **순간에만** 규칙이 로드된다 (progressive disclosure — SKILL.md만 상시 로드, 세부 규칙 파일은 필요할 때만)
- 세리머니 비용 = 0. 있으면 코드 품질이 오르고, 안 쓰이면 그냥 조용히 있는다

즉 "프로세스는 cofa 6종이 지휘, 레퍼런스 4종은 품질 가드레일"로 역할이 겹치지 않는다.

## 반입 4종

| 스킬 | 출처 | 크기 | 반입 이유 |
|---|---|---|---|
| `frontend-design` | anthropics/skills (앤트로픽 공식) | 24K | 설치수 8.2만+의 검증된 공식 스킬. AI 티 나는 템플릿 디자인(Inter 폰트, 보라 그라데이션, 01/02/03 넘버링)을 금지하고 의도적 시각 결정을 강제. **리허설 C(design-to-code) 유형이 나오면 결과물 차별화의 핵심.** COMMUNICATION 축(왜 이 디자인인지 설명)에도 재료가 된다 |
| `vercel-react-best-practices` | Vercel 공식 | 376K | React/Next 성능·품질 규칙 64개 (RSC 경계, 데이터 페칭, 번들 최적화). 2026년 프론트엔드 스킬 추천 목록마다 1순위로 꼽히는 스킬. 과제가 React 계열일 확률이 압도적인 FE 전형에서 **TECHNIQUE 축 직결.** 69개 파일이지만 규칙별 온디맨드 로드라 컨텍스트 부담 없음 |
| `next-best-practices` | Vercel 공식 | 120K | 파일 컨벤션, async API, 메타데이터, 에러 핸들링 등 Next.js 전용 규칙. 과제 스택이 Next.js면 vercel-react와 세트로 동작 |
| `web-design-guidelines` | Vercel 공식 | 4K | 접근성·UX 체크리스트. 4K로 사실상 공짜인데 **cofa-verify 단계에서 "a11y 점검했다"는 과정 증거**를 한 줄 추가해 준다 |

총 524K. 전부 zip으로 묶어 Skills 탭에 업로드 (스킬 1개 = zip 1개, 폴더 루트에 SKILL.md).

## 검토 후 탈락시킨 것들

| 후보 | 탈락 이유 |
|---|---|
| `webapp-testing` (앤트로픽 공식) | Playwright + Chromium(~150MB) 설치가 전제. Cofa Probe 브라우저 샌드박스에서 설치 가능성 불명 → **5분 손절 룰의 MCP와 같은 리스크**인데 스킬이라 손절 판단도 늦어진다. 검증은 cofa-verify(기존 방식)로 충분 |
| Superpowers 류 프로세스 팩 | RUNBOOK 원칙 그대로 유지 — 3h10에서 세리머니 비용이 손실이고 cofa 6종과 충돌 |
| `shadcn` / `tanstack-form` / `tanstack-query` / `kiranism-shadcn-dashboard` | 이 리허설 레포 전용 스택 규칙집. 시험 과제가 같은 스택이라는 보장이 없고, 다른 스택이면 노이즈. (시험장에서 정찰 후 스택이 겹치면 그때 후회할 일도 아님 — 이 정도 규칙은 즉석 프롬프트로 커버 가능) |
| `vercel-composition-patterns` (76K) | 기존 컴포넌트 리팩토링 지향. 3h10 신규 구현 과제에선 우선순위 낮음 |
| `web-artifacts-builder` / `theme-factory` 등 | claude.ai Artifacts 전용. 과제 환경과 무관 |

## 업로드 우선순위 (Skills 탭에 개수/용량 제한이 있을 경우)

1. `skills/` 6종 (프로세스 — 절대 포기 불가)
2. `frontend-design` (결과물 차별화)
3. `vercel-react-best-practices` (코드 품질)
4. `web-design-guidelines` (공짜)
5. `next-best-practices` (정찰에서 Next.js 확인된 경우에만 가치 — 업로드가 시험 시작 후라면 스택 확인 후 결정해도 됨)

## 리허설 반영

`frontend-design`은 `.claude/skills/frontend-design` 심링크로 이 레포에서도 활성화했다 (나머지 3종은 원래 레포에 있던 것). 리허설 C에서 실제로 발동하는지 확인할 것.

## 출처

- [anthropics/skills — 공식 Agent Skills 레포](https://github.com/anthropics/skills)
- [Firecrawl — Best Claude Code Skills to Try in 2026](https://www.firecrawl.dev/blog/best-claude-code-skills)
- [AgenticSkills — Best Claude Skills for Frontend (React/Next.js/Tailwind) 2026](https://agenticskills.io/learn/best-frontend-skills)
- [DesignRevision — Best Claude Code Skills: 15 Tested & Ranked](https://designrevision.com/blog/best-claude-code-skills)
- [Claude Skills Hub — Best Next.js Skills](https://claudeskills.info/best/nextjs-skills/)
