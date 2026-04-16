import { describe, expect, test } from 'vitest'
import { createUser } from '../../../src/modules/core/user'
import { resetDatabase } from '../../helpers/db'
import { requestJson } from '../../helpers/http'

describe('POST /api/auth/login', () => {
  test('returns 400 for invalid payload', async () => {
    await resetDatabase()

    const { response, body } = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: '', password: 'short' }),
    })

    expect(response.status).toBe(400)
    expect(body.success).toBe(false)
    expect(body.errors).toContain('Valid email is required')
  })

  test('returns session data for valid credentials', async () => {
    await resetDatabase()

    const email = `user-${Date.now()}@example.com`

    await createUser({
      email,
      password: 'StrongPass123!',
      name: 'User',
    })

    const { response, body } = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: 'StrongPass123!' }),
    })

    expect(response.status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.data.user.email).toBe(email)
    expect(body.data.sessionToken).toBeTruthy()
  })

  test('returns 429 after repeated failures', async () => {
    await resetDatabase()

    const email = `user-${Date.now()}@example.com`

    await createUser({
      email,
      password: 'StrongPass123!',
      name: 'User',
    })

    for (let index = 0; index < 5; index += 1) {
      await requestJson('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password: 'WrongPass123!' }),
      })
    }

    const { response, body } = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: 'WrongPass123!' }),
    })

    expect(response.status).toBe(429)
    expect(body.success).toBe(false)
    expect(body.error).toBe('Too many failed login attempts. Please try again later.')
  })
})
