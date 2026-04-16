import { describe, expect, test } from 'vitest'
import { login, validateCredentials } from '../../../../src/modules/core/auth/login'
import { createUser } from '../../../../src/modules/core/user'
import { resetDatabase } from '../../../helpers/db'

describe('Login module', () => {
  test('validateCredentials accepts valid credentials', async () => {
    await resetDatabase()
    expect(validateCredentials('user@example.com', 'StrongPass123!')).toEqual({
      valid: true,
      errors: [],
    })
  })

  test('validateCredentials rejects malformed input', async () => {
    await resetDatabase()
    expect(validateCredentials('', 'short')).toEqual({
      valid: false,
      errors: [
        'Valid email is required',
        'Password must be at least 12 characters',
        'Password must include an uppercase letter',
        'Password must include a number',
        'Password must include a symbol',
      ],
    })
  })

  test('login creates a session for a valid user', async () => {
    await resetDatabase()

    const email = `user-${Date.now()}@example.com`

    const created = await createUser({
      email,
      password: 'StrongPass123!',
      name: 'User',
    })

    const result = await login(email, 'StrongPass123!')

    expect(result.userId).toBe(created.user.id)
    expect(result.sessionToken).toBeTruthy()
    expect(result.user.email).toBe(email)
  })
})
