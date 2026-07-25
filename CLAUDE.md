# 🤖 Claude Code 개발 지침

**claude-nextjs-starters** — Next.js 15.5.3 + React 19 기반 모던 웹 애플리케이션 스타터 템플릿

## 🛠️ 핵심 기술 스택

- **Framework**: Next.js 15.5.3 (App Router + Turbopack)
- **Runtime**: React 19.1.0 + TypeScript 5 (`strict`)
- **Styling**: TailwindCSS v4 + shadcn/ui (new-york, baseColor: neutral)
- **UI**: Radix UI + Lucide Icons + next-themes(다크모드) + sonner(토스트)
- **Forms**: React Hook Form + Zod + Server Actions
- **Utils**: usehooks-ts, clsx + tailwind-merge (`cn`)
- **상태관리**: 필요 시 Zustand 도입 (현재 미설치)
- **개발도구**: ESLint + Prettier + Husky + lint-staged

## ✅ 필수 코딩 규칙 (치트시트)

> 기본 규칙(들여쓰기 2칸, camelCase/PascalCase, 반응형 필수, `any` 금지)은 전역 지침을 따름. 아래는 이 프로젝트 특화 규칙.

- **경로 별칭**: `@/*` → `src/*` 사용, 상대경로(`../../`) 금지
- **컴포넌트**: Server Component 기본, `'use client'`는 상호작용/상태가 필요할 때만 최소 사용
- **스타일**: 클래스 조합은 항상 `cn()`(`@/lib/utils`), 색상은 시맨틱 변수(`bg-background`, `text-foreground`, `text-muted-foreground`)만 — 하드코딩 색상(`bg-white` 등) 금지
- **폼**: Zod 스키마 정의 → `z.infer`로 타입 추론, Server Action 내부에서도 `safeParse`로 이중 검증
- **컴포넌트 분류**: `ui/`(shadcn) · `layout/` · `navigation/` · `sections/` · `providers/`
- **Export**: Named export 권장 (페이지 컴포넌트만 default), 파일당 300줄 이하
- **환경변수**: 직접 `process.env` 접근 대신 `@/lib/env`의 Zod 검증 스키마 경유
- **UI 컴포넌트 추가**: `npx shadcn@latest add <name>` (직접 작성 금지)

## ⚡ 자주 쓰는 명령어

```bash
npm run dev          # 개발 서버 (Turbopack)
npm run build        # 프로덕션 빌드
npm run check-all    # typecheck + lint + format:check (권장)
npm run lint:fix     # ESLint 자동 수정
npm run format       # Prettier 포맷팅
npx shadcn@latest add button   # 새 UI 컴포넌트 추가
```

## 📝 커밋 컨벤션

이모지 + Conventional Commits + 한국어 형식 사용:

```
✨ feat: 새 기능 추가
🐛 fix: 버그 수정
📝 docs: 문서 수정
🎨 style: 코드 포맷/스타일
♻️ refactor: 리팩터링
🔧 chore: 설정/빌드 변경
```

## 🔧 슬래시 커맨드

- `/git:branch` — 브랜치 생성/전환/삭제
- `/git:commit` — 이모지 컨벤셔널 커밋 생성
- `/git:merge` — 브랜치 병합 및 충돌 해결
- `/git:pr` — GitHub PR 생성/관리
- `/docs:update-roadmap` — ROADMAP 진행 상황 업데이트

## 🤝 전문 에이전트

- **nextjs-app-developer** — App Router 앱 구조/라우팅/레이아웃 설계
- **ui-markup-specialist** — 정적 마크업 + Tailwind/shadcn 스타일링
- **code-reviewer** — 한국어 코드 리뷰 (CLAUDE.md 표준 준수)
- **starter-cleaner** — 스타터 보일러플레이트 제거/초기화
- **development-planner** — PRD 분석 → ROADMAP 생성
- **prd-generator / prd-validator** — 실용적 PRD 생성 및 기술 검증

## 🔌 MCP 서버 & 환경 주의

- **MCP**: playwright(브라우저), context7(라이브러리 문서), sequential-thinking, shadcn
- **⚠️ Windows 주의**: `.claude/hooks/`의 Slack 알림 훅은 `.env`의 `SLACK_WEBHOOK_URL`과 bash/jq/curl에 의존 → 미설정 시 Notification/Stop 이벤트마다 실패할 수 있음

## 📚 상세 개발 가이드

- **📁 프로젝트 구조**: `@/docs/guides/project-structure.md`
- **🎨 스타일링 가이드**: `@/docs/guides/styling-guide.md`
- **🧩 컴포넌트 패턴**: `@/docs/guides/component-patterns.md`
- **⚡ Next.js 15 전문 가이드**: `@/docs/guides/nextjs-15.md`
- **📝 폼 처리 완전 가이드**: `@/docs/guides/forms-react-hook-form.md`

## 🏁 작업 완료 체크리스트

```bash
npm run check-all    # 모든 검사 통과 확인
npm run build        # 빌드 성공 확인
```
