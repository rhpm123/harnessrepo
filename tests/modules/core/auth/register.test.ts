import { beforeEach, describe, expect, test } from 'vitest'
import { checkEmailExists, register, validateCredentials } from '../../../../src/modules/core/auth/register'
import { resetDatabase } from '../../../helpers/db'

describe('Register module', () => {
  test('validateCredentials is shared with login rules', async () => {
    await resetDatabase()
    expect(validateCredentials('user@example.com', 'password123').valid).toBe(true)
  })

  test('register creates a new user and session', async () => {
    await resetDatabase()

    const result = await register('user@example.com', 'password123', 'User')

    expect(result.isNewUser).toBe(true)
    expect(result.user.email).toBe('user@example.com')
    expect(await checkEmailExists('user@example.com')).toBe(true)
  })
})
