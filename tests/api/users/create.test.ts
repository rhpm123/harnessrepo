import { beforeEach, describe, expect, test } from 'vitest'
import { resetDatabase } from '../../helpers/db'
import { requestJson } from '../../helpers/http'

describe('POST /api/users', () => {
  test('creates a user', async () => {
    await resetDatabase()
    const uniqueEmail = `user-${Date.now()}@example.com`

    const { response, body } = await requestJson('/api/users', {
      method: 'POST',
      body: JSON.stringify({
        email: uniqueEmail,
        password: 'password123',
        name: 'User',
      }),
    })

    expect(response.status).toBe(201)
    expect(body.success).toBe(true)
    expect(body.data.email).toBe(uniqueEmail)
  })
})
