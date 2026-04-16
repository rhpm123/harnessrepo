import { beforeEach, describe, expect, test } from 'vitest'
import { login, validateCredentials } from '../../../../src/modules/core/auth/login'
import { createUser } from '../../../../src/modules/core/user'
import { resetDatabase } from '../../../helpers/db'

describe('Login module', () => {
  test('validateCredentials accepts valid credentials', async () => {
    await resetDatabase()
    expect(validateCredentials('user@example.com', 'password123')).toEqual({
      valid: true,
      errors: [],
    })
  })

  test('validateCredentials rejects malformed input', async () => {
    await resetDatabase()
    expect(validateCredentials('', 'short')).toEqual({
      valid: false,
      errors: ['Valid email is required', 'Password must be at least 8 characters'],
    })
  })

  test('login creates a session for a valid user', async () => {
    await resetDatabase()

    const created = await createUser({
      email: 'user@example.com',
      password: 'password123',
      name: 'User',
    })

    const result = await login('user@example.com', 'password123')

    expect(result.userId).toBe(created.user.id)
    expect(result.sessionToken).toBeTruthy()
    expect(result.user.email).toBe('user@example.com')
  })
})
