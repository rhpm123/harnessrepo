import { beforeEach, describe, expect, test } from 'vitest'
import { createUser } from '../../../src/modules/core/user'
import { resetDatabase } from '../../helpers/db'
import { requestJson } from '../../helpers/http'

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await resetDatabase()
  })

  test('returns 400 for invalid payload', async () => {
    const { response, body } = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: '', password: 'short' }),
    })

    expect(response.status).toBe(400)
    expect(body.success).toBe(false)
    expect(body.errors).toContain('Valid email is required')
  })

  test('returns session data for valid credentials', async () => {
    await createUser({
      email: 'user@example.com',
      password: 'password123',
      name: 'User',
    })

    const { response, body } = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'user@example.com', password: 'password123' }),
    })

    expect(response.status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.data.user.email).toBe('user@example.com')
    expect(body.data.sessionToken).toBeTruthy()
  })
})
