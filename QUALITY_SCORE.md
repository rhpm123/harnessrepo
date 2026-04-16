# Quality Score

Quality metrics and scoring system for Harness Engineering

## Overview

This document defines quality metrics, scoring criteria, and thresholds for maintaining code quality.

---

## Quality Metrics

### Code Quality Metrics

| Metric | Target | Weight | Score |
|--------|--------|--------|------|
| Code Coverage | ≥80% | 30% | [ ]/30 |
| Lint Errors | 0 | 20% | [ ]/20 |
| Type Errors | 0 | 20% | [ ]/20 |
| Test Failures | 0 | 20% | [ ]/20 |
| Documentation | 100% APIs | 10% | [ ]/10 |
| **Total** | | **100%** | **[ ]/100** |

### Security Metrics

| Metric | Target | Status |
|--------|--------|---------|
| Vulnerabilities (Critical) | 0 | [ ] |
| Vulnerabilities (High) | 0 | [ ] |
| Vulnerabilities (Medium) | ≤3 | [ ] |
| Security Scans | Passing | [ ] |

### Performance Metrics

| Metric | Target | Status |
|--------|--------|---------|
| Bundle Size (initial) | <500KB | [ ] |
| Bundle Size (total) | <2MB | [ ] |
| LCP | <2.5s | [ ] |
| FID | <100ms | [ ] |
| CLS | <0.1 | [ ] |

---

## Scoring System

### Quality Grade Scale

| Score Range | Grade | Description | Action Required |
|----------|-----|----------|--------|
| 95-100 | A | Excellent | Continue current practices |
| 85-94 | B | Good | Minor improvements |
| 70-84 | C | Acceptable | Address medium issues |
| 50-69 | D | Needs Work | Prioritize improvements |
| 0-49 | F | Failing | Block deployment |

### Score Calculation

```typescript
// Pseudo-code for quality score calculation
function calculateQualityScore(
  coverage: number,
  lintErrors: number,
  typeErrors: number,
  securityScore: number
): number {
  const coverageScore = coverage >= 80 ? 30 : (coverage / 80) * 30
  const lintScore = lintErrors === 0 ? 20 : Math.max(0, 20 - lintErrors * 2)
  const typeScore = typeErrors === 0 ? 20 : Math.max(0, 20 - typeErrors * 5)
  
  // Security score already out of 30
  const securityWeighted = securityScore
  
  return Math.round(coverageScore + lintScore + typeScore + securityWeighted)
}
```

---

## Quality Gates

### Pre-Merge Gates

Before merging to main branch:

1. **Lint Check**: No errors or warnings
2. **Type Check**: No type errors
3. **Test Run**: All tests passing
4. **Coverage Check**: ≥80% coverage
5. **Security Scan**: No critical/high vulnerabilities
6. **Documentation**: API docs updated

### Pre-Release Gates

Before release:

1. **Performance Test**: All performance budgets met
2. **E2E Tests**: All critical flows passing
3. **Accessibility Audit**: WCAG AA compliance
4. **Code Review**: 2 approvals required
5. **Security Audit**: No outstanding issues

---

## Code Review Checklist

### General

- [ ] Clear commit messages
- [ ] Code follows style guide
- [ ] No obvious bugs or edge cases
- [ ] Error handling appropriate
- [ ] Performance considerations addressed

### Testing

- [ ] Unit tests for new code
- [ ] Integration tests for API changes
- [ ] E2E tests for critical flows
- [ ] Test coverage adequate

### Documentation

- [ ] Component docs updated
- [ ] Type definitions clear
- [ ] README examples added
- [ ] Changelog updated

---

## Performance Budget

### Web Vitals Targets

| Metric | Good | Needs Improvement | Poor |
|--------|-----|-----------|-----|
| LCP | <2.5s | 2.5-4s | >4s |
| FID | <100ms | 100-300ms | >300ms |
| CLS | <0.1 | 0.1-0.25 | >0.25 |

### Bundle Size Targets

| Scenario | Target | Max |
|---------|--------|-----|
| Initial Load | <500KB | 1MB |
| Interactive | <1MB | 2MB |
| Total Size | <2MB | 5MB |

---

## Security Checklist

### Pre-Merge

- [ ] No hardcoded secrets
- [ ] Dependencies updated
- [ ] No known vulnerabilities
- [ ] Input validation present
- [ ] XSS protection in place
- [ ] CSRF tokens for forms

### Pre-Release

- [ ] Security audit complete
- [ ] Penetration test passed
- [ ] Incidents documented
- [ ] Incident response plan tested
- [ ] Monitoring alerts configured

---

## Next Steps

1. [ ] Set up automated quality checks
2. [ ] Configure CI/CD quality gates
3. [ ] Document quality metrics dashboard
4. [ ] Schedule regular audits
