# Task Assignment

프론트엔드 과제 구현 프로젝트. OpenAPI(OAS 3.1) 스펙 기반의 할 일(Task) 관리 앱입니다.

## 기술 스택

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — 색상/폰트는 `src/app/globals.css`의 `@theme` 토큰으로 관리
- **TanStack Query** — 서버 상태 관리 및 무한 스크롤
- **@tanstack/react-virtual** — 목록 가상 스크롤
- **MSW** — OpenAPI 스펙 기반 API 모킹
- **ESLint** + `eslint-plugin-boundaries` — FSD 레이어 의존성 강제

## 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
```

기타 스크립트:

```bash
npm run build    # 프로덕션 빌드
npm run lint     # ESLint (레이어 경계 규칙 포함)
```

## 디렉토리 구조 (FSD)

레이어는 상위 → 하위로만 의존할 수 있습니다 (`eslint-plugin-boundaries`로 강제).

```
src/
├─ app/         # Next.js 라우팅 + FSD app 레이어(프로바이더/전역 설정, globals.css)
├─ views/       # 페이지 단위 조합 (FSD의 pages를 리네이밍)
├─ widgets/     # 독립적인 큰 UI 블록 (GNB/LNB 등)
├─ features/    # 사용자 시나리오 단위 기능 (로그인 등)
├─ entities/    # 도메인 모델 (task, user, dashboard)
└─ shared/      # 공용 리소스
   ├─ ui/       # 원자 컴포넌트 (Button, Input, Modal ...)
   ├─ api/      # API 클라이언트 / MSW 핸들러
   ├─ config/   # 토큰, 폰트 등 설정
   └─ lib/      # 유틸리티
```

## 진행 상황

- [x] 1단계 — 프로젝트 세팅 & FSD 골격 (Pretendard, 레이어 경계 규칙)
- [ ] 2단계 — shared 인프라 (디자인 토큰 / shared UI / API·MSW)
- [ ] 3단계 — entities & 인증
- [ ] 4단계 — 페이지(views) 구현 & 라우팅
- [ ] 5단계 — 마감 (접근성 / 검증 / 문서)
