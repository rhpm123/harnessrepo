import { describe, expect, test } from 'vitest'
import { resetDatabase } from '../helpers/db'
import { createTestClient } from '../helpers/http'

describe('Authentication flow integration', () => {
  test('register → login → logout', async () => {
    await resetDatabase()
    const email = `flow-${Date.now()}@example.com`
    const client = await createTestClient()

    try {
      const registerResult = await client.requestJson('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password: 'StrongPass123!',
          name: 'Flow User',
        }),
      })

      expect(registerResult.response.status).toBe(201)

      const registerSessionToken = registerResult.body.data.sessionToken as string

      const loginResult = await client.requestJson('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password: 'StrongPass123!',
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

      const logoutResult = await client.requestJson('/api/auth/logout', {
        method: 'POST',
        headers: {
          'x-session-id': registerSessionToken,
        },
        body: JSON.stringify({}),
      })

      expect(logoutResult.response.status).toBe(200)
      expect(logoutResult.body.success).toBe(true)
    } finally {
      await client.close()
    }
  })
})
