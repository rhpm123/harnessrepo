import { beforeEach, describe, expect, test } from 'vitest'
import { assertLoginAllowed, recordLoginFailure, resetLoginRateLimitState } from '../../../../src/modules/core/auth/rate-limit'

describe('Login rate limit', () => {
  beforeEach(() => {
    resetLoginRateLimitState()
  })

  test('blocks after repeated failures', () => {
    const email = 'rate-limit@example.com'

    for (let index = 0; index < 5; index += 1) {
      recordLoginFailure(email, 1000)
    }

    expect(() => assertLoginAllowed(email, 1001)).toThrowError('Too many failed login attempts. Please try again later.')
  })

  test('resets block window after expiry', () => {
    const email = 'rate-limit@example.com'

    for (let index = 0; index < 5; index += 1) {
      recordLoginFailure(email, 1000)
    }

    expect(() => assertLoginAllowed(email, 1000 + 15 * 60 * 1000 + 1)).not.toThrow()
  })
})
