# Foundation Hardening Plan

## Goal
현재 하네스 엔지니어링 작업 폴더를 문서 전용 상태에서, 실제 구현/테스트/검증이 가능한 실행 환경으로 정비한다.

## Scope
- TypeScript 실행/빌드 설정 정리
- Express API 실행 기준선 확보
- Prisma 로컬 DB 연결
- 인증/사용자 코어 모듈 동작 가능 상태로 수정
- API/모듈/통합 테스트 기준선 추가
- 레포지토리 우선 문서 원칙 README 반영
- GitHub Actions 기반 CI 추가

## Completed
- package.json 스크립트 재정비
- tsconfig/vitest/.gitignore 정리
- auth/user 모듈 동작형 구현으로 교체
- Express 앱 factory화
- 테스트 helper 및 핵심 테스트 추가
- GitHub Actions `harness-check` 워크플로우 추가

## Outcome
- 로컬 실행 가능
- Prisma 기반 로컬 DB 검증 가능
- 테스트/타입체크 통과
- 문서/코드/테스트를 같은 레포 안에서 운영 가능한 기반 확보

## Follow-up
- ESLint 룰 정교화
- 브랜치/PR 규칙 문서화
- 커버리지 리포트 업로드 자동화
