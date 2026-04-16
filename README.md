# Harness Engineering

![harness-check](https://github.com/rhpm123/harnessrepo/actions/workflows/harness-check.yml/badge.svg)

하네스 엔지니어링 방식으로 작업하고 테스트하는 레포지토리입니다.

## What is included
- Express 기반 API 실행 환경
- Prisma + SQLite 로컬 개발 DB
- 인증 / 사용자 CRUD 코어 모듈
- Vitest 기반 API/모듈/통합 테스트
- 레포지토리 내부 문서 구조 (`docs/`, 루트 설계 문서들)

## Repository-first rules
- 설계 문서, 실행 계획, 품질 기준은 **반드시 레포 안에서 관리**합니다.
- 코드 변경 시 관련 문서도 같은 커밋/PR에서 함께 갱신합니다.
- 테스트 가능한 상태를 유지하고, `harness:check` 통과를 기본 품질 게이트로 사용합니다.

## Quick start
```bash
npm install
npm run db:generate
npm run db:push
npm run dev
```

## Test and validation
```bash
npm run typecheck
npm run test
npm run test:coverage
npm run harness:check
```

## Project layout
- `src/api` - Express 엔드포인트
- `src/modules/core` - 도메인 로직
- `tests` - 모듈/API/통합 테스트
- `prisma` - 스키마와 로컬 DB 설정
- `docs` - 설계/플랜/스펙 문서

## Collaboration rules
- Branch / PR rules: `docs/references/branch-and-pr-rules.md`
- Use PR template for every merge candidate
- Use issue templates for bug / feature intake
- Keep docs, code, and tests in the same PR whenever behavior changes

## Next recommended steps
1. `docs/exec-plans/active/auth-hardening.md` 기준으로 인증 강화 작업 시작
2. CI에서 커버리지/아티팩트 업로드 추가
3. 배포 또는 스테이징 전략 정의
4. 보안/신뢰성 문서와 구현 간 차이 정리
