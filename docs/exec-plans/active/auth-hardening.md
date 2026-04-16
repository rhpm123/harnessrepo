# Auth Hardening Plan

## Goal
현재 기본 인증 흐름을 더 실무적으로 강화한다.

## Scope
- 비밀번호 해시 전략 재검토
- 세션 만료 / 로그아웃 정책 명확화
- 인증 에러 응답 표준화
- rate limit / brute-force 대응 설계
- auth 관련 문서와 테스트 보강

## Done in this phase
1. 현재 auth 모듈 책임 재정의
2. 보안 문서와 auth 구현 간 차이 분석
3. 세션 idle timeout 정책 코드 반영
4. login 실패 rate limiting 반영
5. auth 감사 로그 기록 반영
6. 비밀번호 정책 및 해시 전략 강화
7. 테스트 확장

## Remaining
- absolute session timeout 실제 강제
- MFA/authorization 경계 설계
- persistent rate limit store 도입 여부 검토
- 공통 auth middleware 추가
