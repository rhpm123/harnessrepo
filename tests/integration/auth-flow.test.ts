import { beforeEach, describe, expect, test } from 'vitest'
import { resetDatabase } from '../helpers/db'
import { requestJson } from '../helpers/http'

describe('Authentication flow integration', () => {
  beforeEach(async () => {
    await resetDatabase()
  })

  test('register → login → logout', async () => {
    const email = `flow-${Date.now()}@example.com`

    const registerResult = await requestJson('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password: 'password123',
        name: 'Flow User',
      }),
    })

    expect(registerResult.response.status).toBe(201)

    const loginResult = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password: 'password123',
      }),
    })

    expect(loginResult.response.status).toBe(200)
    expect(loginResult.body).toMatchObject({
      success: true,
      data: {
        user: {
          email,
        },
      },
    })

    const logoutResult = await requestJson('/api/auth/logout', {
      method: 'POST',
      headers: {
        'x-session-id': loginResult.body.data.sessionToken,
      },
      body: JSON.stringify({}),
    })

    expect(logoutResult.response.status).toBe(200)
    expect(logoutResult.body.success).toBe(true)
  })
})
