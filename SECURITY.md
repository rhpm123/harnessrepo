# Security

Security guidelines and practices for Harness Engineering

## Overview

This document defines security practices, vulnerability management, and compliance requirements.

---

## Security Principles

### Zero Trust Architecture

- **Never trust, always verify**: Validate all inputs
- **Least privilege**: Grant minimum permissions needed
- **Defense in depth**: Multiple layers of security controls

### Secure by Default

- Use secure defaults in all configurations
- Never expose sensitive data in logs
- Encrypt data in transit and at rest

---

## Authentication & Authorization

### Authentication Requirements

| Requirement | Standard |
|----------|---|
| Password Policy | NIST Guidelines |
| MFA | Required for all users |
| Session Timeout | 15min idle, 8h absolute |
| Logout | Required session termination |

### Password Requirements

- Minimum 12 characters
- Mix of upper/lowercase letters
- Include numbers and symbols
- Passwords are stored with salted `scrypt` hashes
- No common passwords
- No previous 10 passwords

### Session Management

```typescript
interface SessionConfig {
  idleTimeout: 15 * 60 * 1000 // 15min
  absoluteTimeout: 8 * 60 * 60 * 1000 // 8h
  secureCookies: true
  httpOnly: true
  sameSite: 'strict'
}
```

Current repository baseline:
- Session records expire after 15 minutes of idle time
- Absolute timeout target remains 8 hours and should be enforced in follow-up work
- Logout invalidates the stored session record
- Failed login attempts are rate-limited after repeated failures

---

## Vulnerability Management

### Dependency Scanning

| Tool | Frequency | Criticality |
|------|----------|---|
| npm audit | Daily | Critical |
| Snyk | Weekly | High |
| OWASP ZAP | Monthly | All |

### Patch Timeline

| Severity | SLA | Target Fix Time |
|-----------|-------|--------|
| Critical | 24h | 48h |
| High | 7 days | 14 days |
| Medium | 30 days | 60 days |
| Low | 90 days | Next sprint |

### Vulnerability Response

1. **Detect**: Vulnerability identified
2. **Assess**: Impact and severity analysis
3. **Decide**: Fix, mitigate, or accept risk
4. **Act**: Implement fix or mitigation
5. **Verify**: Confirm fix effectiveness
6. **Document**: Record incident and resolution

---

## Secret Management

### Do Not Commit

```
❌ .env files
❌ API keys
❌ Private keys
❌ Database credentials
❌ Service account tokens
```

### Secret Storage

| Type | Storage Solution |
|------|---------|
| API Keys | HashiCorp Vault |
| Database Credentials | Secrets Manager |
| Service Tokens | IAM Roles |

### Environment Variables

```bash
# .env.example - Safe template
DATABASE_URL=${DATABASE_URL}
API_KEY=${API_KEY}
SECRET_KEY=${SECRET_KEY}

# Never commit .env to git
git check-ignore .env
```

---

## Input Validation

### OWASP Top 10 Mitigations

| Attack Type | Mitigation |
|------------|---|
| SQL Injection | Parameterized queries |
| XSS | Output encoding, CSP |
| CSRF | CSRF tokens, SameSite |
| IDOR | Proper authorization checks |
| SSRF | Network segmentation |

### Validation Example

```typescript
function validateEmail(email: string): ValidationResult {
  const errors: string[] = []

  // Trim and normalize
  email = email.trim().toLowerCase()

  // Length check
  if (email.length < 3 || email.length > 255) {
    errors.push('Invalid email length')
  }

  // Format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    errors.push('Invalid email format')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
```

---

## Security Headers

### Required Headers

| Header | Value | Purpose |
|------|----|---|
| X-Frame-Options | DENY | Prevent clickjacking |
| X-Content-Type-Options | nosniff | Prevent MIME sniffing |
| Content-Security-Policy | Strict policy | Prevent XSS |
| Referrer-Policy | strict-origin-when-cross-origin | Control referrer info |
| Strict-Transport-Security | max-age=31536000 | Force HTTPS |

---

## Audit Logging

### Required Audit Events

| Event Type | Data Logged | Retention |
|-------------------|---|---|
| Authentication | User, IP, Timestamp, Result | 1 year |
| Authorization Change | User, Resource, Result | 1 year |
| Data Access | User, Resource, Operation | 90 days |
| Configuration Change | User, Changes, Result | 1 year |

```typescript
interface AuditLog {
  event: string
  actor: string
  timestamp: Date
  ip: string
  userAgent: string
  details: Record<string, unknown>
}

// Audit logging middleware
const auditLogger = (action: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await action(req)

    logger.info('audit', {
      action,
      actor: req.user?.id,
      ip: req.ip,
      userAgent: req.get('user-agent'),
      result: result.status,
    })

    next()
  }
}
```

---

## Compliance

### Security Standards

| Standard | Requirement | Status |
|-----------------|---|---|
| SOC 2 | Security controls | [ ] |
| GDPR | Data privacy | [ ] |
| CCPA | Consumer privacy | [ ] |

### Data Protection

- [ ] Encrypt PII in transit
- [ ] Encrypt sensitive data at rest
- [ ] Implement data retention policies
- [ ] Provide data portability options
- [ ] Enable right to be forgotten

---

## Security Testing

### Test Types

| Type | Frequency | Tools |
|------|----------|---|
| SAST | Each commit | SonarQube |
| DAST | Weekly | OWASP ZAP |
| Dependency Scan | Daily | npm audit |
| Pen Test | Quarterly | External vendor |

### CI/CD Security Gates

Pre-merge:
- [ ] SAST scan passed
- [ ] Dependency scan clean
- [ ] Secret scan clean

Pre-release:
- [ ] DAST scan passed
- [ ] Pen test approved
- [ ] Security review complete

---

## Incident Response

### Response Plan

```
Detect → Contain → Eradicate → Recover → Learn
```

### Communication

| Severity | Notification | Escalation |
|---------|----------|---|
| Critical | Immediately | CTO, Legal |
| High | Within 1h | Security Lead |
| Medium | Within 24h | Security Team |
| Low | Next business day | - |

---

## Next Steps

1. [ ] Set up secret management
2. [ ] Configure security monitoring
3. [ ] Establish incident response
4. [ ] Schedule regular audits
