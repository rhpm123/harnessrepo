import { describe, expect, test } from 'vitest'
import { hashPassword, validatePasswordStrength, verifyPassword } from '../../../../src/modules/core/auth/password'

describe('Password helpers', () => {
  test('accepts a strong password', () => {
    expect(validatePasswordStrength('StrongPass123!')).toEqual({ valid: true, errors: [] })
  })

  test('rejects a weak password', () => {
    expect(validatePasswordStrength('weak')).toEqual({
      valid: false,
      errors: [
        'Password must be at least 12 characters',
        'Password must include an uppercase letter',
        'Password must include a number',
        'Password must include a symbol',
      ],
    })
  })

  test('hashes and verifies password', () => {
    const password = 'StrongPass123!'
    const hash = hashPassword(password)

    expect(hash).not.toBe(password)
    expect(verifyPassword(password, hash)).toBe(true)
    expect(verifyPassword('WrongPass123!', hash)).toBe(false)
  })
})
