# Reliability

Reliability standards and practices for Harness Engineering

## Overview

This document defines reliability standards, error handling, and monitoring requirements.

---

## Reliability Goals

### Availability Targets

| Environment | Target | SLA |
|-----------|---------|-----|
| Development | Best effort | - |
| Staging | 99.5% | 8.7h downtime/yr |
| Production | 99.9% | 8.7h downtime/yr |

### Error Rate Targets

| Environment | Target | SLI |
|-----------|-------|------|
| Development | Best effort | - |
| Production | <0.1% | Errors / Total Requests |

### Recovery Time Objectives

| Severity | RTO | RPO |
|----------|-----|-----|
| Critical | <5min | <1min |
| High | <30min | <5min |
| Medium | <4h | <1h |
| Low | <24h | <24h |

---

## Error Handling

### Error Classification

#### Client Errors (4xx)

| Code | Meaning | Retry? |
|------|----------|--------|
| 400 | Bad Request | No |
| 401 | Unauthorized | No (re-auth) |
| 403 | Forbidden | No |
| 404 | Not Found | No |
| 409 | Conflict | No |
| 422 | Unprocessable | No |

#### Server Errors (5xx)

| Code | Meaning | Retry? | Backoff |
|------|----------|--------|---------|
| 500 | Internal Error | Yes | Exponential |
| 502 | Bad Gateway | Yes | Exponential |
| 503 | Service Unavailable | Yes | Exponential |
| 504 | Gateway Timeout | Yes | Exponential |

### Retry Strategy

```typescript
async function retryableRequest<T>(
  request: () => Promise<T>,
  maxRetries = 3,
  initialDelayMs = 1000
): Promise<T> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await request()
    } catch (error) {
      if (attempt === maxRetries) throw error
      
      const delay = initialDelayMs * Math.pow(2, attempt)
      await sleep(delay + jitter())
    }
  }
}

function jitter(): number {
  return Math.random() * 1000 // ±500ms
}
```

### Error Messages

### Guidelines:

1. **Be Specific**: Clear, actionable messages
2. **No Internal Details**: Don't expose stack traces to users
3. **Suggest Solutions**: Guide users to fix the issue
4. **Support Debugging**: Include log reference for support

```typescript
// Good
const error = new UserNotFoundError('User not found. Please check your username or contact support.')

// Bad
const error = new Error('User null exception at line 45')
```

---

## Monitoring

### Health Checks

```typescript
// Health check endpoint
app.get('/health', async (req, res) => {
  const health = {
    status: 'healthy',
    uptime: process.uptime(),
    services: await checkServices(),
  }

  if (!health.services.auth) {
    health.status = 'degraded'
  }

  res.json(health)
})
```

### Metrics Collection

| Metric | Target | Alert Threshold |
|--------|--------|------|------|
| Error Rate | <0.1% | >0.5% |
| Response Time (p95) | <500ms | >1s |
| Memory Usage | <500MB | >800MB |
| CPU Usage | <30% avg | >70% |

### Logging

```typescript
// Structured logging
const logger = createLogger('module')

logger.info('User created', {
  userId: user.id,
  email: user.email,
  source: 'onboarding-flow',
})

logger.error('Failed to create user', {
  error,
  userId,
  attemptedEmail,
  stack: error.stack,
})
```

---

## Observability Stack

### Components

| Component | Purpose | Target |
|-----------|--------|--------|
| Metrics | Performance metrics | Prometheus |
| Tracing | Request tracing | OpenTelemetry |
| Logging | Event logging | ELK/Loki |
| Alerts | Issue notification | PagerDuty/Opsgenie |

---

## Disaster Recovery

### Backup Strategy

| Data Type | Frequency | Retention | RPO |
|-----------|-----------|---------|-----|
| Database | Every 5min | 7 days | 5min |
| File Storage | Hourly | 30 days | 1h |
| Logs | Daily | 90 days | 24h |

### Recovery Procedures

1. **Database Recovery**
   - Identify most recent successful backup
   - Restore from backup
   - Verify data integrity
   - Update application connections

2. **Service Recovery**
   - Scale down affected services
   - Deploy latest stable version
   - Enable read-only mode
   - Gradual traffic restoration

---

## Chaos Engineering

### Experiment Types

| Experiment | Frequency | Risk Level |
|--------------|----------|----------|
| Service restart | Weekly | Low |
| Database failover | Monthly | Medium |
| Network partition | Quarterly | High |

### Experiment Checklist

- [ ] Hypothesis defined
- [ ] Rollback plan ready
- [ ] Monitoring configured
- [ ] Team notified
- [ ] Budget defined

---

## Next Steps

1. [ ] Set up monitoring stack
2. [ ] Configure alerts
3. [ ] Document recovery procedures
4. [ ] Schedule chaos experiments
